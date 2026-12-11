(() => {
  const root = document.getElementById('root');
  const shortBlocks = /^(Find the past forms|Listen again|Remember the past forms|Core · Present simple|Core · Yesterday)$/;
  function update() {
    for (const task of root.querySelectorAll('.lesson-day .day-task')) {
      const field = task.querySelector(':scope > input, :scope > select');
      if (!field) continue;
      const title = task.closest('.day-block')?.querySelector('h2')?.textContent.trim();
      const prompt = task.querySelector(':scope > p')?.textContent ?? '';
      const compactSelect = field.tagName === 'SELECT' &&
        [...field.options].slice(1).every(option => /^\S+$/.test(option.text.trim()));
      const singleGap = (prompt.match(/___/g) ?? []).length === 1 &&
        /^(Complete the exchanges|Extra · Words and phrases)$/.test(title ?? '');
      task.classList.toggle('day-short-answer', compactSelect || (field.tagName === 'INPUT' && (shortBlocks.test(title ?? '') || singleGap)));
    }
  }
  new MutationObserver(update).observe(root, { subtree: true, childList: true });
  update();
})();
