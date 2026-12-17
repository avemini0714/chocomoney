(() => {
  "use strict";
  const endpoint="https://qqmuvwrfcvgtivujotwl.supabase.co";
  const apikey="sb_publishable_-fszwWXWM9u72diFu8n5wg_LM89SH9N";
  const home="https://avemini0714.github.io/chocomoney/";
  const sessionName="chocomoney.session";
  const $=id=>document.getElementById(id);
  const fragment=new URLSearchParams(location.hash.slice(1));
  const recovery=fragment.get("type")==="recovery"?fragment.get("access_token"):null;
  const adminPage=new URLSearchParams(location.search).has("admin");
  if(fragment.has("access_token")||fragment.has("error"))history.replaceState(null,"",location.pathname+location.search);
  let session=null;
  try{session=JSON.parse(sessionStorage.getItem(sessionName)||"null")}catch{}
  let user=null;
  async function api(path,body,token,method="POST"){
    const headers={apikey,"Content-Type":"application/json"};
    if(token)headers.Authorization="Bearer "+token;
    if(method==="PATCH")headers.Prefer="return=representation";
    const r=await fetch(endpoint+path,{method,headers,body:body?JSON.stringify(body):undefined,cache:"no-store",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(path.startsWith("/rest/v1/cm_vault")?90000:15000)});
    if(!r.ok)throw Error(String(r.status));
    return r.status===204||r.status===201?null:r.json();
  }
  const allowed=recipient=>api("/rest/v1/rpc/cm_recovery_check",{recipient},session.access_token);
  const emailAction=(action,body)=>api("/auth/v1/"+action+"?redirect_to="+encodeURIComponent(home),body);
  function forget(){sessionStorage.removeItem(sessionName);session=null}
  async function logout(){
    const token=session?.access_token;
    lock();
    localStorage.setItem("chocomoney.logout."+user.id,String(Date.now()));
    if(token)await api("/auth/v1/logout?scope=local",null,token).catch(()=>{});
    location.replace("./");
  }
  const titles={login:"로그인",signup:"회원가입",request:"로그인 비밀번호 찾기",admin:"관리자 · 복구 링크 발송",reset:"새 로그인 비밀번호 설정"};
  function open(mode="login",message=""){
    const dialog=document.createElement("dialog");
    dialog.className="backupDialog";
    dialog.innerHTML=`<div class=row><h2>${titles[mode]}</h2><button class=plain>닫기</button></div>
      <p class=hint>${mode==="admin"?"요청한 작가의 가입 이메일로만 로그인 복구 링크를 보내요. 정산 자료와 백업 키는 열람할 수 없어요.":mode==="request"||mode==="reset"?"현재는 프로젝트 팀 이메일로만 발송돼요. 로그인 비밀번호만 바뀌어요. 암호화 백업을 열려면 해당 백업의 비밀번호나 개인 복구 키가 필요해요.":"지금은 Supabase 프로젝트 팀 이메일로만 가입·복구 메일을 받을 수 있어요. 로그인하면 이 브라우저의 계정별 기록을 열어요. 예전 비회원 내역은 로그인 후 직접 가져올 수 있어요. 기기 간 동기화는 로그인 후 설정하세요."}</p>
      <form>
      ${mode!=="reset"?'<label>이메일<input type=email required name=email autocomplete=email></label>':""}
      ${["login","signup","reset"].includes(mode)?`<label>비밀번호<input required name=pass type=password autocomplete="${mode==="login"?"current-password":"new-password"}" ${mode==="login"?"":'minlength=12 placeholder="12자 이상"'}></label>`:""}
      ${mode==="signup"||mode==="reset"?'<label>비밀번호 확인<input type=password name=again required autocomplete=new-password></label>':""}
      <button class=primary>${mode==="admin"||mode==="request"?"복구 링크 보내기":titles[mode]}</button></form>
      <p role=status></p>${mode==="login"?'<div class="flex wrap"><button data-page=signup>회원가입</button><button class=plain data-page=request>비밀번호 찾기</button></div>':""}`;
    document.body.append(dialog);dialog.showModal();
    dialog.onclose=()=>dialog.remove();
    dialog.querySelector("button").onclick=()=>dialog.close();
    dialog.querySelectorAll("[data-page]").forEach(b=>b.onclick=()=>{dialog.close();open(b.dataset.page)});
    const form=dialog.querySelector("form"),status=dialog.querySelector("[role=status]"),btn=form.querySelector("button");
    status.textContent=message;
    form.onsubmit=async e=>{
      e.preventDefault();
      const email=form.elements.email?.value.trim().toLowerCase(),password=form.elements.pass?.value;
      if(form.elements.again&&password!==form.elements.again.value){status.textContent="비밀번호가 맞지 않아요.";return}
      btn.disabled=true;status.textContent="확인 중…";
      try{
        if(mode==="login"){
          const result=await api("/auth/v1/token?grant_type=password",{email,password});
          if(!result.access_token||!result.user.email_confirmed_at)throw Error();
          sessionStorage.setItem(sessionName,JSON.stringify({access_token:result.access_token,expires_at:result.expires_at}));
          location.reload();return;
        }
        if(mode==="signup"){
          await emailAction("signup",{email,password});
          status.textContent="가입 이메일로 받은 인증 링크를 열고 로그인해 주세요. 이미 가입했다면 비밀번호 찾기를 이용하세요.";
        }else if(mode==="reset"){
          await api("/auth/v1/user",{password},recovery,"PUT");
          await api("/auth/v1/logout",null,recovery).catch(()=>{});
          forget();location.replace("./?reset=done");return;
        }else{
          if(mode==="admin"&&!(await allowed(email)))throw Error("recipient");
          await emailAction("recover",{email});
          status.textContent="복구 메일을 요청했어요. 가입한 주소의 받은편지함과 스팸함을 확인해 주세요.";
        }
        form.remove();
      }catch(err){
        status.textContent=err.message==="429"?"요청이 많아요. 잠시 후 다시 시도해 주세요.":err.message==="recipient"?"관리자 권한과 인증을 마친 가입 이메일을 확인하세요.":mode==="login"?"이메일과 비밀번호, 이메일 인증 여부를 확인하세요.":mode==="reset"?"링크가 만료됐거나 비밀번호를 바꿀 수 없어요. 새 링크를 요청하세요.":"메일 요청에 실패했어요. 발송 설정과 이메일 주소를 확인해 주세요.";
      }finally{btn.disabled=false}
    };
  }
  function loadApp(){
    const script=document.createElement("script");script.src="backup.js?v=34";
    script.onload=()=>{
      const app=document.createElement("script");app.src="app.js?v=34";document.body.append(app);
      const sync=document.createElement("script");sync.src="sync.js?v=34";
      sync.onload=()=>startSync((path,body,method)=>{
        if(!session||root.classList.contains("locked"))throw Error();
        return api("/rest/v1/cm_vault"+path,body,session.access_token,method);
      });
      document.body.append(sync);
    };
    document.body.append(script);
  }
  const root=document.documentElement;
  function lock(){
    root.classList.add("locked");
    document.querySelectorAll("dialog[open]").forEach(d=>d.close());
    document.querySelector("main").replaceChildren();
    forget();
  }
  function expire(){
    lock();
    location.replace("./");
  }
  async function start(){
    const welcome=$("welcome").querySelector("section");
    welcome.prepend($("bird").content.cloneNode(true));
    const button=$("loginOpen");
    if(session&&!recovery){
      $("loginPrompt").textContent="로그인 상태를 확인하고 있어요.";
      try{
        if(!session.access_token||!Number.isFinite(session.expires_at)||session.expires_at*1000<=Date.now())throw Error();
        const result=await api("/auth/v1/user",null,session.access_token,"GET");
        if(!result?.id||!result.email_confirmed_at||session.expires_at*1000<=Date.now())throw Error();
        user=result;
      }catch{
        forget();
        $("loginPrompt").textContent="로그인 상태를 확인할 수 없어요. 다시 로그인해 주세요.";
      }
    }
    button.disabled=false;
    button.onclick=()=>open();
    const login=$("accountButton");
    if(user){
      window.moneyScope="account."+user.id+".";
      login.textContent="로그아웃";
      login.onclick=logout;
      $("accountState").textContent=user.email+" · 이 기기의 계정 기록";
      const expires=session.expires_at*1000;
      setTimeout(expire,expires-Date.now());
      window.addEventListener("storage",e=>{if(e.key==="chocomoney.logout."+user.id)expire()});
      window.addEventListener("pagehide",()=>root.classList.add("locked"));
      window.addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
      document.addEventListener("visibilitychange",()=>{if(!document.hidden&&Date.now()>=expires)expire()});
      welcome.replaceChildren();
      root.classList.remove("locked");
      loadApp();
    }
    if(!user)showExample($("exampleBody"));
    if(recovery){open("reset");return}
    if(fragment.has("error")){open("request","인증 링크가 만료되었거나 유효하지 않아요.");return}
    if(fragment.get("type")==="signup"&&!user){open("login","이메일 인증을 마쳤어요.");return}
    if(new URLSearchParams(location.search).get("reset")==="done"){
      history.replaceState(null,"",location.pathname);open("login","비밀번호를 변경했어요.");return;
    }
    if(user){
      const admin=await allowed(null).catch(()=>false);
      if(admin===true){
        const link=document.createElement("a");link.href="?admin=1";link.textContent="관리자 페이지";login.after(link);
        if(adminPage)open("admin");
      }else if(adminPage)$("accountState").textContent="관리자 권한이 필요해요.";
    }else if(adminPage)open("login","관리자 계정으로 로그인해 주세요.");
  }
  start();
})();
