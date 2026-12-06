import{A as e,O as t,a as n,i as r,k as i,l as a,n as o,p as s,u as c}from"./index-BV5bm4IG.js";import{i as l,t as u}from"./react-sySUN5R7.js";import{$s as d,Hn as f,Qs as p,Uo as m,Vo as h,Wo as g,cc as _,ea as v,ic as y,ma as ee,n as te,nc as b,sc as x,ui as S}from"./PageHeader-C-TmBFH-.js";import{t as C}from"./StatCard-B2VD9aVy.js";var w=l(u(),1),T=_(C)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,E=_.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ne=_.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,re=_.input`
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
`,D=_.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,O=y(),k=_.textarea`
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
`,A={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},ie=({game:e})=>{let[t,n]=(0,w.useState)(``),[r,i]=(0,w.useState)(null),a=(0,w.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:A[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,O.jsxs)(T,{"aria-label":`manual save section`,children:[(0,O.jsx)(`h2`,{children:`Backup / Restore`}),(0,O.jsx)(k,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,O.jsxs)(E,{children:[(0,O.jsx)(p,{onClick:o,type:`button`,children:(0,O.jsx)(d,{children:`Copy save`})}),(0,O.jsx)(p,{onClick:s,type:`button`,children:(0,O.jsx)(d,{children:`Download file`})}),(0,O.jsx)(p,{onClick:()=>a.current?.click(),type:`button`,children:(0,O.jsx)(d,{children:`Choose file…`})}),(0,O.jsx)(p,{onClick:()=>c(t),type:`button`,children:(0,O.jsx)(d,{children:`Import`})}),(0,O.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,O.jsx)(D,{$error:r.error,children:r.text})]})},j=_.div`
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
`,ae=({onTermsSkimmed:t})=>{let n=(0,w.useRef)(null),r=(0,w.useRef)(!1),a=(0,w.useRef)(t);return a.current=t,(0,w.useEffect)(()=>{let e=()=>{n.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-n.current<=3e3&&a.current?.(),n.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,O.jsxs)(T,{"aria-label":`legal section`,children:[(0,O.jsx)(`h2`,{children:`Legal`}),(0,O.jsxs)(j,{children:[(0,O.jsx)(`a`,{href:i,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,O.jsx)(`a`,{href:e,onClick:()=>{n.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},oe=({changeSandbox:e,onOpened:t,slotId:n})=>{let[r,i]=(0,w.useState)(!1),[a,c]=(0,w.useState)(!0),[l,u]=(0,w.useState)(!1),[f,m]=(0,w.useState)(!1),[h,g]=(0,w.useState)(``),[_,v]=(0,w.useState)(!1);(0,w.useEffect)(()=>{let e=!0;return Promise.all([o(n),{sandbox:!0}]).then(([t,n])=>{e&&(i(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&g(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n]);let y=async n=>{v(!1),m(!0),g(``);let r=await e(n);m(!1),r.ok?t?.():r.reason===`sandbox_exists`?i(!0):g(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,O.jsxs)(T,{"aria-label":`sandbox section`,children:[(0,O.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&a&&(0,O.jsxs)(E,{children:[r&&(0,O.jsx)(p,{disabled:f,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,O.jsx)(d,{children:`Resume Sandbox`})}),(0,O.jsx)(p,{disabled:f,onClick:()=>r?v(!0):y(`fork`),type:`button`,variant:r?`neutral`:`primary`,children:(0,O.jsx)(d,{children:r?`Replace Sandbox…`:`Fork current save`})})]}),l&&!1,h&&(0,O.jsx)(D,{$error:!0,role:`status`,children:h}),(0,O.jsx)(s,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>v(!1),onConfirm:()=>y(`replace`),open:_,title:`Replace Sandbox?`,children:(0,O.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},M={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},se=({service:e=t()})=>{let[n,r]=(0,w.useState)({removeAds:!1}),[i,a]=(0,w.useState)(!1),[o,s]=(0,w.useState)(null);if((0,w.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,O.jsxs)(T,{"aria-label":`store section`,children:[(0,O.jsx)(`h2`,{children:`Store`}),(0,O.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,O.jsxs)(E,{children:[(0,O.jsx)(p,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),M.removeAds),type:`button`,variant:`primary`,children:(0,O.jsx)(d,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,O.jsx)(p,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),M.supportTip),type:`button`,variant:`neutral`,children:(0,O.jsx)(d,{children:`Leave a tip`})}),(0,O.jsx)(p,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,O.jsx)(d,{children:`Restore purchases`})})]}),o&&(0,O.jsx)(D,{$error:o.error,children:o.text})]})},ce=_.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,le=_(E)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,ue=_.div`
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
`,de=_.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,fe=_.li`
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
`,pe=_.svg`
  display: block;
  height: 64px;
  width: 100%;
`,N=_.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,P=_.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,me=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},F=_.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,I=_.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,L=({label:e,danger:t=!1,children:n})=>(0,O.jsxs)(`div`,{children:[(0,O.jsx)(F,{$danger:t,children:e}),(0,O.jsx)(I,{children:n})]}),R=_.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,z=x`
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
`,B=_.button`
  ${z}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,V=_.div`
  ${z}
`,H=_.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,U=_.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,W=_.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,he=_.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,ge=_.div`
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
`,G=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,w.useState)(!1);return i?(0,O.jsx)(R,{children:(0,O.jsxs)(V,{$danger:r,children:[(0,O.jsx)(H,{"aria-hidden":`true`,children:e}),(0,O.jsx)(U,{children:t}),i]})}):(0,O.jsxs)(R,{children:[(0,O.jsxs)(B,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,O.jsx)(H,{"aria-hidden":`true`,children:e}),(0,O.jsx)(U,{children:t}),n!=null&&n!==``&&(0,O.jsx)(W,{children:n}),(0,O.jsx)(he,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,O.jsx)(ge,{children:o})]})},K=({game:e,onReset:i,onResetByteFoundry:o,onRestartPurge:l,onSandboxOpened:u,onGuideReplay:_,onResetGuides:y,replayableGuides:x=[],layoutMode:C=`auto`,onLayoutModeChange:k,themePreference:A=`system`,onThemePreferenceChange:j})=>{let M=ee(e.state),F=!!e.devModeActive,I=!!e.sandboxActive,R=e.supporterUnlocked,z=!F&&!I,[B,V]=(0,w.useState)(``),[H,U]=(0,w.useState)(null),[W,he]=(0,w.useState)(!1),[ge,K]=(0,w.useState)(!1),_e=e.state.era?.count??0,q=e.state.eons?.balance??0,J=v(e.state),Y=f(e.state),ve=e.state.purge?.points??0,X=e=>e===1?`Kernel`:`Kernels`,ye=S(e.state,{kind:`rebootReached`}),be=S(e.state,{kind:`googolReached`}),xe=S(e.state,{kind:`storageUnlocked`}),Se=e.state.prestigeMuseum??{history:[],pinnedIds:[]},Z=new Set(Se.pinnedIds??[]),Q=Se.history??[],Ce=Q.filter(e=>Z.has(e.id)),$=R?Q:Q.slice(0,1),we=t=>{t.preventDefault();let n=e.redeemUnlockCode(B);n.ok?(V(``),U({error:!1,text:n.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):U({error:!0,text:`That code is not valid.`})},Te=t=>{let n=window.prompt(`Rename save slot`,t.name);n!=null&&e.renameSaveSlot(t.id,n)},Ee=t=>{F||M&&t.isActive||window.confirm(r(t))&&e.clearSlot(t.id)},De=()=>{M||F||window.confirm(n())&&e.eraseAllSaveProgress()},Oe=()=>{v(e.state)&&(e.actions.eraAscend(),K(!1))},ke=!!t().iapAvailable,Ae=me(e.opsSamples??[],`money`),je=me(e.opsSamples??[],`prestigePoints`);return(0,O.jsxs)(ce,{children:[(0,O.jsx)(te,{title:`Settings`}),(0,O.jsxs)(L,{label:`Game`,children:[!I&&!F&&(0,O.jsx)(G,{icon:`🧪`,label:`Sandbox`,children:(0,O.jsx)(oe,{changeSandbox:e.changeSandbox,onOpened:u,slotId:e.savesMeta?.activeSlotId??`0`},e.savesMeta?.activeSlotId)}),F&&(0,O.jsx)(G,{icon:`💛`,label:`Test Supporter`,value:R?`Unlocked`:null,children:(0,O.jsxs)(T,{"aria-label":`test supporter section`,children:[(0,O.jsx)(`h2`,{children:`Test Supporter`}),R?(0,O.jsx)(D,{children:`Unlocked for the Dev Mode save.`}):(0,O.jsx)(p,{"aria-label":`dummy supporter checkout`,onClick:()=>he(!e.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,O.jsx)(d,{children:`Dummy checkout (free)`})}),W&&(0,O.jsx)(D,{$error:!0,role:`alert`,children:`Couldn’t save the test unlock. Try again.`})]})}),z&&(0,O.jsx)(G,{icon:`💛`,label:`Supporter`,value:R?`Unlocked`:`Free`,children:(0,O.jsxs)(T,{"aria-label":`supporter pack section`,children:[(0,O.jsx)(`h2`,{children:`Supporter pack`}),(0,O.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),R?(0,O.jsxs)(D,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(N,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,O.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,O.jsxs)(ne,{onSubmit:we,children:[(0,O.jsx)(re,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>V(e.target.value),placeholder:`Enter unlock code`,value:B}),(0,O.jsx)(p,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,O.jsx)(d,{children:`Redeem code`})})]})]}),H&&(0,O.jsx)(D,{$error:H.error,children:H.text})]})}),!I&&(0,O.jsx)(G,{icon:`💾`,label:`Save slots`,value:e.saveSlots?.find(e=>e.isActive)?.name,children:(0,O.jsxs)(T,{"aria-label":`save slots section`,children:[(0,O.jsx)(`h2`,{children:`Save slots`}),(0,O.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),F&&(0,O.jsx)(N,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a real save. Disable Dev Mode first.`}),(e.saveSlots??[]).map(t=>(0,O.jsxs)(le,{$active:t.isActive,children:[(0,O.jsxs)(ue,{children:[(0,O.jsxs)(`strong`,{children:[t.name,t.isActive?` · active`:``]}),(0,O.jsx)(`span`,{children:t.unlocked?t.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:z?`Locked — unlock Supporter pack`:`Locked`})]}),t.unlocked&&(0,O.jsxs)(E,{children:[!t.isActive&&(0,O.jsx)(p,{"aria-label":`switch to ${t.name}`,disabled:F,onClick:()=>e.switchSaveSlot(t.id),title:F?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,O.jsx)(d,{children:`Play`})}),(0,O.jsx)(p,{"aria-label":`rename ${t.name}`,onClick:()=>Te(t),type:`button`,variant:`neutral`,children:(0,O.jsx)(d,{children:`Rename`})}),(0,O.jsx)(p,{"aria-label":`clear ${t.name}`,disabled:F||M&&t.isActive,onClick:()=>Ee(t),title:F?`Disable Dev Mode first`:M&&t.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(d,{children:`Clear…`})})]})]},t.id))]})}),ye&&(0,O.jsx)(G,{icon:`⏻`,label:`Reboot`,value:`${q} ${X(q)}`,children:(0,O.jsxs)(T,{"aria-label":`reboot section`,children:[(0,O.jsx)(`h2`,{children:`Reboot`}),(0,O.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Reboots`}),(0,O.jsx)(`strong`,{children:_e})]}),(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Kernels`}),(0,O.jsxs)(`strong`,{children:[q,` `,X(q)]})]}),(0,O.jsx)(`p`,{children:J?`Ready — next Reboot awards ${Y} ${X(Y)}.`:`Requires 1 Googol PP unspent (you have ${h(ve)} PP).`}),(0,O.jsx)(p,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>K(!0),type:`button`,variant:`prestige`,children:(0,O.jsx)(d,{children:`⏻ Reboot…`})})]})}),be&&(0,O.jsx)(G,{icon:`📜`,label:`System log`,value:R?`${Q.length}`:`🔒`,children:(0,O.jsxs)(T,{"aria-label":`system log section`,children:[(0,O.jsx)(`h2`,{children:`System log`}),R?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ce.length>0&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(N,{children:`Pinned`}),(0,O.jsx)(de,{"aria-label":`pinned purge entries`,children:Ce.map(t=>(0,O.jsxs)(fe,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,t.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,t.pointsAwarded,` PP · `,g(t.moneyBits)]})})]}),(0,O.jsx)(p,{"aria-label":`unpin purge ${t.purgeNumber}`,onClick:()=>e.actions.unpinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(d,{children:`Unpin`})})]},`pin-${t.id}`))})]}),(0,O.jsx)(N,{children:`Recent history`}),$.length===0?(0,O.jsx)(N,{children:`No purges recorded yet.`}):(0,O.jsx)(de,{"aria-label":`system log history`,children:$.map(t=>(0,O.jsxs)(fe,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,t.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,t.pointsAwarded,` PP · `,m(t.moneyBits)]})})]}),Z.has(t.id)?(0,O.jsx)(p,{"aria-label":`unpin purge ${t.purgeNumber}`,onClick:()=>e.actions.unpinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(d,{children:`Unpin`})}):(0,O.jsx)(p,{"aria-label":`pin purge ${t.purgeNumber}`,disabled:Z.size>=10,onClick:()=>e.actions.pinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(d,{children:`Pin`})})]},t.id))})]}):(0,O.jsxs)(N,{children:[`History still records in the background.`,z&&` Unlock Supporter to browse past purges and pin up to 10.`,Q.length>0&&` Latest: Purge #${Q[0].purgeNumber} (+${Q[0].pointsAwarded} PP).`]})]})}),xe&&(0,O.jsx)(G,{icon:`📈`,label:`Task Manager`,onOpen:()=>e.actions.recordEasterEgg?.(`taskManagerOpened`),value:R?null:`🔒`,children:(0,O.jsxs)(T,{"aria-label":`task manager section`,children:[(0,O.jsx)(`h2`,{children:`Task Manager`}),R?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,g(e.state.resources?.base??0),` · PP: `,e.state.purge?.points??0]}),(0,O.jsx)(N,{children:`Bits`}),(0,O.jsx)(pe,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,O.jsx)(N,{children:`Purge Points`}),(0,O.jsx)(pe,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,O.jsx)(N,{children:z?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,O.jsxs)(L,{label:`Data`,children:[!1,!I&&(0,O.jsx)(G,{icon:`🗄`,label:`Backup / Restore`,children:(0,O.jsx)(ie,{game:e})}),ke&&(0,O.jsx)(G,{icon:`🛒`,label:`Store`,children:(0,O.jsx)(se,{})}),(0,O.jsx)(G,{icon:`ℹ`,label:`About`,children:(0,O.jsxs)(T,{"aria-label":`about section`,children:[(0,O.jsx)(`h2`,{children:`About`}),(0,O.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,O.jsx)(G,{icon:`⚖`,label:`Legal`,children:(0,O.jsx)(ae,{onTermsSkimmed:()=>e.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,O.jsxs)(L,{label:`Display`,children:[(0,O.jsx)(G,{icon:`🎨`,inline:(0,O.jsx)(P,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,O.jsx)(p,{"aria-label":`use ${e} theme`,"aria-pressed":A===e,onClick:()=>j?.(e),type:`button`,variant:A===e?`primary`:`neutral`,children:(0,O.jsx)(d,{children:t})},e))}),label:`Theme`}),k&&(0,O.jsx)(G,{icon:`◫`,label:`Layout`,inline:(0,O.jsx)(P,{role:`group`,"aria-label":`layout preference`,children:c.map(e=>(0,O.jsx)(p,{"aria-label":`use ${e} layout`,"aria-pressed":C===e,onClick:()=>k(e),type:`button`,variant:C===e?`primary`:`neutral`,children:(0,O.jsx)(d,{children:e[0].toUpperCase()+e.slice(1)})},e))})}),_&&(0,O.jsx)(G,{icon:`📖`,label:`Guides`,children:(0,O.jsxs)(T,{"aria-label":`Guide controls`,children:[(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Skip all guides`}),(0,O.jsx)(a,{"aria-label":`Skip all guides`,$on:!!e.state.guides?.skipAll,"aria-pressed":!!e.state.guides?.skipAll,onClick:()=>e.actions.setSkipAllGuides(!e.state.guides?.skipAll)})]}),x.map(e=>(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:e.steps[0].title}),(0,O.jsx)(p,{"aria-label":`Replay ${e.steps[0].title} guide`,onClick:()=>_(e.id),type:`button`,variant:`ghost`,children:`▶ Replay`})]},e.id)),(0,O.jsx)(p,{onClick:y,type:`button`,variant:`neutral`,children:`Reset guides`})]})})]}),(0,O.jsx)(L,{danger:!0,label:`Danger zone`,children:(0,O.jsx)(G,{danger:!0,icon:`⚠`,label:I?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,O.jsxs)(T,{"aria-label":`danger zone`,children:[(0,O.jsx)(`h2`,{children:`Danger zone`}),(0,O.jsx)(`p`,{children:I?`Reset Sandbox progress and start from the Byte Foundry.`:(0,O.jsxs)(O.Fragment,{children:[`Erase the `,(0,O.jsx)(`strong`,{children:`active`}),` save (“`,e.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,O.jsxs)(p,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:M,onClick:i,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,O.jsxs)(d,{children:[`↺ `,I?`Reset Sandbox…`:`Reset active save…`]}),(0,O.jsx)(b,{id:`settings-reset-description`,children:I?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),e.state.intro?.mainGameUnlocked&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,O.jsx)(p,{"aria-label":`Restart current Purge`,disabled:M,onClick:l,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(d,{children:`↺ Restart current Purge…`})})]}),(0,O.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,O.jsxs)(p,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:M,onClick:o,title:M?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,O.jsx)(d,{children:`↺ Reformat Byte Foundry…`}),(0,O.jsx)(b,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),!I&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,O.jsx)(p,{"aria-label":`Erase all save progress`,disabled:M||F,onClick:De,title:F?`Disable Dev Mode first`:M?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(d,{children:`Erase all save progress…`})})]})]})})}),(0,O.jsxs)(s,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>K(!1),onConfirm:Oe,open:ge,title:`Reboot?`,children:[(0,O.jsxs)(`p`,{children:[`Awards `,Y,` `,X(Y),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{K as default};