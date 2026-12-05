import{A as e,D as t,O as n,a as r,i,k as a,l as o,n as s,u as c}from"./index-C5ccJ8zW.js";import{i as l,t as u}from"./react-sySUN5R7.js";import{$s as d,Kn as f,Qs as p,at as m,cc as h,ht as g,ia as _,ic as v,mi as y,n as ee,nc as b,sc as x,ut as te,va as ne}from"./PageHeader-BJCFqJ2J.js";import{t as S}from"./StatCard-BNeRZ4tS.js";var C=l(u(),1),w=h(S)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,T=h.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,re=h.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ie=h.input`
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
`,E=h.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,D=v(),O=h.textarea`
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
`,k={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},ae=({game:e})=>{let[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(null),a=(0,C.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:k[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,D.jsxs)(w,{"aria-label":`manual save section`,children:[(0,D.jsx)(`h2`,{children:`Backup / Restore`}),(0,D.jsx)(O,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,D.jsxs)(T,{children:[(0,D.jsx)(p,{onClick:o,type:`button`,children:(0,D.jsx)(d,{children:`Copy save`})}),(0,D.jsx)(p,{onClick:s,type:`button`,children:(0,D.jsx)(d,{children:`Download file`})}),(0,D.jsx)(p,{onClick:()=>a.current?.click(),type:`button`,children:(0,D.jsx)(d,{children:`Choose file…`})}),(0,D.jsx)(p,{onClick:()=>c(t),type:`button`,children:(0,D.jsx)(d,{children:`Import`})}),(0,D.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,D.jsx)(E,{$error:r.error,children:r.text})]})},A=h.div`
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
`,oe=({onTermsSkimmed:t})=>{let n=(0,C.useRef)(null),r=(0,C.useRef)(!1),i=(0,C.useRef)(t);return i.current=t,(0,C.useEffect)(()=>{let e=()=>{n.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-n.current<=3e3&&i.current?.(),n.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,D.jsxs)(w,{"aria-label":`legal section`,children:[(0,D.jsx)(`h2`,{children:`Legal`}),(0,D.jsxs)(A,{children:[(0,D.jsx)(`a`,{href:a,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,D.jsx)(`a`,{href:e,onClick:()=>{n.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},se=({changeSandbox:e,onOpened:n,slotId:r})=>{let[i,a]=(0,C.useState)(!1),[o,c]=(0,C.useState)(!0),[l,u]=(0,C.useState)(!1),[f,m]=(0,C.useState)(!1),[h,g]=(0,C.useState)(``),[_,v]=(0,C.useState)(!1);(0,C.useEffect)(()=>{let e=!0;return Promise.all([s(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&g(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let y=async t=>{v(!1),m(!0),g(``);let r=await e(t);m(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):g(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,D.jsxs)(w,{"aria-label":`sandbox section`,children:[(0,D.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&o&&(0,D.jsxs)(T,{children:[i&&(0,D.jsx)(p,{disabled:f,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,D.jsx)(d,{children:`Resume Sandbox`})}),(0,D.jsx)(p,{disabled:f,onClick:()=>i?v(!0):y(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,D.jsx)(d,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),l&&!1,h&&(0,D.jsx)(E,{$error:!0,role:`status`,children:h}),(0,D.jsx)(t,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>v(!1),onConfirm:()=>y(`replace`),open:_,title:`Replace Sandbox?`,children:(0,D.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},j={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ce=({service:e=n()})=>{let[t,r]=(0,C.useState)({removeAds:!1}),[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(null);if((0,C.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,D.jsxs)(w,{"aria-label":`store section`,children:[(0,D.jsx)(`h2`,{children:`Store`}),(0,D.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,D.jsxs)(T,{children:[(0,D.jsx)(p,{"aria-label":`buy remove ads`,disabled:i||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),j.removeAds),type:`button`,variant:`primary`,children:(0,D.jsx)(d,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,D.jsx)(p,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),j.supportTip),type:`button`,variant:`neutral`,children:(0,D.jsx)(d,{children:`Leave a tip`})}),(0,D.jsx)(p,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,D.jsx)(d,{children:`Restore purchases`})})]}),o&&(0,D.jsx)(E,{$error:o.error,children:o.text})]})},le=h.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,ue=h(T)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,de=h.div`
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
`,fe=h.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,pe=h.li`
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
`,me=h.svg`
  display: block;
  height: 64px;
  width: 100%;
`,M=h.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,he=h.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,N=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},P=h.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,F=h.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,I=({label:e,danger:t=!1,children:n})=>(0,D.jsxs)(`div`,{children:[(0,D.jsx)(P,{$danger:t,children:e}),(0,D.jsx)(F,{children:n})]}),L=h.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,R=x`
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
`,z=h.button`
  ${R}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,B=h.div`
  ${R}
`,V=h.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,H=h.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,U=h.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,W=h.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,ge=h.div`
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
`,G=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,C.useState)(!1);return i?(0,D.jsx)(L,{children:(0,D.jsxs)(B,{$danger:r,children:[(0,D.jsx)(V,{"aria-hidden":`true`,children:e}),(0,D.jsx)(H,{children:t}),i]})}):(0,D.jsxs)(L,{children:[(0,D.jsxs)(z,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,D.jsx)(V,{"aria-hidden":`true`,children:e}),(0,D.jsx)(H,{children:t}),n!=null&&n!==``&&(0,D.jsx)(U,{children:n}),(0,D.jsx)(W,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,D.jsx)(ge,{children:o})]})},K=({game:e,onReset:a,onResetByteFoundry:s,onRestartPurge:l,onSandboxOpened:u,onGuideReplay:h,onResetGuides:v,replayableGuides:x=[],layoutMode:S=`auto`,onLayoutModeChange:O,themePreference:k=`system`,onThemePreferenceChange:A})=>{let j=ne(e.state),P=!!e.devModeActive,F=!!e.sandboxActive,L=e.supporterUnlocked,R=!P&&!F,[z,B]=(0,C.useState)(``),[V,H]=(0,C.useState)(null),[U,W]=(0,C.useState)(!1),[ge,K]=(0,C.useState)(!1),_e=e.state.era?.count??0,q=e.state.eons?.balance??0,J=_(e.state),Y=f(e.state),ve=e.state.purge?.points??0,X=e=>e===1?`Kernel`:`Kernels`,ye=y(e.state,{kind:`rebootReached`}),be=y(e.state,{kind:`googolReached`}),xe=y(e.state,{kind:`storageUnlocked`}),Se=e.state.prestigeMuseum??{history:[],pinnedIds:[]},Z=new Set(Se.pinnedIds??[]),Q=Se.history??[],Ce=Q.filter(e=>Z.has(e.id)),$=L?Q:Q.slice(0,1),we=t=>{t.preventDefault();let n=e.redeemUnlockCode(z);n.ok?(B(``),H({error:!1,text:n.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):H({error:!0,text:`That code is not valid.`})},Te=t=>{let n=window.prompt(`Rename save slot`,t.name);n!=null&&e.renameSaveSlot(t.id,n)},Ee=t=>{P||j&&t.isActive||window.confirm(i(t))&&e.clearSlot(t.id)},De=()=>{j||P||window.confirm(r())&&e.eraseAllSaveProgress()},Oe=()=>{_(e.state)&&(e.actions.eraAscend(),K(!1))},ke=!!n().iapAvailable,Ae=N(e.opsSamples??[],`money`),je=N(e.opsSamples??[],`prestigePoints`);return(0,D.jsxs)(le,{children:[(0,D.jsx)(ee,{title:`Settings`}),(0,D.jsxs)(I,{label:`Game`,children:[!F&&!P&&(0,D.jsx)(G,{icon:`🧪`,label:`Sandbox`,children:(0,D.jsx)(se,{changeSandbox:e.changeSandbox,onOpened:u,slotId:e.savesMeta?.activeSlotId??`0`},e.savesMeta?.activeSlotId)}),P&&(0,D.jsx)(G,{icon:`💛`,label:`Test Supporter`,value:L?`Unlocked`:null,children:(0,D.jsxs)(w,{"aria-label":`test supporter section`,children:[(0,D.jsx)(`h2`,{children:`Test Supporter`}),L?(0,D.jsx)(E,{children:`Unlocked for the Dev Mode save.`}):(0,D.jsx)(p,{"aria-label":`dummy supporter checkout`,onClick:()=>W(!e.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,D.jsx)(d,{children:`Dummy checkout (free)`})}),U&&(0,D.jsx)(E,{$error:!0,role:`alert`,children:`Couldn’t save the test unlock. Try again.`})]})}),R&&(0,D.jsx)(G,{icon:`💛`,label:`Supporter`,value:L?`Unlocked`:`Free`,children:(0,D.jsxs)(w,{"aria-label":`supporter pack section`,children:[(0,D.jsx)(`h2`,{children:`Supporter pack`}),(0,D.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),L?(0,D.jsxs)(E,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(M,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,D.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,D.jsxs)(re,{onSubmit:we,children:[(0,D.jsx)(ie,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>B(e.target.value),placeholder:`Enter unlock code`,value:z}),(0,D.jsx)(p,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,D.jsx)(d,{children:`Redeem code`})})]})]}),V&&(0,D.jsx)(E,{$error:V.error,children:V.text})]})}),!F&&(0,D.jsx)(G,{icon:`💾`,label:`Save slots`,value:e.saveSlots?.find(e=>e.isActive)?.name,children:(0,D.jsxs)(w,{"aria-label":`save slots section`,children:[(0,D.jsx)(`h2`,{children:`Save slots`}),(0,D.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),P&&(0,D.jsx)(M,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a real save. Disable Dev Mode first.`}),(e.saveSlots??[]).map(t=>(0,D.jsxs)(ue,{$active:t.isActive,children:[(0,D.jsxs)(de,{children:[(0,D.jsxs)(`strong`,{children:[t.name,t.isActive?` · active`:``]}),(0,D.jsx)(`span`,{children:t.unlocked?t.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:R?`Locked — unlock Supporter pack`:`Locked`})]}),t.unlocked&&(0,D.jsxs)(T,{children:[!t.isActive&&(0,D.jsx)(p,{"aria-label":`switch to ${t.name}`,disabled:P,onClick:()=>e.switchSaveSlot(t.id),title:P?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,D.jsx)(d,{children:`Play`})}),(0,D.jsx)(p,{"aria-label":`rename ${t.name}`,onClick:()=>Te(t),type:`button`,variant:`neutral`,children:(0,D.jsx)(d,{children:`Rename`})}),(0,D.jsx)(p,{"aria-label":`clear ${t.name}`,disabled:P||j&&t.isActive,onClick:()=>Ee(t),title:P?`Disable Dev Mode first`:j&&t.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(d,{children:`Clear…`})})]})]},t.id))]})}),ye&&(0,D.jsx)(G,{icon:`⏻`,label:`Reboot`,value:`${q} ${X(q)}`,children:(0,D.jsxs)(w,{"aria-label":`reboot section`,children:[(0,D.jsx)(`h2`,{children:`Reboot`}),(0,D.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,D.jsxs)(T,{children:[(0,D.jsx)(`span`,{children:`Reboots`}),(0,D.jsx)(`strong`,{children:_e})]}),(0,D.jsxs)(T,{children:[(0,D.jsx)(`span`,{children:`Kernels`}),(0,D.jsxs)(`strong`,{children:[q,` `,X(q)]})]}),(0,D.jsx)(`p`,{children:J?`Ready — next Reboot awards ${Y} ${X(Y)}.`:`Requires 1 Googol PP unspent (you have ${m(ve)} PP).`}),(0,D.jsx)(p,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>K(!0),type:`button`,variant:`prestige`,children:(0,D.jsx)(d,{children:`⏻ Reboot…`})})]})}),be&&(0,D.jsx)(G,{icon:`📜`,label:`System log`,value:L?`${Q.length}`:`🔒`,children:(0,D.jsxs)(w,{"aria-label":`system log section`,children:[(0,D.jsx)(`h2`,{children:`System log`}),L?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ce.length>0&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(M,{children:`Pinned`}),(0,D.jsx)(fe,{"aria-label":`pinned purge entries`,children:Ce.map(t=>(0,D.jsxs)(pe,{children:[(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(`strong`,{children:[`Purge #`,t.purgeNumber]}),(0,D.jsx)(`div`,{children:(0,D.jsxs)(`span`,{children:[`+`,t.pointsAwarded,` PP · `,g(t.moneyBits)]})})]}),(0,D.jsx)(p,{"aria-label":`unpin purge ${t.purgeNumber}`,onClick:()=>e.actions.unpinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(d,{children:`Unpin`})})]},`pin-${t.id}`))})]}),(0,D.jsx)(M,{children:`Recent history`}),$.length===0?(0,D.jsx)(M,{children:`No purges recorded yet.`}):(0,D.jsx)(fe,{"aria-label":`system log history`,children:$.map(t=>(0,D.jsxs)(pe,{children:[(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(`strong`,{children:[`Purge #`,t.purgeNumber]}),(0,D.jsx)(`div`,{children:(0,D.jsxs)(`span`,{children:[`+`,t.pointsAwarded,` PP · `,te(t.moneyBits)]})})]}),Z.has(t.id)?(0,D.jsx)(p,{"aria-label":`unpin purge ${t.purgeNumber}`,onClick:()=>e.actions.unpinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(d,{children:`Unpin`})}):(0,D.jsx)(p,{"aria-label":`pin purge ${t.purgeNumber}`,disabled:Z.size>=10,onClick:()=>e.actions.pinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(d,{children:`Pin`})})]},t.id))})]}):(0,D.jsxs)(M,{children:[`History still records in the background.`,R&&` Unlock Supporter to browse past purges and pin up to 10.`,Q.length>0&&` Latest: Purge #${Q[0].purgeNumber} (+${Q[0].pointsAwarded} PP).`]})]})}),xe&&(0,D.jsx)(G,{icon:`📈`,label:`Task Manager`,onOpen:()=>e.actions.recordEasterEgg?.(`taskManagerOpened`),value:L?null:`🔒`,children:(0,D.jsxs)(w,{"aria-label":`task manager section`,children:[(0,D.jsx)(`h2`,{children:`Task Manager`}),L?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,g(e.state.resources?.base??0),` · PP: `,e.state.purge?.points??0]}),(0,D.jsx)(M,{children:`Bits`}),(0,D.jsx)(me,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,D.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,D.jsx)(M,{children:`Purge Points`}),(0,D.jsx)(me,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,D.jsx)(`path`,{d:je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,D.jsx)(M,{children:R?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,D.jsxs)(I,{label:`Data`,children:[!1,!F&&(0,D.jsx)(G,{icon:`🗄`,label:`Backup / Restore`,children:(0,D.jsx)(ae,{game:e})}),ke&&(0,D.jsx)(G,{icon:`🛒`,label:`Store`,children:(0,D.jsx)(ce,{})}),(0,D.jsx)(G,{icon:`ℹ`,label:`About`,children:(0,D.jsxs)(w,{"aria-label":`about section`,children:[(0,D.jsx)(`h2`,{children:`About`}),(0,D.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,D.jsx)(G,{icon:`⚖`,label:`Legal`,children:(0,D.jsx)(oe,{onTermsSkimmed:()=>e.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,D.jsxs)(I,{label:`Display`,children:[(0,D.jsx)(G,{icon:`🎨`,inline:(0,D.jsx)(he,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,D.jsx)(p,{"aria-label":`use ${e} theme`,"aria-pressed":k===e,onClick:()=>A?.(e),type:`button`,variant:k===e?`primary`:`neutral`,children:(0,D.jsx)(d,{children:t})},e))}),label:`Theme`}),O&&(0,D.jsx)(G,{icon:`◫`,label:`Layout`,inline:(0,D.jsx)(he,{role:`group`,"aria-label":`layout preference`,children:c.map(e=>(0,D.jsx)(p,{"aria-label":`use ${e} layout`,"aria-pressed":S===e,onClick:()=>O(e),type:`button`,variant:S===e?`primary`:`neutral`,children:(0,D.jsx)(d,{children:e[0].toUpperCase()+e.slice(1)})},e))})}),h&&(0,D.jsx)(G,{icon:`📖`,label:`Guides`,children:(0,D.jsxs)(w,{"aria-label":`Guide controls`,children:[(0,D.jsxs)(T,{children:[(0,D.jsx)(`span`,{children:`Skip all guides`}),(0,D.jsx)(o,{"aria-label":`Skip all guides`,$on:!!e.state.guides?.skipAll,"aria-pressed":!!e.state.guides?.skipAll,onClick:()=>e.actions.setSkipAllGuides(!e.state.guides?.skipAll)})]}),x.map(e=>(0,D.jsxs)(T,{children:[(0,D.jsx)(`span`,{children:e.steps[0].title}),(0,D.jsx)(p,{"aria-label":`Replay ${e.steps[0].title} guide`,onClick:()=>h(e.id),type:`button`,variant:`ghost`,children:`▶ Replay`})]},e.id)),(0,D.jsx)(p,{onClick:v,type:`button`,variant:`neutral`,children:`Reset guides`})]})})]}),(0,D.jsx)(I,{danger:!0,label:`Danger zone`,children:(0,D.jsx)(G,{danger:!0,icon:`⚠`,label:F?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,D.jsxs)(w,{"aria-label":`danger zone`,children:[(0,D.jsx)(`h2`,{children:`Danger zone`}),(0,D.jsx)(`p`,{children:F?`Reset Sandbox progress and start from the Byte Foundry.`:(0,D.jsxs)(D.Fragment,{children:[`Erase the `,(0,D.jsx)(`strong`,{children:`active`}),` save (“`,e.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,D.jsxs)(p,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:j,onClick:a,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,D.jsxs)(d,{children:[`↺ `,F?`Reset Sandbox…`:`Reset active save…`]}),(0,D.jsx)(b,{id:`settings-reset-description`,children:F?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),e.state.intro?.mainGameUnlocked&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,D.jsx)(p,{"aria-label":`Restart current Purge`,disabled:j,onClick:l,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(d,{children:`↺ Restart current Purge…`})})]}),(0,D.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,D.jsxs)(p,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:j,onClick:s,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,D.jsx)(d,{children:`↺ Reformat Byte Foundry…`}),(0,D.jsx)(b,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),!F&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,D.jsx)(p,{"aria-label":`Erase all save progress`,disabled:j||P,onClick:De,title:P?`Disable Dev Mode first`:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(d,{children:`Erase all save progress…`})})]})]})})}),(0,D.jsxs)(t,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>K(!1),onConfirm:Oe,open:ge,title:`Reboot?`,children:[(0,D.jsxs)(`p`,{children:[`Awards `,Y,` `,X(Y),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,D.jsxs)(`p`,{children:[(0,D.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,D.jsxs)(`p`,{children:[(0,D.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{K as default};