(() => {
  const root = document.getElementById('root');
  const table = (name, headings, rows) => '<div class="gb-table"><table aria-label="' + name + '"><thead><tr>' +
    headings.map(h => '<th scope="col">' + h + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map(row => '<tr>' + row.map(cell => '<td>' + cell + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const affirmative = table('Affirmative and negative', ['+ &nbsp; Affirmative', '− &nbsp; Negative'], [
    ['<b>I got up</b> late yesterday.', '<b>I didn’t get up</b> late yesterday.'],
    ['<b>He went</b> to work by car.', '<b>He didn’t go</b> to work by car.'],
    ['<b>She had</b> eggs for breakfast.', '<b>She didn’t have</b> eggs for breakfast.'],
    ['<b>We did</b> yoga yesterday.', '<b>We didn’t do</b> yoga yesterday.'],
    ['<b>They did</b> their homework last night.', '<b>They didn’t do</b> their homework last night.']
  ]);
  const yesNo = table('Yes or no questions', ['? &nbsp; Yes / no question', '✓ &nbsp; Yes', '✕ &nbsp; No'], [
    ['<b>Did you get up</b> late yesterday?', 'Yes, <b>I did</b>.', 'No, <b>I didn’t</b>.'],
    ['<b>Did he go</b> to work by car yesterday?', 'Yes, <b>he did</b>.', 'No, <b>he didn’t</b>.'],
    ['<b>Did they do</b> their homework last night?', 'Yes, <b>they did</b>.', 'No, <b>they didn’t</b>.']
  ]);
  const wh = table('Wh-questions', ['? &nbsp; Wh-question', '✓ &nbsp; Answer'], [
    ['<b>What time did you get up?</b>', 'At eight o’clock.'],
    ['<b>Where did you go</b> on Saturday?', 'We <b>went</b> to the beach.'],
    ['<b>Where did you have</b> lunch?', 'At school.'],
    ['<b>What did you do</b> last night?', 'We <b>had</b> dinner with friends.']
  ]);
  const rules = '<div class="gb-grid"><section><h3>Present → Past</h3>' +
    '<p><b>+</b> get → <b>got</b> · go → <b>went</b> · have → <b>had</b> · do → <b>did</b></p>' +
    '<p>I get up early. → I <b>got up</b> early.<br>I do my homework. → I <b>did</b> my homework.</p>' +
    '<p><b>−</b> I don’t go to school. → I <b>didn’t go</b> to school.<br>Incorrect: <del>I didn’t went to school.</del></p>' +
    '<p><b>?</b> Do you have breakfast? → <b>Did you have</b> breakfast?<br>Incorrect: <del>Did you had breakfast?</del></p></section>' +
    '<section><h3>Word order in questions</h3><p><b>ASI</b> · Auxiliary + Subject + Infinitive<br><em>Did you get up early?</em></p>' +
    '<p><b>QuASI</b> · Question word + Auxiliary + Subject + Infinitive<br><em>What time did you get up?</em></p>' +
    '<aside class="gb-note"><h3>did / didn’t</h3><p>Use <b>did</b> in past questions and <b>didn’t</b> in negatives. The next verb stays in its base form.</p>' +
    '<p><b>Did</b> you <b>go</b> to class?<br>I <b>didn’t have</b> breakfast.</p><p><b>Did</b> is also the past of <b>do</b>: I <b>did</b> my homework.</p></aside></section></div>';
  function update() {
    const lesson = root.querySelector('.lesson-day');
    if (!lesson) return;
    const blocks = [...lesson.querySelectorAll('.day-block')].filter(el => el.querySelector('h2')?.textContent.trim() === 'Grammar Bank');
    const panel = lesson.querySelector('.reference-panel.grammar .vocabulary-reference-content');
    if (panel) blocks.push(panel);
    for (const block of blocks) {
      block.classList.add('grammar-bank-tables');
      if (block.querySelector(':scope > .gb-content')) continue;
      const content = document.createElement('div');
      content.className = 'gb-content';
      content.innerHTML = affirmative + '<div class="gb-grid">' + yesNo + wh + '</div>' + rules;
      const audio = block.querySelector(':scope > audio');
      if (audio) {
        const instruction = document.createElement('p');
        instruction.className = 'gb-instruction';
        instruction.textContent = '11.11 Listen and repeat the examples. Then read the rules.';
        audio.before(instruction);
        audio.after(content);
      } else {
        block.append(content);
      }
    }
  }
  new MutationObserver(update).observe(root, { subtree: true, childList: true });
  update();
})();
