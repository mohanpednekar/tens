import{t as e}from"./Switch-DIpZ_eT8.js";import{A as t,Cr as n,Er as r,F as i,Gn as a,L as o,M as s,N as c,Ot as l,P as u,R as d,S as f,Sr as p,Tr as m,_ as h,_i as g,_t as _,a as ee,at as te,bt as ne,c as v,ct as y,dr as re,dt as ie,ft as ae,gi as oe,gt as se,h as b,ht as x,it as S,j as ce,l as le,m as C,mi as w,mt as ue,nr as de,ot as T,pi as E,pt as D,s as O,st as k,ur as fe,v as A,vi as j,vr as M,vt as pe,yi as N,yr as P,yt as F,z as me}from"./index-ZuFRzkA6.js";var I=N(j(),1),L=n(),he=w.input`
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
`,R=w.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ge({seconds:e,onCommit:t}){let n=(0,I.useRef)(null),[r,i]=(0,I.useState)(null),a=r??e;return(0,I.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(he,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,L.jsxs)(R,{"aria-hidden":`true`,children:[(0,L.jsxs)(`span`,{children:[3,` s`]}),(0,L.jsxs)(`strong`,{children:[a,` s`]}),(0,L.jsxs)(`span`,{children:[15,` s`]})]})]})}var z=w(b)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,B=w.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,_e=w.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ve=w.input`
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
`,V=w.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,H=w(B)`
  flex-wrap: nowrap;
  gap: 1rem;
  min-height: 2.75rem;
`,U=w(e)`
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
`,W=e=>Object.assign(Error(e),{code:e}),ye=({backend:e,game:t,slotId:n,sync:r})=>{let[i,a]=(0,I.useState)(!1),[o,l]=(0,I.useState)(null),d=(0,I.useRef)(!1),f=(0,I.useId)(),p=(0,I.useId)(),m=!!r?.linked,h=r?.status,[g,_]=(0,I.useState)(null);(0,I.useEffect)(()=>{if(!m)return;let t=!0,r=S(n)?.base.accountToken;return r&&e.inspect({slotId:n}).then(e=>{if(!t)return;let i=e?.accountToken===r&&Date.parse(e.savedAt);_(Number.isFinite(i)&&i>0?{slotId:n,date:i}:null)},()=>{t&&_(null)}),()=>{t=!1}},[e,m,n,h]);let ee=async()=>{if(!r||d.current||r.busy)return;if(l(null),m){r.stop()||l({error:!0,message:s(`storage_error`)});return}let i=r.reserveManual();if(i){d.current=!0,a(!0);try{let i=t.prepareCloudUpload(),a=t.prepareICloudRestore();if(!i||!a)throw W(`save_changed`);let o=await e.inspect({slotId:n}),u={slotId:n,accountToken:o.accountToken};if(!o.accountToken)throw W(`no_account`);if(o.version&&(u.version=o.version),o.schemaVersion>3)throw W(`incompatible_backup`);if((await e.foreground?.({...u,active:!0}))?.otherActive){l({error:!1,message:`Close TENS on your other device, then turn Sync on again here.`});return}let d=i();if(d==null)throw W(`save_changed`);let f=o.version;if(f){let{payload:n}=await e.restore(u);if(d=i(),d==null)throw W(`save_changed`);let r=me(d),o=me(n);if(!r.ok||!o.ok)throw W(`invalid_backup`);let s=c(d,n,3);if(s!==`same`){if(!(await e.protectConflict({...u,payload:d,schemaVersion:3}))?.protected||i()==null)throw W(`save_changed`);if((s===`conflict`?te(r.state,o.state):s)===`cloud_ahead`){if(!a(n).ok)throw W(`save_changed`);d=t.exportSaveJson()}else f=(await e.backup({...u,payload:d,schemaVersion:3}))?.version}}else f=(await e.backup({...u,payload:d,schemaVersion:3}))?.version;if(!f||!d)throw W(`invalid_backup`);let p=await r.completeManual({...u,pair:!0,version:f,payload:d});p!==`linked`&&l({error:!0,message:s(p)})}catch(e){l({error:!0,message:u(e?.code)})}finally{i(),d.current=!1,a(!1)}}},ne=o?.message??(i||r?.busy?`Checking iCloud…`:m?s(r.status):`Keeps progress in sync on Apple devices using the same account.`);return(0,L.jsxs)(z,{"aria-label":`iCloud Sync section`,children:[(0,L.jsxs)(H,{children:[(0,L.jsx)(`span`,{id:f,children:`iCloud Sync`}),(0,L.jsx)(U,{role:`switch`,"aria-labelledby":f,"aria-describedby":p,"aria-checked":m,"aria-disabled":i||r?.busy||!r||void 0,$on:m,onClick:ee})]}),(0,L.jsx)(V,{id:p,$error:o?.error,role:`status`,children:ne}),m&&g?.slotId===n&&(0,L.jsxs)(`p`,{children:[`Latest iCloud snapshot: `,new Date(g.date).toLocaleString(),`.`]}),m&&(0,L.jsx)(M,{type:`button`,variant:`ghost`,disabled:i||r.busy,onClick:()=>{try{T(n)}catch{l({error:!0,message:s(`storage_error`)})}},children:`Snapshots`})]})},G=w.textarea`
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
`,be={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},xe=({game:e})=>{let[t,n]=(0,I.useState)(``),[r,i]=(0,I.useState)(null);return(0,L.jsxs)(z,{"aria-label":`back up progress section`,children:[(0,L.jsx)(`h2`,{children:`Back up progress`}),(0,L.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,L.jsxs)(B,{children:[(0,L.jsx)(M,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,L.jsx)(P,{children:`Copy backup`})}),(0,L.jsx)(M,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,L.jsx)(P,{children:`Download file`})})]}),t&&(0,L.jsx)(G,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,L.jsx)(V,{$error:r.error,role:`status`,children:r.text})]})},Se=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,I.useState)(``),[i,a]=(0,I.useState)(null),[o,s]=(0,I.useState)(!1),c=(0,I.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:be[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,L.jsxs)(z,{"aria-label":`sandbox tools section`,children:[(0,L.jsx)(`h2`,{children:`Restore backup`}),(0,L.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(G,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,L.jsxs)(B,{children:[(0,L.jsx)(M,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,L.jsx)(P,{children:`Choose file…`})}),(0,L.jsx)(M,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,L.jsx)(P,{children:`Restore backup`})}),(0,L.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,L.jsx)(V,{$error:i.error,role:`status`,children:i.text})]}):(0,L.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},Ce=w.div`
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
`,we=({onTermsSkimmed:e,service:t=k()})=>{let[n,r]=(0,I.useState)(!1),[i,a]=(0,I.useState)(!1),[o,s]=(0,I.useState)(!1);(0,I.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let c=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},l=(0,I.useRef)(null),u=(0,I.useRef)(!1),d=(0,I.useRef)(e);return d.current=e,(0,I.useEffect)(()=>{let e=()=>{l.current!==null&&(document.visibilityState===`hidden`?u.current=!0:(u.current&&Date.now()-l.current<=3e3&&d.current?.(),l.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,L.jsxs)(z,{"aria-label":`legal section`,children:[(0,L.jsx)(`h2`,{children:`Legal`}),(0,L.jsxs)(Ce,{children:[(0,L.jsx)(`a`,{href:ae,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,L.jsx)(`a`,{href:ue,onClick:()=>{l.current=Date.now(),u.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,L.jsx)(M,{disabled:i,onClick:c,type:`button`,variant:`neutral`,children:(0,L.jsx)(P,{children:`Ad privacy options`})}),o&&(0,L.jsx)(V,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Te=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[a,o]=(0,I.useState)(!1),[s,c]=(0,I.useState)(!0),[l,u]=(0,I.useState)(!1),[d,f]=(0,I.useState)(!1),[p,m]=(0,I.useState)(``),[h,g]=(0,I.useState)(!1);(0,I.useEffect)(()=>{let e=!0;return u(!1),m(``),Promise.all([i(n),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let _=async n=>{g(!1),f(!0),m(``);try{let r=await e(n);r.ok?t?.():r.reason===`sandbox_exists`?o(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)}catch{m(`Could not open Sandbox.`)}finally{f(!1)}};return(0,L.jsxs)(z,{"aria-label":`sandbox section`,children:[(0,L.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,L.jsxs)(B,{children:[a&&(0,L.jsx)(M,{disabled:d,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,L.jsx)(P,{children:`Resume Sandbox`})}),(0,L.jsx)(M,{disabled:d,onClick:()=>a?g(!0):_(`fork`),type:`button`,variant:a?`neutral`:`primary`,children:(0,L.jsx)(P,{children:a?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,l&&!1,(0,L.jsx)(V,{$error:!!p,role:`status`,hidden:l&&!p,children:p||!l&&`Checking Sandbox…`}),(0,L.jsx)(C,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:h,title:`Replace Sandbox?`,children:(0,L.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Ee=w(M)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,K=w.span`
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
`,De=({kind:e,price:t,service:n=k(),onRestored:r})=>{let[i,a]=(0,I.useState)(!1),[o,s]=(0,I.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(B,{children:(0,L.jsx)(M,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,L.jsx)(P,{children:i?`Restoring…`:u})})}),o&&(0,L.jsx)(V,{$error:o.error,role:`status`,children:o.text})]}):(0,L.jsxs)(`div`,{children:[(0,L.jsx)(Ee,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,L.jsxs)(K,{children:[u,t&&(0,L.jsx)(`small`,{children:t})]})}),o&&(0,L.jsx)(V,{$error:o.error,role:`status`,children:o.text})]})},q=g(),J=`https://www.mohanpednekar.com/projects/tens/`,Y=`${J}just-one-more-upgrade.mp4`,Oe=w.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,ke=w.span`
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
`,Ae=w.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,je=w.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Me=w.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Ne=w.div`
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
`,Pe=w.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,Fe=w.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Ie=w.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Le=({service:e=k(),version:t=y})=>{let[n,r]=(0,I.useState)([]),[i,a]=(0,I.useState)(!1),[o,s]=(0,I.useState)(!1),[c,u]=(0,I.useState)(!1),d=(0,I.useId)(),f=(0,I.useRef)(null);return(0,I.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,L.jsxs)(z,{"aria-label":`about section`,children:[(0,L.jsx)(`h2`,{children:`About`}),(0,L.jsxs)(Oe,{children:[(0,L.jsx)(ke,{"aria-hidden":`true`,children:`10`}),(0,L.jsxs)(`div`,{children:[(0,L.jsx)(Ae,{children:`TENS`}),(0,L.jsx)(je,{children:`The Exponential Number Sequence`}),(0,L.jsxs)(je,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,L.jsxs)(Me,{children:[(0,L.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,L.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,L.jsxs)(Ne,{children:[(0,L.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,L.jsx)(`a`,{href:J,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,L.jsx)(`a`,{href:`${D}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),l.getPlatform()===`ios`&&(0,L.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":d,onClick:()=>{o?s(!1):((0,q.flushSync)(()=>{u(!1),s(!0)}),f.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,L.jsxs)(`div`,{id:d,hidden:!o,children:[o&&(0,L.jsx)(Pe,{ref:f,"aria-label":`TENS trailer`,src:Y,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>u(!0)}),o&&c&&(0,L.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,L.jsxs)(Fe,{"aria-label":`Support TENS`,role:`group`,children:[(0,L.jsx)(`h3`,{children:`Support TENS`}),(0,L.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,L.jsx)(Ie,{children:n.map(({key:t,price:n})=>(0,L.jsx)(De,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,L.jsx)(ee,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Re=()=>null,ze=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],Be=e=>ze.find(t=>t.id===e)?.name??`Custom`,Ve=w.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,He=w(M)`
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
`;function Ue(){let[e]=(0,I.useState)(Re),[t,n]=(0,I.useState)(null),[r,i]=(0,I.useState)(!1),[a,o]=(0,I.useState)(``),s=(0,I.useRef)(0),c=(0,I.useRef)(!1),l=(0,I.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,I.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:Be(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function We({setting:e}){return(0,L.jsxs)(z,{"aria-label":`App icon choices`,children:[(0,L.jsx)(`h2`,{children:`App Icon`}),(0,L.jsx)(Ve,{role:`group`,"aria-label":`Home Screen icon`,children:ze.map(({id:t,name:n,detail:r,image:i})=>(0,L.jsxs)(He,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,L.jsx)(`img`,{alt:``,src:i}),(0,L.jsx)(`span`,{children:n}),t==="default"&&(0,L.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,L.jsx)(V,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,L.jsx)(V,{role:`alert`,children:e.error})]})}var Ge=Object.freeze([...ie.map(x),`themeBundle`]),Ke=(e,t=k())=>{let[n,r]=(0,I.useState)({});return(0,I.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Ge)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},qe=w.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Je=`The store could not complete that. Please try again.`,Ye=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,Xe=e=>e?`All themes · ${e}`:`All themes`,Ze=(e,t)=>{let[n,r]=(0,I.useState)(!1),[i,a]=(0,I.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Je})}catch{a({error:!0,text:Je})}finally{r(!1)}}}},Qe=({style:e,prices:t={},onBought:n,onStop:r,service:i=k()})=>{let{busy:a,status:o,setStatus:s,run:c}=Ze(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:l}=_[e],u=t[x(e)];return(0,I.useEffect)(()=>{s(null)},[e,s]),(0,L.jsxs)(qe,{"aria-label":`theme shop`,children:[(0,L.jsxs)(V,{children:[`Previewing `,l,`. Buy it to keep it, or get every style with All themes.`]}),(0,L.jsxs)(B,{children:[(0,L.jsx)(M,{"aria-label":`buy ${l} style`,disabled:a,onClick:()=>c(()=>i.purchase(x(e))),type:`button`,variant:`primary`,children:(0,L.jsx)(P,{children:u?`Buy ${l} · ${u}`:`Buy ${l}`})}),(0,L.jsx)(M,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,L.jsx)(P,{children:Xe(t.themeBundle)})})]}),(0,L.jsxs)(B,{children:[(0,L.jsx)(M,{"aria-label":`restore purchases`,disabled:a,onClick:()=>c(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,L.jsx)(P,{children:`Restore purchases`})}),(0,L.jsx)(M,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,L.jsx)(P,{children:`Stop preview`})})]}),(0,L.jsx)(V,{children:Ye}),o&&(0,L.jsx)(V,{$error:o.error,role:`status`,children:o.text})]})},$e=({price:e,service:t=k()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,I.useState)(!1),{busy:a,status:o,run:s}=Ze(()=>i(!0),n);return r?(0,L.jsx)(V,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,L.jsxs)(qe,{"aria-label":`all themes`,children:[(0,L.jsx)(B,{children:(0,L.jsx)(M,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,L.jsx)(P,{children:Xe(e)})})}),(0,L.jsx)(V,{children:Ye}),o&&(0,L.jsx)(V,{$error:o.error,role:`status`,children:o.text})]})},et=w.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,tt=w(B)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,nt=w.div`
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
`,rt=w.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,it=w.li`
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
`,at=w.svg`
  display: block;
  height: 64px;
  width: 100%;
`,X=w.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,ot=w.div`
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
`,st=w.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,ct=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,lt=w.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,ut=w.button`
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
`,dt=w.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,ft=w.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,pt=w.span`
  font-size: 0.85rem;
  font-weight: 600;
`,mt=w.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,ht=w.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,gt=w.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,_t=Object.freeze({}),vt=()=>!1,yt=(0,I.memo)(({value:e,previewing:t=null,isLocked:n=vt,prices:r=_t,onChange:i,onPreview:a})=>{let o=oe();return(0,L.jsx)(ct,{role:`group`,"aria-label":`theme style`,children:pe.map(s=>(0,L.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,L.jsx)(lt,{id:`style-section-${s.id}`,children:s.label}),(0,L.jsx)(st,{children:s.styles.map(s=>{let c=ne[`${s}:${o?.mode}`]??F(o?.mode,s),{label:l,description:u}=_[s],d=n(s),f=(t??e)===s;return(0,L.jsxs)(ut,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,L.jsxs)(dt,{"aria-hidden":`true`,$preview:c,children:[(0,L.jsx)(ft,{$color:c.color.accent,$glow:!!c.game}),(0,L.jsx)(ft,{$color:c.color.good,$width:`1.4rem`}),(0,L.jsx)(ft,{$color:c.color.warn})]}),(0,L.jsxs)(pt,{children:[f&&(0,L.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,L.jsx)(mt,{$preview:c,children:u}),d&&(0,L.jsxs)(gt,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});yt.displayName=`StylePicker`;var bt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},xt=w.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,St=w.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${m}
`,Z=({label:e,landmark:t=!1,footer:n,children:r})=>I.Children.toArray(r).length===0?null:(0,L.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,L.jsx)(xt,{children:e}),(0,L.jsx)(St,{children:r}),n]}),Ct=w.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,wt=w.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,Tt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,L.jsx)(wt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),Et=E`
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
`,Dt=w.button`
  ${Et}
  cursor: pointer;
  ${e=>e.$selected&&E`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Ot=w.div`
  ${Et}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,Q=w.div`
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
`,kt=w.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,At=w.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,jt=w.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,Mt=w.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Nt=w.div`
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
`,Pt=w(Nt)`
  border-top: 0;
`,Ft=w(Nt)`
  ${e=>e.$panel&&E`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,L.jsx)(Ct,{children:(0,L.jsxs)(Ot,{$danger:r,children:[(0,L.jsx)(kt,{"aria-hidden":`true`,children:e}),(0,L.jsx)(At,{children:t}),i]})}):(0,L.jsx)(It,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),It=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=A(t,{title:t}),d=(0,I.useId)(),f=n!=null&&n!==``;return(0,L.jsxs)(Ct,{children:[(0,L.jsxs)(Dt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":f?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,L.jsx)(kt,{"aria-hidden":`true`,children:e}),(0,L.jsx)(At,{children:t}),f&&(0,L.jsx)(jt,{id:d,children:n}),(0,L.jsx)(Mt,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,L.jsx)(Ft,{$panel:s,children:a}))]})},Lt=(0,I.memo)(function(){let[e,t]=(0,I.useState)(()=>v(O(new Date)));return(0,I.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(v(O(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,L.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,L.jsxs)(z,{"aria-label":`today’s thought`,children:[(0,L.jsx)(`h2`,{children:`Thought for the day`}),(0,L.jsx)(`p`,{children:e})]})}):null}),Rt=({iCloudSync:n,achievementGestures:i,onAchievementGestureChange:s,achievementNotificationSeconds:c,onAchievementNotificationSecondsChange:l,game:u,gameHaptics:m,onReset:g,onResetByteFoundry:ee,onRestartPurge:te,onSandboxOpened:ne,layoutMode:v=`auto`,onLayoutModeChange:y,themePreference:ie=`system`,onThemePreferenceChange:ae,themeStyle:oe=se,onThemeStyleChange:b,themeEntitlements:x=null,themePreview:S=null,onThemePreviewChange:C,themesForSale:w=t,tabletSinglePage:ue=!1})=>{let T=n?.backend??null,E=de(u.state),D=!!u.sandboxActive,O=u.supporterUnlocked,A=!D,[j,pe]=(0,I.useState)(``),[N,F]=(0,I.useState)(null),[me,he]=(0,I.useState)(!1),R=Ue(),H=(0,I.useCallback)(e=>!ce(e,x,w),[x,w]),U=Ke(w&&!!b),W=H(oe)?se:oe,G=!!(S&&H(S));(0,I.useEffect)(()=>()=>C?.(null),[C]);let be=a(u.state,{kind:`googolReached`}),Ce=a(u.state,{kind:`storageUnlocked`}),Ee=u.state.prestigeMuseum??{history:[],pinnedIds:[]},K=new Set(Ee.pinnedIds??[]),q=Ee.history??[],J=q.filter(e=>K.has(e.id)),Y=O?q:q.slice(0,1),Oe=e=>{e.preventDefault();let t=u.redeemUnlockCode(j);t.ok?(pe(``),F({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):F({error:!0,text:`That code is not valid.`})},ke=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&u.renameSaveSlot(e.id,t)},Ae=e=>{E&&e.isActive||window.confirm(o(e))&&u.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},je=()=>{E||window.confirm(d())&&u.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[Me,Ne]=(0,I.useState)(0),Pe=!!k().iapAvailable,Fe=bt(u.opsSamples??[],`money`),Ie=bt(u.opsSamples??[],`prestigePoints`);return(0,L.jsx)(h,{enabled:ue,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,L.jsxs)(et,{children:[(0,L.jsx)(f,{title:`Settings`}),(0,L.jsxs)(Z,{label:`Saved Progress`,footer:!D&&(0,L.jsx)(Tt,{cloudAvailable:!1,iCloudAvailable:!!T,iCloudPending:!!(n&&n.backend===void 0)}),children:[!D&&(0,L.jsx)($,{icon:`💾`,label:`Game slots`,value:u.saveSlots?.find(e=>e.isActive)?.name,children:(0,L.jsxs)(z,{"aria-label":`game slots section`,children:[(0,L.jsx)(`h2`,{children:`Game slots`}),(0,L.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(u.saveSlots??[]).map(e=>(0,L.jsxs)(tt,{$active:e.isActive,children:[(0,L.jsxs)(nt,{children:[(0,L.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,L.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:A?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,L.jsxs)(B,{children:[!e.isActive&&(0,L.jsx)(M,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>u.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,L.jsx)(P,{children:`Play`})}),(0,L.jsx)(M,{"aria-label":`rename ${e.name}`,onClick:()=>ke(e),type:`button`,variant:`neutral`,children:(0,L.jsx)(P,{children:`Rename`})}),(0,L.jsx)(M,{"aria-label":`clear ${e.name}`,disabled:E&&e.isActive,onClick:()=>Ae(e),title:E&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,L.jsx)(P,{children:`Clear…`})})]})]},e.id))]})}),!1,T&&!D&&(0,L.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,L.jsx)(ye,{backend:T,game:u,sync:n,slotId:u.savesMeta?.activeSlotId??`0`})},u.savesMeta?.activeSlotId),!D&&(0,L.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,L.jsx)(xe,{game:u})})]}),(0,L.jsxs)(Z,{label:`Display`,children:[(0,L.jsx)($,{icon:`🎨`,inline:(0,L.jsx)(ot,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,L.jsx)(M,{"aria-label":`use ${e} theme`,"aria-pressed":ie===e,onClick:()=>ae?.(e),type:`button`,variant:ie===e?`primary`:`neutral`,children:(0,L.jsx)(P,{children:t})},e))}),label:`Theme`}),b&&(0,L.jsx)($,{icon:`✦`,label:`Style`,value:_[W]?.label??_.tens.label,children:(0,L.jsxs)(z,{"aria-label":`style settings`,children:[(0,L.jsx)(p,{as:`h2`,children:`Style`}),(0,L.jsx)(yt,{value:W,previewing:S,isLocked:H,prices:U,onChange:b,onPreview:C}),G&&(0,L.jsx)(Qe,{style:S,prices:U,onBought:b,onStop:()=>C?.(null)}),w&&!G&&x&&!x.themeBundle&&(0,L.jsx)($e,{price:U.themeBundle}),(0,L.jsxs)(ht,{children:[`Each style has a light and a dark version, picked by Theme above.`,w&&(x?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),R&&(0,L.jsx)($,{icon:`◈`,label:`App Icon`,value:R.label,onOpen:R.refresh,children:(0,L.jsx)(We,{setting:R})}),y&&(0,L.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,L.jsx)(ot,{role:`group`,"aria-label":`layout preference`,children:le.map(e=>(0,L.jsx)(M,{"aria-label":`use ${e} layout`,"aria-pressed":v===e,onClick:()=>y(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,L.jsx)(P,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,L.jsxs)(Z,{label:`Feedback`,children:[m?.supported&&(0,L.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,L.jsxs)(z,{"aria-label":`haptic feedback`,children:[(0,L.jsx)(`h2`,{children:`Haptics`}),(0,L.jsxs)(Q,{children:[(0,L.jsx)(`span`,{children:`Taps`}),(0,L.jsx)(e,{type:`button`,$on:m.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":m.taps,onClick:()=>m.change(`taps`,!m.taps)})]}),(0,L.jsxs)(Q,{children:[(0,L.jsx)(`span`,{children:`Game events`}),(0,L.jsx)(e,{type:`button`,$on:m.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":m.events,onClick:()=>m.change(`events`,!m.events)})]})]})}),r.enabled&&l&&(0,L.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${c} s`,children:(0,L.jsxs)(z,{"aria-label":`achievement notification settings`,children:[(0,L.jsx)(`h2`,{children:`Achievement notifications`}),(0,L.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,L.jsx)(ge,{seconds:c,onCommit:l}),s&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(Q,{children:[(0,L.jsx)(`span`,{children:`Swipe to dismiss`}),(0,L.jsx)(e,{type:`button`,$on:i.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":i.swipeDismiss,onClick:()=>s(`swipeDismiss`,!i.swipeDismiss)})]}),(0,L.jsxs)(Q,{children:[(0,L.jsx)(`span`,{children:`Tap to expand`}),(0,L.jsx)(e,{type:`button`,$on:i.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":i.tapExpand,onClick:()=>s(`tapExpand`,!i.tapExpand)})]})]})]})})]}),(0,L.jsxs)(Z,{label:`Game Tools`,children:[D&&(0,L.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,L.jsx)(Se,{restoreBackup:u.restoreSandboxBackup,unlocked:O})}),!D&&(0,L.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,L.jsx)(Te,{changeSandbox:u.changeSandbox,onOpened:ne,purchaseRevision:Me,slotId:u.savesMeta?.activeSlotId??`0`},u.savesMeta?.activeSlotId)}),be&&(0,L.jsx)($,{icon:`📜`,label:`System log`,value:O?`${q.length}`:`Locked`,children:(0,L.jsxs)(z,{"aria-label":`system log section`,children:[(0,L.jsx)(`h2`,{children:`System log`}),O?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),J.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(X,{children:`Pinned`}),(0,L.jsx)(rt,{"aria-label":`pinned purge entries`,children:J.map(e=>(0,L.jsxs)(it,{children:[(0,L.jsxs)(`div`,{children:[(0,L.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,L.jsx)(`div`,{children:(0,L.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,re(e.moneyBits)]})})]}),(0,L.jsx)(M,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>u.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,L.jsx)(P,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,L.jsx)(X,{children:`Recent history`}),Y.length===0?(0,L.jsx)(X,{children:`No purges recorded yet.`}):(0,L.jsx)(rt,{"aria-label":`system log history`,children:Y.map(e=>(0,L.jsxs)(it,{children:[(0,L.jsxs)(`div`,{children:[(0,L.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,L.jsx)(`div`,{children:(0,L.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,fe(e.moneyBits)]})})]}),K.has(e.id)?(0,L.jsx)(M,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>u.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,L.jsx)(P,{children:`Unpin`})}):(0,L.jsx)(M,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:K.size>=10,onClick:()=>u.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,L.jsx)(P,{children:`Pin`})})]},e.id))})]}):(0,L.jsxs)(X,{children:[`History still records in the background.`,A&&` Unlock Supporter to browse past purges and pin up to 10.`,q.length>0&&` Latest: Purge #${q[0].purgeNumber} (+${q[0].pointsAwarded} PP).`]})]})}),Ce&&(0,L.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>u.actions.recordEasterEgg?.(`taskManagerOpened`),value:O?null:`Locked`,children:(0,L.jsxs)(z,{"aria-label":`task manager section`,children:[(0,L.jsx)(`h2`,{children:`Task Manager`}),O?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,re(u.state.resources?.base??0),` · PP: `,u.state.purge?.points??0]}),(0,L.jsx)(X,{children:`Bits`}),(0,L.jsx)(at,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,L.jsx)(`path`,{d:Fe||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,L.jsx)(X,{children:`Purge Points`}),(0,L.jsx)(at,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,L.jsx)(`path`,{d:Ie||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,L.jsx)(X,{children:A?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,L.jsxs)(Z,{label:`Purchases`,landmark:!0,children:[!1,A&&(0,L.jsx)($,{icon:`💛`,label:`Supporter`,value:O?`Unlocked`:`Free`,children:(0,L.jsxs)(z,{"aria-label":`supporter pack section`,children:[(0,L.jsx)(`h2`,{children:`Supporter pack`}),(0,L.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),O?(0,L.jsxs)(V,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(X,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,L.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,L.jsxs)(_e,{onSubmit:Oe,children:[(0,L.jsx)(ve,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>pe(e.target.value),placeholder:`Enter unlock code`,value:j}),(0,L.jsx)(M,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,L.jsx)(P,{children:`Redeem code`})})]})]}),N&&(0,L.jsx)(V,{$error:N.error,children:N.text})]})}),Pe&&(0,L.jsx)(Ct,{children:(0,L.jsx)(Pt,{children:(0,L.jsx)(De,{kind:`restore`,onRestored:()=>Ne(e=>e+1)})})})]}),(0,L.jsxs)(Z,{label:`About`,children:[(0,L.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,L.jsx)(Le,{})}),(0,L.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,L.jsx)(we,{onTermsSkimmed:()=>u.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,L.jsx)(Lt,{})]}),(0,L.jsx)(Z,{children:(0,L.jsx)($,{danger:!0,icon:`⚠`,label:D?`Reset Sandbox…`:`Reset & erase…`,children:(0,L.jsxs)(z,{"aria-label":`danger zone`,children:[(0,L.jsx)(`h2`,{children:D?`Reset Sandbox`:`Reset & erase`}),(0,L.jsx)(`p`,{children:D?`Reset Sandbox progress and start from the Byte Foundry.`:(0,L.jsxs)(L.Fragment,{children:[`Erase progress in “`,u.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,L.jsxs)(M,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:E,onClick:g,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,L.jsxs)(P,{children:[`↺ `,D?`Reset Sandbox…`:`Reset current game…`]}),(0,L.jsx)(p,{id:`settings-reset-description`,children:D?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),u.state.intro?.mainGameUnlocked&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,L.jsx)(M,{"aria-label":`Restart current Purge`,disabled:E,onClick:te,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,L.jsx)(P,{children:`↺ Restart current Purge…`})})]}),(0,L.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,L.jsxs)(M,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:E,onClick:ee,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,L.jsx)(P,{children:`↺ Reformat Byte Foundry…`}),(0,L.jsx)(p,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!D&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,L.jsx)(M,{"aria-label":`Erase all game progress`,disabled:E||!1,onClick:je,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,L.jsx)(P,{children:`Erase all game progress…`})})]})]})})})]})})};export{Tt as ProgressPortabilityNote,yt as StylePicker,Rt as default};