import{t as e}from"./Switch-DO8lr9by.js";import{B as t,Dt as n,E as r,F as i,I as a,L as o,Nt as s,Ot as c,P as l,Pt as u,R as d,S as f,Un as p,V as m,_t as h,ci as g,cr as _,d as v,dt as y,ei as b,er as ee,f as x,ft as S,gt as C,ht as w,ii as T,jt as te,l as ne,mt as E,oi as D,ot as O,p as re,pr as ie,pt as k,ri as A,si as j,sr as ae,st as M,ti as N,ut as P,v as F,vt as I,x as oe,y as L,yt as R}from"./index-BBqvEpoF.js";var z=g(j(),1),B=u(),se=N.input`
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
`,ce=N.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function le({seconds:e,onCommit:t}){let n=(0,z.useRef)(null),[r,i]=(0,z.useState)(null),a=r??e;return(0,z.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(se,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,B.jsxs)(ce,{"aria-hidden":`true`,children:[(0,B.jsxs)(`span`,{children:[3,` s`]}),(0,B.jsxs)(`strong`,{children:[a,` s`]}),(0,B.jsxs)(`span`,{children:[15,` s`]})]})]})}var V=N(L)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,H=N.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ue=N.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,de=N.input`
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
`,U=N.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,W=e=>Object.assign(Error(e),{code:e}),fe=e=>{let t=new Date(e);return e&&!Number.isNaN(t.getTime())?t.toLocaleString():null},pe=({backend:e,game:t,slotId:r,sync:i})=>{let[a,s]=(0,z.useState)(null),[l,u]=(0,z.useState)(null),[f,p]=(0,z.useState)(!1),[m,h]=(0,z.useState)(!1),g=(0,z.useRef)(!1),_=(0,z.useRef)(!1),v=(0,z.useRef)(null),y=()=>{v.current?.(),v.current=null};(0,z.useEffect)(()=>(g.current=!0,()=>{g.current=!1,y()}),[]);let b=async e=>{if(!_.current){_.current=!0,p(!0),u(null);try{let t=await e();g.current&&t&&u({error:!1,message:t})}catch(e){g.current&&u({error:!0,message:d(e?.code)})}finally{_.current=!1,g.current&&p(!1)}}},ee=n=>{if(!(i&&!v.current&&(v.current=i.reserveManual(),!v.current)))return b(async()=>{let i=!1;try{let a=n===`backup`?t.prepareCloudUpload():t.prepareICloudRestore();if(!a)throw W(`save_changed`);let o=await e.inspect({slotId:r});if(!g.current)return;if(n===`restore`&&!o.version)return`No iCloud backup for this slot.`;if(o.version&&o.schemaVersion>3)throw W(`incompatible_backup`);s({kind:n,remote:o,apply:a,pair:m}),i=!0}finally{i||y()}})},x=async(e,t,n)=>{let r=await i?.completeManual({...e,pair:t,payload:n});return!r||r===`ignored`?``:r===`linked`?(g.current&&h(!1),` Automatic sync is on for this slot.`):` Automatic sync was not updated. `+o(r)},S=()=>{if(!a||_.current)return;s(null);let{kind:n,remote:o,apply:c,pair:l}=a,u={slotId:r,accountToken:o.accountToken};return o.version&&(u.version=o.version),b(async()=>{try{if(i&&!i.pauseForManual(o.accountToken))throw W(`storage_error`);if(n===`backup`){let t=c();if(t==null)throw W(`save_changed`);let n=await e.backup({...u,schemaVersion:3,payload:t});return!g.current||c()==null?void 0:`Progress backed up to iCloud.`+await x({...u,version:n?.version},l,t)}let{payload:r}=await e.restore(u);if(!g.current)return;if(typeof r!=`string`)throw W(`invalid_backup`);let a=c(r);if(!a.ok)throw W([`save_changed`,`storage_error`].includes(a.reason)?a.reason:`invalid_backup`);let s=t.exportSaveJson?.();return`iCloud backup restored to this slot.`+await x(u,l,s)}finally{y()}})},C=a?.kind===`restore`,w=!!a?.remote.version,T=fe(a?.remote.savedAt);return(0,B.jsxs)(V,{"aria-label":`iCloud backup section`,children:[(0,B.jsx)(`h2`,{children:`iCloud backup`}),(0,B.jsx)(`p`,{children:`Use the same Apple Account on your Apple devices. Each slot has its own backup.`}),i&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(n,{disabled:f||!!a,onClick:()=>i.linked?i.stop():h(e=>!e),type:`button`,variant:`neutral`,children:(0,B.jsx)(c,{children:i.linked?`Stop automatic sync`:m?`Cancel sync setup`:`Set up automatic sync`})}),i.linked&&(0,B.jsx)(U,{role:`status`,children:o(i.status)}),m&&(0,B.jsx)(`p`,{children:`Choose Back up to iCloud or Restore from iCloud to set the starting copy. If both copies change later, sync pauses instead of choosing for you.`})]}),(0,B.jsxs)(H,{children:[(0,B.jsx)(n,{disabled:f||!!a||!!i?.busy,onClick:()=>ee(`backup`),type:`button`,variant:`neutral`,children:(0,B.jsx)(c,{children:`Back up to iCloud`})}),(0,B.jsx)(n,{disabled:f||!!a||!!i?.busy,onClick:()=>ee(`restore`),type:`button`,variant:`neutral`,children:(0,B.jsx)(c,{children:`Restore from iCloud`})})]}),l&&(0,B.jsx)(U,{$error:l.error,role:`status`,children:l.message}),(0,B.jsxs)(F,{open:!!a,onCancel:()=>{s(null),y()},onConfirm:S,title:C?`Replace progress in this slot?`:w?`Replace this iCloud backup?`:`Back up this slot to iCloud?`,confirmLabel:C?`Replace progress`:w?`Replace backup`:`Back up`,confirmVariant:C||w?`danger`:`primary`,children:[C?(0,B.jsx)(`p`,{children:`This replaces current progress on this device in the active slot. Back up your local progress separately if you want to keep it.`}):w?(0,B.jsx)(`p`,{children:`This replaces the existing iCloud backup for this slot. Progress on other devices is not changed.`}):(0,B.jsx)(`p`,{children:`A copy of progress in the active slot will be stored privately in your iCloud account.`}),T&&(0,B.jsxs)(`p`,{children:[`iCloud backup: `,T,`.`]}),a?.pair&&(0,B.jsx)(`p`,{children:`This will also turn on automatic sync for this slot on this device.`})]})]})},me=N.textarea`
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
`,he={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},ge=({game:e})=>{let[t,r]=(0,z.useState)(``),[i,a]=(0,z.useState)(null);return(0,B.jsxs)(V,{"aria-label":`back up progress section`,children:[(0,B.jsx)(`h2`,{children:`Back up progress`}),(0,B.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,B.jsxs)(H,{children:[(0,B.jsx)(n,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:n,complete:i}=t;r(n);try{await navigator.clipboard.writeText(n),i(),a({text:`Backup copied to clipboard (also shown below).`})}catch{a({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,B.jsx)(c,{children:`Copy backup`})}),(0,B.jsx)(n,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),a(null)}catch{a({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,B.jsx)(c,{children:`Download file`})})]}),t&&(0,B.jsx)(me,{"aria-label":`backup contents`,readOnly:!0,value:t}),i&&(0,B.jsx)(U,{$error:i.error,role:`status`,children:i.text})]})},_e=({restoreBackup:e,unlocked:t})=>{let[r,i]=(0,z.useState)(``),[a,o]=(0,z.useState)(null),[s,l]=(0,z.useState)(!1),u=(0,z.useRef)(null),d=async t=>{if(!t.trim())return o({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){l(!0);try{let n=await e(t);o(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:he[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&i(``)}finally{l(!1)}}};return(0,B.jsxs)(V,{"aria-label":`sandbox tools section`,children:[(0,B.jsx)(`h2`,{children:`Restore backup`}),(0,B.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(me,{"aria-label":`backup contents`,disabled:s,onChange:e=>i(e.target.value),placeholder:`Paste a backup`,value:r}),(0,B.jsxs)(H,{children:[(0,B.jsx)(n,{disabled:s,onClick:()=>u.current?.click(),type:`button`,children:(0,B.jsx)(c,{children:`Choose file…`})}),(0,B.jsx)(n,{disabled:s||!r.trim(),onClick:()=>d(r),type:`button`,variant:`primary`,children:(0,B.jsx)(c,{children:`Restore backup`})}),(0,B.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:s,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){l(!0),o(null);try{i(await t.text())}catch{o({error:!0,text:`Could not open this file.`})}finally{l(!1)}}},ref:u,type:`file`})]}),a&&(0,B.jsx)(U,{$error:a.error,role:`status`,children:a.text})]}):(0,B.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},G=N.div`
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
`,ve=({onTermsSkimmed:e,service:t=O()})=>{let[r,i]=(0,z.useState)(!1),[a,o]=(0,z.useState)(!1),[s,l]=(0,z.useState)(!1);(0,z.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&i(t)}),()=>{e=!1}},[t]);let u=async()=>{o(!0),l(!1);try{let e=await t.showAdPrivacyOptions();i(await t.adPrivacyOptionsRequired()),l(!e.ok)}catch{l(!0)}finally{o(!1)}},d=(0,z.useRef)(null),f=(0,z.useRef)(!1),p=(0,z.useRef)(e);return p.current=e,(0,z.useEffect)(()=>{let e=()=>{d.current!==null&&(document.visibilityState===`hidden`?f.current=!0:(f.current&&Date.now()-d.current<=3e3&&p.current?.(),d.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,B.jsxs)(V,{"aria-label":`legal section`,children:[(0,B.jsx)(`h2`,{children:`Legal`}),(0,B.jsxs)(G,{children:[(0,B.jsx)(`a`,{href:y,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,B.jsx)(`a`,{href:k,onClick:()=>{d.current=Date.now(),f.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),r&&(0,B.jsx)(n,{disabled:a,onClick:u,type:`button`,variant:`neutral`,children:(0,B.jsx)(c,{children:`Ad privacy options`})}),s&&(0,B.jsx)(U,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},ye=({changeSandbox:e,onOpened:t,slotId:r,purchaseRevision:i})=>{let[o,s]=(0,z.useState)(!1),[l,u]=(0,z.useState)(!0),[d,f]=(0,z.useState)(!1),[p,m]=(0,z.useState)(!1),[h,g]=(0,z.useState)(``),[_,v]=(0,z.useState)(!1);(0,z.useEffect)(()=>{let e=!0;return Promise.all([a(r),{sandbox:!0}]).then(([t,n])=>{e&&(s(!!t),u(!!n.sandbox),f(!0))}).catch(()=>{e&&g(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[r,i]);let y=async n=>{v(!1),m(!0),g(``);let r=await e(n);m(!1),r.ok?t?.():r.reason===`sandbox_exists`?s(!0):g(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,B.jsxs)(V,{"aria-label":`sandbox section`,children:[(0,B.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),d&&l&&(0,B.jsxs)(H,{children:[o&&(0,B.jsx)(n,{disabled:p,onClick:()=>y(`resume`),type:`button`,variant:`primary`,children:(0,B.jsx)(c,{children:`Resume Sandbox`})}),(0,B.jsx)(n,{disabled:p,onClick:()=>o?v(!0):y(`fork`),type:`button`,variant:o?`neutral`:`primary`,children:(0,B.jsx)(c,{children:o?`Replace Sandbox…`:`Create Sandbox`})})]}),d&&!1,h&&(0,B.jsx)(U,{$error:!0,role:`status`,children:h}),(0,B.jsx)(F,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>v(!1),onConfirm:()=>y(`replace`),open:_,title:`Replace Sandbox?`,children:(0,B.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},K=N(n)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,q=N.span`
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
`,be=({kind:e,price:t,service:r=O(),onRestored:i})=>{let[a,o]=(0,z.useState)(!1),[s,l]=(0,z.useState)(null);if(!r.iapAvailable)return null;let u=e===`restore`,d=e===`sponsor`?`sponsorTip`:`supportTip`,f=u?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,p=async()=>{o(!0),l(null);try{let e=await(u?r.restore():r.purchase(d));if(e.ok){u&&i?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);l({text:u?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||l({error:!0,text:u?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{l({error:!0,text:u?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{o(!1)}};return u?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(H,{children:(0,B.jsx)(n,{disabled:a,onClick:p,type:`button`,variant:`ghost`,children:(0,B.jsx)(c,{children:a?`Restoring…`:f})})}),s&&(0,B.jsx)(U,{$error:s.error,role:`status`,children:s.text})]}):(0,B.jsxs)(`div`,{children:[(0,B.jsx)(K,{disabled:a,onClick:p,type:`button`,variant:`neutral`,children:a?`Opening Store…`:(0,B.jsxs)(q,{children:[f,t&&(0,B.jsx)(`small`,{children:t})]})}),s&&(0,B.jsx)(U,{$error:s.error,role:`status`,children:s.text})]})},xe=D(),J=`https://www.mohanpednekar.com/projects/tens/`,Se=`${J}just-one-more-upgrade.mp4`,Ce=N.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,we=N.span`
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
`,Y=N.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,X=N.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,Te=N.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,Ee=N.div`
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
`,De=N.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,Oe=N.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,ke=N.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ae=({service:e=O(),version:t=M})=>{let[n,r]=(0,z.useState)([]),[i,a]=(0,z.useState)(!1),[o,s]=(0,z.useState)(!1),[c,l]=(0,z.useState)(!1),u=(0,z.useId)(),d=(0,z.useRef)(null);return(0,z.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,B.jsxs)(V,{"aria-label":`about section`,children:[(0,B.jsx)(`h2`,{children:`About`}),(0,B.jsxs)(Ce,{children:[(0,B.jsx)(we,{"aria-hidden":`true`,children:`10`}),(0,B.jsxs)(`div`,{children:[(0,B.jsx)(Y,{children:`TENS`}),(0,B.jsx)(X,{children:`The Exponential Number Sequence`}),(0,B.jsxs)(X,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,B.jsxs)(Te,{children:[(0,B.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,B.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,B.jsxs)(Ee,{children:[(0,B.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,B.jsx)(`a`,{href:J,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,B.jsx)(`a`,{href:`${S}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),T.getPlatform()===`ios`&&(0,B.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,xe.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,B.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,B.jsx)(De,{ref:d,"aria-label":`TENS trailer`,src:Se,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,B.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,B.jsxs)(Oe,{"aria-label":`Support TENS`,role:`group`,children:[(0,B.jsx)(`h3`,{children:`Support TENS`}),(0,B.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,B.jsx)(ke,{children:n.map(({key:t,price:n})=>(0,B.jsx)(be,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,B.jsx)(ne,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},je=()=>null,Me=[{id:`default`,name:`Trailer bars`,image:`data:image/png;base64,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`},{id:`powerOfTen`,name:`10ⁿ`,detail:`10 to the power of n`,image:`data:image/png;base64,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`}],Ne=e=>Me.find(t=>t.id===e)?.name??`Custom`,Pe=N.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.5rem;
`,Fe=N(n)`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.55rem 0.25rem;
  min-width: 0;

  img {
    width: min(3rem, 100%);
    aspect-ratio: 1;
    border-radius: 22%;
  }

  small { color: inherit; }
`;function Ie(){let[e]=(0,z.useState)(je),[t,n]=(0,z.useState)(null),[r,i]=(0,z.useState)(!1),[a,o]=(0,z.useState)(``),s=(0,z.useRef)(0),c=(0,z.useRef)(!1),l=(0,z.useCallback)(async()=>{if(!e||c.current)return;let t=++s.current;try{let r=await e.read();t===s.current&&n(r)}catch{}},[e]);return(0,z.useEffect)(()=>{if(!e)return;l();let t=()=>{document.visibilityState===`visible`&&l()};return document.addEventListener(`visibilitychange`,t),()=>{s.current+=1,document.removeEventListener(`visibilitychange`,t)}},[e,l]),t?.supported?{selected:t.selected,label:Ne(t.selected),changing:r,error:a,select:async r=>{if(!e||!t?.supported||c.current||t.selected===r)return;let a=++s.current;c.current=!0,i(!0),o(``);try{let t=await e.select(r);if(a!==s.current)return;n(t),t.selected!==r&&o(`The device did not switch icons. Try again.`)}catch{if(a!==s.current)return;o(`Could not change the app icon. Try again.`);try{let t=await e.read();a===s.current&&n(t)}catch{}}finally{c.current=!1,a===s.current&&i(!1)}},refresh:l}:null}function Le({setting:e}){return(0,B.jsxs)(V,{"aria-label":`App icon choices`,children:[(0,B.jsx)(`h2`,{children:`App Icon`}),(0,B.jsx)(Pe,{role:`group`,"aria-label":`Home Screen icon`,children:Me.map(({id:t,name:n,detail:r,image:i})=>(0,B.jsxs)(Fe,{"aria-label":r??n,"aria-pressed":e.selected===t,disabled:e.changing,onClick:()=>void e.select(t),type:`button`,variant:e.selected===t?`primary`:`neutral`,children:[(0,B.jsx)(`img`,{alt:``,src:i}),(0,B.jsx)(`span`,{children:n}),t==="default"&&(0,B.jsx)(`small`,{children:`Default`})]},t))}),e.changing&&(0,B.jsx)(U,{role:`status`,children:`Waiting for your device…`}),e.error&&(0,B.jsx)(U,{role:`alert`,children:e.error})]})}var Re=Object.freeze([...P.map(E),`themeBundle`]),ze=(e,t=O())=>{let[n,r]=(0,z.useState)({});return(0,z.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Re)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},Be=N.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Ve=`The store could not complete that. Please try again.`,He=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,Ue=e=>e?`All themes · ${e}`:`All themes`,We=(e,t)=>{let[n,r]=(0,z.useState)(!1),[i,a]=(0,z.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Ve})}catch{a({error:!0,text:Ve})}finally{r(!1)}}}},Ge=({style:e,prices:t={},onBought:r,onStop:i,service:a=O()})=>{let{busy:o,status:s,setStatus:l,run:u}=We(()=>r?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:d}=C[e],f=t[E(e)];return(0,z.useEffect)(()=>{l(null)},[e,l]),(0,B.jsxs)(Be,{"aria-label":`theme shop`,children:[(0,B.jsxs)(U,{children:[`Previewing `,d,`. Buy it to keep it, or get every style with All themes.`]}),(0,B.jsxs)(H,{children:[(0,B.jsx)(n,{"aria-label":`buy ${d} style`,disabled:o,onClick:()=>u(()=>a.purchase(E(e))),type:`button`,variant:`primary`,children:(0,B.jsx)(c,{children:f?`Buy ${d} · ${f}`:`Buy ${d}`})}),(0,B.jsx)(n,{"aria-label":`buy all themes`,disabled:o,onClick:()=>u(()=>a.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,B.jsx)(c,{children:Ue(t.themeBundle)})})]}),(0,B.jsxs)(H,{children:[(0,B.jsx)(n,{"aria-label":`restore purchases`,disabled:o,onClick:()=>u(()=>a.restore()),type:`button`,variant:`ghost`,children:(0,B.jsx)(c,{children:`Restore purchases`})}),(0,B.jsx)(n,{"aria-label":`stop preview`,disabled:o,onClick:()=>i?.(),type:`button`,variant:`ghost`,children:(0,B.jsx)(c,{children:`Stop preview`})})]}),(0,B.jsx)(U,{children:He}),s&&(0,B.jsx)(U,{$error:s.error,role:`status`,children:s.text})]})},Ke=({price:e,service:t=O()})=>{let r=e=>!!e?.themeBundle,[i,a]=(0,z.useState)(!1),{busy:o,status:s,run:l}=We(()=>a(!0),r);return i?(0,B.jsx)(U,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,B.jsxs)(Be,{"aria-label":`all themes`,children:[(0,B.jsx)(H,{children:(0,B.jsx)(n,{"aria-label":`buy all themes`,disabled:o,onClick:()=>l(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,B.jsx)(c,{children:Ue(e)})})}),(0,B.jsx)(U,{children:He}),s&&(0,B.jsx)(U,{$error:s.error,role:`status`,children:s.text})]})},qe=N.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Je=N(H)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Ye=N.div`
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
`,Xe=N.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Ze=N.li`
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
`,Qe=N.svg`
  display: block;
  height: 64px;
  width: 100%;
`,Z=N.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,$e=N.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,et=N.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,tt=N.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,nt=N.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,rt=N.button`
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
`,it=N.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,at=N.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,ot=N.span`
  font-size: 0.85rem;
  font-weight: 600;
`,st=N.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,ct=N.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,lt=N.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,ut=Object.freeze({}),dt=()=>!1,ft=(0,z.memo)(({value:e,previewing:t=null,isLocked:n=dt,prices:r=ut,onChange:i,onPreview:a})=>{let o=A();return(0,B.jsx)(tt,{role:`group`,"aria-label":`theme style`,children:h.map(s=>(0,B.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,B.jsx)(nt,{id:`style-section-${s.id}`,children:s.label}),(0,B.jsx)(et,{children:s.styles.map(s=>{let c=R[`${s}:${o?.mode}`]??I(o?.mode,s),{label:l,description:u}=C[s],d=n(s),f=(t??e)===s;return(0,B.jsxs)(rt,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,B.jsxs)(it,{"aria-hidden":`true`,$preview:c,children:[(0,B.jsx)(at,{$color:c.color.accent,$glow:!!c.game}),(0,B.jsx)(at,{$color:c.color.good,$width:`1.4rem`}),(0,B.jsx)(at,{$color:c.color.warn})]}),(0,B.jsxs)(ot,{children:[f&&(0,B.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,B.jsx)(st,{$preview:c,children:u}),d&&(0,B.jsxs)(lt,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});ft.displayName=`StylePicker`;var pt=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},mt=N.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,ht=N.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${s}
`,Q=({label:e,danger:t=!1,landmark:n=!1,children:r})=>z.Children.toArray(r).length===0?null:(0,B.jsxs)(`div`,{role:n?`region`:void 0,"aria-label":n?e:void 0,children:[(0,B.jsx)(mt,{$danger:t,children:e}),(0,B.jsx)(ht,{children:r})]}),gt=N.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,_t=N.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
  padding: 0.65rem 0.75rem;
`,vt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n,iCloudSyncEnabled:r})=>(0,B.jsx)(gt,{children:(0,B.jsxs)(_t,{children:[t?`Progress does not transfer automatically between web and apps. `:`Progress doesn’t transfer automatically between devices or between web and apps. `,e&&`Back it up first, then restore using the same account on a build with compatible Cloud backup. `,t&&`On Apple devices, iCloud backup uses the same Apple Account. Automatic iCloud sync is optional and stays within Apple devices. `,r&&`Automatic iCloud sync is enabled for this slot. `,!e&&!t&&!n&&`Cloud backup isn’t available in this build, so your main progress stays local. `,`File and paste restores are for Sandbox with Lab Access.`]})}),yt=b`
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
`,bt=N.button`
  ${yt}
  cursor: pointer;
  ${e=>e.$selected&&b`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,xt=N.div`
  ${yt}
`,St=N.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Ct=N.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,wt=N.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Tt=N.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Et=N.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Dt=N.div`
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
`,Ot=N(Dt)`
  border-top: 0;
`,kt=N(Dt)`
  ${e=>e.$panel&&b`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,B.jsx)(gt,{children:(0,B.jsxs)(xt,{$danger:r,children:[(0,B.jsx)(Ct,{"aria-hidden":`true`,children:e}),(0,B.jsx)(wt,{children:t}),i]})}):(0,B.jsx)(At,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),At=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=f(t,{title:t});return(0,B.jsxs)(gt,{children:[(0,B.jsxs)(bt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,B.jsx)(Ct,{"aria-hidden":`true`,children:e}),(0,B.jsx)(wt,{children:t}),n!=null&&n!==``&&(0,B.jsx)(Tt,{children:n}),(0,B.jsx)(Et,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,B.jsx)(kt,{$panel:s,children:a}))]})},jt=(0,z.memo)(function(){let[e,t]=(0,z.useState)(()=>x(v(new Date)));return(0,z.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(x(v(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,B.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,B.jsxs)(V,{"aria-label":`today’s thought`,children:[(0,B.jsx)(`h2`,{children:`Thought for the day`}),(0,B.jsx)(`p`,{children:e})]})}):null}),Mt=({iCloudSync:a,achievementGestures:o,onAchievementGestureChange:s,achievementNotificationSeconds:u,onAchievementNotificationSecondsChange:d,game:f,gameHaptics:h,onReset:g,onResetByteFoundry:v,onRestartPurge:y,onSandboxOpened:b,layoutMode:x=`auto`,onLayoutModeChange:S,themePreference:T=`system`,onThemePreferenceChange:ne,themeStyle:E=w,onThemeStyleChange:D,themeEntitlements:k=null,themePreview:A=null,onThemePreviewChange:j,themesForSale:M=l,tabletSinglePage:N=!1})=>{let P=a?.backend??null,F=ee(f.state),I=!!f.sandboxActive,L=f.supporterUnlocked,R=!I,[se,ce]=(0,z.useState)(``),[W,fe]=(0,z.useState)(null),[me,he]=(0,z.useState)(!1),G=Ie(),K=(0,z.useCallback)(e=>!i(e,k,M),[k,M]),q=ze(M&&!!D),xe=K(E)?w:E,J=!!(A&&K(A));(0,z.useEffect)(()=>()=>j?.(null),[j]);let Se=p(f.state,{kind:`googolReached`}),Ce=p(f.state,{kind:`storageUnlocked`}),we=f.state.prestigeMuseum??{history:[],pinnedIds:[]},Y=new Set(we.pinnedIds??[]),X=we.history??[],Te=X.filter(e=>Y.has(e.id)),Ee=L?X:X.slice(0,1),De=e=>{e.preventDefault();let t=f.redeemUnlockCode(se);t.ok?(ce(``),fe({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):fe({error:!0,text:`That code is not valid.`})},Oe=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&f.renameSaveSlot(e.id,t)},ke=e=>{F&&e.isActive||window.confirm(t(e))&&f.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},je=()=>{F||window.confirm(m())&&f.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},[Me,Ne]=(0,z.useState)(0),Pe=!!O().iapAvailable,Fe=pt(f.opsSamples??[],`money`),Re=pt(f.opsSamples??[],`prestigePoints`);return(0,B.jsx)(oe,{enabled:N,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,B.jsxs)(qe,{children:[(0,B.jsx)(r,{title:`Settings`}),(0,B.jsxs)(Q,{label:`Game`,children:[I&&(0,B.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,B.jsx)(_e,{restoreBackup:f.restoreSandboxBackup,unlocked:L})}),!I&&(0,B.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,B.jsx)(ye,{changeSandbox:f.changeSandbox,onOpened:b,purchaseRevision:Me,slotId:f.savesMeta?.activeSlotId??`0`},f.savesMeta?.activeSlotId)}),!1,R&&(0,B.jsx)($,{icon:`💛`,label:`Supporter`,value:L?`Unlocked`:`Free`,children:(0,B.jsxs)(V,{"aria-label":`supporter pack section`,children:[(0,B.jsx)(`h2`,{children:`Supporter pack`}),(0,B.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),L?(0,B.jsxs)(U,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(Z,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,B.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,B.jsxs)(ue,{onSubmit:De,children:[(0,B.jsx)(de,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>ce(e.target.value),placeholder:`Enter unlock code`,value:se}),(0,B.jsx)(n,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,B.jsx)(c,{children:`Redeem code`})})]})]}),W&&(0,B.jsx)(U,{$error:W.error,children:W.text})]})}),!I&&(0,B.jsx)($,{icon:`💾`,label:`Game slots`,value:f.saveSlots?.find(e=>e.isActive)?.name,children:(0,B.jsxs)(V,{"aria-label":`game slots section`,children:[(0,B.jsx)(`h2`,{children:`Game slots`}),(0,B.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(f.saveSlots??[]).map(e=>(0,B.jsxs)(Je,{$active:e.isActive,children:[(0,B.jsxs)(Ye,{children:[(0,B.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,B.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:R?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,B.jsxs)(H,{children:[!e.isActive&&(0,B.jsx)(n,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>f.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,B.jsx)(c,{children:`Play`})}),(0,B.jsx)(n,{"aria-label":`rename ${e.name}`,onClick:()=>Oe(e),type:`button`,variant:`neutral`,children:(0,B.jsx)(c,{children:`Rename`})}),(0,B.jsx)(n,{"aria-label":`clear ${e.name}`,disabled:F&&e.isActive,onClick:()=>ke(e),title:F&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,B.jsx)(c,{children:`Clear…`})})]})]},e.id))]})}),Se&&(0,B.jsx)($,{icon:`📜`,label:`System log`,value:L?`${X.length}`:`🔒`,children:(0,B.jsxs)(V,{"aria-label":`system log section`,children:[(0,B.jsx)(`h2`,{children:`System log`}),L?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Te.length>0&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(Z,{children:`Pinned`}),(0,B.jsx)(Xe,{"aria-label":`pinned purge entries`,children:Te.map(e=>(0,B.jsxs)(Ze,{children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,B.jsx)(`div`,{children:(0,B.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,_(e.moneyBits)]})})]}),(0,B.jsx)(n,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,B.jsx)(c,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,B.jsx)(Z,{children:`Recent history`}),Ee.length===0?(0,B.jsx)(Z,{children:`No purges recorded yet.`}):(0,B.jsx)(Xe,{"aria-label":`system log history`,children:Ee.map(e=>(0,B.jsxs)(Ze,{children:[(0,B.jsxs)(`div`,{children:[(0,B.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,B.jsx)(`div`,{children:(0,B.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,ae(e.moneyBits)]})})]}),Y.has(e.id)?(0,B.jsx)(n,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,B.jsx)(c,{children:`Unpin`})}):(0,B.jsx)(n,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:Y.size>=10,onClick:()=>f.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,B.jsx)(c,{children:`Pin`})})]},e.id))})]}):(0,B.jsxs)(Z,{children:[`History still records in the background.`,R&&` Unlock Supporter to browse past purges and pin up to 10.`,X.length>0&&` Latest: Purge #${X[0].purgeNumber} (+${X[0].pointsAwarded} PP).`]})]})}),Ce&&(0,B.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>f.actions.recordEasterEgg?.(`taskManagerOpened`),value:L?null:`🔒`,children:(0,B.jsxs)(V,{"aria-label":`task manager section`,children:[(0,B.jsx)(`h2`,{children:`Task Manager`}),L?(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,_(f.state.resources?.base??0),` · PP: `,f.state.purge?.points??0]}),(0,B.jsx)(Z,{children:`Bits`}),(0,B.jsx)(Qe,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,B.jsx)(`path`,{d:Fe||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,B.jsx)(Z,{children:`Purge Points`}),(0,B.jsx)(Qe,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,B.jsx)(`path`,{d:Re||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,B.jsx)(Z,{children:R?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,B.jsxs)(Q,{label:`Data`,children:[!I&&(0,B.jsx)(vt,{cloudAvailable:!1,iCloudAvailable:!!P,iCloudPending:!!(a&&a.backend===void 0),iCloudSyncEnabled:!!a?.linked}),!1,P&&!I&&(0,B.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,B.jsx)(pe,{backend:P,game:f,sync:a,slotId:f.savesMeta?.activeSlotId??`0`})},f.savesMeta?.activeSlotId),!I&&(0,B.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,B.jsx)(ge,{game:f})}),(0,B.jsx)($,{icon:`ℹ`,label:`About`,children:(0,B.jsx)(Ae,{})}),(0,B.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,B.jsx)(ve,{onTermsSkimmed:()=>f.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),Pe&&(0,B.jsx)(Q,{label:`Purchases`,landmark:!0,children:(0,B.jsx)(gt,{children:(0,B.jsx)(Ot,{children:(0,B.jsx)(be,{kind:`restore`,onRestored:()=>Ne(e=>e+1)})})})}),(0,B.jsxs)(Q,{label:`Display`,children:[G&&(0,B.jsx)($,{icon:`◈`,label:`App Icon`,value:G.label,onOpen:G.refresh,children:(0,B.jsx)(Le,{setting:G})}),(0,B.jsx)(jt,{}),h?.supported&&(0,B.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,B.jsxs)(V,{"aria-label":`haptic feedback`,children:[(0,B.jsx)(`h2`,{children:`Haptics`}),(0,B.jsxs)(St,{children:[(0,B.jsx)(`span`,{children:`Taps`}),(0,B.jsx)(e,{type:`button`,$on:h.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":h.taps,onClick:()=>h.change(`taps`,!h.taps)})]}),(0,B.jsxs)(St,{children:[(0,B.jsx)(`span`,{children:`Game events`}),(0,B.jsx)(e,{type:`button`,$on:h.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":h.events,onClick:()=>h.change(`events`,!h.events)})]})]})}),ie.enabled&&d&&(0,B.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${u} s`,children:(0,B.jsxs)(V,{"aria-label":`achievement notification settings`,children:[(0,B.jsx)(`h2`,{children:`Achievements`}),(0,B.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,B.jsx)(le,{seconds:u,onCommit:d}),s&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsxs)(St,{children:[(0,B.jsx)(`span`,{children:`Swipe to dismiss`}),(0,B.jsx)(e,{type:`button`,$on:o.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":o.swipeDismiss,onClick:()=>s(`swipeDismiss`,!o.swipeDismiss)})]}),(0,B.jsxs)(St,{children:[(0,B.jsx)(`span`,{children:`Tap to expand`}),(0,B.jsx)(e,{type:`button`,$on:o.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":o.tapExpand,onClick:()=>s(`tapExpand`,!o.tapExpand)})]})]})]})}),(0,B.jsx)($,{icon:`🎨`,inline:(0,B.jsx)($e,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,B.jsx)(n,{"aria-label":`use ${e} theme`,"aria-pressed":T===e,onClick:()=>ne?.(e),type:`button`,variant:T===e?`primary`:`neutral`,children:(0,B.jsx)(c,{children:t})},e))}),label:`Theme`}),D&&(0,B.jsx)($,{icon:`✦`,label:`Style`,value:C[xe]?.label??C.tens.label,children:(0,B.jsxs)(V,{"aria-label":`style settings`,children:[(0,B.jsx)(te,{as:`h2`,children:`Style`}),(0,B.jsx)(ft,{value:xe,previewing:A,isLocked:K,prices:q,onChange:D,onPreview:j}),J&&(0,B.jsx)(Ge,{style:A,prices:q,onBought:D,onStop:()=>j?.(null)}),M&&!J&&k&&!k.themeBundle&&(0,B.jsx)(Ke,{price:q.themeBundle}),(0,B.jsxs)(ct,{children:[`Each style has a light and a dark version, picked by Theme above.`,M&&(k?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),S&&(0,B.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,B.jsx)($e,{role:`group`,"aria-label":`layout preference`,children:re.map(e=>(0,B.jsx)(n,{"aria-label":`use ${e} layout`,"aria-pressed":x===e,onClick:()=>S(e),type:`button`,variant:x===e?`primary`:`neutral`,children:(0,B.jsx)(c,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,B.jsx)(Q,{danger:!0,label:`Danger zone`,children:(0,B.jsx)($,{danger:!0,icon:`⚠`,label:I?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,B.jsxs)(V,{"aria-label":`danger zone`,children:[(0,B.jsx)(`h2`,{children:`Danger zone`}),(0,B.jsx)(`p`,{children:I?`Reset Sandbox progress and start from the Byte Foundry.`:(0,B.jsxs)(B.Fragment,{children:[`Erase progress in “`,f.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,B.jsxs)(n,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:F,onClick:g,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,B.jsxs)(c,{children:[`↺ `,I?`Reset Sandbox…`:`Reset current game…`]}),(0,B.jsx)(te,{id:`settings-reset-description`,children:I?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),f.state.intro?.mainGameUnlocked&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,B.jsx)(n,{"aria-label":`Restart current Purge`,disabled:F,onClick:y,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,B.jsx)(c,{children:`↺ Restart current Purge…`})})]}),(0,B.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,B.jsxs)(n,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:F,onClick:v,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,B.jsx)(c,{children:`↺ Reformat Byte Foundry…`}),(0,B.jsx)(te,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!I&&(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,B.jsx)(n,{"aria-label":`Erase all game progress`,disabled:F||!1,onClick:je,title:F?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,B.jsx)(c,{children:`Erase all game progress…`})})]})]})})})]})})};export{vt as ProgressPortabilityNote,ft as StylePicker,Mt as default};