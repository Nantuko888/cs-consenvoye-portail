'use strict';

const root = document.getElementById('app');
const statusLine = document.getElementById('status');
const sections = [
  'Objectifs et introduction', 'Définitions et classification', 'Mécanismes',
  'Signes et gravité', 'Conduite à tenir', 'Questions participatives',
  'Mise en pratique et évaluation'
];
const referencesSection = 'Références RTN';
const families = [
  'Détresses circulatoires', 'Détresses respiratoires', 'Détresses neurologiques',
  'Malaises et pathologies', 'Traumatismes', 'Brûlures', 'Atteintes circonstancielles',
  'Obstétrique et pédiatrie', 'Souffrance psychique'
];
const familyIds = ['circulatoires','respiratoires','neurologiques','malaises','traumatismes','brulures','circonstancielles','pediatrie','psychique'];
const chapters = [
  ['01', 'Attitude et comportement'],
  ['02', 'Protection et sécurité'],
  ['03', 'Hygiène et asepsie'],
  ['04', 'Bilans'],
  ['05', 'Urgences vitales', 'Détresses circulatoires', 'Détresses respiratoires', 'Détresses neurologiques'],
  ['06', 'Malaises et pathologies'],
  ['07', 'Traumatismes', 'Brûlures'],
  ['08', 'Atteintes circonstancielles et environnementales', 'Atteintes circonstancielles'],
  ['09', 'Souffrance psychique et comportements inhabituels', 'Souffrance psychique'],
  ['10', 'Relevage et brancardage'],
  ['11', 'Situations particulières', 'Obstétrique et pédiatrie'],
  ['12', 'Divers'],
  ['13', 'Formations'],
];
const attitudeTopics = [
  ['Citoyen de sécurité civile', 'Le citoyen de sécurité civile'],
  ['Enjeux et principes du secours', 'Enjeux et principes'],
  ['Attitude du secouriste', 'Attitude et comportement du secouriste'],
  ['Premier contact avec la victime', 'L’abord relationnel en pratique', 'Abord relationnel en pratique'],
  ['Relation avec l’enfant', 'Intervenir auprès d’un enfant'],
  ['Préservation du potentiel mental', 'Préservation du potentiel mental du secouriste'],
  ['Repérage de l’impact psychologique', 'Évaluation de l’impact psychologique'],
  ['Stabilisation de la victime en détresse psychologique', 'Stabiliser l’état psycho-physiologique d’une victime'],
  ['Écoute active', 'L’écoute active'],
  ['Respiration contrôlée', 'La respiration contrôlée'],
  ['Gestion de l’attention', 'La focalisation et la défocalisation attentionnelle', 'Focalisation/défocalisation attentionnelle'],
];
const protectionTopics = [
  ['Équipement de protection individuelle', 'Les équipements de protection individuelle', 'Équipements de protection individuelle', 'EPI'],
  ['Sécurité sur intervention', 'La sécurité sur intervention'],
  ['Dégagement d’urgence', 'Le dégagement d’urgence', 'Dégagement d\'urgence'],
  ['Sécurité sur intervention particulière', 'La sécurité sur intervention particulière'],
];
const hygieneTopics = [
  ['Accident d’exposition à un risque viral', 'Accident d’exposition au sang', 'AES'],
  ['Risque infectieux', 'Le risque infectieux'],
  ['Précautions standards contre le risque infectieux', 'Précautions standard contre le risque infectieux', 'Précautions standards'],
  ['Utilisation des emballages à élimination de déchets', 'Élimination des déchets', 'Gestion des déchets'],
  ['Lavage des mains', 'Le lavage des mains'],
  ['Friction des mains', 'Friction hydroalcoolique des mains', 'Friction hydroalcoolique'],
  ['Retrait des gants à usage unique', 'Retrait des gants'],
  ['Utilisation des détergents et désinfectants', 'Détergents et désinfectants'],
  ['Nettoyage et désinfection du matériel', 'Désinfection du matériel'],
  ['Nettoyage et désinfection d’un véhicule ou d’un local', 'Nettoyage et désinfection des véhicules et locaux', 'Désinfection du véhicule ou du local'],
  ['Précautions particulières contre le risque infectieux', 'Précautions particulières'],
  ['Équipement en moyens de protection contre les agents infectieux', 'Moyens de protection contre les agents infectieux', 'Équipements de protection contre les agents infectieux'],
];
const bilanTopics = [
  ['Généralités sur les bilans', 'Le bilan', 'Bilan secouriste'],
  ['Premier regard', 'Le premier regard', '1er regard'],
  ['Deuxième regard', 'Le deuxième regard', '2e regard', '2ème regard'],
  ['Troisième regard', 'Le troisième regard', '3e regard', '3ème regard'],
  ['Quatrième regard', 'Le quatrième regard', '4e regard', '4ème regard'],
  ['Surveillance de la victime', 'La surveillance de la victime'],
  ['Transmission du bilan', 'La transmission du bilan'],
  ['Retournement à deux secouristes', 'Retournement à 2 secouristes'],
  ['Retournement à un secouriste', 'Retournement à 1 secouriste'],
  ['Retrait d’un casque de protection', 'Retrait du casque', 'Retrait du casque de protection'],
  ['Libération des voies aériennes chez une victime non traumatisée', 'Libération des voies aériennes chez le non-traumatisé'],
  ['Libération des voies aériennes chez une victime traumatisée', 'Libération des voies aériennes chez le traumatisé'],
  ['Libération des voies aériennes chez une victime assise', 'Libération des voies aériennes en position assise'],
  ['Évaluation de la fonction respiratoire', 'Bilan respiratoire'],
  ['Mesure de la saturation pulsée en oxygène', 'Mesure de la saturation en oxygène', 'Oxymétrie de pouls', 'SpO2'],
  ['Évaluation de la fonction circulatoire', 'Bilan circulatoire'],
  ['Mesure de la pression artérielle', 'Mesure de la tension artérielle', 'Pression artérielle'],
  ['Réaliser un électrocardiogramme', 'Réalisation d’un électrocardiogramme', 'Électrocardiogramme', 'ECG'],
  ['Évaluation de la fonction neurologique', 'Bilan neurologique'],
  ['Mesure de la glycémie capillaire', 'Glycémie capillaire'],
  ['Mesure de la température', 'Prise de température'],
  ['Recherche de lésions', 'Recherche des lésions'],
  ['Mesure de la douleur', 'Évaluation de la douleur'],
];
const circulationTopics = [
  ['Hémorragies externes', 'Hémorragie externe'],
  ['Hémorragies extériorisées', 'Hémorragie extériorisée'],
  ['Compression manuelle', 'Compression directe'],
  ['Pansement compressif'],
  ['Garrot', 'Pose d’un garrot'],
  ['Gaze imbibée de substance hémostatique', 'Gaze hémostatique'],
  ['Techniques de réchauffement d’une victime', 'Réchauffement d’une victime'],
  ['Arrêt cardiaque', 'Arrêt cardio-respiratoire', 'ACR'],
  ['Arrêt cardiaque en équipe'],
  ['Arrêt cardiaque en sauveteur isolé', 'Arrêt cardiaque seul'],
  ['Compressions thoraciques', 'Massage cardiaque'],
  ['Utilisation d’un défibrillateur automatisé externe', 'Défibrillateur automatisé externe', 'DAE'],
  ['Détresse circulatoire'],
];
const respirationTopics = [
  ['La bouteille d’oxygène', 'Bouteille d’oxygène'],
  ['Administration d’oxygène par inhalation', 'Oxygénothérapie par inhalation'],
  ['Obstruction des voies aériennes', 'Obstruction des voies aériennes par un corps étranger', 'Étouffement'],
  ['Désobstruction par des claques dans le dos', 'Claques dans le dos'],
  ['Désobstruction par des compressions abdominales', 'Compressions abdominales'],
  ['Désobstruction par des compressions thoraciques'],
  ['Ventilation artificielle par un insufflateur manuel', 'Ventilation au BAVU', 'BAVU'],
  ['Ventilation artificielle par une méthode orale', 'Ventilation par une méthode orale'],
  ['Administration d’oxygène par insufflation', 'Oxygénothérapie par insufflation'],
  ['Mise en place d’une canule oropharyngée', 'Canule oropharyngée'],
  ['Aspiration de mucosité', 'Aspiration de mucosités', 'Aspiration des mucosités'],
  ['Détresse respiratoire'],
];
const neurologyTopics = [
  ['Perte de connaissance', 'Inconscience'],
  ['Perte de connaissance en équipe', 'Inconscience en équipe'],
  ['Perte de connaissance en sauveteur isolé', 'Inconscience en sauveteur isolé'],
  ['Position latérale de sécurité à deux secouristes', 'PLS à 2 secouristes', 'PLS à deux secouristes'],
  ['Position latérale de sécurité à un secouriste', 'PLS à 1 secouriste', 'PLS à un secouriste'],
  ['Détresse neurologique'],
];
const malaiseTopics = [
  ['Malaise et aggravation de maladie', 'Malaise ou aggravation d’une maladie', 'Malaise et aggravation d’une maladie'],
  ['Positions d’attente et de transport', 'Positions d’attente', 'Positions d’attente et transport'],
  ['Aide à la prise de médicaments', 'Aide à la prise d’un médicament'],
  ['Manœuvres physiques', 'Manoeuvres physiques'],
  ['Douleur thoracique (non traumatique)', 'Douleur thoracique non traumatique', 'Douleur thoracique'],
  ['Accident vasculaire cérébral', 'AVC', 'Accident vasculaire cérébral (AVC)'],
  ['Crise convulsive généralisée', 'Crise convulsive', 'Convulsions'],
  ['Crise d’asthme', 'Asthme'],
  ['Hypoglycémie', 'Malaise hypoglycémique', 'Malaise hypoglycémique chez le diabétique'],
  ['Réaction allergique grave', 'Anaphylaxie', 'Réaction anaphylactique'],
];
const traumaTopics = [
  ['Plaie', 'Plaies'],
  ['Pansement', 'Pose d’un pansement'],
  ['Maintien d’un pansement', 'Fixation d’un pansement'],
  ['Emballage au moyen d’un pansement stérile', 'Emballage avec un pansement stérile'],
  ['Amputation ou arrachement complet d’une partie du corps', 'Amputation et arrachement complet d’une partie du corps', 'Amputation traumatique'],
  ['Conditionner une partie du corps amputée ou arrachée', 'Conditionnement d’une partie du corps amputée ou arrachée'],
  ['Traumatisme de l’abdomen', 'Traumatisme abdominal'],
  ['Traumatisme du thorax', 'Traumatisme thoracique'],
  ['Traumatisme de la face et de la face antérieure du cou', 'Traumatisme de la face et du cou'],
  ['Traumatisme des membres', 'Traumatismes des membres'],
  ['Application de froid', 'Application du froid'],
  ['Immobilisation d’un membre supérieur au moyen d’écharpes', 'Immobilisation d’un membre supérieur avec des écharpes'],
  ['Réalignement de membre', 'Réalignement d’un membre'],
  ['Immobilisation d’un membre au moyen d’une attelle à dépression', 'Attelle à dépression'],
  ['Immobilisation d’un membre au moyen d’une attelle modulable', 'Attelle modulable'],
  ['Immobilisation d’un membre inférieur au moyen d’une attelle à traction', 'Attelle à traction'],
  ['Traumatisme du dos et du cou', 'Traumatisme du rachis'],
  ['Maintien de la tête en position neutre', 'Maintien tête en position neutre'],
  ['Pose d’un collier cervical', 'Collier cervical'],
  ['Pose de l’attelle cervico-thoracique', 'Attelle cervico-thoracique'],
  ['Immobilisation générale sur un plan dur', 'Immobilisation sur un plan dur', 'Plan dur'],
  ['Immobilisation générale sur un matelas à dépression', 'Immobilisation sur un matelas à dépression', 'Matelas à dépression'],
  ['Traumatisme du crâne', 'Traumatisme crânien'],
  ['Traumatisme du bassin', 'Traumatisme pelvien'],
  ['Contention pelvienne', 'Ceinture pelvienne'],
];
const childbirthTopics = [
  ['Accouchement inopiné', 'Accouchement imprévu'],
  ['Prise en charge du nouveau-né à la naissance', 'Prise en charge du nouveau-né'],
  ['Soin au cordon ombilical', 'Soins au cordon ombilical', 'Cordon ombilical'],
  ['Massage utérin'],
];
const environmentalTopics = [
  ['Accident électrique', 'Accidents électriques', 'Électrisation'],
  ['Noyade'],
  ['Accidents liés à la plongée', 'Accident de plongée'],
  ...childbirthTopics,
  ['Affections liées à la chaleur', 'Atteintes liées à la chaleur', 'Coup de chaleur'],
  ['Techniques de refroidissement d’une victime', 'Refroidissement d’une victime'],
  ['Hypothermie'],
  ['Gelures', 'Gelure'],
  ['Intoxications', 'Intoxication'],
  ['Intoxication en environnement toxique', 'Intoxications en environnement toxique'],
  ['Piqûres et morsures', 'Piqûres ou morsures'],
  ['Syndrome de suspension'],
  ['Pendaison, strangulation', 'Pendaison et strangulation'],
  ['Victimes d’explosion', 'Victime d’explosion', 'Explosion'],
  ['Compression de membre', 'Compression d’un membre'],
  ['Victimes d’avalanche', 'Victime d’avalanche', 'Avalanche'],
  ['Accidents liés à la foudre', 'Accident lié à la foudre', 'Foudroiement'],
];
const crisisTopics = [
  ['Les personnes en situation de crise', 'Personnes en situation de crise', 'Personne en situation de crise'],
  ['Prise en charge d’une personne en situation de crise', 'Prise en charge des personnes en situation de crise', 'Conduite à tenir face à une personne en situation de crise'],
];
const carryTopics = [
  ['Relevage et brancardage', 'Généralités sur le relevage et le brancardage'],
  ['Aide à la marche', 'Aider une victime à marcher'],
  ['Déplacement d’une victime à l’aide d’une chaise de transport', 'Déplacement avec une chaise de transport', 'Chaise de transport'],
  ['Déplacement d’une victime non valide', 'Déplacement d’une victime non-valide'],
  ['Préparation d’un dispositif de portage', 'Préparation du dispositif de portage'],
  ['Transfert d’une victime à l’aide d’une alèse portoir', 'Transfert avec une alèse portoir', 'Alèse portoir'],
  ['Relevage à l’aide d’un brancard cuillère', 'Relevage au brancard cuillère', 'Brancard cuillère'],
  ['Relevage à quatre secouristes', 'Relevage à 4 secouristes'],
  ['Relevage à trois secouristes', 'Relevage à 3 secouristes'],
  ['Relevage d’une victime en position particulière', 'Relevage en position particulière'],
  ['Arrimage de la victime', 'Arrimage d’une victime'],
  ['Brancardage à quatre secouristes', 'Brancardage à 4 secouristes'],
  ['Brancardage à trois secouristes', 'Brancardage à 3 secouristes'],
  ['Installation d’une victime dans un vecteur de transport', 'Installation dans un vecteur de transport', 'Installation dans le véhicule'],
];
const specialSituationTopics = [
  ['Situation à nombreuses victimes', 'Situation avec de nombreuses victimes', 'Nombreuses victimes', 'NOVI'],
  ['Repérage en cas de nombreuses victimes', 'Repérage des victimes', 'Repérage en situation à nombreuses victimes'],
];
const miscellaneousTopics = [
  ['Informations générales', 'Information générale'],
  ['Alerte', 'L’alerte', 'Alerter les secours', 'Alerte des secours'],
  ['Alerte et protection des populations', 'Alerte aux populations', 'Protection des populations'],
];
const formationTopics = [
  ['Obligations pour les formations', 'Obligations de formation', 'Obligations des formations'],
];
const chapterTopics = {
  '01': {topics:attitudeTopics, image:'attitude-sujets.webp', columns:4, rows:3},
  '02': {topics:protectionTopics, image:'protection-sujets.webp', columns:2, rows:2},
  '03': {topics:hygieneTopics, image:'hygiene-sujets.webp', columns:4, rows:3},
  '04': {topics:bilanTopics, image:'bilans-sujets.webp', columns:5, rows:5},
  '05-circulatoires': {topics:circulationTopics, image:'urgences-circulatoires.webp', columns:4, rows:4},
  '05-respiratoires': {topics:respirationTopics, image:'urgences-respiratoires.webp', columns:4, rows:3},
  '05-neurologiques': {topics:neurologyTopics, image:'urgences-neurologiques.webp', columns:3, rows:2},
  '06': {topics:malaiseTopics, image:'malaises-sujets.webp', columns:4, rows:3},
  '07-traumatismes': {topics:traumaTopics, image:'traumatismes-sujets.webp', columns:5, rows:5},
  '08-circonstancielles': {topics:environmentalTopics, image:'circonstancielles-sujets.webp', columns:5, rows:4},
  '09-psychique': {topics:crisisTopics, image:'souffrance-psychique-sujets.webp', columns:2, rows:2},
  '10': {topics:carryTopics, image:'relevage-sujets.webp', columns:4, rows:4},
  '11': {topics:specialSituationTopics, image:'situations-particulieres-sujets.webp', columns:2, rows:2},
  '11-pediatrie': {topics:childbirthTopics, image:'circonstancielles-sujets.webp', columns:5, rows:4, offset:3},
  '12': {topics:miscellaneousTopics, image:'divers-sujets.webp', columns:2, rows:2},
  '13': {topics:formationTopics, image:'formations-sujets.webp', columns:1, rows:1},
};
const home = 'revisions.html?v=interface-6';
// Valeurs publiques d’un même projet Google Cloud, après activation des API Drive et Picker.
// Restreindre la clé au domaine du portail et à l’API Google Picker.
const ficheDrive = {clientId:'', apiKey:'', projectNumber:''};
const ficheDriveScope = 'https://www.googleapis.com/auth/drive.file';
const ficheFileLimit = 256000;
let ficheDriveLibraries;
let session = '';
let summaries = null;
let illustrationsCache = null;
let illustrationsRequest = null;
let mode = 'grid';
let busy = false;
const reading = new Map();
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
  node.addEventListener('click', event => {
    if (event.isTrusted && typeof navigator.vibrate === 'function') navigator.vibrate(15);
    action.call(node, event);
  });
  return node;
}

