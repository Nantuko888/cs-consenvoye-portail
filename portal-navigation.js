/* Navigation du portail : ouverture enfant, retour au parent sans empiler les pages. */
(function(){
  "use strict";
  const base=new URL("./",document.currentScript.src), key="cs_portal_nav_pending_v1", stateKey="csPortalParentV1";
  const parents={
  "organigramme.html": [
    "index.html"
  ],
  "equipes.html": [
    "index.html",
    "admin.html"
  ],
  "planning.html": [
    "index.html",
    "admin.html"
  ],
  "desinfection-vsav.html": [
    "index.html",
    "admin.html"
  ],
  "ticket-carburant.html": [
    "index.html"
  ],
  "documents.html": [
    "index.html"
  ],
  "informations.html": [
    "index.html",
    "admin.html"
  ],
  "admin.html": [
    "index.html"
  ],
  "construction.html": [
    "index.html"
  ],
  "en-construction.html": [
    "index.html"
  ],
  "amicale.html": [
    "index.html"
  ],
  "gardes-postees-v5.html": [
    "index.html",
    "admin.html"
  ],
  "documents-operationnels.html": [
    "documents.html"
  ],
  "notes-service.html": [
    "documents.html"
  ],
  "contacts.html": [
    "informations.html"
  ],
  "reglement.html": [
    "informations.html"
  ],
  "amicale-info.html": [
    "informations.html"
  ],
  "evenements.html": [
    "informations.html"
  ],
  "événements.html": [
    "informations.html"
  ],
  "statistiques.html": [
    "informations.html"
  ],
  "evenement-ceremonies.html": [
    "evenements.html"
  ],
  "evenement-reunions.html": [
    "evenements.html"
  ],
  "evenement-repas.html": [
    "evenements.html"
  ],
  "evenement-sorties.html": [
    "evenements.html"
  ],
  "evenement-projets.html": [
    "evenements.html"
  ],
  "evenement-comptes.html": [
    "evenements.html"
  ],
  "equipes-admin.html": ["admin.html"],
  "documents-admin.html": [
    "admin.html"
  ],
  "acces-admin.html": [
    "admin.html"
  ],
  "amicale-admin.html": [
    "admin.html"
  ],
  "organigramme-admin.html": [
    "admin.html"
  ],
  "reglement-admin.html": [
    "admin.html"
  ],
  "evenements-admin.html": [
    "admin.html"
  ],
  "revisions.html": [
    "index.html"
  ],
  "tableaux-rtn.html": [
    "revisions.html"
  ],
  "anatomie.html": [
    "revisions.html"
  ]
};
  function page(url){
    try{
      const u=new URL(url,location.href);
      if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return "";
      const part=decodeURIComponent(u.pathname.slice(base.pathname.length));
      return part||"index.html";
    }catch(_){return "";}
  }
  const current=page(location.href);
  const knownParent=p=>Array.isArray(parents[current])&&parents[current].includes(p);
  function pending(){
    try{return JSON.parse(sessionStorage.getItem(key)||"null");}catch(_){return null;}
  }
  function forget(){try{sessionStorage.removeItem(key);}catch(_){}}
  // Marque uniquement une ouverture effectuée par ce gestionnaire, dans le même onglet.
  // La marque est attachée à l'entrée d'historique, pas à l'adresse e-mail ni à une URL.
  const entry=pending();
  if(entry&&entry.child===current&&knownParent(entry.parent)&&(!document.referrer||entry.parent===page(document.referrer))&&Date.now()-entry.at<120000){
    try{history.replaceState({...history.state,[stateKey]:entry.parent},"",location.href);}catch(_){}
    forget();
  }else if(entry&&Date.now()-entry.at>=120000)forget();
  function open(url){
    const target=new URL(url,location.href), child=page(target.href);
    if(parents[child]?.includes(current)){
      try{sessionStorage.setItem(key,JSON.stringify({parent:current,child,at:Date.now()}));}catch(_){}
    }
    location.assign(target.href);
  }
  let returning=false;
  function back(fallback){
    if(returning)return;
    const saved=history.state?.[stateKey];
    if(knownParent(saved)&&history.length>1){
      returning=true;
      history.back();
      return;
    }
    // Accès direct / ancien lien / nouvel onglet : remplacer l'écran courant.
    // Ne jamais utiliser un history.back() non vérifié.
    const ref=page(document.referrer);
    const parent=knownParent(ref)?ref:page(fallback);
    const destination=knownParent(parent)?new URL(parent,base):new URL(fallback,base);
    // Garder les paramètres et le sous-niveau explicites lorsque le parent par défaut est choisi.
    if(page(fallback)===page(destination.href)){
      const specified=new URL(fallback,base);destination.search=specified.search;destination.hash=specified.hash;
    }
    returning=true;
    location.replace(destination.href);
  }
  window.PortalNav={open,back};
  // Ne capter que des liens enfant faisant partie de l'arborescence connue.
  document.addEventListener("click",event=>{
    if(event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    const a=event.target.closest?.("a[href]");
    if(!a||a.hasAttribute("download")||a.target&&a.target!=="_self")return;
    if(!parents[page(a.href)]?.includes(current))return;
    event.preventDefault();
    open(a.href);
  });
  // Un onglet restauré par le cache arrière peut redevenir actif.
  window.addEventListener("pageshow",()=>{returning=false;});
})();
