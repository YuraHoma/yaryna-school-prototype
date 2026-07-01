// Yaryna inventory. Scripter -> Run. Copy console output.
(async function () {
  if (figma.loadAllPagesAsync) { await figma.loadAllPagesAsync(); }

  var out = { sets: [], comps: [] };

  var sets = figma.root.findAllWithCriteria({ types: ['COMPONENT_SET'] });
  sets.forEach(function (s) {
    var vs = {};
    var p = s.variantGroupProperties || {};
    Object.keys(p).forEach(function (k) { vs[k] = p[k].values; });
    out.sets.push({ name: s.name, variants: vs });
  });

  var comps = figma.root.findAllWithCriteria({ types: ['COMPONENT'] });
  comps.forEach(function (c) {
    if (c.parent && c.parent.type === 'COMPONENT_SET') { return; }
    out.comps.push({ name: c.name });
  });

  console.log('=== INVENTORY START ===');
  console.log(JSON.stringify(out, null, 2));
  console.log('=== INVENTORY END ===');
  figma.notify('Sets: ' + out.sets.length + ' / Comps: ' + out.comps.length);
})();
