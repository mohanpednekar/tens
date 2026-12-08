import{F as e,I as t,K as n,L as r,R as i,W as a,_ as o,a as s,g as c,i as l,l as u,m as d,n as f,o as p,r as m,s as ee,u as te,v as h,z as g}from"./index-B9fJab8N.js";import{i as _,t as v}from"./react-sySUN5R7.js";import{Go as ne,Ho as re,Wo as ie,ac as ae,er as oe,h as y,m as b,n as se,na as ce,nc as x,o as S,pa as le,qo as ue,rc as C,s as w,u as T,xi as E}from"./PageHeader-3XM0EYdl.js";import{t as D}from"./StatCard-DBziEcDL.js";var O=_(v(),1),k=y(),A=C.input`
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
`,j=C.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function de({seconds:e,onCommit:t}){let n=(0,O.useRef)(null),[r,i]=(0,O.useState)(null),a=r??e;return(0,O.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(A,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,k.jsxs)(j,{"aria-hidden":`true`,children:[(0,k.jsxs)(`span`,{children:[3,` s`]}),(0,k.jsxs)(`strong`,{children:[a,` s`]}),(0,k.jsxs)(`span`,{children:[15,` s`]})]})]})}var M=C(D)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,N=C.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,fe=C.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,pe=C.input`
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
`,P=C.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,F=C.textarea`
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
`,I={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},me=({game:e})=>{let[t,n]=(0,O.useState)(``),[r,i]=(0,O.useState)(null),a=(0,O.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:I[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,k.jsxs)(M,{"aria-label":`backup and restore section`,children:[(0,k.jsx)(`h2`,{children:`Backup / Restore`}),(0,k.jsx)(F,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,k.jsxs)(N,{children:[(0,k.jsx)(S,{onClick:o,type:`button`,children:(0,k.jsx)(w,{children:`Copy backup`})}),(0,k.jsx)(S,{onClick:s,type:`button`,children:(0,k.jsx)(w,{children:`Download file`})}),(0,k.jsx)(S,{onClick:()=>a.current?.click(),type:`button`,children:(0,k.jsx)(w,{children:`Choose file…`})}),(0,k.jsx)(S,{onClick:()=>c(t),type:`button`,children:(0,k.jsx)(w,{children:`Import`})}),(0,k.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,k.jsx)(P,{$error:r.error,children:r.text})]})},L=C.div`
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
`,he=({onTermsSkimmed:e})=>{let t=(0,O.useRef)(null),n=(0,O.useRef)(!1),i=(0,O.useRef)(e);return i.current=e,(0,O.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?n.current=!0:(n.current&&Date.now()-t.current<=3e3&&i.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,k.jsxs)(M,{"aria-label":`legal section`,children:[(0,k.jsx)(`h2`,{children:`Legal`}),(0,k.jsxs)(L,{children:[(0,k.jsx)(`a`,{href:r,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,k.jsx)(`a`,{href:g,onClick:()=>{t.current=Date.now(),n.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ge=({changeSandbox:t,onOpened:n,slotId:r,purchaseRevision:i})=>{let[a,o]=(0,O.useState)(!1),[s,c]=(0,O.useState)(!0),[l,u]=(0,O.useState)(!1),[d,f]=(0,O.useState)(!1),[p,m]=(0,O.useState)(``),[te,h]=(0,O.useState)(!1);(0,O.useEffect)(()=>{let e=!0;return Promise.all([ee(r),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r,i]);let g=async e=>{h(!1),f(!0),m(``);let r=await t(e);f(!1),r.ok?n?.():r.reason===`sandbox_exists`?o(!0):m(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,k.jsxs)(M,{"aria-label":`sandbox section`,children:[(0,k.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,k.jsxs)(N,{children:[a&&(0,k.jsx)(S,{disabled:d,onClick:()=>g(`resume`),type:`button`,variant:`primary`,children:(0,k.jsx)(w,{children:`Resume Sandbox`})}),(0,k.jsx)(S,{disabled:d,onClick:()=>a?h(!0):g(`fork`),type:`button`,variant:a?`neutral`:`primary`,children:(0,k.jsx)(w,{children:a?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,k.jsx)(P,{$error:!0,role:`status`,children:p}),(0,k.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>h(!1),onConfirm:()=>g(`replace`),open:te,title:`Replace Sandbox?`,children:(0,k.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},_e=C(S)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,ve=C.span`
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
`,ye=({kind:e,price:n,service:r=t(),onRestored:i})=>{let[a,o]=(0,O.useState)(!1),[s,c]=(0,O.useState)(null);if(!r.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{o(!0),c(null);try{let e=await(l?r.restore():r.purchase(u));if(e.ok){l&&i?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{o(!1)}};return l?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(N,{children:(0,k.jsx)(S,{disabled:a,onClick:f,type:`button`,variant:`ghost`,children:(0,k.jsx)(w,{children:a?`Restoring…`:d})})}),s&&(0,k.jsx)(P,{$error:s.error,role:`status`,children:s.text})]}):(0,k.jsxs)(`div`,{children:[(0,k.jsx)(_e,{disabled:a,onClick:f,type:`button`,variant:`neutral`,children:a?`Opening Store…`:(0,k.jsxs)(ve,{children:[d,n&&(0,k.jsx)(`small`,{children:n})]})}),s&&(0,k.jsx)(P,{$error:s.error,role:`status`,children:s.text})]})},be=n(),R=`https://www.mohanpednekar.com/projects/tens/`,xe=`${R}just-one-more-upgrade.mp4`,z=C.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,B=C.span`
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
`,V=C.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,H=C.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,U=C.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Se=C.div`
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
`,Ce=C.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,we=C.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,W=C.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Te=({service:e=t()})=>{let[n,r]=(0,O.useState)([]),[o,s]=(0,O.useState)(!1),[c,l]=(0,O.useState)(!1),u=(0,O.useId)(),d=(0,O.useRef)(null);return(0,O.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,k.jsxs)(M,{"aria-label":`about section`,children:[(0,k.jsx)(`h2`,{children:`About`}),(0,k.jsxs)(z,{children:[(0,k.jsx)(B,{"aria-hidden":`true`,children:`10`}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(V,{children:`TENS`}),(0,k.jsx)(H,{children:`The Exponential Number Sequence`}),(0,k.jsx)(H,{children:`Made by Mohan Pednekar`})]})]}),(0,k.jsxs)(U,{children:[(0,k.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,k.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,k.jsxs)(Se,{children:[(0,k.jsx)(`a`,{href:R,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,k.jsx)(`a`,{href:`${i}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),a.getPlatform()===`ios`&&(0,k.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,be.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,k.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,k.jsx)(Ce,{ref:d,"aria-label":`TENS trailer`,src:xe,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,k.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,k.jsxs)(we,{"aria-label":`Support TENS`,role:`group`,children:[(0,k.jsx)(`h3`,{children:`Support TENS`}),(0,k.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,k.jsx)(W,{children:n.map(({key:t,price:n})=>(0,k.jsx)(ye,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]})]})},Ee=C.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,De=C(N)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Oe=C.div`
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
`,ke=C.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ae=C.li`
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
`,je=C.svg`
  display: block;
  height: 64px;
  width: 100%;
`,G=C.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Me=C.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,K=C.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,q=C.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,J=C.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Y=C.button`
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
`,Ne=C.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,X=C.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Pe=C.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Fe=C.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Ie=C.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Le=(0,O.memo)(({value:e,onChange:t})=>{let n=ae();return(0,k.jsx)(q,{role:`group`,"aria-label":`theme style`,children:l.map(r=>(0,k.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${r.id}`,children:[(0,k.jsx)(J,{id:`style-section-${r.id}`,children:r.label}),(0,k.jsx)(K,{children:r.styles.map(r=>{let i=p[`${r}:${n?.mode}`]??s(n?.mode,r),{label:a,description:o}=m[r];return(0,k.jsxs)(Y,{$preview:i,$selected:e===r,"aria-label":`use ${a} style`,"aria-pressed":e===r,onClick:()=>t?.(r),type:`button`,children:[(0,k.jsxs)(Ne,{"aria-hidden":`true`,$preview:i,children:[(0,k.jsx)(X,{$color:i.color.accent,$glow:!!i.game}),(0,k.jsx)(X,{$color:i.color.good,$width:`1.4rem`}),(0,k.jsx)(X,{$color:i.color.warn})]}),(0,k.jsxs)(Pe,{children:[e===r&&(0,k.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),a]}),(0,k.jsx)(Fe,{$preview:i,children:o})]},r)})})]},r.id))})});Le.displayName=`StylePicker`;var Re=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},ze=C.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Be=C.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${b}
`,Z=({label:e,danger:t=!1,children:n})=>O.Children.toArray(n).length===0?null:(0,k.jsxs)(`div`,{children:[(0,k.jsx)(ze,{$danger:t,children:e}),(0,k.jsx)(Be,{children:n})]}),Ve=C.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,He=x`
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
`,Ue=C.button`
  ${He}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,We=C.div`
  ${He}
`,Q=C.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Ge=C.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Ke=C.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,qe=C.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Je=C.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Ye=C.div`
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
`,Xe=C(Ye)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,O.useState)(!1);return i?(0,k.jsx)(Ve,{children:(0,k.jsxs)(We,{$danger:r,children:[(0,k.jsx)(Ge,{"aria-hidden":`true`,children:e}),(0,k.jsx)(Ke,{children:t}),i]})}):(0,k.jsxs)(Ve,{children:[(0,k.jsxs)(Ue,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,k.jsx)(Ge,{"aria-hidden":`true`,children:e}),(0,k.jsx)(Ke,{children:t}),n!=null&&n!==``&&(0,k.jsx)(qe,{children:n}),(0,k.jsx)(Je,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,k.jsx)(Ye,{children:o})]})},Ze=(0,O.memo)(function(){let[e,t]=(0,O.useState)(()=>o(c(new Date)));return(0,O.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(o(c(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,k.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,k.jsxs)(M,{"aria-label":`today’s thought`,children:[(0,k.jsx)(`h2`,{children:`Thought for the day`}),(0,k.jsx)(`p`,{children:e})]})}):null}),Qe=({achievementGestures:n,onAchievementGestureChange:r,achievementNotificationSeconds:i,onAchievementNotificationSecondsChange:a,game:o,gameHaptics:s,onReset:c,onResetByteFoundry:l,onRestartPurge:p,onSandboxOpened:ee,layoutMode:g=`auto`,onLayoutModeChange:_,themePreference:v=`system`,onThemePreferenceChange:ae,themeStyle:y=f,onThemeStyleChange:b})=>{let x=le(o.state),C=!!o.sandboxActive,D=o.supporterUnlocked,A=!C,[j,F]=(0,O.useState)(``),[I,L]=(0,O.useState)(null),[_e,ve]=(0,O.useState)(!1),[be,R]=(0,O.useState)(!1),xe=o.state.era?.count??0,z=o.state.eons?.balance??0,B=ce(o.state),V=oe(o.state),H=o.state.purge?.points??0,U=e=>e===1?`Kernel`:`Kernels`,Se=E(o.state,{kind:`rebootReached`}),Ce=E(o.state,{kind:`googolReached`}),we=E(o.state,{kind:`storageUnlocked`}),W=o.state.prestigeMuseum??{history:[],pinnedIds:[]},K=new Set(W.pinnedIds??[]),q=W.history??[],J=q.filter(e=>K.has(e.id)),Y=D?q:q.slice(0,1),Ne=e=>{e.preventDefault();let t=o.redeemUnlockCode(j);t.ok?(F(``),L({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):L({error:!0,text:`That code is not valid.`})},X=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},Pe=e=>{x&&e.isActive||window.confirm(u(e))&&o.clearSlot(e.id)},Fe=()=>{x||window.confirm(te())&&o.eraseAllSaveProgress()},ze=()=>{ce(o.state)&&(o.actions.eraAscend(),R(!1))},[Be,He]=(0,O.useState)(0),Ue=!!t().iapAvailable,We=Re(o.opsSamples??[],`money`),Ge=Re(o.opsSamples??[],`prestigePoints`);return(0,k.jsxs)(Ee,{children:[(0,k.jsx)(se,{title:`Settings`}),(0,k.jsxs)(Z,{label:`Game`,children:[!C&&(0,k.jsx)($,{icon:`🧪`,label:`Sandbox`,children:(0,k.jsx)(ge,{changeSandbox:o.changeSandbox,onOpened:ee,purchaseRevision:Be,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),!1,A&&(0,k.jsx)($,{icon:`💛`,label:`Supporter`,value:D?`Unlocked`:`Free`,children:(0,k.jsxs)(M,{"aria-label":`supporter pack section`,children:[(0,k.jsx)(`h2`,{children:`Supporter pack`}),(0,k.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),D?(0,k.jsxs)(P,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(G,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,k.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,k.jsxs)(fe,{onSubmit:Ne,children:[(0,k.jsx)(pe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>F(e.target.value),placeholder:`Enter unlock code`,value:j}),(0,k.jsx)(S,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,k.jsx)(w,{children:`Redeem code`})})]})]}),I&&(0,k.jsx)(P,{$error:I.error,children:I.text})]})}),!C&&(0,k.jsx)($,{icon:`💾`,label:`Game slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,k.jsxs)(M,{"aria-label":`game slots section`,children:[(0,k.jsx)(`h2`,{children:`Game slots`}),(0,k.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(o.saveSlots??[]).map(e=>(0,k.jsxs)(De,{$active:e.isActive,children:[(0,k.jsxs)(Oe,{children:[(0,k.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,k.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:A?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,k.jsxs)(N,{children:[!e.isActive&&(0,k.jsx)(S,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>o.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,k.jsx)(w,{children:`Play`})}),(0,k.jsx)(S,{"aria-label":`rename ${e.name}`,onClick:()=>X(e),type:`button`,variant:`neutral`,children:(0,k.jsx)(w,{children:`Rename`})}),(0,k.jsx)(S,{"aria-label":`clear ${e.name}`,disabled:x&&e.isActive,onClick:()=>Pe(e),title:x&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,k.jsx)(w,{children:`Clear…`})})]})]},e.id))]})}),Se&&(0,k.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${z} ${U(z)}`,children:(0,k.jsxs)(M,{"aria-label":`reboot section`,children:[(0,k.jsx)(`h2`,{children:`Reboot`}),(0,k.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`span`,{children:`Reboots`}),(0,k.jsx)(`strong`,{children:xe})]}),(0,k.jsxs)(N,{children:[(0,k.jsx)(`span`,{children:`Kernels`}),(0,k.jsxs)(`strong`,{children:[z,` `,U(z)]})]}),(0,k.jsx)(`p`,{children:B?`Ready — next Reboot awards ${V} ${U(V)}.`:`Requires 1 Googol PP unspent (you have ${re(H)} PP).`}),(0,k.jsx)(S,{"aria-label":B?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!B,onClick:()=>R(!0),type:`button`,variant:`prestige`,children:(0,k.jsx)(w,{children:`⏻ Reboot…`})})]})}),Ce&&(0,k.jsx)($,{icon:`📜`,label:`System log`,value:D?`${q.length}`:`🔒`,children:(0,k.jsxs)(M,{"aria-label":`system log section`,children:[(0,k.jsx)(`h2`,{children:`System log`}),D?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),J.length>0&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(G,{children:`Pinned`}),(0,k.jsx)(ke,{"aria-label":`pinned purge entries`,children:J.map(e=>(0,k.jsxs)(Ae,{children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,k.jsx)(`div`,{children:(0,k.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ne(e.moneyBits)]})})]}),(0,k.jsx)(S,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,k.jsx)(w,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,k.jsx)(G,{children:`Recent history`}),Y.length===0?(0,k.jsx)(G,{children:`No purges recorded yet.`}):(0,k.jsx)(ke,{"aria-label":`system log history`,children:Y.map(e=>(0,k.jsxs)(Ae,{children:[(0,k.jsxs)(`div`,{children:[(0,k.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,k.jsx)(`div`,{children:(0,k.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ie(e.moneyBits)]})})]}),K.has(e.id)?(0,k.jsx)(S,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,k.jsx)(w,{children:`Unpin`})}):(0,k.jsx)(S,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:K.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,k.jsx)(w,{children:`Pin`})})]},e.id))})]}):(0,k.jsxs)(G,{children:[`History still records in the background.`,A&&` Unlock Supporter to browse past purges and pin up to 10.`,q.length>0&&` Latest: Purge #${q[0].purgeNumber} (+${q[0].pointsAwarded} PP).`]})]})}),we&&(0,k.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:D?null:`🔒`,children:(0,k.jsxs)(M,{"aria-label":`task manager section`,children:[(0,k.jsx)(`h2`,{children:`Task Manager`}),D?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,ne(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,k.jsx)(G,{children:`Bits`}),(0,k.jsx)(je,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,k.jsx)(`path`,{d:We||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,k.jsx)(G,{children:`Purge Points`}),(0,k.jsx)(je,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,k.jsx)(`path`,{d:Ge||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,k.jsx)(G,{children:A?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,k.jsxs)(Z,{label:`Data`,children:[!1,!C&&(0,k.jsx)($,{icon:`🗄`,label:`Backup / Restore`,children:(0,k.jsx)(me,{game:o})}),Ue&&(0,k.jsx)(Ve,{children:(0,k.jsx)(Xe,{children:(0,k.jsx)(ye,{kind:`restore`,onRestored:()=>He(e=>e+1)})})}),(0,k.jsx)($,{icon:`ℹ`,label:`About`,children:(0,k.jsx)(Te,{})}),(0,k.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,k.jsx)(he,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,k.jsxs)(Z,{label:`Display`,children:[(0,k.jsx)(Ze,{}),s?.supported&&(0,k.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,k.jsxs)(M,{"aria-label":`haptic feedback`,children:[(0,k.jsx)(`h2`,{children:`Haptics`}),(0,k.jsxs)(Q,{children:[(0,k.jsx)(`span`,{children:`Taps`}),(0,k.jsx)(d,{type:`button`,$on:s.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":s.taps,onClick:()=>s.change(`taps`,!s.taps)})]}),(0,k.jsxs)(Q,{children:[(0,k.jsx)(`span`,{children:`Game events`}),(0,k.jsx)(d,{type:`button`,$on:s.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":s.events,onClick:()=>s.change(`events`,!s.events)})]})]})}),ue.enabled&&a&&(0,k.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${i} s`,children:(0,k.jsxs)(M,{"aria-label":`achievement notification settings`,children:[(0,k.jsx)(`h2`,{children:`Achievements`}),(0,k.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,k.jsx)(de,{seconds:i,onCommit:a}),r&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)(Q,{children:[(0,k.jsx)(`span`,{children:`Swipe to dismiss`}),(0,k.jsx)(d,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>r(`swipeDismiss`,!n.swipeDismiss)})]}),(0,k.jsxs)(Q,{children:[(0,k.jsx)(`span`,{children:`Tap to expand`}),(0,k.jsx)(d,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>r(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,k.jsx)($,{icon:`🎨`,inline:(0,k.jsx)(Me,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,k.jsx)(S,{"aria-label":`use ${e} theme`,"aria-pressed":v===e,onClick:()=>ae?.(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,k.jsx)(w,{children:t})},e))}),label:`Theme`}),b&&(0,k.jsx)($,{icon:`✦`,label:`Style`,value:m[y]?.label??m.tens.label,children:(0,k.jsxs)(M,{"aria-label":`style settings`,children:[(0,k.jsx)(T,{as:`h2`,children:`Style`}),(0,k.jsx)(Le,{value:y,onChange:b}),(0,k.jsx)(Ie,{children:`Each style has a light and a dark version, picked by Theme above.`})]})}),_&&(0,k.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,k.jsx)(Me,{role:`group`,"aria-label":`layout preference`,children:h.map(e=>(0,k.jsx)(S,{"aria-label":`use ${e} layout`,"aria-pressed":g===e,onClick:()=>_(e),type:`button`,variant:g===e?`primary`:`neutral`,children:(0,k.jsx)(w,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,k.jsx)(Z,{danger:!0,label:`Danger zone`,children:(0,k.jsx)($,{danger:!0,icon:`⚠`,label:C?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,k.jsxs)(M,{"aria-label":`danger zone`,children:[(0,k.jsx)(`h2`,{children:`Danger zone`}),(0,k.jsx)(`p`,{children:C?`Reset Sandbox progress and start from the Byte Foundry.`:(0,k.jsxs)(k.Fragment,{children:[`Erase progress in “`,o.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,k.jsxs)(S,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:x,onClick:c,title:x?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,k.jsxs)(w,{children:[`↺ `,C?`Reset Sandbox…`:`Reset current game…`]}),(0,k.jsx)(T,{id:`settings-reset-description`,children:C?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,k.jsx)(S,{"aria-label":`Restart current Purge`,disabled:x,onClick:p,title:x?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,k.jsx)(w,{children:`↺ Restart current Purge…`})})]}),(0,k.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,k.jsxs)(S,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:x,onClick:l,title:x?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,k.jsx)(w,{children:`↺ Reformat Byte Foundry…`}),(0,k.jsx)(T,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!C&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,k.jsx)(S,{"aria-label":`Erase all game progress`,disabled:x||!1,onClick:Fe,title:x?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,k.jsx)(w,{children:`Erase all game progress…`})})]})]})})}),(0,k.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>R(!1),onConfirm:ze,open:be,title:`Reboot?`,children:[(0,k.jsxs)(`p`,{children:[`Awards `,V,` `,U(V),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,k.jsxs)(`p`,{children:[(0,k.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,k.jsxs)(`p`,{children:[(0,k.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{Qe as default};