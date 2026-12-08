import{F as e,I as t,L as n,R as r,_ as i,a,g as o,i as s,l as c,m as ee,n as l,o as u,r as d,s as te,u as f,v as ne}from"./index-BEotJTYt.js";import{i as p,t as m}from"./react-sySUN5R7.js";import{Go as re,Ho as ie,Wo as ae,ac as h,er as oe,h as se,m as g,n as ce,na as le,nc as _,o as v,pa as ue,qo as de,rc as y,s as b,u as x,xi as S}from"./PageHeader-CWMFyVTx.js";import{t as C}from"./StatCard-CXqrCL73.js";var w=p(m(),1),T=se(),E=y.input`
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
`,D=y.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function fe({seconds:e,onCommit:t}){let n=(0,w.useRef)(null),[r,i]=(0,w.useState)(null),a=r??e;return(0,w.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(E,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,T.jsxs)(D,{"aria-hidden":`true`,children:[(0,T.jsxs)(`span`,{children:[3,` s`]}),(0,T.jsxs)(`strong`,{children:[a,` s`]}),(0,T.jsxs)(`span`,{children:[15,` s`]})]})]})}var O=y(C)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,k=y.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,pe=y.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,me=y.input`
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
`,A=y.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,j=y.textarea`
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
`,M={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},he=({game:e})=>{let[t,n]=(0,w.useState)(``),[r,i]=(0,w.useState)(null),a=(0,w.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:M[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,T.jsxs)(O,{"aria-label":`backup and restore section`,children:[(0,T.jsx)(`h2`,{children:`Backup / Restore`}),(0,T.jsx)(j,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,T.jsxs)(k,{children:[(0,T.jsx)(v,{onClick:o,type:`button`,children:(0,T.jsx)(b,{children:`Copy backup`})}),(0,T.jsx)(v,{onClick:s,type:`button`,children:(0,T.jsx)(b,{children:`Download file`})}),(0,T.jsx)(v,{onClick:()=>a.current?.click(),type:`button`,children:(0,T.jsx)(b,{children:`Choose file…`})}),(0,T.jsx)(v,{onClick:()=>c(t),type:`button`,children:(0,T.jsx)(b,{children:`Import`})}),(0,T.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,T.jsx)(A,{$error:r.error,children:r.text})]})},N=y.div`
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
`,ge=({onTermsSkimmed:e})=>{let t=(0,w.useRef)(null),i=(0,w.useRef)(!1),a=(0,w.useRef)(e);return a.current=e,(0,w.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?i.current=!0:(i.current&&Date.now()-t.current<=3e3&&a.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,T.jsxs)(O,{"aria-label":`legal section`,children:[(0,T.jsx)(`h2`,{children:`Legal`}),(0,T.jsxs)(N,{children:[(0,T.jsx)(`a`,{href:n,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,T.jsx)(`a`,{href:r,onClick:()=>{t.current=Date.now(),i.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},_e=({changeSandbox:t,onOpened:n,slotId:r})=>{let[i,a]=(0,w.useState)(!1),[o,s]=(0,w.useState)(!0),[c,ee]=(0,w.useState)(!1),[l,u]=(0,w.useState)(!1),[d,f]=(0,w.useState)(``),[ne,p]=(0,w.useState)(!1);(0,w.useEffect)(()=>{let e=!0;return Promise.all([te(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),ee(!0))}).catch(()=>{e&&f(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let m=async e=>{p(!1),u(!0),f(``);let r=await t(e);u(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):f(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,T.jsxs)(O,{"aria-label":`sandbox section`,children:[(0,T.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,T.jsxs)(k,{children:[i&&(0,T.jsx)(v,{disabled:l,onClick:()=>m(`resume`),type:`button`,variant:`primary`,children:(0,T.jsx)(b,{children:`Resume Sandbox`})}),(0,T.jsx)(v,{disabled:l,onClick:()=>i?p(!0):m(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,T.jsx)(b,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,d&&(0,T.jsx)(A,{$error:!0,role:`status`,children:d}),(0,T.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>p(!1),onConfirm:()=>m(`replace`),open:ne,title:`Replace Sandbox?`,children:(0,T.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},P={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ve=({service:e=t()})=>{let[n,r]=(0,w.useState)({removeAds:!1}),[i,a]=(0,w.useState)(!1),[o,s]=(0,w.useState)(null);if((0,w.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,T.jsxs)(O,{"aria-label":`store section`,children:[(0,T.jsx)(`h2`,{children:`Store`}),(0,T.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,T.jsxs)(k,{children:[(0,T.jsx)(v,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),P.removeAds),type:`button`,variant:`primary`,children:(0,T.jsx)(b,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,T.jsx)(v,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),P.supportTip),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Leave a tip`})}),(0,T.jsx)(v,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,T.jsx)(b,{children:`Restore purchases`})})]}),o&&(0,T.jsx)(A,{$error:o.error,children:o.text})]})},ye=y.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,be=y(k)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,xe=y.div`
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
`,Se=y.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ce=y.li`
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
`,we=y.svg`
  display: block;
  height: 64px;
  width: 100%;
`,F=y.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Te=y.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,I=y.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Ee=y.button`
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
`,De=y.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,L=y.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,R=y.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Oe=y.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,ke=y.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Ae=(0,w.memo)(({value:e,onChange:t})=>{let n=h();return(0,T.jsx)(I,{role:`group`,"aria-label":`theme style`,children:s.map(r=>{let i=u[`${r}:${n?.mode}`]??a(n?.mode,r),{label:o,description:s}=d[r];return(0,T.jsxs)(Ee,{$preview:i,$selected:e===r,"aria-label":`use ${o} style`,"aria-pressed":e===r,onClick:()=>t?.(r),type:`button`,children:[(0,T.jsxs)(De,{"aria-hidden":`true`,$preview:i,children:[(0,T.jsx)(L,{$color:i.color.accent,$glow:!!i.game}),(0,T.jsx)(L,{$color:i.color.good,$width:`1.4rem`}),(0,T.jsx)(L,{$color:i.color.warn})]}),(0,T.jsxs)(R,{children:[e===r&&(0,T.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),o]}),(0,T.jsx)(Oe,{$preview:i,children:s})]},r)})})});Ae.displayName=`StylePicker`;var je=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},z=y.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,B=y.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${g}
`,V=({label:e,danger:t=!1,children:n})=>(0,T.jsxs)(`div`,{children:[(0,T.jsx)(z,{$danger:t,children:e}),(0,T.jsx)(B,{children:n})]}),H=y.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,U=_`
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
`,W=y.button`
  ${U}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,G=y.div`
  ${U}
`,K=y.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,q=y.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,J=y.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Y=y.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,X=y.div`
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
`,Z=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,w.useState)(!1);return i?(0,T.jsx)(H,{children:(0,T.jsxs)(G,{$danger:r,children:[(0,T.jsx)(K,{"aria-hidden":`true`,children:e}),(0,T.jsx)(q,{children:t}),i]})}):(0,T.jsxs)(H,{children:[(0,T.jsxs)(W,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,T.jsx)(K,{"aria-hidden":`true`,children:e}),(0,T.jsx)(q,{children:t}),n!=null&&n!==``&&(0,T.jsx)(J,{children:n}),(0,T.jsx)(Y,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,T.jsx)(X,{children:o})]})},Me=(0,w.memo)(function(){let[e,t]=(0,w.useState)(()=>i(o(new Date)));return(0,w.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(i(o(r)));let a=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,a.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,T.jsx)(Z,{icon:`💭`,label:`Thought for the day`,children:(0,T.jsxs)(O,{"aria-label":`today’s thought`,children:[(0,T.jsx)(`h2`,{children:`Thought for the day`}),(0,T.jsx)(`p`,{children:e})]})}):null}),Q=({achievementNotificationSeconds:n,onAchievementNotificationSecondsChange:r,game:i,gameHaptics:a,onReset:o,onResetByteFoundry:s,onRestartPurge:u,onSandboxOpened:te,layoutMode:p=`auto`,onLayoutModeChange:m,themePreference:h=`system`,onThemePreferenceChange:se,themeStyle:g=l,onThemeStyleChange:_})=>{let y=ue(i.state),C=!!i.devModeActive,E=!!i.sandboxActive,D=i.supporterUnlocked,j=!C&&!E,[M,N]=(0,w.useState)(``),[P,I]=(0,w.useState)(null),[Ee,De]=(0,w.useState)(!1),[L,R]=(0,w.useState)(!1),Oe=i.state.era?.count??0,z=i.state.eons?.balance??0,B=le(i.state),H=oe(i.state),U=i.state.purge?.points??0,W=e=>e===1?`Kernel`:`Kernels`,G=S(i.state,{kind:`rebootReached`}),K=S(i.state,{kind:`googolReached`}),q=S(i.state,{kind:`storageUnlocked`}),J=i.state.prestigeMuseum??{history:[],pinnedIds:[]},Y=new Set(J.pinnedIds??[]),X=J.history??[],Q=X.filter(e=>Y.has(e.id)),$=D?X:X.slice(0,1),Ne=e=>{e.preventDefault();let t=i.redeemUnlockCode(M);t.ok?(N(``),I({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):I({error:!0,text:`That code is not valid.`})},Pe=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&i.renameSaveSlot(e.id,t)},Fe=e=>{C||y&&e.isActive||window.confirm(c(e))&&i.clearSlot(e.id)},Ie=()=>{y||C||window.confirm(f())&&i.eraseAllSaveProgress()},Le=()=>{le(i.state)&&(i.actions.eraAscend(),R(!1))},Re=!!t().iapAvailable,ze=je(i.opsSamples??[],`money`),Be=je(i.opsSamples??[],`prestigePoints`);return(0,T.jsxs)(ye,{children:[(0,T.jsx)(ce,{title:`Settings`}),(0,T.jsxs)(V,{label:`Game`,children:[!E&&!C&&(0,T.jsx)(Z,{icon:`🧪`,label:`Sandbox`,children:(0,T.jsx)(_e,{changeSandbox:i.changeSandbox,onOpened:te,slotId:i.savesMeta?.activeSlotId??`0`},i.savesMeta?.activeSlotId)}),C&&(0,T.jsx)(Z,{icon:`💛`,label:`Test Supporter`,value:D?`Unlocked`:null,children:(0,T.jsxs)(O,{"aria-label":`test supporter section`,children:[(0,T.jsx)(`h2`,{children:`Test Supporter`}),D?(0,T.jsx)(A,{children:`Unlocked in Dev Mode.`}):(0,T.jsx)(v,{"aria-label":`dummy supporter checkout`,onClick:()=>De(!i.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Dummy checkout (free)`})}),Ee&&(0,T.jsx)(A,{$error:!0,role:`alert`,children:`Couldn’t apply the test unlock. Try again.`})]})}),j&&(0,T.jsx)(Z,{icon:`💛`,label:`Supporter`,value:D?`Unlocked`:`Free`,children:(0,T.jsxs)(O,{"aria-label":`supporter pack section`,children:[(0,T.jsx)(`h2`,{children:`Supporter pack`}),(0,T.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),D?(0,T.jsxs)(A,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(F,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,T.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,T.jsxs)(pe,{onSubmit:Ne,children:[(0,T.jsx)(me,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>N(e.target.value),placeholder:`Enter unlock code`,value:M}),(0,T.jsx)(v,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,T.jsx)(b,{children:`Redeem code`})})]})]}),P&&(0,T.jsx)(A,{$error:P.error,children:P.text})]})}),!E&&(0,T.jsx)(Z,{icon:`💾`,label:`Game slots`,value:i.saveSlots?.find(e=>e.isActive)?.name,children:(0,T.jsxs)(O,{"aria-label":`game slots section`,children:[(0,T.jsx)(`h2`,{children:`Game slots`}),(0,T.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),C&&(0,T.jsx)(F,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a regular game. Disable Dev Mode first.`}),(i.saveSlots??[]).map(e=>(0,T.jsxs)(be,{$active:e.isActive,children:[(0,T.jsxs)(xe,{children:[(0,T.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,T.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:j?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,T.jsxs)(k,{children:[!e.isActive&&(0,T.jsx)(v,{"aria-label":`switch to ${e.name}`,disabled:C,onClick:()=>i.switchSaveSlot(e.id),title:C?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,T.jsx)(b,{children:`Play`})}),(0,T.jsx)(v,{"aria-label":`rename ${e.name}`,onClick:()=>Pe(e),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Rename`})}),(0,T.jsx)(v,{"aria-label":`clear ${e.name}`,disabled:C||y&&e.isActive,onClick:()=>Fe(e),title:C?`Disable Dev Mode first`:y&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(b,{children:`Clear…`})})]})]},e.id))]})}),G&&(0,T.jsx)(Z,{icon:`⏻`,label:`Reboot`,value:`${z} ${W(z)}`,children:(0,T.jsxs)(O,{"aria-label":`reboot section`,children:[(0,T.jsx)(`h2`,{children:`Reboot`}),(0,T.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,T.jsxs)(k,{children:[(0,T.jsx)(`span`,{children:`Reboots`}),(0,T.jsx)(`strong`,{children:Oe})]}),(0,T.jsxs)(k,{children:[(0,T.jsx)(`span`,{children:`Kernels`}),(0,T.jsxs)(`strong`,{children:[z,` `,W(z)]})]}),(0,T.jsx)(`p`,{children:B?`Ready — next Reboot awards ${H} ${W(H)}.`:`Requires 1 Googol PP unspent (you have ${ie(U)} PP).`}),(0,T.jsx)(v,{"aria-label":B?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!B,onClick:()=>R(!0),type:`button`,variant:`prestige`,children:(0,T.jsx)(b,{children:`⏻ Reboot…`})})]})}),K&&(0,T.jsx)(Z,{icon:`📜`,label:`System log`,value:D?`${X.length}`:`🔒`,children:(0,T.jsxs)(O,{"aria-label":`system log section`,children:[(0,T.jsx)(`h2`,{children:`System log`}),D?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Q.length>0&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(F,{children:`Pinned`}),(0,T.jsx)(Se,{"aria-label":`pinned purge entries`,children:Q.map(e=>(0,T.jsxs)(Ce,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,T.jsx)(`div`,{children:(0,T.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,re(e.moneyBits)]})})]}),(0,T.jsx)(v,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,T.jsx)(F,{children:`Recent history`}),$.length===0?(0,T.jsx)(F,{children:`No purges recorded yet.`}):(0,T.jsx)(Se,{"aria-label":`system log history`,children:$.map(e=>(0,T.jsxs)(Ce,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,T.jsx)(`div`,{children:(0,T.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ae(e.moneyBits)]})})]}),Y.has(e.id)?(0,T.jsx)(v,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Unpin`})}):(0,T.jsx)(v,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Y.size>=10,onClick:()=>i.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Pin`})})]},e.id))})]}):(0,T.jsxs)(F,{children:[`History still records in the background.`,j&&` Unlock Supporter to browse past purges and pin up to 10.`,X.length>0&&` Latest: Purge #${X[0].purgeNumber} (+${X[0].pointsAwarded} PP).`]})]})}),q&&(0,T.jsx)(Z,{icon:`📈`,label:`Task Manager`,onOpen:()=>i.actions.recordEasterEgg?.(`taskManagerOpened`),value:D?null:`🔒`,children:(0,T.jsxs)(O,{"aria-label":`task manager section`,children:[(0,T.jsx)(`h2`,{children:`Task Manager`}),D?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,re(i.state.resources?.base??0),` · PP: `,i.state.purge?.points??0]}),(0,T.jsx)(F,{children:`Bits`}),(0,T.jsx)(we,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,T.jsx)(`path`,{d:ze||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,T.jsx)(F,{children:`Purge Points`}),(0,T.jsx)(we,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,T.jsx)(`path`,{d:Be||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,T.jsx)(F,{children:j?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,T.jsxs)(V,{label:`Data`,children:[!1,!E&&(0,T.jsx)(Z,{icon:`🗄`,label:`Backup / Restore`,children:(0,T.jsx)(he,{game:i})}),Re&&(0,T.jsx)(Z,{icon:`🛒`,label:`Store`,children:(0,T.jsx)(ve,{})}),(0,T.jsx)(Z,{icon:`ℹ`,label:`About`,children:(0,T.jsxs)(O,{"aria-label":`about section`,children:[(0,T.jsx)(`h2`,{children:`About`}),(0,T.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,T.jsx)(Z,{icon:`⚖`,label:`Legal`,children:(0,T.jsx)(ge,{onTermsSkimmed:()=>i.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,T.jsxs)(V,{label:`Display`,children:[(0,T.jsx)(Me,{}),a?.supported&&(0,T.jsx)(Z,{icon:`◈`,label:`Haptics`,inline:(0,T.jsx)(ee,{$on:a.enabled,"aria-label":`Haptics`,"aria-pressed":a.enabled,onClick:()=>a.change(!a.enabled)})}),de.enabled&&r&&(0,T.jsx)(Z,{icon:`🏆`,label:`Achievement notifications`,value:`${n} s`,children:(0,T.jsxs)(O,{"aria-label":`achievement notification settings`,children:[(0,T.jsx)(`h2`,{children:`Achievement notifications`}),(0,T.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,T.jsx)(fe,{seconds:n,onCommit:r})]})}),(0,T.jsx)(Z,{icon:`🎨`,inline:(0,T.jsx)(Te,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,T.jsx)(v,{"aria-label":`use ${e} theme`,"aria-pressed":h===e,onClick:()=>se?.(e),type:`button`,variant:h===e?`primary`:`neutral`,children:(0,T.jsx)(b,{children:t})},e))}),label:`Theme`}),_&&(0,T.jsx)(Z,{icon:`✦`,label:`Style`,value:d[g]?.label??d.tens.label,children:(0,T.jsxs)(O,{"aria-label":`style settings`,children:[(0,T.jsx)(x,{as:`h2`,children:`Style`}),(0,T.jsx)(Ae,{value:g,onChange:_}),(0,T.jsx)(ke,{children:`Each style has a light and a dark version, picked by Theme above.`})]})}),m&&(0,T.jsx)(Z,{icon:`◫`,label:`Layout`,inline:(0,T.jsx)(Te,{role:`group`,"aria-label":`layout preference`,children:ne.map(e=>(0,T.jsx)(v,{"aria-label":`use ${e} layout`,"aria-pressed":p===e,onClick:()=>m(e),type:`button`,variant:p===e?`primary`:`neutral`,children:(0,T.jsx)(b,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,T.jsx)(V,{danger:!0,label:`Danger zone`,children:(0,T.jsx)(Z,{danger:!0,icon:`⚠`,label:E?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,T.jsxs)(O,{"aria-label":`danger zone`,children:[(0,T.jsx)(`h2`,{children:`Danger zone`}),(0,T.jsx)(`p`,{children:E?`Reset Sandbox progress and start from the Byte Foundry.`:(0,T.jsxs)(T.Fragment,{children:[`Erase progress in “`,i.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,T.jsxs)(v,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:y,onClick:o,title:y?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,T.jsxs)(b,{children:[`↺ `,E?`Reset Sandbox…`:`Reset current game…`]}),(0,T.jsx)(x,{id:`settings-reset-description`,children:E?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),i.state.intro?.mainGameUnlocked&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,T.jsx)(v,{"aria-label":`Restart current Purge`,disabled:y,onClick:u,title:y?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(b,{children:`↺ Restart current Purge…`})})]}),(0,T.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,T.jsxs)(v,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:y,onClick:s,title:y?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,T.jsx)(b,{children:`↺ Reformat Byte Foundry…`}),(0,T.jsx)(x,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!E&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,T.jsx)(v,{"aria-label":`Erase all game progress`,disabled:y||C,onClick:Ie,title:C?`Disable Dev Mode first`:y?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(b,{children:`Erase all game progress…`})})]})]})})}),(0,T.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>R(!1),onConfirm:Le,open:L,title:`Reboot?`,children:[(0,T.jsxs)(`p`,{children:[`Awards `,H,` `,W(H),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{Q as default};