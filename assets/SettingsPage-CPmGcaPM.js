import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Switch-CovzxHn9.js";import{A as n,B as r,Bt as i,E as a,Er as o,Ft as s,G as c,Ht as l,It as u,L as d,Lt as f,O as p,Ot as m,R as h,Rt as g,Ut as _,V as ee,Vt as v,Wt as y,Xr as b,Yr as x,Zr as S,_r as C,ca as w,ci as T,ct as te,et as ne,fi as E,gi as D,hi as O,ia as k,it as A,k as j,kt as M,li as N,lt as re,nt as ie,oa as P,ot as ae,pi as F,rt as I,sa as L,st as oe,t as R,tt as se,ut as ce,zt as z}from"./index-DPMVPhwz.js";var B=e(w(),1),V=F(),le=k.input`
  accent-color: ${e=>e.theme.color.accent};
  cursor: pointer;
  display: block;
  margin: 0;
  min-height: 2.75rem;
  width: 100%;

  &:focus-visible {
    border-radius: ${e=>e.theme.radius.sm};
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,ue=k.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function de({seconds:e,onCommit:t}){let n=(0,B.useRef)(null),[r,i]=(0,B.useState)(null),a=r??e;return(0,B.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(le,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,V.jsxs)(ue,{"aria-hidden":`true`,children:[(0,V.jsxs)(`span`,{children:[3,` s`]}),(0,V.jsxs)(`strong`,{children:[a,` s`]}),(0,V.jsxs)(`span`,{children:[15,` s`]})]})]})}var H=k(h)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,U=k.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,fe=k.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,pe=k.input`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  flex: 1;
  font-family: ${e=>e.theme.font.body};
  font-size: 0.9rem;
  min-width: 10rem;
  padding: 0.5rem 0.65rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,W=k.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,me=36e5,he=[[1,1,`1 hour`],[4,2,`4 hours`],[12,6,`12 hours`],[24,12,`1 day`],[168,24,`1 week`]],G=e=>Number.isFinite(e)?Math.max(0,e):0,ge=e=>Math.max(G(e.purge?.count),G(e.achievements?.counters?.purges)),K=e=>Math.max(G(e.intro?.capacity),G(e.intro?.foundryResetCaps?.capacity)),_e=e=>e===!0||G(e)>0,ve=e=>Object.fromEntries(Object.entries(e.daily?.results??{}).flatMap(([e,t])=>Object.entries(t??{}).filter(([,e])=>e?.won===!0).map(([t])=>[e+`/`+t,!0]))),ye=e=>Object.fromEntries(Object.entries(e.hackathon?.problems??{}).filter(([,e])=>G(e?.bestPoints)>0).map(([e,t])=>[e,t.bestPoints])),be=e=>({factoryUnlocked:!!e?.intro?.mainGameUnlocked,streamBits:G(e?.intro?.bits),streamCapacity:K(e??{}),diskSteps:G(e?.intro?.unlockedDiskSteps),factoryBits:G(e?.resources?.base),purgePoints:G(e?.purge?.points),purges:ge(e??{}),reboots:G(e?.era?.count),kernels:G(e?.eons?.balance),achievements:Object.values(e?.achievements?.earned??{}).filter(_e).length,challenges:Object.values(e?.challenges?.completed??{}).filter(_e).length,sprints:Object.keys(ve(e??{})).length,problems:Object.keys(ye(e??{})).length}),xe=(e,t,n=Date.now(),r=null)=>{let i=(Array.isArray(e)?e:[]).filter(e=>e&&typeof e.key==`string`&&typeof e.version==`string`&&Number.isInteger(e.schemaVersion)&&e.schemaVersion>0&&e.schemaVersion<=t&&Number.isFinite(Date.parse(e.savedAt))),a=(r?.settled?he.filter(([e])=>e<168):he).map(([e,t,r])=>{let a=n-e*me;return{id:e,label:r,copy:i.filter(n=>n.key.startsWith(e+`-`)&&Date.parse(n.savedAt)<=a&&Date.parse(n.savedAt)>a-2*t*me).sort((e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt))[0]??null}});for(let[e,t]of[[`previous-device`,`Previous device copy`],[`previous-cloud`,`Previous iCloud copy`]]){let n=i.find(t=>t.key===e);n&&a.push({id:e,label:t,copy:n})}return a},Se=k.section`
  display: grid;
  gap: .55rem;
  min-width: 0;

  p, ul, h3, h4 { margin: 0; overflow-wrap: anywhere; }
  form { align-items: end; display: flex; flex-wrap: wrap; gap: .45rem; }
  form label { display: grid; flex: 1 1 10rem; gap: .2rem; }
  form input { background: transparent; border: 1px solid ${e=>e.theme.color.border};
    border-radius: .5rem; color: ${e=>e.theme.color.text}; font: inherit; min-height: 44px; min-width: 0; padding-inline: .5rem; }
  form button { flex: 0 1 auto; width: auto; }
  ul { display: grid; gap: .2rem; list-style: none; padding: 0; }
  small { color: ${e=>e.theme.color.textMuted}; display: block; }
`,q=k(U)`
  flex-wrap: nowrap;
  gap: .75rem;
  min-height: 44px;
`,J=k.button`
  background: transparent;
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: .5rem;
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  font: inherit;
  min-height: 44px;
  min-width: 44px;
  overflow-wrap: anywhere;
  padding: .35rem .6rem;
  text-align: start;
  width: 100%;
  &:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
  &:disabled { opacity: .6; cursor: default; }
`,Ce=k.dl`
  display: grid;
  gap: .3rem;
  margin: 0;
  > div { display: flex; flex-wrap: wrap; gap: .2rem .8rem; justify-content: space-between; }
  dd { margin: 0; }
