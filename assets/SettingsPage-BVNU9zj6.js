import{t as e}from"./Switch-BF9YmUyB.js";import{$r as t,A as n,Ar as r,At as i,Bt as a,D as o,Gt as s,H as c,Hr as l,Ht as u,K as d,Kt as f,Lt as p,Qr as m,R as ee,Rt as h,Ut as g,V as te,Vt as _,Wt as v,at as ne,ca as y,ci as b,ct as x,di as S,dt as re,ei as C,fi as w,hi as T,ia as E,it as D,j as ie,jt as O,k,lt as A,mi as ae,nt as j,oa as M,ra as N,rt as oe,sa as P,si as F,st as se,t as I,tt as ce,ut as L,z as le,zt as ue}from"./index-JFZtIshA.js";var R=y(P(),1),z=w(),B=E.input`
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
`,de=E.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function fe({seconds:e,onCommit:t}){let n=(0,R.useRef)(null),[r,i]=(0,R.useState)(null),a=r??e;return(0,R.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(B,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,z.jsxs)(de,{"aria-hidden":`true`,children:[(0,z.jsxs)(`span`,{children:[3,` s`]}),(0,z.jsxs)(`strong`,{children:[a,` s`]}),(0,z.jsxs)(`span`,{children:[15,` s`]})]})]})}var V=E(le)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,H=E.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,pe=E.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,me=E.input`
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
`,U=E.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,he=36e5,ge=[[1,1,`1 hour`],[4,2,`4 hours`],[12,6,`12 hours`],[24,12,`1 day`],[168,24,`1 week`]],W=e=>Number.isFinite(e)?Math.max(0,e):0,G=e=>Math.max(W(e.purge?.count),W(e.achievements?.counters?.purges)),K=e=>Math.max(W(e.intro?.capacity),W(e.intro?.foundryResetCaps?.capacity)),_e=e=>e===!0||W(e)>0,ve=e=>Object.fromEntries(Object.entries(e.daily?.results??{}).flatMap(([e,t])=>Object.entries(t??{}).filter(([,e])=>e?.won===!0).map(([t])=>[e+`/`+t,!0]))),ye=e=>Object.fromEntries(Object.entries(e.hackathon?.problems??{}).filter(([,e])=>W(e?.bestPoints)>0).map(([e,t])=>[e,t.bestPoints])),be=e=>({factoryUnlocked:!!e?.intro?.mainGameUnlocked,streamBits:W(e?.intro?.bits),streamCapacity:K(e??{}),diskSteps:W(e?.intro?.unlockedDiskSteps),factoryBits:W(e?.resources?.base),purgePoints:W(e?.purge?.points),purges:G(e??{}),reboots:W(e?.era?.count),kernels:W(e?.eons?.balance),achievements:Object.values(e?.achievements?.earned??{}).filter(_e).length,challenges:Object.values(e?.challenges?.completed??{}).filter(_e).length,sprints:Object.keys(ve(e??{})).length,problems:Object.keys(ye(e??{})).length}),xe=(e,t,n=Date.now(),r=null)=>{let i=(Array.isArray(e)?e:[]).filter(e=>e&&typeof e.key==`string`&&typeof e.version==`string`&&Number.isInteger(e.schemaVersion)&&e.schemaVersion>0&&e.schemaVersion<=t&&Number.isFinite(Date.parse(e.savedAt))),a=(r?.settled?ge.filter(([e])=>e<168):ge).map(([e,t,r])=>{let a=n-e*he;return{id:e,label:r,copy:i.filter(n=>n.key.startsWith(e+`-`)&&Date.parse(n.savedAt)<=a&&Date.parse(n.savedAt)>a-2*t*he).sort((e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt))[0]??null}});for(let[e,t]of[[`previous-device`,`Previous device copy`],[`previous-cloud`,`Previous iCloud copy`]]){let n=i.find(t=>t.key===e);n&&a.push({id:e,label:t,copy:n})}return a},Se=E.section`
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
`,q=E(H)`
  flex-wrap: nowrap;
  gap: .75rem;
  min-height: 44px;
`,Ce=E(e)`
  flex: 0 0 auto;
  height: 31px;
  position: relative;
  width: 51px;
  &::before { content: ''; inset: -7px 0; position: absolute; }
  &::after { height: 27px; left: ${e=>e.$on?`22px`:`2px`}; top: 2px; width: 27px; }
`,J=E.button`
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
`,we=E.dl`
  display: grid;
  gap: .3rem;
  margin: 0;
  > div { display: flex; flex-wrap: wrap; gap: .2rem .8rem; justify-content: space-between; }
  dd { margin: 0; }
`,Y=e=>Object.assign(Error(e),{code:e}),Te=(e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt),Ee=e=>e&&typeof e.id==`string`&&typeof e.name==`string`&&typeof e.version==`string`&&Number.isFinite(Date.parse(e.savedAt)),De=e=>Number.isFinite(Date.parse(e))?new Date(e).toLocaleString():null,Oe=e=>{let t=Math.max(0,Math.round((Date.now()-Date.parse(e))/6e4));if(t<1)return`Just now`;let n=t>=1440?[Math.floor(t/1440),`day`]:t>=60?[Math.floor(t/60),`hour`]:[t,`minute`];return new Intl.RelativeTimeFormat(void 0,{numeric:`auto`}).format(-n[0],n[1])},ke=e=>`${e.id}:${e.snapshotKey??`latest`}:${e.version}`,X=({savedAt:e})=>(0,z.jsxs)(`small`,{children:[Oe(e),` · `,(0,z.jsx)(`time`,{dateTime:e,children:De(e)})]}),Ae=({state:e})=>{let t=be(e),n=[[t.factoryUnlocked?`Factory balance`:`Data Stream balance`,C(t.factoryUnlocked?t.factoryBits:t.streamBits)],[`Stream capacity`,C(t.streamCapacity)],[`Achievements`,t.achievements],...t.factoryUnlocked?[[`Purges`,t.purges],[`Purge Points`,m(t.purgePoints)],[`Challenges cleared`,t.challenges]]:[],...t.reboots?[[`Reboots`,t.reboots]]:[],...t.sprints?[[`Sprints won`,t.sprints]]:[],...t.problems?[[`Problems scored`,t.problems]]:[]];return(0,z.jsx)(we,{children:n.map(([e,t])=>(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`dt`,{children:e}),(0,z.jsx)(`dd`,{children:t})]},e))})};function je({backend:e,game:t,slotId:n,sync:r}){let i=(0,R.useId)(),a=(0,R.useId)(),o=(0,R.useId)(),[s,c]=(0,R.useState)(!1),[l,u]=(0,R.useState)(!1),[d,f]=(0,R.useState)(null),[p,m]=(0,R.useState)(null),[h,g]=(0,R.useState)(r.deviceName),te=e=>{e.preventDefault(),k(async e=>{if(!await r.renameDevice(h))throw Y(`storage_error`);e()&&m(`Device name saved.`)})},[_,v]=(0,R.useState)(null),[y,b]=(0,R.useState)(null),[x,S]=(0,R.useState)(null),[C,w]=(0,R.useState)(()=>L(n)),T=(0,R.useRef)(0),E=(0,R.useRef)(!1),ie=(0,R.useRef)(null),O=t.savesMeta?.slots?.find(e=>e.id===n)?.name??`Game ${Number(n)+1}`;(0,R.useEffect)(()=>()=>{T.current+=1},[]);let k=async e=>{if(E.current)return;E.current=!0;let t=++T.current,r=()=>T.current===t&&A()===n;u(!0),f(null),m(null);try{await e(r)}catch(e){if(!r())return;f(ne(e?.code??`server_error`)),[`backup_changed`,`account_changed`,`save_changed`].includes(e?.code)&&(b(null),v(null),S(null))}finally{E.current=!1,T.current===t&&u(!1)}},ae=()=>k(async t=>{b(null),S(null),v(null),c(!0);let r=await e.deviceList({slotId:n});if(t()){if(typeof r?.accountToken!=`string`||!Array.isArray(r.entries))throw Y(`invalid_backup`);v({...r,entries:r.entries.filter(Ee).sort(Te)})}}),j=async t=>{if(t.id===`local-prior`){let e=L(n);if(e?.savedAt!==t.savedAt||e?.payload!==t.payload)throw Y(`save_changed`);return e.payload}if(t.schemaVersion>3)throw Y(`incompatible_backup`);let r=await e.deviceRead({slotId:n,accountToken:t.accountToken,sourceId:t.id,version:t.version,...t.snapshotKey?{snapshotKey:t.snapshotKey}:{}});if(typeof r?.payload!=`string`)throw Y(`invalid_backup`);return r.payload},M=e=>k(async t=>{b(null);let n={...e,accountToken:_?.accountToken},r=await j(n);if(!t())return;let i=re(r);if(!i.ok)throw Y(i.reason);b({...n,state:i.state})}),N=t=>k(async r=>{b(null),S(null);let i=_?.accountToken,a=await e.deviceHistory({slotId:n,accountToken:i,sourceId:t.id});if(!r())return;let o=xe((Array.isArray(a?.entries)?a.entries:[]).filter(Ee).map(e=>({...e,key:e.snapshotKey})),3);S({id:t.id,name:t.name,options:o})}),oe=()=>k(async e=>{let i=y;if(!i)return;let a=t.prepareICloudRestore();if(!a)throw Y(`save_changed`);let o=await j(i);if(!e())return;let s=a(o,!0);if(!s?.ok)throw Y(s?.reason??`storage_error`);w(L(n)),b(null),m(`Replaced progress in ${O}. The previous local save is in Snapshots.`),ie.current?.isConnected&&ie.current.focus(),r.afterCopy(i.id===_?.localId&&!i.snapshotKey?{accountToken:i.accountToken,version:i.version}:null)}),P=()=>{E.current||b(null)},F=e=>(0,z.jsx)(`li`,{children:(0,z.jsxs)(`section`,{"aria-label":e.name,children:[(0,z.jsx)(`h4`,{children:e.name}),(0,z.jsxs)(J,{"aria-label":`Review latest backup: ${e.name}`,disabled:l,onClick:()=>M(e),children:[`Latest backup `,(0,z.jsx)(X,{savedAt:e.savedAt})]}),(0,z.jsxs)(J,{disabled:l,onClick:()=>N(e),children:[`View timed snapshots: `,e.name]}),x?.id===e.id&&(0,z.jsxs)(`section`,{"aria-label":`Timed snapshots: ${x.name}`,children:[(0,z.jsx)(`h4`,{children:`Timed snapshots`}),(0,z.jsx)(`ul`,{children:x.options.map(({id:e,label:t,copy:n})=>(0,z.jsx)(`li`,{children:(0,z.jsxs)(J,{disabled:l||!n,onClick:()=>M({...n,name:x.name}),children:[t,` `,n?(0,z.jsx)(X,{savedAt:n.savedAt}):(0,z.jsx)(`small`,{children:`No saved snapshot`})]})},e))})]})]})},ke(e)),se=_?.entries??[];return(0,z.jsxs)(Se,{"aria-label":`iCloud Backup`,children:[(0,z.jsxs)(q,{children:[(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{id:i,children:`iCloud Backup`}),(0,z.jsx)(U,{id:a,children:r.busy?`Checking iCloud…`:r.linked||r.status!==`idle`?D(r.status):`Back up this device independently. Other devices keep their own progress.`}),r.linked&&De(r.savedAt)?(0,z.jsxs)(`small`,{children:[`Last backup: `,De(r.savedAt)]}):null]}),(0,z.jsx)(Ce,{type:`button`,role:`switch`,"aria-labelledby":i,"aria-describedby":a,"aria-checked":r.linked,$on:r.linked,disabled:l||r.busy,onClick:()=>void r.setEnabled(!r.linked)})]}),(0,z.jsxs)(J,{ref:ie,"aria-expanded":s,"aria-controls":o,disabled:l,onClick:()=>{s?(c(!1),b(null),S(null),f(null)):ae()},children:[`Snapshots `,(0,z.jsx)(`small`,{children:`Review this device’s backups or copy a save from another device.`})]}),s&&(0,z.jsxs)(`section`,{id:o,"aria-label":`Snapshots`,"aria-busy":l,children:[(0,z.jsxs)(`p`,{children:[`Showing backups for `,O,` (slot `,Number(n)+1,`).`]}),(0,z.jsx)(J,{disabled:l,onClick:ae,children:`Refresh iCloud backups`}),(0,z.jsx)(`h3`,{children:`This device`}),(0,z.jsxs)(`form`,{onSubmit:te,children:[(0,z.jsxs)(`label`,{children:[`Device name `,(0,z.jsx)(`input`,{value:h??``,maxLength:40,onChange:e=>g(e.target.value),placeholder:`Use Apple device type`})]}),(0,z.jsx)(J,{type:`submit`,disabled:l||(h??``).trim()===(r.deviceName??``),children:`Save device name`})]}),(0,z.jsxs)(`ul`,{children:[se.filter(e=>e.id===_?.localId).map(F),C&&(0,z.jsx)(`li`,{children:(0,z.jsxs)(J,{disabled:l,onClick:()=>M({...C,id:`local-prior`,name:`Before last replacement`}),children:[`Before last replacement `,(0,z.jsx)(X,{savedAt:C.savedAt})]})})]}),(0,z.jsx)(`h3`,{children:`Other devices`}),(0,z.jsx)(`ul`,{children:se.filter(e=>e.id!==_?.localId).map(F)}),_&&!se.some(e=>e.id!==_.localId)&&(0,z.jsx)(`p`,{children:`No other device backups yet.`})]}),(0,z.jsx)(ee,{open:!!y,title:y?`Review ${y.name}`:`Review snapshot`,confirmLabel:`Replace progress on this device`,confirmVariant:`danger`,confirmDisabled:l,cancelDisabled:l,trackCancellation:!1,onConfirm:oe,onCancel:P,children:y&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(X,{savedAt:y.savedAt}),(0,z.jsx)(Ae,{state:y.state}),(0,z.jsxs)(`p`,{children:[`Replacing progress overwrites `,O,` on this device only. The source does not change. A copy of your current progress is kept on this device.`]}),d&&(0,z.jsx)(U,{role:`alert`,children:d})]})}),l&&(0,z.jsx)(U,{role:`status`,children:`Checking iCloud…`}),d&&!y&&(0,z.jsx)(U,{role:`alert`,children:d}),p&&(0,z.jsx)(U,{role:`status`,children:p})]})}var Me=E.textarea`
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
`,Ne={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Pe=({game:e})=>{let[t,n]=(0,R.useState)(``),[r,i]=(0,R.useState)(null);return(0,z.jsxs)(V,{"aria-label":`back up progress section`,children:[(0,z.jsx)(`h2`,{children:`Back up progress`}),(0,z.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,z.jsxs)(H,{children:[(0,z.jsx)(F,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,z.jsx)(b,{children:`Copy backup`})}),(0,z.jsx)(F,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,z.jsx)(b,{children:`Download file`})})]}),t&&(0,z.jsx)(Me,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,z.jsx)(U,{$error:r.error,role:`status`,children:r.text})]})},Fe=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,R.useState)(``),[i,a]=(0,R.useState)(null),[o,s]=(0,R.useState)(!1),c=(0,R.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:Ne[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,z.jsxs)(V,{"aria-label":`sandbox tools section`,children:[(0,z.jsx)(`h2`,{children:`Restore backup`}),(0,z.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Me,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,z.jsxs)(H,{children:[(0,z.jsx)(F,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,z.jsx)(b,{children:`Choose file…`})}),(0,z.jsx)(F,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,z.jsx)(b,{children:`Restore backup`})}),(0,z.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,z.jsx)(U,{$error:i.error,role:`status`,children:i.text})]}):(0,z.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},Ie=E.div`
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
`,Le=({onTermsSkimmed:e,service:t=i()})=>{let[n,r]=(0,R.useState)(!1),[o,s]=(0,R.useState)(!1),[c,l]=(0,R.useState)(!1);(0,R.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let u=async()=>{s(!0),l(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),l(!e.ok)}catch{l(!0)}finally{s(!1)}},d=(0,R.useRef)(null),f=(0,R.useRef)(!1),p=(0,R.useRef)(e);return p.current=e,(0,R.useEffect)(()=>{let e=()=>{d.current!==null&&(document.visibilityState===`hidden`?f.current=!0:(f.current&&Date.now()-d.current<=3e3&&p.current?.(),d.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,z.jsxs)(V,{"aria-label":`legal section`,children:[(0,z.jsx)(`h2`,{children:`Legal`}),(0,z.jsxs)(Ie,{children:[(0,z.jsx)(`a`,{href:h,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,z.jsx)(`a`,{href:a,onClick:()=>{d.current=Date.now(),f.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,z.jsx)(F,{disabled:o,onClick:u,type:`button`,variant:`neutral`,children:(0,z.jsx)(b,{children:`Ad privacy options`})}),c&&(0,z.jsx)(U,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Re=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,R.useState)(!1),[o,s]=(0,R.useState)(!0),[c,l]=(0,R.useState)(!1),[u,d]=(0,R.useState)(!1),[f,p]=(0,R.useState)(``),[m,h]=(0,R.useState)(!1);(0,R.useEffect)(()=>{let e=!0;return l(!1),p(``),Promise.all([I(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),l(!0))}).catch(()=>{e&&p(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let g=async n=>{h(!1),d(!0),p(``);try{let r=await e(n);r.ok?t?.():r.reason===`sandbox_exists`?a(!0):p(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)}catch{p(`Could not open Sandbox.`)}finally{d(!1)}};return(0,z.jsxs)(V,{"aria-label":`sandbox section`,children:[(0,z.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,z.jsxs)(H,{children:[i&&(0,z.jsx)(F,{disabled:u,onClick:()=>g(`resume`),type:`button`,variant:`primary`,children:(0,z.jsx)(b,{children:`Resume Sandbox`})}),(0,z.jsx)(F,{disabled:u,onClick:()=>i?h(!0):g(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,z.jsx)(b,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,c&&!1,(0,z.jsx)(U,{$error:!!f,role:`status`,hidden:c&&!f,children:f||!c&&`Checking Sandbox…`}),(0,z.jsx)(ee,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>h(!1),onConfirm:()=>g(`replace`),open:m,title:`Replace Sandbox?`,children:(0,z.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},ze=E(F)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,Be=E.span`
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
`,Ve=({kind:e,price:t,service:n=i(),onRestored:r})=>{let[a,o]=(0,R.useState)(!1),[s,c]=(0,R.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{o(!0),c(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{o(!1)}};return l?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(H,{children:(0,z.jsx)(F,{disabled:a,onClick:f,type:`button`,variant:`ghost`,children:(0,z.jsx)(b,{children:a?`Restoring…`:d})})}),s&&(0,z.jsx)(U,{$error:s.error,role:`status`,children:s.text})]}):(0,z.jsxs)(`div`,{children:[(0,z.jsx)(ze,{disabled:a,onClick:f,type:`button`,variant:`neutral`,children:a?`Opening Store…`:(0,z.jsxs)(Be,{children:[d,t&&(0,z.jsx)(`small`,{children:t})]})}),s&&(0,z.jsx)(U,{$error:s.error,role:`status`,children:s.text})]})},He=E.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,Ue=E.span`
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
`,We=E.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,Ge=E.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ke=E.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,qe=E.div`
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
`,Je=E.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Ye=E.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Xe=({service:e=i(),version:t=O})=>{let[n,r]=(0,R.useState)([]),[a,s]=(0,R.useState)(!1);return(0,R.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,z.jsxs)(V,{"aria-label":`about section`,children:[(0,z.jsx)(`h2`,{children:`About`}),(0,z.jsxs)(He,{children:[(0,z.jsx)(Ue,{"aria-hidden":`true`,children:`10`}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(We,{children:`TENS`}),(0,z.jsx)(Ge,{children:`The Exponential Number Sequence`}),(0,z.jsxs)(Ge,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,z.jsxs)(Ke,{children:[(0,z.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,z.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,z.jsxs)(qe,{children:[(0,z.jsx)(`button`,{type:`button`,onClick:()=>s(!0),children:`What’s new`}),(0,z.jsx)(`a`,{href:ue,target:`_blank`,rel:`noopener noreferrer`,children:`TENS Website`}),(0,z.jsx)(`a`,{href:`${ue}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`})]}),n.length>0&&(0,z.jsxs)(Je,{"aria-label":`Support TENS`,role:`group`,children:[(0,z.jsx)(`h3`,{children:`Support TENS`}),(0,z.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,z.jsx)(Ye,{children:n.map(({key:t,price:n})=>(0,z.jsx)(Ve,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),a&&(0,z.jsx)(o,{version:t,initialView:`full`,onClose:()=>s(!1)})]})},Ze=()=>null,Qe=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],$e=e=>Qe.find(t=>t.id===e)?.name??`Custom`,et=E.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,tt=E(F)`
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
`;function nt(){let[e]=(0,R.useState)(Ze),[t,n]=(0,R.useState)(null),[r,i]=(0,R.useState)(!1),[a,o]=(0,R.useState)(``),s=(0,R.useRef)(0),c=(0,R.useRef)(!1),l=(0,R.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,R.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:$e(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function rt({setting:e}){return(0,z.jsxs)(V,{"aria-label":`App icon choices`,children:[(0,z.jsx)(`h2`,{children:`App Icon`}),(0,z.jsx)(et,{role:`group`,"aria-label":`Home Screen icon`,children:Qe.map(({id:t,name:n,detail:r,image:i})=>(0,z.jsxs)(tt,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,z.jsx)(`img`,{alt:``,src:i}),(0,z.jsx)(`span`,{children:n}),t==="default"&&(0,z.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,z.jsx)(U,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,z.jsx)(U,{role:`alert`,children:e.error})]})}var it=Object.freeze([...p.map(_),`themeBundle`]),at=(e,t=i())=>{let[n,r]=(0,R.useState)({});return(0,R.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(it)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},ot=E.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,st=`The store could not complete that. Please try again.`,ct=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,lt=e=>e?`All themes · ${e}`:`All themes`,ut=(e,t)=>{let[n,r]=(0,R.useState)(!1),[i,a]=(0,R.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:st})}catch{a({error:!0,text:st})}finally{r(!1)}}}},dt=({style:e,prices:t={},onBought:n,onStop:r,service:a=i()})=>{let{busy:o,status:s,setStatus:c,run:l}=ut(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=g[e],d=t[_(e)];return(0,R.useEffect)(()=>{c(null)},[e,c]),(0,z.jsxs)(ot,{"aria-label":`theme shop`,children:[(0,z.jsxs)(U,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,z.jsxs)(H,{children:[(0,z.jsx)(F,{"aria-label":`buy ${u} style`,disabled:o,onClick:()=>l(()=>a.purchase(_(e))),type:`button`,variant:`primary`,children:(0,z.jsx)(b,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,z.jsx)(F,{"aria-label":`buy all themes`,disabled:o,onClick:()=>l(()=>a.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,z.jsx)(b,{children:lt(t.themeBundle)})})]}),(0,z.jsxs)(H,{children:[(0,z.jsx)(F,{"aria-label":`restore purchases`,disabled:o,onClick:()=>l(()=>a.restore()),type:`button`,variant:`ghost`,children:(0,z.jsx)(b,{children:`Restore purchases`})}),(0,z.jsx)(F,{"aria-label":`stop preview`,disabled:o,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,z.jsx)(b,{children:`Stop preview`})})]}),(0,z.jsx)(U,{children:ct}),s&&(0,z.jsx)(U,{$error:s.error,role:`status`,children:s.text})]})},ft=({price:e,service:t=i()})=>{let n=e=>!!e?.themeBundle,[r,a]=(0,R.useState)(!1),{busy:o,status:s,run:c}=ut(()=>a(!0),n);return r?(0,z.jsx)(U,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,z.jsxs)(ot,{"aria-label":`all themes`,children:[(0,z.jsx)(H,{children:(0,z.jsx)(F,{"aria-label":`buy all themes`,disabled:o,onClick:()=>c(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,z.jsx)(b,{children:lt(e)})})}),(0,z.jsx)(U,{children:ct}),s&&(0,z.jsx)(U,{$error:s.error,role:`status`,children:s.text})]})},pt=E.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,mt=E(H)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,ht=E.div`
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
`,gt=E.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,_t=E.li`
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
`,vt=E.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Z=E.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,yt=E.div`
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
`,bt=E.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,xt=E.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,St=E.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Ct=E.button`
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
`,wt=E.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,Tt=E.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Et=E.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Dt=E.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Ot=E.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,kt=E.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,At=Object.freeze({}),jt=()=>!1,Mt=v.map(e=>({...e,styles:e.styles.filter(e=>j(e))})).filter(e=>e.styles.length>0),Nt=(0,R.memo)(({value:e,previewing:t=null,isLocked:n=jt,prices:r=At,onChange:i,onPreview:a})=>{let o=M();return(0,z.jsx)(xt,{role:`group`,"aria-label":`theme style`,children:Mt.map(c=>(0,z.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${c.id}`,children:[(0,z.jsx)(St,{id:`style-section-${c.id}`,children:c.label}),(0,z.jsx)(bt,{children:c.styles.map(c=>{let l=f[`${c}:${o?.mode}`]??s(o?.mode,c),{label:u,description:d}=g[c],p=n(c),m=(t??e)===c;return(0,z.jsxs)(Ct,{$preview:l,$selected:m,"aria-label":p?`preview ${u} style (locked)`:`use ${u} style`,"aria-pressed":m,onClick:()=>p?a?.(c):i?.(c),type:`button`,children:[(0,z.jsxs)(wt,{"aria-hidden":`true`,$preview:l,children:[(0,z.jsx)(Tt,{$color:l.color.accent,$glow:!!l.game}),(0,z.jsx)(Tt,{$color:l.color.good,$width:`1.4rem`}),(0,z.jsx)(Tt,{$color:l.color.warn})]}),(0,z.jsxs)(Et,{children:[m&&(0,z.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),u]}),(0,z.jsx)(Dt,{$preview:l,children:d}),p&&(0,z.jsxs)(kt,{$preview:l,children:[`🔒 `,r[`theme:${c}`]??`Locked`]})]},c)})})]},c.id))})});Nt.displayName=`StylePicker`;var Pt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},Ft=E.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,It=E.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${ae}
`,Q=({label:e,landmark:t=!1,footer:n,children:r})=>R.Children.toArray(r).length===0?null:(0,z.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,z.jsx)(Ft,{children:e}),(0,z.jsx)(It,{children:r}),n]}),Lt=E.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Rt=E.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,zt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,z.jsx)(Rt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),Bt=N`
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
`,Vt=E.button`
  ${Bt}
  cursor: pointer;
  ${e=>e.$selected&&N`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Ht=E.div`
  ${Bt}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,Ut=E.div`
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
`,Wt=E.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Gt=E.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,Kt=E.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,qt=E.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Jt=E.div`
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
`,Yt=E(Jt)`
  border-top: 0;
`,Xt=E(Jt)`
  ${e=>e.$panel&&N`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,z.jsx)(Lt,{children:(0,z.jsxs)(Ht,{$danger:r,children:[(0,z.jsx)(Wt,{"aria-hidden":`true`,children:e}),(0,z.jsx)(Gt,{children:t}),i]})}):(0,z.jsx)(Zt,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Zt=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:l,render:u,controls:d}=c(t,{title:t}),f=(0,R.useId)(),p=n!=null&&n!==``;return(0,z.jsxs)(Lt,{children:[(0,z.jsxs)(Vt,{$danger:r,$selected:s&&o,"aria-controls":d,"aria-expanded":o,"aria-describedby":p?f:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),l(e)},type:`button`,children:[(0,z.jsx)(Wt,{"aria-hidden":`true`,children:e}),(0,z.jsx)(Gt,{children:t}),p&&(0,z.jsx)(Kt,{id:f,children:n}),(0,z.jsx)(qt,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),u((0,z.jsx)(Xt,{$panel:s,children:a}))]})},Qt=(0,R.memo)(function(){let[e,t]=(0,R.useState)(()=>n(k(new Date)));return(0,R.useEffect)(()=>{let e,r=()=>{window.clearTimeout(e);let i=new Date;t(n(k(i)));let a=new Date(i.getFullYear(),i.getMonth(),i.getDate()+1);e=window.setTimeout(r,a.getTime()-i.getTime())},i=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&r()};return document.addEventListener(`visibilitychange`,r),window.addEventListener(`pageshow`,r),window.addEventListener(`storage`,i),r(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,r),window.removeEventListener(`pageshow`,r),window.removeEventListener(`storage`,i)}},[]),e?(0,z.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,z.jsxs)(V,{"aria-label":`today’s thought`,children:[(0,z.jsx)(`h2`,{children:`Thought for the day`}),(0,z.jsx)(`p`,{children:e})]})}):null}),$t=({iCloudSync:n,achievementGestures:a,onAchievementGestureChange:o,achievementNotificationSeconds:s,onAchievementNotificationSecondsChange:c,game:f,gameHaptics:p,onReset:m,onResetByteFoundry:ee,onRestartPurge:h,onSandboxOpened:_,navSide:v=`left`,onNavSideChange:ne,themePreference:y=`system`,onThemePreferenceChange:re,themeStyle:w=u,onThemeStyleChange:E,themeEntitlements:D=null,themePreview:O=null,onThemePreviewChange:k,themesForSale:A=ce,tabletSinglePage:ae=!1})=>{let M=n?.backend??null,N=l(f.state),P=!!f.sandboxActive,I=f.supporterUnlocked,L=!P,[le,ue]=(0,R.useState)(``),[B,de]=(0,R.useState)(null),[he,ge]=(0,R.useState)(!1),W=nt(),G=(0,R.useCallback)(e=>!oe(e,D,A),[D,A]),K=at(A&&!!E),_e=!j(w)||G(w)?u:w,ve=!!(O&&j(O)&&G(O));(0,R.useEffect)(()=>()=>k?.(null),[k]);let ye=r(f.state,{kind:`googolReached`}),be=r(f.state,{kind:`storageUnlocked`}),xe=f.state.prestigeMuseum??{history:[],pinnedIds:[]},Se=new Set(xe.pinnedIds??[]),q=xe.history??[],Ce=q.filter(e=>Se.has(e.id)),J=I?q:q.slice(0,1),we=e=>{e.preventDefault();let t=f.redeemUnlockCode(le);t.ok?(ue(``),de({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):de({error:!0,text:`That code is not valid.`})},Y=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&f.renameSaveSlot(e.id,t)},Te=e=>{N&&e.isActive||window.confirm(se(e))&&f.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},Ee=()=>{N||window.confirm(x())&&f.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[De,Oe]=(0,R.useState)(0),ke=!!i().iapAvailable,X=Pt(f.opsSamples??[],`money`),Ae=Pt(f.opsSamples??[],`prestigePoints`);return(0,z.jsx)(te,{enabled:ae,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,z.jsxs)(pt,{children:[(0,z.jsx)(d,{title:`Settings`}),(0,z.jsxs)(Q,{label:`Saved Progress`,footer:!P&&(0,z.jsx)(zt,{cloudAvailable:!1,iCloudAvailable:!!M,iCloudPending:!!(n&&n.backend===void 0)}),children:[!P&&(0,z.jsx)($,{icon:`💾`,label:`Game slots`,value:f.saveSlots?.find(e=>e.isActive)?.name,children:(0,z.jsxs)(V,{"aria-label":`game slots section`,children:[(0,z.jsx)(`h2`,{children:`Game slots`}),(0,z.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(f.saveSlots??[]).map(e=>(0,z.jsxs)(mt,{$active:e.isActive,children:[(0,z.jsxs)(ht,{children:[(0,z.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,z.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:L?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,z.jsxs)(H,{children:[!e.isActive&&(0,z.jsx)(F,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>f.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,z.jsx)(b,{children:`Play`})}),(0,z.jsx)(F,{"aria-label":`rename ${e.name}`,onClick:()=>Y(e),type:`button`,variant:`neutral`,children:(0,z.jsx)(b,{children:`Rename`})}),(0,z.jsx)(F,{"aria-label":`clear ${e.name}`,disabled:N&&e.isActive,onClick:()=>Te(e),title:N&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,z.jsx)(b,{children:`Clear…`})})]})]},e.id))]})}),!1,M&&!P&&(0,z.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,z.jsx)(je,{backend:M,game:f,sync:n,slotId:f.savesMeta?.activeSlotId??`0`})},f.savesMeta?.activeSlotId),!P&&(0,z.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,z.jsx)(Pe,{game:f})})]}),(0,z.jsxs)(Q,{label:`Display`,children:[(0,z.jsx)($,{icon:`🎨`,inline:(0,z.jsx)(yt,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,z.jsx)(F,{"aria-label":`use ${e} theme`,"aria-pressed":y===e,onClick:()=>re?.(e),type:`button`,variant:y===e?`primary`:`neutral`,children:(0,z.jsx)(b,{children:t})},e))}),label:`Theme`}),E&&(0,z.jsx)($,{icon:`✦`,label:`Style`,value:g[_e]?.label??g.tens.label,children:(0,z.jsxs)(V,{"aria-label":`style settings`,children:[(0,z.jsx)(S,{as:`h2`,children:`Style`}),(0,z.jsx)(Nt,{value:_e,previewing:O,isLocked:G,prices:K,onChange:E,onPreview:k}),ve&&(0,z.jsx)(dt,{style:O,prices:K,onBought:E,onStop:()=>k?.(null)}),A&&!ve&&D&&!D.themeBundle&&(0,z.jsx)(ft,{price:K.themeBundle}),(0,z.jsxs)(Ot,{children:[`Each style has a light and a dark version, picked by Theme above.`,A&&(D?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),W&&(0,z.jsx)($,{icon:`◈`,label:`App Icon`,value:W.label,onOpen:W.refresh,children:(0,z.jsx)(rt,{setting:W})}),ne&&(0,z.jsx)($,{icon:`◫`,label:`Navigation side`,inline:(0,z.jsx)(yt,{role:`group`,"aria-label":`navigation side`,children:ie.map(e=>(0,z.jsx)(F,{"aria-label":`Navigation on the ${e}`,"aria-pressed":v===e,onClick:()=>ne(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,z.jsx)(b,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,z.jsxs)(Q,{label:`Feedback`,children:[p?.supported&&(0,z.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,z.jsxs)(V,{"aria-label":`haptic feedback`,children:[(0,z.jsx)(`h2`,{children:`Haptics`}),(0,z.jsxs)(Ut,{children:[(0,z.jsx)(`span`,{children:`Taps`}),(0,z.jsx)(e,{type:`button`,$on:p.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":p.taps,onClick:()=>p.change(`taps`,!p.taps)})]}),(0,z.jsxs)(Ut,{children:[(0,z.jsx)(`span`,{children:`Game events`}),(0,z.jsx)(e,{type:`button`,$on:p.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":p.events,onClick:()=>p.change(`events`,!p.events)})]})]})}),T.enabled&&c&&(0,z.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${s} s`,children:(0,z.jsxs)(V,{"aria-label":`achievement notification settings`,children:[(0,z.jsx)(`h2`,{children:`Achievement notifications`}),(0,z.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,z.jsx)(fe,{seconds:s,onCommit:c}),o&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(Ut,{children:[(0,z.jsx)(`span`,{children:`Swipe to dismiss`}),(0,z.jsx)(e,{type:`button`,$on:a.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":a.swipeDismiss,onClick:()=>o(`swipeDismiss`,!a.swipeDismiss)})]}),(0,z.jsxs)(Ut,{children:[(0,z.jsx)(`span`,{children:`Tap to expand`}),(0,z.jsx)(e,{type:`button`,$on:a.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":a.tapExpand,onClick:()=>o(`tapExpand`,!a.tapExpand)})]})]})]})})]}),(0,z.jsxs)(Q,{label:`Game Tools`,children:[P&&(0,z.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,z.jsx)(Fe,{restoreBackup:f.restoreSandboxBackup,unlocked:I})}),!P&&(0,z.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,z.jsx)(Re,{changeSandbox:f.changeSandbox,onOpened:_,purchaseRevision:De,slotId:f.savesMeta?.activeSlotId??`0`},f.savesMeta?.activeSlotId)}),ye&&(0,z.jsx)($,{icon:`📜`,label:`System log`,value:I?`${q.length}`:`Locked`,children:(0,z.jsxs)(V,{"aria-label":`system log section`,children:[(0,z.jsx)(`h2`,{children:`System log`}),I?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ce.length>0&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Z,{children:`Pinned`}),(0,z.jsx)(gt,{"aria-label":`pinned purge entries`,children:Ce.map(e=>(0,z.jsxs)(_t,{children:[(0,z.jsxs)(`div`,{children:[(0,z.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,z.jsx)(`div`,{children:(0,z.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,C(e.moneyBits)]})})]}),(0,z.jsx)(F,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,z.jsx)(b,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,z.jsx)(Z,{children:`Recent history`}),J.length===0?(0,z.jsx)(Z,{children:`No purges recorded yet.`}):(0,z.jsx)(gt,{"aria-label":`system log history`,children:J.map(e=>(0,z.jsxs)(_t,{children:[(0,z.jsxs)(`div`,{children:[(0,z.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,z.jsx)(`div`,{children:(0,z.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,t(e.moneyBits)]})})]}),Se.has(e.id)?(0,z.jsx)(F,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,z.jsx)(b,{children:`Unpin`})}):(0,z.jsx)(F,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Se.size>=10,onClick:()=>f.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,z.jsx)(b,{children:`Pin`})})]},e.id))})]}):(0,z.jsxs)(Z,{children:[`History still records in the background.`,L&&` Unlock Supporter to browse past purges and pin up to 10.`,q.length>0&&` Latest: Purge #${q[0].purgeNumber} (+${q[0].pointsAwarded} PP).`]})]})}),be&&(0,z.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>f.actions.recordEasterEgg?.(`taskManagerOpened`),value:I?null:`Locked`,children:(0,z.jsxs)(V,{"aria-label":`task manager section`,children:[(0,z.jsx)(`h2`,{children:`Task Manager`}),I?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,C(f.state.resources?.base??0),` · PP: `,f.state.purge?.points??0]}),(0,z.jsx)(Z,{children:`Bits`}),(0,z.jsx)(vt,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,z.jsx)(`path`,{d:X||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,z.jsx)(Z,{children:`Purge Points`}),(0,z.jsx)(vt,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,z.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,z.jsx)(Z,{children:L?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,z.jsxs)(Q,{label:`Purchases`,landmark:!0,children:[!1,L&&(0,z.jsx)($,{icon:`💛`,label:`Supporter`,value:I?`Unlocked`:`Free`,children:(0,z.jsxs)(V,{"aria-label":`supporter pack section`,children:[(0,z.jsx)(`h2`,{children:`Supporter pack`}),(0,z.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),I?(0,z.jsxs)(U,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(Z,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,z.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,z.jsxs)(pe,{onSubmit:we,children:[(0,z.jsx)(me,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>ue(e.target.value),placeholder:`Enter unlock code`,value:le}),(0,z.jsx)(F,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,z.jsx)(b,{children:`Redeem code`})})]})]}),B&&(0,z.jsx)(U,{$error:B.error,children:B.text})]})}),ke&&(0,z.jsx)(Lt,{children:(0,z.jsx)(Yt,{children:(0,z.jsx)(Ve,{kind:`restore`,onRestored:()=>Oe(e=>e+1)})})})]}),(0,z.jsxs)(Q,{label:`About`,children:[(0,z.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,z.jsx)(Xe,{})}),(0,z.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,z.jsx)(Le,{onTermsSkimmed:()=>f.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,z.jsx)(Qt,{})]}),(0,z.jsx)(Q,{children:(0,z.jsx)($,{danger:!0,icon:`⚠`,label:P?`Reset Sandbox…`:`Reset & erase…`,children:(0,z.jsxs)(V,{"aria-label":`danger zone`,children:[(0,z.jsx)(`h2`,{children:P?`Reset Sandbox`:`Reset & erase`}),(0,z.jsx)(`p`,{children:P?`Reset Sandbox progress and start from the Byte Foundry.`:(0,z.jsxs)(z.Fragment,{children:[`Erase progress in “`,f.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,z.jsxs)(F,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:N,onClick:m,title:N?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,z.jsxs)(b,{children:[`↺ `,P?`Reset Sandbox…`:`Reset current game…`]}),(0,z.jsx)(S,{id:`settings-reset-description`,children:P?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),f.state.intro?.mainGameUnlocked&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,z.jsx)(F,{"aria-label":`Restart current Purge`,disabled:N,onClick:h,title:N?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,z.jsx)(b,{children:`↺ Restart current Purge…`})})]}),(0,z.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,z.jsxs)(F,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:N,onClick:ee,title:N?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,z.jsx)(b,{children:`↺ Reformat Byte Foundry…`}),(0,z.jsx)(S,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!P&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,z.jsx)(F,{"aria-label":`Erase all game progress`,disabled:N||!1,onClick:Ee,title:N?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,z.jsx)(b,{children:`Erase all game progress…`})})]})]})})})]})})};export{zt as ProgressPortabilityNote,Nt as StylePicker,$t as default};