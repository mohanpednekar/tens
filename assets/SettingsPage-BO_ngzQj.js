import{t as e}from"./Switch-BCcUPx40.js";import{A as t,At as n,B as r,Bt as i,Dr as a,E as o,G as s,Gt as c,Ht as l,It as u,L as d,Lt as f,O as p,R as m,Rt as h,Ut as g,V as _,Vt as ee,Wt as v,Xr as te,Yr as y,Zr as b,aa as x,ai as S,ci as C,ct as ne,di as w,ea as T,et as E,fi as D,ia as O,ii as k,it as A,k as j,kt as M,li as N,lt as P,nt as re,ot as ie,ra as F,rt as I,st as ae,t as L,ta as R,tt as oe,ut as se,zr as ce,zt as le}from"./index-D6tViMmT.js";var z=x(O(),1),B=N(),ue=R.input`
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
`,de=R.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function fe({seconds:e,onCommit:t}){let n=(0,z.useRef)(null),[r,i]=(0,z.useState)(null),a=r??e;return(0,z.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(ue,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,B.jsxs)(de,{"aria-hidden":`true`,children:[(0,B.jsxs)(`span`,{children:[3,` s`]}),(0,B.jsxs)(`strong`,{children:[a,` s`]}),(0,B.jsxs)(`span`,{children:[15,` s`]})]})]})}var V=R(m)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,H=R.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,pe=R.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,me=R.input`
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
`,U=R.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,he=36e5,ge=[[1,1,`1 hour`],[4,2,`4 hours`],[12,6,`12 hours`],[24,12,`1 day`],[168,24,`1 week`]],W=e=>Number.isFinite(e)?Math.max(0,e):0,G=e=>Math.max(W(e.purge?.count),W(e.achievements?.counters?.purges)),_e=e=>Math.max(W(e.intro?.capacity),W(e.intro?.foundryResetCaps?.capacity)),ve=e=>e===!0||W(e)>0,ye=e=>Object.fromEntries(Object.entries(e.daily?.results??{}).flatMap(([e,t])=>Object.entries(t??{}).filter(([,e])=>e?.won===!0).map(([t])=>[e+`/`+t,!0]))),be=e=>Object.fromEntries(Object.entries(e.hackathon?.problems??{}).filter(([,e])=>W(e?.bestPoints)>0).map(([e,t])=>[e,t.bestPoints])),xe=e=>({factoryUnlocked:!!e?.intro?.mainGameUnlocked,streamBits:W(e?.intro?.bits),streamCapacity:_e(e??{}),diskSteps:W(e?.intro?.unlockedDiskSteps),factoryBits:W(e?.resources?.base),purgePoints:W(e?.purge?.points),purges:G(e??{}),reboots:W(e?.era?.count),kernels:W(e?.eons?.balance),achievements:Object.values(e?.achievements?.earned??{}).filter(ve).length,challenges:Object.values(e?.challenges?.completed??{}).filter(ve).length,sprints:Object.keys(ye(e??{})).length,problems:Object.keys(be(e??{})).length}),Se=(e,t,n=Date.now(),r=null)=>{let i=(Array.isArray(e)?e:[]).filter(e=>e&&typeof e.key==`string`&&typeof e.version==`string`&&Number.isInteger(e.schemaVersion)&&e.schemaVersion>0&&e.schemaVersion<=t&&Number.isFinite(Date.parse(e.savedAt))),a=(r?.settled?ge.filter(([e])=>e<168):ge).map(([e,t,r])=>{let a=n-e*he;return{id:e,label:r,copy:i.filter(n=>n.key.startsWith(e+`-`)&&Date.parse(n.savedAt)<=a&&Date.parse(n.savedAt)>a-2*t*he).sort((e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt))[0]??null}});for(let[e,t]of[[`previous-device`,`Previous device copy`],[`previous-cloud`,`Previous iCloud copy`]]){let n=i.find(t=>t.key===e);n&&a.push({id:e,label:t,copy:n})}return a},Ce=R.section`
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
`,K=R(H)`
  flex-wrap: nowrap;
  gap: .75rem;
  min-height: 44px;
`,we=R(e)`
  flex: 0 0 auto;
  height: 31px;
  position: relative;
  width: 51px;
  &::before { content: ''; inset: -7px 0; position: absolute; }
  &::after { height: 27px; left: ${e=>e.$on?`22px`:`2px`}; top: 2px; width: 27px; }
`,q=R.button`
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
`,Te=R.dl`
  display: grid;
  gap: .3rem;
  margin: 0;
  > div { display: flex; flex-wrap: wrap; gap: .2rem .8rem; justify-content: space-between; }
  dd { margin: 0; }
`,J=e=>Object.assign(Error(e),{code:e}),Ee=(e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt),De=e=>e&&typeof e.id==`string`&&typeof e.name==`string`&&typeof e.version==`string`&&Number.isFinite(Date.parse(e.savedAt)),Y=e=>Number.isFinite(Date.parse(e))?new Date(e).toLocaleString():null,Oe=e=>{let t=Math.max(0,Math.round((Date.now()-Date.parse(e))/6e4));if(t<1)return`Just now`;let n=t>=1440?[Math.floor(t/1440),`day`]:t>=60?[Math.floor(t/60),`hour`]:[t,`minute`];return new Intl.RelativeTimeFormat(void 0,{numeric:`auto`}).format(-n[0],n[1])},ke=e=>`${e.id}:${e.snapshotKey??`latest`}:${e.version}`,X=({savedAt:e})=>(0,B.jsxs)(`small`,{children:[Oe(e),` · `,(0,B.jsx)(`time`,{dateTime:e,children:Y(e)})]}),Ae=({state:e})=>{let t=xe(e),n=[[t.factoryUnlocked?`Factory balance`:`Data Stream balance`,b(t.factoryUnlocked?t.factoryBits:t.streamBits)],[`Stream capacity`,b(t.streamCapacity)],[`Achievements`,t.achievements],...t.factoryUnlocked?[[`Purges`,t.purges],[`Purge Points`,y(t.purgePoints)],[`Challenges cleared`,t.challenges]]:[],...t.reboots?[[`Reboots`,t.reboots]]:[],...t.sprints?[[`Sprints won`,t.sprints]]:[],...t.problems?[[`Problems scored`,t.problems]]:[]];return(0,B.jsx)(Te,{children:n.map(([e,t])=>(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`dt`,{children:e}),(0,B.jsx)(`dd`,{children:t})]},e))})};function je({backend:e,game:t,slotId:n,sync:r}){let i=(0,z.useId)(),a=(0,z.useId)(),o=(0,z.useId)(),[s,c]=(0,z.useState)(!1),[l,u]=(0,z.useState)(!1),[f,p]=(0,z.useState)(null),[m,h]=(0,z.useState)(null),[g,_]=(0,z.useState)(r.deviceName),ee=e=>{e.preventDefault(),k(async e=>{if(!await r.renameDevice(g))throw J(`storage_error`);e()&&h(`Device name saved.`)})},[v,te]=(0,z.useState)(null),[y,b]=(0,z.useState)(null),[x,S]=(0,z.useState)(null),[C,w]=(0,z.useState)(()=>P(n)),T=(0,z.useRef)(0),E=(0,z.useRef)(!1),D=(0,z.useRef)(null),O=t.savesMeta?.slots?.find(e=>e.id===n)?.name??`Game ${Number(n)+1}`;(0,z.useEffect)(()=>()=>{T.current+=1},[]);let k=async e=>{if(E.current)return;E.current=!0;let t=++T.current,r=()=>T.current===t&&ne()===n;u(!0),p(null),h(null);try{await e(r)}catch(e){if(!r())return;p(A(e?.code??`server_error`)),[`backup_changed`,`account_changed`,`save_changed`].includes(e?.code)&&(b(null),te(null),S(null))}finally{E.current=!1,T.current===t&&u(!1)}},j=()=>k(async t=>{b(null),S(null),te(null),c(!0);let r=await e.deviceList({slotId:n});if(t()){if(typeof r?.accountToken!=`string`||!Array.isArray(r.entries))throw J(`invalid_backup`);te({...r,entries:r.entries.filter(De).sort(Ee)})}}),M=async t=>{if(t.id===`local-prior`){let e=P(n);if(e?.savedAt!==t.savedAt||e?.payload!==t.payload)throw J(`save_changed`);return e.payload}if(t.schemaVersion>3)throw J(`incompatible_backup`);let r=await e.deviceRead({slotId:n,accountToken:t.accountToken,sourceId:t.id,version:t.version,...t.snapshotKey?{snapshotKey:t.snapshotKey}:{}});if(typeof r?.payload!=`string`)throw J(`invalid_backup`);return r.payload},N=e=>k(async t=>{b(null);let n={...e,accountToken:v?.accountToken},r=await M(n);if(!t())return;let i=se(r);if(!i.ok)throw J(i.reason);b({...n,state:i.state})}),re=t=>k(async r=>{b(null),S(null);let i=v?.accountToken,a=await e.deviceHistory({slotId:n,accountToken:i,sourceId:t.id});if(!r())return;let o=Se((Array.isArray(a?.entries)?a.entries:[]).filter(De).map(e=>({...e,key:e.snapshotKey})),3);S({id:t.id,name:t.name,options:o})}),ie=()=>k(async e=>{let i=y;if(!i)return;let a=t.prepareICloudRestore();if(!a)throw J(`save_changed`);let o=await M(i);if(!e())return;let s=a(o,!0);if(!s?.ok)throw J(s?.reason??`storage_error`);w(P(n)),b(null),h(`Replaced progress in ${O}. The previous local save is in Snapshots.`),D.current?.isConnected&&D.current.focus(),r.afterCopy(i.id===v?.localId&&!i.snapshotKey?{accountToken:i.accountToken,version:i.version}:null)}),F=()=>{E.current||b(null)},ae=e=>(0,B.jsx)(`li`,{children:(0,B.jsxs)(`section`,{"aria-label":e.name,children:[(0,B.jsx)(`h4`,{children:e.name}),(0,B.jsxs)(q,{"aria-label":`Review latest backup: ${e.name}`,disabled:l,onClick:()=>N(e),children:[`Latest backup `,(0,B.jsx)(X,{savedAt:e.savedAt})]}),(0,B.jsxs)(q,{disabled:l,onClick:()=>re(e),children:[`View timed snapshots: `,e.name]}),x?.id===e.id&&(0,B.jsxs)(`section`,{"aria-label":`Timed snapshots: ${x.name}`,children:[(0,B.jsx)(`h4`,{children:`Timed snapshots`}),(0,B.jsx)(`ul`,{children:x.options.map(({id:e,label:t,copy:n})=>(0,B.jsx)(`li`,{children:(0,B.jsxs)(q,{disabled:l||!n,onClick:()=>N({...n,name:x.name}),children:[t,` `,n?(0,B.jsx)(X,{savedAt:n.savedAt}):(0,B.jsx)(`small`,{children:`No saved snapshot`})]})},e))})]})]})},ke(e)),L=v?.entries??[];return(0,B.jsxs)(Ce,{"aria-label":`iCloud Backup`,children:[(0,B.jsxs)(K,{children:[(0,B.jsxs)(`div`,{children:[(0,B.jsx)(`p`,{id:i,children:`iCloud Backup`}),(0,B.jsx)(U,{id:a,children:r.busy?`Checking iCloud…`:r.linked||r.status!==`idle`?I(r.status):`Back up this device independently. Other devices keep their own progress.`}),r.linked&&Y(r.savedAt)?(0,B.jsxs)(`small`,{children:[`Last backup: `,Y(r.savedAt)]}):null]}),(0,B.jsx)(we,{type:`button`,role:`switch`,"aria-labelledby":i,"aria-describedby":a,"aria-checked":r.linked,$on:r.linked,disabled:l||r.busy,onClick:()=>void r.setEnabled(!r.linked)})]}),(0,B.jsxs)(q,{ref:D,"aria-expanded":s,"aria-controls":o,disabled:l,onClick:()=>{s?(c(!1),b(null),S(null),p(null)):j()},children:[`Snapshots `,(0,B.jsx)(`small`,{children:`Review this device’s backups or copy a save from another device.`})]}),s&&(0,B.jsxs)(`section`,{id:o,"aria-label":`Snapshots`,"aria-busy":l,children:[(0,B.jsxs)(`p`,{children:[`Showing backups for `,O,` (slot `,Number(n)+1,`).`]}),(0,B.jsx)(q,{disabled:l,onClick:j,children:`Refresh iCloud backups`}),(0,B.jsx)(`h3`,{children:`This device`}),(0,B.jsxs)(`form`,{onSubmit:ee,children:[(0,B.jsxs)(`label`,{children:[`Device name `,(0,B.jsx)(`input`,{value:g??``,maxLength:40,onChange:e=>_(e.target.value),placeholder:`Use Apple device type`})]}),(0,B.jsx)(q,{type:`submit`,disabled:l||(g??``).trim()===(r.deviceName??``),children:`Save device name`})]}),(0,B.jsxs)(`ul`,{children:[L.filter(e=>e.id===v?.localId).map(ae),C&&(0,B.jsx)(`li`,{children:(0,B.jsxs)(q,{disabled:l,onClick:()=>N({...C,id:`local-prior`,name:`Before last replacement`}),children:[`Before last replacement `,(0,B.jsx)(X,{savedAt:C.savedAt})]})})]}),(0,B.jsx)(`h3`,{children:`Other devices`}),(0,B.jsx)(`ul`,{children:L.filter(e=>e.id!==v?.localId).map(ae)}),v&&!L.some(e=>e.id!==v.localId)&&(0,B.jsx)(`p`,{children:`No other device backups yet.`})]}),(0,B.jsx)(d,{open:!!y,title:y?`Review ${y.name}`:`Review snapshot`,confirmLabel:`Replace progress on this device`,confirmVariant:`danger`,confirmDisabled:l,cancelDisabled:l,trackCancellation:!1,onConfirm:ie,onCancel:F,children:y&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(X,{savedAt:y.savedAt}),(0,B.jsx)(Ae,{state:y.state}),(0,B.jsxs)(`p`,{children:[`Replacing progress overwrites `,O,` on this device only. The source does not change. A copy of your current progress is kept on this device.`]}),f&&(0,B.jsx)(U,{role:`alert`,children:f})]})}),l&&(0,B.jsx)(U,{role:`status`,children:`Checking iCloud…`}),f&&!y&&(0,B.jsx)(U,{role:`alert`,children:f}),m&&(0,B.jsx)(U,{role:`status`,children:m})]})}var Me=R.textarea`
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
`,Ne={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Pe=({game:e})=>{let[t,n]=(0,z.useState)(``),[r,i]=(0,z.useState)(null);return(0,B.jsxs)(V,{"aria-label":`back up progress section`,children:[(0,B.jsx)(`h2`,{children:`Back up progress`}),(0,B.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,B.jsxs)(H,{children:[(0,B.jsx)(k,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,B.jsx)(S,{children:`Copy backup`})}),(0,B.jsx)(k,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,B.jsx)(S,{children:`Download file`})})]}),t&&(0,B.jsx)(Me,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,B.jsx)(U,{$error:r.error,role:`status`,children:r.text})]})},Fe=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,z.useState)(``),[i,a]=(0,z.useState)(null),[o,s]=(0,z.useState)(!1),c=(0,z.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:Ne[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,B.jsxs)(V,{"aria-label":`sandbox tools section`,children:[(0,B.jsx)(`h2`,{children:`Restore backup`}),(0,B.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Me,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,B.jsxs)(H,{children:[(0,B.jsx)(k,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,B.jsx)(S,{children:`Choose file…`})}),(0,B.jsx)(k,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,B.jsx)(S,{children:`Restore backup`})}),(0,B.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,B.jsx)(U,{$error:i.error,role:`status`,children:i.text})]}):(0,B.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},Ie=R.div`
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
`,Le=({onTermsSkimmed:e,service:t=M()})=>{let[n,r]=(0,z.useState)(!1),[i,a]=(0,z.useState)(!1),[o,s]=(0,z.useState)(!1);(0,z.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let c=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},l=(0,z.useRef)(null),u=(0,z.useRef)(!1),d=(0,z.useRef)(e);return d.current=e,(0,z.useEffect)(()=>{let e=()=>{l.current!==null&&(document.visibilityState===`hidden`?u.current=!0:(u.current&&Date.now()-l.current<=3e3&&d.current?.(),l.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,B.jsxs)(V,{"aria-label":`legal section`,children:[(0,B.jsx)(`h2`,{children:`Legal`}),(0,B.jsxs)(Ie,{children:[(0,B.jsx)(`a`,{href:f,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,B.jsx)(`a`,{href:le,onClick:()=>{l.current=Date.now(),u.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,B.jsx)(k,{disabled:i,onClick:c,type:`button`,variant:`neutral`,children:(0,B.jsx)(S,{children:`Ad privacy options`})}),o&&(0,B.jsx)(U,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Re=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,z.useState)(!1),[o,s]=(0,z.useState)(!0),[c,l]=(0,z.useState)(!1),[u,f]=(0,z.useState)(!1),[p,m]=(0,z.useState)(``),[h,g]=(0,z.useState)(!1);(0,z.useEffect)(()=>{let e=!0;return l(!1),m(``),Promise.all([L(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),l(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let _=async n=>{g(!1),f(!0),m(``);try{let r=await e(n);r.ok?t?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)}catch{m(`Could not open Sandbox.`)}finally{f(!1)}};return(0,B.jsxs)(V,{"aria-label":`sandbox section`,children:[(0,B.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,B.jsxs)(H,{children:[i&&(0,B.jsx)(k,{disabled:u,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,B.jsx)(S,{children:`Resume Sandbox`})}),(0,B.jsx)(k,{disabled:u,onClick:()=>i?g(!0):_(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,B.jsx)(S,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,c&&!1,(0,B.jsx)(U,{$error:!!p,role:`status`,hidden:c&&!p,children:p||!c&&`Checking Sandbox…`}),(0,B.jsx)(d,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:h,title:`Replace Sandbox?`,children:(0,B.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},ze=R(k)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,Be=R.span`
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
`,Ve=({kind:e,price:t,service:n=M(),onRestored:r})=>{let[i,a]=(0,z.useState)(!1),[o,s]=(0,z.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(H,{children:(0,B.jsx)(k,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,B.jsx)(S,{children:i?`Restoring…`:u})})}),o&&(0,B.jsx)(U,{$error:o.error,role:`status`,children:o.text})]}):(0,B.jsxs)(`div`,{children:[(0,B.jsx)(ze,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,B.jsxs)(Be,{children:[u,t&&(0,B.jsx)(`small`,{children:t})]})}),o&&(0,B.jsx)(U,{$error:o.error,role:`status`,children:o.text})]})},He=R.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,Ue=R.span`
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
`,We=R.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,Ge=R.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ke=R.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,qe=R.div`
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
`,Je=R.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Ye=R.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Xe=({service:e=M(),version:t=n})=>{let[r,i]=(0,z.useState)([]),[a,s]=(0,z.useState)(!1);return(0,z.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,r=()=>{let r=++n;e.getSupportOffers().then(e=>{t&&r===n&&i(e)}).catch(()=>{})},a=e.subscribeEntitlements(r);return r(),()=>{t=!1,a()}},[e]),(0,B.jsxs)(V,{"aria-label":`about section`,children:[(0,B.jsx)(`h2`,{children:`About`}),(0,B.jsxs)(He,{children:[(0,B.jsx)(Ue,{"aria-hidden":`true`,children:`10`}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(We,{children:`TENS`}),(0,B.jsx)(Ge,{children:`The Exponential Number Sequence`}),(0,B.jsxs)(Ge,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,B.jsxs)(Ke,{children:[(0,B.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,B.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,B.jsxs)(qe,{children:[(0,B.jsx)(`button`,{type:`button`,onClick:()=>s(!0),children:`What’s new`}),(0,B.jsx)(`a`,{href:h,target:`_blank`,rel:`noopener noreferrer`,children:`TENS Website`}),(0,B.jsx)(`a`,{href:`${h}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`})]}),r.length>0&&(0,B.jsxs)(Je,{"aria-label":`Support TENS`,role:`group`,children:[(0,B.jsx)(`h3`,{children:`Support TENS`}),(0,B.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,B.jsx)(Ye,{children:r.map(({key:t,price:n})=>(0,B.jsx)(Ve,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),a&&(0,B.jsx)(o,{version:t,initialView:`full`,onClose:()=>s(!1)})]})},Ze=()=>null,Qe=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],$e=e=>Qe.find(t=>t.id===e)?.name??`Custom`,et=R.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,tt=R(k)`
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
`;function nt(){let[e]=(0,z.useState)(Ze),[t,n]=(0,z.useState)(null),[r,i]=(0,z.useState)(!1),[a,o]=(0,z.useState)(``),s=(0,z.useRef)(0),c=(0,z.useRef)(!1),l=(0,z.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,z.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:$e(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function rt({setting:e}){return(0,B.jsxs)(V,{"aria-label":`App icon choices`,children:[(0,B.jsx)(`h2`,{children:`App Icon`}),(0,B.jsx)(et,{role:`group`,"aria-label":`Home Screen icon`,children:Qe.map(({id:t,name:n,detail:r,image:i})=>(0,B.jsxs)(tt,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,B.jsx)(`img`,{alt:``,src:i}),(0,B.jsx)(`span`,{children:n}),t==="default"&&(0,B.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,B.jsx)(U,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,B.jsx)(U,{role:`alert`,children:e.error})]})}var it=Object.freeze([...u.map(i),`themeBundle`]),at=(e,t=M())=>{let[n,r]=(0,z.useState)({});return(0,z.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(it)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},ot=R.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,st=`The store could not complete that. Please try again.`,ct=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,lt=e=>e?`All themes · ${e}`:`All themes`,ut=(e,t)=>{let[n,r]=(0,z.useState)(!1),[i,a]=(0,z.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:st})}catch{a({error:!0,text:st})}finally{r(!1)}}}},dt=({style:e,prices:t={},onBought:n,onStop:r,service:a=M()})=>{let{busy:o,status:s,setStatus:c,run:u}=ut(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:d}=l[e],f=t[i(e)];return(0,z.useEffect)(()=>{c(null)},[e,c]),(0,B.jsxs)(ot,{"aria-label":`theme shop`,children:[(0,B.jsxs)(U,{children:[`Previewing `,d,`. Buy it to keep it, or get every style with All themes.`]}),(0,B.jsxs)(H,{children:[(0,B.jsx)(k,{"aria-label":`buy ${d} style`,disabled:o,onClick:()=>u(()=>a.purchase(i(e))),type:`button`,variant:`primary`,children:(0,B.jsx)(S,{children:f?`Buy ${d} · ${f}`:`Buy ${d}`})}),(0,B.jsx)(k,{"aria-label":`buy all themes`,disabled:o,onClick:()=>u(()=>a.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,B.jsx)(S,{children:lt(t.themeBundle)})})]}),(0,B.jsxs)(H,{children:[(0,B.jsx)(k,{"aria-label":`restore purchases`,disabled:o,onClick:()=>u(()=>a.restore()),type:`button`,variant:`ghost`,children:(0,B.jsx)(S,{children:`Restore purchases`})}),(0,B.jsx)(k,{"aria-label":`stop preview`,disabled:o,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,B.jsx)(S,{children:`Stop preview`})})]}),(0,B.jsx)(U,{children:ct}),s&&(0,B.jsx)(U,{$error:s.error,role:`status`,children:s.text})]})},ft=({price:e,service:t=M()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,z.useState)(!1),{busy:a,status:o,run:s}=ut(()=>i(!0),n);return r?(0,B.jsx)(U,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,B.jsxs)(ot,{"aria-label":`all themes`,children:[(0,B.jsx)(H,{children:(0,B.jsx)(k,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,B.jsx)(S,{children:lt(e)})})}),(0,B.jsx)(U,{children:ct}),o&&(0,B.jsx)(U,{$error:o.error,role:`status`,children:o.text})]})},pt=R.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,mt=R(H)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,ht=R.div`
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
`,gt=R.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,_t=R.li`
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
`,vt=R.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Z=R.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,yt=R.div`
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
`,bt=R.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,xt=R.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,St=R.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Ct=R.button`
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
`,wt=R.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,Tt=R.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Et=R.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Dt=R.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Ot=R.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,kt=R.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,At=Object.freeze({}),jt=()=>!1,Mt=g.map(e=>({...e,styles:e.styles.filter(e=>oe(e))})).filter(e=>e.styles.length>0),Nt=(0,z.memo)(({value:e,previewing:t=null,isLocked:n=jt,prices:r=At,onChange:i,onPreview:a})=>{let o=F();return(0,B.jsx)(xt,{role:`group`,"aria-label":`theme style`,children:Mt.map(s=>(0,B.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,B.jsx)(St,{id:`style-section-${s.id}`,children:s.label}),(0,B.jsx)(bt,{children:s.styles.map(s=>{let u=c[`${s}:${o?.mode}`]??v(o?.mode,s),{label:d,description:f}=l[s],p=n(s),m=(t??e)===s;return(0,B.jsxs)(Ct,{$preview:u,$selected:m,"aria-label":p?`preview ${d} style (locked)`:`use ${d} style`,"aria-pressed":m,onClick:()=>p?a?.(s):i?.(s),type:`button`,children:[(0,B.jsxs)(wt,{"aria-hidden":`true`,$preview:u,children:[(0,B.jsx)(Tt,{$color:u.color.accent,$glow:!!u.game}),(0,B.jsx)(Tt,{$color:u.color.good,$width:`1.4rem`}),(0,B.jsx)(Tt,{$color:u.color.warn})]}),(0,B.jsxs)(Et,{children:[m&&(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),d]}),(0,B.jsx)(Dt,{$preview:u,children:f}),p&&(0,B.jsxs)(kt,{$preview:u,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});Nt.displayName=`StylePicker`;var Pt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},Ft=R.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,It=R.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${w}
`,Q=({label:e,landmark:t=!1,footer:n,children:r})=>z.Children.toArray(r).length===0?null:(0,B.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,B.jsx)(Ft,{children:e}),(0,B.jsx)(It,{children:r}),n]}),Lt=R.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Rt=R.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,zt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,B.jsx)(Rt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),Bt=T`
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
`,Vt=R.button`
  ${Bt}
  cursor: pointer;
  ${e=>e.$selected&&T`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Ht=R.div`
  ${Bt}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,Ut=R.div`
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
`,Wt=R.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Gt=R.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,Kt=R.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,qt=R.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Jt=R.div`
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
`,Yt=R(Jt)`
  border-top: 0;
`,Xt=R(Jt)`
  ${e=>e.$panel&&T`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,B.jsx)(Lt,{children:(0,B.jsxs)(Ht,{$danger:r,children:[(0,B.jsx)(Wt,{"aria-hidden":`true`,children:e}),(0,B.jsx)(Gt,{children:t}),i]})}):(0,B.jsx)(Zt,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Zt=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=_(t,{title:t}),d=(0,z.useId)(),f=n!=null&&n!==``;return(0,B.jsxs)(Lt,{children:[(0,B.jsxs)(Vt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":f?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,B.jsx)(Wt,{"aria-hidden":`true`,children:e}),(0,B.jsx)(Gt,{children:t}),f&&(0,B.jsx)(Kt,{id:d,children:n}),(0,B.jsx)(qt,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,B.jsx)(Xt,{$panel:s,children:a}))]})},Qt=(0,z.memo)(function(){let[e,t]=(0,z.useState)(()=>j(p(new Date)));return(0,z.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(j(p(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,B.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,B.jsxs)(V,{"aria-label":`today’s thought`,children:[(0,B.jsx)(`h2`,{children:`Thought for the day`}),(0,B.jsx)(`p`,{children:e})]})}):null}),$t=({iCloudSync:n,achievementGestures:i,onAchievementGestureChange:o,achievementNotificationSeconds:c,onAchievementNotificationSecondsChange:u,game:d,gameHaptics:f,onReset:p,onResetByteFoundry:m,onRestartPurge:h,onSandboxOpened:g,navSide:_=`left`,onNavSideChange:v,themePreference:y=`system`,onThemePreferenceChange:x,themeStyle:ne=ee,onThemeStyleChange:w,themeEntitlements:T=null,themePreview:O=null,onThemePreviewChange:A,themesForSale:j=E,tabletSinglePage:N=!1})=>{let P=n?.backend??null,F=ce(d.state),I=!!d.sandboxActive,L=d.supporterUnlocked,R=!I,[se,le]=(0,z.useState)(``),[ue,de]=(0,z.useState)(null),[he,ge]=(0,z.useState)(!1),W=nt(),G=(0,z.useCallback)(e=>!re(e,T,j),[T,j]),_e=at(j&&!!w),ve=!oe(ne)||G(ne)?ee:ne,ye=!!(O&&oe(O)&&G(O));(0,z.useEffect)(()=>()=>A?.(null),[A]);let be=a(d.state,{kind:`googolReached`}),xe=a(d.state,{kind:`storageUnlocked`}),Se=d.state.prestigeMuseum??{history:[],pinnedIds:[]},Ce=new Set(Se.pinnedIds??[]),K=Se.history??[],we=K.filter(e=>Ce.has(e.id)),q=L?K:K.slice(0,1),Te=e=>{e.preventDefault();let t=d.redeemUnlockCode(se);t.ok?(le(``),de({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):de({error:!0,text:`That code is not valid.`})},J=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&d.renameSaveSlot(e.id,t)},Ee=e=>{F&&e.isActive||window.confirm(ie(e))&&d.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},De=()=>{F||window.confirm(ae())&&d.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[Y,Oe]=(0,z.useState)(0),ke=!!M().iapAvailable,X=Pt(d.opsSamples??[],`money`),Ae=Pt(d.opsSamples??[],`prestigePoints`);return(0,B.jsx)(r,{enabled:N,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,B.jsxs)(pt,{children:[(0,B.jsx)(s,{title:`Settings`}),(0,B.jsxs)(Q,{label:`Saved Progress`,footer:!I&&(0,B.jsx)(zt,{cloudAvailable:!1,iCloudAvailable:!!P,iCloudPending:!!(n&&n.backend===void 0)}),children:[!I&&(0,B.jsx)($,{icon:`💾`,label:`Game slots`,value:d.saveSlots?.find(e=>e.isActive)?.name,children:(0,B.jsxs)(V,{"aria-label":`game slots section`,children:[(0,B.jsx)(`h2`,{children:`Game slots`}),(0,B.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(d.saveSlots??[]).map(e=>(0,B.jsxs)(mt,{$active:e.isActive,children:[(0,B.jsxs)(ht,{children:[(0,B.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,B.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:R?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,B.jsxs)(H,{children:[!e.isActive&&(0,B.jsx)(k,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>d.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,B.jsx)(S,{children:`Play`})}),(0,B.jsx)(k,{"aria-label":`rename ${e.name}`,onClick:()=>J(e),type:`button`,variant:`neutral`,children:(0,B.jsx)(S,{children:`Rename`})}),(0,B.jsx)(k,{"aria-label":`clear ${e.name}`,disabled:F&&e.isActive,onClick:()=>Ee(e),title:F&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,B.jsx)(S,{children:`Clear…`})})]})]},e.id))]})}),!1,P&&!I&&(0,B.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,B.jsx)(je,{backend:P,game:d,sync:n,slotId:d.savesMeta?.activeSlotId??`0`})},d.savesMeta?.activeSlotId),!I&&(0,B.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,B.jsx)(Pe,{game:d})})]}),(0,B.jsxs)(Q,{label:`Display`,children:[(0,B.jsx)($,{icon:`🎨`,inline:(0,B.jsx)(yt,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,B.jsx)(k,{"aria-label":`use ${e} theme`,"aria-pressed":y===e,onClick:()=>x?.(e),type:`button`,variant:y===e?`primary`:`neutral`,children:(0,B.jsx)(S,{children:t})},e))}),label:`Theme`}),w&&(0,B.jsx)($,{icon:`✦`,label:`Style`,value:l[ve]?.label??l.tens.label,children:(0,B.jsxs)(V,{"aria-label":`style settings`,children:[(0,B.jsx)(C,{as:`h2`,children:`Style`}),(0,B.jsx)(Nt,{value:ve,previewing:O,isLocked:G,prices:_e,onChange:w,onPreview:A}),ye&&(0,B.jsx)(dt,{style:O,prices:_e,onBought:w,onStop:()=>A?.(null)}),j&&!ye&&T&&!T.themeBundle&&(0,B.jsx)(ft,{price:_e.themeBundle}),(0,B.jsxs)(Ot,{children:[`Each style has a light and a dark version, picked by Theme above.`,j&&(T?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),W&&(0,B.jsx)($,{icon:`◈`,label:`App Icon`,value:W.label,onOpen:W.refresh,children:(0,B.jsx)(rt,{setting:W})}),v&&(0,B.jsx)($,{icon:`◫`,label:`Navigation side`,inline:(0,B.jsx)(yt,{role:`group`,"aria-label":`navigation side`,children:t.map(e=>(0,B.jsx)(k,{"aria-label":`Navigation on the ${e}`,"aria-pressed":_===e,onClick:()=>v(e),type:`button`,variant:_===e?`primary`:`neutral`,children:(0,B.jsx)(S,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,B.jsxs)(Q,{label:`Feedback`,children:[f?.supported&&(0,B.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,B.jsxs)(V,{"aria-label":`haptic feedback`,children:[(0,B.jsx)(`h2`,{children:`Haptics`}),(0,B.jsxs)(Ut,{children:[(0,B.jsx)(`span`,{children:`Taps`}),(0,B.jsx)(e,{type:`button`,$on:f.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":f.taps,onClick:()=>f.change(`taps`,!f.taps)})]}),(0,B.jsxs)(Ut,{children:[(0,B.jsx)(`span`,{children:`Game events`}),(0,B.jsx)(e,{type:`button`,$on:f.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":f.events,onClick:()=>f.change(`events`,!f.events)})]})]})}),D.enabled&&u&&(0,B.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${c} s`,children:(0,B.jsxs)(V,{"aria-label":`achievement notification settings`,children:[(0,B.jsx)(`h2`,{children:`Achievement notifications`}),(0,B.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,B.jsx)(fe,{seconds:c,onCommit:u}),o&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(Ut,{children:[(0,B.jsx)(`span`,{children:`Swipe to dismiss`}),(0,B.jsx)(e,{type:`button`,$on:i.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":i.swipeDismiss,onClick:()=>o(`swipeDismiss`,!i.swipeDismiss)})]}),(0,B.jsxs)(Ut,{children:[(0,B.jsx)(`span`,{children:`Tap to expand`}),(0,B.jsx)(e,{type:`button`,$on:i.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":i.tapExpand,onClick:()=>o(`tapExpand`,!i.tapExpand)})]})]})]})})]}),(0,B.jsxs)(Q,{label:`Game Tools`,children:[I&&(0,B.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,B.jsx)(Fe,{restoreBackup:d.restoreSandboxBackup,unlocked:L})}),!I&&(0,B.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,B.jsx)(Re,{changeSandbox:d.changeSandbox,onOpened:g,purchaseRevision:Y,slotId:d.savesMeta?.activeSlotId??`0`},d.savesMeta?.activeSlotId)}),be&&(0,B.jsx)($,{icon:`📜`,label:`System log`,value:L?`${K.length}`:`Locked`,children:(0,B.jsxs)(V,{"aria-label":`system log section`,children:[(0,B.jsx)(`h2`,{children:`System log`}),L?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),we.length>0&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Z,{children:`Pinned`}),(0,B.jsx)(gt,{"aria-label":`pinned purge entries`,children:we.map(e=>(0,B.jsxs)(_t,{children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,B.jsx)(`div`,{children:(0,B.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,b(e.moneyBits)]})})]}),(0,B.jsx)(k,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>d.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,B.jsx)(S,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,B.jsx)(Z,{children:`Recent history`}),q.length===0?(0,B.jsx)(Z,{children:`No purges recorded yet.`}):(0,B.jsx)(gt,{"aria-label":`system log history`,children:q.map(e=>(0,B.jsxs)(_t,{children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,B.jsx)(`div`,{children:(0,B.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,te(e.moneyBits)]})})]}),Ce.has(e.id)?(0,B.jsx)(k,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>d.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,B.jsx)(S,{children:`Unpin`})}):(0,B.jsx)(k,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Ce.size>=10,onClick:()=>d.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,B.jsx)(S,{children:`Pin`})})]},e.id))})]}):(0,B.jsxs)(Z,{children:[`History still records in the background.`,R&&` Unlock Supporter to browse past purges and pin up to 10.`,K.length>0&&` Latest: Purge #${K[0].purgeNumber} (+${K[0].pointsAwarded} PP).`]})]})}),xe&&(0,B.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>d.actions.recordEasterEgg?.(`taskManagerOpened`),value:L?null:`Locked`,children:(0,B.jsxs)(V,{"aria-label":`task manager section`,children:[(0,B.jsx)(`h2`,{children:`Task Manager`}),L?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,b(d.state.resources?.base??0),` · PP: `,d.state.purge?.points??0]}),(0,B.jsx)(Z,{children:`Bits`}),(0,B.jsx)(vt,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,B.jsx)(`path`,{d:X||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,B.jsx)(Z,{children:`Purge Points`}),(0,B.jsx)(vt,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,B.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,B.jsx)(Z,{children:R?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,B.jsxs)(Q,{label:`Purchases`,landmark:!0,children:[!1,R&&(0,B.jsx)($,{icon:`💛`,label:`Supporter`,value:L?`Unlocked`:`Free`,children:(0,B.jsxs)(V,{"aria-label":`supporter pack section`,children:[(0,B.jsx)(`h2`,{children:`Supporter pack`}),(0,B.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),L?(0,B.jsxs)(U,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(Z,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,B.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,B.jsxs)(pe,{onSubmit:Te,children:[(0,B.jsx)(me,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>le(e.target.value),placeholder:`Enter unlock code`,value:se}),(0,B.jsx)(k,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,B.jsx)(S,{children:`Redeem code`})})]})]}),ue&&(0,B.jsx)(U,{$error:ue.error,children:ue.text})]})}),ke&&(0,B.jsx)(Lt,{children:(0,B.jsx)(Yt,{children:(0,B.jsx)(Ve,{kind:`restore`,onRestored:()=>Oe(e=>e+1)})})})]}),(0,B.jsxs)(Q,{label:`About`,children:[(0,B.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,B.jsx)(Xe,{})}),(0,B.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,B.jsx)(Le,{onTermsSkimmed:()=>d.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,B.jsx)(Qt,{})]}),(0,B.jsx)(Q,{children:(0,B.jsx)($,{danger:!0,icon:`⚠`,label:I?`Reset Sandbox…`:`Reset & erase…`,children:(0,B.jsxs)(V,{"aria-label":`danger zone`,children:[(0,B.jsx)(`h2`,{children:I?`Reset Sandbox`:`Reset & erase`}),(0,B.jsx)(`p`,{children:I?`Reset Sandbox progress and start from the Byte Foundry.`:(0,B.jsxs)(B.Fragment,{children:[`Erase progress in “`,d.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,B.jsxs)(k,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:F,onClick:p,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,B.jsxs)(S,{children:[`↺ `,I?`Reset Sandbox…`:`Reset current game…`]}),(0,B.jsx)(C,{id:`settings-reset-description`,children:I?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),d.state.intro?.mainGameUnlocked&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,B.jsx)(k,{"aria-label":`Restart current Purge`,disabled:F,onClick:h,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,B.jsx)(S,{children:`↺ Restart current Purge…`})})]}),(0,B.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,B.jsxs)(k,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:F,onClick:m,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,B.jsx)(S,{children:`↺ Reformat Byte Foundry…`}),(0,B.jsx)(C,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!I&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,B.jsx)(k,{"aria-label":`Erase all game progress`,disabled:F||!1,onClick:De,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,B.jsx)(S,{children:`Erase all game progress…`})})]})]})})})]})})};export{zt as ProgressPortabilityNote,Nt as StylePicker,$t as default};