import{A as e,D as t,O as n,a as r,i,k as a,l as o,n as s,u as c}from"./index-CrzaB30s.js";import{i as l,t as u}from"./react-sySUN5R7.js";import{Ko as d,Uo as f,Vo as p,Wo as m,Zn as ee,ea as h,f as g,fa as te,n as ne,nc as _,o as v,s as y,tc as b,u as re,yi as x}from"./PageHeader-DnzcU0Dk.js";import{t as S}from"./StatCard-B4J2rPl8.js";var C=l(u(),1),w=g(),T=_.input`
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
`,E=_.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ie({seconds:e,onCommit:t}){let n=(0,C.useRef)(null),[r,i]=(0,C.useState)(null),a=r??e;return(0,C.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(T,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,w.jsxs)(E,{"aria-hidden":`true`,children:[(0,w.jsxs)(`span`,{children:[3,` s`]}),(0,w.jsxs)(`strong`,{children:[a,` s`]}),(0,w.jsxs)(`span`,{children:[15,` s`]})]})]})}var D=_(S)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,O=_.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ae=_.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,oe=_.input`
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
`,k=_.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,A=_.textarea`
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
`,j={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},se=({game:e})=>{let[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(null),a=(0,C.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-save.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy save instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:j[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,w.jsxs)(D,{"aria-label":`manual save section`,children:[(0,w.jsx)(`h2`,{children:`Backup / Restore`}),(0,w.jsx)(A,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,w.jsxs)(O,{children:[(0,w.jsx)(v,{onClick:o,type:`button`,children:(0,w.jsx)(y,{children:`Copy save`})}),(0,w.jsx)(v,{onClick:s,type:`button`,children:(0,w.jsx)(y,{children:`Download file`})}),(0,w.jsx)(v,{onClick:()=>a.current?.click(),type:`button`,children:(0,w.jsx)(y,{children:`Choose file…`})}),(0,w.jsx)(v,{onClick:()=>c(t),type:`button`,children:(0,w.jsx)(y,{children:`Import`})}),(0,w.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,w.jsx)(k,{$error:r.error,children:r.text})]})},M=_.div`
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
`,ce=({onTermsSkimmed:t})=>{let n=(0,C.useRef)(null),r=(0,C.useRef)(!1),i=(0,C.useRef)(t);return i.current=t,(0,C.useEffect)(()=>{let e=()=>{n.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-n.current<=3e3&&i.current?.(),n.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,w.jsxs)(D,{"aria-label":`legal section`,children:[(0,w.jsx)(`h2`,{children:`Legal`}),(0,w.jsxs)(M,{children:[(0,w.jsx)(`a`,{href:a,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,w.jsx)(`a`,{href:e,onClick:()=>{n.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},le=({changeSandbox:e,onOpened:n,slotId:r})=>{let[i,a]=(0,C.useState)(!1),[o,c]=(0,C.useState)(!0),[l,u]=(0,C.useState)(!1),[d,f]=(0,C.useState)(!1),[p,m]=(0,C.useState)(``),[ee,h]=(0,C.useState)(!1);(0,C.useEffect)(()=>{let e=!0;return Promise.all([s(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let g=async t=>{h(!1),f(!0),m(``);let r=await e(t);f(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,w.jsxs)(D,{"aria-label":`sandbox section`,children:[(0,w.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&o&&(0,w.jsxs)(O,{children:[i&&(0,w.jsx)(v,{disabled:d,onClick:()=>g(`resume`),type:`button`,variant:`primary`,children:(0,w.jsx)(y,{children:`Resume Sandbox`})}),(0,w.jsx)(v,{disabled:d,onClick:()=>i?h(!0):g(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,w.jsx)(y,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),l&&!1,p&&(0,w.jsx)(k,{$error:!0,role:`status`,children:p}),(0,w.jsx)(t,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>h(!1),onConfirm:()=>g(`replace`),open:ee,title:`Replace Sandbox?`,children:(0,w.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},N={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ue=({service:e=n()})=>{let[t,r]=(0,C.useState)({removeAds:!1}),[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(null);if((0,C.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,w.jsxs)(D,{"aria-label":`store section`,children:[(0,w.jsx)(`h2`,{children:`Store`}),(0,w.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(v,{"aria-label":`buy remove ads`,disabled:i||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),N.removeAds),type:`button`,variant:`primary`,children:(0,w.jsx)(y,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,w.jsx)(v,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),N.supportTip),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Leave a tip`})}),(0,w.jsx)(v,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,w.jsx)(y,{children:`Restore purchases`})})]}),o&&(0,w.jsx)(k,{$error:o.error,children:o.text})]})},de=_.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,fe=_(O)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,pe=_.div`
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
`,me=_.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,he=_.li`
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
`,P=_.svg`
  display: block;
  height: 64px;
  width: 100%;
`,F=_.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,I=_.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,L=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},R=_.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,z=_.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,B=({label:e,danger:t=!1,children:n})=>(0,w.jsxs)(`div`,{children:[(0,w.jsx)(R,{$danger:t,children:e}),(0,w.jsx)(z,{children:n})]}),V=_.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,H=b`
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
`,U=_.button`
  ${H}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,ge=_.div`
  ${H}
`,_e=_.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,W=_.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,G=_.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ve=_.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,K=_.div`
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
`,q=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,C.useState)(!1);return i?(0,w.jsx)(V,{children:(0,w.jsxs)(ge,{$danger:r,children:[(0,w.jsx)(_e,{"aria-hidden":`true`,children:e}),(0,w.jsx)(W,{children:t}),i]})}):(0,w.jsxs)(V,{children:[(0,w.jsxs)(U,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,w.jsx)(_e,{"aria-hidden":`true`,children:e}),(0,w.jsx)(W,{children:t}),n!=null&&n!==``&&(0,w.jsx)(G,{children:n}),(0,w.jsx)(ve,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,w.jsx)(K,{children:o})]})},J=({achievementNotificationSeconds:e,onAchievementNotificationSecondsChange:a,game:s,gameHaptics:l,onReset:u,onResetByteFoundry:g,onRestartPurge:_,onSandboxOpened:b,layoutMode:S=`auto`,onLayoutModeChange:T,themePreference:E=`system`,onThemePreferenceChange:A})=>{let j=te(s.state),M=!!s.sandboxActive,N=s.supporterUnlocked,R=!M,[z,V]=(0,C.useState)(``),[H,U]=(0,C.useState)(null),[ge,_e]=(0,C.useState)(!1),[W,G]=(0,C.useState)(!1),ve=s.state.era?.count??0,K=s.state.eons?.balance??0,J=h(s.state),Y=ee(s.state),ye=s.state.purge?.points??0,X=e=>e===1?`Kernel`:`Kernels`,be=x(s.state,{kind:`rebootReached`}),xe=x(s.state,{kind:`googolReached`}),Se=x(s.state,{kind:`storageUnlocked`}),Ce=s.state.prestigeMuseum??{history:[],pinnedIds:[]},Z=new Set(Ce.pinnedIds??[]),Q=Ce.history??[],$=Q.filter(e=>Z.has(e.id)),we=N?Q:Q.slice(0,1),Te=e=>{e.preventDefault();let t=s.redeemUnlockCode(z);t.ok?(V(``),U({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):U({error:!0,text:`That code is not valid.`})},Ee=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&s.renameSaveSlot(e.id,t)},De=e=>{j&&e.isActive||window.confirm(i(e))&&s.clearSlot(e.id)},Oe=()=>{j||window.confirm(r())&&s.eraseAllSaveProgress()},ke=()=>{h(s.state)&&(s.actions.eraAscend(),G(!1))},Ae=!!n().iapAvailable,je=L(s.opsSamples??[],`money`),Me=L(s.opsSamples??[],`prestigePoints`);return(0,w.jsxs)(de,{children:[(0,w.jsx)(ne,{title:`Settings`}),(0,w.jsxs)(B,{label:`Game`,children:[!M&&(0,w.jsx)(q,{icon:`🧪`,label:`Sandbox`,children:(0,w.jsx)(le,{changeSandbox:s.changeSandbox,onOpened:b,slotId:s.savesMeta?.activeSlotId??`0`},s.savesMeta?.activeSlotId)}),!1,R&&(0,w.jsx)(q,{icon:`💛`,label:`Supporter`,value:N?`Unlocked`:`Free`,children:(0,w.jsxs)(D,{"aria-label":`supporter pack section`,children:[(0,w.jsx)(`h2`,{children:`Supporter pack`}),(0,w.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),N?(0,w.jsxs)(k,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(F,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,w.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,w.jsxs)(ae,{onSubmit:Te,children:[(0,w.jsx)(oe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>V(e.target.value),placeholder:`Enter unlock code`,value:z}),(0,w.jsx)(v,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,w.jsx)(y,{children:`Redeem code`})})]})]}),H&&(0,w.jsx)(k,{$error:H.error,children:H.text})]})}),!M&&(0,w.jsx)(q,{icon:`💾`,label:`Save slots`,value:s.saveSlots?.find(e=>e.isActive)?.name,children:(0,w.jsxs)(D,{"aria-label":`save slots section`,children:[(0,w.jsx)(`h2`,{children:`Save slots`}),(0,w.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(s.saveSlots??[]).map(e=>(0,w.jsxs)(fe,{$active:e.isActive,children:[(0,w.jsxs)(pe,{children:[(0,w.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,w.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:R?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,w.jsxs)(O,{children:[!e.isActive&&(0,w.jsx)(v,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>s.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,w.jsx)(y,{children:`Play`})}),(0,w.jsx)(v,{"aria-label":`rename ${e.name}`,onClick:()=>Ee(e),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Rename`})}),(0,w.jsx)(v,{"aria-label":`clear ${e.name}`,disabled:j&&e.isActive,onClick:()=>De(e),title:j&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(y,{children:`Clear…`})})]})]},e.id))]})}),be&&(0,w.jsx)(q,{icon:`⏻`,label:`Reboot`,value:`${K} ${X(K)}`,children:(0,w.jsxs)(D,{"aria-label":`reboot section`,children:[(0,w.jsx)(`h2`,{children:`Reboot`}),(0,w.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Reboots`}),(0,w.jsx)(`strong`,{children:ve})]}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Kernels`}),(0,w.jsxs)(`strong`,{children:[K,` `,X(K)]})]}),(0,w.jsx)(`p`,{children:J?`Ready — next Reboot awards ${Y} ${X(Y)}.`:`Requires 1 Googol PP unspent (you have ${p(ye)} PP).`}),(0,w.jsx)(v,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,w.jsx)(y,{children:`⏻ Reboot…`})})]})}),xe&&(0,w.jsx)(q,{icon:`📜`,label:`System log`,value:N?`${Q.length}`:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`system log section`,children:[(0,w.jsx)(`h2`,{children:`System log`}),N?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),$.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(F,{children:`Pinned`}),(0,w.jsx)(me,{"aria-label":`pinned purge entries`,children:$.map(e=>(0,w.jsxs)(he,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,m(e.moneyBits)]})})]}),(0,w.jsx)(v,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>s.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,w.jsx)(F,{children:`Recent history`}),we.length===0?(0,w.jsx)(F,{children:`No purges recorded yet.`}):(0,w.jsx)(me,{"aria-label":`system log history`,children:we.map(e=>(0,w.jsxs)(he,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,f(e.moneyBits)]})})]}),Z.has(e.id)?(0,w.jsx)(v,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>s.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Unpin`})}):(0,w.jsx)(v,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Z.size>=10,onClick:()=>s.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(y,{children:`Pin`})})]},e.id))})]}):(0,w.jsxs)(F,{children:[`History still records in the background.`,R&&` Unlock Supporter to browse past purges and pin up to 10.`,Q.length>0&&` Latest: Purge #${Q[0].purgeNumber} (+${Q[0].pointsAwarded} PP).`]})]})}),Se&&(0,w.jsx)(q,{icon:`📈`,label:`Task Manager`,onOpen:()=>s.actions.recordEasterEgg?.(`taskManagerOpened`),value:N?null:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`task manager section`,children:[(0,w.jsx)(`h2`,{children:`Task Manager`}),N?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,m(s.state.resources?.base??0),` · PP: `,s.state.purge?.points??0]}),(0,w.jsx)(F,{children:`Bits`}),(0,w.jsx)(P,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:je||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,w.jsx)(F,{children:`Purge Points`}),(0,w.jsx)(P,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:Me||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,w.jsx)(F,{children:R?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,w.jsxs)(B,{label:`Data`,children:[!1,!M&&(0,w.jsx)(q,{icon:`🗄`,label:`Backup / Restore`,children:(0,w.jsx)(se,{game:s})}),Ae&&(0,w.jsx)(q,{icon:`🛒`,label:`Store`,children:(0,w.jsx)(ue,{})}),(0,w.jsx)(q,{icon:`ℹ`,label:`About`,children:(0,w.jsxs)(D,{"aria-label":`about section`,children:[(0,w.jsx)(`h2`,{children:`About`}),(0,w.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,w.jsx)(q,{icon:`⚖`,label:`Legal`,children:(0,w.jsx)(ce,{onTermsSkimmed:()=>s.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,w.jsxs)(B,{label:`Display`,children:[l?.supported&&(0,w.jsx)(q,{icon:`◈`,label:`Haptics`,inline:(0,w.jsx)(o,{$on:l.enabled,"aria-label":`Haptics`,"aria-pressed":l.enabled,onClick:()=>l.change(!l.enabled)})}),d.enabled&&a&&(0,w.jsx)(q,{icon:`🏆`,label:`Achievement notifications`,value:`${e} s`,children:(0,w.jsxs)(D,{"aria-label":`achievement notification settings`,children:[(0,w.jsx)(`h2`,{children:`Achievement notifications`}),(0,w.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,w.jsx)(ie,{seconds:e,onCommit:a})]})}),(0,w.jsx)(q,{icon:`🎨`,inline:(0,w.jsx)(I,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,w.jsx)(v,{"aria-label":`use ${e} theme`,"aria-pressed":E===e,onClick:()=>A?.(e),type:`button`,variant:E===e?`primary`:`neutral`,children:(0,w.jsx)(y,{children:t})},e))}),label:`Theme`}),T&&(0,w.jsx)(q,{icon:`◫`,label:`Layout`,inline:(0,w.jsx)(I,{role:`group`,"aria-label":`layout preference`,children:c.map(e=>(0,w.jsx)(v,{"aria-label":`use ${e} layout`,"aria-pressed":S===e,onClick:()=>T(e),type:`button`,variant:S===e?`primary`:`neutral`,children:(0,w.jsx)(y,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,w.jsx)(B,{danger:!0,label:`Danger zone`,children:(0,w.jsx)(q,{danger:!0,icon:`⚠`,label:M?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,w.jsxs)(D,{"aria-label":`danger zone`,children:[(0,w.jsx)(`h2`,{children:`Danger zone`}),(0,w.jsx)(`p`,{children:M?`Reset Sandbox progress and start from the Byte Foundry.`:(0,w.jsxs)(w.Fragment,{children:[`Erase the `,(0,w.jsx)(`strong`,{children:`active`}),` save (“`,s.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,w.jsxs)(v,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:j,onClick:u,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,w.jsxs)(y,{children:[`↺ `,M?`Reset Sandbox…`:`Reset active save…`]}),(0,w.jsx)(re,{id:`settings-reset-description`,children:M?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),s.state.intro?.mainGameUnlocked&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,w.jsx)(v,{"aria-label":`Restart current Purge`,disabled:j,onClick:_,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(y,{children:`↺ Restart current Purge…`})})]}),(0,w.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,w.jsxs)(v,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:j,onClick:g,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,w.jsx)(y,{children:`↺ Reformat Byte Foundry…`}),(0,w.jsx)(re,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!M&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,w.jsx)(v,{"aria-label":`Erase all save progress`,disabled:j||!1,onClick:Oe,title:j?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(y,{children:`Erase all save progress…`})})]})]})})}),(0,w.jsxs)(t,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:ke,open:W,title:`Reboot?`,children:[(0,w.jsxs)(`p`,{children:[`Awards `,Y,` `,X(Y),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{J as default};