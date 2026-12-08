import{F as e,I as t,L as n,R as r,_ as i,a,g as o,i as s,l as c,m as l,n as u,o as d,r as f,s as ee,u as p,v as te}from"./index-CiN7Xp-c.js";import{i as m,t as h}from"./react-sySUN5R7.js";import{Go as ne,Ho as re,Wo as ie,ac as ae,er as oe,h as se,m as g,n as ce,na as le,nc as ue,o as _,pa as de,qo as fe,rc as v,s as y,u as b,xi as x}from"./PageHeader-CPCAPYAC.js";import{t as S}from"./StatCard-CewYTkJN.js";var C=m(h(),1),w=se(),T=v.input`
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
`,E=v.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function pe({seconds:e,onCommit:t}){let n=(0,C.useRef)(null),[r,i]=(0,C.useState)(null),a=r??e;return(0,C.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(T,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,w.jsxs)(E,{"aria-hidden":`true`,children:[(0,w.jsxs)(`span`,{children:[3,` s`]}),(0,w.jsxs)(`strong`,{children:[a,` s`]}),(0,w.jsxs)(`span`,{children:[15,` s`]})]})]})}var D=v(S)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,O=v.div`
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
`,k=v.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,A=v.textarea`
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
`,j={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},ge=({game:e})=>{let[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(null),a=(0,C.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:j[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,w.jsxs)(D,{"aria-label":`backup and restore section`,children:[(0,w.jsx)(`h2`,{children:`Backup / Restore`}),(0,w.jsx)(A,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,w.jsxs)(O,{children:[(0,w.jsx)(_,{onClick:o,type:`button`,children:(0,w.jsx)(y,{children:`Copy backup`})}),(0,w.jsx)(_,{onClick:s,type:`button`,children:(0,w.jsx)(y,{children:`Download file`})}),(0,w.jsx)(_,{onClick:()=>a.current?.click(),type:`button`,children:(0,w.jsx)(y,{children:`Choose file…`})}),(0,w.jsx)(_,{onClick:()=>c(t),type:`button`,children:(0,w.jsx)(y,{children:`Import`})}),(0,w.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,w.jsx)(k,{$error:r.error,children:r.text})]})},M=v.div`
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
`,_e=({onTermsSkimmed:e})=>{let t=(0,C.useRef)(null),i=(0,C.useRef)(!1),a=(0,C.useRef)(e);return a.current=e,(0,C.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?i.current=!0:(i.current&&Date.now()-t.current<=3e3&&a.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,w.jsxs)(D,{"aria-label":`legal section`,children:[(0,w.jsx)(`h2`,{children:`Legal`}),(0,w.jsxs)(M,{children:[(0,w.jsx)(`a`,{href:n,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,w.jsx)(`a`,{href:r,onClick:()=>{t.current=Date.now(),i.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ve=({changeSandbox:t,onOpened:n,slotId:r})=>{let[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(!0),[c,l]=(0,C.useState)(!1),[u,d]=(0,C.useState)(!1),[f,p]=(0,C.useState)(``),[te,m]=(0,C.useState)(!1);(0,C.useEffect)(()=>{let e=!0;return Promise.all([ee(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),l(!0))}).catch(()=>{e&&p(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let h=async e=>{m(!1),d(!0),p(``);let r=await t(e);d(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):p(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,w.jsxs)(D,{"aria-label":`sandbox section`,children:[(0,w.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,w.jsxs)(O,{children:[i&&(0,w.jsx)(_,{disabled:u,onClick:()=>h(`resume`),type:`button`,variant:`primary`,children:(0,w.jsx)(y,{children:`Resume Sandbox`})}),(0,w.jsx)(_,{disabled:u,onClick:()=>i?m(!0):h(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,w.jsx)(y,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,f&&(0,w.jsx)(k,{$error:!0,role:`status`,children:f}),(0,w.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>m(!1),onConfirm:()=>h(`replace`),open:te,title:`Replace Sandbox?`,children:(0,w.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},N={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ye=({service:e=t()})=>{let[n,r]=(0,C.useState)({removeAds:!1}),[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(null);if((0,C.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,w.jsxs)(D,{"aria-label":`store section`,children:[(0,w.jsx)(`h2`,{children:`Store`}),(0,w.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(_,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),N.removeAds),type:`button`,variant:`primary`,children:(0,w.jsx)(y,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,w.jsx)(_,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),N.supportTip),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Leave a tip`})}),(0,w.jsx)(_,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,w.jsx)(y,{children:`Restore purchases`})})]}),o&&(0,w.jsx)(k,{$error:o.error,children:o.text})]})},be=v.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,xe=v(O)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Se=v.div`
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
`,Ce=v.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,we=v.li`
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
`,Te=v.svg`
  display: block;
  height: 64px;
  width: 100%;
`,P=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Ee=v.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,F=v.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,I=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,L=v.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,De=v.button`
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
`,Oe=v.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,R=v.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,z=v.span`
  font-size: 0.85rem;
  font-weight: 600;
`,ke=v.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Ae=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,je=(0,C.memo)(({value:e,onChange:t})=>{let n=ae();return(0,w.jsx)(I,{role:`group`,"aria-label":`theme style`,children:s.map(r=>(0,w.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${r.id}`,children:[(0,w.jsx)(L,{id:`style-section-${r.id}`,children:r.label}),(0,w.jsx)(F,{children:r.styles.map(r=>{let i=d[`${r}:${n?.mode}`]??a(n?.mode,r),{label:o,description:s}=f[r];return(0,w.jsxs)(De,{$preview:i,$selected:e===r,"aria-label":`use ${o} style`,"aria-pressed":e===r,onClick:()=>t?.(r),type:`button`,children:[(0,w.jsxs)(Oe,{"aria-hidden":`true`,$preview:i,children:[(0,w.jsx)(R,{$color:i.color.accent,$glow:!!i.game}),(0,w.jsx)(R,{$color:i.color.good,$width:`1.4rem`}),(0,w.jsx)(R,{$color:i.color.warn})]}),(0,w.jsxs)(z,{children:[e===r&&(0,w.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),o]}),(0,w.jsx)(ke,{$preview:i,children:s})]},r)})})]},r.id))})});je.displayName=`StylePicker`;var Me=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},B=v.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,V=v.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${g}
`,H=({label:e,danger:t=!1,children:n})=>C.Children.toArray(n).length===0?null:(0,w.jsxs)(`div`,{children:[(0,w.jsx)(B,{$danger:t,children:e}),(0,w.jsx)(V,{children:n})]}),U=v.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,W=ue`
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
`,G=v.button`
  ${W}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Ne=v.div`
  ${W}
`,K=v.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,q=v.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,J=v.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Y=v.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,X=v.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Z=v.div`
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
`,Q=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,C.useState)(!1);return i?(0,w.jsx)(U,{children:(0,w.jsxs)(Ne,{$danger:r,children:[(0,w.jsx)(q,{"aria-hidden":`true`,children:e}),(0,w.jsx)(J,{children:t}),i]})}):(0,w.jsxs)(U,{children:[(0,w.jsxs)(G,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,w.jsx)(q,{"aria-hidden":`true`,children:e}),(0,w.jsx)(J,{children:t}),n!=null&&n!==``&&(0,w.jsx)(Y,{children:n}),(0,w.jsx)(X,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,w.jsx)(Z,{children:o})]})},Pe=(0,C.memo)(function(){let[e,t]=(0,C.useState)(()=>i(o(new Date)));return(0,C.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(i(o(r)));let a=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,a.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,w.jsx)(Q,{icon:`💭`,label:`Thought for the day`,children:(0,w.jsxs)(D,{"aria-label":`today’s thought`,children:[(0,w.jsx)(`h2`,{children:`Thought for the day`}),(0,w.jsx)(`p`,{children:e})]})}):null}),$=({achievementGestures:n,onAchievementGestureChange:r,achievementNotificationSeconds:i,onAchievementNotificationSecondsChange:a,game:o,gameHaptics:s,onReset:d,onResetByteFoundry:ee,onRestartPurge:m,onSandboxOpened:h,layoutMode:ae=`auto`,onLayoutModeChange:se,themePreference:g=`system`,onThemePreferenceChange:ue,themeStyle:v=u,onThemeStyleChange:S})=>{let T=de(o.state),E=!!o.devModeActive,A=!!o.sandboxActive,j=o.supporterUnlocked,M=!E&&!A,[N,F]=(0,C.useState)(``),[I,L]=(0,C.useState)(null),[De,Oe]=(0,C.useState)(!1),[R,z]=(0,C.useState)(!1),ke=o.state.era?.count??0,B=o.state.eons?.balance??0,V=le(o.state),U=oe(o.state),W=o.state.purge?.points??0,G=e=>e===1?`Kernel`:`Kernels`,Ne=x(o.state,{kind:`rebootReached`}),q=x(o.state,{kind:`googolReached`}),J=x(o.state,{kind:`storageUnlocked`}),Y=o.state.prestigeMuseum??{history:[],pinnedIds:[]},X=new Set(Y.pinnedIds??[]),Z=Y.history??[],$=Z.filter(e=>X.has(e.id)),Fe=j?Z:Z.slice(0,1),Ie=e=>{e.preventDefault();let t=o.redeemUnlockCode(N);t.ok?(F(``),L({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):L({error:!0,text:`That code is not valid.`})},Le=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},Re=e=>{E||T&&e.isActive||window.confirm(c(e))&&o.clearSlot(e.id)},ze=()=>{T||E||window.confirm(p())&&o.eraseAllSaveProgress()},Be=()=>{le(o.state)&&(o.actions.eraAscend(),z(!1))},Ve=!!t().iapAvailable,He=Me(o.opsSamples??[],`money`),Ue=Me(o.opsSamples??[],`prestigePoints`);return(0,w.jsxs)(be,{children:[(0,w.jsx)(ce,{title:`Settings`}),(0,w.jsxs)(H,{label:`Game`,children:[!A&&!E&&(0,w.jsx)(Q,{icon:`🧪`,label:`Sandbox`,children:(0,w.jsx)(ve,{changeSandbox:o.changeSandbox,onOpened:h,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),E&&(0,w.jsx)(Q,{icon:`💛`,label:`Test Supporter`,value:j?`Unlocked`:null,children:(0,w.jsxs)(D,{"aria-label":`test supporter section`,children:[(0,w.jsx)(`h2`,{children:`Test Supporter`}),j?(0,w.jsx)(k,{children:`Unlocked in Dev Mode.`}):(0,w.jsx)(_,{"aria-label":`dummy supporter checkout`,onClick:()=>Oe(!o.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Dummy checkout (free)`})}),De&&(0,w.jsx)(k,{$error:!0,role:`alert`,children:`Couldn’t apply the test unlock. Try again.`})]})}),M&&(0,w.jsx)(Q,{icon:`💛`,label:`Supporter`,value:j?`Unlocked`:`Free`,children:(0,w.jsxs)(D,{"aria-label":`supporter pack section`,children:[(0,w.jsx)(`h2`,{children:`Supporter pack`}),(0,w.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),j?(0,w.jsxs)(k,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(P,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,w.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,w.jsxs)(me,{onSubmit:Ie,children:[(0,w.jsx)(he,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>F(e.target.value),placeholder:`Enter unlock code`,value:N}),(0,w.jsx)(_,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,w.jsx)(y,{children:`Redeem code`})})]})]}),I&&(0,w.jsx)(k,{$error:I.error,children:I.text})]})}),!A&&(0,w.jsx)(Q,{icon:`💾`,label:`Game slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,w.jsxs)(D,{"aria-label":`game slots section`,children:[(0,w.jsx)(`h2`,{children:`Game slots`}),(0,w.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),E&&(0,w.jsx)(P,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a regular game. Disable Dev Mode first.`}),(o.saveSlots??[]).map(e=>(0,w.jsxs)(xe,{$active:e.isActive,children:[(0,w.jsxs)(Se,{children:[(0,w.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,w.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:M?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,w.jsxs)(O,{children:[!e.isActive&&(0,w.jsx)(_,{"aria-label":`switch to ${e.name}`,disabled:E,onClick:()=>o.switchSaveSlot(e.id),title:E?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,w.jsx)(y,{children:`Play`})}),(0,w.jsx)(_,{"aria-label":`rename ${e.name}`,onClick:()=>Le(e),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Rename`})}),(0,w.jsx)(_,{"aria-label":`clear ${e.name}`,disabled:E||T&&e.isActive,onClick:()=>Re(e),title:E?`Disable Dev Mode first`:T&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(y,{children:`Clear…`})})]})]},e.id))]})}),Ne&&(0,w.jsx)(Q,{icon:`⏻`,label:`Reboot`,value:`${B} ${G(B)}`,children:(0,w.jsxs)(D,{"aria-label":`reboot section`,children:[(0,w.jsx)(`h2`,{children:`Reboot`}),(0,w.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Reboots`}),(0,w.jsx)(`strong`,{children:ke})]}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Kernels`}),(0,w.jsxs)(`strong`,{children:[B,` `,G(B)]})]}),(0,w.jsx)(`p`,{children:V?`Ready — next Reboot awards ${U} ${G(U)}.`:`Requires 1 Googol PP unspent (you have ${re(W)} PP).`}),(0,w.jsx)(_,{"aria-label":V?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!V,onClick:()=>z(!0),type:`button`,variant:`prestige`,children:(0,w.jsx)(y,{children:`⏻ Reboot…`})})]})}),q&&(0,w.jsx)(Q,{icon:`📜`,label:`System log`,value:j?`${Z.length}`:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`system log section`,children:[(0,w.jsx)(`h2`,{children:`System log`}),j?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),$.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(P,{children:`Pinned`}),(0,w.jsx)(Ce,{"aria-label":`pinned purge entries`,children:$.map(e=>(0,w.jsxs)(we,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ne(e.moneyBits)]})})]}),(0,w.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,w.jsx)(P,{children:`Recent history`}),Fe.length===0?(0,w.jsx)(P,{children:`No purges recorded yet.`}):(0,w.jsx)(Ce,{"aria-label":`system log history`,children:Fe.map(e=>(0,w.jsxs)(we,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ie(e.moneyBits)]})})]}),X.has(e.id)?(0,w.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Unpin`})}):(0,w.jsx)(_,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:X.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Pin`})})]},e.id))})]}):(0,w.jsxs)(P,{children:[`History still records in the background.`,M&&` Unlock Supporter to browse past purges and pin up to 10.`,Z.length>0&&` Latest: Purge #${Z[0].purgeNumber} (+${Z[0].pointsAwarded} PP).`]})]})}),J&&(0,w.jsx)(Q,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:j?null:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`task manager section`,children:[(0,w.jsx)(`h2`,{children:`Task Manager`}),j?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,ne(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,w.jsx)(P,{children:`Bits`}),(0,w.jsx)(Te,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:He||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,w.jsx)(P,{children:`Purge Points`}),(0,w.jsx)(Te,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:Ue||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,w.jsx)(P,{children:M?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,w.jsxs)(H,{label:`Data`,children:[!1,!A&&(0,w.jsx)(Q,{icon:`🗄`,label:`Backup / Restore`,children:(0,w.jsx)(ge,{game:o})}),Ve&&(0,w.jsx)(Q,{icon:`🛒`,label:`Store`,children:(0,w.jsx)(ye,{})}),(0,w.jsx)(Q,{icon:`ℹ`,label:`About`,children:(0,w.jsxs)(D,{"aria-label":`about section`,children:[(0,w.jsx)(`h2`,{children:`About`}),(0,w.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,w.jsx)(Q,{icon:`⚖`,label:`Legal`,children:(0,w.jsx)(_e,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,w.jsxs)(H,{label:`Display`,children:[(0,w.jsx)(Pe,{}),s?.supported&&(0,w.jsx)(Q,{icon:`◈`,label:`Haptics`,children:(0,w.jsxs)(D,{"aria-label":`haptic feedback`,children:[(0,w.jsx)(`h2`,{children:`Haptics`}),(0,w.jsxs)(K,{children:[(0,w.jsx)(`span`,{children:`Taps`}),(0,w.jsx)(l,{type:`button`,$on:s.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":s.taps,onClick:()=>s.change(`taps`,!s.taps)})]}),(0,w.jsxs)(K,{children:[(0,w.jsx)(`span`,{children:`Game events`}),(0,w.jsx)(l,{type:`button`,$on:s.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":s.events,onClick:()=>s.change(`events`,!s.events)})]})]})}),fe.enabled&&a&&(0,w.jsx)(Q,{icon:`🏆`,label:`Achievements`,value:`${i} s`,children:(0,w.jsxs)(D,{"aria-label":`achievement notification settings`,children:[(0,w.jsx)(`h2`,{children:`Achievements`}),(0,w.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,w.jsx)(pe,{seconds:i,onCommit:a}),r&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(K,{children:[(0,w.jsx)(`span`,{children:`Swipe to dismiss`}),(0,w.jsx)(l,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>r(`swipeDismiss`,!n.swipeDismiss)})]}),(0,w.jsxs)(K,{children:[(0,w.jsx)(`span`,{children:`Tap to expand`}),(0,w.jsx)(l,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>r(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,w.jsx)(Q,{icon:`🎨`,inline:(0,w.jsx)(Ee,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,w.jsx)(_,{"aria-label":`use ${e} theme`,"aria-pressed":g===e,onClick:()=>ue?.(e),type:`button`,variant:g===e?`primary`:`neutral`,children:(0,w.jsx)(y,{children:t})},e))}),label:`Theme`}),S&&(0,w.jsx)(Q,{icon:`✦`,label:`Style`,value:f[v]?.label??f.tens.label,children:(0,w.jsxs)(D,{"aria-label":`style settings`,children:[(0,w.jsx)(b,{as:`h2`,children:`Style`}),(0,w.jsx)(je,{value:v,onChange:S}),(0,w.jsx)(Ae,{children:`Each style has a light and a dark version, picked by Theme above.`})]})}),se&&(0,w.jsx)(Q,{icon:`◫`,label:`Layout`,inline:(0,w.jsx)(Ee,{role:`group`,"aria-label":`layout preference`,children:te.map(e=>(0,w.jsx)(_,{"aria-label":`use ${e} layout`,"aria-pressed":ae===e,onClick:()=>se(e),type:`button`,variant:ae===e?`primary`:`neutral`,children:(0,w.jsx)(y,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,w.jsx)(H,{danger:!0,label:`Danger zone`,children:(0,w.jsx)(Q,{danger:!0,icon:`⚠`,label:A?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,w.jsxs)(D,{"aria-label":`danger zone`,children:[(0,w.jsx)(`h2`,{children:`Danger zone`}),(0,w.jsx)(`p`,{children:A?`Reset Sandbox progress and start from the Byte Foundry.`:(0,w.jsxs)(w.Fragment,{children:[`Erase progress in “`,o.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,w.jsxs)(_,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:T,onClick:d,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,w.jsxs)(y,{children:[`↺ `,A?`Reset Sandbox…`:`Reset current game…`]}),(0,w.jsx)(b,{id:`settings-reset-description`,children:A?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,w.jsx)(_,{"aria-label":`Restart current Purge`,disabled:T,onClick:m,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(y,{children:`↺ Restart current Purge…`})})]}),(0,w.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,w.jsxs)(_,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:T,onClick:ee,title:T?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,w.jsx)(y,{children:`↺ Reformat Byte Foundry…`}),(0,w.jsx)(b,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!A&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,w.jsx)(_,{"aria-label":`Erase all game progress`,disabled:T||E,onClick:ze,title:E?`Disable Dev Mode first`:T?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(y,{children:`Erase all game progress…`})})]})]})})}),(0,w.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>z(!1),onConfirm:Be,open:R,title:`Reboot?`,children:[(0,w.jsxs)(`p`,{children:[`Awards `,U,` `,G(U),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{$ as default};