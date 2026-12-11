import{r as m,j as u}from"./index-nXg3ugL7.js";import{restFetch as d,serverInfo as P}from"./sync-vGDSR-aN.js";import{N as A,bx as D,a0 as F,e as K,F as B,L as T,D as k,a as U}from"./store-B8oTMMUM.js";import{u as G}from"./common-XE4MiJso.js";const W="petal-planner-files",E="images";let S=null;function J(){return S||(S=new Promise((e,t)=>{const n=indexedDB.open(W,1);n.onupgradeneeded=()=>n.result.createObjectStore(E),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error)})),S}function j(e,t){return J().then(n=>new Promise((s,o)=>{const a=n.transaction(E,e),c=t(a.objectStore(E));a.oncomplete=()=>s(c&&c.result),a.onerror=()=>o(a.error)}))}const ue=(e,t)=>j("readwrite",n=>n.put(t,e)),pe=e=>j("readonly",t=>t.get(e)),de=e=>(q.delete(e),j("readwrite",t=>t.delete(e))),me=e=>`${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`,q=new Map,H=5*60*1e3,V=60*1e3;let N=0,g=null,p={list:[],noTable:!1,noLogin:!1,at:0,error:null};const O=new Set,b=e=>{p={...p,...e},O.forEach(t=>t(p))},y=encodeURIComponent;async function x({force:e}={}){return g||(!e&&Date.now()-N<V?null:(N=Date.now(),g=(async()=>{try{const t=await d("comm_inbox?select=id,src,at,sender,subject,body,nfiles,st&st=eq.new&order=at.desc&limit=50");return b({list:t||[],noTable:!1,noLogin:!1,at:Date.now(),error:null}),(t==null?void 0:t.length)||0}catch(t){return b({list:[],noTable:!!t.noTable,noLogin:!!t.noLogin,error:t.noTable||t.noLogin?null:t.message}),null}finally{g=null}})(),g))}function fe(){m.useEffect(()=>{const e=setTimeout(()=>x(),4e3),t=setInterval(()=>document.visibilityState!=="hidden"&&x(),H),n=()=>document.visibilityState!=="hidden"&&x();return document.addEventListener("visibilitychange",n),window.addEventListener("focus",n),()=>{clearTimeout(e),clearInterval(t),document.removeEventListener("visibilitychange",n),window.removeEventListener("focus",n)}},[])}function ge(){const[e,t]=m.useState(p);return m.useEffect(()=>(O.add(t),t(p),()=>O.delete(t)),[]),e}const Y=e=>b({list:p.list.filter(t=>t.id!==e)});function v(e=""){const t=String(e).match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);if(t)return{name:t[1].trim(),email:t[2].trim()};const n=String(e).match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/);return{name:"",email:n?n[0]:""}}function C(e){const t=String((e==null?void 0:e.body)||"").replace(/\r/g,"").split(`
`),n=[];for(const s of t)if(!/^\s*>/.test(s)){if(/^\s*(On .+wrote:|20\d\d.+(작성|님이 씀|wrote)[:：]?\s*$|-{2,}\s*(Original Message|원본 메일|원래 메일)\s*-{2,})/i.test(s))break;n.push(s)}return n.join(`
`).replace(/\n{3,}/g,`

`).trim()}function he(e){const t=C(e),n=String((e==null?void 0:e.subject)||"").trim(),s=z(n),o=s?[`타입: ${s.type}`,`닉네임: ${s.nick}`,s.count?`장수: ${s.count}`:""].filter(Boolean).join(`
`):n;return o&&!t.startsWith(o)?`${o}

${t}`.trim():t}function z(e=""){const t=String(e).match(/\[\s*([^\]\/]+?)\s*\/\s*([^\]\/]+?)\s*\/\s*([^\]]+?)\s*\]/);if(!t)return D(e);const n=t[3].match(/\d+/);return{type:t[1],nick:t[2],count:n?Number(n[0]):0}}const X=/입금|송금|이체|보냈(습니다|어요)|보내\s*드렸/;function be(e,t=[]){const n=v(e==null?void 0:e.sender).email.toLowerCase();if(!n)return null;const s=t.filter(i=>i&&!i.deleted&&String(i.email||"").trim().toLowerCase()===n);if(!s.length)return null;const o=C(e);if((o.match(/^[^:：\n]{1,30}[:：][ \t]*\S/gm)||[]).length>=3)return null;const a=(i,r)=>(r.createdAt||0)-(i.createdAt||0),c=s.filter(i=>!A(i)&&!i.trade).sort(a);return{c:c[0]||[...s].sort(a)[0],deposit:!!c.length&&X.test(o),many:c.length>1}}const Q=/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g,$=e=>[...new Set((String(e||"").match(Q)||[]).map(t=>t.toLowerCase()))];function ye(e,t){const n=$(t);if(!n.length)return null;const s=v(e==null?void 0:e.sender).email.toLowerCase(),o=$(C(e)).filter(c=>c!==s);if(s&&n.includes(s))return{ok:!0,by:"from",email:s};const a=o.find(c=>n.includes(c));return a?{ok:!0,by:"recv",email:a}:{ok:!1,from:s,recv:o}}function _e(e){const{name:t,email:n}=v(e==null?void 0:e.sender);return{platform:"메일",email:n,nick:t&&!t.includes("@")?t:""}}const Z=async e=>{const n=await(await fetch(`data:${e.type||"image/jpeg"};base64,${e.data}`)).blob();return new File([n],e.name||"mail.jpg",{type:e.type||n.type||"image/jpeg"})};async function we(e){if(!(e!=null&&e.nfiles))return[];const t=await d(`comm_inbox_files?select=n,name,type,data&mail_id=eq.${y(e.id)}&order=n.asc`),n=[];for(const s of t||[])s.data&&/^image\//.test(s.type||"image/")&&n.push(await Z(s).catch(()=>null));return n.filter(Boolean)}async function I(e,t,n){Y(e.id),await d(`comm_inbox?id=eq.${y(e.id)}`,{method:"PATCH",body:{st:t,...n?{comm_id:n}:{}},prefer:"return=minimal"}),await d(`comm_inbox_files?mail_id=eq.${y(e.id)}`,{method:"DELETE",prefer:"return=minimal"}).catch(()=>{})}const Se=(e,t)=>I(e,"done",t),xe=e=>I(e,"skip");async function ke(e){await d(`comm_inbox?id=eq.${y(e.id)}`,{method:"PATCH",body:{st:"new"},prefer:"return=minimal"}),b({list:[e,...p.list.filter(t=>t.id!==e.id)].sort((t,n)=>n.at-t.at)})}async function ee(){var s;const e=await d("comm_inbox_keys?select=token");if((s=e==null?void 0:e[0])!=null&&s.token)return e[0].token;const t=new Uint8Array(24);crypto.getRandomValues(t);const n=Array.from(t,o=>o.toString(16).padStart(2,"0")).join("");return await d("comm_inbox_keys",{method:"POST",body:{token:n},prefer:"return=minimal"}),n}function te({url:e,key:t,token:n}){return`// 기록 · 메일 커미션 받은함 — 이 글 전체를 붙여 넣고, 위에서 'setup' 을 골라 ▶ 실행을 한 번 눌러 주세요.
// 그다음부터는 10분마다 저절로 커미션 메일을 기록 앱으로 보내요. (끄려면 'stop' 을 골라 ▶ 실행)

const GIROK_URL = '${e}';
const GIROK_KEY = '${t}';
const GIROK_TOKEN = '${n}';

// 커미션 메일로 보는 것 (하나라도 맞으면). 지메일 '커미션' 라벨을 붙인 메일도 보내요
//  1) 제목이 [타입명 / 신청자 닉네임 / 인수 or 장수] 양식
//  2) 본문에 내 신청 양식 칸이 있음 (FORM_WORDS)
//  3) 제목에 SUBJECT_WORDS 가 있음
const FORM_WORDS = ['입금자명', '완성본을 받을 이메일'];
const SUBJECT_WORDS = ['커미션', 'commission'];
// 이 말이 보낸 사람에 있으면 건너뛰어요 (광고·자동 메일)
const SKIP_FROM = ['noreply', 'no-reply', 'mailer-daemon', 'newsletter', 'notification'];
// 이 말이 제목에 있으면 건너뛰어요 (학교·인증 메일 등)
const SKIP_SUBJECT = ['수강신청', '인증번호', '(광고)', '[광고]', '뉴스레터'];
const MAX_FILE = 8 * 1024 * 1024; // 사진 한 장 8MB까지

function setup() {
  stop();
  ScriptApp.newTrigger('check').timeBased().everyMinutes(10).create();
  check();
  Logger.log('준비 끝! 이제 10분마다 확인해요.');
}

function isCommMail(subject, body) {
  if (/\\[[^\\]\\/]+\\/[^\\]\\/]+\\/[^\\]]+\\]/.test(subject)) return true;
  const head = String(body || '').slice(0, 6000);
  if (FORM_WORDS.some(function (w) { return head.indexOf(w) >= 0; })) return true;
  const low = String(subject || '').toLowerCase();
  return SUBJECT_WORDS.some(function (w) { return low.indexOf(w.toLowerCase()) >= 0; });
}

