import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./Switch-TB9l8Bsk.js";import{t as n}from"./react-DlmbjZJV.js";import{$o as r,Qo as i,Xo as a,_a as o,c as s,d as c,dc as l,fc as u,g as d,h as f,mc as p,n as m,nr as ee,oa as h,s as g,ts as _,wi as te}from"./PageHeader-zA4-07s7.js";import{$ as v,G as ne,J as y,K as re,Q as ie,X as ae,Y as oe,Z as se,_ as b,dt as ce,et as le,g as ue,i as de,it as fe,m as x,nt as S,p as C,q as pe,r as me,rt as w,t as T,tt as E,v as he}from"./index-wPsLySXY.js";import{t as D}from"./dist-BT4nE-O8.js";import{t as O}from"./StatCard-BIQ3sbwM.js";var k=e(n(),1),A=d(),j=u.input`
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
`,M=u.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ge({seconds:e,onCommit:t}){let n=(0,k.useRef)(null),[r,i]=(0,k.useState)(null),a=r??e;return(0,k.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(j,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,A.jsxs)(M,{"aria-hidden":`true`,children:[(0,A.jsxs)(`span`,{children:[3,` s`]}),(0,A.jsxs)(`strong`,{children:[a,` s`]}),(0,A.jsxs)(`span`,{children:[15,` s`]})]})]})}var N=u(O)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,P=u.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,_e=u.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ve=u.input`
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
`,F=u.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,ye=u.textarea`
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
`,be={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},xe=({game:e})=>{let[t,n]=(0,k.useState)(``),[r,i]=(0,k.useState)(null);return(0,A.jsxs)(N,{"aria-label":`back up progress section`,children:[(0,A.jsx)(`h2`,{children:`Back up progress`}),(0,A.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,A.jsxs)(P,{children:[(0,A.jsx)(g,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,A.jsx)(s,{children:`Copy backup`})}),(0,A.jsx)(g,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,A.jsx)(s,{children:`Download file`})})]}),t&&(0,A.jsx)(ye,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,A.jsx)(F,{$error:r.error,role:`status`,children:r.text})]})},Se=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,k.useState)(``),[i,a]=(0,k.useState)(null),[o,c]=(0,k.useState)(!1),l=(0,k.useRef)(null),u=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){c(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:be[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{c(!1)}}};return(0,A.jsxs)(N,{"aria-label":`sandbox tools section`,children:[(0,A.jsx)(`h2`,{children:`Restore backup`}),(0,A.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(ye,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,A.jsxs)(P,{children:[(0,A.jsx)(g,{disabled:o,onClick:()=>l.current?.click(),type:`button`,children:(0,A.jsx)(s,{children:`Choose file…`})}),(0,A.jsx)(g,{disabled:o||!n.trim(),onClick:()=>u(n),type:`button`,variant:`primary`,children:(0,A.jsx)(s,{children:`Restore backup`})}),(0,A.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){c(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{c(!1)}}},ref:l,type:`file`})]}),i&&(0,A.jsx)(F,{$error:i.error,role:`status`,children:i.text})]}):(0,A.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},I=u.div`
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
`,Ce=({onTermsSkimmed:e,service:t=y()})=>{let[n,r]=(0,k.useState)(!1),[i,a]=(0,k.useState)(!1),[o,c]=(0,k.useState)(!1);(0,k.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),c(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),c(!e.ok)}catch{c(!0)}finally{a(!1)}},u=(0,k.useRef)(null),d=(0,k.useRef)(!1),f=(0,k.useRef)(e);return f.current=e,(0,k.useEffect)(()=>{let e=()=>{u.current!==null&&(document.visibilityState===`hidden`?d.current=!0:(d.current&&Date.now()-u.current<=3e3&&f.current?.(),u.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,A.jsxs)(N,{"aria-label":`legal section`,children:[(0,A.jsx)(`h2`,{children:`Legal`}),(0,A.jsxs)(I,{children:[(0,A.jsx)(`a`,{href:ae,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,A.jsx)(`a`,{href:ie,onClick:()=>{u.current=Date.now(),d.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,A.jsx)(g,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,A.jsx)(s,{children:`Ad privacy options`})}),o&&(0,A.jsx)(F,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},we=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,k.useState)(!1),[o,c]=(0,k.useState)(!0),[l,u]=(0,k.useState)(!1),[d,f]=(0,k.useState)(!1),[p,m]=(0,k.useState)(``),[ee,h]=(0,k.useState)(!1);(0,k.useEffect)(()=>{let e=!0;return Promise.all([T(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let _=async n=>{h(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,A.jsxs)(N,{"aria-label":`sandbox section`,children:[(0,A.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&o&&(0,A.jsxs)(P,{children:[i&&(0,A.jsx)(g,{disabled:d,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,A.jsx)(s,{children:`Resume Sandbox`})}),(0,A.jsx)(g,{disabled:d,onClick:()=>i?h(!0):_(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,A.jsx)(s,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,A.jsx)(F,{$error:!0,role:`status`,children:p}),(0,A.jsx)(ne,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>h(!1),onConfirm:()=>_(`replace`),open:ee,title:`Replace Sandbox?`,children:(0,A.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Te=u(g)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,Ee=u.span`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.15rem 0.45rem;
  justify-content: space-between;
  text-align: left;
  width: 100%;

  small {
    font-family: ${e=>e.theme.font.mono};
    font-variant-numeric: tabular-nums;
    font-size: ${e=>e.theme.type.scale.sm.size};
  }