function row(...nodes) {
  const node = el('div', undefined, 'row');
  node.append(...nodes);
  return node;
}

const visitId = String(Date.now());
let backAction = returnToMenu;
let depth = 0;
let restoringScreen = false;
let currentScreen = '';

history.replaceState({...history.state, ficheVisit:visitId, ficheDepth:0}, '');
window.addEventListener('popstate', event => {
  const state = event.state;
  if (state?.ficheVisit !== visitId || state.ficheDepth >= depth) return;
  depth = state.ficheDepth;
  restoringScreen = true;
  backAction();
});

function openScreen(back) {
  history.pushState({ficheVisit:visitId, ficheDepth:++depth}, '');
  backAction = back;
}

function heading(title, back, action, screen = title) {
  if (!restoringScreen && currentScreen && screen !== currentScreen) openScreen(back);
  backAction = back;
  restoringScreen = false;
  currentScreen = screen;
  const header = row(button('← Retour', () => depth ? history.back() : back()), el('h2', title));
  header.classList.add('module-head');
  if (action) header.append(action);
  previewObserver?.disconnect();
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

const previewCache = new Map();
const previewQueue = new Map();
const previewPending = new Map();
let previewScheduled = false;
let previewRequests = 0;

function showPreview(target, id, encoded) {
  if (!target.isConnected || target.dataset.previewId !== id || target.classList.contains('has-image')) return;
  if (typeof encoded !== 'string' || !/^[a-zA-Z0-9+/=]+$/.test(encoded)) {
    target.classList.add('preview-unavailable');
    return;
  }
  target.classList.remove('preview-unavailable');
  const img = target.tagName === 'IMG' ? target : el('img');
  img.alt = '';
  img.decoding = 'async';
  img.src = 'data:image/webp;base64,' + encoded;
  if (target !== img) {
    target.append(img);
    target.classList.add('has-image');
  }
}

function queuePreview(node) {
  if (!node.isConnected) return;
  const id = node.dataset.previewId;
  if (previewCache.has(id)) {
    showPreview(node,id,previewCache.get(id));
    return;
  }
  if (previewPending.has(id)) {
    previewPending.get(id).add(node);
    return;
  }
  if (!previewQueue.has(id)) previewQueue.set(id,new Set());
  previewQueue.get(id).add(node);
  if (!previewScheduled) {
    previewScheduled = true;
    setTimeout(flushPreviews,0);
  }
}

function flushPreviews() {
  previewScheduled = false;
  if (!session || previewRequests >= 2) return;
  const groups = [];
  for (const [id,nodes] of previewQueue) {
    previewQueue.delete(id);
    const connected = new Set([...nodes].filter(node => node.isConnected && node.dataset.previewId === id));
    if (!connected.size) continue;
    groups.push([id,connected]);
    previewPending.set(id,connected);
    if (groups.length === 8) break;
  }
  if (!groups.length) return;
  previewRequests++;
  call('apercus',{ids:JSON.stringify(groups.map(([id])=>id))}).then(results => {
    if (!results || !session) return;
    for (const [id,nodes] of groups) {
      if (previewPending.get(id) !== nodes) continue;
      const encoded = Object.hasOwn(results,id) ? results[id] : null;
      previewCache.set(id,encoded);
      for (const node of nodes) showPreview(node,id,encoded);
    }
  }).catch(() => {
    for (const [id,nodes] of groups) {
      if (previewPending.get(id) !== nodes) continue;
      for (const node of nodes) showPreview(node,id,null);
    }
  }).finally(() => {
    for (const [id,nodes] of groups) {
      if (previewPending.get(id) === nodes) previewPending.delete(id);
    }
    previewRequests--;
    flushPreviews();
  });
}

const previewObserver = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries=>{
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    previewObserver.unobserve(entry.target);
    queuePreview(entry.target);
  }
},{rootMargin:'90px'}) : null;

