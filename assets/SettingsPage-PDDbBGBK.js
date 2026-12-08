import{F as e,I as t,L as n,R as r,_ as i,a,g as o,i as s,l as c,m as l,n as u,o as d,r as f,s as ee,u as p,v as te}from"./index-Ca1nZHyf.js";import{i as m,t as h}from"./react-sySUN5R7.js";import{Go as ne,Ho as re,Wo as ie,ac as g,er as ae,h as _,m as v,n as oe,na as se,nc as ce,o as y,pa as le,qo as ue,rc as b,s as x,u as S,xi as C}from"./PageHeader-CPCAPYAC.js";import{t as w}from"./StatCard-CewYTkJN.js";var T=m(h(),1),E=_(),D=b.input`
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
`,O=b.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function de({seconds:e,onCommit:t}){let n=(0,T.useRef)(null),[r,i]=(0,T.useState)(null),a=r??e;return(0,T.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(D,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,E.jsxs)(O,{"aria-hidden":`true`,children:[(0,E.jsxs)(`span`,{children:[3,` s`]}),(0,E.jsxs)(`strong`,{children:[a,` s`]}),(0,E.jsxs)(`span`,{children:[15,` s`]})]})]})}var k=b(w)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,A=b.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,fe=b.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,pe=b.input`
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
`,j=b.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,M=b.textarea`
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
`,N={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},me=({game:e})=>{let[t,n]=(0,T.useState)(``),[r,i]=(0,T.useState)(null),a=(0,T.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:N[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,E.jsxs)(k,{"aria-label":`backup and restore section`,children:[(0,E.jsx)(`h2`,{children:`Backup / Restore`}),(0,E.jsx)(M,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,E.jsxs)(A,{children:[(0,E.jsx)(y,{onClick:o,type:`button`,children:(0,E.jsx)(x,{children:`Copy backup`})}),(0,E.jsx)(y,{onClick:s,type:`button`,children:(0,E.jsx)(x,{children:`Download file`})}),(0,E.jsx)(y,{onClick:()=>a.current?.click(),type:`button`,children:(0,E.jsx)(x,{children:`Choose file…`})}),(0,E.jsx)(y,{onClick:()=>c(t),type:`button`,children:(0,E.jsx)(x,{children:`Import`})}),(0,E.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,E.jsx)(j,{$error:r.error,children:r.text})]})},P=b.div`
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
`,he=({onTermsSkimmed:e})=>{let t=(0,T.useRef)(null),i=(0,T.useRef)(!1),a=(0,T.useRef)(e);return a.current=e,(0,T.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?i.current=!0:(i.current&&Date.now()-t.current<=3e3&&a.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,E.jsxs)(k,{"aria-label":`legal section`,children:[(0,E.jsx)(`h2`,{children:`Legal`}),(0,E.jsxs)(P,{children:[(0,E.jsx)(`a`,{href:n,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,E.jsx)(`a`,{href:r,onClick:()=>{t.current=Date.now(),i.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ge=({changeSandbox:t,onOpened:n,slotId:r})=>{let[i,a]=(0,T.useState)(!1),[o,s]=(0,T.useState)(!0),[c,l]=(0,T.useState)(!1),[u,d]=(0,T.useState)(!1),[f,p]=(0,T.useState)(``),[te,m]=(0,T.useState)(!1);(0,T.useEffect)(()=>{let e=!0;return Promise.all([ee(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),l(!0))}).catch(()=>{e&&p(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let h=async e=>{m(!1),d(!0),p(``);let r=await t(e);d(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):p(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,E.jsxs)(k,{"aria-label":`sandbox section`,children:[(0,E.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,E.jsxs)(A,{children:[i&&(0,E.jsx)(y,{disabled:u,onClick:()=>h(`resume`),type:`button`,variant:`primary`,children:(0,E.jsx)(x,{children:`Resume Sandbox`})}),(0,E.jsx)(y,{disabled:u,onClick:()=>i?m(!0):h(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,E.jsx)(x,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,f&&(0,E.jsx)(j,{$error:!0,role:`status`,children:f}),(0,E.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>m(!1),onConfirm:()=>h(`replace`),open:te,title:`Replace Sandbox?`,children:(0,E.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},F={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},_e=({service:e=t()})=>{let[n,r]=(0,T.useState)({removeAds:!1}),[i,a]=(0,T.useState)(!1),[o,s]=(0,T.useState)(null);if((0,T.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,E.jsxs)(k,{"aria-label":`store section`,children:[(0,E.jsx)(`h2`,{children:`Store`}),(0,E.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,E.jsxs)(A,{children:[(0,E.jsx)(y,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),F.removeAds),type:`button`,variant:`primary`,children:(0,E.jsx)(x,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,E.jsx)(y,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),F.supportTip),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Leave a tip`})}),(0,E.jsx)(y,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,E.jsx)(x,{children:`Restore purchases`})})]}),o&&(0,E.jsx)(j,{$error:o.error,children:o.text})]})},ve=b.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,ye=b(A)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,be=b.div`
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
`,xe=b.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Se=b.li`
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
`,Ce=b.svg`
  display: block;
  height: 64px;
  width: 100%;
`,I=b.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,we=b.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,L=b.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,R=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,Te=b.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Ee=b.button`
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
`,De=b.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,z=b.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Oe=b.span`
  font-size: 0.85rem;
  font-weight: 600;
`,B=b.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,ke=b.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Ae=(0,T.memo)(({value:e,onChange:t})=>{let n=g();return(0,E.jsx)(R,{role:`group`,"aria-label":`theme style`,children:s.map(r=>(0,E.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${r.id}`,children:[(0,E.jsx)(Te,{id:`style-section-${r.id}`,children:r.label}),(0,E.jsx)(L,{children:r.styles.map(r=>{let i=d[`${r}:${n?.mode}`]??a(n?.mode,r),{label:o,description:s}=f[r];return(0,E.jsxs)(Ee,{$preview:i,$selected:e===r,"aria-label":`use ${o} style`,"aria-pressed":e===r,onClick:()=>t?.(r),type:`button`,children:[(0,E.jsxs)(De,{"aria-hidden":`true`,$preview:i,children:[(0,E.jsx)(z,{$color:i.color.accent,$glow:!!i.game}),(0,E.jsx)(z,{$color:i.color.good,$width:`1.4rem`}),(0,E.jsx)(z,{$color:i.color.warn})]}),(0,E.jsxs)(Oe,{children:[e===r&&(0,E.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),o]}),(0,E.jsx)(B,{$preview:i,children:s})]},r)})})]},r.id))})});Ae.displayName=`StylePicker`;var je=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},V=b.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,H=b.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${v}
`,U=({label:e,danger:t=!1,children:n})=>T.Children.toArray(n).length===0?null:(0,E.jsxs)(`div`,{children:[(0,E.jsx)(V,{$danger:t,children:e}),(0,E.jsx)(H,{children:n})]}),W=b.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,G=ce`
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
`,Me=b.button`
  ${G}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Ne=b.div`
  ${G}
`,K=b.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,q=b.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,J=b.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Y=b.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,X=b.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Z=b.div`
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
`,Q=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,T.useState)(!1);return i?(0,E.jsx)(W,{children:(0,E.jsxs)(Ne,{$danger:r,children:[(0,E.jsx)(q,{"aria-hidden":`true`,children:e}),(0,E.jsx)(J,{children:t}),i]})}):(0,E.jsxs)(W,{children:[(0,E.jsxs)(Me,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,E.jsx)(q,{"aria-hidden":`true`,children:e}),(0,E.jsx)(J,{children:t}),n!=null&&n!==``&&(0,E.jsx)(Y,{children:n}),(0,E.jsx)(X,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,E.jsx)(Z,{children:o})]})},Pe=(0,T.memo)(function(){let[e,t]=(0,T.useState)(()=>i(o(new Date)));return(0,T.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(i(o(r)));let a=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,a.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,E.jsx)(Q,{icon:`💭`,label:`Thought for the day`,children:(0,E.jsxs)(k,{"aria-label":`today’s thought`,children:[(0,E.jsx)(`h2`,{children:`Thought for the day`}),(0,E.jsx)(`p`,{children:e})]})}):null}),$=({achievementGestures:n,onAchievementGestureChange:r,achievementNotificationSeconds:i,onAchievementNotificationSecondsChange:a,game:o,gameHaptics:s,onReset:d,onResetByteFoundry:ee,onRestartPurge:m,onSandboxOpened:h,layoutMode:g=`auto`,onLayoutModeChange:_,themePreference:v=`system`,onThemePreferenceChange:ce,themeStyle:b=u,onThemeStyleChange:w})=>{let D=le(o.state),O=!!o.sandboxActive,M=o.supporterUnlocked,N=!O,[P,F]=(0,T.useState)(``),[L,R]=(0,T.useState)(null),[Te,Ee]=(0,T.useState)(!1),[De,z]=(0,T.useState)(!1),Oe=o.state.era?.count??0,B=o.state.eons?.balance??0,V=se(o.state),H=ae(o.state),W=o.state.purge?.points??0,G=e=>e===1?`Kernel`:`Kernels`,Me=C(o.state,{kind:`rebootReached`}),Ne=C(o.state,{kind:`googolReached`}),q=C(o.state,{kind:`storageUnlocked`}),J=o.state.prestigeMuseum??{history:[],pinnedIds:[]},Y=new Set(J.pinnedIds??[]),X=J.history??[],Z=X.filter(e=>Y.has(e.id)),$=M?X:X.slice(0,1),Fe=e=>{e.preventDefault();let t=o.redeemUnlockCode(P);t.ok?(F(``),R({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):R({error:!0,text:`That code is not valid.`})},Ie=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},Le=e=>{D&&e.isActive||window.confirm(c(e))&&o.clearSlot(e.id)},Re=()=>{D||window.confirm(p())&&o.eraseAllSaveProgress()},ze=()=>{se(o.state)&&(o.actions.eraAscend(),z(!1))},Be=!!t().iapAvailable,Ve=je(o.opsSamples??[],`money`),He=je(o.opsSamples??[],`prestigePoints`);return(0,E.jsxs)(ve,{children:[(0,E.jsx)(oe,{title:`Settings`}),(0,E.jsxs)(U,{label:`Game`,children:[!O&&(0,E.jsx)(Q,{icon:`🧪`,label:`Sandbox`,children:(0,E.jsx)(ge,{changeSandbox:o.changeSandbox,onOpened:h,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),!1,N&&(0,E.jsx)(Q,{icon:`💛`,label:`Supporter`,value:M?`Unlocked`:`Free`,children:(0,E.jsxs)(k,{"aria-label":`supporter pack section`,children:[(0,E.jsx)(`h2`,{children:`Supporter pack`}),(0,E.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),M?(0,E.jsxs)(j,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(I,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,E.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,E.jsxs)(fe,{onSubmit:Fe,children:[(0,E.jsx)(pe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>F(e.target.value),placeholder:`Enter unlock code`,value:P}),(0,E.jsx)(y,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,E.jsx)(x,{children:`Redeem code`})})]})]}),L&&(0,E.jsx)(j,{$error:L.error,children:L.text})]})}),!O&&(0,E.jsx)(Q,{icon:`💾`,label:`Game slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,E.jsxs)(k,{"aria-label":`game slots section`,children:[(0,E.jsx)(`h2`,{children:`Game slots`}),(0,E.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(o.saveSlots??[]).map(e=>(0,E.jsxs)(ye,{$active:e.isActive,children:[(0,E.jsxs)(be,{children:[(0,E.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,E.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:N?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,E.jsxs)(A,{children:[!e.isActive&&(0,E.jsx)(y,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>o.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,E.jsx)(x,{children:`Play`})}),(0,E.jsx)(y,{"aria-label":`rename ${e.name}`,onClick:()=>Ie(e),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Rename`})}),(0,E.jsx)(y,{"aria-label":`clear ${e.name}`,disabled:D&&e.isActive,onClick:()=>Le(e),title:D&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(x,{children:`Clear…`})})]})]},e.id))]})}),Me&&(0,E.jsx)(Q,{icon:`⏻`,label:`Reboot`,value:`${B} ${G(B)}`,children:(0,E.jsxs)(k,{"aria-label":`reboot section`,children:[(0,E.jsx)(`h2`,{children:`Reboot`}),(0,E.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,E.jsxs)(A,{children:[(0,E.jsx)(`span`,{children:`Reboots`}),(0,E.jsx)(`strong`,{children:Oe})]}),(0,E.jsxs)(A,{children:[(0,E.jsx)(`span`,{children:`Kernels`}),(0,E.jsxs)(`strong`,{children:[B,` `,G(B)]})]}),(0,E.jsx)(`p`,{children:V?`Ready — next Reboot awards ${H} ${G(H)}.`:`Requires 1 Googol PP unspent (you have ${re(W)} PP).`}),(0,E.jsx)(y,{"aria-label":V?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!V,onClick:()=>z(!0),type:`button`,variant:`prestige`,children:(0,E.jsx)(x,{children:`⏻ Reboot…`})})]})}),Ne&&(0,E.jsx)(Q,{icon:`📜`,label:`System log`,value:M?`${X.length}`:`🔒`,children:(0,E.jsxs)(k,{"aria-label":`system log section`,children:[(0,E.jsx)(`h2`,{children:`System log`}),M?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Z.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(I,{children:`Pinned`}),(0,E.jsx)(xe,{"aria-label":`pinned purge entries`,children:Z.map(e=>(0,E.jsxs)(Se,{children:[(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,E.jsx)(`div`,{children:(0,E.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ne(e.moneyBits)]})})]}),(0,E.jsx)(y,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,E.jsx)(I,{children:`Recent history`}),$.length===0?(0,E.jsx)(I,{children:`No purges recorded yet.`}):(0,E.jsx)(xe,{"aria-label":`system log history`,children:$.map(e=>(0,E.jsxs)(Se,{children:[(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,E.jsx)(`div`,{children:(0,E.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ie(e.moneyBits)]})})]}),Y.has(e.id)?(0,E.jsx)(y,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Unpin`})}):(0,E.jsx)(y,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Y.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Pin`})})]},e.id))})]}):(0,E.jsxs)(I,{children:[`History still records in the background.`,N&&` Unlock Supporter to browse past purges and pin up to 10.`,X.length>0&&` Latest: Purge #${X[0].purgeNumber} (+${X[0].pointsAwarded} PP).`]})]})}),q&&(0,E.jsx)(Q,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:M?null:`🔒`,children:(0,E.jsxs)(k,{"aria-label":`task manager section`,children:[(0,E.jsx)(`h2`,{children:`Task Manager`}),M?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,ne(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,E.jsx)(I,{children:`Bits`}),(0,E.jsx)(Ce,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,E.jsx)(`path`,{d:Ve||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,E.jsx)(I,{children:`Purge Points`}),(0,E.jsx)(Ce,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,E.jsx)(`path`,{d:He||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,E.jsx)(I,{children:N?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,E.jsxs)(U,{label:`Data`,children:[!1,!O&&(0,E.jsx)(Q,{icon:`🗄`,label:`Backup / Restore`,children:(0,E.jsx)(me,{game:o})}),Be&&(0,E.jsx)(Q,{icon:`🛒`,label:`Store`,children:(0,E.jsx)(_e,{})}),(0,E.jsx)(Q,{icon:`ℹ`,label:`About`,children:(0,E.jsxs)(k,{"aria-label":`about section`,children:[(0,E.jsx)(`h2`,{children:`About`}),(0,E.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,E.jsx)(Q,{icon:`⚖`,label:`Legal`,children:(0,E.jsx)(he,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,E.jsxs)(U,{label:`Display`,children:[(0,E.jsx)(Pe,{}),s?.supported&&(0,E.jsx)(Q,{icon:`◈`,label:`Haptics`,children:(0,E.jsxs)(k,{"aria-label":`haptic feedback`,children:[(0,E.jsx)(`h2`,{children:`Haptics`}),(0,E.jsxs)(K,{children:[(0,E.jsx)(`span`,{children:`Taps`}),(0,E.jsx)(l,{type:`button`,$on:s.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":s.taps,onClick:()=>s.change(`taps`,!s.taps)})]}),(0,E.jsxs)(K,{children:[(0,E.jsx)(`span`,{children:`Game events`}),(0,E.jsx)(l,{type:`button`,$on:s.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":s.events,onClick:()=>s.change(`events`,!s.events)})]})]})}),ue.enabled&&a&&(0,E.jsx)(Q,{icon:`🏆`,label:`Achievements`,value:`${i} s`,children:(0,E.jsxs)(k,{"aria-label":`achievement notification settings`,children:[(0,E.jsx)(`h2`,{children:`Achievements`}),(0,E.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,E.jsx)(de,{seconds:i,onCommit:a}),r&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(K,{children:[(0,E.jsx)(`span`,{children:`Swipe to dismiss`}),(0,E.jsx)(l,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>r(`swipeDismiss`,!n.swipeDismiss)})]}),(0,E.jsxs)(K,{children:[(0,E.jsx)(`span`,{children:`Tap to expand`}),(0,E.jsx)(l,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>r(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,E.jsx)(Q,{icon:`🎨`,inline:(0,E.jsx)(we,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,E.jsx)(y,{"aria-label":`use ${e} theme`,"aria-pressed":v===e,onClick:()=>ce?.(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,E.jsx)(x,{children:t})},e))}),label:`Theme`}),w&&(0,E.jsx)(Q,{icon:`✦`,label:`Style`,value:f[b]?.label??f.tens.label,children:(0,E.jsxs)(k,{"aria-label":`style settings`,children:[(0,E.jsx)(S,{as:`h2`,children:`Style`}),(0,E.jsx)(Ae,{value:b,onChange:w}),(0,E.jsx)(ke,{children:`Each style has a light and a dark version, picked by Theme above.`})]})}),_&&(0,E.jsx)(Q,{icon:`◫`,label:`Layout`,inline:(0,E.jsx)(we,{role:`group`,"aria-label":`layout preference`,children:te.map(e=>(0,E.jsx)(y,{"aria-label":`use ${e} layout`,"aria-pressed":g===e,onClick:()=>_(e),type:`button`,variant:g===e?`primary`:`neutral`,children:(0,E.jsx)(x,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,E.jsx)(U,{danger:!0,label:`Danger zone`,children:(0,E.jsx)(Q,{danger:!0,icon:`⚠`,label:O?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,E.jsxs)(k,{"aria-label":`danger zone`,children:[(0,E.jsx)(`h2`,{children:`Danger zone`}),(0,E.jsx)(`p`,{children:O?`Reset Sandbox progress and start from the Byte Foundry.`:(0,E.jsxs)(E.Fragment,{children:[`Erase progress in “`,o.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,E.jsxs)(y,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:D,onClick:d,title:D?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,E.jsxs)(x,{children:[`↺ `,O?`Reset Sandbox…`:`Reset current game…`]}),(0,E.jsx)(S,{id:`settings-reset-description`,children:O?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,E.jsx)(y,{"aria-label":`Restart current Purge`,disabled:D,onClick:m,title:D?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(x,{children:`↺ Restart current Purge…`})})]}),(0,E.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,E.jsxs)(y,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:D,onClick:ee,title:D?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,E.jsx)(x,{children:`↺ Reformat Byte Foundry…`}),(0,E.jsx)(S,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!O&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,E.jsx)(y,{"aria-label":`Erase all game progress`,disabled:D||!1,onClick:Re,title:D?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(x,{children:`Erase all game progress…`})})]})]})})}),(0,E.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>z(!1),onConfirm:ze,open:De,title:`Reboot?`,children:[(0,E.jsxs)(`p`,{children:[`Awards `,H,` `,G(H),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{$ as default};