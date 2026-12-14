import{t as e}from"./Switch-H9FLD9cH.js";import{Ct as t,E as n,F as r,H as i,I as a,It as o,L as s,Mt as c,Nt as l,P as u,R as d,Rt as f,S as p,Sr as m,St as h,U as g,V as _,Zn as v,_i as y,_r as ee,_t as te,bt as ne,cr as re,ct as ie,d as b,di as x,dt as S,f as C,fi as w,ft as ae,gr as oe,gt as T,hi as E,ht as D,l as O,lt as k,mi as se,p as ce,ut as A,v as j,vi as M,vt as N,wt as P,x as le,xt as F,y as ue,yi as de,yt as I,z as fe,zt as pe}from"./index-C_p5OtTe.js";var L=de(M(),1),R=pe(),me=w.input`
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
`,z=w.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function he({seconds:e,onCommit:t}){let n=(0,L.useRef)(null),[r,i]=(0,L.useState)(null),a=r??e;return(0,L.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(me,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,R.jsxs)(z,{"aria-hidden":`true`,children:[(0,R.jsxs)(`span`,{children:[3,` s`]}),(0,R.jsxs)(`strong`,{children:[a,` s`]}),(0,R.jsxs)(`span`,{children:[15,` s`]})]})]})}var B=w(ue)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,V=w.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ge=w.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,_e=w.input`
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
`,H=w.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,U=w(V)`
  flex-wrap: nowrap;
  gap: 1rem;
  min-height: 2.75rem;
`,W=w(e)`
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
`,G=e=>Object.assign(Error(e),{code:e}),ve=({backend:e,game:t,slotId:n,sync:r})=>{let[i,o]=(0,L.useState)(!1),[l,u]=(0,L.useState)(null),f=(0,L.useRef)(!1),p=(0,L.useId)(),m=(0,L.useId)(),h=!!r?.linked,_=r?.status,[v,y]=(0,L.useState)(null);(0,L.useEffect)(()=>{if(!h)return;let t=!0,r=ie(n)?.base.accountToken;return r&&e.inspect({slotId:n}).then(e=>{if(!t)return;let i=e?.accountToken===r&&Date.parse(e.savedAt);y(Number.isFinite(i)&&i>0?{slotId:n,date:i}:null)},()=>{t&&y(null)}),()=>{t=!1}},[e,h,n,_]);let ee=async()=>{if(!r||f.current||r.busy)return;if(u(null),h){r.stop()||u({error:!0,message:a(`storage_error`)});return}let i=r.reserveManual();if(i){f.current=!0,o(!0);try{let i=t.prepareCloudUpload(),o=t.prepareICloudRestore();if(!i||!o)throw G(`save_changed`);let c=await e.inspect({slotId:n}),l={slotId:n,accountToken:c.accountToken};if(!c.accountToken)throw G(`no_account`);if(c.version&&(l.version=c.version),c.schemaVersion>3)throw G(`incompatible_backup`);if((await e.foreground?.({...l,active:!0}))?.otherActive){u({error:!1,message:`Close TENS on your other device, then turn Sync on again here.`});return}let d=i();if(d==null)throw G(`save_changed`);let f=c.version;if(f){let{payload:n}=await e.restore(l);if(d=i(),d==null)throw G(`save_changed`);let r=g(d),a=g(n);if(!r.ok||!a.ok)throw G(`invalid_backup`);let c=s(d,n,3);if(c!==`same`){if(!(await e.protectConflict({...l,payload:d,schemaVersion:3}))?.protected||i()==null)throw G(`save_changed`);if((c===`conflict`?k(r.state,a.state):c)===`cloud_ahead`){if(!o(n).ok)throw G(`save_changed`);d=t.exportSaveJson()}else f=(await e.backup({...l,payload:d,schemaVersion:3}))?.version}}else f=(await e.backup({...l,payload:d,schemaVersion:3}))?.version;if(!f||!d)throw G(`invalid_backup`);let p=await r.completeManual({...l,pair:!0,version:f,payload:d});p!==`linked`&&u({error:!0,message:a(p)})}catch(e){u({error:!0,message:d(e?.code)})}finally{i(),f.current=!1,o(!1)}}},te=l?.message??(i||r?.busy?`Checking iCloud…`:h?a(r.status):`Keeps progress in sync on Apple devices using the same account.`);return(0,R.jsxs)(B,{"aria-label":`iCloud Sync section`,children:[(0,R.jsxs)(U,{children:[(0,R.jsx)(`span`,{id:p,children:`iCloud Sync`}),(0,R.jsx)(W,{role:`switch`,"aria-labelledby":p,"aria-describedby":m,"aria-checked":h,"aria-disabled":i||r?.busy||!r||void 0,$on:h,onClick:ee})]}),(0,R.jsx)(H,{id:m,$error:l?.error,role:`status`,children:te}),h&&v?.slotId===n&&(0,R.jsxs)(`p`,{children:[`Latest iCloud snapshot: `,new Date(v.date).toLocaleString(),`.`]}),h&&(0,R.jsx)(c,{type:`button`,variant:`ghost`,disabled:i||r.busy,onClick:()=>{try{A(n)}catch{u({error:!0,message:a(`storage_error`)})}},children:`Snapshots`})]})},K=w.textarea`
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
`,ye={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},be=({game:e})=>{let[t,n]=(0,L.useState)(``),[r,i]=(0,L.useState)(null);return(0,R.jsxs)(B,{"aria-label":`back up progress section`,children:[(0,R.jsx)(`h2`,{children:`Back up progress`}),(0,R.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,R.jsxs)(V,{children:[(0,R.jsx)(c,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,R.jsx)(l,{children:`Copy backup`})}),(0,R.jsx)(c,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,R.jsx)(l,{children:`Download file`})})]}),t&&(0,R.jsx)(K,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,R.jsx)(H,{$error:r.error,role:`status`,children:r.text})]})},xe=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,L.useState)(``),[i,a]=(0,L.useState)(null),[o,s]=(0,L.useState)(!1),u=(0,L.useRef)(null),d=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:ye[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,R.jsxs)(B,{"aria-label":`sandbox tools section`,children:[(0,R.jsx)(`h2`,{children:`Restore backup`}),(0,R.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(K,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,R.jsxs)(V,{children:[(0,R.jsx)(c,{disabled:o,onClick:()=>u.current?.click(),type:`button`,children:(0,R.jsx)(l,{children:`Choose file…`})}),(0,R.jsx)(c,{disabled:o||!n.trim(),onClick:()=>d(n),type:`button`,variant:`primary`,children:(0,R.jsx)(l,{children:`Restore backup`})}),(0,R.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:u,type:`file`})]}),i&&(0,R.jsx)(H,{$error:i.error,role:`status`,children:i.text})]}):(0,R.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},Se=w.div`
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
`,Ce=({onTermsSkimmed:e,service:t=S()})=>{let[n,r]=(0,L.useState)(!1),[i,a]=(0,L.useState)(!1),[o,s]=(0,L.useState)(!1);(0,L.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let u=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},d=(0,L.useRef)(null),f=(0,L.useRef)(!1),p=(0,L.useRef)(e);return p.current=e,(0,L.useEffect)(()=>{let e=()=>{d.current!==null&&(document.visibilityState===`hidden`?f.current=!0:(f.current&&Date.now()-d.current<=3e3&&p.current?.(),d.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,R.jsxs)(B,{"aria-label":`legal section`,children:[(0,R.jsx)(`h2`,{children:`Legal`}),(0,R.jsxs)(Se,{children:[(0,R.jsx)(`a`,{href:T,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,R.jsx)(`a`,{href:N,onClick:()=>{d.current=Date.now(),f.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,R.jsx)(c,{disabled:i,onClick:u,type:`button`,variant:`neutral`,children:(0,R.jsx)(l,{children:`Ad privacy options`})}),o&&(0,R.jsx)(H,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},we=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,L.useState)(!1),[o,s]=(0,L.useState)(!0),[u,d]=(0,L.useState)(!1),[f,p]=(0,L.useState)(!1),[m,h]=(0,L.useState)(``),[g,_]=(0,L.useState)(!1);(0,L.useEffect)(()=>{let e=!0;return d(!1),h(``),Promise.all([fe(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),d(!0))}).catch(()=>{e&&h(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let v=async n=>{_(!1),p(!0),h(``);try{let r=await e(n);r.ok?t?.():r.reason===`sandbox_exists`?a(!0):h(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)}catch{h(`Could not open Sandbox.`)}finally{p(!1)}};return(0,R.jsxs)(B,{"aria-label":`sandbox section`,children:[(0,R.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),u&&o&&(0,R.jsxs)(V,{children:[i&&(0,R.jsx)(c,{disabled:f,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,R.jsx)(l,{children:`Resume Sandbox`})}),(0,R.jsx)(c,{disabled:f,onClick:()=>i?_(!0):v(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,R.jsx)(l,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),u&&!1,u&&!1,(0,R.jsx)(H,{$error:!!m,role:`status`,hidden:u&&!m,children:m||!u&&`Checking Sandbox…`}),(0,R.jsx)(j,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>_(!1),onConfirm:()=>v(`replace`),open:g,title:`Replace Sandbox?`,children:(0,R.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Te=w(c)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,q=w.span`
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
`,Ee=({kind:e,price:t,service:n=S(),onRestored:r})=>{let[i,a]=(0,L.useState)(!1),[o,s]=(0,L.useState)(null);if(!n.iapAvailable)return null;let u=e===`restore`,d=e===`sponsor`?`sponsorTip`:`supportTip`,f=u?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,p=async()=>{a(!0),s(null);try{let e=await(u?n.restore():n.purchase(d));if(e.ok){u&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:u?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:u?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:u?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return u?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(V,{children:(0,R.jsx)(c,{disabled:i,onClick:p,type:`button`,variant:`ghost`,children:(0,R.jsx)(l,{children:i?`Restoring…`:f})})}),o&&(0,R.jsx)(H,{$error:o.error,role:`status`,children:o.text})]}):(0,R.jsxs)(`div`,{children:[(0,R.jsx)(Te,{disabled:i,onClick:p,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,R.jsxs)(q,{children:[f,t&&(0,R.jsx)(`small`,{children:t})]})}),o&&(0,R.jsx)(H,{$error:o.error,role:`status`,children:o.text})]})},J=y(),Y=`https://www.mohanpednekar.com/projects/tens/`,De=`${Y}just-one-more-upgrade.mp4`,Oe=w.div`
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
`,Le=({service:e=S(),version:t=ae})=>{let[n,r]=(0,L.useState)([]),[i,a]=(0,L.useState)(!1),[o,s]=(0,L.useState)(!1),[c,l]=(0,L.useState)(!1),u=(0,L.useId)(),d=(0,L.useRef)(null);return(0,L.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,R.jsxs)(B,{"aria-label":`about section`,children:[(0,R.jsx)(`h2`,{children:`About`}),(0,R.jsxs)(Oe,{children:[(0,R.jsx)(ke,{"aria-hidden":`true`,children:`10`}),(0,R.jsxs)(`div`,{children:[(0,R.jsx)(Ae,{children:`TENS`}),(0,R.jsx)(je,{children:`The Exponential Number Sequence`}),(0,R.jsxs)(je,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,R.jsxs)(Me,{children:[(0,R.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,R.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,R.jsxs)(Ne,{children:[(0,R.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,R.jsx)(`a`,{href:Y,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,R.jsx)(`a`,{href:`${te}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),E.getPlatform()===`ios`&&(0,R.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,J.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,R.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,R.jsx)(Pe,{ref:d,"aria-label":`TENS trailer`,src:De,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,R.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,R.jsxs)(Fe,{"aria-label":`Support TENS`,role:`group`,children:[(0,R.jsx)(`h3`,{children:`Support TENS`}),(0,R.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,R.jsx)(Ie,{children:n.map(({key:t,price:n})=>(0,R.jsx)(Ee,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,R.jsx)(O,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Re=()=>null,ze=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAIAAABt+uBvAAAJhElEQVR42u2ca4xdVRXH11p7n3Pue+68oQ9aBkppofJq5TFGawEbAiYKihAgpNFYo4JvI4lf4It8UBGCIUYUTTCIUYKh8hIwjaWWKiJQeda+oI/pvDr3ce557L2XH86dOw8obe/QSzvsNfNh7s65M+f8zjr/tdZ/Ty7m8u1g4+BBFoEFZAFZQBaQBWQBWUAWkA0LyAKygCwgC8gCsoAsIBsWkAVkAVlAFpAFZAFZQDYsIAvIAjqqIWfFVeCknxkAEBEQgZMv/rADYtYTqEgQkooDrSJAlNIT0jVGf6gBSSeNiMAACHHk14KxYndfsXOBMWpk4M1KaV8qXWQ2Hz5AiEYrL1W4+qZHM/lOIWDg7df+fO81q6+7e+nyz6eynQBQLe3Z+OiP/73+566Xb46RcL308QuI2ThO6sLVtxQ6ulPZPLPsW3rZ8lVXSiejYjDKpLKFJctXD7z1+r5dzztuho9cj2ZDFVMqVIoD3xTa5y86q3/Hq69v2bSu5h+QDkVBrJRZvuobJCQ3pdazQYMQEREBtOvRi88+9JffrAlqpfmn9l/7rSeEzKgYO3pPy7XN8cuDQjpHiomO1QsmRALEI7gSEmEQbVh3m1JBrtC7b+fzQ3u3Oi6yYcfNuKk8s57aELQug3D8HiIDT6vAhy+NCRRjlFZxUrmRhBAOomDWh7jzDELi8L49lQO7HTdrjEIiFfuASRuUnF7rqxgiAhqjVBRqHTEzCTm1gUPHzRxGIiARhUFZq8hLF7KFHsfLMZsoKPnloTiqOl7WcTLGqIPzAQIwOmy0PMxmhi3ijAEhGh3rOEznurrmnNE9Z+kJJ51b7OoDIAAEYCSMw9qTD94UVkdIHPThRyQ2ulYdm3fqRWdecN28U/pzbfMcN8tsorA0Nrxt+ytPbdl0/8jAG6lMe9PtTKsBIZKKg46eRZd84SftPYvzxbluChDBmEk5L6DmwzN/+m5w8DuJSFrHiLj6urvPW7nWcVHFYDQYA4jgeN2F9u6FS85fcfHX1j986/N/u9tLt7WYUdMZhEZFubY5p52zKvRBa/bLMbMhkvWnnZkEhn75PbUD2WhEuHLtH5esuKRaMnGU6CgLIZlBR0ojco0dr/jpNXdk2+asf/iWVKadp48ODHXt43db53est6aKIWod1SqRUlpITGfdXFtKuhJQIE18v2fdoTAorbrqp0tWXFIejRAJUUopUhkZhzWj43RWIgkS0miulOKVn/nesgtuDKojRFOVDkW9TKB4t3Watt4qDWIWws0WXL8C1bHB0cGte7b/8+Sll/bOXxJHBg9VUBFFWCstPP3i8z75xWpJCekys5AQVEef/u333966AYVcuuLaj11+izGASAAijnjlZ3+0/ZUno6CEk6qBimtxFBgCFQdTG8ggjoI4YmbdtGA3DciQdEsH3nrk19/ct+s/B4a21aqjNb9y7c3r5p68JA75kJULEZj1eatuFhKiMDmchaDHf/f1lzY9kM0WmM0zD/3Q9fL9l99cq2oiEYeqo7fnzAuu/8fjt2dy3cYoIhFH1d/f+SkkQgCtVaOESZl67P4vS+kyAwD75f1Cuk3ol2w2e1g43tjwjs1P3SWkK6TnuBk2WtRP6NDtQRzX2nsWLVi8KgqASDAbx6W9O1/d+tIj+bYuYEakTAZefPbec1euFcJlZiTUihefc9W/nrmrYXEwc2l0VyIyiEjCafyN6tjehgIK6TTRJc5Mg5hJOJlcl+vlSEhmY4w6zEYekVRUO3HhR7OFjNEaAJmNdGDvjufiqIqAyW8j4ZZGdo0M/E86yMyIpGLsnrus2NWn4gCxfvJSetLxpOMJ6U4ZxKWbrEvHa47OjEcNZmNUUy0ZMpueeWcRweTme3T/1smIkSgOq2ND20kAMwOgMSaV9Tp6Fyd+2ES7Ph7T2/h3Wz8uZjFGpGLnwmQOGEcG1dIAIjWqMgIao/3y/kShkjsiBLR1LjRGYbNJcRwAYmYSTjrXxTyOB4ANRGEFEKeNc2FYnvb2TL67Zaf6gWUQkZBOmrmRQMgMWkfvzAutomkrjpuZ9YCSB6iRPUfco856QMisdRwiQF3gmRFBCOedY4FoVO6JzjCY7YAQjVaBP4I0MUQhgeNmmXlqeqDr5ae9u1YdnuWAEhepNLKrUZ4AGBEy+W5m03joGJiI0vmuRrFDQGOgNLILUTDwbNYgRBzcvWVSmQcAKHb1TX7JbKSTaetYYDQkJgGSCGt6ZOANId33xQ876pZrY7BGEhNex1SrmEgS1TcVEvOU2QiZ2rNjc1CNiZxxYwhOOGm5dFKTrKIoVzyxo3eRUoDJJo+LA2+9Obr/TemkWmMMzSiDmI1fGfIrg35l0K8MBUFNq2jqRjnXqiN+5UBygF8eVHE4fqmZ4b3/3b19s+sxG41IcWjm9J01t++iSmkw8Un8avn0c6/OFjJaaQBkY6SLW19eF9bGpjkex2IGsTFuOr/swhuJJAADkoqDtq6TtaqXYWYg6Z7z8a+EtbFkHBWSdr6+YWjPlmSzWBv1wvp7Tjmzn4ExOZ7EZTfcs+6+NYN7tiDS2f3X91/xgygwhMTMQmJ1zH95432JIdsiKWjuoykQUcVhsbtv7W0vOZPUIArBqEkyguCl6l2LMZDOwkO/+Pbmv96RzXcboxApCiuf++ojS1dcWhmLk00rx0WtYGjva9JJdZ6w0GjQGhBB6yhfdJ984NYN627N5Lrew8A/hjSIWVdLJcdN8XhHjCTq/0dQd43Yr+jkpTHaaKHiYLJOCeE8dv+XOnqe6l2wyC8pJIpDRqLe+aczQxyZZC4BhkLRfeHvD2964vZ0tr1ldGYKCJFSmYJziHpStzuNgVQWhHAbrSCzEU7KLw8+8LPLrljzq1M/8gmtQMVgNEeBBgRCQRIdF4yBjY//8uk/fEdIr8XVVs6ADmoV7d72nHQOyyRjY7w0Vcv765pVX9SOl62W9z145xVnnH/Nsgtv6Jl3dipTICGBQSvwS/vf3rbxhfW/3PbKE14qj0jckuo+Uw2auGqtDvN8MdneI9EwuiZnIjOHtQNCem2dJxXa57vpIrMOqsNjwzvLo7sB0Uu3sTEA3OIMwpl+ftCRzo0Hv/9EgpmVCo2KkiKFJBI/N7kVH0hDO+Nu4v1L+GTXWEoXpAfjm2sM/EGheZ8AHQUvDYBb/iQdi37Q8REWkAVkAVlAFpAFZAFZQBaQDQvIArKALCALyAKygCwgGxaQBWQBWUAWkAVkAVlANiwgC8gCOrrxf/9Owjm/u31AAAAAAElFTkSuQmCC`}],Be=e=>ze.find(t=>t.id===e)?.name??`Custom`,Ve=w.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,He=w(c)`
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
`;function Ue(){let[e]=(0,L.useState)(Re),[t,n]=(0,L.useState)(null),[r,i]=(0,L.useState)(!1),[a,o]=(0,L.useState)(``),s=(0,L.useRef)(0),c=(0,L.useRef)(!1),l=(0,L.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,L.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:Be(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function We({setting:e}){return(0,R.jsxs)(B,{"aria-label":`App icon choices`,children:[(0,R.jsx)(`h2`,{children:`App Icon`}),(0,R.jsx)(Ve,{role:`group`,"aria-label":`Home Screen icon`,children:ze.map(({id:t,name:n,detail:r,image:i})=>(0,R.jsxs)(He,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,R.jsx)(`img`,{alt:``,src:i}),(0,R.jsx)(`span`,{children:n}),t==="default"&&(0,R.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,R.jsx)(H,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,R.jsx)(H,{role:`alert`,children:e.error})]})}var Ge=Object.freeze([...D.map(I),`themeBundle`]),Ke=(e,t=S())=>{let[n,r]=(0,L.useState)({});return(0,L.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Ge)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},qe=w.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Je=`The store could not complete that. Please try again.`,Ye=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,Xe=e=>e?`All themes · ${e}`:`All themes`,Ze=(e,t)=>{let[n,r]=(0,L.useState)(!1),[i,a]=(0,L.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Je})}catch{a({error:!0,text:Je})}finally{r(!1)}}}},Qe=({style:e,prices:t={},onBought:n,onStop:r,service:i=S()})=>{let{busy:a,status:o,setStatus:s,run:u}=Ze(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:d}=F[e],f=t[I(e)];return(0,L.useEffect)(()=>{s(null)},[e,s]),(0,R.jsxs)(qe,{"aria-label":`theme shop`,children:[(0,R.jsxs)(H,{children:[`Previewing `,d,`. Buy it to keep it, or get every style with All themes.`]}),(0,R.jsxs)(V,{children:[(0,R.jsx)(c,{"aria-label":`buy ${d} style`,disabled:a,onClick:()=>u(()=>i.purchase(I(e))),type:`button`,variant:`primary`,children:(0,R.jsx)(l,{children:f?`Buy ${d} · ${f}`:`Buy ${d}`})}),(0,R.jsx)(c,{"aria-label":`buy all themes`,disabled:a,onClick:()=>u(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,R.jsx)(l,{children:Xe(t.themeBundle)})})]}),(0,R.jsxs)(V,{children:[(0,R.jsx)(c,{"aria-label":`restore purchases`,disabled:a,onClick:()=>u(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,R.jsx)(l,{children:`Restore purchases`})}),(0,R.jsx)(c,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,R.jsx)(l,{children:`Stop preview`})})]}),(0,R.jsx)(H,{children:Ye}),o&&(0,R.jsx)(H,{$error:o.error,role:`status`,children:o.text})]})},$e=({price:e,service:t=S()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,L.useState)(!1),{busy:a,status:o,run:s}=Ze(()=>i(!0),n);return r?(0,R.jsx)(H,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,R.jsxs)(qe,{"aria-label":`all themes`,children:[(0,R.jsx)(V,{children:(0,R.jsx)(c,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,R.jsx)(l,{children:Xe(e)})})}),(0,R.jsx)(H,{children:Ye}),o&&(0,R.jsx)(H,{$error:o.error,role:`status`,children:o.text})]})},et=w.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,tt=w(V)`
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
`,_t=Object.freeze({}),vt=()=>!1,yt=(0,L.memo)(({value:e,previewing:n=null,isLocked:r=vt,prices:i=_t,onChange:a,onPreview:o})=>{let s=se();return(0,R.jsx)(ct,{role:`group`,"aria-label":`theme style`,children:h.map(c=>(0,R.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${c.id}`,children:[(0,R.jsx)(lt,{id:`style-section-${c.id}`,children:c.label}),(0,R.jsx)(st,{children:c.styles.map(c=>{let l=P[`${c}:${s?.mode}`]??t(s?.mode,c),{label:u,description:d}=F[c],f=r(c),p=(n??e)===c;return(0,R.jsxs)(ut,{$preview:l,$selected:p,"aria-label":f?`preview ${u} style (locked)`:`use ${u} style`,"aria-pressed":p,onClick:()=>f?o?.(c):a?.(c),type:`button`,children:[(0,R.jsxs)(dt,{"aria-hidden":`true`,$preview:l,children:[(0,R.jsx)(ft,{$color:l.color.accent,$glow:!!l.game}),(0,R.jsx)(ft,{$color:l.color.good,$width:`1.4rem`}),(0,R.jsx)(ft,{$color:l.color.warn})]}),(0,R.jsxs)(pt,{children:[p&&(0,R.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),u]}),(0,R.jsx)(mt,{$preview:l,children:d}),f&&(0,R.jsxs)(gt,{$preview:l,children:[`🔒 `,i[`theme:${c}`]??`Locked`]})]},c)})})]},c.id))})});yt.displayName=`StylePicker`;var bt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},xt=w.h2`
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
  ${f}
`,Z=({label:e,landmark:t=!1,footer:n,children:r})=>L.Children.toArray(r).length===0?null:(0,R.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,R.jsx)(xt,{children:e}),(0,R.jsx)(St,{children:r}),n]}),Ct=w.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,wt=w.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,Tt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,R.jsx)(wt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),Et=x`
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
  ${e=>e.$selected&&x`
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
  ${e=>e.$panel&&x`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,R.jsx)(Ct,{children:(0,R.jsxs)(Ot,{$danger:r,children:[(0,R.jsx)(kt,{"aria-hidden":`true`,children:e}),(0,R.jsx)(At,{children:t}),i]})}):(0,R.jsx)(It,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),It=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=p(t,{title:t}),d=(0,L.useId)(),f=n!=null&&n!==``;return(0,R.jsxs)(Ct,{children:[(0,R.jsxs)(Dt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":f?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,R.jsx)(kt,{"aria-hidden":`true`,children:e}),(0,R.jsx)(At,{children:t}),f&&(0,R.jsx)(jt,{id:d,children:n}),(0,R.jsx)(Mt,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,R.jsx)(Ft,{$panel:s,children:a}))]})},Lt=(0,L.memo)(function(){let[e,t]=(0,L.useState)(()=>C(b(new Date)));return(0,L.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(C(b(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,R.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,R.jsxs)(B,{"aria-label":`today’s thought`,children:[(0,R.jsx)(`h2`,{children:`Thought for the day`}),(0,R.jsx)(`p`,{children:e})]})}):null}),Rt=({iCloudSync:t,achievementGestures:a,onAchievementGestureChange:s,achievementNotificationSeconds:d,onAchievementNotificationSecondsChange:f,game:p,gameHaptics:h,onReset:g,onResetByteFoundry:y,onRestartPurge:te,onSandboxOpened:ie,layoutMode:b=`auto`,onLayoutModeChange:x,themePreference:C=`system`,onThemePreferenceChange:w,themeStyle:ae=ne,onThemeStyleChange:T,themeEntitlements:E=null,themePreview:D=null,onThemePreviewChange:O,themesForSale:k=u,tabletSinglePage:se=!1})=>{let A=t?.backend??null,j=re(p.state),M=!!p.sandboxActive,N=p.supporterUnlocked,P=!M,[ue,de]=(0,L.useState)(``),[I,fe]=(0,L.useState)(null),[pe,me]=(0,L.useState)(!1),z=Ue(),U=(0,L.useCallback)(e=>!r(e,E,k),[E,k]),W=Ke(k&&!!T),G=U(ae)?ne:ae,K=!!(D&&U(D));(0,L.useEffect)(()=>()=>O?.(null),[O]);let ye=v(p.state,{kind:`googolReached`}),Se=v(p.state,{kind:`storageUnlocked`}),Te=p.state.prestigeMuseum??{history:[],pinnedIds:[]},q=new Set(Te.pinnedIds??[]),J=Te.history??[],Y=J.filter(e=>q.has(e.id)),De=N?J:J.slice(0,1),Oe=e=>{e.preventDefault();let t=p.redeemUnlockCode(ue);t.ok?(de(``),fe({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):fe({error:!0,text:`That code is not valid.`})},ke=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&p.renameSaveSlot(e.id,t)},Ae=e=>{j&&e.isActive||window.confirm(_(e))&&p.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},je=()=>{j||window.confirm(i())&&p.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[Me,Ne]=(0,L.useState)(0),Pe=!!S().iapAvailable,Fe=bt(p.opsSamples??[],`money`),Ie=bt(p.opsSamples??[],`prestigePoints`);return(0,R.jsx)(le,{enabled:se,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,R.jsxs)(et,{children:[(0,R.jsx)(n,{title:`Settings`}),(0,R.jsxs)(Z,{label:`Saved Progress`,footer:!M&&(0,R.jsx)(Tt,{cloudAvailable:!1,iCloudAvailable:!!A,iCloudPending:!!(t&&t.backend===void 0)}),children:[!M&&(0,R.jsx)($,{icon:`💾`,label:`Game slots`,value:p.saveSlots?.find(e=>e.isActive)?.name,children:(0,R.jsxs)(B,{"aria-label":`game slots section`,children:[(0,R.jsx)(`h2`,{children:`Game slots`}),(0,R.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(p.saveSlots??[]).map(e=>(0,R.jsxs)(tt,{$active:e.isActive,children:[(0,R.jsxs)(nt,{children:[(0,R.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,R.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:P?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,R.jsxs)(V,{children:[!e.isActive&&(0,R.jsx)(c,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>p.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,R.jsx)(l,{children:`Play`})}),(0,R.jsx)(c,{"aria-label":`rename ${e.name}`,onClick:()=>ke(e),type:`button`,variant:`neutral`,children:(0,R.jsx)(l,{children:`Rename`})}),(0,R.jsx)(c,{"aria-label":`clear ${e.name}`,disabled:j&&e.isActive,onClick:()=>Ae(e),title:j&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,R.jsx)(l,{children:`Clear…`})})]})]},e.id))]})}),!1,A&&!M&&(0,R.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,R.jsx)(ve,{backend:A,game:p,sync:t,slotId:p.savesMeta?.activeSlotId??`0`})},p.savesMeta?.activeSlotId),!M&&(0,R.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,R.jsx)(be,{game:p})})]}),(0,R.jsxs)(Z,{label:`Display`,children:[(0,R.jsx)($,{icon:`🎨`,inline:(0,R.jsx)(ot,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,R.jsx)(c,{"aria-label":`use ${e} theme`,"aria-pressed":C===e,onClick:()=>w?.(e),type:`button`,variant:C===e?`primary`:`neutral`,children:(0,R.jsx)(l,{children:t})},e))}),label:`Theme`}),T&&(0,R.jsx)($,{icon:`✦`,label:`Style`,value:F[G]?.label??F.tens.label,children:(0,R.jsxs)(B,{"aria-label":`style settings`,children:[(0,R.jsx)(o,{as:`h2`,children:`Style`}),(0,R.jsx)(yt,{value:G,previewing:D,isLocked:U,prices:W,onChange:T,onPreview:O}),K&&(0,R.jsx)(Qe,{style:D,prices:W,onBought:T,onStop:()=>O?.(null)}),k&&!K&&E&&!E.themeBundle&&(0,R.jsx)($e,{price:W.themeBundle}),(0,R.jsxs)(ht,{children:[`Each style has a light and a dark version, picked by Theme above.`,k&&(E?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),z&&(0,R.jsx)($,{icon:`◈`,label:`App Icon`,value:z.label,onOpen:z.refresh,children:(0,R.jsx)(We,{setting:z})}),x&&(0,R.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,R.jsx)(ot,{role:`group`,"aria-label":`layout preference`,children:ce.map(e=>(0,R.jsx)(c,{"aria-label":`use ${e} layout`,"aria-pressed":b===e,onClick:()=>x(e),type:`button`,variant:b===e?`primary`:`neutral`,children:(0,R.jsx)(l,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,R.jsxs)(Z,{label:`Feedback`,children:[h?.supported&&(0,R.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,R.jsxs)(B,{"aria-label":`haptic feedback`,children:[(0,R.jsx)(`h2`,{children:`Haptics`}),(0,R.jsxs)(Q,{children:[(0,R.jsx)(`span`,{children:`Taps`}),(0,R.jsx)(e,{type:`button`,$on:h.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":h.taps,onClick:()=>h.change(`taps`,!h.taps)})]}),(0,R.jsxs)(Q,{children:[(0,R.jsx)(`span`,{children:`Game events`}),(0,R.jsx)(e,{type:`button`,$on:h.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":h.events,onClick:()=>h.change(`events`,!h.events)})]})]})}),m.enabled&&f&&(0,R.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${d} s`,children:(0,R.jsxs)(B,{"aria-label":`achievement notification settings`,children:[(0,R.jsx)(`h2`,{children:`Achievement notifications`}),(0,R.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,R.jsx)(he,{seconds:d,onCommit:f}),s&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(Q,{children:[(0,R.jsx)(`span`,{children:`Swipe to dismiss`}),(0,R.jsx)(e,{type:`button`,$on:a.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":a.swipeDismiss,onClick:()=>s(`swipeDismiss`,!a.swipeDismiss)})]}),(0,R.jsxs)(Q,{children:[(0,R.jsx)(`span`,{children:`Tap to expand`}),(0,R.jsx)(e,{type:`button`,$on:a.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":a.tapExpand,onClick:()=>s(`tapExpand`,!a.tapExpand)})]})]})]})})]}),(0,R.jsxs)(Z,{label:`Game Tools`,children:[M&&(0,R.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,R.jsx)(xe,{restoreBackup:p.restoreSandboxBackup,unlocked:N})}),!M&&(0,R.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,R.jsx)(we,{changeSandbox:p.changeSandbox,onOpened:ie,purchaseRevision:Me,slotId:p.savesMeta?.activeSlotId??`0`},p.savesMeta?.activeSlotId)}),ye&&(0,R.jsx)($,{icon:`📜`,label:`System log`,value:N?`${J.length}`:`Locked`,children:(0,R.jsxs)(B,{"aria-label":`system log section`,children:[(0,R.jsx)(`h2`,{children:`System log`}),N?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Y.length>0&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(X,{children:`Pinned`}),(0,R.jsx)(rt,{"aria-label":`pinned purge entries`,children:Y.map(e=>(0,R.jsxs)(it,{children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,R.jsx)(`div`,{children:(0,R.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ee(e.moneyBits)]})})]}),(0,R.jsx)(c,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>p.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,R.jsx)(l,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,R.jsx)(X,{children:`Recent history`}),De.length===0?(0,R.jsx)(X,{children:`No purges recorded yet.`}):(0,R.jsx)(rt,{"aria-label":`system log history`,children:De.map(e=>(0,R.jsxs)(it,{children:[(0,R.jsxs)(`div`,{children:[(0,R.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,R.jsx)(`div`,{children:(0,R.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,oe(e.moneyBits)]})})]}),q.has(e.id)?(0,R.jsx)(c,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>p.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,R.jsx)(l,{children:`Unpin`})}):(0,R.jsx)(c,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:q.size>=10,onClick:()=>p.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,R.jsx)(l,{children:`Pin`})})]},e.id))})]}):(0,R.jsxs)(X,{children:[`History still records in the background.`,P&&` Unlock Supporter to browse past purges and pin up to 10.`,J.length>0&&` Latest: Purge #${J[0].purgeNumber} (+${J[0].pointsAwarded} PP).`]})]})}),Se&&(0,R.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>p.actions.recordEasterEgg?.(`taskManagerOpened`),value:N?null:`Locked`,children:(0,R.jsxs)(B,{"aria-label":`task manager section`,children:[(0,R.jsx)(`h2`,{children:`Task Manager`}),N?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,ee(p.state.resources?.base??0),` · PP: `,p.state.purge?.points??0]}),(0,R.jsx)(X,{children:`Bits`}),(0,R.jsx)(at,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,R.jsx)(`path`,{d:Fe||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,R.jsx)(X,{children:`Purge Points`}),(0,R.jsx)(at,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,R.jsx)(`path`,{d:Ie||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,R.jsx)(X,{children:P?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,R.jsxs)(Z,{label:`Purchases`,landmark:!0,children:[!1,P&&(0,R.jsx)($,{icon:`💛`,label:`Supporter`,value:N?`Unlocked`:`Free`,children:(0,R.jsxs)(B,{"aria-label":`supporter pack section`,children:[(0,R.jsx)(`h2`,{children:`Supporter pack`}),(0,R.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),N?(0,R.jsxs)(H,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)(X,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,R.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,R.jsxs)(ge,{onSubmit:Oe,children:[(0,R.jsx)(_e,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>de(e.target.value),placeholder:`Enter unlock code`,value:ue}),(0,R.jsx)(c,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,R.jsx)(l,{children:`Redeem code`})})]})]}),I&&(0,R.jsx)(H,{$error:I.error,children:I.text})]})}),Pe&&(0,R.jsx)(Ct,{children:(0,R.jsx)(Pt,{children:(0,R.jsx)(Ee,{kind:`restore`,onRestored:()=>Ne(e=>e+1)})})})]}),(0,R.jsxs)(Z,{label:`About`,children:[(0,R.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,R.jsx)(Le,{})}),(0,R.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,R.jsx)(Ce,{onTermsSkimmed:()=>p.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,R.jsx)(Lt,{})]}),(0,R.jsx)(Z,{children:(0,R.jsx)($,{danger:!0,icon:`⚠`,label:M?`Reset Sandbox…`:`Reset & erase…`,children:(0,R.jsxs)(B,{"aria-label":`danger zone`,children:[(0,R.jsx)(`h2`,{children:M?`Reset Sandbox`:`Reset & erase`}),(0,R.jsx)(`p`,{children:M?`Reset Sandbox progress and start from the Byte Foundry.`:(0,R.jsxs)(R.Fragment,{children:[`Erase progress in “`,p.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,R.jsxs)(c,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:j,onClick:g,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,R.jsxs)(l,{children:[`↺ `,M?`Reset Sandbox…`:`Reset current game…`]}),(0,R.jsx)(o,{id:`settings-reset-description`,children:M?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),p.state.intro?.mainGameUnlocked&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,R.jsx)(c,{"aria-label":`Restart current Purge`,disabled:j,onClick:te,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,R.jsx)(l,{children:`↺ Restart current Purge…`})})]}),(0,R.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,R.jsxs)(c,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:j,onClick:y,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,R.jsx)(l,{children:`↺ Reformat Byte Foundry…`}),(0,R.jsx)(o,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!M&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,R.jsx)(c,{"aria-label":`Erase all game progress`,disabled:j||!1,onClick:je,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,R.jsx)(l,{children:`Erase all game progress…`})})]})]})})})]})})};export{Tt as ProgressPortabilityNote,yt as StylePicker,Rt as default};