function registerPreview(node,id) {
  if (!id) return;
  node.dataset.previewId = id;
  if (previewCache.has(id)) {
    queueMicrotask(()=>showPreview(node,id,previewCache.get(id)));
  } else if (previewObserver) {
    previewObserver.observe(node);
  } else {
    queuePreview(node);
  }
}

function banner(id,isFamily=false) {
  const node=el('img',undefined,isFamily?'fiche-bandeau famille-bandeau':'fiche-bandeau');
  node.alt = '';
  registerPreview(node,id);
  return node;
}

function chapterArt(chapter, cover = false, topicIndex = null) {
  const [id, title] = chapter;
  const node = el('span', undefined, cover ? 'chapter-art chapter-cover' : 'chapter-art chapter-tile');
  node.setAttribute('aria-hidden', 'true');
  const image = topicIndex === null ? el('img') : el('span', undefined, 'chapter-topic-image');
  if (topicIndex === null) {
    image.src = 'formateur-chapitres/' + id + '.webp';
    image.alt = '';
    if (!cover) image.loading = 'lazy';
  } else {
    const sheet = chapterTopics[id];
    const tile = topicIndex + (sheet.offset || 0);
    image.style.backgroundImage = 'url("formateur-chapitres/' + sheet.image + '")';
    image.style.backgroundSize = sheet.columns * 100 + '% ' + sheet.rows * 100 + '%';
    const horizontal = (tile % sheet.columns) * 100 / Math.max(1, sheet.columns - 1);
    const vertical = Math.floor(tile / sheet.columns) * 100 / Math.max(1, sheet.rows - 1);
    image.style.backgroundPosition = horizontal + '% ' + vertical + '%';
  }
  node.append(el('span', title, 'chapter-art-title'));
  node.insertAdjacentHTML('beforeend', '<svg class="chapter-pulse" viewBox="0 0 220 14" preserveAspectRatio="none"><path d="M0 9H28l5-3 5 5 6-9 5 12 4-5h167" fill="none" stroke="#e8474a" stroke-width="1.2"/></svg>');
  node.append(image);
  return node;
}