`,Y=e=>Object.assign(Error(e),{code:e}),we=(e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt),Te=e=>e&&typeof e.id==`string`&&typeof e.name==`string`&&typeof e.version==`string`&&Number.isFinite(Date.parse(e.savedAt)),Ee=e=>Number.isFinite(Date.parse(e))?new Date(e).toLocaleString():null,De=e=>{let t=Math.max(0,Math.round((Date.now()-Date.parse(e))/6e4));if(t<1)return`Just now`;let n=t>=1440?[Math.floor(t/1440),`day`]:t>=60?[Math.floor(t/60),`hour`]:[t,`minute`];return new Intl.RelativeTimeFormat(void 0,{numeric:`auto`}).format(-n[0],n[1])},Oe=e=>`${e.id}:${e.snapshotKey??`latest`}:${e.version}`,X=({savedAt:e})=>(0,V.jsxs)(`small`,{children:[De(e),` · `,(0,V.jsx)(`time`,{dateTime:e,children:Ee(e)})]}),ke=({state:e})=>{let t=be(e),n=[[t.factoryUnlocked?`Factory balance`:`Data Stream balance`,S(t.factoryUnlocked?t.factoryBits:t.streamBits)],[`Stream capacity`,S(t.streamCapacity)],[`Achievements`,t.achievements],...t.factoryUnlocked?[[`Purges`,t.purges],[`Purge Points`,x(t.purgePoints)],[`Challenges cleared`,t.challenges]]:[],...t.reboots?[[`Reboots`,t.reboots]]:[],...t.sprints?[[`Sprints won`,t.sprints]]:[],...t.problems?[[`Problems scored`,t.problems]]:[]];return(0,V.jsx)(Ce,{children:n.map(([e,t])=>(0,V.jsxs)(`div`,{children:[(0,V.jsx)(`dt`,{children:e}),(0,V.jsx)(`dd`,{children:t})]},e))})};function Ae({backend:e,game:t,slotId:n,sync:r}){let i=(0,B.useId)(),a=(0,B.useId)(),o=(0,B.useId)(),[s,c]=(0,B.useState)(!1),[l,u]=(0,B.useState)(!1),[f,p]=(0,B.useState)(null),[m,h]=(0,B.useState)(null),[g,_]=(0,B.useState)(r.deviceName),ee=e=>{e.preventDefault(),M(async e=>{if(!await r.renameDevice(g))throw Y(`storage_error`);e()&&h(`Device name saved.`)})},[v,y]=(0,B.useState)(null),[b,x]=(0,B.useState)(null),[S,C]=(0,B.useState)(null),[w,T]=(0,B.useState)(()=>re(n)),[ne,E]=(0,B.useState)(!1),D=(0,B.useRef)(0),O=(0,B.useRef)(!1),k=(0,B.useRef)(null),j=t.savesMeta?.slots?.find(e=>e.id===n)?.name??`Game ${Number(n)+1}`;(0,B.useEffect)(()=>()=>{D.current+=1},[]);let M=async e=>{if(O.current)return;O.current=!0;let t=++D.current,r=()=>D.current===t&&te()===n;u(!0),p(null),h(null);try{await e(r)}catch(e){if(!r())return;p(A(e?.code??`server_error`)),[`backup_changed`,`account_changed`,`save_changed`].includes(e?.code)&&(x(null),y(null),C(null))}finally{O.current=!1,D.current===t&&u(!1)}},N=()=>M(async t=>{x(null),C(null),y(null),c(!0);let r=await e.deviceList({slotId:n});if(t()){if(typeof r?.accountToken!=`string`||!Array.isArray(r.entries))throw Y(`invalid_backup`);y({...r,entries:r.entries.filter(Te).sort(we)})}}),ie=async t=>{if(t.id===`local-prior`){let e=re(n);if(e?.savedAt!==t.savedAt||e?.payload!==t.payload)throw Y(`save_changed`);return e.payload}if(t.schemaVersion>3)throw Y(`incompatible_backup`);let r=await e.deviceRead({slotId:n,accountToken:t.accountToken,sourceId:t.id,version:t.version,...t.snapshotKey?{snapshotKey:t.snapshotKey}:{}});if(typeof r?.payload!=`string`)throw Y(`invalid_backup`);return r.payload},P=e=>M(async t=>{x(null);let n={...e,accountToken:v?.accountToken},r=await ie(n);if(!t())return;let i=ce(r);if(!i.ok)throw Y(i.reason);x({...n,state:i.state})}),ae=t=>M(async r=>{x(null),C(null);let i=v?.accountToken,a=await e.deviceHistory({slotId:n,accountToken:i,sourceId:t.id});if(!r())return;let o=xe((Array.isArray(a?.entries)?a.entries:[]).filter(Te).map(e=>({...e,key:e.snapshotKey})),3);C({id:t.id,name:t.name,options:o})}),F=()=>M(async e=>{let i=b;if(!i)return;let a=t.prepareICloudRestore();if(!a)throw Y(`save_changed`);let o=await ie(i);if(!e())return;let s=a(o,!0);if(!s?.ok)throw Y(s?.reason??`storage_error`);T(re(n)),x(null),h(`Replaced progress in ${j}. The previous local save is in Snapshots.`),k.current?.isConnected&&k.current.focus(),r.afterCopy(i.id===v?.localId&&!i.snapshotKey?{accountToken:i.accountToken,version:i.version}:null)}),L=()=>{O.current||x(null)},oe=e=>(0,V.jsx)(`li`,{children:(0,V.jsxs)(`section`,{"aria-label":e.name,children:[(0,V.jsx)(`h4`,{children:e.name}),(0,V.jsxs)(J,{"aria-label":`Review latest backup: ${e.name}`,disabled:l,onClick:()=>P(e),children:[`Latest backup `,(0,V.jsx)(X,{savedAt:e.savedAt})]}),(0,V.jsxs)(J,{disabled:l,onClick:()=>ae(e),children:[`View timed snapshots: `,e.name]}),S?.id===e.id&&(0,V.jsxs)(`section`,{"aria-label":`Timed snapshots: ${S.name}`,children:[(0,V.jsx)(`h4`,{children:`Timed snapshots`}),(0,V.jsx)(`ul`,{children:S.options.map(({id:e,label:t,copy:n})=>(0,V.jsx)(`li`,{children:(0,V.jsxs)(J,{disabled:l||!n,onClick:()=>P({...n,name:S.name}),children:[t,` `,n?(0,V.jsx)(X,{savedAt:n.savedAt}):(0,V.jsx)(`small`,{children:`No saved snapshot`})]})},e))})]})]})},Oe(e)),R=v?.entries??[];return(0,V.jsxs)(Se,{"aria-label":`iCloud Backup`,children:[(0,V.jsx)(q,{children:(0,V.jsxs)(`div`,{children:[(0,V.jsx)(`p`,{id:i,children:`iCloud Backup`}),(0,V.jsx)(W,{id:a,children:r.busy?`Checking iCloud…`:I(r.status)}),Ee(r.savedAt)?(0,V.jsxs)(`small`,{children:[`Last backup: `,Ee(r.savedAt)]}):null]})}),r.status===`backup_changed`&&(0,V.jsxs)(J,{disabled:l||r.busy,onClick:()=>E(!0),children:[`Back up this progress instead `,(0,V.jsx)(`small`,{children:`Replaces this device’s latest iCloud backup. Other devices don’t change.`})]}),(0,V.jsxs)(J,{ref:k,"aria-expanded":s,"aria-controls":o,disabled:l,onClick:()=>{s?(c(!1),x(null),C(null),p(null)):N()},children:[`Snapshots `,(0,V.jsx)(`small`,{children:`Restore a save from another device, or review this device’s backups.`})]}),s&&(0,V.jsxs)(`section`,{id:o,"aria-label":`Snapshots`,"aria-busy":l,children:[(0,V.jsxs)(`p`,{children:[`Showing backups for `,j,` (slot `,Number(n)+1,`).`]}),(0,V.jsx)(J,{disabled:l,onClick:N,children:`Refresh iCloud backups`}),(0,V.jsx)(`h3`,{children:`This device`}),(0,V.jsxs)(`form`,{onSubmit:ee,children:[(0,V.jsxs)(`label`,{children:[`Device name `,(0,V.jsx)(`input`,{value:g??``,maxLength:40,onChange:e=>_(e.target.value),placeholder:`Use Apple device type`})]}),(0,V.jsx)(J,{type:`submit`,disabled:l||(g??``).trim()===(r.deviceName??``),children:`Save device name`})]}),(0,V.jsxs)(`ul`,{children:[R.filter(e=>e.id===v?.localId).map(oe),w&&(0,V.jsx)(`li`,{children:(0,V.jsxs)(J,{disabled:l,onClick:()=>P({...w,id:`local-prior`,name:`Before last replacement`}),children:[`Before last replacement `,(0,V.jsx)(X,{savedAt:w.savedAt})]})})]}),(0,V.jsx)(`h3`,{children:`Other devices`}),(0,V.jsx)(`ul`,{children:R.filter(e=>e.id!==v?.localId).map(oe)}),v&&!R.some(e=>e.id!==v.localId)&&(0,V.jsx)(`p`,{children:`No other device backups yet.`})]}),(0,V.jsx)(d,{open:!!b,title:b?`Review ${b.name}`:`Review snapshot`,confirmLabel:`Replace progress on this device`,confirmVariant:`danger`,confirmDisabled:l,cancelDisabled:l,trackCancellation:!1,onConfirm:F,onCancel:L,children:b&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(X,{savedAt:b.savedAt}),(0,V.jsx)(ke,{state:b.state}),(0,V.jsxs)(`p`,{children:[`Replacing progress overwrites `,j,` on this device only. The source does not change. A copy of your current progress is kept on this device.`]}),f&&(0,V.jsx)(W,{role:`alert`,children:f})]})}),(0,V.jsx)(d,{open:ne,title:`Back up this progress instead?`,confirmLabel:`Replace this device’s backup`,confirmVariant:`danger`,confirmDisabled:r.busy,cancelDisabled:r.busy,trackCancellation:!1,onConfirm:async()=>{await r.backUpThisProgress()&&E(!1)},onCancel:()=>E(!1),children:(0,V.jsx)(`p`,{children:`The iCloud backup from this device will be replaced with the progress on this device now. Backups from other devices don’t change, and this device’s timed snapshots stay in Snapshots.`})}),l&&(0,V.jsx)(W,{role:`status`,children:`Checking iCloud…`}),f&&!b&&(0,V.jsx)(W,{role:`alert`,children:f}),m&&(0,V.jsx)(W,{role:`status`,children:m})]})}var je=k.textarea`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  font-family: monospace;
  font-size: 0.75rem;
  min-height: 6rem;
  padding: 0.5rem 0.65rem;
  resize: vertical;
  width: 100%;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Me={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Ne=({game:e})=>{let[t,n]=(0,B.useState)(``),[r,i]=(0,B.useState)(null);return(0,V.jsxs)(H,{"aria-label":`back up progress section`,children:[(0,V.jsx)(`h2`,{children:`Back up progress`}),(0,V.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,V.jsxs)(U,{children:[(0,V.jsx)(T,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,V.jsx)(N,{children:`Copy backup`})}),(0,V.jsx)(T,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,V.jsx)(N,{children:`Download file`})})]}),t&&(0,V.jsx)(je,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,V.jsx)(W,{$error:r.error,role:`status`,children:r.text})]})},Pe=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,B.useState)(``),[i,a]=(0,B.useState)(null),[o,s]=(0,B.useState)(!1),c=(0,B.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:Me[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,V.jsxs)(H,{"aria-label":`sandbox tools section`,children:[(0,V.jsx)(`h2`,{children:`Restore backup`}),(0,V.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(je,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,V.jsxs)(U,{children:[(0,V.jsx)(T,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,V.jsx)(N,{children:`Choose file…`})}),(0,V.jsx)(T,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,V.jsx)(N,{children:`Restore backup`})}),(0,V.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,V.jsx)(W,{$error:i.error,role:`status`,children:i.text})]}):(0,V.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},Fe=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  a {
    color: ${e=>e.theme.color.accent};
    border-radius: ${e=>e.theme.radius.sm};

    &:focus-visible {
      outline: 2px solid ${e=>e.theme.color.accent};
      outline-offset: 2px;
    }
  }
`,Ie=({onTermsSkimmed:e,service:t=m()})=>{let[n,r]=(0,B.useState)(!1),[i,a]=(0,B.useState)(!1),[o,s]=(0,B.useState)(!1);(0,B.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let c=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},l=(0,B.useRef)(null),d=(0,B.useRef)(!1),f=(0,B.useRef)(e);return f.current=e,(0,B.useEffect)(()=>{let e=()=>{l.current!==null&&(document.visibilityState===`hidden`?d.current=!0:(d.current&&Date.now()-l.current<=3e3&&f.current?.(),l.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,V.jsxs)(H,{"aria-label":`legal section`,children:[(0,V.jsx)(`h2`,{children:`Legal`}),(0,V.jsxs)(Fe,{children:[(0,V.jsx)(`a`,{href:u,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,V.jsx)(`a`,{href:g,onClick:()=>{l.current=Date.now(),d.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,V.jsx)(T,{disabled:i,onClick:c,type:`button`,variant:`neutral`,children:(0,V.jsx)(N,{children:`Ad privacy options`})}),o&&(0,V.jsx)(W,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Le=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,B.useState)(!1),[o,s]=(0,B.useState)(!0),[c,l]=(0,B.useState)(!1),[u,f]=(0,B.useState)(!1),[p,m]=(0,B.useState)(``),[h,g]=(0,B.useState)(!1);(0,B.useEffect)(()=>{let e=!0;return l(!1),m(``),Promise.all([R(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),l(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let _=async n=>{g(!1),f(!0),m(``);try{let r=await e(n);r.ok?t?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)}catch{m(`Could not open Sandbox.`)}finally{f(!1)}};return(0,V.jsxs)(H,{"aria-label":`sandbox section`,children:[(0,V.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,V.jsxs)(U,{children:[i&&(0,V.jsx)(T,{disabled:u,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,V.jsx)(N,{children:`Resume Sandbox`})}),(0,V.jsx)(T,{disabled:u,onClick:()=>i?g(!0):_(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,V.jsx)(N,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,c&&!1,(0,V.jsx)(W,{$error:!!p,role:`status`,hidden:c&&!p,children:p||!c&&`Checking Sandbox…`}),(0,V.jsx)(d,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:h,title:`Replace Sandbox?`,children:(0,V.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Re=k(T)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,ze=k.span`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.15rem 0.45rem;
  justify-content: space-between;
  text-align: left;
  width: 100%;

  small {
    font-family: ${e=>e.theme.font.mono};
    font-variant-numeric: tabular-nums;
    font-size: ${e=>e.theme.type.scale.sm.size};
  }
`,Be=({kind:e,price:t,service:n=m(),onRestored:r})=>{let[i,a]=(0,B.useState)(!1),[o,s]=(0,B.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(U,{children:(0,V.jsx)(T,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,V.jsx)(N,{children:i?`Restoring…`:u})})}),o&&(0,V.jsx)(W,{$error:o.error,role:`status`,children:o.text})]}):(0,V.jsxs)(`div`,{children:[(0,V.jsx)(Re,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,V.jsxs)(ze,{children:[u,t&&(0,V.jsx)(`small`,{children:t})]})}),o&&(0,V.jsx)(W,{$error:o.error,role:`status`,children:o.text})]})},Ve=k.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,He=k.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.accent};
  display: inline-flex;
  flex: 0 0 2.65rem;
  font: 700 1.15rem ${e=>e.theme.font.mono};
  height: 2.65rem;
  justify-content: center;
`,Ue=k.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,We=k.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ge=k.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Ke=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;

  a, button {
    align-items: center;
    background: transparent;
    border: 1px solid ${e=>e.theme.color.border};
    border-radius: ${e=>e.theme.radius.sm};
    color: ${e=>e.theme.color.accent};
    display: inline-flex;
    font: inherit;
    font-size: ${e=>e.theme.type.scale.sm.size};
    min-height: 2.75rem;
    padding-inline: 0.7rem;
    text-decoration: none;

    &:focus-visible { outline: 2px solid currentColor; }
  }

  button { cursor: pointer; }
`,qe=k.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Je=k.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ye=({service:e=m(),version:t=M})=>{let[n,r]=(0,B.useState)([]),[i,o]=(0,B.useState)(!1);return(0,B.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,V.jsxs)(H,{"aria-label":`about section`,children:[(0,V.jsx)(`h2`,{children:`About`}),(0,V.jsxs)(Ve,{children:[(0,V.jsx)(He,{"aria-hidden":`true`,children:`10`}),(0,V.jsxs)(`div`,{children:[(0,V.jsx)(Ue,{children:`TENS`}),(0,V.jsx)(We,{children:`The Exponential Number Sequence`}),(0,V.jsxs)(We,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,V.jsxs)(Ge,{children:[(0,V.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,V.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,V.jsxs)(Ke,{children:[(0,V.jsx)(`button`,{type:`button`,onClick:()=>o(!0),children:`What’s new`}),(0,V.jsx)(`a`,{href:f,target:`_blank`,rel:`noopener noreferrer`,children:`TENS Website`}),(0,V.jsx)(`a`,{href:`${f}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`})]}),n.length>0&&(0,V.jsxs)(qe,{"aria-label":`Support TENS`,role:`group`,children:[(0,V.jsx)(`h3`,{children:`Support TENS`}),(0,V.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,V.jsx)(Je,{children:n.map(({key:t,price:n})=>(0,V.jsx)(Be,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,V.jsx)(a,{version:t,initialView:`full`,onClose:()=>o(!1)})]})},Xe=()=>null,Ze=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],Qe=e=>Ze.find(t=>t.id===e)?.name??`Custom`,$e=k.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,et=k(T)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.55rem 0.25rem;
  min-width: 0;

  img {
    width: min(3rem, 100%);
    aspect-ratio: 1;
    border-radius: 22%;
  }

  small { color: inherit; }
`;function tt(){let[e]=(0,B.useState)(Xe),[t,n]=(0,B.useState)(null),[r,i]=(0,B.useState)(!1),[a,o]=(0,B.useState)(``),s=(0,B.useRef)(0),c=(0,B.useRef)(!1),l=(0,B.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,B.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:Qe(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function nt({setting:e}){return(0,V.jsxs)(H,{"aria-label":`App icon choices`,children:[(0,V.jsx)(`h2`,{children:`App Icon`}),(0,V.jsx)($e,{role:`group`,"aria-label":`Home Screen icon`,children:Ze.map(({id:t,name:n,detail:r,image:i})=>(0,V.jsxs)(et,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,V.jsx)(`img`,{alt:``,src:i}),(0,V.jsx)(`span`,{children:n}),t==="default"&&(0,V.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,V.jsx)(W,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,V.jsx)(W,{role:`alert`,children:e.error})]})}var rt=Object.freeze([...s.map(z),`themeBundle`]),it=(e,t=m())=>{let[n,r]=(0,B.useState)({});return(0,B.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(rt)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},at=k.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,ot=`The store could not complete that. Please try again.`,st=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,ct=e=>e?`All themes · ${e}`:`All themes`,lt=(e,t)=>{let[n,r]=(0,B.useState)(!1),[i,a]=(0,B.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:ot})}catch{a({error:!0,text:ot})}finally{r(!1)}}}},ut=({style:e,prices:t={},onBought:n,onStop:r,service:i=m()})=>{let{busy:a,status:o,setStatus:s,run:c}=lt(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:l}=v[e],u=t[z(e)];return(0,B.useEffect)(()=>{s(null)},[e,s]),(0,V.jsxs)(at,{"aria-label":`theme shop`,children:[(0,V.jsxs)(W,{children:[`Previewing `,l,`. Buy it to keep it, or get every style with All themes.`]}),(0,V.jsxs)(U,{children:[(0,V.jsx)(T,{"aria-label":`buy ${l} style`,disabled:a,onClick:()=>c(()=>i.purchase(z(e))),type:`button`,variant:`primary`,children:(0,V.jsx)(N,{children:u?`Buy ${l} · ${u}`:`Buy ${l}`})}),(0,V.jsx)(T,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,V.jsx)(N,{children:ct(t.themeBundle)})})]}),(0,V.jsxs)(U,{children:[(0,V.jsx)(T,{"aria-label":`restore purchases`,disabled:a,onClick:()=>c(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,V.jsx)(N,{children:`Restore purchases`})}),(0,V.jsx)(T,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,V.jsx)(N,{children:`Stop preview`})})]}),(0,V.jsx)(W,{children:st}),o&&(0,V.jsx)(W,{$error:o.error,role:`status`,children:o.text})]})},dt=({price:e,service:t=m()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,B.useState)(!1),{busy:a,status:o,run:s}=lt(()=>i(!0),n);return r?(0,V.jsx)(W,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,V.jsxs)(at,{"aria-label":`all themes`,children:[(0,V.jsx)(U,{children:(0,V.jsx)(T,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,V.jsx)(N,{children:ct(e)})})}),(0,V.jsx)(W,{children:st}),o&&(0,V.jsx)(W,{$error:o.error,role:`status`,children:o.text})]})},ft=k.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,pt=k(U)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,mt=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
  flex: 1;

  strong {
    color: ${e=>e.theme.color.text};
    font-size: 0.95rem;
  }

  span {
    color: ${e=>e.theme.color.textMuted};
    font-size: 0.75rem;
  }
