(() => {
  // work/node_modules/lucide/dist/esm/defaultAttributes.mjs
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  };

  // work/node_modules/lucide/dist/esm/createElement.mjs
  var createSVGElement = ([tag, attrs, children]) => {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs).forEach((name) => {
      element.setAttribute(name, String(attrs[name]));
    });
    if (children?.length) {
      children.forEach((child) => {
        const childElement = createSVGElement(child);
        element.appendChild(childElement);
      });
    }
    return element;
  };
  var createElement = (iconNode, customAttrs = {}) => {
    const tag = "svg";
    const attrs = {
      ...defaultAttributes,
      ...customAttrs
    };
    return createSVGElement([tag, attrs, iconNode]);
  };

  // work/node_modules/lucide/dist/esm/shared/src/utils/mergeClasses.mjs
  var mergeClasses = (...classes) => {
    const tokens = /* @__PURE__ */ new Set();
    for (const cls of classes) {
      if (typeof cls !== "string") continue;
      for (const token of cls.split(/\s+/)) {
        if (token) tokens.add(token);
      }
    }
    return [...tokens].join(" ");
  };

  // work/node_modules/lucide/dist/esm/shared/src/utils/hasA11yProp.mjs
  var hasA11yProp = (props) => {
    if (props == null || typeof props !== "object") {
      return false;
    }
    for (const prop in props) {
      if (Object.prototype.hasOwnProperty.call(props, prop) && (prop.startsWith("aria-") || prop === "role" || prop === "title") && props[prop] != null) {
        return true;
      }
    }
    return false;
  };

  // work/node_modules/lucide/dist/esm/shared/src/utils/toCamelCase.mjs
  var toCamelCase = (string) => {
    let out = "";
    let upperNext = false;
    for (const ch of string) {
      if (ch === "-" || ch === "_" || ch <= " ") {
        upperNext = out.length > 0;
        continue;
      }
      if (out.length === 0) {
        out += ch.toLowerCase();
      } else {
        out += upperNext ? ch.toUpperCase() : ch;
      }
      upperNext = false;
    }
    return out;
  };

  // work/node_modules/lucide/dist/esm/shared/src/utils/toPascalCase.mjs
  var toPascalCase = (string) => {
    const camelCase = toCamelCase(string);
    return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
  };

  // work/node_modules/lucide/dist/esm/replaceElement.mjs
  var getAttrs = (element) => Array.from(element.attributes).reduce((attrs, attr) => {
    attrs[attr.name] = attr.value;
    return attrs;
  }, {});
  var getClassNames = (attrs) => {
    if (typeof attrs === "string") return attrs.split(" ").filter(Boolean);
    if (!attrs || !attrs.class) return [];
    if (attrs.class && typeof attrs.class === "string") {
      return attrs.class.split(" ").filter(Boolean);
    }
    if (attrs.class && Array.isArray(attrs.class)) {
      return attrs.class.filter(Boolean);
    }
    return [];
  };
  var replaceElement = (element, { nameAttr, icons: icons2, attrs }) => {
    const iconName = element.getAttribute(nameAttr);
    if (iconName == null) return;
    const ComponentName = toPascalCase(iconName);
    const iconNode = icons2[ComponentName];
    if (!iconNode) {
      return console.warn(
        `${element.outerHTML} icon name was not found in the provided icons object.`
      );
    }
    const elementAttrs = getAttrs(element);
    const ariaProps = hasA11yProp(elementAttrs) || hasA11yProp(attrs) ? {} : { "aria-hidden": "true" };
    const iconAttrs = {
      ...defaultAttributes,
      "data-lucide": iconName,
      ...ariaProps,
      ...attrs,
      ...elementAttrs
    };
    const elementClassNames = getClassNames(elementAttrs);
    const className = getClassNames(attrs);
    const classNames = mergeClasses(
      "lucide",
      `lucide-${iconName}`,
      ...elementClassNames,
      ...className
    );
    if (classNames) {
      Object.assign(iconAttrs, {
        class: classNames
      });
    }
    const svgElement = createElement(iconNode, iconAttrs);
    return element.parentNode?.replaceChild(svgElement, element);
  };

  // work/node_modules/lucide/dist/esm/icons/book-open-check.mjs
  var BookOpenCheck = [
    ["path", { d: "M12 5v16" }],
    ["path", { d: "m16 12 2 2 4-4" }],
    [
      "path",
      {
        d: "M22 6V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2h4.001A2 2 0 0 0 22 17v-1.344"
      }
    ]
  ];

  // work/node_modules/lucide/dist/esm/icons/calculator.mjs
  var Calculator = [
    ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2" }],
    ["line", { x1: "8", x2: "16", y1: "6", y2: "6" }],
    ["line", { x1: "16", x2: "16", y1: "14", y2: "18" }],
    ["path", { d: "M16 10h.01" }],
    ["path", { d: "M12 10h.01" }],
    ["path", { d: "M8 10h.01" }],
    ["path", { d: "M12 14h.01" }],
    ["path", { d: "M8 14h.01" }],
    ["path", { d: "M12 18h.01" }],
    ["path", { d: "M8 18h.01" }]
  ];

  var Screenshot = [
    ["rect", { x:"3", y:"3", width:"18", height:"18", rx:"3" }],
    ["circle", { cx:"8.5", cy:"8.5", r:"1.5" }],
    ["path", { d:"M3 17l5-5 4 4 5-6 4 4" }]
  ];

  // work/node_modules/lucide/dist/esm/icons/chevron-right.mjs
  var ChevronRight = [["path", { d: "m9 18 6-6-6-6" }]];

  // work/node_modules/lucide/dist/esm/icons/download.mjs
  var Download = [
    ["path", { d: "M12 15V3" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
    ["path", { d: "m7 10 5 5 5-5" }]
  ];

  // work/node_modules/lucide/dist/esm/icons/file-spreadsheet.mjs
  var FileSpreadsheet = [
    [
      "path",
      {
        d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"
      }
    ],
    ["path", { d: "M14 2v5a1 1 0 0 0 1 1h5" }],
    ["path", { d: "M8 13h2" }],
    ["path", { d: "M14 13h2" }],
    ["path", { d: "M8 17h2" }],
    ["path", { d: "M14 17h2" }]
  ];

  // work/node_modules/lucide/dist/esm/icons/layout-dashboard.mjs
  var LayoutDashboard = [
    ["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1" }],
    ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1" }],
    ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1" }],
    ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1" }]
  ];

  // work/node_modules/lucide/dist/esm/icons/plus.mjs
  var Plus = [
    ["path", { d: "M5 12h14" }],
    ["path", { d: "M12 5v14" }]
  ];

  // work/node_modules/lucide/dist/esm/icons/receipt-text.mjs
  var ReceiptText = [
    ["path", { d: "M13 16H8" }],
    ["path", { d: "M14 8H8" }],
    ["path", { d: "M16 12H8" }],
    [
      "path",
      {
        d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"
      }
    ]
  ];

  // work/node_modules/lucide/dist/esm/icons/trash.mjs
  var Trash = [
    ["path", { d: "M10 11v6" }],
    ["path", { d: "M14 11v6" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" }],
    ["path", { d: "M3 6h18" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }]
  ];

  // work/node_modules/lucide/dist/esm/icons/upload.mjs
  var Upload = [
    ["path", { d: "M12 3v12" }],
    ["path", { d: "m17 8-5-5-5 5" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }]
  ];

  // work/node_modules/lucide/dist/esm/icons/x.mjs
  var X = [
    ["path", { d: "M18 6 6 18" }],
    ["path", { d: "m6 6 12 12" }]
  ];

  // work/node_modules/lucide/dist/esm/lucide.mjs
  var createIcons = ({
    icons: icons2 = {},
    nameAttr = "data-lucide",
    attrs = {},
    root = document,
    inTemplates
  } = {}) => {
    if (!Object.values(icons2).length) {
      throw new Error(
        "Please provide an icons object.\nIf you want to use all the icons you can import it like:\n `import { createIcons, icons } from 'lucide';\nlucide.createIcons({icons});`"
      );
    }
    if (typeof root === "undefined") {
      throw new Error("`createIcons()` only works in a browser environment.");
    }
    const elementsToReplace = Array.from(root.querySelectorAll(`[${nameAttr}]`));
    elementsToReplace.forEach((element) => replaceElement(element, { nameAttr, icons: icons2, attrs }));
    if (inTemplates) {
      const templates = Array.from(root.querySelectorAll("template"));
      templates.forEach(
        (template) => createIcons({
          icons: icons2,
          nameAttr,
          attrs,
          root: template.content,
          inTemplates
        })
      );
    }
    if (nameAttr === "data-lucide") {
      const deprecatedElements = root.querySelectorAll("[icon-name]");
      if (deprecatedElements.length > 0) {
        console.warn(
          "[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"
        );
        Array.from(deprecatedElements).forEach(
          (element) => replaceElement(element, { nameAttr: "icon-name", icons: icons2, attrs })
        );
      }
    }
  };

  // work/main.js
  var icons = () => createIcons({ icons: { LayoutDashboard, ReceiptText, Calculator, Screenshot, BookOpenCheck, Upload, Download, ChevronRight, X, Trash2: Trash, Plus, FileSpreadsheet } });
  var $ = (s) => document.querySelector(s);
  var main = $("main");
  var dlg = $("dialog");
  var key = moneyStore.prefix+"chocomoney.note.v1";
  var data = JSON.parse(localStorage.getItem(key) || "[]");
  var demo = false;
  var tab = 0;
  var month = "";
  var find = "";
  var esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;").replaceAll(">", "&gt;");
  var won = (n) => n.toLocaleString("ko-KR") + "원";
  var sum = (a) => a.reduce((s, r) => s + r.n, 0);
  var pad = (n) => String(n).padStart(2, "0");
  var now = /* @__PURE__ */ new Date();
  var offset = (m, i) => {
    let [y, a] = m.split("-").map(Number), d = new Date(y, a - 1 + i, 1);
    return d.getFullYear() + "-" + pad(d.getMonth() + 1);
  };
  var current = now.getFullYear() + "-" + pad(now.getMonth() + 1);
  var sample = exampleRows(current,offset);
  var art = document.getElementById("bird").innerHTML;
  var colors = ["var(--slice1)", "var(--slice2)", "var(--slice3)", "var(--slice4)", "var(--slice5)", "var(--slice6)"];
  var realImages = /* @__PURE__ */ new Map();
  var demoImages = /* @__PURE__ */ new Map();
  var images = () => demo ? demoImages : realImages;
  var imageDB;
  var ready = new Promise((resolve) => {
    try {
      const request = indexedDB.open(moneyStore.prefix+"chocomoney.note.covers", 1);
      request.onupgradeneeded = () => request.result.createObjectStore("images");
      request.onerror = () => resolve(false);
      request.onsuccess = () => {
        imageDB = request.result;
        const tx = imageDB.transaction("images");
        const cursor = tx.objectStore("images").openCursor();
        cursor.onsuccess = () => {
          const c = cursor.result;
          if (c) {
            realImages.set(c.key, URL.createObjectURL(c.value));
            c.continue();
          }
        };
        tx.oncomplete = () => resolve(true);
        tx.onabort = () => resolve(false);
      };
    } catch {
      resolve(false);
    }
  });
  function coverButton(name, i) {
    const url2 = images().get(name), label = url2 ? "표지 보기" : "표지 등록";
    return `<button class="jacket" data-name="${esc(name)}" aria-label="${esc(name)} ${label}" onclick="openCover(this.dataset.name)">${url2 ? `<img class=book alt="" src="${url2}">` : cover(i)}<span>${label}</span></button>`;
  }
  function refreshImages() {
    document.querySelectorAll("button.jacket").forEach((el, i) => el.outerHTML = coverButton(el.dataset.name, i));
  }
  ready.then(refreshImages);
  var viewer = document.createElement("dialog");
  viewer.className = "coverDialog";
  document.body.append(viewer);
  window.openCover = async (name) => {
    const store = images(), practice = demo;
    const available = await ready;
    if (viewer.open) return;
    let pending = null, preview = "", busy = false, seq = 0;
    const original = store.get(name);
    viewer.innerHTML = `<div class=row><h2>작품 표지</h2><button class=plain aria-label="닫기" id=closeCover>닫기</button></div>
 <div id=picture></div><h2 style="overflow-wrap:anywhere">${esc(name)}</h2>
 <p class=muted>${practice ? "예시 표지는 새로고침하면 초기화돼요." : "분야와 제목이 같은 작품에 함께 표시돼요. 동기화를 켜면 표지도 함께 옮겨져요. 엑셀에는 포함되지 않아요."}</p>
 <input hidden type=file id=pickCover accept="image/jpeg,image/png,image/webp">
 <p id=coverStatus role=status></p>
 <div class="flex wrap"><button id=selectCover>${original ? "표지 변경" : "이미지 선택"}</button>${original ? '<button id=deleteCover class="plain danger">표지 삭제</button>' : ""}<button id=saveCover class="primary right" disabled>저장</button></div>`;
    const pic = $("#picture"), status = $("#coverStatus"), input = $("#pickCover"), save = $("#saveCover");
    const show = (url2) => pic.innerHTML = url2 ? `<img src="${url2}" alt="${esc(name)} 표지">` : '<button id="emptyCover">＋ 표지 이미지 선택<br><small>JPG \xB7 PNG \xB7 WebP</small></button>';
    show(original);
    $("#selectCover").onclick = () => input.click();
    if ($("#emptyCover")) $("#emptyCover").onclick = () => input.click();
    $("#closeCover").onclick = () => viewer.close();
    viewer.oncancel = (e) => {
      if (busy) e.preventDefault();
    };
    viewer.onclose = () => {
      seq++;
      if (preview) URL.revokeObjectURL(preview);
      viewer.innerHTML = "";
    };
    input.onchange = async () => {
      const f = input.files[0];
      if (!f) return;
      const ticket = ++seq;
      input.value = "";
      save.disabled = true;
      pending = null;
      status.textContent = "이미지 확인 중…";
      try {
        if (!["image/jpeg", "image/png", "image/webp"].includes(f.type) || f.size > 25 * 1024 * 1024) throw Error();
        const bitmap = await createImageBitmap(f);
        const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        const blob = await new Promise((done) => canvas.toBlob(done, "image/webp", 0.93));
        if (ticket !== seq) return;
        if (!blob) throw Error();
        pending = blob;
        if (preview) URL.revokeObjectURL(preview);
        preview = URL.createObjectURL(blob);
        show(preview);
        status.textContent = "미리보기를 확인하고 저장하세요.";
        save.disabled = false;
      } catch {
        if (ticket === seq) status.textContent = "이미지를 읽을 수 없어요. 25MB 이하의 JPG, PNG, WebP 파일을 선택하세요.";
      }
    };
    async function update(blob) {
      if (busy) return;
      busy = true;
      seq++;
      viewer.querySelectorAll("button").forEach((b) => b.disabled = true);
      try {
        if (!practice) {
          if (!available) throw Error();
          await new Promise((resolve, reject) => {
            const tx = imageDB.transaction("images", "readwrite"), table2 = tx.objectStore("images");
            tx.oncomplete = resolve;
            tx.onabort = reject;
            if (blob) table2.put(blob, name);
            else table2.delete(name);
          });
        }
        if(!practice)window.dispatchEvent(new Event("moneychange"));
        if (original) URL.revokeObjectURL(original);
        if (blob) store.set(name, URL.createObjectURL(blob));
        else store.delete(name);
        viewer.close();
        refreshImages();
      } catch {
        busy = false;
        viewer.querySelectorAll("button").forEach((b) => b.disabled = false);
        save.disabled = !pending;
        status.textContent = "저장하지 못했어요. 브라우저 저장 권한과 공간을 확인해 주세요.";
      }
    }
    save.onclick = () => {
      if (pending) update(pending);
    };
    if (original) $("#deleteCover").onclick = () => {
      if (confirm("이 작품의 표지를 삭제할까요? 정산 내역은 유지돼요.")) update(null);
    };
    viewer.showModal();
  };
  function group(a, k) {
    let map = /* @__PURE__ */ new Map();
    for (let r of a) map.set(r[k], (map.get(r[k]) || 0) + r.n);
    return [...map].sort((a2, b) => b[1] - a2[1]);
  }
  var rows = () => demo ? sample : data;
  let pen = null;
  const penOf = r => r.pen || "";
  const scoped = () => !demo && tab !== 2 && pen !== null;
  const matchesPen = r => !scoped() || penOf(r) === pen;
  const pens = () => [...new Set(data.map(penOf))].sort((a,b)=>a.localeCompare(b,"ko"));
  function penField(value = pen || "") {
    return `<label>필명 (선택)<input name="pen" list="penNames" autocomplete="off" placeholder="기존 필명 선택 또는 새 필명 입력" value="${esc(value)}"></label>
      <datalist id="penNames">${opts(pens().filter(Boolean))}</datalist>`;
  }
  function penBar(){
    if(demo)return "";
    if(tab===2)return '<p class=hint>종소세 대조는 모든 필명을 합산해요.</p>';
    return `<div class="penBar"><label>필명별 보기<select id="penFilter"><option value="-1">전체 필명</option>
      ${pens().map((name,i)=>`<option value="${i}" ${name===pen?"selected":""}>${esc(name||"필명 미지정")}</option>`).join("")}</select></label>
      <small>${scoped()?"입금 확인과 이월금 관리는 ‘전체 필명’에서 할 수 있어요.":"직접 입력이나 가져오기에서 새 필명을 등록할 수 있어요."}</small></div>`;
  }
  window.assignPen = () => {
    const targets=new Set(filtered);
    dlg.innerHTML=title("검색 결과 필명 변경")+`<form id=assign><p class=hint>현재 검색 결과 ${targets.size}건 모두에 적용해요. 비워 두면 필명 미지정으로 바뀌어요.</p>${penField()}<button class="primary right">적용</button></form>`;
    $("#assign").onsubmit=e=>{
      e.preventDefault();
      const name=e.target.elements.pen.value.trim();
      if(!confirm(targets.size+"건의 필명을 "+(name||"미지정")+"으로 변경할까요?"))return;
      if(persist(data.map(r=>targets.has(r)?{...r,pen:name}:r))){
        dlg.close(); pen=name; find=""; render();
      }
    };
    dlg.showModal();
  };
  var opts = (list, val) => list.map((x) => `<option ${x === val ? "selected" : ""}>${esc(x)}</option>`).join("");
  var labels = { out: "다음 달로 이월", paid: "이월금 수령", mg: "MG 수령", md: "MG 차감", adv: "선인세 수령", ad: "선인세 차감" };
  var keys = Object.keys(labels);
  var delta = (r) => (r.paid || 0) + (r.mg || 0) + (r.adv || 0) - (r.out || 0) - (r.md || 0) - (r.ad || 0);
  var extra = (r) => keys.map((k) => `<label>${labels[k]}<input min=0 type=number inputmode=numeric placeholder="0" name="${k}" value="${r[k] || ""}"></label>`).join("");
  var readExtra = (el) => Object.fromEntries(keys.map((k) => [k, Number(el.querySelector("[name=" + k + "]").value)]));
  var tags = (r) => keys.filter((k) => r[k]).map((k) => labels[k] + " " + won(r[k])).join(" \xB7 ");
  var checked = (r) => keys.every((k) => Number.isSafeInteger(r[k]) && r[k] >= 0) && Number.isSafeInteger(r.n);
  function ledger(a) {
    let accounts = /* @__PURE__ */ new Map();
    for (let r of a) {
      let k = JSON.stringify([workName(r), r.s]);
      if (!accounts.has(k)) accounts.set(k, { t: workName(r), s: r.s, c: 0, m: 0, b: 0, active: false });
      let v = accounts.get(k);
      v.c += (r.out || 0) - (r.paid || 0);
      v.m += (r.mg || 0) - (r.md || 0);
      v.b += (r.adv || 0) - (r.ad || 0);
      if (r.mg || r.md || r.adv || r.ad) v.active = true;
    }
    const latest=new Map();
    for(const r of a)for(const v of r.guide?.advances||[]){
      const key=JSON.stringify([r.s,r.pen,r.kind,v.title]),stamp=r.m+r.guide.sale;
      if(v.remaining!=null&&(!latest.has(key)||latest.get(key).stamp<=stamp))latest.set(key,{stamp,v,r});
    }
    const balances=[...latest.values()].map(({v,r})=>`<div class="item row wrap"><b>${esc(v.title)} <small>${esc(r.s)} · ${esc(r.m)} 정산서</small></b><span class=pill>선인세 잔액 ${won(Math.round(v.remaining))}</span></div>`).join("");
    let arr = [...accounts.values()].filter((v) => v.active);
    return `<section style="margin-top:20px"><div class="row wrap"><h2>MG \xB7 선인세 잔액</h2><small>${month} 말까지 누적</small></div>${balances}${arr.map((v) => `<div class="item row wrap"><b>${esc(v.t)} <small>${esc(v.s)}</small></b><div class="flex wrap">${["MG", "선인세"].map((l, i) => {
      let n = [v.m, v.b][i];
      return `<span class="pill ${n < 0 ? "danger" : ""}">${l} ${won(n)}</span>`;
    }).join("")}</div></div>`).join("")}<p class=muted style="margin-top:14px">${balances?"정산서 잔액은 작품별 최신 내역이에요. 직접 입력한 금액은 별도로 표시해요.":"분야, 작품명과 정산처가 같은 기록을 합산해요."} ${arr.some((v) => Math.min(v.m, v.b) < 0) ? "음수 잔액이 있어요. 이전 달 이월이나 선지급 내역을 확인하세요." : balances?"":"직접 입력이나 수정에서 수령액과 차감액을 적어 주세요."}</p></section>`;
  }
  function records(a) {
    return a.map((r, i) => `<div class="item row wrap">${r.quick?"":coverButton(workName(r), i)}<div style="flex:1;min-width:100px;overflow-wrap:anywhere"><small>${r.quick?esc(r.m)+" · "+kindOf(r)+(r.pen?" · "+esc(r.pen):""):`${demo?"":esc(penOf(r)||"필명 미지정")+" · "}${kindOf(r)} \xB7 ${r.m} \xB7 ${esc(r.s)} · ${esc(r.platform||"플랫폼 미지정")}`}</small><br><b>${esc(r.quick?r.s:r.t)}</b><div class=muted>${esc(r.f)}</div>${r.quick?`<small>${taxText(r)}</small>${guideView(r.guide)}`:""}${!demo&&r.original?`<br><button class=plain onclick="viewOriginal(${data.indexOf(r)})">원본 보기</button>`:""}${r.royaltyMonth?`<small>판매월 ${esc(r.royaltyMonth)}${r.royaltyNote?" · "+esc(r.royaltyNote):""}</small>`:""}</div><b>${won(r.n)}</b><button class=editBtn onclick="editRow(${rows().indexOf(r)})">수정</button>${demo ? "" : `<button class="plain danger" onclick="removeRow(${data.indexOf(r)})">삭제</button>`}${tags(r) ? `<div class=detail>${tags(r)}</div>` : ""}</div>`).join("") || "<p>해당 내역이 없어요.</p>";
  }
  // Tesseract TSV level 4 is a line, level 5 is a word with a confidence score.
  function readPhoto(text,tsv){
    const compact=s=>s.replace(/\s/g,"");
    const lines=[];let currentLine;
    for(const row of (tsv||"").split("\n")){
      const c=row.split("\t"),x=+c[6],y=+c[7],w=+c[8],h=+c[9];
      if(c[0]==="4"){currentLine={x,y,w,h,words:[]};lines.push(currentLine)}
      if(c[0]==="5"&&currentLine&&c[11]?.trim())currentLine.words.push({x,w,h,score:+c[10],s:c[11].trim()});
    }
    const raw=text.split("\n").map(s=>s.trim()).filter(Boolean);
    const matched=lines.filter(l=>l.words.length);
    const rows=raw.map((s,i)=>{
      const row=matched[i];
      return row&&compact(row.words.map(a=>a.s).join(""))===compact(s)?{...row,s}:{words:[],s};
    });
    const low=(words,n=90)=>!words.length||words.some(a=>!(a.score>=n));
    let result=[],source,date,platform,title,header,skipped=0;
    for(const row of rows){
      const {s,words}=row,c=compact(s);
      if(/^(총합계|총계|합계|소계|합산|총정산액|차감|이월|선인세|MG|세금|원천|공제|부가세|계좌|사업자|전화|연락처|페이지)/i.test(c))continue;
      if(/^(실제|실)?입금(일|월|날짜)|^(정산|지급)(월|일)/.test(c)){
        const day=c.match(/20\d\d[.년\/-]?\d{1,2}/)?.[0],paid=c.includes("입금");
        if(day&&parseMonth(day)&&(!date||paid))date={v:parseMonth(day),warn:!paid||low(words),row};
        continue;
      }
      if(/작품명|도서명|제목/.test(c)&&/정산액|금액|지급액|수령액|인세|발생액/.test(c)){
        let chars=words.flatMap(w=>Array(w.s.length).fill(w));
        header=Array.from(c.matchAll(/작품명|도서명|제목|플랫폼명?|서비스명|실지급액|실수령액|정산금액|정산액|지급액|발생액|금액|인세|세전지급액|세금|원천징수액?|배분율|매출액/g),m=>({label:m[0],x:chars[m.index]?.x})).filter(col=>Number.isFinite(col.x));
        continue;
      }
      if(/^(출판사|정산처|에이전시)/.test(c)){
        const v=c.replace(/^(출판사|정산처|에이전시)명?[:：]?/,"");
        if(v)source={v,warn:low(words),row};continue;
      }
      if(/^플랫폼/.test(c)){platform={v:c.replace(/^플랫폼명?[:：]?/,""),warn:low(words),row};continue}
      if(/^(작품명|도서명|제목)/.test(c)){title={v:s.replace(/^[^:：]*[:：]\s*/,"")===s?c.replace(/^(작품명|도서명|제목)/,""):s.split(/[:：]/).slice(1).join(":").trim(),warn:low(words),row};continue}
      if(/^(입금액|등록일|발행일|작성일|정산기간|20\d\d[년./-])/.test(c))continue;
      let t,p=platform,amount,ambiguous=false;
      if(header?.length>=2&&words.length){
        const cols=header.map(col=>({...col,words:[]}));
        for(const word of words){
          const col=cols.filter(k=>word.x>=k.x-row.h*.65).pop()||cols[0];
          col.words.push(word);
        }
        const value=(col,limit=90)=>{
          if(!col)return;
          let a=col.words,joined=a.map((w,j)=>((j&&w.x-a[j-1].x-a[j-1].w>row.h*.22)?" ":"")+w.s).join("");
          return {v:joined,warn:low(a,limit),row};
        };
        t=value(cols.find(k=>/작품명|도서명|제목/.test(k.label)));
        p=value(cols.find(k=>/플랫폼|서비스명/.test(k.label)))||p;
        const cash=cols.filter(k=>/^(실지급액|실수령액|정산금액|정산액|지급액|금액|발생액|인세)$/.test(k.label));
        amount=value(cash.find(k=>k.label.startsWith("실"))||cash.at(-1),92);
        ambiguous=cash.length!==1;
        if(!amount?.v&&!/\d/.test(c))continue;
      }
      if(!amount?.v){
        const match=s.match(/[(（]?[-+]?\d[\d,]*(?:\s*,\s*\d+)*\s*원?[)）]?\s*$/);
        if(!match){if(/\d/.test(c))skipped++;continue}
        const prefix=s.slice(0,match.index).replace(/[₩:：\s]+$/,"").trim();
        const label=/^(정산액|정산금액|지급액|실지급액|실수령액|발생액|인세|금액)$/.test(compact(prefix));
        const parts=prefix.split(/\s{3,}/);
        const count=compact(match[0]).length;
        let j=words.length,n=0;while(j&&n<count)n+=words[--j].s.length;
        t=label||!prefix?title:{v:parts[0],warn:low(words.slice(0,j))||parts.length>1,row};
        if(parts.length===2&&!/\d/.test(parts[1]))p={v:parts[1],warn:true,row};
        ambiguous=!!header||/\d,\d{3}/.test(prefix)||parts.length>1;
        amount={v:match[0],warn:low(words.slice(j),92),row};
      }
      const money=moneyText(amount.v.replace(/（/g,"(").replace(/）/g,")"));
      const format=/^[-+]?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(money);
      amount.warn ||= ambiguous||!format||/\d\s+\d/.test(amount.v);
      amount.v=format?money.replaceAll(",",""):amount.v;
      if(p?.v)p={...p,v:platformName(p.v)};if(!t?.v)t={v:"",warn:true,row};
      result.push({t,p,amount,row});title=null;
    }
    return {source,date,result,skipped};
  }
  function photoStrip(row,canvas){
    if(!row?.w)return null;
    const strip=document.createElement("canvas"),top=Math.max(0,row.y-row.h*.3);
    const left=Math.max(0,row.x-10),w=Math.min(canvas.width-left,row.w+20),h=Math.min(canvas.height-top,row.h*1.6);
    strip.width=w;strip.height=h;strip.className="photoStrip";
    strip.setAttribute('aria-label','정산서 원본의 해당 줄');
    strip.getContext("2d").drawImage(canvas,left,top,w,h,0,0,w,h);
    return strip;
  }
  function fillPhoto(input,field){
    if(!field||input.dataset.changed)return;
    input.value=field.v;
    if(field.warn){
      input.classList.add("uncertain");
      const badge=document.createElement("small");
      badge.className="photoBadge";badge.textContent="확인 필요";
      input.before(badge);
    }
  }
  function showPhoto(el,canvas,text,tsv){
    const {date,source,result,skipped}=readPhoto(text,tsv);
    const untouched=$(".entry")&&![...$("#lines").querySelectorAll("input")].some(x=>x.value||x.dataset.changed);
    el.innerHTML=`<b>${!untouched?"직접 입력한 내역을 유지했어요.":result.length?Math.min(result.length,100)+"건을 읽었어요.":"금액을 찾지 못했어요. 캡쳐본을 보고 직접 입력해 주세요."}</b>
    ${skipped||result.length>100?"<p>일부 줄은 자동 입력하지 못했어요. 빠진 작품은 아래에서 추가하세요.</p>":""}
    <div id=photoStatus role=status></div><details><summary>인식한 글자 보기</summary><pre style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(text)}</pre></details>`;
    for(const [input,field] of [[$("#fm"),date],[$("#fs"),source]]){
      if(input.dataset.changed)continue;
      fillPhoto(input,field||{v:"",warn:true});
      const strip=photoStrip(field?.row,canvas);
      if(strip)input.after(strip);
    }
    if(untouched&&result.length){
      $("#lines").replaceChildren();
      for(const item of result.slice(0,100)){
        const entry=line(true);
        const strip=photoStrip(item.row,canvas);
        if(strip)entry.prepend(strip);
        [item.t,item.amount,item.p].forEach((f,j)=>fillPhoto(entry.querySelectorAll(".photoValue")[j],f));
      }
    }
    review();
  }
  // Locate a row bounded by horizontal rules and six vertical separators.
  function amountGrid(canvas){
    const {width:w,height:h}=canvas,px=canvas.getContext("2d").getImageData(0,0,w,h).data;
    const dark=(x,y)=>px[4*(y*w+x)+1]<169;
    const bands=[];
    for(let y=0;y<h;y++){
      let count=0;
      for(let x=0;x<w;x++)if(dark(x,y))count++;
      if(count<w*.54)continue;
      if(bands.length&&y-bands.at(-1).end<4)bands.at(-1).end=y;
      else bands.push({start:y,end:y});
    }
    for(let i=1;i<bands.length;i++){
      const top=bands[i-1].end+1,bottom=bands[i].start;
      if(bottom-top<12||bottom-top>w*.2)continue;
      const rules=[];
      for(let x=0;x<w;x++){
        let n=0;
        for(let y=top;y<bottom;y++)if(dark(x,y))n++;
        if(n<.83*(bottom-top))continue;
        if(rules.length&&x-rules.at(-1).end<4)rules.at(-1).end=x;
        else rules.push({start:x,end:x});
      }
      if(rules.length!==6||rules.some((r,j)=>j&&r.start-rules[j-1].end<w*.065))continue;
      const cells=[];
      for(let j=0;j<5;j++){
        const left=rules[j].end+1,right=rules[j+1].start-1;
        let x0=right,x1=left,y0=bottom,y1=top;
        for(let y=top+2;y<bottom-2;y++)for(let x=left;x<right;x++){
          if(!dark(x,y))continue;
          x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
        }
        if(x1-x0<4||y1-y0<5)break;
        cells.push({x0,x1,y0,y1});
      }
      if(cells.length===5&&cells.every(c=>c.x1-c.x0>1.4*(c.y1-c.y0)))return {cells,px,w,top};
    }
  }
  async function readGrid(worker,grid){
    const {cells,px,w}=grid;
    await worker.setParameters({tessedit_pageseg_mode:"6",tessedit_char_whitelist:"0123456789,."});
    for(const threshold of [155,195,120]){
      const c=document.createElement("canvas");
      c.width=420;c.height=5*76;
      const ctx=c.getContext("2d");
      ctx.fillStyle="white";ctx.fillRect(0,0,c.width,c.height);
      cells.forEach(({x0,x1,y0,y1},i)=>{
        const scale=Math.min(40/(y1-y0+1),380/(x1-x0+1));
        ctx.fillStyle="black";
        for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)
          if(px[4*(y*w+x)+1]<threshold)ctx.fillRect(16+Math.round((x-x0)*scale),i*76+15+Math.round((y-y0)*scale),Math.ceil(scale),Math.ceil(scale));
      });
      const result=await worker.recognize(c);
      const numbers=result.data.text.trim().split(/\n+/).map(v=>Number(v.replace(/[, .]/g,"")));
      if(numbers.length!==5||!numbers.every(Number.isSafeInteger))continue;
      const [gross,income,local,tax,net]=numbers;
      if(gross>0&&income+local===tax&&gross-tax===net)return {gross,tax,net};
    }
  }
  function noticeFields(text){
    const compact=text.replace(/[ \t]/g,"");
    const title=compact.match(/[<〈《＜]([^>〉》＞\n]+)[>〉》＞]/)?.[1]||"";
    const source=compact.match(/(?:^|\n)[\[【(]?([^\n\]【】]{1,30}?)정산금액안내/m)?.[1]||"";
    const paid=compact.match(/(?:입금|지급)(?:일|월|일자)?[:：]?(20\d\d[년./-]\d{1,2})/);
    const m=parseMonth(paid?.[1]||compact.match(/20\d\d년\d{1,2}월/)?.[0]);
    return {title,source,m,paid:!!paid};
  }
  function showNotice(meta,amounts,text){
    const {gross,tax,net}=amounts;
    const kind=kinds.find(k=>meta.title.includes(k));
    if(kind&&$("#importKind").value===kinds[0])$("#importKind").value=kind;
    const title=meta.title.replace(/[(（](웹툰|웹소설)[)）]$/,"");
    const image=$("#body .scroll");
    const body=$("#body");
    body.innerHTML=`<form id=noticeForm>
      <b>정산 금액을 확인해 주세요</b>
      <p class=hint>${meta.paid?"지급일에서 입금월을 읽었어요.":"정산서에 적힌 월이에요. 실제 입금월이 맞는지 확인해 주세요."}</p>
      <div class=fields><label>입금월<input required type=month name=m value="${esc(meta.m)}"></label>
      <label>출판사<input required name=s value="${esc(meta.source)}"></label>
      <label>작품명<input required name=t value="${esc(title)}"></label>
      <label>세전 금액<input required type=number min=0 name=gross value="${gross}"></label>
      <label>원천징수 합계<input required type=number min=0 name=tax value="${tax}"></label>
      <label>최종 정산액<input required type=number min=0 name=net value="${net}"></label></div>
      <p role=status class=hint></p><button class=primary>확인</button></form>
      <details><summary>인식한 글자 보기</summary><pre style="white-space:pre-wrap">${esc(text)}</pre></details>`;
    if(image)body.prepend(image);
    const form=$("#noticeForm"),f=form.elements,msg=form.querySelector("[role=status]");
    const check=()=>{
      const ok=[f.gross,f.tax,f.net].every(x=>Number.isSafeInteger(x.valueAsNumber))&&+f.gross.value-+f.tax.value===+f.net.value;
      msg.textContent=ok?won(+f.gross.value)+" − "+won(+f.tax.value)+" = "+won(+f.net.value):"세전 금액에서 원천징수액을 뺀 값과 최종 정산액이 달라요.";
      form.querySelector("button").disabled=!ok||!f.t.value.trim()||!f.s.value.trim()||!form.checkValidity();
    };
    form.oninput=check;check();
    form.onsubmit=async e=>{
      e.preventDefault();
      const row={m:f.m.value,s:f.s.value.trim(),t:f.t.value.trim(),n:+f.net.value,gross:+f.gross.value,tax:+f.tax.value,
        pen:dlg.querySelector("[name=pen]").value.trim(),kind:$("#importKind").value,f:file.name,platform:""};
      const issue=await saveAuto([row]);
      if(issue)msg.textContent=issue;
    };
  }
  var scanID = 0;
  async function scan(f, el, quick=false) {
    const id = ++scanID;
    let worker;
    try {
      let base = new URL("./ocr",document.baseURI).href;
      el.textContent = "캡쳐본을 읽고 있어요. 첫 실행에는 시간이 조금 걸려요.";
      worker = await Tesseract.createWorker(["kor", "eng"], 1, { workerPath: base + "/worker.min.js", corePath: base, langPath: base, logger: (m2) => {
        if (m2.status === "recognizing text") el.textContent = "글자 인식 중 " + Math.round(m2.progress * 100) + "%";
      } });
      if (id !== scanID || !el.isConnected) return;
      const img = await createImageBitmap(f), scale = Math.min(2, 2200 / Math.max(img.width, img.height)), canvas = document.createElement("canvas");
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      let ctx = canvas.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      img.close();
      await worker.setParameters({ tessedit_pageseg_mode: "6" });
      const { data: { text,tsv } } = await worker.recognize(canvas,{}, {text:true,tsv:true});
      if(id!==scanID||!el.isConnected)return;
      let meta=noticeFields(text);
      const grid=amountGrid(canvas);
      if(quick){
        let values=null;
        if(grid){
          try{values=await readGrid(worker,grid)}catch{}
        }
        if(id!==scanID||!el.isConnected)return;
        const parsed=readPhoto(text,tsv);
        const match=text.match(/(?:최종\s*(?:정산|지급)\s*(?:금액|액)|실수령액|실입금액)\s*[:：]?\s*([0-9][0-9,]*)/);
        const n=values?.net??(match?Number(match[1].replaceAll(",","")):null);
        const box=el.nextElementSibling;
        const prior=k=>box.querySelector("[name="+k+"][data-user]")?.value;
        const manual=prior("n");
        if(manual===undefined)quickForm(box,[{s:prior("s")??(meta.source||parsed.source?.v),m:prior("m")??(meta.m||parsed.date?.v),n,gross:values?.gross,tax:values?.tax,planned:!meta.paid}],f);
        el.textContent=n==null?"최종 금액을 확인해 입력해 주세요.":"원본과 금액을 비교해 주세요.";
        return;
      }
      if(grid&&!replaceId&&!demo){
        try{
          const head=document.createElement("canvas");
          head.width=canvas.width;head.height=Math.max(1,grid.top-Math.round(canvas.width*.072));
          head.getContext("2d").drawImage(canvas,0,0);
          const extra=noticeFields((await worker.recognize(head)).data.text);
          for(const key of ["m","title","source"])meta[key] ||= extra[key];
          if(id!==scanID||!el.isConnected)return;
          if(meta.source||meta.title||/최종\s*정산/.test(text)){
            const amounts=await readGrid(worker,grid);
            if(id!==scanID||!el.isConnected)return;
            if(amounts&&$("#lines").children.length===1&&!$("#body [data-changed]")&&![...document.querySelectorAll("#lines input")].some(x=>x.value)){
              showNotice(meta,amounts,text);return;
            }
          }
        }catch(e){console.warn(e)}
      }
      if(id!==scanID||!el.isConnected)return;
      showPhoto(el,canvas,text,tsv);
      for(const [input,value] of [[$("#fm"),meta.m],[$("#fs"),meta.source],[$(".photoValue"),meta.title]]){
        if(input&&value&&!input.dataset.changed&&!input.value)input.value=value;
      }
      review();
    } catch (e) {
      console.warn(e);
      el.textContent = "캡쳐본을 읽지 못했어요. 원본을 보면서 아래에 직접 입력해 주세요.";
    } finally {
      if (worker) worker.terminate();
    }
  }
  Object.assign(sample.at(-7), { mg: 2e5 });
  Object.assign(sample.at(-3), { md: 5e4 });
  Object.assign(sample.at(-6), { adv: 15e4 });
  Object.assign(sample.at(-2), { ad: 7e4 });
  var ruleKey = moneyStore.prefix+"chocomoney.note.minimum.v1";
  var realRules = new Map(JSON.parse(localStorage.getItem(ruleKey) || "[]"));
  var practiceRules = /* @__PURE__ */ new Map([["봄날출판사", 5e4]]);
  var rules = () => demo ? practiceRules : realRules;

  function configure() {
    const names = [.../* @__PURE__ */ new Set([...rows().map((r) => r.s), ...rules().keys()])].sort();
    dlg.innerHTML = title("출판사별 최소 입금액") + `<p class=hint>${demo ? "예시 설정은 새로고침하면 초기화돼요. " : ""}같은 정산처의 모든 작품을 월별로 합산해요. 한 번 이월된 금액은 입금 확인 후에 수입으로 반영해요. 빈칸이나 0은 자동 이월을 끕니다.</p><form id=limits><div class=fields>${names.map((s) => `<label>${esc(s)} (원)<input type=number min=0 max=9007199254740991 inputmode=numeric placeholder="예) 50000" value="${rules().get(s) || ""}"></label>`).join("")}</div><p class=muted>저장하면 과거 내역부터 다시 계산해요. 이월이나 이월금 수령을 직접 입력한 달은 해당 출판사의 수동 기록을 우선해요. MG\xB7선인세 신규 수령액은 기준에서 제외해요.</p><button style="margin-top:18px" class="right primary">기준 저장</button></form>`;
    $("#limits").onsubmit = (e) => {
      e.preventDefault();
      const next = new Map(names.map((s, i) => [s, Number(e.target.elements[i].value)]).filter((x) => x[1] > 0));
      if (demo) practiceRules = next;
      else {
        try {
          localStorage.setItem(ruleKey, JSON.stringify([...next]));
          window.dispatchEvent(new Event("moneychange"));
          realRules = next;
        } catch {
          return alert("설정 저장에 실패했어요.");
        }
      }
      dlg.close();
      render();
    };
    dlg.showModal();
    icons();
  }
  window.configure = configure;
  function forecast(all, through) {
    const projected = [], states = /* @__PURE__ */ new Map(), groups = /* @__PURE__ */ new Map(), verified = /* @__PURE__ */ new Set();
    for (let r of all) {
      if (through && r.m > through) continue;
      let id = JSON.stringify([r.m, r.s]);
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(r);
    }
    for (let list of [...groups.values()].sort((a, b) => a[0].m.localeCompare(b[0].m))) {
      const { m, s } = list[0], limit = rules().get(s) || 0;
      let state = states.get(s) || { held: /* @__PURE__ */ new Map() };
      const shares = state.shares || new Map();
      function accrue(r,n){
        const t=workName(r);
        if(!shares.has(t))shares.set(t,new Map());
        const part=shares.get(t);
        part.set(penOf(r),(part.get(penOf(r))||0)+n);
      }
      function release(date){
        for(const [t,part] of shares)for(const [pen,n] of part)if(n)
          projected.push({m:date,s,t:t.slice(t.indexOf(" · ")+3),kind:t.split(" · ")[0],pen,n});
        shares.clear();
      }
      const held = state.held, prior = [...held.values()].reduce((a, b) => a + b, 0);
      const manual = list.some((r) => r.paid || r.out);
      const advance = (r) => (r.mg || 0) + (r.adv || 0);
      let earned = 0, eligible = 0;
      for (let r of list) {
        const amount = r.n - advance(r) + (r.out || 0) - (r.paid || 0);
        accrue(r,manual||!limit?r.out||0:amount);
        earned += amount;
        if (manual || !limit) {
          projected.push(r);
          eligible += r.n - advance(r);
          held.set(workName(r), (held.get(workName(r)) || 0) + (r.out || 0));
        } else {
          projected.push({ ...r, n: advance(r) });
          held.set(workName(r), (held.get(workName(r)) || 0) + amount);
        }
      }
      if (manual) {
        for (let r of list) {
          let rest = r.paid || 0;
          if (!rest) continue;
          for (let t of /* @__PURE__ */ new Set([workName(r), ...held.keys()])) {
            let value = held.get(t) || 0, take = Math.min(rest, Math.max(value, 0));
            const part=shares.get(t);
            let left=take;
            for(const name of new Set([penOf(r),...part.keys()])){
              const used=Math.min(left,Math.max(0,part.get(name)||0));
              if(used)part.set(name,part.get(name)-used);
              left-=used;
              if(!left)break;
            }
            held.set(t, value - take);
            rest -= take;
            if (!rest) break;
          }
          if(rest)accrue(r,-rest);
          if (rest) held.set(workName(r), (held.get(workName(r)) || 0) - rest);
        }
      } else if (limit && prior === 0 && earned >= limit) {
        release(m);
        eligible = prior + earned;
        held.clear();
      }
      const payment = receipts().find((x) => x.s === s && x.cut === m);
      if (payment && payment.signature === signature(held) && payment.amount === [...held.values()].reduce((a, b) => a + b, 0)) {
        verified.add(payment);
        if (!through || payment.date.slice(0, 7) <= through) {
          release(payment.date.slice(0,7));
        }
        held.clear();
      }
      let balance = [...held.values()].reduce((a, b) => a + b, 0);
      states.set(s, { shares, m, s, limit, prior, earned, eligible, balance, held, manual });
    }
    return { projected, states, verified };
  }
  var paymentsKey = moneyStore.prefix+"chocomoney.note.receipts.v1";
  var savedPayments = JSON.parse(localStorage.getItem(paymentsKey) || "[]");
  var practicePayments = [];
  var receipts = () => demo ? practicePayments : savedPayments;
  function setReceipts(next) {
    if (demo) practicePayments = next;
    else {
      try {
        localStorage.setItem(paymentsKey, JSON.stringify(next));
        window.dispatchEvent(new Event("moneychange"));
        savedPayments = next;
      } catch {
        alert("입금 상태를 저장하지 못했어요. 저장 공간을 확인해 주세요.");
        return;
      }
    }
    render();
    document.querySelector("#carry")?.scrollIntoView({ block: "nearest" });
  }
  function signature(held) {
    return JSON.stringify([...held].filter((x) => x[1]).sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  }
  var shownBalances = [];
  window.markReceipt = (i) => {
    const v = shownBalances[i];
    const form = document.getElementById("payment" + i);
    if (!form.reportValidity() || !form.elements.checkedBank.checked) return;
    const date = form.elements.date.value;
    if (!date || date.slice(0, 7) < v.m || date > today()) return;
    if (!demo && localStorage.getItem(paymentsKey) !== null && localStorage.getItem(paymentsKey) !== JSON.stringify(savedPayments)) {
      alert("다른 화면에서 입금 기록이 바뀌었어요. 새로고침 후 다시 확인하세요.");
      return;
    }
    const next = { s: v.s, cut: v.m, date, amount: v.balance, signature: signature(v.held) };
    const others = receipts();
    if (others.some((x) => x.s === v.s && x.cut >= v.m)) return;
    if (rows().some((x) => x.s === v.s && x.m > v.m && x.paid > 0)) {
      alert("이후 달에 이월금 수령 내역이 있어요. 중복을 막기 위해 해당 기록을 먼저 확인해 주세요.");
      return;
    }
    month = date.slice(0, 7);
    setReceipts([...others, next]);
  };
  window.undoReceipt = (i) => {
    if (confirm("입금 확인을 취소하고 보관액을 다시 계산할까요?")) setReceipts(receipts().filter((_, j) => i !== j));
  };
  function today() {
    const d = /* @__PURE__ */ new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function balances(states) {
    if(scoped())return "";
    let list = [...states.values()].filter((v) => v.limit || v.balance || v.manual);
    shownBalances = list;
    const checked2 = forecast(rows(), "").verified;
    return `<section id=carry style="margin-top:20px"><div class="row wrap"><h2>이월된 출판사 보관액</h2><button class="editBtn settings" onclick="configure()">최소 입금액 설정</button></div>
 <p class=hint><b>입금 전 꼭 확인하세요.</b> 출판사마다 입금일이 달라요. 최소 입금액을 넘겨도 바로 입금되지 않을 수 있어요. 통장에서 입금자와 금액을 직접 확인한 뒤 체크하고 ‘확인’을 눌러 주세요.</p>
 ${list.map((v, i) => {
      let { s, m, limit, prior, earned, balance, manual } = v;
      if (m !== month) {
        prior = balance;
        earned = 0;
        manual = false;
      }
      const later = receipts().find((x) => x.s === s && x.cut >= m);
      const full = limit && balance >= limit;
      return `<div class=item><div class="row wrap"><b>${esc(s)}</b><span class=pill>${balance < 0 ? "이전 기록 확인" : balance > 0 ? "보관 중 " + won(balance) : "보관액 없음"}</span></div>
 <div style="margin:9px 0;font-size:14px">전월 잔액 ${won(prior)} \xB7 이번 달 발생 ${won(earned)}</div>
 ${limit ? `<div class=track><div style="width:${Math.min(100, Math.max(0, balance / limit * 100))}%"></div></div><small>최소 입금액 ${won(limit)} ${balance > 0 && !full ? " \xB7 " + won(limit - balance) + " 더 쌓이면 지급 대상" : full ? " \xB7 지급 기준 충족" : ""}</small>` : ""}${manual ? "<small> \xB7 직접 입력 우선</small>" : ""}
 ${balance > 0 ? later ? `<p class=muted>${checked2.has(later) ? later.date + " 입금 내역에 포함" : "이후 확인 기록을 다시 확인하세요."}</p>` : `<form class=receipt id=payment${i} onsubmit="event.preventDefault();markReceipt(${i})">
 <div class="flex wrap"><b>입금 미확인</b><label class=flex style="font-size:14px">입금일<input name=date type=date required min="${m}-01" max="${today()}" value="${today()}" style="width:auto;padding:7px"></label></div>
 <div class="row wrap"><label class=flex><input style="width:20px;height:20px;accent-color:var(--primary)" name=checkedBank type=checkbox required onchange="this.form.querySelector('button').disabled=!this.checked">${won(balance)} 전액 입금 확인</label><button class=primary disabled>확인</button></div>
 <small>확인한 금액은 입금일 기준으로 수입에 한 번만 반영돼요. 일부만 받았다면 ‘이월금 수령’에 직접 입력하세요.</small></form>` : ""}</div>`;
    }).join("")}
 ${receipts().map((r, i) => `<div class="item row wrap"><div><b>${esc(r.s)} \xB7 ${won(r.amount)}</b><br><small>${esc(r.cut)}분까지 \xB7 ${esc(r.date)}</small><br>${checked2.has(r) ? r.date.slice(0, 7) > month ? "<span class=pill>선택한 달에는 보관 중 \xB7 이후 입금 확인</span>" : "<span class=pill>입금 확인 완료</span>" : "<span class=danger>정산 내역이 바뀌어 반영을 보류했어요. 확인 취소 후 다시 확인하세요.</span>"}</div><button onclick="undoReceipt(${i})">확인 취소</button></div>`).join("")}
 ${!list.length ? "<small>최소 입금액을 설정하면 기준 미만인 금액을 자동으로 이월해요.</small>" : ""}</section>`;
  }
  var kinds = ["미분류", "웹소설", "웹툰", "기타"];
  const classified=k=>kinds.includes(k)&&k!==kinds[0];
  const isSheet=f=>/\.(xlsx?|csv)$/i.test(f?.name||f||"");
  function categoryOptions(kind,required){
    return required?'<option value="">분야 선택</option>'+opts(kinds.slice(1),kind):opts(kinds,kind);
  }
  function previousKind(){
    const previous=new Set(replaceId?data.filter(r=>r.id===replaceId).map(kindOf):[]);
    return previous.size===1?[...previous][0]:kinds[0];
  }
  var kindOf = (r) => kinds.includes(r.kind) ? r.kind : "미분류";
  var workName = (r) => kindOf(r) + " \xB7 " + r.t;
  sample.forEach(r=>{r.platform ||= "리디";r.platformAmount=r.n-delta(r)});

  var methods = ["정산서 금액 사용", "매출에서 먼저 차감", "작가 몫에서 차감"];
  function inspectFields(r) {
    return `<details id=verify style="margin:15px 0" ${r.method ? "open" : ""}><summary>계약 조건으로 검산하기 (선택)</summary>
<p class=muted>정산서에 배분율이 이미 반영됐다면 비워 두세요. 비교 결과는 저장 금액에 영향을 주지 않아요.</p>
<div class=fields><label>계약상 정산 기준 매출 (원)<input type=number min=0 name=sales value="${esc(r.sales ?? "")}"></label><label>작가 배분율 (%)<input type=number min=0 max=100 step=any name=rate value="${esc(r.rate ?? "")}"></label><label>MG 차감 방식<select name=method>${opts(methods, r.method)}</select></label><label>차감 전 미회수 MG (원)<input type=number min=0 name=remaining placeholder="0" value="${esc(r.remaining ?? "")}"></label></div><div id=comparison class=hint></div></details>`;
  }
  function compare(f, amount) {
    let { rate, sales, remaining, method } = f.elements, base = Number(sales.value), mg = Number(remaining.value), pct = Number(rate.value) / 100;
    let box = $("#comparison");
    if (!sales.value || !rate.value || !method.selectedIndex) {
      box.textContent = "매출과 배분율, 차감 방식을 선택하면 두 계산 결과를 볼 수 있어요.";
      return;
    }
    let before = Math.round(Math.max(0, base - mg) * pct), after = Math.max(0, Math.round(base * pct) - mg), choice = method.selectedIndex === 1 ? before : after;
    box.innerHTML = `매출에서 먼저 차감 \xB7 ${won(before)}<br>작가 몫에서 차감 \xB7 ${won(after)}<br><b>입력액 − 선택한 계산액　${won(amount - choice)}</b><br><small>원 단위 반올림. 세금, 이월, 신규 선지급금은 계산에서 제외해요. 비교 기준이 같은지 확인하세요.</small>`;
  }
  var taxKey = moneyStore.prefix+"chocomoney.note.tax1";
  var lastYear = now.getFullYear() - 1;
  var taxYear = lastYear;
  var actual = JSON.parse(localStorage.getItem(taxKey) || "[]");
  var amountsFor = (gross, tax) => [gross, tax, tax == null || gross == null ? null : gross - tax];
  actual = actual.map((r) => {
    if (r.combined) return r;
    let [g, a, b] = r.amounts;
    return { ...r, previousAmounts: r.amounts, combined: true, amounts: amountsFor(g, a == null || b == null ? null : a + b) };
  });
  var metrics = ["세전 지급액", "원천징수 합계", "공제 후 금액"];
  var sides = ["내 지급 기록", "홈택스 지급명세서"];
  var types = ["사업소득", "기타소득", "근로소득", "기타"];
  var trial = [["봄날출판사", 0, 15e5], ["봄날출판사", 1, 18e5], ["초록에이전시", 0, 2e6], ["나무출판", 1, 6e5], ["달빛문화", 0, 9e5], ["달빛문화", 1, 9e5]].map(([payer, side, n]) => ({ payer, side, year: lastYear, type: types[0], combined: true, amounts: amountsFor(n, n * 33 / 1e3), note: "가상 연간 합계" }));
  var taxRows = () => demo ? trial : actual;
  var fmt = (v) => v == null ? "미입력" : won(v);
  function audit() {
    const map = /* @__PURE__ */ new Map();
    for (let [i, r] of taxRows().entries()) {
      if (r.year !== taxYear) continue;
      let k = JSON.stringify([r.payer.trim().replace(/\s/g, ""), r.type]);
      if (!map.has(k)) map.set(k, { payer: r.payer, type: r.type, items: [[], []] });
      map.get(k).items[r.side].push({ ...r, i });
    }
    return [...map.values()].map((g) => {
      let totals = g.items.map((list) => metrics.map((_, j) => !list.length || list.some((r) => r.amounts[j] == null) ? null : list.reduce((a, r) => a + r.amounts[j], 0)));
      let diff = metrics.map((_, j) => totals.some((t) => t[j] == null) ? null : totals[1][j] - totals[0][j]);
      let status = !g.items[0].length ? "내 기록 없음" : !g.items[1].length ? "홈택스 자료 없음" : diff.some((n) => n != null && n !== 0) ? "금액 차이" : diff.includes(null) ? "일부 미입력" : g.items.flat().some((r) => r.estimated) ? "예상액 포함" : "일치";
      return { ...g, totals, diff, status };
    }).sort((a, b) => Number(a.status === "일치") - Number(b.status === "일치"));
  }
  function annual() {
    const entries = /* @__PURE__ */ new Map(), keyOf = (s) => s.replace(/\s/g, "");
    function entry(s) {
      let k = keyOf(s);
      if (!entries.has(k)) entries.set(k, { name: s, manual: [], auto: [], reported: [] });
      return entries.get(k);
    }
    for (let r of taxRows()) if (r.year === taxYear && r.type === types[0]) entry(r.payer)[r.side ? "reported" : "manual"].push(r);
    let missing = 0;
    for (let r of rows()) {
      if (Number(r.m.slice(0, 4)) !== taxYear) continue;
      if (r.gross == null) {
        missing++;
        continue;
      }
      entry(r.s).auto.push({ amounts: [r.gross, r.tax], estimated:r.estimated });
    }
    const add = (list, fn) => list.length ? list.reduce((s, r) => s + fn(r), 0) : null;
    let items = [...entries.values()].map((e) => {
      let mine = e.manual.length ? e.manual : e.auto;
      let gross = add(mine, (r) => r.amounts[0]), reported = add(e.reported, (r) => r.amounts[0]);
      let tax = add(mine, (r) => r.amounts[1] ?? Math.round(r.amounts[0] * 33 / 1e3));
      let estimate = mine.some((r) => r.estimated || r.amounts[1] == null);
      return { name: e.name, gross, reported, tax, estimate, source: e.manual.length ? "내 지급 기록" : e.auto.length ? "정산서" : "", diff: gross == null || reported == null ? null : reported - gross };
    });
    const total = (k) => add(items.filter((r) => r[k] != null), (r) => r[k]);
    return { items, missing, gross: total("gross"), tax: total("tax"), reported: total("reported") };
  }
  function annualView() {
    let a = annual();
    return `<section style="margin-bottom:16px"><div class="row wrap"><h2>${taxYear}년 출판사\xB7에이전시 합계</h2><small>${demo ? "예시 \xB7 " : ""}사업소득 기준</small></div>
<div class="row wrap hint">${[["신고 예상액 \xB7 세전", a.gross], ["원천징수 합계" + (a.items.some((v) => v.estimate) ? " (3.3% 추정 포함)" : " (3.3% 등)"), a.tax], ["홈택스 신고액 \xB7 입력분", a.reported]].map(([l, n]) => `<div>${l}<h2>${n == null ? "—" : won(n)}</h2></div>`).join("")}</div>
${a.items.map((r) => `<div class=item><div class="row wrap"><b style="overflow-wrap:anywhere">${esc(r.name)}</b><span class="pill ${r.diff ? "danger" : ""}">${r.diff == null ? r.gross == null ? "내 자료 없음" : "홈택스 미입력" : r.diff === 0 ? "세전 금액 일치" : "홈택스가 " + won(Math.abs(r.diff)) + (r.diff > 0 ? " 많음" : " 적음")}</span></div><div class="row wrap" style="margin-top:8px"><span>신고 예상액 <b>${fmt(r.gross)}</b></span><span>홈택스 <b>${fmt(r.reported)}</b></span></div><small>${r.source} \xB7 원천징수 ${fmt(r.tax)}${r.estimate ? " (추정 포함)" : ""}</small></div>`).join("")}
<p class=muted style="margin-top:12px">정산월 기준으로 세전 지급액을 합산해요. 최종 금액만 있으면 0.967로 나누고 원 단위로 반올림해 세전 금액과 원천세를 추정해요. 같은 지급처의 ‘내 지급 기록’이 있으면 해당 연도의 정산서 합계를 대신해요. ${a.missing ? "세전 금액이 없는 정산 내역 " + a.missing + "건은 자동 합산에서 제외했어요." : ""}</p></section>`;
  }
  function taxPage() {
    const groups = audit(), issues = groups.filter((g) => g.status !== "일치").length;
    let years = [.../* @__PURE__ */ new Set([taxYear, now.getFullYear(), ...Array.from({ length: 7 }, (_, i) => lastYear - i), ...taxRows().map((r) => r.year), ...rows().map((r) => Number(r.m.slice(0, 4)))])].sort().reverse();
    main.innerHTML = `<div class="row top"><h1>종소세 대조</h1><label class="flex right">귀속연도<select id=ty>${opts(years, taxYear)}</select></label><button onclick="taxExport()" ${groups.length || annual().items.length ? "" : "disabled"}>엑셀 저장</button></div>
${annualView()}<section><div class="row wrap"><h2>대조 자료 추가</h2></div>
<p class=hint>${demo ? "가상 자료예요. 실제 자료는 우측 상단 ‘내 정산’에서 입력하세요. " : ""}귀속연도와 지급처, 소득 구분이 같은 자료를 합산해요. 정산서나 원천징수영수증의 세전 지급액과 원천징수 합계를 홈택스 지급명세서와 비교하세요.</p>
<div class="flex wrap"><button class=primary onclick="taxForm(0)">＋ 내 지급 기록</button><button onclick="taxForm(1)">＋ 홈택스 자료</button></div>
<p class=muted style="margin-top:15px">홈택스 자료는 직접 입력해요. 지급처 이름은 공백을 제외하고 일치해야 해요. 차이가 있다면 귀속 시기, 수정본, 누락\xB7중복, 소득 구분부터 확인하세요.</p></section>
<details style="margin-top:15px"><summary>직접 입력한 자료 확인 \xB7 수정 (${groups.length}개 그룹)</summary>${groups.map((g) => `<section style="margin-top:16px"><div class="row wrap"><h2 style="overflow-wrap:anywhere">${esc(g.payer)} <small>${g.type}</small></h2><span class="pill ${g.status === "일치" ? "" : "danger"}">${g.status}</span></div>
<div class=scroll><table><thead><tr><th>구분</th>${metrics.map((n) => `<th class=amount>${n}</th>`).join("")}</tr></thead><tbody>${[...g.totals, g.diff].map((a, j) => `<tr><td>${sides[j] || "홈택스 − 내 기록"}</td>${a.map((n) => `<td class="amount ${j === 2 && n ? "danger" : ""}">${j === 2 && n == null ? "—" : fmt(n)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
<details style="margin-top:14px"><summary>자료 확인 \xB7 수정 (${g.items.flat().length}건)</summary>${g.items.flat().map((r) => `<div class="item row wrap"><div style="overflow-wrap:anywhere">${sides[r.side]} \xB7 ${fmt(r.amounts[0])}<br><small>${r.estimated ? "3.3% 예상액 \xB7 " : ""}${esc(r.note)}</small></div><button onclick="taxForm(${r.side},${r.i})">수정</button></div>`).join("")}</details></section>`).join("")}
</details><footer>비교 결과는 입력한 자료 기준이에요. 미입력은 0원과 구분해요. 신고 오류를 확정하거나 신고서를 제출하지 않아요.<br>${demo ? "예시 변경은 새로고침하면 초기화돼요." : "정산서 수정 후 대조 자료도 따로 갱신하세요."}</footer>`;
    $("#ty").onchange = (e) => {
      taxYear = Number(e.target.value);
      taxPage();
    };
  }
  function taxForm(side, i = -1) {
    let r = taxRows()[i] || { year: taxYear, payer: "", type: types[0], amounts: [], note: "" };
    let sources2 = [.../* @__PURE__ */ new Set([...rows().map((x) => x.s), ...taxRows().map((x) => x.payer)])];
    let choices = rows().map((x, j) => `<option value="${j}">${x.m} \xB7 ${esc(x.s)} \xB7 ${esc(x.t)} \xB7 ${won(x.n)}</option>`).join("");
    dlg.innerHTML = title(sides[side] + (demo ? " \xB7 예시" : "")) + `<form id=taxForm><p class=hint>같은 지급처의 연간 합계 또는 개별 지급 건을 모두 입력하세요. 내 지급 기록은 그 지급처의 자동 합계를 대체해요. 같은 금액을 두 번 넣지 않도록 주의하세요. 주민등록번호나 계좌번호는 입력하지 마세요.</p>
${!side && choices && i < 0 ? `<label>기존 정산 내역 참고 (선택)<select id=from><option value="">직접 입력</option>${choices}</select></label><p id=ref class=muted></p>` : ""}
<div class=fields><label>귀속연도<input name=year type=number required min=1900 max=9999 value="${r.year}"></label><label>소득 구분<select name=category>${opts(types, r.type)}</select></label>
<label>지급처 법인명<input name=payer required list=payers value="${esc(r.payer)}"></label><datalist id=payers>${opts(sources2)}</datalist>
${metrics.slice(0, 2).map((l, j) => `<label>${l} (원)<input type=number name=v${j} ${j ? "" : "required"} value="${r.amounts[j] ?? ""}" placeholder="${j ? "공제액 그대로" : "세전 금액"}"></label>`).join("")}</div>
<div class=hint><div class="row wrap"><b id=afterTax></b>${side ? "" : "<button type=button id=estimate>3.3%로 계산</button>"}</div><small id=taxHelp></small></div>
${r.previousAmounts && r.amounts[1] == null && r.previousAmounts.slice(1).some((n) => n != null) ? `<p class=hint>이전 세액 중 ${won(r.previousAmounts.slice(1).find((n) => n != null))}만 기록돼 있어요. 정산서에서 전체 공제액을 확인해 주세요.</p>` : ""}
<label>메모<input name=memo placeholder="예) 3월분 또는 연간 합계" value="${esc(r.note)}"></label>
<div class="row wrap" style="margin-top:16px">${i >= 0 ? '<button type=button class="plain danger" id=delTax>자료 삭제</button>' : ""}<button class="primary right">대조 자료 저장</button></div></form>`;
    const form = $("#taxForm"), f = form.elements;
    let estimated = !!r.estimated;
    function updateTax() {
      let gross = f.v0.value, tax = f.v1.value;
      if (estimated) f.v1.value = tax = gross === "" ? "" : String(Math.round(Number(gross) * 33 / 1e3));
      $("#afterTax").textContent = "공제 후 금액　" + (gross === "" || tax === "" ? "—" : won(Number(gross) - Number(tax)));
      $("#taxHelp").textContent = estimated ? "3.3% 예상액이에요. 원 단위 반올림으로 실제와 다르면 정산서 금액으로 수정하세요." : "원천징수액은 한 칸에 합계로 입력하세요. 공제 후 금액은 세전 지급액에서 원천징수액만 뺀 값이에요.";
      if (!side) $("#estimate").disabled = gross === "" || f.category.value !== types[0];
    }
    f.v0.oninput = updateTax;
    f.v1.oninput = () => {
      estimated = false;
      updateTax();
    };
    f.category.onchange = () => {
      if (estimated) f.v1.value = "";
      estimated = false;
      updateTax();
    };
    if (!side) $("#estimate").onclick = () => {
      estimated = true;
      updateTax();
    };
    updateTax();
    if ($("#from")) $("#from").onchange = (e) => {
      let x = rows()[e.target.value];
      estimated = false;
      f.v0.value = x?.gross ?? "";
      f.v1.value = x?.tax ?? "";
      updateTax();
      if (!x) {
        f.payer.value = f.memo.value = $("#ref").textContent = "";
        return;
      }
      f.payer.value = x.s;
      f.memo.value = x.m + " " + x.t;
      $("#ref").textContent = "기록 금액 " + won(x.n) + " \xB7 이월이나 세후 금액일 수 있어요. 실제 귀속연도와 세전 지급액을 원본에서 확인해 주세요.";
    };
    function save(list, y) {
      if (demo) trial = list;
      else {
        try {
          localStorage.setItem(taxKey, JSON.stringify(list));
          window.dispatchEvent(new Event("moneychange"));
          actual = list;
        } catch {
          return alert("저장할 수 없어요.");
        }
      }
      taxYear = y;
      dlg.close();
      taxPage();
    }
    if (i >= 0) $("#delTax").onclick = () => {
      if (confirm("대조 자료 한 건을 삭제할까요?")) save(taxRows().filter((_, j) => i !== j), taxYear);
    };
    form.onsubmit = (e) => {
      e.preventDefault();
      let v = { year: +f.year.value, payer: f.payer.value.trim(), side, type: f.category.value, combined: true, previousAmounts: r.previousAmounts, amounts: amountsFor(+f.v0.value, f.v1.value === "" ? null : +f.v1.value), note: f.memo.value.trim(), estimated };
      if (!v.payer || v.amounts.some((n) => n !== null && !Number.isSafeInteger(n))) return alert("지급처와 금액을 확인하세요.");
      let list = taxRows().slice();
      if (list.some((x, j) => i !== j && x.payer === v.payer && x.year === v.year && x.side === side && x.type === v.type && x.amounts[0] === v.amounts[0]) && !confirm("같은 지급처와 금액이 있어요. 별도 건으로 저장할까요?")) return;
      list[i < 0 ? list.length : i] = v;
      save(list, v.year);
    };
    dlg.showModal();
    icons();
  }
  function taxExport() {
    let wb2 = XLSX.utils.book_new();
    function add(name, arr) {
      let ws = XLSX.utils.aoa_to_sheet(arr);
      ws["!cols"] = arr[0].map(() => ({ wch: 22 }));
      XLSX.utils.book_append_sheet(wb2, ws, name);
    }
    let summary = annual();
    add("출판사별 합계", [["귀속연도", "사업소득 지급처", "신고 예상액(세전)", "원천징수 합계", "홈택스 입력분", "홈택스−예상액", "기준", "추정 포함"], ...summary.items.map((r) => [taxYear, r.name, r.gross, r.tax, r.reported, r.diff, r.source, r.estimate ? "예" : ""]), [taxYear, "합계", summary.gross, summary.tax, summary.reported]]);
    add("대조 결과", [["귀속연도", "지급처", "소득 구분", "상태", ...["내 기록", "홈택스", "차이(홈택스−내 기록)"].flatMap((s) => metrics.map((m) => s + " " + m))], ...audit().map((g) => [taxYear, g.payer, g.type, g.status, ...g.totals.flat(), ...g.diff])]);
    add("입력 자료", [["귀속연도", "지급처", "소득 구분", "출처", ...metrics, "메모"], ...taxRows().filter((r) => r.year === taxYear).map((r) => [r.year, r.payer, r.type, sides[r.side], ...r.amounts, (r.estimated ? "3.3% 예상액 \xB7 " : "") + r.note])]);
    XLSX.writeFile(wb2, taxYear + "년 귀속 종소세 대조.xlsx");
  }
  Object.assign(window, { taxForm, taxExport });
  function incomeSummary(all, months, projected) {
    const year = month.slice(0, 4);
    const years = [...new Set(months.map((m) => m.slice(0, 4)))];
    const yearMonths = months.filter((m) => m.startsWith(year + "-"));
    const entries = (month === yearMonths[0] ? projected : forecast(rows(), year + "-12").projected.filter(matchesPen)).filter((r) => r.m.startsWith(year + "-"));
    const amounts = new Map(group(entries, "m"));
    return `<section class=income>
 <div class="row wrap">
 <div><div class=flex><select aria-label="수입 연도" onchange="changeMonth(this.value)">${years.map((y) => `<option value="${months.find((m) => m.startsWith(y + "-"))}" ${y === year ? "selected" : ""}>${y}년</option>`).join("")}</select><h2>연간 총수입</h2></div>
 <strong id=annualTotal>${won(sum(entries))}</strong></div>
 <div class="flex split wrap">${kinds.filter((k) => entries.some((r) => kindOf(r) === k)).map((k) => `<div><small>${k}</small><br><b>${won(sum(entries.filter((r) => kindOf(r) === k)))}</b></div>`).join("")}</div>
 </div>
 <button class=plain onclick="document.getElementById('annualPlatforms').scrollIntoView()">플랫폼별 연간 합계 보기 ↓</button>
 <button class=plain onclick="document.getElementById('workPanel').scrollIntoView()">작품별 수입 보기 ↓</button>
 <details><summary>1월~12월 중 ${yearMonths.length}개월 기록 \xB7 월별 합계 보기</summary>
 <div class=monthGrid>${Array.from({ length: 12 }, (_, i) => {
      const m = year + "-" + pad(i + 1), has = yearMonths.includes(m);
      return `<button class="${month === m ? "selectedMonth" : ""}" ${has ? 'onclick="changeMonth(this.value)"' : "disabled"} value="${m}"><small>${i + 1}월</small><b>${has ? won(amounts.get(m) || 0) : "—"}</b></button>`;
    }).join("")}</div>
 <p class=muted>정산 내역 기준으로 계산해요. 이월금은 입금 확인한 달에만 포함해요. 대시는 기록이 없는 달이에요.</p></details></section>`;
  }
  const bankKey=moneyStore.prefix+"chocomoney.note.publisherBank.v1";
  const practiceBank=new Map(), bank=new Map(JSON.parse(localStorage.getItem(bankKey)||"[]"));
  let bankRows=[];
  function platformName(x){
    const name=norm(x).replace(/\s+/g," ");
    return new Map([["네이버시리즈","네이버 시리즈"],["시리즈","네이버 시리즈"],["카카오페이지","카카오페이지"],["리디북스","리디"],["리디","리디"]]).get(name.replace(/\s/g,""))||name;
  }
  // Platform settlement amounts are independent of the author's bank receipts.
  async function annualPlatforms(all,months,selected){
    const panel=$("#annualPlatforms");
    if(!panel)return;
    const year=selected.slice(0,4),byYear=new Map();
    for(const m of months)if(!byYear.has(m.slice(0,4)))byYear.set(m.slice(0,4),m);
    const amounts=[],netOnly=[],unknown=[];
    for(const r of all){
      if(!r.m.startsWith(year+"-"))continue;
      let parts=[r];
      if(r.quick){
        const match=!r.guide&&r.original?matchOriginal(r,await loadWorks(r.original)):null;
        if(!panel.isConnected)return;
        const guide=r.guide||match?.guide;
        parts=guide?guide.platforms.map(v=>({platform:v.name,platformAmount:v.amount})):match?.works||[];
      }
      let missing=!parts.length;
      for(const v of parts){
        const p=platformName(v.platform);
        if(!p||p==="플랫폼 미지정"||p==="소계 조정"){
          if(v.n||v.platformAmount)missing=true;
          continue;
        }
        const row={p,m:r.m,s:r.s};
        if(Number.isFinite(v.platformAmount))amounts.push({...row,n:v.platformAmount});
        else if(Number.isFinite(v.n))netOnly.push({...row,n:v.n});
        else missing=true;
      }
      if(missing)unknown.push(r);
    }
    const money=n=>won(Math.round(n*100)/100);
    function breakdown(list){
      const totals=group(list,"p");
      return totals.map(([name,value])=>{
        const lines=list.filter(v=>v.p===name);
        const monthly=group(lines,"m").sort(([a],[b])=>a.localeCompare(b));
        const publishers=group(lines,"s");
        const pairs=(items,month=false)=>items.map(([key,n])=>`<div class=pair><span>${month?Number(key.slice(5))+"월":esc(key)}</span><b>${money(n)}</b></div>`).join("");
        return `<details class=platformDetail><summary><span>${esc(name)}</span><b>${money(value)}</b></summary>
          <div class=platformSplit><div><strong>월별 합계</strong>${pairs(monthly,true)}</div><div><strong>출판사별 합계</strong>${pairs(publishers)}</div></div></details>`;
      }).join("");
    }
    panel.innerHTML=`<div class="row wrap"><h2>플랫폼별 연간 합계</h2>
      <select aria-label="플랫폼 정산 연도" onchange="changeMonth(this.value)">${[...byYear].map(([y,m])=>`<option value="${esc(m)}" ${year===y?"selected":""}>${esc(y)}년</option>`).join("")}</select></div>
      <small>등록한 입금월 기준으로 1월부터 12월까지 모든 출판사의 플랫폼 정산액을 더했어요. 실제 입금액과 다를 수 있어요.</small>
      ${amounts.length?`<div class="row wrap platformSum"><b>전체 플랫폼 · ${new Set(amounts.map(v=>v.p)).size}곳</b><strong>${money(sum(amounts))}</strong></div>
      <small>플랫폼 이름을 누르면 월별·출판사별 금액을 볼 수 있어요.</small>${breakdown(amounts)}`:"<p>이 연도에 확인된 플랫폼 정산액이 없어요.</p>"}
      ${netOnly.length?`<h3>플랫폼 정산액이 없는 내역</h3><small>작가 정산액만 확인돼 위 합계와 따로 표시해요.</small>${breakdown(netOnly)}`:""}
      ${unknown.length?`<details class=hint><summary>플랫폼 확인 필요 · ${unknown.length}건</summary>플랫폼을 확인할 수 없는 금액은 합계에서 제외했어요.${unknown.map(r=>`<p>${esc(r.m)} · ${esc(r.s)} · ${esc(r.f)}</p>`).join("")}</details>`:""}`;
  }
  function publishers(raw, projected, verified){
    const names=[...new Set([...raw,...projected].map(r=>r.s))];
    bankRows=names.map(s=>{
      const lines=raw.filter(r=>r.s===s);
      const totals=group(lines.filter(r=>!r.quick).map(r=>({p:r.platform||"플랫폼 미지정",n:r.platformAmount??(r.n-delta(r))}))
        .concat(lines.flatMap(r=>(r.guide?.platforms||[]).map(v=>({p:v.name,n:v.amount})))),"p");
      const reported=[...new Set(lines.map(r=>r.statementBank).filter(Number.isSafeInteger))];
      const received=[...verified].filter(r=>r.s===s&&r.date.startsWith(month)).reduce((v,r)=>v+r.amount,0);
      const id=JSON.stringify([month,s]),actual=(demo?practiceBank:bank).get(id);
      return {s,totals,reported,received,id,actual,quick:sum(lines.filter(r=>r.quick))};
    });
    return `<section class=publishers><h2>출판사별 정산 · ${+month.slice(5)}월</h2>
    <small>플랫폼 금액은 정산서 기준이에요. ${scoped()?"필명별 수입은 출판사 전체 최소 입금액을 적용한 결과예요.":"출판사 입금액은 통장에서 확인한 월 합계로 기록해요. 수입에 다시 더하지 않아요."}</small>
    <div class=publist>${bankRows.map(({s,totals,reported,received,actual,quick},i)=>`
    <div class=pub><strong>${esc(s)}</strong>
    ${totals.length?`<div class=pair><span>플랫폼 합계</span><b>${won(totals.reduce((v,x)=>v+x[1],0))}</b></div>`:""}
    ${quick?`<div class=pair><span>간편 기록 · 최종 금액</span><b>${won(quick)}</b></div>`:""}
    ${totals.map(([p,n])=>`<div class=pair><small>${esc(p)}</small><small>${won(n)}</small></div>`).join("")}
    ${scoped()?`<div class="pair bank"><span>필명별 수입</span><b>${won(sum(projected.filter(r=>r.s===s)))}</b></div>`:`<div class="pair bank"><span>출판사 입금액</span><b>${actual==null?"미확인":won(actual)}</b></div>
    ${reported.length?`<small>정산서상 입금액 · ${reported.length===1?won(reported[0]):"금액이 달라 확인 필요"}</small><br>`:""}
    ${received?`<small>이월금 입금 확인 · ${won(received)}</small><br>`:""}
    <div class=pair style="margin-bottom:0"><small>${actual==null?"통장 확인 후 입력":"확인 완료"}</small><button onclick="editBank(${i})">${actual==null?"입금 확인":"입금액 수정"}</button></div>`}</div>`).join("")}</div></section>`;
  }
  window.editBank=i=>{
    const {s,reported,received,id,actual}=bankRows[i];
    dlg.innerHTML=title("출판사 입금액")+ `<form id=bankForm><b>${esc(s)} · ${month}</b><p class=hint>이월금 등 이번 달에 받은 금액을 모두 포함해 한 번만 입력해 주세요. 입금이 없으면 0원을 입력하세요.</p>
    <label>실제 입금 합계 (원)<input required type=number min=0 max=9007199254740991 name=amount value="${actual??(reported.length===1?reported[0]:received||"")}"></label>
    <label class="flex hint"><input required type=checkbox style="width:auto">통장 입금 내역을 확인했어요</label>
    <div class=row>${actual!=null?'<button type=button id=resetBank>확인 취소</button>':""}<button class="primary right">저장</button></div></form>`;
    const save=n=>{
      const target=demo?practiceBank:bank,next=new Map(target);
      if(n==null)next.delete(id);else next.set(id,n);
      if(!demo)try{localStorage.setItem(bankKey,JSON.stringify([...next]))}catch{return alert("저장 공간을 확인해 주세요.")}
      window.dispatchEvent(new Event("moneychange"));
      if(n==null)target.delete(id);else target.set(id,n);
      dlg.close();render();
    };
    $("#bankForm").onsubmit=e=>{e.preventDefault();save(e.target.elements.amount.valueAsNumber)};
    if($("#resetBank"))$("#resetBank").onclick=()=>save(null);
    dlg.showModal();icons();
  };
  // Read saved originals once per session. Never write calculated splits to the ledger.
  const originalWorks=new Map();
  let workPeriod="all";
  async function loadWorks(id){
    if(!originalWorks.has(id))originalWorks.set(id,(async()=>{
      try{
        const file=await archive("get",id);
        if(!file||! /\.(xlsx?|csv)$/i.test(file.name))return [];
        const book=workbookFor(file,await file.arrayBuffer());
        const groups=compactSheet(book,file);
        if(groups.length)return groups;
        // An older manual import may have only a title and final amount.
        // Accept one table only and require its net total to reconcile in splitWork.
        if(book.SheetNames.length!==1)return [];
        const rows=XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]],{header:1,defval:""});
        const net=/^(최종정산금액|최종금액|최종지급액|실수령액|실입금액|세후금액|실지급액|최종적립인세)$/;
        const h=rows.findIndex(row=>columns(row)[0]>=0&&row.some(x=>net.test(cleanHeader(x))));
        if(h<0)return [];
        const title=columns(rows[h])[0],paid=rows[h].findIndex(x=>net.test(cleanHeader(x)));
        const works=[];
        for(const row of rows.slice(h+1)){
          const t=norm(row[title]),amount=moneyText(row[paid]).replaceAll(",","");
          if(!amount||/^(합계|총계|소계|총합계)$/.test(cleanHeader(t)))continue;
          if(!t||!/^[-+]?\d+$/.test(amount)||!Number.isSafeInteger(+amount))return [];
          works.push({t,n:+amount});
        }
        return [{works,n:sum(works)}];
      }catch{return []}
    })());
    return originalWorks.get(id);
  }
  function guideShares(g){
    if(g.mismatch||!g.works.length)return [];
    const amounts=new Map();
    for(const w of g.works){
      const title=norm(w.title);
      amounts.set(title,(amounts.get(title)||0)+w.entries.reduce((n,v)=>n+v.royalty,0));
    }
    const royalties=new Map(amounts);
    for(const v of g.advances){
      const title=norm(v.title);
      if(!v.deducted)continue;
      if(!amounts.has(title))return [];
      amounts.set(title,amounts.get(title)-v.deducted);
    }
    const gross=[...amounts.values()].reduce((s,n)=>s+n,0);
    if(Math.abs(gross-g.gross)>.5||[...amounts.values()].some(n=>n<-.01)||(!gross&&g.net))return [];
    let basis=0,used=0;
    return [...amounts].map(([t,value])=>{
      basis+=value;
      const due=gross?Math.round(basis/gross*Math.round(g.net)):0;
      const n=due-used;used=due;
      return {t,n,allocated:true,royalty:royalties.get(t)};
    });
  }
  function matchOriginal(r,groups){
    // Old records combined every category. New imports retain their original group even after edits.
    const original=r.editSource||r;
    const candidates=groups.map(g=>{
      if(!r.sourceKind||!g.works)return g;
      const works=g.works.filter(v=>kindOf(v)===r.sourceKind&&(r.sourcePen==null||penOf(v)===r.sourcePen));
      return {...g,works,n:sum(works)};
    }).filter(g=>g.n===original.n);
    const exact=candidates.filter(g=>g.m===original.m&&g.s===original.s);
    const sameMonth=candidates.filter(g=>g.m===original.m);
    return exact.length===1?exact[0]:sameMonth.length===1?sameMonth[0]:candidates.length===1?candidates[0]:null;
  }
  function splitWork(r,groups){
    if(!r.quick)return r.t==="정산 합계"?[]:[r];
    const match=matchOriginal(r,groups);
    const guide=r.guide||match?.guide;
    const parts=guide?guideShares(guide):match?.works;
    if(!parts?.length||parts.some(v=>!norm(v.t)||/^(합계|총계|소계|정산합계)$/.test(cleanHeader(v.t))))return [];
    if(sum(parts)!==r.n){
      if(!r.editSource||new Set(parts.map(v=>norm(v.t))).size!==1)return [];
      return [{...r,t:norm(parts[0].t)}];
    }
    return parts.map(v=>({...v,t:norm(v.t),s:r.s,m:r.m,kind:classified(r.kind)?r.kind:v.kind,pen:r.pen}));
  }
  async function workPanel(projected,selected){
    const panel=$("#workPanel");
    if(!panel)return;
    const groups=new Map();
    for(const r of projected){
      if(!r.quick||r.guide||!r.original||groups.has(r.original))continue;
      groups.set(r.original,await loadWorks(r.original));
      if(!panel.isConnected)return;
    }
    const entries=projected.map(r=>({r,parts:splitWork(r,groups.get(r.original)||[])}));
    const known=new Map();
    for(const {parts} of entries)for(const r of parts){
      if(kindOf(r)===kinds[0])continue;
      if(!known.has(r.t))known.set(r.t,new Set());
      known.get(r.t).add(r.kind);
    }
    const label=r=>kindOf(r)===kinds[0]&&known.get(r.t)?.size===1?[...known.get(r.t)][0]+" · "+r.t:workName(r);
    const count=$("#monthlyWorks");
    if(count)count.textContent=new Set(entries.filter(({r})=>r.m===selected).flatMap(({parts})=>parts.map(label))).size+"편";
    const year=selected.slice(0,4);
    panel.innerHTML=`<div class="row wrap"><h2>작품별 수입</h2><select aria-label="작품별 수입 기간"><option value=all>전체 기간</option><option value=year>${year}년</option><option value=month>${selected}</option></select></div><div class=workList></div><button class=plain onclick="page(1,true)">내역 수정</button>`;
    const period=panel.querySelector("select");
    period.value=workPeriod;
    function display(){
      workPeriod=period.value;
      const range=workPeriod==="month"?selected:workPeriod==="year"?year:"";
      const included=entries.filter(({r})=>r.m.startsWith(range));
      const list=included.flatMap(e=>e.parts).map(r=>({...r,work:label(r)}));
      const missing=included.filter(e=>!e.parts.length&&e.r.n).map(e=>e.r);
      const totals=group(list,"work");
      panel.querySelector(".workList").innerHTML=`
        <div class="row item"><b>${totals.length}편 합계</b><strong>${won(sum(list))}</strong></div>
        ${list.some(r=>r.allocated)?'<small>작품별 세후 금액이 없는 정산서는 선인세 차감 후 금액에 비례해 원천세를 나눴어요. 해당 작품은 추정액으로 표시해요.</small>':""}
        ${totals.map(([name,n],i)=>{
          const rows=list.filter(r=>r.work===name);
          const detail=group(rows.map(r=>({line:r.m+" · "+r.s,n:r.n})),"line").sort(([a],[b])=>b.localeCompare(a));
          return `<div class="flex item">${coverButton(name,i)}<details><summary><b>${esc(name)}</b> <strong>${rows.some(r=>r.allocated)?"추정 ":""}${won(n)}</strong></summary>
            ${rows.some(r=>r.royalty!=null)?`<small>정산 안내에 기재된 차감 전 로열티 ${won(Math.round(rows.reduce((s,r)=>s+(r.royalty||0),0)))}</small>`:""}
            ${detail.map(([key,v])=>`<div class="row wrap"><small>${esc(key)}</small><small>${won(v)}</small></div>`).join("")}</details></div>`;
        }).join("")}
        ${missing.length?`<details class=hint><summary>작품 미분류 ${missing.length}건 · ${won(sum(missing))}</summary>작품명이나 금액을 대조할 수 없어 작품 합계에서 제외했어요. 전체 수입에는 포함돼요.
          ${missing.map(r=>`<p>${esc(r.m)} · ${esc(r.s)} · ${won(r.n)}<br>${esc(r.f)}</p>`).join("")}</details>`:""}`;
    }
    period.onchange=display;
    display();
  }
  function render() {
    if($("#importNotice"))$("#importNotice").hidden=demo;
    if(pen!==null&&!pens().includes(pen))pen=null;
    $("#penControls")?.remove();
    if(!demo){
      main.insertAdjacentHTML("beforebegin",'<div id="penControls">'+penBar()+'</div>');
      if($("#penFilter"))$("#penFilter").onchange=e=>{
        pen=pens()[+e.target.value]??null; month=find="";render();
      };
    }
    let all = rows().filter(matchesPen), months = [.../* @__PURE__ */ new Set([...all.map((r) => r.m), ...forecast(rows(), "").projected.filter(matchesPen).map(r=>r.m)])].sort().reverse();
    if (!months.includes(month)) month = tab ? "" : months[0] || "";
    const { projected:full, states, verified } = forecast(rows(), month), projected=full.filter(matchesPen), raw = all.filter((r) => !month || month === r.m);
    let a = projected.filter((r) => !month || month === r.m), total = sum(a), src = group(a, "s"), pos = src.reduce((n, [s, v]) => n + Math.max(v, 0), 0), start = 0;
    let series = Array.from({ length: 6 }, (_, i) => offset(month || current, i - 5)).map((m) => [m, sum(projected.filter((r) => r.m === m))]), max = Math.max(1, ...series.map((x) => Math.abs(x[1])));
    document.querySelectorAll("nav button").forEach((el, i) => el.classList.toggle("on", i === tab));
    document.querySelectorAll(".toggle button").forEach(el => {
      const active = el.dataset.mode === (demo ? "sample" : "mine");
      el.classList.toggle("on", active);
      el.setAttribute("aria-pressed", String(active));
    });
    if (tab === 2) {
      taxPage();
      icons();
      return;
    }
    const displayMonth = month || current;
    const hero = () => `<section class=hero><span class=snowfall aria-hidden=true></span>${art}<div><div>${displayMonth.slice(0, 4)}년 ${+displayMonth.slice(5)}월 수입</div><div class=total>${won(total)}</div></div><div class="flex facts"><div><small>작품</small><br><b id=monthlyWorks>${a.length?"…":"0편"}</b></div><div><small>정산처</small><br><b>${src.length}곳</b></div></div></section>`;
    main.innerHTML = `<div class="row top"><h1>${tab ? "정산 내역" : "한눈에 보기"}</h1>${all.length ? `<select class=right aria-label="정산월" onchange="changeMonth(this.value)">${tab ? '<option value="">전체 기간</option>' : ""}${opts(months, month)}</select>` : ""}<button onclick="editRow(-1)">직접 입력</button><button class=primary onclick="upload(null,true)"><i data-lucide=screenshot></i>캡쳐본</button><button onclick="upload()"><i data-lucide=upload></i>엑셀·정산서 가져오기</button>${!demo&&all.length?'<button class="editBtn manageNotes" onclick="manageNotes()">등록한 정산서 수정</button>':""}</div>` + (!all.length ? `${receipts().length ? balances(states) : ""}<div class="grid firstUse">${tab ? "" : hero()}<section class=empty><i data-lucide=file-spreadsheet style="width:50px;height:50px;color:var(--ink)"></i><h2>첫 정산서를 등록해 보세요</h2><p class=muted>위에서 직접 입력하거나 캡쳐본을 올려 보세요.<br>쓰던 엑셀이나 CSV도 그대로 가져올 수 있어요.</p><button onclick="template()"><i data-lucide=download></i>연습용 엑셀 받기</button></section></div>` : tab ? `<section><button class=plain onclick="page(0,true);document.getElementById('workPanel')?.scrollIntoView()">작품별 수입 보기</button><div class="row wrap"><input type=search placeholder="작품, 출판사, 플랫폼 검색" value="${esc(find)}" oninput="search(this.value)"><button onclick="saveFile()"><i data-lucide=download></i>검색 결과 엑셀 저장</button><button class="editBtn settings" onclick="configure()">최소 입금액 설정</button></div><div id=result></div></section>` : `${incomeSummary(all, months, projected)}<div class=grid>${hero()}
<section><div class=row><h2>월별 수입</h2><small>최근 6개월 \xB7 만원</small></div><div class=chart>${series.map(([m, n], i) => `<div class=col title="${m} \xB7 ${won(n)}"><strong style="color:${i === 5 ? "var(--link)" : "inherit"}">${(n / 1e4).toLocaleString("ko-KR", { maximumFractionDigits: 1 })}</strong><div class=bar style="--amount:${Math.abs(n) / max};height:${Math.abs(n) / max * 124}px;background:${n < 0 ? "#d47967" : i === 5 ? "var(--accent)" : "var(--past)"}"></div><span>${+m.slice(5)}월</span></div>`).join("")}</div></section></div>
<section class="row wrap" style="margin-top:20px"><h2>분야별 수입</h2>${kinds.filter((k) => a.some((r) => kindOf(r) === k)).map((k) => `<div class="flex"><span class=pill>${k}</span><b>${won(sum(a.filter((r) => kindOf(r) === k)))}</b></div>`).join("")}</section><section id=annualPlatforms><h2>플랫폼별 연간 합계</h2><small>정산서를 확인하고 있어요…</small></section>${publishers(raw,a,verified)}${balances(states)}<div class="grid lower"><section id=workPanel><h2>작품별 수입</h2><small>저장된 정산서를 읽고 있어요…</small></section>
<section><h2>정산처별 비중</h2><div class=ring style="background:${pos ? "conic-gradient(" + src.map(([s, n], i) => colors[i % 6] + " " + start + "% " + (start += 100 * Math.max(n, 0) / pos) + "%").join(",") + ")" : "#eee"}"><div><small>정산처</small><h2>${src.length}곳</h2></div></div>
${src.map(([s, n], i) => `<div class="flex legend"><span class=dot style="background:${colors[i % 6]}"></span>${esc(s)}<small>${pos ? (100 * Math.max(0, n) / pos).toFixed(1) : 0}%</small><b class="right amount">${won(n)}</b></div>`).join("")}${src.some((x) => x[1] < 0) ? "<small>비중은 양수인 정산처 기준입니다.</small>" : ""}</section></div>` + ledger(all.filter((r) => r.m <= month)) + `<section style="margin-top:20px"><h2>이번 달 내역 \xB7 자동 이월 적용 전</h2>${records(raw)}</section>`) + `<footer>${demo ? "예시 데이터를 보고 있어요. 가져온 정산서는 ‘내 정산’에만 저장돼요." : "동기화 상태는 상단에서 확인하세요. 브라우저 데이터를 지우기 전에 상단에서 암호화 백업을 저장하세요."}</footer>`;
    if(!tab&&all.length){
      workPanel(projected,displayMonth);
      annualPlatforms(all,months,displayMonth);
    }
    if (tab && all.length) search(find);
    icons();
  }
  function table(a, del = false) {
    return `<div class=scroll><table><thead><tr><th>정산월</th><th>필명</th><th>작품명</th><th>출판사</th><th>플랫폼</th><th>플랫폼 금액</th><th>출판사 입금액(월)</th><th style="text-align:right">정산액</th><th>세전 지급액</th><th>원천징수 합계</th><th>파일명</th><th></th></tr></thead><tbody>${a.map((r) => `<tr><td>${r.m}</td><td>${esc(penOf(r)||"미지정")}</td><td>${esc(r.t)}</td><td>${esc(r.s)}</td><td>${esc(r.platform)}</td><td>${won(r.platformAmount??(r.n-delta(r)))}</td><td>${fmt(r.statementBank)}</td><td class=amount>${won(r.n)}</td><td>${fmt(r.gross)}</td><td>${fmt(r.tax)}</td><td>${esc(r.f)}</td><td>${del && !demo ? `<button class=plain onclick="editRow(${data.indexOf(r)})">수정</button></td><td><button class="plain danger" onclick="removeRow(${data.indexOf(r)})">삭제</button>` : ""}</td></tr>`).join("")}</tbody></table></div>`;
  }
  var filtered;
  function search(q) {
    find = q;
    filtered = rows().filter(matchesPen).filter((r) => (!month || month === r.m) && [r.t, r.s, r.platform||"", r.f, kindOf(r),...(r.guide?.works||[]).map(w=>w.title),...(r.guide?.platforms||[]).map(p=>p.name)].some((v) => v.toLowerCase().includes(q.trim().toLowerCase()))).sort((a, b) => b.m.localeCompare(a.m));
    $("#result").innerHTML = `<p class=hint>${filtered.length}건 \xB7 자동 이월 적용 전 합계 ${won(sum(filtered))}</p>${!demo&&filtered.length?'<button onclick="assignPen()">검색 결과 필명 변경</button>':""}` + records(filtered) + (demo ? "" : batchList());
  }
  function manageNotes(){
    if(demo)return;
    const groups=new Map();
    for(const r of data.filter(matchesPen)){
      if(!groups.has(r.id))groups.set(r.id,[]);
      groups.get(r.id).push(r);
    }
    const files=[...groups.values()].reverse();
    dlg.innerHTML=title("등록한 정산서 수정")+`<p class=hint>원본 파일은 그대로 두고 저장한 내역을 수정해요. ${scoped()?"현재 선택한 필명의 내역만 표시해요.":""}</p>
      <input id=noteFilter type=search aria-label="정산서 찾기" placeholder="파일명, 출판사, 필명 또는 입금월 검색">
      <div id=noteFiles></div>`;
    const show=()=>{
      const q=norm($("#noteFilter").value).toLowerCase();
      $("#noteFiles").innerHTML=files.map((a,i)=>{
        if(!a.some(r=>[r.f,r.s,r.m,r.pen,r.t,kindOf(r)].some(v=>norm(v).toLowerCase().includes(q))))return "";
        const months=[...new Set(a.map(r=>r.m))].sort();
        const range=months.length>1?months[0]+" ~ "+months.at(-1):months[0];
        return `<div class="item noteFile"><b>${esc(a[0].f)}</b>
          <small>${esc([...new Set(a.map(r=>r.s))].join(", "))} · ${esc(range)} · ${a.length}건</small>
          <div class="row wrap"><strong>${won(sum(a))}</strong><button class=editBtn data-file="${i}">정산서 수정</button></div></div>`;
      }).join("")||"<p>검색 결과가 없어요.</p>";
    };
    $("#noteFilter").oninput=show;
    $("#noteFiles").onclick=e=>{
      const button=e.target.closest("[data-file]");
      if(button)editNotes(files[+button.dataset.file]);
    };
    show();dlg.showModal();icons();
  }
  function editNotes(list){
    if(!list.length||demo)return;
    const first=data.indexOf(list[0]);
    if(list.length===1){editRow(first);return}
    file=null;replaceId=null;
    dlg.innerHTML=title("정산서 수정")+`<div class=noteFile><b>${esc(list[0].f)}</b><small>${list.length}건 · 원본은 변경되지 않아요.</small></div><div id=noteEditor></div>`;
    if(list.every(r=>r.quick)){
      quickForm($("#noteEditor"),list,null,first);
    }else{
      $("#noteEditor").innerHTML=`<form id=batchKind><label>작품 분야 · ${list.length}건 전체 적용<select required>${categoryOptions("",true)}</select></label>
        <button type=submit>분야 일괄 수정</button></form><p class=hint>작품명, 입금월, 금액은 해당 내역의 수정을 눌러 변경하세요.</p>`+records(list);
      $("#batchKind").onsubmit=e=>{
        e.preventDefault();
        const kind=$("#batchKind select").value;
        if(classified(kind)&&confirm(list.length+"건의 분야를 "+kind+"으로 변경할까요?"))
          saveEdits(list,list.map(r=>({...r,kind})));
      };
    }
    dlg.showModal();dlg.scrollTop=0;icons();
  }
  function saveEdits(before,after){
    if(!unchanged()||before.some(r=>!data.includes(r)))return alert("다른 창에서 자료가 변경됐어요. 새로고침 후 다시 수정해 주세요.");
    const updates=new Map();
    before.forEach((r,i)=>{if(JSON.stringify(r)!==JSON.stringify(after[i]))updates.set(r,after[i])});
    if(!updates.size){dlg.close();return}
    const previous=data;
    if(!persist(previous.map(r=>updates.get(r)||r)))return;
    undoImport={before:previous,after:data};
    const paused=linked&&before.some(r=>r.id===linked.id);
    if(paused)linked=null;
    if(scoped()&&after.some(r=>!matchesPen(r)))pen=null;
    dlg.close();tab=1;find=month="";
    render();
    importNotice(updates.size+"건 수정 완료 · 원본은 그대로 보관했어요."+(paused?" 수정한 내역을 보호하기 위해 파일 연결을 해제했어요.":""));
  }
  function batchList() {
    let ids = [...new Set(filtered.map((r) => r.id))].reverse();
    return '<h2 style="margin:28px 0 8px">가져온 자료</h2><small>교체하면 선택한 파일로 가져온 모든 달의 내역이 바뀝니다. 한 건만 바꾸려면 위에서 수정을 누르세요.</small>' + ids.map((id) => {
      let a = data.filter((r) => r.id === id);
      if(scoped()&&new Set(a.map(penOf)).size>1)return '<p class=hint>여러 필명이 섞인 파일은 ‘전체 필명’에서 교체할 수 있어요.</p>';
      return `<div class="row item wrap"><div style="overflow-wrap:anywhere;max-width:100%"><b>${esc(a[0].f)}</b><br><small>${esc([...new Set(a.map((r) => r.m + " " + r.s))].join(", "))} \xB7 ${a.length}건 \xB7 ${won(sum(a))}</small></div><button class=editBtn onclick="editNoteGroup(${data.indexOf(a[0])})">정산서 수정</button><button onclick="upload('${id}')">수정본으로 교체</button></div>`;
    }).join("");
  }
  const dateNotice='<aside class="hint dateNotice"><b>실제 입금일 기준으로 저장해 주세요.</b><br>정산서를 받은 날이나 정산서에 적힌 정산일과 다를 수 있어요. 4월에 정산서를 받고 5월에 입금됐다면 5월로 저장하세요. 아직 받지 못한 이월금은 이월로 기록하고 입금 후 확인해 주세요.</aside>';
  // Original files live in IndexedDB, once per import, never inside the ledger JSON.
  let archiveDB;
  async function archive(action,id,value){
    const db=await (archiveDB??=new Promise((resolve,reject)=>{
      const open=indexedDB.open(moneyStore.prefix+"chocomoney.originals",1);
      open.onupgradeneeded=()=>open.result.createObjectStore("files");
      open.onerror=()=>reject(open.error);
      open.onsuccess=()=>resolve(open.result);
    }));
    return new Promise((resolve,reject)=>{
      const tx=db.transaction("files",action==="get"?"readonly":"readwrite");
      const store=tx.objectStore("files");
      const req=action==="put"?store.put(value,id):store[action](id);
      tx.oncomplete=()=>resolve(req.result);
      tx.onabort=()=>reject(tx.error);
    });
  }
  function discardOriginal(id){
    if(id&&!data.some(r=>r.original===id))archive("delete",id).catch(console.warn);
  }
  window.viewOriginal=async i=>{
    const row=data[i];
    try{
      const f=await archive("get",row.original);
      if(!f)throw Error();
      if(/\.(xlsx?|csv)$/i.test(f.name))return pickWorkbook(f);
      const pdf=/\.pdf$/i.test(f.name);
      const link=URL.createObjectURL(f.slice(0,f.size,pdf?"application/pdf":"image/"+f.name.split(".").pop().toLowerCase().replace("jpg","jpeg")));
      const v=document.createElement("dialog");
      v.innerHTML=title("정산서 원본")+`<p>${esc(f.name)}</p>`+
        (pdf?`<iframe title="정산서 원본" width="100%" height="440" src="${link}"></iframe>`:`<img alt="정산서 원본" style="max-width:100%" src="${link}">`)+
        `<p><a href="${link}" download="${esc(f.name)}">원본 내려받기</a></p>`;
      document.body.append(v);v.onclose=()=>{URL.revokeObjectURL(link);v.remove()};
      v.showModal();icons();
    }catch{alert("이 브라우저에서 원본을 찾을 수 없어요.")}
  };
  function netTax(n,gross,tax){
    if(gross==null&&tax==null){
      gross=Math.round(n/0.967);
      return {gross,tax:gross-n,estimated:true};
    }
    return {gross:gross??n+tax,tax:tax??gross-n,estimated:false};
  }
  function taxText(v){
    return (v.estimated?"3.3% 역산 추정 · ":"")+"세전 "+won(v.gross)+" · 원천세 "+won(v.tax);
  }
  function settlementGuide(tables){
    const [a,b]=tables.map(t=>t?.rows);
    if(!a||!b)return;
    const header=(rows,...keys)=>rows.findIndex(r=>{
      const labels=r.map(cleanHeader);
      return keys.every(k=>labels.includes(k));
    });
    const i=header(a,"판매월","입금월","실입금예정액","정산금액","원천세액계");
    const j=header(b,"작품명","작가명","로열티");
    if(i<0||j<1||!a[i+1])return;
    const number=x=>{
      const v=norm(x).replaceAll(",","");
      return v&&Number.isFinite(+v)?+v:null;
    };
    const get=k=>a[i+1][a[i].map(cleanHeader).indexOf(k)];
    const net=number(get("실입금예정액")),gross=number(get("정산금액")),tax=number(get("원천세액계"));
    if([net,gross,tax].includes(null))return;
    const date=a.find(r=>cleanHeader(r[0])==="입금예정일")?.[1];
    const due=date instanceof Date?parseMonth(date)+"-"+pad(date.getDate()):norm(date);
    const m=parseMonth(get("입금월"))||parseMonth(date),sale=parseMonth(get("판매월"));
    const source=norm(a[0][0]).match(/^(.+?)\s+(?:(?:소설|웹툰|웹소설)팀\s*)?정산\s*안내/)?.[1]||"";
    const advances=[],h=header(a,"작품명","당월차감액","잔여선인세");
    if(h>=0){
      const labels=a[h].map(cleanHeader);
      for(const row of a.slice(h+1)){
        const at=k=>row[labels.indexOf(k)],title=norm(at("작품명"));
        if(!title||/^(합계|총계|소계)$/.test(cleanHeader(title)))continue;
        advances.push({title,status:norm(at("진행상황")),previous:number(at("전월차감액")),
          deducted:number(at("당월차감액")),paid:number(at("기지급선인세")),
          cumulative:number(row[labels.findIndex(k=>k.startsWith("누적정산액"))]),remaining:number(at("잔여선인세"))});
      }
    }
    const labels=b[j].map(cleanHeader),cols=[];
    labels.forEach((k,c)=>{
      if(k==="로열티"&&labels[c-3]==="이용자매출"&&norm(b[j-1][c-3]))cols.push(c);
    });
    const works=[],pens=new Set(),platforms=cols.map(c=>({name:norm(b[j-1][c-3]),sales:0,amount:0,hits:0,royalty:0}));
    for(const row of b.slice(j+1)){
      if(row.some(x=>/^(합계|총계|소계)$/.test(cleanHeader(x))))continue;
      const title=norm(row[labels.indexOf("작품명")]),pen=norm(row[labels.indexOf("작가명")]);
      if(!title)continue;
      if(pen)pens.add(pen);
      const entries=cols.map((c,index)=>{
        const entry={name:platforms[index].name};
        ["sales","amount","hits","royalty"].forEach((key,k)=>{
          entry[key]=number(row[c-3+k])??0;
          platforms[index][key]+=entry[key];
        });
        return entry;
      });
      works.push({title,pen,entries});
    }
    // The guide already accounts for advances and withholding. Store balances as snapshots.
    const royalty=platforms.reduce((s,p)=>s+p.royalty,0);
    const deducted=advances.reduce((s,v)=>s+(v.deducted??0),0);
    const mismatch=!cols.length||!works.length||Math.abs(royalty-deducted-gross)>.5||Math.abs(gross-tax-net)>.5;
    const guide={sale,due,net,gross,tax,royalty,deducted,advances,platforms,works,mismatch};
    const line={quick:true,isNet:true,t:"정산 합계",kind:/웹툰/.test(a[0][0])?"웹툰":/소설/.test(a[0][0])?"웹소설":"",
      n:Math.round(net),gross:Math.round(gross),tax:Math.round(tax),pen:pens.size===1?[...pens][0]:"",
      mixed:pens.size>1,planned:true,guide};
    return [{source,m,scheduled:true,planned:true,name:tables[0].name,summary:true,lines:[line]}];
  }
  function guideView(g){
    if(!g)return "";
    const money=n=>n==null?"—":won(Math.round(n*100)/100);
    const breakdown=entries=>entries.map(p=>`<p><b>${esc(p.name)} · 로열티 ${money(p.royalty)}</b><br>이용자 매출 ${money(p.sales)} · 정산 매출 ${money(p.amount)} · 히팅수 ${p.hits.toLocaleString("ko-KR")}</p>`).join("");
    return `<div class=guide>
      <small>판매월 ${esc(g.sale||"미확인")} · 입금 예정일 ${esc(g.due||"미확인")}<br>로열티 ${money(g.royalty)} · 선인세 ${money(g.deducted)} 차감 반영</small>
      ${g.mismatch?"<p class=danger>상세 합계와 정산 안내를 대조할 수 없어요. 원본에서 금액을 확인해 주세요.</p>":""}
      <details><summary>정산 안내 · 선인세 현황</summary>
      <p>정산 금액 ${money(g.gross)} − 원천세 ${money(g.tax)}<br>실입금 예정액 ${money(g.net)}</p>
      ${g.advances.map(v=>`<p><b>${esc(v.title)} · ${esc(v.status)} · 잔여 ${money(v.remaining)}</b><br>기지급 ${money(v.paid)} · 누적 정산 ${money(v.cumulative)}<br>전월 차감 ${money(v.previous)} · 당월 차감 ${money(v.deducted)}</p>`).join("")}</details>
      <details><summary>플랫폼별 합계 · ${g.platforms.length}곳</summary>${breakdown(g.platforms)}</details>
      <details><summary>작품별 상세 판매 내역 · ${g.works.length}편</summary>
      ${g.works.map(w=>`<details><summary>${esc(w.title)} · ${money(w.entries.reduce((s,v)=>s+v.royalty,0))}</summary>${breakdown(w.entries)}</details>`).join("")}</details></div>`;
  }
  function compactSheet(book,f,byKind=false){
    let parts;
    try{parts=unpack(book,f)}catch{return []}
    if(parts?.[0]?.lines?.[0]?.guide){
      const {source:s,m,lines}=parts[0];
      return [{...lines[0],s,m}];
    }
    if(!parts){
      const a=XLSX.utils.sheet_to_json(book.Sheets[book.SheetNames[0]],{header:1,defval:""});
      if(book.SheetNames.length!==1)return [];
      const h=a.findIndex(r=>r.some(v=>/^(최종정산금액|최종금액|최종지급액|실수령액|실입금액|세후금액)$/.test(cleanHeader(v))));
      if(h<0)return [];
      const header=a[h].map(cleanHeader),ix=columns(header);
      const j=header.findIndex(v=>/^(최종정산금액|최종금액|최종지급액|실수령액|실입금액|세후금액)$/.test(v));
      const lines=a.slice(h+1).filter(r=>r[j]!=="").map(r=>({t:norm(r[ix[0]]),kind:norm(r[ix[9]]),s:norm(r[ix[3]]),m:/입금|지급/.test(header[ix[2]])?parseMonth(r[ix[2]]):"",n:Number(moneyText(r[j]).replaceAll(",",""))}));
      if(!lines.length||lines.some(r=>!Number.isSafeInteger(r.n))||lines.length>1&&lines.some(r=>!r.m||!r.s))return [];
      parts=[{lines}];
    }
    const defaults={source:"라돌체비타",delay:1,kind:kinds[0],pen:""};
    const rows=parts[0].royalty?royaltyRows(parts,f,defaults):flatten(parts,f,defaults);
    const groups=new Map();
    for(const r of rows){
      const sourceKind=kindOf(r);
      const sourcePen=byKind&&!r.allocated&&!parts[0].royalty?penOf(r):null;
      const key=JSON.stringify([r.s,r.m,byKind?sourceKind:null,sourcePen]);
      if(!groups.has(key))groups.set(key,{s:r.s,m:r.m,kind:sourceKind,sourceKind,sourcePen,n:0,gross:0,tax:0,pens:new Set(),works:[],issues:0,planned:parts[0].planned});
      const g=groups.get(key);
      g.n+=r.n;g.pens.add(penOf(r));
      g.works.push({t:r.t,n:r.n,kind:r.kind,pen:penOf(r),allocated:r.allocated,platform:r.platform,platformAmount:r.platformAmount});
      for(const k of ["gross","tax"])g[k]=g[k]==null||r[k]==null?null:g[k]+r[k];
      if(r.royaltyNote)g.issues++;
    }
    return [...groups.values()].map(g=>({...g,pen:g.pens.size===1?[...g.pens][0]:"",mixed:g.pens.size>1}));
  }
  function quickForm(container,groups,sourceFile=null,edit=-1){
    if(!groups.length)groups=[{}];
    const editing=edit>=0,old=editing?data[edit]:null;
    const required=!editing&&isSheet(sourceFile);
    const fallback=required&&!editing?previousKind():kinds[0];
    const selected=groups.map(g=>classified(g.kind)?g.kind:fallback);
    const many=(editing||required)&&groups.length>1;
    const same=new Set(selected).size===1;
    container.innerHTML=`<form id=quickForm>
      ${editing?`<p class=hint>입금월과 금액을 확인하세요. 금액을 수정하면 원천세를 3.3%로 다시 추정해요. 여러 작품의 합계만 바꾸면 작품별로 나눌 수 없어 미분류로 표시돼요.</p>`:""}
      ${many?`<label class=kindAll>작품 분야 · 전체 적용<select id=kindAll>${categoryOptions(same?selected[0]:"",true)}</select></label>
      <small>${same?"여러 달의 분야를 한 번에 선택하거나 각 내역에서 바꿀 수 있어요.":"분야가 섞여 있어요. 아래 항목을 확인하세요. 전체 적용을 고르면 모든 항목이 바뀌어요."}</small>`:""}
      ${groups.map((g,i)=>`<div class=quickRow>
      ${editing?`<small>${esc(g.m)} · ${esc(g.s)} · ${won(g.n)}</small><label>필명<input name=pen value="${esc(penOf(g))}" placeholder="필명 미지정"></label>`:""}
      <label>작품 분야${required?" · 필수":""}<select name=kind ${required?"required":""}>${categoryOptions(selected[i],required)}</select></label>
      <label>출판사<input name=s required value="${esc(g.s)}" placeholder="출판사 이름"></label>
      <label>입금월<input name=m type=month required value="${esc(g.m)}"></label>
      <label>최종 금액 (원)<input name=n type=text inputmode=numeric required placeholder="실제 받은 금액" value="${g.n==null?"":g.n.toLocaleString("ko-KR")}"></label>
      ${many&&g.works?.length?`<small>${g.pen?esc(g.pen)+" · ":""}작품 · ${esc([...new Set(g.works.map(w=>w.t).filter(Boolean))].slice(0,3).join(", ")||"제목 미확인")}</small>`:""}
      <small class=quickCalc></small>${guideView(g.guide)}
      ${g.issues?`<small>파일 소계와 다른 ${g.issues}곳은 판매처별 인세를 합산했어요.</small>`:""}
      </div>`).join("")}
      ${groups.some(g=>g.mixed)?"<small>여러 필명이 포함된 합계는 필명 미지정으로 저장돼요. 필명별로 나누려면 추가 설정에서 상세 입력을 선택해 주세요.</small>":""}
      <small>${groups.some(g=>g.planned)?"지급 예정월을 표시했어요. ":""}판매월이 아닌 실제 입금월을 확인해 주세요. 역산액은 실제 신고액과 다를 수 있어요.</small>
      <div class="saveNotes"><p role=status></p><button class=primary type=submit>${editing?"수정 저장":"확인"}</button></div></form>`;
    const form=$("#quickForm"),btn=form.querySelector("button"),msg=form.querySelector("[role=status]");
    const items=[...form.querySelectorAll(".quickRow")];
    const read=()=>items.map((el,i)=>{
      const get=k=>el.querySelector("[name="+k+"]").value.trim();
      const g=groups[i],s=get("s"),m=get("m"),n=Number(get("n").replaceAll(",",""));
      const valid=/^-?(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(get("n"))&&Number.isSafeInteger(n);
      const base=g.editSource||g;
      const v=n===base.n&&!base.estimated?netTax(n,base.gross,base.tax):netTax(n);
      el.querySelector(".quickCalc").textContent=valid?taxText(v):"실수령액에서 원천세 3.3%를 역산해요.";
      const kind=get("kind");
      if(!valid||!s||!m||(required&&!classified(kind)))return null;
      if(editing){
        if(s===g.s&&m===g.m&&n===g.n&&kind===kindOf(g)&&get("pen")===penOf(g))return g;
        const next={...g,s,m,n,kind,pen:get("pen")};
        if(!g.editSource&&g.original&&(n!==g.n||s!==g.s||m!==g.m)){
          next.editSource={s:g.s,m:g.m,n:g.n,gross:g.gross,tax:g.tax,estimated:g.estimated};
        }
        if(n!==g.n)Object.assign(next,v);
        return next;
      }
      return {...old,s,m,n,...v,guide:g.guide,quick:true,t:"정산 합계",f:sourceFile?.name||old?.f||"직접 입력",
        pen:old?.pen??(g.mixed?"":g.pen||(!demo&&pen)||""),kind,sourceKind:g.sourceKind,sourcePen:g.sourcePen,isNet:true};
    });
    form.oninput=e=>{
      if(e)e.target.dataset.user=1;
      if(e?.target.id==="kindAll"&&e.target.value){
        for(const item of items)item.querySelector("[name=kind]").value=e.target.value;
      }else if(many&&e?.target.name==="kind"){
        const values=new Set(items.map(el=>el.querySelector("[name=kind]").value));
        $("#kindAll").value=values.size===1?e.target.value:"";
      }
      btn.disabled=read().some(x=>!x);
      msg.textContent=required&&items.some(el=>!el.querySelector("[name=kind]").value)?"작품 분야를 선택해 주세요.":"";
    };
    form.oninput();
    form.onsubmit=async e=>{
      e.preventDefault();
      const list=read();
      if(btn.disabled||list.some(x=>!x))return;
      if(editing){
        const signature=r=>JSON.stringify([r.s,r.m,r.n,penOf(r),r.sourceKind,r.f]);
        const other=new Set(data.filter(r=>r.quick&&!groups.includes(r)).map(signature));
        const seen=new Set();
        for(const [i,r] of list.entries()){
          const sig=signature(r);
          if((other.has(sig)||seen.has(sig))&&sig!==signature(groups[i])){
            msg.textContent="같은 파일에 중복되는 정산이 있어요. 입금월과 금액을 확인하세요.";return;
          }
          seen.add(sig);
        }
        return saveEdits(groups,list);
      }
      const before=data,id=replaceId||makeId();
      if(new Set(list.map(r=>JSON.stringify([r.s,r.m,r.n,r.pen,r.sourceKind]))).size!==list.length){
        msg.textContent="출판사와 입금월, 금액, 원본 분야가 같은 행이 있어요. 확인해 주세요.";return;
      }
      const keep=data.filter(r=>r.id!==replaceId);
      const fresh=list.filter(r=>!keep.some(x=>x.quick&&x.s===r.s&&x.m===r.m&&x.n===r.n&&x.pen===r.pen&&x.f===r.f&&(!x.sourceKind||!r.sourceKind||x.sourceKind===r.sourceKind)));
      if(!fresh.length){msg.textContent="이미 저장된 내역이에요.";return}
      if(replaceId&&!confirm("선택한 자료의 모든 내역과 원본을 교체할까요?"))return;
      if(sourceFile&&!replaceId&&keep.some(r=>r.f===sourceFile.name&&fresh.some(x=>x.s===r.s&&x.m===r.m))){
        msg.textContent="같은 파일과 입금월이 있어요. 정산 내역에서 수정본으로 교체해 주세요.";return;
      }
      btn.disabled=true;
      let original;
      if(sourceFile){
        original=makeId();
        try{await archive("put",original,sourceFile)}
        catch{msg.textContent="원본을 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.";btn.disabled=false;return}
      }
      if(!form.isConnected||!dlg.open||data!==before||!unchanged()){
        discardOriginal(original);msg.textContent="내역이 바뀌었어요. 다시 열어 주세요.";btn.disabled=false;return;
      }
      const next=fresh.map(r=>({...r,id,original}));
      if(!persist([...keep,...next])){discardOriginal(original);btn.disabled=false;return}
      if(!replaceId)undoImport={before,after:data};
      dlg.close();demo=false;tab=1;find=month="";
      if(scoped()&&next.some(r=>!matchesPen(r)))pen=null;
      render();
      importNotice(`${next.length}건 · ${won(sum(next))} 저장${list.length>fresh.length?" · 중복 제외":""}`);
    };
  }

  function editRow(i,detail=false) {
    if(!detail&&(i<0||!demo&&data[i]?.quick)){
      file=null;replaceId=null;
      dlg.innerHTML=title(i<0?"직접 입력":"정산서 수정")+(i>=0?`<div class=noteFile><b>${esc(data[i].f)}</b><small>이 내역만 수정해요. 원본 파일은 변경되지 않아요.</small></div>`:"")+'<div id=quickBody></div>'+(i<0?'<button class=plain id=moreFields>작품별 상세 입력</button>':"");
      quickForm($("#quickBody"),[i<0?{m:current}:data[i]],null,i);
      if(i<0)$("#moreFields").onclick=()=>editRow(-1,true);
      dlg.showModal();icons();return;
    }
    let practice = demo && i >= 0;
    let r = rows()[i] || { t: "", s: "", n: "", m: current, id: makeId(), f: "직접 입력" };
    dlg.innerHTML = title(practice ? "예시 수정 \xB7 새로고침하면 초기화돼요" : data[i] ? "내역 수정" : "직접 입력") + `<form id=edit>${dateNotice}${practice?"":penField(i<0?(demo?"":pen||""):penOf(r))}<p class=hint>배분율이 반영된 작가 정산액을 그대로 입력하세요. 배분율을 다시 곱하지 않아요.</p><div class=fields><label>작품 분야<select name=kind>${opts(kinds, kindOf(r))}</select></label><label>정산월 (입금 기준)<input required type=month name=m value="${r.m}"></label><label>출판사 / 정산처<input required name=s value="${esc(r.s)}"></label><label>플랫폼<input name=platform value="${esc(r.platform)}" placeholder="예) 리디"></label><label>플랫폼 정산액 (선택)<input name=platformAmount type=number value="${r.platformAmount??""}" placeholder="비우면 발생액 사용"></label><label>작품명<input required name=t value="${esc(r.t)}"></label><label><span id=basis>이번 달 발생액 (원)</span><input required type=number name=n value="${r.n === "" ? "" : r.isNet || !tags(r) ? r.n : r.n - delta(r)}"></label></div><label class="flex hint"><input style="width:auto" type=checkbox id=net ${i < 0 || r.isNet || !tags(r) ? "checked" : ""}>MG\xB7선인세 차감까지 반영된 금액이에요</label><h2>이월금 \xB7 MG \xB7 선인세</h2><p class=hint>자동 이월을 설정했다면 이월 두 칸은 비워 두세요. 직접 입력한 달은 해당 출판사의 자동 계산을 건너뛰어요.</p><small>체크하면 차감 내역을 기록해도 정산서 금액을 그대로 저장해요.</small><div class=fields>${extra(r)}</div><div class=hint id=calc></div><details style="margin-bottom:14px"><summary>종소세 대조용 금액 (선택)</summary><div class=fields><label>세전 지급액<input type=number name=gross value="${r.gross ?? ""}"></label><label>원천징수 합계 (3.3% 등)<input type=number name=tax value="${r.tax ?? ""}"></label></div><small>위에 적은 정산액에서 다시 빼지 않아요.</small></details>${inspectFields(r)}<button class="primary right">저장</button></form>`;
    const calc = () => {
      let net = $("#net").checked, d = delta(readExtra($("#edit"))), n = Number($("#edit").elements.n.value);
      $("#basis").textContent = net ? "정산서상 작가 금액 (원)" : "차감 전 작가 몫 (원)";
      compare($("#edit"), net ? n : n + d);
      $("#calc").textContent = "저장할 금액 " + won(net ? n : n + d) + " \xB7 자동 이월 적용 전";
    };
    $("#net").onchange = () => {
      let x = $("#edit").elements.n;
      x.value = Number(x.value) + ($("#net").checked ? 1 : -1) * delta(readExtra($("#edit")));
      calc();
    };
    $("#edit").oninput = calc;
    calc();
    $("#edit").onsubmit = (e) => {
      e.preventDefault();
      let v = Object.fromEntries(new FormData(e.target));
      Object.assign(v, readExtra(e.target));
      for (let k of ["gross", "tax"]) v[k] = v[k] === "" ? null : Number(v[k]);
      v.isNet = $("#net").checked;
      if (v.method === methods[0]) v.method = "";
      v.n = Number(v.n) + ($("#net").checked ? 0 : delta(v));
      v.s = v.s.trim();v.platform=platformName(v.platform);v.platformAmount=v.platformAmount===""?null:Number(v.platformAmount);
      v.t = v.t.trim();
      if (!v.s || !v.t || !checked(v)) return alert("입력값을 확인해 주세요.");
      if (practice) {
        sample[i] = { ...r, ...v };
        dlg.close();
        render();
        return;
      }
      v.pen=v.pen.trim();
      if(i>=0)return saveEdits([r],[{...r,...v}]);
      let a = data.slice();
      a[i < 0 ? a.length : i] = { ...r, ...v };
      if (persist(a)) {
        if(scoped())pen=v.pen;
        dlg.close();
        demo = false;
        month = find = "";
        tab = 1;
        render();
      }
    };
    dlg.showModal();
    icons();
  }
  var makeId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
  function write(a, name) {
    let wb2 = XLSX.utils.book_new(), ws = XLSX.utils.aoa_to_sheet([["정산월", "작품명", "정산처", "정산액", "파일명", "발생액", ...Object.values(labels), "작품 분야", "정산 기준 매출", "배분율", "차감 방식", "차감 전 미회수 MG", "세전 지급액", "원천징수 합계","플랫폼","플랫폼 정산액","출판사 입금액","필명"], ...a.map((r) => [r.m, r.t, r.s, r.n, r.f, r.n - delta(r), ...keys.map((k) => r[k] || 0), kindOf(r), r.sales ?? "", r.rate ?? "", r.method ?? "", r.remaining ?? "", r.gross ?? "", r.tax ?? "",r.platform||"",r.platformAmount??"",r.statementBank??"",penOf(r)])]);
    ws["!cols"] = [14, 32, 22, 18, 35].map((wch) => ({ wch }));
    XLSX.utils.book_append_sheet(wb2, ws, "정산");
    XLSX.writeFile(wb2, name + ".xlsx");
  }
  function persist(a) {
    try {
      localStorage.setItem(key, JSON.stringify(a));
      window.dispatchEvent(new Event("moneychange"));
      const previous=data;
      data = a;
      for(const id of new Set(previous.map(r=>r.original).filter(Boolean)))discardOriginal(id);
      if(undoImport){undoImport=null;if(!linked)$("#importNotice")?.remove()}
      return true;
    } catch {
      alert("저장 공간이 부족하거나 브라우저 저장이 차단됐어요.");
      return false;
    }
  }
  var file;
  var wb;

  var valid;
  var url;
  var title = (t) => `<div class=row><h2>${t}</h2><button class=plain aria-label="닫기" onclick="this.closest('dialog').close()"><i data-lucide=x></i></button></div>`;
  var replaceId = null;
  function pickWorkbook(saved=null){
    const input=document.createElement("input");
    input.type="file";
    input.accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
    input.onchange=async()=>{
      const f=saved||input.files[0];
      if(!f||!saved&&!dlg.open)return;
      const viewer=document.createElement("dialog");
      viewer.className="bookViewer";
      viewer.innerHTML=title("엑셀 미리보기")+`<b>${esc(f.name)}</b><p role="status">파일을 읽고 있어요…</p>`;
      document.body.append(viewer);
      viewer.onclose=()=>viewer.remove();
      viewer.showModal();
      icons();
      const status=viewer.querySelector("p");
      try{
        const buf=await f.arrayBuffer();
        if(!viewer.open)return;
        if(/\.xlsx$/i.test(f.name)&&new DataView(buf).getUint16(0)!==0x504b)throw Error();
        const book=workbookFor(f,buf);
        if(!book.SheetNames.length)throw Error();
        status.textContent="미리보기만 하면 저장되지 않아요. 수식은 파일에 저장된 결과를 보여줘요.";
        viewer.insertAdjacentHTML("beforeend",`
          <label>시트 선택<select id="bookSheet">${book.SheetNames.map((n,i)=>`<option value="${i}">${esc(n)}${book.Workbook?.Sheets?.[i]?.Hidden?" (숨김)":""}</option>`).join("")}</select></label>
          <div class="bookGrid" tabindex="0" aria-label="엑셀 내용"></div>
          <div class="bookPages"></div>
          <div class="row wrap"><button id="bookClose">닫기</button><button class="primary" id="bookUse">정산서로 가져오기</button></div>`);
        const select=viewer.querySelector("select"),grid=viewer.querySelector(".bookGrid"),pages=viewer.querySelector(".bookPages");
        select.selectedIndex=Math.max(0,book.SheetNames.findIndex((_,i)=>!book.Workbook?.Sheets?.[i]?.Hidden));
        function draw(row=0,col=0){
          const ws=book.Sheets[book.SheetNames[select.selectedIndex]];
          grid.replaceChildren();pages.replaceChildren();
          if(!ws?.["!ref"]){grid.textContent="빈 시트예요.";return}
          const {e}=XLSX.utils.decode_range(ws["!ref"]);
          const last=Math.min(row+99,e.r),right=Math.min(col+29,e.c);
          let html="<table><thead><tr><th></th>";
          for(let c=col;c<=right;c++)html+="<th>"+XLSX.utils.encode_col(c)+"</th>";
          html+="</tr></thead><tbody>";
          const merged=new Map();
          for(const m of ws["!merges"]||[]){
            const top=Math.max(row,m.s.r),left=Math.max(col,m.s.c);
            const bottom=Math.min(last,m.e.r),end=Math.min(right,m.e.c);
            if(top>bottom||left>end)continue;
            for(let r=top;r<=bottom;r++)for(let c=left;c<=end;c++)
              merged.set(r+","+c,r===top&&c===left?{start:m.s,rows:bottom-top+1,cols:end-left+1}:null);
          }
          for(let r=row;r<=last;r++){
            html+="<tr><th>"+(r+1)+"</th>";
            for(let c=col;c<=right;c++){
              const m=merged.get(r+","+c);
              if(m===null)continue;
              const cell=ws[XLSX.utils.encode_cell(m?.start||{r,c})];
              const value=cell?.f&&cell.v==null?"결과 없음":cell?XLSX.utils.format_cell(cell):"";
              html+=`<td class="${cell?.t==="n"?"numeric":""}" colspan="${m?.cols||1}" rowspan="${m?.rows||1}">${esc(value)}</td>`;
            }
            html+="</tr>";
          }
          grid.innerHTML=html+"</tbody></table>";
          grid.scrollTo(0,0);
          function nav(label,r,c){
            const b=document.createElement("button");b.textContent=label;
            b.onclick=()=>draw(r,c);pages.append(b);
          }
          if(row)nav("이전 행",row-100,col);
          pages.append(`${row+1}–${last+1} / ${e.r+1}행`);
          if(last<e.r)nav("다음 행",row+100,col);
          if(col)nav("이전 열",row,col-30);
          if(right<e.c)nav("다음 열",row,col+30);
        }
        select.onchange=()=>draw();
        viewer.querySelector("#bookClose").onclick=()=>viewer.close();
        if(saved){
          const download=document.createElement("a");
          download.textContent="원본 내려받기";download.href=URL.createObjectURL(saved);download.download=saved.name;
          viewer.querySelector("#bookUse").replaceWith(download);
          viewer.addEventListener("close",()=>URL.revokeObjectURL(download.href));
        }else viewer.querySelector("#bookUse").onclick=()=>{viewer.close();loadFile(f)};
        draw();
      }catch{
        status.textContent="엑셀을 열 수 없어요. 파일이 손상됐거나 암호가 걸려 있는지 확인해 주세요.";
      }
    };
    if(saved)input.onchange();else input.click();
  }
  function upload(id = null, screenshot = false) {
    const oldPens=new Set(id?data.filter(r=>r.id===id).map(penOf):[]);
    if(oldPens.size>1&&!confirm("여러 필명의 내역이 함께 교체돼요. 새 파일에 필명 열이 없으면 기존 필명 구분이 사라져요. 계속할까요?"))return;
    replaceId = id;
    dlg.innerHTML = title(id ? "수정본으로 교체" : screenshot ? "캡쳐본 가져오기" : "정산서 가져오기") + `
    <p class=hint id=imageQuality>캡쳐본의 화질에 따라 글자나 금액을 잘못 읽거나 인식하지 못할 수 있어요. 저장 전에 원본과 비교해 주세요.</p>
    <label>${screenshot?"캡쳐본 선택":"엑셀·CSV, 캡쳐본 또는 PDF 선택"}<input id=chooseStatement type=file aria-describedby="imageQuality" accept="${screenshot?".png,.jpg,.jpeg,.webp,.heic,.heif,image/png,image/jpeg,image/webp,image/heic,image/heif":".xlsx,.xls,.csv,.pdf,.jpg,.jpeg,.png,.webp"}" onchange="loadFile(this.files[0])"></label>
    <small>작품 분야와 입금월, 최종 금액을 확인하면 원본도 이 브라우저에 저장돼요.</small><div id=body></div>
    <div id=fileExtras><button id=bookPick>엑셀 미리보기 (.xlsx)</button>
    <details style="margin-top:16px"><summary>추가 설정${screenshot?"":" · 파일 연결"}</summary>
    <label class=checkLine><input type=checkbox id=detailImport>작품·플랫폼별 상세 입력</label>
    ${!screenshot&&!id&&!demo?'<label class=checkLine><input type=checkbox id=autoRecord checked>확인 후 자동 기록</label>':""}
    ${!screenshot&&!id&&!demo&&window.showOpenFilePicker?'<button id=linkFile>엑셀 파일 연결</button><p class=hint>처음 확인한 파일의 변경 사항은 이 페이지가 열린 동안 자동 반영돼요.</p>':""}
    ${penField(id?oldPens.size===1?[...oldPens][0]:"":demo?"":pen||"")}<small>엑셀의 필명 열이 비어 있으면 이 필명을 사용해요.</small><label>가져올 작품 분야<select id=importKind onchange="if(document.querySelector('#preview'))review()">${opts(kinds)}</select></label><button class=plain onclick="template()">연습용 엑셀 받기</button></details></div>`;
    dlg.showModal();
    icons();
    dlg.querySelector("[name=pen]").oninput=()=>{if($("#preview"))review()};
    $("#bookPick").onclick=()=>pickWorkbook();
    $("#detailImport").onchange=()=>{
      if(!file||!$("#body").children.length)return;
      if($("#quickForm [data-user]")&&!confirm("입력한 내용을 지우고 파일을 다시 읽을까요?")){
        $("#detailImport").checked=false;return;
      }
      loadFile(file);
    };
    if(screenshot){
      $("#bookPick").remove();
      $("#fileExtras .plain").remove();
      $("#fileExtras details small").textContent="캡쳐본에 사용할 필명을 선택하거나 입력하세요.";
    }
    if($("#linkFile"))$("#linkFile").onclick=async()=>{
      try{
        const [handle]=await window.showOpenFilePicker({types:[{description:"엑셀·CSV",accept:{"application/vnd.ms-excel":[".xls",".xlsx",".csv"]}}]});
        if(handle&&dlg.open)await loadFile(await handle.getFile(),handle);
      }catch(e){if(e.name!=="AbortError")alert("파일 연결이 어려워요. 아래 파일 선택을 이용해 주세요.")}
    };

  }
  dlg.onclose = () => {
    scanID++;
    if (url) URL.revokeObjectURL(url);
    dlg.innerHTML = "";
    wb = valid = file = null;sheets=[];
  };
  // Detect layouts by labels, never by publisher or author.
  const norm = v => String(v??"").normalize("NFC").trim();
  function workbookFor(f,buf){
    if(!/\.csv$/i.test(f.name))return XLSX.read(buf,{cellDates:true});
    let str;
    try{str=new TextDecoder("utf-8",{fatal:true}).decode(buf)}
    catch{str=new TextDecoder("euc-kr").decode(buf)}
    return XLSX.read(str,{type:"string",raw:true});
  }
  function checkStatement(ok){
    if(!ok)throw Error("상세 내역과 합계, 지급액 또는 필수 항목을 확인해 주세요. 수식이 있다면 엑셀에서 다시 계산한 뒤 저장해 주세요.");
  }
  // Allocate a single withholding total in whole won without losing the remainder.
  function settle(lines,net,gross,tax=gross-net){
    checkStatement(Number.isSafeInteger(net)&&net>=0&&Number.isSafeInteger(gross)&&
      gross>=net&&tax===gross-net&&lines.reduce((a,r)=>a+r.gross,0)===gross);
    let basis=0,used=0;
    for(const r of lines){
      checkStatement(r.t&&r.platform&&Number.isSafeInteger(r.gross)&&r.gross>=0&&Number.isFinite(r.platformAmount));
      basis+=r.gross;
      const due=gross?Math.round(basis/gross*tax):0;
      r.tax=due-used;used=due;r.n=r.gross-r.tax;
      r.statementBank=net;r.allocated=true;
    }
    return lines.filter(r=>r.gross||r.platformAmount);
  }
  // A worksheet per title, with repeated month headings and optional older monthly totals.
  function royaltySheet(a,name,filename){
    const months="JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC".split(" ");
    const heading=v=>norm(v).toUpperCase().match(/^(\d{4})[.년\s/-]+([A-Z]{3}|\d{1,2})월?$/);
    const isHeader=r=>cleanHeader(r[0])==="판매처"&&cleanHeader(r[4])==="작가정산액"&&cleanHeader(r[6])==="최종적립인세";
    if(!a.some(isHeader)||!a.some(r=>heading(r[0])))return null;
    const aliases=[...new Set(a.flat().map(v=>typeof v==="string"&&norm(v).match(/^필명\s*[:：]\s*(.+)$/)?.[1]).filter(Boolean))];
    checkStatement(aliases.length<=1);
    const pen=aliases[0]||filename.match(/^\[([^\]]+)\]/)?.[1]?.trim()||"";
    const blocks=[],seen=new Set();
    let active=null,year="",annual=null,prior=0;
    function add(m,rows,total){
      checkStatement(!seen.has(m)&&Number.isFinite(total));
      seen.add(m);
      const detail=rows.reduce((s,r)=>s+r.n,0);
      blocks.push({m,rows,total,detail,diff:Math.abs(total-detail)>0.001});
    }
    for(const r of a){
      if(!r.some(v=>v!==""))continue;
      const d=heading(r[0]);
      if(d){
        checkStatement(!active);
        const mm=Number(d[2])||months.indexOf(d[2])+1;
        checkStatement(mm>=1&&mm<=12);
        active={m:d[1]+"-"+pad(mm),rows:[],header:false};
      }else if(isHeader(r)){
        checkStatement(active&&!active.header&&cleanHeader(r[1])==="판매량"&&cleanHeader(r[2])==="총매출"&&cleanHeader(r[3])==="판매처정산액"&&cleanHeader(r[5]).startsWith("원천징수"));
        active.header=true;
      }else if(active?.header){
        if(!norm(r[0])||/^(소계|합계|총계)$/.test(norm(r[0]))){
          checkStatement(r[6]!==""&&active.rows.length);
          add(active.m,active.rows,r[6]);active=null;
        }else{
          checkStatement(r.slice(3,7).every(Number.isFinite)&&Math.abs(r[4]-r[5]-r[6])<1.01);
          active.rows.push({platform:platformName(r[0]),platformAmount:r[3],gross:r[4],tax:r[5],n:r[6]});
        }
      }else if(/^\d{4}년$/.test(norm(r[5]))){
        checkStatement(annual===null&&Number.isFinite(r[6]));
        year=norm(r[5]).slice(0,4);annual=r[6];
      }else if(r[5] instanceof Date){
        const m=parseMonth(r[5]);
        checkStatement(m.startsWith(year)&&Number.isSafeInteger(r[6]));
        prior+=r[6];
        add(m,[{platform:"",platformAmount:null,gross:null,tax:null,n:r[6]}],r[6]);
      }else if(r[6]!==""||r[0]!=="")checkStatement(false);
    }
    checkStatement(!active&&blocks.length&&(annual===null||Math.abs(prior-annual)<0.001));
    return {name,pen,blocks,royalty:true,summary:true};
  }
  function royaltyRows(parts,f,settings){
    const rows=[];
    for(const p of parts){
      for(const b of p.blocks){
        let net=0,gross=0,tax=0;
        const start=rows.length;
        for(const r of b.rows){
          if(!r.n&&!r.gross&&!r.tax&&!r.platformAmount)continue;
          const n=Math.round(net+r.n)-Math.round(net);
          const g=r.gross==null?null:Math.round(gross+r.gross)-Math.round(gross);
          const t=r.tax==null?null:Math.round(tax+r.tax)-Math.round(tax);
          net+=r.n;gross+=r.gross||0;tax+=r.tax||0;
          rows.push({t:p.name,pen:p.pen||settings.pen,kind:settings.kind,s:settings.source,
            m:offset(b.m,settings.delay),platform:r.platform,platformAmount:r.platformAmount,
            n,gross:g,tax:t,f:f.name,royaltyMonth:b.m});
        }
        if(b.diff){
          const delta=Math.round(b.total)-Math.round(net);
          if(settings.subtotal&&delta)rows.push({t:p.name,pen:p.pen||settings.pen,kind:settings.kind,s:settings.source,
            m:offset(b.m,settings.delay),platform:"소계 조정",platformAmount:0,n:delta,gross:null,tax:null,f:f.name,royaltyMonth:b.m});
          if(rows[start])rows[start].royaltyNote="판매처 합계 "+won(Math.round(net))+" · 파일 소계 "+won(Math.round(b.total))+" · 차이 "+won(Math.round(net)-Math.round(b.total));
        }
      }
    }
    return rows;
  }
  async function showRoyalties(parts,f,handle,source,delay){
    const body=$("#body"),prefsKey=moneyStore.prefix+"chocomoney.royalty."+norm(f.name);
    let saved;
    try{saved=JSON.parse(localStorage.getItem(prefsKey))}catch{}
    const settings={source,delay,subtotal:false,
      kind:$("#importKind").value,pen:dlg.querySelector("[name=pen]").value.trim()};
    if(saved&&settings.kind===kinds[0])$("#importKind").value=settings.kind=saved.kind;
    const watch=handle?{handle,defaults:settings,stamp:f.lastModified+":"+f.size,months:{},royalty:true}:null;
    const issues=parts.flatMap(p=>p.blocks.filter(b=>b.diff).map(b=>
      `<li>${esc(p.name)} · ${b.m}<br>판매처 합계 ${won(Math.round(b.detail))} / 파일 소계 ${won(Math.round(b.total))}</li>`));
    let warning="";
    if(!demo&&!replaceId&&settings.source&&$("#autoRecord").checked){
      warning=await saveAuto(royaltyRows(parts,f,settings),watch);
      if(!warning)return;
    }
    body.innerHTML=`<div class=importBox><h2>작품별 인세 자동 정리</h2>
      <p class=hint>시트 ${parts.length}개 · 필명 ${esc([...new Set(parts.map(p=>p.pen||"미지정"))].join(", "))}<br>라돌체비타 양식으로 인식했어요. 출판사와 입금 시점을 확인해 주세요. 소수점은 작품별 월 합계를 원 단위로 반올림해요. 월 합계만 있는 내역은 세금과 판매처를 비워 둬요.</p>
      <div class=fields><label>출판사<input id=roySource required placeholder="출판사 이름" value="${esc(settings.source)}"></label>
      <label>실제 입금월<select id=royDelay>${Array.from({length:13},(_,i)=>`<option value="${i}" ${settings.delay===i?"selected":""}>${i?i+"개월 뒤":"표에 적힌 달"}</option>`).join("")}</select></label></div>
      ${issues.length?`<details><summary>판매처 합계와 소계가 다른 곳 ${issues.length}개</summary><ul>${issues.join("")}</ul></details>`:""}
      <label>금액 기준<select id=royBasis><option value="detail">판매처별 최종 적립인세 합산</option><option value="total" ${settings.subtotal?"selected":""}>파일 소계 우선 · 차액은 소계 조정으로 표시</option></select></label>
      <label class=checkLine><input type=checkbox id=royRemember checked>이 기기에서 같은 파일명에 이 설정 기억하기</label></div>
      <div id=preview></div><p id=royWarning class=hint>${esc(warning)}</p>`;
    function update(){
      settings.source=$("#roySource").value.trim();
      settings.delay=+$("#royDelay").value;
      settings.subtotal=$("#royBasis").value==="total";
      settings.pen=dlg.querySelector("[name=pen]").value.trim();
      settings.kind=$("#importKind").value;
      valid=royaltyRows(parts,f,settings);
      const months=valid.map(r=>r.m).sort();
      $("#preview").innerHTML=`<p>${months[0]||""} ~ ${months.at(-1)||""} · ${valid.length}건 · ${won(sum(valid))}</p>
        <button class=primary ${settings.source&&valid.length?"":"disabled"}>전체 기록하기</button>
        <details><summary>처음 100건 확인</summary>${table(valid.slice(0,100))}</details>`;
      $("#preview button").onclick=async()=>{
        if(replaceId||demo)return commit();
        const remember=$("#royRemember").checked;
        const issue=await saveAuto(valid,watch);
        if(issue){$("#royWarning").textContent=issue;return}
        try{
          if(remember)localStorage.setItem(prefsKey,JSON.stringify(settings));
          else localStorage.removeItem(prefsKey);
          window.dispatchEvent(new Event("moneychange"));
        }catch{}
      };
    }
    body.oninput=update;
    $("#importKind").onchange=update;
    dlg.querySelector("[name=pen]").oninput=update;
    update();
  }
  function statementSheet(a,name,filename,sourceHint="",monthHint=""){
    const royalty=royaltySheet(a,name,filename);
    if(royalty)return royalty;
    const h=a.findIndex(r=>r.some(v=>cleanHeader(v)==="플랫폼")&&r.some(v=>/^작가정산(액)?(\(|$)/.test(cleanHeader(v)))&&r.some(v=>/^운영수수료/.test(cleanHeader(v))));
    if(h>=2){
      const header=a[h].map(cleanHeader),p=header.indexOf("플랫폼");
      const end=a.findIndex((r,i)=>i>h&&/^(total|합계|총계)$/i.test(norm(r[p])));
      const payout=a.find(r=>r.some(v=>cleanHeader(v).includes("세후최종지급")));
      checkStatement(end>h&&payout);
      const d=norm(payout[0]).match(/지급일\s*(\d{2,4})[.년/-]\s*(\d{1,2})/);
      const m=d&&+d[2]>=1&&+d[2]<=12?(d[1].length===2?"20":"")+d[1]+"-"+pad(d[2]):"";
      const source=filename.match(/^(.+?)_정산(?:내역|서)/)?.[1]||"";
      const lines=[];let gross=0;
      const cols=header.flatMap((v,j)=>/^작가정산/.test(v)?[j]:[]);
      checkStatement(cols.length&&cols.length===header.filter(v=>v==="정산금액").length);
      for(const j of cols){
        const start=j-2,t=norm(a[h-1][start]),pen=norm(a[h-2][start]);
        checkStatement(header[start]==="정산금액"&&t&&pen&&Number.isSafeInteger(a[end][j]));
        gross+=a[end][j];
        let platformSum=0,authorSum=0;
        for(const row of a.slice(h+1,end)){
          const amount=row[start],share=row[j];
          if(amount===""&&share==="")continue;
          checkStatement(Number.isFinite(amount)&&Number.isSafeInteger(share));
          const platform=platformName(norm(row[p]).replace(/\s*\((전전?월|분기)\)$/,""));
          lines.push({t,pen,platform,gross:share,platformAmount:amount});
          platformSum+=amount;authorSum+=share;
        }
        checkStatement(authorSum===a[end][j]&&platformSum===a[end][start]);
      }
      const net=payout[payout.findIndex(v=>cleanHeader(v).includes("세후최종지급"))+1];
      return {name,m,source,lines:settle(lines,net,gross),summary:true};
    }
    const i=a.findIndex(r=>["작품명","플랫폼","플랫폼원정산액","작가정산액"].every(v=>r.map(cleanHeader).includes(v)));
    if(i>=0&&a.slice(0,i).some(r=>cleanHeader(r[0])==="최종지급액")){
      const header=a[i].map(cleanHeader),get=(r,k)=>r[header.indexOf(k)];
      const total=k=>a.slice(0,i).find(r=>cleanHeader(r[0]).startsWith(k))?.[1];
      const lines=a.slice(i+1).filter(r=>r.some(v=>v!=="")).map(r=>({
        t:norm(get(r,"작품명")),pen:norm(get(r,"필명")),platform:platformName(get(r,"플랫폼")),
        gross:get(r,"작가정산액"),platformAmount:get(r,"플랫폼원정산액")
      }));
      checkStatement(Math.abs(lines.reduce((n,r)=>n+r.platformAmount,0)-total("플랫폼정산액"))<0.001&&Number.isSafeInteger(total("원천징수")));
      const source=norm(a[0][0]).match(/^(.+?)\s+\d{4}년/)?.[1]||"";
      return {name,m:"",source,lines:settle(lines,total("최종지급액"),total("작가정산액"),total("원천징수")),summary:true};
    }
    // Only bypass the mapping screen for unambiguous, row-based paid amounts.
    const header=a[0]?.map(cleanHeader)||[],ix=columns(header);
    if(ix[0]<0||ix[1]<0||(!monthHint&&! /^(입금|실입금|실제입금|지급)(일|월|일자|년월|날짜)$/.test(header[ix[2]]))||
      header.some((v,j)=>v&&!ix.includes(j))||ix[10]>=0)return null;
    const lines=[];
    for(const r of a.slice(1).filter(r=>r.some(v=>v!==""))){
      const get=k=>norm(r[ix[k]]),num=k=>get(k)===""?null:Number(moneyText(get(k)).replaceAll(",",""));
      const m=monthHint||parseMonth(r[ix[2]]),n=num(1),s=sourceHint||get(3),t=get(0);
      if(!m||!s||!t||!/^[-+]?(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(moneyText(get(1)))||/^(총?합계|총계|소계|total)$/i.test(t)||!Number.isSafeInteger(n)||
        [4,5,7,8].some(k=>get(k)&&!Number.isSafeInteger(num(k)))||(get(9)&&!kinds.includes(get(9)))||
        (num(4)!=null&&num(5)!=null&&num(4)-num(5)!==n))return null;
      lines.push({m,s,t,n,pen:get(11),kind:get(9),gross:num(4),tax:num(5),platform:platformName(get(6)),platformAmount:num(7),statementBank:num(8)});
    }
    return lines.length?{name,lines}:null;
  }
  // A payment schedule lists every store. Only the separate royalty sheets contain earnings.
  function scheduledStatement(tables){
    const schedule=tables.find(t=>t.rows.some(r=>r.map(cleanHeader).includes("작가지급일")&&r.map(cleanHeader).includes("사이트명")));
    if(!schedule||tables.length<2)return null;
    const {rows}=schedule;
    const head=rows.findIndex(r=>r.map(cleanHeader).includes("작가지급일"));
    const labels=rows[head].map(cleanHeader),dateCol=labels.indexOf("작가지급일"),siteCol=labels.indexOf("사이트명");
    const dates=rows.slice(head+1).filter(r=>norm(r[siteCol])).map(r=>r[dateCol]);
    const months=new Set(dates.map(parseMonth));
    const m=months.size===1?parseMonth(dates[0]):"";
    const source=labels.find(x=>x.endsWith("입금일"))?.replace(/입금일$/,"")||"";
    const lines=[];
    let gross=0,platformTotal=0;
    for(const t of tables){
      if(t===schedule)continue;
      const i=t.rows.findIndex(r=>["사이트명","작품명","저자명","작가정산액"].every(k=>r.map(cleanHeader).includes(k)));
      checkStatement(i>=0);
      const h=t.rows[i].map(cleanHeader),amount=h.findIndex(x=>x.endsWith("입금액"));
      checkStatement(amount>=0);
      for(const r of t.rows.slice(i+1)){
        const get=k=>r[h.indexOf(k)];
        const share=get("작가정산액"),platformAmount=r[amount];
        if(!share&&!platformAmount)continue;
        checkStatement(Number.isFinite(share)&&share>=0&&Number.isFinite(platformAmount));
        const t=norm(get("작품명")),pen=norm(get("저자명")),platform=platformName(get("사이트명"));
        checkStatement(t&&pen&&platform);
        const rounded=Math.round(gross);
        gross+=share;platformTotal+=platformAmount;
        lines.push({t,pen,platform,platformAmount,gross:Math.round(gross)-rounded});
      }
    }
    const total=rows.find(r=>r.some(v=>cleanHeader(v)==="합계"));
    const col=total?.findIndex(v=>cleanHeader(v)==="합계");
    const final=rows.find(r=>r.some(v=>cleanHeader(v)==="총정산금액"));
    const net=final?.[final.findIndex(v=>cleanHeader(v)==="총정산금액")+1];
    checkStatement(total&&Number.isFinite(net)&&Math.abs(total[col+1]-platformTotal)<0.001&&Math.abs(total[col+2]-gross)<0.001);
    return [{name:"작가 지급일 기준",summary:true,scheduled:true,m,source,
      planned:dates.some(v=>/예정/.test(norm(v))),lines:settle(lines,Math.round(net),Math.round(gross))}];
  }
  function unpack(book,f,sourceHint="",monthHint=""){
    const tables=book.SheetNames.map((name,i)=>book.Workbook?.Sheets?.[i]?.Hidden?null:{
      name,rows:XLSX.utils.sheet_to_json(book.Sheets[name],{header:1,defval:"",range:0,blankrows:true})
    });
    const guide=settlementGuide(tables);
    if(guide)return guide;
    const scheduled=tables.every(Boolean)&&scheduledStatement(tables);
    if(scheduled)return scheduled;
    const parts=tables.map(t=>t&&statementSheet(t.rows,t.name,norm(f.name),sourceHint,monthHint));
    if(parts.some(x=>!x)){
      if(parts.some(x=>x?.summary))throw Error("상세 내역 중 인식하지 못한 시트가 있어요. 시트를 확인해 주세요.");
      return null;
    }
    if(parts.some(p=>p.royalty)&&!parts.every(p=>p.royalty))throw Error("상세 내역 양식이 섞여 있어요. 양식별로 나눠 주세요.");
    return parts;
  }
  let linked=null,undoImport=null;
  const importKey=r=>JSON.stringify([r.m,r.s,penOf(r),r.t,r.platform||"",kindOf(r)]);
  function importNotice(message){
    $("#importNotice")?.remove();
    const el=document.createElement("div");
    el.id="importNotice";el.className="privacy";el.setAttribute("role","status");
    el.innerHTML=`<div>${esc(message)} ${linked?" · 파일 연결 중":""}</div>`;
    const button=(text,click)=>{
      const b=document.createElement("button");b.textContent=text;b.onclick=click;el.append(b);
    };
    if(undoImport)button("되돌리기",()=>{
      if(!unchanged()||data!==undoImport.after)return alert("다른 내역이 변경되어 되돌릴 수 없어요.");
      if(persist(undoImport.before)){linked=undoImport=null;render();importNotice("가져오기 전으로 되돌렸어요.")}
    });
    if(linked)button("연결 해제",()=>{linked=null;importNotice("파일 연결을 해제했어요.")});
    else button("닫기",()=>{el.remove();undoImport=null});
    main.before(el);
  }
  const unchanged=()=>JSON.stringify(data)===(localStorage.getItem(key)||"[]");
  function flatten(parts,f,defaults){
    return parts.flatMap(p=>p.lines.map(r=>({...r,f:f.name,m:r.m||p.m,s:r.s||p.source,kind:defaults.overrideKind||r.guide||!classified(r.kind)?defaults.kind:r.kind,pen:r.pen||defaults.pen})));
  }
  async function saveAuto(incoming,watch=null,background=false,source=file){
    if(!unchanged())return "다른 창에서 기록이 변경됐어요. 새로고침해 주세요.";
    const prior=background?data.filter(r=>r.id===watch.id):[];
    if(background&&JSON.stringify(prior)!==watch.snapshot)return "앱에서 수정한 내역이 있어요.";
    const old=new Set(prior.map(importKey)),next=new Set(incoming.map(importKey));
    if(!incoming.length||incoming.some(r=>!r.m||!r.s)||next.size!==incoming.length)return "입금월·출판사 또는 중복 내역을 확인해 주세요.";
    if([...old].some(k=>!next.has(k)))return "기존 행이 삭제되거나 항목이 바뀌었어요.";
    const keep=background?data.filter(r=>r.id!==watch.id):data;
    const existing=new Map(keep.map(r=>[importKey(r),r]));
    const same=(a,b)=>["n","gross","tax","platformAmount","statementBank"].every(k=>(a[k]??null)===(b[k]??null));
    if(incoming.some(r=>existing.has(importKey(r))&&!same(existing.get(importKey(r)),r)))return "같은 내역의 금액이 달라요. 수정본으로 교체해 주세요.";
    if(watch&&!background){
      const matches=data.filter(r=>next.has(importKey(r)));
      if(matches.length){
        const batch=data.filter(r=>r.id===matches[0].id);
        if(batch.some(r=>!incoming.some(x=>JSON.stringify({...x,id:r.id,original:r.original})===JSON.stringify(r)))||batch.length!==matches.length||matches.some(r=>r.id!==batch[0].id||r.f!==incoming[0].f))
          return "다른 자료와 겹쳐 파일 연결을 할 수 없어요. 일반 파일 선택으로 가져와 주세요.";
        watch.id=batch[0].id;
        watch.snapshot=JSON.stringify(batch);
        const result=await saveAuto(incoming,watch,true);
        if(!result)dlg.close();
        return result;
      }
    }
    const id=watch?.id||makeId();
    const fresh=incoming.filter(r=>!existing.has(importKey(r))).map(r=>({...r,id}));
    const before=data;
    if(fresh.length){
      const original=makeId();
      try{await archive("put",original,source)}
      catch{alert("원본을 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.");return "원본 저장 실패"}
      for(const r of fresh)r.original=original;
      if(data!==before||!unchanged()||(!background&&(!dlg.open||source!==file))||(background&&watch!==linked&&source!==file)||!persist([...keep,...fresh])){
        discardOriginal(original);return "다시 선택해 주세요.";
      }
      if(!prior.length)undoImport={before,after:data};
    }
    if(!fresh.length)undoImport=null;
    if(watch){watch.id=id;watch.snapshot=JSON.stringify(fresh);linked=watch}
    if(!background){
      dlg.close();demo=false;tab=1;month=find="";
      if(scoped()&&incoming.some(r=>!matchesPen(r)))pen=null;
    }
    render();
    const skipped=incoming.length-fresh.length;
    importNotice(`${fresh.length}건 · ${won(sum(fresh))} ${background?"동기화":"자동 기록"}${skipped?" · 기존 "+skipped+"건 제외":""}${incoming[0].allocated?" · 원천징수 합계는 세전 금액 비율로 배분했어요.":""}`);
    if(incoming[0].royaltyMonth){
      const notes=incoming.filter(r=>r.royaltyNote);
      const first=incoming[0];
      $("#importNotice").insertAdjacentHTML("beforeend",`<div style="width:100%">${esc(first.s)} · 판매월 ${first.royaltyMonth} → 입금월 ${first.m} · 작품별 월 합계 반올림
       ${notes.length?`<details><summary>판매처 합계와 파일 소계 차이 ${notes.length}곳</summary>${notes.map(r=>`<p>${esc(r.t)} · 판매월 ${r.royaltyMonth}<br>${esc(r.royaltyNote)}</p>`).join("")}</details>`:""}</div>`);
    }
    return "";
  }
  async function showStatement(parts,f,handle,source,monthHint){
    const defaults={kind:$("#importKind").value,overrideKind:$("#importKind").dataset.override==="yes",pen:dlg.querySelector("[name=pen]").value.trim()};
    const watch=handle?{handle,source,monthHint,defaults,stamp:f.lastModified+":"+f.size,months:{}}:null;
    const incoming=()=>flatten(parts,f,defaults);
    let reason="";
    if(!replaceId&&!demo&&$("#autoRecord").checked&&!/연습용/.test(f.name)&&parts.every(p=>!p.summary||p.m&&p.source)){
      reason=await saveAuto(incoming(),watch);
      if(!reason)return;
    }
    const body=$("#body");
    body.innerHTML=`<div class=importBox><h2>정산서 자동 정리</h2><p class=hint>${esc(reason||"입금월과 출판사를 확인해 주세요.")}</p>
      ${parts[0].lines[0]?.guide?guideView(parts[0].lines[0].guide):parts.some(p=>p.summary)?"<small>요약표는 합산에서 제외했어요. 원천징수 합계는 세전 작가 정산액에 비례해 나눴어요. 지급 예정액은 실제 입금 여부를 확인하세요.</small>":""}
      ${parts.map((p,i)=>p.summary?`<div class=sheetCard><b>${esc(p.name)} · ${p.lines.length}건 · ${won(sum(p.lines))}</b><div class=fields>
      <label>출판사<input required value="${esc(p.source)}" data-source="${i}"></label><label>실제 입금월<input type=month required value="${esc(p.m)}" data-month="${i}"></label></div></div>`:"").join("")}</div><div id=preview></div>`;
    function refresh(){
      defaults.kind=$("#importKind").value;defaults.pen=dlg.querySelector("[name=pen]").value.trim();
      valid=incoming();
      const ready=valid.length&&valid.every(r=>r.s&&/^\d{4}-\d\d$/.test(r.m));
      $("#preview").innerHTML=`<p>${valid.length}건 · ${won(sum(valid))}</p>${table(valid.slice(0,100))}<button class=primary ${ready?"":"disabled"}>기록하기</button><p class=hint id=reviewReason></p>`;
      $("#preview button").onclick=async()=>{
        if(replaceId||demo)return commit();
        if(watch)for(const p of parts)watch.months[p.name]={m:p.m,source:p.source};
        const issue=await saveAuto(valid,watch);
        if(issue)$("#reviewReason").textContent=issue;
      };
    }
    body.oninput=e=>{
      const {source,month}=e.target.dataset;
      if(source!=null)parts[source].source=e.target.value.trim();
      if(month!=null)parts[month].m=e.target.value;
      refresh();
    };
    $("#importKind").onchange=refresh;dlg.querySelector("[name=pen]").oninput=refresh;
    refresh();
  }
  let polling=false;
  setInterval(async()=>{
    const w=linked;
    if(!w||polling||dlg.open||demo||document.hidden)return;
    polling=true;
    try{
      const f=await w.handle.getFile(),stamp=f.lastModified+":"+f.size;
      if(stamp===w.stamp)return;
      const buf=await f.arrayBuffer();
      if(w!==linked||dlg.open||demo)return;
      const parts=unpack(workbookFor(f,buf),f,w.source,w.monthHint);
      if(!parts)throw Error("양식이 바뀌었어요.");
      if(w.source)for(const p of parts)if(p.summary)p.source=w.source;
      if(w.monthHint)for(const p of parts)if(!p.m||p.scheduled)p.m=w.monthHint;
      for(const p of parts)if(w.months[p.name])Object.assign(p,w.months[p.name]);
      if(!!parts[0].royalty!==!!w.royalty)throw Error("양식이 바뀌었어요.");
      const issue=await saveAuto(w.royalty?royaltyRows(parts,f,w.defaults):flatten(parts,f,w.defaults),w,true,f);
      if(issue)throw Error(issue);
      w.stamp=stamp;
    }catch(e){
      if(linked===w){linked=null;importNotice("연결 중단 · "+e.message+" 파일을 다시 선택해 주세요.")}
    }finally{polling=false}
  },4000);
  function confirmSpreadsheet(f,handle){
    const parts=unpack(wb,f);
    const royalty=parts?.[0]?.royalty;
    const schedule=parts?.[0]?.scheduled?parts[0]:null;
    const sources=new Set(parts?.flatMap(p=>p.summary?[p.source]:p.lines.map(r=>r.s)).filter(Boolean));
    let missing=parts?parts.some(p=>p.summary&&!p.m&&!p.royalty):false;
    if(!parts){
      const tables=wb.SheetNames.map(n=>XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,defval:"",range:0}));
      const dates=new Set();
      let paid=false,wide=false;
      for(const a of tables){
        const i=a.slice(0,100).findIndex(r=>columns(r)[0]>=0);
        if(i<0)continue;
        const ix=columns(a[i]);
        wide ||= a[i].some(monthLabel);
        for(const r of a.slice(i+1)){
          if(!norm(r[ix[0]]))continue;
          if(ix[3]>=0&&norm(r[ix[3]]))sources.add(norm(r[ix[3]]));
          const m=parseMonth(r[ix[2]]);
          if(m){
            dates.add(m);
            paid ||= /^(실제|실)?(입금|지급)/.test(cleanHeader(a[i][ix[2]]));
          }
        }
      }
      missing=!paid&&!wide&&dates.size<2;
    }
    const multi=sources.size>1;
    const publisher=royalty?"라돌체비타":sources.size===1?[...sources][0]:"";
    const body=$("#body");
    body.innerHTML=`<form id=confirmBook>
      <small>${esc(f.name)}</small>
      <label>출판사 이름<input id=publisherName required placeholder="출판사 이름을 입력하세요" value="${esc(multi?"파일에 적힌 출판사별로 정리":publisher)}" ${multi?"readonly":""}></label>
      ${missing?`<label>입금월인가요? <small>(판매월이 아니라 입금월입니다)</small><input required type=month id=depositMonth></label>`:""}
      ${royalty?`<p class=hint id=paymentRule>판매월 다음 달을 입금월로 기록해요.</p><label id=delayChoice hidden>입금월인가요? <small>(판매월이 아니라 입금월입니다)</small><select id=paymentDelay><option value="">입금 시점 선택</option>${Array.from({length:13},(_,i)=>`<option value="${i}">${i?i+"개월 뒤":"표에 적힌 달"}</option>`).join("")}</select></label>`:""}
      ${schedule?.m?`<label>입금월 · 작가 지급일 기준<input required type=month id=depositMonth value="${esc(schedule.m)}"></label>
      <small>${schedule.planned?"지급 예정월이에요. 실제 입금월이 다르면 수정해 주세요.":"정산서의 작가 지급일에서 읽었어요."} · ${schedule.lines.length}건 · 세후 ${won(sum(schedule.lines))}</small>`:""}
      ${guideView(schedule?.lines[0]?.guide)}
      ${!missing&&!royalty&&!schedule?'<p class=hint>실제 입금일 기준으로 기록해 주세요.</p>':""}
      <button class=primary type=submit>확인</button>
    </form>`;
    const field=$("#publisherName");
    const lines=parts?.flatMap(p=>p.lines||[])||[];
    const detected=new Set(lines.map(kindOf));
    const typed=lines.length>0&&lines.every(r=>classified(r.kind)&&!r.guide);
    const suggested=detected.size===1&&classified(kindOf(lines[0]||{}))?kindOf(lines[0]):previousKind();
    field.parentElement.insertAdjacentHTML("beforebegin",typed&&detected.size>1?
      `<p class=hint>작품 분야 · ${[...detected].join(" / ")}<br>엑셀에 적힌 분야별로 저장해요.</p>`:
      `<label>작품 분야 · 필수<select required id=confirmKind>${categoryOptions(suggested,true)}</select></label>
       ${!typed&&lines.some(r=>classified(r.kind)&&!r.guide)?"<small>분야가 비어 있는 행에 적용해요.</small>":""}`);
    function sync(){
      field.setCustomValidity(field.value.trim()?"":"출판사 이름을 입력하세요.");
      if(royalty){
        const known=field.value.trim()==="라돌체비타";
        $("#delayChoice").hidden=known;
        $("#paymentRule").hidden=!known;
        $("#paymentDelay").required=!known;
      }
    }
    field.oninput=sync;sync();
    $("#confirmBook").onsubmit=e=>{
      e.preventDefault();
      const choice=$("#confirmKind")?.value;
      $("#importKind").value=choice||kinds[0];
      $("#importKind").dataset.override=typed&&choice&&choice!==suggested?"yes":"no";
      const source=multi?"":field.value.trim(),date=$("#depositMonth")?.value||"";
      const parsed=parts||unpack(wb,f,source,date);
      if(parsed?.some(p=>p.summary)&&parsed.some(p=>!p.summary)){
        body.innerHTML="<p class=hint>다른 양식이 섞여 있어요. 양식별로 나눠서 가져와 주세요.</p>";return;
      }
      if(!parsed){
        if(handle)alert("이 양식은 파일 연결을 지원하지 않아요. 열을 확인해 주세요.");
        sheet(source,date);return;
      }
      const monthOverride=schedule?.m===date?"":date;
      if(royalty){
        showRoyalties(parsed,f,handle,source,source==="라돌체비타"?1:+$("#paymentDelay").value);
        return;
      }
      for(const p of parsed){
        if(source)p.source=source;
        if((p.scheduled||!p.m)&&date)p.m=date;
        for(const r of p.lines)if(source&&r.s)r.s=source;
      }
      if(parsed.some(p=>p.summary)||!replaceId&&!demo&&$("#autoRecord").checked)
        showStatement(parsed,f,handle,source,monthOverride);
      else sheet(source,date);
    };
  }
  async function loadFile(f,handle=null) {
    if (!f) return;
    $("#importKind").onchange=()=>{if($("#preview"))review()};
    dlg.querySelector("[name=pen]").oninput=()=>{if($("#preview"))review()};
    file = f;
    $("#importKind").parentElement.hidden=isSheet(f);
    $("#importKind").dataset.override="no";
    const quick=!handle&&!$("#detailImport").checked&&(!replaceId||data.filter(r=>r.id===replaceId).every(r=>r.quick));
    $("#fileExtras details").open=false;
    scanID++;
    let body = $("#body");body.oninput=body.onchange=null;valid=[];sheets=[];
    body.innerHTML = "<p class=hint>읽는 중…</p>";
    try {
      if (/\.(pdf|png|webp|heic|heif|jpe?g)$/i.test(f.name)) {
        if (url) URL.revokeObjectURL(url);
        $("#fileExtras details").open=false;
        url = URL.createObjectURL(f.slice(0, f.size, /\.pdf$/i.test(f.name) ? "application/pdf" : "image/" + f.name.split(".").pop().toLowerCase().replace("jpg", "jpeg")));
        body.innerHTML = (/\.pdf$/i.test(f.name) ? `<iframe title="정산서" src="${url}" width="100%" height="300"></iframe><a href="${url}" target=_blank rel=noopener>PDF 새 창에서 보기</a>` : `<div class=scroll><a href="${url}" target=_blank rel=noopener><img style="width:100%" src="${url}"></a></div>`) + `<p class=hint>실제 입금월과 금액을 확인하세요. 차감 전 발생액을 입력하세요. 이미 차감된 금액이라면 차감액을 또 적지 마세요.</p><div class=fields><label>정산월 (입금 기준)<input type=month id=fm value="${current}"></label><label>정산처<input id=fs placeholder="출판사명"></label></div><div id=lines></div><button class=plain onclick="line()">＋ 작품 추가</button><div id=preview></div>`;
        if(quick){
          const original=body.firstElementChild;
          body.replaceChildren(original);
          const box=document.createElement("div");body.append(box);
          quickForm(box,[],f);
          if(!/\.pdf$/i.test(f.name)){
            const el=document.createElement("p");el.className="hint";box.before(el);
            scan(f,el,true);
          }
          return;
        }
        line();
        if (!/\.pdf$/i.test(f.name)) {
          let el = document.createElement("div");
          el.className = "hint";
          el.id = "ocr";
          $("#body .hint").before(el);
          scan(f, el);
        }
        return;
      }
      let buf = await f.arrayBuffer();
      if (file !== f || !body.isConnected) return;
      wb=workbookFor(f,buf);
      if(quick){
        const groups=compactSheet(wb,f,true);
        quickForm(body,groups,f);
        if(!groups.length)body.insertAdjacentHTML("afterbegin",'<p class=hint>작품 분야와 출판사, 입금월, 최종 금액을 입력해 주세요. 원본도 함께 보관해요.</p>');
        return;
      }
      confirmSpreadsheet(f,handle);
    } catch(e) {
      if(e.message.startsWith("상세 내역")){body.innerHTML='<p class=hint>'+esc(e.message)+'</p>';return}
      body.innerHTML = "<p class=hint>파일을 읽지 못했어요. 암호를 풀거나 XLSX, CSV로 다시 저장해 주세요.</p>";
    }
  }
  let sheets=[],skipSaved=true;
  const cleanHeader=x=>String(x??"").replace(/\s|\(원\)|\[원\]/g,"");
  const moneyText=x=>String(x??"").replace(/[₩원\s]/g,"").replace(/^\((.+)\)$/,"-$1");
  const fields=[
    ["t","작품명",/^(작품(명|제목|이름)?|도서명|책제목|제목|타이틀|title)$/i],
    ["n","작가 정산액",/^(실수령(액|금액)?|실지급(액|금액)|세후(금액|정산액)|실입금액|수령액|정산금액|정산액|작가정산액|지급액|금액|인세|수입|수익|입금액|입금금액|원고료|정산금|수입금액|지급금액|amount)$/i],
    ["m","입금일 / 월",/^(입금|지급|정산)(월|년월|일|일자|날짜)|^(기간|년월|연월|일자|날짜|월|date)$/i],
    ["s","출판사 / 정산처",/^(정산처|출판사|에이전시|유통사|출판사명칭|출판사\/정산처|출판|계약사|거래처|입금처|지급처|회사|업체|CP|publisher)(명|이름)?$/i],
    ["gross","세전 지급액",/^(세전지급액|세전금액|공제전금액|세전|세전정산액)$/],
    ["tax","원천징수 합계",/^(원천징수(액|세액|합계)?|3[.]3%(공제액)?|공제액\(3[.]3%\)|세금|원천세)$/],
    ["platform","플랫폼",/^(플랫폼(명|이름)?|서비스명|판매처|서점명|유통채널|platform)$/i],
    ["platformAmount","플랫폼 정산액",/^플랫폼(별)?(정산)?(금액|액|합계)/],
    ["statementBank","출판사 월 입금액",/^(출판사|월)(월)?(실제|실)?입금(액|금액|합계)|^입금합계/],
    ["kind","작품 분야",/^(작품)?(종류|유형|분야|구분|장르)$/],
    ["year","연도",/^(입금|정산)?(연도|년도|년)$/],
    ["pen","필명",/^(필명|penname)$/i]
  ];
  function monthLabel(x){
    if(x instanceof Date)return parseMonth(x);
    const label=cleanHeader(x);
    const m=label.match(/^(?:((?:19|20)\d\d)[년./_-]?)?(0?[1-9]|1[012])월(?:수입|정산액|정산|금액)?$/);
    if(m)return (m[1]?m[1]+"-":"")+pad(m[2]);
    return /^(19|20)\d{2}[./-]?(0?[1-9]|1[012])$/.test(label)?parseMonth(label):"";
  }
  function yearIn(s){return String(s).match(/(?:^|\D)((?:19|20)\d{2})(?!\d)/)?.[1]||""}
  function columns(header){
    let h=header.map(cleanHeader),ix=fields.map(f=>h.findIndex(c=>f[2].test(c)));
    let paid=h.findIndex(c=>/^(출판사)?(실제|실)?입금(일자|일|월|날짜)/.test(c));
    if(paid>=0)ix[2]=paid;
    const net=h.findIndex(c=>/^(실지급액|실수령액|세후금액|실입금액)$/.test(c));
    if(net>=0)ix[1]=net;
    if(ix[1]<0&&ix[7]>=0){ix[1]=ix[7];ix[7]=-1}
    return ix;
  }
  function analyse(sh){
    const h=sh.rows[sh.head-1]||[];
    sh.ix=columns(h);
    sh.months=h.map((x,i)=>[i,monthLabel(x)]).filter(x=>x[1]);
    sh.wide=sh.months.length>0&&(sh.ix[1]<0||sh.months.length>1&&sh.ix[2]<0);
    sh.year=yearIn(sh.name)||yearIn(sh.rows.slice(0,sh.head-1).flat().join(" "));
    const month=monthLabel(sh.name);
    sh.date=month.length===7?month:month&&sh.year?sh.year+"-"+month:"";
    sh.short=month.length===2?month:"";
  }
  function sheet(sourceHint="",monthHint=""){
    skipSaved=true;
    sheets=wb.SheetNames.map((name,i)=>{
      const ws=wb.Sheets[name];
      const rows=XLSX.utils.sheet_to_json(ws,{header:1,defval:"",range:0,blankrows:true});
      for(const {s,e} of ws["!merges"]||[]){
        if(s.c!==e.c||s.r>=rows.length)continue;
        const value=rows[s.r]?.[s.c];
        if(!value)continue;
        for(let r=s.r+1;r<=Math.min(e.r,rows.length-1);r++)if(rows[r]?.some(c=>c!==""))rows[r][s.c]=value;
      }
      let best=-1,head=1;
      rows.slice(0,100).forEach((row,j)=>{
        const ix=columns(row);
        const score=(ix[0]>=0?10:0)+(ix[1]>=0||row.some(monthLabel)?5:0)+ix.filter(n=>n>=0).length;
        if(score>best){best=score;head=j+1}
      });
      const sh={name,rows,head,commonTitle:"",source:"",hidden:!!wb.Workbook?.Sheets?.[i]?.Hidden};
      analyse(sh);
      if(sourceHint){sh.source=sourceHint;sh.ix[3]=-1}
      if(monthHint&&!sh.wide){sh.date=monthHint;sh.ix[2]=-1}
      sh.on=!sh.hidden&&sh.ix[0]>=0&&(sh.wide||sh.ix[1]>=0)&&!/(요약|집계|합계|총계|통계|summary)/i.test(name);
      return sh;
    });
    if(!sheets.some(sh=>sh.on))(sheets.find(sh=>!sh.hidden)||sheets[0]).on=true;
    $("#body").innerHTML=`<div class=importBox><h2>기존 엑셀 불러오기</h2><p>저장할 시트를 선택하고 자동으로 찾은 열을 확인하세요. 1월~12월이 가로로 적힌 표도 월별로 나눠요.</p>
    <div class=fields><label>공통 연도<input id=sharedYear inputmode=numeric placeholder="예) 2025" maxlength=4 value="${yearIn(file.name)}"></label><label>공통 출판사<input id=sharedSource placeholder="예) 봄날출판사"></label></div>
    <div id=sheetCards></div><label class=checkLine><input type=checkbox id=skipSaved checked>이미 저장한 같은 내역 건너뛰기</label>
    <small>입금월·분야·작품명·출판사·플랫폼·금액을 비교해요. 금액을 고친 파일은 ‘수정본으로 교체’를 이용하세요.</small></div><div id=preview></div>`;
    $("#sheetCards").innerHTML=sheets.map((sh,i)=>`<div class=sheetCard><label class=checkLine><input type=checkbox data-sheet="${i}" ${sh.on?"checked":""}>${esc(sh.name)}${sh.hidden?" (숨김)":""}</label><div id="config${i}"></div></div>`).join("");
    sheets.forEach((sh,i)=>mapping(i));
    $("#body").onchange=e=>{
      let el=e.target,d=el.dataset;
      if(d.sheet!=null){sheets[d.sheet].on=el.checked;mapping(+d.sheet)}
      if(d.index!=null){
        const sh=sheets[d.index];
        if(d.col!=null)sh.ix[d.col]=+el.value;
        else if(d.key==="head"){sh.head=Math.min(sh.rows.length||1,Math.max(1,Math.floor(+el.value)));analyse(sh)}
        else sh[d.key]=d.key==="wide"?el.value==="wide":el.value;
        if(d.col!=null||["wide","head"].includes(d.key))mapping(+d.index,true);
      }
      if(el.id==="skipSaved")skipSaved=el.checked;
      review();
    };
    $("#body").oninput=e=>{
      const el=e.target,d=el.dataset;
      if(["year","date","source","commonTitle"].includes(d.key))sheets[d.index][d.key]=el.value;
      if(el.matches("#sharedYear,#sharedSource,input[data-key=commonTitle],input[data-key=year],input[data-key=source],input[data-key=date]"))review();
    };
    review();
  }
  function mapping(i,open=false){
    const sh=sheets[i],box=$("#config"+i);
    if(!sh.on){box.innerHTML="";return}
    const h=sh.rows[sh.head-1]||[],attrs='data-index="'+i+'"';
    
    box.innerHTML=`<small id="status${i}"></small><details ${open||sh.ix[0]<0||(!sh.wide&&sh.ix[1]<0)||sheets.length===1?"open":""}><summary>열 확인 및 변경</summary>
    <div class=fields><label>열 제목이 있는 행<input type=number min=1 ${attrs} data-key=head value="${sh.head}"></label>
    <label>표 형식<select ${attrs} data-key=wide><option value=rows>한 줄에 한 건</option><option value=wide ${sh.wide?"selected":""}>월별 금액이 가로로</option></select></label>
    ${fields.map(([k,l],j)=>sh.wide&&[1,2,4,5,7,8].includes(j)?"":`<label>${l}<select ${attrs} data-col="${j}" id="c${k}_${i}"><option value=-1>${j===1?"열 선택":j===0||j===2||j===3?"직접 입력":"사용 안 함"}</option>${h.map((c,n)=>`<option value="${n}" ${sh.ix[j]===n?"selected":""}>${XLSX.utils.encode_col(n)} · ${esc(c instanceof Date?parseMonth(c):c)}</option>`).join("")}</select></label>`).join("")}
    ${sh.ix[0]<0?`<label>이 시트의 작품명<input ${attrs} data-key=commonTitle placeholder="작품명 입력" value="${esc(sh.commonTitle)}"></label>`:""}
    ${sh.ix[3]<0?`<label>이 시트의 출판사<input ${attrs} data-key=source placeholder="공통 출판사 사용" value="${esc(sh.source)}"></label>`:""}
    ${!sh.wide&&sh.ix[2]<0?`<label>입금월<input type=month ${attrs} data-key=date value="${sh.date}"></label>`:""}
    ${sh.ix[10]<0?`<label>이 시트의 연도<input ${attrs} data-key=year maxlength=4 inputmode=numeric value="${sh.year}" placeholder="공통 연도 사용"></label>`:""}</div>
    <small>${sh.wide?"월별 작가 정산액 열만 가져와요. 빈칸은 건너뜁니다.":"배분과 차감이 반영된 작가 금액을 선택하세요. 세금은 다시 빼지 않아요."}</small></details>`;
  }
  function spreadsheetRows(){
    const list=[],errors=[];
    for(const [i,sh] of sheets.entries()){
      if(!sh.on)continue;
      const start=list.length,ix=sh.ix,header=sh.rows[sh.head-1]||[],used=ix.filter((n,j)=>n>=0&&(!sh.wide||![1,2,4,5,7,8].includes(j)));
      const year=sh.year||$("#sharedYear").value.trim(),source=sh.source.trim()||$("#sharedSource").value.trim();
      let note="";
      if(ix[0]<0&&!sh.commonTitle.trim()||!sh.wide&&ix[1]<0)note="작품명과 정산액 열을 선택하세요.";
      else if(sh.wide&&!sh.months.length)note="1월, 2월 또는 2025-01 형식의 월 제목이 필요해요.";
      else if(new Set(used).size!==used.length||sh.wide&&sh.months.some(([j])=>used.includes(j)))note="서로 다른 열을 선택하세요.";
      else if(ix[3]<0&&!source)note="출판사를 입력하세요.";
      else if(!sh.wide&&ix[2]<0&&!sh.date&&!sh.short)note="입금월을 선택하세요.";
      if(!note)sh.rows.slice(sh.head).forEach((row,j)=>{
        if(!row.some(c=>c!==""))return;
        const get=k=>ix[k]<0?"":row[ix[k]]??"";
        const title=ix[0]<0?sh.commonTitle.trim():get(0),pub=ix[3]<0?source:get(3);
        if([title,pub,get(6),row[0]].some(v=>/^(총합계|합계|총계|소계|합산|total|합계금액)$/i.test(cleanHeader(v))))return;
        const y=yearIn(get(10))||year;
        const monthOf=v=>{
          const m=String(v).trim().match(/^(0?[1-9]|1[012])월?$/);
          return m?(/^\d{4}$/.test(y)?y+"-"+pad(m[1]):""):parseMonth(v);
        };
        const kind=$("#importKind").dataset.override!=="yes"&&classified(get(9))?get(9):$("#importKind").value;
        const details={kind,pen:String(get(11)).trim(),...Object.fromEntries(keys.map(k=>[k,0]))};
        const origin=sh.name+" "+(j+sh.head+1)+"행";
        if(sh.wide){
          for(const [col,month] of sh.months){
            const val=row[col];if(val==null||String(val).trim()==="")continue;
            list.push([title,val,monthOf(month),pub,details,null,null,get(6),null,null,origin+" "+XLSX.utils.encode_col(col)+"열",i]);
          }
          return;
        }
        let amount=get(1);
        if(header[5]==="발생액"&&keys.every((k,j)=>header[6+j]===labels[k])&&ix[1]===3){
          amount=row[5];
          keys.forEach((k,j)=>details[k]=Number(row[6+j]));
          Object.assign(details,{sales:row[13],rate:row[14],method:methods.includes(row[15])?row[15]:"",remaining:row[16]});
        }
        const optional=k=>{
          const v=moneyText(get(k)).replaceAll(",","");
          if(!v)return null;
          if(!(k===7?Number.isFinite(+v):Number.isSafeInteger(+v))){amount="";return null}
          return +v;
        };
        const extras=[4,5,7,8].map(optional);
        list.push([title,amount,monthOf(ix[2]<0?sh.date||sh.short:get(2)),pub,details,...extras.slice(0,2),get(6),...extras.slice(2),origin,i]);
      });
      if(!note&&start===list.length)note="가져올 데이터가 없어요.";
      if(note)errors.push(sh.name+" · "+note);
      $("#status"+i).textContent=note||((sh.wide?"월별 가로표":"내역표")+" · "+(list.length-start)+"건 검토 · 제목 "+sh.head+"행");
    }
    return {list,errors};
  }
  function line(batch=false) {
    $("#lines").insertAdjacentHTML("beforeend", `<div class="entry photoRow"><div class=fields>
    <label>작품명<input class=photoValue placeholder="작품명"></label>
    <label>발생액 (원)<input class=photoValue placeholder="예) 120,000"></label>
    <label>플랫폼 (선택)<input class=photoValue placeholder="플랫폼명"></label></div>
    <button class="plain danger" onclick="this.parentNode.remove();review()">삭제</button><details><summary>이월금 · MG · 선인세 입력</summary><div class=fields>${extra({})}</div></details></div>`);
    if(!batch)review();
    return $("#lines").lastElementChild;
  }
  dlg.oninput = e => {
    const x=e.target;
    if(x.matches("#fm,#fs,.entry input")){
      x.dataset.changed=1;
      if(x.classList.contains("uncertain")){
        x.classList.remove("uncertain");
        x.previousElementSibling?.remove();
      }
      review();
    }
  };
  function parseMonth(x) {
    if(typeof x==="number" && x>=30000 && x<=80000){const d=XLSX.SSF.parse_date_code(x);return d.y+"-"+pad(d.m)}
    if (x instanceof Date) return x.getFullYear() + "-" + pad(x.getMonth() + 1);
    let m = String(x??"").trim().match(/^(\d{4})[.\s년\/-]*(\d{1,2})/);
    return m && +m[2] > 0 && +m[2] < 13 ? m[1] + "-" + pad(m[2]) : "";
  }
  function review() {
    let lines = $("#lines"), list = [], bad = 0;
    if(lines){
      list=[...lines.children].map(el=>{
        const [title,amount,platform]=el.querySelectorAll(".photoValue");
        return [title.value,amount.value,$("#fm").value,$("#fs").value,readExtra(el),null,null,platform.value];
      });
      if($("#photoStatus")){
        const n=dlg.querySelectorAll(".uncertain").length;
        $("#photoStatus").textContent=(n?"노란색 "+n+"칸은 인식이 불확실해요. ":"")+"원본과 비교해 주세요. 표시가 없어도 틀릴 수 있어요.";
      }
    }
    const issues=[],badRows=[],counts=new Map();
    if(!lines){
      if(!$("#sheetCards"))return;
      const result=spreadsheetRows();
      list=result.list;issues.push(...result.errors);
    }
    valid = [];
    const sig=r=>JSON.stringify([penOf(r),r.m,kindOf(r),r.t,r.s,r.platform||"",r.n]);
    const existing=new Map();
    for(const r of data)if(r.id!==replaceId)existing.set(sig(r),(existing.get(sig(r))||0)+1);
    let repeats=0;
    for (let [title2, amt, date, source, details, gross, tax, platform, platformAmount, statementBank, origin, sheetNumber] of list) {
      let t = String(title2 ?? "").trim(), s = String(source ?? "").trim(), m = parseMonth(date), v = String(amt ?? "").replace(/[₩원\s]/g, "").replace(/^\((.+)\)$/, "-$1"), n = Number(v.replaceAll(",", ""));
      if (!t || !s || !m || /^(총합계|합계|총계|소계|합산|total)$/i.test(t.replace(/\s/g, "")) || !/^[-+]?(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.0+)?$/.test(v) || !Number.isSafeInteger(n)) {
        bad++;
        if(origin)badRows.push(origin+" · "+(!m?"입금월 또는 연도 확인":!t?"작품명 확인":!s?"출판사 확인":"금액 확인"));
        continue;
      }
      let row = { m, t, s, n, gross, tax, platform:platformName(platform),platformAmount,statementBank, f: file.name, kind: $("#importKind").value };
      if (details) {
        Object.assign(row, details);
        row.n += delta(row);
        if (!checked(row)) {
          bad++;
          continue;
        }
      }
      row.pen ||= dlg.querySelector("[name=pen]").value.trim();
      if(!Number.isSafeInteger(row.n)){bad++;continue}
      if(!lines){
        const id=sig(row),left=existing.get(id)||0;
        if(left){existing.set(id,left-1);repeats++;if(skipSaved)continue}
        counts.set(sheetNumber,(counts.get(sheetNumber)||0)+1);
      }
      valid.push(row);
    }
    let old = data.filter((r) => r.id === replaceId);
    if(!lines){
      sheets.forEach((sh,i)=>{if(sh.on&&counts.has(i))$("#status"+i).textContent+=" · 저장 대상 "+counts.get(i)+"건"});
      if(issues.length){$("#preview").innerHTML='<p class=hint>'+issues.map(esc).join("<br>")+"</p>";valid=[];return}
      if(!sheets.some(sh=>sh.on)){$("#preview").textContent="시트를 선택하세요.";return}
    }
    const info=(repeats?`<p class=hint>이미 저장한 내역 ${repeats}건 · ${skipSaved?"건너뜀":"포함"}</p>`:"")+(badRows.length?`<details open><summary>제외 항목 확인</summary>${badRows.slice(0,30).map(esc).join("<br>")}</details>`:"");
    $("#preview").innerHTML = info+(replaceId ? `<p class=hint>기존 ${esc(old[0].f)} \xB7 ${old.length}건 ${won(sum(old))}<br>수정 후 ${won(sum(valid))} \xB7 차액 ${won(sum(valid) - sum(old))}</p>` : "") + `<p class=hint><strong>입금 기준 월 · ${[...new Set(valid.map(r=>r.m))].sort().join(", ")||"미선택"}</strong><br>${valid.length}건 \xB7 자동 이월 적용 전 합계 ${won(sum(valid))}${bad ? `<br>제외 ${bad}행 \xB7 합계 행, 빈 항목, 월 또는 원 단위 정수 형식을 확인하세요.` : ""}</p>${valid.length ? table(valid.slice(0,100))+(valid.length>100?"<small>처음 100건만 표시해요. 합계와 저장은 전체 기준이에요.</small>":"") : ""}<button class="primary right" style="margin-top:16px" ${!valid.length || lines && bad ? "disabled" : ""} onclick="commit()">${lines&&!replaceId?"확인":valid.length+"건 "+(replaceId?"교체":"저장")}</button>`;
  }
  async function commit() {
    if(!valid?.length||$("#preview button.primary")?.disabled)return;
    if($("#preview details")&&!confirm("제외된 행을 빼고 미리보기 내역만 저장할까요?"))return;
    let keep = data.filter((r) => r.id !== replaceId), old = data.filter((r) => r.id === replaceId), id = replaceId || makeId();
    if (replaceId && !confirm("기존 파일 전체 " + old.length + "건 (" + [...new Set(old.map((r) => r.m + " " + r.s))].join(", ") + ")을 새 자료 " + valid.length + "건으로 교체할까요? 기존에 직접 수정한 내용도 바뀝니다.")) return;
    let sig = (r) => JSON.stringify([penOf(r),r.m, kindOf(r), r.t, r.s, r.platform||"", r.n]), seen = new Set(keep.map(sig)), dups = 0;
    for (let r of valid) {
      if (seen.has(sig(r))) dups++;
      seen.add(sig(r));
    }
    if (dups && !confirm("정산월, 작품명, 정산처, 금액이 같은 내역이 " + dups + "건 있어요. 중복을 포함해 모두 저장할까요?")) return;
    const original=makeId(),before=data,source=file,checkedRows=valid;
    try{await archive("put",original,source)}catch{return alert("원본을 저장하지 못했어요. 브라우저 저장 공간을 확인해 주세요.")}
    if(data!==before||!unchanged()||file!==source||valid!==checkedRows||!dlg.open||!persist([...keep,...valid.map(r=>({...r,id,original}))])){
      discardOriginal(original);return;
    }
    {
      dlg.close();
      if(scoped()&&valid.some(r=>!matchesPen(r)))pen=null;
      demo = false;
      month = find = "";
      tab = 1;
      render();
    }
  }
  Object.assign(window, { manageNotes, editNoteGroup:i=>editNotes(data.filter(r=>r.id===data[i].id&&matchesPen(r))), editRow, upload, loadFile, sheet, mapping, line, review, commit, search, template: () => write(sample.filter((r) => r.m === current).slice(0, 4), "연습용 정산서"), saveFile: () => write(filtered, "정산 내역"), mode: (x) => {
    demo = x; pen=null;
    month = find = "";
    render();
  }, page: (x, retain) => {
    tab = x;
    find = "";
    if (!retain) month = "";
    render();
    window.scrollTo(0, 0);
  }, changeMonth: (x) => {
    month = x;
    render();
  }, removeRow: (i) => {
    if (confirm((data[i].quick?data[i].s:data[i].t) + " 정산 내역 한 건을 삭제할까요?"+(data[i].original&&data.filter(r=>r.original===data[i].original).length===1?" 이 내역의 원본도 삭제돼요.":"")) && persist(data.filter((_, j) => j !== i))) render();
  } });
  render();
})();
/*! Bundled license information:

lucide/dist/esm/defaultAttributes.mjs:
lucide/dist/esm/createElement.mjs:
lucide/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide/dist/esm/replaceElement.mjs:
lucide/dist/esm/icons/book-open-check.mjs:
lucide/dist/esm/icons/calculator.mjs:
lucide/dist/esm/icons/camera.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/download.mjs:
lucide/dist/esm/icons/file-spreadsheet.mjs:
lucide/dist/esm/icons/layout-dashboard.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/receipt-text.mjs:
lucide/dist/esm/icons/trash.mjs:
lucide/dist/esm/icons/upload.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.93.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/

(() => {
  const key = "chocomoney.sampleHint.v1";
  const sample = document.querySelector('[data-mode="sample"]');
  if (!sample || localStorage.getItem(key)) return;
  const hint = document.createElement("div");
  hint.className = "sampleHint";
  hint.innerHTML = `<div class="sampleBubble">
    <button type="button" id="sampleTip"><span aria-hidden="true">✦</span> 예시로 먼저 둘러보세요</button>
    <button type="button" aria-label="예시 안내 닫기">×</button>
  </div>`;
  document.querySelector("header").append(hint);
  sample.setAttribute("aria-describedby","sampleTip");
  sample.classList.add("samplePulse");
  const align = () => {
    const target = sample.getBoundingClientRect();
    hint.style.setProperty("--tip", (hint.getBoundingClientRect().right - target.right + target.width / 2) + "px");
  };
  const observer = new ResizeObserver(align);
  observer.observe(sample);
  observer.observe(hint);
  align();
  function close() {
    observer.disconnect();
    hint.remove();
    sample.removeAttribute("aria-describedby");
    sample.classList.remove("samplePulse");
    document.removeEventListener("click", close);
    document.removeEventListener("keydown", escape);
  }
  function escape(e) { if (e.key === "Escape") close(); }
  hint.querySelector("#sampleTip").onclick = () => { sample.click(); sample.focus(); };
  document.addEventListener("click", close);
  document.addEventListener("keydown", escape);
  try { localStorage.setItem(key,"1"); } catch {}
})();
