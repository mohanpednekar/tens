import{A as e,B as t,F as n,H as r,I as i,J as a,L as o,M as s,N as c,P as l,R as u,U as d,V as f,X as p,a as m,d as h,f as g,i as _,j as ee,l as v,n as te,p as ne,z as re}from"./index-CU24Uitu.js";import{i as ie,t as ae}from"./react-sySUN5R7.js";import{Go as oe,Ho as se,Wo as ce,ac as y,er as le,h as b,m as x,n as ue,na as de,nc as S,o as C,pa as fe,qo as pe,rc as w,s as T,u as me,xi as he}from"./PageHeader-3XM0EYdl.js";import{t as E}from"./StatCard-DBziEcDL.js";var D=ie(ae(),1),O=b(),k=w.input`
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
`,A=w.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function ge({seconds:e,onCommit:t}){let n=(0,D.useRef)(null),[r,i]=(0,D.useState)(null),a=r??e;return(0,D.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(k,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,O.jsxs)(A,{"aria-hidden":`true`,children:[(0,O.jsxs)(`span`,{children:[3,` s`]}),(0,O.jsxs)(`strong`,{children:[a,` s`]}),(0,O.jsxs)(`span`,{children:[15,` s`]})]})]})}var j=w(E)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,M=w.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,_e=w.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ve=w.input`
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
`,N=w.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,P=w.textarea`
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
`,ye={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`},be=({game:e})=>{let[t,n]=(0,D.useState)(``),[r,i]=(0,D.useState)(null),a=(0,D.useRef)(null),o=async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},s=()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a backup or choose a file first.`});if(!window.confirm(`Replace the progress in this slot with this backup? Your current progress in the slot will be lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Progress restored.`}:{error:!0,text:ye[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,O.jsxs)(j,{"aria-label":`backup and restore section`,children:[(0,O.jsx)(`h2`,{children:`Backup / Restore`}),(0,O.jsx)(P,{"aria-label":`backup contents`,onChange:e=>n(e.target.value),placeholder:`Paste backup here to restore`,value:t}),(0,O.jsxs)(M,{children:[(0,O.jsx)(C,{onClick:o,type:`button`,children:(0,O.jsx)(T,{children:`Copy backup`})}),(0,O.jsx)(C,{onClick:s,type:`button`,children:(0,O.jsx)(T,{children:`Download file`})}),(0,O.jsx)(C,{onClick:()=>a.current?.click(),type:`button`,children:(0,O.jsx)(T,{children:`Choose file…`})}),(0,O.jsx)(C,{onClick:()=>c(t),type:`button`,children:(0,O.jsx)(T,{children:`Import`})}),(0,O.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,O.jsx)(N,{$error:r.error,children:r.text})]})},F=w.div`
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
`,xe=({onTermsSkimmed:e})=>{let t=(0,D.useRef)(null),r=(0,D.useRef)(!1),i=(0,D.useRef)(e);return i.current=e,(0,D.useEffect)(()=>{let e=()=>{t.current!==null&&(document.visibilityState===`hidden`?r.current=!0:(r.current&&Date.now()-t.current<=3e3&&i.current?.(),t.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,O.jsxs)(j,{"aria-label":`legal section`,children:[(0,O.jsx)(`h2`,{children:`Legal`}),(0,O.jsxs)(F,{children:[(0,O.jsx)(`a`,{href:n,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,O.jsx)(`a`,{href:o,onClick:()=>{t.current=Date.now(),r.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]})},Se=({changeSandbox:t,onOpened:n,slotId:r,purchaseRevision:i})=>{let[a,o]=(0,D.useState)(!1),[s,c]=(0,D.useState)(!0),[l,u]=(0,D.useState)(!1),[d,f]=(0,D.useState)(!1),[p,m]=(0,D.useState)(``),[h,g]=(0,D.useState)(!1);(0,D.useEffect)(()=>{let e=!0;return Promise.all([te(r),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r,i]);let _=async e=>{g(!1),f(!0),m(``);let r=await t(e);f(!1),r.ok?n?.():r.reason===`sandbox_exists`?o(!0):m(r.reason===`missing_sandbox`?`This sandbox could not be loaded. Start a new fork to continue.`:`Could not open Sandbox.`)};return(0,O.jsxs)(j,{"aria-label":`sandbox section`,children:[(0,O.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,O.jsxs)(M,{children:[a&&(0,O.jsx)(C,{disabled:d,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,O.jsx)(T,{children:`Resume Sandbox`})}),(0,O.jsx)(C,{disabled:d,onClick:()=>a?g(!0):_(`fork`),type:`button`,variant:a?`neutral`:`primary`,children:(0,O.jsx)(T,{children:a?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,O.jsx)(N,{$error:!0,role:`status`,children:p}),(0,O.jsx)(e,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:h,title:`Replace Sandbox?`,children:(0,O.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},I=w(C)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,L=w.span`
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
`,Ce=({kind:e,price:t,service:n=c(),onRestored:r})=>{let[i,a]=(0,D.useState)(!1),[o,s]=(0,D.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),s(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(M,{children:(0,O.jsx)(C,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,O.jsx)(T,{children:i?`Restoring…`:d})})}),o&&(0,O.jsx)(N,{$error:o.error,role:`status`,children:o.text})]}):(0,O.jsxs)(`div`,{children:[(0,O.jsx)(I,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,O.jsxs)(L,{children:[d,t&&(0,O.jsx)(`small`,{children:t})]})}),o&&(0,O.jsx)(N,{$error:o.error,role:`status`,children:o.text})]})},we=p(),Te=`https://www.mohanpednekar.com/projects/tens/`,Ee=`${Te}just-one-more-upgrade.mp4`,R=w.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,z=w.span`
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
`,B=w.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,V=w.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,De=w.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Oe=w.div`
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
`,H=w.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,U=w.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,W=w.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,ke=({service:e=c()})=>{let[t,n]=(0,D.useState)([]),[r,o]=(0,D.useState)(!1),[s,l]=(0,D.useState)(!1),u=(0,D.useId)(),d=(0,D.useRef)(null);return(0,D.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,r=0,i=()=>{let i=++r;e.getSupportOffers().then(e=>{t&&i===r&&n(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,O.jsxs)(j,{"aria-label":`about section`,children:[(0,O.jsx)(`h2`,{children:`About`}),(0,O.jsxs)(R,{children:[(0,O.jsx)(z,{"aria-hidden":`true`,children:`10`}),(0,O.jsxs)(`div`,{children:[(0,O.jsx)(B,{children:`TENS`}),(0,O.jsx)(V,{children:`The Exponential Number Sequence`}),(0,O.jsx)(V,{children:`Made by Mohan Pednekar`})]})]}),(0,O.jsxs)(De,{children:[(0,O.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,O.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,O.jsxs)(Oe,{children:[(0,O.jsx)(`a`,{href:Te,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,O.jsx)(`a`,{href:`${i}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),a.getPlatform()===`ios`&&(0,O.jsx)(`button`,{type:`button`,"aria-expanded":r,"aria-controls":u,onClick:()=>{r?o(!1):((0,we.flushSync)(()=>{l(!1),o(!0)}),d.current?.play()?.catch(()=>{}))},children:r?`Close trailer`:`Watch trailer`})]}),(0,O.jsxs)(`div`,{id:u,hidden:!r,children:[r&&(0,O.jsx)(H,{ref:d,"aria-label":`TENS trailer`,src:Ee,controls:!0,playsInline:!0,preload:`none`,hidden:s,onError:()=>l(!0)}),r&&s&&(0,O.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),t.length>0&&(0,O.jsxs)(U,{"aria-label":`Support TENS`,role:`group`,children:[(0,O.jsx)(`h3`,{children:`Support TENS`}),(0,O.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,O.jsx)(W,{children:t.map(({key:t,price:n})=>(0,O.jsx)(Ce,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]})]})},Ae=Object.freeze([...l.map(u),`themeBundle`]),je=(e,t=c())=>{let[n,r]=(0,D.useState)({});return(0,D.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Ae)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},G=w.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Me=`The store could not complete that. Please try again.`,Ne=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,Pe=e=>e?`All themes · ${e}`:`All themes`,K=(e,t)=>{let[n,r]=(0,D.useState)(!1),[i,a]=(0,D.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Me})}catch{a({error:!0,text:Me})}finally{r(!1)}}}},Fe=({style:e,prices:n={},onBought:r,onStop:i,service:a=c()})=>{let{busy:o,status:s,setStatus:l,run:d}=K(()=>r?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:f}=t[e],p=n[u(e)];return(0,D.useEffect)(()=>{l(null)},[e,l]),(0,O.jsxs)(G,{"aria-label":`theme shop`,children:[(0,O.jsxs)(N,{children:[`Previewing `,f,`. Buy it to keep it, or get every style with All themes.`]}),(0,O.jsxs)(M,{children:[(0,O.jsx)(C,{"aria-label":`buy ${f} style`,disabled:o,onClick:()=>d(()=>a.purchase(u(e))),type:`button`,variant:`primary`,children:(0,O.jsx)(T,{children:p?`Buy ${f} · ${p}`:`Buy ${f}`})}),(0,O.jsx)(C,{"aria-label":`buy all themes`,disabled:o,onClick:()=>d(()=>a.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,O.jsx)(T,{children:Pe(n.themeBundle)})})]}),(0,O.jsxs)(M,{children:[(0,O.jsx)(C,{"aria-label":`restore purchases`,disabled:o,onClick:()=>d(()=>a.restore()),type:`button`,variant:`ghost`,children:(0,O.jsx)(T,{children:`Restore purchases`})}),(0,O.jsx)(C,{"aria-label":`stop preview`,disabled:o,onClick:()=>i?.(),type:`button`,variant:`ghost`,children:(0,O.jsx)(T,{children:`Stop preview`})})]}),(0,O.jsx)(N,{children:Ne}),s&&(0,O.jsx)(N,{$error:s.error,role:`status`,children:s.text})]})},Ie=({price:e,service:t=c()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,D.useState)(!1),{busy:a,status:o,run:s}=K(()=>i(!0),n);return r?(0,O.jsx)(N,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,O.jsxs)(G,{"aria-label":`all themes`,children:[(0,O.jsx)(M,{children:(0,O.jsx)(C,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,O.jsx)(T,{children:Pe(e)})})}),(0,O.jsx)(N,{children:Ne}),o&&(0,O.jsx)(N,{$error:o.error,role:`status`,children:o.text})]})},Le=w.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Re=w(M)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,ze=w.div`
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
`,Be=w.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ve=w.li`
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
`,He=w.svg`
  display: block;
  height: 64px;
  width: 100%;
`,q=w.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Ue=w.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,J=w.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Y=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,We=w.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Ge=w.button`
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
`,Ke=w.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,X=w.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,qe=w.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Je=w.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Ye=w.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,Xe=w.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,Ze=Object.freeze({}),Qe=()=>!1,$e=(0,D.memo)(({value:e,previewing:n=null,isLocked:i=Qe,prices:a=Ze,onChange:o,onPreview:s})=>{let c=y();return(0,O.jsx)(Y,{role:`group`,"aria-label":`theme style`,children:f.map(l=>(0,O.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${l.id}`,children:[(0,O.jsx)(We,{id:`style-section-${l.id}`,children:l.label}),(0,O.jsx)(J,{children:l.styles.map(l=>{let u=d[`${l}:${c?.mode}`]??r(c?.mode,l),{label:f,description:p}=t[l],m=i(l),h=(n??e)===l;return(0,O.jsxs)(Ge,{$preview:u,$selected:h,"aria-label":m?`preview ${f} style (locked)`:`use ${f} style`,"aria-pressed":h,onClick:()=>m?s?.(l):o?.(l),type:`button`,children:[(0,O.jsxs)(Ke,{"aria-hidden":`true`,$preview:u,children:[(0,O.jsx)(X,{$color:u.color.accent,$glow:!!u.game}),(0,O.jsx)(X,{$color:u.color.good,$width:`1.4rem`}),(0,O.jsx)(X,{$color:u.color.warn})]}),(0,O.jsxs)(qe,{children:[h&&(0,O.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),f]}),(0,O.jsx)(Je,{$preview:u,children:p}),m&&(0,O.jsxs)(Xe,{$preview:u,children:[`🔒 `,a[`theme:${l}`]??`Locked`]})]},l)})})]},l.id))})});$e.displayName=`StylePicker`;var et=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},tt=w.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,nt=w.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${x}
`,Z=({label:e,danger:t=!1,children:n})=>D.Children.toArray(n).length===0?null:(0,O.jsxs)(`div`,{children:[(0,O.jsx)(tt,{$danger:t,children:e}),(0,O.jsx)(nt,{children:n})]}),rt=w.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,it=S`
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
`,at=w.button`
  ${it}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,ot=w.div`
  ${it}
`,Q=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,st=w.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,ct=w.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,lt=w.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ut=w.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,dt=w.div`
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
`,ft=w(dt)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,D.useState)(!1);return i?(0,O.jsx)(rt,{children:(0,O.jsxs)(ot,{$danger:r,children:[(0,O.jsx)(st,{"aria-hidden":`true`,children:e}),(0,O.jsx)(ct,{children:t}),i]})}):(0,O.jsxs)(rt,{children:[(0,O.jsxs)(at,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,O.jsx)(st,{"aria-hidden":`true`,children:e}),(0,O.jsx)(ct,{children:t}),n!=null&&n!==``&&(0,O.jsx)(lt,{children:n}),(0,O.jsx)(ut,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,O.jsx)(dt,{children:o})]})},pt=(0,D.memo)(function(){let[e,t]=(0,D.useState)(()=>g(h(new Date)));return(0,D.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(g(h(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,O.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,O.jsxs)(j,{"aria-label":`today’s thought`,children:[(0,O.jsx)(`h2`,{children:`Thought for the day`}),(0,O.jsx)(`p`,{children:e})]})}):null}),mt=({achievementGestures:n,onAchievementGestureChange:r,achievementNotificationSeconds:i,onAchievementNotificationSecondsChange:a,game:o,gameHaptics:l,onReset:u,onResetByteFoundry:d,onRestartPurge:f,onSandboxOpened:p,layoutMode:h=`auto`,onLayoutModeChange:g,themePreference:te=`system`,onThemePreferenceChange:ie,themeStyle:ae=re,onThemeStyleChange:y,themeEntitlements:b=null,themePreview:x=null,onThemePreviewChange:S,themesForSale:w=ee})=>{let E=fe(o.state),k=!!o.sandboxActive,A=o.supporterUnlocked,P=!k,[ye,F]=(0,D.useState)(``),[I,L]=(0,D.useState)(null),[we,Te]=(0,D.useState)(!1),[Ee,R]=(0,D.useState)(!1),z=(0,D.useCallback)(e=>!s(e,b,w),[b,w]),B=je(w&&!!y),V=z(ae)?re:ae,De=!!(x&&z(x));(0,D.useEffect)(()=>()=>S?.(null),[S]);let Oe=o.state.era?.count??0,H=o.state.eons?.balance??0,U=de(o.state),W=le(o.state),Ae=o.state.purge?.points??0,G=e=>e===1?`Kernel`:`Kernels`,Me=he(o.state,{kind:`rebootReached`}),Ne=he(o.state,{kind:`googolReached`}),Pe=he(o.state,{kind:`storageUnlocked`}),K=o.state.prestigeMuseum??{history:[],pinnedIds:[]},J=new Set(K.pinnedIds??[]),Y=K.history??[],We=Y.filter(e=>J.has(e.id)),Ge=A?Y:Y.slice(0,1),Ke=e=>{e.preventDefault();let t=o.redeemUnlockCode(ye);t.ok?(F(``),L({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):L({error:!0,text:`That code is not valid.`})},X=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&o.renameSaveSlot(e.id,t)},qe=e=>{E&&e.isActive||window.confirm(_(e))&&o.clearSlot(e.id)},Je=()=>{E||window.confirm(m())&&o.eraseAllSaveProgress()},Xe=()=>{de(o.state)&&(o.actions.eraAscend(),R(!1))},[Ze,Qe]=(0,D.useState)(0),tt=!!c().iapAvailable,nt=et(o.opsSamples??[],`money`),it=et(o.opsSamples??[],`prestigePoints`);return(0,O.jsxs)(Le,{children:[(0,O.jsx)(ue,{title:`Settings`}),(0,O.jsxs)(Z,{label:`Game`,children:[!k&&(0,O.jsx)($,{icon:`🧪`,label:`Sandbox`,children:(0,O.jsx)(Se,{changeSandbox:o.changeSandbox,onOpened:p,purchaseRevision:Ze,slotId:o.savesMeta?.activeSlotId??`0`},o.savesMeta?.activeSlotId)}),!1,P&&(0,O.jsx)($,{icon:`💛`,label:`Supporter`,value:A?`Unlocked`:`Free`,children:(0,O.jsxs)(j,{"aria-label":`supporter pack section`,children:[(0,O.jsx)(`h2`,{children:`Supporter pack`}),(0,O.jsx)(`p`,{children:`Optional extras for game slots, the System log, and Task Manager.`}),A?(0,O.jsxs)(N,{children:[`Unlocked. `,3,` game slots · System log · Task Manager.`]}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(q,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,O.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,O.jsxs)(_e,{onSubmit:Ke,children:[(0,O.jsx)(ve,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>F(e.target.value),placeholder:`Enter unlock code`,value:ye}),(0,O.jsx)(C,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,O.jsx)(T,{children:`Redeem code`})})]})]}),I&&(0,O.jsx)(N,{$error:I.error,children:I.text})]})}),!k&&(0,O.jsx)($,{icon:`💾`,label:`Game slots`,value:o.saveSlots?.find(e=>e.isActive)?.name,children:(0,O.jsxs)(j,{"aria-label":`game slots section`,children:[(0,O.jsx)(`h2`,{children:`Game slots`}),(0,O.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(o.saveSlots??[]).map(e=>(0,O.jsxs)(Re,{$active:e.isActive,children:[(0,O.jsxs)(ze,{children:[(0,O.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,O.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:P?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,O.jsxs)(M,{children:[!e.isActive&&(0,O.jsx)(C,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>o.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,O.jsx)(T,{children:`Play`})}),(0,O.jsx)(C,{"aria-label":`rename ${e.name}`,onClick:()=>X(e),type:`button`,variant:`neutral`,children:(0,O.jsx)(T,{children:`Rename`})}),(0,O.jsx)(C,{"aria-label":`clear ${e.name}`,disabled:E&&e.isActive,onClick:()=>qe(e),title:E&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(T,{children:`Clear…`})})]})]},e.id))]})}),Me&&(0,O.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${H} ${G(H)}`,children:(0,O.jsxs)(j,{"aria-label":`reboot section`,children:[(0,O.jsx)(`h2`,{children:`Reboot`}),(0,O.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,O.jsxs)(M,{children:[(0,O.jsx)(`span`,{children:`Reboots`}),(0,O.jsx)(`strong`,{children:Oe})]}),(0,O.jsxs)(M,{children:[(0,O.jsx)(`span`,{children:`Kernels`}),(0,O.jsxs)(`strong`,{children:[H,` `,G(H)]})]}),(0,O.jsx)(`p`,{children:U?`Ready — next Reboot awards ${W} ${G(W)}.`:`Requires 1 Googol PP unspent (you have ${se(Ae)} PP).`}),(0,O.jsx)(C,{"aria-label":U?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!U,onClick:()=>R(!0),type:`button`,variant:`prestige`,children:(0,O.jsx)(T,{children:`⏻ Reboot…`})})]})}),Ne&&(0,O.jsx)($,{icon:`📜`,label:`System log`,value:A?`${Y.length}`:`🔒`,children:(0,O.jsxs)(j,{"aria-label":`system log section`,children:[(0,O.jsx)(`h2`,{children:`System log`}),A?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),We.length>0&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(q,{children:`Pinned`}),(0,O.jsx)(Be,{"aria-label":`pinned purge entries`,children:We.map(e=>(0,O.jsxs)(Ve,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,oe(e.moneyBits)]})})]}),(0,O.jsx)(C,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(T,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,O.jsx)(q,{children:`Recent history`}),Ge.length===0?(0,O.jsx)(q,{children:`No purges recorded yet.`}):(0,O.jsx)(Be,{"aria-label":`system log history`,children:Ge.map(e=>(0,O.jsxs)(Ve,{children:[(0,O.jsxs)(`div`,{children:[(0,O.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,O.jsx)(`div`,{children:(0,O.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ce(e.moneyBits)]})})]}),J.has(e.id)?(0,O.jsx)(C,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>o.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(T,{children:`Unpin`})}):(0,O.jsx)(C,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:J.size>=10,onClick:()=>o.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,O.jsx)(T,{children:`Pin`})})]},e.id))})]}):(0,O.jsxs)(q,{children:[`History still records in the background.`,P&&` Unlock Supporter to browse past purges and pin up to 10.`,Y.length>0&&` Latest: Purge #${Y[0].purgeNumber} (+${Y[0].pointsAwarded} PP).`]})]})}),Pe&&(0,O.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>o.actions.recordEasterEgg?.(`taskManagerOpened`),value:A?null:`🔒`,children:(0,O.jsxs)(j,{"aria-label":`task manager section`,children:[(0,O.jsx)(`h2`,{children:`Task Manager`}),A?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,oe(o.state.resources?.base??0),` · PP: `,o.state.purge?.points??0]}),(0,O.jsx)(q,{children:`Bits`}),(0,O.jsx)(He,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:nt||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,O.jsx)(q,{children:`Purge Points`}),(0,O.jsx)(He,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,O.jsx)(`path`,{d:it||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,O.jsx)(q,{children:P?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,O.jsxs)(Z,{label:`Data`,children:[!1,!k&&(0,O.jsx)($,{icon:`🗄`,label:`Backup / Restore`,children:(0,O.jsx)(be,{game:o})}),tt&&(0,O.jsx)(rt,{children:(0,O.jsx)(ft,{children:(0,O.jsx)(Ce,{kind:`restore`,onRestored:()=>Qe(e=>e+1)})})}),(0,O.jsx)($,{icon:`ℹ`,label:`About`,children:(0,O.jsx)(ke,{})}),(0,O.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,O.jsx)(xe,{onTermsSkimmed:()=>o.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,O.jsxs)(Z,{label:`Display`,children:[(0,O.jsx)(pt,{}),l?.supported&&(0,O.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,O.jsxs)(j,{"aria-label":`haptic feedback`,children:[(0,O.jsx)(`h2`,{children:`Haptics`}),(0,O.jsxs)(Q,{children:[(0,O.jsx)(`span`,{children:`Taps`}),(0,O.jsx)(v,{type:`button`,$on:l.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":l.taps,onClick:()=>l.change(`taps`,!l.taps)})]}),(0,O.jsxs)(Q,{children:[(0,O.jsx)(`span`,{children:`Game events`}),(0,O.jsx)(v,{type:`button`,$on:l.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":l.events,onClick:()=>l.change(`events`,!l.events)})]})]})}),pe.enabled&&a&&(0,O.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${i} s`,children:(0,O.jsxs)(j,{"aria-label":`achievement notification settings`,children:[(0,O.jsx)(`h2`,{children:`Achievements`}),(0,O.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,O.jsx)(ge,{seconds:i,onCommit:a}),r&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(Q,{children:[(0,O.jsx)(`span`,{children:`Swipe to dismiss`}),(0,O.jsx)(v,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>r(`swipeDismiss`,!n.swipeDismiss)})]}),(0,O.jsxs)(Q,{children:[(0,O.jsx)(`span`,{children:`Tap to expand`}),(0,O.jsx)(v,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>r(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,O.jsx)($,{icon:`🎨`,inline:(0,O.jsx)(Ue,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,O.jsx)(C,{"aria-label":`use ${e} theme`,"aria-pressed":te===e,onClick:()=>ie?.(e),type:`button`,variant:te===e?`primary`:`neutral`,children:(0,O.jsx)(T,{children:t})},e))}),label:`Theme`}),y&&(0,O.jsx)($,{icon:`✦`,label:`Style`,value:t[V]?.label??t.tens.label,children:(0,O.jsxs)(j,{"aria-label":`style settings`,children:[(0,O.jsx)(me,{as:`h2`,children:`Style`}),(0,O.jsx)($e,{value:V,previewing:x,isLocked:z,prices:B,onChange:y,onPreview:S}),De&&(0,O.jsx)(Fe,{style:x,prices:B,onBought:y,onStop:()=>S?.(null)}),w&&!De&&b&&!b.themeBundle&&(0,O.jsx)(Ie,{price:B.themeBundle}),(0,O.jsxs)(Ye,{children:[`Each style has a light and a dark version, picked by Theme above.`,w&&(b?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),g&&(0,O.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,O.jsx)(Ue,{role:`group`,"aria-label":`layout preference`,children:ne.map(e=>(0,O.jsx)(C,{"aria-label":`use ${e} layout`,"aria-pressed":h===e,onClick:()=>g(e),type:`button`,variant:h===e?`primary`:`neutral`,children:(0,O.jsx)(T,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,O.jsx)(Z,{danger:!0,label:`Danger zone`,children:(0,O.jsx)($,{danger:!0,icon:`⚠`,label:k?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,O.jsxs)(j,{"aria-label":`danger zone`,children:[(0,O.jsx)(`h2`,{children:`Danger zone`}),(0,O.jsx)(`p`,{children:k?`Reset Sandbox progress and start from the Byte Foundry.`:(0,O.jsxs)(O.Fragment,{children:[`Erase progress in “`,o.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,O.jsxs)(C,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:E,onClick:u,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,O.jsxs)(T,{children:[`↺ `,k?`Reset Sandbox…`:`Reset current game…`]}),(0,O.jsx)(me,{id:`settings-reset-description`,children:k?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),o.state.intro?.mainGameUnlocked&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,O.jsx)(C,{"aria-label":`Restart current Purge`,disabled:E,onClick:f,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(T,{children:`↺ Restart current Purge…`})})]}),(0,O.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,O.jsxs)(C,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:E,onClick:d,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,O.jsx)(T,{children:`↺ Reformat Byte Foundry…`}),(0,O.jsx)(me,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!k&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,O.jsx)(C,{"aria-label":`Erase all game progress`,disabled:E||!1,onClick:Je,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,O.jsx)(T,{children:`Erase all game progress…`})})]})]})})}),(0,O.jsxs)(e,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>R(!1),onConfirm:Xe,open:Ee,title:`Reboot?`,children:[(0,O.jsxs)(`p`,{children:[`Awards `,W,` `,G(W),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,O.jsxs)(`p`,{children:[(0,O.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{$e as StylePicker,mt as default};