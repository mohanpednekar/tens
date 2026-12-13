import{t as e}from"./Switch-DfJcQ3VH.js";import{B as t,Dt as n,E as r,F as i,I as a,L as o,Nt as s,Ot as c,P as l,Pt as u,R as d,S as f,Un as p,V as m,_t as h,ci as g,cr as _,d as v,dt as y,ei as b,er as x,f as S,ft as C,gt as w,ht as T,ii as E,jt as D,l as ee,mt as O,oi as k,ot as A,p as j,pr as te,pt as M,ri as N,si as P,sr as ne,st as F,ti as I,ut as L,v as R,vt as z,x as re,y as B,yt as V}from"./index-BhvnvNQw.js";var H=g(P(),1),U=u(),ie=I.input`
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
`,ae=I.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function oe({seconds:e,onCommit:t}){let n=(0,H.useRef)(null),[r,i]=(0,H.useState)(null),a=r??e;return(0,H.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(ie,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,U.jsxs)(ae,{"aria-hidden":`true`,children:[(0,U.jsxs)(`span`,{children:[3,` s`]}),(0,U.jsxs)(`strong`,{children:[a,` s`]}),(0,U.jsxs)(`span`,{children:[15,` s`]})]})]})}var W=I(B)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,G=I.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,se=I.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ce=I.input`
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
`,K=I.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,q=I(G)`
  flex-wrap: nowrap;
  gap: 1rem;
  min-height: 2.75rem;
`,le=I(e)`
  height: 1.9375rem;
  width: 3.1875rem;

  /* Keep the visible track compact but its phone hit target at least 44pt tall. */
  &::before {
    content: '';
    inset: -0.4375rem 0;
    position: absolute;
  }

  &::after {
    height: 1.6875rem;
    left: ${e=>e.$on?`calc(100% - 1.8125rem)`:`0.125rem`};
    top: 0.125rem;
    width: 1.6875rem;
  }

  &[aria-disabled='true'] {
    cursor: default;
  }
`,J=e=>Object.assign(Error(e),{code:e}),ue=e=>{let t=new Date(e);return e&&!Number.isNaN(t.getTime())?t.toLocaleString():null},de=({backend:e,game:t,slotId:r,sync:i})=>{let[a,s]=(0,H.useState)(null),[l,u]=(0,H.useState)(null),[f,p]=(0,H.useState)(!1),[m,h]=(0,H.useState)(!1),g=(0,H.useId)(),_=(0,H.useId)(),v=(0,H.useRef)(null),y=(0,H.useRef)({}),b=(0,H.useRef)(null),x=(0,H.useRef)(!1),S=(0,H.useRef)(!1),C=(0,H.useRef)(null),w=()=>{C.current?.(),C.current=null};(0,H.useEffect)(()=>(x.current=!0,()=>{x.current=!1,w()}),[]),(0,H.useEffect)(()=>{if(f||a||i?.busy||!b.current)return;let e=b.current;b.current=null,document.activeElement===document.body&&y.current[e]?.focus()},[f,a,i?.busy]);let T=async e=>{if(!S.current){S.current=!0,p(!0),u(null);try{let t=await e();x.current&&t&&u({error:!1,message:t})}catch(e){x.current&&u({error:!0,message:d(e?.code)})}finally{S.current=!1,x.current&&p(!1)}}},E=n=>{if(!(i&&!C.current&&(C.current=i.reserveManual(),!C.current)))return T(async()=>{let i=!1;try{let a=n===`backup`?t.prepareCloudUpload():t.prepareICloudRestore();if(!a)throw J(`save_changed`);let o=await e.inspect({slotId:r});if(!x.current)return;if(n===`restore`&&!o.version)return`No iCloud backup for this slot.`;if(o.version&&o.schemaVersion>3)throw J(`incompatible_backup`);s({kind:n,remote:o,apply:a,pair:m}),i=!0}finally{i||w()}})},D=async(e,t,n)=>{let r=await i?.completeManual({...e,pair:t,payload:n});return!r||r===`ignored`?``:r===`linked`?(x.current&&h(!1),``):` Automatic sync was not updated. `+o(r)},ee=()=>{if(!a||S.current)return;s(null);let{kind:n,remote:o,apply:c,pair:l}=a;b.current=n;let u={slotId:r,accountToken:o.accountToken};return o.version&&(u.version=o.version),T(async()=>{try{if(i&&!i.pauseForManual(o.accountToken))throw J(`storage_error`);if(n===`backup`){let t=c();if(t==null)throw J(`save_changed`);let n=await e.backup({...u,schemaVersion:3,payload:t});return!x.current||c()==null?void 0:`Progress backed up to iCloud.`+await D({...u,version:n?.version},l,t)}let{payload:r}=await e.restore(u);if(!x.current)return;if(typeof r!=`string`)throw J(`invalid_backup`);let a=c(r);if(!a.ok)throw J([`save_changed`,`storage_error`].includes(a.reason)?a.reason:`invalid_backup`);let s=t.exportSaveJson?.();return`iCloud backup restored to this slot.`+await D(u,l,s)}finally{w()}})},O=!!i?.linked,k=m&&!O,A=f||!!a||k,j=O?i.busy?`Checking iCloud…`:o(i.status):null,te=()=>{A||S.current||(u(null),O?i.stop():h(!0))},M=()=>{h(!1),v.current?.focus()},N=a?.kind===`restore`,P=!!a?.remote.version,ne=ue(a?.remote.savedAt);return(0,U.jsxs)(W,{"aria-label":`iCloud backup section`,children:[(0,U.jsx)(`h2`,{children:`iCloud backup`}),(0,U.jsx)(`p`,{children:`Use the same Apple Account on your Apple devices. Each slot has its own backup.`}),i&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(q,{children:[(0,U.jsx)(`span`,{id:g,children:`iCloud Sync`}),(0,U.jsx)(le,{ref:v,role:`switch`,"aria-labelledby":g,"aria-describedby":k||j?_:void 0,"aria-checked":O,"aria-disabled":A||void 0,$on:O,onClick:te})]}),j&&(0,U.jsx)(K,{id:_,role:`status`,children:j}),k&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(K,{id:_,role:`status`,children:`Choose a backup or restore below to set the starting copy. Sync stays off until you confirm.`}),(0,U.jsx)(G,{children:(0,U.jsx)(n,{onClick:M,disabled:f||!!a,variant:`ghost`,type:`button`,children:(0,U.jsx)(c,{children:`Cancel setup`})})})]})]}),(0,U.jsxs)(G,{children:[(0,U.jsx)(n,{ref:e=>{y.current.backup=e},disabled:f||!!a||!!i?.busy,onClick:()=>E(`backup`),type:`button`,variant:`neutral`,children:(0,U.jsx)(c,{children:`Back up to iCloud`})}),(0,U.jsx)(n,{ref:e=>{y.current.restore=e},disabled:f||!!a||!!i?.busy,onClick:()=>E(`restore`),type:`button`,variant:`neutral`,children:(0,U.jsx)(c,{children:`Restore from iCloud`})})]}),l&&(0,U.jsx)(K,{$error:l.error,role:`status`,children:l.message}),(0,U.jsxs)(R,{open:!!a,onCancel:()=>{b.current=a?.kind??null,s(null),w()},onConfirm:ee,title:N?`Replace progress in this slot?`:P?`Replace this iCloud backup?`:`Back up this slot to iCloud?`,confirmLabel:N?`Replace progress`:P?`Replace backup`:`Back up`,confirmVariant:N||P?`danger`:`primary`,children:[N?(0,U.jsx)(`p`,{children:`This replaces current progress on this device in the active slot. Back up your local progress separately if you want to keep it.`}):P?(0,U.jsx)(`p`,{children:`This replaces the existing iCloud backup for this slot. Progress on other devices is not changed.`}):(0,U.jsx)(`p`,{children:`A copy of progress in the active slot will be stored privately in your iCloud account.`}),ne&&(0,U.jsxs)(`p`,{children:[`iCloud backup: `,ne,`.`]}),a?.pair&&(0,U.jsx)(`p`,{children:`This will also turn on automatic sync for this slot on this device.`})]})]})},Y=I.textarea`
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
`,fe={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},pe=({game:e})=>{let[t,r]=(0,H.useState)(``),[i,a]=(0,H.useState)(null);return(0,U.jsxs)(W,{"aria-label":`back up progress section`,children:[(0,U.jsx)(`h2`,{children:`Back up progress`}),(0,U.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,U.jsxs)(G,{children:[(0,U.jsx)(n,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:n,complete:i}=t;r(n);try{await navigator.clipboard.writeText(n),i(),a({text:`Backup copied to clipboard (also shown below).`})}catch{a({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,U.jsx)(c,{children:`Copy backup`})}),(0,U.jsx)(n,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),a(null)}catch{a({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,U.jsx)(c,{children:`Download file`})})]}),t&&(0,U.jsx)(Y,{"aria-label":`backup contents`,readOnly:!0,value:t}),i&&(0,U.jsx)(K,{$error:i.error,role:`status`,children:i.text})]})},me=({restoreBackup:e,unlocked:t})=>{let[r,i]=(0,H.useState)(``),[a,o]=(0,H.useState)(null),[s,l]=(0,H.useState)(!1),u=(0,H.useRef)(null),d=async t=>{if(!t.trim())return o({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){l(!0);try{let n=await e(t);o(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:fe[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&i(``)}finally{l(!1)}}};return(0,U.jsxs)(W,{"aria-label":`sandbox tools section`,children:[(0,U.jsx)(`h2`,{children:`Restore backup`}),(0,U.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Y,{"aria-label":`backup contents`,disabled:s,onChange:e=>i(e.target.value),placeholder:`Paste a backup`,value:r}),(0,U.jsxs)(G,{children:[(0,U.jsx)(n,{disabled:s,onClick:()=>u.current?.click(),type:`button`,children:(0,U.jsx)(c,{children:`Choose file…`})}),(0,U.jsx)(n,{disabled:s||!r.trim(),onClick:()=>d(r),type:`button`,variant:`primary`,children:(0,U.jsx)(c,{children:`Restore backup`})}),(0,U.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:s,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){l(!0),o(null);try{i(await t.text())}catch{o({error:!0,text:`Could not open this file.`})}finally{l(!1)}}},ref:u,type:`file`})]}),a&&(0,U.jsx)(K,{$error:a.error,role:`status`,children:a.text})]}):(0,U.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},he=I.div`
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
`,ge=({onTermsSkimmed:e,service:t=A()})=>{let[r,i]=(0,H.useState)(!1),[a,o]=(0,H.useState)(!1),[s,l]=(0,H.useState)(!1);(0,H.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&i(t)}),()=>{e=!1}},[t]);let u=async()=>{o(!0),l(!1);try{let e=await t.showAdPrivacyOptions();i(await t.adPrivacyOptionsRequired()),l(!e.ok)}catch{l(!0)}finally{o(!1)}},d=(0,H.useRef)(null),f=(0,H.useRef)(!1),p=(0,H.useRef)(e);return p.current=e,(0,H.useEffect)(()=>{let e=()=>{d.current!==null&&(document.visibilityState===`hidden`?f.current=!0:(f.current&&Date.now()-d.current<=3e3&&p.current?.(),d.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,U.jsxs)(W,{"aria-label":`legal section`,children:[(0,U.jsx)(`h2`,{children:`Legal`}),(0,U.jsxs)(he,{children:[(0,U.jsx)(`a`,{href:y,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,U.jsx)(`a`,{href:M,onClick:()=>{d.current=Date.now(),f.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),r&&(0,U.jsx)(n,{disabled:a,onClick:u,type:`button`,variant:`neutral`,children:(0,U.jsx)(c,{children:`Ad privacy options`})}),s&&(0,U.jsx)(K,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},_e=({changeSandbox:e,onOpened:t,slotId:r,purchaseRevision:i})=>{let[o,s]=(0,H.useState)(!1),[l,u]=(0,H.useState)(!0),[d,f]=(0,H.useState)(!1),[p,m]=(0,H.useState)(!1),[h,g]=(0,H.useState)(``),[_,v]=(0,H.useState)(!1);(0,H.useEffect)(()=>{let e=!0;return f(!1),g(``),Promise.all([a(r),{sandbox:!0}]).then(([t,n])=>{e&&(s(!!t),u(!!n.sandbox),f(!0))}).catch(()=>{e&&g(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r,i]);let y=async n=>{v(!1),m(!0),g(``);try{let r=await e(n);r.ok?t?.():r.reason===`sandbox_exists`?s(!0):g(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)}catch{g(`Could not open Sandbox.`)}finally{m(!1)}};return(0,U.jsxs)(W,{"aria-label":`sandbox section`,children:[(0,U.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),d&&l&&(0,U.jsxs)(G,{children:[o&&(0,U.jsx)(n,{disabled:p,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,U.jsx)(c,{children:`Resume Sandbox`})}),(0,U.jsx)(n,{disabled:p,onClick:()=>o?v(!0):y(`fork`),type:`button`,variant:o?`neutral`:`primary`,children:(0,U.jsx)(c,{children:o?`Replace Sandbox…`:`Create Sandbox`})})]}),d&&!1,d&&!1,(0,U.jsx)(K,{$error:!!h,role:`status`,hidden:d&&!h,children:h||!d&&`Checking Sandbox…`}),(0,U.jsx)(R,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>v(!1),onConfirm:()=>y(`replace`),open:_,title:`Replace Sandbox?`,children:(0,U.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},ve=I(n)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,ye=I.span`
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
`,be=({kind:e,price:t,service:r=A(),onRestored:i})=>{let[a,o]=(0,H.useState)(!1),[s,l]=(0,H.useState)(null);if(!r.iapAvailable)return null;let u=e===`restore`,d=e===`sponsor`?`sponsorTip`:`supportTip`,f=u?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,p=async()=>{o(!0),l(null);try{let e=await(u?r.restore():r.purchase(d));if(e.ok){u&&i?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);l({text:u?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||l({error:!0,text:u?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{l({error:!0,text:u?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{o(!1)}};return u?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(G,{children:(0,U.jsx)(n,{disabled:a,onClick:p,type:`button`,variant:`ghost`,children:(0,U.jsx)(c,{children:a?`Restoring…`:f})})}),s&&(0,U.jsx)(K,{$error:s.error,role:`status`,children:s.text})]}):(0,U.jsxs)(`div`,{children:[(0,U.jsx)(ve,{disabled:a,onClick:p,type:`button`,variant:`neutral`,children:a?`Opening Store…`:(0,U.jsxs)(ye,{children:[f,t&&(0,U.jsx)(`small`,{children:t})]})}),s&&(0,U.jsx)(K,{$error:s.error,role:`status`,children:s.text})]})},xe=k(),Se=`https://www.mohanpednekar.com/projects/tens/`,Ce=`${Se}just-one-more-upgrade.mp4`,we=I.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,X=I.span`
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
`,Te=I.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,Ee=I.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,De=I.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Oe=I.div`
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
`,ke=I.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,Ae=I.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,je=I.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Me=({service:e=A(),version:t=F})=>{let[n,r]=(0,H.useState)([]),[i,a]=(0,H.useState)(!1),[o,s]=(0,H.useState)(!1),[c,l]=(0,H.useState)(!1),u=(0,H.useId)(),d=(0,H.useRef)(null);return(0,H.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,U.jsxs)(W,{"aria-label":`about section`,children:[(0,U.jsx)(`h2`,{children:`About`}),(0,U.jsxs)(we,{children:[(0,U.jsx)(X,{"aria-hidden":`true`,children:`10`}),(0,U.jsxs)(`div`,{children:[(0,U.jsx)(Te,{children:`TENS`}),(0,U.jsx)(Ee,{children:`The Exponential Number Sequence`}),(0,U.jsxs)(Ee,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,U.jsxs)(De,{children:[(0,U.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,U.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,U.jsxs)(Oe,{children:[(0,U.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,U.jsx)(`a`,{href:Se,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,U.jsx)(`a`,{href:`${C}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),E.getPlatform()===`ios`&&(0,U.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,xe.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,U.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,U.jsx)(ke,{ref:d,"aria-label":`TENS trailer`,src:Ce,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,U.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,U.jsxs)(Ae,{"aria-label":`Support TENS`,role:`group`,children:[(0,U.jsx)(`h3`,{children:`Support TENS`}),(0,U.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,U.jsx)(je,{children:n.map(({key:t,price:n})=>(0,U.jsx)(be,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,U.jsx)(ee,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Ne=()=>null,Pe=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],Fe=e=>Pe.find(t=>t.id===e)?.name??`Custom`,Ie=I.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,Le=I(n)`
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
`;function Re(){let[e]=(0,H.useState)(Ne),[t,n]=(0,H.useState)(null),[r,i]=(0,H.useState)(!1),[a,o]=(0,H.useState)(``),s=(0,H.useRef)(0),c=(0,H.useRef)(!1),l=(0,H.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,H.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:Fe(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function ze({setting:e}){return(0,U.jsxs)(W,{"aria-label":`App icon choices`,children:[(0,U.jsx)(`h2`,{children:`App Icon`}),(0,U.jsx)(Ie,{role:`group`,"aria-label":`Home Screen icon`,children:Pe.map(({id:t,name:n,detail:r,image:i})=>(0,U.jsxs)(Le,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,U.jsx)(`img`,{alt:``,src:i}),(0,U.jsx)(`span`,{children:n}),t==="default"&&(0,U.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,U.jsx)(K,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,U.jsx)(K,{role:`alert`,children:e.error})]})}var Be=Object.freeze([...L.map(O),`themeBundle`]),Ve=(e,t=A())=>{let[n,r]=(0,H.useState)({});return(0,H.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Be)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},He=I.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Ue=`The store could not complete that. Please try again.`,We=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,Ge=e=>e?`All themes · ${e}`:`All themes`,Ke=(e,t)=>{let[n,r]=(0,H.useState)(!1),[i,a]=(0,H.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Ue})}catch{a({error:!0,text:Ue})}finally{r(!1)}}}},qe=({style:e,prices:t={},onBought:r,onStop:i,service:a=A()})=>{let{busy:o,status:s,setStatus:l,run:u}=Ke(()=>r?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:d}=w[e],f=t[O(e)];return(0,H.useEffect)(()=>{l(null)},[e,l]),(0,U.jsxs)(He,{"aria-label":`theme shop`,children:[(0,U.jsxs)(K,{children:[`Previewing `,d,`. Buy it to keep it, or get every style with All themes.`]}),(0,U.jsxs)(G,{children:[(0,U.jsx)(n,{"aria-label":`buy ${d} style`,disabled:o,onClick:()=>u(()=>a.purchase(O(e))),type:`button`,variant:`primary`,children:(0,U.jsx)(c,{children:f?`Buy ${d} · ${f}`:`Buy ${d}`})}),(0,U.jsx)(n,{"aria-label":`buy all themes`,disabled:o,onClick:()=>u(()=>a.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,U.jsx)(c,{children:Ge(t.themeBundle)})})]}),(0,U.jsxs)(G,{children:[(0,U.jsx)(n,{"aria-label":`restore purchases`,disabled:o,onClick:()=>u(()=>a.restore()),type:`button`,variant:`ghost`,children:(0,U.jsx)(c,{children:`Restore purchases`})}),(0,U.jsx)(n,{"aria-label":`stop preview`,disabled:o,onClick:()=>i?.(),type:`button`,variant:`ghost`,children:(0,U.jsx)(c,{children:`Stop preview`})})]}),(0,U.jsx)(K,{children:We}),s&&(0,U.jsx)(K,{$error:s.error,role:`status`,children:s.text})]})},Je=({price:e,service:t=A()})=>{let r=e=>!!e?.themeBundle,[i,a]=(0,H.useState)(!1),{busy:o,status:s,run:l}=Ke(()=>a(!0),r);return i?(0,U.jsx)(K,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,U.jsxs)(He,{"aria-label":`all themes`,children:[(0,U.jsx)(G,{children:(0,U.jsx)(n,{"aria-label":`buy all themes`,disabled:o,onClick:()=>l(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,U.jsx)(c,{children:Ge(e)})})}),(0,U.jsx)(K,{children:We}),s&&(0,U.jsx)(K,{$error:s.error,role:`status`,children:s.text})]})},Ye=I.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Xe=I(G)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Ze=I.div`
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
`,Qe=I.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,$e=I.li`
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
`,et=I.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Z=I.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,tt=I.div`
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
`,nt=I.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,rt=I.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,it=I.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,at=I.button`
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
`,ot=I.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,st=I.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,ct=I.span`
  font-size: 0.85rem;
  font-weight: 600;
`,lt=I.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,ut=I.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,dt=I.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,ft=Object.freeze({}),pt=()=>!1,mt=(0,H.memo)(({value:e,previewing:t=null,isLocked:n=pt,prices:r=ft,onChange:i,onPreview:a})=>{let o=N();return(0,U.jsx)(rt,{role:`group`,"aria-label":`theme style`,children:h.map(s=>(0,U.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,U.jsx)(it,{id:`style-section-${s.id}`,children:s.label}),(0,U.jsx)(nt,{children:s.styles.map(s=>{let c=V[`${s}:${o?.mode}`]??z(o?.mode,s),{label:l,description:u}=w[s],d=n(s),f=(t??e)===s;return(0,U.jsxs)(at,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,U.jsxs)(ot,{"aria-hidden":`true`,$preview:c,children:[(0,U.jsx)(st,{$color:c.color.accent,$glow:!!c.game}),(0,U.jsx)(st,{$color:c.color.good,$width:`1.4rem`}),(0,U.jsx)(st,{$color:c.color.warn})]}),(0,U.jsxs)(ct,{children:[f&&(0,U.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,U.jsx)(lt,{$preview:c,children:u}),d&&(0,U.jsxs)(dt,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});mt.displayName=`StylePicker`;var ht=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},gt=I.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,_t=I.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${s}
`,Q=({label:e,landmark:t=!1,footer:n,children:r})=>H.Children.toArray(r).length===0?null:(0,U.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,U.jsx)(gt,{children:e}),(0,U.jsx)(_t,{children:r}),n]}),vt=I.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,yt=I.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,bt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,U.jsx)(yt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),xt=b`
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
`,St=I.button`
  ${xt}
  cursor: pointer;
  ${e=>e.$selected&&b`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Ct=I.div`
  ${xt}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,wt=I.div`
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
`,Tt=I.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Et=I.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,Dt=I.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,Ot=I.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,kt=I.div`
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
`,At=I(kt)`
  border-top: 0;
`,jt=I(kt)`
  ${e=>e.$panel&&b`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,U.jsx)(vt,{children:(0,U.jsxs)(Ct,{$danger:r,children:[(0,U.jsx)(Tt,{"aria-hidden":`true`,children:e}),(0,U.jsx)(Et,{children:t}),i]})}):(0,U.jsx)(Mt,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Mt=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=f(t,{title:t}),d=(0,H.useId)(),p=n!=null&&n!==``;return(0,U.jsxs)(vt,{children:[(0,U.jsxs)(St,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":p?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,U.jsx)(Tt,{"aria-hidden":`true`,children:e}),(0,U.jsx)(Et,{children:t}),p&&(0,U.jsx)(Dt,{id:d,children:n}),(0,U.jsx)(Ot,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,U.jsx)(jt,{$panel:s,children:a}))]})},Nt=(0,H.memo)(function(){let[e,t]=(0,H.useState)(()=>S(v(new Date)));return(0,H.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(S(v(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,U.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,U.jsxs)(W,{"aria-label":`today’s thought`,children:[(0,U.jsx)(`h2`,{children:`Thought for the day`}),(0,U.jsx)(`p`,{children:e})]})}):null}),Pt=({iCloudSync:a,achievementGestures:o,onAchievementGestureChange:s,achievementNotificationSeconds:u,onAchievementNotificationSecondsChange:d,game:f,gameHaptics:h,onReset:g,onResetByteFoundry:v,onRestartPurge:y,onSandboxOpened:b,layoutMode:S=`auto`,onLayoutModeChange:C,themePreference:E=`system`,onThemePreferenceChange:ee,themeStyle:O=T,onThemeStyleChange:k,themeEntitlements:M=null,themePreview:N=null,onThemePreviewChange:P,themesForSale:F=l,tabletSinglePage:I=!1})=>{let L=a?.backend??null,R=x(f.state),z=!!f.sandboxActive,B=f.supporterUnlocked,V=!z,[ie,ae]=(0,H.useState)(``),[q,le]=(0,H.useState)(null),[J,ue]=(0,H.useState)(!1),Y=Re(),fe=(0,H.useCallback)(e=>!i(e,M,F),[M,F]),he=Ve(F&&!!k),ve=fe(O)?T:O,ye=!!(N&&fe(N));(0,H.useEffect)(()=>()=>P?.(null),[P]);let xe=p(f.state,{kind:`googolReached`}),Se=p(f.state,{kind:`storageUnlocked`}),Ce=f.state.prestigeMuseum??{history:[],pinnedIds:[]},we=new Set(Ce.pinnedIds??[]),X=Ce.history??[],Te=X.filter(e=>we.has(e.id)),Ee=B?X:X.slice(0,1),De=e=>{e.preventDefault();let t=f.redeemUnlockCode(ie);t.ok?(ae(``),le({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):le({error:!0,text:`That code is not valid.`})},Oe=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&f.renameSaveSlot(e.id,t)},ke=e=>{R&&e.isActive||window.confirm(t(e))&&f.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},Ae=()=>{R||window.confirm(m())&&f.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[je,Ne]=(0,H.useState)(0),Pe=!!A().iapAvailable,Fe=ht(f.opsSamples??[],`money`),Ie=ht(f.opsSamples??[],`prestigePoints`);return(0,U.jsx)(re,{enabled:I,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,U.jsxs)(Ye,{children:[(0,U.jsx)(r,{title:`Settings`}),(0,U.jsxs)(Q,{label:`Saved Progress`,footer:!z&&(0,U.jsx)(bt,{cloudAvailable:!1,iCloudAvailable:!!L,iCloudPending:!!(a&&a.backend===void 0)}),children:[!z&&(0,U.jsx)($,{icon:`💾`,label:`Game slots`,value:f.saveSlots?.find(e=>e.isActive)?.name,children:(0,U.jsxs)(W,{"aria-label":`game slots section`,children:[(0,U.jsx)(`h2`,{children:`Game slots`}),(0,U.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(f.saveSlots??[]).map(e=>(0,U.jsxs)(Xe,{$active:e.isActive,children:[(0,U.jsxs)(Ze,{children:[(0,U.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,U.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:V?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,U.jsxs)(G,{children:[!e.isActive&&(0,U.jsx)(n,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>f.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,U.jsx)(c,{children:`Play`})}),(0,U.jsx)(n,{"aria-label":`rename ${e.name}`,onClick:()=>Oe(e),type:`button`,variant:`neutral`,children:(0,U.jsx)(c,{children:`Rename`})}),(0,U.jsx)(n,{"aria-label":`clear ${e.name}`,disabled:R&&e.isActive,onClick:()=>ke(e),title:R&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,U.jsx)(c,{children:`Clear…`})})]})]},e.id))]})}),!1,L&&!z&&(0,U.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,U.jsx)(de,{backend:L,game:f,sync:a,slotId:f.savesMeta?.activeSlotId??`0`})},f.savesMeta?.activeSlotId),!z&&(0,U.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,U.jsx)(pe,{game:f})})]}),(0,U.jsxs)(Q,{label:`Display`,children:[(0,U.jsx)($,{icon:`🎨`,inline:(0,U.jsx)(tt,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,U.jsx)(n,{"aria-label":`use ${e} theme`,"aria-pressed":E===e,onClick:()=>ee?.(e),type:`button`,variant:E===e?`primary`:`neutral`,children:(0,U.jsx)(c,{children:t})},e))}),label:`Theme`}),k&&(0,U.jsx)($,{icon:`✦`,label:`Style`,value:w[ve]?.label??w.tens.label,children:(0,U.jsxs)(W,{"aria-label":`style settings`,children:[(0,U.jsx)(D,{as:`h2`,children:`Style`}),(0,U.jsx)(mt,{value:ve,previewing:N,isLocked:fe,prices:he,onChange:k,onPreview:P}),ye&&(0,U.jsx)(qe,{style:N,prices:he,onBought:k,onStop:()=>P?.(null)}),F&&!ye&&M&&!M.themeBundle&&(0,U.jsx)(Je,{price:he.themeBundle}),(0,U.jsxs)(ut,{children:[`Each style has a light and a dark version, picked by Theme above.`,F&&(M?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),Y&&(0,U.jsx)($,{icon:`◈`,label:`App Icon`,value:Y.label,onOpen:Y.refresh,children:(0,U.jsx)(ze,{setting:Y})}),C&&(0,U.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,U.jsx)(tt,{role:`group`,"aria-label":`layout preference`,children:j.map(e=>(0,U.jsx)(n,{"aria-label":`use ${e} layout`,"aria-pressed":S===e,onClick:()=>C(e),type:`button`,variant:S===e?`primary`:`neutral`,children:(0,U.jsx)(c,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,U.jsxs)(Q,{label:`Feedback`,children:[h?.supported&&(0,U.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,U.jsxs)(W,{"aria-label":`haptic feedback`,children:[(0,U.jsx)(`h2`,{children:`Haptics`}),(0,U.jsxs)(wt,{children:[(0,U.jsx)(`span`,{children:`Taps`}),(0,U.jsx)(e,{type:`button`,$on:h.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":h.taps,onClick:()=>h.change(`taps`,!h.taps)})]}),(0,U.jsxs)(wt,{children:[(0,U.jsx)(`span`,{children:`Game events`}),(0,U.jsx)(e,{type:`button`,$on:h.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":h.events,onClick:()=>h.change(`events`,!h.events)})]})]})}),te.enabled&&d&&(0,U.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${u} s`,children:(0,U.jsxs)(W,{"aria-label":`achievement notification settings`,children:[(0,U.jsx)(`h2`,{children:`Achievement notifications`}),(0,U.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,U.jsx)(oe,{seconds:u,onCommit:d}),s&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(wt,{children:[(0,U.jsx)(`span`,{children:`Swipe to dismiss`}),(0,U.jsx)(e,{type:`button`,$on:o.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":o.swipeDismiss,onClick:()=>s(`swipeDismiss`,!o.swipeDismiss)})]}),(0,U.jsxs)(wt,{children:[(0,U.jsx)(`span`,{children:`Tap to expand`}),(0,U.jsx)(e,{type:`button`,$on:o.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":o.tapExpand,onClick:()=>s(`tapExpand`,!o.tapExpand)})]})]})]})})]}),(0,U.jsxs)(Q,{label:`Game Tools`,children:[z&&(0,U.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,U.jsx)(me,{restoreBackup:f.restoreSandboxBackup,unlocked:B})}),!z&&(0,U.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,U.jsx)(_e,{changeSandbox:f.changeSandbox,onOpened:b,purchaseRevision:je,slotId:f.savesMeta?.activeSlotId??`0`},f.savesMeta?.activeSlotId)}),xe&&(0,U.jsx)($,{icon:`📜`,label:`System log`,value:B?`${X.length}`:`Locked`,children:(0,U.jsxs)(W,{"aria-label":`system log section`,children:[(0,U.jsx)(`h2`,{children:`System log`}),B?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Te.length>0&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(Z,{children:`Pinned`}),(0,U.jsx)(Qe,{"aria-label":`pinned purge entries`,children:Te.map(e=>(0,U.jsxs)($e,{children:[(0,U.jsxs)(`div`,{children:[(0,U.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,U.jsx)(`div`,{children:(0,U.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,_(e.moneyBits)]})})]}),(0,U.jsx)(n,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,U.jsx)(c,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,U.jsx)(Z,{children:`Recent history`}),Ee.length===0?(0,U.jsx)(Z,{children:`No purges recorded yet.`}):(0,U.jsx)(Qe,{"aria-label":`system log history`,children:Ee.map(e=>(0,U.jsxs)($e,{children:[(0,U.jsxs)(`div`,{children:[(0,U.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,U.jsx)(`div`,{children:(0,U.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ne(e.moneyBits)]})})]}),we.has(e.id)?(0,U.jsx)(n,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,U.jsx)(c,{children:`Unpin`})}):(0,U.jsx)(n,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:we.size>=10,onClick:()=>f.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,U.jsx)(c,{children:`Pin`})})]},e.id))})]}):(0,U.jsxs)(Z,{children:[`History still records in the background.`,V&&` Unlock Supporter to browse past purges and pin up to 10.`,X.length>0&&` Latest: Purge #${X[0].purgeNumber} (+${X[0].pointsAwarded} PP).`]})]})}),Se&&(0,U.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>f.actions.recordEasterEgg?.(`taskManagerOpened`),value:B?null:`Locked`,children:(0,U.jsxs)(W,{"aria-label":`task manager section`,children:[(0,U.jsx)(`h2`,{children:`Task Manager`}),B?(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,_(f.state.resources?.base??0),` · PP: `,f.state.purge?.points??0]}),(0,U.jsx)(Z,{children:`Bits`}),(0,U.jsx)(et,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,U.jsx)(`path`,{d:Fe||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,U.jsx)(Z,{children:`Purge Points`}),(0,U.jsx)(et,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,U.jsx)(`path`,{d:Ie||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,U.jsx)(Z,{children:V?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,U.jsxs)(Q,{label:`Purchases`,landmark:!0,children:[!1,V&&(0,U.jsx)($,{icon:`💛`,label:`Supporter`,value:B?`Unlocked`:`Free`,children:(0,U.jsxs)(W,{"aria-label":`supporter pack section`,children:[(0,U.jsx)(`h2`,{children:`Supporter pack`}),(0,U.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),B?(0,U.jsxs)(K,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,U.jsxs)(U.Fragment,{children:[(0,U.jsxs)(Z,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,U.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,U.jsxs)(se,{onSubmit:De,children:[(0,U.jsx)(ce,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>ae(e.target.value),placeholder:`Enter unlock code`,value:ie}),(0,U.jsx)(n,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,U.jsx)(c,{children:`Redeem code`})})]})]}),q&&(0,U.jsx)(K,{$error:q.error,children:q.text})]})}),Pe&&(0,U.jsx)(vt,{children:(0,U.jsx)(At,{children:(0,U.jsx)(be,{kind:`restore`,onRestored:()=>Ne(e=>e+1)})})})]}),(0,U.jsxs)(Q,{label:`About`,children:[(0,U.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,U.jsx)(Me,{})}),(0,U.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,U.jsx)(ge,{onTermsSkimmed:()=>f.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,U.jsx)(Nt,{})]}),(0,U.jsx)(Q,{children:(0,U.jsx)($,{danger:!0,icon:`⚠`,label:z?`Reset Sandbox…`:`Reset & erase…`,children:(0,U.jsxs)(W,{"aria-label":`danger zone`,children:[(0,U.jsx)(`h2`,{children:z?`Reset Sandbox`:`Reset & erase`}),(0,U.jsx)(`p`,{children:z?`Reset Sandbox progress and start from the Byte Foundry.`:(0,U.jsxs)(U.Fragment,{children:[`Erase progress in “`,f.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,U.jsxs)(n,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:R,onClick:g,title:R?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,U.jsxs)(c,{children:[`↺ `,z?`Reset Sandbox…`:`Reset current game…`]}),(0,U.jsx)(D,{id:`settings-reset-description`,children:z?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),f.state.intro?.mainGameUnlocked&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,U.jsx)(n,{"aria-label":`Restart current Purge`,disabled:R,onClick:y,title:R?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,U.jsx)(c,{children:`↺ Restart current Purge…`})})]}),(0,U.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,U.jsxs)(n,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:R,onClick:v,title:R?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,U.jsx)(c,{children:`↺ Reformat Byte Foundry…`}),(0,U.jsx)(D,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!z&&(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,U.jsx)(n,{"aria-label":`Erase all game progress`,disabled:R||!1,onClick:Ae,title:R?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,U.jsx)(c,{children:`Erase all game progress…`})})]})]})})})]})})};export{bt as ProgressPortabilityNote,mt as StylePicker,Pt as default};