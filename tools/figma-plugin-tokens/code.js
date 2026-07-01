// Token AutoLayout Builder
// Plugin sandbox (code.js). Runs in Figma's plugin VM, talks to ui.html over postMessage.
//
// What it does:
//  1. Owns a "Tokens" Variable Collection (Figma Variables) seeded with the palette
//     already used across the Yaryna build scripts. If a collection/variable with
//     that name already exists in the file, it's reused instead of duplicated.
//  2. Builds frames/text from a small JSON layout DSL (auto-layout aware), binding
//     every fill/stroke to a Variable instead of writing raw hex — so editing one
//     Variable value updates every node built (or synced) against it.
//  3. Can scan the current selection (or whole page) and rebind any raw SOLID paint
//     that matches a seed color to its Variable, retrofitting older hand-drawn frames.

const SEED = {
  bg: [238, 241, 251], white: [255, 255, 255], orange: [241, 107, 17],
  royal: [59, 91, 219], royalD: [47, 75, 201], text: [26, 26, 46],
  muted: [123, 125, 154], border: [229, 231, 240], gray: [244, 245, 250],
  green: [22, 163, 74], greenBg: [220, 252, 231], amber: [217, 119, 6],
  amberBg: [254, 243, 199], red: [220, 38, 38], redBg: [254, 226, 226],
  purple: [124, 58, 237], purpleBg: [245, 243, 255], teal: [13, 148, 136],
  tealBg: [240, 253, 250], blueLight: [238, 242, 255], orangeLight: [255, 240, 230]
};

const PRESETS = {
  Card: {
    type: 'FRAME', name: 'Card', radius: 16, fill: 'white', shadow: true,
    layout: { mode: 'VERTICAL', gap: 10, padding: 20, primary: 'AUTO', counter: 'FIXED', width: 320 },
    children: [
      { type: 'TEXT', text: 'Заголовок картки', size: 15, weight: 800, fill: 'text', stretch: true },
      { type: 'TEXT', text: 'Вміст картки…', size: 13, weight: 400, fill: 'muted', stretch: true }
    ]
  },
  Button: {
    type: 'FRAME', name: 'Button', radius: 9, fill: 'orange',
    layout: { mode: 'HORIZONTAL', gap: 6, pt: 8, pb: 8, pl: 16, pr: 16, primary: 'AUTO', counter: 'AUTO', align: 'CENTER', justify: 'CENTER' },
    children: [{ type: 'TEXT', text: 'Кнопка', size: 13, weight: 600, fill: 'white' }]
  },
  'Stat row': {
    type: 'FRAME', name: 'Stat row',
    layout: { mode: 'HORIZONTAL', gap: 14, primary: 'FIXED', counter: 'HUG', width: 640 },
    children: [
      statCard('5', 'Продукти'), statCard('8 190₴', 'До оплати'), statCard('96%', 'Відвідуваність')
    ]
  }
};
function statCard(value, label) {
  return {
    type: 'FRAME', name: 'Stat card', radius: 16, fill: 'white', shadow: true, grow: 1,
    layout: { mode: 'VERTICAL', gap: 7, pt: 18, pb: 18, pl: 20, pr: 20, primary: 'AUTO', counter: 'FIXED' },
    children: [
      { type: 'TEXT', text: value, size: 24, weight: 800, fill: 'text' },
      { type: 'TEXT', text: label, size: 12, weight: 400, fill: 'muted', stretch: true }
    ]
  };
}

function rgbf(arr) { return { r: arr[0] / 255, g: arr[1] / 255, b: arr[2] / 255 }; }
function weightToStyle(w) { return w >= 800 ? 'Extra Bold' : w >= 700 ? 'Bold' : w >= 600 ? 'Semi Bold' : w >= 500 ? 'Medium' : 'Regular'; }

function assertVariablesApi() {
  if (!figma.variables) throw new Error('Ця версія Figma desktop не підтримує Variables API. Оновіть Figma.');
}

