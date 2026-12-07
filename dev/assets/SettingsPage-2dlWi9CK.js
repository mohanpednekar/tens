import{A as e,M as t,N as n,a as r,d as i,f as a,i as o,j as s,l as c,n as l,p as u}from"./index-BjEMVNmI.js";import{i as d,t as f}from"./react-sySUN5R7.js";import{$i as p,$s as m,Ho as h,Vo as g,Wo as _,Zn as ee,ec as v,f as y,n as te,o as b,s as x,u as ne,ua as re,vi as S,zo as ie}from"./PageHeader-zROG6z0U.js";import{t as C}from"./StatCard-BGjPMyOb.js";var w=d(f(),1),T=y(),ae=v.input`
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
`;function oe({seconds:e,onCommit:t}){let n=(0,w.useRef)(null),[r,i]=(0,w.useState)(null),a=r??e;return(0,w.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(ae,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,T.jsxs)(E,{"aria-hidden":`true`,children:[(0,T.jsxs)(`span`,{children:[3,` s`]}),(0,T.jsxs)(`strong`,{children:[a,` s`]}),(0,T.jsxs)(`span`,{children:[15,` s`]})]})]})}var D=v(C)`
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
`,se=v.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ce=v.input`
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
`,j={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},le=({game:e})=>{let[t,n]=(0,w.useState)(``),[r,i]=(0,w.useState)(null),a=(0,w.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:j[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,T.jsxs)(D,{"aria-label":`backup and restore section`,children:[(0,T.jsx)(`h2`,{children:`Backup / Restore`}),(0,T.jsx)(A,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,T.jsxs)(O,{children:[(0,T.jsx)(b,{onClick:o,type:`button`,children:(0,T.jsx)(x,{children:`Copy backup`})}),(0,T.jsx)(b,{onClick:s,type:`button`,children:(0,T.jsx)(x,{children:`Download file`})}),(0,T.jsx)(b,{onClick:()=>a.current?.click(),type:`button`,children:(0,T.jsx)(x,{children:`Choose file…`})}),(0,T.jsx)(b,{onClick:()=>c(t),type:`button`,children:(0,T.jsx)(x,{children:`Import`})}),(0,T.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,T.jsx)(k,{$error:r.error,children:r.text})]})},M=v.div`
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
`,ue=({onTermsSkimmed:e})=>{let r=(0,w.useRef)(null),i=(0,w.useRef)(!1),a=(0,w.useRef)(e);return a.current=e,(0,w.useEffect)(()=>{let e=()=>{r.current!==null&&(document.visibilityState===`hidden`?i.current=!0:(i.current&&Date.now()-r.current<=3e3&&a.current?.(),r.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,T.jsxs)(D,{"aria-label":`legal section`,children:[(0,T.jsx)(`h2`,{children:`Legal`}),(0,T.jsxs)(M,{children:[(0,T.jsx)(`a`,{href:t,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,T.jsx)(`a`,{href:n,onClick:()=>{r.current=Date.now(),i.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},de=({changeSandbox:t,onOpened:n,slotId:r})=>{let[i,a]=(0,w.useState)(!1),[o,s]=(0,w.useState)(!0),[c,u]=(0,w.useState)(!1),[d,f]=(0,w.useState)(!1),[p,m]=(0,w.useState)(``),[h,g]=(0,w.useState)(!1);(0,w.useEffect)(()=>{let e=!0;return Promise.all([l(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let _=async e=>{g(!1),f(!0),m(``);let r=await t(e);f(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,T.jsxs)(D,{"aria-label":`sandbox section`,children:[(0,T.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,T.jsxs)(O,{children:[i&&(0,T.jsx)(b,{disabled:d,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,T.jsx)(x,{children:`Resume Sandbox`})}),(0,T.jsx)(b,{disabled:d,onClick:()=>i?g(!0):_(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,T.jsx)(x,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,p&&(0,T.jsx)(k,{$error:!0,role:`status`,children:p}),(0,T.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:h,title:`Replace Sandbox?`,children:(0,T.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},N={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},fe=({service:e=s()})=>{let[t,n]=(0,w.useState)({removeAds:!1}),[r,i]=(0,w.useState)(!1),[a,o]=(0,w.useState)(null);if((0,w.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&n(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{i(!0),o(null);let r=await e();i(!1),r.entitlements&&n(r.entitlements),r.ok?o({error:!1,text:t}):r.cancelled||o({error:!0,text:`The store could not complete that. Please try again.`})};return(0,T.jsxs)(D,{"aria-label":`store section`,children:[(0,T.jsx)(`h2`,{children:`Store`}),(0,T.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,T.jsxs)(O,{children:[(0,T.jsx)(b,{"aria-label":`buy remove ads`,disabled:r||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),N.removeAds),type:`button`,variant:`primary`,children:(0,T.jsx)(x,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,T.jsx)(b,{"aria-label":`buy support tip`,disabled:r,onClick:()=>c(()=>e.purchase(`supportTip`),N.supportTip),type:`button`,variant:`neutral`,children:(0,T.jsx)(x,{children:`Leave a tip`})}),(0,T.jsx)(b,{"aria-label":`restore purchases`,disabled:r,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,T.jsx)(x,{children:`Restore purchases`})})]}),a&&(0,T.jsx)(k,{$error:a.error,children:a.text})]})},pe=v.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,me=v(O)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,he=v.div`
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
`,P=v.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,F=v.li`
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
`,I=v.svg`
  display: block;
  height: 64px;
  width: 100%;
`,L=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,R=v.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,z=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},B=v.h2`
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
`,H=({label:e,danger:t=!1,children:n})=>(0,T.jsxs)(`div`,{children:[(0,T.jsx)(B,{$danger:t,children:e}),(0,T.jsx)(V,{children:n})]}),U=v.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,W=m`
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
`,ge=v.button`
  ${W}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,_e=v.div`
  ${W}
`,G=v.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,K=v.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ve=v.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,q=v.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,J=v.div`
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
`,Y=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,w.useState)(!1);return i?(0,T.jsx)(U,{children:(0,T.jsxs)(_e,{$danger:r,children:[(0,T.jsx)(G,{"aria-hidden":`true`,children:e}),(0,T.jsx)(K,{children:t}),i]})}):(0,T.jsxs)(U,{children:[(0,T.jsxs)(ge,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,T.jsx)(G,{"aria-hidden":`true`,children:e}),(0,T.jsx)(K,{children:t}),n!=null&&n!==``&&(0,T.jsx)(ve,{children:n}),(0,T.jsx)(q,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,T.jsx)(J,{children:o})]})},ye=(0,w.memo)(function(){let[e,t]=(0,w.useState)(()=>a(i(new Date)));return(0,w.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(a(i(r)));let o=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,o.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,T.jsx)(Y,{icon:`💭`,label:`Thought for the day`,children:(0,T.jsxs)(D,{"aria-label":`today’s thought`,children:[(0,T.jsx)(`h2`,{children:`Thought for the day`}),(0,T.jsx)(`p`,{children:e})]})}):null}),X=({achievementNotificationSeconds:t,onAchievementNotificationSecondsChange:n,game:i,gameHaptics:a,onReset:l,onResetByteFoundry:d,onRestartPurge:f,onSandboxOpened:m,layoutMode:v=`auto`,onLayoutModeChange:y,themePreference:C=`system`,onThemePreferenceChange:ae})=>{let E=re(i.state),A=!!i.devModeActive,j=!!i.sandboxActive,M=i.supporterUnlocked,N=!A&&!j,[B,V]=(0,w.useState)(``),[U,W]=(0,w.useState)(null),[ge,_e]=(0,w.useState)(!1),[G,K]=(0,w.useState)(!1),ve=i.state.era?.count??0,q=i.state.eons?.balance??0,J=p(i.state),X=ee(i.state),be=i.state.purge?.points??0,Z=e=>e===1?`Kernel`:`Kernels`,xe=S(i.state,{kind:`rebootReached`}),Se=S(i.state,{kind:`googolReached`}),Ce=S(i.state,{kind:`storageUnlocked`}),we=i.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(we.pinnedIds??[]),$=we.history??[],Te=$.filter(e=>Q.has(e.id)),Ee=M?$:$.slice(0,1),De=e=>{e.preventDefault();let t=i.redeemUnlockCode(B);t.ok?(V(``),W({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):W({error:!0,text:`That code is not valid.`})},Oe=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&i.renameSaveSlot(e.id,t)},ke=e=>{A||E&&e.isActive||window.confirm(o(e))&&i.clearSlot(e.id)},Ae=()=>{E||A||window.confirm(r())&&i.eraseAllSaveProgress()},je=()=>{p(i.state)&&(i.actions.eraAscend(),K(!1))},Me=!!s().iapAvailable,Ne=z(i.opsSamples??[],`money`),Pe=z(i.opsSamples??[],`prestigePoints`);return(0,T.jsxs)(pe,{children:[(0,T.jsx)(te,{title:`Settings`}),(0,T.jsxs)(H,{label:`Game`,children:[!j&&!A&&(0,T.jsx)(Y,{icon:`🧪`,label:`Sandbox`,children:(0,T.jsx)(de,{changeSandbox:i.changeSandbox,onOpened:m,slotId:i.savesMeta?.activeSlotId??`0`},i.savesMeta?.activeSlotId)}),A&&(0,T.jsx)(Y,{icon:`💛`,label:`Test Supporter`,value:M?`Unlocked`:null,children:(0,T.jsxs)(D,{"aria-label":`test supporter section`,children:[(0,T.jsx)(`h2`,{children:`Test Supporter`}),M?(0,T.jsx)(k,{children:`Unlocked in Dev Mode.`}):(0,T.jsx)(b,{"aria-label":`dummy supporter checkout`,onClick:()=>_e(!i.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,T.jsx)(x,{children:`Dummy checkout (free)`})}),ge&&(0,T.jsx)(k,{$error:!0,role:`alert`,children:`Couldn’t apply the test unlock. Try again.`})]})}),N&&(0,T.jsx)(Y,{icon:`💛`,label:`Supporter`,value:M?`Unlocked`:`Free`,children:(0,T.jsxs)(D,{"aria-label":`supporter pack section`,children:[(0,T.jsx)(`h2`,{children:`Supporter pack`}),(0,T.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),M?(0,T.jsxs)(k,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(L,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,T.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,T.jsxs)(se,{onSubmit:De,children:[(0,T.jsx)(ce,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>V(e.target.value),placeholder:`Enter unlock code`,value:B}),(0,T.jsx)(b,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,T.jsx)(x,{children:`Redeem code`})})]})]}),U&&(0,T.jsx)(k,{$error:U.error,children:U.text})]})}),!j&&(0,T.jsx)(Y,{icon:`💾`,label:`Game slots`,value:i.saveSlots?.find(e=>e.isActive)?.name,children:(0,T.jsxs)(D,{"aria-label":`game slots section`,children:[(0,T.jsx)(`h2`,{children:`Game slots`}),(0,T.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),A&&(0,T.jsx)(L,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a regular game. Disable Dev Mode first.`}),(i.saveSlots??[]).map(e=>(0,T.jsxs)(me,{$active:e.isActive,children:[(0,T.jsxs)(he,{children:[(0,T.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,T.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:N?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,T.jsxs)(O,{children:[!e.isActive&&(0,T.jsx)(b,{"aria-label":`switch to ${e.name}`,disabled:A,onClick:()=>i.switchSaveSlot(e.id),title:A?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,T.jsx)(x,{children:`Play`})}),(0,T.jsx)(b,{"aria-label":`rename ${e.name}`,onClick:()=>Oe(e),type:`button`,variant:`neutral`,children:(0,T.jsx)(x,{children:`Rename`})}),(0,T.jsx)(b,{"aria-label":`clear ${e.name}`,disabled:A||E&&e.isActive,onClick:()=>ke(e),title:A?`Disable Dev Mode first`:E&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(x,{children:`Clear…`})})]})]},e.id))]})}),xe&&(0,T.jsx)(Y,{icon:`⏻`,label:`Reboot`,value:`${q} ${Z(q)}`,children:(0,T.jsxs)(D,{"aria-label":`reboot section`,children:[(0,T.jsx)(`h2`,{children:`Reboot`}),(0,T.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,T.jsxs)(O,{children:[(0,T.jsx)(`span`,{children:`Reboots`}),(0,T.jsx)(`strong`,{children:ve})]}),(0,T.jsxs)(O,{children:[(0,T.jsx)(`span`,{children:`Kernels`}),(0,T.jsxs)(`strong`,{children:[q,` `,Z(q)]})]}),(0,T.jsx)(`p`,{children:J?`Ready — next Reboot awards ${X} ${Z(X)}.`:`Requires 1 Googol PP unspent (you have ${ie(be)} PP).`}),(0,T.jsx)(b,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>K(!0),type:`button`,variant:`prestige`,children:(0,T.jsx)(x,{children:`⏻ Reboot…`})})]})}),Se&&(0,T.jsx)(Y,{icon:`📜`,label:`System log`,value:M?`${$.length}`:`🔒`,children:(0,T.jsxs)(D,{"aria-label":`system log section`,children:[(0,T.jsx)(`h2`,{children:`System log`}),M?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Te.length>0&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(L,{children:`Pinned`}),(0,T.jsx)(P,{"aria-label":`pinned purge entries`,children:Te.map(e=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,T.jsx)(`div`,{children:(0,T.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,h(e.moneyBits)]})})]}),(0,T.jsx)(b,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(x,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,T.jsx)(L,{children:`Recent history`}),Ee.length===0?(0,T.jsx)(L,{children:`No purges recorded yet.`}):(0,T.jsx)(P,{"aria-label":`system log history`,children:Ee.map(e=>(0,T.jsxs)(F,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,T.jsx)(`div`,{children:(0,T.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,g(e.moneyBits)]})})]}),Q.has(e.id)?(0,T.jsx)(b,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(x,{children:`Unpin`})}):(0,T.jsx)(b,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>i.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(x,{children:`Pin`})})]},e.id))})]}):(0,T.jsxs)(L,{children:[`History still records in the background.`,N&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),Ce&&(0,T.jsx)(Y,{icon:`📈`,label:`Task Manager`,onOpen:()=>i.actions.recordEasterEgg?.(`taskManagerOpened`),value:M?null:`🔒`,children:(0,T.jsxs)(D,{"aria-label":`task manager section`,children:[(0,T.jsx)(`h2`,{children:`Task Manager`}),M?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,h(i.state.resources?.base??0),` · PP: `,i.state.purge?.points??0]}),(0,T.jsx)(L,{children:`Bits`}),(0,T.jsx)(I,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,T.jsx)(`path`,{d:Ne||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,T.jsx)(L,{children:`Purge Points`}),(0,T.jsx)(I,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,T.jsx)(`path`,{d:Pe||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,T.jsx)(L,{children:N?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,T.jsxs)(H,{label:`Data`,children:[!1,!j&&(0,T.jsx)(Y,{icon:`🗄`,label:`Backup / Restore`,children:(0,T.jsx)(le,{game:i})}),Me&&(0,T.jsx)(Y,{icon:`🛒`,label:`Store`,children:(0,T.jsx)(fe,{})}),(0,T.jsx)(Y,{icon:`ℹ`,label:`About`,children:(0,T.jsxs)(D,{"aria-label":`about section`,children:[(0,T.jsx)(`h2`,{children:`About`}),(0,T.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,T.jsx)(Y,{icon:`⚖`,label:`Legal`,children:(0,T.jsx)(ue,{onTermsSkimmed:()=>i.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,T.jsxs)(H,{label:`Display`,children:[(0,T.jsx)(ye,{}),a?.supported&&(0,T.jsx)(Y,{icon:`◈`,label:`Haptics`,inline:(0,T.jsx)(c,{$on:a.enabled,"aria-label":`Haptics`,"aria-pressed":a.enabled,onClick:()=>a.change(!a.enabled)})}),_.enabled&&n&&(0,T.jsx)(Y,{icon:`🏆`,label:`Achievement notifications`,value:`${t} s`,children:(0,T.jsxs)(D,{"aria-label":`achievement notification settings`,children:[(0,T.jsx)(`h2`,{children:`Achievement notifications`}),(0,T.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,T.jsx)(oe,{seconds:t,onCommit:n})]})}),(0,T.jsx)(Y,{icon:`🎨`,inline:(0,T.jsx)(R,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,T.jsx)(b,{"aria-label":`use ${e} theme`,"aria-pressed":C===e,onClick:()=>ae?.(e),type:`button`,variant:C===e?`primary`:`neutral`,children:(0,T.jsx)(x,{children:t})},e))}),label:`Theme`}),y&&(0,T.jsx)(Y,{icon:`◫`,label:`Layout`,inline:(0,T.jsx)(R,{role:`group`,"aria-label":`layout preference`,children:u.map(e=>(0,T.jsx)(b,{"aria-label":`use ${e} layout`,"aria-pressed":v===e,onClick:()=>y(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,T.jsx)(x,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,T.jsx)(H,{danger:!0,label:`Danger zone`,children:(0,T.jsx)(Y,{danger:!0,icon:`⚠`,label:j?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,T.jsxs)(D,{"aria-label":`danger zone`,children:[(0,T.jsx)(`h2`,{children:`Danger zone`}),(0,T.jsx)(`p`,{children:j?`Reset Sandbox progress and start from the Byte Foundry.`:(0,T.jsxs)(T.Fragment,{children:[`Erase progress in “`,i.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,T.jsxs)(b,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:E,onClick:l,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,T.jsxs)(x,{children:[`↺ `,j?`Reset Sandbox…`:`Reset current game…`]}),(0,T.jsx)(ne,{id:`settings-reset-description`,children:j?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),i.state.intro?.mainGameUnlocked&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,T.jsx)(b,{"aria-label":`Restart current Purge`,disabled:E,onClick:f,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(x,{children:`↺ Restart current Purge…`})})]}),(0,T.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,T.jsxs)(b,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:E,onClick:d,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,T.jsx)(x,{children:`↺ Reformat Byte Foundry…`}),(0,T.jsx)(ne,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!j&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,T.jsx)(b,{"aria-label":`Erase all game progress`,disabled:E||A,onClick:Ae,title:A?`Disable Dev Mode first`:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(x,{children:`Erase all game progress…`})})]})]})})}),(0,T.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>K(!1),onConfirm:je,open:G,title:`Reboot?`,children:[(0,T.jsxs)(`p`,{children:[`Awards `,X,` `,Z(X),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{X as default};