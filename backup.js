// Keep the active dataset untouched until every restored file has been authenticated and stored.
const moneyStore = (() => {
  "use strict";
  const scope=window.moneyScope||"",pointer=scope+"chocomoney.active", prefix=localStorage.getItem(pointer)||scope;
  const stores=[["chocomoney.originals","files"],["chocomoney.note.covers","images"]];
  const keys=["note.v1","note.minimum.v1","note.receipts.v1","note.tax1","note.publisherBank.v1"].map(k=>"chocomoney."+k);
  const pref="chocomoney.royalty.";
  const $=id=>document.getElementById(id);
  const encoder=new TextEncoder(), decoder=new TextDecoder("utf-8",{fatal:true});
  const chunk=4*1024*1024;
  const magic=encoder.encode("CHOCOMB2");
  const random=n=>crypto.getRandomValues(new Uint8Array(n));
  const check=ok=>{if(!ok)throw Error("invalid")};
  const active=()=>check((localStorage.getItem(pointer)||scope)===prefix);
  function snapshot(base){
    const extras=Object.keys(localStorage).filter(k=>k.startsWith(base+pref)).sort().map(k=>k.slice(base.length));
    return [...keys,...extras].flatMap(k=>{
      const value=localStorage.getItem(base+k);
      return value==null?[]:[[k,value]];
    });
  }
  function db(base,i){
    return new Promise((resolve,reject)=>{
      const [name,store]=stores[i],open=indexedDB.open(base+name,1);
      open.onupgradeneeded=()=>open.result.createObjectStore(store);
      open.onerror=()=>reject(open.error);
      open.onsuccess=()=>resolve(open.result);
    });
  }
  async function entries(base,i,write){
    const database=await db(base,i);
    try{
      return await new Promise((resolve,reject)=>{
        const tx=database.transaction(stores[i][1],write?"readwrite":"readonly");
        const store=tx.objectStore(stores[i][1]),out=[];
        tx.onabort=()=>reject(tx.error);
        tx.oncomplete=()=>resolve(out);
        if(write){
          for(const [id,blob] of write)store.add(blob,id);
        }else{
          const cursor=store.openCursor();
          cursor.onsuccess=()=>{
            const item=cursor.result;
            if(item){out.push([item.key,item.value]);item.continue()}
          };
        }
      });
    }finally{database.close()}
  }
  function removeDataset(base,settings){
    for(const [k] of settings)localStorage.removeItem(base+k);
    for(const [name] of stores)indexedDB.deleteDatabase(base+name);
  }
  // V2 wraps a fresh file key twice. Only the user holds the random recovery key.
  async function passwordKey(password,header,method){
    const raw=await crypto.subtle.importKey("raw",encoder.encode(password),"PBKDF2",false,["deriveKey"]);
    return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:header.slice(8,24),iterations:600000},raw,{name:"AES-GCM",length:256},false,[method]);
  }
  const aes=(raw,method)=>crypto.subtle.importKey("raw",raw,"AES-GCM",false,[method]);
  function wrap(key,header,method,bytes,slot){
    const iv=new Uint8Array(12);
    iv.set(header.slice(24,32));iv[11]=slot;
    return crypto.subtle[method]({name:"AES-GCM",iv,additionalData:header.slice(0,36)},key,bytes);
  }
  function cipher(key,header,method){
    let index=0;
    return bytes=>{
      const iv=new Uint8Array(12);
      iv.set(header.slice(24,32));
      new DataView(iv.buffer).setUint32(8,index++);
      return crypto.subtle[method]({name:"AES-GCM",iv,additionalData:header},key,bytes);
    };
  }
  const string=x=>typeof x==="string",integer=Number.isSafeInteger;
  const month=x=>string(x)&&/^\d{4}-(0[1-9]|1[012])$/.test(x);
  const id=x=>string(x)&&/^[a-zA-Z0-9_-]+$/.test(x);
  function validate(manifest){
    const {settings,files,date}=manifest;
    check(Array.isArray(settings)&&Array.isArray(files)&&integer(date));
    const parsed=new Map();
    for(const [k,v] of settings){
      check(string(k)&&string(v)&&!parsed.has(k)&&(keys.includes(k)||k.startsWith(pref)));
      const val=JSON.parse(v);
      if(keys.includes(k))check(Array.isArray(val));
      else check(val&&typeof val==="object"&&(!val.kind||string(val.kind)));
      parsed.set(k,val);
    }
    const [notes,rules,receipts,taxes,bank]=keys.map(k=>parsed.get(k)||[]);
    const refs=new Set();
    for(const r of notes){
      check(id(r.id)&&month(r.m)&&string(r.s)&&string(r.t)&&string(r.f)&&integer(r.n));
      for(const k of ["gross","tax","platformAmount","statementBank","mg","md","out","paid","adv","ad"])
        check(r[k]==null||Number.isFinite(r[k]));
      for(const k of ["sales","rate","remaining"])check(r[k]==null||Number.isFinite(Number(r[k])));
      for(const k of ["pen","platform","kind","method","royaltyMonth","royaltyNote"])check(r[k]==null||string(r[k]));
      if(r.guide!=null){
        const g=r.guide;
        const platform=p=>string(p.name)&&[p.sales,p.amount,p.hits,p.royalty].every(Number.isFinite);
        check(string(g.sale)&&string(g.due)&&[g.net,g.gross,g.tax,g.royalty,g.deducted].every(Number.isFinite));
        check(Array.isArray(g.platforms)&&g.platforms.every(platform));
        check(Array.isArray(g.works)&&g.works.every(w=>string(w.title)&&string(w.pen)&&Array.isArray(w.entries)&&w.entries.every(platform)));
        check(Array.isArray(g.advances)&&g.advances.every(v=>string(v.title)&&string(v.status)&&
          [v.previous,v.deducted,v.paid,v.cumulative,v.remaining].every(x=>x==null||Number.isFinite(x))));
      }
      if(r.original){check(id(r.original));refs.add(r.original)}
    }
    for(const [s,n] of [...rules,...bank])check(string(s)&&integer(n));
    for(const r of receipts)check(string(r.s)&&month(r.cut)&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&integer(r.amount)&&string(r.signature));
    for(const r of taxes)check(integer(r.year)&&[0,1].includes(r.side)&&string(r.payer)&&string(r.type)&&Array.isArray(r.amounts)&&r.amounts.every(n=>n==null||integer(n)));
    let covers=0;
    for(const f of files){
      check([0,1].includes(f.store)&&string(f.id)&&integer(f.size)&&f.size>=0&&string(f.type)&&string(f.name));
      if(f.store===0)check(refs.delete(f.id)&&/\.(xlsx?|csv|pdf|png|webp|heic|heif|jpe?g)$/i.test(f.name));
      else {check(/^image\/(png|jpeg|webp)$/.test(f.type));covers++}
    }
    check(!refs.size);
    return `정산 ${notes.length}건 · 원본 ${files.length-covers}개 · 표지 ${covers}개 · 종소세 자료 ${taxes.length}건 · 입금 확인 ${receipts.length+bank.length}건 · 최소 입금액 설정 ${rules.length}건`;
  }
  async function collect(){
    active();
    const settings=snapshot(prefix),notes=JSON.parse(localStorage.getItem(prefix+keys[0])||"[]");
    const refs=new Set(notes.map(r=>r.original).filter(Boolean));
    const files=[],blobs=[];
    for(let store=0;store<2;store++){
      for(const [id,b] of await entries(prefix,store)){
        if(!store&&!refs.has(id))continue;
        files.push({store,id,size:b.size,name:b.name||"",type:b.type,modified:b.lastModified||0});
        blobs.push(b);
      }
    }
    const manifest={settings,files,date:Date.now()};
    const counts=validate(manifest);
    return {manifest,counts,blobs};
  }
  async function create(password,status){
    const {manifest,counts,blobs}=await collect(),{files,settings}=manifest;
    const bytes=encoder.encode(JSON.stringify(manifest)),header=random(132);
    header.set(magic);
    new DataView(header.buffer).setUint32(32,bytes.length+16);
    const secret=random(32),recovery=random(32);
    header.set(new Uint8Array(await wrap(await passwordKey(password,header,"encrypt"),header,"encrypt",secret,1)),36);
    header.set(new Uint8Array(await wrap(await aes(recovery,"encrypt"),header,"encrypt",secret,2)),84);
    const encrypt=cipher(await aes(secret,"encrypt"),header,"encrypt");
    const output=[header,await encrypt(bytes)];
    for(const [i,b] of blobs.entries()){
      status.textContent=`파일 암호화 중 · ${i+1} / ${files.length}`;
      for(let pos=0;pos<b.size;pos+=chunk)output.push(await encrypt(await b.slice(pos,pos+chunk).arrayBuffer()));
    }
    active();check(JSON.stringify(snapshot(prefix))===JSON.stringify(settings));
    const stamp=new Date().toISOString().slice(0,19).replace(/[T:]/g,"-");
    return {counts,recovery:"CM2-"+Array.from(recovery,x=>x.toString(16).padStart(2,"0")).join("").match(/.{8}/g).join("-"),file:new File(output,["chocomoney",stamp].join("-")+".choco",{type:"application/octet-stream"})};
  }
  async function read(file,password,status,useRecovery){
    let pos=0;
    async function take(n){
      check(n>0&&pos+n<=file.size);
      const bytes=await file.slice(pos,pos+n).arrayBuffer();pos+=n;return bytes;
    }
    let header=new Uint8Array(await take(36));
    check(magic.slice(0,7).every((v,i)=>v===header[i])&&[49,50].includes(header[7]));
    const length=new DataView(header.buffer).getUint32(32);
    check(length<=64*1024*1024);
    let key;
    if(header[7]===49){
      check(!useRecovery);
      key=await passwordKey(password,header,"decrypt");
    }else{
      header=new Uint8Array([...header,...new Uint8Array(await take(96))]);
      let secret;
      if(useRecovery){
        const hex=password.replace(/[\s-]/g,"").toLowerCase();
        check(/^cm2[a-f0-9]{64}$/.test(hex));
        const recovery=Uint8Array.from(hex.slice(3).match(/../g),v=>parseInt(v,16));
        secret=await wrap(await aes(recovery,"decrypt"),header,"decrypt",header.slice(84),2);
      }else secret=await wrap(await passwordKey(password,header,"decrypt"),header,"decrypt",header.slice(36,84),1);
      key=await aes(secret,"decrypt");
    }
    const decrypt=cipher(key,header,"decrypt");
    const manifest=JSON.parse(decoder.decode(await decrypt(await take(length))));
    const counts=validate(manifest),contents=[[],[]];
    for(const [i,f] of manifest.files.entries()){
      status.textContent=`백업 확인 중 · ${i+1} / ${manifest.files.length}`;
      const parts=[];
      for(let offset=0;offset<f.size;offset+=chunk)parts.push(await decrypt(await take(Math.min(chunk,f.size-offset)+16)));
      const blob=f.store?new Blob(parts,{type:f.type}):new File(parts,f.name,{type:f.type,lastModified:f.modified});
      contents[f.store].push([f.id,blob]);
    }
    check(pos===file.size);
    return {manifest,counts,contents};
  }
  async function restore(result,before,claim=null,sync=null){
    const next="cm."+crypto.randomUUID()+".";
    const {settings}=result.manifest;
    try{
      for(let i=0;i<2;i++)await entries(next,i,result.contents[i]);
      active();check(JSON.stringify(snapshot(prefix))===JSON.stringify(before));
      for(const [k,v] of settings)localStorage.setItem(next+k,v);
      if(sync)await sync.check();
      active();check(JSON.stringify(snapshot(prefix))===JSON.stringify(before));
      claim?.();
      try{localStorage.setItem(pointer,next)}
      catch(error){if(claim)localStorage.removeItem(claimed);throw error}
    }catch(e){removeDataset(next,settings);throw e}
    if(sync)sync.commit();
    removeDataset(prefix,before);
    try{sessionStorage.setItem("chocomoney.restored",sync?"sync":claim?"guest":"yes")}catch{}
    location.reload();
  }
  window.addEventListener("storage",e=>{if(e.key===pointer)location.reload()});
  window.addEventListener("pageshow",()=>{if((localStorage.getItem(pointer)||scope)!==prefix)location.reload()});
  function openBackup(){
    const modal=document.createElement("dialog");
    modal.className="backupDialog";
    modal.innerHTML=`<div class=row><h2>암호화 백업 · 복원</h2><button id=backupClose class=plain>닫기</button></div>
      <div class="flex backupTabs"><button id=exportTab>백업하기</button><button id=importTab>복원하기</button></div>
      <div id=backupBody></div>`;
    document.body.append(modal);
    let busy=false,url;
    const cleanup=()=>{if(url)URL.revokeObjectURL(url);url=null};
    modal.onclose=()=>{cleanup();modal.remove()};
    modal.oncancel=e=>{if(busy)e.preventDefault()};
    $("backupClose").onclick=()=>modal.close();
    function lock(on){
      busy=on;
      modal.querySelectorAll("button,input").forEach(el=>el.disabled=on);
    }
    function show(importing){
      cleanup();
      $("exportTab").classList.toggle("primary",!importing);
      $("importTab").classList.toggle("primary",importing);
      const body=$("backupBody");
      body.innerHTML=`<form id=backupForm>
        ${importing?`<label>백업 파일 (.choco)<input type=file id=backupInput required></label>
          <small>기기나 클라우드에 저장한 파일을 선택하세요. 먼저 내용을 확인한 뒤 복원할 수 있어요.</small>`:
          `<p>모든 필명의 정산 내역, 저장된 원본과 표지, 입금 확인, 종소세 자료를 한 파일에 담아요. 예시 자료는 제외해요.</p>`}
        ${importing?'<label class=checkLine><input type=checkbox id=useRecovery>비밀번호 대신 개인 복구 키 사용</label>':""}
        <label><span id=secretLabel>백업 비밀번호</span><input required type=password id=backupPass autocomplete="${importing?"current-password":"new-password"}" placeholder="${importing?"백업할 때 사용한 비밀번호":"12자 이상으로 입력하세요"}"></label>
        ${importing?"":`<label>비밀번호 확인<input type=password required id=backupAgain autocomplete=new-password></label>
          <p class=hint>파일마다 새 개인 복구 키가 발급돼요. 비밀번호와 복구 키를 모두 잃으면 관리자도 복구할 수 없어요.</p>`}
        <button class=primary>${importing?"백업 내용 확인":"암호화 파일 만들기"}</button>
      </form><p id=backupStatus role=status></p><div id=backupResult></div>`;
      const form=$("backupForm"),status=$("backupStatus"),out=$("backupResult");
      if(importing)$("useRecovery").onchange=()=>{
        const use=$("useRecovery").checked;
        $("secretLabel").textContent=use?"이 파일의 개인 복구 키":"백업 비밀번호";
        $("backupPass").value="";
        $("backupPass").placeholder=use?"CM2-로 시작하는 키 전체":"백업할 때 사용한 비밀번호";
      };
      form.onsubmit=async e=>{
        e.preventDefault();
        if(busy)return;
        const password=$("backupPass").value;
        if(!importing&&password.trim().length<12){status.textContent="비밀번호를 12자 이상으로 입력해 주세요.";return}
        if(!importing&&password!==$("backupAgain").value){status.textContent="비밀번호가 서로 달라요.";return}
        const input=importing?$("backupInput").files[0]:null;
        lock(true);status.textContent=importing?"암호와 파일을 확인하고 있어요…":"이 기기에서 암호화하고 있어요…";
        try{
          if(importing){
            const result=await read(input,password,status,$("useRecovery").checked);
            const before=snapshot(prefix);
            const existing=JSON.parse(localStorage.getItem(prefix+keys[0])||"[]").length;
            form.remove();
            status.textContent=new Date(result.manifest.date).toLocaleString("ko-KR")+" 백업 · "+result.counts;
            out.innerHTML=`<p class=hint>이 브라우저의 정산 ${existing}건과 원본, 표지, 입금·세금 자료를 백업 시점으로 교체해요. 현재 자료를 남기려면 먼저 별도로 백업하세요.</p>
              <label class=checkLine><input type=checkbox id=replaceOK>현재 자료가 교체되는 것을 확인했어요.</label>
              <button id=restoreNow class=primary>이 백업으로 복원</button>`;
            $("restoreNow").onclick=async()=>{
              if(!$("replaceOK").checked){$("replaceOK").focus();return}
              lock(true);status.textContent="자료를 복원하고 있어요. 이 창을 닫지 마세요.";
              try{await restore(result,before)}
              catch{status.textContent="복원하지 못했어요. 기존 자료는 그대로예요. 저장 공간과 다른 창의 변경 사항을 확인해 주세요.";lock(false)}
            };
          }else{
            const {counts,file,recovery}=await create(password,status);
            form.remove();
            status.textContent=counts;
            out.innerHTML=`<p>파일을 저장해야 백업이 완료돼요. 기기를 바꾸기 전에 ‘복원하기’에서 파일과 비밀번호를 확인해 보세요.</p>
              <div class="flex wrap"><button class=primary id=downloadBackup>백업 파일 저장</button></div>
              <p><b>이 백업의 개인 복구 키</b></p>
              <small>비밀번호 없이도 이 파일을 열 수 있는 키예요. 비밀번호 관리자 등 백업 파일과 다른 곳에 보관하세요. 창을 닫으면 다시 볼 수 없어요.</small>
              <textarea readonly id=keyText rows=4 aria-label="개인 복구 키"></textarea>
              <button id=copyKey>복구 키 복사</button>
              <p class=hint>아이폰은 파일 앱에서 iCloud Drive에, 안드로이드는 Google Drive에 보관할 수 있어요. 새 기록은 다시 백업해 주세요. 자동 동기화되지 않아요.</p>`;
            $("keyText").value=recovery;
            $("copyKey").onclick=async()=>{
              try{await navigator.clipboard.writeText(recovery);$("copyKey").textContent="복사했어요"}
              catch{$("keyText").select();$("copyKey").textContent="선택한 키를 복사해 주세요"}
            };
            url=URL.createObjectURL(file);
            $("downloadBackup").onclick=()=>{
              const a=document.createElement("a");a.href=url;a.download=file.name;out.append(a);a.click();a.remove();
            };
            if(navigator.canShare?.({files:[file]})){
              const share=document.createElement("button");share.textContent="공유 · 파일에 저장";
              $("downloadBackup").after(share);
              share.onclick=async()=>{
                try{await navigator.share({files:[file]})}
                catch(e){if(e.name!=="AbortError")status.textContent="공유가 지원되지 않아요. 백업 파일 저장을 이용하세요."}
              };
            }
          }
        }catch{
          status.textContent=importing?"비밀번호 또는 복구 키가 다르거나 파일이 손상됐어요. 기존 자료는 변경되지 않았어요.":"백업을 만들지 못했어요. 저장된 원본과 브라우저 저장 공간을 확인해 주세요.";
        }finally{lock(false)}
      };
    }
    $("exportTab").onclick=()=>show(false);
    $("importTab").onclick=()=>show(true);
    show(false);modal.showModal();
  }
  const legacyPointer="chocomoney.active",claimed="chocomoney.guestImported";
  const legacyBase=()=>localStorage.getItem(legacyPointer)||"";
  async function importGuest(){
    const base=legacyBase(),before=snapshot(prefix),guest=snapshot(base);
    const merged=new Map(before);
    for(const [k,v] of guest){
      if(!merged.has(k)){merged.set(k,v);continue}
      if(!keys.includes(k))continue;
      const existing=JSON.parse(merged.get(k)),incoming=JSON.parse(v);
      const key=r=>JSON.stringify(k===keys[0]?r:k===keys[2]?[r.s,r.cut,r.signature]:k===keys[3]?[r.year,r.payer,r.side,r.type]:r[0]);
      const taken=new Set(existing.map(key));
      merged.set(k,JSON.stringify(existing.concat(incoming.filter(r=>!taken.has(key(r))))));
    }
    const refs=new Set(JSON.parse(merged.get(keys[0])||"[]").map(r=>r.original).filter(Boolean));
    const contents=[[],[]],manifest={settings:[...merged],files:[],date:Date.now()};
    for(let store=0;store<2;store++){
      const values=new Map(await entries(prefix,store));
      for(const [id,blob] of await entries(base,store)){
        if(!values.has(id))values.set(id,blob);
      }
      for(const [id,b] of values){
        if(!store&&!refs.has(id))continue;
        contents[store].push([id,b]);
        manifest.files.push({store,id,size:b.size,name:b.name||"",type:b.type});
      }
    }
    validate(manifest);
    await restore({manifest,contents},before,()=>{
      check(!localStorage.getItem(claimed)&&legacyBase()===base&&JSON.stringify(snapshot(base))===JSON.stringify(guest));
      check(!document.documentElement.classList.contains("locked"));
      localStorage.setItem(claimed,scope);
    });
  }
  if(scope&&!localStorage.getItem(claimed)&&keys.some(k=>localStorage.getItem(legacyBase()+k)?.length>2)){
    const button=document.createElement("button");
    button.textContent="비회원 자료 가져오기";button.id="guestImport";
    $("backupOpen").after(button);
    button.onclick=()=>{
      const modal=document.createElement("dialog");
      modal.className="backupDialog";
      modal.innerHTML=`<div class=row><h2>비회원 자료 가져오기</h2><button class=plain>닫기</button></div>
        <p>이 브라우저에 로그인 없이 저장했던 자료 전체를 현재 계정의 기기 내 기록에 추가해요. 한 계정에서 한 번만 가져올 수 있어요.</p>
        <p class=hint>공용 기기이거나 다른 사람의 자료가 섞였다면 진행하지 마세요. 같은 설정이나 표지가 있으면 현재 계정 것을 유지해요. 별도로 등록했던 정산은 중복될 수 있어요.</p>
        <label class=checkLine><input type=checkbox>모두 제 자료이며 현재 계정으로 가져올게요.</label>
        <button class=primary disabled>가져오기</button><p role=status></p>`;
      const box=modal.querySelector("input"),run=modal.querySelector(".primary");
      modal.querySelector("button").onclick=()=>modal.close();
      modal.onclose=()=>modal.remove();
      box.onchange=()=>run.disabled=!box.checked;
      run.onclick=async()=>{
        if(!box.checked||run.disabled)return;
        box.disabled=run.disabled=true;
        modal.querySelector("[role=status]").textContent="자료를 옮기고 있어요.";
        try{await importGuest()}catch{
          modal.querySelector("[role=status]").textContent="가져오지 못했어요. 원본 파일과 저장 공간을 확인한 뒤 새로고침해 주세요.";
        }
      };
      document.body.append(modal);modal.showModal();
    };
  }
  $("backupOpen").onclick=openBackup;
  if(sessionStorage.getItem("chocomoney.restored")){
    const synced=sessionStorage.getItem("chocomoney.restored")==="sync";
    const guest=sessionStorage.getItem("chocomoney.restored")==="guest";
    sessionStorage.removeItem("chocomoney.restored");
    const message=document.createElement("p");
    message.setAttribute("role","status");
    message.textContent=synced?"다른 기기의 정산 자료를 동기화했어요.":guest?"비회원 자료를 가져왔어요. 정산 내역을 확인하세요.":"백업을 복원했어요. 정산 내역에서 원본을 확인하세요.";
    $("backupOpen").after(message);
  }
  return {prefix,collect,validate,restore,active};
})();
