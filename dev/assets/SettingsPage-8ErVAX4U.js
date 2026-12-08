import{F as e,I as t,L as n,R as r,_ as i,a,g as o,i as s,l as c,m as l,n as u,o as d,r as f,s as ee,u as p,v as m,z as te}from"./index-DHIfYbll.js";import{i as h,t as g}from"./react-sySUN5R7.js";import{Go as ne,Ho as re,Wo as ie,ac as _,er as ae,h as v,m as oe,n as se,na as ce,nc as y,o as b,pa as le,qo as ue,rc as x,s as S,u as C,xi as w}from"./PageHeader-CPCAPYAC.js";import{t as T}from"./StatCard-CewYTkJN.js";var E=h(g(),1),D=v(),O=x.input`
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
`,k=x.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function de({seconds:e,onCommit:t}){let n=(0,E.useRef)(null),[r,i]=(0,E.useState)(null),a=r??e;return(0,E.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(O,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,D.jsxs)(k,{"aria-hidden":`true`,children:[(0,D.jsxs)(`span`,{children:[3,` s`]}),(0,D.jsxs)(`strong`,{children:[a,` s`]}),(0,D.jsxs)(`span`,{children:[15,` s`]})]})]})}var A=x(T)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,j=x.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,fe=x.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,pe=x.input`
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
`,M=x.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,N=x.textarea`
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
`,P={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},me=({game:e})=>{let[t,n]=(0,E.useState)(``),[r,i]=(0,E.useState)(null),a=(0,E.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:P[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,D.jsxs)(A,{"aria-label":`backup and restore section`,children:[(0,D.jsx)(`h2`,{children:`Backup / Restore`}),(0,D.jsx)(N,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,D.jsxs)(j,{children:[(0,D.jsx)(b,{onClick:o,type:`button`,children:(0,D.jsx)(S,{children:`Copy backup`})}),(0,D.jsx)(b,{onClick:s,type:`button`,children:(0,D.jsx)(S,{children:`Download file`})}),(0,D.jsx)(b,{onClick:()=>a.current?.click(),type:`button`,children:(0,D.jsx)(S,{children:`Choose file…`})}),(0,D.jsx)(b,{onClick:()=>c(t),type:`button`,children:(0,D.jsx)(S,{children:`Import`})}),(0,D.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,D.jsx)(M,{$error:r.error,children:r.text})]})},F=x.div`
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
`,he=({onTermsSkimmed:e})=>{let t=(0,E.useRef)(null),r=(0,E.useRef)(!1),i=(0,E.useRef)(e);return i.current=e,(0,E.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-t.current<=3e3&&i.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,D.jsxs)(A,{"aria-label":`legal section`,children:[(0,D.jsx)(`h2`,{children:`Legal`}),(0,D.jsxs)(F,{children:[(0,D.jsx)(`a`,{href:n,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,D.jsx)(`a`,{href:te,onClick:()=>{t.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ge=({changeSandbox:t,onOpened:n,slotId:r,purchaseRevision:i})=>{let[a,o]=(0,E.useState)(!1),[s,c]=(0,E.useState)(!0),[l,u]=(0,E.useState)(!1),[d,f]=(0,E.useState)(!1),[p,m]=(0,E.useState)(``),[te,h]=(0,E.useState)(!1);(0,E.useEffect)(()=>{let e=!0;return Promise.all([ee(r),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r,i]);let g=async e=>{h(!1),f(!0),m(``);let r=await t(e);f(!1),r.ok?n?.():r.reason===`sandbox_exists`?o(!0):m(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,D.jsxs)(A,{"aria-label":`sandbox section`,children:[(0,D.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,D.jsxs)(j,{children:[a&&(0,D.jsx)(b,{disabled:d,onClick:()=>g(`resume`),type:`button`,variant:`primary`,children:(0,D.jsx)(S,{children:`Resume Sandbox`})}),(0,D.jsx)(b,{disabled:d,onClick:()=>a?h(!0):g(`fork`),type:`button`,variant:a?`neutral`:`primary`,children:(0,D.jsx)(S,{children:a?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,D.jsx)(M,{$error:!0,role:`status`,children:p}),(0,D.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>h(!1),onConfirm:()=>g(`replace`),open:te,title:`Replace Sandbox?`,children:(0,D.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},I=x(b)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,L=x.span`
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
`,_e=({kind:e,price:n,service:r=t(),onRestored:i})=>{let[a,o]=(0,E.useState)(!1),[s,c]=(0,E.useState)(null);if(!r.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{o(!0),c(null);try{let e=await(l?r.restore():r.purchase(u));if(e.ok){l&&i?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{o(!1)}};return l?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(j,{children:(0,D.jsx)(b,{disabled:a,onClick:f,type:`button`,variant:`ghost`,children:(0,D.jsx)(S,{children:a?`Restoring…`:d})})}),s&&(0,D.jsx)(M,{$error:s.error,role:`status`,children:s.text})]}):(0,D.jsxs)(`div`,{children:[(0,D.jsx)(I,{disabled:a,onClick:f,type:`button`,variant:`neutral`,children:a?`Opening Store…`:(0,D.jsxs)(L,{children:[d,n&&(0,D.jsx)(`small`,{children:n})]})}),s&&(0,D.jsx)(M,{$error:s.error,role:`status`,children:s.text})]})},R=x.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,ve=x.span`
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
`,ye=x.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,be=x.small`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,z=x.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,xe=x.div`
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
`,B=x.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,V=x.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Se=({service:e=t()})=>{let[n,i]=(0,E.useState)([]);return(0,E.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,r=()=>{let r=++n;e.getSupportOffers().then(e=>{t&&r===n&&i(e)}).catch(()=>{})},a=e.subscribeEntitlements(r);return r(),()=>{t=!1,a()}},[e]),(0,D.jsxs)(A,{"aria-label":`about section`,children:[(0,D.jsx)(`h2`,{children:`About`}),(0,D.jsxs)(R,{children:[(0,D.jsx)(ve,{"aria-hidden":`true`,children:`10`}),(0,D.jsxs)(`div`,{children:[(0,D.jsx)(ye,{children:`TENS`}),(0,D.jsx)(be,{children:`Made by Mohan Pednekar`})]})]}),(0,D.jsxs)(z,{children:[(0,D.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,D.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,D.jsxs)(xe,{children:[(0,D.jsx)(`a`,{href:`https://www.mohanpednekar.com/projects/tens/`,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,D.jsx)(`a`,{href:`${r}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`})]}),n.length>0&&(0,D.jsxs)(B,{"aria-label":`Support TENS`,role:`group`,children:[(0,D.jsx)(`h3`,{children:`Support TENS`}),(0,D.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,D.jsx)(V,{children:n.map(({key:t,price:n})=>(0,D.jsx)(_e,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]})]})},Ce=x.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,we=x(j)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Te=x.div`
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
`,Ee=x.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,De=x.li`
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
`,Oe=x.svg`
  display: block;
  height: 64px;
  width: 100%;
`,H=x.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,ke=x.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,U=x.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Ae=x.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,W=x.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,je=x.button`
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
`,Me=x.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,G=x.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,K=x.span`
  font-size: 0.85rem;
  font-weight: 600;
`,q=x.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Ne=x.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Pe=(0,E.memo)(({value:e,onChange:t})=>{let n=_();return(0,D.jsx)(Ae,{role:`group`,"aria-label":`theme style`,children:s.map(r=>(0,D.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${r.id}`,children:[(0,D.jsx)(W,{id:`style-section-${r.id}`,children:r.label}),(0,D.jsx)(U,{children:r.styles.map(r=>{let i=d[`${r}:${n?.mode}`]??a(n?.mode,r),{label:o,description:s}=f[r];return(0,D.jsxs)(je,{$preview:i,$selected:e===r,"aria-label":`use ${o} style`,"aria-pressed":e===r,onClick:()=>t?.(r),type:`button`,children:[(0,D.jsxs)(Me,{"aria-hidden":`true`,$preview:i,children:[(0,D.jsx)(G,{$color:i.color.accent,$glow:!!i.game}),(0,D.jsx)(G,{$color:i.color.good,$width:`1.4rem`}),(0,D.jsx)(G,{$color:i.color.warn})]}),(0,D.jsxs)(K,{children:[e===r&&(0,D.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),o]}),(0,D.jsx)(q,{$preview:i,children:s})]},r)})})]},r.id))})});Pe.displayName=`StylePicker`;var Fe=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},J=x.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Y=x.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${oe}
`,X=({label:e,danger:t=!1,children:n})=>E.Children.toArray(n).length===0?null:(0,D.jsxs)(`div`,{children:[(0,D.jsx)(J,{$danger:t,children:e}),(0,D.jsx)(Y,{children:n})]}),Ie=x.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Z=y`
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
`,Le=x.button`
  ${Z}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Re=x.div`
  ${Z}
`,Q=x.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,ze=x.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Be=x.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ve=x.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,He=x.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Ue=x.div`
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
`,We=x(Ue)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,E.useState)(!1);return i?(0,D.jsx)(Ie,{children:(0,D.jsxs)(Re,{$danger:r,children:[(0,D.jsx)(ze,{"aria-hidden":`true`,children:e}),(0,D.jsx)(Be,{children:t}),i]})}):(0,D.jsxs)(Ie,{children:[(0,D.jsxs)(Le,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,D.jsx)(ze,{"aria-hidden":`true`,children:e}),(0,D.jsx)(Be,{children:t}),n!=null&&n!==``&&(0,D.jsx)(Ve,{children:n}),(0,D.jsx)(He,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,D.jsx)(Ue,{children:o})]})},Ge=(0,E.memo)(function(){let[e,t]=(0,E.useState)(()=>i(o(new Date)));return(0,E.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(i(o(r)));let a=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,a.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,D.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,D.jsxs)(A,{"aria-label":`today’s thought`,children:[(0,D.jsx)(`h2`,{children:`Thought for the day`}),(0,D.jsx)(`p`,{children:e})]})}):null}),Ke=({achievementGestures:n,onAchievementGestureChange:r,achievementNotificationSeconds:i,onAchievementNotificationSecondsChange:a,game:o,gameHaptics:s,onReset:d,onResetByteFoundry:ee,onRestartPurge:te,onSandboxOpened:h,layoutMode:g=`auto`,onLayoutModeChange:_,themePreference:v=`system`,onThemePreferenceChange:oe,themeStyle:y=u,onThemeStyleChange:x})=>{let T=le(o.state),O=!!o.devModeActive,k=!!o.sandboxActive,N=o.supporterUnlocked,P=!O&&!k,[F,I]=(0,E.useState)(``),[L,R]=(0,E.useState)(null),[ve,ye]=(0,E.useState)(!1),[be,z]=(0,E.useState)(!1),xe=o.state.era?.count??0,B=o.state.eons?.balance??0,V=ce(o.state),U=ae(o.state),Ae=o.state.purge?.points??0,W=e=>e===1?`Kernel`:`Kernels`,je=w(o.state,{kind:`rebootReached`}),Me=w(o.state,{kind:`googolReached`}),G=w(o.state,{kind:`storageUnlocked`}),K=o.state.prestigeMuseum??{history:[],pinnedIds:[]},q=new Set(K.pinnedIds??[]),J=K.history??[],Y=J.filter(e=>q.has(e.id)),Z=N?J:J.slice(0,1),Le=e=>{e.preventDefault();let t=o.redeemUnlockCode(F);t.ok?(I(``),R({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):R({error:!0,text:`That code is not valid.`})},Re=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},ze=e=>{O||T&&e.isActive||window.confirm(c(e))&&o.clearSlot(e.id)},Be=()=>{T||O||window.confirm(p())&&o.eraseAllSaveProgress()},Ve=()=>{ce(o.state)&&(o.actions.eraAscend(),z(!1))},[He,Ue]=(0,E.useState)(0),Ke=!!t().iapAvailable,qe=Fe(o.opsSamples??[],`money`),Je=Fe(o.opsSamples??[],`prestigePoints`);return(0,D.jsxs)(Ce,{children:[(0,D.jsx)(se,{title:`Settings`}),(0,D.jsxs)(X,{label:`Game`,children:[!k&&!O&&(0,D.jsx)($,{icon:`🧪`,label:`Sandbox`,children:(0,D.jsx)(ge,{changeSandbox:o.changeSandbox,onOpened:h,purchaseRevision:He,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),O&&(0,D.jsx)($,{icon:`💛`,label:`Test Supporter`,value:N?`Unlocked`:null,children:(0,D.jsxs)(A,{"aria-label":`test supporter section`,children:[(0,D.jsx)(`h2`,{children:`Test Supporter`}),N?(0,D.jsx)(M,{children:`Unlocked in Dev Mode.`}):(0,D.jsx)(b,{"aria-label":`dummy supporter checkout`,onClick:()=>ye(!o.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Dummy checkout (free)`})}),ve&&(0,D.jsx)(M,{$error:!0,role:`alert`,children:`Couldn’t apply the test unlock. Try again.`})]})}),P&&(0,D.jsx)($,{icon:`💛`,label:`Supporter`,value:N?`Unlocked`:`Free`,children:(0,D.jsxs)(A,{"aria-label":`supporter pack section`,children:[(0,D.jsx)(`h2`,{children:`Supporter pack`}),(0,D.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),N?(0,D.jsxs)(M,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(H,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,D.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,D.jsxs)(fe,{onSubmit:Le,children:[(0,D.jsx)(pe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>I(e.target.value),placeholder:`Enter unlock code`,value:F}),(0,D.jsx)(b,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,D.jsx)(S,{children:`Redeem code`})})]})]}),L&&(0,D.jsx)(M,{$error:L.error,children:L.text})]})}),!k&&(0,D.jsx)($,{icon:`💾`,label:`Game slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,D.jsxs)(A,{"aria-label":`game slots section`,children:[(0,D.jsx)(`h2`,{children:`Game slots`}),(0,D.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),O&&(0,D.jsx)(H,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a regular game. Disable Dev Mode first.`}),(o.saveSlots??[]).map(e=>(0,D.jsxs)(we,{$active:e.isActive,children:[(0,D.jsxs)(Te,{children:[(0,D.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,D.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:P?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,D.jsxs)(j,{children:[!e.isActive&&(0,D.jsx)(b,{"aria-label":`switch to ${e.name}`,disabled:O,onClick:()=>o.switchSaveSlot(e.id),title:O?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,D.jsx)(S,{children:`Play`})}),(0,D.jsx)(b,{"aria-label":`rename ${e.name}`,onClick:()=>Re(e),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Rename`})}),(0,D.jsx)(b,{"aria-label":`clear ${e.name}`,disabled:O||T&&e.isActive,onClick:()=>ze(e),title:O?`Disable Dev Mode first`:T&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(S,{children:`Clear…`})})]})]},e.id))]})}),je&&(0,D.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${B} ${W(B)}`,children:(0,D.jsxs)(A,{"aria-label":`reboot section`,children:[(0,D.jsx)(`h2`,{children:`Reboot`}),(0,D.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,D.jsxs)(j,{children:[(0,D.jsx)(`span`,{children:`Reboots`}),(0,D.jsx)(`strong`,{children:xe})]}),(0,D.jsxs)(j,{children:[(0,D.jsx)(`span`,{children:`Kernels`}),(0,D.jsxs)(`strong`,{children:[B,` `,W(B)]})]}),(0,D.jsx)(`p`,{children:V?`Ready — next Reboot awards ${U} ${W(U)}.`:`Requires 1 Googol PP unspent (you have ${re(Ae)} PP).`}),(0,D.jsx)(b,{"aria-label":V?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!V,onClick:()=>z(!0),type:`button`,variant:`prestige`,children:(0,D.jsx)(S,{children:`⏻ Reboot…`})})]})}),Me&&(0,D.jsx)($,{icon:`📜`,label:`System log`,value:N?`${J.length}`:`🔒`,children:(0,D.jsxs)(A,{"aria-label":`system log section`,children:[(0,D.jsx)(`h2`,{children:`System log`}),N?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Y.length>0&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(H,{children:`Pinned`}),(0,D.jsx)(Ee,{"aria-label":`pinned purge entries`,children:Y.map(e=>(0,D.jsxs)(De,{children:[(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,D.jsx)(`div`,{children:(0,D.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ne(e.moneyBits)]})})]}),(0,D.jsx)(b,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,D.jsx)(H,{children:`Recent history`}),Z.length===0?(0,D.jsx)(H,{children:`No purges recorded yet.`}):(0,D.jsx)(Ee,{"aria-label":`system log history`,children:Z.map(e=>(0,D.jsxs)(De,{children:[(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,D.jsx)(`div`,{children:(0,D.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ie(e.moneyBits)]})})]}),q.has(e.id)?(0,D.jsx)(b,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Unpin`})}):(0,D.jsx)(b,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:q.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Pin`})})]},e.id))})]}):(0,D.jsxs)(H,{children:[`History still records in the background.`,P&&` Unlock Supporter to browse past purges and pin up to 10.`,J.length>0&&` Latest: Purge #${J[0].purgeNumber} (+${J[0].pointsAwarded} PP).`]})]})}),G&&(0,D.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:N?null:`🔒`,children:(0,D.jsxs)(A,{"aria-label":`task manager section`,children:[(0,D.jsx)(`h2`,{children:`Task Manager`}),N?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,ne(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,D.jsx)(H,{children:`Bits`}),(0,D.jsx)(Oe,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,D.jsx)(`path`,{d:qe||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,D.jsx)(H,{children:`Purge Points`}),(0,D.jsx)(Oe,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,D.jsx)(`path`,{d:Je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,D.jsx)(H,{children:P?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,D.jsxs)(X,{label:`Data`,children:[!1,!k&&(0,D.jsx)($,{icon:`🗄`,label:`Backup / Restore`,children:(0,D.jsx)(me,{game:o})}),Ke&&(0,D.jsx)(Ie,{children:(0,D.jsx)(We,{children:(0,D.jsx)(_e,{kind:`restore`,onRestored:()=>Ue(e=>e+1)})})}),(0,D.jsx)($,{icon:`ℹ`,label:`About`,children:(0,D.jsx)(Se,{})}),(0,D.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,D.jsx)(he,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,D.jsxs)(X,{label:`Display`,children:[(0,D.jsx)(Ge,{}),s?.supported&&(0,D.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,D.jsxs)(A,{"aria-label":`haptic feedback`,children:[(0,D.jsx)(`h2`,{children:`Haptics`}),(0,D.jsxs)(Q,{children:[(0,D.jsx)(`span`,{children:`Taps`}),(0,D.jsx)(l,{type:`button`,$on:s.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":s.taps,onClick:()=>s.change(`taps`,!s.taps)})]}),(0,D.jsxs)(Q,{children:[(0,D.jsx)(`span`,{children:`Game events`}),(0,D.jsx)(l,{type:`button`,$on:s.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":s.events,onClick:()=>s.change(`events`,!s.events)})]})]})}),ue.enabled&&a&&(0,D.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${i} s`,children:(0,D.jsxs)(A,{"aria-label":`achievement notification settings`,children:[(0,D.jsx)(`h2`,{children:`Achievements`}),(0,D.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,D.jsx)(de,{seconds:i,onCommit:a}),r&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(Q,{children:[(0,D.jsx)(`span`,{children:`Swipe to dismiss`}),(0,D.jsx)(l,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>r(`swipeDismiss`,!n.swipeDismiss)})]}),(0,D.jsxs)(Q,{children:[(0,D.jsx)(`span`,{children:`Tap to expand`}),(0,D.jsx)(l,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>r(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,D.jsx)($,{icon:`🎨`,inline:(0,D.jsx)(ke,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,D.jsx)(b,{"aria-label":`use ${e} theme`,"aria-pressed":v===e,onClick:()=>oe?.(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,D.jsx)(S,{children:t})},e))}),label:`Theme`}),x&&(0,D.jsx)($,{icon:`✦`,label:`Style`,value:f[y]?.label??f.tens.label,children:(0,D.jsxs)(A,{"aria-label":`style settings`,children:[(0,D.jsx)(C,{as:`h2`,children:`Style`}),(0,D.jsx)(Pe,{value:y,onChange:x}),(0,D.jsx)(Ne,{children:`Each style has a light and a dark version, picked by Theme above.`})]})}),_&&(0,D.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,D.jsx)(ke,{role:`group`,"aria-label":`layout preference`,children:m.map(e=>(0,D.jsx)(b,{"aria-label":`use ${e} layout`,"aria-pressed":g===e,onClick:()=>_(e),type:`button`,variant:g===e?`primary`:`neutral`,children:(0,D.jsx)(S,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,D.jsx)(X,{danger:!0,label:`Danger zone`,children:(0,D.jsx)($,{danger:!0,icon:`⚠`,label:k?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,D.jsxs)(A,{"aria-label":`danger zone`,children:[(0,D.jsx)(`h2`,{children:`Danger zone`}),(0,D.jsx)(`p`,{children:k?`Reset Sandbox progress and start from the Byte Foundry.`:(0,D.jsxs)(D.Fragment,{children:[`Erase progress in “`,o.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,D.jsxs)(b,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:T,onClick:d,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,D.jsxs)(S,{children:[`↺ `,k?`Reset Sandbox…`:`Reset current game…`]}),(0,D.jsx)(C,{id:`settings-reset-description`,children:k?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,D.jsx)(b,{"aria-label":`Restart current Purge`,disabled:T,onClick:te,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(S,{children:`↺ Restart current Purge…`})})]}),(0,D.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,D.jsxs)(b,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:T,onClick:ee,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,D.jsx)(S,{children:`↺ Reformat Byte Foundry…`}),(0,D.jsx)(C,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!k&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,D.jsx)(b,{"aria-label":`Erase all game progress`,disabled:T||O,onClick:Be,title:O?`Disable Dev Mode first`:T?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(S,{children:`Erase all game progress…`})})]})]})})}),(0,D.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>z(!1),onConfirm:Ve,open:be,title:`Reboot?`,children:[(0,D.jsxs)(`p`,{children:[`Awards `,U,` `,W(U),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,D.jsxs)(`p`,{children:[(0,D.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,D.jsxs)(`p`,{children:[(0,D.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{Ke as default};