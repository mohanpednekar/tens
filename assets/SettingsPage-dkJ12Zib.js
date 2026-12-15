import{t as e}from"./Switch-BI5sX9H_.js";import{Ar as t,B as n,C as r,Ct as i,Et as a,F as o,Fi as s,Gr as c,Hr as l,I as u,Ii as d,Li as f,Lr as p,M as m,Mi as h,N as g,Ni as _,P as v,Pt as y,R as ee,Ri as b,Rr as x,St as te,Tt as ne,Vr as re,Wr as ie,_t as S,at as C,bt as w,c as T,ct as E,dt as ae,g as D,h as O,j as oe,kr as se,l as k,lt as A,o as j,or as ce,ot as le,st as M,u as ue,ut as N,v as de,vr as fe,vt as P,wt as pe,xt as me,y as he,yt as F,z as ge}from"./index-D2rNaWAk.js";var I=b(f(),1),L=l(),R=_.input`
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
`,z=_.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function _e({seconds:e,onCommit:t}){let n=(0,I.useRef)(null),[r,i]=(0,I.useState)(null),a=r??e;return(0,I.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(R,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,L.jsxs)(z,{"aria-hidden":`true`,children:[(0,L.jsxs)(`span`,{children:[3,` s`]}),(0,L.jsxs)(`strong`,{children:[a,` s`]}),(0,L.jsxs)(`span`,{children:[15,` s`]})]})]})}var B=_(D)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,V=_.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ve=_.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ye=_.input`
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
`,H=_.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,be=_(V)`
  flex-wrap: nowrap;
  gap: 1rem;
  min-height: 2.75rem;
`,U=_.section`
  display: grid;
  gap: 0.25rem;
  min-width: 0;
  p { margin: 0; overflow-wrap: anywhere; }
`,xe=_.div`
  display: grid;
  gap: 0.13rem;
  min-width: 0;
  padding-block: 0.2rem;
`,Se=_.button`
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
`,W=_(e)`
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
`,G=e=>Object.assign(Error(e),{code:e}),Ce=({backend:e,game:t,slotId:r,sync:i})=>{let[a,s]=(0,I.useState)(!1),[c,l]=(0,I.useState)(null),u=(0,I.useRef)(!1),d=(0,I.useId)(),f=(0,I.useId)(),p=!!i?.linked,m=i?.status,[h,_]=(0,I.useState)(null);(0,I.useEffect)(()=>{if(!p)return;let t=!0,n=le(r)?.base.accountToken;return n&&e.inspect({slotId:r}).then(e=>{if(!t)return;let i=e?.accountToken===n&&Date.parse(e.savedAt);_(Number.isFinite(i)&&i>0?{slotId:r,date:i}:null)},()=>{t&&_(null)}),()=>{t=!1}},[e,p,r,m]);let y=async()=>{if(!i||u.current||i.busy)return;if(l(null),p){i.stop()||l({error:!0,message:g(`storage_error`)});return}let a=i.reserveManual();if(a){u.current=!0,s(!0);try{let a=t.prepareCloudUpload(),o=t.prepareICloudRestore();if(!a||!o)throw G(`save_changed`);let s=await e.inspect({slotId:r}),c={slotId:r,accountToken:s.accountToken,...M(s)};if(!s.accountToken)throw G(`no_account`);if(s.version&&(c.version=s.version),s.schemaVersion>3)throw G(`incompatible_backup`);if((await e.foreground?.({...c,active:!0}))?.otherActive){l({error:!1,message:`Close TENS on your other device, then turn Sync on again here.`});return}let u=a();if(u==null)throw G(`save_changed`);let d=s.version;if(d){let{payload:i}=await e.restore(c);if(u=a(),u==null)throw G(`save_changed`);let l=n(u),f=n(i);if(!l.ok||!f.ok)throw G(`invalid_backup`);let p=v(u,i,3);if(C(s)>0&&p!==`same`){if(!window.confirm(`A reconciled iCloud save already exists for this slot. Use it and replace this device’s current progress? Your timed snapshots will be kept.`))return;let n=await e.inspect({slotId:r});if(n?.accountToken!==s.accountToken||n.version!==d||C(n)!==C(s)||a()==null||!o(i).ok)throw G(`save_changed`);u=t.exportSaveJson()}else if(p!==`same`){if(!(await e.protectConflict({...c,payload:u,schemaVersion:3}))?.protected||a()==null)throw G(`save_changed`);if((p===`conflict`?E(l.state,f.state):p)===`cloud_ahead`){if(!o(i).ok)throw G(`save_changed`);u=t.exportSaveJson()}else d=(await e.backup({...c,payload:u,schemaVersion:3}))?.version}}else d=(await e.backup({...c,payload:u,schemaVersion:3}))?.version;if(!d||!u)throw G(`invalid_backup`);let f=await i.completeManual({...c,pair:!0,version:d,payload:u});f!==`linked`&&l({error:!0,message:g(f)})}catch(e){l({error:!0,message:o(e?.code)})}finally{a(),u.current=!1,s(!1)}}},ee=c?.message??(a||i?.busy?`Checking iCloud…`:p?g(i.status):`Keeps progress in sync on Apple devices using the same account.`);return(0,L.jsxs)(U,{"aria-label":`iCloud Sync section`,children:[(0,L.jsxs)(be,{children:[(0,L.jsxs)(xe,{children:[(0,L.jsx)(`span`,{id:d,children:`iCloud Sync`}),(0,L.jsx)(H,{id:f,$error:c?.error,role:`status`,children:ee})]}),(0,L.jsx)(W,{role:`switch`,"aria-labelledby":d,"aria-describedby":f,"aria-checked":p,"aria-disabled":a||i?.busy||!i||void 0,$on:p,onClick:y})]}),p&&(0,L.jsxs)(Se,{type:`button`,"aria-label":`Snapshots`,disabled:a||i.busy,onClick:()=>{try{A(r)}catch{l({error:!0,message:g(`storage_error`)})}},children:[(0,L.jsxs)(`span`,{children:[`Snapshots`,h?.slotId===r&&(0,L.jsxs)(`small`,{children:[`Latest snapshot: `,new Date(h.date).toLocaleString()]})]}),(0,L.jsx)(`span`,{"aria-hidden":`true`,children:`›`})]})]})},K=_.textarea`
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
`,q={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},we=({game:e})=>{let[t,n]=(0,I.useState)(``),[r,i]=(0,I.useState)(null);return(0,L.jsxs)(B,{"aria-label":`back up progress section`,children:[(0,L.jsx)(`h2`,{children:`Back up progress`}),(0,L.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,L.jsxs)(V,{children:[(0,L.jsx)(p,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,L.jsx)(x,{children:`Copy backup`})}),(0,L.jsx)(p,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,L.jsx)(x,{children:`Download file`})})]}),t&&(0,L.jsx)(K,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,L.jsx)(H,{$error:r.error,role:`status`,children:r.text})]})},Te=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,I.useState)(``),[i,a]=(0,I.useState)(null),[o,s]=(0,I.useState)(!1),c=(0,I.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:q[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,L.jsxs)(B,{"aria-label":`sandbox tools section`,children:[(0,L.jsx)(`h2`,{children:`Restore backup`}),(0,L.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(K,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,L.jsxs)(V,{children:[(0,L.jsx)(p,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,L.jsx)(x,{children:`Choose file…`})}),(0,L.jsx)(p,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,L.jsx)(x,{children:`Restore backup`})}),(0,L.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,L.jsx)(H,{$error:i.error,role:`status`,children:i.text})]}):(0,L.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Purchases → Supporter to unlock it.`})]})},J=_.div`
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
`,Ee=({onTermsSkimmed:e,service:t=N()})=>{let[n,r]=(0,I.useState)(!1),[i,a]=(0,I.useState)(!1),[o,s]=(0,I.useState)(!1);(0,I.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let c=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},l=(0,I.useRef)(null),u=(0,I.useRef)(!1),d=(0,I.useRef)(e);return d.current=e,(0,I.useEffect)(()=>{let e=()=>{l.current!==null&&(document.visibilityState===`hidden`?u.current=!0:(u.current&&Date.now()-l.current<=3e3&&d.current?.(),l.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,L.jsxs)(B,{"aria-label":`legal section`,children:[(0,L.jsx)(`h2`,{children:`Legal`}),(0,L.jsxs)(J,{children:[(0,L.jsx)(`a`,{href:P,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,L.jsx)(`a`,{href:w,onClick:()=>{l.current=Date.now(),u.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,L.jsx)(p,{disabled:i,onClick:c,type:`button`,variant:`neutral`,children:(0,L.jsx)(x,{children:`Ad privacy options`})}),o&&(0,L.jsx)(H,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},De=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,I.useState)(!1),[o,s]=(0,I.useState)(!0),[c,l]=(0,I.useState)(!1),[d,f]=(0,I.useState)(!1),[m,h]=(0,I.useState)(``),[g,_]=(0,I.useState)(!1);(0,I.useEffect)(()=>{let e=!0;return l(!1),h(``),Promise.all([u(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),l(!0))}).catch(()=>{e&&h(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let v=async n=>{_(!1),f(!0),h(``);try{let r=await e(n);r.ok?t?.():r.reason===`sandbox_exists`?a(!0):h(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)}catch{h(`Could not open Sandbox.`)}finally{f(!1)}};return(0,L.jsxs)(B,{"aria-label":`sandbox section`,children:[(0,L.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,L.jsxs)(V,{children:[i&&(0,L.jsx)(p,{disabled:d,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,L.jsx)(x,{children:`Resume Sandbox`})}),(0,L.jsx)(p,{disabled:d,onClick:()=>i?_(!0):v(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,L.jsx)(x,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,c&&!1,(0,L.jsx)(H,{$error:!!m,role:`status`,hidden:c&&!m,children:m||!c&&`Checking Sandbox…`}),(0,L.jsx)(O,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>_(!1),onConfirm:()=>v(`replace`),open:g,title:`Replace Sandbox?`,children:(0,L.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Oe=_(p)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,ke=_.span`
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
`,Ae=({kind:e,price:t,service:n=N(),onRestored:r})=>{let[i,a]=(0,I.useState)(!1),[o,s]=(0,I.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(V,{children:(0,L.jsx)(p,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,L.jsx)(x,{children:i?`Restoring…`:u})})}),o&&(0,L.jsx)(H,{$error:o.error,role:`status`,children:o.text})]}):(0,L.jsxs)(`div`,{children:[(0,L.jsx)(Oe,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,L.jsxs)(ke,{children:[u,t&&(0,L.jsx)(`small`,{children:t})]})}),o&&(0,L.jsx)(H,{$error:o.error,role:`status`,children:o.text})]})},je=d(),Me=`https://www.mohanpednekar.com/projects/tens/`,Ne=`${Me}just-one-more-upgrade.mp4`,Pe=_.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,Fe=_.span`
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
`,Ie=_.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,Le=_.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Re=_.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,ze=_.div`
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
`,Be=_.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,Ve=_.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,He=_.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ue=({service:e=N(),version:t=ae})=>{let[n,r]=(0,I.useState)([]),[i,a]=(0,I.useState)(!1),[o,s]=(0,I.useState)(!1),[c,l]=(0,I.useState)(!1),u=(0,I.useId)(),d=(0,I.useRef)(null);return(0,I.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,L.jsxs)(B,{"aria-label":`about section`,children:[(0,L.jsx)(`h2`,{children:`About`}),(0,L.jsxs)(Pe,{children:[(0,L.jsx)(Fe,{"aria-hidden":`true`,children:`10`}),(0,L.jsxs)(`div`,{children:[(0,L.jsx)(Ie,{children:`TENS`}),(0,L.jsx)(Le,{children:`The Exponential Number Sequence`}),(0,L.jsxs)(Le,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,L.jsxs)(Re,{children:[(0,L.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,L.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,L.jsxs)(ze,{children:[(0,L.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,L.jsx)(`a`,{href:Me,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,L.jsx)(`a`,{href:`${F}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),y.getPlatform()===`ios`&&(0,L.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,je.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,L.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,L.jsx)(Be,{ref:d,"aria-label":`TENS trailer`,src:Ne,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,L.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,L.jsxs)(Ve,{"aria-label":`Support TENS`,role:`group`,children:[(0,L.jsx)(`h3`,{children:`Support TENS`}),(0,L.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,L.jsx)(He,{children:n.map(({key:t,price:n})=>(0,L.jsx)(Ae,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,L.jsx)(j,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},We=()=>null,Ge=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],Ke=e=>Ge.find(t=>t.id===e)?.name??`Custom`,qe=_.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,Je=_(p)`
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
`;function Ye(){let[e]=(0,I.useState)(We),[t,n]=(0,I.useState)(null),[r,i]=(0,I.useState)(!1),[a,o]=(0,I.useState)(``),s=(0,I.useRef)(0),c=(0,I.useRef)(!1),l=(0,I.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,I.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:Ke(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function Xe({setting:e}){return(0,L.jsxs)(B,{"aria-label":`App icon choices`,children:[(0,L.jsx)(`h2`,{children:`App Icon`}),(0,L.jsx)(qe,{role:`group`,"aria-label":`Home Screen icon`,children:Ge.map(({id:t,name:n,detail:r,image:i})=>(0,L.jsxs)(Je,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,L.jsx)(`img`,{alt:``,src:i}),(0,L.jsx)(`span`,{children:n}),t==="default"&&(0,L.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,L.jsx)(H,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,L.jsx)(H,{role:`alert`,children:e.error})]})}var Ze=Object.freeze([...S.map(me),`themeBundle`]),Qe=(e,t=N())=>{let[n,r]=(0,I.useState)({});return(0,I.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Ze)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},$e=_.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,et=`The store could not complete that. Please try again.`,tt=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,nt=e=>e?`All themes · ${e}`:`All themes`,rt=(e,t)=>{let[n,r]=(0,I.useState)(!1),[i,a]=(0,I.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:et})}catch{a({error:!0,text:et})}finally{r(!1)}}}},it=({style:e,prices:t={},onBought:n,onStop:r,service:a=N()})=>{let{busy:o,status:s,setStatus:c,run:l}=rt(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=i[e],d=t[me(e)];return(0,I.useEffect)(()=>{c(null)},[e,c]),(0,L.jsxs)($e,{"aria-label":`theme shop`,children:[(0,L.jsxs)(H,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,L.jsxs)(V,{children:[(0,L.jsx)(p,{"aria-label":`buy ${u} style`,disabled:o,onClick:()=>l(()=>a.purchase(me(e))),type:`button`,variant:`primary`,children:(0,L.jsx)(x,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,L.jsx)(p,{"aria-label":`buy all themes`,disabled:o,onClick:()=>l(()=>a.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,L.jsx)(x,{children:nt(t.themeBundle)})})]}),(0,L.jsxs)(V,{children:[(0,L.jsx)(p,{"aria-label":`restore purchases`,disabled:o,onClick:()=>l(()=>a.restore()),type:`button`,variant:`ghost`,children:(0,L.jsx)(x,{children:`Restore purchases`})}),(0,L.jsx)(p,{"aria-label":`stop preview`,disabled:o,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,L.jsx)(x,{children:`Stop preview`})})]}),(0,L.jsx)(H,{children:tt}),s&&(0,L.jsx)(H,{$error:s.error,role:`status`,children:s.text})]})},at=({price:e,service:t=N()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,I.useState)(!1),{busy:a,status:o,run:s}=rt(()=>i(!0),n);return r?(0,L.jsx)(H,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,L.jsxs)($e,{"aria-label":`all themes`,children:[(0,L.jsx)(V,{children:(0,L.jsx)(p,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,L.jsx)(x,{children:nt(e)})})}),(0,L.jsx)(H,{children:tt}),o&&(0,L.jsx)(H,{$error:o.error,role:`status`,children:o.text})]})},ot=_.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,st=_(V)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,ct=_.div`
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
`,lt=_.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,ut=_.li`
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
`,dt=_.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Y=_.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,ft=_.div`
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
`,pt=_.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,mt=_.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,ht=_.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,gt=_.button`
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
`,_t=_.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,X=_.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,vt=_.span`
  font-size: 0.85rem;
  font-weight: 600;
`,yt=_.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,bt=_.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,xt=_.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,St=Object.freeze({}),Ct=()=>!1,wt=(0,I.memo)(({value:e,previewing:t=null,isLocked:n=Ct,prices:r=St,onChange:o,onPreview:c})=>{let l=s();return(0,L.jsx)(mt,{role:`group`,"aria-label":`theme style`,children:pe.map(s=>(0,L.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,L.jsx)(ht,{id:`style-section-${s.id}`,children:s.label}),(0,L.jsx)(pt,{children:s.styles.map(s=>{let u=a[`${s}:${l?.mode}`]??ne(l?.mode,s),{label:d,description:f}=i[s],p=n(s),m=(t??e)===s;return(0,L.jsxs)(gt,{$preview:u,$selected:m,"aria-label":p?`preview ${d} style (locked)`:`use ${d} style`,"aria-pressed":m,onClick:()=>p?c?.(s):o?.(s),type:`button`,children:[(0,L.jsxs)(_t,{"aria-hidden":`true`,$preview:u,children:[(0,L.jsx)(X,{$color:u.color.accent,$glow:!!u.game}),(0,L.jsx)(X,{$color:u.color.good,$width:`1.4rem`}),(0,L.jsx)(X,{$color:u.color.warn})]}),(0,L.jsxs)(vt,{children:[m&&(0,L.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),d]}),(0,L.jsx)(yt,{$preview:u,children:f}),p&&(0,L.jsxs)(xt,{$preview:u,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});wt.displayName=`StylePicker`;var Tt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},Et=_.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Dt=_.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${ie}
`,Z=({label:e,landmark:t=!1,footer:n,children:r})=>I.Children.toArray(r).length===0?null:(0,L.jsxs)(`div`,{role:t?`region`:void 0,"aria-label":t?e:void 0,children:[e&&(0,L.jsx)(Et,{children:e}),(0,L.jsx)(Dt,{children:r}),n]}),Ot=_.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,kt=_.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0.45rem 0.2rem 0;
`,At=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n})=>(0,L.jsx)(kt,{children:t?`No automatic transfer between web and apps.`:e||n?`No automatic transfer between devices or platforms.`:`Progress stays on this device.`}),jt=h`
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
`,Mt=_.button`
  ${jt}
  cursor: pointer;
  ${e=>e.$selected&&h`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Nt=_.div`
  ${jt}
  flex-wrap: wrap;
  gap: 0.35rem 0.45rem;
`,Q=_.div`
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
`,Pt=_.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Ft=_.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow-wrap: anywhere;
`,It=_.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow-wrap: anywhere;
  text-align: end;
`,Lt=_.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;

  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Rt=_.div`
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
`,zt=_(Rt)`
  border-top: 0;
`,Bt=_(Rt)`
  ${e=>e.$panel&&h`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,L.jsx)(Ot,{children:(0,L.jsxs)(Nt,{$danger:r,children:[(0,L.jsx)(Pt,{"aria-hidden":`true`,children:e}),(0,L.jsx)(Ft,{children:t}),i]})}):(0,L.jsx)(Vt,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Vt=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=he(t,{title:t}),d=(0,I.useId)(),f=n!=null&&n!==``;return(0,L.jsxs)(Ot,{children:[(0,L.jsxs)(Mt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-describedby":f?d:void 0,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,L.jsx)(Pt,{"aria-hidden":`true`,children:e}),(0,L.jsx)(Ft,{children:t}),f&&(0,L.jsx)(It,{id:d,children:n}),(0,L.jsx)(Lt,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,L.jsx)(Bt,{$panel:s,children:a}))]})},Ht=(0,I.memo)(function(){let[e,t]=(0,I.useState)(()=>k(T(new Date)));return(0,I.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(k(T(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,L.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,L.jsxs)(B,{"aria-label":`today’s thought`,children:[(0,L.jsx)(`h2`,{children:`Thought for the day`}),(0,L.jsx)(`p`,{children:e})]})}):null}),Ut=({iCloudSync:n,achievementGestures:a,onAchievementGestureChange:o,achievementNotificationSeconds:s,onAchievementNotificationSecondsChange:l,game:u,gameHaptics:d,onReset:f,onResetByteFoundry:h,onRestartPurge:g,onSandboxOpened:_,navSide:v=`left`,onNavSideChange:y,themePreference:b=`system`,onThemePreferenceChange:ne,themeStyle:ie=te,onThemeStyleChange:S,themeEntitlements:C=null,themePreview:w=null,onThemePreviewChange:T,themesForSale:E=oe,tabletSinglePage:ae=!1})=>{let D=n?.backend??null,O=fe(u.state),k=!!u.sandboxActive,A=u.supporterUnlocked,j=!k,[le,M]=(0,I.useState)(``),[P,pe]=(0,I.useState)(null),[me,he]=(0,I.useState)(!1),F=Ye(),R=(0,I.useCallback)(e=>!m(e,C,E),[C,E]),z=Qe(E&&!!S),be=R(ie)?te:ie,U=!!(w&&R(w));(0,I.useEffect)(()=>()=>T?.(null),[T]);let xe=ce(u.state,{kind:`googolReached`}),Se=ce(u.state,{kind:`storageUnlocked`}),W=u.state.prestigeMuseum??{history:[],pinnedIds:[]},G=new Set(W.pinnedIds??[]),K=W.history??[],q=K.filter(e=>G.has(e.id)),J=A?K:K.slice(0,1),Oe=e=>{e.preventDefault();let t=u.redeemUnlockCode(le);t.ok?(M(``),pe({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):pe({error:!0,text:`That code is not valid.`})},ke=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&u.renameSaveSlot(e.id,t)},je=e=>{O&&e.isActive||window.confirm(ee(e))&&u.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},Me=()=>{O||window.confirm(ge())&&u.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[Ne,Pe]=(0,I.useState)(0),Fe=!!N().iapAvailable,Ie=Tt(u.opsSamples??[],`money`),Le=Tt(u.opsSamples??[],`prestigePoints`);return(0,L.jsx)(de,{enabled:ae,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,L.jsxs)(ot,{children:[(0,L.jsx)(r,{title:`Settings`}),(0,L.jsxs)(Z,{label:`Saved Progress`,footer:!k&&(0,L.jsx)(At,{cloudAvailable:!1,iCloudAvailable:!!D,iCloudPending:!!(n&&n.backend===void 0)}),children:[!k&&(0,L.jsx)($,{icon:`💾`,label:`Game slots`,value:u.saveSlots?.find(e=>e.isActive)?.name,children:(0,L.jsxs)(B,{"aria-label":`game slots section`,children:[(0,L.jsx)(`h2`,{children:`Game slots`}),(0,L.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(u.saveSlots??[]).map(e=>(0,L.jsxs)(st,{$active:e.isActive,children:[(0,L.jsxs)(ct,{children:[(0,L.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,L.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:j?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,L.jsxs)(V,{children:[!e.isActive&&(0,L.jsx)(p,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>u.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,L.jsx)(x,{children:`Play`})}),(0,L.jsx)(p,{"aria-label":`rename ${e.name}`,onClick:()=>ke(e),type:`button`,variant:`neutral`,children:(0,L.jsx)(x,{children:`Rename`})}),(0,L.jsx)(p,{"aria-label":`clear ${e.name}`,disabled:O&&e.isActive,onClick:()=>je(e),title:O&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,L.jsx)(x,{children:`Clear…`})})]})]},e.id))]})}),!1,D&&!k&&(0,L.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,L.jsx)(Ce,{backend:D,game:u,sync:n,slotId:u.savesMeta?.activeSlotId??`0`})},u.savesMeta?.activeSlotId),!k&&(0,L.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,L.jsx)(we,{game:u})})]}),(0,L.jsxs)(Z,{label:`Display`,children:[(0,L.jsx)($,{icon:`🎨`,inline:(0,L.jsx)(ft,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,L.jsx)(p,{"aria-label":`use ${e} theme`,"aria-pressed":b===e,onClick:()=>ne?.(e),type:`button`,variant:b===e?`primary`:`neutral`,children:(0,L.jsx)(x,{children:t})},e))}),label:`Theme`}),S&&(0,L.jsx)($,{icon:`✦`,label:`Style`,value:i[be]?.label??i.tens.label,children:(0,L.jsxs)(B,{"aria-label":`style settings`,children:[(0,L.jsx)(re,{as:`h2`,children:`Style`}),(0,L.jsx)(wt,{value:be,previewing:w,isLocked:R,prices:z,onChange:S,onPreview:T}),U&&(0,L.jsx)(it,{style:w,prices:z,onBought:S,onStop:()=>T?.(null)}),E&&!U&&C&&!C.themeBundle&&(0,L.jsx)(at,{price:z.themeBundle}),(0,L.jsxs)(bt,{children:[`Each style has a light and a dark version, picked by Theme above.`,E&&(C?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),F&&(0,L.jsx)($,{icon:`◈`,label:`App Icon`,value:F.label,onOpen:F.refresh,children:(0,L.jsx)(Xe,{setting:F})}),y&&(0,L.jsx)($,{icon:`◫`,label:`Navigation side`,inline:(0,L.jsx)(ft,{role:`group`,"aria-label":`navigation side`,children:ue.map(e=>(0,L.jsx)(p,{"aria-label":`Navigation on the ${e}`,"aria-pressed":v===e,onClick:()=>y(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,L.jsx)(x,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,L.jsxs)(Z,{label:`Feedback`,children:[d?.supported&&(0,L.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,L.jsxs)(B,{"aria-label":`haptic feedback`,children:[(0,L.jsx)(`h2`,{children:`Haptics`}),(0,L.jsxs)(Q,{children:[(0,L.jsx)(`span`,{children:`Taps`}),(0,L.jsx)(e,{type:`button`,$on:d.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":d.taps,onClick:()=>d.change(`taps`,!d.taps)})]}),(0,L.jsxs)(Q,{children:[(0,L.jsx)(`span`,{children:`Game events`}),(0,L.jsx)(e,{type:`button`,$on:d.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":d.events,onClick:()=>d.change(`events`,!d.events)})]})]})}),c.enabled&&l&&(0,L.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${s} s`,children:(0,L.jsxs)(B,{"aria-label":`achievement notification settings`,children:[(0,L.jsx)(`h2`,{children:`Achievement notifications`}),(0,L.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,L.jsx)(_e,{seconds:s,onCommit:l}),o&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(Q,{children:[(0,L.jsx)(`span`,{children:`Swipe to dismiss`}),(0,L.jsx)(e,{type:`button`,$on:a.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":a.swipeDismiss,onClick:()=>o(`swipeDismiss`,!a.swipeDismiss)})]}),(0,L.jsxs)(Q,{children:[(0,L.jsx)(`span`,{children:`Tap to expand`}),(0,L.jsx)(e,{type:`button`,$on:a.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":a.tapExpand,onClick:()=>o(`tapExpand`,!a.tapExpand)})]})]})]})})]}),(0,L.jsxs)(Z,{label:`Game Tools`,children:[k&&(0,L.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,L.jsx)(Te,{restoreBackup:u.restoreSandboxBackup,unlocked:A})}),!k&&(0,L.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,L.jsx)(De,{changeSandbox:u.changeSandbox,onOpened:_,purchaseRevision:Ne,slotId:u.savesMeta?.activeSlotId??`0`},u.savesMeta?.activeSlotId)}),xe&&(0,L.jsx)($,{icon:`📜`,label:`System log`,value:A?`${K.length}`:`Locked`,children:(0,L.jsxs)(B,{"aria-label":`system log section`,children:[(0,L.jsx)(`h2`,{children:`System log`}),A?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),q.length>0&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(Y,{children:`Pinned`}),(0,L.jsx)(lt,{"aria-label":`pinned purge entries`,children:q.map(e=>(0,L.jsxs)(ut,{children:[(0,L.jsxs)(`div`,{children:[(0,L.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,L.jsx)(`div`,{children:(0,L.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,t(e.moneyBits)]})})]}),(0,L.jsx)(p,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>u.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,L.jsx)(x,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,L.jsx)(Y,{children:`Recent history`}),J.length===0?(0,L.jsx)(Y,{children:`No purges recorded yet.`}):(0,L.jsx)(lt,{"aria-label":`system log history`,children:J.map(e=>(0,L.jsxs)(ut,{children:[(0,L.jsxs)(`div`,{children:[(0,L.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,L.jsx)(`div`,{children:(0,L.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,se(e.moneyBits)]})})]}),G.has(e.id)?(0,L.jsx)(p,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>u.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,L.jsx)(x,{children:`Unpin`})}):(0,L.jsx)(p,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:G.size>=10,onClick:()=>u.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,L.jsx)(x,{children:`Pin`})})]},e.id))})]}):(0,L.jsxs)(Y,{children:[`History still records in the background.`,j&&` Unlock Supporter to browse past purges and pin up to 10.`,K.length>0&&` Latest: Purge #${K[0].purgeNumber} (+${K[0].pointsAwarded} PP).`]})]})}),Se&&(0,L.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>u.actions.recordEasterEgg?.(`taskManagerOpened`),value:A?null:`Locked`,children:(0,L.jsxs)(B,{"aria-label":`task manager section`,children:[(0,L.jsx)(`h2`,{children:`Task Manager`}),A?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,t(u.state.resources?.base??0),` · PP: `,u.state.purge?.points??0]}),(0,L.jsx)(Y,{children:`Bits`}),(0,L.jsx)(dt,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,L.jsx)(`path`,{d:Ie||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,L.jsx)(Y,{children:`Purge Points`}),(0,L.jsx)(dt,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,L.jsx)(`path`,{d:Le||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,L.jsx)(Y,{children:j?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,L.jsxs)(Z,{label:`Purchases`,landmark:!0,children:[!1,j&&(0,L.jsx)($,{icon:`💛`,label:`Supporter`,value:A?`Unlocked`:`Free`,children:(0,L.jsxs)(B,{"aria-label":`supporter pack section`,children:[(0,L.jsx)(`h2`,{children:`Supporter pack`}),(0,L.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),A?(0,L.jsxs)(H,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(Y,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,L.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,L.jsxs)(ve,{onSubmit:Oe,children:[(0,L.jsx)(ye,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>M(e.target.value),placeholder:`Enter unlock code`,value:le}),(0,L.jsx)(p,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,L.jsx)(x,{children:`Redeem code`})})]})]}),P&&(0,L.jsx)(H,{$error:P.error,children:P.text})]})}),Fe&&(0,L.jsx)(Ot,{children:(0,L.jsx)(zt,{children:(0,L.jsx)(Ae,{kind:`restore`,onRestored:()=>Pe(e=>e+1)})})})]}),(0,L.jsxs)(Z,{label:`About`,children:[(0,L.jsx)($,{icon:`ℹ`,label:`About TENS`,children:(0,L.jsx)(Ue,{})}),(0,L.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,L.jsx)(Ee,{onTermsSkimmed:()=>u.actions.recordEasterEgg?.(`termsSkimmed`)})}),(0,L.jsx)(Ht,{})]}),(0,L.jsx)(Z,{children:(0,L.jsx)($,{danger:!0,icon:`⚠`,label:k?`Reset Sandbox…`:`Reset & erase…`,children:(0,L.jsxs)(B,{"aria-label":`danger zone`,children:[(0,L.jsx)(`h2`,{children:k?`Reset Sandbox`:`Reset & erase`}),(0,L.jsx)(`p`,{children:k?`Reset Sandbox progress and start from the Byte Foundry.`:(0,L.jsxs)(L.Fragment,{children:[`Erase progress in “`,u.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,L.jsxs)(p,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:O,onClick:f,title:O?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,L.jsxs)(x,{children:[`↺ `,k?`Reset Sandbox…`:`Reset current game…`]}),(0,L.jsx)(re,{id:`settings-reset-description`,children:k?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),u.state.intro?.mainGameUnlocked&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,L.jsx)(p,{"aria-label":`Restart current Purge`,disabled:O,onClick:g,title:O?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,L.jsx)(x,{children:`↺ Restart current Purge…`})})]}),(0,L.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,L.jsxs)(p,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:O,onClick:h,title:O?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,L.jsx)(x,{children:`↺ Reformat Byte Foundry…`}),(0,L.jsx)(re,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!k&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,L.jsx)(p,{"aria-label":`Erase all game progress`,disabled:O||!1,onClick:Me,title:O?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,L.jsx)(x,{children:`Erase all game progress…`})})]})]})})})]})})};export{At as ProgressPortabilityNote,wt as StylePicker,Ut as default};