function hypoglycemiaImage(item) {
  if (normalize(item.titre) !== 'hypoglycemie' ||
      normalize(item.famille) !== 'malaises et pathologies') return null;
  const image = el('img');
  image.src = 'formateur-chapitres/hypoglycemie.webp';
  image.alt = '';
  return image;
}

function art(illustrationId) {
  const node = el('span', undefined, 'art');
  node.setAttribute('aria-hidden', 'true');
  node.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3h11l5 5v21H8zM19 3v6h5M12 14h8m-8 5h8m-8 5h6"/></svg>';
  registerPreview(node,illustrationId);
  return node;
}

function card(item, action, secondary, illustration = null) {
  const node = button('', action, 'fiche-card');
  const label = el('span', undefined, 'label');
  label.append(el('strong', item.titre));
  if (secondary) label.append(el('small', secondary));
  const image = item.illustration_id ? null : hypoglycemiaImage(item);
  if (image) {
    illustration = el('span', undefined, 'art has-image');
    illustration.append(image);
  }
  node.append(illustration || art(item.illustration_id), label);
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

async function task(action, loading) {
  if (busy) return;
  busy = true;
  root.inert = true;
  statusLine.textContent = '';
  const indicator = loading ? setTimeout(() => { statusLine.textContent = loading; }, 350) : null;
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
  reading.clear();
  previewCache.clear();
  previewQueue.clear();
  previewPending.clear();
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
  renderLibrary();
}

function familyBannerId(family) {
  const id = familyIds[families.indexOf(family)];
  return id ? 'famille-' + id : '';
}

function chapterForFamily(family) {
  const name = normalize(family || '');
  return chapters.find(([, ...names]) => names.some(title => normalize(title) === name)) ||
    chapters[11];
}

function loadReading(item) {
  if (!reading.has(item.id)) {
    const request = call('detail',{id:item.id}).catch(error => {
      if (reading.get(item.id) === request) reading.delete(item.id);
      throw error;
    });
    reading.set(item.id,request);
  }
  return reading.get(item.id);
}

function renderLibrary(chapter = null, family = '', subgroup = '') {
  const items = summaries || [];
  const chapterItems = chapter ? items.filter(item => chapterForFamily(item.famille) === chapter) : items;
  const familyNames = chapter ? [...new Set([...families, ...chapterItems
    .filter(item => item.statut !== 'désactivé').map(item => item.famille)]
    .filter(name => name && chapterForFamily(name) === chapter))] : [];
  const chapterTitle = chapter?.[1];
  const groupedFamilies = familyNames.some(name => normalize(name) !== normalize(chapterTitle));
  const back = subgroup ? () => renderLibrary(chapter, family) :
    family ? () => renderLibrary(chapter) : chapter ? library : returnToMenu;
  heading(subgroup || family || chapterTitle || 'Les 13 chapitres', back,
    button('Gestion', () => manage(() => renderLibrary(chapter, family, subgroup)), 'primary'),
    JSON.stringify([chapter?.[0], family, subgroup]));
  statusLine.textContent = '';
  const familyCover = family && familyBannerId(family) ? banner(familyBannerId(family),true) : null;
  if (familyCover) root.append(familyCover);
  else if (chapter) root.append(chapterArt(chapter, true));

  const search = el('input');
  search.type = 'search';
  search.placeholder = 'Rechercher une fiche…';
  search.setAttribute('aria-label','Rechercher une fiche');
  const grid = el('div');
  const views = ['grid','list'].map((view,index) => {
    const control = button(index ? 'Liste' : 'Mosaïque', () => {
      mode = view;
      try { localStorage.setItem('cs_fiches_formateur_vue',view); } catch (_) {}
      display();
    });
    return [view,control];
  });
  const switcher = row(...views.map(([,control]) => control));
  switcher.style.marginTop = '8px';
  root.append(search,switcher,grid);

  function openSubject(item) {
    detail(item, () => renderLibrary(chapter, family, subgroup));
  }

  function presetTopicCards(presetKey, topics, query, remainingItems) {
    const cards = [];
    const candidates = family ? chapterItems.filter(item =>
      normalize(item.famille) === normalize(family) ||
      (normalize(item.famille) === normalize(chapterTitle) &&
      (!item.sous_famille || normalize(item.sous_famille) === normalize(family)))) : chapterItems;
    const sharedChildbirth = presetKey === '08-circonstancielles'
      ? items.filter(item => normalize(item.famille) === 'obstetrique et pediatrie')
      : presetKey === '11-pediatrie'
        ? items.filter(item => chapterForFamily(item.famille)[0] === '08') : [];
    for (const [index, [title, ...aliases]] of topics.entries()) {
      const names = [title, ...aliases].map(normalize);
      const related = sharedChildbirth.length &&
        childbirthTopics.some(([childbirthTitle]) => childbirthTitle === title)
        ? [...candidates, ...sharedChildbirth] : candidates;
      const matching = related.filter(item => item.statut !== 'désactivé' &&
        names.includes(normalize(item.titre).trim()));
      for (const item of matching) remainingItems.delete(item);
      if (!names.some(name => name.includes(query)) &&
          !normalize(chapterTitle).includes(query)) continue;
      const item = matching.find(item => item.statut === 'publié') || matching[0];
      function open() {
        const targetFamily = family || chapterTitle;
        const saved = item || summaries?.find(entry => entry.statut !== 'désactivé' &&
          normalize(entry.famille) === normalize(targetFamily) &&
          normalize(entry.titre) === normalize(title));
        if (saved) return openSubject(saved);
        const returnToChapter = () => renderLibrary(chapter, family, subgroup);
        heading(title, returnToChapter, button('Gestion', () => manage(open), 'primary'));
        const panel = el('div', undefined, 'panel');
        const importFile = file => task(async () => {
          const data = await readFicheFile(file, true);
          if (!panel.isConnected) return;
          const imported = importForSubject(data, title, aliases, targetFamily, chapterTitle, subgroup);
          renderEdit(null, '', '', open, imported, true);
        });
        const controls = row(filePicker('Importer dans cette fiche', importFile));
        if (ficheDrive.clientId && ficheDrive.apiKey && ficheDrive.projectNumber) {
          controls.append(driveFichePicker(importFile));
        }
        panel.append(controls);
        root.append(panel);
      }
      const illustration = item?.illustration_id ? null : chapterArt([presetKey,title], false, index);
      const cardItem = {...item,titre:title,famille:item?.famille || chapterTitle};
      cards.push(card(cardItem, open, item ? 'Ouvrir la fiche' : 'Fiche à importer',
        illustration));
    }
    return cards;
  }

  function display() {
    for (const art of grid.querySelectorAll('.art')) previewObserver?.unobserve(art);
    grid.className = 'cards' + (mode === 'list' ? ' list' : '');
    for (const [view,control] of views) control.setAttribute('aria-pressed',String(mode===view));
    const query = normalize(search.value.trim());
    if (!chapter && !query) {
      grid.replaceChildren(...chapters.map(entry => card(
        {titre:entry[1]}, () => renderLibrary(entry), '', chapterArt(entry)
      )));
      return;
    }
    const presetKey = family ? chapter?.[0] + '-' + familyIds[families.indexOf(family)] : chapter?.[0];
    const presets = chapterTopics[presetKey];
    const showGroups = chapter && !family && !query && groupedFamilies;
    const familyCards = showGroups ? familyNames
      .filter(name => !presets || normalize(name) !== normalize(chapterTitle))
      .map(name => card(
        {titre:name,illustration_id:familyBannerId(name)}, () => renderLibrary(chapter, name), 'Voir les sujets'
      )) : [];
    if (showGroups && !presets) {
      grid.replaceChildren(...familyCards);
      return;
    }
    const remainingItems = new Set(chapterItems);
    const presetCards = presets && !subgroup
      ? presetTopicCards(presetKey, presets.topics, query, remainingItems) : [];
    const matches = [...remainingItems].filter(item => (!family || item.famille === family) &&
      (!showGroups || normalize(item.famille) === normalize(chapterTitle)) &&
      (!subgroup || item.sous_famille === subgroup) && item.statut !== 'désactivé' &&
      normalize([item.titre,item.famille,item.sous_famille].join(' ')).includes(query));
    const topics = new Map();
    const groups = new Set();
    for (const item of matches) {
      if (chapter && !subgroup && !query && item.sous_famille) {
        groups.add(item.sous_famille);
      } else {
        const key = item.illustration_id || normalize(item.famille + '/' + item.titre);
        if (!topics.has(key) || item.statut === 'publié') topics.set(key,item);
      }
    }
    const controls = [...presetCards, ...familyCards];
    for (const name of groups) controls.push(card(
      {titre:name,illustration_id:familyBannerId(family)}, () => renderLibrary(chapter, family, name),
      'Voir les sujets', familyBannerId(family) ? null : chapterArt([chapter[0],name])
    ));
    const ordered = [...topics.values()].sort((a,b) =>
      (a.illustration_id || a.titre).localeCompare(b.illustration_id || b.titre,'fr'));
    for (const item of ordered) controls.push(card(
      item, () => openSubject(item), 'Ouvrir la fiche',
      item.illustration_id ? null : chapterArt([(chapter || chapterForFamily(item.famille))[0],item.titre])
    ));
    grid.replaceChildren(...controls);
    if (!controls.length) grid.append(el('p',query ? 'Aucune fiche correspondante.' : 'Aucun sujet disponible.'));
  }

  search.addEventListener('input',display);
  display();
  if (chapter) {
    const firstPreviews = [...grid.querySelectorAll('.art[data-preview-id]')].slice(0,4);
    if (familyCover) firstPreviews.unshift(familyCover);
    for (const preview of firstPreviews) {
      previewObserver?.unobserve(preview);
      queuePreview(preview);
    }
    chapterItems.filter(item => (!family || item.famille === family) && item.statut === 'publié' &&
      (!subgroup || item.sous_famille === subgroup))
      .slice(0,2).forEach(item => loadReading(item).catch(() => {}));
  }
}

function manage(back = library) {
  return task(() => renderManage(back));
}

async function renderManage(back) {
  const items = await loadSummaries();
  heading('Gestion des fiches', back);
  const createImport = filePicker('Importer une fiche', file => task(async () => {
    const data = await readFicheFile(file, true);
    renderEdit(null, '', '', manage, data);
  }));
  const template = el('a', 'Modèle JSON');
  template.href = 'modele-fiche-formateur.json';
  template.download = 'modele-fiche-formateur.json';
  root.append(row(button('Créer une fiche', () => edit(), 'primary'), createImport,
    button('Bibliothèque d’illustrations', assets), template));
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
    if (!items.length) {
      root.append(el('p','Aucune illustration disponible.'));
      return;
    }
    const familyFilter=select('Famille',[['','Toutes les familles'],...families.map(f=>[f,f])]);
    const cover=el('div');
    const grid=el('div',undefined,'cards');
    root.append(familyFilter,cover,grid);
    function display() {
      previewObserver?.disconnect();
      cover.replaceChildren();
      const id = familyBannerId(familyFilter.value);
      if (id) cover.append(banner(id,true));
      const matches=items.filter(item=>!familyFilter.value||item.famille===familyFilter.value);
      grid.replaceChildren(...matches.map(item=>card({...item,illustration_id:item.id},
        ()=>edit('',item.id), item.disponible?'Disponible':'Liée à une fiche')));
    }
    familyFilter.addEventListener('change',display);
    display();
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

function formattedText(node, text) {
  const pattern = /\[(surligne|souligne)\]([\s\S]*?)\[\/\1\]/g;
  let end = 0;
  for (const match of text.matchAll(pattern)) {
    node.append(text.slice(end, match.index));
    const emphasis = el(match[1] === 'surligne' ? 'mark' : 'u');
    emphasis.textContent = match[2];
    node.append(emphasis);
    end = match.index + match[0].length;
  }
  node.append(text.slice(end));
  return node;
}

function dialogScreen(dialog, title, restoreContent = () => {}) {
  const pageBack = backAction;
  const pageScroll = window.scrollY;
  const focused = document.activeElement;
  dialog.setAttribute('aria-label',title);
  root.append(dialog);
  dialog.showModal();
  openScreen(() => {
    dialog.close();
    restoreContent();
    dialog.remove();
    backAction = pageBack;
    restoringScreen = false;
    window.scrollTo(0,pageScroll);
    if (focused instanceof HTMLElement) focused.focus({preventScroll:true});
  });
  dialog.addEventListener('cancel', event => {
    event.preventDefault();
    history.back();
  });
}

function enlargeSection(name, original) {
  const dialog = el('dialog',undefined,'fiche-editor');
  const area = el('textarea');
  area.value = original.value;
  area.setAttribute('aria-label',name);
  const preview = el('article',undefined,'paper editor-preview');
  function updatePreview() {
    preview.replaceChildren();
    appendSection(preview,area.value);
  }
  function format(tag) {
    const {selectionStart:start,selectionEnd:end} = area;
    if (start === end) return;
    const opening = '[' + tag + ']';
    const closing = '[/' + tag + ']';
    const selected = area.value.slice(start,end);
    if (area.value.slice(start-opening.length,start) === opening &&
        area.value.slice(end,end+closing.length) === closing) {
      area.setRangeText(selected,start-opening.length,end+closing.length,'select');
    } else {
      area.setRangeText(opening + selected + closing,start,end);
      area.setSelectionRange(start+opening.length,end+opening.length);
    }
    area.focus();
    updatePreview();
  }
  const toolbar = row(
    button('Surligner',() => format('surligne')),
    button('Souligner',() => format('souligne')),
    button('Appliquer et revenir',() => {
      original.value = area.value;
      history.back();
    },'primary'),
    button('Annuler',() => history.back())
  );
  area.addEventListener('input',updatePreview);
  dialog.append(el('h2',name),toolbar,area,el('h3','Aperçu de la mise en forme'),preview);
  updatePreview();
  dialogScreen(dialog,name);
  area.focus();
}

function appendSection(paper,text) {
  function cells(line) {
    const row=line.trim();
    if (!row.startsWith('|') || !row.endsWith('|')) return [];
    return row.slice(1,-1).split('|').map(value=>value.trim());
  }

  const lines=text.split('\n');
  const paragraphs=[];
  const flushText=()=>{
    if (paragraphs.some(line=>line.trim())) {
      paper.append(formattedText(el('p',undefined,'section'),paragraphs.join('\n').trim()));
    }
    paragraphs.length=0;
  };

  let index=0;
  while (index < lines.length) {
    const headers=cells(lines[index]);
    const separator=cells(lines[index+1] || '');
    const firstRow=cells(lines[index+2] || '');
    if (headers.length < 2 || !headers.every(Boolean) || separator.length !== headers.length ||
        !separator.every(cell=>/^:?-{3,}:?$/.test(cell)) || firstRow.length !== headers.length) {
      paragraphs.push(lines[index++]);
      continue;
    }
    flushText();
    const isPied=headers[0].toLowerCase()==='lettre' && headers.length===3;
    const table=el('table',undefined,isPied?'fiche-table pied':'fiche-table');
    const header=el('tr');
    for (const title of headers) {
      const cell=el('th',title);
      cell.scope='col';
      header.append(cell);
    }
    const thead=el('thead');
    thead.append(header);
    const tbody=el('tbody');
    table.append(thead,tbody);
    index+=2;
    while (index < lines.length) {
      const values=cells(lines[index]);
      if (values.length !== headers.length) break;
      const row=el('tr');
      values.forEach((value,i)=>{
        const cell=formattedText(el(isPied && i===0?'th':'td'),value);
        if (isPied && i===0) cell.scope='row';
        row.append(cell);
      });
      tbody.append(row);
      index++;
    }
    paper.append(table);
  }
  flushText();
}

function appendReadingContent(paper,item,data) {
  paper.append(el('h2',item.titre),el('p',[item.famille,item.sous_famille].filter(Boolean).join(' · ')));
  for (const name of new Set([...sections,...Object.keys(data)])) {
    if (name === referencesSection || typeof data[name] !== 'string' || !data[name].trim()) continue;
    paper.append(el('h3',name));
    appendSection(paper,data[name]);
  }
}

function filePicker(label, onFile) {
  const input = el('input');
  input.type = 'file';
  input.accept = '.json,application/json';
  input.hidden = true;
  input.addEventListener('change', () => {
    const file = input.files[0];
    input.value = '';
    if (file) onFile(file);
  });
  const control = el('span');
  control.append(button(label, () => input.click()), input);
  return control;
}

function loadFicheDriveLibraries() {
  if (ficheDriveLibraries) return ficheDriveLibraries;
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = el('script');
      const fail = () => {
        clearTimeout(timeout);
        script.remove();
        reject(Error('Google Drive est indisponible. Réessaie.'));
      };
      const timeout = setTimeout(fail, 15000);
      script.src = src;
      script.async = true;
      script.onload = () => { clearTimeout(timeout); resolve(); };
      script.onerror = fail;
      document.head.append(script);
    });
  }
  ficheDriveLibraries = Promise.all([
    window.google?.accounts?.oauth2 || loadScript('https://accounts.google.com/gsi/client'),
    (window.gapi ? Promise.resolve() : loadScript('https://apis.google.com/js/api.js')).then(() => {
      if (window.google?.picker) return;
      return new Promise((resolve, reject) => {
        const fail = () => reject(Error('Le sélecteur Google Drive est indisponible. Réessaie.'));
        window.gapi.load('picker', {callback:resolve, onerror:fail, timeout:15000, ontimeout:fail});
      });
    })
  ]).catch(error => { ficheDriveLibraries = null; throw error; });
  return ficheDriveLibraries;
}

