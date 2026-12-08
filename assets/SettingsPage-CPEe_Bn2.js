import{F as e,I as t,L as n,R as r,_ as i,a,g as o,i as s,l as c,m as l,n as u,o as d,r as f,s as ee,u as p,v as m,z as h}from"./index-CXUOw4l0.js";import{i as g,t as _}from"./react-sySUN5R7.js";import{Go as te,Ho as ne,Wo as re,ac as v,er as ie,h as y,m as ae,n as oe,na as se,nc as b,o as x,pa as ce,qo as le,rc as S,s as C,u as w,xi as T}from"./PageHeader-3XM0EYdl.js";import{t as E}from"./StatCard-DBziEcDL.js";var D=g(_(),1),O=y(),k=S.input`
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
`,A=S.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ue({seconds:e,onCommit:t}){let n=(0,D.useRef)(null),[r,i]=(0,D.useState)(null),a=r??e;return(0,D.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(k,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,O.jsxs)(A,{"aria-hidden":`true`,children:[(0,O.jsxs)(`span`,{children:[3,` s`]}),(0,O.jsxs)(`strong`,{children:[a,` s`]}),(0,O.jsxs)(`span`,{children:[15,` s`]})]})]})}var j=S(E)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,M=S.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,de=S.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,fe=S.input`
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
`,N=S.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,P=S.textarea`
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
`,F={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},pe=({game:e})=>{let[t,n]=(0,D.useState)(``),[r,i]=(0,D.useState)(null),a=(0,D.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:F[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,O.jsxs)(j,{"aria-label":`backup and restore section`,children:[(0,O.jsx)(`h2`,{children:`Backup / Restore`}),(0,O.jsx)(P,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,O.jsxs)(M,{children:[(0,O.jsx)(x,{onClick:o,type:`button`,children:(0,O.jsx)(C,{children:`Copy backup`})}),(0,O.jsx)(x,{onClick:s,type:`button`,children:(0,O.jsx)(C,{children:`Download file`})}),(0,O.jsx)(x,{onClick:()=>a.current?.click(),type:`button`,children:(0,O.jsx)(C,{children:`Choose file…`})}),(0,O.jsx)(x,{onClick:()=>c(t),type:`button`,children:(0,O.jsx)(C,{children:`Import`})}),(0,O.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,O.jsx)(N,{$error:r.error,children:r.text})]})},I=S.div`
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
`,me=({onTermsSkimmed:e})=>{let t=(0,D.useRef)(null),r=(0,D.useRef)(!1),i=(0,D.useRef)(e);return i.current=e,(0,D.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-t.current<=3e3&&i.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,O.jsxs)(j,{"aria-label":`legal section`,children:[(0,O.jsx)(`h2`,{children:`Legal`}),(0,O.jsxs)(I,{children:[(0,O.jsx)(`a`,{href:n,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,O.jsx)(`a`,{href:h,onClick:()=>{t.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},he=({changeSandbox:t,onOpened:n,slotId:r,purchaseRevision:i})=>{let[a,o]=(0,D.useState)(!1),[s,c]=(0,D.useState)(!0),[l,u]=(0,D.useState)(!1),[d,f]=(0,D.useState)(!1),[p,m]=(0,D.useState)(``),[h,g]=(0,D.useState)(!1);(0,D.useEffect)(()=>{let e=!0;return Promise.all([ee(r),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r,i]);let _=async e=>{g(!1),f(!0),m(``);let r=await t(e);f(!1),r.ok?n?.():r.reason===`sandbox_exists`?o(!0):m(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,O.jsxs)(j,{"aria-label":`sandbox section`,children:[(0,O.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,O.jsxs)(M,{children:[a&&(0,O.jsx)(x,{disabled:d,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,O.jsx)(C,{children:`Resume Sandbox`})}),(0,O.jsx)(x,{disabled:d,onClick:()=>a?g(!0):_(`fork`),type:`button`,variant:a?`neutral`:`primary`,children:(0,O.jsx)(C,{children:a?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,O.jsx)(N,{$error:!0,role:`status`,children:p}),(0,O.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:h,title:`Replace Sandbox?`,children:(0,O.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},L=S(x)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,R=S.span`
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
`,ge=({kind:e,price:n,service:r=t(),onRestored:i})=>{let[a,o]=(0,D.useState)(!1),[s,c]=(0,D.useState)(null);if(!r.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{o(!0),c(null);try{let e=await(l?r.restore():r.purchase(u));if(e.ok){l&&i?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{o(!1)}};return l?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(M,{children:(0,O.jsx)(x,{disabled:a,onClick:f,type:`button`,variant:`ghost`,children:(0,O.jsx)(C,{children:a?`Restoring…`:d})})}),s&&(0,O.jsx)(N,{$error:s.error,role:`status`,children:s.text})]}):(0,O.jsxs)(`div`,{children:[(0,O.jsx)(L,{disabled:a,onClick:f,type:`button`,variant:`neutral`,children:a?`Opening Store…`:(0,O.jsxs)(R,{children:[d,n&&(0,O.jsx)(`small`,{children:n})]})}),s&&(0,O.jsx)(N,{$error:s.error,role:`status`,children:s.text})]})},_e=S.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,ve=S.span`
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
`,ye=S.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,z=S.small`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,be=S.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,B=S.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;

  a {
    align-items: center;
    border: 1px solid ${e=>e.theme.color.border};
    border-radius: ${e=>e.theme.radius.sm};
    color: ${e=>e.theme.color.accent};
    display: inline-flex;
    font-size: ${e=>e.theme.type.scale.sm.size};
    min-height: 2.75rem;
    padding-inline: 0.7rem;
    text-decoration: none;

    &:focus-visible { outline: 2px solid currentColor; }
  }
`,V=S.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,H=S.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,xe=({service:e=t()})=>{let[n,i]=(0,D.useState)([]);return(0,D.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,r=()=>{let r=++n;e.getSupportOffers().then(e=>{t&&r===n&&i(e)}).catch(()=>{})},a=e.subscribeEntitlements(r);return r(),()=>{t=!1,a()}},[e]),(0,O.jsxs)(j,{"aria-label":`about section`,children:[(0,O.jsx)(`h2`,{children:`About`}),(0,O.jsxs)(_e,{children:[(0,O.jsx)(ve,{"aria-hidden":`true`,children:`10`}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(ye,{children:`TENS`}),(0,O.jsx)(z,{children:`Made by Mohan Pednekar`})]})]}),(0,O.jsxs)(be,{children:[(0,O.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,O.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,O.jsxs)(B,{children:[(0,O.jsx)(`a`,{href:`https://www.mohanpednekar.com/projects/tens/`,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,O.jsx)(`a`,{href:`${r}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`})]}),n.length>0&&(0,O.jsxs)(V,{"aria-label":`Support TENS`,role:`group`,children:[(0,O.jsx)(`h3`,{children:`Support TENS`}),(0,O.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,O.jsx)(H,{children:n.map(({key:t,price:n})=>(0,O.jsx)(ge,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]})]})},Se=S.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Ce=S(M)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,we=S.div`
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
`,Te=S.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ee=S.li`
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
`,De=S.svg`
  display: block;
  height: 64px;
  width: 100%;
`,U=S.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Oe=S.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,ke=S.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,W=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,Ae=S.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,je=S.button`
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
`,Me=S.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,G=S.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,K=S.span`
  font-size: 0.85rem;
  font-weight: 600;
`,q=S.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Ne=S.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Pe=(0,D.memo)(({value:e,onChange:t})=>{let n=v();return(0,O.jsx)(W,{role:`group`,"aria-label":`theme style`,children:s.map(r=>(0,O.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${r.id}`,children:[(0,O.jsx)(Ae,{id:`style-section-${r.id}`,children:r.label}),(0,O.jsx)(ke,{children:r.styles.map(r=>{let i=d[`${r}:${n?.mode}`]??a(n?.mode,r),{label:o,description:s}=f[r];return(0,O.jsxs)(je,{$preview:i,$selected:e===r,"aria-label":`use ${o} style`,"aria-pressed":e===r,onClick:()=>t?.(r),type:`button`,children:[(0,O.jsxs)(Me,{"aria-hidden":`true`,$preview:i,children:[(0,O.jsx)(G,{$color:i.color.accent,$glow:!!i.game}),(0,O.jsx)(G,{$color:i.color.good,$width:`1.4rem`}),(0,O.jsx)(G,{$color:i.color.warn})]}),(0,O.jsxs)(K,{children:[e===r&&(0,O.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),o]}),(0,O.jsx)(q,{$preview:i,children:s})]},r)})})]},r.id))})});Pe.displayName=`StylePicker`;var Fe=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},J=S.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Y=S.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${ae}
`,X=({label:e,danger:t=!1,children:n})=>D.Children.toArray(n).length===0?null:(0,O.jsxs)(`div`,{children:[(0,O.jsx)(J,{$danger:t,children:e}),(0,O.jsx)(Y,{children:n})]}),Ie=S.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Z=b`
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
`,Le=S.button`
  ${Z}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Re=S.div`
  ${Z}
`,Q=S.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,ze=S.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Be=S.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ve=S.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,He=S.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Ue=S.div`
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
`,We=S(Ue)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,D.useState)(!1);return i?(0,O.jsx)(Ie,{children:(0,O.jsxs)(Re,{$danger:r,children:[(0,O.jsx)(ze,{"aria-hidden":`true`,children:e}),(0,O.jsx)(Be,{children:t}),i]})}):(0,O.jsxs)(Ie,{children:[(0,O.jsxs)(Le,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,O.jsx)(ze,{"aria-hidden":`true`,children:e}),(0,O.jsx)(Be,{children:t}),n!=null&&n!==``&&(0,O.jsx)(Ve,{children:n}),(0,O.jsx)(He,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,O.jsx)(Ue,{children:o})]})},Ge=(0,D.memo)(function(){let[e,t]=(0,D.useState)(()=>i(o(new Date)));return(0,D.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(i(o(r)));let a=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,a.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,O.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,O.jsxs)(j,{"aria-label":`today’s thought`,children:[(0,O.jsx)(`h2`,{children:`Thought for the day`}),(0,O.jsx)(`p`,{children:e})]})}):null}),Ke=({achievementGestures:n,onAchievementGestureChange:r,achievementNotificationSeconds:i,onAchievementNotificationSecondsChange:a,game:o,gameHaptics:s,onReset:d,onResetByteFoundry:ee,onRestartPurge:h,onSandboxOpened:g,layoutMode:_=`auto`,onLayoutModeChange:v,themePreference:y=`system`,onThemePreferenceChange:ae,themeStyle:b=u,onThemeStyleChange:S})=>{let E=ce(o.state),k=!!o.sandboxActive,A=o.supporterUnlocked,P=!k,[F,I]=(0,D.useState)(``),[L,R]=(0,D.useState)(null),[_e,ve]=(0,D.useState)(!1),[ye,z]=(0,D.useState)(!1),be=o.state.era?.count??0,B=o.state.eons?.balance??0,V=se(o.state),H=ie(o.state),ke=o.state.purge?.points??0,W=e=>e===1?`Kernel`:`Kernels`,Ae=T(o.state,{kind:`rebootReached`}),je=T(o.state,{kind:`googolReached`}),Me=T(o.state,{kind:`storageUnlocked`}),G=o.state.prestigeMuseum??{history:[],pinnedIds:[]},K=new Set(G.pinnedIds??[]),q=G.history??[],J=q.filter(e=>K.has(e.id)),Y=A?q:q.slice(0,1),Z=e=>{e.preventDefault();let t=o.redeemUnlockCode(F);t.ok?(I(``),R({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):R({error:!0,text:`That code is not valid.`})},Le=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},Re=e=>{E&&e.isActive||window.confirm(c(e))&&o.clearSlot(e.id)},ze=()=>{E||window.confirm(p())&&o.eraseAllSaveProgress()},Be=()=>{se(o.state)&&(o.actions.eraAscend(),z(!1))},[Ve,He]=(0,D.useState)(0),Ue=!!t().iapAvailable,Ke=Fe(o.opsSamples??[],`money`),qe=Fe(o.opsSamples??[],`prestigePoints`);return(0,O.jsxs)(Se,{children:[(0,O.jsx)(oe,{title:`Settings`}),(0,O.jsxs)(X,{label:`Game`,children:[!k&&(0,O.jsx)($,{icon:`🧪`,label:`Sandbox`,children:(0,O.jsx)(he,{changeSandbox:o.changeSandbox,onOpened:g,purchaseRevision:Ve,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),!1,P&&(0,O.jsx)($,{icon:`💛`,label:`Supporter`,value:A?`Unlocked`:`Free`,children:(0,O.jsxs)(j,{"aria-label":`supporter pack section`,children:[(0,O.jsx)(`h2`,{children:`Supporter pack`}),(0,O.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),A?(0,O.jsxs)(N,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(U,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,O.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,O.jsxs)(de,{onSubmit:Z,children:[(0,O.jsx)(fe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>I(e.target.value),placeholder:`Enter unlock code`,value:F}),(0,O.jsx)(x,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,O.jsx)(C,{children:`Redeem code`})})]})]}),L&&(0,O.jsx)(N,{$error:L.error,children:L.text})]})}),!k&&(0,O.jsx)($,{icon:`💾`,label:`Game slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,O.jsxs)(j,{"aria-label":`game slots section`,children:[(0,O.jsx)(`h2`,{children:`Game slots`}),(0,O.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(o.saveSlots??[]).map(e=>(0,O.jsxs)(Ce,{$active:e.isActive,children:[(0,O.jsxs)(we,{children:[(0,O.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,O.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:P?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,O.jsxs)(M,{children:[!e.isActive&&(0,O.jsx)(x,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>o.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,O.jsx)(C,{children:`Play`})}),(0,O.jsx)(x,{"aria-label":`rename ${e.name}`,onClick:()=>Le(e),type:`button`,variant:`neutral`,children:(0,O.jsx)(C,{children:`Rename`})}),(0,O.jsx)(x,{"aria-label":`clear ${e.name}`,disabled:E&&e.isActive,onClick:()=>Re(e),title:E&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(C,{children:`Clear…`})})]})]},e.id))]})}),Ae&&(0,O.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${B} ${W(B)}`,children:(0,O.jsxs)(j,{"aria-label":`reboot section`,children:[(0,O.jsx)(`h2`,{children:`Reboot`}),(0,O.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,O.jsxs)(M,{children:[(0,O.jsx)(`span`,{children:`Reboots`}),(0,O.jsx)(`strong`,{children:be})]}),(0,O.jsxs)(M,{children:[(0,O.jsx)(`span`,{children:`Kernels`}),(0,O.jsxs)(`strong`,{children:[B,` `,W(B)]})]}),(0,O.jsx)(`p`,{children:V?`Ready — next Reboot awards ${H} ${W(H)}.`:`Requires 1 Googol PP unspent (you have ${ne(ke)} PP).`}),(0,O.jsx)(x,{"aria-label":V?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!V,onClick:()=>z(!0),type:`button`,variant:`prestige`,children:(0,O.jsx)(C,{children:`⏻ Reboot…`})})]})}),je&&(0,O.jsx)($,{icon:`📜`,label:`System log`,value:A?`${q.length}`:`🔒`,children:(0,O.jsxs)(j,{"aria-label":`system log section`,children:[(0,O.jsx)(`h2`,{children:`System log`}),A?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),J.length>0&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(U,{children:`Pinned`}),(0,O.jsx)(Te,{"aria-label":`pinned purge entries`,children:J.map(e=>(0,O.jsxs)(Ee,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,te(e.moneyBits)]})})]}),(0,O.jsx)(x,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(C,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,O.jsx)(U,{children:`Recent history`}),Y.length===0?(0,O.jsx)(U,{children:`No purges recorded yet.`}):(0,O.jsx)(Te,{"aria-label":`system log history`,children:Y.map(e=>(0,O.jsxs)(Ee,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,re(e.moneyBits)]})})]}),K.has(e.id)?(0,O.jsx)(x,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(C,{children:`Unpin`})}):(0,O.jsx)(x,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:K.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(C,{children:`Pin`})})]},e.id))})]}):(0,O.jsxs)(U,{children:[`History still records in the background.`,P&&` Unlock Supporter to browse past purges and pin up to 10.`,q.length>0&&` Latest: Purge #${q[0].purgeNumber} (+${q[0].pointsAwarded} PP).`]})]})}),Me&&(0,O.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:A?null:`🔒`,children:(0,O.jsxs)(j,{"aria-label":`task manager section`,children:[(0,O.jsx)(`h2`,{children:`Task Manager`}),A?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,te(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,O.jsx)(U,{children:`Bits`}),(0,O.jsx)(De,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:Ke||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,O.jsx)(U,{children:`Purge Points`}),(0,O.jsx)(De,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:qe||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,O.jsx)(U,{children:P?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,O.jsxs)(X,{label:`Data`,children:[!1,!k&&(0,O.jsx)($,{icon:`🗄`,label:`Backup / Restore`,children:(0,O.jsx)(pe,{game:o})}),Ue&&(0,O.jsx)(Ie,{children:(0,O.jsx)(We,{children:(0,O.jsx)(ge,{kind:`restore`,onRestored:()=>He(e=>e+1)})})}),(0,O.jsx)($,{icon:`ℹ`,label:`About`,children:(0,O.jsx)(xe,{})}),(0,O.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,O.jsx)(me,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,O.jsxs)(X,{label:`Display`,children:[(0,O.jsx)(Ge,{}),s?.supported&&(0,O.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,O.jsxs)(j,{"aria-label":`haptic feedback`,children:[(0,O.jsx)(`h2`,{children:`Haptics`}),(0,O.jsxs)(Q,{children:[(0,O.jsx)(`span`,{children:`Taps`}),(0,O.jsx)(l,{type:`button`,$on:s.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":s.taps,onClick:()=>s.change(`taps`,!s.taps)})]}),(0,O.jsxs)(Q,{children:[(0,O.jsx)(`span`,{children:`Game events`}),(0,O.jsx)(l,{type:`button`,$on:s.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":s.events,onClick:()=>s.change(`events`,!s.events)})]})]})}),le.enabled&&a&&(0,O.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${i} s`,children:(0,O.jsxs)(j,{"aria-label":`achievement notification settings`,children:[(0,O.jsx)(`h2`,{children:`Achievements`}),(0,O.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,O.jsx)(ue,{seconds:i,onCommit:a}),r&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(Q,{children:[(0,O.jsx)(`span`,{children:`Swipe to dismiss`}),(0,O.jsx)(l,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>r(`swipeDismiss`,!n.swipeDismiss)})]}),(0,O.jsxs)(Q,{children:[(0,O.jsx)(`span`,{children:`Tap to expand`}),(0,O.jsx)(l,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>r(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,O.jsx)($,{icon:`🎨`,inline:(0,O.jsx)(Oe,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,O.jsx)(x,{"aria-label":`use ${e} theme`,"aria-pressed":y===e,onClick:()=>ae?.(e),type:`button`,variant:y===e?`primary`:`neutral`,children:(0,O.jsx)(C,{children:t})},e))}),label:`Theme`}),S&&(0,O.jsx)($,{icon:`✦`,label:`Style`,value:f[b]?.label??f.tens.label,children:(0,O.jsxs)(j,{"aria-label":`style settings`,children:[(0,O.jsx)(w,{as:`h2`,children:`Style`}),(0,O.jsx)(Pe,{value:b,onChange:S}),(0,O.jsx)(Ne,{children:`Each style has a light and a dark version, picked by Theme above.`})]})}),v&&(0,O.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,O.jsx)(Oe,{role:`group`,"aria-label":`layout preference`,children:m.map(e=>(0,O.jsx)(x,{"aria-label":`use ${e} layout`,"aria-pressed":_===e,onClick:()=>v(e),type:`button`,variant:_===e?`primary`:`neutral`,children:(0,O.jsx)(C,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,O.jsx)(X,{danger:!0,label:`Danger zone`,children:(0,O.jsx)($,{danger:!0,icon:`⚠`,label:k?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,O.jsxs)(j,{"aria-label":`danger zone`,children:[(0,O.jsx)(`h2`,{children:`Danger zone`}),(0,O.jsx)(`p`,{children:k?`Reset Sandbox progress and start from the Byte Foundry.`:(0,O.jsxs)(O.Fragment,{children:[`Erase progress in “`,o.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,O.jsxs)(x,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:E,onClick:d,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,O.jsxs)(C,{children:[`↺ `,k?`Reset Sandbox…`:`Reset current game…`]}),(0,O.jsx)(w,{id:`settings-reset-description`,children:k?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,O.jsx)(x,{"aria-label":`Restart current Purge`,disabled:E,onClick:h,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(C,{children:`↺ Restart current Purge…`})})]}),(0,O.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,O.jsxs)(x,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:E,onClick:ee,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,O.jsx)(C,{children:`↺ Reformat Byte Foundry…`}),(0,O.jsx)(w,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!k&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,O.jsx)(x,{"aria-label":`Erase all game progress`,disabled:E||!1,onClick:ze,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(C,{children:`Erase all game progress…`})})]})]})})}),(0,O.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>z(!1),onConfirm:Be,open:ye,title:`Reboot?`,children:[(0,O.jsxs)(`p`,{children:[`Awards `,H,` `,W(H),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{Ke as default};