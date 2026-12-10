import{B as e,F as t,G as n,H as r,I as i,K as a,L as o,P as s,Q as c,R as l,U as u,V as d,W as f,et as p,f as m,i as ee,l as h,m as g,p as _,q as v,r as te,s as y,t as ne,u as re,z as ie}from"./index-DDua9QSS.js";import{i as b,t as x}from"./react-sySUN5R7.js";import{Go as ae,Jo as oe,Ko as se,Uo as ce,ac as S,er as le,h as C,ic as w,m as T,n as ue,na as de,o as E,pa as fe,s as D,sc as O,u as pe,xi as me}from"./PageHeader-DWDp6uiX.js";import{t as k}from"./StatCard-D78ltCC8.js";var A=b(x(),1),j=C(),M=S.input`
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
`,he=S.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ge({seconds:e,onCommit:t}){let n=(0,A.useRef)(null),[r,i]=(0,A.useState)(null),a=r??e;return(0,A.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(M,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,j.jsxs)(he,{"aria-hidden":`true`,children:[(0,j.jsxs)(`span`,{children:[3,` s`]}),(0,j.jsxs)(`strong`,{children:[a,` s`]}),(0,j.jsxs)(`span`,{children:[15,` s`]})]})]})}var N=S(k)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,P=S.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,_e=S.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ve=S.input`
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
`,F=S.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,I=S.textarea`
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
`,L={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},ye=({game:e})=>{let[t,n]=(0,A.useState)(``),[r,i]=(0,A.useState)(null);return(0,j.jsxs)(N,{"aria-label":`back up progress section`,children:[(0,j.jsx)(`h2`,{children:`Back up progress`}),(0,j.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,j.jsxs)(P,{children:[(0,j.jsx)(E,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,j.jsx)(D,{children:`Copy backup`})}),(0,j.jsx)(E,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,j.jsx)(D,{children:`Download file`})})]}),t&&(0,j.jsx)(I,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,j.jsx)(F,{$error:r.error,role:`status`,children:r.text})]})},be=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,A.useState)(``),[i,a]=(0,A.useState)(null),[o,s]=(0,A.useState)(!1),c=(0,A.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:L[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,j.jsxs)(N,{"aria-label":`sandbox tools section`,children:[(0,j.jsx)(`h2`,{children:`Restore backup`}),(0,j.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(I,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,j.jsxs)(P,{children:[(0,j.jsx)(E,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,j.jsx)(D,{children:`Choose file…`})}),(0,j.jsx)(E,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,j.jsx)(D,{children:`Restore backup`})}),(0,j.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,j.jsx)(F,{$error:i.error,role:`status`,children:i.text})]}):(0,j.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},xe=S.div`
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
`,Se=({onTermsSkimmed:e,service:t=o()})=>{let[n,r]=(0,A.useState)(!1),[i,a]=(0,A.useState)(!1),[s,c]=(0,A.useState)(!1);(0,A.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),c(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),c(!e.ok)}catch{c(!0)}finally{a(!1)}},u=(0,A.useRef)(null),f=(0,A.useRef)(!1),p=(0,A.useRef)(e);return p.current=e,(0,A.useEffect)(()=>{let e=()=>{u.current!==null&&(document.visibilityState===`hidden`?f.current=!0:(f.current&&Date.now()-u.current<=3e3&&p.current?.(),u.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,j.jsxs)(N,{"aria-label":`legal section`,children:[(0,j.jsx)(`h2`,{children:`Legal`}),(0,j.jsxs)(xe,{children:[(0,j.jsx)(`a`,{href:ie,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,j.jsx)(`a`,{href:d,onClick:()=>{u.current=Date.now(),f.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,j.jsx)(E,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,j.jsx)(D,{children:`Ad privacy options`})}),s&&(0,j.jsx)(F,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Ce=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,A.useState)(!1),[o,c]=(0,A.useState)(!0),[l,u]=(0,A.useState)(!1),[d,f]=(0,A.useState)(!1),[p,m]=(0,A.useState)(``),[ee,h]=(0,A.useState)(!1);(0,A.useEffect)(()=>{let e=!0;return Promise.all([ne(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let g=async n=>{h(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,j.jsxs)(N,{"aria-label":`sandbox section`,children:[(0,j.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&o&&(0,j.jsxs)(P,{children:[i&&(0,j.jsx)(E,{disabled:d,onClick:()=>g(`resume`),type:`button`,variant:`primary`,children:(0,j.jsx)(D,{children:`Resume Sandbox`})}),(0,j.jsx)(E,{disabled:d,onClick:()=>i?h(!0):g(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,j.jsx)(D,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,j.jsx)(F,{$error:!0,role:`status`,children:p}),(0,j.jsx)(s,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>h(!1),onConfirm:()=>g(`replace`),open:ee,title:`Replace Sandbox?`,children:(0,j.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},we=S(E)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,Te=S.span`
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
`,Ee=({kind:e,price:t,service:n=o(),onRestored:r})=>{let[i,a]=(0,A.useState)(!1),[s,c]=(0,A.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),c(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(P,{children:(0,j.jsx)(E,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,j.jsx)(D,{children:i?`Restoring…`:d})})}),s&&(0,j.jsx)(F,{$error:s.error,role:`status`,children:s.text})]}):(0,j.jsxs)(`div`,{children:[(0,j.jsx)(we,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,j.jsxs)(Te,{children:[d,t&&(0,j.jsx)(`small`,{children:t})]})}),s&&(0,j.jsx)(F,{$error:s.error,role:`status`,children:s.text})]})},De=p(),R=`https://www.mohanpednekar.com/projects/tens/`,z=`${R}just-one-more-upgrade.mp4`,B=S.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,Oe=S.span`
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
`,ke=S.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,Ae=S.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,V=S.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,H=S.div`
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
`,U=S.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,je=S.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,W=S.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Me=({service:t=o(),version:n=re})=>{let[r,i]=(0,A.useState)([]),[a,s]=(0,A.useState)(!1),[l,u]=(0,A.useState)(!1),[d,f]=(0,A.useState)(!1),p=(0,A.useId)(),m=(0,A.useRef)(null);return(0,A.useEffect)(()=>{if(!t.iapAvailable)return;let e=!0,n=0,r=()=>{let r=++n;t.getSupportOffers().then(t=>{e&&r===n&&i(t)}).catch(()=>{})},a=t.subscribeEntitlements(r);return r(),()=>{e=!1,a()}},[t]),(0,j.jsxs)(N,{"aria-label":`about section`,children:[(0,j.jsx)(`h2`,{children:`About`}),(0,j.jsxs)(B,{children:[(0,j.jsx)(Oe,{"aria-hidden":`true`,children:`10`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(ke,{children:`TENS`}),(0,j.jsx)(Ae,{children:`The Exponential Number Sequence`}),(0,j.jsxs)(Ae,{children:[`Made by Mohan Pednekar · Version `,n]})]})]}),(0,j.jsxs)(V,{children:[(0,j.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,j.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,j.jsxs)(H,{children:[(0,j.jsx)(`button`,{type:`button`,onClick:()=>s(!0),children:`What’s new`}),(0,j.jsx)(`a`,{href:R,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,j.jsx)(`a`,{href:`${e}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),c.getPlatform()===`ios`&&(0,j.jsx)(`button`,{type:`button`,"aria-expanded":l,"aria-controls":p,onClick:()=>{l?u(!1):((0,De.flushSync)(()=>{f(!1),u(!0)}),m.current?.play()?.catch(()=>{}))},children:l?`Close trailer`:`Watch trailer`})]}),(0,j.jsxs)(`div`,{id:p,hidden:!l,children:[l&&(0,j.jsx)(U,{ref:m,"aria-label":`TENS trailer`,src:z,controls:!0,playsInline:!0,preload:`none`,hidden:d,onError:()=>f(!0)}),l&&d&&(0,j.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),r.length>0&&(0,j.jsxs)(je,{"aria-label":`Support TENS`,role:`group`,children:[(0,j.jsx)(`h3`,{children:`Support TENS`}),(0,j.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,j.jsx)(W,{children:r.map(({key:e,price:n})=>(0,j.jsx)(Ee,{kind:e===`sponsorTip`?`sponsor`:`fund`,price:n,service:t},e))})]}),a&&(0,j.jsx)(h,{version:n,initialView:`full`,onClose:()=>s(!1)})]})},Ne=Object.freeze([...l.map(r),`themeBundle`]),Pe=(e,t=o())=>{let[n,r]=(0,A.useState)({});return(0,A.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Ne)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},Fe=S.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Ie=`The store could not complete that. Please try again.`,G=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,K=e=>e?`All themes · ${e}`:`All themes`,q=(e,t)=>{let[n,r]=(0,A.useState)(!1),[i,a]=(0,A.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Ie})}catch{a({error:!0,text:Ie})}finally{r(!1)}}}},Le=({style:e,prices:t={},onBought:n,onStop:i,service:a=o()})=>{let{busy:s,status:c,setStatus:l,run:u}=q(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:d}=f[e],p=t[r(e)];return(0,A.useEffect)(()=>{l(null)},[e,l]),(0,j.jsxs)(Fe,{"aria-label":`theme shop`,children:[(0,j.jsxs)(F,{children:[`Previewing `,d,`. Buy it to keep it, or get every style with All themes.`]}),(0,j.jsxs)(P,{children:[(0,j.jsx)(E,{"aria-label":`buy ${d} style`,disabled:s,onClick:()=>u(()=>a.purchase(r(e))),type:`button`,variant:`primary`,children:(0,j.jsx)(D,{children:p?`Buy ${d} · ${p}`:`Buy ${d}`})}),(0,j.jsx)(E,{"aria-label":`buy all themes`,disabled:s,onClick:()=>u(()=>a.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,j.jsx)(D,{children:K(t.themeBundle)})})]}),(0,j.jsxs)(P,{children:[(0,j.jsx)(E,{"aria-label":`restore purchases`,disabled:s,onClick:()=>u(()=>a.restore()),type:`button`,variant:`ghost`,children:(0,j.jsx)(D,{children:`Restore purchases`})}),(0,j.jsx)(E,{"aria-label":`stop preview`,disabled:s,onClick:()=>i?.(),type:`button`,variant:`ghost`,children:(0,j.jsx)(D,{children:`Stop preview`})})]}),(0,j.jsx)(F,{children:G}),c&&(0,j.jsx)(F,{$error:c.error,role:`status`,children:c.text})]})},Re=({price:e,service:t=o()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,A.useState)(!1),{busy:a,status:s,run:c}=q(()=>i(!0),n);return r?(0,j.jsx)(F,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,j.jsxs)(Fe,{"aria-label":`all themes`,children:[(0,j.jsx)(P,{children:(0,j.jsx)(E,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,j.jsx)(D,{children:K(e)})})}),(0,j.jsx)(F,{children:G}),s&&(0,j.jsx)(F,{$error:s.error,role:`status`,children:s.text})]})},ze=S.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Be=S(P)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Ve=S.div`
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
`,He=S.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ue=S.li`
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
`,We=S.svg`
  display: block;
  height: 64px;
  width: 100%;
`,J=S.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Ge=S.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,Ke=S.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,qe=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,Je=S.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Ye=S.button`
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
`,Xe=S.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,Y=S.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Ze=S.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Qe=S.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,$e=S.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,et=S.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,tt=Object.freeze({}),nt=()=>!1,X=(0,A.memo)(({value:e,previewing:t=null,isLocked:r=nt,prices:i=tt,onChange:o,onPreview:s})=>{let c=O();return(0,j.jsx)(qe,{role:`group`,"aria-label":`theme style`,children:n.map(n=>(0,j.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${n.id}`,children:[(0,j.jsx)(Je,{id:`style-section-${n.id}`,children:n.label}),(0,j.jsx)(Ke,{children:n.styles.map(n=>{let l=v[`${n}:${c?.mode}`]??a(c?.mode,n),{label:u,description:d}=f[n],p=r(n),m=(t??e)===n;return(0,j.jsxs)(Ye,{$preview:l,$selected:m,"aria-label":p?`preview ${u} style (locked)`:`use ${u} style`,"aria-pressed":m,onClick:()=>p?s?.(n):o?.(n),type:`button`,children:[(0,j.jsxs)(Xe,{"aria-hidden":`true`,$preview:l,children:[(0,j.jsx)(Y,{$color:l.color.accent,$glow:!!l.game}),(0,j.jsx)(Y,{$color:l.color.good,$width:`1.4rem`}),(0,j.jsx)(Y,{$color:l.color.warn})]}),(0,j.jsxs)(Ze,{children:[m&&(0,j.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),u]}),(0,j.jsx)(Qe,{$preview:l,children:d}),p&&(0,j.jsxs)(et,{$preview:l,children:[`🔒 `,i[`theme:${n}`]??`Locked`]})]},n)})})]},n.id))})});X.displayName=`StylePicker`;var rt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},it=S.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,at=S.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${T}
`,Z=({label:e,danger:t=!1,children:n})=>A.Children.toArray(n).length===0?null:(0,j.jsxs)(`div`,{children:[(0,j.jsx)(it,{$danger:t,children:e}),(0,j.jsx)(at,{children:n})]}),ot=S.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,st=w`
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
`,ct=S.button`
  ${st}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,lt=S.div`
  ${st}
`,Q=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,ut=S.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,dt=S.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ft=S.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,pt=S.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,mt=S.div`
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
`,ht=S(mt)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,A.useState)(!1);return i?(0,j.jsx)(ot,{children:(0,j.jsxs)(lt,{$danger:r,children:[(0,j.jsx)(ut,{"aria-hidden":`true`,children:e}),(0,j.jsx)(dt,{children:t}),i]})}):(0,j.jsxs)(ot,{children:[(0,j.jsxs)(ct,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,j.jsx)(ut,{"aria-hidden":`true`,children:e}),(0,j.jsx)(dt,{children:t}),n!=null&&n!==``&&(0,j.jsx)(ft,{children:n}),(0,j.jsx)(pt,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,j.jsx)(mt,{children:o})]})},gt=(0,A.memo)(function(){let[e,t]=(0,A.useState)(()=>_(m(new Date)));return(0,A.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(_(m(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,j.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,j.jsxs)(N,{"aria-label":`today’s thought`,children:[(0,j.jsx)(`h2`,{children:`Thought for the day`}),(0,j.jsx)(`p`,{children:e})]})}):null}),_t=({achievementGestures:e,onAchievementGestureChange:n,achievementNotificationSeconds:r,onAchievementNotificationSecondsChange:a,game:c,gameHaptics:l,onReset:d,onResetByteFoundry:p,onRestartPurge:m,onSandboxOpened:h,layoutMode:_=`auto`,onLayoutModeChange:v,themePreference:ne=`system`,onThemePreferenceChange:re,themeStyle:ie=u,onThemeStyleChange:b,themeEntitlements:x=null,themePreview:S=null,onThemePreviewChange:C,themesForSale:w=t})=>{let T=fe(c.state),O=!!c.sandboxActive,k=c.supporterUnlocked,M=!O,[he,I]=(0,A.useState)(``),[L,xe]=(0,A.useState)(null),[we,Te]=(0,A.useState)(!1),[De,R]=(0,A.useState)(!1),z=(0,A.useCallback)(e=>!i(e,x,w),[x,w]),B=Pe(w&&!!b),Oe=z(ie)?u:ie,ke=!!(S&&z(S));(0,A.useEffect)(()=>()=>C?.(null),[C]);let Ae=c.state.era?.count??0,V=c.state.eons?.balance??0,H=de(c.state),U=le(c.state),je=c.state.purge?.points??0,W=e=>e===1?`Kernel`:`Kernels`,Ne=me(c.state,{kind:`rebootReached`}),Fe=me(c.state,{kind:`googolReached`}),Ie=me(c.state,{kind:`storageUnlocked`}),G=c.state.prestigeMuseum??{history:[],pinnedIds:[]},K=new Set(G.pinnedIds??[]),q=G.history??[],Ke=q.filter(e=>K.has(e.id)),qe=k?q:q.slice(0,1),Je=e=>{e.preventDefault();let t=c.redeemUnlockCode(he);t.ok?(I(``),xe({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):xe({error:!0,text:`That code is not valid.`})},Ye=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&c.renameSaveSlot(e.id,t)},Xe=e=>{T&&e.isActive||window.confirm(te(e))&&c.clearSlot(e.id)},Y=()=>{T||window.confirm(ee())&&c.eraseAllSaveProgress()},Ze=()=>{de(c.state)&&(c.actions.eraAscend(),R(!1))},[Qe,et]=(0,A.useState)(0),tt=!!o().iapAvailable,nt=rt(c.opsSamples??[],`money`),it=rt(c.opsSamples??[],`prestigePoints`);return(0,j.jsxs)(ze,{children:[(0,j.jsx)(ue,{title:`Settings`}),(0,j.jsxs)(Z,{label:`Game`,children:[O&&(0,j.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,j.jsx)(be,{restoreBackup:c.restoreSandboxBackup,unlocked:k})}),!O&&(0,j.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,j.jsx)(Ce,{changeSandbox:c.changeSandbox,onOpened:h,purchaseRevision:Qe,slotId:c.savesMeta?.activeSlotId??`0`},c.savesMeta?.activeSlotId)}),!1,M&&(0,j.jsx)($,{icon:`💛`,label:`Supporter`,value:k?`Unlocked`:`Free`,children:(0,j.jsxs)(N,{"aria-label":`supporter pack section`,children:[(0,j.jsx)(`h2`,{children:`Supporter pack`}),(0,j.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),k?(0,j.jsxs)(F,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(J,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,j.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,j.jsxs)(_e,{onSubmit:Je,children:[(0,j.jsx)(ve,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>I(e.target.value),placeholder:`Enter unlock code`,value:he}),(0,j.jsx)(E,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,j.jsx)(D,{children:`Redeem code`})})]})]}),L&&(0,j.jsx)(F,{$error:L.error,children:L.text})]})}),!O&&(0,j.jsx)($,{icon:`💾`,label:`Game slots`,value:c.saveSlots?.find(e=>e.isActive)?.name,children:(0,j.jsxs)(N,{"aria-label":`game slots section`,children:[(0,j.jsx)(`h2`,{children:`Game slots`}),(0,j.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(c.saveSlots??[]).map(e=>(0,j.jsxs)(Be,{$active:e.isActive,children:[(0,j.jsxs)(Ve,{children:[(0,j.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,j.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:M?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,j.jsxs)(P,{children:[!e.isActive&&(0,j.jsx)(E,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>c.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,j.jsx)(D,{children:`Play`})}),(0,j.jsx)(E,{"aria-label":`rename ${e.name}`,onClick:()=>Ye(e),type:`button`,variant:`neutral`,children:(0,j.jsx)(D,{children:`Rename`})}),(0,j.jsx)(E,{"aria-label":`clear ${e.name}`,disabled:T&&e.isActive,onClick:()=>Xe(e),title:T&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,j.jsx)(D,{children:`Clear…`})})]})]},e.id))]})}),Ne&&(0,j.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${V} ${W(V)}`,children:(0,j.jsxs)(N,{"aria-label":`reboot section`,children:[(0,j.jsx)(`h2`,{children:`Reboot`}),(0,j.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,j.jsxs)(P,{children:[(0,j.jsx)(`span`,{children:`Reboots`}),(0,j.jsx)(`strong`,{children:Ae})]}),(0,j.jsxs)(P,{children:[(0,j.jsx)(`span`,{children:`Kernels`}),(0,j.jsxs)(`strong`,{children:[V,` `,W(V)]})]}),(0,j.jsx)(`p`,{children:H?`Ready — next Reboot awards ${U} ${W(U)}.`:`Requires 1 Googol PP unspent (you have ${ce(je)} PP).`}),(0,j.jsx)(E,{"aria-label":H?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!H,onClick:()=>R(!0),type:`button`,variant:`prestige`,children:(0,j.jsx)(D,{children:`⏻ Reboot…`})})]})}),Fe&&(0,j.jsx)($,{icon:`📜`,label:`System log`,value:k?`${q.length}`:`🔒`,children:(0,j.jsxs)(N,{"aria-label":`system log section`,children:[(0,j.jsx)(`h2`,{children:`System log`}),k?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ke.length>0&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(J,{children:`Pinned`}),(0,j.jsx)(He,{"aria-label":`pinned purge entries`,children:Ke.map(e=>(0,j.jsxs)(Ue,{children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,j.jsx)(`div`,{children:(0,j.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,se(e.moneyBits)]})})]}),(0,j.jsx)(E,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>c.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,j.jsx)(D,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,j.jsx)(J,{children:`Recent history`}),qe.length===0?(0,j.jsx)(J,{children:`No purges recorded yet.`}):(0,j.jsx)(He,{"aria-label":`system log history`,children:qe.map(e=>(0,j.jsxs)(Ue,{children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,j.jsx)(`div`,{children:(0,j.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ae(e.moneyBits)]})})]}),K.has(e.id)?(0,j.jsx)(E,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>c.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,j.jsx)(D,{children:`Unpin`})}):(0,j.jsx)(E,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:K.size>=10,onClick:()=>c.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,j.jsx)(D,{children:`Pin`})})]},e.id))})]}):(0,j.jsxs)(J,{children:[`History still records in the background.`,M&&` Unlock Supporter to browse past purges and pin up to 10.`,q.length>0&&` Latest: Purge #${q[0].purgeNumber} (+${q[0].pointsAwarded} PP).`]})]})}),Ie&&(0,j.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>c.actions.recordEasterEgg?.(`taskManagerOpened`),value:k?null:`🔒`,children:(0,j.jsxs)(N,{"aria-label":`task manager section`,children:[(0,j.jsx)(`h2`,{children:`Task Manager`}),k?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,se(c.state.resources?.base??0),` · PP: `,c.state.purge?.points??0]}),(0,j.jsx)(J,{children:`Bits`}),(0,j.jsx)(We,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,j.jsx)(`path`,{d:nt||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,j.jsx)(J,{children:`Purge Points`}),(0,j.jsx)(We,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,j.jsx)(`path`,{d:it||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,j.jsx)(J,{children:M?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,j.jsxs)(Z,{label:`Data`,children:[!1,!O&&(0,j.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,j.jsx)(ye,{game:c})}),tt&&(0,j.jsx)(ot,{children:(0,j.jsx)(ht,{children:(0,j.jsx)(Ee,{kind:`restore`,onRestored:()=>et(e=>e+1)})})}),(0,j.jsx)($,{icon:`ℹ`,label:`About`,children:(0,j.jsx)(Me,{})}),(0,j.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,j.jsx)(Se,{onTermsSkimmed:()=>c.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,j.jsxs)(Z,{label:`Display`,children:[(0,j.jsx)(gt,{}),l?.supported&&(0,j.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,j.jsxs)(N,{"aria-label":`haptic feedback`,children:[(0,j.jsx)(`h2`,{children:`Haptics`}),(0,j.jsxs)(Q,{children:[(0,j.jsx)(`span`,{children:`Taps`}),(0,j.jsx)(y,{type:`button`,$on:l.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":l.taps,onClick:()=>l.change(`taps`,!l.taps)})]}),(0,j.jsxs)(Q,{children:[(0,j.jsx)(`span`,{children:`Game events`}),(0,j.jsx)(y,{type:`button`,$on:l.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":l.events,onClick:()=>l.change(`events`,!l.events)})]})]})}),oe.enabled&&a&&(0,j.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${r} s`,children:(0,j.jsxs)(N,{"aria-label":`achievement notification settings`,children:[(0,j.jsx)(`h2`,{children:`Achievements`}),(0,j.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,j.jsx)(ge,{seconds:r,onCommit:a}),n&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(Q,{children:[(0,j.jsx)(`span`,{children:`Swipe to dismiss`}),(0,j.jsx)(y,{type:`button`,$on:e.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":e.swipeDismiss,onClick:()=>n(`swipeDismiss`,!e.swipeDismiss)})]}),(0,j.jsxs)(Q,{children:[(0,j.jsx)(`span`,{children:`Tap to expand`}),(0,j.jsx)(y,{type:`button`,$on:e.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":e.tapExpand,onClick:()=>n(`tapExpand`,!e.tapExpand)})]})]})]})}),(0,j.jsx)($,{icon:`🎨`,inline:(0,j.jsx)(Ge,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,j.jsx)(E,{"aria-label":`use ${e} theme`,"aria-pressed":ne===e,onClick:()=>re?.(e),type:`button`,variant:ne===e?`primary`:`neutral`,children:(0,j.jsx)(D,{children:t})},e))}),label:`Theme`}),b&&(0,j.jsx)($,{icon:`✦`,label:`Style`,value:f[Oe]?.label??f.tens.label,children:(0,j.jsxs)(N,{"aria-label":`style settings`,children:[(0,j.jsx)(pe,{as:`h2`,children:`Style`}),(0,j.jsx)(X,{value:Oe,previewing:S,isLocked:z,prices:B,onChange:b,onPreview:C}),ke&&(0,j.jsx)(Le,{style:S,prices:B,onBought:b,onStop:()=>C?.(null)}),w&&!ke&&x&&!x.themeBundle&&(0,j.jsx)(Re,{price:B.themeBundle}),(0,j.jsxs)($e,{children:[`Each style has a light and a dark version, picked by Theme above.`,w&&(x?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),v&&(0,j.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,j.jsx)(Ge,{role:`group`,"aria-label":`layout preference`,children:g.map(e=>(0,j.jsx)(E,{"aria-label":`use ${e} layout`,"aria-pressed":_===e,onClick:()=>v(e),type:`button`,variant:_===e?`primary`:`neutral`,children:(0,j.jsx)(D,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,j.jsx)(Z,{danger:!0,label:`Danger zone`,children:(0,j.jsx)($,{danger:!0,icon:`⚠`,label:O?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,j.jsxs)(N,{"aria-label":`danger zone`,children:[(0,j.jsx)(`h2`,{children:`Danger zone`}),(0,j.jsx)(`p`,{children:O?`Reset Sandbox progress and start from the Byte Foundry.`:(0,j.jsxs)(j.Fragment,{children:[`Erase progress in “`,c.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,j.jsxs)(E,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:T,onClick:d,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,j.jsxs)(D,{children:[`↺ `,O?`Reset Sandbox…`:`Reset current game…`]}),(0,j.jsx)(pe,{id:`settings-reset-description`,children:O?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),c.state.intro?.mainGameUnlocked&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,j.jsx)(E,{"aria-label":`Restart current Purge`,disabled:T,onClick:m,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,j.jsx)(D,{children:`↺ Restart current Purge…`})})]}),(0,j.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,j.jsxs)(E,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:T,onClick:p,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,j.jsx)(D,{children:`↺ Reformat Byte Foundry…`}),(0,j.jsx)(pe,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!O&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,j.jsx)(E,{"aria-label":`Erase all game progress`,disabled:T||!1,onClick:Y,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,j.jsx)(D,{children:`Erase all game progress…`})})]})]})})}),(0,j.jsxs)(s,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>R(!1),onConfirm:Ze,open:De,title:`Reboot?`,children:[(0,j.jsxs)(`p`,{children:[`Awards `,U,` `,W(U),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{X as StylePicker,_t as default};