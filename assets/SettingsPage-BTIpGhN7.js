import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Switch-CM-aH-8G.js";import{Bt as n,F as r,G as i,Gt as a,H as o,Ht as s,Jt as c,K as l,Kt as u,N as d,Nt as f,P as p,Pt as m,Si as h,Sr as g,Ti as ee,U as te,Ut as _,Vt as v,Wt as y,X as b,Yt as x,_a as S,_i as C,at as ne,ct as w,dt as re,ga as T,ha as E,ht as D,ii as O,j as k,jr as A,lt as ie,mt as j,n as M,oi as N,ot as P,pa as F,pt as ae,qt as oe,st as se,t as ce,vi as I,wi as L,xi as le}from"./index-CptnL0N4.js";var R=e(S(),1),z=h(),ue=F.input`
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
`,B=F.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function de({seconds:e,onCommit:t}){let n=(0,R.useRef)(null),[r,i]=(0,R.useState)(null),a=r??e;return(0,R.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(ue,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,z.jsxs)(B,{"aria-hidden":`true`,children:[(0,z.jsxs)(`span`,{children:[3,` s`]}),(0,z.jsxs)(`strong`,{children:[a,` s`]}),(0,z.jsxs)(`span`,{children:[15,` s`]})]})]})}var V=F(te)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,H=F.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,U=F.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,W=F.input`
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
`,G=F.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,fe={another_device_active:`Another device is editing this account.`,account_changed:`Reconnect to your Game Center account.`,pending_operation_superseded:`Another device changed this account. Your previous request needs reconciliation.`,pending_operation:`Waiting for the previous online change.`,invalid_slot_name:`Enter a valid game name.`,online_slot_locked:`This game is not unlocked on native.`};function pe({account:e,slotId:t}){let[n,r]=(0,R.useState)(null),[i,a]=(0,R.useState)(``),[o,s]=(0,R.useState)(!1),[c,l]=(0,R.useState)(null),u=(0,R.useCallback)(async(n=!1)=>{if(!e){l(`not_configured`);return}s(!0);let i=await e.refresh({takeover:n});s(!1),i.ok?(r(i.status),a(i.status.names[t]??``),l(null)):l(i.reason)},[e,t]);(0,R.useEffect)(()=>{u()},[u]);let d=n?.names[t],f=!!(d&&i.trim()!==d),p=M(i.trim());return(0,z.jsxs)(V,{"aria-label":`online game slots`,children:[(0,z.jsx)(`h2`,{children:`Game slots`}),n&&ce(n.names).map(e=>(0,z.jsxs)(H,{role:`group`,"aria-label":e.name,children:[(0,z.jsx)(`strong`,{children:e.name}),(0,z.jsx)(G,{children:e.unlocked&&e.id===t?`Active`:`Locked`})]},e.id)),d?(0,z.jsxs)(U,{onSubmit:async n=>{if(n.preventDefault(),o||!f||!p||c||!e)return;s(!0);let u=await e.renameSlot(t,i);s(!1),u.ok?(r(u.status),a(u.status.names[t]),l(null)):l(u.reason)},children:[(0,z.jsx)(W,{"aria-label":`Game name`,value:i,disabled:o||!!c,onChange:e=>a(e.target.value),maxLength:128,autoComplete:`off`}),f&&(0,z.jsx)(C,{type:`submit`,variant:`primary`,disabled:o||!p||!!c,children:(0,z.jsx)(I,{children:`Save`})})]}):!c&&(0,z.jsx)(G,{children:`Checking online progress…`}),o&&d&&(0,z.jsx)(G,{role:`status`,children:`Saving…`}),c&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(G,{$error:!0,role:`alert`,children:fe[c]??`Could not confirm the online account.`}),(0,z.jsx)(C,{type:`button`,variant:`neutral`,disabled:o,onClick:()=>void u(c===`another_device_active`),children:(0,z.jsx)(I,{children:c===`another_device_active`?`Continue here`:`Reconnect`})})]})]})}var K=36e5,me=[[1,1,`1 hour`],[4,2,`4 hours`],[12,6,`12 hours`],[24,12,`1 day`],[168,24,`1 week`]],q=e=>Number.isFinite(e)?Math.max(0,e):0,he=e=>Math.max(q(e.purge?.count),q(e.achievements?.counters?.purges)),ge=e=>Math.max(q(e.intro?.capacity),q(e.intro?.foundryResetCaps?.capacity)),_e=e=>e===!0||q(e)>0,ve=e=>Object.fromEntries(Object.entries(e.daily?.results??{}).flatMap(([e,t])=>Object.entries(t??{}).filter(([,e])=>e?.won===!0).map(([t])=>[e+`/`+t,!0]))),ye=e=>Object.fromEntries(Object.entries(e.hackathon?.problems??{}).filter(([,e])=>q(e?.bestPoints)>0).map(([e,t])=>[e,t.bestPoints])),be=e=>({factoryUnlocked:!!e?.intro?.mainGameUnlocked,streamBits:q(e?.intro?.bits),streamCapacity:ge(e??{}),diskSteps:q(e?.intro?.unlockedDiskSteps),factoryBits:q(e?.resources?.base),purgePoints:q(e?.purge?.points),purges:he(e??{}),reboots:q(e?.era?.count),kernels:q(e?.eons?.balance),achievements:Object.values(e?.achievements?.earned??{}).filter(_e).length,challenges:Object.values(e?.challenges?.completed??{}).filter(_e).length,sprints:Object.keys(ve(e??{})).length,problems:Object.keys(ye(e??{})).length}),xe=(e,t,n=Date.now(),r=null)=>{let i=(Array.isArray(e)?e:[]).filter(e=>e&&typeof e.key==`string`&&typeof e.version==`string`&&Number.isInteger(e.schemaVersion)&&e.schemaVersion>0&&e.schemaVersion<=t&&Number.isFinite(Date.parse(e.savedAt))),a=(r?.settled?me.filter(([e])=>e<168):me).map(([e,t,r])=>{let a=n-e*K;return{id:e,label:r,copy:i.filter(n=>n.key.startsWith(e+`-`)&&Date.parse(n.savedAt)<=a&&Date.parse(n.savedAt)>a-2*t*K).sort((e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt))[0]??null}});for(let[e,t]of[[`previous-device`,`Previous device copy`],[`previous-cloud`,`Previous iCloud copy`]]){let n=i.find(t=>t.key===e);n&&a.push({id:e,label:t,copy:n})}return a},Se=F.section`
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
`,Ce=F(H)`
  flex-wrap: nowrap;
  gap: .75rem;
  min-height: 44px;