`,De=({kind:e,price:t,service:n=y(),onRestored:r})=>{let[i,a]=(0,k.useState)(!1),[o,c]=(0,k.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),c(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(P,{children:(0,A.jsx)(g,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,A.jsx)(s,{children:i?`Restoring…`:d})})}),o&&(0,A.jsx)(F,{$error:o.error,role:`status`,children:o.text})]}):(0,A.jsxs)(`div`,{children:[(0,A.jsx)(Te,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,A.jsxs)(Ee,{children:[d,t&&(0,A.jsx)(`small`,{children:t})]})}),o&&(0,A.jsx)(F,{$error:o.error,role:`status`,children:o.text})]})},Oe=ce(),ke=`https://www.mohanpednekar.com/projects/tens/`,L=`${ke}just-one-more-upgrade.mp4`,R=u.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,z=u.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.accent};
  display: inline-flex;
  flex: 0 0 2.65rem;
  font: 700 1.15rem ${e=>e.theme.font.mono};
  height: 2.65rem;
  justify-content: center;
`,Ae=u.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,B=u.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,je=u.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,V=u.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;

  a, button {
    align-items: center;
    background: transparent;
    border: 1px solid ${e=>e.theme.color.border};
    border-radius: ${e=>e.theme.radius.sm};
    color: ${e=>e.theme.color.accent};
    display: inline-flex;
    font: inherit;
    font-size: ${e=>e.theme.type.scale.sm.size};
    min-height: 2.75rem;
    padding-inline: 0.7rem;
    text-decoration: none;

    &:focus-visible { outline: 2px solid currentColor; }
  }

  button { cursor: pointer; }
`,H=u.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,U=u.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Me=u.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ne=({service:e=y(),version:t=x})=>{let[n,r]=(0,k.useState)([]),[i,a]=(0,k.useState)(!1),[o,s]=(0,k.useState)(!1),[c,l]=(0,k.useState)(!1),u=(0,k.useId)(),d=(0,k.useRef)(null);return(0,k.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,A.jsxs)(N,{"aria-label":`about section`,children:[(0,A.jsx)(`h2`,{children:`About`}),(0,A.jsxs)(R,{children:[(0,A.jsx)(z,{"aria-hidden":`true`,children:`10`}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(Ae,{children:`TENS`}),(0,A.jsx)(B,{children:`The Exponential Number Sequence`}),(0,A.jsxs)(B,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,A.jsxs)(je,{children:[(0,A.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,A.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,A.jsxs)(V,{children:[(0,A.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,A.jsx)(`a`,{href:ke,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,A.jsx)(`a`,{href:`${se}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),D.getPlatform()===`ios`&&(0,A.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,Oe.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,A.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,A.jsx)(H,{ref:d,"aria-label":`TENS trailer`,src:L,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,A.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,A.jsxs)(U,{"aria-label":`Support TENS`,role:`group`,children:[(0,A.jsx)(`h3`,{children:`Support TENS`}),(0,A.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,A.jsx)(Me,{children:n.map(({key:t,price:n})=>(0,A.jsx)(De,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,A.jsx)(C,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},W=Object.freeze([...oe.map(v),`themeBundle`]),Pe=(e,t=y())=>{let[n,r]=(0,k.useState)({});return(0,k.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(W)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},Fe=u.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Ie=`The store could not complete that. Please try again.`,Le=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,G=e=>e?`All themes · ${e}`:`All themes`,K=(e,t)=>{let[n,r]=(0,k.useState)(!1),[i,a]=(0,k.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Ie})}catch{a({error:!0,text:Ie})}finally{r(!1)}}}},Re=({style:e,prices:t={},onBought:n,onStop:r,service:i=y()})=>{let{busy:a,status:o,setStatus:c,run:l}=K(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=E[e],d=t[v(e)];return(0,k.useEffect)(()=>{c(null)},[e,c]),(0,A.jsxs)(Fe,{"aria-label":`theme shop`,children:[(0,A.jsxs)(F,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,A.jsxs)(P,{children:[(0,A.jsx)(g,{"aria-label":`buy ${u} style`,disabled:a,onClick:()=>l(()=>i.purchase(v(e))),type:`button`,variant:`primary`,children:(0,A.jsx)(s,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,A.jsx)(g,{"aria-label":`buy all themes`,disabled:a,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,A.jsx)(s,{children:G(t.themeBundle)})})]}),(0,A.jsxs)(P,{children:[(0,A.jsx)(g,{"aria-label":`restore purchases`,disabled:a,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,A.jsx)(s,{children:`Restore purchases`})}),(0,A.jsx)(g,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,A.jsx)(s,{children:`Stop preview`})})]}),(0,A.jsx)(F,{children:Le}),o&&(0,A.jsx)(F,{$error:o.error,role:`status`,children:o.text})]})},ze=({price:e,service:t=y()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,k.useState)(!1),{busy:a,status:o,run:c}=K(()=>i(!0),n);return r?(0,A.jsx)(F,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,A.jsxs)(Fe,{"aria-label":`all themes`,children:[(0,A.jsx)(P,{children:(0,A.jsx)(g,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,A.jsx)(s,{children:G(e)})})}),(0,A.jsx)(F,{children:Le}),o&&(0,A.jsx)(F,{$error:o.error,role:`status`,children:o.text})]})},Be=u.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Ve=u(P)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,He=u.div`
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
`,Ue=u.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,We=u.li`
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
`,Ge=u.svg`
  display: block;
  height: 64px;
  width: 100%;
`,q=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Ke=u.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,J=u.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,qe=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,Je=u.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Ye=u.button`
  align-items: stretch;
  background: ${e=>e.$preview.color.page};
  border: 2px solid ${e=>e.$selected?e.$preview.color.accent:e.$preview.color.border};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.$selected?`0 0 0 2px ${e.$preview.color.accent}55`:`none`};
  color: ${e=>e.$preview.color.text};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.5rem;
  text-align: start;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Xe=u.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,Y=u.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Ze=u.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Qe=u.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,$e=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,et=u.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,tt=Object.freeze({}),nt=()=>!1,rt=(0,k.memo)(({value:e,previewing:t=null,isLocked:n=nt,prices:r=tt,onChange:i,onPreview:a})=>{let o=p();return(0,A.jsx)(qe,{role:`group`,"aria-label":`theme style`,children:S.map(s=>(0,A.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,A.jsx)(Je,{id:`style-section-${s.id}`,children:s.label}),(0,A.jsx)(J,{children:s.styles.map(s=>{let c=fe[`${s}:${o?.mode}`]??w(o?.mode,s),{label:l,description:u}=E[s],d=n(s),f=(t??e)===s;return(0,A.jsxs)(Ye,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,A.jsxs)(Xe,{"aria-hidden":`true`,$preview:c,children:[(0,A.jsx)(Y,{$color:c.color.accent,$glow:!!c.game}),(0,A.jsx)(Y,{$color:c.color.good,$width:`1.4rem`}),(0,A.jsx)(Y,{$color:c.color.warn})]}),(0,A.jsxs)(Ze,{children:[f&&(0,A.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,A.jsx)(Qe,{$preview:c,children:u}),d&&(0,A.jsxs)(et,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});rt.displayName=`StylePicker`;var it=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},at=u.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,ot=u.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${f}
`,X=({label:e,danger:t=!1,landmark:n=!1,children:r})=>k.Children.toArray(r).length===0?null:(0,A.jsxs)(`div`,{role:n?`region`:void 0,"aria-label":n?e:void 0,children:[(0,A.jsx)(at,{$danger:t,children:e}),(0,A.jsx)(ot,{children:r})]}),Z=u.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,st=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
  padding: 0.65rem 0.75rem;
`,ct=({cloudAvailable:e})=>(0,A.jsx)(Z,{children:(0,A.jsxs)(st,{children:[`Progress doesn’t transfer automatically between devices or between web and apps.`,` `,e?`Back it up first, then restore using the same account on a build with compatible Cloud backup.`:`Cloud backup isn’t available in this build, so your main progress stays local.`,` `,`File and paste restores are for Sandbox with Lab Access.`]})}),lt=l`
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
`,ut=u.button`
  ${lt}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,dt=u.div`
  ${lt}
`,Q=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,ft=u.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,pt=u.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,mt=u.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ht=u.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,gt=u.div`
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
`,_t=u(gt)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,k.useState)(!1);return i?(0,A.jsx)(Z,{children:(0,A.jsxs)(dt,{$danger:r,children:[(0,A.jsx)(ft,{"aria-hidden":`true`,children:e}),(0,A.jsx)(pt,{children:t}),i]})}):(0,A.jsxs)(Z,{children:[(0,A.jsxs)(ut,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,A.jsx)(ft,{"aria-hidden":`true`,children:e}),(0,A.jsx)(pt,{children:t}),n!=null&&n!==``&&(0,A.jsx)(mt,{children:n}),(0,A.jsx)(ht,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,A.jsx)(gt,{children:o})]})},vt=(0,k.memo)(function(){let[e,t]=(0,k.useState)(()=>b(ue(new Date)));return(0,k.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(b(ue(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,A.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,A.jsxs)(N,{"aria-label":`today’s thought`,children:[(0,A.jsx)(`h2`,{children:`Thought for the day`}),(0,A.jsx)(`p`,{children:e})]})}):null}),yt=({achievementGestures:e,onAchievementGestureChange:n,achievementNotificationSeconds:l,onAchievementNotificationSecondsChange:u,game:d,gameHaptics:f,rebootIntroPending:p=!1,onReset:v,onResetByteFoundry:ie,onRestartPurge:ae,onSandboxOpened:oe,layoutMode:se=`auto`,onLayoutModeChange:b,themePreference:ce=`system`,onThemePreferenceChange:ue,themeStyle:fe=le,onThemeStyleChange:x,themeEntitlements:S=null,themePreview:C=null,onThemePreviewChange:w,themesForSale:T=re})=>{let D=o(d.state),O=!!d.sandboxActive,j=d.supporterUnlocked,M=!O,[ye,be]=(0,k.useState)(``),[I,Te]=(0,k.useState)(null),[Ee,Oe]=(0,k.useState)(!1),[ke,L]=(0,k.useState)(!1),R=(0,k.useCallback)(e=>!pe(e,S,T),[S,T]),z=Pe(T&&!!x),Ae=R(fe)?le:fe,B=!!(C&&R(C));(0,k.useEffect)(()=>()=>w?.(null),[w]);let je=d.state.era?.count??0,V=d.state.eons?.balance??0,H=h(d.state),U=ee(d.state),Me=d.state.purge?.points??0,W=e=>e===1?`Kernel`:`Kernels`,Fe=te(d.state,{kind:`rebootReached`}),Ie=te(d.state,{kind:`googolReached`}),Le=te(d.state,{kind:`storageUnlocked`}),G=d.state.prestigeMuseum??{history:[],pinnedIds:[]},K=new Set(G.pinnedIds??[]),J=G.history??[],qe=J.filter(e=>K.has(e.id)),Je=j?J:J.slice(0,1),Ye=e=>{e.preventDefault();let t=d.redeemUnlockCode(ye);t.ok?(be(``),Te({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):Te({error:!0,text:`That code is not valid.`})},Xe=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&d.renameSaveSlot(e.id,t)},Y=e=>{D&&e.isActive||window.confirm(me(e))&&d.clearSlot(e.id)},Ze=()=>{D||window.confirm(de())&&d.eraseAllSaveProgress()},Qe=()=>{h(d.state)&&(d.actions.eraAscend(),L(!1))},[et,tt]=(0,k.useState)(0),nt=!!y().iapAvailable,at=it(d.opsSamples??[],`money`),ot=it(d.opsSamples??[],`prestigePoints`);return(0,A.jsxs)(Be,{children:[(0,A.jsx)(m,{title:`Settings`}),(0,A.jsxs)(X,{label:`Game`,children:[O&&(0,A.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,A.jsx)(Se,{restoreBackup:d.restoreSandboxBackup,unlocked:j})}),!O&&(0,A.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,A.jsx)(we,{changeSandbox:d.changeSandbox,onOpened:oe,purchaseRevision:et,slotId:d.savesMeta?.activeSlotId??`0`},d.savesMeta?.activeSlotId)}),!1,M&&(0,A.jsx)($,{icon:`💛`,label:`Supporter`,value:j?`Unlocked`:`Free`,children:(0,A.jsxs)(N,{"aria-label":`supporter pack section`,children:[(0,A.jsx)(`h2`,{children:`Supporter pack`}),(0,A.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),j?(0,A.jsxs)(F,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(q,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,A.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,A.jsxs)(_e,{onSubmit:Ye,children:[(0,A.jsx)(ve,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>be(e.target.value),placeholder:`Enter unlock code`,value:ye}),(0,A.jsx)(g,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,A.jsx)(s,{children:`Redeem code`})})]})]}),I&&(0,A.jsx)(F,{$error:I.error,children:I.text})]})}),!O&&(0,A.jsx)($,{icon:`💾`,label:`Game slots`,value:d.saveSlots?.find(e=>e.isActive)?.name,children:(0,A.jsxs)(N,{"aria-label":`game slots section`,children:[(0,A.jsx)(`h2`,{children:`Game slots`}),(0,A.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(d.saveSlots??[]).map(e=>(0,A.jsxs)(Ve,{$active:e.isActive,children:[(0,A.jsxs)(He,{children:[(0,A.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,A.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:M?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,A.jsxs)(P,{children:[!e.isActive&&(0,A.jsx)(g,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>d.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,A.jsx)(s,{children:`Play`})}),(0,A.jsx)(g,{"aria-label":`rename ${e.name}`,onClick:()=>Xe(e),type:`button`,variant:`neutral`,children:(0,A.jsx)(s,{children:`Rename`})}),(0,A.jsx)(g,{"aria-label":`clear ${e.name}`,disabled:D&&e.isActive,onClick:()=>Y(e),title:D&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,A.jsx)(s,{children:`Clear…`})})]})]},e.id))]})}),Fe&&(0,A.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${V} ${W(V)}`,children:(0,A.jsxs)(N,{"aria-label":`reboot section`,children:[(0,A.jsx)(`h2`,{children:`Reboot`}),(0,A.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,A.jsxs)(P,{children:[(0,A.jsx)(`span`,{children:`Reboots`}),(0,A.jsx)(`strong`,{children:je})]}),(0,A.jsxs)(P,{children:[(0,A.jsx)(`span`,{children:`Kernels`}),(0,A.jsxs)(`strong`,{children:[V,` `,W(V)]})]}),(0,A.jsx)(`p`,{children:H?`Ready — next Reboot awards ${U} ${W(U)}.`:`Requires 1 Googol PP unspent (you have ${a(Me)} PP).`}),(0,A.jsx)(g,{"aria-label":p?`Reboot — introduction pending`:H?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!H||p,onClick:()=>L(!0),type:`button`,variant:`prestige`,children:(0,A.jsx)(s,{children:`⏻ Reboot…`})})]})}),Ie&&(0,A.jsx)($,{icon:`📜`,label:`System log`,value:j?`${J.length}`:`🔒`,children:(0,A.jsxs)(N,{"aria-label":`system log section`,children:[(0,A.jsx)(`h2`,{children:`System log`}),j?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),qe.length>0&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(q,{children:`Pinned`}),(0,A.jsx)(Ue,{"aria-label":`pinned purge entries`,children:qe.map(e=>(0,A.jsxs)(We,{children:[(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,A.jsx)(`div`,{children:(0,A.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,r(e.moneyBits)]})})]}),(0,A.jsx)(g,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>d.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,A.jsx)(s,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,A.jsx)(q,{children:`Recent history`}),Je.length===0?(0,A.jsx)(q,{children:`No purges recorded yet.`}):(0,A.jsx)(Ue,{"aria-label":`system log history`,children:Je.map(e=>(0,A.jsxs)(We,{children:[(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,A.jsx)(`div`,{children:(0,A.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,i(e.moneyBits)]})})]}),K.has(e.id)?(0,A.jsx)(g,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>d.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,A.jsx)(s,{children:`Unpin`})}):(0,A.jsx)(g,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:K.size>=10,onClick:()=>d.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,A.jsx)(s,{children:`Pin`})})]},e.id))})]}):(0,A.jsxs)(q,{children:[`History still records in the background.`,M&&` Unlock Supporter to browse past purges and pin up to 10.`,J.length>0&&` Latest: Purge #${J[0].purgeNumber} (+${J[0].pointsAwarded} PP).`]})]})}),Le&&(0,A.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>d.actions.recordEasterEgg?.(`taskManagerOpened`),value:j?null:`🔒`,children:(0,A.jsxs)(N,{"aria-label":`task manager section`,children:[(0,A.jsx)(`h2`,{children:`Task Manager`}),j?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,r(d.state.resources?.base??0),` · PP: `,d.state.purge?.points??0]}),(0,A.jsx)(q,{children:`Bits`}),(0,A.jsx)(Ge,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,A.jsx)(`path`,{d:at||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,A.jsx)(q,{children:`Purge Points`}),(0,A.jsx)(Ge,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,A.jsx)(`path`,{d:ot||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,A.jsx)(q,{children:M?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,A.jsxs)(X,{label:`Data`,children:[!O&&(0,A.jsx)(ct,{cloudAvailable:!1}),!1,!O&&(0,A.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,A.jsx)(xe,{game:d})}),(0,A.jsx)($,{icon:`ℹ`,label:`About`,children:(0,A.jsx)(Ne,{})}),(0,A.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,A.jsx)(Ce,{onTermsSkimmed:()=>d.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),nt&&(0,A.jsx)(X,{label:`Purchases`,landmark:!0,children:(0,A.jsx)(Z,{children:(0,A.jsx)(_t,{children:(0,A.jsx)(De,{kind:`restore`,onRestored:()=>tt(e=>e+1)})})})}),(0,A.jsxs)(X,{label:`Display`,children:[(0,A.jsx)(vt,{}),f?.supported&&(0,A.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,A.jsxs)(N,{"aria-label":`haptic feedback`,children:[(0,A.jsx)(`h2`,{children:`Haptics`}),(0,A.jsxs)(Q,{children:[(0,A.jsx)(`span`,{children:`Taps`}),(0,A.jsx)(t,{type:`button`,$on:f.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":f.taps,onClick:()=>f.change(`taps`,!f.taps)})]}),(0,A.jsxs)(Q,{children:[(0,A.jsx)(`span`,{children:`Game events`}),(0,A.jsx)(t,{type:`button`,$on:f.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":f.events,onClick:()=>f.change(`events`,!f.events)})]})]})}),_.enabled&&u&&(0,A.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${l} s`,children:(0,A.jsxs)(N,{"aria-label":`achievement notification settings`,children:[(0,A.jsx)(`h2`,{children:`Achievements`}),(0,A.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,A.jsx)(ge,{seconds:l,onCommit:u}),n&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(Q,{children:[(0,A.jsx)(`span`,{children:`Swipe to dismiss`}),(0,A.jsx)(t,{type:`button`,$on:e.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":e.swipeDismiss,onClick:()=>n(`swipeDismiss`,!e.swipeDismiss)})]}),(0,A.jsxs)(Q,{children:[(0,A.jsx)(`span`,{children:`Tap to expand`}),(0,A.jsx)(t,{type:`button`,$on:e.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":e.tapExpand,onClick:()=>n(`tapExpand`,!e.tapExpand)})]})]})]})}),(0,A.jsx)($,{icon:`🎨`,inline:(0,A.jsx)(Ke,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,A.jsx)(g,{"aria-label":`use ${e} theme`,"aria-pressed":ce===e,onClick:()=>ue?.(e),type:`button`,variant:ce===e?`primary`:`neutral`,children:(0,A.jsx)(s,{children:t})},e))}),label:`Theme`}),x&&(0,A.jsx)($,{icon:`✦`,label:`Style`,value:E[Ae]?.label??E.tens.label,children:(0,A.jsxs)(N,{"aria-label":`style settings`,children:[(0,A.jsx)(c,{as:`h2`,children:`Style`}),(0,A.jsx)(rt,{value:Ae,previewing:C,isLocked:R,prices:z,onChange:x,onPreview:w}),B&&(0,A.jsx)(Re,{style:C,prices:z,onBought:x,onStop:()=>w?.(null)}),T&&!B&&S&&!S.themeBundle&&(0,A.jsx)(ze,{price:z.themeBundle}),(0,A.jsxs)($e,{children:[`Each style has a light and a dark version, picked by Theme above.`,T&&(S?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),b&&(0,A.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,A.jsx)(Ke,{role:`group`,"aria-label":`layout preference`,children:he.map(e=>(0,A.jsx)(g,{"aria-label":`use ${e} layout`,"aria-pressed":se===e,onClick:()=>b(e),type:`button`,variant:se===e?`primary`:`neutral`,children:(0,A.jsx)(s,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,A.jsx)(X,{danger:!0,label:`Danger zone`,children:(0,A.jsx)($,{danger:!0,icon:`⚠`,label:O?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,A.jsxs)(N,{"aria-label":`danger zone`,children:[(0,A.jsx)(`h2`,{children:`Danger zone`}),(0,A.jsx)(`p`,{children:O?`Reset Sandbox progress and start from the Byte Foundry.`:(0,A.jsxs)(A.Fragment,{children:[`Erase progress in “`,d.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,A.jsxs)(g,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:D,onClick:v,title:D?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,A.jsxs)(s,{children:[`↺ `,O?`Reset Sandbox…`:`Reset current game…`]}),(0,A.jsx)(c,{id:`settings-reset-description`,children:O?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),d.state.intro?.mainGameUnlocked&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,A.jsx)(g,{"aria-label":`Restart current Purge`,disabled:D,onClick:ae,title:D?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,A.jsx)(s,{children:`↺ Restart current Purge…`})})]}),(0,A.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,A.jsxs)(g,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:D,onClick:ie,title:D?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,A.jsx)(s,{children:`↺ Reformat Byte Foundry…`}),(0,A.jsx)(c,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!O&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,A.jsx)(g,{"aria-label":`Erase all game progress`,disabled:D||!1,onClick:Ze,title:D?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,A.jsx)(s,{children:`Erase all game progress…`})})]})]})})}),(0,A.jsxs)(ne,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>L(!1),onConfirm:Qe,open:ke,title:`Reboot?`,children:[(0,A.jsxs)(`p`,{children:[`Awards `,U,` `,W(U),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,A.jsxs)(`p`,{children:[(0,A.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,A.jsxs)(`p`,{children:[(0,A.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{ct as ProgressPortabilityNote,rt as StylePicker,yt as default};