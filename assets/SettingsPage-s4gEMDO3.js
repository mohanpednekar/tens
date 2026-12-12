import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./Switch--VDMfdhw.js";import{t as n}from"./react-DlmbjZJV.js";import{$o as r,Qo as i,Xo as a,_a as o,c as s,d as c,dc as l,fc as u,g as d,h as f,mc as p,n as m,nr as h,oa as g,s as _,ts as v,wi as y}from"./PageHeader-yQY6gMhl.js";import{$ as b,A as ee,C as te,D as x,E as S,M as ne,N as re,O as ie,Q as C,S as ae,at as oe,b as se,ct as ce,d as le,et as ue,f as w,gt as de,it as T,k as E,l as D,lt as O,nt as k,ot as fe,p as pe,rt as A,st as me,tt as he,x as j}from"./index-CIEH-n70.js";import{t as M}from"./dist-BT4nE-O8.js";var N=e(n(),1),P=d(),F=u.input`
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
`,I=u.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ge({seconds:e,onCommit:t}){let n=(0,N.useRef)(null),[r,i]=(0,N.useState)(null),a=r??e;return(0,N.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(F,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,P.jsxs)(I,{"aria-hidden":`true`,children:[(0,P.jsxs)(`span`,{children:[3,` s`]}),(0,P.jsxs)(`strong`,{children:[a,` s`]}),(0,P.jsxs)(`span`,{children:[15,` s`]})]})]})}var L=u(j)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,R=u.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,_e=u.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ve=u.input`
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
`,z=u.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,B=e=>Object.assign(Error(e),{code:e}),ye=e=>{let t=new Date(e);return e&&!Number.isNaN(t.getTime())?t.toLocaleString():null},be=({backend:e,game:t,slotId:n,sync:r})=>{let[i,a]=(0,N.useState)(null),[o,c]=(0,N.useState)(null),[l,u]=(0,N.useState)(!1),[d,f]=(0,N.useState)(!1),p=(0,N.useRef)(!1),m=(0,N.useRef)(!1),h=(0,N.useRef)(null),g=()=>{h.current?.(),h.current=null};(0,N.useEffect)(()=>(p.current=!0,()=>{p.current=!1,g()}),[]);let v=async e=>{if(!m.current){m.current=!0,u(!0),c(null);try{let t=await e();p.current&&t&&c({error:!1,message:t})}catch(e){p.current&&c({error:!0,message:ee(e?.code)})}finally{m.current=!1,p.current&&u(!1)}}},y=i=>{if(!(r&&!h.current&&(h.current=r.reserveManual(),!h.current)))return v(async()=>{let r=!1;try{let o=i===`backup`?t.prepareCloudUpload():t.prepareICloudRestore();if(!o)throw B(`save_changed`);let s=await e.inspect({slotId:n});if(!p.current)return;if(i===`restore`&&!s.version)return`No iCloud backup for this slot.`;if(s.version&&s.schemaVersion>3)throw B(`incompatible_backup`);a({kind:i,remote:s,apply:o,pair:d}),r=!0}finally{r||g()}})},b=async(e,t,n)=>{let i=await r?.completeManual({...e,pair:t,payload:n});return!i||i===`ignored`?``:i===`linked`?(p.current&&f(!1),` Automatic sync is on for this slot.`):` Automatic sync was not updated. `+E(i)},te=()=>{if(!i||m.current)return;a(null);let{kind:o,remote:s,apply:c,pair:l}=i,u={slotId:n,accountToken:s.accountToken};return s.version&&(u.version=s.version),v(async()=>{try{if(r&&!r.pauseForManual(s.accountToken))throw B(`storage_error`);if(o===`backup`){let t=c();if(t==null)throw B(`save_changed`);let n=await e.backup({...u,schemaVersion:3,payload:t});return!p.current||c()==null?void 0:`Progress backed up to iCloud.`+await b({...u,version:n?.version},l,t)}let{payload:n}=await e.restore(u);if(!p.current)return;if(typeof n!=`string`)throw B(`invalid_backup`);let i=c(n);if(!i.ok)throw B([`save_changed`,`storage_error`].includes(i.reason)?i.reason:`invalid_backup`);let a=t.exportSaveJson?.();return`iCloud backup restored to this slot.`+await b(u,l,a)}finally{g()}})},x=i?.kind===`restore`,S=!!i?.remote.version,ne=ye(i?.remote.savedAt);return(0,P.jsxs)(L,{"aria-label":`iCloud backup section`,children:[(0,P.jsx)(`h2`,{children:`iCloud backup`}),(0,P.jsx)(`p`,{children:`Use the same Apple Account on your Apple devices. Each slot has its own backup.`}),r&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(_,{disabled:l||!!i,onClick:()=>r.linked?r.stop():f(e=>!e),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:r.linked?`Stop automatic sync`:d?`Cancel sync setup`:`Set up automatic sync`})}),r.linked&&(0,P.jsx)(z,{role:`status`,children:E(r.status)}),d&&(0,P.jsx)(`p`,{children:`Choose Back up to iCloud or Restore from iCloud to set the starting copy. If both copies change later, sync pauses instead of choosing for you.`})]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{disabled:l||!!i||!!r?.busy,onClick:()=>y(`backup`),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Back up to iCloud`})}),(0,P.jsx)(_,{disabled:l||!!i||!!r?.busy,onClick:()=>y(`restore`),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Restore from iCloud`})})]}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.message}),(0,P.jsxs)(se,{open:!!i,onCancel:()=>{a(null),g()},onConfirm:te,title:x?`Replace progress in this slot?`:S?`Replace this iCloud backup?`:`Back up this slot to iCloud?`,confirmLabel:x?`Replace progress`:S?`Replace backup`:`Back up`,confirmVariant:x||S?`danger`:`primary`,children:[x?(0,P.jsx)(`p`,{children:`This replaces current progress on this device in the active slot. Back up your local progress separately if you want to keep it.`}):S?(0,P.jsx)(`p`,{children:`This replaces the existing iCloud backup for this slot. Progress on other devices is not changed.`}):(0,P.jsx)(`p`,{children:`A copy of progress in the active slot will be stored privately in your iCloud account.`}),ne&&(0,P.jsxs)(`p`,{children:[`iCloud backup: `,ne,`.`]}),i?.pair&&(0,P.jsx)(`p`,{children:`This will also turn on automatic sync for this slot on this device.`})]})]})},V=u.textarea`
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
`,xe={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Se=({game:e})=>{let[t,n]=(0,N.useState)(``),[r,i]=(0,N.useState)(null);return(0,P.jsxs)(L,{"aria-label":`back up progress section`,children:[(0,P.jsx)(`h2`,{children:`Back up progress`}),(0,P.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,P.jsx)(s,{children:`Copy backup`})}),(0,P.jsx)(_,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,P.jsx)(s,{children:`Download file`})})]}),t&&(0,P.jsx)(V,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,P.jsx)(z,{$error:r.error,role:`status`,children:r.text})]})},Ce=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,N.useState)(``),[i,a]=(0,N.useState)(null),[o,c]=(0,N.useState)(!1),l=(0,N.useRef)(null),u=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){c(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:xe[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{c(!1)}}};return(0,P.jsxs)(L,{"aria-label":`sandbox tools section`,children:[(0,P.jsx)(`h2`,{children:`Restore backup`}),(0,P.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(V,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{disabled:o,onClick:()=>l.current?.click(),type:`button`,children:(0,P.jsx)(s,{children:`Choose file…`})}),(0,P.jsx)(_,{disabled:o||!n.trim(),onClick:()=>u(n),type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:`Restore backup`})}),(0,P.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){c(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{c(!1)}}},ref:l,type:`file`})]}),i&&(0,P.jsx)(z,{$error:i.error,role:`status`,children:i.text})]}):(0,P.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},we=u.div`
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
`,Te=({onTermsSkimmed:e,service:t=C()})=>{let[n,r]=(0,N.useState)(!1),[i,a]=(0,N.useState)(!1),[o,c]=(0,N.useState)(!1);(0,N.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),c(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),c(!e.ok)}catch{c(!0)}finally{a(!1)}},u=(0,N.useRef)(null),d=(0,N.useRef)(!1),f=(0,N.useRef)(e);return f.current=e,(0,N.useEffect)(()=>{let e=()=>{u.current!==null&&(document.visibilityState===`hidden`?d.current=!0:(d.current&&Date.now()-u.current<=3e3&&f.current?.(),u.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,P.jsxs)(L,{"aria-label":`legal section`,children:[(0,P.jsx)(`h2`,{children:`Legal`}),(0,P.jsxs)(we,{children:[(0,P.jsx)(`a`,{href:he,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,P.jsx)(`a`,{href:A,onClick:()=>{u.current=Date.now(),d.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,P.jsx)(_,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Ad privacy options`})}),o&&(0,P.jsx)(z,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Ee=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,N.useState)(!1),[o,c]=(0,N.useState)(!0),[l,u]=(0,N.useState)(!1),[d,f]=(0,N.useState)(!1),[p,m]=(0,N.useState)(``),[h,g]=(0,N.useState)(!1);(0,N.useEffect)(()=>{let e=!0;return Promise.all([ie(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let v=async n=>{g(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,P.jsxs)(L,{"aria-label":`sandbox section`,children:[(0,P.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&o&&(0,P.jsxs)(R,{children:[i&&(0,P.jsx)(_,{disabled:d,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:`Resume Sandbox`})}),(0,P.jsx)(_,{disabled:d,onClick:()=>i?g(!0):v(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,P.jsx)(s,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,P.jsx)(z,{$error:!0,role:`status`,children:p}),(0,P.jsx)(se,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>v(`replace`),open:h,title:`Replace Sandbox?`,children:(0,P.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},De=u(_)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,Oe=u.span`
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
`,ke=({kind:e,price:t,service:n=C(),onRestored:r})=>{let[i,a]=(0,N.useState)(!1),[o,c]=(0,N.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),c(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(R,{children:(0,P.jsx)(_,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,P.jsx)(s,{children:i?`Restoring…`:d})})}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.text})]}):(0,P.jsxs)(`div`,{children:[(0,P.jsx)(De,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,P.jsxs)(Oe,{children:[d,t&&(0,P.jsx)(`small`,{children:t})]})}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.text})]})},H=de(),U=`https://www.mohanpednekar.com/projects/tens/`,W=`${U}just-one-more-upgrade.mp4`,Ae=u.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,je=u.span`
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
`,Me=u.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,G=u.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ne=u.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,K=u.div`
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
`,Pe=u.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,q=u.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Fe=u.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ie=({service:e=C(),version:t=b})=>{let[n,r]=(0,N.useState)([]),[i,a]=(0,N.useState)(!1),[o,s]=(0,N.useState)(!1),[c,l]=(0,N.useState)(!1),u=(0,N.useId)(),d=(0,N.useRef)(null);return(0,N.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,P.jsxs)(L,{"aria-label":`about section`,children:[(0,P.jsx)(`h2`,{children:`About`}),(0,P.jsxs)(Ae,{children:[(0,P.jsx)(je,{"aria-hidden":`true`,children:`10`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(Me,{children:`TENS`}),(0,P.jsx)(G,{children:`The Exponential Number Sequence`}),(0,P.jsxs)(G,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,P.jsxs)(Ne,{children:[(0,P.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,P.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,P.jsxs)(K,{children:[(0,P.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,P.jsx)(`a`,{href:U,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,P.jsx)(`a`,{href:`${k}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),M.getPlatform()===`ios`&&(0,P.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,H.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,P.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,P.jsx)(Pe,{ref:d,"aria-label":`TENS trailer`,src:W,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,P.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,P.jsxs)(q,{"aria-label":`Support TENS`,role:`group`,children:[(0,P.jsx)(`h3`,{children:`Support TENS`}),(0,P.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,P.jsx)(Fe,{children:n.map(({key:t,price:n})=>(0,P.jsx)(ke,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,P.jsx)(D,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Le=Object.freeze([...ue.map(T),`themeBundle`]),Re=(e,t=C())=>{let[n,r]=(0,N.useState)({});return(0,N.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Le)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},ze=u.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Be=`The store could not complete that. Please try again.`,J=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,Y=e=>e?`All themes · ${e}`:`All themes`,Ve=(e,t)=>{let[n,r]=(0,N.useState)(!1),[i,a]=(0,N.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Be})}catch{a({error:!0,text:Be})}finally{r(!1)}}}},He=({style:e,prices:t={},onBought:n,onStop:r,service:i=C()})=>{let{busy:a,status:o,setStatus:c,run:l}=Ve(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=fe[e],d=t[T(e)];return(0,N.useEffect)(()=>{c(null)},[e,c]),(0,P.jsxs)(ze,{"aria-label":`theme shop`,children:[(0,P.jsxs)(z,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{"aria-label":`buy ${u} style`,disabled:a,onClick:()=>l(()=>i.purchase(T(e))),type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,P.jsx)(_,{"aria-label":`buy all themes`,disabled:a,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:Y(t.themeBundle)})})]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{"aria-label":`restore purchases`,disabled:a,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,P.jsx)(s,{children:`Restore purchases`})}),(0,P.jsx)(_,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,P.jsx)(s,{children:`Stop preview`})})]}),(0,P.jsx)(z,{children:J}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.text})]})},Ue=({price:e,service:t=C()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,N.useState)(!1),{busy:a,status:o,run:c}=Ve(()=>i(!0),n);return r?(0,P.jsx)(z,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,P.jsxs)(ze,{"aria-label":`all themes`,children:[(0,P.jsx)(R,{children:(0,P.jsx)(_,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:Y(e)})})}),(0,P.jsx)(z,{children:J}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.text})]})},We=u.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Ge=u(R)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Ke=u.div`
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
`,qe=u.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Je=u.li`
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
`,Ye=u.svg`
  display: block;
  height: 64px;
  width: 100%;
`,X=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Xe=u.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,Ze=u.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Qe=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,$e=u.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,et=u.button`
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
`,tt=u.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,nt=u.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,rt=u.span`
  font-size: 0.85rem;
  font-weight: 600;
`,it=u.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,at=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,ot=u.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,st=Object.freeze({}),ct=()=>!1,lt=(0,N.memo)(({value:e,previewing:t=null,isLocked:n=ct,prices:r=st,onChange:i,onPreview:a})=>{let o=p();return(0,P.jsx)(Qe,{role:`group`,"aria-label":`theme style`,children:me.map(s=>(0,P.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,P.jsx)($e,{id:`style-section-${s.id}`,children:s.label}),(0,P.jsx)(Ze,{children:s.styles.map(s=>{let c=O[`${s}:${o?.mode}`]??ce(o?.mode,s),{label:l,description:u}=fe[s],d=n(s),f=(t??e)===s;return(0,P.jsxs)(et,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,P.jsxs)(tt,{"aria-hidden":`true`,$preview:c,children:[(0,P.jsx)(nt,{$color:c.color.accent,$glow:!!c.game}),(0,P.jsx)(nt,{$color:c.color.good,$width:`1.4rem`}),(0,P.jsx)(nt,{$color:c.color.warn})]}),(0,P.jsxs)(rt,{children:[f&&(0,P.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,P.jsx)(it,{$preview:c,children:u}),d&&(0,P.jsxs)(ot,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});lt.displayName=`StylePicker`;var ut=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},dt=u.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,ft=u.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${f}
`,Z=({label:e,danger:t=!1,landmark:n=!1,children:r})=>N.Children.toArray(r).length===0?null:(0,P.jsxs)(`div`,{role:n?`region`:void 0,"aria-label":n?e:void 0,children:[(0,P.jsx)(dt,{$danger:t,children:e}),(0,P.jsx)(ft,{children:r})]}),Q=u.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,pt=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
  padding: 0.65rem 0.75rem;
`,mt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n,iCloudSyncEnabled:r})=>(0,P.jsx)(Q,{children:(0,P.jsxs)(pt,{children:[t?`Progress does not transfer automatically between web and apps. `:`Progress doesn’t transfer automatically between devices or between web and apps. `,e&&`Back it up first, then restore using the same account on a build with compatible Cloud backup. `,t&&`On Apple devices, iCloud backup uses the same Apple Account. Automatic iCloud sync is optional and stays within Apple devices. `,r&&`Automatic iCloud sync is enabled for this slot. `,!e&&!t&&!n&&`Cloud backup isn’t available in this build, so your main progress stays local. `,`File and paste restores are for Sandbox with Lab Access.`]})}),ht=l`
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
`,gt=u.button`
  ${ht}
  cursor: pointer;
  ${e=>e.$selected&&l`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,_t=u.div`
  ${ht}
`,vt=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,yt=u.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,bt=u.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,xt=u.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,St=u.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Ct=u.div`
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
`,wt=u(Ct)`
  border-top: 0;
`,Tt=u(Ct)`
  ${e=>e.$panel&&l`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,P.jsx)(Q,{children:(0,P.jsxs)(_t,{$danger:r,children:[(0,P.jsx)(yt,{"aria-hidden":`true`,children:e}),(0,P.jsx)(bt,{children:t}),i]})}):(0,P.jsx)(Et,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Et=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=te(t,{title:t});return(0,P.jsxs)(Q,{children:[(0,P.jsxs)(gt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,P.jsx)(yt,{"aria-hidden":`true`,children:e}),(0,P.jsx)(bt,{children:t}),n!=null&&n!==``&&(0,P.jsx)(xt,{children:n}),(0,P.jsx)(St,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,P.jsx)(Tt,{$panel:s,children:a}))]})},Dt=(0,N.memo)(function(){let[e,t]=(0,N.useState)(()=>w(le(new Date)));return(0,N.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(w(le(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,P.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,P.jsxs)(L,{"aria-label":`today’s thought`,children:[(0,P.jsx)(`h2`,{children:`Thought for the day`}),(0,P.jsx)(`p`,{children:e})]})}):null}),Ot=({iCloudSync:e,achievementGestures:n,onAchievementGestureChange:l,achievementNotificationSeconds:u,onAchievementNotificationSecondsChange:d,game:f,gameHaptics:p,rebootIntroPending:b=!1,onReset:ee,onResetByteFoundry:te,onRestartPurge:ie,onSandboxOpened:ce,layoutMode:le=`auto`,onLayoutModeChange:ue,themePreference:w=`system`,onThemePreferenceChange:de,themeStyle:T=oe,onThemeStyleChange:E,themeEntitlements:D=null,themePreview:O=null,onThemePreviewChange:k,themesForSale:A=S,tabletSinglePage:me=!1})=>{let he=e?.backend??null,j=o(f.state),M=!!f.sandboxActive,F=f.supporterUnlocked,I=!M,[B,ye]=(0,N.useState)(``),[V,xe]=(0,N.useState)(null),[we,De]=(0,N.useState)(!1),[Oe,H]=(0,N.useState)(!1),U=(0,N.useCallback)(e=>!x(e,D,A),[D,A]),W=Re(A&&!!E),Ae=U(T)?oe:T,je=!!(O&&U(O));(0,N.useEffect)(()=>()=>k?.(null),[k]);let Me=f.state.era?.count??0,G=f.state.eons?.balance??0,Ne=g(f.state),K=h(f.state),Pe=f.state.purge?.points??0,q=e=>e===1?`Kernel`:`Kernels`,Fe=y(f.state,{kind:`rebootReached`}),Le=y(f.state,{kind:`googolReached`}),ze=y(f.state,{kind:`storageUnlocked`}),Be=f.state.prestigeMuseum??{history:[],pinnedIds:[]},J=new Set(Be.pinnedIds??[]),Y=Be.history??[],Ve=Y.filter(e=>J.has(e.id)),Ze=F?Y:Y.slice(0,1),Qe=e=>{e.preventDefault();let t=f.redeemUnlockCode(B);t.ok?(ye(``),xe({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):xe({error:!0,text:`That code is not valid.`})},$e=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&f.renameSaveSlot(e.id,t)},et=e=>{j&&e.isActive||window.confirm(ne(e))&&f.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},tt=()=>{j||window.confirm(re())&&f.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},nt=()=>{g(f.state)&&(f.actions.eraAscend(),H(!1))},[rt,it]=(0,N.useState)(0),ot=!!C().iapAvailable,st=ut(f.opsSamples??[],`money`),ct=ut(f.opsSamples??[],`prestigePoints`);return(0,P.jsx)(ae,{enabled:me,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,P.jsxs)(We,{children:[(0,P.jsx)(m,{title:`Settings`}),(0,P.jsxs)(Z,{label:`Game`,children:[M&&(0,P.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,P.jsx)(Ce,{restoreBackup:f.restoreSandboxBackup,unlocked:F})}),!M&&(0,P.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,P.jsx)(Ee,{changeSandbox:f.changeSandbox,onOpened:ce,purchaseRevision:rt,slotId:f.savesMeta?.activeSlotId??`0`},f.savesMeta?.activeSlotId)}),!1,I&&(0,P.jsx)($,{icon:`💛`,label:`Supporter`,value:F?`Unlocked`:`Free`,children:(0,P.jsxs)(L,{"aria-label":`supporter pack section`,children:[(0,P.jsx)(`h2`,{children:`Supporter pack`}),(0,P.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),F?(0,P.jsxs)(z,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(X,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,P.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,P.jsxs)(_e,{onSubmit:Qe,children:[(0,P.jsx)(ve,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>ye(e.target.value),placeholder:`Enter unlock code`,value:B}),(0,P.jsx)(_,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,P.jsx)(s,{children:`Redeem code`})})]})]}),V&&(0,P.jsx)(z,{$error:V.error,children:V.text})]})}),!M&&(0,P.jsx)($,{icon:`💾`,label:`Game slots`,value:f.saveSlots?.find(e=>e.isActive)?.name,children:(0,P.jsxs)(L,{"aria-label":`game slots section`,children:[(0,P.jsx)(`h2`,{children:`Game slots`}),(0,P.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(f.saveSlots??[]).map(e=>(0,P.jsxs)(Ge,{$active:e.isActive,children:[(0,P.jsxs)(Ke,{children:[(0,P.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,P.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:I?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,P.jsxs)(R,{children:[!e.isActive&&(0,P.jsx)(_,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>f.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:`Play`})}),(0,P.jsx)(_,{"aria-label":`rename ${e.name}`,onClick:()=>$e(e),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Rename`})}),(0,P.jsx)(_,{"aria-label":`clear ${e.name}`,disabled:j&&e.isActive,onClick:()=>et(e),title:j&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,P.jsx)(s,{children:`Clear…`})})]})]},e.id))]})}),Fe&&(0,P.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${G} ${q(G)}`,children:(0,P.jsxs)(L,{"aria-label":`reboot section`,children:[(0,P.jsx)(`h2`,{children:`Reboot`}),(0,P.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,P.jsxs)(R,{children:[(0,P.jsx)(`span`,{children:`Reboots`}),(0,P.jsx)(`strong`,{children:Me})]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(`span`,{children:`Kernels`}),(0,P.jsxs)(`strong`,{children:[G,` `,q(G)]})]}),(0,P.jsx)(`p`,{children:Ne?`Ready — next Reboot awards ${K} ${q(K)}.`:`Requires 1 Googol PP unspent (you have ${a(Pe)} PP).`}),(0,P.jsx)(_,{"aria-label":b?`Reboot — introduction pending`:Ne?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!Ne||b,onClick:()=>H(!0),type:`button`,variant:`prestige`,children:(0,P.jsx)(s,{children:`⏻ Reboot…`})})]})}),Le&&(0,P.jsx)($,{icon:`📜`,label:`System log`,value:F?`${Y.length}`:`🔒`,children:(0,P.jsxs)(L,{"aria-label":`system log section`,children:[(0,P.jsx)(`h2`,{children:`System log`}),F?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ve.length>0&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(X,{children:`Pinned`}),(0,P.jsx)(qe,{"aria-label":`pinned purge entries`,children:Ve.map(e=>(0,P.jsxs)(Je,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,P.jsx)(`div`,{children:(0,P.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,r(e.moneyBits)]})})]}),(0,P.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,P.jsx)(X,{children:`Recent history`}),Ze.length===0?(0,P.jsx)(X,{children:`No purges recorded yet.`}):(0,P.jsx)(qe,{"aria-label":`system log history`,children:Ze.map(e=>(0,P.jsxs)(Je,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,P.jsx)(`div`,{children:(0,P.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,i(e.moneyBits)]})})]}),J.has(e.id)?(0,P.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Unpin`})}):(0,P.jsx)(_,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:J.size>=10,onClick:()=>f.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Pin`})})]},e.id))})]}):(0,P.jsxs)(X,{children:[`History still records in the background.`,I&&` Unlock Supporter to browse past purges and pin up to 10.`,Y.length>0&&` Latest: Purge #${Y[0].purgeNumber} (+${Y[0].pointsAwarded} PP).`]})]})}),ze&&(0,P.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>f.actions.recordEasterEgg?.(`taskManagerOpened`),value:F?null:`🔒`,children:(0,P.jsxs)(L,{"aria-label":`task manager section`,children:[(0,P.jsx)(`h2`,{children:`Task Manager`}),F?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,r(f.state.resources?.base??0),` · PP: `,f.state.purge?.points??0]}),(0,P.jsx)(X,{children:`Bits`}),(0,P.jsx)(Ye,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,P.jsx)(`path`,{d:st||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,P.jsx)(X,{children:`Purge Points`}),(0,P.jsx)(Ye,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,P.jsx)(`path`,{d:ct||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,P.jsx)(X,{children:I?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,P.jsxs)(Z,{label:`Data`,children:[!M&&(0,P.jsx)(mt,{cloudAvailable:!1,iCloudAvailable:!!he,iCloudPending:!!(e&&e.backend===void 0),iCloudSyncEnabled:!!e?.linked}),!1,he&&!M&&(0,P.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,P.jsx)(be,{backend:he,game:f,sync:e,slotId:f.savesMeta?.activeSlotId??`0`})},f.savesMeta?.activeSlotId),!M&&(0,P.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,P.jsx)(Se,{game:f})}),(0,P.jsx)($,{icon:`ℹ`,label:`About`,children:(0,P.jsx)(Ie,{})}),(0,P.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,P.jsx)(Te,{onTermsSkimmed:()=>f.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),ot&&(0,P.jsx)(Z,{label:`Purchases`,landmark:!0,children:(0,P.jsx)(Q,{children:(0,P.jsx)(wt,{children:(0,P.jsx)(ke,{kind:`restore`,onRestored:()=>it(e=>e+1)})})})}),(0,P.jsxs)(Z,{label:`Display`,children:[(0,P.jsx)(Dt,{}),p?.supported&&(0,P.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,P.jsxs)(L,{"aria-label":`haptic feedback`,children:[(0,P.jsx)(`h2`,{children:`Haptics`}),(0,P.jsxs)(vt,{children:[(0,P.jsx)(`span`,{children:`Taps`}),(0,P.jsx)(t,{type:`button`,$on:p.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":p.taps,onClick:()=>p.change(`taps`,!p.taps)})]}),(0,P.jsxs)(vt,{children:[(0,P.jsx)(`span`,{children:`Game events`}),(0,P.jsx)(t,{type:`button`,$on:p.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":p.events,onClick:()=>p.change(`events`,!p.events)})]})]})}),v.enabled&&d&&(0,P.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${u} s`,children:(0,P.jsxs)(L,{"aria-label":`achievement notification settings`,children:[(0,P.jsx)(`h2`,{children:`Achievements`}),(0,P.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,P.jsx)(ge,{seconds:u,onCommit:d}),l&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(vt,{children:[(0,P.jsx)(`span`,{children:`Swipe to dismiss`}),(0,P.jsx)(t,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>l(`swipeDismiss`,!n.swipeDismiss)})]}),(0,P.jsxs)(vt,{children:[(0,P.jsx)(`span`,{children:`Tap to expand`}),(0,P.jsx)(t,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>l(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,P.jsx)($,{icon:`🎨`,inline:(0,P.jsx)(Xe,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,P.jsx)(_,{"aria-label":`use ${e} theme`,"aria-pressed":w===e,onClick:()=>de?.(e),type:`button`,variant:w===e?`primary`:`neutral`,children:(0,P.jsx)(s,{children:t})},e))}),label:`Theme`}),E&&(0,P.jsx)($,{icon:`✦`,label:`Style`,value:fe[Ae]?.label??fe.tens.label,children:(0,P.jsxs)(L,{"aria-label":`style settings`,children:[(0,P.jsx)(c,{as:`h2`,children:`Style`}),(0,P.jsx)(lt,{value:Ae,previewing:O,isLocked:U,prices:W,onChange:E,onPreview:k}),je&&(0,P.jsx)(He,{style:O,prices:W,onBought:E,onStop:()=>k?.(null)}),A&&!je&&D&&!D.themeBundle&&(0,P.jsx)(Ue,{price:W.themeBundle}),(0,P.jsxs)(at,{children:[`Each style has a light and a dark version, picked by Theme above.`,A&&(D?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),ue&&(0,P.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,P.jsx)(Xe,{role:`group`,"aria-label":`layout preference`,children:pe.map(e=>(0,P.jsx)(_,{"aria-label":`use ${e} layout`,"aria-pressed":le===e,onClick:()=>ue(e),type:`button`,variant:le===e?`primary`:`neutral`,children:(0,P.jsx)(s,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,P.jsx)(Z,{danger:!0,label:`Danger zone`,children:(0,P.jsx)($,{danger:!0,icon:`⚠`,label:M?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,P.jsxs)(L,{"aria-label":`danger zone`,children:[(0,P.jsx)(`h2`,{children:`Danger zone`}),(0,P.jsx)(`p`,{children:M?`Reset Sandbox progress and start from the Byte Foundry.`:(0,P.jsxs)(P.Fragment,{children:[`Erase progress in “`,f.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,P.jsxs)(_,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:j,onClick:ee,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,P.jsxs)(s,{children:[`↺ `,M?`Reset Sandbox…`:`Reset current game…`]}),(0,P.jsx)(c,{id:`settings-reset-description`,children:M?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),f.state.intro?.mainGameUnlocked&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,P.jsx)(_,{"aria-label":`Restart current Purge`,disabled:j,onClick:ie,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,P.jsx)(s,{children:`↺ Restart current Purge…`})})]}),(0,P.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,P.jsxs)(_,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:j,onClick:te,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,P.jsx)(s,{children:`↺ Reformat Byte Foundry…`}),(0,P.jsx)(c,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!M&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,P.jsx)(_,{"aria-label":`Erase all game progress`,disabled:j||!1,onClick:tt,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,P.jsx)(s,{children:`Erase all game progress…`})})]})]})})}),(0,P.jsxs)(se,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>H(!1),onConfirm:nt,open:Oe,title:`Reboot?`,children:[(0,P.jsxs)(`p`,{children:[`Awards `,K,` `,q(K),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,P.jsxs)(`p`,{children:[(0,P.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,P.jsxs)(`p`,{children:[(0,P.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})})};export{mt as ProgressPortabilityNote,lt as StylePicker,Ot as default};