`,ht=k.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,gt=k.li`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
  padding: 0.5rem 0.6rem;

  strong {
    color: ${e=>e.theme.color.text};
  }

  span {
    color: ${e=>e.theme.color.textMuted};
    font-size: 0.8rem;
  }
`,_t=k.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Z=k.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,vt=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-inline-start: auto;
  max-width: 100%;

  & > button {
    font-size: 0.78rem;
    min-height: max(44px, 2.75rem);
    min-inline-size: max(44px, 2.75rem);
    padding: 0.2em 0.5em;
  }
`,yt=k.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,bt=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,xt=k.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,St=k.button`
  align-items: stretch;
  background: ${e=>e.$preview.color.page};
  border: 2px solid ${e=>e.$selected?e.$preview.color.accent:e.$preview.color.border};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.$selected?`0 0 0 2px ${e.$preview.color.accent}55`:`none`};
  color: ${e=>e.$preview.color.text};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.5rem;
  text-align: start;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Ct=k.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,wt=k.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Tt=k.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Et=k.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Dt=k.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Ot=k.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,kt=Object.freeze({}),At=()=>!1,jt=l.map(e=>({...e,styles:e.styles.filter(e=>se(e))})).filter(e=>e.styles.length>0),Mt=(0,B.memo)(({value:e,previewing:t=null,isLocked:n=At,prices:r=kt,onChange:i,onPreview:a})=>{let o=L();return(0,V.jsx)(bt,{role:`group`,"aria-label":`theme style`,children:jt.map(s=>(0,V.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,V.jsx)(xt,{id:`style-section-${s.id}`,children:s.label}),(0,V.jsx)(yt,{children:s.styles.map(s=>{let c=y[`${s}:${o?.mode}`]??_(o?.mode,s),{label:l,description:u}=v[s],d=n(s),f=(t??e)===s;return(0,V.jsxs)(St,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,V.jsxs)(Ct,{"aria-hidden":`true`,$preview:c,children:[(0,V.jsx)(wt,{$color:c.color.accent,$glow:!!c.game}),(0,V.jsx)(wt,{$color:c.color.good,$width:`1.4rem`}),(0,V.jsx)(wt,{$color:c.color.warn})]}),(0,V.jsxs)(Tt,{children:[f&&(0,V.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,V.jsx)(Et,{$preview:c,children:u}),d&&(0,V.jsxs)(Ot,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});Mt.displayName=`StylePicker`;var Nt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},Pt=k.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Ft=k.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${O}
`,Q=({label:e,landmark:t=!1,footer:n,children:r})=>B.Children.toArray(r).length===0?null:(0,V.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,V.jsx)(Pt,{children:e}),(0,V.jsx)(Ft,{children:r}),n]}),It=k.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Lt=k.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,Rt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,V.jsx)(Lt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),zt=P`
  align-items: center;
  background: none;
  border: 0;
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.text};
  display: flex;
  font: inherit;
  gap: 0.65rem;
  min-height: 2.9rem;
  padding: 0.45rem 0.75rem;
  text-align: left;
  width: 100%;
`,Bt=k.button`
  ${zt}
  cursor: pointer;
  ${e=>e.$selected&&P`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Vt=k.div`
  ${zt}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,Ht=k.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  /* Keep the compact switch track, but make the whole 44px row-height
     around the control respond to touch without changing keyboard semantics. */
  & > button[role="switch"]::before {
    content: "";
    position: absolute;
    inset: -0.625rem -0.1rem;
  }

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Ut=k.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Wt=k.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,Gt=k.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,Kt=k.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,qt=k.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  padding: 0.6rem 0.75rem 0.75rem;

  & > section {
    background: transparent;
    border: 0;
    box-shadow: none;
    padding: 0;
  }

  & > section > h2 {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  }
`,Jt=k(qt)`
  border-top: 0;
`,Yt=k(qt)`
  ${e=>e.$panel&&P`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,V.jsx)(It,{children:(0,V.jsxs)(Vt,{$danger:r,children:[(0,V.jsx)(Ut,{"aria-hidden":`true`,children:e}),(0,V.jsx)(Wt,{children:t}),i]})}):(0,V.jsx)(Xt,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Xt=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=ee(t,{title:t}),d=(0,B.useId)(),f=n!=null&&n!==``;return(0,V.jsxs)(It,{children:[(0,V.jsxs)(Bt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":f?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,V.jsx)(Ut,{"aria-hidden":`true`,children:e}),(0,V.jsx)(Wt,{children:t}),f&&(0,V.jsx)(Gt,{id:d,children:n}),(0,V.jsx)(Kt,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,V.jsx)(Yt,{$panel:s,children:a}))]})},Zt=(0,B.memo)(function(){let[e,t]=(0,B.useState)(()=>j(p(new Date)));return(0,B.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(j(p(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,V.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,V.jsxs)(H,{"aria-label":`today’s thought`,children:[(0,V.jsx)(`h2`,{children:`Thought for the day`}),(0,V.jsx)(`p`,{children:e})]})}):null}),Qt=({iCloudSync:e,achievementGestures:a,onAchievementGestureChange:s,achievementNotificationSeconds:l,onAchievementNotificationSecondsChange:u,game:d,gameHaptics:f,onReset:p,onResetByteFoundry:h,onRestartPurge:g,onSandboxOpened:_,navSide:ee=`left`,onNavSideChange:y,themePreference:x=`system`,onThemePreferenceChange:w,themeStyle:te=i,onThemeStyleChange:O,themeEntitlements:k=null,themePreview:A=null,onThemePreviewChange:j,themesForSale:M=ne,tabletSinglePage:re=!1})=>{let P=e?.backend??null,F=o(d.state),I=!!d.sandboxActive,L=d.supporterUnlocked,R=!I,[ce,z]=(0,B.useState)(``),[le,ue]=(0,B.useState)(null),[me,he]=(0,B.useState)(!1),G=tt(),ge=(0,B.useCallback)(e=>!ie(e,k,M),[k,M]),K=it(M&&!!O),_e=!se(te)||ge(te)?i:te,ve=!!(A&&se(A)&&ge(A));(0,B.useEffect)(()=>()=>j?.(null),[j]);let ye=C(d.state,{kind:`googolReached`}),be=C(d.state,{kind:`storageUnlocked`}),xe=d.state.prestigeMuseum??{history:[],pinnedIds:[]},Se=new Set(xe.pinnedIds??[]),q=xe.history??[],J=q.filter(e=>Se.has(e.id)),Ce=L?q:q.slice(0,1),Y=e=>{e.preventDefault();let t=d.redeemUnlockCode(ce);t.ok?(z(``),ue({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):ue({error:!0,text:`That code is not valid.`})},we=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&d.renameSaveSlot(e.id,t)},Te=e=>{F&&e.isActive||window.confirm(ae(e))&&d.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},Ee=()=>{F||window.confirm(oe())&&d.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[De,Oe]=(0,B.useState)(0),X=!!m().iapAvailable,ke=Nt(d.opsSamples??[],`money`),je=Nt(d.opsSamples??[],`prestigePoints`);return(0,V.jsx)(r,{enabled:re,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,V.jsxs)(ft,{children:[(0,V.jsx)(c,{title:`Settings`}),(0,V.jsxs)(Q,{label:`Saved Progress`,footer:!I&&(0,V.jsx)(Rt,{cloudAvailable:!1,iCloudAvailable:!!P,iCloudPending:!!(e&&e.backend===void 0)}),children:[!I&&(0,V.jsx)($,{icon:`💾`,label:`Game slots`,value:d.saveSlots?.find(e=>e.isActive)?.name,children:(0,V.jsxs)(H,{"aria-label":`game slots section`,children:[(0,V.jsx)(`h2`,{children:`Game slots`}),(0,V.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(d.saveSlots??[]).map(e=>(0,V.jsxs)(pt,{$active:e.isActive,children:[(0,V.jsxs)(mt,{children:[(0,V.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,V.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:R?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,V.jsxs)(U,{children:[!e.isActive&&(0,V.jsx)(T,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>d.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,V.jsx)(N,{children:`Play`})}),(0,V.jsx)(T,{"aria-label":`rename ${e.name}`,onClick:()=>we(e),type:`button`,variant:`neutral`,children:(0,V.jsx)(N,{children:`Rename`})}),(0,V.jsx)(T,{"aria-label":`clear ${e.name}`,disabled:F&&e.isActive,onClick:()=>Te(e),title:F&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,V.jsx)(N,{children:`Clear…`})})]})]},e.id))]})}),!1,P&&!I&&(0,V.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,V.jsx)(Ae,{backend:P,game:d,sync:e,slotId:d.savesMeta?.activeSlotId??`0`})},d.savesMeta?.activeSlotId),!I&&(0,V.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,V.jsx)(Ne,{game:d})})]}),(0,V.jsxs)(Q,{label:`Display`,children:[(0,V.jsx)($,{icon:`🎨`,inline:(0,V.jsx)(vt,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,V.jsx)(T,{"aria-label":`use ${e} theme`,"aria-pressed":x===e,onClick:()=>w?.(e),type:`button`,variant:x===e?`primary`:`neutral`,children:(0,V.jsx)(N,{children:t})},e))}),label:`Theme`}),O&&(0,V.jsx)($,{icon:`✦`,label:`Style`,value:v[_e]?.label??v.tens.label,children:(0,V.jsxs)(H,{"aria-label":`style settings`,children:[(0,V.jsx)(E,{as:`h2`,children:`Style`}),(0,V.jsx)(Mt,{value:_e,previewing:A,isLocked:ge,prices:K,onChange:O,onPreview:j}),ve&&(0,V.jsx)(ut,{style:A,prices:K,onBought:O,onStop:()=>j?.(null)}),M&&!ve&&k&&!k.themeBundle&&(0,V.jsx)(dt,{price:K.themeBundle}),(0,V.jsxs)(Dt,{children:[`Each style has a light and a dark version, picked by Theme above.`,M&&(k?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),G&&(0,V.jsx)($,{icon:`◈`,label:`App Icon`,value:G.label,onOpen:G.refresh,children:(0,V.jsx)(nt,{setting:G})}),y&&(0,V.jsx)($,{icon:`◫`,label:`Navigation side`,inline:(0,V.jsx)(vt,{role:`group`,"aria-label":`navigation side`,children:n.map(e=>(0,V.jsx)(T,{"aria-label":`Navigation on the ${e}`,"aria-pressed":ee===e,onClick:()=>y(e),type:`button`,variant:ee===e?`primary`:`neutral`,children:(0,V.jsx)(N,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,V.jsxs)(Q,{label:`Feedback`,children:[f?.supported&&(0,V.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,V.jsxs)(H,{"aria-label":`haptic feedback`,children:[(0,V.jsx)(`h2`,{children:`Haptics`}),(0,V.jsxs)(Ht,{children:[(0,V.jsx)(`span`,{children:`Taps`}),(0,V.jsx)(t,{type:`button`,$on:f.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":f.taps,onClick:()=>f.change(`taps`,!f.taps)})]}),(0,V.jsxs)(Ht,{children:[(0,V.jsx)(`span`,{children:`Game events`}),(0,V.jsx)(t,{type:`button`,$on:f.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":f.events,onClick:()=>f.change(`events`,!f.events)})]})]})}),D.enabled&&u&&(0,V.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${l} s`,children:(0,V.jsxs)(H,{"aria-label":`achievement notification settings`,children:[(0,V.jsx)(`h2`,{children:`Achievement notifications`}),(0,V.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,V.jsx)(de,{seconds:l,onCommit:u}),s&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(Ht,{children:[(0,V.jsx)(`span`,{children:`Swipe to dismiss`}),(0,V.jsx)(t,{type:`button`,$on:a.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":a.swipeDismiss,onClick:()=>s(`swipeDismiss`,!a.swipeDismiss)})]}),(0,V.jsxs)(Ht,{children:[(0,V.jsx)(`span`,{children:`Tap to expand`}),(0,V.jsx)(t,{type:`button`,$on:a.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":a.tapExpand,onClick:()=>s(`tapExpand`,!a.tapExpand)})]})]})]})})]}),(0,V.jsxs)(Q,{label:`Game Tools`,children:[I&&(0,V.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,V.jsx)(Pe,{restoreBackup:d.restoreSandboxBackup,unlocked:L})}),!I&&(0,V.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,V.jsx)(Le,{changeSandbox:d.changeSandbox,onOpened:_,purchaseRevision:De,slotId:d.savesMeta?.activeSlotId??`0`},d.savesMeta?.activeSlotId)}),ye&&(0,V.jsx)($,{icon:`📜`,label:`System log`,value:L?`${q.length}`:`Locked`,children:(0,V.jsxs)(H,{"aria-label":`system log section`,children:[(0,V.jsx)(`h2`,{children:`System log`}),L?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),J.length>0&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Z,{children:`Pinned`}),(0,V.jsx)(ht,{"aria-label":`pinned purge entries`,children:J.map(e=>(0,V.jsxs)(gt,{children:[(0,V.jsxs)(`div`,{children:[(0,V.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,V.jsx)(`div`,{children:(0,V.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,S(e.moneyBits)]})})]}),(0,V.jsx)(T,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>d.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,V.jsx)(N,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,V.jsx)(Z,{children:`Recent history`}),Ce.length===0?(0,V.jsx)(Z,{children:`No purges recorded yet.`}):(0,V.jsx)(ht,{"aria-label":`system log history`,children:Ce.map(e=>(0,V.jsxs)(gt,{children:[(0,V.jsxs)(`div`,{children:[(0,V.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,V.jsx)(`div`,{children:(0,V.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,b(e.moneyBits)]})})]}),Se.has(e.id)?(0,V.jsx)(T,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>d.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,V.jsx)(N,{children:`Unpin`})}):(0,V.jsx)(T,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Se.size>=10,onClick:()=>d.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,V.jsx)(N,{children:`Pin`})})]},e.id))})]}):(0,V.jsxs)(Z,{children:[`History still records in the background.`,R&&` Unlock Supporter to browse past purges and pin up to 10.`,q.length>0&&` Latest: Purge #${q[0].purgeNumber} (+${q[0].pointsAwarded} PP).`]})]})}),be&&(0,V.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>d.actions.recordEasterEgg?.(`taskManagerOpened`),value:L?null:`Locked`,children:(0,V.jsxs)(H,{"aria-label":`task manager section`,children:[(0,V.jsx)(`h2`,{children:`Task Manager`}),L?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,S(d.state.resources?.base??0),` · PP: `,d.state.purge?.points??0]}),(0,V.jsx)(Z,{children:`Bits`}),(0,V.jsx)(_t,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,V.jsx)(`path`,{d:ke||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,V.jsx)(Z,{children:`Purge Points`}),(0,V.jsx)(_t,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,V.jsx)(`path`,{d:je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,V.jsx)(Z,{children:R?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,V.jsxs)(Q,{label:`Purchases`,landmark:!0,children:[!1,R&&(0,V.jsx)($,{icon:`💛`,label:`Supporter`,value:L?`Unlocked`:`Free`,children:(0,V.jsxs)(H,{"aria-label":`supporter pack section`,children:[(0,V.jsx)(`h2`,{children:`Supporter pack`}),(0,V.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),L?(0,V.jsxs)(W,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(Z,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,V.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,V.jsxs)(fe,{onSubmit:Y,children:[(0,V.jsx)(pe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>z(e.target.value),placeholder:`Enter unlock code`,value:ce}),(0,V.jsx)(T,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,V.jsx)(N,{children:`Redeem code`})})]})]}),le&&(0,V.jsx)(W,{$error:le.error,children:le.text})]})}),X&&(0,V.jsx)(It,{children:(0,V.jsx)(Jt,{children:(0,V.jsx)(Be,{kind:`restore`,onRestored:()=>Oe(e=>e+1)})})})]}),(0,V.jsxs)(Q,{label:`About`,children:[(0,V.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,V.jsx)(Ye,{})}),(0,V.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,V.jsx)(Ie,{onTermsSkimmed:()=>d.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,V.jsx)(Zt,{})]}),(0,V.jsx)(Q,{children:(0,V.jsx)($,{danger:!0,icon:`⚠`,label:I?`Reset Sandbox…`:`Reset & erase…`,children:(0,V.jsxs)(H,{"aria-label":`danger zone`,children:[(0,V.jsx)(`h2`,{children:I?`Reset Sandbox`:`Reset & erase`}),(0,V.jsx)(`p`,{children:I?`Reset Sandbox progress and start from the Byte Foundry.`:(0,V.jsxs)(V.Fragment,{children:[`Erase progress in “`,d.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,V.jsxs)(T,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:F,onClick:p,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,V.jsxs)(N,{children:[`↺ `,I?`Reset Sandbox…`:`Reset current game…`]}),(0,V.jsx)(E,{id:`settings-reset-description`,children:I?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),d.state.intro?.mainGameUnlocked&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,V.jsx)(T,{"aria-label":`Restart current Purge`,disabled:F,onClick:g,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,V.jsx)(N,{children:`↺ Restart current Purge…`})})]}),(0,V.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,V.jsxs)(T,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:F,onClick:h,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,V.jsx)(N,{children:`↺ Reformat Byte Foundry…`}),(0,V.jsx)(E,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!I&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,V.jsx)(T,{"aria-label":`Erase all game progress`,disabled:F||!1,onClick:Ee,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,V.jsx)(N,{children:`Erase all game progress…`})})]})]})})})]})})};export{Rt as ProgressPortabilityNote,Mt as StylePicker,Qt as default};