function driveFichePicker(onFile) {
  const control = button('Choisir dans Google Drive', () => {
    if (!window.google?.picker || !window.google?.accounts?.oauth2) {
      prepare(true);
      return;
    }
    let selected;
    task(async () => {
      const token = await new Promise((resolve, reject) => {
        const oauth = window.google.accounts.oauth2;
        oauth.initTokenClient({
          client_id: ficheDrive.clientId,
          scope: ficheDriveScope,
          include_granted_scopes: false,
          callback: result => {
            if (result.error === 'access_denied') { resolve(null); return; }
            if (!result.access_token || !oauth.hasGrantedAllScopes(result, ficheDriveScope)) {
              reject(Error('L’autorisation Google Drive n’a pas été accordée.'));
              return;
            }
            resolve(result.access_token);
          },
          error_callback: error => {
            if (error.type === 'popup_closed') { resolve(null); return; }
            reject(Error('Impossible d’ouvrir la connexion Google Drive. Vérifie que le navigateur autorise les fenêtres pop-up du portail.'));
          }
        }).requestAccessToken({prompt:''});
      });
      if (!token || !control.isConnected) return;
      selected = await pickFicheFromDrive(token);
    }).then(() => {
      if (selected && control.isConnected) onFile(selected);
    });
  });
  function prepare(showResult) {
    control.disabled = true;
    loadFicheDriveLibraries().then(() => {
      if (showResult && control.isConnected) statusLine.textContent = 'Google Drive est prêt. Clique à nouveau pour ouvrir le sélecteur.';
    }).catch(error => {
      if (showResult && control.isConnected) statusLine.textContent = error.message;
    }).finally(() => { control.disabled = false; });
  }
  prepare(false);
  return control;
}

