/* Session Amicale — jeton opaque, droits contrôlés uniquement par le serveur. */
(function(){
  const KEY="cs_amicale_session_v2", EMAIL="cs_portail_email_v1";
  let inflight=null, generation=0;
  function account(){return String(localStorage.getItem(EMAIL)||"").trim().toLowerCase();}
  function raw(){try{return JSON.parse(localStorage.getItem(KEY)||"null");}catch(_){return null;}}
  function get(email=account()){
    const s=raw();
    return s && s.email===email && /^[a-f0-9]{64}$/.test(s.token||"") && Number(s.expiresAt)>Date.now()+15000?s:null;
  }
  function remove(expected){
    const s=raw();
    if(!expected||s?.token===expected){try{localStorage.removeItem(KEY);}catch(_){}}
  }
  function save(s,email=account()){
    if(!email||email!==account()||s?.email!==email||!/^[a-f0-9]{64}$/.test(s.token||"")||!(Number(s.expiresAt)>Date.now()+15000))return false;
    try{localStorage.setItem(KEY,JSON.stringify({token:s.token,email:s.email,expiresAt:s.expiresAt}));return true;}catch(_){return false;}
  }
  async function post(api,body,options={}){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),30000);
    try{
      const response=await fetch(api,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(body),credentials:"omit",redirect:"follow",signal:controller.signal,...options});
      if(!response.ok)throw Error("Le service Amicale ne répond pas.");
      return await response.json();
    }finally{clearTimeout(timer);}
  }
  function revokeToken(api,token){
    if(!/^[a-f0-9]{64}$/.test(token||""))return Promise.resolve();
    return post(api,{view:"amicale_logout",session:token},{keepalive:true}).catch(()=>{});
  }
  function logout(api){
    generation++;
    const s=raw();remove();
    return revokeToken(api,s?.token);
  }
  function warm(api,credential,email=account()){
    if(!credential||!email||email!==account()||get(email))return Promise.resolve();
    try{const p=credential.split(".")[1].replace(/-/g,"+").replace(/_/g,"/");if(!(Number(JSON.parse(atob(p)).exp)*1000>Date.now()+15000))return Promise.resolve();}catch(_){return Promise.resolve();}
    if(inflight?.email===email)return inflight.promise;
    const g=generation,previous=raw();
    if(previous&&previous.email!==email){remove(previous.token);void revokeToken(api,previous.token);}
    const promise=post(api,{view:"amicale_auth",credential}).then(data=>{
      if(!data?.ok||!data.session)return;
      if(g!==generation||email!==account()){void revokeToken(api,data.session.token);return;}
      const existing=get(email);
      if(existing){if(existing.token!==data.session.token)void revokeToken(api,data.session.token);return;}
      save(data.session,email);
    }).catch(()=>{}).finally(()=>{if(inflight?.promise===promise)inflight=null;});
    inflight={email,promise};return promise;
  }
  window.CSAmicaleSession={get,save,remove,post,warm,logout};
})();
