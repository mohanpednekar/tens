import{A as e,M as t,N as n,a as r,d as i,f as a,i as o,j as s,l as c,n as l,p as ee}from"./index-lcB3LBwd.js";import{i as u,t as d}from"./react-sySUN5R7.js";import{Ko as f,Uo as p,Vo as te,Wo as m,Zn as h,ea as g,f as _,fa as ne,n as re,nc as v,o as y,s as b,tc as x,u as S,yi as C}from"./PageHeader-DnzcU0Dk.js";import{t as w}from"./StatCard-B4J2rPl8.js";var T=u(d(),1),E=_(),D=v.input`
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
`,O=v.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ie({seconds:e,onCommit:t}){let n=(0,T.useRef)(null),[r,i]=(0,T.useState)(null),a=r??e;return(0,T.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(D,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,E.jsxs)(O,{"aria-hidden":`true`,children:[(0,E.jsxs)(`span`,{children:[3,` s`]}),(0,E.jsxs)(`strong`,{children:[a,` s`]}),(0,E.jsxs)(`span`,{children:[15,` s`]})]})]})}var k=v(w)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,A=v.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ae=v.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,oe=v.input`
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
`,j=v.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,M=v.textarea`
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
`,N={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},se=({game:e})=>{let[t,n]=(0,T.useState)(``),[r,i]=(0,T.useState)(null),a=(0,T.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-save.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy save instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:N[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,E.jsxs)(k,{"aria-label":`manual save section`,children:[(0,E.jsx)(`h2`,{children:`Backup / Restore`}),(0,E.jsx)(M,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,E.jsxs)(A,{children:[(0,E.jsx)(y,{onClick:o,type:`button`,children:(0,E.jsx)(b,{children:`Copy save`})}),(0,E.jsx)(y,{onClick:s,type:`button`,children:(0,E.jsx)(b,{children:`Download file`})}),(0,E.jsx)(y,{onClick:()=>a.current?.click(),type:`button`,children:(0,E.jsx)(b,{children:`Choose file…`})}),(0,E.jsx)(y,{onClick:()=>c(t),type:`button`,children:(0,E.jsx)(b,{children:`Import`})}),(0,E.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,E.jsx)(j,{$error:r.error,children:r.text})]})},P=v.div`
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
`,ce=({onTermsSkimmed:e})=>{let r=(0,T.useRef)(null),i=(0,T.useRef)(!1),a=(0,T.useRef)(e);return a.current=e,(0,T.useEffect)(()=>{let e=()=>{r.current!==null&&(document.visibilityState===`hidden`?i.current=!0:(i.current&&Date.now()-r.current<=3e3&&a.current?.(),r.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,E.jsxs)(k,{"aria-label":`legal section`,children:[(0,E.jsx)(`h2`,{children:`Legal`}),(0,E.jsxs)(P,{children:[(0,E.jsx)(`a`,{href:t,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,E.jsx)(`a`,{href:n,onClick:()=>{r.current=Date.now(),i.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},le=({changeSandbox:t,onOpened:n,slotId:r})=>{let[i,a]=(0,T.useState)(!1),[o,s]=(0,T.useState)(!0),[c,ee]=(0,T.useState)(!1),[u,d]=(0,T.useState)(!1),[f,p]=(0,T.useState)(``),[te,m]=(0,T.useState)(!1);(0,T.useEffect)(()=>{let e=!0;return Promise.all([l(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),ee(!0))}).catch(()=>{e&&p(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let h=async e=>{m(!1),d(!0),p(``);let r=await t(e);d(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):p(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,E.jsxs)(k,{"aria-label":`sandbox section`,children:[(0,E.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,E.jsxs)(A,{children:[i&&(0,E.jsx)(y,{disabled:u,onClick:()=>h(`resume`),type:`button`,variant:`primary`,children:(0,E.jsx)(b,{children:`Resume Sandbox`})}),(0,E.jsx)(y,{disabled:u,onClick:()=>i?m(!0):h(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,E.jsx)(b,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),c&&!1,f&&(0,E.jsx)(j,{$error:!0,role:`status`,children:f}),(0,E.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>m(!1),onConfirm:()=>h(`replace`),open:te,title:`Replace Sandbox?`,children:(0,E.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},F={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ue=({service:e=s()})=>{let[t,n]=(0,T.useState)({removeAds:!1}),[r,i]=(0,T.useState)(!1),[a,o]=(0,T.useState)(null);if((0,T.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&n(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{i(!0),o(null);let r=await e();i(!1),r.entitlements&&n(r.entitlements),r.ok?o({error:!1,text:t}):r.cancelled||o({error:!0,text:`The store could not complete that. Please try again.`})};return(0,E.jsxs)(k,{"aria-label":`store section`,children:[(0,E.jsx)(`h2`,{children:`Store`}),(0,E.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,E.jsxs)(A,{children:[(0,E.jsx)(y,{"aria-label":`buy remove ads`,disabled:r||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),F.removeAds),type:`button`,variant:`primary`,children:(0,E.jsx)(b,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,E.jsx)(y,{"aria-label":`buy support tip`,disabled:r,onClick:()=>c(()=>e.purchase(`supportTip`),F.supportTip),type:`button`,variant:`neutral`,children:(0,E.jsx)(b,{children:`Leave a tip`})}),(0,E.jsx)(y,{"aria-label":`restore purchases`,disabled:r,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,E.jsx)(b,{children:`Restore purchases`})})]}),a&&(0,E.jsx)(j,{$error:a.error,children:a.text})]})},de=v.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,fe=v(A)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,pe=v.div`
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
`,me=v.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,he=v.li`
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
`,ge=v.svg`
  display: block;
  height: 64px;
  width: 100%;
`,I=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,L=v.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,R=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},z=v.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,B=v.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,V=({label:e,danger:t=!1,children:n})=>(0,E.jsxs)(`div`,{children:[(0,E.jsx)(z,{$danger:t,children:e}),(0,E.jsx)(B,{children:n})]}),H=v.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,U=x`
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
`,_e=v.button`
  ${U}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,W=v.div`
  ${U}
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
`,q=v.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,J=v.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Y=v.div`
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
`,X=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,T.useState)(!1);return i?(0,E.jsx)(H,{children:(0,E.jsxs)(W,{$danger:r,children:[(0,E.jsx)(G,{"aria-hidden":`true`,children:e}),(0,E.jsx)(K,{children:t}),i]})}):(0,E.jsxs)(H,{children:[(0,E.jsxs)(_e,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,E.jsx)(G,{"aria-hidden":`true`,children:e}),(0,E.jsx)(K,{children:t}),n!=null&&n!==``&&(0,E.jsx)(q,{children:n}),(0,E.jsx)(J,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,E.jsx)(Y,{children:o})]})},ve=(0,T.memo)(function(){let[e,t]=(0,T.useState)(()=>a(i(new Date)));return(0,T.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(a(i(r)));let o=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,o.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,E.jsx)(X,{icon:`💭`,label:`Thought for the day`,children:(0,E.jsxs)(k,{"aria-label":`today’s thought`,children:[(0,E.jsx)(`h2`,{children:`Thought for the day`}),(0,E.jsx)(`p`,{children:e})]})}):null}),ye=({achievementNotificationSeconds:t,onAchievementNotificationSecondsChange:n,game:i,gameHaptics:a,onReset:l,onResetByteFoundry:u,onRestartPurge:d,onSandboxOpened:_,layoutMode:v=`auto`,onLayoutModeChange:x,themePreference:w=`system`,onThemePreferenceChange:D})=>{let O=ne(i.state),M=!!i.sandboxActive,N=i.supporterUnlocked,P=!M,[F,z]=(0,T.useState)(``),[B,H]=(0,T.useState)(null),[U,_e]=(0,T.useState)(!1),[W,G]=(0,T.useState)(!1),K=i.state.era?.count??0,q=i.state.eons?.balance??0,J=g(i.state),Y=h(i.state),ye=i.state.purge?.points??0,Z=e=>e===1?`Kernel`:`Kernels`,be=C(i.state,{kind:`rebootReached`}),xe=C(i.state,{kind:`googolReached`}),Se=C(i.state,{kind:`storageUnlocked`}),Ce=i.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(Ce.pinnedIds??[]),$=Ce.history??[],we=$.filter(e=>Q.has(e.id)),Te=N?$:$.slice(0,1),Ee=e=>{e.preventDefault();let t=i.redeemUnlockCode(F);t.ok?(z(``),H({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):H({error:!0,text:`That code is not valid.`})},De=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&i.renameSaveSlot(e.id,t)},Oe=e=>{O&&e.isActive||window.confirm(o(e))&&i.clearSlot(e.id)},ke=()=>{O||window.confirm(r())&&i.eraseAllSaveProgress()},Ae=()=>{g(i.state)&&(i.actions.eraAscend(),G(!1))},je=!!s().iapAvailable,Me=R(i.opsSamples??[],`money`),Ne=R(i.opsSamples??[],`prestigePoints`);return(0,E.jsxs)(de,{children:[(0,E.jsx)(re,{title:`Settings`}),(0,E.jsxs)(V,{label:`Game`,children:[!M&&(0,E.jsx)(X,{icon:`🧪`,label:`Sandbox`,children:(0,E.jsx)(le,{changeSandbox:i.changeSandbox,onOpened:_,slotId:i.savesMeta?.activeSlotId??`0`},i.savesMeta?.activeSlotId)}),!1,P&&(0,E.jsx)(X,{icon:`💛`,label:`Supporter`,value:N?`Unlocked`:`Free`,children:(0,E.jsxs)(k,{"aria-label":`supporter pack section`,children:[(0,E.jsx)(`h2`,{children:`Supporter pack`}),(0,E.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),N?(0,E.jsxs)(j,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(I,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,E.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,E.jsxs)(ae,{onSubmit:Ee,children:[(0,E.jsx)(oe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>z(e.target.value),placeholder:`Enter unlock code`,value:F}),(0,E.jsx)(y,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,E.jsx)(b,{children:`Redeem code`})})]})]}),B&&(0,E.jsx)(j,{$error:B.error,children:B.text})]})}),!M&&(0,E.jsx)(X,{icon:`💾`,label:`Save slots`,value:i.saveSlots?.find(e=>e.isActive)?.name,children:(0,E.jsxs)(k,{"aria-label":`save slots section`,children:[(0,E.jsx)(`h2`,{children:`Save slots`}),(0,E.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(i.saveSlots??[]).map(e=>(0,E.jsxs)(fe,{$active:e.isActive,children:[(0,E.jsxs)(pe,{children:[(0,E.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,E.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:P?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,E.jsxs)(A,{children:[!e.isActive&&(0,E.jsx)(y,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>i.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,E.jsx)(b,{children:`Play`})}),(0,E.jsx)(y,{"aria-label":`rename ${e.name}`,onClick:()=>De(e),type:`button`,variant:`neutral`,children:(0,E.jsx)(b,{children:`Rename`})}),(0,E.jsx)(y,{"aria-label":`clear ${e.name}`,disabled:O&&e.isActive,onClick:()=>Oe(e),title:O&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(b,{children:`Clear…`})})]})]},e.id))]})}),be&&(0,E.jsx)(X,{icon:`⏻`,label:`Reboot`,value:`${q} ${Z(q)}`,children:(0,E.jsxs)(k,{"aria-label":`reboot section`,children:[(0,E.jsx)(`h2`,{children:`Reboot`}),(0,E.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,E.jsxs)(A,{children:[(0,E.jsx)(`span`,{children:`Reboots`}),(0,E.jsx)(`strong`,{children:K})]}),(0,E.jsxs)(A,{children:[(0,E.jsx)(`span`,{children:`Kernels`}),(0,E.jsxs)(`strong`,{children:[q,` `,Z(q)]})]}),(0,E.jsx)(`p`,{children:J?`Ready — next Reboot awards ${Y} ${Z(Y)}.`:`Requires 1 Googol PP unspent (you have ${te(ye)} PP).`}),(0,E.jsx)(y,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,E.jsx)(b,{children:`⏻ Reboot…`})})]})}),xe&&(0,E.jsx)(X,{icon:`📜`,label:`System log`,value:N?`${$.length}`:`🔒`,children:(0,E.jsxs)(k,{"aria-label":`system log section`,children:[(0,E.jsx)(`h2`,{children:`System log`}),N?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),we.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(I,{children:`Pinned`}),(0,E.jsx)(me,{"aria-label":`pinned purge entries`,children:we.map(e=>(0,E.jsxs)(he,{children:[(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,E.jsx)(`div`,{children:(0,E.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,m(e.moneyBits)]})})]}),(0,E.jsx)(y,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(b,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,E.jsx)(I,{children:`Recent history`}),Te.length===0?(0,E.jsx)(I,{children:`No purges recorded yet.`}):(0,E.jsx)(me,{"aria-label":`system log history`,children:Te.map(e=>(0,E.jsxs)(he,{children:[(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,E.jsx)(`div`,{children:(0,E.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,p(e.moneyBits)]})})]}),Q.has(e.id)?(0,E.jsx)(y,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(b,{children:`Unpin`})}):(0,E.jsx)(y,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>i.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(b,{children:`Pin`})})]},e.id))})]}):(0,E.jsxs)(I,{children:[`History still records in the background.`,P&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),Se&&(0,E.jsx)(X,{icon:`📈`,label:`Task Manager`,onOpen:()=>i.actions.recordEasterEgg?.(`taskManagerOpened`),value:N?null:`🔒`,children:(0,E.jsxs)(k,{"aria-label":`task manager section`,children:[(0,E.jsx)(`h2`,{children:`Task Manager`}),N?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,m(i.state.resources?.base??0),` · PP: `,i.state.purge?.points??0]}),(0,E.jsx)(I,{children:`Bits`}),(0,E.jsx)(ge,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,E.jsx)(`path`,{d:Me||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,E.jsx)(I,{children:`Purge Points`}),(0,E.jsx)(ge,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,E.jsx)(`path`,{d:Ne||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,E.jsx)(I,{children:P?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,E.jsxs)(V,{label:`Data`,children:[!1,!M&&(0,E.jsx)(X,{icon:`🗄`,label:`Backup / Restore`,children:(0,E.jsx)(se,{game:i})}),je&&(0,E.jsx)(X,{icon:`🛒`,label:`Store`,children:(0,E.jsx)(ue,{})}),(0,E.jsx)(X,{icon:`ℹ`,label:`About`,children:(0,E.jsxs)(k,{"aria-label":`about section`,children:[(0,E.jsx)(`h2`,{children:`About`}),(0,E.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,E.jsx)(X,{icon:`⚖`,label:`Legal`,children:(0,E.jsx)(ce,{onTermsSkimmed:()=>i.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,E.jsxs)(V,{label:`Display`,children:[(0,E.jsx)(ve,{}),a?.supported&&(0,E.jsx)(X,{icon:`◈`,label:`Haptics`,inline:(0,E.jsx)(c,{$on:a.enabled,"aria-label":`Haptics`,"aria-pressed":a.enabled,onClick:()=>a.change(!a.enabled)})}),f.enabled&&n&&(0,E.jsx)(X,{icon:`🏆`,label:`Achievement notifications`,value:`${t} s`,children:(0,E.jsxs)(k,{"aria-label":`achievement notification settings`,children:[(0,E.jsx)(`h2`,{children:`Achievement notifications`}),(0,E.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,E.jsx)(ie,{seconds:t,onCommit:n})]})}),(0,E.jsx)(X,{icon:`🎨`,inline:(0,E.jsx)(L,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,E.jsx)(y,{"aria-label":`use ${e} theme`,"aria-pressed":w===e,onClick:()=>D?.(e),type:`button`,variant:w===e?`primary`:`neutral`,children:(0,E.jsx)(b,{children:t})},e))}),label:`Theme`}),x&&(0,E.jsx)(X,{icon:`◫`,label:`Layout`,inline:(0,E.jsx)(L,{role:`group`,"aria-label":`layout preference`,children:ee.map(e=>(0,E.jsx)(y,{"aria-label":`use ${e} layout`,"aria-pressed":v===e,onClick:()=>x(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,E.jsx)(b,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,E.jsx)(V,{danger:!0,label:`Danger zone`,children:(0,E.jsx)(X,{danger:!0,icon:`⚠`,label:M?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,E.jsxs)(k,{"aria-label":`danger zone`,children:[(0,E.jsx)(`h2`,{children:`Danger zone`}),(0,E.jsx)(`p`,{children:M?`Reset Sandbox progress and start from the Byte Foundry.`:(0,E.jsxs)(E.Fragment,{children:[`Erase the `,(0,E.jsx)(`strong`,{children:`active`}),` save (“`,i.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,E.jsxs)(y,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:O,onClick:l,title:O?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,E.jsxs)(b,{children:[`↺ `,M?`Reset Sandbox…`:`Reset active save…`]}),(0,E.jsx)(S,{id:`settings-reset-description`,children:M?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),i.state.intro?.mainGameUnlocked&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,E.jsx)(y,{"aria-label":`Restart current Purge`,disabled:O,onClick:d,title:O?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(b,{children:`↺ Restart current Purge…`})})]}),(0,E.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,E.jsxs)(y,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:O,onClick:u,title:O?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,E.jsx)(b,{children:`↺ Reformat Byte Foundry…`}),(0,E.jsx)(S,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!M&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,E.jsx)(y,{"aria-label":`Erase all save progress`,disabled:O||!1,onClick:ke,title:O?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(b,{children:`Erase all save progress…`})})]})]})})}),(0,E.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:Ae,open:W,title:`Reboot?`,children:[(0,E.jsxs)(`p`,{children:[`Awards `,Y,` `,Z(Y),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{ye as default};