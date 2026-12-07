import{A as e,M as t,N as n,a as r,d as i,f as a,i as o,j as s,l as c,n as l,p as ee}from"./index-BR34YLdv.js";import{i as u,t as d}from"./react-sySUN5R7.js";import{$i as f,$s as p,Ho as m,Vo as h,Wo as g,Zn as te,ec as _,f as v,n as ne,o as y,s as b,u as x,ua as re,vi as S,zo as ie}from"./PageHeader-zROG6z0U.js";import{t as C}from"./StatCard-BGjPMyOb.js";var w=u(d(),1),T=v(),ae=_.input`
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
`;function oe({seconds:e,onCommit:t}){let n=(0,w.useRef)(null),[r,i]=(0,w.useState)(null),a=r??e;return(0,w.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(ae,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,T.jsxs)(E,{"aria-hidden":`true`,children:[(0,T.jsxs)(`span`,{children:[3,` s`]}),(0,T.jsxs)(`strong`,{children:[a,` s`]}),(0,T.jsxs)(`span`,{children:[15,` s`]})]})]})}var D=_(C)`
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
`,se=_.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ce=_.input`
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
`,j={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},le=({game:e})=>{let[t,n]=(0,w.useState)(``),[r,i]=(0,w.useState)(null),a=(0,w.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:j[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,T.jsxs)(D,{"aria-label":`backup and restore section`,children:[(0,T.jsx)(`h2`,{children:`Backup / Restore`}),(0,T.jsx)(A,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,T.jsxs)(O,{children:[(0,T.jsx)(y,{onClick:o,type:`button`,children:(0,T.jsx)(b,{children:`Copy backup`})}),(0,T.jsx)(y,{onClick:s,type:`button`,children:(0,T.jsx)(b,{children:`Download file`})}),(0,T.jsx)(y,{onClick:()=>a.current?.click(),type:`button`,children:(0,T.jsx)(b,{children:`Choose file…`})}),(0,T.jsx)(y,{onClick:()=>c(t),type:`button`,children:(0,T.jsx)(b,{children:`Import`})}),(0,T.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,T.jsx)(k,{$error:r.error,children:r.text})]})},M=_.div`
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
`,ue=({onTermsSkimmed:e})=>{let r=(0,w.useRef)(null),i=(0,w.useRef)(!1),a=(0,w.useRef)(e);return a.current=e,(0,w.useEffect)(()=>{let e=()=>{r.current!==null&&(document.visibilityState===`hidden`?i.current=!0:(i.current&&Date.now()-r.current<=3e3&&a.current?.(),r.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,T.jsxs)(D,{"aria-label":`legal section`,children:[(0,T.jsx)(`h2`,{children:`Legal`}),(0,T.jsxs)(M,{children:[(0,T.jsx)(`a`,{href:t,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,T.jsx)(`a`,{href:n,onClick:()=>{r.current=Date.now(),i.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},de=({changeSandbox:t,onOpened:n,slotId:r})=>{let[i,a]=(0,w.useState)(!1),[o,s]=(0,w.useState)(!0),[c,ee]=(0,w.useState)(!1),[u,d]=(0,w.useState)(!1),[f,p]=(0,w.useState)(``),[m,h]=(0,w.useState)(!1);(0,w.useEffect)(()=>{let e=!0;return Promise.all([l(r),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),s(!!n.sandbox),ee(!0))}).catch(()=>{e&&p(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r]);let g=async e=>{h(!1),d(!0),p(``);let r=await t(e);d(!1),r.ok?n?.():r.reason===`sandbox_exists`?a(!0):p(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,T.jsxs)(D,{"aria-label":`sandbox section`,children:[(0,T.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),c&&o&&(0,T.jsxs)(O,{children:[i&&(0,T.jsx)(y,{disabled:u,onClick:()=>g(`resume`),type:`button`,variant:`primary`,children:(0,T.jsx)(b,{children:`Resume Sandbox`})}),(0,T.jsx)(y,{disabled:u,onClick:()=>i?h(!0):g(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,T.jsx)(b,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),c&&!1,f&&(0,T.jsx)(k,{$error:!0,role:`status`,children:f}),(0,T.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>h(!1),onConfirm:()=>g(`replace`),open:m,title:`Replace Sandbox?`,children:(0,T.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},N={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},fe=({service:e=s()})=>{let[t,n]=(0,w.useState)({removeAds:!1}),[r,i]=(0,w.useState)(!1),[a,o]=(0,w.useState)(null);if((0,w.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&n(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let c=async(e,t)=>{i(!0),o(null);let r=await e();i(!1),r.entitlements&&n(r.entitlements),r.ok?o({error:!1,text:t}):r.cancelled||o({error:!0,text:`The store could not complete that. Please try again.`})};return(0,T.jsxs)(D,{"aria-label":`store section`,children:[(0,T.jsx)(`h2`,{children:`Store`}),(0,T.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,T.jsxs)(O,{children:[(0,T.jsx)(y,{"aria-label":`buy remove ads`,disabled:r||t.removeAds,onClick:()=>c(()=>e.purchase(`removeAds`),N.removeAds),type:`button`,variant:`primary`,children:(0,T.jsx)(b,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,T.jsx)(y,{"aria-label":`buy support tip`,disabled:r,onClick:()=>c(()=>e.purchase(`supportTip`),N.supportTip),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Leave a tip`})}),(0,T.jsx)(y,{"aria-label":`restore purchases`,disabled:r,onClick:()=>c(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,T.jsx)(b,{children:`Restore purchases`})})]}),a&&(0,T.jsx)(k,{$error:a.error,children:a.text})]})},pe=_.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,me=_(O)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,he=_.div`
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
`,ge=_.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,P=_.li`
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
`,F=_.svg`
  display: block;
  height: 64px;
  width: 100%;
`,I=_.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,L=_.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,R=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},z=_.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,B=_.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,V=({label:e,danger:t=!1,children:n})=>(0,T.jsxs)(`div`,{children:[(0,T.jsx)(z,{$danger:t,children:e}),(0,T.jsx)(B,{children:n})]}),H=_.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,_e=p`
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
`,ve=_.button`
  ${_e}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,ye=_.div`
  ${_e}
`,U=_.span`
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
`,K=_.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,q=_.div`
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
`,J=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,w.useState)(!1);return i?(0,T.jsx)(H,{children:(0,T.jsxs)(ye,{$danger:r,children:[(0,T.jsx)(U,{"aria-hidden":`true`,children:e}),(0,T.jsx)(W,{children:t}),i]})}):(0,T.jsxs)(H,{children:[(0,T.jsxs)(ve,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,T.jsx)(U,{"aria-hidden":`true`,children:e}),(0,T.jsx)(W,{children:t}),n!=null&&n!==``&&(0,T.jsx)(G,{children:n}),(0,T.jsx)(K,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,T.jsx)(q,{children:o})]})},be=(0,w.memo)(function(){let[e,t]=(0,w.useState)(()=>a(i(new Date)));return(0,w.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(a(i(r)));let o=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,o.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,T.jsx)(J,{icon:`💭`,label:`Thought for the day`,children:(0,T.jsxs)(D,{"aria-label":`today’s thought`,children:[(0,T.jsx)(`h2`,{children:`Thought for the day`}),(0,T.jsx)(`p`,{children:e})]})}):null}),Y=({achievementNotificationSeconds:t,onAchievementNotificationSecondsChange:n,game:i,gameHaptics:a,onReset:l,onResetByteFoundry:u,onRestartPurge:d,onSandboxOpened:p,layoutMode:_=`auto`,onLayoutModeChange:v,themePreference:C=`system`,onThemePreferenceChange:ae})=>{let E=re(i.state),A=!!i.sandboxActive,j=i.supporterUnlocked,M=!A,[N,z]=(0,w.useState)(``),[B,H]=(0,w.useState)(null),[_e,ve]=(0,w.useState)(!1),[ye,U]=(0,w.useState)(!1),W=i.state.era?.count??0,G=i.state.eons?.balance??0,K=f(i.state),q=te(i.state),Y=i.state.purge?.points??0,X=e=>e===1?`Kernel`:`Kernels`,xe=S(i.state,{kind:`rebootReached`}),Se=S(i.state,{kind:`googolReached`}),Ce=S(i.state,{kind:`storageUnlocked`}),Z=i.state.prestigeMuseum??{history:[],pinnedIds:[]},Q=new Set(Z.pinnedIds??[]),$=Z.history??[],we=$.filter(e=>Q.has(e.id)),Te=j?$:$.slice(0,1),Ee=e=>{e.preventDefault();let t=i.redeemUnlockCode(N);t.ok?(z(``),H({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):H({error:!0,text:`That code is not valid.`})},De=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&i.renameSaveSlot(e.id,t)},Oe=e=>{E&&e.isActive||window.confirm(o(e))&&i.clearSlot(e.id)},ke=()=>{E||window.confirm(r())&&i.eraseAllSaveProgress()},Ae=()=>{f(i.state)&&(i.actions.eraAscend(),U(!1))},je=!!s().iapAvailable,Me=R(i.opsSamples??[],`money`),Ne=R(i.opsSamples??[],`prestigePoints`);return(0,T.jsxs)(pe,{children:[(0,T.jsx)(ne,{title:`Settings`}),(0,T.jsxs)(V,{label:`Game`,children:[!A&&(0,T.jsx)(J,{icon:`🧪`,label:`Sandbox`,children:(0,T.jsx)(de,{changeSandbox:i.changeSandbox,onOpened:p,slotId:i.savesMeta?.activeSlotId??`0`},i.savesMeta?.activeSlotId)}),!1,M&&(0,T.jsx)(J,{icon:`💛`,label:`Supporter`,value:j?`Unlocked`:`Free`,children:(0,T.jsxs)(D,{"aria-label":`supporter pack section`,children:[(0,T.jsx)(`h2`,{children:`Supporter pack`}),(0,T.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),j?(0,T.jsxs)(k,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(I,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,T.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,T.jsxs)(se,{onSubmit:Ee,children:[(0,T.jsx)(ce,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>z(e.target.value),placeholder:`Enter unlock code`,value:N}),(0,T.jsx)(y,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,T.jsx)(b,{children:`Redeem code`})})]})]}),B&&(0,T.jsx)(k,{$error:B.error,children:B.text})]})}),!A&&(0,T.jsx)(J,{icon:`💾`,label:`Game slots`,value:i.saveSlots?.find(e=>e.isActive)?.name,children:(0,T.jsxs)(D,{"aria-label":`game slots section`,children:[(0,T.jsx)(`h2`,{children:`Game slots`}),(0,T.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(i.saveSlots??[]).map(e=>(0,T.jsxs)(me,{$active:e.isActive,children:[(0,T.jsxs)(he,{children:[(0,T.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,T.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:M?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,T.jsxs)(O,{children:[!e.isActive&&(0,T.jsx)(y,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>i.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,T.jsx)(b,{children:`Play`})}),(0,T.jsx)(y,{"aria-label":`rename ${e.name}`,onClick:()=>De(e),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Rename`})}),(0,T.jsx)(y,{"aria-label":`clear ${e.name}`,disabled:E&&e.isActive,onClick:()=>Oe(e),title:E&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(b,{children:`Clear…`})})]})]},e.id))]})}),xe&&(0,T.jsx)(J,{icon:`⏻`,label:`Reboot`,value:`${G} ${X(G)}`,children:(0,T.jsxs)(D,{"aria-label":`reboot section`,children:[(0,T.jsx)(`h2`,{children:`Reboot`}),(0,T.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,T.jsxs)(O,{children:[(0,T.jsx)(`span`,{children:`Reboots`}),(0,T.jsx)(`strong`,{children:W})]}),(0,T.jsxs)(O,{children:[(0,T.jsx)(`span`,{children:`Kernels`}),(0,T.jsxs)(`strong`,{children:[G,` `,X(G)]})]}),(0,T.jsx)(`p`,{children:K?`Ready — next Reboot awards ${q} ${X(q)}.`:`Requires 1 Googol PP unspent (you have ${ie(Y)} PP).`}),(0,T.jsx)(y,{"aria-label":K?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!K,onClick:()=>U(!0),type:`button`,variant:`prestige`,children:(0,T.jsx)(b,{children:`⏻ Reboot…`})})]})}),Se&&(0,T.jsx)(J,{icon:`📜`,label:`System log`,value:j?`${$.length}`:`🔒`,children:(0,T.jsxs)(D,{"aria-label":`system log section`,children:[(0,T.jsx)(`h2`,{children:`System log`}),j?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),we.length>0&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(I,{children:`Pinned`}),(0,T.jsx)(ge,{"aria-label":`pinned purge entries`,children:we.map(e=>(0,T.jsxs)(P,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,T.jsx)(`div`,{children:(0,T.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,m(e.moneyBits)]})})]}),(0,T.jsx)(y,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,T.jsx)(I,{children:`Recent history`}),Te.length===0?(0,T.jsx)(I,{children:`No purges recorded yet.`}):(0,T.jsx)(ge,{"aria-label":`system log history`,children:Te.map(e=>(0,T.jsxs)(P,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,T.jsx)(`div`,{children:(0,T.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,h(e.moneyBits)]})})]}),Q.has(e.id)?(0,T.jsx)(y,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>i.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Unpin`})}):(0,T.jsx)(y,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Q.size>=10,onClick:()=>i.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,T.jsx)(b,{children:`Pin`})})]},e.id))})]}):(0,T.jsxs)(I,{children:[`History still records in the background.`,M&&` Unlock Supporter to browse past purges and pin up to 10.`,$.length>0&&` Latest: Purge #${$[0].purgeNumber} (+${$[0].pointsAwarded} PP).`]})]})}),Ce&&(0,T.jsx)(J,{icon:`📈`,label:`Task Manager`,onOpen:()=>i.actions.recordEasterEgg?.(`taskManagerOpened`),value:j?null:`🔒`,children:(0,T.jsxs)(D,{"aria-label":`task manager section`,children:[(0,T.jsx)(`h2`,{children:`Task Manager`}),j?(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,m(i.state.resources?.base??0),` · PP: `,i.state.purge?.points??0]}),(0,T.jsx)(I,{children:`Bits`}),(0,T.jsx)(F,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,T.jsx)(`path`,{d:Me||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,T.jsx)(I,{children:`Purge Points`}),(0,T.jsx)(F,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,T.jsx)(`path`,{d:Ne||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,T.jsx)(I,{children:M?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,T.jsxs)(V,{label:`Data`,children:[!1,!A&&(0,T.jsx)(J,{icon:`🗄`,label:`Backup / Restore`,children:(0,T.jsx)(le,{game:i})}),je&&(0,T.jsx)(J,{icon:`🛒`,label:`Store`,children:(0,T.jsx)(fe,{})}),(0,T.jsx)(J,{icon:`ℹ`,label:`About`,children:(0,T.jsxs)(D,{"aria-label":`about section`,children:[(0,T.jsx)(`h2`,{children:`About`}),(0,T.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,T.jsx)(J,{icon:`⚖`,label:`Legal`,children:(0,T.jsx)(ue,{onTermsSkimmed:()=>i.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,T.jsxs)(V,{label:`Display`,children:[(0,T.jsx)(be,{}),a?.supported&&(0,T.jsx)(J,{icon:`◈`,label:`Haptics`,inline:(0,T.jsx)(c,{$on:a.enabled,"aria-label":`Haptics`,"aria-pressed":a.enabled,onClick:()=>a.change(!a.enabled)})}),g.enabled&&n&&(0,T.jsx)(J,{icon:`🏆`,label:`Achievement notifications`,value:`${t} s`,children:(0,T.jsxs)(D,{"aria-label":`achievement notification settings`,children:[(0,T.jsx)(`h2`,{children:`Achievement notifications`}),(0,T.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,T.jsx)(oe,{seconds:t,onCommit:n})]})}),(0,T.jsx)(J,{icon:`🎨`,inline:(0,T.jsx)(L,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,T.jsx)(y,{"aria-label":`use ${e} theme`,"aria-pressed":C===e,onClick:()=>ae?.(e),type:`button`,variant:C===e?`primary`:`neutral`,children:(0,T.jsx)(b,{children:t})},e))}),label:`Theme`}),v&&(0,T.jsx)(J,{icon:`◫`,label:`Layout`,inline:(0,T.jsx)(L,{role:`group`,"aria-label":`layout preference`,children:ee.map(e=>(0,T.jsx)(y,{"aria-label":`use ${e} layout`,"aria-pressed":_===e,onClick:()=>v(e),type:`button`,variant:_===e?`primary`:`neutral`,children:(0,T.jsx)(b,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,T.jsx)(V,{danger:!0,label:`Danger zone`,children:(0,T.jsx)(J,{danger:!0,icon:`⚠`,label:A?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,T.jsxs)(D,{"aria-label":`danger zone`,children:[(0,T.jsx)(`h2`,{children:`Danger zone`}),(0,T.jsx)(`p`,{children:A?`Reset Sandbox progress and start from the Byte Foundry.`:(0,T.jsxs)(T.Fragment,{children:[`Erase progress in “`,i.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,T.jsxs)(y,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:E,onClick:l,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,T.jsxs)(b,{children:[`↺ `,A?`Reset Sandbox…`:`Reset current game…`]}),(0,T.jsx)(x,{id:`settings-reset-description`,children:A?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),i.state.intro?.mainGameUnlocked&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,T.jsx)(y,{"aria-label":`Restart current Purge`,disabled:E,onClick:d,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(b,{children:`↺ Restart current Purge…`})})]}),(0,T.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,T.jsxs)(y,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:E,onClick:u,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,T.jsx)(b,{children:`↺ Reformat Byte Foundry…`}),(0,T.jsx)(x,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!A&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,T.jsx)(y,{"aria-label":`Erase all game progress`,disabled:E||!1,onClick:ke,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,T.jsx)(b,{children:`Erase all game progress…`})})]})]})})}),(0,T.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>U(!1),onConfirm:Ae,open:ye,title:`Reboot?`,children:[(0,T.jsxs)(`p`,{children:[`Awards `,q,` `,X(q),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,T.jsxs)(`p`,{children:[(0,T.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{Y as default};