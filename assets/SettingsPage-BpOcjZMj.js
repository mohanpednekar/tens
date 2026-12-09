import{B as e,F as t,G as n,H as r,I as i,K as a,L as o,P as s,Q as c,R as l,U as u,V as d,W as f,c as p,et as m,f as h,i as g,l as _,m as ee,p as v,q as te,r as ne,t as y,u as re,z as ie}from"./index-BdIjr5LW.js";import{i as b,t as x}from"./react-sySUN5R7.js";import{Go as ae,Ho as oe,Wo as se,ac as S,er as ce,h as C,m as w,n as le,na as ue,nc as T,o as E,pa as de,qo as fe,rc as D,s as O,u as pe,xi as me}from"./PageHeader-3XM0EYdl.js";import{t as k}from"./StatCard-DBziEcDL.js";var A=b(x(),1),j=C(),M=D.input`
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
`,he=D.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ge({seconds:e,onCommit:t}){let n=(0,A.useRef)(null),[r,i]=(0,A.useState)(null),a=r??e;return(0,A.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(M,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,j.jsxs)(he,{"aria-hidden":`true`,children:[(0,j.jsxs)(`span`,{children:[3,` s`]}),(0,j.jsxs)(`strong`,{children:[a,` s`]}),(0,j.jsxs)(`span`,{children:[15,` s`]})]})]})}var N=D(k)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,P=D.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,_e=D.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ve=D.input`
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
`,F=D.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,ye=D.textarea`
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
`,I={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},be=({game:e})=>{let[t,n]=(0,A.useState)(``),[r,i]=(0,A.useState)(null),a=(0,A.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:I[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,j.jsxs)(N,{"aria-label":`backup and restore section`,children:[(0,j.jsx)(`h2`,{children:`Backup / Restore`}),(0,j.jsx)(ye,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,j.jsxs)(P,{children:[(0,j.jsx)(E,{onClick:o,type:`button`,children:(0,j.jsx)(O,{children:`Copy backup`})}),(0,j.jsx)(E,{onClick:s,type:`button`,children:(0,j.jsx)(O,{children:`Download file`})}),(0,j.jsx)(E,{onClick:()=>a.current?.click(),type:`button`,children:(0,j.jsx)(O,{children:`Choose file…`})}),(0,j.jsx)(E,{onClick:()=>c(t),type:`button`,children:(0,j.jsx)(O,{children:`Import`})}),(0,j.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,j.jsx)(F,{$error:r.error,children:r.text})]})},L=D.div`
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
`,xe=({onTermsSkimmed:e})=>{let t=(0,A.useRef)(null),n=(0,A.useRef)(!1),r=(0,A.useRef)(e);return r.current=e,(0,A.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?n.current=!0:(n.current&&Date.now()-t.current<=3e3&&r.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,j.jsxs)(N,{"aria-label":`legal section`,children:[(0,j.jsx)(`h2`,{children:`Legal`}),(0,j.jsxs)(L,{children:[(0,j.jsx)(`a`,{href:ie,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,j.jsx)(`a`,{href:d,onClick:()=>{t.current=Date.now(),n.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},Se=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,A.useState)(!1),[o,c]=(0,A.useState)(!0),[l,u]=(0,A.useState)(!1),[d,f]=(0,A.useState)(!1),[p,m]=(0,A.useState)(``),[h,g]=(0,A.useState)(!1);(0,A.useEffect)(()=>{let e=!0;return Promise.all([y(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let _=async n=>{g(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,j.jsxs)(N,{"aria-label":`sandbox section`,children:[(0,j.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&o&&(0,j.jsxs)(P,{children:[i&&(0,j.jsx)(E,{disabled:d,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,j.jsx)(O,{children:`Resume Sandbox`})}),(0,j.jsx)(E,{disabled:d,onClick:()=>i?g(!0):_(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,j.jsx)(O,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,j.jsx)(F,{$error:!0,role:`status`,children:p}),(0,j.jsx)(s,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:h,title:`Replace Sandbox?`,children:(0,j.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Ce=D(E)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,we=D.span`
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
`,Te=({kind:e,price:t,service:n=o(),onRestored:r})=>{let[i,a]=(0,A.useState)(!1),[s,c]=(0,A.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),c(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(P,{children:(0,j.jsx)(E,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,j.jsx)(O,{children:i?`Restoring…`:d})})}),s&&(0,j.jsx)(F,{$error:s.error,role:`status`,children:s.text})]}):(0,j.jsxs)(`div`,{children:[(0,j.jsx)(Ce,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,j.jsxs)(we,{children:[d,t&&(0,j.jsx)(`small`,{children:t})]})}),s&&(0,j.jsx)(F,{$error:s.error,role:`status`,children:s.text})]})},Ee=m(),R=`https://www.mohanpednekar.com/projects/tens/`,z=`${R}just-one-more-upgrade.mp4`,B=D.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,V=D.span`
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
`,De=D.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,Oe=D.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,H=D.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,U=D.div`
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
`,W=D.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,ke=D.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,G=D.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ae=({service:t=o(),version:n=re})=>{let[r,i]=(0,A.useState)([]),[a,s]=(0,A.useState)(!1),[l,u]=(0,A.useState)(!1),[d,f]=(0,A.useState)(!1),p=(0,A.useId)(),m=(0,A.useRef)(null);return(0,A.useEffect)(()=>{if(!t.iapAvailable)return;let e=!0,n=0,r=()=>{let r=++n;t.getSupportOffers().then(t=>{e&&r===n&&i(t)}).catch(()=>{})},a=t.subscribeEntitlements(r);return r(),()=>{e=!1,a()}},[t]),(0,j.jsxs)(N,{"aria-label":`about section`,children:[(0,j.jsx)(`h2`,{children:`About`}),(0,j.jsxs)(B,{children:[(0,j.jsx)(V,{"aria-hidden":`true`,children:`10`}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(De,{children:`TENS`}),(0,j.jsx)(Oe,{children:`The Exponential Number Sequence`}),(0,j.jsxs)(Oe,{children:[`Made by Mohan Pednekar · Version `,n]})]})]}),(0,j.jsxs)(H,{children:[(0,j.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,j.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,j.jsxs)(U,{children:[(0,j.jsx)(`button`,{type:`button`,onClick:()=>s(!0),children:`What’s new`}),(0,j.jsx)(`a`,{href:R,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,j.jsx)(`a`,{href:`${e}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),c.getPlatform()===`ios`&&(0,j.jsx)(`button`,{type:`button`,"aria-expanded":l,"aria-controls":p,onClick:()=>{l?u(!1):((0,Ee.flushSync)(()=>{f(!1),u(!0)}),m.current?.play()?.catch(()=>{}))},children:l?`Close trailer`:`Watch trailer`})]}),(0,j.jsxs)(`div`,{id:p,hidden:!l,children:[l&&(0,j.jsx)(W,{ref:m,"aria-label":`TENS trailer`,src:z,controls:!0,playsInline:!0,preload:`none`,hidden:d,onError:()=>f(!0)}),l&&d&&(0,j.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),r.length>0&&(0,j.jsxs)(ke,{"aria-label":`Support TENS`,role:`group`,children:[(0,j.jsx)(`h3`,{children:`Support TENS`}),(0,j.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,j.jsx)(G,{children:r.map(({key:e,price:n})=>(0,j.jsx)(Te,{kind:e===`sponsorTip`?`sponsor`:`fund`,price:n,service:t},e))})]}),a&&(0,j.jsx)(_,{version:n,initialView:`full`,onClose:()=>s(!1)})]})},je=Object.freeze([...l.map(r),`themeBundle`]),Me=(e,t=o())=>{let[n,r]=(0,A.useState)({});return(0,A.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(je)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},Ne=D.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Pe=`The store could not complete that. Please try again.`,K=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,q=e=>e?`All themes · ${e}`:`All themes`,J=(e,t)=>{let[n,r]=(0,A.useState)(!1),[i,a]=(0,A.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Pe})}catch{a({error:!0,text:Pe})}finally{r(!1)}}}},Fe=({style:e,prices:t={},onBought:n,onStop:i,service:a=o()})=>{let{busy:s,status:c,setStatus:l,run:u}=J(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:d}=f[e],p=t[r(e)];return(0,A.useEffect)(()=>{l(null)},[e,l]),(0,j.jsxs)(Ne,{"aria-label":`theme shop`,children:[(0,j.jsxs)(F,{children:[`Previewing `,d,`. Buy it to keep it, or get every style with All themes.`]}),(0,j.jsxs)(P,{children:[(0,j.jsx)(E,{"aria-label":`buy ${d} style`,disabled:s,onClick:()=>u(()=>a.purchase(r(e))),type:`button`,variant:`primary`,children:(0,j.jsx)(O,{children:p?`Buy ${d} · ${p}`:`Buy ${d}`})}),(0,j.jsx)(E,{"aria-label":`buy all themes`,disabled:s,onClick:()=>u(()=>a.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,j.jsx)(O,{children:q(t.themeBundle)})})]}),(0,j.jsxs)(P,{children:[(0,j.jsx)(E,{"aria-label":`restore purchases`,disabled:s,onClick:()=>u(()=>a.restore()),type:`button`,variant:`ghost`,children:(0,j.jsx)(O,{children:`Restore purchases`})}),(0,j.jsx)(E,{"aria-label":`stop preview`,disabled:s,onClick:()=>i?.(),type:`button`,variant:`ghost`,children:(0,j.jsx)(O,{children:`Stop preview`})})]}),(0,j.jsx)(F,{children:K}),c&&(0,j.jsx)(F,{$error:c.error,role:`status`,children:c.text})]})},Ie=({price:e,service:t=o()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,A.useState)(!1),{busy:a,status:s,run:c}=J(()=>i(!0),n);return r?(0,j.jsx)(F,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,j.jsxs)(Ne,{"aria-label":`all themes`,children:[(0,j.jsx)(P,{children:(0,j.jsx)(E,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,j.jsx)(O,{children:q(e)})})}),(0,j.jsx)(F,{children:K}),s&&(0,j.jsx)(F,{$error:s.error,role:`status`,children:s.text})]})},Le=D.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Re=D(P)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,ze=D.div`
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
`,Be=D.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ve=D.li`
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
`,He=D.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Y=D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Ue=D.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,We=D.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Ge=D.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,Ke=D.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,qe=D.button`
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
`,Je=D.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,X=D.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Ye=D.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Xe=D.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Ze=D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Qe=D.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,$e=Object.freeze({}),et=()=>!1,tt=(0,A.memo)(({value:e,previewing:t=null,isLocked:r=et,prices:i=$e,onChange:o,onPreview:s})=>{let c=S();return(0,j.jsx)(Ge,{role:`group`,"aria-label":`theme style`,children:n.map(n=>(0,j.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${n.id}`,children:[(0,j.jsx)(Ke,{id:`style-section-${n.id}`,children:n.label}),(0,j.jsx)(We,{children:n.styles.map(n=>{let l=te[`${n}:${c?.mode}`]??a(c?.mode,n),{label:u,description:d}=f[n],p=r(n),m=(t??e)===n;return(0,j.jsxs)(qe,{$preview:l,$selected:m,"aria-label":p?`preview ${u} style (locked)`:`use ${u} style`,"aria-pressed":m,onClick:()=>p?s?.(n):o?.(n),type:`button`,children:[(0,j.jsxs)(Je,{"aria-hidden":`true`,$preview:l,children:[(0,j.jsx)(X,{$color:l.color.accent,$glow:!!l.game}),(0,j.jsx)(X,{$color:l.color.good,$width:`1.4rem`}),(0,j.jsx)(X,{$color:l.color.warn})]}),(0,j.jsxs)(Ye,{children:[m&&(0,j.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),u]}),(0,j.jsx)(Xe,{$preview:l,children:d}),p&&(0,j.jsxs)(Qe,{$preview:l,children:[`🔒 `,i[`theme:${n}`]??`Locked`]})]},n)})})]},n.id))})});tt.displayName=`StylePicker`;var nt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},rt=D.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,it=D.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${w}
`,Z=({label:e,danger:t=!1,children:n})=>A.Children.toArray(n).length===0?null:(0,j.jsxs)(`div`,{children:[(0,j.jsx)(rt,{$danger:t,children:e}),(0,j.jsx)(it,{children:n})]}),at=D.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,ot=T`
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
`,st=D.button`
  ${ot}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,ct=D.div`
  ${ot}
`,Q=D.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,lt=D.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,ut=D.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,dt=D.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ft=D.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,pt=D.div`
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
`,mt=D(pt)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,A.useState)(!1);return i?(0,j.jsx)(at,{children:(0,j.jsxs)(ct,{$danger:r,children:[(0,j.jsx)(lt,{"aria-hidden":`true`,children:e}),(0,j.jsx)(ut,{children:t}),i]})}):(0,j.jsxs)(at,{children:[(0,j.jsxs)(st,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,j.jsx)(lt,{"aria-hidden":`true`,children:e}),(0,j.jsx)(ut,{children:t}),n!=null&&n!==``&&(0,j.jsx)(dt,{children:n}),(0,j.jsx)(ft,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,j.jsx)(pt,{children:o})]})},ht=(0,A.memo)(function(){let[e,t]=(0,A.useState)(()=>v(h(new Date)));return(0,A.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(v(h(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,j.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,j.jsxs)(N,{"aria-label":`today’s thought`,children:[(0,j.jsx)(`h2`,{children:`Thought for the day`}),(0,j.jsx)(`p`,{children:e})]})}):null}),gt=({achievementGestures:e,onAchievementGestureChange:n,achievementNotificationSeconds:r,onAchievementNotificationSecondsChange:a,game:c,gameHaptics:l,onReset:d,onResetByteFoundry:m,onRestartPurge:h,onSandboxOpened:_,layoutMode:v=`auto`,onLayoutModeChange:te,themePreference:y=`system`,onThemePreferenceChange:re,themeStyle:ie=u,onThemeStyleChange:b,themeEntitlements:x=null,themePreview:S=null,onThemePreviewChange:C,themesForSale:w=t})=>{let T=de(c.state),D=!!c.sandboxActive,k=c.supporterUnlocked,M=!D,[he,ye]=(0,A.useState)(``),[I,L]=(0,A.useState)(null),[Ce,we]=(0,A.useState)(!1),[Ee,R]=(0,A.useState)(!1),z=(0,A.useCallback)(e=>!i(e,x,w),[x,w]),B=Me(w&&!!b),V=z(ie)?u:ie,De=!!(S&&z(S));(0,A.useEffect)(()=>()=>C?.(null),[C]);let Oe=c.state.era?.count??0,H=c.state.eons?.balance??0,U=ue(c.state),W=ce(c.state),ke=c.state.purge?.points??0,G=e=>e===1?`Kernel`:`Kernels`,je=me(c.state,{kind:`rebootReached`}),Ne=me(c.state,{kind:`googolReached`}),Pe=me(c.state,{kind:`storageUnlocked`}),K=c.state.prestigeMuseum??{history:[],pinnedIds:[]},q=new Set(K.pinnedIds??[]),J=K.history??[],We=J.filter(e=>q.has(e.id)),Ge=k?J:J.slice(0,1),Ke=e=>{e.preventDefault();let t=c.redeemUnlockCode(he);t.ok?(ye(``),L({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):L({error:!0,text:`That code is not valid.`})},qe=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&c.renameSaveSlot(e.id,t)},Je=e=>{T&&e.isActive||window.confirm(ne(e))&&c.clearSlot(e.id)},X=()=>{T||window.confirm(g())&&c.eraseAllSaveProgress()},Ye=()=>{ue(c.state)&&(c.actions.eraAscend(),R(!1))},[Xe,Qe]=(0,A.useState)(0),$e=!!o().iapAvailable,et=nt(c.opsSamples??[],`money`),rt=nt(c.opsSamples??[],`prestigePoints`);return(0,j.jsxs)(Le,{children:[(0,j.jsx)(le,{title:`Settings`}),(0,j.jsxs)(Z,{label:`Game`,children:[!D&&(0,j.jsx)($,{icon:`🧪`,label:`Sandbox`,children:(0,j.jsx)(Se,{changeSandbox:c.changeSandbox,onOpened:_,purchaseRevision:Xe,slotId:c.savesMeta?.activeSlotId??`0`},c.savesMeta?.activeSlotId)}),!1,M&&(0,j.jsx)($,{icon:`💛`,label:`Supporter`,value:k?`Unlocked`:`Free`,children:(0,j.jsxs)(N,{"aria-label":`supporter pack section`,children:[(0,j.jsx)(`h2`,{children:`Supporter pack`}),(0,j.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),k?(0,j.jsxs)(F,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(Y,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,j.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,j.jsxs)(_e,{onSubmit:Ke,children:[(0,j.jsx)(ve,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>ye(e.target.value),placeholder:`Enter unlock code`,value:he}),(0,j.jsx)(E,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,j.jsx)(O,{children:`Redeem code`})})]})]}),I&&(0,j.jsx)(F,{$error:I.error,children:I.text})]})}),!D&&(0,j.jsx)($,{icon:`💾`,label:`Game slots`,value:c.saveSlots?.find(e=>e.isActive)?.name,children:(0,j.jsxs)(N,{"aria-label":`game slots section`,children:[(0,j.jsx)(`h2`,{children:`Game slots`}),(0,j.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(c.saveSlots??[]).map(e=>(0,j.jsxs)(Re,{$active:e.isActive,children:[(0,j.jsxs)(ze,{children:[(0,j.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,j.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:M?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,j.jsxs)(P,{children:[!e.isActive&&(0,j.jsx)(E,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>c.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,j.jsx)(O,{children:`Play`})}),(0,j.jsx)(E,{"aria-label":`rename ${e.name}`,onClick:()=>qe(e),type:`button`,variant:`neutral`,children:(0,j.jsx)(O,{children:`Rename`})}),(0,j.jsx)(E,{"aria-label":`clear ${e.name}`,disabled:T&&e.isActive,onClick:()=>Je(e),title:T&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,j.jsx)(O,{children:`Clear…`})})]})]},e.id))]})}),je&&(0,j.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${H} ${G(H)}`,children:(0,j.jsxs)(N,{"aria-label":`reboot section`,children:[(0,j.jsx)(`h2`,{children:`Reboot`}),(0,j.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,j.jsxs)(P,{children:[(0,j.jsx)(`span`,{children:`Reboots`}),(0,j.jsx)(`strong`,{children:Oe})]}),(0,j.jsxs)(P,{children:[(0,j.jsx)(`span`,{children:`Kernels`}),(0,j.jsxs)(`strong`,{children:[H,` `,G(H)]})]}),(0,j.jsx)(`p`,{children:U?`Ready — next Reboot awards ${W} ${G(W)}.`:`Requires 1 Googol PP unspent (you have ${oe(ke)} PP).`}),(0,j.jsx)(E,{"aria-label":U?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!U,onClick:()=>R(!0),type:`button`,variant:`prestige`,children:(0,j.jsx)(O,{children:`⏻ Reboot…`})})]})}),Ne&&(0,j.jsx)($,{icon:`📜`,label:`System log`,value:k?`${J.length}`:`🔒`,children:(0,j.jsxs)(N,{"aria-label":`system log section`,children:[(0,j.jsx)(`h2`,{children:`System log`}),k?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),We.length>0&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Y,{children:`Pinned`}),(0,j.jsx)(Be,{"aria-label":`pinned purge entries`,children:We.map(e=>(0,j.jsxs)(Ve,{children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,j.jsx)(`div`,{children:(0,j.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ae(e.moneyBits)]})})]}),(0,j.jsx)(E,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>c.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,j.jsx)(O,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,j.jsx)(Y,{children:`Recent history`}),Ge.length===0?(0,j.jsx)(Y,{children:`No purges recorded yet.`}):(0,j.jsx)(Be,{"aria-label":`system log history`,children:Ge.map(e=>(0,j.jsxs)(Ve,{children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,j.jsx)(`div`,{children:(0,j.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,se(e.moneyBits)]})})]}),q.has(e.id)?(0,j.jsx)(E,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>c.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,j.jsx)(O,{children:`Unpin`})}):(0,j.jsx)(E,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:q.size>=10,onClick:()=>c.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,j.jsx)(O,{children:`Pin`})})]},e.id))})]}):(0,j.jsxs)(Y,{children:[`History still records in the background.`,M&&` Unlock Supporter to browse past purges and pin up to 10.`,J.length>0&&` Latest: Purge #${J[0].purgeNumber} (+${J[0].pointsAwarded} PP).`]})]})}),Pe&&(0,j.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>c.actions.recordEasterEgg?.(`taskManagerOpened`),value:k?null:`🔒`,children:(0,j.jsxs)(N,{"aria-label":`task manager section`,children:[(0,j.jsx)(`h2`,{children:`Task Manager`}),k?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,ae(c.state.resources?.base??0),` · PP: `,c.state.purge?.points??0]}),(0,j.jsx)(Y,{children:`Bits`}),(0,j.jsx)(He,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,j.jsx)(`path`,{d:et||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,j.jsx)(Y,{children:`Purge Points`}),(0,j.jsx)(He,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,j.jsx)(`path`,{d:rt||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,j.jsx)(Y,{children:M?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,j.jsxs)(Z,{label:`Data`,children:[!1,!D&&(0,j.jsx)($,{icon:`🗄`,label:`Backup / Restore`,children:(0,j.jsx)(be,{game:c})}),$e&&(0,j.jsx)(at,{children:(0,j.jsx)(mt,{children:(0,j.jsx)(Te,{kind:`restore`,onRestored:()=>Qe(e=>e+1)})})}),(0,j.jsx)($,{icon:`ℹ`,label:`About`,children:(0,j.jsx)(Ae,{})}),(0,j.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,j.jsx)(xe,{onTermsSkimmed:()=>c.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,j.jsxs)(Z,{label:`Display`,children:[(0,j.jsx)(ht,{}),l?.supported&&(0,j.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,j.jsxs)(N,{"aria-label":`haptic feedback`,children:[(0,j.jsx)(`h2`,{children:`Haptics`}),(0,j.jsxs)(Q,{children:[(0,j.jsx)(`span`,{children:`Taps`}),(0,j.jsx)(p,{type:`button`,$on:l.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":l.taps,onClick:()=>l.change(`taps`,!l.taps)})]}),(0,j.jsxs)(Q,{children:[(0,j.jsx)(`span`,{children:`Game events`}),(0,j.jsx)(p,{type:`button`,$on:l.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":l.events,onClick:()=>l.change(`events`,!l.events)})]})]})}),fe.enabled&&a&&(0,j.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${r} s`,children:(0,j.jsxs)(N,{"aria-label":`achievement notification settings`,children:[(0,j.jsx)(`h2`,{children:`Achievements`}),(0,j.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,j.jsx)(ge,{seconds:r,onCommit:a}),n&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(Q,{children:[(0,j.jsx)(`span`,{children:`Swipe to dismiss`}),(0,j.jsx)(p,{type:`button`,$on:e.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":e.swipeDismiss,onClick:()=>n(`swipeDismiss`,!e.swipeDismiss)})]}),(0,j.jsxs)(Q,{children:[(0,j.jsx)(`span`,{children:`Tap to expand`}),(0,j.jsx)(p,{type:`button`,$on:e.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":e.tapExpand,onClick:()=>n(`tapExpand`,!e.tapExpand)})]})]})]})}),(0,j.jsx)($,{icon:`🎨`,inline:(0,j.jsx)(Ue,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,j.jsx)(E,{"aria-label":`use ${e} theme`,"aria-pressed":y===e,onClick:()=>re?.(e),type:`button`,variant:y===e?`primary`:`neutral`,children:(0,j.jsx)(O,{children:t})},e))}),label:`Theme`}),b&&(0,j.jsx)($,{icon:`✦`,label:`Style`,value:f[V]?.label??f.tens.label,children:(0,j.jsxs)(N,{"aria-label":`style settings`,children:[(0,j.jsx)(pe,{as:`h2`,children:`Style`}),(0,j.jsx)(tt,{value:V,previewing:S,isLocked:z,prices:B,onChange:b,onPreview:C}),De&&(0,j.jsx)(Fe,{style:S,prices:B,onBought:b,onStop:()=>C?.(null)}),w&&!De&&x&&!x.themeBundle&&(0,j.jsx)(Ie,{price:B.themeBundle}),(0,j.jsxs)(Ze,{children:[`Each style has a light and a dark version, picked by Theme above.`,w&&(x?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),te&&(0,j.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,j.jsx)(Ue,{role:`group`,"aria-label":`layout preference`,children:ee.map(e=>(0,j.jsx)(E,{"aria-label":`use ${e} layout`,"aria-pressed":v===e,onClick:()=>te(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,j.jsx)(O,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,j.jsx)(Z,{danger:!0,label:`Danger zone`,children:(0,j.jsx)($,{danger:!0,icon:`⚠`,label:D?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,j.jsxs)(N,{"aria-label":`danger zone`,children:[(0,j.jsx)(`h2`,{children:`Danger zone`}),(0,j.jsx)(`p`,{children:D?`Reset Sandbox progress and start from the Byte Foundry.`:(0,j.jsxs)(j.Fragment,{children:[`Erase progress in “`,c.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,j.jsxs)(E,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:T,onClick:d,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,j.jsxs)(O,{children:[`↺ `,D?`Reset Sandbox…`:`Reset current game…`]}),(0,j.jsx)(pe,{id:`settings-reset-description`,children:D?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),c.state.intro?.mainGameUnlocked&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,j.jsx)(E,{"aria-label":`Restart current Purge`,disabled:T,onClick:h,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,j.jsx)(O,{children:`↺ Restart current Purge…`})})]}),(0,j.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,j.jsxs)(E,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:T,onClick:m,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,j.jsx)(O,{children:`↺ Reformat Byte Foundry…`}),(0,j.jsx)(pe,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!D&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,j.jsx)(E,{"aria-label":`Erase all game progress`,disabled:T||!1,onClick:X,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,j.jsx)(O,{children:`Erase all game progress…`})})]})]})})}),(0,j.jsxs)(s,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>R(!1),onConfirm:Ye,open:Ee,title:`Reboot?`,children:[(0,j.jsxs)(`p`,{children:[`Awards `,W,` `,G(W),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,j.jsxs)(`p`,{children:[(0,j.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{tt as StylePicker,gt as default};