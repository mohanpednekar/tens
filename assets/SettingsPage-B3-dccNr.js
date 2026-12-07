import{A as e,D as t,O as n,a as r,i,k as a,n as o,u as s}from"./index-CxZOprya.js";import{i as c,t as l}from"./react-sySUN5R7.js";import{$s as u,Hn as ee,Ko as d,Qs as f,Uo as p,Vo as m,Wo as h,cc as g,ea as _,ic as v,ma as te,n as ne,nc as re,sc as y,ui as b}from"./PageHeader-CUI7OvIx.js";import{t as x}from"./StatCard-C5sVuxGz.js";var S=c(l(),1),C=v(),w=g.input`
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
`,T=g.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ie({seconds:e,onCommit:t}){let n=(0,S.useRef)(null),[r,i]=(0,S.useState)(null),a=r??e;return(0,S.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(w,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,C.jsxs)(T,{"aria-hidden":`true`,children:[(0,C.jsxs)(`span`,{children:[3,` s`]}),(0,C.jsxs)(`strong`,{children:[a,` s`]}),(0,C.jsxs)(`span`,{children:[15,` s`]})]})]})}var E=g(x)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,D=g.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ae=g.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,oe=g.input`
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
`,O=g.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,k=g.textarea`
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
`,A={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},se=({game:e})=>{let[t,n]=(0,S.useState)(``),[r,i]=(0,S.useState)(null),a=(0,S.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:A[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,C.jsxs)(E,{"aria-label":`manual save section`,children:[(0,C.jsx)(`h2`,{children:`Backup / Restore`}),(0,C.jsx)(k,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,C.jsxs)(D,{children:[(0,C.jsx)(f,{onClick:o,type:`button`,children:(0,C.jsx)(u,{children:`Copy save`})}),(0,C.jsx)(f,{onClick:s,type:`button`,children:(0,C.jsx)(u,{children:`Download file`})}),(0,C.jsx)(f,{onClick:()=>a.current?.click(),type:`button`,children:(0,C.jsx)(u,{children:`Choose file…`})}),(0,C.jsx)(f,{onClick:()=>c(t),type:`button`,children:(0,C.jsx)(u,{children:`Import`})}),(0,C.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,C.jsx)(O,{$error:r.error,children:r.text})]})},j=g.div`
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
`,ce=({onTermsSkimmed:t})=>{let n=(0,S.useRef)(null),r=(0,S.useRef)(!1),i=(0,S.useRef)(t);return i.current=t,(0,S.useEffect)(()=>{let e=()=>{n.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-n.current<=3e3&&i.current?.(),n.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,C.jsxs)(E,{"aria-label":`legal section`,children:[(0,C.jsx)(`h2`,{children:`Legal`}),(0,C.jsxs)(j,{children:[(0,C.jsx)(`a`,{href:a,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,C.jsx)(`a`,{href:e,onClick:()=>{n.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},le=({changeSandbox:e,onOpened:n,slotId:r})=>{let[i,a]=(0,S.useState)(!1),[s,c]=(0,S.useState)(!0),[l,ee]=(0,S.useState)(!1),[d,p]=(0,S.useState)(!1),[m,h]=(0,S.useState)(``),[g,_]=(0,S.useState)(!1);(0,S.useEffect)(()=>{let e=!0;return Promise.all([o(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),ee(!0))}).catch(()=>{e&&h(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let v=async t=>{_(!1),p(!0),h(``);let r=await e(t);p(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):h(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,C.jsxs)(E,{"aria-label":`sandbox section`,children:[(0,C.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,C.jsxs)(D,{children:[i&&(0,C.jsx)(f,{disabled:d,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,C.jsx)(u,{children:`Resume Sandbox`})}),(0,C.jsx)(f,{disabled:d,onClick:()=>i?_(!0):v(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,C.jsx)(u,{children:i?`Replace Sandbox…`:`Fork current save`})})]}),l&&!1,m&&(0,C.jsx)(O,{$error:!0,role:`status`,children:m}),(0,C.jsx)(t,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>_(!1),onConfirm:()=>v(`replace`),open:g,title:`Replace Sandbox?`,children:(0,C.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},M={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ue=({service:e=n()})=>{let[t,r]=(0,S.useState)({removeAds:!1}),[i,a]=(0,S.useState)(!1),[o,s]=(0,S.useState)(null);if((0,S.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&r(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,C.jsxs)(E,{"aria-label":`store section`,children:[(0,C.jsx)(`h2`,{children:`Store`}),(0,C.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,C.jsxs)(D,{children:[(0,C.jsx)(f,{"aria-label":`buy remove ads`,disabled:i||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),M.removeAds),type:`button`,variant:`primary`,children:(0,C.jsx)(u,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,C.jsx)(f,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>e.purchase(`supportTip`),M.supportTip),type:`button`,variant:`neutral`,children:(0,C.jsx)(u,{children:`Leave a tip`})}),(0,C.jsx)(f,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,C.jsx)(u,{children:`Restore purchases`})})]}),o&&(0,C.jsx)(O,{$error:o.error,children:o.text})]})},de=g.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,fe=g(D)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,pe=g.div`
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
`,N=g.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,P=g.li`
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
`,F=g.svg`
  display: block;
  height: 64px;
  width: 100%;
`,I=g.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,L=g.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,R=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},z=g.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,B=g.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,V=({label:e,danger:t=!1,children:n})=>(0,C.jsxs)(`div`,{children:[(0,C.jsx)(z,{$danger:t,children:e}),(0,C.jsx)(B,{children:n})]}),H=g.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,U=y`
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
`,me=g.button`
  ${U}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,he=g.div`
  ${U}
`,W=g.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,G=g.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,K=g.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,q=g.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,J=g.div`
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
`,Y=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,S.useState)(!1);return i?(0,C.jsx)(H,{children:(0,C.jsxs)(he,{$danger:r,children:[(0,C.jsx)(W,{"aria-hidden":`true`,children:e}),(0,C.jsx)(G,{children:t}),i]})}):(0,C.jsxs)(H,{children:[(0,C.jsxs)(me,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,C.jsx)(W,{"aria-hidden":`true`,children:e}),(0,C.jsx)(G,{children:t}),n!=null&&n!==``&&(0,C.jsx)(K,{children:n}),(0,C.jsx)(q,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,C.jsx)(J,{children:o})]})},X=({achievementNotificationSeconds:e,onAchievementNotificationSecondsChange:a,game:o,onReset:c,onResetByteFoundry:l,onRestartPurge:g,onSandboxOpened:v,layoutMode:y=`auto`,onLayoutModeChange:x,themePreference:w=`system`,onThemePreferenceChange:T})=>{let k=te(o.state),A=!!o.sandboxActive,j=o.supporterUnlocked,M=!A,[z,B]=(0,S.useState)(``),[H,U]=(0,S.useState)(null),[me,he]=(0,S.useState)(!1),[W,G]=(0,S.useState)(!1),K=o.state.era?.count??0,q=o.state.eons?.balance??0,J=_(o.state),X=ee(o.state),ge=o.state.purge?.points??0,Z=e=>e===1?`Kernel`:`Kernels`,_e=b(o.state,{kind:`rebootReached`}),ve=b(o.state,{kind:`googolReached`}),ye=b(o.state,{kind:`storageUnlocked`}),be=o.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(be.pinnedIds??[]),$=be.history??[],xe=$.filter(e=>Q.has(e.id)),Se=j?$:$.slice(0,1),Ce=e=>{e.preventDefault();let t=o.redeemUnlockCode(z);t.ok?(B(``),U({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):U({error:!0,text:`That code is not valid.`})},we=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},Te=e=>{k&&e.isActive||window.confirm(i(e))&&o.clearSlot(e.id)},Ee=()=>{k||window.confirm(r())&&o.eraseAllSaveProgress()},De=()=>{_(o.state)&&(o.actions.eraAscend(),G(!1))},Oe=!!n().iapAvailable,ke=R(o.opsSamples??[],`money`),Ae=R(o.opsSamples??[],`prestigePoints`);return(0,C.jsxs)(de,{children:[(0,C.jsx)(ne,{title:`Settings`}),(0,C.jsxs)(V,{label:`Game`,children:[!A&&(0,C.jsx)(Y,{icon:`🧪`,label:`Sandbox`,children:(0,C.jsx)(le,{changeSandbox:o.changeSandbox,onOpened:v,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),!1,M&&(0,C.jsx)(Y,{icon:`💛`,label:`Supporter`,value:j?`Unlocked`:`Free`,children:(0,C.jsxs)(E,{"aria-label":`supporter pack section`,children:[(0,C.jsx)(`h2`,{children:`Supporter pack`}),(0,C.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),j?(0,C.jsxs)(O,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(I,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,C.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,C.jsxs)(ae,{onSubmit:Ce,children:[(0,C.jsx)(oe,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>B(e.target.value),placeholder:`Enter unlock code`,value:z}),(0,C.jsx)(f,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,C.jsx)(u,{children:`Redeem code`})})]})]}),H&&(0,C.jsx)(O,{$error:H.error,children:H.text})]})}),!A&&(0,C.jsx)(Y,{icon:`💾`,label:`Save slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,C.jsxs)(E,{"aria-label":`save slots section`,children:[(0,C.jsx)(`h2`,{children:`Save slots`}),(0,C.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(o.saveSlots??[]).map(e=>(0,C.jsxs)(fe,{$active:e.isActive,children:[(0,C.jsxs)(pe,{children:[(0,C.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,C.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:M?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,C.jsxs)(D,{children:[!e.isActive&&(0,C.jsx)(f,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>o.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,C.jsx)(u,{children:`Play`})}),(0,C.jsx)(f,{"aria-label":`rename ${e.name}`,onClick:()=>we(e),type:`button`,variant:`neutral`,children:(0,C.jsx)(u,{children:`Rename`})}),(0,C.jsx)(f,{"aria-label":`clear ${e.name}`,disabled:k&&e.isActive,onClick:()=>Te(e),title:k&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,C.jsx)(u,{children:`Clear…`})})]})]},e.id))]})}),_e&&(0,C.jsx)(Y,{icon:`⏻`,label:`Reboot`,value:`${q} ${Z(q)}`,children:(0,C.jsxs)(E,{"aria-label":`reboot section`,children:[(0,C.jsx)(`h2`,{children:`Reboot`}),(0,C.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,C.jsxs)(D,{children:[(0,C.jsx)(`span`,{children:`Reboots`}),(0,C.jsx)(`strong`,{children:K})]}),(0,C.jsxs)(D,{children:[(0,C.jsx)(`span`,{children:`Kernels`}),(0,C.jsxs)(`strong`,{children:[q,` `,Z(q)]})]}),(0,C.jsx)(`p`,{children:J?`Ready — next Reboot awards ${X} ${Z(X)}.`:`Requires 1 Googol PP unspent (you have ${m(ge)} PP).`}),(0,C.jsx)(f,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,C.jsx)(u,{children:`⏻ Reboot…`})})]})}),ve&&(0,C.jsx)(Y,{icon:`📜`,label:`System log`,value:j?`${$.length}`:`🔒`,children:(0,C.jsxs)(E,{"aria-label":`system log section`,children:[(0,C.jsx)(`h2`,{children:`System log`}),j?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),xe.length>0&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(I,{children:`Pinned`}),(0,C.jsx)(N,{"aria-label":`pinned purge entries`,children:xe.map(e=>(0,C.jsxs)(P,{children:[(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,C.jsx)(`div`,{children:(0,C.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,h(e.moneyBits)]})})]}),(0,C.jsx)(f,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,C.jsx)(u,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,C.jsx)(I,{children:`Recent history`}),Se.length===0?(0,C.jsx)(I,{children:`No purges recorded yet.`}):(0,C.jsx)(N,{"aria-label":`system log history`,children:Se.map(e=>(0,C.jsxs)(P,{children:[(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,C.jsx)(`div`,{children:(0,C.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,p(e.moneyBits)]})})]}),Q.has(e.id)?(0,C.jsx)(f,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,C.jsx)(u,{children:`Unpin`})}):(0,C.jsx)(f,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,C.jsx)(u,{children:`Pin`})})]},e.id))})]}):(0,C.jsxs)(I,{children:[`History still records in the background.`,M&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),ye&&(0,C.jsx)(Y,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:j?null:`🔒`,children:(0,C.jsxs)(E,{"aria-label":`task manager section`,children:[(0,C.jsx)(`h2`,{children:`Task Manager`}),j?(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,h(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,C.jsx)(I,{children:`Bits`}),(0,C.jsx)(F,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,C.jsx)(`path`,{d:ke||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,C.jsx)(I,{children:`Purge Points`}),(0,C.jsx)(F,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,C.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,C.jsx)(I,{children:M?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,C.jsxs)(V,{label:`Data`,children:[!1,!A&&(0,C.jsx)(Y,{icon:`🗄`,label:`Backup / Restore`,children:(0,C.jsx)(se,{game:o})}),Oe&&(0,C.jsx)(Y,{icon:`🛒`,label:`Store`,children:(0,C.jsx)(ue,{})}),(0,C.jsx)(Y,{icon:`ℹ`,label:`About`,children:(0,C.jsxs)(E,{"aria-label":`about section`,children:[(0,C.jsx)(`h2`,{children:`About`}),(0,C.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,C.jsx)(Y,{icon:`⚖`,label:`Legal`,children:(0,C.jsx)(ce,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,C.jsxs)(V,{label:`Display`,children:[d.enabled&&a&&(0,C.jsx)(Y,{icon:`🏆`,label:`Achievement notifications`,value:`${e} s`,children:(0,C.jsxs)(E,{"aria-label":`achievement notification settings`,children:[(0,C.jsx)(`h2`,{children:`Achievement notifications`}),(0,C.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,C.jsx)(ie,{seconds:e,onCommit:a})]})}),(0,C.jsx)(Y,{icon:`🎨`,inline:(0,C.jsx)(L,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,C.jsx)(f,{"aria-label":`use ${e} theme`,"aria-pressed":w===e,onClick:()=>T?.(e),type:`button`,variant:w===e?`primary`:`neutral`,children:(0,C.jsx)(u,{children:t})},e))}),label:`Theme`}),x&&(0,C.jsx)(Y,{icon:`◫`,label:`Layout`,inline:(0,C.jsx)(L,{role:`group`,"aria-label":`layout preference`,children:s.map(e=>(0,C.jsx)(f,{"aria-label":`use ${e} layout`,"aria-pressed":y===e,onClick:()=>x(e),type:`button`,variant:y===e?`primary`:`neutral`,children:(0,C.jsx)(u,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,C.jsx)(V,{danger:!0,label:`Danger zone`,children:(0,C.jsx)(Y,{danger:!0,icon:`⚠`,label:A?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,C.jsxs)(E,{"aria-label":`danger zone`,children:[(0,C.jsx)(`h2`,{children:`Danger zone`}),(0,C.jsx)(`p`,{children:A?`Reset Sandbox progress and start from the Byte Foundry.`:(0,C.jsxs)(C.Fragment,{children:[`Erase the `,(0,C.jsx)(`strong`,{children:`active`}),` save (“`,o.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,C.jsxs)(f,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:k,onClick:c,title:k?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,C.jsxs)(u,{children:[`↺ `,A?`Reset Sandbox…`:`Reset active save…`]}),(0,C.jsx)(re,{id:`settings-reset-description`,children:A?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,C.jsx)(f,{"aria-label":`Restart current Purge`,disabled:k,onClick:g,title:k?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,C.jsx)(u,{children:`↺ Restart current Purge…`})})]}),(0,C.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,C.jsxs)(f,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:k,onClick:l,title:k?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,C.jsx)(u,{children:`↺ Reformat Byte Foundry…`}),(0,C.jsx)(re,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),!A&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,C.jsx)(f,{"aria-label":`Erase all save progress`,disabled:k||!1,onClick:Ee,title:k?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,C.jsx)(u,{children:`Erase all save progress…`})})]})]})})}),(0,C.jsxs)(t,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:De,open:W,title:`Reboot?`,children:[(0,C.jsxs)(`p`,{children:[`Awards `,X,` `,Z(X),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,C.jsxs)(`p`,{children:[(0,C.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,C.jsxs)(`p`,{children:[(0,C.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{X as default};