async function pickFicheFromDrive(token) {
  const picker = window.google.picker;
  const file = await new Promise((resolve, reject) => {
    const view = new picker.DocsView().setIncludeFolders(true).setMode(picker.DocsViewMode.LIST);
    new picker.PickerBuilder().addView(view).setOAuthToken(token)
      .setDeveloperKey(ficheDrive.apiKey).setAppId(ficheDrive.projectNumber)
      .setOrigin(location.origin).setLocale('fr').setTitle('Choisir le fichier JSON de la fiche')
      .setCallback(result => {
        const action = result[picker.Response.ACTION];
        if (action === picker.Action.CANCEL) resolve(null);
        if (action === picker.Action.PICKED) resolve(result[picker.Response.DOCUMENTS]?.[0]);
        if (action === picker.Action.ERROR) reject(Error('Le sélecteur Google Drive est indisponible.'));
      }).build().setVisible(true);
  });
  if (!file) return null;
  const name = file[picker.Document.NAME];
  if (!/\.json$/i.test(name || '')) throw Error('Choisis un fichier au format JSON.');
  if (file[picker.Document.SIZE_BYTES] > ficheFileLimit) throw Error('Le fichier JSON dépasse 256 ko.');
  const id = file[picker.Document.ID];
  if (!id) throw Error('Impossible d’identifier le fichier dans Google Drive.');
  const url = 'https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(id) + '?alt=media&supportsAllDrives=true';
  const headers = {Authorization:'Bearer ' + token};
  if (file.resourceKey) headers['X-Goog-Drive-Resource-Keys'] = id + '/' + file.resourceKey;
  const response = await fetch(url, {headers, signal:AbortSignal.timeout(20000)});
  if (!response.ok) throw Error('Impossible de lire ce fichier dans Google Drive. Vérifie les droits du compte sélectionné.');
  return response.blob();
}