async function ensureCollection() {
  assertVariablesApi();
  const collections = figma.variables.getLocalVariableCollections
    ? figma.variables.getLocalVariableCollections()
    : await figma.variables.getLocalVariableCollectionsAsync();
  let col = collections.find(c => c.name === 'Tokens');
  if (!col) col = figma.variables.createVariableCollection('Tokens');
  return col;
}

async function ensureTokens() {
  const col = await ensureCollection();
  const existing = figma.variables.getLocalVariables
    ? figma.variables.getLocalVariables('COLOR')
    : await figma.variables.getLocalVariablesAsync('COLOR');
  const byName = {};
  existing.forEach(v => { if (v.variableCollectionId === col.id) byName[v.name] = v; });
  const modeId = col.modes[0].modeId;
  const tokens = {};
  for (const [name, rgb] of Object.entries(SEED)) {
    let v = byName[name];
    if (!v) {
      v = figma.variables.createVariable(name, col.id, 'COLOR');
      v.setValueForMode(modeId, rgbf(rgb));
    }
    tokens[name] = { variable: v, rgb: rgbf(rgb) };
  }
  return tokens;
}

function bindPaint(rgb, variable) {
  return { type: 'SOLID', color: rgb, boundVariables: { color: figma.variables.createVariableAlias(variable) } };
}
function applyFill(node, tokenName, tokens) {
  const t = tokens[tokenName];
  if (!t) return;
  node.fills = [bindPaint(t.rgb, t.variable)];
}
function applyStroke(node, tokenName, tokens) {
  const t = tokens[tokenName];
  if (!t) return;
  node.strokes = [bindPaint(t.rgb, t.variable)];
}

async function preloadFonts() {
  await Promise.all(['Regular', 'Medium', 'Semi Bold', 'Bold', 'Extra Bold'].map(style =>
    figma.loadFontAsync({ family: 'Inter', style })));
}

function buildNode(spec, tokens) {
  if (spec.type === 'TEXT') {
    const t = figma.createText();
    t.fontName = { family: 'Inter', style: weightToStyle(spec.weight || 400) };
    t.characters = spec.text || '';
    if (spec.size) t.fontSize = spec.size;
    if (spec.fill) applyFill(t, spec.fill, tokens);
    t.textAutoResize = spec.autoResize || 'WIDTH_AND_HEIGHT';
    return t;
  }
  const f = figma.createFrame();
  f.name = spec.name || 'Frame';
  const L = spec.layout || {};
  if (L.mode) {
    f.layoutMode = L.mode;
    f.itemSpacing = L.gap || 0;
    f.paddingTop = L.pt != null ? L.pt : (L.padding || 0);
    f.paddingBottom = L.pb != null ? L.pb : (L.padding || 0);
    f.paddingLeft = L.pl != null ? L.pl : (L.px != null ? L.px : (L.padding || 0));
    f.paddingRight = L.pr != null ? L.pr : (L.px != null ? L.px : (L.padding || 0));
    f.primaryAxisSizingMode = L.primary || 'AUTO';
    f.counterAxisSizingMode = L.counter || 'AUTO';
    if (L.align) f.counterAxisAlignItems = L.align;
    if (L.justify) f.primaryAxisAlignItems = L.justify;
  }
  if (spec.radius != null) f.cornerRadius = spec.radius;
  if (spec.fill) applyFill(f, spec.fill, tokens); else f.fills = [];
  if (spec.stroke) { applyStroke(f, spec.stroke, tokens); f.strokeWeight = spec.strokeWeight || 1; }
  if (spec.shadow) f.effects = [{ type: 'DROP_SHADOW', color: { r: .1, g: .14, b: .38, a: .08 }, offset: { x: 0, y: 6 }, radius: 20, visible: true, blendMode: 'NORMAL' }];
  (spec.children || []).forEach(childSpec => {
    const child = buildNode(childSpec, tokens);
    f.appendChild(child);
    if (childSpec.grow != null) child.layoutGrow = childSpec.grow;
    if (childSpec.stretch) child.layoutAlign = 'STRETCH';
  });
  if (L.width != null || L.height != null) f.resize(L.width != null ? L.width : f.width, L.height != null ? L.height : f.height);
  return f;
}

