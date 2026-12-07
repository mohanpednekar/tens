import{A as e,D as t,O as n,a as r,i,k as a,n as o,u as s}from"./index-BfJJ2dE0.js";import{i as c,t as l}from"./react-sySUN5R7.js";import{$s as u,Go as d,Ho as f,Un as p,Wo as m,ac as h,cc as g,di as _,ec as v,ha as y,lc as b,n as ee,qo as te,rc as ne,ta as x}from"./PageHeader-BqEnI5Lf.js";import{t as S}from"./StatCard-ClJjLwi8.js";var C=c(l(),1),w=h(),T=b.input`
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
`,E=b.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function re({seconds:e,onCommit:t}){let n=(0,C.useRef)(null),[r,i]=(0,C.useState)(null),a=r??e;return(0,C.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(T,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,w.jsxs)(E,{"aria-hidden":`true`,children:[(0,w.jsxs)(`span`,{children:[3,` s`]}),(0,w.jsxs)(`strong`,{children:[a,` s`]}),(0,w.jsxs)(`span`,{children:[15,` s`]})]})]})}var D=b(S)`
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
`,j={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},oe=({game:e})=>{let[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(null),a=(0,C.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:j[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,w.jsxs)(D,{"aria-label":`manual save section`,children:[(0,w.jsx)(`h2`,{children:`Backup / Restore`}),(0,w.jsx)(A,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,w.jsxs)(O,{children:[(0,w.jsx)(u,{onClick:o,type:`button`,children:(0,w.jsx)(v,{children:`Copy save`})}),(0,w.jsx)(u,{onClick:s,type:`button`,children:(0,w.jsx)(v,{children:`Download file`})}),(0,w.jsx)(u,{onClick:()=>a.current?.click(),type:`button`,children:(0,w.jsx)(v,{children:`Choose file…`})}),(0,w.jsx)(u,{onClick:()=>c(t),type:`button`,children:(0,w.jsx)(v,{children:`Import`})}),(0,w.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,w.jsx)(k,{$error:r.error,children:r.text})]})},M=b.div`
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
`,se=({onTermsSkimmed:t})=>{let n=(0,C.useRef)(null),r=(0,C.useRef)(!1),i=(0,C.useRef)(t);return i.current=t,(0,C.useEffect)(()=>{let e=()=>{n.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-n.current<=3e3&&i.current?.(),n.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,w.jsxs)(D,{"aria-label":`legal section`,children:[(0,w.jsx)(`h2`,{children:`Legal`}),(0,w.jsxs)(M,{children:[(0,w.jsx)(`a`,{href:a,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,w.jsx)(`a`,{href:e,onClick:()=>{n.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ce=({changeSandbox:e,onOpened:n,slotId:r})=>{let[i,a]=(0,C.useState)(!1),[s,c]=(0,C.useState)(!0),[l,d]=(0,C.useState)(!1),[f,p]=(0,C.useState)(!1),[m,h]=(0,C.useState)(``),[g,_]=(0,C.useState)(!1);(0,C.useEffect)(()=>{let e=!0;return Promise.all([o(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),d(!0))}).catch(()=>{e&&h(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let y=async t=>{_(!1),p(!0),h(``);let r=await e(t);p(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):h(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,w.jsxs)(D,{"aria-label":`sandbox section`,children:[(0,w.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,w.jsxs)(O,{children:[i&&(0,w.jsx)(u,{disabled:f,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,w.jsx)(v,{children:`Resume Sandbox`})}),(0,w.jsx)(u,{disabled:f,onClick:()=>i?_(!0):y(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,w.jsx)(v,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),l&&!1,m&&(0,w.jsx)(k,{$error:!0,role:`status`,children:m}),(0,w.jsx)(t,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>_(!1),onConfirm:()=>y(`replace`),open:g,title:`Replace Sandbox?`,children:(0,w.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},N={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},le=({service:e=n()})=>{let[t,r]=(0,C.useState)({removeAds:!1}),[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(null);if((0,C.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,w.jsxs)(D,{"aria-label":`store section`,children:[(0,w.jsx)(`h2`,{children:`Store`}),(0,w.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(u,{"aria-label":`buy remove ads`,disabled:i||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),N.removeAds),type:`button`,variant:`primary`,children:(0,w.jsx)(v,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,w.jsx)(u,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),N.supportTip),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Leave a tip`})}),(0,w.jsx)(u,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,w.jsx)(v,{children:`Restore purchases`})})]}),o&&(0,w.jsx)(k,{$error:o.error,children:o.text})]})},ue=b.main`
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
`,P=b.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,F=b.li`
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
`,I=b.svg`
  display: block;
  height: 64px;
  width: 100%;
`,L=b.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,R=b.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,z=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},B=b.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,V=b.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,H=({label:e,danger:t=!1,children:n})=>(0,w.jsxs)(`div`,{children:[(0,w.jsx)(B,{$danger:t,children:e}),(0,w.jsx)(V,{children:n})]}),U=b.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,W=g`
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
`,pe=b.button`
  ${W}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,me=b.div`
  ${W}
`,G=b.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,K=b.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,he=b.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,q=b.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,J=b.div`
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
`,Y=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,C.useState)(!1);return i?(0,w.jsx)(U,{children:(0,w.jsxs)(me,{$danger:r,children:[(0,w.jsx)(G,{"aria-hidden":`true`,children:e}),(0,w.jsx)(K,{children:t}),i]})}):(0,w.jsxs)(U,{children:[(0,w.jsxs)(pe,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,w.jsx)(G,{"aria-hidden":`true`,children:e}),(0,w.jsx)(K,{children:t}),n!=null&&n!==``&&(0,w.jsx)(he,{children:n}),(0,w.jsx)(q,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,w.jsx)(J,{children:o})]})},X=({achievementNotificationSeconds:e,onAchievementNotificationSecondsChange:a,game:o,onReset:c,onResetByteFoundry:l,onRestartPurge:h,onSandboxOpened:g,layoutMode:b=`auto`,onLayoutModeChange:S,themePreference:T=`system`,onThemePreferenceChange:E})=>{let A=y(o.state),j=!!o.sandboxActive,M=o.supporterUnlocked,N=!j,[B,V]=(0,C.useState)(``),[U,W]=(0,C.useState)(null),[pe,me]=(0,C.useState)(!1),[G,K]=(0,C.useState)(!1),he=o.state.era?.count??0,q=o.state.eons?.balance??0,J=x(o.state),X=p(o.state),ge=o.state.purge?.points??0,Z=e=>e===1?`Kernel`:`Kernels`,_e=_(o.state,{kind:`rebootReached`}),ve=_(o.state,{kind:`googolReached`}),ye=_(o.state,{kind:`storageUnlocked`}),be=o.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(be.pinnedIds??[]),$=be.history??[],xe=$.filter(e=>Q.has(e.id)),Se=M?$:$.slice(0,1),Ce=e=>{e.preventDefault();let t=o.redeemUnlockCode(B);t.ok?(V(``),W({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):W({error:!0,text:`That code is not valid.`})},we=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},Te=e=>{A&&e.isActive||window.confirm(i(e))&&o.clearSlot(e.id)},Ee=()=>{A||window.confirm(r())&&o.eraseAllSaveProgress()},De=()=>{x(o.state)&&(o.actions.eraAscend(),K(!1))},Oe=!!n().iapAvailable,ke=z(o.opsSamples??[],`money`),Ae=z(o.opsSamples??[],`prestigePoints`);return(0,w.jsxs)(ue,{children:[(0,w.jsx)(ee,{title:`Settings`}),(0,w.jsxs)(H,{label:`Game`,children:[!j&&(0,w.jsx)(Y,{icon:`🧪`,label:`Sandbox`,children:(0,w.jsx)(ce,{changeSandbox:o.changeSandbox,onOpened:g,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),!1,N&&(0,w.jsx)(Y,{icon:`💛`,label:`Supporter`,value:M?`Unlocked`:`Free`,children:(0,w.jsxs)(D,{"aria-label":`supporter pack section`,children:[(0,w.jsx)(`h2`,{children:`Supporter pack`}),(0,w.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),M?(0,w.jsxs)(k,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(L,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,w.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,w.jsxs)(ie,{onSubmit:Ce,children:[(0,w.jsx)(ae,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>V(e.target.value),placeholder:`Enter unlock code`,value:B}),(0,w.jsx)(u,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,w.jsx)(v,{children:`Redeem code`})})]})]}),U&&(0,w.jsx)(k,{$error:U.error,children:U.text})]})}),!j&&(0,w.jsx)(Y,{icon:`💾`,label:`Save slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,w.jsxs)(D,{"aria-label":`save slots section`,children:[(0,w.jsx)(`h2`,{children:`Save slots`}),(0,w.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(o.saveSlots??[]).map(e=>(0,w.jsxs)(de,{$active:e.isActive,children:[(0,w.jsxs)(fe,{children:[(0,w.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,w.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:N?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,w.jsxs)(O,{children:[!e.isActive&&(0,w.jsx)(u,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>o.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,w.jsx)(v,{children:`Play`})}),(0,w.jsx)(u,{"aria-label":`rename ${e.name}`,onClick:()=>we(e),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Rename`})}),(0,w.jsx)(u,{"aria-label":`clear ${e.name}`,disabled:A&&e.isActive,onClick:()=>Te(e),title:A&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(v,{children:`Clear…`})})]})]},e.id))]})}),_e&&(0,w.jsx)(Y,{icon:`⏻`,label:`Reboot`,value:`${q} ${Z(q)}`,children:(0,w.jsxs)(D,{"aria-label":`reboot section`,children:[(0,w.jsx)(`h2`,{children:`Reboot`}),(0,w.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Reboots`}),(0,w.jsx)(`strong`,{children:he})]}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Kernels`}),(0,w.jsxs)(`strong`,{children:[q,` `,Z(q)]})]}),(0,w.jsx)(`p`,{children:J?`Ready — next Reboot awards ${X} ${Z(X)}.`:`Requires 1 Googol PP unspent (you have ${f(ge)} PP).`}),(0,w.jsx)(u,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>K(!0),type:`button`,variant:`prestige`,children:(0,w.jsx)(v,{children:`⏻ Reboot…`})})]})}),ve&&(0,w.jsx)(Y,{icon:`📜`,label:`System log`,value:M?`${$.length}`:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`system log section`,children:[(0,w.jsx)(`h2`,{children:`System log`}),M?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),xe.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(L,{children:`Pinned`}),(0,w.jsx)(P,{"aria-label":`pinned purge entries`,children:xe.map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,d(e.moneyBits)]})})]}),(0,w.jsx)(u,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,w.jsx)(L,{children:`Recent history`}),Se.length===0?(0,w.jsx)(L,{children:`No purges recorded yet.`}):(0,w.jsx)(P,{"aria-label":`system log history`,children:Se.map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,m(e.moneyBits)]})})]}),Q.has(e.id)?(0,w.jsx)(u,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Unpin`})}):(0,w.jsx)(u,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(v,{children:`Pin`})})]},e.id))})]}):(0,w.jsxs)(L,{children:[`History still records in the background.`,N&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),ye&&(0,w.jsx)(Y,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:M?null:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`task manager section`,children:[(0,w.jsx)(`h2`,{children:`Task Manager`}),M?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,d(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,w.jsx)(L,{children:`Bits`}),(0,w.jsx)(I,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:ke||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,w.jsx)(L,{children:`Purge Points`}),(0,w.jsx)(I,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,w.jsx)(L,{children:N?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,w.jsxs)(H,{label:`Data`,children:[!1,!j&&(0,w.jsx)(Y,{icon:`🗄`,label:`Backup / Restore`,children:(0,w.jsx)(oe,{game:o})}),Oe&&(0,w.jsx)(Y,{icon:`🛒`,label:`Store`,children:(0,w.jsx)(le,{})}),(0,w.jsx)(Y,{icon:`ℹ`,label:`About`,children:(0,w.jsxs)(D,{"aria-label":`about section`,children:[(0,w.jsx)(`h2`,{children:`About`}),(0,w.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,w.jsx)(Y,{icon:`⚖`,label:`Legal`,children:(0,w.jsx)(se,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,w.jsxs)(H,{label:`Display`,children:[te.enabled&&a&&(0,w.jsx)(Y,{icon:`🏆`,label:`Achievement notifications`,value:`${e} s`,children:(0,w.jsxs)(D,{"aria-label":`achievement notification settings`,children:[(0,w.jsx)(`h2`,{children:`Achievement notifications`}),(0,w.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,w.jsx)(re,{seconds:e,onCommit:a})]})}),(0,w.jsx)(Y,{icon:`🎨`,inline:(0,w.jsx)(R,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,w.jsx)(u,{"aria-label":`use ${e} theme`,"aria-pressed":T===e,onClick:()=>E?.(e),type:`button`,variant:T===e?`primary`:`neutral`,children:(0,w.jsx)(v,{children:t})},e))}),label:`Theme`}),S&&(0,w.jsx)(Y,{icon:`◫`,label:`Layout`,inline:(0,w.jsx)(R,{role:`group`,"aria-label":`layout preference`,children:s.map(e=>(0,w.jsx)(u,{"aria-label":`use ${e} layout`,"aria-pressed":b===e,onClick:()=>S(e),type:`button`,variant:b===e?`primary`:`neutral`,children:(0,w.jsx)(v,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,w.jsx)(H,{danger:!0,label:`Danger zone`,children:(0,w.jsx)(Y,{danger:!0,icon:`⚠`,label:j?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,w.jsxs)(D,{"aria-label":`danger zone`,children:[(0,w.jsx)(`h2`,{children:`Danger zone`}),(0,w.jsx)(`p`,{children:j?`Reset Sandbox progress and start from the Byte Foundry.`:(0,w.jsxs)(w.Fragment,{children:[`Erase the `,(0,w.jsx)(`strong`,{children:`active`}),` save (“`,o.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,w.jsxs)(u,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:A,onClick:c,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,w.jsxs)(v,{children:[`↺ `,j?`Reset Sandbox…`:`Reset active save…`]}),(0,w.jsx)(ne,{id:`settings-reset-description`,children:j?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,w.jsx)(u,{"aria-label":`Restart current Purge`,disabled:A,onClick:h,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(v,{children:`↺ Restart current Purge…`})})]}),(0,w.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,w.jsxs)(u,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:A,onClick:l,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,w.jsx)(v,{children:`↺ Reformat Byte Foundry…`}),(0,w.jsx)(ne,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!j&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,w.jsx)(u,{"aria-label":`Erase all save progress`,disabled:A||!1,onClick:Ee,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(v,{children:`Erase all save progress…`})})]})]})})}),(0,w.jsxs)(t,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>K(!1),onConfirm:De,open:G,title:`Reboot?`,children:[(0,w.jsxs)(`p`,{children:[`Awards `,X,` `,Z(X),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{X as default};