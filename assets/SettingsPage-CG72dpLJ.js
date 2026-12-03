import{a as e,c as t,i as n,n as r,o as i,s as a,u as o}from"./index-BqvkFkY7.js";import{r as s,t as c}from"./react-DvXU6kJ2.js";import{a as l,c as u,i as d}from"./_virtual_tens-features-BJnmZf6t.js";import{As as f,Ds as p,Yi as m,ai as h,ca as g,ft as _,js as v,nt as y,st as ee,t as te,zn as ne}from"./StatCard-BXuEteUG.js";var b=s(c(),1),x=`https://mohanpednekar.github.io/tens/`,S=`${x}privacy.html`,C=`${x}terms.html`,w=v(te)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,T=v.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,re=v.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ie=v.input`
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
`,E=v.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,D=p(),O=v.textarea`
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
`,k={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},ae=({game:e})=>{let[t,n]=(0,b.useState)(``),[r,i]=(0,b.useState)(null),a=(0,b.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:k[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,D.jsxs)(w,{"aria-label":`manual save section`,children:[(0,D.jsx)(`h2`,{children:`Backup / Restore`}),(0,D.jsx)(O,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,D.jsxs)(T,{children:[(0,D.jsx)(d,{onClick:o,type:`button`,children:(0,D.jsx)(l,{children:`Copy save`})}),(0,D.jsx)(d,{onClick:s,type:`button`,children:(0,D.jsx)(l,{children:`Download file`})}),(0,D.jsx)(d,{onClick:()=>a.current?.click(),type:`button`,children:(0,D.jsx)(l,{children:`Choose file…`})}),(0,D.jsx)(d,{onClick:()=>c(t),type:`button`,children:(0,D.jsx)(l,{children:`Import`})}),(0,D.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,D.jsx)(E,{$error:r.error,children:r.text})]})},A=v.div`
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
`,oe=()=>(0,D.jsxs)(w,{"aria-label":`legal section`,children:[(0,D.jsx)(`h2`,{children:`Legal`}),(0,D.jsxs)(A,{children:[(0,D.jsx)(`a`,{href:S,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,D.jsx)(`a`,{href:C,rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]}),se=({changeSandbox:e,onOpened:t,slotId:n})=>{let[i,o]=(0,b.useState)(!1),[s,c]=(0,b.useState)(!0),[u,f]=(0,b.useState)(!1),[p,m]=(0,b.useState)(!1),[h,g]=(0,b.useState)(``),[_,v]=(0,b.useState)(!1);(0,b.useEffect)(()=>{let e=!0;return Promise.all([r(n),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),c(!!n.sandbox),f(!0))}).catch(()=>{e&&g(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n]);let y=async n=>{v(!1),m(!0),g(``);let r=await e(n);m(!1),r.ok?t?.():r.reason===`sandbox_exists`?o(!0):g(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,D.jsxs)(w,{"aria-label":`sandbox section`,children:[(0,D.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),u&&s&&(0,D.jsxs)(T,{children:[i&&(0,D.jsx)(d,{disabled:p,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,D.jsx)(l,{children:`Resume Sandbox`})}),(0,D.jsx)(d,{disabled:p,onClick:()=>i?v(!0):y(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,D.jsx)(l,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),u&&!1,h&&(0,D.jsx)(E,{$error:!0,role:`status`,children:h}),(0,D.jsx)(a,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>v(!1),onConfirm:()=>y(`replace`),open:_,title:`Replace Sandbox?`,children:(0,D.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},j={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ce=({service:e=o()})=>{let[t,n]=(0,b.useState)({removeAds:!1}),[r,i]=(0,b.useState)(!1),[a,s]=(0,b.useState)(null);if((0,b.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&n(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{i(!0),s(null);let r=await e();i(!1),r.entitlements&&n(r.entitlements),r.ok?s({error:!1,text:t}):r.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,D.jsxs)(w,{"aria-label":`store section`,children:[(0,D.jsx)(`h2`,{children:`Store`}),(0,D.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,D.jsxs)(T,{children:[(0,D.jsx)(d,{"aria-label":`buy remove ads`,disabled:r||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),j.removeAds),type:`button`,variant:`primary`,children:(0,D.jsx)(l,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,D.jsx)(d,{"aria-label":`buy support tip`,disabled:r,onClick:()=>c(()=>e.purchase(`supportTip`),j.supportTip),type:`button`,variant:`neutral`,children:(0,D.jsx)(l,{children:`Leave a tip`})}),(0,D.jsx)(d,{"aria-label":`restore purchases`,disabled:r,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,D.jsx)(l,{children:`Restore purchases`})})]}),a&&(0,D.jsx)(E,{$error:a.error,children:a.text})]})},le=v.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,ue=v.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0 0 0.25rem;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
    font-weight: 700;
  }
`,de=v(T)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,fe=v.div`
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
`,M=v.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,N=v.li`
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
`,pe=v.svg`
  display: block;
  height: 64px;
  width: 100%;
`,P=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,me=v.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,he=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},F=v.h2`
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
`,L=({label:e,danger:t=!1,children:n})=>(0,D.jsxs)(`div`,{children:[(0,D.jsx)(F,{$danger:t,children:e}),(0,D.jsx)(I,{children:n})]}),R=v.div`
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
`,G=v.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,K=v.div`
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
`,q=({icon:e,label:t,value:n,danger:r=!1,inline:i,children:a})=>{let[o,s]=(0,b.useState)(!1);return i?(0,D.jsx)(R,{children:(0,D.jsxs)(V,{$danger:r,children:[(0,D.jsx)(H,{"aria-hidden":`true`,children:e}),(0,D.jsx)(U,{children:t}),i]})}):(0,D.jsxs)(R,{children:[(0,D.jsxs)(B,{$danger:r,"aria-expanded":o,"aria-label":`${t} settings`,onClick:()=>s(e=>!e),type:`button`,children:[(0,D.jsx)(H,{"aria-hidden":`true`,children:e}),(0,D.jsx)(U,{children:t}),n!=null&&n!==``&&(0,D.jsx)(W,{children:n}),(0,D.jsx)(G,{$open:o,"aria-hidden":`true`,children:`›`})]}),o&&(0,D.jsx)(K,{children:a})]})},J=({game:r,onReset:s,onResetByteFoundry:c,onRestartPurge:f,onSandboxOpened:p,onGuideReplay:v,onResetGuides:te,replayableGuides:x=[],layoutMode:S=`auto`,onLayoutModeChange:C,themePreference:O=`system`,onThemePreferenceChange:k})=>{let A=g(r.state),j=!!r.sandboxActive,F=r.supporterUnlocked,I=!j,[R,z]=(0,b.useState)(``),[B,V]=(0,b.useState)(null),[H,U]=(0,b.useState)(!1),[W,G]=(0,b.useState)(!1),K=r.state.era?.count??0,J=r.state.eons?.balance??0,Y=m(r.state),X=ne(r.state),ge=r.state.purge?.points??0,Z=e=>e===1?`Kernel`:`Kernels`,_e=h(r.state,{kind:`rebootReached`}),ve=h(r.state,{kind:`googolReached`}),ye=h(r.state,{kind:`storageUnlocked`}),be=r.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(be.pinnedIds??[]),$=be.history??[],xe=$.filter(e=>Q.has(e.id)),Se=F?$:$.slice(0,1),Ce=e=>{e.preventDefault();let t=r.redeemUnlockCode(R);t.ok?(z(``),V({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):V({error:!0,text:`That code is not valid.`})},we=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&r.renameSaveSlot(e.id,t)},Te=e=>{A&&e.isActive||window.confirm(n(e))&&r.clearSlot(e.id)},Ee=()=>{A||window.confirm(e())&&r.eraseAllSaveProgress()},De=()=>{m(r.state)&&(r.actions.eraAscend(),G(!1))},Oe=!!o().iapAvailable,ke=he(r.opsSamples??[],`money`),Ae=he(r.opsSamples??[],`prestigePoints`);return(0,D.jsxs)(le,{children:[(0,D.jsx)(ue,{children:(0,D.jsx)(`h1`,{children:`Settings`})}),(0,D.jsxs)(L,{label:`Game`,children:[!j&&(0,D.jsx)(q,{icon:`🧪`,label:`Sandbox`,children:(0,D.jsx)(se,{changeSandbox:r.changeSandbox,onOpened:p,slotId:r.savesMeta?.activeSlotId??`0`},r.savesMeta?.activeSlotId)}),!1,I&&(0,D.jsx)(q,{icon:`💛`,label:`Supporter`,value:F?`Unlocked`:`Free`,children:(0,D.jsxs)(w,{"aria-label":`supporter pack section`,children:[(0,D.jsx)(`h2`,{children:`Supporter pack`}),(0,D.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),F?(0,D.jsxs)(E,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(P,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,D.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,D.jsxs)(re,{onSubmit:Ce,children:[(0,D.jsx)(ie,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>z(e.target.value),placeholder:`Enter unlock code`,value:R}),(0,D.jsx)(d,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,D.jsx)(l,{children:`Redeem code`})})]})]}),B&&(0,D.jsx)(E,{$error:B.error,children:B.text})]})}),!j&&(0,D.jsx)(q,{icon:`💾`,label:`Save slots`,value:r.saveSlots?.find(e=>e.isActive)?.name,children:(0,D.jsxs)(w,{"aria-label":`save slots section`,children:[(0,D.jsx)(`h2`,{children:`Save slots`}),(0,D.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(r.saveSlots??[]).map(e=>(0,D.jsxs)(de,{$active:e.isActive,children:[(0,D.jsxs)(fe,{children:[(0,D.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,D.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:I?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,D.jsxs)(T,{children:[!e.isActive&&(0,D.jsx)(d,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>r.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,D.jsx)(l,{children:`Play`})}),(0,D.jsx)(d,{"aria-label":`rename ${e.name}`,onClick:()=>we(e),type:`button`,variant:`neutral`,children:(0,D.jsx)(l,{children:`Rename`})}),(0,D.jsx)(d,{"aria-label":`clear ${e.name}`,disabled:A&&e.isActive,onClick:()=>Te(e),title:A&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(l,{children:`Clear…`})})]})]},e.id))]})}),_e&&(0,D.jsx)(q,{icon:`⏻`,label:`Reboot`,value:`${J} ${Z(J)}`,children:(0,D.jsxs)(w,{"aria-label":`reboot section`,children:[(0,D.jsx)(`h2`,{children:`Reboot`}),(0,D.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,D.jsxs)(T,{children:[(0,D.jsx)(`span`,{children:`Reboots`}),(0,D.jsx)(`strong`,{children:K})]}),(0,D.jsxs)(T,{children:[(0,D.jsx)(`span`,{children:`Kernels`}),(0,D.jsxs)(`strong`,{children:[J,` `,Z(J)]})]}),(0,D.jsx)(`p`,{children:Y?`Ready — next Reboot awards ${X} ${Z(X)}.`:`Requires 1 Googol PP unspent (you have ${y(ge)} PP).`}),(0,D.jsx)(d,{"aria-label":Y?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!Y,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,D.jsx)(l,{children:`⏻ Reboot…`})})]})}),ve&&(0,D.jsx)(q,{icon:`📜`,label:`System log`,value:F?`${$.length}`:`🔒`,children:(0,D.jsxs)(w,{"aria-label":`system log section`,children:[(0,D.jsx)(`h2`,{children:`System log`}),F?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),xe.length>0&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(P,{children:`Pinned`}),(0,D.jsx)(M,{"aria-label":`pinned purge entries`,children:xe.map(e=>(0,D.jsxs)(N,{children:[(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,D.jsx)(`div`,{children:(0,D.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,_(e.moneyBits)]})})]}),(0,D.jsx)(d,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>r.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(l,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,D.jsx)(P,{children:`Recent history`}),Se.length===0?(0,D.jsx)(P,{children:`No purges recorded yet.`}):(0,D.jsx)(M,{"aria-label":`system log history`,children:Se.map(e=>(0,D.jsxs)(N,{children:[(0,D.jsxs)(`div`,{children:[(0,D.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,D.jsx)(`div`,{children:(0,D.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ee(e.moneyBits)]})})]}),Q.has(e.id)?(0,D.jsx)(d,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>r.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(l,{children:`Unpin`})}):(0,D.jsx)(d,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>r.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,D.jsx)(l,{children:`Pin`})})]},e.id))})]}):(0,D.jsxs)(P,{children:[`History still records in the background.`,I&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),ye&&(0,D.jsx)(q,{icon:`📈`,label:`Task Manager`,value:F?null:`🔒`,children:(0,D.jsxs)(w,{"aria-label":`task manager section`,children:[(0,D.jsx)(`h2`,{children:`Task Manager`}),F?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,_(r.state.resources?.base??0),` · PP: `,r.state.purge?.points??0]}),(0,D.jsx)(P,{children:`Bits`}),(0,D.jsx)(pe,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,D.jsx)(`path`,{d:ke||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,D.jsx)(P,{children:`Purge Points`}),(0,D.jsx)(pe,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,D.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,D.jsx)(P,{children:I?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,D.jsxs)(L,{label:`Data`,children:[!1,!j&&(0,D.jsx)(q,{icon:`🗄`,label:`Backup / Restore`,children:(0,D.jsx)(ae,{game:r})}),Oe&&(0,D.jsx)(q,{icon:`🛒`,label:`Store`,children:(0,D.jsx)(ce,{})}),(0,D.jsx)(q,{icon:`ℹ`,label:`About`,children:(0,D.jsxs)(w,{"aria-label":`about section`,children:[(0,D.jsx)(`h2`,{children:`About`}),(0,D.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,D.jsx)(q,{icon:`⚖`,label:`Legal`,children:(0,D.jsx)(oe,{})})]}),(0,D.jsxs)(L,{label:`Display`,children:[(0,D.jsx)(q,{icon:`🎨`,inline:(0,D.jsx)(me,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,D.jsx)(d,{"aria-label":`use ${e} theme`,"aria-pressed":O===e,onClick:()=>k?.(e),type:`button`,variant:O===e?`primary`:`neutral`,children:(0,D.jsx)(l,{children:t})},e))}),label:`Theme`}),C&&(0,D.jsx)(q,{icon:`◫`,label:`Layout`,inline:(0,D.jsx)(me,{role:`group`,"aria-label":`layout preference`,children:t.map(e=>(0,D.jsx)(d,{"aria-label":`use ${e} layout`,"aria-pressed":S===e,onClick:()=>C(e),type:`button`,variant:S===e?`primary`:`neutral`,children:(0,D.jsx)(l,{children:e[0].toUpperCase()+e.slice(1)})},e))})}),v&&(0,D.jsx)(q,{icon:`📖`,label:`Guides`,children:(0,D.jsxs)(w,{"aria-label":`Guide controls`,children:[(0,D.jsxs)(T,{children:[(0,D.jsx)(`span`,{children:`Skip all guides`}),(0,D.jsx)(i,{"aria-label":`Skip all guides`,$on:!!r.state.guides?.skipAll,"aria-pressed":!!r.state.guides?.skipAll,onClick:()=>r.actions.setSkipAllGuides(!r.state.guides?.skipAll)})]}),x.map(e=>(0,D.jsxs)(T,{children:[(0,D.jsx)(`span`,{children:e.steps[0].title}),(0,D.jsx)(d,{"aria-label":`Replay ${e.steps[0].title} guide`,onClick:()=>v(e.id),type:`button`,variant:`ghost`,children:`▶ Replay`})]},e.id)),(0,D.jsx)(d,{onClick:te,type:`button`,variant:`neutral`,children:`Reset guides`})]})})]}),(0,D.jsx)(L,{danger:!0,label:`Danger zone`,children:(0,D.jsx)(q,{danger:!0,icon:`⚠`,label:j?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,D.jsxs)(w,{"aria-label":`danger zone`,children:[(0,D.jsx)(`h2`,{children:`Danger zone`}),(0,D.jsx)(`p`,{children:j?`Reset Sandbox progress and start from the Byte Foundry.`:(0,D.jsxs)(D.Fragment,{children:[`Erase the `,(0,D.jsx)(`strong`,{children:`active`}),` save (“`,r.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,D.jsxs)(d,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:A,onClick:s,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,D.jsxs)(l,{children:[`↺ `,j?`Reset Sandbox…`:`Reset active save…`]}),(0,D.jsx)(u,{id:`settings-reset-description`,children:j?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),r.state.intro?.mainGameUnlocked&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,D.jsx)(d,{"aria-label":`Restart current Purge`,disabled:A,onClick:f,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(l,{children:`↺ Restart current Purge…`})})]}),(0,D.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,D.jsxs)(d,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:A,onClick:c,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,D.jsx)(l,{children:`↺ Reformat Byte Foundry…`}),(0,D.jsx)(u,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),!j&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,D.jsx)(d,{"aria-label":`Erase all save progress`,disabled:A||!1,onClick:Ee,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,D.jsx)(l,{children:`Erase all save progress…`})})]})]})})}),(0,D.jsxs)(a,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:De,open:W,title:`Reboot?`,children:[(0,D.jsxs)(`p`,{children:[`Awards `,X,` `,Z(X),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,D.jsxs)(`p`,{children:[(0,D.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,D.jsxs)(`p`,{children:[(0,D.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{J as default};