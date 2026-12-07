import{A as e,M as t,a as n,i as r,j as i,k as a,n as o,u as s}from"./index-ClYSlUZV.js";import{i as c,t as l}from"./react-sySUN5R7.js";import{Go as u,Ho as d,Un as f,Wo as p,di as m,ec as h,ha as ee,ic as g,lc as _,n as te,oc as v,qo as ne,ta as y,tc as b,uc as x}from"./PageHeader-CNmntQmx.js";import{t as S}from"./StatCard-DlcNbjYt.js";var C=c(l(),1),w=v(),T=x.input`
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
`,re=x.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ie({seconds:e,onCommit:t}){let n=(0,C.useRef)(null),[r,i]=(0,C.useState)(null),a=r??e;return(0,C.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(T,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,w.jsxs)(re,{"aria-hidden":`true`,children:[(0,w.jsxs)(`span`,{children:[3,` s`]}),(0,w.jsxs)(`strong`,{children:[a,` s`]}),(0,w.jsxs)(`span`,{children:[15,` s`]})]})]})}var E=x(S)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,D=x.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ae=x.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,oe=x.input`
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
`,O=x.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,k=x.textarea`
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
`,A={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},se=({game:e})=>{let[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(null),a=(0,C.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:A[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,w.jsxs)(E,{"aria-label":`manual save section`,children:[(0,w.jsx)(`h2`,{children:`Backup / Restore`}),(0,w.jsx)(k,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,w.jsxs)(D,{children:[(0,w.jsx)(h,{onClick:o,type:`button`,children:(0,w.jsx)(b,{children:`Copy save`})}),(0,w.jsx)(h,{onClick:s,type:`button`,children:(0,w.jsx)(b,{children:`Download file`})}),(0,w.jsx)(h,{onClick:()=>a.current?.click(),type:`button`,children:(0,w.jsx)(b,{children:`Choose file…`})}),(0,w.jsx)(h,{onClick:()=>c(t),type:`button`,children:(0,w.jsx)(b,{children:`Import`})}),(0,w.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,w.jsx)(O,{$error:r.error,children:r.text})]})},j=x.div`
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
`,ce=({onTermsSkimmed:e})=>{let n=(0,C.useRef)(null),r=(0,C.useRef)(!1),a=(0,C.useRef)(e);return a.current=e,(0,C.useEffect)(()=>{let e=()=>{n.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-n.current<=3e3&&a.current?.(),n.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,w.jsxs)(E,{"aria-label":`legal section`,children:[(0,w.jsx)(`h2`,{children:`Legal`}),(0,w.jsxs)(j,{children:[(0,w.jsx)(`a`,{href:i,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,w.jsx)(`a`,{href:t,onClick:()=>{n.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},le=({changeSandbox:e,onOpened:t,slotId:n})=>{let[r,i]=(0,C.useState)(!1),[s,c]=(0,C.useState)(!0),[l,u]=(0,C.useState)(!1),[d,f]=(0,C.useState)(!1),[p,m]=(0,C.useState)(``),[ee,g]=(0,C.useState)(!1);(0,C.useEffect)(()=>{let e=!0;return Promise.all([o(n),{sandbox:!0}]).then(([t,n])=>{e&&(i(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n]);let _=async n=>{g(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?i(!0):m(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,w.jsxs)(E,{"aria-label":`sandbox section`,children:[(0,w.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,w.jsxs)(D,{children:[r&&(0,w.jsx)(h,{disabled:d,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,w.jsx)(b,{children:`Resume Sandbox`})}),(0,w.jsx)(h,{disabled:d,onClick:()=>r?g(!0):_(`fork`),type:`button`,variant:r?`neutral`:`primary`,children:(0,w.jsx)(b,{children:r?`Replace Sandbox…`:`Fork current save`})})]}),l&&!1,p&&(0,w.jsx)(O,{$error:!0,role:`status`,children:p}),(0,w.jsx)(a,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:ee,title:`Replace Sandbox?`,children:(0,w.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},M={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ue=({service:t=e()})=>{let[n,r]=(0,C.useState)({removeAds:!1}),[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(null);if((0,C.useEffect)(()=>{if(!t.iapAvailable)return;let e=!0;return t.getEntitlements().then(t=>{e&&r(t)}),()=>{e=!1}},[t]),!t.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,w.jsxs)(E,{"aria-label":`store section`,children:[(0,w.jsx)(`h2`,{children:`Store`}),(0,w.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,w.jsxs)(D,{children:[(0,w.jsx)(h,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>c(()=>t.purchase(`removeAds`),M.removeAds),type:`button`,variant:`primary`,children:(0,w.jsx)(b,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,w.jsx)(h,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>t.purchase(`supportTip`),M.supportTip),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Leave a tip`})}),(0,w.jsx)(h,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>t.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,w.jsx)(b,{children:`Restore purchases`})})]}),o&&(0,w.jsx)(O,{$error:o.error,children:o.text})]})},de=x.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,fe=x(D)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,pe=x.div`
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
`,me=x.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,N=x.li`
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
`,he=x.svg`
  display: block;
  height: 64px;
  width: 100%;
`,P=x.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,F=x.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,I=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},L=x.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,R=x.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,z=({label:e,danger:t=!1,children:n})=>(0,w.jsxs)(`div`,{children:[(0,w.jsx)(L,{$danger:t,children:e}),(0,w.jsx)(R,{children:n})]}),B=x.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,V=_`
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
`,H=x.button`
  ${V}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,ge=x.div`
  ${V}
`,U=x.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,W=x.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,G=x.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,_e=x.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,K=x.div`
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
`,q=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,C.useState)(!1);return i?(0,w.jsx)(B,{children:(0,w.jsxs)(ge,{$danger:r,children:[(0,w.jsx)(U,{"aria-hidden":`true`,children:e}),(0,w.jsx)(W,{children:t}),i]})}):(0,w.jsxs)(B,{children:[(0,w.jsxs)(H,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,w.jsx)(U,{"aria-hidden":`true`,children:e}),(0,w.jsx)(W,{children:t}),n!=null&&n!==``&&(0,w.jsx)(G,{children:n}),(0,w.jsx)(_e,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,w.jsx)(K,{children:o})]})},J=({achievementNotificationSeconds:t,onAchievementNotificationSecondsChange:i,game:o,onReset:c,onResetByteFoundry:l,onRestartPurge:_,onSandboxOpened:v,layoutMode:x=`auto`,onLayoutModeChange:S,themePreference:T=`system`,onThemePreferenceChange:re})=>{let k=ee(o.state),A=!!o.devModeActive,j=!!o.sandboxActive,M=o.supporterUnlocked,L=!A&&!j,[R,B]=(0,C.useState)(``),[V,H]=(0,C.useState)(null),[ge,U]=(0,C.useState)(!1),[W,G]=(0,C.useState)(!1),_e=o.state.era?.count??0,K=o.state.eons?.balance??0,J=y(o.state),Y=f(o.state),ve=o.state.purge?.points??0,X=e=>e===1?`Kernel`:`Kernels`,ye=m(o.state,{kind:`rebootReached`}),be=m(o.state,{kind:`googolReached`}),xe=m(o.state,{kind:`storageUnlocked`}),Se=o.state.prestigeMuseum??{history:[],pinnedIds:[]},Z=new Set(Se.pinnedIds??[]),Q=Se.history??[],Ce=Q.filter(e=>Z.has(e.id)),$=M?Q:Q.slice(0,1),we=e=>{e.preventDefault();let t=o.redeemUnlockCode(R);t.ok?(B(``),H({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):H({error:!0,text:`That code is not valid.`})},Te=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},Ee=e=>{A||k&&e.isActive||window.confirm(r(e))&&o.clearSlot(e.id)},De=()=>{k||A||window.confirm(n())&&o.eraseAllSaveProgress()},Oe=()=>{y(o.state)&&(o.actions.eraAscend(),G(!1))},ke=!!e().iapAvailable,Ae=I(o.opsSamples??[],`money`),je=I(o.opsSamples??[],`prestigePoints`);return(0,w.jsxs)(de,{children:[(0,w.jsx)(te,{title:`Settings`}),(0,w.jsxs)(z,{label:`Game`,children:[!j&&!A&&(0,w.jsx)(q,{icon:`🧪`,label:`Sandbox`,children:(0,w.jsx)(le,{changeSandbox:o.changeSandbox,onOpened:v,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),A&&(0,w.jsx)(q,{icon:`💛`,label:`Test Supporter`,value:M?`Unlocked`:null,children:(0,w.jsxs)(E,{"aria-label":`test supporter section`,children:[(0,w.jsx)(`h2`,{children:`Test Supporter`}),M?(0,w.jsx)(O,{children:`Unlocked for the Dev Mode save.`}):(0,w.jsx)(h,{"aria-label":`dummy supporter checkout`,onClick:()=>U(!o.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Dummy checkout (free)`})}),ge&&(0,w.jsx)(O,{$error:!0,role:`alert`,children:`Couldn’t save the test unlock. Try again.`})]})}),L&&(0,w.jsx)(q,{icon:`💛`,label:`Supporter`,value:M?`Unlocked`:`Free`,children:(0,w.jsxs)(E,{"aria-label":`supporter pack section`,children:[(0,w.jsx)(`h2`,{children:`Supporter pack`}),(0,w.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),M?(0,w.jsxs)(O,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(P,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,w.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,w.jsxs)(ae,{onSubmit:we,children:[(0,w.jsx)(oe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>B(e.target.value),placeholder:`Enter unlock code`,value:R}),(0,w.jsx)(h,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,w.jsx)(b,{children:`Redeem code`})})]})]}),V&&(0,w.jsx)(O,{$error:V.error,children:V.text})]})}),!j&&(0,w.jsx)(q,{icon:`💾`,label:`Save slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,w.jsxs)(E,{"aria-label":`save slots section`,children:[(0,w.jsx)(`h2`,{children:`Save slots`}),(0,w.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),A&&(0,w.jsx)(P,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a real save. Disable Dev Mode first.`}),(o.saveSlots??[]).map(e=>(0,w.jsxs)(fe,{$active:e.isActive,children:[(0,w.jsxs)(pe,{children:[(0,w.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,w.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:L?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,w.jsxs)(D,{children:[!e.isActive&&(0,w.jsx)(h,{"aria-label":`switch to ${e.name}`,disabled:A,onClick:()=>o.switchSaveSlot(e.id),title:A?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,w.jsx)(b,{children:`Play`})}),(0,w.jsx)(h,{"aria-label":`rename ${e.name}`,onClick:()=>Te(e),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Rename`})}),(0,w.jsx)(h,{"aria-label":`clear ${e.name}`,disabled:A||k&&e.isActive,onClick:()=>Ee(e),title:A?`Disable Dev Mode first`:k&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(b,{children:`Clear…`})})]})]},e.id))]})}),ye&&(0,w.jsx)(q,{icon:`⏻`,label:`Reboot`,value:`${K} ${X(K)}`,children:(0,w.jsxs)(E,{"aria-label":`reboot section`,children:[(0,w.jsx)(`h2`,{children:`Reboot`}),(0,w.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,w.jsxs)(D,{children:[(0,w.jsx)(`span`,{children:`Reboots`}),(0,w.jsx)(`strong`,{children:_e})]}),(0,w.jsxs)(D,{children:[(0,w.jsx)(`span`,{children:`Kernels`}),(0,w.jsxs)(`strong`,{children:[K,` `,X(K)]})]}),(0,w.jsx)(`p`,{children:J?`Ready — next Reboot awards ${Y} ${X(Y)}.`:`Requires 1 Googol PP unspent (you have ${d(ve)} PP).`}),(0,w.jsx)(h,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,w.jsx)(b,{children:`⏻ Reboot…`})})]})}),be&&(0,w.jsx)(q,{icon:`📜`,label:`System log`,value:M?`${Q.length}`:`🔒`,children:(0,w.jsxs)(E,{"aria-label":`system log section`,children:[(0,w.jsx)(`h2`,{children:`System log`}),M?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ce.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(P,{children:`Pinned`}),(0,w.jsx)(me,{"aria-label":`pinned purge entries`,children:Ce.map(e=>(0,w.jsxs)(N,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,u(e.moneyBits)]})})]}),(0,w.jsx)(h,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,w.jsx)(P,{children:`Recent history`}),$.length===0?(0,w.jsx)(P,{children:`No purges recorded yet.`}):(0,w.jsx)(me,{"aria-label":`system log history`,children:$.map(e=>(0,w.jsxs)(N,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,p(e.moneyBits)]})})]}),Z.has(e.id)?(0,w.jsx)(h,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Unpin`})}):(0,w.jsx)(h,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Z.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Pin`})})]},e.id))})]}):(0,w.jsxs)(P,{children:[`History still records in the background.`,L&&` Unlock Supporter to browse past purges and pin up to 10.`,Q.length>0&&` Latest: Purge #${Q[0].purgeNumber} (+${Q[0].pointsAwarded} PP).`]})]})}),xe&&(0,w.jsx)(q,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:M?null:`🔒`,children:(0,w.jsxs)(E,{"aria-label":`task manager section`,children:[(0,w.jsx)(`h2`,{children:`Task Manager`}),M?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,u(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,w.jsx)(P,{children:`Bits`}),(0,w.jsx)(he,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,w.jsx)(P,{children:`Purge Points`}),(0,w.jsx)(he,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,w.jsx)(P,{children:L?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,w.jsxs)(z,{label:`Data`,children:[!1,!j&&(0,w.jsx)(q,{icon:`🗄`,label:`Backup / Restore`,children:(0,w.jsx)(se,{game:o})}),ke&&(0,w.jsx)(q,{icon:`🛒`,label:`Store`,children:(0,w.jsx)(ue,{})}),(0,w.jsx)(q,{icon:`ℹ`,label:`About`,children:(0,w.jsxs)(E,{"aria-label":`about section`,children:[(0,w.jsx)(`h2`,{children:`About`}),(0,w.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,w.jsx)(q,{icon:`⚖`,label:`Legal`,children:(0,w.jsx)(ce,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,w.jsxs)(z,{label:`Display`,children:[ne.enabled&&i&&(0,w.jsx)(q,{icon:`🏆`,label:`Achievement notifications`,value:`${t} s`,children:(0,w.jsxs)(E,{"aria-label":`achievement notification settings`,children:[(0,w.jsx)(`h2`,{children:`Achievement notifications`}),(0,w.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,w.jsx)(ie,{seconds:t,onCommit:i})]})}),(0,w.jsx)(q,{icon:`🎨`,inline:(0,w.jsx)(F,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,w.jsx)(h,{"aria-label":`use ${e} theme`,"aria-pressed":T===e,onClick:()=>re?.(e),type:`button`,variant:T===e?`primary`:`neutral`,children:(0,w.jsx)(b,{children:t})},e))}),label:`Theme`}),S&&(0,w.jsx)(q,{icon:`◫`,label:`Layout`,inline:(0,w.jsx)(F,{role:`group`,"aria-label":`layout preference`,children:s.map(e=>(0,w.jsx)(h,{"aria-label":`use ${e} layout`,"aria-pressed":x===e,onClick:()=>S(e),type:`button`,variant:x===e?`primary`:`neutral`,children:(0,w.jsx)(b,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,w.jsx)(z,{danger:!0,label:`Danger zone`,children:(0,w.jsx)(q,{danger:!0,icon:`⚠`,label:j?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,w.jsxs)(E,{"aria-label":`danger zone`,children:[(0,w.jsx)(`h2`,{children:`Danger zone`}),(0,w.jsx)(`p`,{children:j?`Reset Sandbox progress and start from the Byte Foundry.`:(0,w.jsxs)(w.Fragment,{children:[`Erase the `,(0,w.jsx)(`strong`,{children:`active`}),` save (“`,o.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,w.jsxs)(h,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:k,onClick:c,title:k?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,w.jsxs)(b,{children:[`↺ `,j?`Reset Sandbox…`:`Reset active save…`]}),(0,w.jsx)(g,{id:`settings-reset-description`,children:j?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,w.jsx)(h,{"aria-label":`Restart current Purge`,disabled:k,onClick:_,title:k?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(b,{children:`↺ Restart current Purge…`})})]}),(0,w.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,w.jsxs)(h,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:k,onClick:l,title:k?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,w.jsx)(b,{children:`↺ Reformat Byte Foundry…`}),(0,w.jsx)(g,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!j&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,w.jsx)(h,{"aria-label":`Erase all save progress`,disabled:k||A,onClick:De,title:A?`Disable Dev Mode first`:k?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(b,{children:`Erase all save progress…`})})]})]})})}),(0,w.jsxs)(a,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:Oe,open:W,title:`Reboot?`,children:[(0,w.jsxs)(`p`,{children:[`Awards `,Y,` `,X(Y),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{J as default};