async function readFicheFile(file, complete) {
  if (file.size > ficheFileLimit) throw Error('Le fichier JSON dépasse 256 ko.');
  let data;
  try {
    data = JSON.parse((await file.text()).replace(/^\uFEFF/, ''));
  } catch (_) {
    throw Error('Fichier illisible. Choisis une fiche au format JSON.');
  }
  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  if (!isObject(data) || (Object.hasOwn(data, 'version') && data.version !== 1)) {
    throw Error('Format de fiche invalide. Utilise le modèle JSON version 1.');
  }

  const allowedFields = ['version', 'titre', 'famille', 'sous_famille', 'contenu'];
  for (const key of Object.keys(data)) {
    if (!allowedFields.includes(key)) throw Error('Champ inconnu dans le fichier « ' + key + ' ».');
  }
  for (const [key, max] of [['titre', 160], ['famille', 120], ['sous_famille', 120]]) {
    if (!Object.hasOwn(data, key)) continue;
    if (typeof data[key] !== 'string' || data[key].length > max || (!data[key].trim() && key !== 'sous_famille')) {
      throw Error('Valeur invalide pour le champ « ' + key + ' ».');
    }
    data[key] = data[key].trim();
  }
  if (Object.hasOwn(data, 'contenu')) {
    if (!isObject(data.contenu)) throw Error('Le champ « contenu » doit contenir les sections de la fiche.');
    for (const [name, value] of Object.entries(data.contenu)) {
      if (!sections.includes(name)) throw Error('Section inconnue « ' + name + ' ».');
      if (typeof value !== 'string') throw Error('La section « ' + name + ' » doit être du texte.');
    }
    if (JSON.stringify(data.contenu).length > 49000) throw Error('Le contenu de la fiche est trop long.');
  }
  if (complete && (!data.titre || !data.famille || !Object.values(data.contenu || {}).some(text => text.trim()))) {
    throw Error('Une fiche complète doit contenir un titre, une famille et au moins une section rédigée.');
  }
  if (!complete && !['titre', 'famille', 'sous_famille'].some(key => Object.hasOwn(data, key)) &&
      !Object.keys(data.contenu || {}).length) {
    throw Error('Le fichier ne contient aucun champ à modifier.');
  }
  return data;
}

function importForSubject(data, title, aliases, family, chapterTitle, subgroup) {
  const match = value => normalize(value).replace(/[‘’]/g, "'");
  if (![title, ...aliases].map(match).includes(match(data.titre))) {
    throw Error('Ce fichier correspond à « ' + data.titre + ' ». Choisis le fichier de « ' + title + ' ».');
  }
  if (![family, chapterTitle].map(match).includes(match(data.famille))) {
    throw Error('Le fichier « ' + data.titre + ' » appartient à la famille « ' + data.famille + ' ».');
  }
  return {...data, titre:title, famille:family, sous_famille:subgroup};
}

function edit(id = '', illustrationId = '', back = manage) {
  return task(async () => {
    const old = id ? await call('edit', {id}) : null;
    renderEdit(old, id, illustrationId, back);
  });
}

