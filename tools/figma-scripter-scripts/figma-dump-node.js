// Дамп секції "Навчання". Scripter -> Run. Скопіюй вивід консолі та надішли.
// Працює з node-id 2169:95538 АБО з тим, що зараз виділено.
(async function () {
  if (figma.loadAllPagesAsync) { await figma.loadAllPagesAsync(); }

  var root = null;
  try { root = await figma.getNodeByIdAsync('2169:95538'); } catch (e) { root = null; }
  if (!root && figma.currentPage.selection.length) { root = figma.currentPage.selection[0]; }
  if (!root) { figma.notify('Не знайдено ноду. Виділи секцію і запусти ще раз.'); return; }

  var bb = root.absoluteBoundingBox || { width: root.width, height: root.height };
  var origin = { x: bb.x || 0, y: bb.y || 0 };

  // всі текстові ноди
  var texts = [];
  var allText = root.findAll ? root.findAll(function (n) { return n.type === 'TEXT'; }) : [];
  allText.forEach(function (t) {
    var ab = t.absoluteBoundingBox || { x: 0, y: 0, width: t.width, height: t.height };
    var sz = 0; try { sz = (typeof t.fontSize === 'number') ? t.fontSize : 0; } catch (e) {}
    texts.push({
      t: (t.characters || '').slice(0, 120),
      size: sz,
      x: Math.round((ab.x || 0) - origin.x),
      y: Math.round((ab.y || 0) - origin.y)
    });
  });
  texts.sort(function (a, b) { return (a.y - b.y) || (a.x - b.x); });

  // верхні фрейми/секції (структура)
  var frames = [];
  var topFrames = root.findAll ? root.findAll(function (n) {
    return (n.type === 'FRAME' || n.type === 'INSTANCE' || n.type === 'COMPONENT' || n.type === 'GROUP');
  }) : [];
  topFrames.slice(0, 80).forEach(function (n) {
    var ab = n.absoluteBoundingBox; if (!ab) return;
    frames.push({ name: n.name, type: n.type, w: Math.round(n.width), h: Math.round(n.height), x: Math.round(ab.x - origin.x), y: Math.round(ab.y - origin.y) });
  });

  console.log('=== DUMP START ===');
  console.log('ROOT: ' + root.name + '  ' + Math.round(bb.width) + 'x' + Math.round(bb.height));
  console.log('--- FRAMES (' + frames.length + ') ---');
  console.log(JSON.stringify(frames, null, 1));
  console.log('--- TEXTS (' + texts.length + ', відсортовано зверху-вниз) ---');
  console.log(JSON.stringify(texts, null, 1));
  console.log('=== DUMP END ===');
  figma.notify('Текстів: ' + texts.length + ' / фреймів: ' + frames.length);
})();
