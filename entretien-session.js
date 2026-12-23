/* Entretien CS — session distincte, droits vérifiés côté serveur. */
(function(){
 const KEY="cs_entretien_session_v1",EMAIL="cs_portail_email_v1",AM="cs_amicale_session_v2",GOOGLE="cs_rtn_google_credential_v1";
 let generation=0,inflight=null;
 function account(){try{return String(localStorage.getItem(EMAIL)||"").trim().toLowerCase();}catch(_){return "";}}
 function raw(key=KEY){try{return JSON.parse(localStorage.getItem(key)||"null");}catch(_){return null;}}
 function valid(s,email=account()){return !!(email&&s?.email===email&&/^[a-f0-9]{64}$/.test(s.token||"")&&Number(s.expiresAt)>Date.now()+15000);}
 function get(email=account()){const s=raw();return valid(s,email)?s:null;}
 function remove(token){const s=raw();if(!token||s?.token===token)try{localStorage.removeItem(KEY);}catch(_){}}
 function googleValid(t,email=account()){try{const p=t.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");const v=JSON.parse(atob(p.padEnd(Math.ceil(p.length/4)*4,"=")));return v.aud==="690765229829-6m73boc7cn4lhkvjel8aa2vo96e83f0t.apps.googleusercontent.com"&&String(v.email).toLowerCase()===email&&Number(v.exp)*1000>Date.now()+15000;}catch(_){return false;}}
 function bridge(email=account()){const s=raw(AM);return valid(s,email)?s.token:"";}
 function credentials(credential="",email=account(),skipSession=false,skipBridge=false){
  if(!skipSession){const s=get(email);if(s)return {session:s.token};}
  let t=credential;try{if(!googleValid(t,email))t=sessionStorage.getItem(GOOGLE)||"";}catch(_){}
  if(googleValid(t,email))return {credential:t};
  const b=skipBridge?"":bridge(email);return b?{portalSession:b}:null;
 }
 async function post(api,body,options={}){const c=new AbortController(),timer=setTimeout(()=>c.abort(),30000);try{const r=await fetch(api,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(body),credentials:"omit",signal:c.signal,...options});if(!r.ok)throw Error("Serveur indisponible.");return await r.json();}finally{clearTimeout(timer);}}
 function revoke(api,t){if(!/^[a-f0-9]{64}$/.test(t||""))return Promise.resolve();return post(api,{view:"entretien_v2_logout",session:t},{keepalive:true}).catch(()=>{});}
 function logout(api){generation++;const s=raw();remove();return revoke(api,s?.token);}
 function save(api,s,email=account()){if(!valid(s,email)||email!==account()){void revoke(api,s?.token);return false;}const old=get(email);if(old&&old.token!==s.token){void revoke(api,s.token);return true;}try{localStorage.setItem(KEY,JSON.stringify({email:s.email,token:s.token,expiresAt:s.expiresAt}));return true;}catch(_){return false;}}
 function warm(api,credential="",email=account()){
   if(!email||email!==account()||get(email))return Promise.resolve();
   const c=credentials(credential,email,true);if(!c)return Promise.resolve();
   if(inflight?.email===email)return inflight.promise;
   const g=generation,old=raw();if(old&&old.email!==email){remove(old.token);void revoke(api,old.token);}
   const p=post(api,{view:"entretien_v2_auth",...c}).then(r=>{if(r?.ok&&r.session){if(g===generation&&account()===email)save(api,r.session,email);else void revoke(api,r.session.token);}}).catch(()=>{}).finally(()=>{if(inflight?.promise===p)inflight=null;});
   inflight={email,promise:p};return p;
 }
 window.CSEntretienSession={get,remove,credentials,save,post,warm,logout,revoke};
})();