async function buildFromSpec(spec) {
  await preloadFonts();
  const tokens = await ensureTokens();
  const node = buildNode(spec, tokens);
  figma.currentPage.appendChild(node);
  node.x = Math.round(figma.viewport.center.x - node.width / 2);
  node.y = Math.round(figma.viewport.center.y - node.height / 2);
  figma.currentPage.selection = [node];
  figma.viewport.scrollAndZoomIntoView([node]);
  figma.notify('Збудовано: ' + node.name);
}

function colorsClose(a, b) {
  const e = 0.004;
  return Math.abs(a.r - b.r) < e && Math.abs(a.g - b.g) < e && Math.abs(a.b - b.b) < e;
}

function collectNodes(scope) {
  const nodes = [];
  scope.forEach(n => {
    nodes.push(n);
    if ('findAll' in n) nodes.push(...n.findAll(() => true));
  });
  return nodes;
}

async function syncSelectionToTokens() {
  const tokens = await ensureTokens();
  const lookup = Object.entries(tokens).map(([name, t]) => ({ name, rgb: t.rgb, variable: t.variable }));
  const scope = figma.currentPage.selection.length ? figma.currentPage.selection : figma.currentPage.children;
  const nodes = collectNodes(scope);
  let count = 0;
  for (const n of nodes) {
    if ('fills' in n && Array.isArray(n.fills)) {
      let changed = false;
      const next = n.fills.map(p => {
        if (p.type === 'SOLID' && !(p.boundVariables && p.boundVariables.color)) {
          const match = lookup.find(t => colorsClose(t.rgb, p.color));
          if (match) { changed = true; count++; return bindPaint(match.rgb, match.variable); }
        }
        return p;
      });
      if (changed) n.fills = next;
    }
    if ('strokes' in n && Array.isArray(n.strokes)) {
      let changed = false;
      const next = n.strokes.map(p => {
        if (p.type === 'SOLID' && !(p.boundVariables && p.boundVariables.color)) {
          const match = lookup.find(t => colorsClose(t.rgb, p.color));
          if (match) { changed = true; count++; return bindPaint(match.rgb, match.variable); }
        }
        return p;
      });
      if (changed) n.strokes = next;
    }
  }
  figma.notify('Прив\'язано кольорів до токенів: ' + count);
  return count;
}

function tokenList(tokens) {
  return Object.entries(tokens).map(([name, t]) => ({
    name,
    hex: '#' + [t.rgb.r, t.rgb.g, t.rgb.b].map(c => Math.round(c * 255).toString(16).padStart(2, '0')).join('')
  }));
}

figma.showUI(__html__, { width: 380, height: 600 });

figma.ui.onmessage = async (msg) => {
  try {
    if (msg.type === 'get-tokens' || msg.type === 'ensure-tokens') {
      const tokens = await ensureTokens();
      figma.ui.postMessage({ type: 'tokens', list: tokenList(tokens), presets: Object.keys(PRESETS) });
    } else if (msg.type === 'build-preset') {
      const spec = PRESETS[msg.name];
      if (!spec) throw new Error('Невідомий preset: ' + msg.name);
      await buildFromSpec(spec);
    } else if (msg.type === 'build-spec') {
      const spec = JSON.parse(msg.json);
      await buildFromSpec(spec);
    } else if (msg.type === 'sync') {
      const count = await syncSelectionToTokens();
      figma.ui.postMessage({ type: 'sync-done', count });
    }
  } catch (err) {
    figma.notify('Помилка: ' + err.message, { error: true });
    figma.ui.postMessage({ type: 'error', message: err.message });
  }
};
