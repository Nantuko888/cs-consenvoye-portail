'use strict';

const FF_FORMATION_API = 'https://script.google.com/macros/s/AKfycby73AKPhdJ67nJncQuRm771Qc9ldEfdI7CJLRqbY0Op6BTpmEHur_ZEv_g448dk0pHG/exec';
function ffFormationBridge(action, fields={}) {
  return new Promise((resolve,reject)=>{
    const requestId = Array.from(crypto.getRandomValues(new Uint8Array(16)), x=>x.toString(16).padStart(2,'0')).join('');
    const iframe = document.createElement('iframe');
    iframe.name = 'formation_bridge_' + requestId;
    iframe.style.display = 'none';
    iframe.setAttribute('aria-hidden','true');
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = FF_FORMATION_API;
    form.target = iframe.name;
    form.style.display = 'none';
    const params={formation_bridge:'1',request_id:requestId,action,...fields};
    Object.entries(params).forEach(([name,value])=>{
      const input=document.createElement('input');
      input.type='hidden';input.name=name;input.value=String(value??'');
      form.appendChild(input);
    });
    let settled = false;
    let timer;
    function cleanup() { clearTimeout(timer);window.removeEventListener('message',receive);form.remove();iframe.remove(); }
    function fail(error) {if(settled)return;settled=true;cleanup();reject(error instanceof Error?error:new Error(String(error))); }
    function receive(event) {
      // Apps Script peut encapsuler sa réponse dans une iframe Google interne.
      // L'origine et l'identifiant aléatoire sont contrôlés ci-dessous.
      if(event.origin!=='https://script.google.com'&&!/^https:\/\/[^/]+\.googleusercontent\.com$/.test(event.origin))return;
      const msg=event.data;
      if(!msg||msg.type!=='formation:bridge'||msg.request_id!==requestId)return;
      if(settled)return;settled=true;cleanup();
      if(msg.ok===true)resolve(msg.data);
      else reject(new Error(String(msg.error||'Erreur de communication avec Google Sheets')));
    }
    window.addEventListener('message',receive);
    document.body.append(iframe,form);
    timer=setTimeout(()=>fail(new Error('Google Apps Script ne répond pas. Vérifier le déploiement Formation.')),30000);
    form.submit();
  });
}

const FF_GOOGLE_CREDENTIAL_KEY = 'cs_rtn_google_credential_v1';

async function ffFormateurSession() {
  const credential = sessionStorage.getItem(FF_GOOGLE_CREDENTIAL_KEY);
  if (!credential) return '';
  const result = await ffFormationBridge('formateur_connect', {credential});
  if (credential !== sessionStorage.getItem(FF_GOOGLE_CREDENTIAL_KEY)) return '';
  return result?.allowed === true && typeof result.session === 'string' ? result.session : '';
}
