(() => {
  const walk = document.querySelector('.walk');
  if (walk) {
    const panels = [...walk.querySelectorAll('.walkPanel')];
    const steps = [...walk.querySelectorAll('[data-step]')];
    let active = 0;
    const show = (index, focus) => {
      if (!panels[index]) return;
      active = index;
      panels.forEach((panel, n) => { panel.hidden = n !== index; });
      steps.forEach((button, n) => {
        if (n === index) button.setAttribute('aria-current', 'step');
        else button.removeAttribute('aria-current');
        button.classList.toggle('past', n < index);
      });
      if (focus) {
        panels[index].querySelector('h2').focus({preventScroll:true});
        const bar = walk.querySelector('.walkSteps');
        if (bar.getBoundingClientRect().top < 0) bar.scrollIntoView({block:'start'});
      }
    };
    steps.forEach((step, n) => step.addEventListener('click', () => show(n, true)));
    walk.querySelectorAll('[data-move]').forEach(button => {
      button.addEventListener('click', () => show(active + Number(button.dataset.move), true));
    });
    walk.querySelector('.walkSteps').hidden = false;
    show(0, false);
  }
  const filters = document.querySelector('.filters');
  if (!filters) return;
  const sector = document.getElementById('libSector');
  const area = document.getElementById('libArea');
  const query = document.getElementById('libQuery');
  const entries = [...document.querySelectorAll('.libEntries li')];
  const simplify = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const filter = () => {
    let count = 0;
    const words = simplify(query.value.trim()).split(/\s+/);
    for (const item of entries) {
      const label = simplify(item.textContent);
      const matches = (!sector.value || [sector.value, 'general'].includes(item.dataset.group) || (item.dataset.group==='profesionales' && ['abogados','contadores','inmobiliario'].includes(sector.value)))
        && (!area.value || area.value === item.dataset.zone)
        && words.every(word => label.includes(word));
      item.hidden = !matches;
      if (matches) count++;
    }
    const status = count === 1 ? '1 referencia' : count + ' referencias';
    document.getElementById('libStatus').textContent = count
      ? status : 'Sin resultados, pruebe otra palabra o limpie los filtros.';
  };
  sector.value = new URLSearchParams(location.search).get('sector') || '';
  if (sector.selectedIndex < 0) sector.selectedIndex = 0;
  filters.hidden = false;
  filters.addEventListener('input',filter);
  document.getElementById('libClear').addEventListener('click', () => {
    sector.value = area.value = query.value = '';
    filter();
    sector.focus();
  });
  filter();
})();
