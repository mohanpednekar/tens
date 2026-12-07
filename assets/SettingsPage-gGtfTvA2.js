import{A as e,M as t,a as n,i as r,j as i,k as a,n as o,u as s}from"./index-C_V0b8nA.js";import{i as c,t as l}from"./react-sySUN5R7.js";import{Go as u,Ho as d,Un as f,Wo as p,di as m,ec as h,ha as g,ic as _,lc as v,n as ee,oc as te,qo as ne,ta as y,tc as b,uc as x}from"./PageHeader-CNmntQmx.js";import{t as S}from"./StatCard-DlcNbjYt.js";var C=c(l(),1),w=te(),T=x.input`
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
`,E=x.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function re({seconds:e,onCommit:t}){let n=(0,C.useRef)(null),[r,i]=(0,C.useState)(null),a=r??e;return(0,C.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(T,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,w.jsxs)(E,{"aria-hidden":`true`,children:[(0,w.jsxs)(`span`,{children:[3,` s`]}),(0,w.jsxs)(`strong`,{children:[a,` s`]}),(0,w.jsxs)(`span`,{children:[15,` s`]})]})]})}var D=x(S)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,O=x.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ie=x.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ae=x.input`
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
`,k=x.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,A=x.textarea`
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
`,j={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},oe=({game:e})=>{let[t,n]=(0,C.useState)(``),[r,i]=(0,C.useState)(null),a=(0,C.useRef)(null),o=async()=>{let t=e.exportSaveJson();if(t!==null){n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}}},s=()=>{let t=e.exportSaveJson();if(t===null)return;let n=URL.createObjectURL(new Blob([t],{type:`application/json`})),r=document.createElement(`a`);r.href=n,r.download=`tens-save.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:j[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,w.jsxs)(D,{"aria-label":`manual save section`,children:[(0,w.jsx)(`h2`,{children:`Backup / Restore`}),(0,w.jsx)(A,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,w.jsxs)(O,{children:[(0,w.jsx)(h,{onClick:o,type:`button`,children:(0,w.jsx)(b,{children:`Copy save`})}),(0,w.jsx)(h,{onClick:s,type:`button`,children:(0,w.jsx)(b,{children:`Download file`})}),(0,w.jsx)(h,{onClick:()=>a.current?.click(),type:`button`,children:(0,w.jsx)(b,{children:`Choose file…`})}),(0,w.jsx)(h,{onClick:()=>c(t),type:`button`,children:(0,w.jsx)(b,{children:`Import`})}),(0,w.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,w.jsx)(k,{$error:r.error,children:r.text})]})},M=x.div`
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
`,se=({onTermsSkimmed:e})=>{let n=(0,C.useRef)(null),r=(0,C.useRef)(!1),a=(0,C.useRef)(e);return a.current=e,(0,C.useEffect)(()=>{let e=()=>{n.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-n.current<=3e3&&a.current?.(),n.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,w.jsxs)(D,{"aria-label":`legal section`,children:[(0,w.jsx)(`h2`,{children:`Legal`}),(0,w.jsxs)(M,{children:[(0,w.jsx)(`a`,{href:i,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,w.jsx)(`a`,{href:t,onClick:()=>{n.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},ce=({changeSandbox:e,onOpened:t,slotId:n})=>{let[r,i]=(0,C.useState)(!1),[s,c]=(0,C.useState)(!0),[l,u]=(0,C.useState)(!1),[d,f]=(0,C.useState)(!1),[p,m]=(0,C.useState)(``),[g,_]=(0,C.useState)(!1);(0,C.useEffect)(()=>{let e=!0;return Promise.all([o(n),{sandbox:!0}]).then(([t,n])=>{e&&(i(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n]);let v=async n=>{_(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?i(!0):m(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,w.jsxs)(D,{"aria-label":`sandbox section`,children:[(0,w.jsxs)(`p`,{children:[`Both saves keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,w.jsxs)(O,{children:[r&&(0,w.jsx)(h,{disabled:d,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,w.jsx)(b,{children:`Resume Sandbox`})}),(0,w.jsx)(h,{disabled:d,onClick:()=>r?_(!0):v(`fork`),type:`button`,variant:r?`neutral`:`primary`,children:(0,w.jsx)(b,{children:r?`Replace Sandbox…`:`Fork current save`})})]}),l&&!1,p&&(0,w.jsx)(k,{$error:!0,role:`status`,children:p}),(0,w.jsx)(a,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>_(!1),onConfirm:()=>v(`replace`),open:g,title:`Replace Sandbox?`,children:(0,w.jsx)(`p`,{children:`Replace your Sandbox progress with a new copy of the current save.`})})]})},N={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},le=({service:t=e()})=>{let[n,r]=(0,C.useState)({removeAds:!1}),[i,a]=(0,C.useState)(!1),[o,s]=(0,C.useState)(null);if((0,C.useEffect)(()=>{if(!t.iapAvailable)return;let e=!0;return t.getEntitlements().then(t=>{e&&r(t)}),()=>{e=!1}},[t]),!t.iapAvailable)return null;let c=async(e,t)=>{a(!0),s(null);let n=await e();a(!1),n.entitlements&&r(n.entitlements),n.ok?s({error:!1,text:t}):n.cancelled||s({error:!0,text:`The store could not complete that. Please try again.`})};return(0,w.jsxs)(D,{"aria-label":`store section`,children:[(0,w.jsx)(`h2`,{children:`Store`}),(0,w.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(h,{"aria-label":`buy remove ads`,disabled:i||n.removeAds,onClick:()=>c(()=>t.purchase(`removeAds`),N.removeAds),type:`button`,variant:`primary`,children:(0,w.jsx)(b,{children:n.removeAds?`Ads removed`:`Remove ads`})}),(0,w.jsx)(h,{"aria-label":`buy support tip`,disabled:i,onClick:()=>c(()=>t.purchase(`supportTip`),N.supportTip),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Leave a tip`})}),(0,w.jsx)(h,{"aria-label":`restore purchases`,disabled:i,onClick:()=>c(()=>t.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,w.jsx)(b,{children:`Restore purchases`})})]}),o&&(0,w.jsx)(k,{$error:o.error,children:o.text})]})},ue=x.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,de=x(O)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,fe=x.div`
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
`,P=x.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,F=x.li`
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
`,pe=x.svg`
  display: block;
  height: 64px;
  width: 100%;
`,I=x.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,L=x.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,R=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},z=x.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,B=x.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,V=({label:e,danger:t=!1,children:n})=>(0,w.jsxs)(`div`,{children:[(0,w.jsx)(z,{$danger:t,children:e}),(0,w.jsx)(B,{children:n})]}),H=x.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,U=v`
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
`,me=x.button`
  ${U}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,he=x.div`
  ${U}
`,W=x.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,G=x.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,K=x.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,q=x.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,J=x.div`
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
`,Y=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,C.useState)(!1);return i?(0,w.jsx)(H,{children:(0,w.jsxs)(he,{$danger:r,children:[(0,w.jsx)(W,{"aria-hidden":`true`,children:e}),(0,w.jsx)(G,{children:t}),i]})}):(0,w.jsxs)(H,{children:[(0,w.jsxs)(me,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,w.jsx)(W,{"aria-hidden":`true`,children:e}),(0,w.jsx)(G,{children:t}),n!=null&&n!==``&&(0,w.jsx)(K,{children:n}),(0,w.jsx)(q,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,w.jsx)(J,{children:o})]})},X=({achievementNotificationSeconds:t,onAchievementNotificationSecondsChange:i,game:o,onReset:c,onResetByteFoundry:l,onRestartPurge:v,onSandboxOpened:te,layoutMode:x=`auto`,onLayoutModeChange:S,themePreference:T=`system`,onThemePreferenceChange:E})=>{let A=g(o.state),j=!!o.sandboxActive,M=o.supporterUnlocked,N=!j,[z,B]=(0,C.useState)(``),[H,U]=(0,C.useState)(null),[me,he]=(0,C.useState)(!1),[W,G]=(0,C.useState)(!1),K=o.state.era?.count??0,q=o.state.eons?.balance??0,J=y(o.state),X=f(o.state),ge=o.state.purge?.points??0,Z=e=>e===1?`Kernel`:`Kernels`,_e=m(o.state,{kind:`rebootReached`}),ve=m(o.state,{kind:`googolReached`}),ye=m(o.state,{kind:`storageUnlocked`}),be=o.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(be.pinnedIds??[]),$=be.history??[],xe=$.filter(e=>Q.has(e.id)),Se=M?$:$.slice(0,1),Ce=e=>{e.preventDefault();let t=o.redeemUnlockCode(z);t.ok?(B(``),U({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):U({error:!0,text:`That code is not valid.`})},we=e=>{let t=window.prompt(`Rename save slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},Te=e=>{A&&e.isActive||window.confirm(r(e))&&o.clearSlot(e.id)},Ee=()=>{A||window.confirm(n())&&o.eraseAllSaveProgress()},De=()=>{y(o.state)&&(o.actions.eraAscend(),G(!1))},Oe=!!e().iapAvailable,ke=R(o.opsSamples??[],`money`),Ae=R(o.opsSamples??[],`prestigePoints`);return(0,w.jsxs)(ue,{children:[(0,w.jsx)(ee,{title:`Settings`}),(0,w.jsxs)(V,{label:`Game`,children:[!j&&(0,w.jsx)(Y,{icon:`🧪`,label:`Sandbox`,children:(0,w.jsx)(ce,{changeSandbox:o.changeSandbox,onOpened:te,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),!1,N&&(0,w.jsx)(Y,{icon:`💛`,label:`Supporter`,value:M?`Unlocked`:`Free`,children:(0,w.jsxs)(D,{"aria-label":`supporter pack section`,children:[(0,w.jsx)(`h2`,{children:`Supporter pack`}),(0,w.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),M?(0,w.jsxs)(k,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(I,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,w.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,w.jsxs)(ie,{onSubmit:Ce,children:[(0,w.jsx)(ae,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>B(e.target.value),placeholder:`Enter unlock code`,value:z}),(0,w.jsx)(h,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,w.jsx)(b,{children:`Redeem code`})})]})]}),H&&(0,w.jsx)(k,{$error:H.error,children:H.text})]})}),!j&&(0,w.jsx)(Y,{icon:`💾`,label:`Save slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,w.jsxs)(D,{"aria-label":`save slots section`,children:[(0,w.jsx)(`h2`,{children:`Save slots`}),(0,w.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(o.saveSlots??[]).map(e=>(0,w.jsxs)(de,{$active:e.isActive,children:[(0,w.jsxs)(fe,{children:[(0,w.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,w.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:N?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,w.jsxs)(O,{children:[!e.isActive&&(0,w.jsx)(h,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>o.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,w.jsx)(b,{children:`Play`})}),(0,w.jsx)(h,{"aria-label":`rename ${e.name}`,onClick:()=>we(e),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Rename`})}),(0,w.jsx)(h,{"aria-label":`clear ${e.name}`,disabled:A&&e.isActive,onClick:()=>Te(e),title:A&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(b,{children:`Clear…`})})]})]},e.id))]})}),_e&&(0,w.jsx)(Y,{icon:`⏻`,label:`Reboot`,value:`${q} ${Z(q)}`,children:(0,w.jsxs)(D,{"aria-label":`reboot section`,children:[(0,w.jsx)(`h2`,{children:`Reboot`}),(0,w.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Reboots`}),(0,w.jsx)(`strong`,{children:K})]}),(0,w.jsxs)(O,{children:[(0,w.jsx)(`span`,{children:`Kernels`}),(0,w.jsxs)(`strong`,{children:[q,` `,Z(q)]})]}),(0,w.jsx)(`p`,{children:J?`Ready — next Reboot awards ${X} ${Z(X)}.`:`Requires 1 Googol PP unspent (you have ${d(ge)} PP).`}),(0,w.jsx)(h,{"aria-label":J?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!J,onClick:()=>G(!0),type:`button`,variant:`prestige`,children:(0,w.jsx)(b,{children:`⏻ Reboot…`})})]})}),ve&&(0,w.jsx)(Y,{icon:`📜`,label:`System log`,value:M?`${$.length}`:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`system log section`,children:[(0,w.jsx)(`h2`,{children:`System log`}),M?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),xe.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(I,{children:`Pinned`}),(0,w.jsx)(P,{"aria-label":`pinned purge entries`,children:xe.map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,u(e.moneyBits)]})})]}),(0,w.jsx)(h,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,w.jsx)(I,{children:`Recent history`}),Se.length===0?(0,w.jsx)(I,{children:`No purges recorded yet.`}):(0,w.jsx)(P,{"aria-label":`system log history`,children:Se.map(e=>(0,w.jsxs)(F,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,w.jsx)(`div`,{children:(0,w.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,p(e.moneyBits)]})})]}),Q.has(e.id)?(0,w.jsx)(h,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Unpin`})}):(0,w.jsx)(h,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,w.jsx)(b,{children:`Pin`})})]},e.id))})]}):(0,w.jsxs)(I,{children:[`History still records in the background.`,N&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),ye&&(0,w.jsx)(Y,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:M?null:`🔒`,children:(0,w.jsxs)(D,{"aria-label":`task manager section`,children:[(0,w.jsx)(`h2`,{children:`Task Manager`}),M?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,u(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,w.jsx)(I,{children:`Bits`}),(0,w.jsx)(pe,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:ke||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,w.jsx)(I,{children:`Purge Points`}),(0,w.jsx)(pe,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,w.jsx)(`path`,{d:Ae||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,w.jsx)(I,{children:N?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,w.jsxs)(V,{label:`Data`,children:[!1,!j&&(0,w.jsx)(Y,{icon:`🗄`,label:`Backup / Restore`,children:(0,w.jsx)(oe,{game:o})}),Oe&&(0,w.jsx)(Y,{icon:`🛒`,label:`Store`,children:(0,w.jsx)(le,{})}),(0,w.jsx)(Y,{icon:`ℹ`,label:`About`,children:(0,w.jsxs)(D,{"aria-label":`about section`,children:[(0,w.jsx)(`h2`,{children:`About`}),(0,w.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,w.jsx)(Y,{icon:`⚖`,label:`Legal`,children:(0,w.jsx)(se,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,w.jsxs)(V,{label:`Display`,children:[ne.enabled&&i&&(0,w.jsx)(Y,{icon:`🏆`,label:`Achievement notifications`,value:`${t} s`,children:(0,w.jsxs)(D,{"aria-label":`achievement notification settings`,children:[(0,w.jsx)(`h2`,{children:`Achievement notifications`}),(0,w.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,w.jsx)(re,{seconds:t,onCommit:i})]})}),(0,w.jsx)(Y,{icon:`🎨`,inline:(0,w.jsx)(L,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,w.jsx)(h,{"aria-label":`use ${e} theme`,"aria-pressed":T===e,onClick:()=>E?.(e),type:`button`,variant:T===e?`primary`:`neutral`,children:(0,w.jsx)(b,{children:t})},e))}),label:`Theme`}),S&&(0,w.jsx)(Y,{icon:`◫`,label:`Layout`,inline:(0,w.jsx)(L,{role:`group`,"aria-label":`layout preference`,children:s.map(e=>(0,w.jsx)(h,{"aria-label":`use ${e} layout`,"aria-pressed":x===e,onClick:()=>S(e),type:`button`,variant:x===e?`primary`:`neutral`,children:(0,w.jsx)(b,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,w.jsx)(V,{danger:!0,label:`Danger zone`,children:(0,w.jsx)(Y,{danger:!0,icon:`⚠`,label:j?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,w.jsxs)(D,{"aria-label":`danger zone`,children:[(0,w.jsx)(`h2`,{children:`Danger zone`}),(0,w.jsx)(`p`,{children:j?`Reset Sandbox progress and start from the Byte Foundry.`:(0,w.jsxs)(w.Fragment,{children:[`Erase the `,(0,w.jsx)(`strong`,{children:`active`}),` save (“`,o.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,w.jsxs)(h,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:A,onClick:c,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,w.jsxs)(b,{children:[`↺ `,j?`Reset Sandbox…`:`Reset active save…`]}),(0,w.jsx)(_,{id:`settings-reset-description`,children:j?`Erases Sandbox progress and starts over`:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,w.jsx)(h,{"aria-label":`Restart current Purge`,disabled:A,onClick:v,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(b,{children:`↺ Restart current Purge…`})})]}),(0,w.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,w.jsxs)(h,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:A,onClick:l,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,w.jsx)(b,{children:`↺ Reformat Byte Foundry…`}),(0,w.jsx)(_,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!j&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,w.jsx)(h,{"aria-label":`Erase all save progress`,disabled:A||!1,onClick:Ee,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,w.jsx)(b,{children:`Erase all save progress…`})})]})]})})}),(0,w.jsxs)(a,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>G(!1),onConfirm:De,open:W,title:`Reboot?`,children:[(0,w.jsxs)(`p`,{children:[`Awards `,X,` `,Z(X),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,w.jsxs)(`p`,{children:[(0,w.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{X as default};