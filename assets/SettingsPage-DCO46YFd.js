import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./Switch--VDMfdhw.js";import{t as n}from"./react-DlmbjZJV.js";import{$o as r,Qo as i,Xo as a,_a as o,c as s,d as c,dc as l,fc as u,g as d,h as f,mc as p,n as m,nr as h,oa as g,s as _,ts as v,wi as y}from"./PageHeader-yQY6gMhl.js";import{A as ee,B as b,C as x,D as te,E as ne,F as S,H as C,I as re,L as w,M as ie,N as ae,P as oe,R as se,S as ce,T,V as E,d as D,f as O,j as k,k as le,l as A,p as ue,w as de,z as fe}from"./index-DwzuEFmk.js";import{t as pe}from"./dist-BT4nE-O8.js";import{t as j}from"./StatCard-Ch4c3f7O.js";import{L as M}from"./dailyChallenges-CE2BeZDC.js";var N=e(n(),1),P=d(),F=u.input`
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
`;function me({seconds:e,onCommit:t}){let n=(0,N.useRef)(null),[r,i]=(0,N.useState)(null),a=r??e;return(0,N.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(F,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,P.jsxs)(I,{"aria-hidden":`true`,children:[(0,P.jsxs)(`span`,{children:[3,` s`]}),(0,P.jsxs)(`strong`,{children:[a,` s`]}),(0,P.jsxs)(`span`,{children:[15,` s`]})]})]})}var L=u(j)`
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
`,he=u.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ge=u.input`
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
`,B=e=>Object.assign(Error(e),{code:e}),_e=e=>{let t=new Date(e);return e&&!Number.isNaN(t.getTime())?t.toLocaleString():null},ve=({backend:e,game:t,slotId:n,sync:r})=>{let[i,a]=(0,N.useState)(null),[o,c]=(0,N.useState)(null),[l,u]=(0,N.useState)(!1),[d,f]=(0,N.useState)(!1),p=(0,N.useRef)(!1),m=(0,N.useRef)(!1),h=(0,N.useRef)(null),g=()=>{h.current?.(),h.current=null};(0,N.useEffect)(()=>(p.current=!0,()=>{p.current=!1,g()}),[]);let v=async e=>{if(!m.current){m.current=!0,u(!0),c(null);try{let t=await e();p.current&&t&&c({error:!1,message:t})}catch(e){p.current&&c({error:!0,message:te(e?.code)})}finally{m.current=!1,p.current&&u(!1)}}},y=i=>{if(!(r&&!h.current&&(h.current=r.reserveManual(),!h.current)))return v(async()=>{let r=!1;try{let o=i===`backup`?t.prepareCloudUpload():t.prepareICloudRestore();if(!o)throw B(`save_changed`);let s=await e.inspect({slotId:n});if(!p.current)return;if(i===`restore`&&!s.version)return`No iCloud backup for this slot.`;if(s.version&&s.schemaVersion>3)throw B(`incompatible_backup`);a({kind:i,remote:s,apply:o,pair:d}),r=!0}finally{r||g()}})},ee=async(e,t,n)=>{let i=await r?.completeManual({...e,pair:t,payload:n});return!i||i===`ignored`?``:i===`linked`?(p.current&&f(!1),` Automatic sync is on for this slot.`):` Automatic sync was not updated. `+ne(i)},b=()=>{if(!i||m.current)return;a(null);let{kind:o,remote:s,apply:c,pair:l}=i,u={slotId:n,accountToken:s.accountToken};return s.version&&(u.version=s.version),v(async()=>{try{if(r&&!r.pauseForManual(s.accountToken))throw B(`storage_error`);if(o===`backup`){let t=c();if(t==null)throw B(`save_changed`);let n=await e.backup({...u,schemaVersion:3,payload:t});return!p.current||c()==null?void 0:`Progress backed up to iCloud.`+await ee({...u,version:n?.version},l,t)}let{payload:n}=await e.restore(u);if(!p.current)return;if(typeof n!=`string`)throw B(`invalid_backup`);let i=c(n);if(!i.ok)throw B([`save_changed`,`storage_error`].includes(i.reason)?i.reason:`invalid_backup`);let a=t.exportSaveJson?.();return`iCloud backup restored to this slot.`+await ee(u,l,a)}finally{g()}})},x=i?.kind===`restore`,S=!!i?.remote.version,C=_e(i?.remote.savedAt);return(0,P.jsxs)(L,{"aria-label":`iCloud backup section`,children:[(0,P.jsx)(`h2`,{children:`iCloud backup`}),(0,P.jsx)(`p`,{children:`Use the same Apple Account on your Apple devices. Each slot has its own backup.`}),r&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(_,{disabled:l||!!i,onClick:()=>r.linked?r.stop():f(e=>!e),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:r.linked?`Stop automatic sync`:d?`Cancel sync setup`:`Set up automatic sync`})}),r.linked&&(0,P.jsx)(z,{role:`status`,children:ne(r.status)}),d&&(0,P.jsx)(`p`,{children:`Choose Back up to iCloud or Restore from iCloud to set the starting copy. If both copies change later, sync pauses instead of choosing for you.`})]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{disabled:l||!!i||!!r?.busy,onClick:()=>y(`backup`),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Back up to iCloud`})}),(0,P.jsx)(_,{disabled:l||!!i||!!r?.busy,onClick:()=>y(`restore`),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Restore from iCloud`})})]}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.message}),(0,P.jsxs)(ce,{open:!!i,onCancel:()=>{a(null),g()},onConfirm:b,title:x?`Replace progress in this slot?`:S?`Replace this iCloud backup?`:`Back up this slot to iCloud?`,confirmLabel:x?`Replace progress`:S?`Replace backup`:`Back up`,confirmVariant:x||S?`danger`:`primary`,children:[x?(0,P.jsx)(`p`,{children:`This replaces current progress on this device in the active slot. Back up your local progress separately if you want to keep it.`}):S?(0,P.jsx)(`p`,{children:`This replaces the existing iCloud backup for this slot. Progress on other devices is not changed.`}):(0,P.jsx)(`p`,{children:`A copy of progress in the active slot will be stored privately in your iCloud account.`}),C&&(0,P.jsxs)(`p`,{children:[`iCloud backup: `,C,`.`]}),i?.pair&&(0,P.jsx)(`p`,{children:`This will also turn on automatic sync for this slot on this device.`})]})]})},V=u.textarea`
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
`,ye={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},be=({game:e})=>{let[t,n]=(0,N.useState)(``),[r,i]=(0,N.useState)(null);return(0,P.jsxs)(L,{"aria-label":`back up progress section`,children:[(0,P.jsx)(`h2`,{children:`Back up progress`}),(0,P.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,P.jsx)(s,{children:`Copy backup`})}),(0,P.jsx)(_,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,P.jsx)(s,{children:`Download file`})})]}),t&&(0,P.jsx)(V,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,P.jsx)(z,{$error:r.error,role:`status`,children:r.text})]})},xe=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,N.useState)(``),[i,a]=(0,N.useState)(null),[o,c]=(0,N.useState)(!1),l=(0,N.useRef)(null),u=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){c(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:ye[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{c(!1)}}};return(0,P.jsxs)(L,{"aria-label":`sandbox tools section`,children:[(0,P.jsx)(`h2`,{children:`Restore backup`}),(0,P.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(V,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{disabled:o,onClick:()=>l.current?.click(),type:`button`,children:(0,P.jsx)(s,{children:`Choose file…`})}),(0,P.jsx)(_,{disabled:o||!n.trim(),onClick:()=>u(n),type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:`Restore backup`})}),(0,P.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){c(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{c(!1)}}},ref:l,type:`file`})]}),i&&(0,P.jsx)(z,{$error:i.error,role:`status`,children:i.text})]}):(0,P.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},Se=u.div`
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
`,Ce=({onTermsSkimmed:e,service:t=k()})=>{let[n,r]=(0,N.useState)(!1),[i,a]=(0,N.useState)(!1),[o,c]=(0,N.useState)(!1);(0,N.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),c(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),c(!e.ok)}catch{c(!0)}finally{a(!1)}},u=(0,N.useRef)(null),d=(0,N.useRef)(!1),f=(0,N.useRef)(e);return f.current=e,(0,N.useEffect)(()=>{let e=()=>{u.current!==null&&(document.visibilityState===`hidden`?d.current=!0:(d.current&&Date.now()-u.current<=3e3&&f.current?.(),u.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,P.jsxs)(L,{"aria-label":`legal section`,children:[(0,P.jsx)(`h2`,{children:`Legal`}),(0,P.jsxs)(Se,{children:[(0,P.jsx)(`a`,{href:oe,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,P.jsx)(`a`,{href:re,onClick:()=>{u.current=Date.now(),d.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,P.jsx)(_,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Ad privacy options`})}),o&&(0,P.jsx)(z,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},we=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,N.useState)(!1),[o,c]=(0,N.useState)(!0),[l,u]=(0,N.useState)(!1),[d,f]=(0,N.useState)(!1),[p,m]=(0,N.useState)(``),[h,g]=(0,N.useState)(!1);(0,N.useEffect)(()=>{let e=!0;return Promise.all([T(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let v=async n=>{g(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,P.jsxs)(L,{"aria-label":`sandbox section`,children:[(0,P.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&o&&(0,P.jsxs)(R,{children:[i&&(0,P.jsx)(_,{disabled:d,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:`Resume Sandbox`})}),(0,P.jsx)(_,{disabled:d,onClick:()=>i?g(!0):v(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,P.jsx)(s,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,P.jsx)(z,{$error:!0,role:`status`,children:p}),(0,P.jsx)(ce,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>v(`replace`),open:h,title:`Replace Sandbox?`,children:(0,P.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Te=u(_)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,Ee=u.span`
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
`,De=({kind:e,price:t,service:n=k(),onRestored:r})=>{let[i,a]=(0,N.useState)(!1),[o,c]=(0,N.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),c(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(R,{children:(0,P.jsx)(_,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,P.jsx)(s,{children:i?`Restoring…`:d})})}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.text})]}):(0,P.jsxs)(`div`,{children:[(0,P.jsx)(Te,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,P.jsxs)(Ee,{children:[d,t&&(0,P.jsx)(`small`,{children:t})]})}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.text})]})},H=M(),U=`https://www.mohanpednekar.com/projects/tens/`,W=`${U}just-one-more-upgrade.mp4`,Oe=u.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,ke=u.span`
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
`,Ae=u.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,G=u.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,K=u.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,q=u.div`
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
`,je=u.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,J=u.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Me=u.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ne=({service:e=k(),version:t=ie})=>{let[n,r]=(0,N.useState)([]),[i,a]=(0,N.useState)(!1),[o,s]=(0,N.useState)(!1),[c,l]=(0,N.useState)(!1),u=(0,N.useId)(),d=(0,N.useRef)(null);return(0,N.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,P.jsxs)(L,{"aria-label":`about section`,children:[(0,P.jsx)(`h2`,{children:`About`}),(0,P.jsxs)(Oe,{children:[(0,P.jsx)(ke,{"aria-hidden":`true`,children:`10`}),(0,P.jsxs)(`div`,{children:[(0,P.jsx)(Ae,{children:`TENS`}),(0,P.jsx)(G,{children:`The Exponential Number Sequence`}),(0,P.jsxs)(G,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,P.jsxs)(K,{children:[(0,P.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,P.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,P.jsxs)(q,{children:[(0,P.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,P.jsx)(`a`,{href:U,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,P.jsx)(`a`,{href:`${S}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),pe.getPlatform()===`ios`&&(0,P.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,H.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,P.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,P.jsx)(je,{ref:d,"aria-label":`TENS trailer`,src:W,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,P.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,P.jsxs)(J,{"aria-label":`Support TENS`,role:`group`,children:[(0,P.jsx)(`h3`,{children:`Support TENS`}),(0,P.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,P.jsx)(Me,{children:n.map(({key:t,price:n})=>(0,P.jsx)(De,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,P.jsx)(A,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Pe=Object.freeze([...ae.map(w),`themeBundle`]),Fe=(e,t=k())=>{let[n,r]=(0,N.useState)({});return(0,N.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Pe)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},Ie=u.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Le=`The store could not complete that. Please try again.`,Y=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,X=e=>e?`All themes · ${e}`:`All themes`,Re=(e,t)=>{let[n,r]=(0,N.useState)(!1),[i,a]=(0,N.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Le})}catch{a({error:!0,text:Le})}finally{r(!1)}}}},ze=({style:e,prices:t={},onBought:n,onStop:r,service:i=k()})=>{let{busy:a,status:o,setStatus:c,run:l}=Re(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=fe[e],d=t[w(e)];return(0,N.useEffect)(()=>{c(null)},[e,c]),(0,P.jsxs)(Ie,{"aria-label":`theme shop`,children:[(0,P.jsxs)(z,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{"aria-label":`buy ${u} style`,disabled:a,onClick:()=>l(()=>i.purchase(w(e))),type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,P.jsx)(_,{"aria-label":`buy all themes`,disabled:a,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:X(t.themeBundle)})})]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(_,{"aria-label":`restore purchases`,disabled:a,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,P.jsx)(s,{children:`Restore purchases`})}),(0,P.jsx)(_,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,P.jsx)(s,{children:`Stop preview`})})]}),(0,P.jsx)(z,{children:Y}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.text})]})},Be=({price:e,service:t=k()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,N.useState)(!1),{busy:a,status:o,run:c}=Re(()=>i(!0),n);return r?(0,P.jsx)(z,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,P.jsxs)(Ie,{"aria-label":`all themes`,children:[(0,P.jsx)(R,{children:(0,P.jsx)(_,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:X(e)})})}),(0,P.jsx)(z,{children:Y}),o&&(0,P.jsx)(z,{$error:o.error,role:`status`,children:o.text})]})},Ve=u.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,He=u(R)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Ue=u.div`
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
`,We=u.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ge=u.li`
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
`,Ke=u.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Z=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,qe=u.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,Je=u.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Ye=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,Xe=u.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Ze=u.button`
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
`,Qe=u.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,$e=u.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,et=u.span`
  font-size: 0.85rem;
  font-weight: 600;
`,tt=u.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,nt=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,rt=u.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,it=Object.freeze({}),at=()=>!1,ot=(0,N.memo)(({value:e,previewing:t=null,isLocked:n=at,prices:r=it,onChange:i,onPreview:a})=>{let o=p();return(0,P.jsx)(Ye,{role:`group`,"aria-label":`theme style`,children:b.map(s=>(0,P.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,P.jsx)(Xe,{id:`style-section-${s.id}`,children:s.label}),(0,P.jsx)(Je,{children:s.styles.map(s=>{let c=C[`${s}:${o?.mode}`]??E(o?.mode,s),{label:l,description:u}=fe[s],d=n(s),f=(t??e)===s;return(0,P.jsxs)(Ze,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,P.jsxs)(Qe,{"aria-hidden":`true`,$preview:c,children:[(0,P.jsx)($e,{$color:c.color.accent,$glow:!!c.game}),(0,P.jsx)($e,{$color:c.color.good,$width:`1.4rem`}),(0,P.jsx)($e,{$color:c.color.warn})]}),(0,P.jsxs)(et,{children:[f&&(0,P.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,P.jsx)(tt,{$preview:c,children:u}),d&&(0,P.jsxs)(rt,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});ot.displayName=`StylePicker`;var st=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},ct=u.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,lt=u.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${f}
`,Q=({label:e,danger:t=!1,landmark:n=!1,children:r})=>N.Children.toArray(r).length===0?null:(0,P.jsxs)(`div`,{role:n?`region`:void 0,"aria-label":n?e:void 0,children:[(0,P.jsx)(ct,{$danger:t,children:e}),(0,P.jsx)(lt,{children:r})]}),ut=u.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,dt=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
  padding: 0.65rem 0.75rem;
`,ft=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n,iCloudSyncEnabled:r})=>(0,P.jsx)(ut,{children:(0,P.jsxs)(dt,{children:[t?`Progress does not transfer automatically between web and apps. `:`Progress doesn’t transfer automatically between devices or between web and apps. `,e&&`Back it up first, then restore using the same account on a build with compatible Cloud backup. `,t&&`On Apple devices, iCloud backup uses the same Apple Account. Automatic iCloud sync is optional and stays within Apple devices. `,r&&`Automatic iCloud sync is enabled for this slot. `,!e&&!t&&!n&&`Cloud backup isn’t available in this build, so your main progress stays local. `,`File and paste restores are for Sandbox with Lab Access.`]})}),pt=l`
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
`,mt=u.button`
  ${pt}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,ht=u.div`
  ${pt}
`,gt=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,_t=u.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,vt=u.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,yt=u.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,bt=u.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,xt=u.div`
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
`,St=u(xt)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,N.useState)(!1);return i?(0,P.jsx)(ut,{children:(0,P.jsxs)(ht,{$danger:r,children:[(0,P.jsx)(_t,{"aria-hidden":`true`,children:e}),(0,P.jsx)(vt,{children:t}),i]})}):(0,P.jsxs)(ut,{children:[(0,P.jsxs)(mt,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,P.jsx)(_t,{"aria-hidden":`true`,children:e}),(0,P.jsx)(vt,{children:t}),n!=null&&n!==``&&(0,P.jsx)(yt,{children:n}),(0,P.jsx)(bt,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,P.jsx)(xt,{children:o})]})},Ct=(0,N.memo)(function(){let[e,t]=(0,N.useState)(()=>O(D(new Date)));return(0,N.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(O(D(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,P.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,P.jsxs)(L,{"aria-label":`today’s thought`,children:[(0,P.jsx)(`h2`,{children:`Thought for the day`}),(0,P.jsx)(`p`,{children:e})]})}):null}),wt=({iCloudSync:e,achievementGestures:n,onAchievementGestureChange:l,achievementNotificationSeconds:u,onAchievementNotificationSecondsChange:d,game:f,gameHaptics:p,rebootIntroPending:b=!1,onReset:te,onResetByteFoundry:ne,onRestartPurge:S,onSandboxOpened:C,layoutMode:re=`auto`,onLayoutModeChange:w,themePreference:ie=`system`,onThemePreferenceChange:ae,themeStyle:oe=se,onThemeStyleChange:T,themeEntitlements:E=null,themePreview:D=null,onThemePreviewChange:O,themesForSale:A=x})=>{let pe=e?.backend??null,j=o(f.state),M=!!f.sandboxActive,F=f.supporterUnlocked,I=!M,[B,_e]=(0,N.useState)(``),[V,ye]=(0,N.useState)(null),[Se,Te]=(0,N.useState)(!1),[Ee,H]=(0,N.useState)(!1),U=(0,N.useCallback)(e=>!de(e,E,A),[E,A]),W=Fe(A&&!!T),Oe=U(oe)?se:oe,ke=!!(D&&U(D));(0,N.useEffect)(()=>()=>O?.(null),[O]);let Ae=f.state.era?.count??0,G=f.state.eons?.balance??0,K=g(f.state),q=h(f.state),je=f.state.purge?.points??0,J=e=>e===1?`Kernel`:`Kernels`,Me=y(f.state,{kind:`rebootReached`}),Pe=y(f.state,{kind:`googolReached`}),Ie=y(f.state,{kind:`storageUnlocked`}),Le=f.state.prestigeMuseum??{history:[],pinnedIds:[]},Y=new Set(Le.pinnedIds??[]),X=Le.history??[],Re=X.filter(e=>Y.has(e.id)),Je=F?X:X.slice(0,1),Ye=e=>{e.preventDefault();let t=f.redeemUnlockCode(B);t.ok?(_e(``),ye({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):ye({error:!0,text:`That code is not valid.`})},Xe=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&f.renameSaveSlot(e.id,t)},Ze=e=>{j&&e.isActive||window.confirm(le(e))&&f.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},Qe=()=>{j||window.confirm(ee())&&f.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},$e=()=>{g(f.state)&&(f.actions.eraAscend(),H(!1))},[et,tt]=(0,N.useState)(0),rt=!!k().iapAvailable,it=st(f.opsSamples??[],`money`),at=st(f.opsSamples??[],`prestigePoints`);return(0,P.jsxs)(Ve,{children:[(0,P.jsx)(m,{title:`Settings`}),(0,P.jsxs)(Q,{label:`Game`,children:[M&&(0,P.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,P.jsx)(xe,{restoreBackup:f.restoreSandboxBackup,unlocked:F})}),!M&&(0,P.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,P.jsx)(we,{changeSandbox:f.changeSandbox,onOpened:C,purchaseRevision:et,slotId:f.savesMeta?.activeSlotId??`0`},f.savesMeta?.activeSlotId)}),!1,I&&(0,P.jsx)($,{icon:`💛`,label:`Supporter`,value:F?`Unlocked`:`Free`,children:(0,P.jsxs)(L,{"aria-label":`supporter pack section`,children:[(0,P.jsx)(`h2`,{children:`Supporter pack`}),(0,P.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),F?(0,P.jsxs)(z,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(Z,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,P.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,P.jsxs)(he,{onSubmit:Ye,children:[(0,P.jsx)(ge,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>_e(e.target.value),placeholder:`Enter unlock code`,value:B}),(0,P.jsx)(_,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,P.jsx)(s,{children:`Redeem code`})})]})]}),V&&(0,P.jsx)(z,{$error:V.error,children:V.text})]})}),!M&&(0,P.jsx)($,{icon:`💾`,label:`Game slots`,value:f.saveSlots?.find(e=>e.isActive)?.name,children:(0,P.jsxs)(L,{"aria-label":`game slots section`,children:[(0,P.jsx)(`h2`,{children:`Game slots`}),(0,P.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(f.saveSlots??[]).map(e=>(0,P.jsxs)(He,{$active:e.isActive,children:[(0,P.jsxs)(Ue,{children:[(0,P.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,P.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:I?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,P.jsxs)(R,{children:[!e.isActive&&(0,P.jsx)(_,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>f.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,P.jsx)(s,{children:`Play`})}),(0,P.jsx)(_,{"aria-label":`rename ${e.name}`,onClick:()=>Xe(e),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Rename`})}),(0,P.jsx)(_,{"aria-label":`clear ${e.name}`,disabled:j&&e.isActive,onClick:()=>Ze(e),title:j&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,P.jsx)(s,{children:`Clear…`})})]})]},e.id))]})}),Me&&(0,P.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${G} ${J(G)}`,children:(0,P.jsxs)(L,{"aria-label":`reboot section`,children:[(0,P.jsx)(`h2`,{children:`Reboot`}),(0,P.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,P.jsxs)(R,{children:[(0,P.jsx)(`span`,{children:`Reboots`}),(0,P.jsx)(`strong`,{children:Ae})]}),(0,P.jsxs)(R,{children:[(0,P.jsx)(`span`,{children:`Kernels`}),(0,P.jsxs)(`strong`,{children:[G,` `,J(G)]})]}),(0,P.jsx)(`p`,{children:K?`Ready — next Reboot awards ${q} ${J(q)}.`:`Requires 1 Googol PP unspent (you have ${a(je)} PP).`}),(0,P.jsx)(_,{"aria-label":b?`Reboot — introduction pending`:K?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!K||b,onClick:()=>H(!0),type:`button`,variant:`prestige`,children:(0,P.jsx)(s,{children:`⏻ Reboot…`})})]})}),Pe&&(0,P.jsx)($,{icon:`📜`,label:`System log`,value:F?`${X.length}`:`🔒`,children:(0,P.jsxs)(L,{"aria-label":`system log section`,children:[(0,P.jsx)(`h2`,{children:`System log`}),F?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Re.length>0&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Z,{children:`Pinned`}),(0,P.jsx)(We,{"aria-label":`pinned purge entries`,children:Re.map(e=>(0,P.jsxs)(Ge,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,P.jsx)(`div`,{children:(0,P.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,r(e.moneyBits)]})})]}),(0,P.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,P.jsx)(Z,{children:`Recent history`}),Je.length===0?(0,P.jsx)(Z,{children:`No purges recorded yet.`}):(0,P.jsx)(We,{"aria-label":`system log history`,children:Je.map(e=>(0,P.jsxs)(Ge,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,P.jsx)(`div`,{children:(0,P.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,i(e.moneyBits)]})})]}),Y.has(e.id)?(0,P.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Unpin`})}):(0,P.jsx)(_,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Y.size>=10,onClick:()=>f.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,P.jsx)(s,{children:`Pin`})})]},e.id))})]}):(0,P.jsxs)(Z,{children:[`History still records in the background.`,I&&` Unlock Supporter to browse past purges and pin up to 10.`,X.length>0&&` Latest: Purge #${X[0].purgeNumber} (+${X[0].pointsAwarded} PP).`]})]})}),Ie&&(0,P.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>f.actions.recordEasterEgg?.(`taskManagerOpened`),value:F?null:`🔒`,children:(0,P.jsxs)(L,{"aria-label":`task manager section`,children:[(0,P.jsx)(`h2`,{children:`Task Manager`}),F?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,r(f.state.resources?.base??0),` · PP: `,f.state.purge?.points??0]}),(0,P.jsx)(Z,{children:`Bits`}),(0,P.jsx)(Ke,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,P.jsx)(`path`,{d:it||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,P.jsx)(Z,{children:`Purge Points`}),(0,P.jsx)(Ke,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,P.jsx)(`path`,{d:at||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,P.jsx)(Z,{children:I?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,P.jsxs)(Q,{label:`Data`,children:[!M&&(0,P.jsx)(ft,{cloudAvailable:!1,iCloudAvailable:!!pe,iCloudPending:!!(e&&e.backend===void 0),iCloudSyncEnabled:!!e?.linked}),!1,pe&&!M&&(0,P.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,P.jsx)(ve,{backend:pe,game:f,sync:e,slotId:f.savesMeta?.activeSlotId??`0`})},f.savesMeta?.activeSlotId),!M&&(0,P.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,P.jsx)(be,{game:f})}),(0,P.jsx)($,{icon:`ℹ`,label:`About`,children:(0,P.jsx)(Ne,{})}),(0,P.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,P.jsx)(Ce,{onTermsSkimmed:()=>f.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),rt&&(0,P.jsx)(Q,{label:`Purchases`,landmark:!0,children:(0,P.jsx)(ut,{children:(0,P.jsx)(St,{children:(0,P.jsx)(De,{kind:`restore`,onRestored:()=>tt(e=>e+1)})})})}),(0,P.jsxs)(Q,{label:`Display`,children:[(0,P.jsx)(Ct,{}),p?.supported&&(0,P.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,P.jsxs)(L,{"aria-label":`haptic feedback`,children:[(0,P.jsx)(`h2`,{children:`Haptics`}),(0,P.jsxs)(gt,{children:[(0,P.jsx)(`span`,{children:`Taps`}),(0,P.jsx)(t,{type:`button`,$on:p.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":p.taps,onClick:()=>p.change(`taps`,!p.taps)})]}),(0,P.jsxs)(gt,{children:[(0,P.jsx)(`span`,{children:`Game events`}),(0,P.jsx)(t,{type:`button`,$on:p.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":p.events,onClick:()=>p.change(`events`,!p.events)})]})]})}),v.enabled&&d&&(0,P.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${u} s`,children:(0,P.jsxs)(L,{"aria-label":`achievement notification settings`,children:[(0,P.jsx)(`h2`,{children:`Achievements`}),(0,P.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,P.jsx)(me,{seconds:u,onCommit:d}),l&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(gt,{children:[(0,P.jsx)(`span`,{children:`Swipe to dismiss`}),(0,P.jsx)(t,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>l(`swipeDismiss`,!n.swipeDismiss)})]}),(0,P.jsxs)(gt,{children:[(0,P.jsx)(`span`,{children:`Tap to expand`}),(0,P.jsx)(t,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>l(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,P.jsx)($,{icon:`🎨`,inline:(0,P.jsx)(qe,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,P.jsx)(_,{"aria-label":`use ${e} theme`,"aria-pressed":ie===e,onClick:()=>ae?.(e),type:`button`,variant:ie===e?`primary`:`neutral`,children:(0,P.jsx)(s,{children:t})},e))}),label:`Theme`}),T&&(0,P.jsx)($,{icon:`✦`,label:`Style`,value:fe[Oe]?.label??fe.tens.label,children:(0,P.jsxs)(L,{"aria-label":`style settings`,children:[(0,P.jsx)(c,{as:`h2`,children:`Style`}),(0,P.jsx)(ot,{value:Oe,previewing:D,isLocked:U,prices:W,onChange:T,onPreview:O}),ke&&(0,P.jsx)(ze,{style:D,prices:W,onBought:T,onStop:()=>O?.(null)}),A&&!ke&&E&&!E.themeBundle&&(0,P.jsx)(Be,{price:W.themeBundle}),(0,P.jsxs)(nt,{children:[`Each style has a light and a dark version, picked by Theme above.`,A&&(E?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),w&&(0,P.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,P.jsx)(qe,{role:`group`,"aria-label":`layout preference`,children:ue.map(e=>(0,P.jsx)(_,{"aria-label":`use ${e} layout`,"aria-pressed":re===e,onClick:()=>w(e),type:`button`,variant:re===e?`primary`:`neutral`,children:(0,P.jsx)(s,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,P.jsx)(Q,{danger:!0,label:`Danger zone`,children:(0,P.jsx)($,{danger:!0,icon:`⚠`,label:M?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,P.jsxs)(L,{"aria-label":`danger zone`,children:[(0,P.jsx)(`h2`,{children:`Danger zone`}),(0,P.jsx)(`p`,{children:M?`Reset Sandbox progress and start from the Byte Foundry.`:(0,P.jsxs)(P.Fragment,{children:[`Erase progress in “`,f.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,P.jsxs)(_,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:j,onClick:te,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,P.jsxs)(s,{children:[`↺ `,M?`Reset Sandbox…`:`Reset current game…`]}),(0,P.jsx)(c,{id:`settings-reset-description`,children:M?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),f.state.intro?.mainGameUnlocked&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,P.jsx)(_,{"aria-label":`Restart current Purge`,disabled:j,onClick:S,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,P.jsx)(s,{children:`↺ Restart current Purge…`})})]}),(0,P.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,P.jsxs)(_,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:j,onClick:ne,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,P.jsx)(s,{children:`↺ Reformat Byte Foundry…`}),(0,P.jsx)(c,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!M&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,P.jsx)(_,{"aria-label":`Erase all game progress`,disabled:j||!1,onClick:Qe,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,P.jsx)(s,{children:`Erase all game progress…`})})]})]})})}),(0,P.jsxs)(ce,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>H(!1),onConfirm:$e,open:Ee,title:`Reboot?`,children:[(0,P.jsxs)(`p`,{children:[`Awards `,q,` `,J(q),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,P.jsxs)(`p`,{children:[(0,P.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,P.jsxs)(`p`,{children:[(0,P.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{ft as ProgressPortabilityNote,ot as StylePicker,wt as default};