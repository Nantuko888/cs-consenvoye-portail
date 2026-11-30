'use strict';

$('anatomieAdminBack').onclick = () => view('home');
$('homeAnatomieAdmin').onclick = async () => {
  const session = rtnSession;
  if (!session || !rtnServerReady || signalAdminSession !== session) return;
  const root = $('anatomieAdminList');
  root.textContent = 'Chargement des schémas…';
  view('anatomieAdminView');
  try {
    const [file, config] = await Promise.all([
      fetch('anatomie-catalogue.json?v=1'),
      formationBridge('anatomie_catalog')
    ]);
    if (!file.ok || !Array.isArray(config?.excluded)) throw Error('Catalogue indisponible');
    const catalogue = await file.json();
    if (rtnSession !== session || signalAdminSession !== session) return;
    const excluded = new Set(config.excluded);
    const group = document.createDocumentFragment();
    for (const entry of catalogue) {
      const row = document.createElement('article');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-block-end:1px solid #aaa5';
      const title = document.createElement('span');
      title.textContent = entry.title + ' · p. ' + entry.page;
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'btn';
      let enabled = !excluded.has(entry.id);
      function display() {
        action.textContent = enabled ? 'Actif · Retirer' : 'Retiré · Réactiver';
        action.setAttribute('aria-label', (enabled ? 'Retirer ' : 'Réactiver ') + entry.title);
      }
      action.onclick = async () => {
        if (rtnSession !== session || signalAdminSession !== session) return;
        action.disabled = true;
        try {
          const result = await formationBridge('anatomie_set_enabled', {
            session, id: entry.id, enabled: String(!enabled)
          });
          if (rtnSession !== session || signalAdminSession !== session) return;
          if (result?.id !== entry.id || typeof result.enabled !== 'boolean') throw Error();
          enabled = result.enabled;
          display();
          $('anatomieAdminStatus').textContent = entry.title + (enabled ? ' réactivé.' : ' retiré.');
        } catch {
          $('anatomieAdminStatus').textContent = 'Impossible d’enregistrer ce changement.';
        } finally {
          action.disabled = false;
        }
      };
      display();
      row.append(title, action);
      group.append(row);
    }
    root.replaceChildren(group);
  } catch {
    if (rtnSession === session) root.textContent = 'Le catalogue administrateur est indisponible.';
  }
};