`,J=F.button`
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
`,we=F.dl`
  display: grid;
  gap: .3rem;
  margin: 0;
  > div { display: flex; flex-wrap: wrap; gap: .2rem .8rem; justify-content: space-between; }
  dd { margin: 0; }
`,Y=e=>Object.assign(Error(e),{code:e}),Te=(e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt),Ee=e=>e&&typeof e.id==`string`&&typeof e.name==`string`&&typeof e.version==`string`&&Number.isFinite(Date.parse(e.savedAt)),De=e=>Number.isFinite(Date.parse(e))?new Date(e).toLocaleString():null,Oe=e=>{let t=Math.max(0,Math.round((Date.now()-Date.parse(e))/6e4));if(t<1)return`Just now`;let n=t>=1440?[Math.floor(t/1440),`day`]:t>=60?[Math.floor(t/60),`hour`]:[t,`minute`];return new Intl.RelativeTimeFormat(void 0,{numeric:`auto`}).format(-n[0],n[1])},ke=e=>`${e.id}:${e.snapshotKey??`latest`}:${e.version}`,X=({savedAt:e})=>(0,z.jsxs)(`small`,{children:[Oe(e),` · `,(0,z.jsx)(`time`,{dateTime:e,children:De(e)})]}),Ae=({state:e})=>{let t=be(e),n=[[t.factoryUnlocked?`Factory balance`:`Data Stream balance`,N(t.factoryUnlocked?t.factoryBits:t.streamBits)],[`Stream capacity`,N(t.streamCapacity)],[`Achievements`,t.achievements],...t.factoryUnlocked?[[`Purges`,t.purges],[`Purge Points`,O(t.purgePoints)],[`Challenges cleared`,t.challenges]]:[],...t.reboots?[[`Reboots`,t.reboots]]:[],...t.sprints?[[`Sprints won`,t.sprints]]:[],...t.problems?[[`Problems scored`,t.problems]]:[]];return(0,z.jsx)(we,{children:n.map(([e,t])=>(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`dt`,{children:e}),(0,z.jsx)(`dd`,{children:t})]},e))})};function je({backend:e,game:t,slotId:n,sync:r}){let i=(0,R.useId)(),a=(0,R.useId)(),s=(0,R.useId)(),[c,l]=(0,R.useState)(!1),[u,d]=(0,R.useState)(!1),[f,p]=(0,R.useState)(null),[m,h]=(0,R.useState)(null),[g,ee]=(0,R.useState)(r.deviceName),te=e=>{e.preventDefault(),M(async e=>{if(!await r.renameDevice(g))throw Y(`storage_error`);e()&&h(`Device name saved.`)})},[_,v]=(0,R.useState)(null),[y,b]=(0,R.useState)(null),[x,S]=(0,R.useState)(null),[C,ne]=(0,R.useState)(()=>j(n)),[re,T]=(0,R.useState)(!1),E=(0,R.useRef)(0),O=(0,R.useRef)(!1),k=(0,R.useRef)(null),A=t.savesMeta?.slots?.find(e=>e.id===n)?.name??`Game ${Number(n)+1}`;(0,R.useEffect)(()=>()=>{E.current+=1},[]);let M=async e=>{if(O.current)return;O.current=!0;let t=++E.current,r=()=>E.current===t&&ae()===n;d(!0),p(null),h(null);try{await e(r)}catch(e){if(!r())return;p(ie(e?.code??`server_error`)),[`backup_changed`,`account_changed`,`save_changed`].includes(e?.code)&&(b(null),v(null),S(null))}finally{O.current=!1,E.current===t&&d(!1)}},N=()=>M(async t=>{b(null),S(null),v(null),l(!0);let r=await e.deviceList({slotId:n});if(t()){if(typeof r?.accountToken!=`string`||!Array.isArray(r.entries))throw Y(`invalid_backup`);v({...r,entries:r.entries.filter(Ee).sort(Te)})}}),P=async t=>{if(t.id===`local-prior`){let e=j(n);if(e?.savedAt!==t.savedAt||e?.payload!==t.payload)throw Y(`save_changed`);return e.payload}if(t.schemaVersion>3)throw Y(`incompatible_backup`);let r=await e.deviceRead({slotId:n,accountToken:t.accountToken,sourceId:t.id,version:t.version,...t.snapshotKey?{snapshotKey:t.snapshotKey}:{}});if(typeof r?.payload!=`string`)throw Y(`invalid_backup`);return r.payload},F=e=>M(async t=>{b(null);let n={...e,accountToken:_?.accountToken},r=await P(n);if(!t())return;let i=D(r);if(!i.ok)throw Y(i.reason);b({...n,state:i.state})}),oe=t=>M(async r=>{b(null),S(null);let i=_?.accountToken,a=await e.deviceHistory({slotId:n,accountToken:i,sourceId:t.id});if(!r())return;let o=xe((Array.isArray(a?.entries)?a.entries:[]).filter(Ee).map(e=>({...e,key:e.snapshotKey})),3);S({id:t.id,name:t.name,options:o})}),se=()=>M(async e=>{let i=y;if(!i)return;let a=t.prepareICloudRestore();if(!a)throw Y(`save_changed`);let o=await P(i);if(!e())return;let s=a(o,!0);if(!s?.ok)throw Y(s?.reason??`storage_error`);ne(j(n)),b(null),h(`Replaced progress in ${A}. The previous local save is in Snapshots.`),k.current?.isConnected&&k.current.focus(),r.afterCopy(i.id===_?.localId&&!i.snapshotKey?{accountToken:i.accountToken,version:i.version}:null)}),ce=()=>{O.current||b(null)},I=e=>(0,z.jsx)(`li`,{children:(0,z.jsxs)(`section`,{"aria-label":e.name,children:[(0,z.jsx)(`h4`,{children:e.name}),(0,z.jsxs)(J,{"aria-label":`Review latest backup: ${e.name}`,disabled:u,onClick:()=>F(e),children:[`Latest backup `,(0,z.jsx)(X,{savedAt:e.savedAt})]}),(0,z.jsxs)(J,{disabled:u,onClick:()=>oe(e),children:[`View timed snapshots: `,e.name]}),x?.id===e.id&&(0,z.jsxs)(`section`,{"aria-label":`Timed snapshots: ${x.name}`,children:[(0,z.jsx)(`h4`,{children:`Timed snapshots`}),(0,z.jsx)(`ul`,{children:x.options.map(({id:e,label:t,copy:n})=>(0,z.jsx)(`li`,{children:(0,z.jsxs)(J,{disabled:u||!n,onClick:()=>F({...n,name:x.name}),children:[t,` `,n?(0,z.jsx)(X,{savedAt:n.savedAt}):(0,z.jsx)(`small`,{children:`No saved snapshot`})]})},e))})]})]})},ke(e)),L=_?.entries??[];return(0,z.jsxs)(Se,{"aria-label":`iCloud Backup`,children:[(0,z.jsx)(Ce,{children:(0,z.jsxs)(`div`,{children:[(0,z.jsx)(`p`,{id:i,children:`iCloud Backup`}),(0,z.jsx)(G,{id:a,children:r.busy?`Checking iCloud…`:w(r.status)}),De(r.savedAt)?(0,z.jsxs)(`small`,{children:[`Last backup: `,De(r.savedAt)]}):null]})}),r.status===`backup_changed`&&(0,z.jsxs)(J,{disabled:u||r.busy,onClick:()=>T(!0),children:[`Back up this progress instead `,(0,z.jsx)(`small`,{children:`Replaces this device’s latest iCloud backup. Other devices don’t change.`})]}),(0,z.jsxs)(J,{ref:k,"aria-expanded":c,"aria-controls":s,disabled:u,onClick:()=>{c?(l(!1),b(null),S(null),p(null)):N()},children:[`Snapshots `,(0,z.jsx)(`small`,{children:`Restore a save from another device, or review this device’s backups.`})]}),c&&(0,z.jsxs)(`section`,{id:s,"aria-label":`Snapshots`,"aria-busy":u,children:[(0,z.jsxs)(`p`,{children:[`Showing backups for `,A,` (slot `,Number(n)+1,`).`]}),(0,z.jsx)(J,{disabled:u,onClick:N,children:`Refresh iCloud backups`}),(0,z.jsx)(`h3`,{children:`This device`}),(0,z.jsxs)(`form`,{onSubmit:te,children:[(0,z.jsxs)(`label`,{children:[`Device name `,(0,z.jsx)(`input`,{value:g??``,maxLength:40,onChange:e=>ee(e.target.value),placeholder:`Use Apple device type`})]}),(0,z.jsx)(J,{type:`submit`,disabled:u||(g??``).trim()===(r.deviceName??``),children:`Save device name`})]}),(0,z.jsxs)(`ul`,{children:[L.filter(e=>e.id===_?.localId).map(I),C&&(0,z.jsx)(`li`,{children:(0,z.jsxs)(J,{disabled:u,onClick:()=>F({...C,id:`local-prior`,name:`Before last replacement`}),children:[`Before last replacement `,(0,z.jsx)(X,{savedAt:C.savedAt})]})})]}),(0,z.jsx)(`h3`,{children:`Other devices`}),(0,z.jsx)(`ul`,{children:L.filter(e=>e.id!==_?.localId).map(I)}),_&&!L.some(e=>e.id!==_.localId)&&(0,z.jsx)(`p`,{children:`No other device backups yet.`})]}),(0,z.jsx)(o,{open:!!y,title:y?`Review ${y.name}`:`Review snapshot`,confirmLabel:`Replace progress on this device`,confirmVariant:`danger`,confirmDisabled:u,cancelDisabled:u,trackCancellation:!1,onConfirm:se,onCancel:ce,children:y&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(X,{savedAt:y.savedAt}),(0,z.jsx)(Ae,{state:y.state}),(0,z.jsxs)(`p`,{children:[`Replacing progress overwrites `,A,` on this device only. The source does not change. A copy of your current progress is kept on this device.`]}),f&&(0,z.jsx)(G,{role:`alert`,children:f})]})}),(0,z.jsx)(o,{open:re,title:`Back up this progress instead?`,confirmLabel:`Replace this device’s backup`,confirmVariant:`danger`,confirmDisabled:r.busy,cancelDisabled:r.busy,trackCancellation:!1,onConfirm:async()=>{await r.backUpThisProgress()&&T(!1)},onCancel:()=>T(!1),children:(0,z.jsx)(`p`,{children:`The iCloud backup from this device will be replaced with the progress on this device now. Backups from other devices don’t change, and this device’s timed snapshots stay in Snapshots.`})}),u&&(0,z.jsx)(G,{role:`status`,children:`Checking iCloud…`}),f&&!y&&(0,z.jsx)(G,{role:`alert`,children:f}),m&&(0,z.jsx)(G,{role:`status`,children:m})]})}var Me=F.textarea`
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
`,Ne={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Pe=({game:e})=>{let[t,n]=(0,R.useState)(``),[r,i]=(0,R.useState)(null);return(0,z.jsxs)(V,{"aria-label":`back up progress section`,children:[(0,z.jsx)(`h2`,{children:`Back up progress`}),(0,z.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,z.jsxs)(H,{children:[(0,z.jsx)(C,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,z.jsx)(I,{children:`Copy backup`})}),(0,z.jsx)(C,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,z.jsx)(I,{children:`Download file`})})]}),t&&(0,z.jsx)(Me,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,z.jsx)(G,{$error:r.error,role:`status`,children:r.text})]})},Fe=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,R.useState)(``),[i,a]=(0,R.useState)(null),[o,s]=(0,R.useState)(!1),c=(0,R.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:Ne[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,z.jsxs)(V,{"aria-label":`sandbox tools section`,children:[(0,z.jsx)(`h2`,{children:`Restore backup`}),(0,z.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(Me,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,z.jsxs)(H,{children:[(0,z.jsx)(C,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,z.jsx)(I,{children:`Choose file…`})}),(0,z.jsx)(C,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,z.jsx)(I,{children:`Restore backup`})}),(0,z.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,z.jsx)(G,{$error:i.error,role:`status`,children:i.text})]}):(0,z.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},Ie=F.div`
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
`,Le=({onTermsSkimmed:e,service:t=f()})=>{let[n,r]=(0,R.useState)(!1),[i,a]=(0,R.useState)(!1),[o,s]=(0,R.useState)(!1);(0,R.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let c=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},l=(0,R.useRef)(null),u=(0,R.useRef)(!1),d=(0,R.useRef)(e);return d.current=e,(0,R.useEffect)(()=>{let e=()=>{l.current!==null&&(document.visibilityState===`hidden`?u.current=!0:(u.current&&Date.now()-l.current<=3e3&&d.current?.(),l.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,z.jsxs)(V,{"aria-label":`legal section`,children:[(0,z.jsx)(`h2`,{children:`Legal`}),(0,z.jsxs)(Ie,{children:[(0,z.jsx)(`a`,{href:v,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,z.jsx)(`a`,{href:_,onClick:()=>{l.current=Date.now(),u.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,z.jsx)(C,{disabled:i,onClick:c,type:`button`,variant:`neutral`,children:(0,z.jsx)(I,{children:`Ad privacy options`})}),o&&(0,z.jsx)(G,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Re=F(C)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,ze=F.span`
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
`,Be=({kind:e,price:t,service:n=f(),onRestored:r})=>{let[i,a]=(0,R.useState)(!1),[o,s]=(0,R.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(H,{children:(0,z.jsx)(C,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,z.jsx)(I,{children:i?`Restoring…`:u})})}),o&&(0,z.jsx)(G,{$error:o.error,role:`status`,children:o.text})]}):(0,z.jsxs)(`div`,{children:[(0,z.jsx)(Re,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,z.jsxs)(ze,{children:[u,t&&(0,z.jsx)(`small`,{children:t})]})}),o&&(0,z.jsx)(G,{$error:o.error,role:`status`,children:o.text})]})},Ve=F.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,He=F.span`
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
`,Ue=F.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,We=F.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ge=F.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Ke=F.div`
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
`,qe=F.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Je=F.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ye=({service:e=f(),version:t=m})=>{let[n,r]=(0,R.useState)([]),[i,a]=(0,R.useState)(!1);return(0,R.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,z.jsxs)(V,{"aria-label":`about section`,children:[(0,z.jsx)(`h2`,{children:`About`}),(0,z.jsxs)(Ve,{children:[(0,z.jsx)(He,{"aria-hidden":`true`,children:`10`}),(0,z.jsxs)(`div`,{children:[(0,z.jsx)(Ue,{children:`TENS`}),(0,z.jsx)(We,{children:`The Exponential Number Sequence`}),(0,z.jsxs)(We,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,z.jsxs)(Ge,{children:[(0,z.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,z.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,z.jsxs)(Ke,{children:[(0,z.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,z.jsx)(`a`,{href:s,target:`_blank`,rel:`noopener noreferrer`,children:`TENS Website`}),(0,z.jsx)(`a`,{href:`${s}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`})]}),n.length>0&&(0,z.jsxs)(qe,{"aria-label":`Support TENS`,role:`group`,children:[(0,z.jsx)(`h3`,{children:`Support TENS`}),(0,z.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,z.jsx)(Je,{children:n.map(({key:t,price:n})=>(0,z.jsx)(Be,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,z.jsx)(k,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Xe=()=>null,Ze=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],Qe=e=>Ze.find(t=>t.id===e)?.name??`Custom`,$e=F.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,et=F(C)`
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
`;function tt(){let[e]=(0,R.useState)(Xe),[t,n]=(0,R.useState)(null),[r,i]=(0,R.useState)(!1),[a,o]=(0,R.useState)(``),s=(0,R.useRef)(0),c=(0,R.useRef)(!1),l=(0,R.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,R.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:Qe(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function nt({setting:e}){return(0,z.jsxs)(V,{"aria-label":`App icon choices`,children:[(0,z.jsx)(`h2`,{children:`App Icon`}),(0,z.jsx)($e,{role:`group`,"aria-label":`Home Screen icon`,children:Ze.map(({id:t,name:n,detail:r,image:i})=>(0,z.jsxs)(et,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,z.jsx)(`img`,{alt:``,src:i}),(0,z.jsx)(`span`,{children:n}),t==="default"&&(0,z.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,z.jsx)(G,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,z.jsx)(G,{role:`alert`,children:e.error})]})}var rt=Object.freeze([...n.map(y),`themeBundle`]),it=(e,t=f())=>{let[n,r]=(0,R.useState)({});return(0,R.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(rt)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},at=F.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,ot=`The store could not complete that. Please try again.`,st=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,ct=e=>e?`All themes · ${e}`:`All themes`,lt=(e,t)=>{let[n,r]=(0,R.useState)(!1),[i,a]=(0,R.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:ot})}catch{a({error:!0,text:ot})}finally{r(!1)}}}},ut=({style:e,prices:t={},onBought:n,onStop:r,service:i=f()})=>{let{busy:a,status:o,setStatus:s,run:c}=lt(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:l}=u[e],d=t[y(e)];return(0,R.useEffect)(()=>{s(null)},[e,s]),(0,z.jsxs)(at,{"aria-label":`theme shop`,children:[(0,z.jsxs)(G,{children:[`Previewing `,l,`. Buy it to keep it, or get every style with All themes.`]}),(0,z.jsxs)(H,{children:[(0,z.jsx)(C,{"aria-label":`buy ${l} style`,disabled:a,onClick:()=>c(()=>i.purchase(y(e))),type:`button`,variant:`primary`,children:(0,z.jsx)(I,{children:d?`Buy ${l} · ${d}`:`Buy ${l}`})}),(0,z.jsx)(C,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,z.jsx)(I,{children:ct(t.themeBundle)})})]}),(0,z.jsxs)(H,{children:[(0,z.jsx)(C,{"aria-label":`restore purchases`,disabled:a,onClick:()=>c(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,z.jsx)(I,{children:`Restore purchases`})}),(0,z.jsx)(C,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,z.jsx)(I,{children:`Stop preview`})})]}),(0,z.jsx)(G,{children:st}),o&&(0,z.jsx)(G,{$error:o.error,role:`status`,children:o.text})]})},dt=({price:e,service:t=f()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,R.useState)(!1),{busy:a,status:o,run:s}=lt(()=>i(!0),n);return r?(0,z.jsx)(G,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,z.jsxs)(at,{"aria-label":`all themes`,children:[(0,z.jsx)(H,{children:(0,z.jsx)(C,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,z.jsx)(I,{children:ct(e)})})}),(0,z.jsx)(G,{children:st}),o&&(0,z.jsx)(G,{$error:o.error,role:`status`,children:o.text})]})},ft=F.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,pt=F(H)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,mt=F.div`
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
`;F.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,F.li`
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
`,F.svg`
  display: block;
  height: 64px;
  width: 100%;
