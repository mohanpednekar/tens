import{t as e}from"./Switch-D0ZeBI1V.js";import{A as t,At as n,Er as r,F as i,Jn as a,L as o,M as s,N as c,Or as l,P as u,R as d,S as f,Si as p,Sr as m,St as h,Tr as g,_,_i as v,_t as y,a as b,ar as ee,at as te,bi as ne,bt as re,c as x,ct as S,gi as C,gt as w,h as T,ht as E,it as D,j as ie,kr as ae,l as oe,lt as O,m as k,mr as se,mt as A,ot as j,pr as ce,pt as M,s as N,st as le,ut as P,v as F,vt as ue,xi as I,xr as L,xt as de,yi as fe,yt as R,z}from"./index-BI2pOjUK.js";var B=p(I(),1),V=r(),H=v.input`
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
`,U=v.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function pe({seconds:e,onCommit:t}){let n=(0,B.useRef)(null),[r,i]=(0,B.useState)(null),a=r??e;return(0,B.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(H,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,V.jsxs)(U,{"aria-hidden":`true`,children:[(0,V.jsxs)(`span`,{children:[3,` s`]}),(0,V.jsxs)(`strong`,{children:[a,` s`]}),(0,V.jsxs)(`span`,{children:[15,` s`]})]})]})}var W=v(T)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,G=v.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,me=v.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,he=v.input`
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
`,K=v.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,q=v(G)`
  flex-wrap: nowrap;
  gap: 1rem;
  min-height: 2.75rem;
`,ge=v.section`
  display: grid;
  gap: 0.25rem;
  min-width: 0;
  p { margin: 0; overflow-wrap: anywhere; }
`,_e=v.div`
  display: grid;
  gap: 0.13rem;
  min-width: 0;
  padding-block: 0.2rem;
`,ve=v.button`
  align-items: center;
  align-self: start;
  background: transparent;
  border: 0;
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  display: grid;
  font: inherit;
  gap: 0.6rem;
  grid-template-columns: minmax(0, 1fr) auto;
  min-height: 44px;
  padding: 0.28rem 0;
  text-align: start;

  small { display: block; color: ${e=>e.theme.color.textMuted}; font-size: 0.78em; }
  [aria-hidden='true'] { color: ${e=>e.theme.color.accent}; font-size: 1.15em; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }
  &:disabled { opacity: 0.65; cursor: default; }
`,ye=v(e)`
  flex: 0 0 auto;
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
`,J=e=>Object.assign(Error(e),{code:e}),be=({backend:e,game:t,slotId:n,sync:r})=>{let[i,a]=(0,B.useState)(!1),[o,l]=(0,B.useState)(null),d=(0,B.useRef)(!1),f=(0,B.useId)(),p=(0,B.useId)(),m=!!r?.linked,h=r?.status,[g,_]=(0,B.useState)(null);(0,B.useEffect)(()=>{if(!m)return;let t=!0,r=te(n)?.base.accountToken;return r&&e.inspect({slotId:n}).then(e=>{if(!t)return;let i=e?.accountToken===r&&Date.parse(e.savedAt);_(Number.isFinite(i)&&i>0?{slotId:n,date:i}:null)},()=>{t&&_(null)}),()=>{t=!1}},[e,m,n,h]);let v=async()=>{if(!r||d.current||r.busy)return;if(l(null),m){r.stop()||l({error:!0,message:s(`storage_error`)});return}let i=r.reserveManual();if(i){d.current=!0,a(!0);try{let i=t.prepareCloudUpload(),a=t.prepareICloudRestore();if(!i||!a)throw J(`save_changed`);let o=await e.inspect({slotId:n}),u={slotId:n,accountToken:o.accountToken,...j(o)};if(!o.accountToken)throw J(`no_account`);if(o.version&&(u.version=o.version),o.schemaVersion>3)throw J(`incompatible_backup`);if((await e.foreground?.({...u,active:!0}))?.otherActive){l({error:!1,message:`Close TENS on your other device, then turn Sync on again here.`});return}let d=i();if(d==null)throw J(`save_changed`);let f=o.version;if(f){let{payload:r}=await e.restore(u);if(d=i(),d==null)throw J(`save_changed`);let s=z(d),l=z(r);if(!s.ok||!l.ok)throw J(`invalid_backup`);let p=c(d,r,3);if(D(o)>0&&p!==`same`){if(!window.confirm(`A reconciled iCloud save already exists for this slot. Use it and replace this device’s current progress? Your timed snapshots will be kept.`))return;let s=await e.inspect({slotId:n});if(s?.accountToken!==o.accountToken||s.version!==f||D(s)!==D(o)||i()==null||!a(r).ok)throw J(`save_changed`);d=t.exportSaveJson()}else if(p!==`same`){if(!(await e.protectConflict({...u,payload:d,schemaVersion:3}))?.protected||i()==null)throw J(`save_changed`);if((p===`conflict`?le(s.state,l.state):p)===`cloud_ahead`){if(!a(r).ok)throw J(`save_changed`);d=t.exportSaveJson()}else f=(await e.backup({...u,payload:d,schemaVersion:3}))?.version}}else f=(await e.backup({...u,payload:d,schemaVersion:3}))?.version;if(!f||!d)throw J(`invalid_backup`);let p=await r.completeManual({...u,pair:!0,version:f,payload:d});p!==`linked`&&l({error:!0,message:s(p)})}catch(e){l({error:!0,message:u(e?.code)})}finally{i(),d.current=!1,a(!1)}}},y=o?.message??(i||r?.busy?`Checking iCloud…`:m?s(r.status):`Keeps progress in sync on Apple devices using the same account.`);return(0,V.jsxs)(ge,{"aria-label":`iCloud Sync section`,children:[(0,V.jsxs)(q,{children:[(0,V.jsxs)(_e,{children:[(0,V.jsx)(`span`,{id:f,children:`iCloud Sync`}),(0,V.jsx)(K,{id:p,$error:o?.error,role:`status`,children:y})]}),(0,V.jsx)(ye,{role:`switch`,"aria-labelledby":f,"aria-describedby":p,"aria-checked":m,"aria-disabled":i||r?.busy||!r||void 0,$on:m,onClick:v})]}),m&&(0,V.jsxs)(ve,{type:`button`,"aria-label":`Snapshots`,disabled:i||r.busy,onClick:()=>{try{S(n)}catch{l({error:!0,message:s(`storage_error`)})}},children:[(0,V.jsxs)(`span`,{children:[`Snapshots`,g?.slotId===n&&(0,V.jsxs)(`small`,{children:[`Latest snapshot: `,new Date(g.date).toLocaleString()]})]}),(0,V.jsx)(`span`,{"aria-hidden":`true`,children:`›`})]})]})},Y=v.textarea`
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
`,xe={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Se=({game:e})=>{let[t,n]=(0,B.useState)(``),[r,i]=(0,B.useState)(null);return(0,V.jsxs)(W,{"aria-label":`back up progress section`,children:[(0,V.jsx)(`h2`,{children:`Back up progress`}),(0,V.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,V.jsxs)(G,{children:[(0,V.jsx)(L,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,V.jsx)(m,{children:`Copy backup`})}),(0,V.jsx)(L,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,V.jsx)(m,{children:`Download file`})})]}),t&&(0,V.jsx)(Y,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,V.jsx)(K,{$error:r.error,role:`status`,children:r.text})]})},Ce=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,B.useState)(``),[i,a]=(0,B.useState)(null),[o,s]=(0,B.useState)(!1),c=(0,B.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:xe[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,V.jsxs)(W,{"aria-label":`sandbox tools section`,children:[(0,V.jsx)(`h2`,{children:`Restore backup`}),(0,V.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(Y,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,V.jsxs)(G,{children:[(0,V.jsx)(L,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,V.jsx)(m,{children:`Choose file…`})}),(0,V.jsx)(L,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,V.jsx)(m,{children:`Restore backup`})}),(0,V.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,V.jsx)(K,{$error:i.error,role:`status`,children:i.text})]}):(0,V.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},we=v.div`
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
`,Te=({onTermsSkimmed:e,service:t=O()})=>{let[n,r]=(0,B.useState)(!1),[i,a]=(0,B.useState)(!1),[o,s]=(0,B.useState)(!1);(0,B.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let c=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},l=(0,B.useRef)(null),u=(0,B.useRef)(!1),d=(0,B.useRef)(e);return d.current=e,(0,B.useEffect)(()=>{let e=()=>{l.current!==null&&(document.visibilityState===`hidden`?u.current=!0:(u.current&&Date.now()-l.current<=3e3&&d.current?.(),l.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,V.jsxs)(W,{"aria-label":`legal section`,children:[(0,V.jsx)(`h2`,{children:`Legal`}),(0,V.jsxs)(we,{children:[(0,V.jsx)(`a`,{href:A,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,V.jsx)(`a`,{href:w,onClick:()=>{l.current=Date.now(),u.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,V.jsx)(L,{disabled:i,onClick:c,type:`button`,variant:`neutral`,children:(0,V.jsx)(m,{children:`Ad privacy options`})}),o&&(0,V.jsx)(K,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Ee=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[a,o]=(0,B.useState)(!1),[s,c]=(0,B.useState)(!0),[l,u]=(0,B.useState)(!1),[d,f]=(0,B.useState)(!1),[p,h]=(0,B.useState)(``),[g,_]=(0,B.useState)(!1);(0,B.useEffect)(()=>{let e=!0;return u(!1),h(``),Promise.all([i(n),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&h(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let v=async n=>{_(!1),f(!0),h(``);try{let r=await e(n);r.ok?t?.():r.reason===`sandbox_exists`?o(!0):h(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)}catch{h(`Could not open Sandbox.`)}finally{f(!1)}};return(0,V.jsxs)(W,{"aria-label":`sandbox section`,children:[(0,V.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,V.jsxs)(G,{children:[a&&(0,V.jsx)(L,{disabled:d,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,V.jsx)(m,{children:`Resume Sandbox`})}),(0,V.jsx)(L,{disabled:d,onClick:()=>a?_(!0):v(`fork`),type:`button`,variant:a?`neutral`:`primary`,children:(0,V.jsx)(m,{children:a?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,l&&!1,(0,V.jsx)(K,{$error:!!p,role:`status`,hidden:l&&!p,children:p||!l&&`Checking Sandbox…`}),(0,V.jsx)(k,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>_(!1),onConfirm:()=>v(`replace`),open:g,title:`Replace Sandbox?`,children:(0,V.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},De=v(L)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,Oe=v.span`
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
`,ke=({kind:e,price:t,service:n=O(),onRestored:r})=>{let[i,a]=(0,B.useState)(!1),[o,s]=(0,B.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(G,{children:(0,V.jsx)(L,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,V.jsx)(m,{children:i?`Restoring…`:u})})}),o&&(0,V.jsx)(K,{$error:o.error,role:`status`,children:o.text})]}):(0,V.jsxs)(`div`,{children:[(0,V.jsx)(De,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,V.jsxs)(Oe,{children:[u,t&&(0,V.jsx)(`small`,{children:t})]})}),o&&(0,V.jsx)(K,{$error:o.error,role:`status`,children:o.text})]})},Ae=ne(),je=`https://www.mohanpednekar.com/projects/tens/`,Me=`${je}just-one-more-upgrade.mp4`,Ne=v.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,Pe=v.span`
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
`,Fe=v.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,Ie=v.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Le=v.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Re=v.div`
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
`,ze=v.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,Be=v.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Ve=v.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,He=({service:e=O(),version:t=P})=>{let[r,i]=(0,B.useState)([]),[a,o]=(0,B.useState)(!1),[s,c]=(0,B.useState)(!1),[l,u]=(0,B.useState)(!1),d=(0,B.useId)(),f=(0,B.useRef)(null);return(0,B.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,r=()=>{let r=++n;e.getSupportOffers().then(e=>{t&&r===n&&i(e)}).catch(()=>{})},a=e.subscribeEntitlements(r);return r(),()=>{t=!1,a()}},[e]),(0,V.jsxs)(W,{"aria-label":`about section`,children:[(0,V.jsx)(`h2`,{children:`About`}),(0,V.jsxs)(Ne,{children:[(0,V.jsx)(Pe,{"aria-hidden":`true`,children:`10`}),(0,V.jsxs)(`div`,{children:[(0,V.jsx)(Fe,{children:`TENS`}),(0,V.jsx)(Ie,{children:`The Exponential Number Sequence`}),(0,V.jsxs)(Ie,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,V.jsxs)(Le,{children:[(0,V.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,V.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,V.jsxs)(Re,{children:[(0,V.jsx)(`button`,{type:`button`,onClick:()=>o(!0),children:`What’s new`}),(0,V.jsx)(`a`,{href:je,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,V.jsx)(`a`,{href:`${E}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),n.getPlatform()===`ios`&&(0,V.jsx)(`button`,{type:`button`,"aria-expanded":s,"aria-controls":d,onClick:()=>{s?c(!1):((0,Ae.flushSync)(()=>{u(!1),c(!0)}),f.current?.play()?.catch(()=>{}))},children:s?`Close trailer`:`Watch trailer`})]}),(0,V.jsxs)(`div`,{id:d,hidden:!s,children:[s&&(0,V.jsx)(ze,{ref:f,"aria-label":`TENS trailer`,src:Me,controls:!0,playsInline:!0,preload:`none`,hidden:l,onError:()=>u(!0)}),s&&l&&(0,V.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),r.length>0&&(0,V.jsxs)(Be,{"aria-label":`Support TENS`,role:`group`,children:[(0,V.jsx)(`h3`,{children:`Support TENS`}),(0,V.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,V.jsx)(Ve,{children:r.map(({key:t,price:n})=>(0,V.jsx)(ke,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),a&&(0,V.jsx)(b,{version:t,initialView:`full`,onClose:()=>o(!1)})]})},Ue=()=>null,We=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAIAAABt+uBvAAAJhElEQVR42u2ca4xdVRXH11p7n3Pue+68oQ9aBkppofJq5TFGawEbAiYKihAgpNFYo4JvI4lf4It8UBGCIUYUTTCIUYKh8hIwjaWWKiJQeda+oI/pvDr3ce557L2XH86dOw8obe/QSzvsNfNh7s65M+f8zjr/tdZ/Ty7m8u1g4+BBFoEFZAFZQBaQBWQBWUAWkA0LyAKygCwgC8gCsoAsIBsWkAVkAVlAFpAFZAFZQDYsIAvIAjqqIWfFVeCknxkAEBEQgZMv/rADYtYTqEgQkooDrSJAlNIT0jVGf6gBSSeNiMAACHHk14KxYndfsXOBMWpk4M1KaV8qXWQ2Hz5AiEYrL1W4+qZHM/lOIWDg7df+fO81q6+7e+nyz6eynQBQLe3Z+OiP/73+566Xb46RcL308QuI2ThO6sLVtxQ6ulPZPLPsW3rZ8lVXSiejYjDKpLKFJctXD7z1+r5dzztuho9cj2ZDFVMqVIoD3xTa5y86q3/Hq69v2bSu5h+QDkVBrJRZvuobJCQ3pdazQYMQEREBtOvRi88+9JffrAlqpfmn9l/7rSeEzKgYO3pPy7XN8cuDQjpHiomO1QsmRALEI7gSEmEQbVh3m1JBrtC7b+fzQ3u3Oi6yYcfNuKk8s57aELQug3D8HiIDT6vAhy+NCRRjlFZxUrmRhBAOomDWh7jzDELi8L49lQO7HTdrjEIiFfuASRuUnF7rqxgiAhqjVBRqHTEzCTm1gUPHzRxGIiARhUFZq8hLF7KFHsfLMZsoKPnloTiqOl7WcTLGqIPzAQIwOmy0PMxmhi3ijAEhGh3rOEznurrmnNE9Z+kJJ51b7OoDIAAEYCSMw9qTD94UVkdIHPThRyQ2ulYdm3fqRWdecN28U/pzbfMcN8tsorA0Nrxt+ytPbdl0/8jAG6lMe9PtTKsBIZKKg46eRZd84SftPYvzxbluChDBmEk5L6DmwzN/+m5w8DuJSFrHiLj6urvPW7nWcVHFYDQYA4jgeN2F9u6FS85fcfHX1j986/N/u9tLt7WYUdMZhEZFubY5p52zKvRBa/bLMbMhkvWnnZkEhn75PbUD2WhEuHLtH5esuKRaMnGU6CgLIZlBR0ojco0dr/jpNXdk2+asf/iWVKadp48ODHXt43db53est6aKIWod1SqRUlpITGfdXFtKuhJQIE18v2fdoTAorbrqp0tWXFIejRAJUUopUhkZhzWj43RWIgkS0miulOKVn/nesgtuDKojRFOVDkW9TKB4t3Watt4qDWIWws0WXL8C1bHB0cGte7b/8+Sll/bOXxJHBg9VUBFFWCstPP3i8z75xWpJCekys5AQVEef/u333966AYVcuuLaj11+izGASAAijnjlZ3+0/ZUno6CEk6qBimtxFBgCFQdTG8ggjoI4YmbdtGA3DciQdEsH3nrk19/ct+s/B4a21aqjNb9y7c3r5p68JA75kJULEZj1eatuFhKiMDmchaDHf/f1lzY9kM0WmM0zD/3Q9fL9l99cq2oiEYeqo7fnzAuu/8fjt2dy3cYoIhFH1d/f+SkkQgCtVaOESZl67P4vS+kyAwD75f1Cuk3ol2w2e1g43tjwjs1P3SWkK6TnuBk2WtRP6NDtQRzX2nsWLVi8KgqASDAbx6W9O1/d+tIj+bYuYEakTAZefPbec1euFcJlZiTUihefc9W/nrmrYXEwc2l0VyIyiEjCafyN6tjehgIK6TTRJc5Mg5hJOJlcl+vlSEhmY4w6zEYekVRUO3HhR7OFjNEaAJmNdGDvjufiqIqAyW8j4ZZGdo0M/E86yMyIpGLsnrus2NWn4gCxfvJSetLxpOMJ6U4ZxKWbrEvHa47OjEcNZmNUUy0ZMpueeWcRweTme3T/1smIkSgOq2ND20kAMwOgMSaV9Tp6Fyd+2ES7Ph7T2/h3Wz8uZjFGpGLnwmQOGEcG1dIAIjWqMgIao/3y/kShkjsiBLR1LjRGYbNJcRwAYmYSTjrXxTyOB4ANRGEFEKeNc2FYnvb2TL67Zaf6gWUQkZBOmrmRQMgMWkfvzAutomkrjpuZ9YCSB6iRPUfco856QMisdRwiQF3gmRFBCOedY4FoVO6JzjCY7YAQjVaBP4I0MUQhgeNmmXlqeqDr5ae9u1YdnuWAEhepNLKrUZ4AGBEy+W5m03joGJiI0vmuRrFDQGOgNLILUTDwbNYgRBzcvWVSmQcAKHb1TX7JbKSTaetYYDQkJgGSCGt6ZOANId33xQ876pZrY7BGEhNex1SrmEgS1TcVEvOU2QiZ2rNjc1CNiZxxYwhOOGm5dFKTrKIoVzyxo3eRUoDJJo+LA2+9Obr/TemkWmMMzSiDmI1fGfIrg35l0K8MBUFNq2jqRjnXqiN+5UBygF8eVHE4fqmZ4b3/3b19s+sxG41IcWjm9J01t++iSmkw8Un8avn0c6/OFjJaaQBkY6SLW19eF9bGpjkex2IGsTFuOr/swhuJJAADkoqDtq6TtaqXYWYg6Z7z8a+EtbFkHBWSdr6+YWjPlmSzWBv1wvp7Tjmzn4ExOZ7EZTfcs+6+NYN7tiDS2f3X91/xgygwhMTMQmJ1zH95432JIdsiKWjuoykQUcVhsbtv7W0vOZPUIArBqEkyguCl6l2LMZDOwkO/+Pbmv96RzXcboxApCiuf++ojS1dcWhmLk00rx0WtYGjva9JJdZ6w0GjQGhBB6yhfdJ984NYN627N5Lrew8A/hjSIWVdLJcdN8XhHjCTq/0dQd43Yr+jkpTHaaKHiYLJOCeE8dv+XOnqe6l2wyC8pJIpDRqLe+aczQxyZZC4BhkLRfeHvD2964vZ0tr1ldGYKCJFSmYJziHpStzuNgVQWhHAbrSCzEU7KLw8+8LPLrljzq1M/8gmtQMVgNEeBBgRCQRIdF4yBjY//8uk/fEdIr8XVVs6ADmoV7d72nHQOyyRjY7w0Vcv765pVX9SOl62W9z145xVnnH/Nsgtv6Jl3dipTICGBQSvwS/vf3rbxhfW/3PbKE14qj0jckuo+Uw2auGqtDvN8MdneI9EwuiZnIjOHtQNCem2dJxXa57vpIrMOqsNjwzvLo7sB0Uu3sTEA3OIMwpl+ftCRzo0Hv/9EgpmVCo2KkiKFJBI/N7kVH0hDO+Nu4v1L+GTXWEoXpAfjm2sM/EGheZ8AHQUvDYBb/iQdi37Q8REWkAVkAVlAFpAFZAFZQBaQDQvIArKALCALyAKygCwgGxaQBWQBWUAWkAVkAVlANiwgC8gCOrrxf/9Owjm/u31AAAAAAElFTkSuQmCC`}],Ge=e=>We.find(t=>t.id===e)?.name??`Custom`,Ke=v.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,qe=v(L)`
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
`;function Je(){let[e]=(0,B.useState)(Ue),[t,n]=(0,B.useState)(null),[r,i]=(0,B.useState)(!1),[a,o]=(0,B.useState)(``),s=(0,B.useRef)(0),c=(0,B.useRef)(!1),l=(0,B.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,B.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:Ge(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function Ye({setting:e}){return(0,V.jsxs)(W,{"aria-label":`App icon choices`,children:[(0,V.jsx)(`h2`,{children:`App Icon`}),(0,V.jsx)(Ke,{role:`group`,"aria-label":`Home Screen icon`,children:We.map(({id:t,name:n,detail:r,image:i})=>(0,V.jsxs)(qe,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,V.jsx)(`img`,{alt:``,src:i}),(0,V.jsx)(`span`,{children:n}),t==="default"&&(0,V.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,V.jsx)(K,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,V.jsx)(K,{role:`alert`,children:e.error})]})}var Xe=Object.freeze([...M.map(y),`themeBundle`]),Ze=(e,t=O())=>{let[n,r]=(0,B.useState)({});return(0,B.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Xe)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},Qe=v.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,$e=`The store could not complete that. Please try again.`,et=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,tt=e=>e?`All themes · ${e}`:`All themes`,nt=(e,t)=>{let[n,r]=(0,B.useState)(!1),[i,a]=(0,B.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:$e})}catch{a({error:!0,text:$e})}finally{r(!1)}}}},rt=({style:e,prices:t={},onBought:n,onStop:r,service:i=O()})=>{let{busy:a,status:o,setStatus:s,run:c}=nt(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:l}=R[e],u=t[y(e)];return(0,B.useEffect)(()=>{s(null)},[e,s]),(0,V.jsxs)(Qe,{"aria-label":`theme shop`,children:[(0,V.jsxs)(K,{children:[`Previewing `,l,`. Buy it to keep it, or get every style with All themes.`]}),(0,V.jsxs)(G,{children:[(0,V.jsx)(L,{"aria-label":`buy ${l} style`,disabled:a,onClick:()=>c(()=>i.purchase(y(e))),type:`button`,variant:`primary`,children:(0,V.jsx)(m,{children:u?`Buy ${l} · ${u}`:`Buy ${l}`})}),(0,V.jsx)(L,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,V.jsx)(m,{children:tt(t.themeBundle)})})]}),(0,V.jsxs)(G,{children:[(0,V.jsx)(L,{"aria-label":`restore purchases`,disabled:a,onClick:()=>c(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,V.jsx)(m,{children:`Restore purchases`})}),(0,V.jsx)(L,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,V.jsx)(m,{children:`Stop preview`})})]}),(0,V.jsx)(K,{children:et}),o&&(0,V.jsx)(K,{$error:o.error,role:`status`,children:o.text})]})},it=({price:e,service:t=O()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,B.useState)(!1),{busy:a,status:o,run:s}=nt(()=>i(!0),n);return r?(0,V.jsx)(K,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,V.jsxs)(Qe,{"aria-label":`all themes`,children:[(0,V.jsx)(G,{children:(0,V.jsx)(L,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,V.jsx)(m,{children:tt(e)})})}),(0,V.jsx)(K,{children:et}),o&&(0,V.jsx)(K,{$error:o.error,role:`status`,children:o.text})]})},at=v.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,ot=v(G)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,st=v.div`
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
`,ct=v.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,lt=v.li`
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
`,ut=v.svg`
  display: block;
  height: 64px;
  width: 100%;
`,X=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,dt=v.div`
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
`,ft=v.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,pt=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,mt=v.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,ht=v.button`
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
`,gt=v.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,_t=v.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,vt=v.span`
  font-size: 0.85rem;
  font-weight: 600;
`,yt=v.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,bt=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,xt=v.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,St=Object.freeze({}),Ct=()=>!1,wt=(0,B.memo)(({value:e,previewing:t=null,isLocked:n=Ct,prices:r=St,onChange:i,onPreview:a})=>{let o=fe();return(0,V.jsx)(pt,{role:`group`,"aria-label":`theme style`,children:re.map(s=>(0,V.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,V.jsx)(mt,{id:`style-section-${s.id}`,children:s.label}),(0,V.jsx)(ft,{children:s.styles.map(s=>{let c=h[`${s}:${o?.mode}`]??de(o?.mode,s),{label:l,description:u}=R[s],d=n(s),f=(t??e)===s;return(0,V.jsxs)(ht,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,V.jsxs)(gt,{"aria-hidden":`true`,$preview:c,children:[(0,V.jsx)(_t,{$color:c.color.accent,$glow:!!c.game}),(0,V.jsx)(_t,{$color:c.color.good,$width:`1.4rem`}),(0,V.jsx)(_t,{$color:c.color.warn})]}),(0,V.jsxs)(vt,{children:[f&&(0,V.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,V.jsx)(yt,{$preview:c,children:u}),d&&(0,V.jsxs)(xt,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});wt.displayName=`StylePicker`;var Tt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},Et=v.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Dt=v.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${l}
`,Z=({label:e,landmark:t=!1,footer:n,children:r})=>B.Children.toArray(r).length===0?null:(0,V.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,V.jsx)(Et,{children:e}),(0,V.jsx)(Dt,{children:r}),n]}),Ot=v.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,kt=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,At=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,V.jsx)(kt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),jt=C`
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
`,Mt=v.button`
  ${jt}
  cursor: pointer;
  ${e=>e.$selected&&C`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Nt=v.div`
  ${jt}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,Q=v.div`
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
`,Pt=v.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Ft=v.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,It=v.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,Lt=v.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Rt=v.div`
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
`,zt=v(Rt)`
  border-top: 0;
`,Bt=v(Rt)`
  ${e=>e.$panel&&C`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,V.jsx)(Ot,{children:(0,V.jsxs)(Nt,{$danger:r,children:[(0,V.jsx)(Pt,{"aria-hidden":`true`,children:e}),(0,V.jsx)(Ft,{children:t}),i]})}):(0,V.jsx)(Vt,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Vt=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=F(t,{title:t}),d=(0,B.useId)(),f=n!=null&&n!==``;return(0,V.jsxs)(Ot,{children:[(0,V.jsxs)(Mt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":f?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,V.jsx)(Pt,{"aria-hidden":`true`,children:e}),(0,V.jsx)(Ft,{children:t}),f&&(0,V.jsx)(It,{id:d,children:n}),(0,V.jsx)(Lt,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,V.jsx)(Bt,{$panel:s,children:a}))]})},Ht=(0,B.memo)(function(){let[e,t]=(0,B.useState)(()=>x(N(new Date)));return(0,B.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(x(N(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,V.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,V.jsxs)(W,{"aria-label":`today’s thought`,children:[(0,V.jsx)(`h2`,{children:`Thought for the day`}),(0,V.jsx)(`p`,{children:e})]})}):null}),Ut=({iCloudSync:n,achievementGestures:r,onAchievementGestureChange:i,achievementNotificationSeconds:s,onAchievementNotificationSecondsChange:c,game:l,gameHaptics:u,onReset:p,onResetByteFoundry:h,onRestartPurge:v,onSandboxOpened:y,navSide:b=`left`,onNavSideChange:te,themePreference:ne=`system`,onThemePreferenceChange:re,themeStyle:x=ue,onThemeStyleChange:S,themeEntitlements:C=null,themePreview:w=null,onThemePreviewChange:T,themesForSale:E=t,tabletSinglePage:D=!1})=>{let k=n?.backend??null,A=ee(l.state),j=!!l.sandboxActive,M=l.supporterUnlocked,N=!j,[le,P]=(0,B.useState)(``),[F,I]=(0,B.useState)(null),[de,fe]=(0,B.useState)(!1),z=Je(),H=(0,B.useCallback)(e=>!ie(e,C,E),[C,E]),U=Ze(E&&!!S),q=H(x)?ue:x,ge=!!(w&&H(w));(0,B.useEffect)(()=>()=>T?.(null),[T]);let _e=a(l.state,{kind:`googolReached`}),ve=a(l.state,{kind:`storageUnlocked`}),ye=l.state.prestigeMuseum??{history:[],pinnedIds:[]},J=new Set(ye.pinnedIds??[]),Y=ye.history??[],xe=Y.filter(e=>J.has(e.id)),we=M?Y:Y.slice(0,1),De=e=>{e.preventDefault();let t=l.redeemUnlockCode(le);t.ok?(P(``),I({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):I({error:!0,text:`That code is not valid.`})},Oe=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&l.renameSaveSlot(e.id,t)},Ae=e=>{A&&e.isActive||window.confirm(o(e))&&l.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},je=()=>{A||window.confirm(d())&&l.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[Me,Ne]=(0,B.useState)(0),Pe=!!O().iapAvailable,Fe=Tt(l.opsSamples??[],`money`),Ie=Tt(l.opsSamples??[],`prestigePoints`);return(0,V.jsx)(_,{enabled:D,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,V.jsxs)(at,{children:[(0,V.jsx)(f,{title:`Settings`}),(0,V.jsxs)(Z,{label:`Saved Progress`,footer:!j&&(0,V.jsx)(At,{cloudAvailable:!1,iCloudAvailable:!!k,iCloudPending:!!(n&&n.backend===void 0)}),children:[!j&&(0,V.jsx)($,{icon:`💾`,label:`Game slots`,value:l.saveSlots?.find(e=>e.isActive)?.name,children:(0,V.jsxs)(W,{"aria-label":`game slots section`,children:[(0,V.jsx)(`h2`,{children:`Game slots`}),(0,V.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(l.saveSlots??[]).map(e=>(0,V.jsxs)(ot,{$active:e.isActive,children:[(0,V.jsxs)(st,{children:[(0,V.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,V.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:N?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,V.jsxs)(G,{children:[!e.isActive&&(0,V.jsx)(L,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>l.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,V.jsx)(m,{children:`Play`})}),(0,V.jsx)(L,{"aria-label":`rename ${e.name}`,onClick:()=>Oe(e),type:`button`,variant:`neutral`,children:(0,V.jsx)(m,{children:`Rename`})}),(0,V.jsx)(L,{"aria-label":`clear ${e.name}`,disabled:A&&e.isActive,onClick:()=>Ae(e),title:A&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,V.jsx)(m,{children:`Clear…`})})]})]},e.id))]})}),!1,k&&!j&&(0,V.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,V.jsx)(be,{backend:k,game:l,sync:n,slotId:l.savesMeta?.activeSlotId??`0`})},l.savesMeta?.activeSlotId),!j&&(0,V.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,V.jsx)(Se,{game:l})})]}),(0,V.jsxs)(Z,{label:`Display`,children:[(0,V.jsx)($,{icon:`🎨`,inline:(0,V.jsx)(dt,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,V.jsx)(L,{"aria-label":`use ${e} theme`,"aria-pressed":ne===e,onClick:()=>re?.(e),type:`button`,variant:ne===e?`primary`:`neutral`,children:(0,V.jsx)(m,{children:t})},e))}),label:`Theme`}),S&&(0,V.jsx)($,{icon:`✦`,label:`Style`,value:R[q]?.label??R.tens.label,children:(0,V.jsxs)(W,{"aria-label":`style settings`,children:[(0,V.jsx)(g,{as:`h2`,children:`Style`}),(0,V.jsx)(wt,{value:q,previewing:w,isLocked:H,prices:U,onChange:S,onPreview:T}),ge&&(0,V.jsx)(rt,{style:w,prices:U,onBought:S,onStop:()=>T?.(null)}),E&&!ge&&C&&!C.themeBundle&&(0,V.jsx)(it,{price:U.themeBundle}),(0,V.jsxs)(bt,{children:[`Each style has a light and a dark version, picked by Theme above.`,E&&(C?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),z&&(0,V.jsx)($,{icon:`◈`,label:`App Icon`,value:z.label,onOpen:z.refresh,children:(0,V.jsx)(Ye,{setting:z})}),te&&(0,V.jsx)($,{icon:`◫`,label:`Navigation side`,inline:(0,V.jsx)(dt,{role:`group`,"aria-label":`navigation side`,children:oe.map(e=>(0,V.jsx)(L,{"aria-label":`Navigation on the ${e}`,"aria-pressed":b===e,onClick:()=>te(e),type:`button`,variant:b===e?`primary`:`neutral`,children:(0,V.jsx)(m,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,V.jsxs)(Z,{label:`Feedback`,children:[u?.supported&&(0,V.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,V.jsxs)(W,{"aria-label":`haptic feedback`,children:[(0,V.jsx)(`h2`,{children:`Haptics`}),(0,V.jsxs)(Q,{children:[(0,V.jsx)(`span`,{children:`Taps`}),(0,V.jsx)(e,{type:`button`,$on:u.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":u.taps,onClick:()=>u.change(`taps`,!u.taps)})]}),(0,V.jsxs)(Q,{children:[(0,V.jsx)(`span`,{children:`Game events`}),(0,V.jsx)(e,{type:`button`,$on:u.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":u.events,onClick:()=>u.change(`events`,!u.events)})]})]})}),ae.enabled&&c&&(0,V.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${s} s`,children:(0,V.jsxs)(W,{"aria-label":`achievement notification settings`,children:[(0,V.jsx)(`h2`,{children:`Achievement notifications`}),(0,V.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,V.jsx)(pe,{seconds:s,onCommit:c}),i&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(Q,{children:[(0,V.jsx)(`span`,{children:`Swipe to dismiss`}),(0,V.jsx)(e,{type:`button`,$on:r.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":r.swipeDismiss,onClick:()=>i(`swipeDismiss`,!r.swipeDismiss)})]}),(0,V.jsxs)(Q,{children:[(0,V.jsx)(`span`,{children:`Tap to expand`}),(0,V.jsx)(e,{type:`button`,$on:r.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":r.tapExpand,onClick:()=>i(`tapExpand`,!r.tapExpand)})]})]})]})})]}),(0,V.jsxs)(Z,{label:`Game Tools`,children:[j&&(0,V.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,V.jsx)(Ce,{restoreBackup:l.restoreSandboxBackup,unlocked:M})}),!j&&(0,V.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,V.jsx)(Ee,{changeSandbox:l.changeSandbox,onOpened:y,purchaseRevision:Me,slotId:l.savesMeta?.activeSlotId??`0`},l.savesMeta?.activeSlotId)}),_e&&(0,V.jsx)($,{icon:`📜`,label:`System log`,value:M?`${Y.length}`:`Locked`,children:(0,V.jsxs)(W,{"aria-label":`system log section`,children:[(0,V.jsx)(`h2`,{children:`System log`}),M?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),xe.length>0&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(X,{children:`Pinned`}),(0,V.jsx)(ct,{"aria-label":`pinned purge entries`,children:xe.map(e=>(0,V.jsxs)(lt,{children:[(0,V.jsxs)(`div`,{children:[(0,V.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,V.jsx)(`div`,{children:(0,V.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,se(e.moneyBits)]})})]}),(0,V.jsx)(L,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>l.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,V.jsx)(m,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,V.jsx)(X,{children:`Recent history`}),we.length===0?(0,V.jsx)(X,{children:`No purges recorded yet.`}):(0,V.jsx)(ct,{"aria-label":`system log history`,children:we.map(e=>(0,V.jsxs)(lt,{children:[(0,V.jsxs)(`div`,{children:[(0,V.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,V.jsx)(`div`,{children:(0,V.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ce(e.moneyBits)]})})]}),J.has(e.id)?(0,V.jsx)(L,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>l.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,V.jsx)(m,{children:`Unpin`})}):(0,V.jsx)(L,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:J.size>=10,onClick:()=>l.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,V.jsx)(m,{children:`Pin`})})]},e.id))})]}):(0,V.jsxs)(X,{children:[`History still records in the background.`,N&&` Unlock Supporter to browse past purges and pin up to 10.`,Y.length>0&&` Latest: Purge #${Y[0].purgeNumber} (+${Y[0].pointsAwarded} PP).`]})]})}),ve&&(0,V.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>l.actions.recordEasterEgg?.(`taskManagerOpened`),value:M?null:`Locked`,children:(0,V.jsxs)(W,{"aria-label":`task manager section`,children:[(0,V.jsx)(`h2`,{children:`Task Manager`}),M?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,se(l.state.resources?.base??0),` · PP: `,l.state.purge?.points??0]}),(0,V.jsx)(X,{children:`Bits`}),(0,V.jsx)(ut,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,V.jsx)(`path`,{d:Fe||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,V.jsx)(X,{children:`Purge Points`}),(0,V.jsx)(ut,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,V.jsx)(`path`,{d:Ie||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,V.jsx)(X,{children:N?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,V.jsxs)(Z,{label:`Purchases`,landmark:!0,children:[!1,N&&(0,V.jsx)($,{icon:`💛`,label:`Supporter`,value:M?`Unlocked`:`Free`,children:(0,V.jsxs)(W,{"aria-label":`supporter pack section`,children:[(0,V.jsx)(`h2`,{children:`Supporter pack`}),(0,V.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),M?(0,V.jsxs)(K,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(X,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,V.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,V.jsxs)(me,{onSubmit:De,children:[(0,V.jsx)(he,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>P(e.target.value),placeholder:`Enter unlock code`,value:le}),(0,V.jsx)(L,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,V.jsx)(m,{children:`Redeem code`})})]})]}),F&&(0,V.jsx)(K,{$error:F.error,children:F.text})]})}),Pe&&(0,V.jsx)(Ot,{children:(0,V.jsx)(zt,{children:(0,V.jsx)(ke,{kind:`restore`,onRestored:()=>Ne(e=>e+1)})})})]}),(0,V.jsxs)(Z,{label:`About`,children:[(0,V.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,V.jsx)(He,{})}),(0,V.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,V.jsx)(Te,{onTermsSkimmed:()=>l.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,V.jsx)(Ht,{})]}),(0,V.jsx)(Z,{children:(0,V.jsx)($,{danger:!0,icon:`⚠`,label:j?`Reset Sandbox…`:`Reset & erase…`,children:(0,V.jsxs)(W,{"aria-label":`danger zone`,children:[(0,V.jsx)(`h2`,{children:j?`Reset Sandbox`:`Reset & erase`}),(0,V.jsx)(`p`,{children:j?`Reset Sandbox progress and start from the Byte Foundry.`:(0,V.jsxs)(V.Fragment,{children:[`Erase progress in “`,l.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,V.jsxs)(L,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:A,onClick:p,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,V.jsxs)(m,{children:[`↺ `,j?`Reset Sandbox…`:`Reset current game…`]}),(0,V.jsx)(g,{id:`settings-reset-description`,children:j?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),l.state.intro?.mainGameUnlocked&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,V.jsx)(L,{"aria-label":`Restart current Purge`,disabled:A,onClick:v,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,V.jsx)(m,{children:`↺ Restart current Purge…`})})]}),(0,V.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,V.jsxs)(L,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:A,onClick:h,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,V.jsx)(m,{children:`↺ Reformat Byte Foundry…`}),(0,V.jsx)(g,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!j&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,V.jsx)(L,{"aria-label":`Erase all game progress`,disabled:A||!1,onClick:je,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,V.jsx)(m,{children:`Erase all game progress…`})})]})]})})})]})})};export{At as ProgressPortabilityNote,wt as StylePicker,Ut as default};