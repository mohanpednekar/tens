import{a as e,d as t,i as n,l as r,o as i,r as a,s as o,t as s,u as c}from"./index-WALz8XgA.js";import{$i as l,Gn as u,Ns as d,a as f,bt as p,fa as m,ht as h,js as g,n as _,o as v,t as y,ui as b,ut as ee}from"./StatCard-BYtlV3bp.js";var x=d(g(),1),S=`https://mohanpednekar.github.io/tens/`,C=`${S}privacy.html`,w=`${S}terms.html`,T=v(y)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,E=v.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,te=v.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ne=v.input`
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
`,D=v.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,O=_(),k=v.textarea`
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
`,A={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},re=({game:e})=>{let[t,n]=(0,x.useState)(``),[i,a]=(0,x.useState)(null),o=(0,x.useRef)(null),s=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),a({text:`Save copied to clipboard (also shown below).`})}catch{a({text:`Save shown below — copy it manually.`})}}},l=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},u=t=>{if(!t.trim())return a({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);a(r.ok?{text:`Save imported.`}:{error:!0,text:A[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,O.jsxs)(T,{"aria-label":`manual save section`,children:[(0,O.jsx)(`h2`,{children:`Backup / Restore`}),(0,O.jsx)(k,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,O.jsxs)(E,{children:[(0,O.jsx)(r,{onClick:s,type:`button`,children:(0,O.jsx)(c,{children:`Copy save`})}),(0,O.jsx)(r,{onClick:l,type:`button`,children:(0,O.jsx)(c,{children:`Download file`})}),(0,O.jsx)(r,{onClick:()=>o.current?.click(),type:`button`,children:(0,O.jsx)(c,{children:`Choose file…`})}),(0,O.jsx)(r,{onClick:()=>u(t),type:`button`,children:(0,O.jsx)(c,{children:`Import`})}),(0,O.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:o,type:`file`})]}),i&&(0,O.jsx)(D,{$error:i.error,children:i.text})]})},j=v.div`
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
`,ie=()=>(0,O.jsxs)(T,{"aria-label":`legal section`,children:[(0,O.jsx)(`h2`,{children:`Legal`}),(0,O.jsxs)(j,{children:[(0,O.jsx)(`a`,{href:C,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,O.jsx)(`a`,{href:w,rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]}),ae=({changeSandbox:e,onOpened:t,slotId:n})=>{let[a,o]=(0,x.useState)(!1),[l,u]=(0,x.useState)(!0),[d,f]=(0,x.useState)(!1),[p,m]=(0,x.useState)(!1),[h,g]=(0,x.useState)(``),[_,v]=(0,x.useState)(!1);(0,x.useEffect)(()=>{let e=!0;return Promise.all([s(n),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),u(!!n.sandbox),f(!0))}).catch(()=>{e&&g(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n]);let y=async n=>{v(!1),m(!0),g(``);let r=await e(n);m(!1),r.ok?t?.():r.reason===`sandbox_exists`?o(!0):g(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,O.jsxs)(T,{"aria-label":`sandbox section`,children:[(0,O.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),d&&l&&(0,O.jsxs)(E,{children:[a&&(0,O.jsx)(r,{disabled:p,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,O.jsx)(c,{children:`Resume Sandbox`})}),(0,O.jsx)(r,{disabled:p,onClick:()=>a?v(!0):y(`fork`),type:`button`,variant:a?`neutral`:`primary`,children:(0,O.jsx)(c,{children:a?`Replace Sandbox…`:`Fork current save`})})]}),d&&!1,h&&(0,O.jsx)(D,{$error:!0,role:`status`,children:h}),(0,O.jsx)(i,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>v(!1),onConfirm:()=>y(`replace`),open:_,title:`Replace Sandbox?`,children:(0,O.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},M={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},oe=({service:t=e()})=>{let[n,i]=(0,x.useState)({removeAds:!1}),[a,o]=(0,x.useState)(!1),[s,l]=(0,x.useState)(null);if((0,x.useEffect)(()=>{if(!t.iapAvailable)return;let e=!0;return t.getEntitlements().then(t=>{e&&i(t)}),()=>{e=!1}},[t]),!t.iapAvailable)return null;let u=async(e,t)=>{o(!0),l(null);let n=await e();o(!1),n.entitlements&&i(n.entitlements),n.ok?l({error:!1,text:t}):n.cancelled||l({error:!0,text:`The store could not complete that. Please try again.`})};return(0,O.jsxs)(T,{"aria-label":`store section`,children:[(0,O.jsx)(`h2`,{children:`Store`}),(0,O.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,O.jsxs)(E,{children:[(0,O.jsx)(r,{"aria-label":`buy remove ads`,disabled:a||n.removeAds,onClick:()=>u(()=>t.purchase(`removeAds`),M.removeAds),type:`button`,variant:`primary`,children:(0,O.jsx)(c,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,O.jsx)(r,{"aria-label":`buy support tip`,disabled:a,onClick:()=>u(()=>t.purchase(`supportTip`),M.supportTip),type:`button`,variant:`neutral`,children:(0,O.jsx)(c,{children:`Leave a tip`})}),(0,O.jsx)(r,{"aria-label":`restore purchases`,disabled:a,onClick:()=>u(()=>t.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,O.jsx)(c,{children:`Restore purchases`})})]}),s&&(0,O.jsx)(D,{$error:s.error,children:s.text})]})},se=v.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,ce=v.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0 0 0.25rem;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
    font-weight: 700;
  }
`,le=v(E)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,ue=v.div`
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
`,N=v.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,P=v.li`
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
`,de=v.svg`
  display: block;
  height: 64px;
  width: 100%;
`,F=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,fe=v.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,I=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},L=v.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,R=v.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,z=({label:e,danger:t=!1,children:n})=>(0,O.jsxs)(`div`,{children:[(0,O.jsx)(L,{$danger:t,children:e}),(0,O.jsx)(R,{children:n})]}),B=v.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,V=f`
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
`,H=v.button`
  ${V}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,U=v.div`
  ${V}
`,W=v.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,G=v.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,K=v.span`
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
`,Y=({icon:e,label:t,value:n,danger:r=!1,inline:i,children:a})=>{let[o,s]=(0,x.useState)(!1);return i?(0,O.jsx)(B,{children:(0,O.jsxs)(U,{$danger:r,children:[(0,O.jsx)(W,{"aria-hidden":`true`,children:e}),(0,O.jsx)(G,{children:t}),i]})}):(0,O.jsxs)(B,{children:[(0,O.jsxs)(H,{$danger:r,"aria-expanded":o,"aria-label":`${t} settings`,onClick:()=>s(e=>!e),type:`button`,children:[(0,O.jsx)(W,{"aria-hidden":`true`,children:e}),(0,O.jsx)(G,{children:t}),n!=null&&n!==``&&(0,O.jsx)(K,{children:n}),(0,O.jsx)(q,{$open:o,"aria-hidden":`true`,children:`›`})]}),o&&(0,O.jsx)(J,{children:a})]})},X=({game:s,onReset:d,onResetByteFoundry:f,onRestartPurge:g,onSandboxOpened:_,layoutMode:v=`auto`,onLayoutModeChange:y,themePreference:S=`system`,onThemePreferenceChange:C})=>{let w=m(s.state),k=!!s.devModeActive,A=!!s.sandboxActive,j=s.supporterUnlocked,M=!k&&!A,[L,R]=(0,x.useState)(``),[B,V]=(0,x.useState)(null),[H,U]=(0,x.useState)(!1),[W,G]=(0,x.useState)(!1),K=s.state.era?.count??0,q=s.state.eons?.balance??0,J=l(s.state),X=u(s.state),pe=s.state.purge?.points??0,Z=e=>e===1?`Kernel`:`Kernels`,me=b(s.state,{kind:`rebootReached`}),he=b(s.state,{kind:`googolReached`}),ge=b(s.state,{kind:`storageUnlocked`}),_e=s.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(_e.pinnedIds??[]),$=_e.history??[],ve=$.filter(e=>Q.has(e.id)),ye=j?$:$.slice(0,1),be=e=>{e.preventDefault();let t=s.redeemUnlockCode(L);t.ok?(R(``),V({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):V({error:!0,text:`That code is not valid.`})},xe=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&s.renameSaveSlot(e.id,t)},Se=e=>{k||w&&e.isActive||window.confirm(a(e))&&s.clearSlot(e.id)},Ce=()=>{w||k||window.confirm(n())&&s.eraseAllSaveProgress()},we=()=>{l(s.state)&&(s.actions.eraAscend(),G(!1))},Te=!!e().iapAvailable,Ee=I(s.opsSamples??[],`money`),De=I(s.opsSamples??[],`prestigePoints`);return(0,O.jsxs)(se,{children:[(0,O.jsx)(ce,{children:(0,O.jsx)(`h1`,{children:`Settings`})}),(0,O.jsxs)(z,{label:`Game`,children:[!A&&!k&&(0,O.jsx)(Y,{icon:`🧪`,label:`Sandbox`,children:(0,O.jsx)(ae,{changeSandbox:s.changeSandbox,onOpened:_,slotId:s.savesMeta?.activeSlotId??`0`},s.savesMeta?.activeSlotId)}),k&&(0,O.jsx)(Y,{icon:`💛`,label:`Test Supporter`,value:j?`Unlocked`:null,children:(0,O.jsxs)(T,{"aria-label":`test supporter section`,children:[(0,O.jsx)(`h2`,{children:`Test Supporter`}),j?(0,O.jsx)(D,{children:`Unlocked for the Dev Mode save.`}):(0,O.jsx)(r,{"aria-label":`dummy supporter checkout`,onClick:()=>U(!s.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,O.jsx)(c,{children:`Dummy checkout (free)`})}),H&&(0,O.jsx)(D,{$error:!0,role:`alert`,children:`Couldn’t save the test unlock. Try again.`})]})}),M&&(0,O.jsx)(Y,{icon:`💛`,label:`Supporter`,value:j?`Unlocked`:`Free`,children:(0,O.jsxs)(T,{"aria-label":`supporter pack section`,children:[(0,O.jsx)(`h2`,{children:`Supporter pack`}),(0,O.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),j?(0,O.jsxs)(D,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(F,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,O.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,O.jsxs)(te,{onSubmit:be,children:[(0,O.jsx)(ne,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>R(e.target.value),placeholder:`Enter unlock code`,value:L}),(0,O.jsx)(r,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,O.jsx)(c,{children:`Redeem code`})})]})]}),B&&(0,O.jsx)(D,{$error:B.error,children:B.text})]})}),!A&&(0,O.jsx)(Y,{icon:`💾`,label:`Save slots`,value:s.saveSlots?.find(e=>e.isActive)?.name,children:(0,O.jsxs)(T,{"aria-label":`save slots section`,children:[(0,O.jsx)(`h2`,{children:`Save slots`}),(0,O.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),k&&(0,O.jsx)(F,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a real save. Disable Dev Mode first.`}),(s.saveSlots??[]).map(e=>(0,O.jsxs)(le,{$active:e.isActive,children:[(0,O.jsxs)(ue,{children:[(0,O.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,O.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:M?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,O.jsxs)(E,{children:[!e.isActive&&(0,O.jsx)(r,{"aria-label":`switch to ${e.name}`,disabled:k,onClick:()=>s.switchSaveSlot(e.id),title:k?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,O.jsx)(c,{children:`Play`})}),(0,O.jsx)(r,{"aria-label":`rename ${e.name}`,onClick:()=>xe(e),type:`button`,variant:`neutral`,children:(0,O.jsx)(c,{children:`Rename`})}),(0,O.jsx)(r,{"aria-label":`clear ${e.name}`,disabled:k||w&&e.isActive,onClick:()=>Se(e),title:k?`Disable Dev Mode first`:w&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(c,{children:`Clear…`})})]})]},e.id))]})}),me&&(0,O.jsx)(Y,{icon:`⏻`,label:`Reboot`,value:`${q} ${Z(q)}`,children:(0,O.jsxs)(T,{"aria-label":`reboot section`,children:[(0,O.jsx)(`h2`,{children:`Reboot`}),(0,O.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Reboots`}),(0,O.jsx)(`strong`,{children:K})]}),(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Kernels`}),(0,O.jsxs)(`strong`,{children:[q,` `,Z(q)]})]}),(0,O.jsx)(`p`,{children:J?`Ready — next Reboot awards ${X} ${Z(X)}.`:`Requires 1 Googol PP unspent (you have ${ee(pe)} PP).`}),(0,O.jsx)(r,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,O.jsx)(c,{children:`⏻ Reboot…`})})]})}),he&&(0,O.jsx)(Y,{icon:`📜`,label:`System log`,value:j?`${$.length}`:`🔒`,children:(0,O.jsxs)(T,{"aria-label":`system log section`,children:[(0,O.jsx)(`h2`,{children:`System log`}),j?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),ve.length>0&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(F,{children:`Pinned`}),(0,O.jsx)(N,{"aria-label":`pinned purge entries`,children:ve.map(e=>(0,O.jsxs)(P,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,p(e.moneyBits)]})})]}),(0,O.jsx)(r,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>s.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(c,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,O.jsx)(F,{children:`Recent history`}),ye.length===0?(0,O.jsx)(F,{children:`No purges recorded yet.`}):(0,O.jsx)(N,{"aria-label":`system log history`,children:ye.map(e=>(0,O.jsxs)(P,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,h(e.moneyBits)]})})]}),Q.has(e.id)?(0,O.jsx)(r,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>s.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(c,{children:`Unpin`})}):(0,O.jsx)(r,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>s.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(c,{children:`Pin`})})]},e.id))})]}):(0,O.jsxs)(F,{children:[`History still records in the background.`,M&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),ge&&(0,O.jsx)(Y,{icon:`📈`,label:`Task Manager`,value:j?null:`🔒`,children:(0,O.jsxs)(T,{"aria-label":`task manager section`,children:[(0,O.jsx)(`h2`,{children:`Task Manager`}),j?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,p(s.state.resources?.base??0),` · PP: `,s.state.purge?.points??0]}),(0,O.jsx)(F,{children:`Bits`}),(0,O.jsx)(de,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:Ee||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,O.jsx)(F,{children:`Purge Points`}),(0,O.jsx)(de,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:De||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,O.jsx)(F,{children:M?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,O.jsxs)(z,{label:`Data`,children:[!1,!A&&(0,O.jsx)(Y,{icon:`🗄`,label:`Backup / Restore`,children:(0,O.jsx)(re,{game:s})}),Te&&(0,O.jsx)(Y,{icon:`🛒`,label:`Store`,children:(0,O.jsx)(oe,{})}),(0,O.jsx)(Y,{icon:`ℹ`,label:`About`,children:(0,O.jsxs)(T,{"aria-label":`about section`,children:[(0,O.jsx)(`h2`,{children:`About`}),(0,O.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,O.jsx)(Y,{icon:`⚖`,label:`Legal`,children:(0,O.jsx)(ie,{})})]}),(0,O.jsxs)(z,{label:`Display`,children:[(0,O.jsx)(Y,{icon:`🎨`,inline:(0,O.jsx)(fe,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,O.jsx)(r,{"aria-label":`use ${e} theme`,"aria-pressed":S===e,onClick:()=>C?.(e),type:`button`,variant:S===e?`primary`:`neutral`,children:(0,O.jsx)(c,{children:t})},e))}),label:`Theme`}),y&&(0,O.jsx)(Y,{icon:`◫`,label:`Layout`,inline:(0,O.jsx)(fe,{role:`group`,"aria-label":`layout preference`,children:o.map(e=>(0,O.jsx)(r,{"aria-label":`use ${e} layout`,"aria-pressed":v===e,onClick:()=>y(e),type:`button`,variant:v===e?`primary`:`neutral`,children:(0,O.jsx)(c,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,O.jsx)(z,{danger:!0,label:`Danger zone`,children:(0,O.jsx)(Y,{danger:!0,icon:`⚠`,label:A?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,O.jsxs)(T,{"aria-label":`danger zone`,children:[(0,O.jsx)(`h2`,{children:`Danger zone`}),(0,O.jsx)(`p`,{children:A?`Reset Sandbox progress and start from the Byte Foundry.`:(0,O.jsxs)(O.Fragment,{children:[`Erase the `,(0,O.jsx)(`strong`,{children:`active`}),` save (“`,s.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,O.jsxs)(r,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:w,onClick:d,title:w?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,O.jsxs)(c,{children:[`↺ `,A?`Reset Sandbox…`:`Reset active save…`]}),(0,O.jsx)(t,{id:`settings-reset-description`,children:A?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),s.state.intro?.mainGameUnlocked&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,O.jsx)(r,{"aria-label":`Restart current Purge`,disabled:w,onClick:g,title:w?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(c,{children:`↺ Restart current Purge…`})})]}),(0,O.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,O.jsxs)(r,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:w,onClick:f,title:w?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,O.jsx)(c,{children:`↺ Reformat Byte Foundry…`}),(0,O.jsx)(t,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),!A&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,O.jsx)(r,{"aria-label":`Erase all save progress`,disabled:w||k,onClick:Ce,title:k?`Disable Dev Mode first`:w?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(c,{children:`Erase all save progress…`})})]})]})})}),(0,O.jsxs)(i,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:we,open:W,title:`Reboot?`,children:[(0,O.jsxs)(`p`,{children:[`Awards `,X,` `,Z(X),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{X as default};