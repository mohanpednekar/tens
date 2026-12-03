import{a as e,i as t,l as n,n as r,u as i}from"./index-DOZTQ8mh.js";import{r as a,t as o}from"./react-DvXU6kJ2.js";import{i as s,r as c,s as l}from"./_virtual_tens-features-DVAPHDxp.js";import{i as u,t as d}from"./ConfirmDialog-Cgy-nKCx.js";import{As as f,Ds as p,Yi as m,ai as h,ca as g,ft as _,js as v,nt as y,st as ee,t as b,zn as te}from"./StatCard-BXuEteUG.js";var x=a(o(),1),S=`https://mohanpednekar.github.io/tens/`,C=`${S}privacy.html`,w=`${S}terms.html`,T=v(b)`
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
`,ne=v.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,re=v.input`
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
`,O=p(),k=v.textarea`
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
`,A={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},ie=({game:e})=>{let[t,n]=(0,x.useState)(``),[r,i]=(0,x.useState)(null),a=(0,x.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},l=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},u=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:A[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,O.jsxs)(T,{"aria-label":`manual save section`,children:[(0,O.jsx)(`h2`,{children:`Backup / Restore`}),(0,O.jsx)(k,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,O.jsxs)(E,{children:[(0,O.jsx)(c,{onClick:o,type:`button`,children:(0,O.jsx)(s,{children:`Copy save`})}),(0,O.jsx)(c,{onClick:l,type:`button`,children:(0,O.jsx)(s,{children:`Download file`})}),(0,O.jsx)(c,{onClick:()=>a.current?.click(),type:`button`,children:(0,O.jsx)(s,{children:`Choose file…`})}),(0,O.jsx)(c,{onClick:()=>u(t),type:`button`,children:(0,O.jsx)(s,{children:`Import`})}),(0,O.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,O.jsx)(D,{$error:r.error,children:r.text})]})},j=v.div`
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
`,ae=()=>(0,O.jsxs)(T,{"aria-label":`legal section`,children:[(0,O.jsx)(`h2`,{children:`Legal`}),(0,O.jsxs)(j,{children:[(0,O.jsx)(`a`,{href:C,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,O.jsx)(`a`,{href:w,rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]}),oe=({changeSandbox:e,onOpened:t,slotId:n})=>{let[i,a]=(0,x.useState)(!1),[o,l]=(0,x.useState)(!0),[u,f]=(0,x.useState)(!1),[p,m]=(0,x.useState)(!1),[h,g]=(0,x.useState)(``),[_,v]=(0,x.useState)(!1);(0,x.useEffect)(()=>{let e=!0;return Promise.all([r(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),l(!!n.sandbox),f(!0))}).catch(()=>{e&&g(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n]);let y=async n=>{v(!1),m(!0),g(``);let r=await e(n);m(!1),r.ok?t?.():r.reason===`sandbox_exists`?a(!0):g(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,O.jsxs)(T,{"aria-label":`sandbox section`,children:[(0,O.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),u&&o&&(0,O.jsxs)(E,{children:[i&&(0,O.jsx)(c,{disabled:p,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,O.jsx)(s,{children:`Resume Sandbox`})}),(0,O.jsx)(c,{disabled:p,onClick:()=>i?v(!0):y(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,O.jsx)(s,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),u&&!1,h&&(0,O.jsx)(D,{$error:!0,role:`status`,children:h}),(0,O.jsx)(d,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>v(!1),onConfirm:()=>y(`replace`),open:_,title:`Replace Sandbox?`,children:(0,O.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},M={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},se=({service:e=u()})=>{let[t,n]=(0,x.useState)({removeAds:!1}),[r,i]=(0,x.useState)(!1),[a,o]=(0,x.useState)(null);if((0,x.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&n(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let l=async(e,t)=>{i(!0),o(null);let r=await e();i(!1),r.entitlements&&n(r.entitlements),r.ok?o({error:!1,text:t}):r.cancelled||o({error:!0,text:`The store could not complete that. Please try again.`})};return(0,O.jsxs)(T,{"aria-label":`store section`,children:[(0,O.jsx)(`h2`,{children:`Store`}),(0,O.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,O.jsxs)(E,{children:[(0,O.jsx)(c,{"aria-label":`buy remove ads`,disabled:r||t.removeAds,onClick:()=>l(()=>e.purchase(`removeAds`),M.removeAds),type:`button`,variant:`primary`,children:(0,O.jsx)(s,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,O.jsx)(c,{"aria-label":`buy support tip`,disabled:r,onClick:()=>l(()=>e.purchase(`supportTip`),M.supportTip),type:`button`,variant:`neutral`,children:(0,O.jsx)(s,{children:`Leave a tip`})}),(0,O.jsx)(c,{"aria-label":`restore purchases`,disabled:r,onClick:()=>l(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,O.jsx)(s,{children:`Restore purchases`})})]}),a&&(0,O.jsx)(D,{$error:a.error,children:a.text})]})},ce=v.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,le=v.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0 0 0.25rem;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
    font-weight: 700;
  }
`,ue=v(E)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,de=v.div`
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
`,fe=v.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,pe=v.li`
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
`,me=v.svg`
  display: block;
  height: 64px;
  width: 100%;
`,N=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,he=v.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,P=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},F=v.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,I=v.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,L=({label:e,danger:t=!1,children:n})=>(0,O.jsxs)(`div`,{children:[(0,O.jsx)(F,{$danger:t,children:e}),(0,O.jsx)(I,{children:n})]}),R=v.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,z=f`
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
`,B=v.button`
  ${z}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,V=v.div`
  ${z}
`,H=v.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,U=v.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,W=v.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ge=v.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,G=v.div`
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
`,K=({icon:e,label:t,value:n,danger:r=!1,inline:i,children:a})=>{let[o,s]=(0,x.useState)(!1);return i?(0,O.jsx)(R,{children:(0,O.jsxs)(V,{$danger:r,children:[(0,O.jsx)(H,{"aria-hidden":`true`,children:e}),(0,O.jsx)(U,{children:t}),i]})}):(0,O.jsxs)(R,{children:[(0,O.jsxs)(B,{$danger:r,"aria-expanded":o,"aria-label":`${t} settings`,onClick:()=>s(e=>!e),type:`button`,children:[(0,O.jsx)(H,{"aria-hidden":`true`,children:e}),(0,O.jsx)(U,{children:t}),n!=null&&n!==``&&(0,O.jsx)(W,{children:n}),(0,O.jsx)(ge,{$open:o,"aria-hidden":`true`,children:`›`})]}),o&&(0,O.jsx)(G,{children:a})]})},_e=({game:r,onReset:a,onResetByteFoundry:o,onRestartPurge:f,onSandboxOpened:p,onGuideReplay:v,onResetGuides:b,replayableGuides:S=[],layoutMode:C=`auto`,onLayoutModeChange:w,themePreference:k=`system`,onThemePreferenceChange:A})=>{let j=g(r.state),M=!!r.devModeActive,F=!!r.sandboxActive,I=r.supporterUnlocked,R=!M&&!F,[z,B]=(0,x.useState)(``),[V,H]=(0,x.useState)(null),[U,W]=(0,x.useState)(!1),[ge,G]=(0,x.useState)(!1),_e=r.state.era?.count??0,q=r.state.eons?.balance??0,J=m(r.state),Y=te(r.state),ve=r.state.purge?.points??0,X=e=>e===1?`Kernel`:`Kernels`,ye=h(r.state,{kind:`rebootReached`}),be=h(r.state,{kind:`googolReached`}),xe=h(r.state,{kind:`storageUnlocked`}),Se=r.state.prestigeMuseum??{history:[],pinnedIds:[]},Z=new Set(Se.pinnedIds??[]),Q=Se.history??[],Ce=Q.filter(e=>Z.has(e.id)),$=I?Q:Q.slice(0,1),we=e=>{e.preventDefault();let t=r.redeemUnlockCode(z);t.ok?(B(``),H({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):H({error:!0,text:`That code is not valid.`})},Te=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&r.renameSaveSlot(e.id,t)},Ee=e=>{M||j&&e.isActive||window.confirm(t(e))&&r.clearSlot(e.id)},De=()=>{j||M||window.confirm(e())&&r.eraseAllSaveProgress()},Oe=()=>{m(r.state)&&(r.actions.eraAscend(),G(!1))},ke=!!u().iapAvailable,Ae=P(r.opsSamples??[],`money`),je=P(r.opsSamples??[],`prestigePoints`);return(0,O.jsxs)(ce,{children:[(0,O.jsx)(le,{children:(0,O.jsx)(`h1`,{children:`Settings`})}),(0,O.jsxs)(L,{label:`Game`,children:[!F&&!M&&(0,O.jsx)(K,{icon:`🧪`,label:`Sandbox`,children:(0,O.jsx)(oe,{changeSandbox:r.changeSandbox,onOpened:p,slotId:r.savesMeta?.activeSlotId??`0`},r.savesMeta?.activeSlotId)}),M&&(0,O.jsx)(K,{icon:`💛`,label:`Test Supporter`,value:I?`Unlocked`:null,children:(0,O.jsxs)(T,{"aria-label":`test supporter section`,children:[(0,O.jsx)(`h2`,{children:`Test Supporter`}),I?(0,O.jsx)(D,{children:`Unlocked for the Dev Mode save.`}):(0,O.jsx)(c,{"aria-label":`dummy supporter checkout`,onClick:()=>W(!r.purchaseSupporterDummy().ok),type:`button`,variant:`neutral`,children:(0,O.jsx)(s,{children:`Dummy checkout (free)`})}),U&&(0,O.jsx)(D,{$error:!0,role:`alert`,children:`Couldn’t save the test unlock. Try again.`})]})}),R&&(0,O.jsx)(K,{icon:`💛`,label:`Supporter`,value:I?`Unlocked`:`Free`,children:(0,O.jsxs)(T,{"aria-label":`supporter pack section`,children:[(0,O.jsx)(`h2`,{children:`Supporter pack`}),(0,O.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),I?(0,O.jsxs)(D,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(N,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,O.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,O.jsxs)(ne,{onSubmit:we,children:[(0,O.jsx)(re,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>B(e.target.value),placeholder:`Enter unlock code`,value:z}),(0,O.jsx)(c,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,O.jsx)(s,{children:`Redeem code`})})]})]}),V&&(0,O.jsx)(D,{$error:V.error,children:V.text})]})}),!F&&(0,O.jsx)(K,{icon:`💾`,label:`Save slots`,value:r.saveSlots?.find(e=>e.isActive)?.name,children:(0,O.jsxs)(T,{"aria-label":`save slots section`,children:[(0,O.jsx)(`h2`,{children:`Save slots`}),(0,O.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),M&&(0,O.jsx)(N,{children:`Dev Mode is active — Play/Clear are disabled here so a dev-only session can't touch a real save. Disable Dev Mode first.`}),(r.saveSlots??[]).map(e=>(0,O.jsxs)(ue,{$active:e.isActive,children:[(0,O.jsxs)(de,{children:[(0,O.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,O.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:R?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,O.jsxs)(E,{children:[!e.isActive&&(0,O.jsx)(c,{"aria-label":`switch to ${e.name}`,disabled:M,onClick:()=>r.switchSaveSlot(e.id),title:M?`Disable Dev Mode first`:void 0,type:`button`,variant:`primary`,children:(0,O.jsx)(s,{children:`Play`})}),(0,O.jsx)(c,{"aria-label":`rename ${e.name}`,onClick:()=>Te(e),type:`button`,variant:`neutral`,children:(0,O.jsx)(s,{children:`Rename`})}),(0,O.jsx)(c,{"aria-label":`clear ${e.name}`,disabled:M||j&&e.isActive,onClick:()=>Ee(e),title:M?`Disable Dev Mode first`:j&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(s,{children:`Clear…`})})]})]},e.id))]})}),ye&&(0,O.jsx)(K,{icon:`⏻`,label:`Reboot`,value:`${q} ${X(q)}`,children:(0,O.jsxs)(T,{"aria-label":`reboot section`,children:[(0,O.jsx)(`h2`,{children:`Reboot`}),(0,O.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Reboots`}),(0,O.jsx)(`strong`,{children:_e})]}),(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Kernels`}),(0,O.jsxs)(`strong`,{children:[q,` `,X(q)]})]}),(0,O.jsx)(`p`,{children:J?`Ready — next Reboot awards ${Y} ${X(Y)}.`:`Requires 1 Googol PP unspent (you have ${y(ve)} PP).`}),(0,O.jsx)(c,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,O.jsx)(s,{children:`⏻ Reboot…`})})]})}),be&&(0,O.jsx)(K,{icon:`📜`,label:`System log`,value:I?`${Q.length}`:`🔒`,children:(0,O.jsxs)(T,{"aria-label":`system log section`,children:[(0,O.jsx)(`h2`,{children:`System log`}),I?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ce.length>0&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(N,{children:`Pinned`}),(0,O.jsx)(fe,{"aria-label":`pinned purge entries`,children:Ce.map(e=>(0,O.jsxs)(pe,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,_(e.moneyBits)]})})]}),(0,O.jsx)(c,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>r.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(s,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,O.jsx)(N,{children:`Recent history`}),$.length===0?(0,O.jsx)(N,{children:`No purges recorded yet.`}):(0,O.jsx)(fe,{"aria-label":`system log history`,children:$.map(e=>(0,O.jsxs)(pe,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ee(e.moneyBits)]})})]}),Z.has(e.id)?(0,O.jsx)(c,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>r.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(s,{children:`Unpin`})}):(0,O.jsx)(c,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Z.size>=10,onClick:()=>r.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(s,{children:`Pin`})})]},e.id))})]}):(0,O.jsxs)(N,{children:[`History still records in the background.`,R&&` Unlock Supporter to browse past purges and pin up to 10.`,Q.length>0&&` Latest: Purge #${Q[0].purgeNumber} (+${Q[0].pointsAwarded} PP).`]})]})}),xe&&(0,O.jsx)(K,{icon:`📈`,label:`Task Manager`,value:I?null:`🔒`,children:(0,O.jsxs)(T,{"aria-label":`task manager section`,children:[(0,O.jsx)(`h2`,{children:`Task Manager`}),I?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,_(r.state.resources?.base??0),` · PP: `,r.state.purge?.points??0]}),(0,O.jsx)(N,{children:`Bits`}),(0,O.jsx)(me,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,O.jsx)(N,{children:`Purge Points`}),(0,O.jsx)(me,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,O.jsx)(N,{children:R?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,O.jsxs)(L,{label:`Data`,children:[!1,!F&&(0,O.jsx)(K,{icon:`🗄`,label:`Backup / Restore`,children:(0,O.jsx)(ie,{game:r})}),ke&&(0,O.jsx)(K,{icon:`🛒`,label:`Store`,children:(0,O.jsx)(se,{})}),(0,O.jsx)(K,{icon:`ℹ`,label:`About`,children:(0,O.jsxs)(T,{"aria-label":`about section`,children:[(0,O.jsx)(`h2`,{children:`About`}),(0,O.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,O.jsx)(K,{icon:`⚖`,label:`Legal`,children:(0,O.jsx)(ae,{})})]}),(0,O.jsxs)(L,{label:`Display`,children:[(0,O.jsx)(K,{icon:`🎨`,inline:(0,O.jsx)(he,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,O.jsx)(c,{"aria-label":`use ${e} theme`,"aria-pressed":k===e,onClick:()=>A?.(e),type:`button`,variant:k===e?`primary`:`neutral`,children:(0,O.jsx)(s,{children:t})},e))}),label:`Theme`}),w&&(0,O.jsx)(K,{icon:`◫`,label:`Layout`,inline:(0,O.jsx)(he,{role:`group`,"aria-label":`layout preference`,children:i.map(e=>(0,O.jsx)(c,{"aria-label":`use ${e} layout`,"aria-pressed":C===e,onClick:()=>w(e),type:`button`,variant:C===e?`primary`:`neutral`,children:(0,O.jsx)(s,{children:e[0].toUpperCase()+e.slice(1)})},e))})}),v&&(0,O.jsx)(K,{icon:`📖`,label:`Guides`,children:(0,O.jsxs)(T,{"aria-label":`Guide controls`,children:[(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Skip all guides`}),(0,O.jsx)(n,{"aria-label":`Skip all guides`,$on:!!r.state.guides?.skipAll,"aria-pressed":!!r.state.guides?.skipAll,onClick:()=>r.actions.setSkipAllGuides(!r.state.guides?.skipAll)})]}),S.map(e=>(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:e.steps[0].title}),(0,O.jsx)(c,{"aria-label":`Replay ${e.steps[0].title} guide`,onClick:()=>v(e.id),type:`button`,variant:`ghost`,children:`▶ Replay`})]},e.id)),(0,O.jsx)(c,{onClick:b,type:`button`,variant:`neutral`,children:`Reset guides`})]})})]}),(0,O.jsx)(L,{danger:!0,label:`Danger zone`,children:(0,O.jsx)(K,{danger:!0,icon:`⚠`,label:F?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,O.jsxs)(T,{"aria-label":`danger zone`,children:[(0,O.jsx)(`h2`,{children:`Danger zone`}),(0,O.jsx)(`p`,{children:F?`Reset Sandbox progress and start from the Byte Foundry.`:(0,O.jsxs)(O.Fragment,{children:[`Erase the `,(0,O.jsx)(`strong`,{children:`active`}),` save (“`,r.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,O.jsxs)(c,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:j,onClick:a,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,O.jsxs)(s,{children:[`↺ `,F?`Reset Sandbox…`:`Reset active save…`]}),(0,O.jsx)(l,{id:`settings-reset-description`,children:F?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),r.state.intro?.mainGameUnlocked&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,O.jsx)(c,{"aria-label":`Restart current Purge`,disabled:j,onClick:f,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(s,{children:`↺ Restart current Purge…`})})]}),(0,O.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,O.jsxs)(c,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:j,onClick:o,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,O.jsx)(s,{children:`↺ Reformat Byte Foundry…`}),(0,O.jsx)(l,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),!F&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,O.jsx)(c,{"aria-label":`Erase all save progress`,disabled:j||M,onClick:De,title:M?`Disable Dev Mode first`:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(s,{children:`Erase all save progress…`})})]})]})})}),(0,O.jsxs)(d,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:Oe,open:ge,title:`Reboot?`,children:[(0,O.jsxs)(`p`,{children:[`Awards `,Y,` `,X(Y),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{_e as default};