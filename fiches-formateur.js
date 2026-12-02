'use strict';

const root = document.getElementById('app');
const statusLine = document.getElementById('status');
const sections = [
  'Objectifs et introduction', 'Définitions et classification', 'Mécanismes',
  'Signes et gravité', 'Conduite à tenir', 'Questions participatives',
  'Mise en pratique et évaluation', 'Références RTN'
];
const families = [
  'Détresses circulatoires', 'Détresses respiratoires', 'Détresses neurologiques',
  'Malaises et pathologies', 'Traumatismes', 'Brûlures', 'Atteintes circonstancielles',
  'Obstétrique et pédiatrie', 'Souffrance psychique'
];
const home = 'revisions.html?v=interface-6';
let session = '';
let summaries = null;
let illustrationsCache = null;
let illustrationsRequest = null;
let mode = 'grid';
let busy = false;
try {
  if (localStorage.getItem('cs_fiches_formateur_vue') === 'list') mode = 'list';
} catch (_) {}

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(label, action, className) {
  const node = el('button', label, className);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function row(...nodes) {
  const node = el('div', undefined, 'row');
  node.append(...nodes);
  return node;
}

function heading(title, back, action) {
  const header = row(button('← Retour', back), el('h2', title));
  header.classList.add('module-head');
  if (action) header.append(action);
  root.replaceChildren(header);
  window.scrollTo(0, 0);
}

function select(label, options, value) {
  const node = el('select');
  node.setAttribute('aria-label', label);
  for (const [id, title] of options) {
    const option = el('option', title);
    option.value = id;
    node.append(option);
  }
  node.value = value || '';
  return node;
}

function field(label, control) {
  const node = el('label', label);
  node.append(control);
  return node;
}

function normalize(value) {
  return String(value || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function art() {
  const node = el('span', undefined, 'art');
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3h11l5 5v21H8zM19 3v6h5M12 14h8m-8 5h8m-8 5h6"/></svg>';
  return node;
}

function card(item, action, secondary) {
  const node = button('', action, 'fiche-card');
  const label = el('span', undefined, 'label');
  label.append(el('strong', item.titre), el('small', secondary || item.famille));
  node.append(art(), label);
  return node;
}

function returnToMenu() {
  if (window.parent === window) {
    location.replace('index.html?portal=1');
    return;
  }
  try {
    if (window.parent.__returnFormateurToRevisions?.(window, session, summaries)) return;
  } catch (_) {}
  location.replace(home);
}

async function task(action, loading = 'Chargement…') {
  if (busy) return;
  busy = true;
  root.inert = true;
  statusLine.textContent = '';
  const indicator = setTimeout(() => { statusLine.textContent = loading; }, 350);
  try {
    await action();
    statusLine.textContent = '';
  } catch (error) {
    if (/Connexion Formateur requise|session expirée|Accès Formateur refusé/i.test(error.message)) {
      clearVisit();
      heading('Fiches formateur', returnToMenu);
    }
    statusLine.textContent = error.message || 'Impossible de charger les fiches.';
  } finally {
    clearTimeout(indicator);
    busy = false;
    root.inert = false;
  }
}

let sessionRenewal;
async function call(action, fields = {}) {
  let current = session;
  try {
    const result = await ffFormationBridge('formateur_' + action, {...fields, session: current});
    if (!current || current !== session) throw new Error('Accès Formateur refusé.');
    return result;
  } catch (error) {
    if (!current || !session || !/Connexion Formateur requise|session expirée/i.test(error.message)) throw error;
    if (current === session) {
      sessionRenewal ||= ffFormateurSession().then(renewed => {
        if (session === current) session = renewed;
      }).finally(() => { sessionRenewal = null; });
      await sessionRenewal;
    }
    current = session;
    if (!current) throw new Error('Accès Formateur refusé ou session expirée');
    const result = await ffFormationBridge('formateur_' + action, {...fields, session: current});
    if (current !== session) throw new Error('Accès Formateur refusé.');
    return result;
  }
}

function clearVisit() {
  session = '';
  summaries = null;
  illustrationsCache = null;
  illustrationsRequest = null;
  try { window.parent.__forgetFormateurVisit?.(window); } catch (_) {}
}

async function loadSummaries() {
  if (!summaries) summaries = await call('manage');
  return summaries;
}

function loadIllustrations() {
  if (illustrationsCache) return Promise.resolve(illustrationsCache);
  if (!illustrationsRequest) {
    const request = call('illustrations').then(items => {
      if (illustrationsRequest === request) illustrationsCache = items;
      return items;
    }).finally(() => {
      if (illustrationsRequest === request) illustrationsRequest = null;
    });
    illustrationsRequest = request;
  }
  return illustrationsRequest;
}

function library() {
  return task(renderLibrary);
}

async function renderLibrary() {
  const items = (await loadSummaries()).filter(item => item.statut === 'publié');
  heading('Fiches formateur', returnToMenu, button('Gestion', manage, 'primary'));
  const search = el('input');
  search.type = 'search';
  search.placeholder = 'Rechercher une fiche…';
  search.setAttribute('aria-label', 'Rechercher une fiche');
  const family = select('Famille', [['','Toutes les familles'], ...[...new Set(items.map(item => item.famille))].sort().map(f => [f,f])]);
  const sub = select('Sous-famille', [['','Toutes les sous-familles']]);
  const filters = el('div', undefined, 'tools');
  filters.append(search, family, sub);
  const grid = el('div');
  const views = ['grid','list'].map((view, index) => {
    const control = button(index ? 'Liste' : 'Mosaïque', () => {
      mode = view;
      try { localStorage.setItem('cs_fiches_formateur_vue', view); } catch (_) {}
      display();
    });
    return [view, control];
  });
  const switcher = row(...views.map(([,control]) => control));
  root.append(filters, switcher, grid);

  function display() {
    grid.className = 'cards' + (mode === 'list' ? ' list' : '');
    for (const [view, control] of views) control.setAttribute('aria-pressed', String(mode === view));
    const query = normalize(search.value.trim());
    const matches = items.filter(item => (!family.value || item.famille === family.value) &&
      (!sub.value || item.sous_famille === sub.value) &&
      normalize([item.titre,item.famille,item.sous_famille].join(' ')).includes(query));
    grid.replaceChildren(...matches.map(item => card(item, () => detail(item.id))));
    if (!matches.length) grid.append(el('p', items.length ? 'Aucune fiche correspondante.' : 'Aucune fiche publiée.'));
  }

  function updateSubfamilies() {
    const values = [...new Set(items.filter(item => !family.value || item.famille === family.value).map(item => item.sous_famille))].filter(Boolean).sort();
    sub.replaceChildren(...select('Sous-famille',[['','Toutes les sous-familles'], ...values.map(value => [value,value])]).children);
    sub.disabled = !values.length;
    display();
  }
  search.addEventListener('input', display);
  family.addEventListener('change', updateSubfamilies);
  sub.addEventListener('change', display);
  updateSubfamilies();
}

function manage() {
  return task(renderManage);
}

async function renderManage() {
  const items = await loadSummaries();
  heading('Gestion des fiches', library);
  root.append(row(button('Créer une fiche', () => edit(), 'primary'), button('Bibliothèque d’illustrations', assets)));
  if (!items.length) root.append(el('p','Aucune fiche enregistrée.'));
  const grid = el('div', undefined, 'cards list');
  grid.append(...items.map(item => card(item, () => edit(item.id), item.statut)));
  root.append(grid);
  loadIllustrations().catch(() => {});
}

function assets() {
  return task(async () => {
    const items = await loadIllustrations();
    heading('Bibliothèque d’illustrations', manage);
    if (!items.length) root.append(el('p', 'Aucune illustration disponible.'));
    const grid = el('div', undefined, 'cards');
    grid.append(...items.map(item => card(item, () => edit('',item.id), item.disponible ? 'Disponible' : 'Liée à une fiche')));
    root.append(grid);
  });
}

function parseContent(content) {
  if (!content) return {};
  try {
    const data = JSON.parse(content);
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch (_) {}
  return {[sections[0]]: content};
}

function edit(id = '', illustrationId = '') {
  return task(async () => {
    const old = id ? await call('edit',{id}) : null;
    let illustrations = illustrationsCache || [];
    heading(old ? 'Modifier la fiche' : 'Créer une fiche', manage);
    const form = el('form');
    const title = el('input');
    const sub = el('input');
    title.required = true;
    title.maxLength = 160;
    title.value = old?.titre || '';
    sub.maxLength = 120;
    sub.value = old?.sous_famille || '';
    const family = select('Famille', [], '');
    family.required = true;
    const illustration = select('Illustration', [], '');
    function fillChoices(currentFamily = family.value, currentIllustration = illustration.value) {
      const options = [...new Set([...families, ...illustrations.map(item => item.famille), old?.famille, currentFamily].filter(Boolean))];
      family.replaceChildren(...select('Famille', [['','Choisir une famille'], ...options.map(value => [value,value])],currentFamily).children);
      family.value = currentFamily;
      const illustrationOptions = [['','Sans illustration'],...illustrations.map(item => [item.id,item.titre])];
      if (currentIllustration && !illustrations.some(item => item.id === currentIllustration)) {
        illustrationOptions.push([currentIllustration,'Illustration associée']);
      }
      illustration.replaceChildren(...select('Illustration',illustrationOptions,currentIllustration).children);
      illustration.value = currentIllustration;
    }
    function useIllustration() {
      const item = illustrations.find(entry => entry.id === illustration.value);
      if (!item) return;
      title.value = item.titre;
      family.value = item.famille;
      sub.value = item.sous_famille;
    }
    fillChoices(old?.famille || '',old?.illustration_id || illustrationId);
    illustration.addEventListener('change',useIllustration);
    if (illustrationId && illustrationsCache) useIllustration();
    if (!illustrationsCache) {
      illustration.disabled = true;
      loadIllustrations().then(items => {
        if (!form.isConnected) return;
        illustrations = items;
        fillChoices();
        illustration.disabled = false;
      }).catch(error => {
        if (!form.isConnected) return;
        if (/Connexion Formateur requise|session expirée|Accès Formateur refusé/i.test(error.message)) {
          clearVisit();
          heading('Fiches formateur',returnToMenu);
        }
        statusLine.textContent = error.message || 'Illustrations temporairement indisponibles.';
      });
    }
    form.append(field('Illustration',illustration),field('Titre',title),field('Famille',family),field('Sous-famille',sub));
    const previous = parseContent(old?.contenu);
    const areas = new Map();
    for (const name of sections) {
      const area = el('textarea');
      area.value = typeof previous[name] === 'string' ? previous[name] : '';
      areas.set(name,area);
      form.append(field(name,area));
    }

    function save(statut) {
      if (!form.reportValidity()) return;
      const content = {...previous};
      for (const [name, area] of areas) {
        if (area.value.trim()) content[name] = area.value.trim();
        else delete content[name];
      }
      if (statut === 'publié' && !Object.keys(content).length) {
        statusLine.textContent = 'Renseigne au moins une section avant de publier.';
        return;
      }
      const fields = {
        titre:title.value.trim(),famille:family.value,sous_famille:sub.value.trim(),
        illustration_id:illustration.value,statut
      };
      const payload = JSON.stringify({
        ...fields,id,date_modification:old?.date_modification,
        contenu:Object.keys(content).length?JSON.stringify(content):''
      });
      return task(async () => {
        const saved = await call('save',{payload});
        if (summaries && saved?.id && saved.date_modification) {
          const item = {...fields,id:saved.id,date_modification:saved.date_modification};
          const existing = summaries.findIndex(entry => entry.id === saved.id);
          summaries = existing < 0 ? [...summaries,item] :
            summaries.map((entry,index) => index === existing ? item : entry);
        } else {
          summaries = null;
        }
        if (fields.illustration_id !== (old?.illustration_id || '')) {
          illustrationsCache = null;
          illustrationsRequest = null;
        }
        await renderManage();
      }, 'Enregistrement…');
    }

    form.addEventListener('submit',event => event.preventDefault());
    const actions = row();
    if (!old || old.statut === 'brouillon') actions.append(button('Enregistrer le brouillon', () => save('brouillon')));
    if (old?.statut === 'publié') actions.append(button('Désactiver',() => save('désactivé')));
    if (old?.statut === 'désactivé') actions.append(button('Enregistrer sans réactiver',() => save('désactivé')));
    const publishLabel = old?.statut === 'désactivé' ? 'Réactiver' : old?.statut === 'publié' ? 'Enregistrer la fiche' : 'Publier';
    actions.append(button(publishLabel,() => save('publié'),'primary'));
    form.append(actions);
    root.append(form);
  });
}

function detail(id) {
  return task(async () => {
    const item = await call('detail',{id});
    heading(item.titre,library);
    const paper = el('article',undefined,'paper');
    paper.append(el('h2',item.titre),el('p',[item.famille,item.sous_famille].filter(Boolean).join(' · ')));
    const data = parseContent(item.contenu);
    for (const name of new Set([...sections,...Object.keys(data)])) {
      if (typeof data[name] === 'string' && data[name]) paper.append(el('h3',name),el('p',data[name],'section'));
    }
    if (document.fullscreenEnabled && paper.requestFullscreen) {
      const full = button('Consulter en plein écran', () => paper.requestFullscreen().catch(() => {
        statusLine.textContent = 'Le plein écran est indisponible sur cet appareil.';
      }));
      const exit = button('Quitter le plein écran', () => document.exitFullscreen());
      exit.hidden = true;
      paper.addEventListener('fullscreenchange', () => { exit.hidden = document.fullscreenElement !== paper; });
      paper.prepend(exit);
      root.append(full);
    }
    root.append(paper);
  });
}

heading('Fiches formateur', returnToMenu);
task(async () => {
  let prepared;
  try { prepared = window.parent.__takeFormateur?.(window); } catch (_) {}
  session = prepared?.session || await ffFormateurSession();
  if (!session) throw new Error('Accès Formateur refusé.');
  if (prepared?.summaries) {
    const current = session;
    const items = await prepared.summaries;
    if (session !== current) throw new Error('Accès Formateur refusé.');
    if (Array.isArray(items)) summaries = items;
  }
  await renderLibrary();
});

window.addEventListener('storage', event => {
  if (event.key !== FF_GOOGLE_CREDENTIAL_KEY && event.key !== FF_DEVICE_KEY && event.key !== null) return;
  if (event.key === FF_DEVICE_KEY && event.newValue) return;
  clearVisit();
  heading('Fiches formateur', returnToMenu);
  statusLine.textContent = 'Accès Formateur refusé.';
});