function stop() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
}

function check() {
  const props = PropertiesService.getScriptProperties();
  const sent = JSON.parse(props.getProperty('sent') || '[]');
  const seen = {};
  sent.forEach(function (id) { seen[id] = 1; });
  const me = Session.getActiveUser().getEmail().toLowerCase();
  const threads = GmailApp.search('newer_than:3d -in:sent -in:chats -in:spam -in:trash -category:promotions -category:social', 0, 40)
    .concat(GmailApp.search('label:커미션 newer_than:3d', 0, 20));
  let count = 0;
  threads.forEach(function (th) {
    const labeled = th.getLabels().some(function (l) { return l.getName() === '커미션'; });
    th.getMessages().forEach(function (m) {
      const id = m.getId();
      if (seen[id]) return;
      const from = m.getFrom();
      if (me && from.toLowerCase().indexOf(me) >= 0) return;
      if (SKIP_FROM.some(function (w) { return from.toLowerCase().indexOf(w) >= 0; })) return;
      const subject = m.getSubject() || '';
      const body = m.getPlainBody() || '';
      if (!labeled && SKIP_SUBJECT.some(function (w) { return subject.indexOf(w) >= 0; })) return;
      if (!labeled && !isCommMail(subject, body)) return;
      const pics = m.getAttachments({ includeInlineImages: true }).filter(function (a) {
        return /^image\\//.test(a.getContentType()) && a.getSize() <= MAX_FILE;
      }).slice(0, 10);
      const ok = call('comm_inbox_add', { p_token: GIROK_TOKEN, p_id: id, p_at: m.getDate().getTime(), p_sender: from, p_subject: subject, p_body: body.slice(0, 30000), p_nfiles: pics.length, p_src: 'mail' });
      if (ok === null) return; // 서버에 못 닿음 → 다음에 다시
      pics.forEach(function (a, n) {
        call('comm_inbox_file', { p_token: GIROK_TOKEN, p_id: id, p_n: n, p_name: a.getName(), p_type: a.getContentType(), p_data: Utilities.base64Encode(a.getBytes()) });
      });
      seen[id] = 1;
      sent.push(id);
      count++;
    });
  });
  props.setProperty('sent', JSON.stringify(sent.slice(-400)));
  Logger.log('보낸 메일 ' + count + '통');
}

