import{B as e,G as t,H as n,I as r,J as i,K as a,L as o,R as s,U as c,V as l,W as u,Y as d,d as f,f as p,g as m,h,i as g,m as _,q as ee,r as te,rt as ne,s as v,t as re,tt as ie,z as y}from"./index-OlkDK5Xt.js";import{i as ae,t as b}from"./react-sySUN5R7.js";import{$o as oe,Qo as se,Xo as ce,_a as le,c as x,d as ue,dc as S,fc as C,g as w,h as T,mc as E,n as de,nr as fe,oa as pe,s as D,ts as me,wi as he}from"./PageHeader-O_lDENGd.js";import{t as O}from"./StatCard-DkuBx02c.js";var k=ae(b(),1),A=w(),j=C.input`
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
`,M=C.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ge({seconds:e,onCommit:t}){let n=(0,k.useRef)(null),[r,i]=(0,k.useState)(null),a=r??e;return(0,k.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(j,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,A.jsxs)(M,{"aria-hidden":`true`,children:[(0,A.jsxs)(`span`,{children:[3,` s`]}),(0,A.jsxs)(`strong`,{children:[a,` s`]}),(0,A.jsxs)(`span`,{children:[15,` s`]})]})]})}var N=C(O)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,P=C.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,_e=C.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ve=C.input`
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
`,F=C.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,I=C.textarea`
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
`,ye={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},be=({game:e})=>{let[t,n]=(0,k.useState)(``),[r,i]=(0,k.useState)(null);return(0,A.jsxs)(N,{"aria-label":`back up progress section`,children:[(0,A.jsx)(`h2`,{children:`Back up progress`}),(0,A.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,A.jsxs)(P,{children:[(0,A.jsx)(D,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,A.jsx)(x,{children:`Copy backup`})}),(0,A.jsx)(D,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,A.jsx)(x,{children:`Download file`})})]}),t&&(0,A.jsx)(I,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,A.jsx)(F,{$error:r.error,role:`status`,children:r.text})]})},xe=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,k.useState)(``),[i,a]=(0,k.useState)(null),[o,s]=(0,k.useState)(!1),c=(0,k.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:ye[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,A.jsxs)(N,{"aria-label":`sandbox tools section`,children:[(0,A.jsx)(`h2`,{children:`Restore backup`}),(0,A.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(I,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,A.jsxs)(P,{children:[(0,A.jsx)(D,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,A.jsx)(x,{children:`Choose file…`})}),(0,A.jsx)(D,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,A.jsx)(x,{children:`Restore backup`})}),(0,A.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,A.jsx)(F,{$error:i.error,role:`status`,children:i.text})]}):(0,A.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},L=C.div`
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
`,Se=({onTermsSkimmed:e,service:t=y()})=>{let[n,r]=(0,k.useState)(!1),[i,a]=(0,k.useState)(!1),[o,s]=(0,k.useState)(!1);(0,k.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let u=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},d=(0,k.useRef)(null),f=(0,k.useRef)(!1),p=(0,k.useRef)(e);return p.current=e,(0,k.useEffect)(()=>{let e=()=>{d.current!==null&&(document.visibilityState===`hidden`?f.current=!0:(f.current&&Date.now()-d.current<=3e3&&p.current?.(),d.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,A.jsxs)(N,{"aria-label":`legal section`,children:[(0,A.jsx)(`h2`,{children:`Legal`}),(0,A.jsxs)(L,{children:[(0,A.jsx)(`a`,{href:l,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,A.jsx)(`a`,{href:c,onClick:()=>{d.current=Date.now(),f.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,A.jsx)(D,{disabled:i,onClick:u,type:`button`,variant:`neutral`,children:(0,A.jsx)(x,{children:`Ad privacy options`})}),o&&(0,A.jsx)(F,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Ce=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:i})=>{let[a,o]=(0,k.useState)(!1),[s,c]=(0,k.useState)(!0),[l,u]=(0,k.useState)(!1),[d,f]=(0,k.useState)(!1),[p,m]=(0,k.useState)(``),[h,g]=(0,k.useState)(!1);(0,k.useEffect)(()=>{let e=!0;return Promise.all([re(n),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,i]);let _=async n=>{g(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?o(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,A.jsxs)(N,{"aria-label":`sandbox section`,children:[(0,A.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,A.jsxs)(P,{children:[a&&(0,A.jsx)(D,{disabled:d,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,A.jsx)(x,{children:`Resume Sandbox`})}),(0,A.jsx)(D,{disabled:d,onClick:()=>a?g(!0):_(`fork`),type:`button`,variant:a?`neutral`:`primary`,children:(0,A.jsx)(x,{children:a?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,A.jsx)(F,{$error:!0,role:`status`,children:p}),(0,A.jsx)(r,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:h,title:`Replace Sandbox?`,children:(0,A.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},we=C(D)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,Te=C.span`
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
`,Ee=({kind:e,price:t,service:n=y(),onRestored:r})=>{let[i,a]=(0,k.useState)(!1),[o,s]=(0,k.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(P,{children:(0,A.jsx)(D,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,A.jsx)(x,{children:i?`Restoring…`:u})})}),o&&(0,A.jsx)(F,{$error:o.error,role:`status`,children:o.text})]}):(0,A.jsxs)(`div`,{children:[(0,A.jsx)(we,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,A.jsxs)(Te,{children:[u,t&&(0,A.jsx)(`small`,{children:t})]})}),o&&(0,A.jsx)(F,{$error:o.error,role:`status`,children:o.text})]})},De=ne(),Oe=`https://www.mohanpednekar.com/projects/tens/`,R=`${Oe}just-one-more-upgrade.mp4`,z=C.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,B=C.span`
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
`,ke=C.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,V=C.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Ae=C.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,H=C.div`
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
`,U=C.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,W=C.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,je=C.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Me=({service:e=y(),version:t=p})=>{let[r,i]=(0,k.useState)([]),[a,o]=(0,k.useState)(!1),[s,c]=(0,k.useState)(!1),[l,u]=(0,k.useState)(!1),d=(0,k.useId)(),m=(0,k.useRef)(null);return(0,k.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,r=()=>{let r=++n;e.getSupportOffers().then(e=>{t&&r===n&&i(e)}).catch(()=>{})},a=e.subscribeEntitlements(r);return r(),()=>{t=!1,a()}},[e]),(0,A.jsxs)(N,{"aria-label":`about section`,children:[(0,A.jsx)(`h2`,{children:`About`}),(0,A.jsxs)(z,{children:[(0,A.jsx)(B,{"aria-hidden":`true`,children:`10`}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(ke,{children:`TENS`}),(0,A.jsx)(V,{children:`The Exponential Number Sequence`}),(0,A.jsxs)(V,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,A.jsxs)(Ae,{children:[(0,A.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,A.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,A.jsxs)(H,{children:[(0,A.jsx)(`button`,{type:`button`,onClick:()=>o(!0),children:`What’s new`}),(0,A.jsx)(`a`,{href:Oe,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,A.jsx)(`a`,{href:`${n}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),ie.getPlatform()===`ios`&&(0,A.jsx)(`button`,{type:`button`,"aria-expanded":s,"aria-controls":d,onClick:()=>{s?c(!1):((0,De.flushSync)(()=>{u(!1),c(!0)}),m.current?.play()?.catch(()=>{}))},children:s?`Close trailer`:`Watch trailer`})]}),(0,A.jsxs)(`div`,{id:d,hidden:!s,children:[s&&(0,A.jsx)(U,{ref:m,"aria-label":`TENS trailer`,src:R,controls:!0,playsInline:!0,preload:`none`,hidden:l,onError:()=>u(!0)}),s&&l&&(0,A.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),r.length>0&&(0,A.jsxs)(W,{"aria-label":`Support TENS`,role:`group`,children:[(0,A.jsx)(`h3`,{children:`Support TENS`}),(0,A.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,A.jsx)(je,{children:r.map(({key:t,price:n})=>(0,A.jsx)(Ee,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),a&&(0,A.jsx)(f,{version:t,initialView:`full`,onClose:()=>o(!1)})]})},G=Object.freeze([...e.map(u),`themeBundle`]),Ne=(e,t=y())=>{let[n,r]=(0,k.useState)({});return(0,k.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(G)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},Pe=C.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Fe=`The store could not complete that. Please try again.`,Ie=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,K=e=>e?`All themes · ${e}`:`All themes`,q=(e,t)=>{let[n,r]=(0,k.useState)(!1),[i,a]=(0,k.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Fe})}catch{a({error:!0,text:Fe})}finally{r(!1)}}}},Le=({style:e,prices:t={},onBought:n,onStop:r,service:i=y()})=>{let{busy:o,status:s,setStatus:c,run:l}=q(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:d}=a[e],f=t[u(e)];return(0,k.useEffect)(()=>{c(null)},[e,c]),(0,A.jsxs)(Pe,{"aria-label":`theme shop`,children:[(0,A.jsxs)(F,{children:[`Previewing `,d,`. Buy it to keep it, or get every style with All themes.`]}),(0,A.jsxs)(P,{children:[(0,A.jsx)(D,{"aria-label":`buy ${d} style`,disabled:o,onClick:()=>l(()=>i.purchase(u(e))),type:`button`,variant:`primary`,children:(0,A.jsx)(x,{children:f?`Buy ${d} · ${f}`:`Buy ${d}`})}),(0,A.jsx)(D,{"aria-label":`buy all themes`,disabled:o,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,A.jsx)(x,{children:K(t.themeBundle)})})]}),(0,A.jsxs)(P,{children:[(0,A.jsx)(D,{"aria-label":`restore purchases`,disabled:o,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,A.jsx)(x,{children:`Restore purchases`})}),(0,A.jsx)(D,{"aria-label":`stop preview`,disabled:o,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,A.jsx)(x,{children:`Stop preview`})})]}),(0,A.jsx)(F,{children:Ie}),s&&(0,A.jsx)(F,{$error:s.error,role:`status`,children:s.text})]})},Re=({price:e,service:t=y()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,k.useState)(!1),{busy:a,status:o,run:s}=q(()=>i(!0),n);return r?(0,A.jsx)(F,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,A.jsxs)(Pe,{"aria-label":`all themes`,children:[(0,A.jsx)(P,{children:(0,A.jsx)(D,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,A.jsx)(x,{children:K(e)})})}),(0,A.jsx)(F,{children:Ie}),o&&(0,A.jsx)(F,{$error:o.error,role:`status`,children:o.text})]})},ze=C.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Be=C(P)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Ve=C.div`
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
`,He=C.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ue=C.li`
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
`,We=C.svg`
  display: block;
  height: 64px;
  width: 100%;
`,J=C.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Ge=C.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,Y=C.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Ke=C.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,qe=C.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Je=C.button`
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
`,Ye=C.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,X=C.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Xe=C.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Ze=C.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Qe=C.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,$e=C.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,et=Object.freeze({}),tt=()=>!1,nt=(0,k.memo)(({value:e,previewing:t=null,isLocked:n=tt,prices:r=et,onChange:o,onPreview:s})=>{let c=E();return(0,A.jsx)(Ke,{role:`group`,"aria-label":`theme style`,children:ee.map(l=>(0,A.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${l.id}`,children:[(0,A.jsx)(qe,{id:`style-section-${l.id}`,children:l.label}),(0,A.jsx)(Y,{children:l.styles.map(l=>{let u=d[`${l}:${c?.mode}`]??i(c?.mode,l),{label:f,description:p}=a[l],m=n(l),h=(t??e)===l;return(0,A.jsxs)(Je,{$preview:u,$selected:h,"aria-label":m?`preview ${f} style (locked)`:`use ${f} style`,"aria-pressed":h,onClick:()=>m?s?.(l):o?.(l),type:`button`,children:[(0,A.jsxs)(Ye,{"aria-hidden":`true`,$preview:u,children:[(0,A.jsx)(X,{$color:u.color.accent,$glow:!!u.game}),(0,A.jsx)(X,{$color:u.color.good,$width:`1.4rem`}),(0,A.jsx)(X,{$color:u.color.warn})]}),(0,A.jsxs)(Xe,{children:[h&&(0,A.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),f]}),(0,A.jsx)(Ze,{$preview:u,children:p}),m&&(0,A.jsxs)($e,{$preview:u,children:[`🔒 `,r[`theme:${l}`]??`Locked`]})]},l)})})]},l.id))})});nt.displayName=`StylePicker`;var rt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},it=C.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,at=C.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${T}
`,Z=({label:e,danger:t=!1,landmark:n=!1,children:r})=>k.Children.toArray(r).length===0?null:(0,A.jsxs)(`div`,{role:n?`region`:void 0,"aria-label":n?e:void 0,children:[(0,A.jsx)(it,{$danger:t,children:e}),(0,A.jsx)(at,{children:r})]}),Q=C.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,ot=C.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
  padding: 0.65rem 0.75rem;
`,st=({cloudAvailable:e})=>(0,A.jsx)(Q,{children:(0,A.jsxs)(ot,{children:[`Progress doesn’t transfer automatically between devices or between web and apps.`,` `,e?`Back it up first, then restore using the same account on a build with compatible Cloud backup.`:`Cloud backup isn’t available in this build, so your main progress stays local.`,` `,`File and paste restores are for Sandbox with Lab Access.`]})}),ct=S`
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
`,lt=C.button`
  ${ct}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,ut=C.div`
  ${ct}
`,dt=C.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,ft=C.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,pt=C.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,mt=C.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ht=C.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,gt=C.div`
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
`,_t=C(gt)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,k.useState)(!1);return i?(0,A.jsx)(Q,{children:(0,A.jsxs)(ut,{$danger:r,children:[(0,A.jsx)(ft,{"aria-hidden":`true`,children:e}),(0,A.jsx)(pt,{children:t}),i]})}):(0,A.jsxs)(Q,{children:[(0,A.jsxs)(lt,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,A.jsx)(ft,{"aria-hidden":`true`,children:e}),(0,A.jsx)(pt,{children:t}),n!=null&&n!==``&&(0,A.jsx)(mt,{children:n}),(0,A.jsx)(ht,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,A.jsx)(gt,{children:o})]})},vt=(0,k.memo)(function(){let[e,t]=(0,k.useState)(()=>h(_(new Date)));return(0,k.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(h(_(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,A.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,A.jsxs)(N,{"aria-label":`today’s thought`,children:[(0,A.jsx)(`h2`,{children:`Thought for the day`}),(0,A.jsx)(`p`,{children:e})]})}):null}),yt=({achievementGestures:e,onAchievementGestureChange:n,achievementNotificationSeconds:i,onAchievementNotificationSecondsChange:c,game:l,gameHaptics:u,rebootIntroPending:d=!1,onReset:f,onResetByteFoundry:p,onRestartPurge:h,onSandboxOpened:_,layoutMode:ee=`auto`,onLayoutModeChange:ne,themePreference:re=`system`,onThemePreferenceChange:ie,themeStyle:ae=t,onThemeStyleChange:b,themeEntitlements:S=null,themePreview:C=null,onThemePreviewChange:w,themesForSale:T=o})=>{let E=le(l.state),O=!!l.sandboxActive,j=l.supporterUnlocked,M=!O,[I,ye]=(0,k.useState)(``),[L,we]=(0,k.useState)(null),[Te,De]=(0,k.useState)(!1),[Oe,R]=(0,k.useState)(!1),z=(0,k.useCallback)(e=>!s(e,S,T),[S,T]),B=Ne(T&&!!b),ke=z(ae)?t:ae,V=!!(C&&z(C));(0,k.useEffect)(()=>()=>w?.(null),[w]);let Ae=l.state.era?.count??0,H=l.state.eons?.balance??0,U=pe(l.state),W=fe(l.state),je=l.state.purge?.points??0,G=e=>e===1?`Kernel`:`Kernels`,Pe=he(l.state,{kind:`rebootReached`}),Fe=he(l.state,{kind:`googolReached`}),Ie=he(l.state,{kind:`storageUnlocked`}),K=l.state.prestigeMuseum??{history:[],pinnedIds:[]},q=new Set(K.pinnedIds??[]),Y=K.history??[],Ke=Y.filter(e=>q.has(e.id)),qe=j?Y:Y.slice(0,1),Je=e=>{e.preventDefault();let t=l.redeemUnlockCode(I);t.ok?(ye(``),we({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):we({error:!0,text:`That code is not valid.`})},Ye=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&l.renameSaveSlot(e.id,t)},X=e=>{E&&e.isActive||window.confirm(te(e))&&l.clearSlot(e.id)},Xe=()=>{E||window.confirm(g())&&l.eraseAllSaveProgress()},Ze=()=>{pe(l.state)&&(l.actions.eraAscend(),R(!1))},[$e,et]=(0,k.useState)(0),tt=!!y().iapAvailable,it=rt(l.opsSamples??[],`money`),at=rt(l.opsSamples??[],`prestigePoints`);return(0,A.jsxs)(ze,{children:[(0,A.jsx)(de,{title:`Settings`}),(0,A.jsxs)(Z,{label:`Game`,children:[O&&(0,A.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,A.jsx)(xe,{restoreBackup:l.restoreSandboxBackup,unlocked:j})}),!O&&(0,A.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,A.jsx)(Ce,{changeSandbox:l.changeSandbox,onOpened:_,purchaseRevision:$e,slotId:l.savesMeta?.activeSlotId??`0`},l.savesMeta?.activeSlotId)}),!1,M&&(0,A.jsx)($,{icon:`💛`,label:`Supporter`,value:j?`Unlocked`:`Free`,children:(0,A.jsxs)(N,{"aria-label":`supporter pack section`,children:[(0,A.jsx)(`h2`,{children:`Supporter pack`}),(0,A.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),j?(0,A.jsxs)(F,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(J,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,A.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,A.jsxs)(_e,{onSubmit:Je,children:[(0,A.jsx)(ve,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>ye(e.target.value),placeholder:`Enter unlock code`,value:I}),(0,A.jsx)(D,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,A.jsx)(x,{children:`Redeem code`})})]})]}),L&&(0,A.jsx)(F,{$error:L.error,children:L.text})]})}),!O&&(0,A.jsx)($,{icon:`💾`,label:`Game slots`,value:l.saveSlots?.find(e=>e.isActive)?.name,children:(0,A.jsxs)(N,{"aria-label":`game slots section`,children:[(0,A.jsx)(`h2`,{children:`Game slots`}),(0,A.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(l.saveSlots??[]).map(e=>(0,A.jsxs)(Be,{$active:e.isActive,children:[(0,A.jsxs)(Ve,{children:[(0,A.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,A.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:M?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,A.jsxs)(P,{children:[!e.isActive&&(0,A.jsx)(D,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>l.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,A.jsx)(x,{children:`Play`})}),(0,A.jsx)(D,{"aria-label":`rename ${e.name}`,onClick:()=>Ye(e),type:`button`,variant:`neutral`,children:(0,A.jsx)(x,{children:`Rename`})}),(0,A.jsx)(D,{"aria-label":`clear ${e.name}`,disabled:E&&e.isActive,onClick:()=>X(e),title:E&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,A.jsx)(x,{children:`Clear…`})})]})]},e.id))]})}),Pe&&(0,A.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${H} ${G(H)}`,children:(0,A.jsxs)(N,{"aria-label":`reboot section`,children:[(0,A.jsx)(`h2`,{children:`Reboot`}),(0,A.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,A.jsxs)(P,{children:[(0,A.jsx)(`span`,{children:`Reboots`}),(0,A.jsx)(`strong`,{children:Ae})]}),(0,A.jsxs)(P,{children:[(0,A.jsx)(`span`,{children:`Kernels`}),(0,A.jsxs)(`strong`,{children:[H,` `,G(H)]})]}),(0,A.jsx)(`p`,{children:U?`Ready — next Reboot awards ${W} ${G(W)}.`:`Requires 1 Googol PP unspent (you have ${ce(je)} PP).`}),(0,A.jsx)(D,{"aria-label":d?`Reboot — introduction pending`:U?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!U||d,onClick:()=>R(!0),type:`button`,variant:`prestige`,children:(0,A.jsx)(x,{children:`⏻ Reboot…`})})]})}),Fe&&(0,A.jsx)($,{icon:`📜`,label:`System log`,value:j?`${Y.length}`:`🔒`,children:(0,A.jsxs)(N,{"aria-label":`system log section`,children:[(0,A.jsx)(`h2`,{children:`System log`}),j?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ke.length>0&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(J,{children:`Pinned`}),(0,A.jsx)(He,{"aria-label":`pinned purge entries`,children:Ke.map(e=>(0,A.jsxs)(Ue,{children:[(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,A.jsx)(`div`,{children:(0,A.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,oe(e.moneyBits)]})})]}),(0,A.jsx)(D,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>l.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,A.jsx)(x,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,A.jsx)(J,{children:`Recent history`}),qe.length===0?(0,A.jsx)(J,{children:`No purges recorded yet.`}):(0,A.jsx)(He,{"aria-label":`system log history`,children:qe.map(e=>(0,A.jsxs)(Ue,{children:[(0,A.jsxs)(`div`,{children:[(0,A.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,A.jsx)(`div`,{children:(0,A.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,se(e.moneyBits)]})})]}),q.has(e.id)?(0,A.jsx)(D,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>l.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,A.jsx)(x,{children:`Unpin`})}):(0,A.jsx)(D,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:q.size>=10,onClick:()=>l.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,A.jsx)(x,{children:`Pin`})})]},e.id))})]}):(0,A.jsxs)(J,{children:[`History still records in the background.`,M&&` Unlock Supporter to browse past purges and pin up to 10.`,Y.length>0&&` Latest: Purge #${Y[0].purgeNumber} (+${Y[0].pointsAwarded} PP).`]})]})}),Ie&&(0,A.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>l.actions.recordEasterEgg?.(`taskManagerOpened`),value:j?null:`🔒`,children:(0,A.jsxs)(N,{"aria-label":`task manager section`,children:[(0,A.jsx)(`h2`,{children:`Task Manager`}),j?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,oe(l.state.resources?.base??0),` · PP: `,l.state.purge?.points??0]}),(0,A.jsx)(J,{children:`Bits`}),(0,A.jsx)(We,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,A.jsx)(`path`,{d:it||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,A.jsx)(J,{children:`Purge Points`}),(0,A.jsx)(We,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,A.jsx)(`path`,{d:at||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,A.jsx)(J,{children:M?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,A.jsxs)(Z,{label:`Data`,children:[!O&&(0,A.jsx)(st,{cloudAvailable:!1}),!1,!O&&(0,A.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,A.jsx)(be,{game:l})}),(0,A.jsx)($,{icon:`ℹ`,label:`About`,children:(0,A.jsx)(Me,{})}),(0,A.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,A.jsx)(Se,{onTermsSkimmed:()=>l.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),tt&&(0,A.jsx)(Z,{label:`Purchases`,landmark:!0,children:(0,A.jsx)(Q,{children:(0,A.jsx)(_t,{children:(0,A.jsx)(Ee,{kind:`restore`,onRestored:()=>et(e=>e+1)})})})}),(0,A.jsxs)(Z,{label:`Display`,children:[(0,A.jsx)(vt,{}),u?.supported&&(0,A.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,A.jsxs)(N,{"aria-label":`haptic feedback`,children:[(0,A.jsx)(`h2`,{children:`Haptics`}),(0,A.jsxs)(dt,{children:[(0,A.jsx)(`span`,{children:`Taps`}),(0,A.jsx)(v,{type:`button`,$on:u.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":u.taps,onClick:()=>u.change(`taps`,!u.taps)})]}),(0,A.jsxs)(dt,{children:[(0,A.jsx)(`span`,{children:`Game events`}),(0,A.jsx)(v,{type:`button`,$on:u.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":u.events,onClick:()=>u.change(`events`,!u.events)})]})]})}),me.enabled&&c&&(0,A.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${i} s`,children:(0,A.jsxs)(N,{"aria-label":`achievement notification settings`,children:[(0,A.jsx)(`h2`,{children:`Achievements`}),(0,A.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,A.jsx)(ge,{seconds:i,onCommit:c}),n&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(dt,{children:[(0,A.jsx)(`span`,{children:`Swipe to dismiss`}),(0,A.jsx)(v,{type:`button`,$on:e.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":e.swipeDismiss,onClick:()=>n(`swipeDismiss`,!e.swipeDismiss)})]}),(0,A.jsxs)(dt,{children:[(0,A.jsx)(`span`,{children:`Tap to expand`}),(0,A.jsx)(v,{type:`button`,$on:e.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":e.tapExpand,onClick:()=>n(`tapExpand`,!e.tapExpand)})]})]})]})}),(0,A.jsx)($,{icon:`🎨`,inline:(0,A.jsx)(Ge,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,A.jsx)(D,{"aria-label":`use ${e} theme`,"aria-pressed":re===e,onClick:()=>ie?.(e),type:`button`,variant:re===e?`primary`:`neutral`,children:(0,A.jsx)(x,{children:t})},e))}),label:`Theme`}),b&&(0,A.jsx)($,{icon:`✦`,label:`Style`,value:a[ke]?.label??a.tens.label,children:(0,A.jsxs)(N,{"aria-label":`style settings`,children:[(0,A.jsx)(ue,{as:`h2`,children:`Style`}),(0,A.jsx)(nt,{value:ke,previewing:C,isLocked:z,prices:B,onChange:b,onPreview:w}),V&&(0,A.jsx)(Le,{style:C,prices:B,onBought:b,onStop:()=>w?.(null)}),T&&!V&&S&&!S.themeBundle&&(0,A.jsx)(Re,{price:B.themeBundle}),(0,A.jsxs)(Qe,{children:[`Each style has a light and a dark version, picked by Theme above.`,T&&(S?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),ne&&(0,A.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,A.jsx)(Ge,{role:`group`,"aria-label":`layout preference`,children:m.map(e=>(0,A.jsx)(D,{"aria-label":`use ${e} layout`,"aria-pressed":ee===e,onClick:()=>ne(e),type:`button`,variant:ee===e?`primary`:`neutral`,children:(0,A.jsx)(x,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,A.jsx)(Z,{danger:!0,label:`Danger zone`,children:(0,A.jsx)($,{danger:!0,icon:`⚠`,label:O?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,A.jsxs)(N,{"aria-label":`danger zone`,children:[(0,A.jsx)(`h2`,{children:`Danger zone`}),(0,A.jsx)(`p`,{children:O?`Reset Sandbox progress and start from the Byte Foundry.`:(0,A.jsxs)(A.Fragment,{children:[`Erase progress in “`,l.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,A.jsxs)(D,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:E,onClick:f,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,A.jsxs)(x,{children:[`↺ `,O?`Reset Sandbox…`:`Reset current game…`]}),(0,A.jsx)(ue,{id:`settings-reset-description`,children:O?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),l.state.intro?.mainGameUnlocked&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,A.jsx)(D,{"aria-label":`Restart current Purge`,disabled:E,onClick:h,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,A.jsx)(x,{children:`↺ Restart current Purge…`})})]}),(0,A.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,A.jsxs)(D,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:E,onClick:p,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,A.jsx)(x,{children:`↺ Reformat Byte Foundry…`}),(0,A.jsx)(ue,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!O&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,A.jsx)(D,{"aria-label":`Erase all game progress`,disabled:E||!1,onClick:Xe,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,A.jsx)(x,{children:`Erase all game progress…`})})]})]})})}),(0,A.jsxs)(r,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>R(!1),onConfirm:Ze,open:Oe,title:`Reboot?`,children:[(0,A.jsxs)(`p`,{children:[`Awards `,W,` `,G(W),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,A.jsxs)(`p`,{children:[(0,A.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,A.jsxs)(`p`,{children:[(0,A.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{st as ProgressPortabilityNote,nt as StylePicker,yt as default};