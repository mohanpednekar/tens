import{t as e}from"./Switch-DeIeEWHe.js";import{E as t,F as n,Ft as r,H as i,I as a,L as o,Mt as s,Ot as c,Pt as l,Qn as u,Qr as d,R as f,S as p,V as m,Vn as h,Xn as g,Zr as _,_n as v,_t as y,ai as b,ar as ee,bt as x,cr as S,ct as C,d as te,dt as ne,ei as re,f as w,ft as ie,gt as ae,ht as oe,ii as se,ir as ce,kt as T,l as E,mt as D,p as le,pt as O,ri as k,rr as ue,st as A,ti as j,v as de,vt as fe,x as pe,y as me,yt as M,z as N}from"./index-CMVcGt_6.js";var P=b(se(),1),F=r(),I=d.input`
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
`,L=d.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function he({seconds:e,onCommit:t}){let n=(0,P.useRef)(null),[r,i]=(0,P.useState)(null),a=r??e;return(0,P.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(I,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,F.jsxs)(L,{"aria-hidden":`true`,children:[(0,F.jsxs)(`span`,{children:[3,` s`]}),(0,F.jsxs)(`strong`,{children:[a,` s`]}),(0,F.jsxs)(`span`,{children:[15,` s`]})]})]})}var R=d(me)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,z=d.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ge=d.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,_e=d.input`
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
`,B=d.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,V=e=>Object.assign(Error(e),{code:e}),ve=e=>{let t=new Date(e);return e&&!Number.isNaN(t.getTime())?t.toLocaleString():null},ye=({backend:e,game:t,slotId:n,sync:r})=>{let[i,a]=(0,P.useState)(null),[o,s]=(0,P.useState)(null),[l,u]=(0,P.useState)(!1),[d,p]=(0,P.useState)(!1),m=(0,P.useRef)(!1),h=(0,P.useRef)(!1),g=(0,P.useRef)(null),_=()=>{g.current?.(),g.current=null};(0,P.useEffect)(()=>(m.current=!0,()=>{m.current=!1,_()}),[]);let v=async e=>{if(!h.current){h.current=!0,u(!0),s(null);try{let t=await e();m.current&&t&&s({error:!1,message:t})}catch(e){m.current&&s({error:!0,message:N(e?.code)})}finally{h.current=!1,m.current&&u(!1)}}},y=i=>{if(!(r&&!g.current&&(g.current=r.reserveManual(),!g.current)))return v(async()=>{let r=!1;try{let o=i===`backup`?t.prepareCloudUpload():t.prepareICloudRestore();if(!o)throw V(`save_changed`);let s=await e.inspect({slotId:n});if(!m.current)return;if(i===`restore`&&!s.version)return`No iCloud backup for this slot.`;if(s.version&&s.schemaVersion>3)throw V(`incompatible_backup`);a({kind:i,remote:s,apply:o,pair:d}),r=!0}finally{r||_()}})},b=async(e,t,n)=>{let i=await r?.completeManual({...e,pair:t,payload:n});return!i||i===`ignored`?``:i===`linked`?(m.current&&p(!1),` Automatic sync is on for this slot.`):` Automatic sync was not updated. `+f(i)},ee=()=>{if(!i||h.current)return;a(null);let{kind:o,remote:s,apply:c,pair:l}=i,u={slotId:n,accountToken:s.accountToken};return s.version&&(u.version=s.version),v(async()=>{try{if(r&&!r.pauseForManual(s.accountToken))throw V(`storage_error`);if(o===`backup`){let t=c();if(t==null)throw V(`save_changed`);let n=await e.backup({...u,schemaVersion:3,payload:t});return!m.current||c()==null?void 0:`Progress backed up to iCloud.`+await b({...u,version:n?.version},l,t)}let{payload:n}=await e.restore(u);if(!m.current)return;if(typeof n!=`string`)throw V(`invalid_backup`);let i=c(n);if(!i.ok)throw V([`save_changed`,`storage_error`].includes(i.reason)?i.reason:`invalid_backup`);let a=t.exportSaveJson?.();return`iCloud backup restored to this slot.`+await b(u,l,a)}finally{_()}})},x=i?.kind===`restore`,S=!!i?.remote.version,C=ve(i?.remote.savedAt);return(0,F.jsxs)(R,{"aria-label":`iCloud backup section`,children:[(0,F.jsx)(`h2`,{children:`iCloud backup`}),(0,F.jsx)(`p`,{children:`Use the same Apple Account on your Apple devices. Each slot has its own backup.`}),r&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(c,{disabled:l||!!i,onClick:()=>r.linked?r.stop():p(e=>!e),type:`button`,variant:`neutral`,children:(0,F.jsx)(T,{children:r.linked?`Stop automatic sync`:d?`Cancel sync setup`:`Set up automatic sync`})}),r.linked&&(0,F.jsx)(B,{role:`status`,children:f(r.status)}),d&&(0,F.jsx)(`p`,{children:`Choose Back up to iCloud or Restore from iCloud to set the starting copy. If both copies change later, sync pauses instead of choosing for you.`})]}),(0,F.jsxs)(z,{children:[(0,F.jsx)(c,{disabled:l||!!i||!!r?.busy,onClick:()=>y(`backup`),type:`button`,variant:`neutral`,children:(0,F.jsx)(T,{children:`Back up to iCloud`})}),(0,F.jsx)(c,{disabled:l||!!i||!!r?.busy,onClick:()=>y(`restore`),type:`button`,variant:`neutral`,children:(0,F.jsx)(T,{children:`Restore from iCloud`})})]}),o&&(0,F.jsx)(B,{$error:o.error,role:`status`,children:o.message}),(0,F.jsxs)(de,{open:!!i,onCancel:()=>{a(null),_()},onConfirm:ee,title:x?`Replace progress in this slot?`:S?`Replace this iCloud backup?`:`Back up this slot to iCloud?`,confirmLabel:x?`Replace progress`:S?`Replace backup`:`Back up`,confirmVariant:x||S?`danger`:`primary`,children:[x?(0,F.jsx)(`p`,{children:`This replaces current progress on this device in the active slot. Back up your local progress separately if you want to keep it.`}):S?(0,F.jsx)(`p`,{children:`This replaces the existing iCloud backup for this slot. Progress on other devices is not changed.`}):(0,F.jsx)(`p`,{children:`A copy of progress in the active slot will be stored privately in your iCloud account.`}),C&&(0,F.jsxs)(`p`,{children:[`iCloud backup: `,C,`.`]}),i?.pair&&(0,F.jsx)(`p`,{children:`This will also turn on automatic sync for this slot on this device.`})]})]})},H=d.textarea`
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
`,be={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},xe=({game:e})=>{let[t,n]=(0,P.useState)(``),[r,i]=(0,P.useState)(null);return(0,F.jsxs)(R,{"aria-label":`back up progress section`,children:[(0,F.jsx)(`h2`,{children:`Back up progress`}),(0,F.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,F.jsxs)(z,{children:[(0,F.jsx)(c,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,F.jsx)(T,{children:`Copy backup`})}),(0,F.jsx)(c,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,F.jsx)(T,{children:`Download file`})})]}),t&&(0,F.jsx)(H,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,F.jsx)(B,{$error:r.error,role:`status`,children:r.text})]})},Se=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,P.useState)(``),[i,a]=(0,P.useState)(null),[o,s]=(0,P.useState)(!1),l=(0,P.useRef)(null),u=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:be[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,F.jsxs)(R,{"aria-label":`sandbox tools section`,children:[(0,F.jsx)(`h2`,{children:`Restore backup`}),(0,F.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(H,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,F.jsxs)(z,{children:[(0,F.jsx)(c,{disabled:o,onClick:()=>l.current?.click(),type:`button`,children:(0,F.jsx)(T,{children:`Choose file…`})}),(0,F.jsx)(c,{disabled:o||!n.trim(),onClick:()=>u(n),type:`button`,variant:`primary`,children:(0,F.jsx)(T,{children:`Restore backup`})}),(0,F.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:l,type:`file`})]}),i&&(0,F.jsx)(B,{$error:i.error,role:`status`,children:i.text})]}):(0,F.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},Ce=d.div`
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
`,we=({onTermsSkimmed:e,service:t=A()})=>{let[n,r]=(0,P.useState)(!1),[i,a]=(0,P.useState)(!1),[o,s]=(0,P.useState)(!1);(0,P.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},u=(0,P.useRef)(null),d=(0,P.useRef)(!1),f=(0,P.useRef)(e);return f.current=e,(0,P.useEffect)(()=>{let e=()=>{u.current!==null&&(document.visibilityState===`hidden`?d.current=!0:(d.current&&Date.now()-u.current<=3e3&&f.current?.(),u.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,F.jsxs)(R,{"aria-label":`legal section`,children:[(0,F.jsx)(`h2`,{children:`Legal`}),(0,F.jsxs)(Ce,{children:[(0,F.jsx)(`a`,{href:ie,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,F.jsx)(`a`,{href:D,onClick:()=>{u.current=Date.now(),d.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,F.jsx)(c,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,F.jsx)(T,{children:`Ad privacy options`})}),o&&(0,F.jsx)(B,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Te=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,P.useState)(!1),[s,l]=(0,P.useState)(!0),[u,d]=(0,P.useState)(!1),[f,p]=(0,P.useState)(!1),[m,h]=(0,P.useState)(``),[g,_]=(0,P.useState)(!1);(0,P.useEffect)(()=>{let e=!0;return Promise.all([o(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),l(!!n.sandbox),d(!0))}).catch(()=>{e&&h(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let v=async n=>{_(!1),p(!0),h(``);let r=await e(n);p(!1),r.ok?t?.():r.reason===`sandbox_exists`?a(!0):h(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,F.jsxs)(R,{"aria-label":`sandbox section`,children:[(0,F.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),u&&s&&(0,F.jsxs)(z,{children:[i&&(0,F.jsx)(c,{disabled:f,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,F.jsx)(T,{children:`Resume Sandbox`})}),(0,F.jsx)(c,{disabled:f,onClick:()=>i?_(!0):v(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,F.jsx)(T,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),u&&!1,m&&(0,F.jsx)(B,{$error:!0,role:`status`,children:m}),(0,F.jsx)(de,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>_(!1),onConfirm:()=>v(`replace`),open:g,title:`Replace Sandbox?`,children:(0,F.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Ee=d(c)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,De=d.span`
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
`,Oe=({kind:e,price:t,service:n=A(),onRestored:r})=>{let[i,a]=(0,P.useState)(!1),[o,s]=(0,P.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),s(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(z,{children:(0,F.jsx)(c,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,F.jsx)(T,{children:i?`Restoring…`:d})})}),o&&(0,F.jsx)(B,{$error:o.error,role:`status`,children:o.text})]}):(0,F.jsxs)(`div`,{children:[(0,F.jsx)(Ee,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,F.jsxs)(De,{children:[d,t&&(0,F.jsx)(`small`,{children:t})]})}),o&&(0,F.jsx)(B,{$error:o.error,role:`status`,children:o.text})]})},U=k(),W=`https://www.mohanpednekar.com/projects/tens/`,ke=`${W}just-one-more-upgrade.mp4`,Ae=d.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,je=d.span`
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
`,Me=d.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,G=d.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ne=d.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,K=d.div`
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
`,Pe=d.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,q=d.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Fe=d.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ie=({service:e=A(),version:t=C})=>{let[n,r]=(0,P.useState)([]),[i,a]=(0,P.useState)(!1),[o,s]=(0,P.useState)(!1),[c,l]=(0,P.useState)(!1),u=(0,P.useId)(),d=(0,P.useRef)(null);return(0,P.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,F.jsxs)(R,{"aria-label":`about section`,children:[(0,F.jsx)(`h2`,{children:`About`}),(0,F.jsxs)(Ae,{children:[(0,F.jsx)(je,{"aria-hidden":`true`,children:`10`}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(Me,{children:`TENS`}),(0,F.jsx)(G,{children:`The Exponential Number Sequence`}),(0,F.jsxs)(G,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,F.jsxs)(Ne,{children:[(0,F.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,F.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,F.jsxs)(K,{children:[(0,F.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,F.jsx)(`a`,{href:W,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,F.jsx)(`a`,{href:`${O}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),j.getPlatform()===`ios`&&(0,F.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,U.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,F.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,F.jsx)(Pe,{ref:d,"aria-label":`TENS trailer`,src:ke,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,F.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,F.jsxs)(q,{"aria-label":`Support TENS`,role:`group`,children:[(0,F.jsx)(`h3`,{children:`Support TENS`}),(0,F.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,F.jsx)(Fe,{children:n.map(({key:t,price:n})=>(0,F.jsx)(Oe,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,F.jsx)(E,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Le=Object.freeze([...ne.map(oe),`themeBundle`]),Re=(e,t=A())=>{let[n,r]=(0,P.useState)({});return(0,P.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Le)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},ze=d.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Be=`The store could not complete that. Please try again.`,J=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,Y=e=>e?`All themes · ${e}`:`All themes`,Ve=(e,t)=>{let[n,r]=(0,P.useState)(!1),[i,a]=(0,P.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Be})}catch{a({error:!0,text:Be})}finally{r(!1)}}}},He=({style:e,prices:t={},onBought:n,onStop:r,service:i=A()})=>{let{busy:a,status:o,setStatus:s,run:l}=Ve(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=y[e],d=t[oe(e)];return(0,P.useEffect)(()=>{s(null)},[e,s]),(0,F.jsxs)(ze,{"aria-label":`theme shop`,children:[(0,F.jsxs)(B,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,F.jsxs)(z,{children:[(0,F.jsx)(c,{"aria-label":`buy ${u} style`,disabled:a,onClick:()=>l(()=>i.purchase(oe(e))),type:`button`,variant:`primary`,children:(0,F.jsx)(T,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,F.jsx)(c,{"aria-label":`buy all themes`,disabled:a,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,F.jsx)(T,{children:Y(t.themeBundle)})})]}),(0,F.jsxs)(z,{children:[(0,F.jsx)(c,{"aria-label":`restore purchases`,disabled:a,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,F.jsx)(T,{children:`Restore purchases`})}),(0,F.jsx)(c,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,F.jsx)(T,{children:`Stop preview`})})]}),(0,F.jsx)(B,{children:J}),o&&(0,F.jsx)(B,{$error:o.error,role:`status`,children:o.text})]})},Ue=({price:e,service:t=A()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,P.useState)(!1),{busy:a,status:o,run:s}=Ve(()=>i(!0),n);return r?(0,F.jsx)(B,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,F.jsxs)(ze,{"aria-label":`all themes`,children:[(0,F.jsx)(z,{children:(0,F.jsx)(c,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,F.jsx)(T,{children:Y(e)})})}),(0,F.jsx)(B,{children:J}),o&&(0,F.jsx)(B,{$error:o.error,role:`status`,children:o.text})]})},We=d.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Ge=d(z)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Ke=d.div`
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
`,qe=d.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Je=d.li`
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
`,Ye=d.svg`
  display: block;
  height: 64px;
  width: 100%;
`,X=d.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Xe=d.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,Ze=d.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Qe=d.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,$e=d.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,et=d.button`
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
`,tt=d.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,nt=d.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,rt=d.span`
  font-size: 0.85rem;
  font-weight: 600;
`,it=d.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,at=d.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,ot=d.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,st=Object.freeze({}),ct=()=>!1,lt=(0,P.memo)(({value:e,previewing:t=null,isLocked:n=ct,prices:r=st,onChange:i,onPreview:a})=>{let o=re();return(0,F.jsx)(Qe,{role:`group`,"aria-label":`theme style`,children:fe.map(s=>(0,F.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,F.jsx)($e,{id:`style-section-${s.id}`,children:s.label}),(0,F.jsx)(Ze,{children:s.styles.map(s=>{let c=x[`${s}:${o?.mode}`]??M(o?.mode,s),{label:l,description:u}=y[s],d=n(s),f=(t??e)===s;return(0,F.jsxs)(et,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,F.jsxs)(tt,{"aria-hidden":`true`,$preview:c,children:[(0,F.jsx)(nt,{$color:c.color.accent,$glow:!!c.game}),(0,F.jsx)(nt,{$color:c.color.good,$width:`1.4rem`}),(0,F.jsx)(nt,{$color:c.color.warn})]}),(0,F.jsxs)(rt,{children:[f&&(0,F.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,F.jsx)(it,{$preview:c,children:u}),d&&(0,F.jsxs)(ot,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});lt.displayName=`StylePicker`;var ut=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},dt=d.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,ft=d.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${l}
`,Z=({label:e,danger:t=!1,landmark:n=!1,children:r})=>P.Children.toArray(r).length===0?null:(0,F.jsxs)(`div`,{role:n?`region`:void 0,"aria-label":n?e:void 0,children:[(0,F.jsx)(dt,{$danger:t,children:e}),(0,F.jsx)(ft,{children:r})]}),Q=d.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,pt=d.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
  padding: 0.65rem 0.75rem;
`,mt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n,iCloudSyncEnabled:r})=>(0,F.jsx)(Q,{children:(0,F.jsxs)(pt,{children:[t?`Progress does not transfer automatically between web and apps. `:`Progress doesn’t transfer automatically between devices or between web and apps. `,e&&`Back it up first, then restore using the same account on a build with compatible Cloud backup. `,t&&`On Apple devices, iCloud backup uses the same Apple Account. Automatic iCloud sync is optional and stays within Apple devices. `,r&&`Automatic iCloud sync is enabled for this slot. `,!e&&!t&&!n&&`Cloud backup isn’t available in this build, so your main progress stays local. `,`File and paste restores are for Sandbox with Lab Access.`]})}),ht=_`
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
`,gt=d.button`
  ${ht}
  cursor: pointer;
  ${e=>e.$selected&&_`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,_t=d.div`
  ${ht}
`,vt=d.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,yt=d.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,bt=d.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,xt=d.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,St=d.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Ct=d.div`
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
`,wt=d(Ct)`
  border-top: 0;
`,Tt=d(Ct)`
  ${e=>e.$panel&&_`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,F.jsx)(Q,{children:(0,F.jsxs)(_t,{$danger:r,children:[(0,F.jsx)(yt,{"aria-hidden":`true`,children:e}),(0,F.jsx)(bt,{children:t}),i]})}):(0,F.jsx)(Et,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Et=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=p(t,{title:t});return(0,F.jsxs)(Q,{children:[(0,F.jsxs)(gt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,F.jsx)(yt,{"aria-hidden":`true`,children:e}),(0,F.jsx)(bt,{children:t}),n!=null&&n!==``&&(0,F.jsx)(xt,{children:n}),(0,F.jsx)(St,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,F.jsx)(Tt,{$panel:s,children:a}))]})},Dt=(0,P.memo)(function(){let[e,t]=(0,P.useState)(()=>w(te(new Date)));return(0,P.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(w(te(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,F.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,F.jsxs)(R,{"aria-label":`today’s thought`,children:[(0,F.jsx)(`h2`,{children:`Thought for the day`}),(0,F.jsx)(`p`,{children:e})]})}):null}),Ot=({iCloudSync:r,achievementGestures:o,onAchievementGestureChange:l,achievementNotificationSeconds:d,onAchievementNotificationSecondsChange:f,game:p,gameHaptics:_,rebootIntroPending:b=!1,onReset:x,onResetByteFoundry:C,onRestartPurge:te,onSandboxOpened:ne,layoutMode:re=`auto`,onLayoutModeChange:w,themePreference:ie=`system`,onThemePreferenceChange:oe,themeStyle:se=ae,onThemeStyleChange:E,themeEntitlements:D=null,themePreview:O=null,onThemePreviewChange:k,themesForSale:j=n,tabletSinglePage:fe=!1})=>{let me=r?.backend??null,M=u(p.state),N=!!p.sandboxActive,I=p.supporterUnlocked,L=!N,[V,ve]=(0,P.useState)(``),[H,be]=(0,P.useState)(null),[Ce,Ee]=(0,P.useState)(!1),[De,U]=(0,P.useState)(!1),W=(0,P.useCallback)(e=>!a(e,D,j),[D,j]),ke=Re(j&&!!E),Ae=W(se)?ae:se,je=!!(O&&W(O));(0,P.useEffect)(()=>()=>k?.(null),[k]);let Me=p.state.era?.count??0,G=p.state.eons?.balance??0,Ne=g(p.state),K=v(p.state),Pe=p.state.purge?.points??0,q=e=>e===1?`Kernel`:`Kernels`,Fe=h(p.state,{kind:`rebootReached`}),Le=h(p.state,{kind:`googolReached`}),ze=h(p.state,{kind:`storageUnlocked`}),Be=p.state.prestigeMuseum??{history:[],pinnedIds:[]},J=new Set(Be.pinnedIds??[]),Y=Be.history??[],Ve=Y.filter(e=>J.has(e.id)),Ze=I?Y:Y.slice(0,1),Qe=e=>{e.preventDefault();let t=p.redeemUnlockCode(V);t.ok?(ve(``),be({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):be({error:!0,text:`That code is not valid.`})},$e=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&p.renameSaveSlot(e.id,t)},et=e=>{M&&e.isActive||window.confirm(m(e))&&p.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},tt=()=>{M||window.confirm(i())&&p.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},nt=()=>{g(p.state)&&(p.actions.eraAscend(),U(!1))},[rt,it]=(0,P.useState)(0),ot=!!A().iapAvailable,st=ut(p.opsSamples??[],`money`),ct=ut(p.opsSamples??[],`prestigePoints`);return(0,F.jsx)(pe,{enabled:fe,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,F.jsxs)(We,{children:[(0,F.jsx)(t,{title:`Settings`}),(0,F.jsxs)(Z,{label:`Game`,children:[N&&(0,F.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,F.jsx)(Se,{restoreBackup:p.restoreSandboxBackup,unlocked:I})}),!N&&(0,F.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,F.jsx)(Te,{changeSandbox:p.changeSandbox,onOpened:ne,purchaseRevision:rt,slotId:p.savesMeta?.activeSlotId??`0`},p.savesMeta?.activeSlotId)}),!1,L&&(0,F.jsx)($,{icon:`💛`,label:`Supporter`,value:I?`Unlocked`:`Free`,children:(0,F.jsxs)(R,{"aria-label":`supporter pack section`,children:[(0,F.jsx)(`h2`,{children:`Supporter pack`}),(0,F.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),I?(0,F.jsxs)(B,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(X,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,F.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,F.jsxs)(ge,{onSubmit:Qe,children:[(0,F.jsx)(_e,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>ve(e.target.value),placeholder:`Enter unlock code`,value:V}),(0,F.jsx)(c,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,F.jsx)(T,{children:`Redeem code`})})]})]}),H&&(0,F.jsx)(B,{$error:H.error,children:H.text})]})}),!N&&(0,F.jsx)($,{icon:`💾`,label:`Game slots`,value:p.saveSlots?.find(e=>e.isActive)?.name,children:(0,F.jsxs)(R,{"aria-label":`game slots section`,children:[(0,F.jsx)(`h2`,{children:`Game slots`}),(0,F.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(p.saveSlots??[]).map(e=>(0,F.jsxs)(Ge,{$active:e.isActive,children:[(0,F.jsxs)(Ke,{children:[(0,F.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,F.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:L?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,F.jsxs)(z,{children:[!e.isActive&&(0,F.jsx)(c,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>p.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,F.jsx)(T,{children:`Play`})}),(0,F.jsx)(c,{"aria-label":`rename ${e.name}`,onClick:()=>$e(e),type:`button`,variant:`neutral`,children:(0,F.jsx)(T,{children:`Rename`})}),(0,F.jsx)(c,{"aria-label":`clear ${e.name}`,disabled:M&&e.isActive,onClick:()=>et(e),title:M&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,F.jsx)(T,{children:`Clear…`})})]})]},e.id))]})}),Fe&&(0,F.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${G} ${q(G)}`,children:(0,F.jsxs)(R,{"aria-label":`reboot section`,children:[(0,F.jsx)(`h2`,{children:`Reboot`}),(0,F.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,F.jsxs)(z,{children:[(0,F.jsx)(`span`,{children:`Reboots`}),(0,F.jsx)(`strong`,{children:Me})]}),(0,F.jsxs)(z,{children:[(0,F.jsx)(`span`,{children:`Kernels`}),(0,F.jsxs)(`strong`,{children:[G,` `,q(G)]})]}),(0,F.jsx)(`p`,{children:Ne?`Ready — next Reboot awards ${K} ${q(K)}.`:`Requires 1 Googol PP unspent (you have ${ue(Pe)} PP).`}),(0,F.jsx)(c,{"aria-label":b?`Reboot — introduction pending`:Ne?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!Ne||b,onClick:()=>U(!0),type:`button`,variant:`prestige`,children:(0,F.jsx)(T,{children:`⏻ Reboot…`})})]})}),Le&&(0,F.jsx)($,{icon:`📜`,label:`System log`,value:I?`${Y.length}`:`🔒`,children:(0,F.jsxs)(R,{"aria-label":`system log section`,children:[(0,F.jsx)(`h2`,{children:`System log`}),I?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ve.length>0&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(X,{children:`Pinned`}),(0,F.jsx)(qe,{"aria-label":`pinned purge entries`,children:Ve.map(e=>(0,F.jsxs)(Je,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,F.jsx)(`div`,{children:(0,F.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ee(e.moneyBits)]})})]}),(0,F.jsx)(c,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>p.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,F.jsx)(T,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,F.jsx)(X,{children:`Recent history`}),Ze.length===0?(0,F.jsx)(X,{children:`No purges recorded yet.`}):(0,F.jsx)(qe,{"aria-label":`system log history`,children:Ze.map(e=>(0,F.jsxs)(Je,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,F.jsx)(`div`,{children:(0,F.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ce(e.moneyBits)]})})]}),J.has(e.id)?(0,F.jsx)(c,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>p.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,F.jsx)(T,{children:`Unpin`})}):(0,F.jsx)(c,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:J.size>=10,onClick:()=>p.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,F.jsx)(T,{children:`Pin`})})]},e.id))})]}):(0,F.jsxs)(X,{children:[`History still records in the background.`,L&&` Unlock Supporter to browse past purges and pin up to 10.`,Y.length>0&&` Latest: Purge #${Y[0].purgeNumber} (+${Y[0].pointsAwarded} PP).`]})]})}),ze&&(0,F.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>p.actions.recordEasterEgg?.(`taskManagerOpened`),value:I?null:`🔒`,children:(0,F.jsxs)(R,{"aria-label":`task manager section`,children:[(0,F.jsx)(`h2`,{children:`Task Manager`}),I?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,ee(p.state.resources?.base??0),` · PP: `,p.state.purge?.points??0]}),(0,F.jsx)(X,{children:`Bits`}),(0,F.jsx)(Ye,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,F.jsx)(`path`,{d:st||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,F.jsx)(X,{children:`Purge Points`}),(0,F.jsx)(Ye,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,F.jsx)(`path`,{d:ct||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,F.jsx)(X,{children:L?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,F.jsxs)(Z,{label:`Data`,children:[!N&&(0,F.jsx)(mt,{cloudAvailable:!1,iCloudAvailable:!!me,iCloudPending:!!(r&&r.backend===void 0),iCloudSyncEnabled:!!r?.linked}),!1,me&&!N&&(0,F.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,F.jsx)(ye,{backend:me,game:p,sync:r,slotId:p.savesMeta?.activeSlotId??`0`})},p.savesMeta?.activeSlotId),!N&&(0,F.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,F.jsx)(xe,{game:p})}),(0,F.jsx)($,{icon:`ℹ`,label:`About`,children:(0,F.jsx)(Ie,{})}),(0,F.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,F.jsx)(we,{onTermsSkimmed:()=>p.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),ot&&(0,F.jsx)(Z,{label:`Purchases`,landmark:!0,children:(0,F.jsx)(Q,{children:(0,F.jsx)(wt,{children:(0,F.jsx)(Oe,{kind:`restore`,onRestored:()=>it(e=>e+1)})})})}),(0,F.jsxs)(Z,{label:`Display`,children:[(0,F.jsx)(Dt,{}),_?.supported&&(0,F.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,F.jsxs)(R,{"aria-label":`haptic feedback`,children:[(0,F.jsx)(`h2`,{children:`Haptics`}),(0,F.jsxs)(vt,{children:[(0,F.jsx)(`span`,{children:`Taps`}),(0,F.jsx)(e,{type:`button`,$on:_.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":_.taps,onClick:()=>_.change(`taps`,!_.taps)})]}),(0,F.jsxs)(vt,{children:[(0,F.jsx)(`span`,{children:`Game events`}),(0,F.jsx)(e,{type:`button`,$on:_.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":_.events,onClick:()=>_.change(`events`,!_.events)})]})]})}),S.enabled&&f&&(0,F.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${d} s`,children:(0,F.jsxs)(R,{"aria-label":`achievement notification settings`,children:[(0,F.jsx)(`h2`,{children:`Achievements`}),(0,F.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,F.jsx)(he,{seconds:d,onCommit:f}),l&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(vt,{children:[(0,F.jsx)(`span`,{children:`Swipe to dismiss`}),(0,F.jsx)(e,{type:`button`,$on:o.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":o.swipeDismiss,onClick:()=>l(`swipeDismiss`,!o.swipeDismiss)})]}),(0,F.jsxs)(vt,{children:[(0,F.jsx)(`span`,{children:`Tap to expand`}),(0,F.jsx)(e,{type:`button`,$on:o.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":o.tapExpand,onClick:()=>l(`tapExpand`,!o.tapExpand)})]})]})]})}),(0,F.jsx)($,{icon:`🎨`,inline:(0,F.jsx)(Xe,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,F.jsx)(c,{"aria-label":`use ${e} theme`,"aria-pressed":ie===e,onClick:()=>oe?.(e),type:`button`,variant:ie===e?`primary`:`neutral`,children:(0,F.jsx)(T,{children:t})},e))}),label:`Theme`}),E&&(0,F.jsx)($,{icon:`✦`,label:`Style`,value:y[Ae]?.label??y.tens.label,children:(0,F.jsxs)(R,{"aria-label":`style settings`,children:[(0,F.jsx)(s,{as:`h2`,children:`Style`}),(0,F.jsx)(lt,{value:Ae,previewing:O,isLocked:W,prices:ke,onChange:E,onPreview:k}),je&&(0,F.jsx)(He,{style:O,prices:ke,onBought:E,onStop:()=>k?.(null)}),j&&!je&&D&&!D.themeBundle&&(0,F.jsx)(Ue,{price:ke.themeBundle}),(0,F.jsxs)(at,{children:[`Each style has a light and a dark version, picked by Theme above.`,j&&(D?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),w&&(0,F.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,F.jsx)(Xe,{role:`group`,"aria-label":`layout preference`,children:le.map(e=>(0,F.jsx)(c,{"aria-label":`use ${e} layout`,"aria-pressed":re===e,onClick:()=>w(e),type:`button`,variant:re===e?`primary`:`neutral`,children:(0,F.jsx)(T,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,F.jsx)(Z,{danger:!0,label:`Danger zone`,children:(0,F.jsx)($,{danger:!0,icon:`⚠`,label:N?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,F.jsxs)(R,{"aria-label":`danger zone`,children:[(0,F.jsx)(`h2`,{children:`Danger zone`}),(0,F.jsx)(`p`,{children:N?`Reset Sandbox progress and start from the Byte Foundry.`:(0,F.jsxs)(F.Fragment,{children:[`Erase progress in “`,p.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,F.jsxs)(c,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:M,onClick:x,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,F.jsxs)(T,{children:[`↺ `,N?`Reset Sandbox…`:`Reset current game…`]}),(0,F.jsx)(s,{id:`settings-reset-description`,children:N?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),p.state.intro?.mainGameUnlocked&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,F.jsx)(c,{"aria-label":`Restart current Purge`,disabled:M,onClick:te,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,F.jsx)(T,{children:`↺ Restart current Purge…`})})]}),(0,F.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,F.jsxs)(c,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:M,onClick:C,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,F.jsx)(T,{children:`↺ Reformat Byte Foundry…`}),(0,F.jsx)(s,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!N&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,F.jsx)(c,{"aria-label":`Erase all game progress`,disabled:M||!1,onClick:tt,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,F.jsx)(T,{children:`Erase all game progress…`})})]})]})})}),(0,F.jsxs)(de,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>U(!1),onConfirm:nt,open:De,title:`Reboot?`,children:[(0,F.jsxs)(`p`,{children:[`Awards `,K,` `,q(K),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,F.jsxs)(`p`,{children:[(0,F.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,F.jsxs)(`p`,{children:[(0,F.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})})};export{mt as ProgressPortabilityNote,lt as StylePicker,Ot as default};