const toggle = document.querySelector('.toggle');
const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
toggle.hidden = false;
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', String(!isOpen()));
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && isOpen()) {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.mast')) toggle.setAttribute('aria-expanded', 'false');
});

const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const buttons = filters.querySelectorAll('button');
  const sections = document.querySelectorAll('.results');
  const dropdown = document.createElement('select');
  dropdown.setAttribute('aria-label', 'Publication type');
  buttons.forEach(button => {
    const category = button.dataset.filter;
    const scope = category === 'all' ? '.results' : '[data-category="' + category + '"]';
    const count = document.querySelectorAll(scope + ' .pub').length;
    dropdown.add(new Option(button.textContent + ' (' + count + ')', category));
  });
  filters.append(dropdown);
  function applyFilter(category) {
    dropdown.value = category;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
    sections.forEach(section => {
      section.hidden = category !== 'all' && section.dataset.category !== category;
    });
    const count = document.querySelectorAll('.results:not([hidden]) .pub').length;
    document.getElementById('status').textContent = count === 1 ? '1 work shown' : count + ' works shown';
  }
  dropdown.addEventListener('change', () => applyFilter(dropdown.value));
  filters.addEventListener('click', event => {
    const selected = event.target.closest('button');
    if (selected) applyFilter(selected.dataset.filter);
  });
}
