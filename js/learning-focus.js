(() => {
  const root = document.getElementById('root');
  const past = /(?:got|went|had|did(?:n['’]t)?)/gi;
  const instructions = /(?:choose|listen|check|repeat|pause|guess|ask|answer|write|say|read|interview|cover|number|complete|take turns|copy the rhythm)/gi;
  const sequence = /(?:after that|after lunch|after dinner|then|first|next|last)/gi;
  const base = /(?:get|go|have|do)/gi;
  const rule = /(?:base verb|subject|question word)/gi;
  function emphasize(row, pattern, kind) {
    const text = row.textContent;
    const ranges = [...text.matchAll(pattern)].map(m => [m.index, m.index + m[0].length]);
    const walker = document.createTreeWalker(row, NodeFilter.SHOW_TEXT);
    let offset = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const end = offset + node.length;
      const word = node.parentElement.closest('button');
      if (word && row.contains(word) && ranges.some(([from,to]) => from < end && to > offset)) {
        word.classList.add('learning-' + kind);
      }
      offset = end;
    }
  }
  function update() {
    const lesson = root.querySelector('.lesson-day');
    if (!lesson) return;
    const screen = Number(lesson.querySelector('.lesson-nav button.active > span')?.textContent);
    const intro = lesson.querySelector('.day-heading > p:last-child');
    if (intro) {
      intro.classList.add(screen === 1 ? 'learning-context' : 'learning-instruction');
      emphasize(intro, screen === 1 ? base : instructions, screen === 1 ? 'target' : 'action');
    }
    for (const block of lesson.querySelectorAll('.day-block, .reference-panel.grammar .vocabulary-reference-content')) {
      const title = block.querySelector('h2')?.textContent.trim();
      for (const row of block.querySelectorAll(':scope > p, :scope > details > p')) {
        if (row.hasAttribute('data-rule-kind')) {
          emphasize(row, past, 'target');
          emphasize(row, rule, 'action');
        } else if (screen === 1) {
          row.classList.add('learning-objective');
          emphasize(row, past, 'target');
          emphasize(row, /^(?:Use|Ask|Write)/g, 'action');
          emphasize(row, /(?:yesterday|short post)/gi, 'target');
        } else if (row.textContent.startsWith('Example:') || row.textContent.includes('→') || (screen === 9 && row.textContent.startsWith('Yesterday I'))) {
          row.classList.add('learning-model');
          const rhythmStress = /\b(?:what time|get up|got up|7\.30|have breakfast|yes|did|what|have|toast|coffee|do then|went to work)\b/gi;
          if (screen === 6) emphasize(row, rhythmStress, 'target');
          emphasize(row, screen === 3 ? /get a taxi/gi : past, 'target');
          if (screen === 9) emphasize(row, sequence, 'action');
        } else if (/^(?:Take turns|Cover|Write|Complete|Listen|Replay|Check)/.test(row.textContent)) {
          row.classList.add('learning-instruction');
          emphasize(row, instructions, 'action');
        } else if (title === 'Ordinary and unusual days') {
          emphasize(row, /24 July|4,500 hours|102 countries/gi, 'target');
        }
      }
      for (const prompt of block.querySelectorAll('.day-task > p')) {
        if (screen === 2) {
          prompt.dataset.taskLabel = 'Warm-up';
          emphasize(prompt, /good day|yesterday/gi, 'target');
          emphasize(prompt, /Say why/gi, 'action');
        } else if (screen === 9 && title === 'My day') {
          prompt.dataset.taskLabel = 'Your turn';
          emphasize(prompt, sequence, 'target');
          emphasize(prompt, instructions, 'action');
        } else if (screen === 7 || (screen === 10 && title === 'Extra · Your answers')) {
          emphasize(prompt, /(?:What time|Where|How|What|Did)/gi, 'action');
        } else {
          emphasize(prompt, /(?:Write|Choose|Guess|positive|negative|question)/gi, 'action');
        }
      }
    }
  }
  new MutationObserver(update).observe(root, { subtree: true, childList: true, characterData: true });
  update();
})();
