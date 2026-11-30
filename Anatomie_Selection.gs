/** Sélection des schémas dans le déploiement Formation existant. */
const ANATOMIE_EXCLUS_KEY = 'ANATOMIE_EXCLUDED_V1';
const ANATOMIE_IDS = new Set(["os-types", "regions", "hanche", "thorax-organes", "abdomen-organes", "nerfs-general", "voies-inferieures", "voies-superieures", "circulations", "genou", "base-crane", "crane-lateral", "squelette-face", "rachis", "bassin", "membre-superieur", "membre-inferieur", "encephale", "lobes-cerveau", "moelle", "neurone", "meninges", "trajet-air", "poumon-alveoles", "inspiration", "coeur-coupe", "vascularisation-coeur", "arteres", "paroi-artere", "sang", "peau", "digestif", "urinaire", "estomac", "intestins", "colon", "organes-annexes", "reproduction-femme", "reproduction-homme", "immunitaire", "pancreas", "endocrinien", "oreille", "oeil"]);

function anatomieCatalog_() {
  const raw = PropertiesService.getScriptProperties().getProperty(ANATOMIE_EXCLUS_KEY);
  const values = raw ? JSON.parse(raw) : [];
  if (!Array.isArray(values)) throw Error('Configuration anatomie invalide');
  return { excluded: values.filter(id => ANATOMIE_IDS.has(id)) };
}

function anatomieSetEnabled_(session, id, enabled) {
  rtnSignalAdmin_(session);
  if (!ANATOMIE_IDS.has(id)) throw Error('Schéma inconnu');
  if (enabled !== 'true' && enabled !== 'false') throw Error('État invalide');
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const excluded = new Set(anatomieCatalog_().excluded);
    if (enabled === 'true') excluded.delete(id);
    else excluded.add(id);
    PropertiesService.getScriptProperties().setProperty(ANATOMIE_EXCLUS_KEY, JSON.stringify([...excluded].sort()));
    return { id, enabled: enabled === 'true' };
  } finally {
    lock.releaseLock();
  }
}
