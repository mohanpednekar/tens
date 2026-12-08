import{F as e,I as t,L as n,R as r,_ as i,a,g as o,i as s,l as c,m as ee,n as l,o as u,r as d,s as te,u as f,v as ne}from"./index-DU33xb1B.js";import{i as p,t as m}from"./react-sySUN5R7.js";import{Go as re,Ho as ie,Wo as ae,ac as h,er as oe,h as se,m as g,n as ce,na as _,nc as v,o as y,pa as le,qo as ue,rc as b,s as x,u as S,xi as C}from"./PageHeader-CPCAPYAC.js";import{t as w}from"./StatCard-CewYTkJN.js";var T=p(m(),1),E=se(),D=b.input`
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
`,he=({onTermsSkimmed:e})=>{let t=(0,T.useRef)(null),i=(0,T.useRef)(!1),a=(0,T.useRef)(e);return a.current=e,(0,T.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?i.current=!0:(i.current&&Date.now()-t.current<=3e3&&a.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,E.jsxs)(k,{"aria-label":`legal section`,children:[(0,E.jsx)(`h2`,{children:`Legal`}),(0,E.jsxs)(P,{children:[(0,E.jsx)(`a`,{href:n,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,E.jsx)(`a`,{href:r,onClick:()=>{t.current=Date.now(),i.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ge=({changeSandbox:t,onOpened:n,slotId:r})=>{let[i,a]=(0,T.useState)(!1),[o,s]=(0,T.useState)(!0),[c,ee]=(0,T.useState)(!1),[l,u]=(0,T.useState)(!1),[d,f]=(0,T.useState)(``),[ne,p]=(0,T.useState)(!1);(0,T.useEffect)(()=>{let e=!0;return Promise.all([te(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),ee(!0))}).catch(()=>{e&&f(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let m=async e=>{p(!1),u(!0),f(``);let r=await t(e);u(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):f(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,E.jsxs)(k,{"aria-label":`sandbox section`,children:[(0,E.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,E.jsxs)(A,{children:[i&&(0,E.jsx)(y,{disabled:l,onClick:()=>m(`resume`),type:`button`,variant:`primary`,children:(0,E.jsx)(x,{children:`Resume Sandbox`})}),(0,E.jsx)(y,{disabled:l,onClick:()=>i?p(!0):m(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,E.jsx)(x,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,d&&(0,E.jsx)(j,{$error:!0,role:`status`,children:d}),(0,E.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>p(!1),onConfirm:()=>m(`replace`),open:ne,title:`Replace Sandbox?`,children:(0,E.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},F={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},_e=({service:e=t()})=>{let[n,r]=(0,T.useState)({removeAds:!1}),[i,a]=(0,T.useState)(!1),[o,s]=(0,T.useState)(null);if((0,T.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,E.jsxs)(k,{"aria-label":`store section`,children:[(0,E.jsx)(`h2`,{children:`Store`}),(0,E.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,E.jsxs)(A,{children:[(0,E.jsx)(y,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),F.removeAds),type:`button`,variant:`primary`,children:(0,E.jsx)(x,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,E.jsx)(y,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),F.supportTip),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Leave a tip`})}),(0,E.jsx)(y,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,E.jsx)(x,{children:`Restore purchases`})})]}),o&&(0,E.jsx)(j,{$error:o.error,children:o.text})]})},ve=b.main`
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
`,I=b.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,L=b.li`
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
`,xe=b.svg`
  display: block;
  height: 64px;
  width: 100%;
`,R=b.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Se=b.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,Ce=b.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,we=b.div`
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
`,z=b.button`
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
`,B=b.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,V=b.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,H=b.span`
  font-size: 0.85rem;
  font-weight: 600;
`,U=b.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Ee=b.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,De=(0,T.memo)(({value:e,onChange:t})=>{let n=h();return(0,E.jsx)(we,{role:`group`,"aria-label":`theme style`,children:s.map(r=>(0,E.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${r.id}`,children:[(0,E.jsx)(Te,{id:`style-section-${r.id}`,children:r.label}),(0,E.jsx)(Ce,{children:r.styles.map(r=>{let i=u[`${r}:${n?.mode}`]??a(n?.mode,r),{label:o,description:s}=d[r];return(0,E.jsxs)(z,{$preview:i,$selected:e===r,"aria-label":`use ${o} style`,"aria-pressed":e===r,onClick:()=>t?.(r),type:`button`,children:[(0,E.jsxs)(B,{"aria-hidden":`true`,$preview:i,children:[(0,E.jsx)(V,{$color:i.color.accent,$glow:!!i.game}),(0,E.jsx)(V,{$color:i.color.good,$width:`1.4rem`}),(0,E.jsx)(V,{$color:i.color.warn})]}),(0,E.jsxs)(H,{children:[e===r&&(0,E.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),o]}),(0,E.jsx)(U,{$preview:i,children:s})]},r)})})]},r.id))})});De.displayName=`StylePicker`;var Oe=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},ke=b.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,W=b.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${g}
`,G=({label:e,danger:t=!1,children:n})=>T.Children.toArray(n).length===0?null:(0,E.jsxs)(`div`,{children:[(0,E.jsx)(ke,{$danger:t,children:e}),(0,E.jsx)(W,{children:n})]}),K=b.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,q=v`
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
`,Ae=b.button`
  ${q}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,J=b.div`
  ${q}
`,Y=b.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,X=b.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Z=b.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Q=b.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,je=b.div`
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
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,T.useState)(!1);return i?(0,E.jsx)(K,{children:(0,E.jsxs)(J,{$danger:r,children:[(0,E.jsx)(Y,{"aria-hidden":`true`,children:e}),(0,E.jsx)(X,{children:t}),i]})}):(0,E.jsxs)(K,{children:[(0,E.jsxs)(Ae,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,E.jsx)(Y,{"aria-hidden":`true`,children:e}),(0,E.jsx)(X,{children:t}),n!=null&&n!==``&&(0,E.jsx)(Z,{children:n}),(0,E.jsx)(Q,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,E.jsx)(je,{children:o})]})},Me=(0,T.memo)(function(){let[e,t]=(0,T.useState)(()=>i(o(new Date)));return(0,T.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(i(o(r)));let a=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,a.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,E.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,E.jsxs)(k,{"aria-label":`today’s thought`,children:[(0,E.jsx)(`h2`,{children:`Thought for the day`}),(0,E.jsx)(`p`,{children:e})]})}):null}),Ne=({achievementNotificationSeconds:n,onAchievementNotificationSecondsChange:r,game:i,gameHaptics:a,onReset:o,onResetByteFoundry:s,onRestartPurge:u,onSandboxOpened:te,layoutMode:p=`auto`,onLayoutModeChange:m,themePreference:h=`system`,onThemePreferenceChange:se,themeStyle:g=l,onThemeStyleChange:v})=>{let b=le(i.state),w=!!i.sandboxActive,D=i.supporterUnlocked,O=!w,[M,N]=(0,T.useState)(``),[P,F]=(0,T.useState)(null),[Ce,we]=(0,T.useState)(!1),[Te,z]=(0,T.useState)(!1),B=i.state.era?.count??0,V=i.state.eons?.balance??0,H=_(i.state),U=oe(i.state),ke=i.state.purge?.points??0,W=e=>e===1?`Kernel`:`Kernels`,K=C(i.state,{kind:`rebootReached`}),q=C(i.state,{kind:`googolReached`}),Ae=C(i.state,{kind:`storageUnlocked`}),J=i.state.prestigeMuseum??{history:[],pinnedIds:[]},Y=new Set(J.pinnedIds??[]),X=J.history??[],Z=X.filter(e=>Y.has(e.id)),Q=D?X:X.slice(0,1),je=e=>{e.preventDefault();let t=i.redeemUnlockCode(M);t.ok?(N(``),F({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):F({error:!0,text:`That code is not valid.`})},Ne=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&i.renameSaveSlot(e.id,t)},Pe=e=>{b&&e.isActive||window.confirm(c(e))&&i.clearSlot(e.id)},Fe=()=>{b||window.confirm(f())&&i.eraseAllSaveProgress()},Ie=()=>{_(i.state)&&(i.actions.eraAscend(),z(!1))},Le=!!t().iapAvailable,Re=Oe(i.opsSamples??[],`money`),ze=Oe(i.opsSamples??[],`prestigePoints`);return(0,E.jsxs)(ve,{children:[(0,E.jsx)(ce,{title:`Settings`}),(0,E.jsxs)(G,{label:`Game`,children:[!w&&(0,E.jsx)($,{icon:`🧪`,label:`Sandbox`,children:(0,E.jsx)(ge,{changeSandbox:i.changeSandbox,onOpened:te,slotId:i.savesMeta?.activeSlotId??`0`},i.savesMeta?.activeSlotId)}),!1,O&&(0,E.jsx)($,{icon:`💛`,label:`Supporter`,value:D?`Unlocked`:`Free`,children:(0,E.jsxs)(k,{"aria-label":`supporter pack section`,children:[(0,E.jsx)(`h2`,{children:`Supporter pack`}),(0,E.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),D?(0,E.jsxs)(j,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(R,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,E.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,E.jsxs)(fe,{onSubmit:je,children:[(0,E.jsx)(pe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>N(e.target.value),placeholder:`Enter unlock code`,value:M}),(0,E.jsx)(y,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,E.jsx)(x,{children:`Redeem code`})})]})]}),P&&(0,E.jsx)(j,{$error:P.error,children:P.text})]})}),!w&&(0,E.jsx)($,{icon:`💾`,label:`Game slots`,value:i.saveSlots?.find(e=>e.isActive)?.name,children:(0,E.jsxs)(k,{"aria-label":`game slots section`,children:[(0,E.jsx)(`h2`,{children:`Game slots`}),(0,E.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(i.saveSlots??[]).map(e=>(0,E.jsxs)(ye,{$active:e.isActive,children:[(0,E.jsxs)(be,{children:[(0,E.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,E.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:O?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,E.jsxs)(A,{children:[!e.isActive&&(0,E.jsx)(y,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>i.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,E.jsx)(x,{children:`Play`})}),(0,E.jsx)(y,{"aria-label":`rename ${e.name}`,onClick:()=>Ne(e),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Rename`})}),(0,E.jsx)(y,{"aria-label":`clear ${e.name}`,disabled:b&&e.isActive,onClick:()=>Pe(e),title:b&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(x,{children:`Clear…`})})]})]},e.id))]})}),K&&(0,E.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${V} ${W(V)}`,children:(0,E.jsxs)(k,{"aria-label":`reboot section`,children:[(0,E.jsx)(`h2`,{children:`Reboot`}),(0,E.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,E.jsxs)(A,{children:[(0,E.jsx)(`span`,{children:`Reboots`}),(0,E.jsx)(`strong`,{children:B})]}),(0,E.jsxs)(A,{children:[(0,E.jsx)(`span`,{children:`Kernels`}),(0,E.jsxs)(`strong`,{children:[V,` `,W(V)]})]}),(0,E.jsx)(`p`,{children:H?`Ready — next Reboot awards ${U} ${W(U)}.`:`Requires 1 Googol PP unspent (you have ${ie(ke)} PP).`}),(0,E.jsx)(y,{"aria-label":H?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!H,onClick:()=>z(!0),type:`button`,variant:`prestige`,children:(0,E.jsx)(x,{children:`⏻ Reboot…`})})]})}),q&&(0,E.jsx)($,{icon:`📜`,label:`System log`,value:D?`${X.length}`:`🔒`,children:(0,E.jsxs)(k,{"aria-label":`system log section`,children:[(0,E.jsx)(`h2`,{children:`System log`}),D?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Z.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(R,{children:`Pinned`}),(0,E.jsx)(I,{"aria-label":`pinned purge entries`,children:Z.map(e=>(0,E.jsxs)(L,{children:[(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,E.jsx)(`div`,{children:(0,E.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,re(e.moneyBits)]})})]}),(0,E.jsx)(y,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,E.jsx)(R,{children:`Recent history`}),Q.length===0?(0,E.jsx)(R,{children:`No purges recorded yet.`}):(0,E.jsx)(I,{"aria-label":`system log history`,children:Q.map(e=>(0,E.jsxs)(L,{children:[(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,E.jsx)(`div`,{children:(0,E.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ae(e.moneyBits)]})})]}),Y.has(e.id)?(0,E.jsx)(y,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Unpin`})}):(0,E.jsx)(y,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Y.size>=10,onClick:()=>i.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(x,{children:`Pin`})})]},e.id))})]}):(0,E.jsxs)(R,{children:[`History still records in the background.`,O&&` Unlock Supporter to browse past purges and pin up to 10.`,X.length>0&&` Latest: Purge #${X[0].purgeNumber} (+${X[0].pointsAwarded} PP).`]})]})}),Ae&&(0,E.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>i.actions.recordEasterEgg?.(`taskManagerOpened`),value:D?null:`🔒`,children:(0,E.jsxs)(k,{"aria-label":`task manager section`,children:[(0,E.jsx)(`h2`,{children:`Task Manager`}),D?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,re(i.state.resources?.base??0),` · PP: `,i.state.purge?.points??0]}),(0,E.jsx)(R,{children:`Bits`}),(0,E.jsx)(xe,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,E.jsx)(`path`,{d:Re||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,E.jsx)(R,{children:`Purge Points`}),(0,E.jsx)(xe,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,E.jsx)(`path`,{d:ze||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,E.jsx)(R,{children:O?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,E.jsxs)(G,{label:`Data`,children:[!1,!w&&(0,E.jsx)($,{icon:`🗄`,label:`Backup / Restore`,children:(0,E.jsx)(me,{game:i})}),Le&&(0,E.jsx)($,{icon:`🛒`,label:`Store`,children:(0,E.jsx)(_e,{})}),(0,E.jsx)($,{icon:`ℹ`,label:`About`,children:(0,E.jsxs)(k,{"aria-label":`about section`,children:[(0,E.jsx)(`h2`,{children:`About`}),(0,E.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,E.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,E.jsx)(he,{onTermsSkimmed:()=>i.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,E.jsxs)(G,{label:`Display`,children:[(0,E.jsx)(Me,{}),a?.supported&&(0,E.jsx)($,{icon:`◈`,label:`Haptics`,inline:(0,E.jsx)(ee,{$on:a.enabled,"aria-label":`Haptics`,"aria-pressed":a.enabled,onClick:()=>a.change(!a.enabled)})}),ue.enabled&&r&&(0,E.jsx)($,{icon:`🏆`,label:`Achievement notifications`,value:`${n} s`,children:(0,E.jsxs)(k,{"aria-label":`achievement notification settings`,children:[(0,E.jsx)(`h2`,{children:`Achievement notifications`}),(0,E.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,E.jsx)(de,{seconds:n,onCommit:r})]})}),(0,E.jsx)($,{icon:`🎨`,inline:(0,E.jsx)(Se,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,E.jsx)(y,{"aria-label":`use ${e} theme`,"aria-pressed":h===e,onClick:()=>se?.(e),type:`button`,variant:h===e?`primary`:`neutral`,children:(0,E.jsx)(x,{children:t})},e))}),label:`Theme`}),v&&(0,E.jsx)($,{icon:`✦`,label:`Style`,value:d[g]?.label??d.tens.label,children:(0,E.jsxs)(k,{"aria-label":`style settings`,children:[(0,E.jsx)(S,{as:`h2`,children:`Style`}),(0,E.jsx)(De,{value:g,onChange:v}),(0,E.jsx)(Ee,{children:`Each style has a light and a dark version, picked by Theme above.`})]})}),m&&(0,E.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,E.jsx)(Se,{role:`group`,"aria-label":`layout preference`,children:ne.map(e=>(0,E.jsx)(y,{"aria-label":`use ${e} layout`,"aria-pressed":p===e,onClick:()=>m(e),type:`button`,variant:p===e?`primary`:`neutral`,children:(0,E.jsx)(x,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,E.jsx)(G,{danger:!0,label:`Danger zone`,children:(0,E.jsx)($,{danger:!0,icon:`⚠`,label:w?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,E.jsxs)(k,{"aria-label":`danger zone`,children:[(0,E.jsx)(`h2`,{children:`Danger zone`}),(0,E.jsx)(`p`,{children:w?`Reset Sandbox progress and start from the Byte Foundry.`:(0,E.jsxs)(E.Fragment,{children:[`Erase progress in “`,i.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,E.jsxs)(y,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:b,onClick:o,title:b?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,E.jsxs)(x,{children:[`↺ `,w?`Reset Sandbox…`:`Reset current game…`]}),(0,E.jsx)(S,{id:`settings-reset-description`,children:w?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),i.state.intro?.mainGameUnlocked&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,E.jsx)(y,{"aria-label":`Restart current Purge`,disabled:b,onClick:u,title:b?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(x,{children:`↺ Restart current Purge…`})})]}),(0,E.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,E.jsxs)(y,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:b,onClick:s,title:b?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,E.jsx)(x,{children:`↺ Reformat Byte Foundry…`}),(0,E.jsx)(S,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!w&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,E.jsx)(y,{"aria-label":`Erase all game progress`,disabled:b||!1,onClick:Fe,title:b?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(x,{children:`Erase all game progress…`})})]})]})})}),(0,E.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>z(!1),onConfirm:Ie,open:Te,title:`Reboot?`,children:[(0,E.jsxs)(`p`,{children:[`Awards `,U,` `,W(U),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{Ne as default};