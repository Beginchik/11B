(() => {
  const root = document.getElementById('root');
  const marks = [
    ['Use got, went', 'Past forms', 'forms'],
    ['I got up early', 'Examples', 'forms'],
    ['Use didn', 'Negative', 'negative'],
    ['Use Did +', 'Yes / no question', 'question'],
    ['Put the question', 'Wh-question', 'question'],
    ['Did can also', 'Two uses of did', 'note']
  ];
  function update() {
    const lesson = root.querySelector('.lesson-day');
    if (!lesson) return;
    const inlineVerbChoice = lesson.querySelector('.lesson-nav button:nth-of-type(3).active');
    if (inlineVerbChoice) {
      for (const select of lesson.querySelectorAll('.day-task > select')) {
        const placeholder = select.options[0];
        if (placeholder && placeholder.textContent !== 'Verb') placeholder.textContent = 'Verb';
      }
    }
    const blocks = [...lesson.querySelectorAll('.day-block')].filter(block =>
      block.querySelector('h2')?.textContent.trim() === 'Grammar Bank');
    const reference = lesson.querySelector('.reference-panel.grammar .vocabulary-reference-content');
    if (reference) blocks.push(reference);
    for (const block of blocks) {
      for (const row of block.querySelectorAll(':scope > p')) {
        const match = marks.find(([start]) => row.textContent.trim().startsWith(start));
        if (match) {
          row.dataset.ruleLabel = match[1];
          row.dataset.ruleKind = match[2];
        }
      }
    }
    for (const status of lesson.querySelectorAll('.day-task [role="status"]')) {
      status.dataset.outcome = status.textContent.trim().startsWith('Correct') ? 'correct' : 'retry';
    }
  }
  new MutationObserver(update).observe(root, { subtree: true, childList: true, characterData: true });
  update();
})();
