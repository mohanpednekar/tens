import{A as e,D as t,O as n,a as r,i,k as a,n as o,u as s}from"./index-DC6jdPSB.js";import{i as c,t as l}from"./react-sySUN5R7.js";import{$s as u,Go as d,Ho as f,Un as p,Wo as m,ac as h,cc as g,di as _,ec as v,ha as y,lc as b,n as ee,qo as te,rc as x,ta as S}from"./PageHeader-BqEnI5Lf.js";import{t as C}from"./StatCard-ClJjLwi8.js";var w=c(l(),1),T=h(),E=b.input`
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
`,ne=b.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function re({seconds:e,onCommit:t}){let n=(0,w.useRef)(null),[r,i]=(0,w.useState)(null),a=r??e;return(0,w.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(E,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,T.jsxs)(ne,{"aria-hidden":`true`,children:[(0,T.jsxs)(`span`,{children:[3,` s`]}),(0,T.jsxs)(`strong`,{children:[a,` s`]}),(0,T.jsxs)(`span`,{children:[15,` s`]})]})]})}var D=b(C)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,O=b.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ie=b.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ae=b.input`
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
`,k=b.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,A=b.textarea`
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
`,j={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},oe=({game:e})=>{let[t,n]=(0,w.useState)(``),[r,i]=(0,w.useState)(null),a=(0,w.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:j[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,T.jsxs)(D,{"aria-label":`manual save section`,children:[(0,T.jsx)(`h2`,{children:`Backup / Restore`}),(0,T.jsx)(A,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,T.jsxs)(O,{children:[(0,T.jsx)(u,{onClick:o,type:`button`,children:(0,T.jsx)(v,{children:`Copy save`})}),(0,T.jsx)(u,{onClick:s,type:`button`,children:(0,T.jsx)(v,{children:`Download file`})}),(0,T.jsx)(u,{onClick:()=>a.current?.click(),type:`button`,children:(0,T.jsx)(v,{children:`Choose file…`})}),(0,T.jsx)(u,{onClick:()=>c(t),type:`button`,children:(0,T.jsx)(v,{children:`Import`})}),(0,T.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,T.jsx)(k,{$error:r.error,children:r.text})]})},M=b.div`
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
`,se=({onTermsSkimmed:t})=>{let n=(0,w.useRef)(null),r=(0,w.useRef)(!1),i=(0,w.useRef)(t);return i.current=t,(0,w.useEffect)(()=>{let e=()=>{n.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-n.current<=3e3&&i.current?.(),n.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,T.jsxs)(D,{"aria-label":`legal section`,children:[(0,T.jsx)(`h2`,{children:`Legal`}),(0,T.jsxs)(M,{children:[(0,T.jsx)(`a`,{href:a,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,T.jsx)(`a`,{href:e,onClick:()=>{n.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ce=({changeSandbox:e,onOpened:n,slotId:r})=>{let[i,a]=(0,w.useState)(!1),[s,c]=(0,w.useState)(!0),[l,d]=(0,w.useState)(!1),[f,p]=(0,w.useState)(!1),[m,h]=(0,w.useState)(``),[g,_]=(0,w.useState)(!1);(0,w.useEffect)(()=>{let e=!0;return Promise.all([o(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),d(!0))}).catch(()=>{e&&h(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let y=async t=>{_(!1),p(!0),h(``);let r=await e(t);p(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):h(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,T.jsxs)(D,{"aria-label":`sandbox section`,children:[(0,T.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,T.jsxs)(O,{children:[i&&(0,T.jsx)(u,{disabled:f,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,T.jsx)(v,{children:`Resume Sandbox`})}),(0,T.jsx)(u,{disabled:f,onClick:()=>i?_(!0):y(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,T.jsx)(v,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),l&&!1,m&&(0,T.jsx)(k,{$error:!0,role:`status`,children:m}),(0,T.jsx)(t,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>_(!1),onConfirm:()=>y(`replace`),open:g,title:`Replace Sandbox?`,children:(0,T.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},N={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},le=({service:e=n()})=>{let[t,r]=(0,w.useState)({removeAds:!1}),[i,a]=(0,w.useState)(!1),[o,s]=(0,w.useState)(null);if((0,w.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,T.jsxs)(D,{"aria-label":`store section`,children:[(0,T.jsx)(`h2`,{children:`Store`}),(0,T.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,T.jsxs)(O,{children:[(0,T.jsx)(u,{"aria-label":`buy remove ads`,disabled:i||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),N.removeAds),type:`button`,variant:`primary`,children:(0,T.jsx)(v,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,T.jsx)(u,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),N.supportTip),type:`button`,variant:`neutral`,children:(0,T.jsx)(v,{children:`Leave a tip`})}),(0,T.jsx)(u,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,T.jsx)(v,{children:`Restore purchases`})})]}),o&&(0,T.jsx)(k,{$error:o.error,children:o.text})]})},ue=b.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,de=b(O)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,fe=b.div`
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
`,pe=b.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,me=b.li`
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
`,he=b.svg`
  display: block;
  height: 64px;
  width: 100%;
`,P=b.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,F=b.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,I=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},L=b.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,R=b.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,z=({label:e,danger:t=!1,children:n})=>(0,T.jsxs)(`div`,{children:[(0,T.jsx)(L,{$danger:t,children:e}),(0,T.jsx)(R,{children:n})]}),B=b.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,V=g`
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
`,H=b.button`
  ${V}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,ge=b.div`
  ${V}
`,U=b.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,W=b.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,G=b.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,_e=b.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,K=b.div`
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
`,q=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,w.useState)(!1);return i?(0,T.jsx)(B,{children:(0,T.jsxs)(ge,{$danger:r,children:[(0,T.jsx)(U,{"aria-hidden":`true`,children:e}),(0,T.jsx)(W,{children:t}),i]})}):(0,T.jsxs)(B,{children:[(0,T.jsxs)(H,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,T.jsx)(U,{"aria-hidden":`true`,children:e}),(0,T.jsx)(W,{children:t}),n!=null&&n!==``&&(0,T.jsx)(G,{children:n}),(0,T.jsx)(_e,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,T.jsx)(K,{children:o})]})},J=({achievementNotificationSeconds:e,onAchievementNotificationSecondsChange:a,game:o,onReset:c,onResetByteFoundry:l,onRestartPurge:h,onSandboxOpened:g,layoutMode:b=`auto`,onLayoutModeChange:C,themePreference:E=`system`,onThemePreferenceChange:ne})=>{let A=y(o.state),j=!!o.devModeActive,M=!!o.sandboxActive,N=o.supporterUnlocked,L=!j&&!M,[R,B]=(0,w.useState)(``),[V,H]=(0,w.useState)(null),[ge,U]=(0,w.useState)(!1),[W,G]=(0,w.useState)(!1),_e=o.state.era?.count??0,K=o.state.eons?.balance??0,J=S(o.state),Y=p(o.state),ve=o.state.purge?.points??0,X=e=>e===1?`Kernel`:`Kernels`,ye=_(o.state,{kind:`rebootReached`}),be=_(o.state,{kind:`googolReached`}),xe=_(o.state,{kind:`storageUnlocked`}),Se=o.state.prestigeMuseum??{history:[],pinnedIds:[]},Z=new Set(Se.pinnedIds??[]),Q=Se.history??[],Ce=Q.filter(e=>Z.has(e.id)),$=N?Q:Q.slice(0,1),we=e=>{e.preventDefault();let t=o.redeemUnlockCode(R);t.ok?(B(``),H({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):H({error:!0,text:`That code is not valid.`})},Te=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},Ee=e=>{j||A&&e.isActive||window.confirm(i(e))&&o.clearSlot(e.id)},De=()=>{A||j||window.confirm(r())&&o.eraseAllSaveProgress()},Oe=()=>{S(o.state)&&(o.actions.eraAscend(),G(!1))},ke=!!n().iapAvailable,Ae=I(o.opsSamples??[],`money`),je=I(o.opsSamples??[],`prestigePoints`);return(0,T.jsxs)(ue,{children:[(0,T.jsx)(ee,{title:`Settings`}),(0,T.jsxs)(z,{label:`Game`,children:[!M&&!j&&(0,T.jsx)(q,{icon:`🧪`,label:`Sandbox`,children:(0,T.jsx)(ce,{changeSandbox:o.changeSandbox,onOpened:g,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),j&&(0,T.jsx)(q,{icon:`💛`,label:`Test Supporter`,value:N?`Unlocked`:null,children:(0,T.jsxs)(D,{"aria-label":`test supporter section`,children:[(0,T.jsx)(`h2`,{children:`Test Supporter`}),N?(0,T.jsx)(k,{children:`Unlocked for the Dev Mode save.`}):(0,T.jsx)(u,{"aria-label":`dummy supporter checkout`,onClick:()=>U(!o.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,T.jsx)(v,{children:`Dummy checkout (free)`})}),ge&&(0,T.jsx)(k,{$error:!0,role:`alert`,children:`Couldn’t save the test unlock. Try again.`})]})}),L&&(0,T.jsx)(q,{icon:`💛`,label:`Supporter`,value:N?`Unlocked`:`Free`,children:(0,T.jsxs)(D,{"aria-label":`supporter pack section`,children:[(0,T.jsx)(`h2`,{children:`Supporter pack`}),(0,T.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),N?(0,T.jsxs)(k,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(P,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,T.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,T.jsxs)(ie,{onSubmit:we,children:[(0,T.jsx)(ae,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>B(e.target.value),placeholder:`Enter unlock code`,value:R}),(0,T.jsx)(u,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,T.jsx)(v,{children:`Redeem code`})})]})]}),V&&(0,T.jsx)(k,{$error:V.error,children:V.text})]})}),!M&&(0,T.jsx)(q,{icon:`💾`,label:`Save slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,T.jsxs)(D,{"aria-label":`save slots section`,children:[(0,T.jsx)(`h2`,{children:`Save slots`}),(0,T.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),j&&(0,T.jsx)(P,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a real save. Disable Dev Mode first.`}),(o.saveSlots??[]).map(e=>(0,T.jsxs)(de,{$active:e.isActive,children:[(0,T.jsxs)(fe,{children:[(0,T.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,T.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:L?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,T.jsxs)(O,{children:[!e.isActive&&(0,T.jsx)(u,{"aria-label":`switch to ${e.name}`,disabled:j,onClick:()=>o.switchSaveSlot(e.id),title:j?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,T.jsx)(v,{children:`Play`})}),(0,T.jsx)(u,{"aria-label":`rename ${e.name}`,onClick:()=>Te(e),type:`button`,variant:`neutral`,children:(0,T.jsx)(v,{children:`Rename`})}),(0,T.jsx)(u,{"aria-label":`clear ${e.name}`,disabled:j||A&&e.isActive,onClick:()=>Ee(e),title:j?`Disable Dev Mode first`:A&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(v,{children:`Clear…`})})]})]},e.id))]})}),ye&&(0,T.jsx)(q,{icon:`⏻`,label:`Reboot`,value:`${K} ${X(K)}`,children:(0,T.jsxs)(D,{"aria-label":`reboot section`,children:[(0,T.jsx)(`h2`,{children:`Reboot`}),(0,T.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,T.jsxs)(O,{children:[(0,T.jsx)(`span`,{children:`Reboots`}),(0,T.jsx)(`strong`,{children:_e})]}),(0,T.jsxs)(O,{children:[(0,T.jsx)(`span`,{children:`Kernels`}),(0,T.jsxs)(`strong`,{children:[K,` `,X(K)]})]}),(0,T.jsx)(`p`,{children:J?`Ready — next Reboot awards ${Y} ${X(Y)}.`:`Requires 1 Googol PP unspent (you have ${f(ve)} PP).`}),(0,T.jsx)(u,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,T.jsx)(v,{children:`⏻ Reboot…`})})]})}),be&&(0,T.jsx)(q,{icon:`📜`,label:`System log`,value:N?`${Q.length}`:`🔒`,children:(0,T.jsxs)(D,{"aria-label":`system log section`,children:[(0,T.jsx)(`h2`,{children:`System log`}),N?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ce.length>0&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(P,{children:`Pinned`}),(0,T.jsx)(pe,{"aria-label":`pinned purge entries`,children:Ce.map(e=>(0,T.jsxs)(me,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,T.jsx)(`div`,{children:(0,T.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,d(e.moneyBits)]})})]}),(0,T.jsx)(u,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(v,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,T.jsx)(P,{children:`Recent history`}),$.length===0?(0,T.jsx)(P,{children:`No purges recorded yet.`}):(0,T.jsx)(pe,{"aria-label":`system log history`,children:$.map(e=>(0,T.jsxs)(me,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,T.jsx)(`div`,{children:(0,T.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,m(e.moneyBits)]})})]}),Z.has(e.id)?(0,T.jsx)(u,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(v,{children:`Unpin`})}):(0,T.jsx)(u,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Z.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(v,{children:`Pin`})})]},e.id))})]}):(0,T.jsxs)(P,{children:[`History still records in the background.`,L&&` Unlock Supporter to browse past purges and pin up to 10.`,Q.length>0&&` Latest: Purge #${Q[0].purgeNumber} (+${Q[0].pointsAwarded} PP).`]})]})}),xe&&(0,T.jsx)(q,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:N?null:`🔒`,children:(0,T.jsxs)(D,{"aria-label":`task manager section`,children:[(0,T.jsx)(`h2`,{children:`Task Manager`}),N?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,d(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,T.jsx)(P,{children:`Bits`}),(0,T.jsx)(he,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,T.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,T.jsx)(P,{children:`Purge Points`}),(0,T.jsx)(he,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,T.jsx)(`path`,{d:je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,T.jsx)(P,{children:L?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,T.jsxs)(z,{label:`Data`,children:[!1,!M&&(0,T.jsx)(q,{icon:`🗄`,label:`Backup / Restore`,children:(0,T.jsx)(oe,{game:o})}),ke&&(0,T.jsx)(q,{icon:`🛒`,label:`Store`,children:(0,T.jsx)(le,{})}),(0,T.jsx)(q,{icon:`ℹ`,label:`About`,children:(0,T.jsxs)(D,{"aria-label":`about section`,children:[(0,T.jsx)(`h2`,{children:`About`}),(0,T.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,T.jsx)(q,{icon:`⚖`,label:`Legal`,children:(0,T.jsx)(se,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,T.jsxs)(z,{label:`Display`,children:[te.enabled&&a&&(0,T.jsx)(q,{icon:`🏆`,label:`Achievement notifications`,value:`${e} s`,children:(0,T.jsxs)(D,{"aria-label":`achievement notification settings`,children:[(0,T.jsx)(`h2`,{children:`Achievement notifications`}),(0,T.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,T.jsx)(re,{seconds:e,onCommit:a})]})}),(0,T.jsx)(q,{icon:`🎨`,inline:(0,T.jsx)(F,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,T.jsx)(u,{"aria-label":`use ${e} theme`,"aria-pressed":E===e,onClick:()=>ne?.(e),type:`button`,variant:E===e?`primary`:`neutral`,children:(0,T.jsx)(v,{children:t})},e))}),label:`Theme`}),C&&(0,T.jsx)(q,{icon:`◫`,label:`Layout`,inline:(0,T.jsx)(F,{role:`group`,"aria-label":`layout preference`,children:s.map(e=>(0,T.jsx)(u,{"aria-label":`use ${e} layout`,"aria-pressed":b===e,onClick:()=>C(e),type:`button`,variant:b===e?`primary`:`neutral`,children:(0,T.jsx)(v,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,T.jsx)(z,{danger:!0,label:`Danger zone`,children:(0,T.jsx)(q,{danger:!0,icon:`⚠`,label:M?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,T.jsxs)(D,{"aria-label":`danger zone`,children:[(0,T.jsx)(`h2`,{children:`Danger zone`}),(0,T.jsx)(`p`,{children:M?`Reset Sandbox progress and start from the Byte Foundry.`:(0,T.jsxs)(T.Fragment,{children:[`Erase the `,(0,T.jsx)(`strong`,{children:`active`}),` save (“`,o.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,T.jsxs)(u,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:A,onClick:c,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,T.jsxs)(v,{children:[`↺ `,M?`Reset Sandbox…`:`Reset active save…`]}),(0,T.jsx)(x,{id:`settings-reset-description`,children:M?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,T.jsx)(u,{"aria-label":`Restart current Purge`,disabled:A,onClick:h,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(v,{children:`↺ Restart current Purge…`})})]}),(0,T.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,T.jsxs)(u,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:A,onClick:l,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,T.jsx)(v,{children:`↺ Reformat Byte Foundry…`}),(0,T.jsx)(x,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!M&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,T.jsx)(u,{"aria-label":`Erase all save progress`,disabled:A||j,onClick:De,title:j?`Disable Dev Mode first`:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(v,{children:`Erase all save progress…`})})]})]})})}),(0,T.jsxs)(t,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:Oe,open:W,title:`Reboot?`,children:[(0,T.jsxs)(`p`,{children:[`Awards `,Y,` `,X(Y),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{J as default};