function renderEdit(old, id, illustrationId, back, imported = null, fromSubject = false) {
  let illustrations = illustrationsCache || [];
  heading(old ? 'Modifier la fiche' : fromSubject ? 'Importer · ' + imported.titre : 'Créer une fiche',
    back, button('Aperçu de la fiche',openPreview));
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
    const options = [...new Set([...chapters.map(([, title]) => title), ...families,
      ...illustrations.map(item => item.famille), old?.famille, currentFamily].filter(Boolean))];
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
    if (fromSubject) return;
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
  const cover=el('div');
  function showSelectedBanner() {
    const id=illustration.value;
    cover.replaceChildren(...(id?[banner(id)]:[]));
  }
  illustration.addEventListener('change',showSelectedBanner);
  form.append(field('Illustration',illustration),cover,field('Titre',title),field('Famille',family),field('Sous-famille',sub));
  showSelectedBanner();
  const previous = parseContent(old?.contenu);
  delete previous[referencesSection];
  const areas = new Map();
  for (const name of sections) {
    const area = el('textarea');
    area.value = typeof previous[name] === 'string' ? previous[name] : '';
    areas.set(name,area);
    area.id = 'section-' + areas.size;
    const label = el('label',name);
    label.htmlFor = area.id;
    const controls = row(label,button('Agrandir',() => enlargeSection(name,area)));
    controls.lastChild.setAttribute('aria-label','Agrandir — ' + name);
    form.append(controls,area);
  }

  const importFeedback = el('p');
  importFeedback.setAttribute('role', 'status');
  function applyImport(data, replace) {
    if (replace) {
      for (const name of Object.keys(previous)) delete previous[name];
      for (const area of areas.values()) area.value = '';
      sub.value = '';
    }
    if (Object.hasOwn(data, 'titre')) title.value = data.titre;
    if (Object.hasOwn(data, 'sous_famille')) sub.value = data.sous_famille;
    if (Object.hasOwn(data, 'famille')) fillChoices(data.famille);
    for (const [name, value] of Object.entries(data.contenu || {})) areas.get(name).value = value;
    importFeedback.textContent = 'Champs importés. Vérifie la fiche avant de l’enregistrer.';
  }
  if (old) {
    const imports = row();
    imports.append(
      filePicker('Importer des champs', file => task(async () => {
        const data = await readFicheFile(file, false);
        if (form.isConnected) applyImport(data, false);
      })),
      filePicker('Remplacer par un fichier', file => task(async () => {
        const data = await readFicheFile(file, true);
        if (!form.isConnected) return;
        applyImport(data, true);
        openPreview();
      }))
    );
    form.prepend(imports, importFeedback);
  }
  if (imported) {
    form.prepend(importFeedback);
    applyImport(imported, true);
    if (fromSubject) {
      title.readOnly = true;
      family.disabled = true;
      sub.readOnly = true;
    }
  }

  function openPreview() {
    const preview=el('dialog',undefined,'fiche-preview');
    preview.setAttribute('aria-label','Aperçu de la fiche');
    const close=button('← Retour à la modification',()=>history.back());
    const paper=el('article',undefined,'paper');
    if (illustration.value) paper.append(banner(illustration.value));
    const data={...previous};
    for (const [name,area] of areas) data[name]=area.value;
    appendReadingContent(paper,{
      titre:title.value.trim() || 'Aperçu de la fiche',
      famille:family.value,
      sous_famille:sub.value.trim()
    },data);
    preview.append(row(close),paper);
    dialogScreen(preview,'Aperçu de la fiche');
  }

  function save(statut) {
    if (!form.reportValidity()) return;
    const content = {...previous};
    for (const [name, area] of areas) {
      if (area.value.trim()) content[name] = area.value.trim();
      else delete content[name];
    }
    const hasVisibleContent = Object.entries(content).some(([name,text]) =>
      name !== referencesSection && typeof text === 'string' && text.trim());
    if (statut === 'publié' && !hasVisibleContent) {
      statusLine.textContent = 'Renseigne au moins une section avant de publier.';
      return;
    }
    const fields = {
      titre:title.value.trim(),famille:family.value,sous_famille:sub.value.trim(),
      illustration_id:illustration.value,statut
    };
    const serializedContent = Object.keys(content).length ? JSON.stringify(content) : '';
    if (serializedContent.length > 49000) {
      statusLine.textContent = 'Le contenu de la fiche est trop long.';
      return;
    }
    const payload = JSON.stringify({
      ...fields,id,date_modification:old?.date_modification,contenu:serializedContent
    });
    return task(async () => {
      const saved = await call('save',{payload});
      reading.delete(saved?.id || id);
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
      history.back();
    }, 'Enregistrement…');
  }

  function confirmDelete() {
    const confirmation = el('dialog', undefined, 'fiche-delete');
    let confirmed = false;
    const cancel = button('Annuler', () => history.back());
    cancel.autofocus = true;
    const confirm = button('Supprimer définitivement', () => {
      confirmed = true;
      history.back();
    }, 'primary');
    confirmation.append(
      el('h3', 'Supprimer « ' + old.titre + ' » ?'),
      el('p', 'La fiche sera supprimée définitivement.'),
      row(cancel, confirm)
    );
    dialogScreen(confirmation, 'Confirmer la suppression', () => {
      if (!confirmed) return;
      queueMicrotask(() => task(async () => {
        await call('delete', {id, date_modification: old.date_modification});
        reading.delete(id);
        if (summaries) summaries = summaries.filter(item => item.id !== id);
        illustrationsCache = null;
        illustrationsRequest = null;
        history.back();
      }, 'Suppression…'));
    });
    cancel.focus();
  }

  form.addEventListener('submit',event => event.preventDefault());
  const actions = row();
  if (!old || old.statut === 'brouillon') actions.append(button('Enregistrer le brouillon', () => save('brouillon')));
  if (old?.statut === 'publié') actions.append(button('Désactiver',() => save('désactivé')));
  if (old?.statut === 'désactivé') actions.append(button('Enregistrer sans réactiver',() => save('désactivé')));
  const publishLabel = old?.statut === 'désactivé' ? 'Réactiver' : old?.statut === 'publié' ? 'Enregistrer la fiche' : 'Publier';
  actions.append(button(publishLabel,() => save('publié'),'primary'));
  if (old?.suppression_disponible === true) actions.append(button('Supprimer', confirmDelete, 'danger'));
  form.append(actions);
  root.append(form);
}

async function detail(summary,back) {
  heading(summary.titre,back);
  statusLine.textContent = '';
  const paper = el('article',undefined,'paper');
  if (summary.illustration_id) paper.append(banner(summary.illustration_id));
  else {
    const image = hypoglycemiaImage(summary);
    if (image) {
      image.className = 'fiche-bandeau';
      paper.append(image);
    }
  }
  root.append(paper);
  try {
    const item = summary.statut === 'publié' ? await loadReading(summary) :
      await call('edit',{id:summary.id});
    if (!paper.isConnected) return;
    appendReadingContent(paper,item,parseContent(item.contenu));
    const full = button('Consulter en plein écran', () => {
      const dialog = el('dialog',undefined,'fiche-reader');
      const exit = button('Quitter le plein écran', () => history.back());
      const tools = row(exit);
      tools.classList.add('fiche-reader-tools');
      const scroll = paper.getBoundingClientRect().top;
      const placeholder = document.createComment('Fiche');
      paper.before(placeholder);
      dialog.append(tools,paper);
      dialogScreen(dialog,item.titre,() => placeholder.replaceWith(paper));
      dialog.scrollTop = Math.max(0,-scroll);
    });
    root.querySelector('.module-head').append(full);
  } catch (error) {
    if (!paper.isConnected) return;
    if (/Connexion Formateur requise|session expirée|Accès Formateur refusé/i.test(error.message)) {
      clearVisit();
      heading('Fiches formateur',returnToMenu);
    }
    statusLine.textContent = error.message || 'Impossible d’ouvrir cette fiche.';
  }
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
  await loadSummaries();
  renderLibrary();
});

window.addEventListener('storage', event => {
  if (event.key !== FF_GOOGLE_CREDENTIAL_KEY && event.key !== FF_DEVICE_KEY && event.key !== null) return;
  if (event.key === FF_DEVICE_KEY && event.newValue) return;
  clearVisit();
  heading('Fiches formateur', returnToMenu);
  statusLine.textContent = 'Accès Formateur refusé.';
});
