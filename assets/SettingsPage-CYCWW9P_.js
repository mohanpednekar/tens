import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./Switch--VDMfdhw.js";import{t as n}from"./react-DlmbjZJV.js";import{$o as r,Qo as i,Xo as a,_a as o,c as s,d as c,dc as l,fc as u,g as d,h as f,mc as p,n as m,nr as h,oa as g,s as _,ts as v,wi as y}from"./PageHeader-yQY6gMhl.js";import{$ as b,C as ee,D as x,J as S,O as te,Q as ne,S as re,T as ie,X as ae,Y as oe,Z as se,b as ce,d as le,f as ue,l as C,p as de,q as w,w as T,x as fe}from"./index-BcD1-dnW.js";import{_ as E,d as D,g as O,h as k,p as pe,r as me,t as he,u as ge}from"./SidePanel-DrS_w5Jr.js";import{t as A}from"./dist-BT4nE-O8.js";import{t as j}from"./StatCard-Ch4c3f7O.js";var M=e(n(),1),N=d(),P=u.input`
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
`,F=u.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function _e({seconds:e,onCommit:t}){let n=(0,M.useRef)(null),[r,i]=(0,M.useState)(null),a=r??e;return(0,M.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(P,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,N.jsxs)(F,{"aria-hidden":`true`,children:[(0,N.jsxs)(`span`,{children:[3,` s`]}),(0,N.jsxs)(`strong`,{children:[a,` s`]}),(0,N.jsxs)(`span`,{children:[15,` s`]})]})]})}var I=u(j)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,L=u.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ve=u.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ye=u.input`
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
`,R=u.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,z=e=>Object.assign(Error(e),{code:e}),be=e=>{let t=new Date(e);return e&&!Number.isNaN(t.getTime())?t.toLocaleString():null},xe=({backend:e,game:t,slotId:n,sync:r})=>{let[i,a]=(0,M.useState)(null),[o,c]=(0,M.useState)(null),[l,u]=(0,M.useState)(!1),[d,f]=(0,M.useState)(!1),p=(0,M.useRef)(!1),m=(0,M.useRef)(!1),h=(0,M.useRef)(null),g=()=>{h.current?.(),h.current=null};(0,M.useEffect)(()=>(p.current=!0,()=>{p.current=!1,g()}),[]);let v=async e=>{if(!m.current){m.current=!0,u(!0),c(null);try{let t=await e();p.current&&t&&c({error:!1,message:t})}catch(e){p.current&&c({error:!0,message:ie(e?.code)})}finally{m.current=!1,p.current&&u(!1)}}},y=i=>{if(!(r&&!h.current&&(h.current=r.reserveManual(),!h.current)))return v(async()=>{let r=!1;try{let o=i===`backup`?t.prepareCloudUpload():t.prepareICloudRestore();if(!o)throw z(`save_changed`);let s=await e.inspect({slotId:n});if(!p.current)return;if(i===`restore`&&!s.version)return`No iCloud backup for this slot.`;if(s.version&&s.schemaVersion>3)throw z(`incompatible_backup`);a({kind:i,remote:s,apply:o,pair:d}),r=!0}finally{r||g()}})},b=async(e,t,n)=>{let i=await r?.completeManual({...e,pair:t,payload:n});return!i||i===`ignored`?``:i===`linked`?(p.current&&f(!1),` Automatic sync is on for this slot.`):` Automatic sync was not updated. `+T(i)},ee=()=>{if(!i||m.current)return;a(null);let{kind:o,remote:s,apply:c,pair:l}=i,u={slotId:n,accountToken:s.accountToken};return s.version&&(u.version=s.version),v(async()=>{try{if(r&&!r.pauseForManual(s.accountToken))throw z(`storage_error`);if(o===`backup`){let t=c();if(t==null)throw z(`save_changed`);let n=await e.backup({...u,schemaVersion:3,payload:t});return!p.current||c()==null?void 0:`Progress backed up to iCloud.`+await b({...u,version:n?.version},l,t)}let{payload:n}=await e.restore(u);if(!p.current)return;if(typeof n!=`string`)throw z(`invalid_backup`);let i=c(n);if(!i.ok)throw z([`save_changed`,`storage_error`].includes(i.reason)?i.reason:`invalid_backup`);let a=t.exportSaveJson?.();return`iCloud backup restored to this slot.`+await b(u,l,a)}finally{g()}})},x=i?.kind===`restore`,S=!!i?.remote.version,te=be(i?.remote.savedAt);return(0,N.jsxs)(I,{"aria-label":`iCloud backup section`,children:[(0,N.jsx)(`h2`,{children:`iCloud backup`}),(0,N.jsx)(`p`,{children:`Use the same Apple Account on your Apple devices. Each slot has its own backup.`}),r&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(_,{disabled:l||!!i,onClick:()=>r.linked?r.stop():f(e=>!e),type:`button`,variant:`neutral`,children:(0,N.jsx)(s,{children:r.linked?`Stop automatic sync`:d?`Cancel sync setup`:`Set up automatic sync`})}),r.linked&&(0,N.jsx)(R,{role:`status`,children:T(r.status)}),d&&(0,N.jsx)(`p`,{children:`Choose Back up to iCloud or Restore from iCloud to set the starting copy. If both copies change later, sync pauses instead of choosing for you.`})]}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{disabled:l||!!i||!!r?.busy,onClick:()=>y(`backup`),type:`button`,variant:`neutral`,children:(0,N.jsx)(s,{children:`Back up to iCloud`})}),(0,N.jsx)(_,{disabled:l||!!i||!!r?.busy,onClick:()=>y(`restore`),type:`button`,variant:`neutral`,children:(0,N.jsx)(s,{children:`Restore from iCloud`})})]}),o&&(0,N.jsx)(R,{$error:o.error,role:`status`,children:o.message}),(0,N.jsxs)(ce,{open:!!i,onCancel:()=>{a(null),g()},onConfirm:ee,title:x?`Replace progress in this slot?`:S?`Replace this iCloud backup?`:`Back up this slot to iCloud?`,confirmLabel:x?`Replace progress`:S?`Replace backup`:`Back up`,confirmVariant:x||S?`danger`:`primary`,children:[x?(0,N.jsx)(`p`,{children:`This replaces current progress on this device in the active slot. Back up your local progress separately if you want to keep it.`}):S?(0,N.jsx)(`p`,{children:`This replaces the existing iCloud backup for this slot. Progress on other devices is not changed.`}):(0,N.jsx)(`p`,{children:`A copy of progress in the active slot will be stored privately in your iCloud account.`}),te&&(0,N.jsxs)(`p`,{children:[`iCloud backup: `,te,`.`]}),i?.pair&&(0,N.jsx)(`p`,{children:`This will also turn on automatic sync for this slot on this device.`})]})]})},B=u.textarea`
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
`,Se={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Ce=({game:e})=>{let[t,n]=(0,M.useState)(``),[r,i]=(0,M.useState)(null);return(0,N.jsxs)(I,{"aria-label":`back up progress section`,children:[(0,N.jsx)(`h2`,{children:`Back up progress`}),(0,N.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,N.jsx)(s,{children:`Copy backup`})}),(0,N.jsx)(_,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,N.jsx)(s,{children:`Download file`})})]}),t&&(0,N.jsx)(B,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,N.jsx)(R,{$error:r.error,role:`status`,children:r.text})]})},we=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,M.useState)(``),[i,a]=(0,M.useState)(null),[o,c]=(0,M.useState)(!1),l=(0,M.useRef)(null),u=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){c(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:Se[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{c(!1)}}};return(0,N.jsxs)(I,{"aria-label":`sandbox tools section`,children:[(0,N.jsx)(`h2`,{children:`Restore backup`}),(0,N.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(B,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{disabled:o,onClick:()=>l.current?.click(),type:`button`,children:(0,N.jsx)(s,{children:`Choose file…`})}),(0,N.jsx)(_,{disabled:o||!n.trim(),onClick:()=>u(n),type:`button`,variant:`primary`,children:(0,N.jsx)(s,{children:`Restore backup`})}),(0,N.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){c(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{c(!1)}}},ref:l,type:`file`})]}),i&&(0,N.jsx)(R,{$error:i.error,role:`status`,children:i.text})]}):(0,N.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},Te=u.div`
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
`,Ee=({onTermsSkimmed:e,service:t=w()})=>{let[n,r]=(0,M.useState)(!1),[i,a]=(0,M.useState)(!1),[o,c]=(0,M.useState)(!1);(0,M.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),c(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),c(!e.ok)}catch{c(!0)}finally{a(!1)}},u=(0,M.useRef)(null),d=(0,M.useRef)(!1),f=(0,M.useRef)(e);return f.current=e,(0,M.useEffect)(()=>{let e=()=>{u.current!==null&&(document.visibilityState===`hidden`?d.current=!0:(d.current&&Date.now()-u.current<=3e3&&f.current?.(),u.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,N.jsxs)(I,{"aria-label":`legal section`,children:[(0,N.jsx)(`h2`,{children:`Legal`}),(0,N.jsxs)(Te,{children:[(0,N.jsx)(`a`,{href:ae,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,N.jsx)(`a`,{href:ne,onClick:()=>{u.current=Date.now(),d.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,N.jsx)(_,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,N.jsx)(s,{children:`Ad privacy options`})}),o&&(0,N.jsx)(R,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},De=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,M.useState)(!1),[o,c]=(0,M.useState)(!0),[l,u]=(0,M.useState)(!1),[d,f]=(0,M.useState)(!1),[p,m]=(0,M.useState)(``),[h,g]=(0,M.useState)(!1);(0,M.useEffect)(()=>{let e=!0;return Promise.all([ee(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let v=async n=>{g(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,N.jsxs)(I,{"aria-label":`sandbox section`,children:[(0,N.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&o&&(0,N.jsxs)(L,{children:[i&&(0,N.jsx)(_,{disabled:d,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,N.jsx)(s,{children:`Resume Sandbox`})}),(0,N.jsx)(_,{disabled:d,onClick:()=>i?g(!0):v(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,N.jsx)(s,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,N.jsx)(R,{$error:!0,role:`status`,children:p}),(0,N.jsx)(ce,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>v(`replace`),open:h,title:`Replace Sandbox?`,children:(0,N.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Oe=u(_)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,ke=u.span`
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
`,Ae=({kind:e,price:t,service:n=w(),onRestored:r})=>{let[i,a]=(0,M.useState)(!1),[o,c]=(0,M.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),c(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(L,{children:(0,N.jsx)(_,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,N.jsx)(s,{children:i?`Restoring…`:d})})}),o&&(0,N.jsx)(R,{$error:o.error,role:`status`,children:o.text})]}):(0,N.jsxs)(`div`,{children:[(0,N.jsx)(Oe,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,N.jsxs)(ke,{children:[d,t&&(0,N.jsx)(`small`,{children:t})]})}),o&&(0,N.jsx)(R,{$error:o.error,role:`status`,children:o.text})]})},V=E(),H=`https://www.mohanpednekar.com/projects/tens/`,U=`${H}just-one-more-upgrade.mp4`,je=u.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,Me=u.span`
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
`,Ne=u.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,W=u.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Pe=u.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,G=u.div`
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
`,Fe=u.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,K=u.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Ie=u.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Le=({service:e=w(),version:t=S})=>{let[n,r]=(0,M.useState)([]),[i,a]=(0,M.useState)(!1),[o,s]=(0,M.useState)(!1),[c,l]=(0,M.useState)(!1),u=(0,M.useId)(),d=(0,M.useRef)(null);return(0,M.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,N.jsxs)(I,{"aria-label":`about section`,children:[(0,N.jsx)(`h2`,{children:`About`}),(0,N.jsxs)(je,{children:[(0,N.jsx)(Me,{"aria-hidden":`true`,children:`10`}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(Ne,{children:`TENS`}),(0,N.jsx)(W,{children:`The Exponential Number Sequence`}),(0,N.jsxs)(W,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,N.jsxs)(Pe,{children:[(0,N.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,N.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,N.jsxs)(G,{children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,N.jsx)(`a`,{href:H,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,N.jsx)(`a`,{href:`${se}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),A.getPlatform()===`ios`&&(0,N.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,V.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,N.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,N.jsx)(Fe,{ref:d,"aria-label":`TENS trailer`,src:U,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,N.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,N.jsxs)(K,{"aria-label":`Support TENS`,role:`group`,children:[(0,N.jsx)(`h3`,{children:`Support TENS`}),(0,N.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,N.jsx)(Ie,{children:n.map(({key:t,price:n})=>(0,N.jsx)(Ae,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,N.jsx)(C,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Re=Object.freeze([...oe.map(b),`themeBundle`]),ze=(e,t=w())=>{let[n,r]=(0,M.useState)({});return(0,M.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Re)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},Be=u.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Ve=`The store could not complete that. Please try again.`,q=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,J=e=>e?`All themes · ${e}`:`All themes`,He=(e,t)=>{let[n,r]=(0,M.useState)(!1),[i,a]=(0,M.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Ve})}catch{a({error:!0,text:Ve})}finally{r(!1)}}}},Ue=({style:e,prices:t={},onBought:n,onStop:r,service:i=w()})=>{let{busy:a,status:o,setStatus:c,run:l}=He(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=D[e],d=t[b(e)];return(0,M.useEffect)(()=>{c(null)},[e,c]),(0,N.jsxs)(Be,{"aria-label":`theme shop`,children:[(0,N.jsxs)(R,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{"aria-label":`buy ${u} style`,disabled:a,onClick:()=>l(()=>i.purchase(b(e))),type:`button`,variant:`primary`,children:(0,N.jsx)(s,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,N.jsx)(_,{"aria-label":`buy all themes`,disabled:a,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,N.jsx)(s,{children:J(t.themeBundle)})})]}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{"aria-label":`restore purchases`,disabled:a,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,N.jsx)(s,{children:`Restore purchases`})}),(0,N.jsx)(_,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,N.jsx)(s,{children:`Stop preview`})})]}),(0,N.jsx)(R,{children:q}),o&&(0,N.jsx)(R,{$error:o.error,role:`status`,children:o.text})]})},We=({price:e,service:t=w()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,M.useState)(!1),{busy:a,status:o,run:c}=He(()=>i(!0),n);return r?(0,N.jsx)(R,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,N.jsxs)(Be,{"aria-label":`all themes`,children:[(0,N.jsx)(L,{children:(0,N.jsx)(_,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,N.jsx)(s,{children:J(e)})})}),(0,N.jsx)(R,{children:q}),o&&(0,N.jsx)(R,{$error:o.error,role:`status`,children:o.text})]})},Ge=u.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Ke=u(L)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,qe=u.div`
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
`,Je=u.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ye=u.li`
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
`,Xe=u.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Y=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Ze=u.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,Qe=u.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,$e=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,et=u.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,tt=u.button`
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
`,nt=u.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,rt=u.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,it=u.span`
  font-size: 0.85rem;
  font-weight: 600;
`,at=u.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,ot=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,st=u.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,ct=Object.freeze({}),lt=()=>!1,ut=(0,M.memo)(({value:e,previewing:t=null,isLocked:n=lt,prices:r=ct,onChange:i,onPreview:a})=>{let o=p();return(0,N.jsx)($e,{role:`group`,"aria-label":`theme style`,children:pe.map(s=>(0,N.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,N.jsx)(et,{id:`style-section-${s.id}`,children:s.label}),(0,N.jsx)(Qe,{children:s.styles.map(s=>{let c=O[`${s}:${o?.mode}`]??k(o?.mode,s),{label:l,description:u}=D[s],d=n(s),f=(t??e)===s;return(0,N.jsxs)(tt,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,N.jsxs)(nt,{"aria-hidden":`true`,$preview:c,children:[(0,N.jsx)(rt,{$color:c.color.accent,$glow:!!c.game}),(0,N.jsx)(rt,{$color:c.color.good,$width:`1.4rem`}),(0,N.jsx)(rt,{$color:c.color.warn})]}),(0,N.jsxs)(it,{children:[f&&(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,N.jsx)(at,{$preview:c,children:u}),d&&(0,N.jsxs)(st,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});ut.displayName=`StylePicker`;var dt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},ft=u.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,pt=u.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${f}
`,X=({label:e,danger:t=!1,landmark:n=!1,children:r})=>M.Children.toArray(r).length===0?null:(0,N.jsxs)(`div`,{role:n?`region`:void 0,"aria-label":n?e:void 0,children:[(0,N.jsx)(ft,{$danger:t,children:e}),(0,N.jsx)(pt,{children:r})]}),Z=u.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,mt=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
  padding: 0.65rem 0.75rem;
`,ht=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n,iCloudSyncEnabled:r})=>(0,N.jsx)(Z,{children:(0,N.jsxs)(mt,{children:[t?`Progress does not transfer automatically between web and apps. `:`Progress doesn’t transfer automatically between devices or between web and apps. `,e&&`Back it up first, then restore using the same account on a build with compatible Cloud backup. `,t&&`On Apple devices, iCloud backup uses the same Apple Account. Automatic iCloud sync is optional and stays within Apple devices. `,r&&`Automatic iCloud sync is enabled for this slot. `,!e&&!t&&!n&&`Cloud backup isn’t available in this build, so your main progress stays local. `,`File and paste restores are for Sandbox with Lab Access.`]})}),gt=l`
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
`,_t=u.button`
  ${gt}
  cursor: pointer;
  ${e=>e.$selected&&l`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,vt=u.div`
  ${gt}
`,Q=u.div`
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
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,N.jsx)(Z,{children:(0,N.jsxs)(vt,{$danger:r,children:[(0,N.jsx)(yt,{"aria-hidden":`true`,children:e}),(0,N.jsx)(bt,{children:t}),i]})}):(0,N.jsx)(Et,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Et=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=me(t,{title:t});return(0,N.jsxs)(Z,{children:[(0,N.jsxs)(_t,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,N.jsx)(yt,{"aria-hidden":`true`,children:e}),(0,N.jsx)(bt,{children:t}),n!=null&&n!==``&&(0,N.jsx)(xt,{children:n}),(0,N.jsx)(St,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,N.jsx)(Tt,{$panel:s,children:a}))]})},Dt=(0,M.memo)(function(){let[e,t]=(0,M.useState)(()=>ue(le(new Date)));return(0,M.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(ue(le(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,N.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,N.jsxs)(I,{"aria-label":`today’s thought`,children:[(0,N.jsx)(`h2`,{children:`Thought for the day`}),(0,N.jsx)(`p`,{children:e})]})}):null}),Ot=({iCloudSync:e,achievementGestures:n,onAchievementGestureChange:l,achievementNotificationSeconds:u,onAchievementNotificationSecondsChange:d,game:f,gameHaptics:p,rebootIntroPending:b=!1,onReset:ee,onResetByteFoundry:S,onRestartPurge:ne,onSandboxOpened:ie,layoutMode:ae=`auto`,onLayoutModeChange:oe,themePreference:se=`system`,onThemePreferenceChange:le,themeStyle:ue=ge,onThemeStyleChange:C,themeEntitlements:T=null,themePreview:E=null,onThemePreviewChange:O,themesForSale:k=fe,tabletSinglePage:pe=!1})=>{let me=e?.backend??null,A=o(f.state),j=!!f.sandboxActive,P=f.supporterUnlocked,F=!j,[z,be]=(0,M.useState)(``),[B,Se]=(0,M.useState)(null),[Te,Oe]=(0,M.useState)(!1),[ke,V]=(0,M.useState)(!1),H=(0,M.useCallback)(e=>!re(e,T,k),[T,k]),U=ze(k&&!!C),je=H(ue)?ge:ue,Me=!!(E&&H(E));(0,M.useEffect)(()=>()=>O?.(null),[O]);let Ne=f.state.era?.count??0,W=f.state.eons?.balance??0,Pe=g(f.state),G=h(f.state),Fe=f.state.purge?.points??0,K=e=>e===1?`Kernel`:`Kernels`,Ie=y(f.state,{kind:`rebootReached`}),Re=y(f.state,{kind:`googolReached`}),Be=y(f.state,{kind:`storageUnlocked`}),Ve=f.state.prestigeMuseum??{history:[],pinnedIds:[]},q=new Set(Ve.pinnedIds??[]),J=Ve.history??[],He=J.filter(e=>q.has(e.id)),Qe=P?J:J.slice(0,1),$e=e=>{e.preventDefault();let t=f.redeemUnlockCode(z);t.ok?(be(``),Se({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):Se({error:!0,text:`That code is not valid.`})},et=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&f.renameSaveSlot(e.id,t)},tt=e=>{A&&e.isActive||window.confirm(x(e))&&f.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},nt=()=>{A||window.confirm(te())&&f.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},rt=()=>{g(f.state)&&(f.actions.eraAscend(),V(!1))},[it,at]=(0,M.useState)(0),st=!!w().iapAvailable,ct=dt(f.opsSamples??[],`money`),lt=dt(f.opsSamples??[],`prestigePoints`);return(0,N.jsx)(he,{enabled:pe,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,N.jsxs)(Ge,{children:[(0,N.jsx)(m,{title:`Settings`}),(0,N.jsxs)(X,{label:`Game`,children:[j&&(0,N.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,N.jsx)(we,{restoreBackup:f.restoreSandboxBackup,unlocked:P})}),!j&&(0,N.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,N.jsx)(De,{changeSandbox:f.changeSandbox,onOpened:ie,purchaseRevision:it,slotId:f.savesMeta?.activeSlotId??`0`},f.savesMeta?.activeSlotId)}),!1,F&&(0,N.jsx)($,{icon:`💛`,label:`Supporter`,value:P?`Unlocked`:`Free`,children:(0,N.jsxs)(I,{"aria-label":`supporter pack section`,children:[(0,N.jsx)(`h2`,{children:`Supporter pack`}),(0,N.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),P?(0,N.jsxs)(R,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(Y,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,N.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,N.jsxs)(ve,{onSubmit:$e,children:[(0,N.jsx)(ye,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>be(e.target.value),placeholder:`Enter unlock code`,value:z}),(0,N.jsx)(_,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,N.jsx)(s,{children:`Redeem code`})})]})]}),B&&(0,N.jsx)(R,{$error:B.error,children:B.text})]})}),!j&&(0,N.jsx)($,{icon:`💾`,label:`Game slots`,value:f.saveSlots?.find(e=>e.isActive)?.name,children:(0,N.jsxs)(I,{"aria-label":`game slots section`,children:[(0,N.jsx)(`h2`,{children:`Game slots`}),(0,N.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(f.saveSlots??[]).map(e=>(0,N.jsxs)(Ke,{$active:e.isActive,children:[(0,N.jsxs)(qe,{children:[(0,N.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,N.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:F?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,N.jsxs)(L,{children:[!e.isActive&&(0,N.jsx)(_,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>f.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,N.jsx)(s,{children:`Play`})}),(0,N.jsx)(_,{"aria-label":`rename ${e.name}`,onClick:()=>et(e),type:`button`,variant:`neutral`,children:(0,N.jsx)(s,{children:`Rename`})}),(0,N.jsx)(_,{"aria-label":`clear ${e.name}`,disabled:A&&e.isActive,onClick:()=>tt(e),title:A&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,N.jsx)(s,{children:`Clear…`})})]})]},e.id))]})}),Ie&&(0,N.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${W} ${K(W)}`,children:(0,N.jsxs)(I,{"aria-label":`reboot section`,children:[(0,N.jsx)(`h2`,{children:`Reboot`}),(0,N.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,N.jsxs)(L,{children:[(0,N.jsx)(`span`,{children:`Reboots`}),(0,N.jsx)(`strong`,{children:Ne})]}),(0,N.jsxs)(L,{children:[(0,N.jsx)(`span`,{children:`Kernels`}),(0,N.jsxs)(`strong`,{children:[W,` `,K(W)]})]}),(0,N.jsx)(`p`,{children:Pe?`Ready — next Reboot awards ${G} ${K(G)}.`:`Requires 1 Googol PP unspent (you have ${a(Fe)} PP).`}),(0,N.jsx)(_,{"aria-label":b?`Reboot — introduction pending`:Pe?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!Pe||b,onClick:()=>V(!0),type:`button`,variant:`prestige`,children:(0,N.jsx)(s,{children:`⏻ Reboot…`})})]})}),Re&&(0,N.jsx)($,{icon:`📜`,label:`System log`,value:P?`${J.length}`:`🔒`,children:(0,N.jsxs)(I,{"aria-label":`system log section`,children:[(0,N.jsx)(`h2`,{children:`System log`}),P?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),He.length>0&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Y,{children:`Pinned`}),(0,N.jsx)(Je,{"aria-label":`pinned purge entries`,children:He.map(e=>(0,N.jsxs)(Ye,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,N.jsx)(`div`,{children:(0,N.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,r(e.moneyBits)]})})]}),(0,N.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,N.jsx)(s,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,N.jsx)(Y,{children:`Recent history`}),Qe.length===0?(0,N.jsx)(Y,{children:`No purges recorded yet.`}):(0,N.jsx)(Je,{"aria-label":`system log history`,children:Qe.map(e=>(0,N.jsxs)(Ye,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,N.jsx)(`div`,{children:(0,N.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,i(e.moneyBits)]})})]}),q.has(e.id)?(0,N.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,N.jsx)(s,{children:`Unpin`})}):(0,N.jsx)(_,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:q.size>=10,onClick:()=>f.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,N.jsx)(s,{children:`Pin`})})]},e.id))})]}):(0,N.jsxs)(Y,{children:[`History still records in the background.`,F&&` Unlock Supporter to browse past purges and pin up to 10.`,J.length>0&&` Latest: Purge #${J[0].purgeNumber} (+${J[0].pointsAwarded} PP).`]})]})}),Be&&(0,N.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>f.actions.recordEasterEgg?.(`taskManagerOpened`),value:P?null:`🔒`,children:(0,N.jsxs)(I,{"aria-label":`task manager section`,children:[(0,N.jsx)(`h2`,{children:`Task Manager`}),P?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,r(f.state.resources?.base??0),` · PP: `,f.state.purge?.points??0]}),(0,N.jsx)(Y,{children:`Bits`}),(0,N.jsx)(Xe,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,N.jsx)(`path`,{d:ct||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,N.jsx)(Y,{children:`Purge Points`}),(0,N.jsx)(Xe,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,N.jsx)(`path`,{d:lt||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,N.jsx)(Y,{children:F?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,N.jsxs)(X,{label:`Data`,children:[!j&&(0,N.jsx)(ht,{cloudAvailable:!1,iCloudAvailable:!!me,iCloudPending:!!(e&&e.backend===void 0),iCloudSyncEnabled:!!e?.linked}),!1,me&&!j&&(0,N.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,N.jsx)(xe,{backend:me,game:f,sync:e,slotId:f.savesMeta?.activeSlotId??`0`})},f.savesMeta?.activeSlotId),!j&&(0,N.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,N.jsx)(Ce,{game:f})}),(0,N.jsx)($,{icon:`ℹ`,label:`About`,children:(0,N.jsx)(Le,{})}),(0,N.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,N.jsx)(Ee,{onTermsSkimmed:()=>f.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),st&&(0,N.jsx)(X,{label:`Purchases`,landmark:!0,children:(0,N.jsx)(Z,{children:(0,N.jsx)(wt,{children:(0,N.jsx)(Ae,{kind:`restore`,onRestored:()=>at(e=>e+1)})})})}),(0,N.jsxs)(X,{label:`Display`,children:[(0,N.jsx)(Dt,{}),p?.supported&&(0,N.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,N.jsxs)(I,{"aria-label":`haptic feedback`,children:[(0,N.jsx)(`h2`,{children:`Haptics`}),(0,N.jsxs)(Q,{children:[(0,N.jsx)(`span`,{children:`Taps`}),(0,N.jsx)(t,{type:`button`,$on:p.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":p.taps,onClick:()=>p.change(`taps`,!p.taps)})]}),(0,N.jsxs)(Q,{children:[(0,N.jsx)(`span`,{children:`Game events`}),(0,N.jsx)(t,{type:`button`,$on:p.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":p.events,onClick:()=>p.change(`events`,!p.events)})]})]})}),v.enabled&&d&&(0,N.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${u} s`,children:(0,N.jsxs)(I,{"aria-label":`achievement notification settings`,children:[(0,N.jsx)(`h2`,{children:`Achievements`}),(0,N.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,N.jsx)(_e,{seconds:u,onCommit:d}),l&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(Q,{children:[(0,N.jsx)(`span`,{children:`Swipe to dismiss`}),(0,N.jsx)(t,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>l(`swipeDismiss`,!n.swipeDismiss)})]}),(0,N.jsxs)(Q,{children:[(0,N.jsx)(`span`,{children:`Tap to expand`}),(0,N.jsx)(t,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>l(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,N.jsx)($,{icon:`🎨`,inline:(0,N.jsx)(Ze,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,N.jsx)(_,{"aria-label":`use ${e} theme`,"aria-pressed":se===e,onClick:()=>le?.(e),type:`button`,variant:se===e?`primary`:`neutral`,children:(0,N.jsx)(s,{children:t})},e))}),label:`Theme`}),C&&(0,N.jsx)($,{icon:`✦`,label:`Style`,value:D[je]?.label??D.tens.label,children:(0,N.jsxs)(I,{"aria-label":`style settings`,children:[(0,N.jsx)(c,{as:`h2`,children:`Style`}),(0,N.jsx)(ut,{value:je,previewing:E,isLocked:H,prices:U,onChange:C,onPreview:O}),Me&&(0,N.jsx)(Ue,{style:E,prices:U,onBought:C,onStop:()=>O?.(null)}),k&&!Me&&T&&!T.themeBundle&&(0,N.jsx)(We,{price:U.themeBundle}),(0,N.jsxs)(ot,{children:[`Each style has a light and a dark version, picked by Theme above.`,k&&(T?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),oe&&(0,N.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,N.jsx)(Ze,{role:`group`,"aria-label":`layout preference`,children:de.map(e=>(0,N.jsx)(_,{"aria-label":`use ${e} layout`,"aria-pressed":ae===e,onClick:()=>oe(e),type:`button`,variant:ae===e?`primary`:`neutral`,children:(0,N.jsx)(s,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,N.jsx)(X,{danger:!0,label:`Danger zone`,children:(0,N.jsx)($,{danger:!0,icon:`⚠`,label:j?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,N.jsxs)(I,{"aria-label":`danger zone`,children:[(0,N.jsx)(`h2`,{children:`Danger zone`}),(0,N.jsx)(`p`,{children:j?`Reset Sandbox progress and start from the Byte Foundry.`:(0,N.jsxs)(N.Fragment,{children:[`Erase progress in “`,f.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,N.jsxs)(_,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:A,onClick:ee,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,N.jsxs)(s,{children:[`↺ `,j?`Reset Sandbox…`:`Reset current game…`]}),(0,N.jsx)(c,{id:`settings-reset-description`,children:j?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),f.state.intro?.mainGameUnlocked&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,N.jsx)(_,{"aria-label":`Restart current Purge`,disabled:A,onClick:ne,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,N.jsx)(s,{children:`↺ Restart current Purge…`})})]}),(0,N.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,N.jsxs)(_,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:A,onClick:S,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,N.jsx)(s,{children:`↺ Reformat Byte Foundry…`}),(0,N.jsx)(c,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!j&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,N.jsx)(_,{"aria-label":`Erase all game progress`,disabled:A||!1,onClick:nt,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,N.jsx)(s,{children:`Erase all game progress…`})})]})]})})}),(0,N.jsxs)(ce,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>V(!1),onConfirm:rt,open:ke,title:`Reboot?`,children:[(0,N.jsxs)(`p`,{children:[`Awards `,G,` `,K(G),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,N.jsxs)(`p`,{children:[(0,N.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,N.jsxs)(`p`,{children:[(0,N.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})})};export{ht as ProgressPortabilityNote,ut as StylePicker,Ot as default};