`,F.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`;var ht=F.div`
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
`,gt=F.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,_t=F.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,vt=F.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,yt=F.button`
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
`,bt=F.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,xt=F.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,St=F.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Ct=F.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,wt=F.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Tt=F.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,Et=Object.freeze({}),Dt=()=>!1,Ot=oe.map(e=>({...e,styles:e.styles.filter(e=>P(e))})).filter(e=>e.styles.length>0),kt=(0,R.memo)(({value:e,previewing:t=null,isLocked:n=Dt,prices:r=Et,onChange:i,onPreview:a})=>{let o=T();return(0,z.jsx)(_t,{role:`group`,"aria-label":`theme style`,children:Ot.map(s=>(0,z.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,z.jsx)(vt,{id:`style-section-${s.id}`,children:s.label}),(0,z.jsx)(gt,{children:s.styles.map(s=>{let l=x[`${s}:${o?.mode}`]??c(o?.mode,s),{label:d,description:f}=u[s],p=n(s),m=(t??e)===s;return(0,z.jsxs)(yt,{$preview:l,$selected:m,"aria-label":p?`preview ${d} style (locked)`:`use ${d} style`,"aria-pressed":m,onClick:()=>p?a?.(s):i?.(s),type:`button`,children:[(0,z.jsxs)(bt,{"aria-hidden":`true`,$preview:l,children:[(0,z.jsx)(xt,{$color:l.color.accent,$glow:!!l.game}),(0,z.jsx)(xt,{$color:l.color.good,$width:`1.4rem`}),(0,z.jsx)(xt,{$color:l.color.warn})]}),(0,z.jsxs)(St,{children:[m&&(0,z.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),d]}),(0,z.jsx)(Ct,{$preview:l,children:f}),p&&(0,z.jsxs)(Tt,{$preview:l,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});kt.displayName=`StylePicker`;var At=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},jt=F.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Mt=F.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${L}
`,Z=({label:e,landmark:t=!1,footer:n,children:r})=>R.Children.toArray(r).length===0?null:(0,z.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,z.jsx)(jt,{children:e}),(0,z.jsx)(Mt,{children:r}),n]}),Nt=F.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Pt=F.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,Ft=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,z.jsx)(Pt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),It=E`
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
`,Lt=F.button`
  ${It}
  cursor: pointer;
  ${e=>e.$selected&&E`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Rt=F.div`
  ${It}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,Q=F.div`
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
`,zt=F.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Bt=F.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,Vt=F.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,Ht=F.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Ut=F.div`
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
`,Wt=F(Ut)`
  border-top: 0;
`,Gt=F(Ut)`
  ${e=>e.$panel&&E`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,z.jsx)(Nt,{children:(0,z.jsxs)(Rt,{$danger:r,children:[(0,z.jsx)(zt,{"aria-hidden":`true`,children:e}),(0,z.jsx)(Bt,{children:t}),i]})}):(0,z.jsx)(Kt,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Kt=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:u,controls:d}=l(t,{title:t}),f=(0,R.useId)(),p=n!=null&&n!==``;return(0,z.jsxs)(Nt,{children:[(0,z.jsxs)(Lt,{$danger:r,$selected:s&&o,"aria-controls":d,"aria-expanded":o,"aria-describedby":p?f:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,z.jsx)(zt,{"aria-hidden":`true`,children:e}),(0,z.jsx)(Bt,{children:t}),p&&(0,z.jsx)(Vt,{id:f,children:n}),(0,z.jsx)(Ht,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),u((0,z.jsx)(Gt,{$panel:s,children:a}))]})},qt=(0,R.memo)(function(){let[e,t]=(0,R.useState)(()=>p(d(new Date)));return(0,R.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(p(d(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,z.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,z.jsxs)(V,{"aria-label":`today’s thought`,children:[(0,z.jsx)(`h2`,{children:`Thought for the day`}),(0,z.jsx)(`p`,{children:e})]})}):null}),Jt=({onlineAccount:e=null,iCloudSync:n,achievementGestures:o,onAchievementGestureChange:s,achievementNotificationSeconds:c,onAchievementNotificationSecondsChange:l,game:d,gameHaptics:p,onReset:m,onResetByteFoundry:h,onRestartPurge:te,onSandboxOpened:_,navSide:v=`left`,onNavSideChange:y,themePreference:x=`system`,onThemePreferenceChange:S,themeStyle:w=a,onThemeStyleChange:T,themeEntitlements:E=null,themePreview:D=null,onThemePreviewChange:O,themesForSale:k=ne,tabletSinglePage:ie=!1})=>{let j=n?.backend??null,M=A(d.state),N=!!d.sandboxActive,[F,ae]=(0,R.useState)(``),[oe,ce]=(0,R.useState)(null),[L,ue]=(0,R.useState)(!1),B=tt(),U=(0,R.useCallback)(e=>!se(e,E,k),[E,k]),W=it(k&&!!T),G=!P(w)||U(w)?a:w,fe=!!(D&&P(D)&&U(D));(0,R.useEffect)(()=>()=>O?.(null),[O]),g(d.state,{kind:`googolReached`}),g(d.state,{kind:`storageUnlocked`});let K=d.state.prestigeMuseum??{history:[],pinnedIds:[]},me=new Set(K.pinnedIds??[]),q=K.history??[];q.filter(e=>me.has(e.id)),q.slice(0,1);let he=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&d.renameSaveSlot(e.id,t)},ge=e=>{M&&e.isActive||window.confirm(re(e))&&d.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},[_e,ve]=(0,R.useState)(0),ye=!!f().iapAvailable;return At(d.opsSamples??[],`money`),At(d.opsSamples??[],`prestigePoints`),(0,z.jsx)(i,{enabled:ie,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,z.jsxs)(ft,{children:[(0,z.jsx)(b,{title:`Settings`}),d.onlineAuthoritative&&!N&&(0,z.jsx)(Z,{label:`Saved Progress`,children:(0,z.jsx)($,{icon:`💾`,label:`Game slots`,children:(0,z.jsx)(pe,{account:e,slotId:d.savesMeta?.activeSlotId})})}),!d.onlineAuthoritative&&(0,z.jsxs)(Z,{label:`Saved Progress`,footer:!N&&(0,z.jsx)(Ft,{cloudAvailable:!1,iCloudAvailable:!!j,iCloudPending:!!(n&&n.backend===void 0)}),children:[!N&&(0,z.jsx)($,{icon:`💾`,label:`Game slots`,value:d.saveSlots?.find(e=>e.isActive)?.name,children:(0,z.jsxs)(V,{"aria-label":`game slots section`,children:[(0,z.jsx)(`h2`,{children:`Game slots`}),(0,z.jsx)(`p`,{children:`Your current game on this device. Clear erases only this game.`}),!1,(d.saveSlots??[]).filter(e=>e.isActive).map(e=>(0,z.jsxs)(pt,{$active:e.isActive,children:[(0,z.jsxs)(mt,{children:[(0,z.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,z.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:`Locked`})]}),e.unlocked&&(0,z.jsxs)(H,{children:[!e.isActive&&(0,z.jsx)(C,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>d.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,z.jsx)(I,{children:`Play`})}),(0,z.jsx)(C,{"aria-label":`rename ${e.name}`,onClick:()=>he(e),type:`button`,variant:`neutral`,children:(0,z.jsx)(I,{children:`Rename`})}),(0,z.jsx)(C,{"aria-label":`clear ${e.name}`,disabled:M&&e.isActive,onClick:()=>ge(e),title:M&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,z.jsx)(I,{children:`Clear…`})})]})]},e.id))]})}),!1,j&&!N&&(0,z.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,z.jsx)(je,{backend:j,game:d,sync:n,slotId:d.savesMeta?.activeSlotId??`0`})},d.savesMeta?.activeSlotId),!N&&(0,z.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,z.jsx)(Pe,{game:d})})]}),(0,z.jsxs)(Z,{label:`Display`,children:[(0,z.jsx)($,{icon:`🎨`,inline:(0,z.jsx)(ht,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,z.jsx)(C,{"aria-label":`use ${e} theme`,"aria-pressed":x===e,onClick:()=>S?.(e),type:`button`,variant:x===e?`primary`:`neutral`,children:(0,z.jsx)(I,{children:t})},e))}),label:`Theme`}),T&&(0,z.jsx)($,{icon:`✦`,label:`Style`,value:u[G]?.label??u.tens.label,children:(0,z.jsxs)(V,{"aria-label":`style settings`,children:[(0,z.jsx)(le,{as:`h2`,children:`Style`}),(0,z.jsx)(kt,{value:G,previewing:D,isLocked:U,prices:W,onChange:T,onPreview:O}),fe&&(0,z.jsx)(ut,{style:D,prices:W,onBought:T,onStop:()=>O?.(null)}),k&&!fe&&E&&!E.themeBundle&&(0,z.jsx)(dt,{price:W.themeBundle}),(0,z.jsxs)(wt,{children:[`Each style has a light and a dark version, picked by Theme above.`,k&&(E?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),B&&(0,z.jsx)($,{icon:`◈`,label:`App Icon`,value:B.label,onOpen:B.refresh,children:(0,z.jsx)(nt,{setting:B})}),y&&(0,z.jsx)($,{icon:`◫`,label:`Navigation side`,inline:(0,z.jsx)(ht,{role:`group`,"aria-label":`navigation side`,children:r.map(e=>(0,z.jsx)(C,{"aria-label":`Navigation on the ${e}`,"aria-pressed":v===e,onClick:()=>y(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,z.jsx)(I,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,z.jsxs)(Z,{label:`Feedback`,children:[p?.supported&&(0,z.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,z.jsxs)(V,{"aria-label":`haptic feedback`,children:[(0,z.jsx)(`h2`,{children:`Haptics`}),(0,z.jsxs)(Q,{children:[(0,z.jsx)(`span`,{children:`Taps`}),(0,z.jsx)(t,{type:`button`,$on:p.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":p.taps,onClick:()=>p.change(`taps`,!p.taps)})]}),(0,z.jsxs)(Q,{children:[(0,z.jsx)(`span`,{children:`Game events`}),(0,z.jsx)(t,{type:`button`,$on:p.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":p.events,onClick:()=>p.change(`events`,!p.events)})]})]})}),ee.enabled&&l&&(0,z.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${c} s`,children:(0,z.jsxs)(V,{"aria-label":`achievement notification settings`,children:[(0,z.jsx)(`h2`,{children:`Achievement notifications`}),(0,z.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,z.jsx)(de,{seconds:c,onCommit:l}),s&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsxs)(Q,{children:[(0,z.jsx)(`span`,{children:`Swipe to dismiss`}),(0,z.jsx)(t,{type:`button`,$on:o.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":o.swipeDismiss,onClick:()=>s(`swipeDismiss`,!o.swipeDismiss)})]}),(0,z.jsxs)(Q,{children:[(0,z.jsx)(`span`,{children:`Tap to expand`}),(0,z.jsx)(t,{type:`button`,$on:o.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":o.tapExpand,onClick:()=>s(`tapExpand`,!o.tapExpand)})]})]})]})})]}),(0,z.jsxs)(Z,{label:`Game Tools`,children:[N&&(0,z.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,z.jsx)(Fe,{restoreBackup:d.restoreSandboxBackup,unlocked:d.onlineSandboxAvailable||!1})}),!1,!1,!1]}),!d.onlineAuthoritative&&(0,z.jsxs)(Z,{label:`Purchases`,landmark:!0,children:[!1,!1,ye&&(0,z.jsx)(Nt,{children:(0,z.jsx)(Wt,{children:(0,z.jsx)(Be,{kind:`restore`,onRestored:()=>ve(e=>e+1)})})})]}),(0,z.jsxs)(Z,{label:`About`,children:[(0,z.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,z.jsx)(Ye,{})}),(0,z.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,z.jsx)(Le,{onTermsSkimmed:()=>d.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,z.jsx)(qt,{})]}),(0,z.jsx)(Z,{children:(0,z.jsx)($,{danger:!0,icon:`⚠`,label:N?`Reset Sandbox…`:`Reset & erase…`,children:(0,z.jsxs)(V,{"aria-label":`danger zone`,children:[(0,z.jsx)(`h2`,{children:N?`Reset Sandbox`:`Reset & erase`}),(0,z.jsx)(`p`,{children:N?`Reset Sandbox progress and start from the Byte Foundry.`:d.onlineAuthoritative?`Erase the current online game on all devices. Your other game slots and account attempts stay.`:(0,z.jsxs)(z.Fragment,{children:[`Erase progress in “`,d.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,z.jsxs)(C,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:M,onClick:m,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,z.jsxs)(I,{children:[`↺ `,N?`Reset Sandbox…`:`Reset current game…`]}),(0,z.jsx)(le,{id:`settings-reset-description`,children:N?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),d.state.intro?.mainGameUnlocked&&(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,z.jsx)(C,{"aria-label":`Restart current Purge`,disabled:M,onClick:te,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,z.jsx)(I,{children:`↺ Restart current Purge…`})})]}),(0,z.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,z.jsxs)(C,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:M,onClick:h,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,z.jsx)(I,{children:`↺ Reformat Byte Foundry…`}),(0,z.jsx)(le,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!1]})})})]})})};export{Ft as ProgressPortabilityNote,kt as StylePicker,Jt as default};