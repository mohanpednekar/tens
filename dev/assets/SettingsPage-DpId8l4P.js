import{D as e,E as t,O as n,a as r,i,k as a,l as o,n as s,u as c}from"./index-DENZRxWX.js";import{i as l,t as u}from"./react-sySUN5R7.js";import{$s as d,aa as f,ac as p,cc as m,dt as h,ec as g,gt as _,hi as v,lc as y,ot as ee,qn as te,r as ne,rc as b,t as x,ya as re}from"./StatCard-DgoAq2YO.js";var S=l(u(),1),C=y(x)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,w=y.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ie=y.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ae=y.input`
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
`,T=y.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,E=p(),D=y.textarea`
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
`,O={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},oe=({game:e})=>{let[t,n]=(0,S.useState)(``),[r,i]=(0,S.useState)(null),a=(0,S.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:O[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,E.jsxs)(C,{"aria-label":`manual save section`,children:[(0,E.jsx)(`h2`,{children:`Backup / Restore`}),(0,E.jsx)(D,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,E.jsxs)(w,{children:[(0,E.jsx)(d,{onClick:o,type:`button`,children:(0,E.jsx)(g,{children:`Copy save`})}),(0,E.jsx)(d,{onClick:s,type:`button`,children:(0,E.jsx)(g,{children:`Download file`})}),(0,E.jsx)(d,{onClick:()=>a.current?.click(),type:`button`,children:(0,E.jsx)(g,{children:`Choose file…`})}),(0,E.jsx)(d,{onClick:()=>c(t),type:`button`,children:(0,E.jsx)(g,{children:`Import`})}),(0,E.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,E.jsx)(T,{$error:r.error,children:r.text})]})},k=y.div`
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
`,se=({onTermsSkimmed:e})=>{let t=(0,S.useRef)(null),r=(0,S.useRef)(!1),i=(0,S.useRef)(e);return i.current=e,(0,S.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-t.current<=3e3&&i.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,E.jsxs)(C,{"aria-label":`legal section`,children:[(0,E.jsx)(`h2`,{children:`Legal`}),(0,E.jsxs)(k,{children:[(0,E.jsx)(`a`,{href:n,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,E.jsx)(`a`,{href:a,onClick:()=>{t.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ce=({changeSandbox:e,onOpened:n,slotId:r})=>{let[i,a]=(0,S.useState)(!1),[o,c]=(0,S.useState)(!0),[l,u]=(0,S.useState)(!1),[f,p]=(0,S.useState)(!1),[m,h]=(0,S.useState)(``),[_,v]=(0,S.useState)(!1);(0,S.useEffect)(()=>{let e=!0;return Promise.all([s(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&h(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let y=async t=>{v(!1),p(!0),h(``);let r=await e(t);p(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):h(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,E.jsxs)(C,{"aria-label":`sandbox section`,children:[(0,E.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&o&&(0,E.jsxs)(w,{children:[i&&(0,E.jsx)(d,{disabled:f,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,E.jsx)(g,{children:`Resume Sandbox`})}),(0,E.jsx)(d,{disabled:f,onClick:()=>i?v(!0):y(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,E.jsx)(g,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),l&&!1,m&&(0,E.jsx)(T,{$error:!0,role:`status`,children:m}),(0,E.jsx)(t,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>v(!1),onConfirm:()=>y(`replace`),open:_,title:`Replace Sandbox?`,children:(0,E.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},A={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},le=({service:t=e()})=>{let[n,r]=(0,S.useState)({removeAds:!1}),[i,a]=(0,S.useState)(!1),[o,s]=(0,S.useState)(null);if((0,S.useEffect)(()=>{if(!t.iapAvailable)return;let e=!0;return t.getEntitlements().then(t=>{e&&r(t)}),()=>{e=!1}},[t]),!t.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,E.jsxs)(C,{"aria-label":`store section`,children:[(0,E.jsx)(`h2`,{children:`Store`}),(0,E.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,E.jsxs)(w,{children:[(0,E.jsx)(d,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>c(()=>t.purchase(`removeAds`),A.removeAds),type:`button`,variant:`primary`,children:(0,E.jsx)(g,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,E.jsx)(d,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>t.purchase(`supportTip`),A.supportTip),type:`button`,variant:`neutral`,children:(0,E.jsx)(g,{children:`Leave a tip`})}),(0,E.jsx)(d,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>t.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,E.jsx)(g,{children:`Restore purchases`})})]}),o&&(0,E.jsx)(T,{$error:o.error,children:o.text})]})},ue=y.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,de=y(w)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,fe=y.div`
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
`,pe=y.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,me=y.li`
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
`,he=y.svg`
  display: block;
  height: 64px;
  width: 100%;
`,j=y.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,ge=y.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,M=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},N=y.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,P=y.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,F=({label:e,danger:t=!1,children:n})=>(0,E.jsxs)(`div`,{children:[(0,E.jsx)(N,{$danger:t,children:e}),(0,E.jsx)(P,{children:n})]}),I=y.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,L=m`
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
`,R=y.button`
  ${L}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,z=y.div`
  ${L}
`,B=y.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,V=y.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,H=y.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,U=y.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,W=y.div`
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
`,G=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,S.useState)(!1);return i?(0,E.jsx)(I,{children:(0,E.jsxs)(z,{$danger:r,children:[(0,E.jsx)(B,{"aria-hidden":`true`,children:e}),(0,E.jsx)(V,{children:t}),i]})}):(0,E.jsxs)(I,{children:[(0,E.jsxs)(R,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,E.jsx)(B,{"aria-hidden":`true`,children:e}),(0,E.jsx)(V,{children:t}),n!=null&&n!==``&&(0,E.jsx)(H,{children:n}),(0,E.jsx)(U,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,E.jsx)(W,{children:o})]})},K=({game:n,onReset:a,onResetByteFoundry:s,onRestartPurge:l,onSandboxOpened:u,onGuideReplay:p,onResetGuides:m,replayableGuides:y=[],layoutMode:x=`auto`,onLayoutModeChange:D,themePreference:O=`system`,onThemePreferenceChange:k})=>{let A=re(n.state),N=!!n.devModeActive,P=!!n.sandboxActive,I=n.supporterUnlocked,L=!N&&!P,[R,z]=(0,S.useState)(``),[B,V]=(0,S.useState)(null),[H,U]=(0,S.useState)(!1),[W,K]=(0,S.useState)(!1),_e=n.state.era?.count??0,q=n.state.eons?.balance??0,J=f(n.state),Y=te(n.state),ve=n.state.purge?.points??0,X=e=>e===1?`Kernel`:`Kernels`,ye=v(n.state,{kind:`rebootReached`}),be=v(n.state,{kind:`googolReached`}),xe=v(n.state,{kind:`storageUnlocked`}),Se=n.state.prestigeMuseum??{history:[],pinnedIds:[]},Z=new Set(Se.pinnedIds??[]),Q=Se.history??[],Ce=Q.filter(e=>Z.has(e.id)),$=I?Q:Q.slice(0,1),we=e=>{e.preventDefault();let t=n.redeemUnlockCode(R);t.ok?(z(``),V({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):V({error:!0,text:`That code is not valid.`})},Te=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&n.renameSaveSlot(e.id,t)},Ee=e=>{N||A&&e.isActive||window.confirm(i(e))&&n.clearSlot(e.id)},De=()=>{A||N||window.confirm(r())&&n.eraseAllSaveProgress()},Oe=()=>{f(n.state)&&(n.actions.eraAscend(),K(!1))},ke=!!e().iapAvailable,Ae=M(n.opsSamples??[],`money`),je=M(n.opsSamples??[],`prestigePoints`);return(0,E.jsxs)(ue,{children:[(0,E.jsx)(ne,{title:`Settings`}),(0,E.jsxs)(F,{label:`Game`,children:[!P&&!N&&(0,E.jsx)(G,{icon:`🧪`,label:`Sandbox`,children:(0,E.jsx)(ce,{changeSandbox:n.changeSandbox,onOpened:u,slotId:n.savesMeta?.activeSlotId??`0`},n.savesMeta?.activeSlotId)}),N&&(0,E.jsx)(G,{icon:`💛`,label:`Test Supporter`,value:I?`Unlocked`:null,children:(0,E.jsxs)(C,{"aria-label":`test supporter section`,children:[(0,E.jsx)(`h2`,{children:`Test Supporter`}),I?(0,E.jsx)(T,{children:`Unlocked for the Dev Mode save.`}):(0,E.jsx)(d,{"aria-label":`dummy supporter checkout`,onClick:()=>U(!n.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,E.jsx)(g,{children:`Dummy checkout (free)`})}),H&&(0,E.jsx)(T,{$error:!0,role:`alert`,children:`Couldn’t save the test unlock. Try again.`})]})}),L&&(0,E.jsx)(G,{icon:`💛`,label:`Supporter`,value:I?`Unlocked`:`Free`,children:(0,E.jsxs)(C,{"aria-label":`supporter pack section`,children:[(0,E.jsx)(`h2`,{children:`Supporter pack`}),(0,E.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),I?(0,E.jsxs)(T,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(j,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,E.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,E.jsxs)(ie,{onSubmit:we,children:[(0,E.jsx)(ae,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>z(e.target.value),placeholder:`Enter unlock code`,value:R}),(0,E.jsx)(d,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,E.jsx)(g,{children:`Redeem code`})})]})]}),B&&(0,E.jsx)(T,{$error:B.error,children:B.text})]})}),!P&&(0,E.jsx)(G,{icon:`💾`,label:`Save slots`,value:n.saveSlots?.find(e=>e.isActive)?.name,children:(0,E.jsxs)(C,{"aria-label":`save slots section`,children:[(0,E.jsx)(`h2`,{children:`Save slots`}),(0,E.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),N&&(0,E.jsx)(j,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a real save. Disable Dev Mode first.`}),(n.saveSlots??[]).map(e=>(0,E.jsxs)(de,{$active:e.isActive,children:[(0,E.jsxs)(fe,{children:[(0,E.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,E.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:L?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,E.jsxs)(w,{children:[!e.isActive&&(0,E.jsx)(d,{"aria-label":`switch to ${e.name}`,disabled:N,onClick:()=>n.switchSaveSlot(e.id),title:N?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,E.jsx)(g,{children:`Play`})}),(0,E.jsx)(d,{"aria-label":`rename ${e.name}`,onClick:()=>Te(e),type:`button`,variant:`neutral`,children:(0,E.jsx)(g,{children:`Rename`})}),(0,E.jsx)(d,{"aria-label":`clear ${e.name}`,disabled:N||A&&e.isActive,onClick:()=>Ee(e),title:N?`Disable Dev Mode first`:A&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(g,{children:`Clear…`})})]})]},e.id))]})}),ye&&(0,E.jsx)(G,{icon:`⏻`,label:`Reboot`,value:`${q} ${X(q)}`,children:(0,E.jsxs)(C,{"aria-label":`reboot section`,children:[(0,E.jsx)(`h2`,{children:`Reboot`}),(0,E.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,E.jsxs)(w,{children:[(0,E.jsx)(`span`,{children:`Reboots`}),(0,E.jsx)(`strong`,{children:_e})]}),(0,E.jsxs)(w,{children:[(0,E.jsx)(`span`,{children:`Kernels`}),(0,E.jsxs)(`strong`,{children:[q,` `,X(q)]})]}),(0,E.jsx)(`p`,{children:J?`Ready — next Reboot awards ${Y} ${X(Y)}.`:`Requires 1 Googol PP unspent (you have ${ee(ve)} PP).`}),(0,E.jsx)(d,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>K(!0),type:`button`,variant:`prestige`,children:(0,E.jsx)(g,{children:`⏻ Reboot…`})})]})}),be&&(0,E.jsx)(G,{icon:`📜`,label:`System log`,value:I?`${Q.length}`:`🔒`,children:(0,E.jsxs)(C,{"aria-label":`system log section`,children:[(0,E.jsx)(`h2`,{children:`System log`}),I?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ce.length>0&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(j,{children:`Pinned`}),(0,E.jsx)(pe,{"aria-label":`pinned purge entries`,children:Ce.map(e=>(0,E.jsxs)(me,{children:[(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,E.jsx)(`div`,{children:(0,E.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,_(e.moneyBits)]})})]}),(0,E.jsx)(d,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>n.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(g,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,E.jsx)(j,{children:`Recent history`}),$.length===0?(0,E.jsx)(j,{children:`No purges recorded yet.`}):(0,E.jsx)(pe,{"aria-label":`system log history`,children:$.map(e=>(0,E.jsxs)(me,{children:[(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,E.jsx)(`div`,{children:(0,E.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,h(e.moneyBits)]})})]}),Z.has(e.id)?(0,E.jsx)(d,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>n.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(g,{children:`Unpin`})}):(0,E.jsx)(d,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Z.size>=10,onClick:()=>n.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,E.jsx)(g,{children:`Pin`})})]},e.id))})]}):(0,E.jsxs)(j,{children:[`History still records in the background.`,L&&` Unlock Supporter to browse past purges and pin up to 10.`,Q.length>0&&` Latest: Purge #${Q[0].purgeNumber} (+${Q[0].pointsAwarded} PP).`]})]})}),xe&&(0,E.jsx)(G,{icon:`📈`,label:`Task Manager`,onOpen:()=>n.actions.recordEasterEgg?.(`taskManagerOpened`),value:I?null:`🔒`,children:(0,E.jsxs)(C,{"aria-label":`task manager section`,children:[(0,E.jsx)(`h2`,{children:`Task Manager`}),I?(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,_(n.state.resources?.base??0),` · PP: `,n.state.purge?.points??0]}),(0,E.jsx)(j,{children:`Bits`}),(0,E.jsx)(he,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,E.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,E.jsx)(j,{children:`Purge Points`}),(0,E.jsx)(he,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,E.jsx)(`path`,{d:je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,E.jsx)(j,{children:L?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,E.jsxs)(F,{label:`Data`,children:[!1,!P&&(0,E.jsx)(G,{icon:`🗄`,label:`Backup / Restore`,children:(0,E.jsx)(oe,{game:n})}),ke&&(0,E.jsx)(G,{icon:`🛒`,label:`Store`,children:(0,E.jsx)(le,{})}),(0,E.jsx)(G,{icon:`ℹ`,label:`About`,children:(0,E.jsxs)(C,{"aria-label":`about section`,children:[(0,E.jsx)(`h2`,{children:`About`}),(0,E.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,E.jsx)(G,{icon:`⚖`,label:`Legal`,children:(0,E.jsx)(se,{onTermsSkimmed:()=>n.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,E.jsxs)(F,{label:`Display`,children:[(0,E.jsx)(G,{icon:`🎨`,inline:(0,E.jsx)(ge,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,E.jsx)(d,{"aria-label":`use ${e} theme`,"aria-pressed":O===e,onClick:()=>k?.(e),type:`button`,variant:O===e?`primary`:`neutral`,children:(0,E.jsx)(g,{children:t})},e))}),label:`Theme`}),D&&(0,E.jsx)(G,{icon:`◫`,label:`Layout`,inline:(0,E.jsx)(ge,{role:`group`,"aria-label":`layout preference`,children:c.map(e=>(0,E.jsx)(d,{"aria-label":`use ${e} layout`,"aria-pressed":x===e,onClick:()=>D(e),type:`button`,variant:x===e?`primary`:`neutral`,children:(0,E.jsx)(g,{children:e[0].toUpperCase()+e.slice(1)})},e))})}),p&&(0,E.jsx)(G,{icon:`📖`,label:`Guides`,children:(0,E.jsxs)(C,{"aria-label":`Guide controls`,children:[(0,E.jsxs)(w,{children:[(0,E.jsx)(`span`,{children:`Skip all guides`}),(0,E.jsx)(o,{"aria-label":`Skip all guides`,$on:!!n.state.guides?.skipAll,"aria-pressed":!!n.state.guides?.skipAll,onClick:()=>n.actions.setSkipAllGuides(!n.state.guides?.skipAll)})]}),y.map(e=>(0,E.jsxs)(w,{children:[(0,E.jsx)(`span`,{children:e.steps[0].title}),(0,E.jsx)(d,{"aria-label":`Replay ${e.steps[0].title} guide`,onClick:()=>p(e.id),type:`button`,variant:`ghost`,children:`▶ Replay`})]},e.id)),(0,E.jsx)(d,{onClick:m,type:`button`,variant:`neutral`,children:`Reset guides`})]})})]}),(0,E.jsx)(F,{danger:!0,label:`Danger zone`,children:(0,E.jsx)(G,{danger:!0,icon:`⚠`,label:P?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,E.jsxs)(C,{"aria-label":`danger zone`,children:[(0,E.jsx)(`h2`,{children:`Danger zone`}),(0,E.jsx)(`p`,{children:P?`Reset Sandbox progress and start from the Byte Foundry.`:(0,E.jsxs)(E.Fragment,{children:[`Erase the `,(0,E.jsx)(`strong`,{children:`active`}),` save (“`,n.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,E.jsxs)(d,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:A,onClick:a,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,E.jsxs)(g,{children:[`↺ `,P?`Reset Sandbox…`:`Reset active save…`]}),(0,E.jsx)(b,{id:`settings-reset-description`,children:P?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),n.state.intro?.mainGameUnlocked&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,E.jsx)(d,{"aria-label":`Restart current Purge`,disabled:A,onClick:l,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(g,{children:`↺ Restart current Purge…`})})]}),(0,E.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,E.jsxs)(d,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:A,onClick:s,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,E.jsx)(g,{children:`↺ Reformat Byte Foundry…`}),(0,E.jsx)(b,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),!P&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,E.jsx)(d,{"aria-label":`Erase all save progress`,disabled:A||N,onClick:De,title:N?`Disable Dev Mode first`:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,E.jsx)(g,{children:`Erase all save progress…`})})]})]})})}),(0,E.jsxs)(t,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>K(!1),onConfirm:Oe,open:W,title:`Reboot?`,children:[(0,E.jsxs)(`p`,{children:[`Awards `,Y,` `,X(Y),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,E.jsxs)(`p`,{children:[(0,E.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{K as default};