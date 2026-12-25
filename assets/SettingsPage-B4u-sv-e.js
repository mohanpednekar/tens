import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{t}from"./Switch-CWUZPL-N.js";import{Ci as n,Cr as r,Ei as i,F as a,Ft as o,Gt as s,Ht as c,I as l,Jt as u,K as d,Kt as f,M as p,Mr as m,P as h,Pt as g,Si as _,Ti as v,U as ee,Ut as y,Vt as b,W as x,Wt as S,Xt as C,Yt as w,Z as te,_a as T,ai as E,ct as D,ft as O,ga as k,gt as ne,ht as A,lt as re,ma as j,mt as M,n as N,o as P,oi as ie,ot as ae,pt as oe,q as F,qt as I,si as L,st as R,t as se,ut as ce,va as le,vi as z,yi as B}from"./index-B9KykWVQ.js";var V=e(le(),1),H=n(),ue=j.input`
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
`,de=j.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function fe({seconds:e,onCommit:t}){let n=(0,V.useRef)(null),[r,i]=(0,V.useState)(null),a=r??e;return(0,V.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(ue,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,H.jsxs)(de,{"aria-hidden":`true`,children:[(0,H.jsxs)(`span`,{children:[3,` s`]}),(0,H.jsxs)(`strong`,{children:[a,` s`]}),(0,H.jsxs)(`span`,{children:[15,` s`]})]})]})}var U=j(x)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,W=j.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,pe=j.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,me=j.input`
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
`,G=j.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,he={another_device_active:`Another device is editing this account.`,account_changed:`Reconnect to your Game Center account.`,pending_operation_superseded:`Another device changed this account. Your previous request needs reconciliation.`,pending_operation:`Waiting for the previous online change.`,invalid_slot_name:`Enter a valid game name.`,online_slot_locked:`This game is not unlocked on native.`};function ge({account:e,slotId:t}){let[n,r]=(0,V.useState)(null),[i,a]=(0,V.useState)(``),[o,s]=(0,V.useState)(!1),[c,l]=(0,V.useState)(null),u=(0,V.useCallback)(async(n=!1)=>{if(!e){l(`not_configured`);return}s(!0);let i=await e.refresh({takeover:n});s(!1),i.ok?(r(i.status),a(i.status.names[t]??``),l(null)):l(i.reason)},[e,t]);(0,V.useEffect)(()=>{u()},[u]);let d=n?.names[t],f=!!(d&&i.trim()!==d),p=N(i.trim());return(0,H.jsxs)(U,{"aria-label":`online game slots`,children:[(0,H.jsx)(`h2`,{children:`Game slots`}),n&&se(n.names).map(e=>(0,H.jsxs)(W,{role:`group`,"aria-label":e.name,children:[(0,H.jsx)(`strong`,{children:e.name}),(0,H.jsx)(G,{children:e.unlocked&&e.id===t?`Active`:`Locked`})]},e.id)),d?(0,H.jsxs)(pe,{onSubmit:async n=>{if(n.preventDefault(),o||!f||!p||c||!e)return;s(!0);let u=await e.renameSlot(t,i);s(!1),u.ok?(r(u.status),a(u.status.names[t]),l(null)):l(u.reason)},children:[(0,H.jsx)(me,{"aria-label":`Game name`,value:i,disabled:o||!!c,onChange:e=>a(e.target.value),maxLength:128,autoComplete:`off`}),f&&(0,H.jsx)(z,{type:`submit`,variant:`primary`,disabled:o||!p||!!c,children:(0,H.jsx)(B,{children:`Save`})})]}):!c&&(0,H.jsx)(G,{children:`Checking online progress…`}),o&&d&&(0,H.jsx)(G,{role:`status`,children:`Saving…`}),c&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(G,{$error:!0,role:`alert`,children:he[c]??`Could not confirm the online account.`}),(0,H.jsx)(z,{type:`button`,variant:`neutral`,disabled:o,onClick:()=>void u(c===`another_device_active`),children:(0,H.jsx)(B,{children:c===`another_device_active`?`Continue here`:`Reconnect`})})]})]})}var K=36e5,_e=[[1,1,`1 hour`],[4,2,`4 hours`],[12,6,`12 hours`],[24,12,`1 day`],[168,24,`1 week`]],q=e=>Number.isFinite(e)?Math.max(0,e):0,ve=e=>Math.max(q(e.purge?.count),q(e.achievements?.counters?.purges)),ye=e=>Math.max(q(e.intro?.capacity),q(e.intro?.foundryResetCaps?.capacity)),be=e=>e===!0||q(e)>0,xe=e=>Object.fromEntries(Object.entries(e.daily?.results??{}).flatMap(([e,t])=>Object.entries(t??{}).filter(([,e])=>e?.won===!0).map(([t])=>[e+`/`+t,!0]))),Se=e=>Object.fromEntries(Object.entries(e.hackathon?.problems??{}).filter(([,e])=>q(e?.bestPoints)>0).map(([e,t])=>[e,t.bestPoints])),Ce=e=>({factoryUnlocked:!!e?.intro?.mainGameUnlocked,streamBits:q(e?.intro?.bits),streamCapacity:ye(e??{}),diskSteps:q(e?.intro?.unlockedDiskSteps),factoryBits:q(e?.resources?.base),purgePoints:q(e?.purge?.points),purges:ve(e??{}),reboots:q(e?.era?.count),kernels:q(e?.eons?.balance),achievements:Object.values(e?.achievements?.earned??{}).filter(be).length,challenges:Object.values(e?.challenges?.completed??{}).filter(be).length,sprints:Object.keys(xe(e??{})).length,problems:Object.keys(Se(e??{})).length}),J=(e,t,n=Date.now(),r=null)=>{let i=(Array.isArray(e)?e:[]).filter(e=>e&&typeof e.key==`string`&&typeof e.version==`string`&&Number.isInteger(e.schemaVersion)&&e.schemaVersion>0&&e.schemaVersion<=t&&Number.isFinite(Date.parse(e.savedAt))),a=(r?.settled?_e.filter(([e])=>e<168):_e).map(([e,t,r])=>{let a=n-e*K;return{id:e,label:r,copy:i.filter(n=>n.key.startsWith(e+`-`)&&Date.parse(n.savedAt)<=a&&Date.parse(n.savedAt)>a-2*t*K).sort((e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt))[0]??null}});for(let[e,t]of[[`previous-device`,`Previous device copy`],[`previous-cloud`,`Previous iCloud copy`]]){let n=i.find(t=>t.key===e);n&&a.push({id:e,label:t,copy:n})}return a},we=j.section`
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
`,Te=j(W)`
  flex-wrap: nowrap;
  gap: .75rem;
  min-height: 44px;
`,Y=j.button`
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
`,Ee=j.dl`
  display: grid;
  gap: .3rem;
  margin: 0;
  > div { display: flex; flex-wrap: wrap; gap: .2rem .8rem; justify-content: space-between; }
  dd { margin: 0; }
`,X=e=>Object.assign(Error(e),{code:e}),De=(e,t)=>Date.parse(t.savedAt)-Date.parse(e.savedAt),Oe=e=>e&&typeof e.id==`string`&&typeof e.name==`string`&&typeof e.version==`string`&&Number.isFinite(Date.parse(e.savedAt)),ke=e=>Number.isFinite(Date.parse(e))?new Date(e).toLocaleString():null,Ae=e=>{let t=Math.max(0,Math.round((Date.now()-Date.parse(e))/6e4));if(t<1)return`Just now`;let n=t>=1440?[Math.floor(t/1440),`day`]:t>=60?[Math.floor(t/60),`hour`]:[t,`minute`];return new Intl.RelativeTimeFormat(void 0,{numeric:`auto`}).format(-n[0],n[1])},je=e=>`${e.id}:${e.snapshotKey??`latest`}:${e.version}`,Me=({savedAt:e})=>(0,H.jsxs)(`small`,{children:[Ae(e),` · `,(0,H.jsx)(`time`,{dateTime:e,children:ke(e)})]}),Ne=({state:e})=>{let t=Ce(e),n=[[t.factoryUnlocked?`Factory balance`:`Data Stream balance`,L(t.factoryUnlocked?t.factoryBits:t.streamBits)],[`Stream capacity`,L(t.streamCapacity)],[`Achievements`,t.achievements],...t.factoryUnlocked?[[`Purges`,t.purges],[`Purge Points`,E(t.purgePoints)],[`Challenges cleared`,t.challenges]]:[],...t.reboots?[[`Reboots`,t.reboots]]:[],...t.sprints?[[`Sprints won`,t.sprints]]:[],...t.problems?[[`Problems scored`,t.problems]]:[]];return(0,H.jsx)(Ee,{children:n.map(([e,t])=>(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`dt`,{children:e}),(0,H.jsx)(`dd`,{children:t})]},e))})};function Pe({backend:e,game:t,slotId:n,sync:r}){let i=(0,V.useId)(),a=(0,V.useId)(),o=(0,V.useId)(),[s,c]=(0,V.useState)(!1),[l,u]=(0,V.useState)(!1),[d,f]=(0,V.useState)(null),[p,m]=(0,V.useState)(null),[h,g]=(0,V.useState)(r.deviceName),_=e=>{e.preventDefault(),N(async e=>{if(!await r.renameDevice(h))throw X(`storage_error`);e()&&m(`Device name saved.`)})},[v,y]=(0,V.useState)(null),[b,x]=(0,V.useState)(null),[S,C]=(0,V.useState)(null),[w,te]=(0,V.useState)(()=>A(n)),[T,E]=(0,V.useState)(!1),D=(0,V.useRef)(0),O=(0,V.useRef)(!1),k=(0,V.useRef)(null),j=t.savesMeta?.slots?.find(e=>e.id===n)?.name??`Game ${Number(n)+1}`;(0,V.useEffect)(()=>()=>{D.current+=1},[]);let N=async e=>{if(O.current)return;O.current=!0;let t=++D.current,r=()=>D.current===t&&M()===n;u(!0),f(null),m(null);try{await e(r)}catch(e){if(!r())return;f(ce(e?.code??`server_error`)),[`backup_changed`,`account_changed`,`save_changed`].includes(e?.code)&&(x(null),y(null),C(null))}finally{O.current=!1,D.current===t&&u(!1)}},P=()=>N(async t=>{x(null),C(null),y(null),c(!0);let r=await e.deviceList({slotId:n});if(t()){if(typeof r?.accountToken!=`string`||!Array.isArray(r.entries))throw X(`invalid_backup`);y({...r,entries:r.entries.filter(Oe).sort(De)})}}),ie=async t=>{if(t.id===`local-prior`){let e=A(n);if(e?.savedAt!==t.savedAt||e?.payload!==t.payload)throw X(`save_changed`);return e.payload}if(t.schemaVersion>3)throw X(`incompatible_backup`);let r=await e.deviceRead({slotId:n,accountToken:t.accountToken,sourceId:t.id,version:t.version,...t.snapshotKey?{snapshotKey:t.snapshotKey}:{}});if(typeof r?.payload!=`string`)throw X(`invalid_backup`);return r.payload},ae=e=>N(async t=>{x(null);let n={...e,accountToken:v?.accountToken},r=await ie(n);if(!t())return;let i=ne(r);if(!i.ok)throw X(i.reason);x({...n,state:i.state})}),oe=t=>N(async r=>{x(null),C(null);let i=v?.accountToken,a=await e.deviceHistory({slotId:n,accountToken:i,sourceId:t.id});if(!r())return;let o=J((Array.isArray(a?.entries)?a.entries:[]).filter(Oe).map(e=>({...e,key:e.snapshotKey})),3);C({id:t.id,name:t.name,options:o})}),F=()=>N(async e=>{let i=b;if(!i)return;let a=t.prepareICloudRestore();if(!a)throw X(`save_changed`);let o=await ie(i);if(!e())return;let s=a(o,!0);if(!s?.ok)throw X(s?.reason??`storage_error`);te(A(n)),x(null),m(`Replaced progress in ${j}. The previous local save is in Snapshots.`),k.current?.isConnected&&k.current.focus(),r.afterCopy(i.id===v?.localId&&!i.snapshotKey?{accountToken:i.accountToken,version:i.version}:null)}),I=()=>{O.current||x(null)},L=e=>(0,H.jsx)(`li`,{children:(0,H.jsxs)(`section`,{"aria-label":e.name,children:[(0,H.jsx)(`h4`,{children:e.name}),(0,H.jsxs)(Y,{"aria-label":`Review latest backup: ${e.name}`,disabled:l,onClick:()=>ae(e),children:[`Latest backup `,(0,H.jsx)(Me,{savedAt:e.savedAt})]}),(0,H.jsxs)(Y,{disabled:l,onClick:()=>oe(e),children:[`View timed snapshots: `,e.name]}),S?.id===e.id&&(0,H.jsxs)(`section`,{"aria-label":`Timed snapshots: ${S.name}`,children:[(0,H.jsx)(`h4`,{children:`Timed snapshots`}),(0,H.jsx)(`ul`,{children:S.options.map(({id:e,label:t,copy:n})=>(0,H.jsx)(`li`,{children:(0,H.jsxs)(Y,{disabled:l||!n,onClick:()=>ae({...n,name:S.name}),children:[t,` `,n?(0,H.jsx)(Me,{savedAt:n.savedAt}):(0,H.jsx)(`small`,{children:`No saved snapshot`})]})},e))})]})]})},je(e)),R=v?.entries??[];return(0,H.jsxs)(we,{"aria-label":`iCloud Backup`,children:[(0,H.jsx)(Te,{children:(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`p`,{id:i,children:`iCloud Backup`}),(0,H.jsx)(G,{id:a,children:r.busy?`Checking iCloud…`:re(r.status)}),ke(r.savedAt)?(0,H.jsxs)(`small`,{children:[`Last backup: `,ke(r.savedAt)]}):null]})}),r.status===`backup_changed`&&(0,H.jsxs)(Y,{disabled:l||r.busy,onClick:()=>E(!0),children:[`Back up this progress instead `,(0,H.jsx)(`small`,{children:`Replaces this device’s latest iCloud backup. Other devices don’t change.`})]}),(0,H.jsxs)(Y,{ref:k,"aria-expanded":s,"aria-controls":o,disabled:l,onClick:()=>{s?(c(!1),x(null),C(null),f(null)):P()},children:[`Snapshots `,(0,H.jsx)(`small`,{children:`Restore a save from another device, or review this device’s backups.`})]}),s&&(0,H.jsxs)(`section`,{id:o,"aria-label":`Snapshots`,"aria-busy":l,children:[(0,H.jsxs)(`p`,{children:[`Showing backups for `,j,` (slot `,Number(n)+1,`).`]}),(0,H.jsx)(Y,{disabled:l,onClick:P,children:`Refresh iCloud backups`}),(0,H.jsx)(`h3`,{children:`This device`}),(0,H.jsxs)(`form`,{onSubmit:_,children:[(0,H.jsxs)(`label`,{children:[`Device name `,(0,H.jsx)(`input`,{value:h??``,maxLength:40,onChange:e=>g(e.target.value),placeholder:`Use Apple device type`})]}),(0,H.jsx)(Y,{type:`submit`,disabled:l||(h??``).trim()===(r.deviceName??``),children:`Save device name`})]}),(0,H.jsxs)(`ul`,{children:[R.filter(e=>e.id===v?.localId).map(L),w&&(0,H.jsx)(`li`,{children:(0,H.jsxs)(Y,{disabled:l,onClick:()=>ae({...w,id:`local-prior`,name:`Before last replacement`}),children:[`Before last replacement `,(0,H.jsx)(Me,{savedAt:w.savedAt})]})})]}),(0,H.jsx)(`h3`,{children:`Other devices`}),(0,H.jsx)(`ul`,{children:R.filter(e=>e.id!==v?.localId).map(L)}),v&&!R.some(e=>e.id!==v.localId)&&(0,H.jsx)(`p`,{children:`No other device backups yet.`})]}),(0,H.jsx)(ee,{open:!!b,title:b?`Review ${b.name}`:`Review snapshot`,confirmLabel:`Replace progress on this device`,confirmVariant:`danger`,confirmDisabled:l,cancelDisabled:l,trackCancellation:!1,onConfirm:F,onCancel:I,children:b&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Me,{savedAt:b.savedAt}),(0,H.jsx)(Ne,{state:b.state}),(0,H.jsxs)(`p`,{children:[`Replacing progress overwrites `,j,` on this device only. The source does not change. A copy of your current progress is kept on this device.`]}),d&&(0,H.jsx)(G,{role:`alert`,children:d})]})}),(0,H.jsx)(ee,{open:T,title:`Back up this progress instead?`,confirmLabel:`Replace this device’s backup`,confirmVariant:`danger`,confirmDisabled:r.busy,cancelDisabled:r.busy,trackCancellation:!1,onConfirm:async()=>{await r.backUpThisProgress()&&E(!1)},onCancel:()=>E(!1),children:(0,H.jsx)(`p`,{children:`The iCloud backup from this device will be replaced with the progress on this device now. Backups from other devices don’t change, and this device’s timed snapshots stay in Snapshots.`})}),l&&(0,H.jsx)(G,{role:`status`,children:`Checking iCloud…`}),d&&!b&&(0,H.jsx)(G,{role:`alert`,children:d}),p&&(0,H.jsx)(G,{role:`status`,children:p})]})}var Fe=j.textarea`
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
`,Ie={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Le=({game:e})=>{let[t,n]=(0,V.useState)(``),[r,i]=(0,V.useState)(null);return(0,H.jsxs)(U,{"aria-label":`back up progress section`,children:[(0,H.jsx)(`h2`,{children:`Back up progress`}),(0,H.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,H.jsxs)(W,{children:[(0,H.jsx)(z,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,H.jsx)(B,{children:`Copy backup`})}),(0,H.jsx)(z,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,H.jsx)(B,{children:`Download file`})})]}),t&&(0,H.jsx)(Fe,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,H.jsx)(G,{$error:r.error,role:`status`,children:r.text})]})},Re=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,V.useState)(``),[i,a]=(0,V.useState)(null),[o,s]=(0,V.useState)(!1),c=(0,V.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:Ie[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,H.jsxs)(U,{"aria-label":`sandbox tools section`,children:[(0,H.jsx)(`h2`,{children:`Restore backup`}),(0,H.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Fe,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,H.jsxs)(W,{children:[(0,H.jsx)(z,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,H.jsx)(B,{children:`Choose file…`})}),(0,H.jsx)(z,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,H.jsx)(B,{children:`Restore backup`})}),(0,H.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,H.jsx)(G,{$error:i.error,role:`status`,children:i.text})]}):(0,H.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},ze=j.div`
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
`,Be=({onTermsSkimmed:e,service:t=g()})=>{let[n,r]=(0,V.useState)(!1),[i,a]=(0,V.useState)(!1),[o,s]=(0,V.useState)(!1);(0,V.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},u=(0,V.useRef)(null),d=(0,V.useRef)(!1),f=(0,V.useRef)(e);return f.current=e,(0,V.useEffect)(()=>{let e=()=>{u.current!==null&&(document.visibilityState===`hidden`?d.current=!0:(d.current&&Date.now()-u.current<=3e3&&f.current?.(),u.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,H.jsxs)(U,{"aria-label":`legal section`,children:[(0,H.jsx)(`h2`,{children:`Legal`}),(0,H.jsxs)(ze,{children:[(0,H.jsx)(`a`,{href:c,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,H.jsx)(`a`,{href:S,onClick:()=>{u.current=Date.now(),d.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,H.jsx)(z,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:`Ad privacy options`})}),o&&(0,H.jsx)(G,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Ve=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r,inspectOnlineSandbox:i})=>{let a=!!i,[o,s]=(0,V.useState)(!1),[c,l]=(0,V.useState)(!1),[u,d]=(0,V.useState)(!0),[f,p]=(0,V.useState)(!1),[m,h]=(0,V.useState)(!1),[g,_]=(0,V.useState)(``),[v,y]=(0,V.useState)(!1);(0,V.useEffect)(()=>{let e=!0;return p(!1),_(``),a?(Promise.resolve(i()).then(t=>{e&&(l(!!t?.exists),s(!!t?.legacy),d(!!t?.ok),p(!!(t?.ok||t?.reason===`purchase_required`)),!t?.ok&&t?.reason!==`purchase_required`&&_(`Sandbox is unavailable right now.`))}).catch(()=>{e&&_(`Sandbox is unavailable right now.`)}),()=>{e=!1}):(Promise.all([P(n),{sandbox:!0}]).then(([t,n])=>{e&&(l(!!t),d(!!n.sandbox),p(!0))}).catch(()=>{e&&_(`Sandbox is unavailable right now.`)}),()=>{e=!1})},[n,r,i,a]);let b=async n=>{y(!1),h(!0),_(``);try{let r=await e(n);r.ok?t?.():r.reason===`sandbox_exists`?l(!0):_(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)}catch{_(`Could not open Sandbox.`)}finally{h(!1)}};return(0,H.jsxs)(U,{"aria-label":`sandbox section`,children:[(0,H.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch`,a?` while connected`:``,`. Sandbox progress stays on this device and is lost `,a?`if you uninstall or clear app data`:`if you clear site data`,`.`]}),f&&u&&(0,H.jsxs)(W,{children:[o&&!c&&(0,H.jsx)(z,{disabled:m,onClick:()=>b(`legacy`),type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:`Resume previous local Sandbox`})}),c&&(0,H.jsx)(z,{disabled:m,onClick:()=>b(`resume`),type:`button`,variant:`primary`,children:(0,H.jsx)(B,{children:`Resume Sandbox`})}),(0,H.jsx)(z,{disabled:m,onClick:()=>c?y(!0):b(`fork`),type:`button`,variant:c?`neutral`:`primary`,children:(0,H.jsx)(B,{children:c?`Replace Sandbox…`:`Create Sandbox`})})]}),f&&a&&!u&&(0,H.jsx)(`p`,{children:`A verified existing Sandbox purchase is required.`}),f&&!a&&!1,f&&!a&&!1,(0,H.jsx)(G,{$error:!!g,role:`status`,hidden:f&&!g,children:g||!f&&`Checking Sandbox…`}),(0,H.jsx)(ee,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>y(!1),onConfirm:()=>b(`replace`),open:v,title:`Replace Sandbox?`,children:(0,H.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},He=j(z)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,Ue=j.span`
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
`,We=({kind:e,price:t,service:n=g(),onRestored:r})=>{let[i,a]=(0,V.useState)(!1),[o,s]=(0,V.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(W,{children:(0,H.jsx)(z,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,H.jsx)(B,{children:i?`Restoring…`:u})})}),o&&(0,H.jsx)(G,{$error:o.error,role:`status`,children:o.text})]}):(0,H.jsxs)(`div`,{children:[(0,H.jsx)(He,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,H.jsxs)(Ue,{children:[u,t&&(0,H.jsx)(`small`,{children:t})]})}),o&&(0,H.jsx)(G,{$error:o.error,role:`status`,children:o.text})]})},Ge=j.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,Ke=j.span`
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
`,qe=j.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,Je=j.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ye=j.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Xe=j.div`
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
`,Ze=j.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Qe=j.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,$e=({service:e=g(),version:t=o})=>{let[n,r]=(0,V.useState)([]),[i,a]=(0,V.useState)(!1);return(0,V.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,H.jsxs)(U,{"aria-label":`about section`,children:[(0,H.jsx)(`h2`,{children:`About`}),(0,H.jsxs)(Ge,{children:[(0,H.jsx)(Ke,{"aria-hidden":`true`,children:`10`}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(qe,{children:`TENS`}),(0,H.jsx)(Je,{children:`The Exponential Number Sequence`}),(0,H.jsxs)(Je,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,H.jsxs)(Ye,{children:[(0,H.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,H.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,H.jsxs)(Xe,{children:[(0,H.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,H.jsx)(`a`,{href:y,target:`_blank`,rel:`noopener noreferrer`,children:`TENS Website`}),(0,H.jsx)(`a`,{href:`${y}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`})]}),n.length>0&&(0,H.jsxs)(Ze,{"aria-label":`Support TENS`,role:`group`,children:[(0,H.jsx)(`h3`,{children:`Support TENS`}),(0,H.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,H.jsx)(Qe,{children:n.map(({key:t,price:n})=>(0,H.jsx)(We,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,H.jsx)(p,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},et=()=>null,tt=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],nt=e=>tt.find(t=>t.id===e)?.name??`Custom`,rt=j.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,it=j(z)`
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
`;function at(){let[e]=(0,V.useState)(et),[t,n]=(0,V.useState)(null),[r,i]=(0,V.useState)(!1),[a,o]=(0,V.useState)(``),s=(0,V.useRef)(0),c=(0,V.useRef)(!1),l=(0,V.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,V.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:nt(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function ot({setting:e}){return(0,H.jsxs)(U,{"aria-label":`App icon choices`,children:[(0,H.jsx)(`h2`,{children:`App Icon`}),(0,H.jsx)(rt,{role:`group`,"aria-label":`Home Screen icon`,children:tt.map(({id:t,name:n,detail:r,image:i})=>(0,H.jsxs)(it,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,H.jsx)(`img`,{alt:``,src:i}),(0,H.jsx)(`span`,{children:n}),t==="default"&&(0,H.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,H.jsx)(G,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,H.jsx)(G,{role:`alert`,children:e.error})]})}var st=Object.freeze([...b.map(s),`themeBundle`]),ct=(e,t=g())=>{let[n,r]=(0,V.useState)({});return(0,V.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(st)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},lt=j.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,ut=`The store could not complete that. Please try again.`,dt=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,ft=e=>e?`All themes · ${e}`:`All themes`,pt=(e,t)=>{let[n,r]=(0,V.useState)(!1),[i,a]=(0,V.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:ut})}catch{a({error:!0,text:ut})}finally{r(!1)}}}},mt=({style:e,prices:t={},onBought:n,onStop:r,service:i=g()})=>{let{busy:a,status:o,setStatus:c,run:l}=pt(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=I[e],d=t[s(e)];return(0,V.useEffect)(()=>{c(null)},[e,c]),(0,H.jsxs)(lt,{"aria-label":`theme shop`,children:[(0,H.jsxs)(G,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,H.jsxs)(W,{children:[(0,H.jsx)(z,{"aria-label":`buy ${u} style`,disabled:a,onClick:()=>l(()=>i.purchase(s(e))),type:`button`,variant:`primary`,children:(0,H.jsx)(B,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,H.jsx)(z,{"aria-label":`buy all themes`,disabled:a,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:ft(t.themeBundle)})})]}),(0,H.jsxs)(W,{children:[(0,H.jsx)(z,{"aria-label":`restore purchases`,disabled:a,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,H.jsx)(B,{children:`Restore purchases`})}),(0,H.jsx)(z,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,H.jsx)(B,{children:`Stop preview`})})]}),(0,H.jsx)(G,{children:dt}),o&&(0,H.jsx)(G,{$error:o.error,role:`status`,children:o.text})]})},ht=({price:e,service:t=g()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,V.useState)(!1),{busy:a,status:o,run:s}=pt(()=>i(!0),n);return r?(0,H.jsx)(G,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,H.jsxs)(lt,{"aria-label":`all themes`,children:[(0,H.jsx)(W,{children:(0,H.jsx)(z,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,H.jsx)(B,{children:ft(e)})})}),(0,H.jsx)(G,{children:dt}),o&&(0,H.jsx)(G,{$error:o.error,role:`status`,children:o.text})]})},gt=j.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,_t=j(W)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,vt=j.div`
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
`,yt=j.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,bt=j.li`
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
`,xt=j.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Z=j.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,St=j.div`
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
`,Ct=j.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,wt=j.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,Tt=j.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Et=j.button`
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
`,Dt=j.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,Ot=j.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,kt=j.span`
  font-size: 0.85rem;
  font-weight: 600;
`,At=j.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,jt=j.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Mt=j.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,Nt=Object.freeze({}),Pt=()=>!1,Ft=u.map(e=>({...e,styles:e.styles.filter(e=>R(e))})).filter(e=>e.styles.length>0),It=(0,V.memo)(({value:e,previewing:t=null,isLocked:n=Pt,prices:r=Nt,onChange:i,onPreview:a})=>{let o=T();return(0,H.jsx)(wt,{role:`group`,"aria-label":`theme style`,children:Ft.map(s=>(0,H.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,H.jsx)(Tt,{id:`style-section-${s.id}`,children:s.label}),(0,H.jsx)(Ct,{children:s.styles.map(s=>{let c=C[`${s}:${o?.mode}`]??w(o?.mode,s),{label:l,description:u}=I[s],d=n(s),f=(t??e)===s;return(0,H.jsxs)(Et,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,H.jsxs)(Dt,{"aria-hidden":`true`,$preview:c,children:[(0,H.jsx)(Ot,{$color:c.color.accent,$glow:!!c.game}),(0,H.jsx)(Ot,{$color:c.color.good,$width:`1.4rem`}),(0,H.jsx)(Ot,{$color:c.color.warn})]}),(0,H.jsxs)(kt,{children:[f&&(0,H.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,H.jsx)(At,{$preview:c,children:u}),d&&(0,H.jsxs)(Mt,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});It.displayName=`StylePicker`;var Lt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},Rt=j.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,zt=j.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${v}
`,Q=({label:e,landmark:t=!1,footer:n,children:r})=>V.Children.toArray(r).length===0?null:(0,H.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,H.jsx)(Rt,{children:e}),(0,H.jsx)(zt,{children:r}),n]}),Bt=j.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Vt=j.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,Ht=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,H.jsx)(Vt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),Ut=k`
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
`,Wt=j.button`
  ${Ut}
  cursor: pointer;
  ${e=>e.$selected&&k`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Gt=j.div`
  ${Ut}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,Kt=j.div`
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
`,qt=j.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Jt=j.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,Yt=j.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,Xt=j.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Zt=j.div`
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
`,Qt=j(Zt)`
  border-top: 0;
`,$t=j(Zt)`
  ${e=>e.$panel&&k`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,H.jsx)(Bt,{children:(0,H.jsxs)(Gt,{$danger:r,children:[(0,H.jsx)(qt,{"aria-hidden":`true`,children:e}),(0,H.jsx)(Jt,{children:t}),i]})}):(0,H.jsx)(en,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),en=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=F(t,{title:t}),d=(0,V.useId)(),f=n!=null&&n!==``;return(0,H.jsxs)(Bt,{children:[(0,H.jsxs)(Wt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":f?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,H.jsx)(qt,{"aria-hidden":`true`,children:e}),(0,H.jsx)(Jt,{children:t}),f&&(0,H.jsx)(Yt,{id:d,children:n}),(0,H.jsx)(Xt,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,H.jsx)($t,{$panel:s,children:a}))]})},tn=(0,V.memo)(function(){let[e,t]=(0,V.useState)(()=>a(h(new Date)));return(0,V.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(a(h(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,H.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,H.jsxs)(U,{"aria-label":`today’s thought`,children:[(0,H.jsx)(`h2`,{children:`Thought for the day`}),(0,H.jsx)(`p`,{children:e})]})}):null}),nn=({onlineAccount:e=null,iCloudSync:n,achievementGestures:a,onAchievementGestureChange:o,achievementNotificationSeconds:s,onAchievementNotificationSecondsChange:c,game:u,gameHaptics:p,onReset:h,onResetByteFoundry:v,onRestartPurge:ee,onSandboxOpened:y,navSide:b=`left`,onNavSideChange:x,themePreference:S=`system`,onThemePreferenceChange:C,themeStyle:w=f,onThemeStyleChange:T,themeEntitlements:E=null,themePreview:k=null,onThemePreviewChange:ne,themesForSale:A=ae,tabletSinglePage:re=!1})=>{let j=n?.backend??null,M=m(u.state),N=!!u.sandboxActive,P=u.supporterUnlocked,F=!N,[se,ce]=(0,V.useState)(``),[le,ue]=(0,V.useState)(null),[de,he]=(0,V.useState)(!1),K=at(),_e=(0,V.useCallback)(e=>!D(e,E,A),[E,A]),q=ct(A&&!!T),ve=!R(w)||_e(w)?f:w,ye=!!(k&&R(k)&&_e(k));(0,V.useEffect)(()=>()=>ne?.(null),[ne]);let be=r(u.state,{kind:`googolReached`}),xe=r(u.state,{kind:`storageUnlocked`}),Se=u.state.prestigeMuseum??{history:[],pinnedIds:[]},Ce=new Set(Se.pinnedIds??[]),J=Se.history??[],we=J.filter(e=>Ce.has(e.id)),Te=P?J:J.slice(0,1),Y=e=>{e.preventDefault();let t=u.redeemUnlockCode(se);t.ok?(ce(``),ue({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):ue({error:!0,text:`That code is not valid.`})},Ee=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&u.renameSaveSlot(e.id,t)},X=e=>{M&&e.isActive||window.confirm(O(e))&&u.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},De=()=>{u.onlineAuthoritative||M||window.confirm(oe())&&u.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[Oe,ke]=(0,V.useState)(0),Ae=!!g().iapAvailable,je=Lt(u.opsSamples??[],`money`),Me=Lt(u.opsSamples??[],`prestigePoints`);return(0,H.jsx)(d,{enabled:re,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,H.jsxs)(gt,{children:[(0,H.jsx)(te,{title:`Settings`}),u.onlineAuthoritative&&!N&&(0,H.jsx)(Q,{label:`Saved Progress`,children:(0,H.jsx)($,{icon:`💾`,label:`Game slots`,children:(0,H.jsx)(ge,{account:e,slotId:u.savesMeta?.activeSlotId})})}),!u.onlineAuthoritative&&(0,H.jsxs)(Q,{label:`Saved Progress`,footer:!N&&(0,H.jsx)(Ht,{cloudAvailable:!1,iCloudAvailable:!!j,iCloudPending:!!(n&&n.backend===void 0)}),children:[!N&&(0,H.jsx)($,{icon:`💾`,label:`Game slots`,value:u.saveSlots?.find(e=>e.isActive)?.name,children:(0,H.jsxs)(U,{"aria-label":`game slots section`,children:[(0,H.jsx)(`h2`,{children:`Game slots`}),(0,H.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(u.saveSlots??[]).map(e=>(0,H.jsxs)(_t,{$active:e.isActive,children:[(0,H.jsxs)(vt,{children:[(0,H.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,H.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:F?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,H.jsxs)(W,{children:[!e.isActive&&(0,H.jsx)(z,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>u.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,H.jsx)(B,{children:`Play`})}),(0,H.jsx)(z,{"aria-label":`rename ${e.name}`,onClick:()=>Ee(e),type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:`Rename`})}),(0,H.jsx)(z,{"aria-label":`clear ${e.name}`,disabled:M&&e.isActive,onClick:()=>X(e),title:M&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,H.jsx)(B,{children:`Clear…`})})]})]},e.id))]})}),!1,j&&!N&&(0,H.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,H.jsx)(Pe,{backend:j,game:u,sync:n,slotId:u.savesMeta?.activeSlotId??`0`})},u.savesMeta?.activeSlotId),!N&&(0,H.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,H.jsx)(Le,{game:u})})]}),(0,H.jsxs)(Q,{label:`Display`,children:[(0,H.jsx)($,{icon:`🎨`,inline:(0,H.jsx)(St,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,H.jsx)(z,{"aria-label":`use ${e} theme`,"aria-pressed":S===e,onClick:()=>C?.(e),type:`button`,variant:S===e?`primary`:`neutral`,children:(0,H.jsx)(B,{children:t})},e))}),label:`Theme`}),T&&(0,H.jsx)($,{icon:`✦`,label:`Style`,value:I[ve]?.label??I.tens.label,children:(0,H.jsxs)(U,{"aria-label":`style settings`,children:[(0,H.jsx)(_,{as:`h2`,children:`Style`}),(0,H.jsx)(It,{value:ve,previewing:k,isLocked:_e,prices:q,onChange:T,onPreview:ne}),ye&&(0,H.jsx)(mt,{style:k,prices:q,onBought:T,onStop:()=>ne?.(null)}),A&&!ye&&E&&!E.themeBundle&&(0,H.jsx)(ht,{price:q.themeBundle}),(0,H.jsxs)(jt,{children:[`Each style has a light and a dark version, picked by Theme above.`,A&&(E?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),K&&(0,H.jsx)($,{icon:`◈`,label:`App Icon`,value:K.label,onOpen:K.refresh,children:(0,H.jsx)(ot,{setting:K})}),x&&(0,H.jsx)($,{icon:`◫`,label:`Navigation side`,inline:(0,H.jsx)(St,{role:`group`,"aria-label":`navigation side`,children:l.map(e=>(0,H.jsx)(z,{"aria-label":`Navigation on the ${e}`,"aria-pressed":b===e,onClick:()=>x(e),type:`button`,variant:b===e?`primary`:`neutral`,children:(0,H.jsx)(B,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,H.jsxs)(Q,{label:`Feedback`,children:[p?.supported&&(0,H.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,H.jsxs)(U,{"aria-label":`haptic feedback`,children:[(0,H.jsx)(`h2`,{children:`Haptics`}),(0,H.jsxs)(Kt,{children:[(0,H.jsx)(`span`,{children:`Taps`}),(0,H.jsx)(t,{type:`button`,$on:p.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":p.taps,onClick:()=>p.change(`taps`,!p.taps)})]}),(0,H.jsxs)(Kt,{children:[(0,H.jsx)(`span`,{children:`Game events`}),(0,H.jsx)(t,{type:`button`,$on:p.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":p.events,onClick:()=>p.change(`events`,!p.events)})]})]})}),i.enabled&&c&&(0,H.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${s} s`,children:(0,H.jsxs)(U,{"aria-label":`achievement notification settings`,children:[(0,H.jsx)(`h2`,{children:`Achievement notifications`}),(0,H.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,H.jsx)(fe,{seconds:s,onCommit:c}),o&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(Kt,{children:[(0,H.jsx)(`span`,{children:`Swipe to dismiss`}),(0,H.jsx)(t,{type:`button`,$on:a.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":a.swipeDismiss,onClick:()=>o(`swipeDismiss`,!a.swipeDismiss)})]}),(0,H.jsxs)(Kt,{children:[(0,H.jsx)(`span`,{children:`Tap to expand`}),(0,H.jsx)(t,{type:`button`,$on:a.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":a.tapExpand,onClick:()=>o(`tapExpand`,!a.tapExpand)})]})]})]})})]}),(0,H.jsxs)(Q,{label:`Game Tools`,children:[N&&(0,H.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,H.jsx)(Re,{restoreBackup:u.restoreSandboxBackup,unlocked:u.onlineSandboxAvailable||P})}),!N&&(!u.onlineAuthoritative||u.onlineSandboxAvailable)&&(0,H.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,H.jsx)(Ve,{changeSandbox:u.changeSandbox,inspectOnlineSandbox:u.onlineAuthoritative?u.inspectOnlineSandbox:void 0,onOpened:y,purchaseRevision:Oe,slotId:u.savesMeta?.activeSlotId??`0`},u.savesMeta?.activeSlotId)}),be&&(0,H.jsx)($,{icon:`📜`,label:`System log`,value:P?`${J.length}`:`Locked`,children:(0,H.jsxs)(U,{"aria-label":`system log section`,children:[(0,H.jsx)(`h2`,{children:`System log`}),P?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),we.length>0&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(Z,{children:`Pinned`}),(0,H.jsx)(yt,{"aria-label":`pinned purge entries`,children:we.map(e=>(0,H.jsxs)(bt,{children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,H.jsx)(`div`,{children:(0,H.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,L(e.moneyBits)]})})]}),(0,H.jsx)(z,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>u.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,H.jsx)(Z,{children:`Recent history`}),Te.length===0?(0,H.jsx)(Z,{children:`No purges recorded yet.`}):(0,H.jsx)(yt,{"aria-label":`system log history`,children:Te.map(e=>(0,H.jsxs)(bt,{children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,H.jsx)(`div`,{children:(0,H.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ie(e.moneyBits)]})})]}),Ce.has(e.id)?(0,H.jsx)(z,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>u.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:`Unpin`})}):(0,H.jsx)(z,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Ce.size>=10,onClick:()=>u.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,H.jsx)(B,{children:`Pin`})})]},e.id))})]}):(0,H.jsxs)(Z,{children:[`History still records in the background.`,F&&` Unlock Supporter to browse past purges and pin up to 10.`,J.length>0&&` Latest: Purge #${J[0].purgeNumber} (+${J[0].pointsAwarded} PP).`]})]})}),xe&&(0,H.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>u.actions.recordEasterEgg?.(`taskManagerOpened`),value:P?null:`Locked`,children:(0,H.jsxs)(U,{"aria-label":`task manager section`,children:[(0,H.jsx)(`h2`,{children:`Task Manager`}),P?(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,L(u.state.resources?.base??0),` · PP: `,u.state.purge?.points??0]}),(0,H.jsx)(Z,{children:`Bits`}),(0,H.jsx)(xt,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,H.jsx)(`path`,{d:je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,H.jsx)(Z,{children:`Purge Points`}),(0,H.jsx)(xt,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,H.jsx)(`path`,{d:Me||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,H.jsx)(Z,{children:F?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),!u.onlineAuthoritative&&(0,H.jsxs)(Q,{label:`Purchases`,landmark:!0,children:[!1,F&&(0,H.jsx)($,{icon:`💛`,label:`Supporter`,value:P?`Unlocked`:`Free`,children:(0,H.jsxs)(U,{"aria-label":`supporter pack section`,children:[(0,H.jsx)(`h2`,{children:`Supporter pack`}),(0,H.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),P?(0,H.jsxs)(G,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(Z,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,H.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,H.jsxs)(pe,{onSubmit:Y,children:[(0,H.jsx)(me,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>ce(e.target.value),placeholder:`Enter unlock code`,value:se}),(0,H.jsx)(z,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,H.jsx)(B,{children:`Redeem code`})})]})]}),le&&(0,H.jsx)(G,{$error:le.error,children:le.text})]})}),Ae&&(0,H.jsx)(Bt,{children:(0,H.jsx)(Qt,{children:(0,H.jsx)(We,{kind:`restore`,onRestored:()=>ke(e=>e+1)})})})]}),(0,H.jsxs)(Q,{label:`About`,children:[(0,H.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,H.jsx)($e,{})}),(0,H.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,H.jsx)(Be,{onTermsSkimmed:()=>u.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,H.jsx)(tn,{})]}),(0,H.jsx)(Q,{children:(0,H.jsx)($,{danger:!0,icon:`⚠`,label:N?`Reset Sandbox…`:`Reset & erase…`,children:(0,H.jsxs)(U,{"aria-label":`danger zone`,children:[(0,H.jsx)(`h2`,{children:N?`Reset Sandbox`:`Reset & erase`}),(0,H.jsx)(`p`,{children:N?`Reset Sandbox progress and start from the Byte Foundry.`:u.onlineAuthoritative?`Erase the current online game on all devices. Your other game slots and account attempts stay.`:(0,H.jsxs)(H.Fragment,{children:[`Erase progress in “`,u.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,H.jsxs)(z,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:M,onClick:h,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,H.jsxs)(B,{children:[`↺ `,N?`Reset Sandbox…`:`Reset current game…`]}),(0,H.jsx)(_,{id:`settings-reset-description`,children:N?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),u.state.intro?.mainGameUnlocked&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,H.jsx)(z,{"aria-label":`Restart current Purge`,disabled:M,onClick:ee,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,H.jsx)(B,{children:`↺ Restart current Purge…`})})]}),(0,H.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,H.jsxs)(z,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:M,onClick:v,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,H.jsx)(B,{children:`↺ Reformat Byte Foundry…`}),(0,H.jsx)(_,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!u.onlineAuthoritative&&!N&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,H.jsx)(z,{"aria-label":`Erase all game progress`,disabled:M||!1,onClick:De,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,H.jsx)(B,{children:`Erase all game progress…`})})]})]})})})]})})};export{Ht as ProgressPortabilityNote,It as StylePicker,nn as default};