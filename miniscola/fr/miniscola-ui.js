(() => {
  const PAGE = 8;
  const grid = document.querySelector('.grid-cards');
  if (grid) {
    const cards = [...grid.querySelectorAll(':scope > .card, :scope > article')];
    cards.forEach((card) => {
      const link = card.querySelector('a.sheet-link, a.btn');
      if (!link || card.querySelector('.print-pick')) return;
      const label = document.createElement('label');
      label.className = 'print-pick';
      label.innerHTML = '<input type="checkbox" class="print-select"> Sélectionner pour imprimer';
      card.querySelector('.card-actions')?.before(label);
    });
    const bar = document.createElement('div');
    bar.className = 'print-bar no-print';
    bar.innerHTML = '<button type="button" class="btn btn-primary" data-print-selected>Imprimer la sélection</button><span data-print-count>0 fiche sélectionnée</span>';
    grid.after(bar);
    bar.style.position = 'static';
    const pager = document.createElement('div');
    pager.className = 'list-pager no-print';
    pager.innerHTML = '<button type="button" data-page-prev>Précédent</button><span data-page-status></span><button type="button" data-page-next>Suivant</button>';
    bar.after(pager);
    let page = 0;
    const visibleCards = () => cards.filter((card) => !card.hidden && card.dataset.filtered !== '1');
    const render = () => {
      const mobile = window.matchMedia('(max-width: 720px)').matches;
      const visible = visibleCards();
      const pages = Math.max(1, Math.ceil(visible.length / PAGE));
      if (page >= pages) page = pages - 1;
      cards.forEach((card) => { card.style.display = ''; });
      if (mobile) {
        visible.forEach((card, index) => {
          card.style.display = index >= page * PAGE && index < (page + 1) * PAGE ? '' : 'none';
        });
      }
      pager.hidden = !mobile || visible.length <= PAGE;
      pager.querySelector('[data-page-status]').textContent = mobile ? `Page ${page + 1} / ${pages}` : '';
      const selected = cards.filter((card) => card.querySelector('.print-select')?.checked).length;
      bar.querySelector('[data-print-count]').textContent = selected + (selected > 1 ? ' fiches sélectionnées' : ' fiche sélectionnée');
    };
    pager.querySelector('[data-page-prev]').onclick = () => { page = Math.max(0, page - 1); render(); };
    pager.querySelector('[data-page-next]').onclick = () => { page += 1; render(); };
    grid.addEventListener('change', render);
    const search = document.querySelector('#local-search');
    if (search) search.addEventListener('input', () => { page = 0; setTimeout(render, 0); });
    bar.querySelector('[data-print-selected]').onclick = () => {
      const chosen = cards.filter((card) => card.querySelector('.print-select')?.checked);
      if (!chosen.length) { bar.querySelector('[data-print-count]').textContent = 'Cochez au moins une fiche.'; return; }
      const urls = chosen.map((card) => card.querySelector('a.sheet-link, a.btn')?.href).filter(Boolean);
      const win = window.open('', '_blank');
      if (!win) return;
      win.document.write('<!DOCTYPE html><title>Impression MiniScola</title><p>Ouverture des fiches…</p>');
      urls.forEach((url) => win.document.write(`<p><a href="${url}">${url}</a></p>`));
      win.document.close();
      urls.forEach((url) => window.open(url, '_blank'));
    };
    window.addEventListener('resize', render);
    render();
  }

  const printBtn = document.querySelector('#btn-print-sheet');
  if (printBtn) {
    printBtn.hidden = false;
    printBtn.disabled = false;
    printBtn.removeAttribute('aria-hidden');
    printBtn.style.display = '';
    printBtn.textContent = 'Imprimer';
    printBtn.onclick = () => window.print();
  }

  const homeSearch = document.querySelector('#home-search');
  if (homeSearch) {
    const list = document.querySelector('#home-search-results');
    let index = [];
    fetch('/fr/search-index.json').then((r) => r.json()).then((data) => { index = data; }).catch(() => {});
    const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    homeSearch.addEventListener('input', () => {
      const q = norm(homeSearch.value.trim());
      list.innerHTML = '';
      if (q.length < 2) return;
      index.filter((item) => norm(item.title + ' ' + item.level + ' ' + item.domain).includes(q)).slice(0, 8).forEach((item) => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${item.url}">${item.title} · ${item.level}</a>`;
        list.append(li);
      });
      if (!list.children.length) list.innerHTML = '<li>Aucune fiche trouvée.</li>';
    });
  }
})();
