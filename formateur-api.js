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
const FF_DEVICE_KEY = 'cs_fiches_formateur_device_v1';

function ffReadDevice() {
  try {
    return JSON.parse(localStorage.getItem(FF_DEVICE_KEY) || 'null');
  } catch (_) {
    return null;
  }
}

function ffForgetFormateurSession() {
  const saved = ffReadDevice();
  try { localStorage.removeItem(FF_DEVICE_KEY); } catch (_) {}
  if (saved?.device) ffFormationBridge('formateur_revoke', {device: saved.device}).catch(() => {});
}

function ffPortalAccount() {
  try {
    return window.parent !== window ? window.parent.__revisionAnatomieAccount?.(window) || '' : '';
  } catch (_) {
    return '';
  }
}

function ffFreshGoogleCredential() {
  try {
    const credential = sessionStorage.getItem(FF_GOOGLE_CREDENTIAL_KEY);
    const payload = credential?.split('.')[1]?.replace(/-/g,'+').replace(/_/g,'/');
    const expires = Number(JSON.parse(atob(payload)).exp)*1000;
    return Number.isFinite(expires) && expires > Date.now()+30000 ? credential : '';
  } catch (_) {
    return '';
  }
}

async function ffCheckFormateur(getAccount = ffPortalAccount) {
  const account = getAccount();
  const saved = ffReadDevice();
  if (account && saved?.account === account && saved.expires > Date.now() && typeof saved.device === 'string') {
    const result = await ffFormationBridge('formateur_resume', {device: saved.device});
    if (account !== getAccount() || ffReadDevice()?.device !== saved.device) return {session:'',needsGoogle:false};
    if (result?.allowed === true && result.account === account && typeof result.session === 'string') {
      return {session:result.session,needsGoogle:false};
    }
    try { localStorage.removeItem(FF_DEVICE_KEY); } catch (_) {}
  }
  const credential = ffFreshGoogleCredential();
  if (!credential) return {session:'',needsGoogle:Boolean(account)};

  const result = await ffFormationBridge('formateur_connect', {credential, remember:account?'1':'0'});
  if (credential !== ffFreshGoogleCredential() || account !== getAccount()) return {session:'',needsGoogle:false};
  if (result?.allowed !== true || (account && result.account !== account) || typeof result.session !== 'string') {
    return {session:'',needsGoogle:false};
  }
  if (account && typeof result.device === 'string' && Number.isFinite(result.expires)) {
    try {
      localStorage.setItem(FF_DEVICE_KEY, JSON.stringify({account,device:result.device,expires:result.expires}));
    } catch (_) {}
  }
  return {session:result.session,needsGoogle:false};
}

async function ffFormateurSession() {
  return (await ffCheckFormateur()).session;
}
