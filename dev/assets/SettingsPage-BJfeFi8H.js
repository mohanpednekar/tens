import{F as e,I as t,L as n,R as r,_ as i,a,g as o,i as s,l as c,m as ee,n as l,o as u,r as d,s as te,u as f,v as ne}from"./index-DsZfvp4E.js";import{i as p,t as m}from"./react-sySUN5R7.js";import{Go as re,Ho as ie,Wo as ae,ac as h,er as oe,h as g,m as _,n as se,na as v,nc as y,o as b,pa as ce,qo as le,rc as x,s as S,u as C,xi as w}from"./PageHeader-CPCAPYAC.js";import{t as T}from"./StatCard-CewYTkJN.js";var E=p(m(),1),D=g(),O=x.input`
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
`;function ue({seconds:e,onCommit:t}){let n=(0,E.useRef)(null),[r,i]=(0,E.useState)(null),a=r??e;return(0,E.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(O,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,D.jsxs)(k,{"aria-hidden":`true`,children:[(0,D.jsxs)(`span`,{children:[3,` s`]}),(0,D.jsxs)(`strong`,{children:[a,` s`]}),(0,D.jsxs)(`span`,{children:[15,` s`]})]})]})}var A=x(T)`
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
`,de=x.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,fe=x.input`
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
`,P={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},pe=({game:e})=>{let[t,n]=(0,E.useState)(``),[r,i]=(0,E.useState)(null),a=(0,E.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:P[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,D.jsxs)(A,{"aria-label":`backup and restore section`,children:[(0,D.jsx)(`h2`,{children:`Backup / Restore`}),(0,D.jsx)(N,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,D.jsxs)(j,{children:[(0,D.jsx)(b,{onClick:o,type:`button`,children:(0,D.jsx)(S,{children:`Copy backup`})}),(0,D.jsx)(b,{onClick:s,type:`button`,children:(0,D.jsx)(S,{children:`Download file`})}),(0,D.jsx)(b,{onClick:()=>a.current?.click(),type:`button`,children:(0,D.jsx)(S,{children:`Choose file…`})}),(0,D.jsx)(b,{onClick:()=>c(t),type:`button`,children:(0,D.jsx)(S,{children:`Import`})}),(0,D.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,D.jsx)(M,{$error:r.error,children:r.text})]})},F=x.div`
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
`,me=({onTermsSkimmed:e})=>{let t=(0,E.useRef)(null),i=(0,E.useRef)(!1),a=(0,E.useRef)(e);return a.current=e,(0,E.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?i.current=!0:(i.current&&Date.now()-t.current<=3e3&&a.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,D.jsxs)(A,{"aria-label":`legal section`,children:[(0,D.jsx)(`h2`,{children:`Legal`}),(0,D.jsxs)(F,{children:[(0,D.jsx)(`a`,{href:n,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,D.jsx)(`a`,{href:r,onClick:()=>{t.current=Date.now(),i.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},he=({changeSandbox:t,onOpened:n,slotId:r})=>{let[i,a]=(0,E.useState)(!1),[o,s]=(0,E.useState)(!0),[c,ee]=(0,E.useState)(!1),[l,u]=(0,E.useState)(!1),[d,f]=(0,E.useState)(``),[ne,p]=(0,E.useState)(!1);(0,E.useEffect)(()=>{let e=!0;return Promise.all([te(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),ee(!0))}).catch(()=>{e&&f(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let m=async e=>{p(!1),u(!0),f(``);let r=await t(e);u(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):f(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,D.jsxs)(A,{"aria-label":`sandbox section`,children:[(0,D.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,D.jsxs)(j,{children:[i&&(0,D.jsx)(b,{disabled:l,onClick:()=>m(`resume`),type:`button`,variant:`primary`,children:(0,D.jsx)(S,{children:`Resume Sandbox`})}),(0,D.jsx)(b,{disabled:l,onClick:()=>i?p(!0):m(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,D.jsx)(S,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,d&&(0,D.jsx)(M,{$error:!0,role:`status`,children:d}),(0,D.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>p(!1),onConfirm:()=>m(`replace`),open:ne,title:`Replace Sandbox?`,children:(0,D.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},I={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ge=({service:e=t()})=>{let[n,r]=(0,E.useState)({removeAds:!1}),[i,a]=(0,E.useState)(!1),[o,s]=(0,E.useState)(null);if((0,E.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,D.jsxs)(A,{"aria-label":`store section`,children:[(0,D.jsx)(`h2`,{children:`Store`}),(0,D.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,D.jsxs)(j,{children:[(0,D.jsx)(b,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),I.removeAds),type:`button`,variant:`primary`,children:(0,D.jsx)(S,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,D.jsx)(b,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),I.supportTip),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Leave a tip`})}),(0,D.jsx)(b,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,D.jsx)(S,{children:`Restore purchases`})})]}),o&&(0,D.jsx)(M,{$error:o.error,children:o.text})]})},_e=x.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,ve=x(j)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,ye=x.div`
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
`,be=x.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,xe=x.li`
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
`,Se=x.svg`
  display: block;
  height: 64px;
  width: 100%;
`,L=x.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Ce=x.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,R=x.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,we=x.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,Te=x.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Ee=x.button`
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
`,z=x.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,B=x.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,V=x.span`
  font-size: 0.85rem;
  font-weight: 600;
`,H=x.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,De=x.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Oe=(0,E.memo)(({value:e,onChange:t})=>{let n=h();return(0,D.jsx)(we,{role:`group`,"aria-label":`theme style`,children:s.map(r=>(0,D.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${r.id}`,children:[(0,D.jsx)(Te,{id:`style-section-${r.id}`,children:r.label}),(0,D.jsx)(R,{children:r.styles.map(r=>{let i=u[`${r}:${n?.mode}`]??a(n?.mode,r),{label:o,description:s}=d[r];return(0,D.jsxs)(Ee,{$preview:i,$selected:e===r,"aria-label":`use ${o} style`,"aria-pressed":e===r,onClick:()=>t?.(r),type:`button`,children:[(0,D.jsxs)(z,{"aria-hidden":`true`,$preview:i,children:[(0,D.jsx)(B,{$color:i.color.accent,$glow:!!i.game}),(0,D.jsx)(B,{$color:i.color.good,$width:`1.4rem`}),(0,D.jsx)(B,{$color:i.color.warn})]}),(0,D.jsxs)(V,{children:[e===r&&(0,D.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),o]}),(0,D.jsx)(H,{$preview:i,children:s})]},r)})})]},r.id))})});Oe.displayName=`StylePicker`;var ke=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},U=x.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,Ae=x.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${_}
`,W=({label:e,danger:t=!1,children:n})=>E.Children.toArray(n).length===0?null:(0,D.jsxs)(`div`,{children:[(0,D.jsx)(U,{$danger:t,children:e}),(0,D.jsx)(Ae,{children:n})]}),G=x.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,K=y`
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
`,je=x.button`
  ${K}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,Me=x.div`
  ${K}
`,q=x.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,J=x.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Y=x.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,X=x.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Z=x.div`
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
`,Q=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,E.useState)(!1);return i?(0,D.jsx)(G,{children:(0,D.jsxs)(Me,{$danger:r,children:[(0,D.jsx)(q,{"aria-hidden":`true`,children:e}),(0,D.jsx)(J,{children:t}),i]})}):(0,D.jsxs)(G,{children:[(0,D.jsxs)(je,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,D.jsx)(q,{"aria-hidden":`true`,children:e}),(0,D.jsx)(J,{children:t}),n!=null&&n!==``&&(0,D.jsx)(Y,{children:n}),(0,D.jsx)(X,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,D.jsx)(Z,{children:o})]})},Ne=(0,E.memo)(function(){let[e,t]=(0,E.useState)(()=>i(o(new Date)));return(0,E.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(i(o(r)));let a=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,a.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,D.jsx)(Q,{icon:`💭`,label:`Thought for the day`,children:(0,D.jsxs)(A,{"aria-label":`today’s thought`,children:[(0,D.jsx)(`h2`,{children:`Thought for the day`}),(0,D.jsx)(`p`,{children:e})]})}):null}),$=({achievementNotificationSeconds:n,onAchievementNotificationSecondsChange:r,game:i,gameHaptics:a,onReset:o,onResetByteFoundry:s,onRestartPurge:u,onSandboxOpened:te,layoutMode:p=`auto`,onLayoutModeChange:m,themePreference:h=`system`,onThemePreferenceChange:g,themeStyle:_=l,onThemeStyleChange:y})=>{let x=ce(i.state),T=!!i.devModeActive,O=!!i.sandboxActive,k=i.supporterUnlocked,N=!T&&!O,[P,F]=(0,E.useState)(``),[I,R]=(0,E.useState)(null),[we,Te]=(0,E.useState)(!1),[Ee,z]=(0,E.useState)(!1),B=i.state.era?.count??0,V=i.state.eons?.balance??0,H=v(i.state),U=oe(i.state),Ae=i.state.purge?.points??0,G=e=>e===1?`Kernel`:`Kernels`,K=w(i.state,{kind:`rebootReached`}),je=w(i.state,{kind:`googolReached`}),Me=w(i.state,{kind:`storageUnlocked`}),q=i.state.prestigeMuseum??{history:[],pinnedIds:[]},J=new Set(q.pinnedIds??[]),Y=q.history??[],X=Y.filter(e=>J.has(e.id)),Z=k?Y:Y.slice(0,1),$=e=>{e.preventDefault();let t=i.redeemUnlockCode(P);t.ok?(F(``),R({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):R({error:!0,text:`That code is not valid.`})},Pe=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&i.renameSaveSlot(e.id,t)},Fe=e=>{T||x&&e.isActive||window.confirm(c(e))&&i.clearSlot(e.id)},Ie=()=>{x||T||window.confirm(f())&&i.eraseAllSaveProgress()},Le=()=>{v(i.state)&&(i.actions.eraAscend(),z(!1))},Re=!!t().iapAvailable,ze=ke(i.opsSamples??[],`money`),Be=ke(i.opsSamples??[],`prestigePoints`);return(0,D.jsxs)(_e,{children:[(0,D.jsx)(se,{title:`Settings`}),(0,D.jsxs)(W,{label:`Game`,children:[!O&&!T&&(0,D.jsx)(Q,{icon:`🧪`,label:`Sandbox`,children:(0,D.jsx)(he,{changeSandbox:i.changeSandbox,onOpened:te,slotId:i.savesMeta?.activeSlotId??`0`},i.savesMeta?.activeSlotId)}),T&&(0,D.jsx)(Q,{icon:`💛`,label:`Test Supporter`,value:k?`Unlocked`:null,children:(0,D.jsxs)(A,{"aria-label":`test supporter section`,children:[(0,D.jsx)(`h2`,{children:`Test Supporter`}),k?(0,D.jsx)(M,{children:`Unlocked in Dev Mode.`}):(0,D.jsx)(b,{"aria-label":`dummy supporter checkout`,onClick:()=>Te(!i.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Dummy checkout (free)`})}),we&&(0,D.jsx)(M,{$error:!0,role:`alert`,children:`Couldn’t apply the test unlock. Try again.`})]})}),N&&(0,D.jsx)(Q,{icon:`💛`,label:`Supporter`,value:k?`Unlocked`:`Free`,children:(0,D.jsxs)(A,{"aria-label":`supporter pack section`,children:[(0,D.jsx)(`h2`,{children:`Supporter pack`}),(0,D.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),k?(0,D.jsxs)(M,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(L,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,D.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,D.jsxs)(de,{onSubmit:$,children:[(0,D.jsx)(fe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>F(e.target.value),placeholder:`Enter unlock code`,value:P}),(0,D.jsx)(b,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,D.jsx)(S,{children:`Redeem code`})})]})]}),I&&(0,D.jsx)(M,{$error:I.error,children:I.text})]})}),!O&&(0,D.jsx)(Q,{icon:`💾`,label:`Game slots`,value:i.saveSlots?.find(e=>e.isActive)?.name,children:(0,D.jsxs)(A,{"aria-label":`game slots section`,children:[(0,D.jsx)(`h2`,{children:`Game slots`}),(0,D.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),T&&(0,D.jsx)(L,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a regular game. Disable Dev Mode first.`}),(i.saveSlots??[]).map(e=>(0,D.jsxs)(ve,{$active:e.isActive,children:[(0,D.jsxs)(ye,{children:[(0,D.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,D.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:N?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,D.jsxs)(j,{children:[!e.isActive&&(0,D.jsx)(b,{"aria-label":`switch to ${e.name}`,disabled:T,onClick:()=>i.switchSaveSlot(e.id),title:T?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,D.jsx)(S,{children:`Play`})}),(0,D.jsx)(b,{"aria-label":`rename ${e.name}`,onClick:()=>Pe(e),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Rename`})}),(0,D.jsx)(b,{"aria-label":`clear ${e.name}`,disabled:T||x&&e.isActive,onClick:()=>Fe(e),title:T?`Disable Dev Mode first`:x&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(S,{children:`Clear…`})})]})]},e.id))]})}),K&&(0,D.jsx)(Q,{icon:`⏻`,label:`Reboot`,value:`${V} ${G(V)}`,children:(0,D.jsxs)(A,{"aria-label":`reboot section`,children:[(0,D.jsx)(`h2`,{children:`Reboot`}),(0,D.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,D.jsxs)(j,{children:[(0,D.jsx)(`span`,{children:`Reboots`}),(0,D.jsx)(`strong`,{children:B})]}),(0,D.jsxs)(j,{children:[(0,D.jsx)(`span`,{children:`Kernels`}),(0,D.jsxs)(`strong`,{children:[V,` `,G(V)]})]}),(0,D.jsx)(`p`,{children:H?`Ready — next Reboot awards ${U} ${G(U)}.`:`Requires 1 Googol PP unspent (you have ${ie(Ae)} PP).`}),(0,D.jsx)(b,{"aria-label":H?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!H,onClick:()=>z(!0),type:`button`,variant:`prestige`,children:(0,D.jsx)(S,{children:`⏻ Reboot…`})})]})}),je&&(0,D.jsx)(Q,{icon:`📜`,label:`System log`,value:k?`${Y.length}`:`🔒`,children:(0,D.jsxs)(A,{"aria-label":`system log section`,children:[(0,D.jsx)(`h2`,{children:`System log`}),k?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),X.length>0&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(L,{children:`Pinned`}),(0,D.jsx)(be,{"aria-label":`pinned purge entries`,children:X.map(e=>(0,D.jsxs)(xe,{children:[(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,D.jsx)(`div`,{children:(0,D.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,re(e.moneyBits)]})})]}),(0,D.jsx)(b,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,D.jsx)(L,{children:`Recent history`}),Z.length===0?(0,D.jsx)(L,{children:`No purges recorded yet.`}):(0,D.jsx)(be,{"aria-label":`system log history`,children:Z.map(e=>(0,D.jsxs)(xe,{children:[(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,D.jsx)(`div`,{children:(0,D.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ae(e.moneyBits)]})})]}),J.has(e.id)?(0,D.jsx)(b,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Unpin`})}):(0,D.jsx)(b,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:J.size>=10,onClick:()=>i.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(S,{children:`Pin`})})]},e.id))})]}):(0,D.jsxs)(L,{children:[`History still records in the background.`,N&&` Unlock Supporter to browse past purges and pin up to 10.`,Y.length>0&&` Latest: Purge #${Y[0].purgeNumber} (+${Y[0].pointsAwarded} PP).`]})]})}),Me&&(0,D.jsx)(Q,{icon:`📈`,label:`Task Manager`,onOpen:()=>i.actions.recordEasterEgg?.(`taskManagerOpened`),value:k?null:`🔒`,children:(0,D.jsxs)(A,{"aria-label":`task manager section`,children:[(0,D.jsx)(`h2`,{children:`Task Manager`}),k?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,re(i.state.resources?.base??0),` · PP: `,i.state.purge?.points??0]}),(0,D.jsx)(L,{children:`Bits`}),(0,D.jsx)(Se,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,D.jsx)(`path`,{d:ze||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,D.jsx)(L,{children:`Purge Points`}),(0,D.jsx)(Se,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,D.jsx)(`path`,{d:Be||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,D.jsx)(L,{children:N?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,D.jsxs)(W,{label:`Data`,children:[!1,!O&&(0,D.jsx)(Q,{icon:`🗄`,label:`Backup / Restore`,children:(0,D.jsx)(pe,{game:i})}),Re&&(0,D.jsx)(Q,{icon:`🛒`,label:`Store`,children:(0,D.jsx)(ge,{})}),(0,D.jsx)(Q,{icon:`ℹ`,label:`About`,children:(0,D.jsxs)(A,{"aria-label":`about section`,children:[(0,D.jsx)(`h2`,{children:`About`}),(0,D.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,D.jsx)(Q,{icon:`⚖`,label:`Legal`,children:(0,D.jsx)(me,{onTermsSkimmed:()=>i.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,D.jsxs)(W,{label:`Display`,children:[(0,D.jsx)(Ne,{}),a?.supported&&(0,D.jsx)(Q,{icon:`◈`,label:`Haptics`,inline:(0,D.jsx)(ee,{$on:a.enabled,"aria-label":`Haptics`,"aria-pressed":a.enabled,onClick:()=>a.change(!a.enabled)})}),le.enabled&&r&&(0,D.jsx)(Q,{icon:`🏆`,label:`Achievement notifications`,value:`${n} s`,children:(0,D.jsxs)(A,{"aria-label":`achievement notification settings`,children:[(0,D.jsx)(`h2`,{children:`Achievement notifications`}),(0,D.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,D.jsx)(ue,{seconds:n,onCommit:r})]})}),(0,D.jsx)(Q,{icon:`🎨`,inline:(0,D.jsx)(Ce,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,D.jsx)(b,{"aria-label":`use ${e} theme`,"aria-pressed":h===e,onClick:()=>g?.(e),type:`button`,variant:h===e?`primary`:`neutral`,children:(0,D.jsx)(S,{children:t})},e))}),label:`Theme`}),y&&(0,D.jsx)(Q,{icon:`✦`,label:`Style`,value:d[_]?.label??d.tens.label,children:(0,D.jsxs)(A,{"aria-label":`style settings`,children:[(0,D.jsx)(C,{as:`h2`,children:`Style`}),(0,D.jsx)(Oe,{value:_,onChange:y}),(0,D.jsx)(De,{children:`Each style has a light and a dark version, picked by Theme above.`})]})}),m&&(0,D.jsx)(Q,{icon:`◫`,label:`Layout`,inline:(0,D.jsx)(Ce,{role:`group`,"aria-label":`layout preference`,children:ne.map(e=>(0,D.jsx)(b,{"aria-label":`use ${e} layout`,"aria-pressed":p===e,onClick:()=>m(e),type:`button`,variant:p===e?`primary`:`neutral`,children:(0,D.jsx)(S,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,D.jsx)(W,{danger:!0,label:`Danger zone`,children:(0,D.jsx)(Q,{danger:!0,icon:`⚠`,label:O?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,D.jsxs)(A,{"aria-label":`danger zone`,children:[(0,D.jsx)(`h2`,{children:`Danger zone`}),(0,D.jsx)(`p`,{children:O?`Reset Sandbox progress and start from the Byte Foundry.`:(0,D.jsxs)(D.Fragment,{children:[`Erase progress in “`,i.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,D.jsxs)(b,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:x,onClick:o,title:x?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,D.jsxs)(S,{children:[`↺ `,O?`Reset Sandbox…`:`Reset current game…`]}),(0,D.jsx)(C,{id:`settings-reset-description`,children:O?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),i.state.intro?.mainGameUnlocked&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,D.jsx)(b,{"aria-label":`Restart current Purge`,disabled:x,onClick:u,title:x?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(S,{children:`↺ Restart current Purge…`})})]}),(0,D.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,D.jsxs)(b,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:x,onClick:s,title:x?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,D.jsx)(S,{children:`↺ Reformat Byte Foundry…`}),(0,D.jsx)(C,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!O&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,D.jsx)(b,{"aria-label":`Erase all game progress`,disabled:x||T,onClick:Ie,title:T?`Disable Dev Mode first`:x?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(S,{children:`Erase all game progress…`})})]})]})})}),(0,D.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>z(!1),onConfirm:Le,open:Ee,title:`Reboot?`,children:[(0,D.jsxs)(`p`,{children:[`Awards `,U,` `,G(U),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,D.jsxs)(`p`,{children:[(0,D.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,D.jsxs)(`p`,{children:[(0,D.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{$ as default};