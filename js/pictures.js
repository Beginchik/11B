(() => {
  const routines = ['Getting out of bed', 'Doing yoga', 'Taking a shower', 'Eating breakfast', 'Going to school', 'Drinking coffee', 'Eating lunch', 'Arriving home', 'Doing homework', 'Eating dinner', 'Going to bed', 'Doing housework', 'Playing sport', 'A family picnic', 'Boarding a plane', 'Riding in a taxi'];
  const life = ['A teenager with a razor', 'A boy with a shoe', 'A cyclist in the mountains', 'A person high above the ground', 'A couple in wedding clothes'];
  function add(target, files, labels, gallery = false) {
    if (!target || target.querySelector(':scope > .lesson-picture')) return;
    const figure = document.createElement('figure');
    figure.className = 'lesson-picture' + (gallery ? ' lesson-picture-gallery' : '');
    files.forEach((file, i) => {
      const img = document.createElement('img');
      img.src = 'assets/pictures/' + file + '.jpg';
      img.alt = labels[i];
      img.loading = 'lazy';
      figure.append(img);
    });
    const firstTask = target.querySelector(':scope > .day-task, :scope > p');
    target.insertBefore(figure, firstTask);
  }
  function decorate() {
    const main = document.querySelector('.lesson-day main');
    if (!main) return;
    const heading = main.querySelector('.day-heading');
    const title = heading?.querySelector('h1');
    const first = Boolean(root.querySelector('.lesson-nav button:first-of-type.active'));
    const welcome = heading?.querySelector('.lesson-welcome-picture');
    if (title) title.hidden = first;
    if (first && title && !welcome) {
      const img = document.createElement('img');
      img.className = 'lesson-welcome-picture';
      img.src = 'assets/pictures/wellcome.png';
      img.alt = 'How was your day?';
      title.after(img);
    } else if (!first && welcome) {
      welcome.remove();
    }
    const blocks = main.querySelectorAll('.day-block');
    for (const block of blocks) {
      const title = block.querySelector('h2')?.textContent.trim().replace(/\s+/g, ' ');
      if (title === 'Listen for places') add(block, ['ben-and-linda'], ['Ben arrives home and talks with Linda']);
      if (title === 'Ordinary and unusual days') add(block, life.map((_, i) => 'life-' + (i + 1)), life, true);
      if (title === 'A big day') add(block, ['eddie'], ['Eddie, the writer of the blog post']);
      if (title === 'Present simple') block.querySelectorAll('.day-task').forEach((task, i) => {
        if (routines[i]) add(task, ['routine-' + (i + 1)], [routines[i]]);
      });
    }
  }
  const root = document.getElementById('root');
  new MutationObserver(decorate).observe(root, { subtree: true, childList: true });
  decorate();
})();