function call(fn, payload) {
  const r = UrlFetchApp.fetch(GIROK_URL.replace(/\\/+$/, '') + '/rest/v1/rpc/' + fn, {
    method: 'post',
    contentType: 'application/json',
    headers: { apikey: GIROK_KEY },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true,
  });
  if (r.getResponseCode() >= 300) {
    Logger.log(fn + ' 실패 ' + r.getResponseCode() + ' ' + r.getContentText().slice(0, 300));
    return null;
  }
  return r.getContentText();
}
`}async function Ee(){const{url:e,key:t}=P(),n=await ee();return te({url:e.replace(/\/+$/,""),key:t,token:n})}const Oe=()=>{var e;return typeof window<"u"&&!!((e=window.planner)!=null&&e.commCanvas)},ne=e=>{const t=new Date(e||Date.now());return`${String(t.getMonth()+1).padStart(2,"0")}${String(t.getDate()).padStart(2,"0")}`},L=e=>String(e||"").split(/[\\/]/).pop(),R=e=>L(e).replace(/\.[^.]+$/,""),se=e=>String(e||"").slice(0,Math.max(String(e||"").lastIndexOf("\\"),String(e||"").lastIndexOf("/"))),oe=e=>(Array.isArray(e)?e:e?[{path:e}]:[]).filter(t=>t&&(typeof t=="string"||t.path)).map(t=>typeof t=="string"?{path:t}:t).map(t=>({path:t.path,name:String(t.name||"").trim()||R(t.path)}));function je(e,t,n={}){const s=F(e),o=s?K(e):[e],a=[],c=[];return o.forEach((l,i)=>{const r=B(l,t);if(!r)return;const f=oe(n[r.id]);if(!f.length){c.includes(r.name)||c.push(r.name);return}const h=[e.nick||"의뢰",r.name,ne(e.createdAt)].join("_")+(s?`_${T(i)}`:"");a.some(w=>w.name===h)||a.push({name:h,type:r.name,part:s?T(i):"",choices:f})}),{jobs:a,missing:c}}function re(e,t=0){const n=e.choices[t];return n?{template:n.path,name:e.choices.length>1?`${e.name}_${n.name}`:e.name}:null}const M=(e,t,n=[])=>{const s=new Set((k().commissions||[]).map(c=>c.id)),o=Object.fromEntries(Object.entries(k().settings.commCanvasPaths||{}).filter(([c])=>s.has(c))),a=[...new Set([...o[e]||[],...t])].filter(c=>!n.includes(c));U.setSettings({commCanvasPaths:{...o,[e]:a}})};async function ve(e,t,n=[],s=[]){const o=k().settings||{},a={opened:[],created:0,missing:s,errors:[]};for(const[c,l]of t.entries()){const i=re(l,n[c]??0);if(!i)continue;const r=await window.planner.commOpenWork({...i,dir:o.commWorkDir||""});r!=null&&r.path&&!r.error?(a.opened.push(r.path),r.created&&(a.created+=1)):a.errors.push((r==null?void 0:r.error)==="no-template"?`견본 파일을 못 찾았어요 (${L(i.template)})`:(r==null?void 0:r.error)||"열지 못했어요")}return a.opened.length&&M(e.id,a.opened),a}async function Ce(e,t){const n={opened:[],gone:[],errors:[]};for(const s of t){const o=await window.planner.commOpenWork({template:s,dir:se(s),name:R(s)});o!=null&&o.path&&!o.error?n.opened.push(o.path):(o==null?void 0:o.error)==="no-template"?n.gone.push(s):n.errors.push((o==null?void 0:o.error)||"열지 못했어요")}return n.gone.length&&M(e.id,[],n.gone),n}let _=null;function Le(e,t){return _?_(e,t):Promise.resolve(t.map(()=>0))}function Te(){const[e,t]=m.useState(null);m.useEffect(()=>(_=(l,i)=>new Promise(r=>t({c:l,jobs:i,picks:i.map(()=>0),done:r})),()=>{_=null}),[]);const n=l=>{e==null||e.done(l),t(null)},s=e&&e.jobs.length===1?e.jobs[0]:null;if(m.useEffect(()=>{if(!e)return;const l=i=>{const r=Number(i.key);s&&r>=1&&r<=s.choices.length&&n([r-1])};return window.addEventListener("keydown",l),()=>window.removeEventListener("keydown",l)}),G(()=>n(null),!!e),!e)return null;const{c:o,jobs:a,picks:c}=e;return u.jsx("div",{className:"cxp-back",onMouseDown:l=>{l.target===l.currentTarget&&n(null)},children:u.jsxs("div",{className:"cxp",role:"dialog","aria-label":"열 파일 고르기",children:[u.jsxs("div",{className:"cxp__hd",children:[u.jsx("b",{children:"어떤 파일로 시작할까요?"}),u.jsxs("span",{className:"cxp__sub",children:[o.nick||"의뢰",s?` · ${s.type}`:""]})]}),s?u.jsx("div",{className:"cxp__opts",children:s.choices.map((l,i)=>u.jsxs("button",{type:"button",className:"cxp__opt",onClick:()=>n([i]),autoFocus:i===0,children:[u.jsx("span",{className:"cxp__key",children:i+1}),u.jsx("span",{className:"cxp__name",children:l.name}),u.jsx("span",{className:"cxp__file",title:l.path,children:L(l.path)})]},l.path))}):a.map((l,i)=>u.jsxs("div",{className:"cxp__part",children:[u.jsxs("span",{className:"cxp__ptitle",children:[l.part?`${l.part} · `:"",l.type]}),u.jsx("div",{className:"cxp__chips",role:"radiogroup","aria-label":`${l.type} 파일`,children:l.choices.map((r,f)=>u.jsx("button",{type:"button",role:"radio","aria-checked":c[i]===f,title:r.path,onClick:()=>t({...e,picks:c.map((h,w)=>w===i?f:h)}),children:r.name},r.path))})]},l.name)),u.jsxs("div",{className:"cxp__ft",children:[u.jsx("button",{type:"button",className:"cxp__ghost",onClick:()=>n(a.map(()=>-1)),children:"파일 없이 시작"}),u.jsx("button",{type:"button",className:"cxp__ghost",onClick:()=>n(null),children:"취소"}),!s&&u.jsx("button",{type:"button",className:"cxp__go",onClick:()=>n(c),children:"시작"})]})]})})}export{me as A,Te as C,C as a,he as b,ye as c,v as d,Se as e,ke as f,Ee as g,_e as h,we as i,pe as j,fe as k,$ as l,be as m,de as n,ue as o,x as p,Oe as q,je as r,xe as s,Le as t,ge as u,Ce as v,ve as w,oe as x,R as y,L as z};
