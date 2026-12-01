import{Es as e,Gn as t,Os as n,Yi as r,a as i,bt as a,ht as o,n as s,o as c,oi as l,sa as u,t as d,ut as f}from"./StatCard-DYpn6Hyv.js";import{a as p,c as m,i as h,l as g,o as _,r as v,t as y,u as b}from"./index-DYrg8Ik7.js";var x=n(e(),1),S=`https://mohanpednekar.github.io/tens/`,C=`${S}privacy.html`,w=`${S}terms.html`,T=c(d)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,E=c.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ee=c.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,te=c.input`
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
`,D=c.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,O=s(),k=c.textarea`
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
`,A={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},ne=({game:e})=>{let[t,n]=(0,x.useState)(``),[r,i]=(0,x.useState)(null),a=(0,x.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:A[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,O.jsxs)(T,{"aria-label":`manual save section`,children:[(0,O.jsx)(`h2`,{children:`Backup / Restore`}),(0,O.jsx)(k,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,O.jsxs)(E,{children:[(0,O.jsx)(m,{onClick:o,type:`button`,children:(0,O.jsx)(g,{children:`Copy save`})}),(0,O.jsx)(m,{onClick:s,type:`button`,children:(0,O.jsx)(g,{children:`Download file`})}),(0,O.jsx)(m,{onClick:()=>a.current?.click(),type:`button`,children:(0,O.jsx)(g,{children:`Choose file…`})}),(0,O.jsx)(m,{onClick:()=>c(t),type:`button`,children:(0,O.jsx)(g,{children:`Import`})}),(0,O.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,O.jsx)(D,{$error:r.error,children:r.text})]})},j=c.div`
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
`,re=()=>(0,O.jsxs)(T,{"aria-label":`legal section`,children:[(0,O.jsx)(`h2`,{children:`Legal`}),(0,O.jsxs)(j,{children:[(0,O.jsx)(`a`,{href:C,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,O.jsx)(`a`,{href:w,rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]}),ie=({changeSandbox:e,onOpened:t,slotId:n})=>{let[r,i]=(0,x.useState)(!1),[a,o]=(0,x.useState)(!0),[s,c]=(0,x.useState)(!1),[l,u]=(0,x.useState)(!1),[d,f]=(0,x.useState)(``),[p,h]=(0,x.useState)(!1);(0,x.useEffect)(()=>{let e=!0;return Promise.all([y(n),{sandbox:!0}]).then(([t,n])=>{e&&(i(!!t),o(!!n.sandbox),c(!0))}).catch(()=>{e&&f(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n]);let v=async n=>{h(!1),u(!0),f(``);let r=await e(n);u(!1),r.ok?t?.():r.reason===`sandbox_exists`?i(!0):f(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,O.jsxs)(T,{"aria-label":`sandbox section`,children:[(0,O.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),s&&a&&(0,O.jsxs)(E,{children:[r&&(0,O.jsx)(m,{disabled:l,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,O.jsx)(g,{children:`Resume Sandbox`})}),(0,O.jsx)(m,{disabled:l,onClick:()=>r?h(!0):v(`fork`),type:`button`,variant:r?`neutral`:`primary`,children:(0,O.jsx)(g,{children:r?`Replace Sandbox…`:`Fork current save`})})]}),s&&!1,d&&(0,O.jsx)(D,{$error:!0,role:`status`,children:d}),(0,O.jsx)(_,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>h(!1),onConfirm:()=>v(`replace`),open:p,title:`Replace Sandbox?`,children:(0,O.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},M={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ae=({service:e=p()})=>{let[t,n]=(0,x.useState)({removeAds:!1}),[r,i]=(0,x.useState)(!1),[a,o]=(0,x.useState)(null);if((0,x.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&n(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let s=async(e,t)=>{i(!0),o(null);let r=await e();i(!1),r.entitlements&&n(r.entitlements),r.ok?o({error:!1,text:t}):r.cancelled||o({error:!0,text:`The store could not complete that. Please try again.`})};return(0,O.jsxs)(T,{"aria-label":`store section`,children:[(0,O.jsx)(`h2`,{children:`Store`}),(0,O.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,O.jsxs)(E,{children:[(0,O.jsx)(m,{"aria-label":`buy remove ads`,disabled:r||t.removeAds,onClick:()=>s(()=>e.purchase(`removeAds`),M.removeAds),type:`button`,variant:`primary`,children:(0,O.jsx)(g,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,O.jsx)(m,{"aria-label":`buy support tip`,disabled:r,onClick:()=>s(()=>e.purchase(`supportTip`),M.supportTip),type:`button`,variant:`neutral`,children:(0,O.jsx)(g,{children:`Leave a tip`})}),(0,O.jsx)(m,{"aria-label":`restore purchases`,disabled:r,onClick:()=>s(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,O.jsx)(g,{children:`Restore purchases`})})]}),a&&(0,O.jsx)(D,{$error:a.error,children:a.text})]})},oe=c.main`
  width: min(520px, calc(100vw - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,se=c.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0 0 0.25rem;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
    font-weight: 700;
  }
`,ce=c(E)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,le=c.div`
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
`,N=c.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,P=c.li`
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
`,F=c.svg`
  display: block;
  height: 64px;
  width: 100%;
`,I=c.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,ue=c.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,L=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},R=c.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,de=c.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,z=({label:e,danger:t=!1,children:n})=>(0,O.jsxs)(`div`,{children:[(0,O.jsx)(R,{$danger:t,children:e}),(0,O.jsx)(de,{children:n})]}),B=c.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,V=i`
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
`,H=c.button`
  ${V}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,U=c.div`
  ${V}
`,W=c.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,G=c.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,K=c.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,q=c.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,J=c.div`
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
`,Y=({icon:e,label:t,value:n,danger:r=!1,inline:i,children:a})=>{let[o,s]=(0,x.useState)(!1);return i?(0,O.jsx)(B,{children:(0,O.jsxs)(U,{$danger:r,children:[(0,O.jsx)(W,{"aria-hidden":`true`,children:e}),(0,O.jsx)(G,{children:t}),i]})}):(0,O.jsxs)(B,{children:[(0,O.jsxs)(H,{$danger:r,"aria-expanded":o,"aria-label":`${t} settings`,onClick:()=>s(e=>!e),type:`button`,children:[(0,O.jsx)(W,{"aria-hidden":`true`,children:e}),(0,O.jsx)(G,{children:t}),n!=null&&n!==``&&(0,O.jsx)(K,{children:n}),(0,O.jsx)(q,{$open:o,"aria-hidden":`true`,children:`›`})]}),o&&(0,O.jsx)(J,{children:a})]})},X=({game:e,onReset:n,onResetByteFoundry:i,onRestartPurge:s,onSandboxOpened:c,themePreference:d=`system`,onThemePreferenceChange:y})=>{let S=u(e.state),C=!!e.sandboxActive,w=e.supporterUnlocked,k=!C,[A,j]=(0,x.useState)(``),[M,R]=(0,x.useState)(null),[de,B]=(0,x.useState)(!1),[V,H]=(0,x.useState)(!1),U=e.state.era?.count??0,W=e.state.eons?.balance??0,G=r(e.state),K=t(e.state),q=e.state.purge?.points??0,J=e=>e===1?`Kernel`:`Kernels`,X=l(e.state,{kind:`rebootReached`}),fe=l(e.state,{kind:`googolReached`}),pe=l(e.state,{kind:`storageUnlocked`}),Z=e.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(Z.pinnedIds??[]),$=Z.history??[],me=$.filter(e=>Q.has(e.id)),he=w?$:$.slice(0,1),ge=t=>{t.preventDefault();let n=e.redeemUnlockCode(A);n.ok?(j(``),R({error:!1,text:n.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):R({error:!0,text:`That code is not valid.`})},_e=t=>{let n=window.prompt(`Rename save slot`,t.name);n!=null&&e.renameSaveSlot(t.id,n)},ve=t=>{S&&t.isActive||window.confirm(v(t))&&e.clearSlot(t.id)},ye=()=>{S||window.confirm(h())&&e.eraseAllSaveProgress()},be=()=>{r(e.state)&&(e.actions.eraAscend(),H(!1))},xe=!!p().iapAvailable,Se=L(e.opsSamples??[],`money`),Ce=L(e.opsSamples??[],`prestigePoints`);return(0,O.jsxs)(oe,{children:[(0,O.jsx)(se,{children:(0,O.jsx)(`h1`,{children:`Settings`})}),(0,O.jsxs)(z,{label:`Game`,children:[!C&&(0,O.jsx)(Y,{icon:`🧪`,label:`Sandbox`,children:(0,O.jsx)(ie,{changeSandbox:e.changeSandbox,onOpened:c,slotId:e.savesMeta?.activeSlotId??`0`},e.savesMeta?.activeSlotId)}),!1,k&&(0,O.jsx)(Y,{icon:`💛`,label:`Supporter`,value:w?`Unlocked`:`Free`,children:(0,O.jsxs)(T,{"aria-label":`supporter pack section`,children:[(0,O.jsx)(`h2`,{children:`Supporter pack`}),(0,O.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),w?(0,O.jsxs)(D,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(I,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,O.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,O.jsxs)(ee,{onSubmit:ge,children:[(0,O.jsx)(te,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>j(e.target.value),placeholder:`Enter unlock code`,value:A}),(0,O.jsx)(m,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,O.jsx)(g,{children:`Redeem code`})})]})]}),M&&(0,O.jsx)(D,{$error:M.error,children:M.text})]})}),!C&&(0,O.jsx)(Y,{icon:`💾`,label:`Save slots`,value:e.saveSlots?.find(e=>e.isActive)?.name,children:(0,O.jsxs)(T,{"aria-label":`save slots section`,children:[(0,O.jsx)(`h2`,{children:`Save slots`}),(0,O.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(e.saveSlots??[]).map(t=>(0,O.jsxs)(ce,{$active:t.isActive,children:[(0,O.jsxs)(le,{children:[(0,O.jsxs)(`strong`,{children:[t.name,t.isActive?` · active`:``]}),(0,O.jsx)(`span`,{children:t.unlocked?t.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:k?`Locked — unlock Supporter pack`:`Locked`})]}),t.unlocked&&(0,O.jsxs)(E,{children:[!t.isActive&&(0,O.jsx)(m,{"aria-label":`switch to ${t.name}`,disabled:!1,onClick:()=>e.switchSaveSlot(t.id),title:void 0,type:`button`,variant:`primary`,children:(0,O.jsx)(g,{children:`Play`})}),(0,O.jsx)(m,{"aria-label":`rename ${t.name}`,onClick:()=>_e(t),type:`button`,variant:`neutral`,children:(0,O.jsx)(g,{children:`Rename`})}),(0,O.jsx)(m,{"aria-label":`clear ${t.name}`,disabled:S&&t.isActive,onClick:()=>ve(t),title:S&&t.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(g,{children:`Clear…`})})]})]},t.id))]})}),X&&(0,O.jsx)(Y,{icon:`⏻`,label:`Reboot`,value:`${W} ${J(W)}`,children:(0,O.jsxs)(T,{"aria-label":`reboot section`,children:[(0,O.jsx)(`h2`,{children:`Reboot`}),(0,O.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Reboots`}),(0,O.jsx)(`strong`,{children:U})]}),(0,O.jsxs)(E,{children:[(0,O.jsx)(`span`,{children:`Kernels`}),(0,O.jsxs)(`strong`,{children:[W,` `,J(W)]})]}),(0,O.jsx)(`p`,{children:G?`Ready — next Reboot awards ${K} ${J(K)}.`:`Requires 1 Googol PP unspent (you have ${f(q)} PP).`}),(0,O.jsx)(m,{"aria-label":G?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!G,onClick:()=>H(!0),type:`button`,variant:`prestige`,children:(0,O.jsx)(g,{children:`⏻ Reboot…`})})]})}),fe&&(0,O.jsx)(Y,{icon:`📜`,label:`System log`,value:w?`${$.length}`:`🔒`,children:(0,O.jsxs)(T,{"aria-label":`system log section`,children:[(0,O.jsx)(`h2`,{children:`System log`}),w?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),me.length>0&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(I,{children:`Pinned`}),(0,O.jsx)(N,{"aria-label":`pinned purge entries`,children:me.map(t=>(0,O.jsxs)(P,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,t.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,t.pointsAwarded,` PP · `,a(t.moneyBits)]})})]}),(0,O.jsx)(m,{"aria-label":`unpin purge ${t.purgeNumber}`,onClick:()=>e.actions.unpinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(g,{children:`Unpin`})})]},`pin-${t.id}`))})]}),(0,O.jsx)(I,{children:`Recent history`}),he.length===0?(0,O.jsx)(I,{children:`No purges recorded yet.`}):(0,O.jsx)(N,{"aria-label":`system log history`,children:he.map(t=>(0,O.jsxs)(P,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,t.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,t.pointsAwarded,` PP · `,o(t.moneyBits)]})})]}),Q.has(t.id)?(0,O.jsx)(m,{"aria-label":`unpin purge ${t.purgeNumber}`,onClick:()=>e.actions.unpinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(g,{children:`Unpin`})}):(0,O.jsx)(m,{"aria-label":`pin purge ${t.purgeNumber}`,disabled:Q.size>=10,onClick:()=>e.actions.pinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(g,{children:`Pin`})})]},t.id))})]}):(0,O.jsxs)(I,{children:[`History still records in the background.`,k&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),pe&&(0,O.jsx)(Y,{icon:`📈`,label:`Task Manager`,value:w?null:`🔒`,children:(0,O.jsxs)(T,{"aria-label":`task manager section`,children:[(0,O.jsx)(`h2`,{children:`Task Manager`}),w?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,a(e.state.resources?.base??0),` · PP: `,e.state.purge?.points??0]}),(0,O.jsx)(I,{children:`Bits`}),(0,O.jsx)(F,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:Se||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,O.jsx)(I,{children:`Purge Points`}),(0,O.jsx)(F,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:Ce||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,O.jsx)(I,{children:k?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,O.jsxs)(z,{label:`Data`,children:[!1,!C&&(0,O.jsx)(Y,{icon:`🗄`,label:`Backup / Restore`,children:(0,O.jsx)(ne,{game:e})}),xe&&(0,O.jsx)(Y,{icon:`🛒`,label:`Store`,children:(0,O.jsx)(ae,{})}),(0,O.jsx)(Y,{icon:`ℹ`,label:`About`,children:(0,O.jsxs)(T,{"aria-label":`about section`,children:[(0,O.jsx)(`h2`,{children:`About`}),(0,O.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,O.jsx)(Y,{icon:`⚖`,label:`Legal`,children:(0,O.jsx)(re,{})})]}),(0,O.jsx)(z,{label:`Display`,children:(0,O.jsx)(Y,{icon:`🎨`,inline:(0,O.jsx)(ue,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,O.jsx)(m,{"aria-label":`use ${e} theme`,"aria-pressed":d===e,onClick:()=>y?.(e),type:`button`,variant:d===e?`primary`:`neutral`,children:(0,O.jsx)(g,{children:t})},e))}),label:`Theme`})}),(0,O.jsx)(z,{danger:!0,label:`Danger zone`,children:(0,O.jsx)(Y,{danger:!0,icon:`⚠`,label:C?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,O.jsxs)(T,{"aria-label":`danger zone`,children:[(0,O.jsx)(`h2`,{children:`Danger zone`}),(0,O.jsx)(`p`,{children:C?`Reset Sandbox progress and start from the Byte Foundry.`:(0,O.jsxs)(O.Fragment,{children:[`Erase the `,(0,O.jsx)(`strong`,{children:`active`}),` save (“`,e.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,O.jsxs)(m,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:S,onClick:n,title:S?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,O.jsxs)(g,{children:[`↺ `,C?`Reset Sandbox…`:`Reset active save…`]}),(0,O.jsx)(b,{id:`settings-reset-description`,children:C?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),e.state.intro?.mainGameUnlocked&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,O.jsx)(m,{"aria-label":`Restart current Purge`,disabled:S,onClick:s,title:S?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(g,{children:`↺ Restart current Purge…`})})]}),(0,O.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,O.jsxs)(m,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:S,onClick:i,title:S?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,O.jsx)(g,{children:`↺ Reformat Byte Foundry…`}),(0,O.jsx)(b,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),!C&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,O.jsx)(m,{"aria-label":`Erase all save progress`,disabled:S||!1,onClick:ye,title:S?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(g,{children:`Erase all save progress…`})})]})]})})}),(0,O.jsxs)(_,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>H(!1),onConfirm:be,open:V,title:`Reboot?`,children:[(0,O.jsxs)(`p`,{children:[`Awards `,K,` `,J(K),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{X as default};