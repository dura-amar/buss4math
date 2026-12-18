(() => {
  const lessons = [
    { file: '2 - Plane Surfaces.html', title: 'Plane Surfaces', label: 'Chapter 02' },
    { file: '5.4 and 5.5 Multiplication and Division.html', title: 'Multiplication & Division', label: 'Chapter 05' },
    { file: '6 - Fraction, Decimal and Percentage.html', title: 'Fractions, Decimals & Percentages', label: 'Chapter 06' },
    { file: '10 - Capacity.html', title: 'Capacity', label: 'Lesson 10' },
    { file: '11 Weight.html', title: 'Weight', label: 'Lesson 11' },
    { file: '12 Perimeter and Area.html', title: 'Perimeter & Area', label: 'Chapter 12' },
    { file: '15 Algebra.html', title: 'Algebra', label: 'Chapter 15' }
  ];

  const currentFile = decodeURIComponent(location.pathname.split('/').pop() || '');
  const currentIndex = lessons.findIndex(lesson => lesson.file === currentFile);
  if (currentIndex < 0 || document.querySelector('.course-nav')) return;

  const current = lessons[currentIndex];
  const makeLink = (text, href, extraClass = '') => {
    const link = document.createElement('a');
    link.className = 'course-nav-link' + (extraClass ? ' ' + extraClass : '');
    link.textContent = text;
    link.href = href;
    return link;
  };

  const nav = document.createElement('nav');
  nav.className = 'course-nav';
  nav.setAttribute('aria-label', 'Maths lesson navigation');

  const brand = document.createElement('a');
  brand.className = 'course-brand';
  brand.href = '../index.html#chapters';
  const mark = document.createElement('span');
  mark.className = 'course-brand-mark';
  mark.textContent = '✦';
  const brandText = document.createElement('span');
  brandText.textContent = 'Maths Magic · Class 4';
  brand.append(mark, brandText);

  const actions = document.createElement('div');
  actions.className = 'course-nav-actions';
  actions.append(makeLink('← All chapters', '../index.html#chapters', 'is-home'));

  const previous = lessons[currentIndex - 1];
  const next = lessons[currentIndex + 1];
  const prevLink = makeLink(previous ? '← ' + previous.title : '← First lesson', previous ? './' + encodeURIComponent(previous.file) : '#');
  const nextLink = makeLink(next ? next.title + ' →' : 'Last lesson ✓', next ? './' + encodeURIComponent(next.file) : '#');
  if (!previous) prevLink.setAttribute('aria-disabled', 'true');
  if (!next) nextLink.setAttribute('aria-disabled', 'true');
  actions.append(prevLink, nextLink);
  nav.append(brand, actions);

  const page = document.querySelector('.page-grid') || document.body.firstElementChild;
  if (page) page.before(nav);
  else document.body.prepend(nav);

  const footer = document.createElement('footer');
  footer.className = 'course-footer';
  footer.textContent = current.label + ' · ' + current.title + ' · Maths Magic learning library';
  document.body.append(footer);
})();
