import{$ as e,B as t,G as n,H as r,I as i,J as a,K as o,L as s,R as c,U as l,V as u,W as d,Y as f,d as p,f as m,g as h,h as g,i as _,m as v,q as ee,r as te,s as y,t as ne,tt as re,z as b}from"./index-Ba5KlXv9.js";import{i as x,t as S}from"./react-sySUN5R7.js";import{Ko as ie,Si as ae,Wo as oe,Yo as se,ac as C,cc as w,er as ce,h as T,m as E,ma as le,n as ue,o as D,oc as O,qo as de,ra as fe,s as k,u as pe}from"./PageHeader-CdXEZzbR.js";import{t as A}from"./StatCard-DETmw_PN.js";var j=x(S(),1),M=T(),N=O.input`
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
`,me=O.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function he({seconds:e,onCommit:t}){let n=(0,j.useRef)(null),[r,i]=(0,j.useState)(null),a=r??e;return(0,j.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(N,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,M.jsxs)(me,{"aria-hidden":`true`,children:[(0,M.jsxs)(`span`,{children:[3,` s`]}),(0,M.jsxs)(`strong`,{children:[a,` s`]}),(0,M.jsxs)(`span`,{children:[15,` s`]})]})]})}var P=O(A)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,F=O.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ge=O.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,_e=O.input`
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
`,I=O.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,L=O.textarea`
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
`,R={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},ve=({game:e})=>{let[t,n]=(0,j.useState)(``),[r,i]=(0,j.useState)(null);return(0,M.jsxs)(P,{"aria-label":`back up progress section`,children:[(0,M.jsx)(`h2`,{children:`Back up progress`}),(0,M.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,M.jsxs)(F,{children:[(0,M.jsx)(D,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,M.jsx)(k,{children:`Copy backup`})}),(0,M.jsx)(D,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,M.jsx)(k,{children:`Download file`})})]}),t&&(0,M.jsx)(L,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,M.jsx)(I,{$error:r.error,role:`status`,children:r.text})]})},ye=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,j.useState)(``),[i,a]=(0,j.useState)(null),[o,s]=(0,j.useState)(!1),c=(0,j.useRef)(null),l=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){s(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:R[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{s(!1)}}};return(0,M.jsxs)(P,{"aria-label":`sandbox tools section`,children:[(0,M.jsx)(`h2`,{children:`Restore backup`}),(0,M.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(L,{"aria-label":`backup contents`,disabled:o,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,M.jsxs)(F,{children:[(0,M.jsx)(D,{disabled:o,onClick:()=>c.current?.click(),type:`button`,children:(0,M.jsx)(k,{children:`Choose file…`})}),(0,M.jsx)(D,{disabled:o||!n.trim(),onClick:()=>l(n),type:`button`,variant:`primary`,children:(0,M.jsx)(k,{children:`Restore backup`})}),(0,M.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:o,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){s(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{s(!1)}}},ref:c,type:`file`})]}),i&&(0,M.jsx)(I,{$error:i.error,role:`status`,children:i.text})]}):(0,M.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},be=O.div`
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
`,xe=({onTermsSkimmed:e,service:t=b()})=>{let[n,r]=(0,j.useState)(!1),[i,a]=(0,j.useState)(!1),[o,s]=(0,j.useState)(!1);(0,j.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let c=async()=>{a(!0),s(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),s(!e.ok)}catch{s(!0)}finally{a(!1)}},d=(0,j.useRef)(null),f=(0,j.useRef)(!1),p=(0,j.useRef)(e);return p.current=e,(0,j.useEffect)(()=>{let e=()=>{d.current!==null&&(document.visibilityState===`hidden`?f.current=!0:(f.current&&Date.now()-d.current<=3e3&&p.current?.(),d.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,M.jsxs)(P,{"aria-label":`legal section`,children:[(0,M.jsx)(`h2`,{children:`Legal`}),(0,M.jsxs)(be,{children:[(0,M.jsx)(`a`,{href:u,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,M.jsx)(`a`,{href:l,onClick:()=>{d.current=Date.now(),f.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,M.jsx)(D,{disabled:i,onClick:c,type:`button`,variant:`neutral`,children:(0,M.jsx)(k,{children:`Ad privacy options`})}),o&&(0,M.jsx)(I,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},Se=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[a,o]=(0,j.useState)(!1),[s,c]=(0,j.useState)(!0),[l,u]=(0,j.useState)(!1),[d,f]=(0,j.useState)(!1),[p,m]=(0,j.useState)(``),[h,g]=(0,j.useState)(!1);(0,j.useEffect)(()=>{let e=!0;return Promise.all([ne(n),{sandbox:!0}]).then(([t,n])=>{e&&(o(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let _=async n=>{g(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?o(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,M.jsxs)(P,{"aria-label":`sandbox section`,children:[(0,M.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,M.jsxs)(F,{children:[a&&(0,M.jsx)(D,{disabled:d,onClick:()=>_(`resume`),type:`button`,variant:`primary`,children:(0,M.jsx)(k,{children:`Resume Sandbox`})}),(0,M.jsx)(D,{disabled:d,onClick:()=>a?g(!0):_(`fork`),type:`button`,variant:a?`neutral`:`primary`,children:(0,M.jsx)(k,{children:a?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,M.jsx)(I,{$error:!0,role:`status`,children:p}),(0,M.jsx)(i,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>_(`replace`),open:h,title:`Replace Sandbox?`,children:(0,M.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Ce=O(D)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,we=O.span`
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
`,Te=({kind:e,price:t,service:n=b(),onRestored:r})=>{let[i,a]=(0,j.useState)(!1),[o,s]=(0,j.useState)(null);if(!n.iapAvailable)return null;let c=e===`restore`,l=e===`sponsor`?`sponsorTip`:`supportTip`,u=c?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,d=async()=>{a(!0),s(null);try{let e=await(c?n.restore():n.purchase(l));if(e.ok){c&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);s({text:c?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{s({error:!0,text:c?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return c?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(F,{children:(0,M.jsx)(D,{disabled:i,onClick:d,type:`button`,variant:`ghost`,children:(0,M.jsx)(k,{children:i?`Restoring…`:u})})}),o&&(0,M.jsx)(I,{$error:o.error,role:`status`,children:o.text})]}):(0,M.jsxs)(`div`,{children:[(0,M.jsx)(Ce,{disabled:i,onClick:d,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,M.jsxs)(we,{children:[u,t&&(0,M.jsx)(`small`,{children:t})]})}),o&&(0,M.jsx)(I,{$error:o.error,role:`status`,children:o.text})]})},Ee=re(),z=`https://www.mohanpednekar.com/projects/tens/`,B=`${z}just-one-more-upgrade.mp4`,V=O.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,De=O.span`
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
`,Oe=O.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,ke=O.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,H=O.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,U=O.div`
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
`,W=O.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,Ae=O.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,G=O.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,je=({service:t=b(),version:n=m})=>{let[i,a]=(0,j.useState)([]),[o,s]=(0,j.useState)(!1),[c,l]=(0,j.useState)(!1),[u,d]=(0,j.useState)(!1),f=(0,j.useId)(),h=(0,j.useRef)(null);return(0,j.useEffect)(()=>{if(!t.iapAvailable)return;let e=!0,n=0,r=()=>{let r=++n;t.getSupportOffers().then(t=>{e&&r===n&&a(t)}).catch(()=>{})},i=t.subscribeEntitlements(r);return r(),()=>{e=!1,i()}},[t]),(0,M.jsxs)(P,{"aria-label":`about section`,children:[(0,M.jsx)(`h2`,{children:`About`}),(0,M.jsxs)(V,{children:[(0,M.jsx)(De,{"aria-hidden":`true`,children:`10`}),(0,M.jsxs)(`div`,{children:[(0,M.jsx)(Oe,{children:`TENS`}),(0,M.jsx)(ke,{children:`The Exponential Number Sequence`}),(0,M.jsxs)(ke,{children:[`Made by Mohan Pednekar · Version `,n]})]})]}),(0,M.jsxs)(H,{children:[(0,M.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,M.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,M.jsxs)(U,{children:[(0,M.jsx)(`button`,{type:`button`,onClick:()=>s(!0),children:`What’s new`}),(0,M.jsx)(`a`,{href:z,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,M.jsx)(`a`,{href:`${r}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),e.getPlatform()===`ios`&&(0,M.jsx)(`button`,{type:`button`,"aria-expanded":c,"aria-controls":f,onClick:()=>{c?l(!1):((0,Ee.flushSync)(()=>{d(!1),l(!0)}),h.current?.play()?.catch(()=>{}))},children:c?`Close trailer`:`Watch trailer`})]}),(0,M.jsxs)(`div`,{id:f,hidden:!c,children:[c&&(0,M.jsx)(W,{ref:h,"aria-label":`TENS trailer`,src:B,controls:!0,playsInline:!0,preload:`none`,hidden:u,onError:()=>d(!0)}),c&&u&&(0,M.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),i.length>0&&(0,M.jsxs)(Ae,{"aria-label":`Support TENS`,role:`group`,children:[(0,M.jsx)(`h3`,{children:`Support TENS`}),(0,M.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,M.jsx)(G,{children:i.map(({key:e,price:n})=>(0,M.jsx)(Te,{kind:e===`sponsorTip`?`sponsor`:`fund`,price:n,service:t},e))})]}),o&&(0,M.jsx)(p,{version:n,initialView:`full`,onClose:()=>s(!1)})]})},Me=Object.freeze([...t.map(d),`themeBundle`]),Ne=(e,t=b())=>{let[n,r]=(0,j.useState)({});return(0,j.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Me)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},Pe=O.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Fe=`The store could not complete that. Please try again.`,K=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,q=e=>e?`All themes · ${e}`:`All themes`,J=(e,t)=>{let[n,r]=(0,j.useState)(!1),[i,a]=(0,j.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Fe})}catch{a({error:!0,text:Fe})}finally{r(!1)}}}},Ie=({style:e,prices:t={},onBought:n,onStop:r,service:i=b()})=>{let{busy:a,status:s,setStatus:c,run:l}=J(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=o[e],f=t[d(e)];return(0,j.useEffect)(()=>{c(null)},[e,c]),(0,M.jsxs)(Pe,{"aria-label":`theme shop`,children:[(0,M.jsxs)(I,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,M.jsxs)(F,{children:[(0,M.jsx)(D,{"aria-label":`buy ${u} style`,disabled:a,onClick:()=>l(()=>i.purchase(d(e))),type:`button`,variant:`primary`,children:(0,M.jsx)(k,{children:f?`Buy ${u} · ${f}`:`Buy ${u}`})}),(0,M.jsx)(D,{"aria-label":`buy all themes`,disabled:a,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,M.jsx)(k,{children:q(t.themeBundle)})})]}),(0,M.jsxs)(F,{children:[(0,M.jsx)(D,{"aria-label":`restore purchases`,disabled:a,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,M.jsx)(k,{children:`Restore purchases`})}),(0,M.jsx)(D,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,M.jsx)(k,{children:`Stop preview`})})]}),(0,M.jsx)(I,{children:K}),s&&(0,M.jsx)(I,{$error:s.error,role:`status`,children:s.text})]})},Le=({price:e,service:t=b()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,j.useState)(!1),{busy:a,status:o,run:s}=J(()=>i(!0),n);return r?(0,M.jsx)(I,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,M.jsxs)(Pe,{"aria-label":`all themes`,children:[(0,M.jsx)(F,{children:(0,M.jsx)(D,{"aria-label":`buy all themes`,disabled:a,onClick:()=>s(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,M.jsx)(k,{children:q(e)})})}),(0,M.jsx)(I,{children:K}),o&&(0,M.jsx)(I,{$error:o.error,role:`status`,children:o.text})]})},Re=O.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,ze=O(F)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Be=O.div`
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
`,Ve=O.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,He=O.li`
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
`,Ue=O.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Y=O.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,We=O.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,Ge=O.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Ke=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,qe=O.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,Je=O.button`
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
`,Ye=O.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,X=O.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,Xe=O.span`
  font-size: 0.85rem;
  font-weight: 600;
`,Ze=O.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,Qe=O.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,$e=O.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,et=Object.freeze({}),tt=()=>!1,nt=(0,j.memo)(({value:e,previewing:t=null,isLocked:n=tt,prices:r=et,onChange:i,onPreview:s})=>{let c=w();return(0,M.jsx)(Ke,{role:`group`,"aria-label":`theme style`,children:ee.map(l=>(0,M.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${l.id}`,children:[(0,M.jsx)(qe,{id:`style-section-${l.id}`,children:l.label}),(0,M.jsx)(Ge,{children:l.styles.map(l=>{let u=f[`${l}:${c?.mode}`]??a(c?.mode,l),{label:d,description:p}=o[l],m=n(l),h=(t??e)===l;return(0,M.jsxs)(Je,{$preview:u,$selected:h,"aria-label":m?`preview ${d} style (locked)`:`use ${d} style`,"aria-pressed":h,onClick:()=>m?s?.(l):i?.(l),type:`button`,children:[(0,M.jsxs)(Ye,{"aria-hidden":`true`,$preview:u,children:[(0,M.jsx)(X,{$color:u.color.accent,$glow:!!u.game}),(0,M.jsx)(X,{$color:u.color.good,$width:`1.4rem`}),(0,M.jsx)(X,{$color:u.color.warn})]}),(0,M.jsxs)(Xe,{children:[h&&(0,M.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),d]}),(0,M.jsx)(Ze,{$preview:u,children:p}),m&&(0,M.jsxs)($e,{$preview:u,children:[`🔒 `,r[`theme:${l}`]??`Locked`]})]},l)})})]},l.id))})});nt.displayName=`StylePicker`;var rt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},it=O.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,at=O.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${E}
`,Z=({label:e,danger:t=!1,children:n})=>j.Children.toArray(n).length===0?null:(0,M.jsxs)(`div`,{children:[(0,M.jsx)(it,{$danger:t,children:e}),(0,M.jsx)(at,{children:n})]}),ot=O.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,st=C`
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
`,ct=O.button`
  ${st}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,lt=O.div`
  ${st}
`,Q=O.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,ut=O.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,dt=O.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ft=O.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,pt=O.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,mt=O.div`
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
`,ht=O(mt)`
  border-top: 0;
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>{let[s,c]=(0,j.useState)(!1);return i?(0,M.jsx)(ot,{children:(0,M.jsxs)(lt,{$danger:r,children:[(0,M.jsx)(ut,{"aria-hidden":`true`,children:e}),(0,M.jsx)(dt,{children:t}),i]})}):(0,M.jsxs)(ot,{children:[(0,M.jsxs)(ct,{$danger:r,"aria-expanded":s,"aria-label":`${t} settings`,onClick:()=>{s||a?.(),c(!s)},type:`button`,children:[(0,M.jsx)(ut,{"aria-hidden":`true`,children:e}),(0,M.jsx)(dt,{children:t}),n!=null&&n!==``&&(0,M.jsx)(ft,{children:n}),(0,M.jsx)(pt,{$open:s,"aria-hidden":`true`,children:`›`})]}),s&&(0,M.jsx)(mt,{children:o})]})},gt=(0,j.memo)(function(){let[e,t]=(0,j.useState)(()=>g(v(new Date)));return(0,j.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(g(v(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,M.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,M.jsxs)(P,{"aria-label":`today’s thought`,children:[(0,M.jsx)(`h2`,{children:`Thought for the day`}),(0,M.jsx)(`p`,{children:e})]})}):null}),_t=({achievementGestures:e,onAchievementGestureChange:t,achievementNotificationSeconds:r,onAchievementNotificationSecondsChange:a,game:l,gameHaptics:u,onReset:d,onResetByteFoundry:f,onRestartPurge:p,onSandboxOpened:m,layoutMode:g=`auto`,onLayoutModeChange:v,themePreference:ee=`system`,onThemePreferenceChange:ne,themeStyle:re=n,onThemeStyleChange:x,themeEntitlements:S=null,themePreview:C=null,onThemePreviewChange:w,themesForSale:T=s})=>{let E=le(l.state),O=!!l.sandboxActive,A=l.supporterUnlocked,N=!O,[me,L]=(0,j.useState)(``),[R,be]=(0,j.useState)(null),[Ce,we]=(0,j.useState)(!1),[Ee,z]=(0,j.useState)(!1),B=(0,j.useCallback)(e=>!c(e,S,T),[S,T]),V=Ne(T&&!!x),De=B(re)?n:re,Oe=!!(C&&B(C));(0,j.useEffect)(()=>()=>w?.(null),[w]);let ke=l.state.era?.count??0,H=l.state.eons?.balance??0,U=fe(l.state),W=ce(l.state),Ae=l.state.purge?.points??0,G=e=>e===1?`Kernel`:`Kernels`,Me=ae(l.state,{kind:`rebootReached`}),Pe=ae(l.state,{kind:`googolReached`}),Fe=ae(l.state,{kind:`storageUnlocked`}),K=l.state.prestigeMuseum??{history:[],pinnedIds:[]},q=new Set(K.pinnedIds??[]),J=K.history??[],Ge=J.filter(e=>q.has(e.id)),Ke=A?J:J.slice(0,1),qe=e=>{e.preventDefault();let t=l.redeemUnlockCode(me);t.ok?(L(``),be({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):be({error:!0,text:`That code is not valid.`})},Je=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&l.renameSaveSlot(e.id,t)},Ye=e=>{E&&e.isActive||window.confirm(te(e))&&l.clearSlot(e.id)},X=()=>{E||window.confirm(_())&&l.eraseAllSaveProgress()},Xe=()=>{fe(l.state)&&(l.actions.eraAscend(),z(!1))},[Ze,$e]=(0,j.useState)(0),et=!!b().iapAvailable,tt=rt(l.opsSamples??[],`money`),it=rt(l.opsSamples??[],`prestigePoints`);return(0,M.jsxs)(Re,{children:[(0,M.jsx)(ue,{title:`Settings`}),(0,M.jsxs)(Z,{label:`Game`,children:[O&&(0,M.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,M.jsx)(ye,{restoreBackup:l.restoreSandboxBackup,unlocked:A})}),!O&&(0,M.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,M.jsx)(Se,{changeSandbox:l.changeSandbox,onOpened:m,purchaseRevision:Ze,slotId:l.savesMeta?.activeSlotId??`0`},l.savesMeta?.activeSlotId)}),!1,N&&(0,M.jsx)($,{icon:`💛`,label:`Supporter`,value:A?`Unlocked`:`Free`,children:(0,M.jsxs)(P,{"aria-label":`supporter pack section`,children:[(0,M.jsx)(`h2`,{children:`Supporter pack`}),(0,M.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),A?(0,M.jsxs)(I,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(Y,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,M.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,M.jsxs)(ge,{onSubmit:qe,children:[(0,M.jsx)(_e,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>L(e.target.value),placeholder:`Enter unlock code`,value:me}),(0,M.jsx)(D,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,M.jsx)(k,{children:`Redeem code`})})]})]}),R&&(0,M.jsx)(I,{$error:R.error,children:R.text})]})}),!O&&(0,M.jsx)($,{icon:`💾`,label:`Game slots`,value:l.saveSlots?.find(e=>e.isActive)?.name,children:(0,M.jsxs)(P,{"aria-label":`game slots section`,children:[(0,M.jsx)(`h2`,{children:`Game slots`}),(0,M.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(l.saveSlots??[]).map(e=>(0,M.jsxs)(ze,{$active:e.isActive,children:[(0,M.jsxs)(Be,{children:[(0,M.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,M.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:N?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,M.jsxs)(F,{children:[!e.isActive&&(0,M.jsx)(D,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>l.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,M.jsx)(k,{children:`Play`})}),(0,M.jsx)(D,{"aria-label":`rename ${e.name}`,onClick:()=>Je(e),type:`button`,variant:`neutral`,children:(0,M.jsx)(k,{children:`Rename`})}),(0,M.jsx)(D,{"aria-label":`clear ${e.name}`,disabled:E&&e.isActive,onClick:()=>Ye(e),title:E&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,M.jsx)(k,{children:`Clear…`})})]})]},e.id))]})}),Me&&(0,M.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${H} ${G(H)}`,children:(0,M.jsxs)(P,{"aria-label":`reboot section`,children:[(0,M.jsx)(`h2`,{children:`Reboot`}),(0,M.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,M.jsxs)(F,{children:[(0,M.jsx)(`span`,{children:`Reboots`}),(0,M.jsx)(`strong`,{children:ke})]}),(0,M.jsxs)(F,{children:[(0,M.jsx)(`span`,{children:`Kernels`}),(0,M.jsxs)(`strong`,{children:[H,` `,G(H)]})]}),(0,M.jsx)(`p`,{children:U?`Ready — next Reboot awards ${W} ${G(W)}.`:`Requires 1 Googol PP unspent (you have ${oe(Ae)} PP).`}),(0,M.jsx)(D,{"aria-label":U?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!U,onClick:()=>z(!0),type:`button`,variant:`prestige`,children:(0,M.jsx)(k,{children:`⏻ Reboot…`})})]})}),Pe&&(0,M.jsx)($,{icon:`📜`,label:`System log`,value:A?`${J.length}`:`🔒`,children:(0,M.jsxs)(P,{"aria-label":`system log section`,children:[(0,M.jsx)(`h2`,{children:`System log`}),A?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ge.length>0&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Y,{children:`Pinned`}),(0,M.jsx)(Ve,{"aria-label":`pinned purge entries`,children:Ge.map(e=>(0,M.jsxs)(He,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,M.jsx)(`div`,{children:(0,M.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,de(e.moneyBits)]})})]}),(0,M.jsx)(D,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>l.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,M.jsx)(k,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,M.jsx)(Y,{children:`Recent history`}),Ke.length===0?(0,M.jsx)(Y,{children:`No purges recorded yet.`}):(0,M.jsx)(Ve,{"aria-label":`system log history`,children:Ke.map(e=>(0,M.jsxs)(He,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,M.jsx)(`div`,{children:(0,M.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ie(e.moneyBits)]})})]}),q.has(e.id)?(0,M.jsx)(D,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>l.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,M.jsx)(k,{children:`Unpin`})}):(0,M.jsx)(D,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:q.size>=10,onClick:()=>l.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,M.jsx)(k,{children:`Pin`})})]},e.id))})]}):(0,M.jsxs)(Y,{children:[`History still records in the background.`,N&&` Unlock Supporter to browse past purges and pin up to 10.`,J.length>0&&` Latest: Purge #${J[0].purgeNumber} (+${J[0].pointsAwarded} PP).`]})]})}),Fe&&(0,M.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>l.actions.recordEasterEgg?.(`taskManagerOpened`),value:A?null:`🔒`,children:(0,M.jsxs)(P,{"aria-label":`task manager section`,children:[(0,M.jsx)(`h2`,{children:`Task Manager`}),A?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,de(l.state.resources?.base??0),` · PP: `,l.state.purge?.points??0]}),(0,M.jsx)(Y,{children:`Bits`}),(0,M.jsx)(Ue,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,M.jsx)(`path`,{d:tt||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,M.jsx)(Y,{children:`Purge Points`}),(0,M.jsx)(Ue,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,M.jsx)(`path`,{d:it||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,M.jsx)(Y,{children:N?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,M.jsxs)(Z,{label:`Data`,children:[!1,!O&&(0,M.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,M.jsx)(ve,{game:l})}),et&&(0,M.jsx)(ot,{children:(0,M.jsx)(ht,{children:(0,M.jsx)(Te,{kind:`restore`,onRestored:()=>$e(e=>e+1)})})}),(0,M.jsx)($,{icon:`ℹ`,label:`About`,children:(0,M.jsx)(je,{})}),(0,M.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,M.jsx)(xe,{onTermsSkimmed:()=>l.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),(0,M.jsxs)(Z,{label:`Display`,children:[(0,M.jsx)(gt,{}),u?.supported&&(0,M.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,M.jsxs)(P,{"aria-label":`haptic feedback`,children:[(0,M.jsx)(`h2`,{children:`Haptics`}),(0,M.jsxs)(Q,{children:[(0,M.jsx)(`span`,{children:`Taps`}),(0,M.jsx)(y,{type:`button`,$on:u.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":u.taps,onClick:()=>u.change(`taps`,!u.taps)})]}),(0,M.jsxs)(Q,{children:[(0,M.jsx)(`span`,{children:`Game events`}),(0,M.jsx)(y,{type:`button`,$on:u.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":u.events,onClick:()=>u.change(`events`,!u.events)})]})]})}),se.enabled&&a&&(0,M.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${r} s`,children:(0,M.jsxs)(P,{"aria-label":`achievement notification settings`,children:[(0,M.jsx)(`h2`,{children:`Achievements`}),(0,M.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,M.jsx)(he,{seconds:r,onCommit:a}),t&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(Q,{children:[(0,M.jsx)(`span`,{children:`Swipe to dismiss`}),(0,M.jsx)(y,{type:`button`,$on:e.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":e.swipeDismiss,onClick:()=>t(`swipeDismiss`,!e.swipeDismiss)})]}),(0,M.jsxs)(Q,{children:[(0,M.jsx)(`span`,{children:`Tap to expand`}),(0,M.jsx)(y,{type:`button`,$on:e.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":e.tapExpand,onClick:()=>t(`tapExpand`,!e.tapExpand)})]})]})]})}),(0,M.jsx)($,{icon:`🎨`,inline:(0,M.jsx)(We,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,M.jsx)(D,{"aria-label":`use ${e} theme`,"aria-pressed":ee===e,onClick:()=>ne?.(e),type:`button`,variant:ee===e?`primary`:`neutral`,children:(0,M.jsx)(k,{children:t})},e))}),label:`Theme`}),x&&(0,M.jsx)($,{icon:`✦`,label:`Style`,value:o[De]?.label??o.tens.label,children:(0,M.jsxs)(P,{"aria-label":`style settings`,children:[(0,M.jsx)(pe,{as:`h2`,children:`Style`}),(0,M.jsx)(nt,{value:De,previewing:C,isLocked:B,prices:V,onChange:x,onPreview:w}),Oe&&(0,M.jsx)(Ie,{style:C,prices:V,onBought:x,onStop:()=>w?.(null)}),T&&!Oe&&S&&!S.themeBundle&&(0,M.jsx)(Le,{price:V.themeBundle}),(0,M.jsxs)(Qe,{children:[`Each style has a light and a dark version, picked by Theme above.`,T&&(S?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),v&&(0,M.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,M.jsx)(We,{role:`group`,"aria-label":`layout preference`,children:h.map(e=>(0,M.jsx)(D,{"aria-label":`use ${e} layout`,"aria-pressed":g===e,onClick:()=>v(e),type:`button`,variant:g===e?`primary`:`neutral`,children:(0,M.jsx)(k,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,M.jsx)(Z,{danger:!0,label:`Danger zone`,children:(0,M.jsx)($,{danger:!0,icon:`⚠`,label:O?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,M.jsxs)(P,{"aria-label":`danger zone`,children:[(0,M.jsx)(`h2`,{children:`Danger zone`}),(0,M.jsx)(`p`,{children:O?`Reset Sandbox progress and start from the Byte Foundry.`:(0,M.jsxs)(M.Fragment,{children:[`Erase progress in “`,l.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,M.jsxs)(D,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:E,onClick:d,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,M.jsxs)(k,{children:[`↺ `,O?`Reset Sandbox…`:`Reset current game…`]}),(0,M.jsx)(pe,{id:`settings-reset-description`,children:O?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),l.state.intro?.mainGameUnlocked&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,M.jsx)(D,{"aria-label":`Restart current Purge`,disabled:E,onClick:p,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,M.jsx)(k,{children:`↺ Restart current Purge…`})})]}),(0,M.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,M.jsxs)(D,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:E,onClick:f,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,M.jsx)(k,{children:`↺ Reformat Byte Foundry…`}),(0,M.jsx)(pe,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!O&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,M.jsx)(D,{"aria-label":`Erase all game progress`,disabled:E||!1,onClick:X,title:E?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,M.jsx)(k,{children:`Erase all game progress…`})})]})]})})}),(0,M.jsxs)(i,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>z(!1),onConfirm:Xe,open:Ee,title:`Reboot?`,children:[(0,M.jsxs)(`p`,{children:[`Awards `,W,` `,G(W),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,M.jsxs)(`p`,{children:[(0,M.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,M.jsxs)(`p`,{children:[(0,M.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{nt as StylePicker,_t as default};