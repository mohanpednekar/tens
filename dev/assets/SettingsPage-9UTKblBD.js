import{A as e,M as t,N as n,a as r,d as i,f as a,i as o,j as s,l as c,n as ee,p as te}from"./index-C1qv3F1Z.js";import{i as l,t as u}from"./react-sySUN5R7.js";import{Ko as d,Uo as f,Vo as ne,Wo as p,Zn as m,ea as re,f as h,fa as ie,n as ae,nc as g,o as _,s as v,tc as y,u as b,yi as x}from"./PageHeader-DnzcU0Dk.js";import{t as S}from"./StatCard-B4J2rPl8.js";var C=l(u(),1),w=h(),T=g.input`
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
`,E=g.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function oe({seconds:e,onCommit:t}){let n=(0,C.useRef)(null),[r,i]=(0,C.useState)(null),a=r??e;return(0,C.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(T,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,w.jsxs)(E,{"aria-hidden":`true`,children:[(0,w.jsxs)(`span`,{children:[3,` s`]}),(0,w.jsxs)(`strong`,{children:[a,` s`]}),(0,w.jsxs)(`span`,{children:[15,` s`]})]})]})}var D=g(S)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,O=g.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,se=g.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ce=g.input`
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
`,k=g.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,A=g.textarea`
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
`,j={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},le=({game:e})=>{let[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(null),a=(0,C.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-save.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy save instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:j[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,w.jsxs)(D,{"aria-label":`manual save section`,children:[(0,w.jsx)(`h2`,{children:`Backup / Restore`}),(0,w.jsx)(A,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,w.jsxs)(O,{children:[(0,w.jsx)(_,{onClick:o,type:`button`,children:(0,w.jsx)(v,{children:`Copy save`})}),(0,w.jsx)(_,{onClick:s,type:`button`,children:(0,w.jsx)(v,{children:`Download file`})}),(0,w.jsx)(_,{onClick:()=>a.current?.click(),type:`button`,children:(0,w.jsx)(v,{children:`Choose file…`})}),(0,w.jsx)(_,{onClick:()=>c(t),type:`button`,children:(0,w.jsx)(v,{children:`Import`})}),(0,w.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,w.jsx)(k,{$error:r.error,children:r.text})]})},M=g.div`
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
`,ue=({onTermsSkimmed:e})=>{let r=(0,C.useRef)(null),i=(0,C.useRef)(!1),a=(0,C.useRef)(e);return a.current=e,(0,C.useEffect)(()=>{let e=()=>{r.current!==null&&(document.visibilityState===`hidden`?i.current=!0:(i.current&&Date.now()-r.current<=3e3&&a.current?.(),r.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,w.jsxs)(D,{"aria-label":`legal section`,children:[(0,w.jsx)(`h2`,{children:`Legal`}),(0,w.jsxs)(M,{children:[(0,w.jsx)(`a`,{href:t,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,w.jsx)(`a`,{href:n,onClick:()=>{r.current=Date.now(),i.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},de=({changeSandbox:t,onOpened:n,slotId:r})=>{let[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(!0),[c,te]=(0,C.useState)(!1),[l,u]=(0,C.useState)(!1),[d,f]=(0,C.useState)(``),[ne,p]=(0,C.useState)(!1);(0,C.useEffect)(()=>{let e=!0;return Promise.all([ee(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),te(!0))}).catch(()=>{e&&f(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let m=async e=>{p(!1),u(!0),f(``);let r=await t(e);u(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):f(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,w.jsxs)(D,{"aria-label":`sandbox section`,children:[(0,w.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,w.jsxs)(O,{children:[i&&(0,w.jsx)(_,{disabled:l,onClick:()=>m(`resume`),type:`button`,variant:`primary`,children:(0,w.jsx)(v,{children:`Resume Sandbox`})}),(0,w.jsx)(_,{disabled:l,onClick:()=>i?p(!0):m(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,w.jsx)(v,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),c&&!1,d&&(0,w.jsx)(k,{$error:!0,role:`status`,children:d}),(0,w.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>p(!1),onConfirm:()=>m(`replace`),open:ne,title:`Replace Sandbox?`,children:(0,w.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},N={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},fe=({service:e=s()})=>{let[t,n]=(0,C.useState)({removeAds:!1}),[r,i]=(0,C.useState)(!1),[a,o]=(0,C.useState)(null);if((0,C.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&n(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{i(!0),o(null);let r=await e();i(!1),r.entitlements&&n(r.entitlements),r.ok?o({error:!1,text:t}):r.cancelled||o({error:!0,text:`The store could not complete that. Please try again.`})};return(0,w.jsxs)(D,{"aria-label":`store section`,children:[(0,w.jsx)(`h2`,{children:`Store`}),(0,w.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(_,{"aria-label":`buy remove ads`,disabled:r||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),N.removeAds),type:`button`,variant:`primary`,children:(0,w.jsx)(v,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,w.jsx)(_,{"aria-label":`buy support tip`,disabled:r,onClick:()=>c(()=>e.purchase(`supportTip`),N.supportTip),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Leave a tip`})}),(0,w.jsx)(_,{"aria-label":`restore purchases`,disabled:r,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,w.jsx)(v,{children:`Restore purchases`})})]}),a&&(0,w.jsx)(k,{$error:a.error,children:a.text})]})},pe=g.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,me=g(O)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,he=g.div`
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
`,ge=g.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,_e=g.li`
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
`,ve=g.svg`
  display: block;
  height: 64px;
  width: 100%;
`,P=g.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,F=g.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,I=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},L=g.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,R=g.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,z=({label:e,danger:t=!1,children:n})=>(0,w.jsxs)(`div`,{children:[(0,w.jsx)(L,{$danger:t,children:e}),(0,w.jsx)(R,{children:n})]}),B=g.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,V=y`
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
`,H=g.button`
  ${V}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,U=g.div`
  ${V}
`,W=g.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,G=g.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,K=g.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,q=g.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,J=g.div`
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
`,Y=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,C.useState)(!1);return i?(0,w.jsx)(B,{children:(0,w.jsxs)(U,{$danger:r,children:[(0,w.jsx)(W,{"aria-hidden":`true`,children:e}),(0,w.jsx)(G,{children:t}),i]})}):(0,w.jsxs)(B,{children:[(0,w.jsxs)(H,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,w.jsx)(W,{"aria-hidden":`true`,children:e}),(0,w.jsx)(G,{children:t}),n!=null&&n!==``&&(0,w.jsx)(K,{children:n}),(0,w.jsx)(q,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,w.jsx)(J,{children:o})]})},ye=(0,C.memo)(function(){let[e,t]=(0,C.useState)(()=>a(i(new Date)));return(0,C.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(a(i(r)));let o=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,o.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,w.jsx)(Y,{icon:`💭`,label:`Thought for the day`,children:(0,w.jsxs)(D,{"aria-label":`today’s thought`,children:[(0,w.jsx)(`h2`,{children:`Thought for the day`}),(0,w.jsx)(`p`,{children:e})]})}):null}),X=({achievementNotificationSeconds:t,onAchievementNotificationSecondsChange:n,game:i,gameHaptics:a,onReset:ee,onResetByteFoundry:l,onRestartPurge:u,onSandboxOpened:h,layoutMode:g=`auto`,onLayoutModeChange:y,themePreference:S=`system`,onThemePreferenceChange:T})=>{let E=ie(i.state),A=!!i.devModeActive,j=!!i.sandboxActive,M=i.supporterUnlocked,N=!A&&!j,[L,R]=(0,C.useState)(``),[B,V]=(0,C.useState)(null),[H,U]=(0,C.useState)(!1),[W,G]=(0,C.useState)(!1),K=i.state.era?.count??0,q=i.state.eons?.balance??0,J=re(i.state),X=m(i.state),be=i.state.purge?.points??0,Z=e=>e===1?`Kernel`:`Kernels`,xe=x(i.state,{kind:`rebootReached`}),Se=x(i.state,{kind:`googolReached`}),Ce=x(i.state,{kind:`storageUnlocked`}),we=i.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(we.pinnedIds??[]),$=we.history??[],Te=$.filter(e=>Q.has(e.id)),Ee=M?$:$.slice(0,1),De=e=>{e.preventDefault();let t=i.redeemUnlockCode(L);t.ok?(R(``),V({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):V({error:!0,text:`That code is not valid.`})},Oe=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&i.renameSaveSlot(e.id,t)},ke=e=>{A||E&&e.isActive||window.confirm(o(e))&&i.clearSlot(e.id)},Ae=()=>{E||A||window.confirm(r())&&i.eraseAllSaveProgress()},je=()=>{re(i.state)&&(i.actions.eraAscend(),G(!1))},Me=!!s().iapAvailable,Ne=I(i.opsSamples??[],`money`),Pe=I(i.opsSamples??[],`prestigePoints`);return(0,w.jsxs)(pe,{children:[(0,w.jsx)(ae,{title:`Settings`}),(0,w.jsxs)(z,{label:`Game`,children:[!j&&!A&&(0,w.jsx)(Y,{icon:`🧪`,label:`Sandbox`,children:(0,w.jsx)(de,{changeSandbox:i.changeSandbox,onOpened:h,slotId:i.savesMeta?.activeSlotId??`0`},i.savesMeta?.activeSlotId)}),A&&(0,w.jsx)(Y,{icon:`💛`,label:`Test Supporter`,value:M?`Unlocked`:null,children:(0,w.jsxs)(D,{"aria-label":`test supporter section`,children:[(0,w.jsx)(`h2`,{children:`Test Supporter`}),M?(0,w.jsx)(k,{children:`Unlocked for the Dev Mode save.`}):(0,w.jsx)(_,{"aria-label":`dummy supporter checkout`,onClick:()=>U(!i.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Dummy checkout (free)`})}),H&&(0,w.jsx)(k,{$error:!0,role:`alert`,children:`Couldn’t save the test unlock. Try again.`})]})}),N&&(0,w.jsx)(Y,{icon:`💛`,label:`Supporter`,value:M?`Unlocked`:`Free`,children:(0,w.jsxs)(D,{"aria-label":`supporter pack section`,children:[(0,w.jsx)(`h2`,{children:`Supporter pack`}),(0,w.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),M?(0,w.jsxs)(k,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(P,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,w.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,w.jsxs)(se,{onSubmit:De,children:[(0,w.jsx)(ce,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>R(e.target.value),placeholder:`Enter unlock code`,value:L}),(0,w.jsx)(_,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,w.jsx)(v,{children:`Redeem code`})})]})]}),B&&(0,w.jsx)(k,{$error:B.error,children:B.text})]})}),!j&&(0,w.jsx)(Y,{icon:`💾`,label:`Save slots`,value:i.saveSlots?.find(e=>e.isActive)?.name,children:(0,w.jsxs)(D,{"aria-label":`save slots section`,children:[(0,w.jsx)(`h2`,{children:`Save slots`}),(0,w.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),A&&(0,w.jsx)(P,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a real save. Disable Dev Mode first.`}),(i.saveSlots??[]).map(e=>(0,w.jsxs)(me,{$active:e.isActive,children:[(0,w.jsxs)(he,{children:[(0,w.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,w.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:N?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,w.jsxs)(O,{children:[!e.isActive&&(0,w.jsx)(_,{"aria-label":`switch to ${e.name}`,disabled:A,onClick:()=>i.switchSaveSlot(e.id),title:A?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,w.jsx)(v,{children:`Play`})}),(0,w.jsx)(_,{"aria-label":`rename ${e.name}`,onClick:()=>Oe(e),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Rename`})}),(0,w.jsx)(_,{"aria-label":`clear ${e.name}`,disabled:A||E&&e.isActive,onClick:()=>ke(e),title:A?`Disable Dev Mode first`:E&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(v,{children:`Clear…`})})]})]},e.id))]})}),xe&&(0,w.jsx)(Y,{icon:`⏻`,label:`Reboot`,value:`${q} ${Z(q)}`,children:(0,w.jsxs)(D,{"aria-label":`reboot section`,children:[(0,w.jsx)(`h2`,{children:`Reboot`}),(0,w.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Reboots`}),(0,w.jsx)(`strong`,{children:K})]}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Kernels`}),(0,w.jsxs)(`strong`,{children:[q,` `,Z(q)]})]}),(0,w.jsx)(`p`,{children:J?`Ready — next Reboot awards ${X} ${Z(X)}.`:`Requires 1 Googol PP unspent (you have ${ne(be)} PP).`}),(0,w.jsx)(_,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,w.jsx)(v,{children:`⏻ Reboot…`})})]})}),Se&&(0,w.jsx)(Y,{icon:`📜`,label:`System log`,value:M?`${$.length}`:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`system log section`,children:[(0,w.jsx)(`h2`,{children:`System log`}),M?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Te.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(P,{children:`Pinned`}),(0,w.jsx)(ge,{"aria-label":`pinned purge entries`,children:Te.map(e=>(0,w.jsxs)(_e,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,p(e.moneyBits)]})})]}),(0,w.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,w.jsx)(P,{children:`Recent history`}),Ee.length===0?(0,w.jsx)(P,{children:`No purges recorded yet.`}):(0,w.jsx)(ge,{"aria-label":`system log history`,children:Ee.map(e=>(0,w.jsxs)(_e,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,f(e.moneyBits)]})})]}),Q.has(e.id)?(0,w.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Unpin`})}):(0,w.jsx)(_,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>i.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Pin`})})]},e.id))})]}):(0,w.jsxs)(P,{children:[`History still records in the background.`,N&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),Ce&&(0,w.jsx)(Y,{icon:`📈`,label:`Task Manager`,onOpen:()=>i.actions.recordEasterEgg?.(`taskManagerOpened`),value:M?null:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`task manager section`,children:[(0,w.jsx)(`h2`,{children:`Task Manager`}),M?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,p(i.state.resources?.base??0),` · PP: `,i.state.purge?.points??0]}),(0,w.jsx)(P,{children:`Bits`}),(0,w.jsx)(ve,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:Ne||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,w.jsx)(P,{children:`Purge Points`}),(0,w.jsx)(ve,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:Pe||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,w.jsx)(P,{children:N?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,w.jsxs)(z,{label:`Data`,children:[!1,!j&&(0,w.jsx)(Y,{icon:`🗄`,label:`Backup / Restore`,children:(0,w.jsx)(le,{game:i})}),Me&&(0,w.jsx)(Y,{icon:`🛒`,label:`Store`,children:(0,w.jsx)(fe,{})}),(0,w.jsx)(Y,{icon:`ℹ`,label:`About`,children:(0,w.jsxs)(D,{"aria-label":`about section`,children:[(0,w.jsx)(`h2`,{children:`About`}),(0,w.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,w.jsx)(Y,{icon:`⚖`,label:`Legal`,children:(0,w.jsx)(ue,{onTermsSkimmed:()=>i.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,w.jsxs)(z,{label:`Display`,children:[(0,w.jsx)(ye,{}),a?.supported&&(0,w.jsx)(Y,{icon:`◈`,label:`Haptics`,inline:(0,w.jsx)(c,{$on:a.enabled,"aria-label":`Haptics`,"aria-pressed":a.enabled,onClick:()=>a.change(!a.enabled)})}),d.enabled&&n&&(0,w.jsx)(Y,{icon:`🏆`,label:`Achievement notifications`,value:`${t} s`,children:(0,w.jsxs)(D,{"aria-label":`achievement notification settings`,children:[(0,w.jsx)(`h2`,{children:`Achievement notifications`}),(0,w.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,w.jsx)(oe,{seconds:t,onCommit:n})]})}),(0,w.jsx)(Y,{icon:`🎨`,inline:(0,w.jsx)(F,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,w.jsx)(_,{"aria-label":`use ${e} theme`,"aria-pressed":S===e,onClick:()=>T?.(e),type:`button`,variant:S===e?`primary`:`neutral`,children:(0,w.jsx)(v,{children:t})},e))}),label:`Theme`}),y&&(0,w.jsx)(Y,{icon:`◫`,label:`Layout`,inline:(0,w.jsx)(F,{role:`group`,"aria-label":`layout preference`,children:te.map(e=>(0,w.jsx)(_,{"aria-label":`use ${e} layout`,"aria-pressed":g===e,onClick:()=>y(e),type:`button`,variant:g===e?`primary`:`neutral`,children:(0,w.jsx)(v,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,w.jsx)(z,{danger:!0,label:`Danger zone`,children:(0,w.jsx)(Y,{danger:!0,icon:`⚠`,label:j?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,w.jsxs)(D,{"aria-label":`danger zone`,children:[(0,w.jsx)(`h2`,{children:`Danger zone`}),(0,w.jsx)(`p`,{children:j?`Reset Sandbox progress and start from the Byte Foundry.`:(0,w.jsxs)(w.Fragment,{children:[`Erase the `,(0,w.jsx)(`strong`,{children:`active`}),` save (“`,i.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,w.jsxs)(_,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:E,onClick:ee,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,w.jsxs)(v,{children:[`↺ `,j?`Reset Sandbox…`:`Reset active save…`]}),(0,w.jsx)(b,{id:`settings-reset-description`,children:j?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),i.state.intro?.mainGameUnlocked&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,w.jsx)(_,{"aria-label":`Restart current Purge`,disabled:E,onClick:u,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(v,{children:`↺ Restart current Purge…`})})]}),(0,w.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,w.jsxs)(_,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:E,onClick:l,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,w.jsx)(v,{children:`↺ Reformat Byte Foundry…`}),(0,w.jsx)(b,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!j&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,w.jsx)(_,{"aria-label":`Erase all save progress`,disabled:E||A,onClick:Ae,title:A?`Disable Dev Mode first`:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(v,{children:`Erase all save progress…`})})]})]})})}),(0,w.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:je,open:W,title:`Reboot?`,children:[(0,w.jsxs)(`p`,{children:[`Awards `,X,` `,Z(X),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{X as default};