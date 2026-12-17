"use strict";
async function startSync(request){
  const store=moneyStore,scope=window.moneyScope,base=scope+"sync.v1";
  const button=document.getElementById("syncOpen"),status=document.getElementById("syncStatus");
  const encoder=new TextEncoder(),decode=new TextDecoder("utf-8",{fatal:true});
  const random=n=>crypto.getRandomValues(new Uint8Array(n));
  const binary=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  function encode(bytes){
    let text="";
    for(let i=0;i<bytes.length;i+=16384)text+=String.fromCharCode(...bytes.subarray(i,i+16384));
    return btoa(text);
  }
  const digest=async bytes=>encode(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)));
  const limit=32*1024*1024;
  const ensure=ok=>{if(!ok)throw Error()};
  const active=()=>{store.active();ensure(!document.documentElement.classList.contains("locked"))};
  const meta=async()=> (await request("?select=revision,salt",null,"GET"))[0]||null;
  const message=text=>{status.textContent=text};
  const state=()=>JSON.parse(localStorage.getItem(base)||"null");
  const remember=(revision,hash)=>localStorage.setItem(base,JSON.stringify({revision,hash}));
  let lastChecked=-1,lastRevision;
  let key,salt,busy=false,timer,conflict,modal,changed=0;
  function keyStore(value){
    return new Promise((resolve,reject)=>{
      const open=indexedDB.open("chocomoney.device.keys",1);
      open.onupgradeneeded=()=>open.result.createObjectStore("keys");
      open.onerror=()=>reject(open.error);
      open.onsuccess=()=>{
        const db=open.result,tx=db.transaction("keys",value?"readwrite":"readonly"),keys=tx.objectStore("keys");
        const op=value?keys.put(value,scope):keys.get(scope);
        tx.oncomplete=()=>{db.close();resolve(op.result)};
        tx.onabort=()=>{db.close();reject(tx.error)};
      };
    });
  }
  async function derive(password,salt){
    const material=await crypto.subtle.importKey("raw",encoder.encode(password),"PBKDF2",false,["deriveKey"]);
    return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:600000,salt:binary(salt)},material,
      {name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
  }
  const algorithm=(iv,rev)=>({name:"AES-GCM",iv,additionalData:encoder.encode(base+":"+rev)});
  async function local(){
    active();
    const {manifest,blobs,counts}=await store.collect();
    // Exclude backup creation time. File metadata and bytes participate in change detection.
    manifest.date=0;
    const header=encoder.encode(JSON.stringify(manifest));
    const size=new Uint8Array(4);
    new DataView(size.buffer).setUint32(0,header.length);
    const data=new Blob([size,header,...blobs]);
    if(data.size+28>limit)throw Error("large");
    const raw=await data.arrayBuffer();
    const empty=!blobs.length&&!manifest.settings.some(([,v])=>v!=="[]");
    return {raw,hash:await digest(raw),before:manifest.settings,counts,empty};
  }
  async function download(remote,useKey){
    const [row]=await request("?select=ciphertext&revision=eq."+remote.revision,null,"GET");
    ensure(row);
    const bytes=binary(row.ciphertext);
    let raw;
    try{raw=await crypto.subtle.decrypt(algorithm(bytes.slice(0,12),remote.revision),useKey,bytes.subarray(12))}
    catch{throw Error("password")}
    const end=4+new DataView(raw).getUint32(0);
    const manifest=JSON.parse(decode.decode(raw.slice(4,end)));
    const counts=store.validate(manifest),contents=[[],[]];
    let pos=end;
    for(const f of manifest.files){
      const data=raw.slice(pos,pos+f.size);pos+=f.size;
      const file=f.store?new Blob([data],{type:f.type}):new File([data],f.name,{type:f.type,lastModified:f.modified});
      contents[f.store].push([f.id,file]);
    }
    ensure(pos===raw.byteLength);
    return {manifest,contents,counts,hash:await digest(raw)};
  }
  async function upload(now,remote){
    const revision=crypto.randomUUID(),iv=random(12);
    const encrypted=await crypto.subtle.encrypt(algorithm(iv,revision),key,now.raw);
    const buffer=new Uint8Array(encrypted.byteLength+12);
    buffer.set(iv);buffer.set(new Uint8Array(encrypted),12);
    const ciphertext=encode(buffer);
    active();
    if(remote){
      const result=await request("?select=revision&revision=eq."+remote.revision,{revision,ciphertext},"PATCH");
      ensure(result?.[0]?.revision===revision);
    }else await request("",{salt,revision,ciphertext},"POST");
    remember(revision,now.hash);
  }
  const idle=()=>!document.querySelector("dialog[open]")&&!document.activeElement?.matches("input,textarea,select");
  function complete(){
    conflict=null;
    button.textContent="지금 동기화";
    message("동기화 완료 · "+new Date().toLocaleTimeString("ko-KR")+" · 창을 열어 두면 자동으로 반영돼요.");
  }
  async function apply(now,remote,other){
    const epoch=changed;
    await store.restore(other,now.before,null,{
      check:async()=>{
        ensure((await local()).hash===now.hash);
        active();ensure(idle()&&epoch===changed);
      },
      commit:()=>remember(remote.revision,other.hash)
    });
  }
  function report(e){
    message(e.message==="large"?"원본을 포함한 자료가 32MB를 넘어 동기화가 멈췄어요. 기기 자료는 유지돼요.":
      e.message==="password"?"동기화 암호가 맞지 않거나 자료를 확인할 수 없어요. 다시 입력해 주세요.":
      "동기화 미완료 · 기기 자료를 보관 중이에요. 연결과 저장 공간을 확인하고 다시 시도해 주세요.");
  }
  async function run(password=null,expected=null,choice=null,poll=false){
    if(busy||(!password&&!key)||(!password&&!choice&&!idle()))return;
    busy=true;button.disabled=true;
    const epoch=changed;
    try{
      active();
      if(!poll)message("동기화 중 · 완료될 때까지 창을 열어 주세요.");
      const remote=await meta();
      let other;
      if(password){
        ensure((remote?.revision||null)===expected);
        salt=remote?.salt||encode(random(16));
        const candidate=await derive(password,salt);
        if(remote)other=await download(remote,candidate);
        key=candidate;
      }
      ensure(!remote||remote.salt===salt);
      const previous=state();
      if(poll&&remote&&previous?.revision===remote.revision&&lastChecked===changed&&lastRevision===remote.revision){
        complete();return;
      }
      const now=await local();
      active();
      if(choice)ensure(conflict?.revision===remote?.revision&&conflict?.hash===now.hash);
      if(!remote){
        ensure(!previous&&password);
        if(now.empty){key=null;message("자료가 있는 컴퓨터에서 먼저 동기화를 시작해 주세요.");return}
        await upload(now,null);
        await keyStore({key,salt});
      }else{
        if(password)await keyStore({key,salt});
        if(previous?.revision===remote.revision){
          if(now.hash!==previous.hash)await upload(now,remote);
        }else{
          other=other||await download(remote,key);
          if(now.hash===other.hash)remember(remote.revision,now.hash);
          else if(choice==="local")await upload(now,remote);
          else if(choice==="cloud"||(!previous&&now.empty)||previous?.hash===now.hash){
            if(!idle()||epoch!==changed){schedule();return}
            await apply(now,remote,other);return;
          }else{
            conflict={hash:now.hash,revision:remote.revision,here:now.counts,there:other.counts};
            button.textContent="자료 비교";
            message("두 기기의 자료가 달라 자동 동기화를 멈췄어요. 어느 쪽도 덮어쓰지 않았어요.");
            return;
          }
        }
      }
      if(epoch===changed){
        lastChecked=epoch;
        lastRevision=state()?.revision;
        complete();
      }else schedule();
    }catch(e){
      lastChecked=-1;
      if(password||e.message==="password")key=null;
      if(choice){conflict=null;button.textContent="다시 비교"}
      report(e);
    }finally{busy=false;button.disabled=false}
  }
  function schedule(){
    if(!key)return;
    message("동기화 대기 중 · 완료될 때까지 창을 열어 주세요.");
    clearTimeout(timer);
    timer=setTimeout(()=>run(),550);
  }
  function dialog(title){
    modal=document.createElement("dialog");
    modal.className="backupDialog";
    modal.innerHTML=`<div class=row><h2>${title}</h2><button class=plain>닫기</button></div>`;
    modal.querySelector("button").onclick=()=>modal.close();
    const current=modal;
    current.onclose=()=>current.remove();
    document.body.append(current);
    return current;
  }
  function compare(){
    const d=dialog("자료 비교");
    d.insertAdjacentHTML("beforeend",`<p>양쪽에서 변경한 기록이 있어요. 양쪽을 각각 백업한 후 사용할 자료를 선택하세요. 선택하지 않은 쪽의 내역과 원본은 교체돼요.</p>
      <p>이 기기 · ${conflict.here}</p><p>서버 · ${conflict.there}</p>
      <label class=checkLine><input type=checkbox>백업을 마쳤고 한쪽 자료가 교체됨을 확인했어요.</label>
      <div class="flex wrap"><button disabled data-use=local>이 기기 자료로 서버 교체</button><button disabled data-use=cloud>서버 자료로 이 기기 교체</button></div>`);
    const box=d.querySelector("input"),actions=d.querySelectorAll("[data-use]");
    box.onchange=()=>actions.forEach(b=>b.disabled=!box.checked);
    actions.forEach(b=>b.onclick=()=>{
      if(!box.checked||!confirm(b.textContent+"를 진행할까요?"))return;
      d.close();run(null,null,b.dataset.use);
    });
    d.showModal();
  }
  function setup(remote){
    const d=dialog(remote?"이 기기 연결":"자동 동기화 시작");
    d.insertAdjacentHTML("beforeend",`<p>${remote?"처음 설정한 동기화 암호를 입력하면 이 기기에서 자료를 열어요.":"기존 자료가 보이는 컴퓨터에서 시작하세요. 로그인 비밀번호와 다른 동기화 암호를 만들어 주세요."}</p>
      <p class=hint>정산 내역, 원본, 표지와 세금 자료를 함께 암호화해요. 전체 32MB까지 지원해요. 이 브라우저에 연결 키를 저장하니 개인 기기에서만 사용하세요. 동기화 암호는 관리자가 복구할 수 없어요. 따로 보관해 주세요.</p>
      <form><label>동기화 암호<input id=syncPass type=password required minlength=12 autocomplete="${remote?"current-password":"new-password"}" placeholder="12자 이상"></label>
      ${remote?"":'<label>동기화 암호 확인<input type=password id=syncAgain autocomplete=new-password required></label>'}
      <button class=primary>${remote?"연결하기":"동기화 시작"}</button></form>`);
    const pass=d.querySelector("#syncPass"),again=d.querySelector("#syncAgain");
    d.querySelector("form").oninput=()=>again?.setCustomValidity(pass.value===again.value?"":"암호가 일치하지 않아요.");
    d.querySelector("form").onsubmit=e=>{
      e.preventDefault();
      const password=pass.value;
      d.close();message("암호화 자료를 확인하고 있어요.");
      run(password,remote?.revision||null);
    };
    d.showModal();
  }
  async function inspect(open){
    button.disabled=true;
    try{
      const remote=await meta();
      active();
      button.textContent=remote?"이 기기 연결":"자동 동기화 설정";
      message(remote?"다른 기기의 자료가 있어요. 동기화 암호로 연결하세요.":"동기화 꺼짐 · 자료가 있는 기기에서 먼저 설정하세요.");
      if(open)setup(remote);
    }catch(e){report(e)}
    finally{button.disabled=false}
  }
  button.onclick=()=>conflict?compare():key?run():inspect(true);
  window.addEventListener("moneychange",()=>{changed++;schedule()});
  window.addEventListener("storage",e=>{
    if(e.key?.startsWith(store.prefix+"chocomoney.")){changed++;schedule()}
  });
  window.addEventListener("online",schedule);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&key&&!conflict)run()});
  try{
    const saved=await keyStore();
    if(saved){key=saved.key;salt=saved.salt}
  }catch{report(Error())}
  button.disabled=false;
  if(key)await run();else await inspect(false);
  setInterval(()=>{if(key&&!conflict&&!document.hidden)run(null,null,null,true)},30000);
}
