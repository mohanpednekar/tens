import{L as e,t}from"./Switch-CAAvvlAD.js";import{a as n,i as r,l as i,n as a}from"./index-BQfiwdZ_.js";import{r as o,t as s}from"./react-DvXU6kJ2.js";import{Qs as c,Zs as l,aa as u,dt as d,gt as f,hi as p,oc as m,ot as h,qn as g,r as _,rc as v,sc as y,t as b,tc as x,ya as ee}from"./StatCard-Ds-MqWjE.js";import{n as S}from"./ConfirmDialog-CHQnMnOW.js";var C=o(s(),1),w=`https://mohanpednekar.github.io/tens/`,T=`${w}privacy.html`,E=`${w}terms.html`,D=y(b)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,O=y.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,te=y.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ne=y.input`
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
`,k=y.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,A=v(),j=y.textarea`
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
`,M={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},re=({game:e})=>{let[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(null),a=(0,C.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},u=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:M[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,A.jsxs)(D,{"aria-label":`manual save section`,children:[(0,A.jsx)(`h2`,{children:`Backup / Restore`}),(0,A.jsx)(j,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,A.jsxs)(O,{children:[(0,A.jsx)(l,{onClick:o,type:`button`,children:(0,A.jsx)(c,{children:`Copy save`})}),(0,A.jsx)(l,{onClick:s,type:`button`,children:(0,A.jsx)(c,{children:`Download file`})}),(0,A.jsx)(l,{onClick:()=>a.current?.click(),type:`button`,children:(0,A.jsx)(c,{children:`Choose file…`})}),(0,A.jsx)(l,{onClick:()=>u(t),type:`button`,children:(0,A.jsx)(c,{children:`Import`})}),(0,A.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,A.jsx)(k,{$error:r.error,children:r.text})]})},N=y.div`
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
`,ie=({onTermsSkimmed:e})=>{let t=(0,C.useRef)(null),n=(0,C.useRef)(!1),r=(0,C.useRef)(e);return r.current=e,(0,C.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?n.current=!0:(n.current&&Date.now()-t.current<=3e3&&r.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,A.jsxs)(D,{"aria-label":`legal section`,children:[(0,A.jsx)(`h2`,{children:`Legal`}),(0,A.jsxs)(N,{children:[(0,A.jsx)(`a`,{href:T,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,A.jsx)(`a`,{href:E,onClick:()=>{t.current=Date.now(),n.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ae=({changeSandbox:e,onOpened:t,slotId:n})=>{let[r,i]=(0,C.useState)(!1),[o,s]=(0,C.useState)(!0),[u,d]=(0,C.useState)(!1),[f,p]=(0,C.useState)(!1),[m,h]=(0,C.useState)(``),[g,_]=(0,C.useState)(!1);(0,C.useEffect)(()=>{let e=!0;return Promise.all([a(n),{sandbox:!0}]).then(([t,n])=>{e&&(i(!!t),s(!!n.sandbox),d(!0))}).catch(()=>{e&&h(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n]);let v=async n=>{_(!1),p(!0),h(``);let r=await e(n);p(!1),r.ok?t?.():r.reason===`sandbox_exists`?i(!0):h(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,A.jsxs)(D,{"aria-label":`sandbox section`,children:[(0,A.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),u&&o&&(0,A.jsxs)(O,{children:[r&&(0,A.jsx)(l,{disabled:f,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,A.jsx)(c,{children:`Resume Sandbox`})}),(0,A.jsx)(l,{disabled:f,onClick:()=>r?_(!0):v(`fork`),type:`button`,variant:r?`neutral`:`primary`,children:(0,A.jsx)(c,{children:r?`Replace Sandbox…`:`Fork current save`})})]}),u&&!1,m&&(0,A.jsx)(k,{$error:!0,role:`status`,children:m}),(0,A.jsx)(S,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>_(!1),onConfirm:()=>v(`replace`),open:g,title:`Replace Sandbox?`,children:(0,A.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},P={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},oe=({service:t=e()})=>{let[n,r]=(0,C.useState)({removeAds:!1}),[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(null);if((0,C.useEffect)(()=>{if(!t.iapAvailable)return;let e=!0;return t.getEntitlements().then(t=>{e&&r(t)}),()=>{e=!1}},[t]),!t.iapAvailable)return null;let u=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,A.jsxs)(D,{"aria-label":`store section`,children:[(0,A.jsx)(`h2`,{children:`Store`}),(0,A.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,A.jsxs)(O,{children:[(0,A.jsx)(l,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>u(()=>t.purchase(`removeAds`),P.removeAds),type:`button`,variant:`primary`,children:(0,A.jsx)(c,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,A.jsx)(l,{"aria-label":`buy support tip`,disabled:i,onClick:()=>u(()=>t.purchase(`supportTip`),P.supportTip),type:`button`,variant:`neutral`,children:(0,A.jsx)(c,{children:`Leave a tip`})}),(0,A.jsx)(l,{"aria-label":`restore purchases`,disabled:i,onClick:()=>u(()=>t.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,A.jsx)(c,{children:`Restore purchases`})})]}),o&&(0,A.jsx)(k,{$error:o.error,children:o.text})]})},se=y.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,ce=y(O)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,le=y.div`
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
`,ue=y.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,de=y.li`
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
`,F=y.svg`
  display: block;
  height: 64px;
  width: 100%;
`,I=y.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,L=y.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,R=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},z=y.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,B=y.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,V=({label:e,danger:t=!1,children:n})=>(0,A.jsxs)(`div`,{children:[(0,A.jsx)(z,{$danger:t,children:e}),(0,A.jsx)(B,{children:n})]}),H=y.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,U=m`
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
`,W=y.button`
  ${U}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,G=y.div`
  ${U}
`,fe=y.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,pe=y.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,me=y.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,K=y.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,he=y.div`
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
`,q=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,C.useState)(!1);return i?(0,A.jsx)(H,{children:(0,A.jsxs)(G,{$danger:r,children:[(0,A.jsx)(fe,{"aria-hidden":`true`,children:e}),(0,A.jsx)(pe,{children:t}),i]})}):(0,A.jsxs)(H,{children:[(0,A.jsxs)(W,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,A.jsx)(fe,{"aria-hidden":`true`,children:e}),(0,A.jsx)(pe,{children:t}),n!=null&&n!==``&&(0,A.jsx)(me,{children:n}),(0,A.jsx)(K,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,A.jsx)(he,{children:o})]})},J=({game:a,onReset:o,onResetByteFoundry:s,onRestartPurge:m,onSandboxOpened:v,onGuideReplay:y,onResetGuides:b,replayableGuides:w=[],layoutMode:T=`auto`,onLayoutModeChange:E,themePreference:j=`system`,onThemePreferenceChange:M})=>{let N=ee(a.state),P=!!a.sandboxActive,z=a.supporterUnlocked,B=!P,[H,U]=(0,C.useState)(``),[W,G]=(0,C.useState)(null),[fe,pe]=(0,C.useState)(!1),[me,K]=(0,C.useState)(!1),he=a.state.era?.count??0,J=a.state.eons?.balance??0,Y=u(a.state),X=g(a.state),ge=a.state.purge?.points??0,Z=e=>e===1?`Kernel`:`Kernels`,_e=p(a.state,{kind:`rebootReached`}),ve=p(a.state,{kind:`googolReached`}),ye=p(a.state,{kind:`storageUnlocked`}),be=a.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(be.pinnedIds??[]),$=be.history??[],xe=$.filter(e=>Q.has(e.id)),Se=z?$:$.slice(0,1),Ce=e=>{e.preventDefault();let t=a.redeemUnlockCode(H);t.ok?(U(``),G({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):G({error:!0,text:`That code is not valid.`})},we=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&a.renameSaveSlot(e.id,t)},Te=e=>{N&&e.isActive||window.confirm(r(e))&&a.clearSlot(e.id)},Ee=()=>{N||window.confirm(n())&&a.eraseAllSaveProgress()},De=()=>{u(a.state)&&(a.actions.eraAscend(),K(!1))},Oe=!!e().iapAvailable,ke=R(a.opsSamples??[],`money`),Ae=R(a.opsSamples??[],`prestigePoints`);return(0,A.jsxs)(se,{children:[(0,A.jsx)(_,{title:`Settings`}),(0,A.jsxs)(V,{label:`Game`,children:[!P&&(0,A.jsx)(q,{icon:`🧪`,label:`Sandbox`,children:(0,A.jsx)(ae,{changeSandbox:a.changeSandbox,onOpened:v,slotId:a.savesMeta?.activeSlotId??`0`},a.savesMeta?.activeSlotId)}),!1,B&&(0,A.jsx)(q,{icon:`💛`,label:`Supporter`,value:z?`Unlocked`:`Free`,children:(0,A.jsxs)(D,{"aria-label":`supporter pack section`,children:[(0,A.jsx)(`h2`,{children:`Supporter pack`}),(0,A.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),z?(0,A.jsxs)(k,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(I,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,A.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,A.jsxs)(te,{onSubmit:Ce,children:[(0,A.jsx)(ne,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>U(e.target.value),placeholder:`Enter unlock code`,value:H}),(0,A.jsx)(l,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,A.jsx)(c,{children:`Redeem code`})})]})]}),W&&(0,A.jsx)(k,{$error:W.error,children:W.text})]})}),!P&&(0,A.jsx)(q,{icon:`💾`,label:`Save slots`,value:a.saveSlots?.find(e=>e.isActive)?.name,children:(0,A.jsxs)(D,{"aria-label":`save slots section`,children:[(0,A.jsx)(`h2`,{children:`Save slots`}),(0,A.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(a.saveSlots??[]).map(e=>(0,A.jsxs)(ce,{$active:e.isActive,children:[(0,A.jsxs)(le,{children:[(0,A.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,A.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:B?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,A.jsxs)(O,{children:[!e.isActive&&(0,A.jsx)(l,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>a.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,A.jsx)(c,{children:`Play`})}),(0,A.jsx)(l,{"aria-label":`rename ${e.name}`,onClick:()=>we(e),type:`button`,variant:`neutral`,children:(0,A.jsx)(c,{children:`Rename`})}),(0,A.jsx)(l,{"aria-label":`clear ${e.name}`,disabled:N&&e.isActive,onClick:()=>Te(e),title:N&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,A.jsx)(c,{children:`Clear…`})})]})]},e.id))]})}),_e&&(0,A.jsx)(q,{icon:`⏻`,label:`Reboot`,value:`${J} ${Z(J)}`,children:(0,A.jsxs)(D,{"aria-label":`reboot section`,children:[(0,A.jsx)(`h2`,{children:`Reboot`}),(0,A.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,A.jsxs)(O,{children:[(0,A.jsx)(`span`,{children:`Reboots`}),(0,A.jsx)(`strong`,{children:he})]}),(0,A.jsxs)(O,{children:[(0,A.jsx)(`span`,{children:`Kernels`}),(0,A.jsxs)(`strong`,{children:[J,` `,Z(J)]})]}),(0,A.jsx)(`p`,{children:Y?`Ready — next Reboot awards ${X} ${Z(X)}.`:`Requires 1 Googol PP unspent (you have ${h(ge)} PP).`}),(0,A.jsx)(l,{"aria-label":Y?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!Y,onClick:()=>K(!0),type:`button`,variant:`prestige`,children:(0,A.jsx)(c,{children:`⏻ Reboot…`})})]})}),ve&&(0,A.jsx)(q,{icon:`📜`,label:`System log`,value:z?`${$.length}`:`🔒`,children:(0,A.jsxs)(D,{"aria-label":`system log section`,children:[(0,A.jsx)(`h2`,{children:`System log`}),z?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),xe.length>0&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(I,{children:`Pinned`}),(0,A.jsx)(ue,{"aria-label":`pinned purge entries`,children:xe.map(e=>(0,A.jsxs)(de,{children:[(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,A.jsx)(`div`,{children:(0,A.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,f(e.moneyBits)]})})]}),(0,A.jsx)(l,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>a.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,A.jsx)(c,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,A.jsx)(I,{children:`Recent history`}),Se.length===0?(0,A.jsx)(I,{children:`No purges recorded yet.`}):(0,A.jsx)(ue,{"aria-label":`system log history`,children:Se.map(e=>(0,A.jsxs)(de,{children:[(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,A.jsx)(`div`,{children:(0,A.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,d(e.moneyBits)]})})]}),Q.has(e.id)?(0,A.jsx)(l,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>a.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,A.jsx)(c,{children:`Unpin`})}):(0,A.jsx)(l,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>a.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,A.jsx)(c,{children:`Pin`})})]},e.id))})]}):(0,A.jsxs)(I,{children:[`History still records in the background.`,B&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),ye&&(0,A.jsx)(q,{icon:`📈`,label:`Task Manager`,onOpen:()=>a.actions.recordEasterEgg?.(`taskManagerOpened`),value:z?null:`🔒`,children:(0,A.jsxs)(D,{"aria-label":`task manager section`,children:[(0,A.jsx)(`h2`,{children:`Task Manager`}),z?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,f(a.state.resources?.base??0),` · PP: `,a.state.purge?.points??0]}),(0,A.jsx)(I,{children:`Bits`}),(0,A.jsx)(F,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,A.jsx)(`path`,{d:ke||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,A.jsx)(I,{children:`Purge Points`}),(0,A.jsx)(F,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,A.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,A.jsx)(I,{children:B?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,A.jsxs)(V,{label:`Data`,children:[!1,!P&&(0,A.jsx)(q,{icon:`🗄`,label:`Backup / Restore`,children:(0,A.jsx)(re,{game:a})}),Oe&&(0,A.jsx)(q,{icon:`🛒`,label:`Store`,children:(0,A.jsx)(oe,{})}),(0,A.jsx)(q,{icon:`ℹ`,label:`About`,children:(0,A.jsxs)(D,{"aria-label":`about section`,children:[(0,A.jsx)(`h2`,{children:`About`}),(0,A.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,A.jsx)(q,{icon:`⚖`,label:`Legal`,children:(0,A.jsx)(ie,{onTermsSkimmed:()=>a.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,A.jsxs)(V,{label:`Display`,children:[(0,A.jsx)(q,{icon:`🎨`,inline:(0,A.jsx)(L,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,A.jsx)(l,{"aria-label":`use ${e} theme`,"aria-pressed":j===e,onClick:()=>M?.(e),type:`button`,variant:j===e?`primary`:`neutral`,children:(0,A.jsx)(c,{children:t})},e))}),label:`Theme`}),E&&(0,A.jsx)(q,{icon:`◫`,label:`Layout`,inline:(0,A.jsx)(L,{role:`group`,"aria-label":`layout preference`,children:i.map(e=>(0,A.jsx)(l,{"aria-label":`use ${e} layout`,"aria-pressed":T===e,onClick:()=>E(e),type:`button`,variant:T===e?`primary`:`neutral`,children:(0,A.jsx)(c,{children:e[0].toUpperCase()+e.slice(1)})},e))})}),y&&(0,A.jsx)(q,{icon:`📖`,label:`Guides`,children:(0,A.jsxs)(D,{"aria-label":`Guide controls`,children:[(0,A.jsxs)(O,{children:[(0,A.jsx)(`span`,{children:`Skip all guides`}),(0,A.jsx)(t,{"aria-label":`Skip all guides`,$on:!!a.state.guides?.skipAll,"aria-pressed":!!a.state.guides?.skipAll,onClick:()=>a.actions.setSkipAllGuides(!a.state.guides?.skipAll)})]}),w.map(e=>(0,A.jsxs)(O,{children:[(0,A.jsx)(`span`,{children:e.steps[0].title}),(0,A.jsx)(l,{"aria-label":`Replay ${e.steps[0].title} guide`,onClick:()=>y(e.id),type:`button`,variant:`ghost`,children:`▶ Replay`})]},e.id)),(0,A.jsx)(l,{onClick:b,type:`button`,variant:`neutral`,children:`Reset guides`})]})})]}),(0,A.jsx)(V,{danger:!0,label:`Danger zone`,children:(0,A.jsx)(q,{danger:!0,icon:`⚠`,label:P?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,A.jsxs)(D,{"aria-label":`danger zone`,children:[(0,A.jsx)(`h2`,{children:`Danger zone`}),(0,A.jsx)(`p`,{children:P?`Reset Sandbox progress and start from the Byte Foundry.`:(0,A.jsxs)(A.Fragment,{children:[`Erase the `,(0,A.jsx)(`strong`,{children:`active`}),` save (“`,a.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,A.jsxs)(l,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:N,onClick:o,title:N?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,A.jsxs)(c,{children:[`↺ `,P?`Reset Sandbox…`:`Reset active save…`]}),(0,A.jsx)(x,{id:`settings-reset-description`,children:P?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),a.state.intro?.mainGameUnlocked&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,A.jsx)(l,{"aria-label":`Restart current Purge`,disabled:N,onClick:m,title:N?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,A.jsx)(c,{children:`↺ Restart current Purge…`})})]}),(0,A.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,A.jsxs)(l,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:N,onClick:s,title:N?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,A.jsx)(c,{children:`↺ Reformat Byte Foundry…`}),(0,A.jsx)(x,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),!P&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,A.jsx)(l,{"aria-label":`Erase all save progress`,disabled:N||!1,onClick:Ee,title:N?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,A.jsx)(c,{children:`Erase all save progress…`})})]})]})})}),(0,A.jsxs)(S,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>K(!1),onConfirm:De,open:me,title:`Reboot?`,children:[(0,A.jsxs)(`p`,{children:[`Awards `,X,` `,Z(X),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,A.jsxs)(`p`,{children:[(0,A.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,A.jsxs)(`p`,{children:[(0,A.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{J as default};