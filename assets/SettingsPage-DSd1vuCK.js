import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./Switch-Bax4WkUS.js";import{t as n}from"./react-DlmbjZJV.js";import{$o as r,Ti as i,Zo as a,c as o,d as s,es as c,fc as l,g as u,h as d,hc as f,n as p,ns as m,pc as h,rr as g,s as _,sa as v,va as ee}from"./PageHeader-IVTngqyB.js";import{$ as y,C as te,D as b,J as x,O as ne,Q as re,S as ie,T as ae,X as oe,Y as se,Z as ce,b as le,d as ue,f as S,l as C,p as de,q as w,w as T,x as fe}from"./index-p38JZIc6.js";import{C as E,S as D,_ as O,a as k,g as pe,n as me,x as he,y as ge}from"./SidePanel-BUSACMPN.js";import{t as A}from"./dist-BT4nE-O8.js";import{t as j}from"./StatCard-DVlBo_wc.js";var M=e(n(),1),N=u(),P=h.input`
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
`,F=h.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.82rem;
  justify-content: space-between;

  & > strong { color: ${e=>e.theme.color.text}; }
`;function _e({seconds:e,onCommit:t}){let n=(0,M.useRef)(null),[r,i]=(0,M.useState)(null),a=r??e;return(0,M.useEffect)(()=>{let e=n.current,r=()=>{t(e.valueAsNumber),i(null)};return e.addEventListener(`change`,r),()=>e.removeEventListener(`change`,r)},[t]),(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(P,{"aria-label":`Achievement notification duration`,"aria-valuetext":`${a} seconds`,max:15,min:3,onChange:e=>i(e.currentTarget.valueAsNumber),ref:n,step:1,type:`range`,value:a}),(0,N.jsxs)(F,{"aria-hidden":`true`,children:[(0,N.jsxs)(`span`,{children:[3,` s`]}),(0,N.jsxs)(`strong`,{children:[a,` s`]}),(0,N.jsxs)(`span`,{children:[15,` s`]})]})]})}var I=h(j)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,L=h.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ve=h.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ye=h.input`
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
`,R=h.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,z=e=>Object.assign(Error(e),{code:e}),be=e=>{let t=new Date(e);return e&&!Number.isNaN(t.getTime())?t.toLocaleString():null},xe=({backend:e,game:t,slotId:n,sync:r})=>{let[i,a]=(0,M.useState)(null),[s,c]=(0,M.useState)(null),[l,u]=(0,M.useState)(!1),[d,f]=(0,M.useState)(!1),p=(0,M.useRef)(!1),m=(0,M.useRef)(!1),h=(0,M.useRef)(null),g=()=>{h.current?.(),h.current=null};(0,M.useEffect)(()=>(p.current=!0,()=>{p.current=!1,g()}),[]);let v=async e=>{if(!m.current){m.current=!0,u(!0),c(null);try{let t=await e();p.current&&t&&c({error:!1,message:t})}catch(e){p.current&&c({error:!0,message:ae(e?.code)})}finally{m.current=!1,p.current&&u(!1)}}},ee=i=>{if(!(r&&!h.current&&(h.current=r.reserveManual(),!h.current)))return v(async()=>{let r=!1;try{let o=i===`backup`?t.prepareCloudUpload():t.prepareICloudRestore();if(!o)throw z(`save_changed`);let s=await e.inspect({slotId:n});if(!p.current)return;if(i===`restore`&&!s.version)return`No iCloud backup for this slot.`;if(s.version&&s.schemaVersion>3)throw z(`incompatible_backup`);a({kind:i,remote:s,apply:o,pair:d}),r=!0}finally{r||g()}})},y=async(e,t,n)=>{let i=await r?.completeManual({...e,pair:t,payload:n});return!i||i===`ignored`?``:i===`linked`?(p.current&&f(!1),` Automatic sync is on for this slot.`):` Automatic sync was not updated. `+T(i)},te=()=>{if(!i||m.current)return;a(null);let{kind:o,remote:s,apply:c,pair:l}=i,u={slotId:n,accountToken:s.accountToken};return s.version&&(u.version=s.version),v(async()=>{try{if(r&&!r.pauseForManual(s.accountToken))throw z(`storage_error`);if(o===`backup`){let t=c();if(t==null)throw z(`save_changed`);let n=await e.backup({...u,schemaVersion:3,payload:t});return!p.current||c()==null?void 0:`Progress backed up to iCloud.`+await y({...u,version:n?.version},l,t)}let{payload:n}=await e.restore(u);if(!p.current)return;if(typeof n!=`string`)throw z(`invalid_backup`);let i=c(n);if(!i.ok)throw z([`save_changed`,`storage_error`].includes(i.reason)?i.reason:`invalid_backup`);let a=t.exportSaveJson?.();return`iCloud backup restored to this slot.`+await y(u,l,a)}finally{g()}})},b=i?.kind===`restore`,x=!!i?.remote.version,ne=be(i?.remote.savedAt);return(0,N.jsxs)(I,{"aria-label":`iCloud backup section`,children:[(0,N.jsx)(`h2`,{children:`iCloud backup`}),(0,N.jsx)(`p`,{children:`Use the same Apple Account on your Apple devices. Each slot has its own backup.`}),r&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(_,{disabled:l||!!i,onClick:()=>r.linked?r.stop():f(e=>!e),type:`button`,variant:`neutral`,children:(0,N.jsx)(o,{children:r.linked?`Stop automatic sync`:d?`Cancel sync setup`:`Set up automatic sync`})}),r.linked&&(0,N.jsx)(R,{role:`status`,children:T(r.status)}),d&&(0,N.jsx)(`p`,{children:`Choose Back up to iCloud or Restore from iCloud to set the starting copy. If both copies change later, sync pauses instead of choosing for you.`})]}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{disabled:l||!!i||!!r?.busy,onClick:()=>ee(`backup`),type:`button`,variant:`neutral`,children:(0,N.jsx)(o,{children:`Back up to iCloud`})}),(0,N.jsx)(_,{disabled:l||!!i||!!r?.busy,onClick:()=>ee(`restore`),type:`button`,variant:`neutral`,children:(0,N.jsx)(o,{children:`Restore from iCloud`})})]}),s&&(0,N.jsx)(R,{$error:s.error,role:`status`,children:s.message}),(0,N.jsxs)(le,{open:!!i,onCancel:()=>{a(null),g()},onConfirm:te,title:b?`Replace progress in this slot?`:x?`Replace this iCloud backup?`:`Back up this slot to iCloud?`,confirmLabel:b?`Replace progress`:x?`Replace backup`:`Back up`,confirmVariant:b||x?`danger`:`primary`,children:[b?(0,N.jsx)(`p`,{children:`This replaces current progress on this device in the active slot. Back up your local progress separately if you want to keep it.`}):x?(0,N.jsx)(`p`,{children:`This replaces the existing iCloud backup for this slot. Progress on other devices is not changed.`}):(0,N.jsx)(`p`,{children:`A copy of progress in the active slot will be stored privately in your iCloud account.`}),ne&&(0,N.jsxs)(`p`,{children:[`iCloud backup: `,ne,`.`]}),i?.pair&&(0,N.jsx)(`p`,{children:`This will also turn on automatic sync for this slot on this device.`})]})]})},B=h.textarea`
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
`,Se={invalid_json:`That is not a valid backup.`,incompatible_save:`That backup is from an incompatible version.`,invalid_state:`That backup could not be restored.`,purchase_required:`Lab Access is required to restore a backup.`},Ce=({game:e})=>{let[t,n]=(0,M.useState)(``),[r,i]=(0,M.useState)(null);return(0,N.jsxs)(I,{"aria-label":`back up progress section`,children:[(0,N.jsx)(`h2`,{children:`Back up progress`}),(0,N.jsx)(`p`,{children:`Keep a copy of your main game's progress. A file or pasted backup can only be opened in Sandbox with Lab Access.`}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{onClick:async()=>{let t=e.prepareManualBackup();if(!t)return;let{json:r,complete:a}=t;n(r);try{await navigator.clipboard.writeText(r),a(),i({text:`Backup copied to clipboard (also shown below).`})}catch{i({text:`Backup shown below — copy it manually.`})}},type:`button`,children:(0,N.jsx)(o,{children:`Copy backup`})}),(0,N.jsx)(_,{onClick:()=>{let t=e.prepareManualBackup();if(!t)return;let n;try{n=URL.createObjectURL(new Blob([t.json],{type:`application/json`}));let e=document.createElement(`a`);e.href=n,e.download=`tens-backup.json`,e.click(),t.complete(),i(null)}catch{i({error:!0,text:`File download could not start — try Copy backup instead.`})}finally{n&&setTimeout(()=>URL.revokeObjectURL(n),1e3)}},type:`button`,children:(0,N.jsx)(o,{children:`Download file`})})]}),t&&(0,N.jsx)(B,{"aria-label":`backup contents`,readOnly:!0,value:t}),r&&(0,N.jsx)(R,{$error:r.error,role:`status`,children:r.text})]})},we=({restoreBackup:e,unlocked:t})=>{let[n,r]=(0,M.useState)(``),[i,a]=(0,M.useState)(null),[s,c]=(0,M.useState)(!1),l=(0,M.useRef)(null),u=async t=>{if(!t.trim())return a({error:!0,text:`Paste a backup or choose a file first.`});if(window.confirm(`Replace your Sandbox progress with this backup? Your main game will not change.`)){c(!0);try{let n=await e(t);a(n.ok?{text:`Backup restored in Sandbox.`}:{error:!0,text:Se[n.reason]??`Could not restore the backup in Sandbox.`}),n.ok&&r(``)}finally{c(!1)}}};return(0,N.jsxs)(I,{"aria-label":`sandbox tools section`,children:[(0,N.jsx)(`h2`,{children:`Restore backup`}),(0,N.jsx)(`p`,{children:`Restore from a file or pasted backup. This replaces Sandbox progress, not your main game.`}),t?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(B,{"aria-label":`backup contents`,disabled:s,onChange:e=>r(e.target.value),placeholder:`Paste a backup`,value:n}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{disabled:s,onClick:()=>l.current?.click(),type:`button`,children:(0,N.jsx)(o,{children:`Choose file…`})}),(0,N.jsx)(_,{disabled:s||!n.trim(),onClick:()=>u(n),type:`button`,variant:`primary`,children:(0,N.jsx)(o,{children:`Restore backup`})}),(0,N.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`backup file`,disabled:s,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];if(e.target.value=``,t){c(!0),a(null);try{r(await t.text())}catch{a({error:!0,text:`Could not open this file.`})}finally{c(!1)}}},ref:l,type:`file`})]}),i&&(0,N.jsx)(R,{$error:i.error,role:`status`,children:i.text})]}):(0,N.jsx)(`p`,{children:`Lab Access is included with Supporter. Exit Sandbox and open Settings → Supporter to unlock it.`})]})},Te=h.div`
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
`,Ee=({onTermsSkimmed:e,service:t=w()})=>{let[n,r]=(0,M.useState)(!1),[i,a]=(0,M.useState)(!1),[s,c]=(0,M.useState)(!1);(0,M.useEffect)(()=>{if(!t.adsAvailable)return;let e=!0;return t.adPrivacyOptionsRequired().then(t=>{e&&r(t)}),()=>{e=!1}},[t]);let l=async()=>{a(!0),c(!1);try{let e=await t.showAdPrivacyOptions();r(await t.adPrivacyOptionsRequired()),c(!e.ok)}catch{c(!0)}finally{a(!1)}},u=(0,M.useRef)(null),d=(0,M.useRef)(!1),f=(0,M.useRef)(e);return f.current=e,(0,M.useEffect)(()=>{let e=()=>{u.current!==null&&(document.visibilityState===`hidden`?d.current=!0:(d.current&&Date.now()-u.current<=3e3&&f.current?.(),u.current=null))};return document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)},[]),(0,N.jsxs)(I,{"aria-label":`legal section`,children:[(0,N.jsx)(`h2`,{children:`Legal`}),(0,N.jsxs)(Te,{children:[(0,N.jsx)(`a`,{href:oe,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,N.jsx)(`a`,{href:re,onClick:()=>{u.current=Date.now(),d.current=!1},rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]}),n&&(0,N.jsx)(_,{disabled:i,onClick:l,type:`button`,variant:`neutral`,children:(0,N.jsx)(o,{children:`Ad privacy options`})}),s&&(0,N.jsx)(R,{role:`status`,$error:!0,children:`Ad privacy options couldn’t open. Try again.`})]})},De=({changeSandbox:e,onOpened:t,slotId:n,purchaseRevision:r})=>{let[i,a]=(0,M.useState)(!1),[s,c]=(0,M.useState)(!0),[l,u]=(0,M.useState)(!1),[d,f]=(0,M.useState)(!1),[p,m]=(0,M.useState)(``),[h,g]=(0,M.useState)(!1);(0,M.useEffect)(()=>{let e=!0;return Promise.all([te(n),{sandbox:!0}]).then(([t,n])=>{e&&(a(!!t),c(!!n.sandbox),u(!0))}).catch(()=>{e&&m(`Sandbox is unavailable right now.`)}),()=>{e=!1}},[n,r]);let v=async n=>{g(!1),f(!0),m(``);let r=await e(n);f(!1),r.ok?t?.():r.reason===`sandbox_exists`?a(!0):m(r.reason===`missing_sandbox`?`This Sandbox could not be loaded. Replace it to continue.`:`Could not open Sandbox.`)};return(0,N.jsxs)(I,{"aria-label":`sandbox section`,children:[(0,N.jsxs)(`p`,{children:[`Your main game and Sandbox both keep running when you switch. Sandbox progress stays on this device and is lost `,`if you clear site data`,`.`]}),l&&s&&(0,N.jsxs)(L,{children:[i&&(0,N.jsx)(_,{disabled:d,onClick:()=>v(`resume`),type:`button`,variant:`primary`,children:(0,N.jsx)(o,{children:`Resume Sandbox`})}),(0,N.jsx)(_,{disabled:d,onClick:()=>i?g(!0):v(`fork`),type:`button`,variant:i?`neutral`:`primary`,children:(0,N.jsx)(o,{children:i?`Replace Sandbox…`:`Create Sandbox`})})]}),l&&!1,p&&(0,N.jsx)(R,{$error:!0,role:`status`,children:p}),(0,N.jsx)(le,{confirmLabel:`Replace Sandbox`,confirmVariant:`danger`,onCancel:()=>g(!1),onConfirm:()=>v(`replace`),open:h,title:`Replace Sandbox?`,children:(0,N.jsx)(`p`,{children:`Replace your Sandbox progress with a fresh copy of your current progress.`})})]})},Oe=h(_)`
  min-height: 3.2rem;
  padding-block: 0.55rem;
  width: 100%;
`,ke=h.span`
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
`,Ae=({kind:e,price:t,service:n=w(),onRestored:r})=>{let[i,a]=(0,M.useState)(!1),[s,c]=(0,M.useState)(null);if(!n.iapAvailable)return null;let l=e===`restore`,u=e===`sponsor`?`sponsorTip`:`supportTip`,d=l?`Restore purchases`:e===`sponsor`?`Sponsor`:`Fund`,f=async()=>{a(!0),c(null);try{let e=await(l?n.restore():n.purchase(u));if(e.ok){l&&r?.();let t=!!(e.entitlements?.sandbox||e.entitlements?.removeAds||e.entitlements?.fullStack||e.entitlements?.themeBundle||e.entitlements?.themes?.length);c({text:l?t?`Purchases restored.`:`No restorable purchases found.`:`Thank you for supporting Tens!`})}else e.cancelled||c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}catch{c({error:!0,text:l?`Couldn’t restore purchases. Please try again.`:`Couldn’t complete the tip. Please try again.`})}finally{a(!1)}};return l?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(L,{children:(0,N.jsx)(_,{disabled:i,onClick:f,type:`button`,variant:`ghost`,children:(0,N.jsx)(o,{children:i?`Restoring…`:d})})}),s&&(0,N.jsx)(R,{$error:s.error,role:`status`,children:s.text})]}):(0,N.jsxs)(`div`,{children:[(0,N.jsx)(Oe,{disabled:i,onClick:f,type:`button`,variant:`neutral`,children:i?`Opening Store…`:(0,N.jsxs)(ke,{children:[d,t&&(0,N.jsx)(`small`,{children:t})]})}),s&&(0,N.jsx)(R,{$error:s.error,role:`status`,children:s.text})]})},V=E(),H=`https://www.mohanpednekar.com/projects/tens/`,U=`${H}just-one-more-upgrade.mp4`,je=h.div`
  align-items: center;
  display: flex;
  gap: 0.75rem;
`,Me=h.span`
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
`,Ne=h.strong`
  display: block;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: 1.15;
`,W=h.small`
  display: block;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,G=h.div`
  display: grid;
  gap: 0.25rem;
  padding-block: 0.35rem 0.25rem;
`,K=h.div`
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
`,Pe=h.video`
  aspect-ratio: 9 / 16;
  background: #000;
  border-radius: ${e=>e.theme.radius.sm};
  display: block;
  &[hidden] { display: none; }
  margin-inline: auto;
  width: min(100%, 13rem);
`,q=h.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
  padding-top: 0.75rem;

  h3 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }
`,Fe=h.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
`,Ie=({service:e=w(),version:t=x})=>{let[n,r]=(0,M.useState)([]),[i,a]=(0,M.useState)(!1),[o,s]=(0,M.useState)(!1),[c,l]=(0,M.useState)(!1),u=(0,M.useId)(),d=(0,M.useRef)(null);return(0,M.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0,n=0,i=()=>{let i=++n;e.getSupportOffers().then(e=>{t&&i===n&&r(e)}).catch(()=>{})},a=e.subscribeEntitlements(i);return i(),()=>{t=!1,a()}},[e]),(0,N.jsxs)(I,{"aria-label":`about section`,children:[(0,N.jsx)(`h2`,{children:`About`}),(0,N.jsxs)(je,{children:[(0,N.jsx)(Me,{"aria-hidden":`true`,children:`10`}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(Ne,{children:`TENS`}),(0,N.jsx)(W,{children:`The Exponential Number Sequence`}),(0,N.jsxs)(W,{children:[`Made by Mohan Pednekar · Version `,t]})]})]}),(0,N.jsxs)(G,{children:[(0,N.jsx)(`strong`,{children:`See how far a bit can go.`}),(0,N.jsx)(`p`,{children:`One tap starts an incremental game built around powers of ten.`})]}),(0,N.jsxs)(K,{children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>a(!0),children:`What’s new`}),(0,N.jsx)(`a`,{href:H,target:`_blank`,rel:`noopener noreferrer`,children:`Project website`}),(0,N.jsx)(`a`,{href:`${ce}support`,target:`_blank`,rel:`noopener noreferrer`,children:`Get help`}),A.getPlatform()===`ios`&&(0,N.jsx)(`button`,{type:`button`,"aria-expanded":o,"aria-controls":u,onClick:()=>{o?s(!1):((0,V.flushSync)(()=>{l(!1),s(!0)}),d.current?.play()?.catch(()=>{}))},children:o?`Close trailer`:`Watch trailer`})]}),(0,N.jsxs)(`div`,{id:u,hidden:!o,children:[o&&(0,N.jsx)(Pe,{ref:d,"aria-label":`TENS trailer`,src:U,controls:!0,playsInline:!0,preload:`none`,hidden:c,onError:()=>l(!0)}),o&&c&&(0,N.jsx)(`p`,{role:`status`,children:`Trailer unavailable. Try again or watch on the project website.`})]}),n.length>0&&(0,N.jsxs)(q,{"aria-label":`Support TENS`,role:`group`,children:[(0,N.jsx)(`h3`,{children:`Support TENS`}),(0,N.jsx)(`p`,{children:`A one-time tip. No in-game perks, just a thank-you.`}),(0,N.jsx)(Fe,{children:n.map(({key:t,price:n})=>(0,N.jsx)(Ae,{kind:t===`sponsorTip`?`sponsor`:`fund`,price:n,service:e},t))})]}),i&&(0,N.jsx)(C,{version:t,initialView:`full`,onClose:()=>a(!1)})]})},Le=Object.freeze([...se.map(y),`themeBundle`]),Re=(e,t=w())=>{let[n,r]=(0,M.useState)({});return(0,M.useEffect)(()=>{if(!e)return;let n=!0;return Promise.resolve(t.getPrices?.(Le)).then(e=>{n&&r(e??{})}).catch(()=>{}),()=>{n=!1}},[e,t]),n},ze=h.div`
  border: 1px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.6rem;
  padding: 0.65rem;
`,Be=`The store could not complete that. Please try again.`,J=`All themes unlocks every style, including future ones, and removes ads. A single style does not remove ads.`,Y=e=>e?`All themes · ${e}`:`All themes`,Ve=(e,t)=>{let[n,r]=(0,M.useState)(!1),[i,a]=(0,M.useState)(null);return{busy:n,status:i,setStatus:a,run:async n=>{r(!0),a(null);try{let r=await n();r.ok&&t(r.entitlements)?e?.():r.ok?a({error:!1,text:`No purchase of this was found.`}):r.cancelled||a({error:!0,text:Be})}catch{a({error:!0,text:Be})}finally{r(!1)}}}},He=({style:e,prices:t={},onBought:n,onStop:r,service:i=w()})=>{let{busy:a,status:s,setStatus:c,run:l}=Ve(()=>n?.(e),t=>!!(t?.themeBundle||t?.themes?.includes(e))),{label:u}=O[e],d=t[y(e)];return(0,M.useEffect)(()=>{c(null)},[e,c]),(0,N.jsxs)(ze,{"aria-label":`theme shop`,children:[(0,N.jsxs)(R,{children:[`Previewing `,u,`. Buy it to keep it, or get every style with All themes.`]}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{"aria-label":`buy ${u} style`,disabled:a,onClick:()=>l(()=>i.purchase(y(e))),type:`button`,variant:`primary`,children:(0,N.jsx)(o,{children:d?`Buy ${u} · ${d}`:`Buy ${u}`})}),(0,N.jsx)(_,{"aria-label":`buy all themes`,disabled:a,onClick:()=>l(()=>i.purchase(`themeBundle`)),type:`button`,variant:`neutral`,children:(0,N.jsx)(o,{children:Y(t.themeBundle)})})]}),(0,N.jsxs)(L,{children:[(0,N.jsx)(_,{"aria-label":`restore purchases`,disabled:a,onClick:()=>l(()=>i.restore()),type:`button`,variant:`ghost`,children:(0,N.jsx)(o,{children:`Restore purchases`})}),(0,N.jsx)(_,{"aria-label":`stop preview`,disabled:a,onClick:()=>r?.(),type:`button`,variant:`ghost`,children:(0,N.jsx)(o,{children:`Stop preview`})})]}),(0,N.jsx)(R,{children:J}),s&&(0,N.jsx)(R,{$error:s.error,role:`status`,children:s.text})]})},Ue=({price:e,service:t=w()})=>{let n=e=>!!e?.themeBundle,[r,i]=(0,M.useState)(!1),{busy:a,status:s,run:c}=Ve(()=>i(!0),n);return r?(0,N.jsx)(R,{role:`status`,children:`Every style is yours, and ads are gone. Thank you!`}):(0,N.jsxs)(ze,{"aria-label":`all themes`,children:[(0,N.jsx)(L,{children:(0,N.jsx)(_,{"aria-label":`buy all themes`,disabled:a,onClick:()=>c(()=>t.purchase(`themeBundle`)),type:`button`,variant:`primary`,children:(0,N.jsx)(o,{children:Y(e)})})}),(0,N.jsx)(R,{children:J}),s&&(0,N.jsx)(R,{$error:s.error,role:`status`,children:s.text})]})},We=h.main`
  width: min(520px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,Ge=h(L)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,Ke=h.div`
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
`,qe=h.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,Je=h.li`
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
`,Ye=h.svg`
  display: block;
  height: 64px;
  width: 100%;
`,X=h.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,Xe=h.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,Ze=h.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));
`,Qe=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
`,$e=h.h3`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin: 0 0 0.4rem;
  text-transform: uppercase;
`,et=h.button`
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
`,tt=h.span`
  align-items: center;
  background: ${e=>e.$preview.color.surface};
  border: ${e=>e.$preview.game?`1.5px solid ${e.$preview.game.frame}`:`1px solid ${e.$preview.color.border}`};
  border-radius: ${e=>e.$preview.game?e.$preview.game.corner??`8px`:`5px`};
  box-shadow: ${e=>e.$preview.game?`inset 0 1px 0 ${e.$preview.game.bevelHigh}, 0 2px 0 ${e.$preview.game.depth}`:`none`};
  display: flex;
  gap: 0.3rem;
  height: 1.6rem;
  padding: 0 0.35rem;
`,nt=h.span`
  background: ${e=>e.$color};
  border-radius: 999px;
  box-shadow: ${e=>e.$glow?`0 0 6px ${e.$color}`:`none`};
  height: 0.55rem;
  width: ${e=>e.$width??`0.55rem`};
`,rt=h.span`
  font-size: 0.85rem;
  font-weight: 600;
`,it=h.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.72rem;
`,at=h.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  margin: 0.5rem 0 0;
`,ot=h.span`
  color: ${e=>e.$preview.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
`,st=Object.freeze({}),ct=()=>!1,lt=(0,M.memo)(({value:e,previewing:t=null,isLocked:n=ct,prices:r=st,onChange:i,onPreview:a})=>{let o=f();return(0,N.jsx)(Qe,{role:`group`,"aria-label":`theme style`,children:ge.map(s=>(0,N.jsxs)(`div`,{role:`group`,"aria-labelledby":`style-section-${s.id}`,children:[(0,N.jsx)($e,{id:`style-section-${s.id}`,children:s.label}),(0,N.jsx)(Ze,{children:s.styles.map(s=>{let c=D[`${s}:${o?.mode}`]??he(o?.mode,s),{label:l,description:u}=O[s],d=n(s),f=(t??e)===s;return(0,N.jsxs)(et,{$preview:c,$selected:f,"aria-label":d?`preview ${l} style (locked)`:`use ${l} style`,"aria-pressed":f,onClick:()=>d?a?.(s):i?.(s),type:`button`,children:[(0,N.jsxs)(tt,{"aria-hidden":`true`,$preview:c,children:[(0,N.jsx)(nt,{$color:c.color.accent,$glow:!!c.game}),(0,N.jsx)(nt,{$color:c.color.good,$width:`1.4rem`}),(0,N.jsx)(nt,{$color:c.color.warn})]}),(0,N.jsxs)(rt,{children:[f&&(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`✓ `}),l]}),(0,N.jsx)(it,{$preview:c,children:u}),d&&(0,N.jsxs)(ot,{$preview:c,children:[`🔒 `,r[`theme:${s}`]??`Locked`]})]},s)})})]},s.id))})});lt.displayName=`StylePicker`;var ut=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},dt=h.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,ft=h.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
  ${d}
`,Z=({label:e,danger:t=!1,landmark:n=!1,children:r})=>M.Children.toArray(r).length===0?null:(0,N.jsxs)(`div`,{role:n?`region`:void 0,"aria-label":n?e:void 0,children:[(0,N.jsx)(dt,{$danger:t,children:e}),(0,N.jsx)(ft,{children:r})]}),Q=h.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,pt=h.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
  padding: 0.65rem 0.75rem;
`,mt=({cloudAvailable:e,iCloudAvailable:t,iCloudPending:n,iCloudSyncEnabled:r})=>(0,N.jsx)(Q,{children:(0,N.jsxs)(pt,{children:[t?`Progress does not transfer automatically between web and apps. `:`Progress doesn’t transfer automatically between devices or between web and apps. `,e&&`Back it up first, then restore using the same account on a build with compatible Cloud backup. `,t&&`On Apple devices, iCloud backup uses the same Apple Account. Automatic iCloud sync is optional and stays within Apple devices. `,r&&`Automatic iCloud sync is enabled for this slot. `,!e&&!t&&!n&&`Cloud backup isn’t available in this build, so your main progress stays local. `,`File and paste restores are for Sandbox with Lab Access.`]})}),ht=l`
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
`,gt=h.button`
  ${ht}
  cursor: pointer;
  ${e=>e.$selected&&l`
    background: ${e.theme.color.surfaceSunken};
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,_t=h.div`
  ${ht}
`,vt=h.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  min-height: 2.75rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,yt=h.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,bt=h.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,xt=h.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,St=h.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Ct=h.div`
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
`,wt=h(Ct)`
  border-top: 0;
`,Tt=h(Ct)`
  ${e=>e.$panel&&l`
    border-top: 0;
    padding: 0.75rem 0.85rem 0.9rem;
  `}
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,onOpen:a,children:o})=>i?(0,N.jsx)(Q,{children:(0,N.jsxs)(_t,{$danger:r,children:[(0,N.jsx)(yt,{"aria-hidden":`true`,children:e}),(0,N.jsx)(bt,{children:t}),i]})}):(0,N.jsx)(Et,{danger:r,icon:e,label:t,onOpen:a,value:n,children:o}),Et=({icon:e,label:t,value:n,danger:r,onOpen:i,children:a})=>{let{open:o,wide:s,toggle:c,render:l,controls:u}=k(t,{title:t});return(0,N.jsxs)(Q,{children:[(0,N.jsxs)(gt,{$danger:r,$selected:s&&o,"aria-controls":u,"aria-expanded":o,"aria-label":`${t} settings`,onClick:e=>{o||i?.(),c(e)},type:`button`,children:[(0,N.jsx)(yt,{"aria-hidden":`true`,children:e}),(0,N.jsx)(bt,{children:t}),n!=null&&n!==``&&(0,N.jsx)(xt,{children:n}),(0,N.jsx)(St,{$open:o&&!s,"aria-hidden":`true`,children:`›`})]}),l((0,N.jsx)(Tt,{$panel:s,children:a}))]})},Dt=(0,M.memo)(function(){let[e,t]=(0,M.useState)(()=>S(ue(new Date)));return(0,M.useEffect)(()=>{let e,n=()=>{window.clearTimeout(e);let r=new Date;t(S(ue(r)));let i=new Date(r.getFullYear(),r.getMonth(),r.getDate()+1);e=window.setTimeout(n,i.getTime()-r.getTime())},r=e=>{(!e.key||e.key.endsWith(`tens_daily_thought`))&&n()};return document.addEventListener(`visibilitychange`,n),window.addEventListener(`pageshow`,n),window.addEventListener(`storage`,r),n(),()=>{window.clearTimeout(e),document.removeEventListener(`visibilitychange`,n),window.removeEventListener(`pageshow`,n),window.removeEventListener(`storage`,r)}},[]),e?(0,N.jsx)($,{icon:`💭`,label:`Thought for the day`,children:(0,N.jsxs)(I,{"aria-label":`today’s thought`,children:[(0,N.jsx)(`h2`,{children:`Thought for the day`}),(0,N.jsx)(`p`,{children:e})]})}):null}),Ot=({iCloudSync:e,achievementGestures:n,onAchievementGestureChange:l,achievementNotificationSeconds:u,onAchievementNotificationSecondsChange:d,game:f,gameHaptics:h,rebootIntroPending:y=!1,onReset:te,onResetByteFoundry:x,onRestartPurge:re,onSandboxOpened:ae,layoutMode:oe=`auto`,onLayoutModeChange:se,themePreference:ce=`system`,onThemePreferenceChange:ue,themeStyle:S=pe,onThemeStyleChange:C,themeEntitlements:T=null,themePreview:E=null,onThemePreviewChange:D,themesForSale:k=fe,tabletSinglePage:he=!1})=>{let ge=e?.backend??null,A=ee(f.state),j=!!f.sandboxActive,P=f.supporterUnlocked,F=!j,[z,be]=(0,M.useState)(``),[B,Se]=(0,M.useState)(null),[Te,Oe]=(0,M.useState)(!1),[ke,V]=(0,M.useState)(!1),H=(0,M.useCallback)(e=>!ie(e,T,k),[T,k]),U=Re(k&&!!C),je=H(S)?pe:S,Me=!!(E&&H(E));(0,M.useEffect)(()=>()=>D?.(null),[D]);let Ne=f.state.era?.count??0,W=f.state.eons?.balance??0,G=v(f.state),K=g(f.state),Pe=f.state.purge?.points??0,q=e=>e===1?`Kernel`:`Kernels`,Fe=i(f.state,{kind:`rebootReached`}),Le=i(f.state,{kind:`googolReached`}),ze=i(f.state,{kind:`storageUnlocked`}),Be=f.state.prestigeMuseum??{history:[],pinnedIds:[]},J=new Set(Be.pinnedIds??[]),Y=Be.history??[],Ve=Y.filter(e=>J.has(e.id)),Ze=P?Y:Y.slice(0,1),Qe=e=>{e.preventDefault();let t=f.redeemUnlockCode(z);t.ok?(be(``),Se({error:!1,text:t.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):Se({error:!0,text:`That code is not valid.`})},$e=e=>{let t=window.prompt(`Rename game slot`,e.name);t!=null&&f.renameSaveSlot(e.id,t)},et=e=>{A&&e.isActive||window.confirm(b(e))&&f.clearSlot(e.id)?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. The slot was not cleared.`)},tt=()=>{A||window.confirm(ne())&&f.eraseAllSaveProgress()?.reason===`storage_error`&&window.alert(`Could not disconnect local sync. Progress was not erased.`)},nt=()=>{v(f.state)&&(f.actions.eraAscend(),V(!1))},[rt,it]=(0,M.useState)(0),ot=!!w().iapAvailable,st=ut(f.opsSamples??[],`money`),ct=ut(f.opsSamples??[],`prestigePoints`);return(0,N.jsx)(me,{enabled:he,label:`Settings`,placeholder:`Pick a setting to see it here.`,children:(0,N.jsxs)(We,{children:[(0,N.jsx)(p,{title:`Settings`}),(0,N.jsxs)(Z,{label:`Game`,children:[j&&(0,N.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,N.jsx)(we,{restoreBackup:f.restoreSandboxBackup,unlocked:P})}),!j&&(0,N.jsx)($,{icon:`🧪`,label:`Tens Labs`,children:(0,N.jsx)(De,{changeSandbox:f.changeSandbox,onOpened:ae,purchaseRevision:rt,slotId:f.savesMeta?.activeSlotId??`0`},f.savesMeta?.activeSlotId)}),!1,F&&(0,N.jsx)($,{icon:`💛`,label:`Supporter`,value:P?`Unlocked`:`Free`,children:(0,N.jsxs)(I,{"aria-label":`supporter pack section`,children:[(0,N.jsx)(`h2`,{children:`Supporter pack`}),(0,N.jsx)(`p`,{children:`Optional extras for game slots, the System log, Task Manager, and Lab Access in Sandbox.`}),P?(0,N.jsxs)(R,{children:[`Unlocked. `,3,` game slots · System log · Task Manager · Lab Access.`]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(X,{children:[`Free: `,1,` game slot. Unlock code (placeholder): `,(0,N.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,N.jsxs)(ve,{onSubmit:Qe,children:[(0,N.jsx)(ye,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>be(e.target.value),placeholder:`Enter unlock code`,value:z}),(0,N.jsx)(_,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,N.jsx)(o,{children:`Redeem code`})})]})]}),B&&(0,N.jsx)(R,{$error:B.error,children:B.text})]})}),!j&&(0,N.jsx)($,{icon:`💾`,label:`Game slots`,value:f.saveSlots?.find(e=>e.isActive)?.name,children:(0,N.jsxs)(I,{"aria-label":`game slots section`,children:[(0,N.jsx)(`h2`,{children:`Game slots`}),(0,N.jsx)(`p`,{children:`Independent runs on this device. Your progress is kept when you switch. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(f.saveSlots??[]).map(e=>(0,N.jsxs)(Ge,{$active:e.isActive,children:[(0,N.jsxs)(Ke,{children:[(0,N.jsxs)(`strong`,{children:[e.name,e.isActive?` · active`:``]}),(0,N.jsx)(`span`,{children:e.unlocked?e.isEmpty?`Empty (starts at Byte Foundry)`:`Has progress`:F?`Locked — unlock Supporter pack`:`Locked`})]}),e.unlocked&&(0,N.jsxs)(L,{children:[!e.isActive&&(0,N.jsx)(_,{"aria-label":`switch to ${e.name}`,disabled:!1,onClick:()=>f.switchSaveSlot(e.id),title:void 0,type:`button`,variant:`primary`,children:(0,N.jsx)(o,{children:`Play`})}),(0,N.jsx)(_,{"aria-label":`rename ${e.name}`,onClick:()=>$e(e),type:`button`,variant:`neutral`,children:(0,N.jsx)(o,{children:`Rename`})}),(0,N.jsx)(_,{"aria-label":`clear ${e.name}`,disabled:A&&e.isActive,onClick:()=>et(e),title:A&&e.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,N.jsx)(o,{children:`Clear…`})})]})]},e.id))]})}),Fe&&(0,N.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${W} ${q(W)}`,children:(0,N.jsxs)(I,{"aria-label":`reboot section`,children:[(0,N.jsx)(`h2`,{children:`Reboot`}),(0,N.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,N.jsxs)(L,{children:[(0,N.jsx)(`span`,{children:`Reboots`}),(0,N.jsx)(`strong`,{children:Ne})]}),(0,N.jsxs)(L,{children:[(0,N.jsx)(`span`,{children:`Kernels`}),(0,N.jsxs)(`strong`,{children:[W,` `,q(W)]})]}),(0,N.jsx)(`p`,{children:G?`Ready — next Reboot awards ${K} ${q(K)}.`:`Requires 1 Googol PP unspent (you have ${a(Pe)} PP).`}),(0,N.jsx)(_,{"aria-label":y?`Reboot — introduction pending`:G?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!G||y,onClick:()=>V(!0),type:`button`,variant:`prestige`,children:(0,N.jsx)(o,{children:`⏻ Reboot…`})})]})}),Le&&(0,N.jsx)($,{icon:`📜`,label:`System log`,value:P?`${Y.length}`:`🔒`,children:(0,N.jsxs)(I,{"aria-label":`system log section`,children:[(0,N.jsx)(`h2`,{children:`System log`}),P?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),Ve.length>0&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(X,{children:`Pinned`}),(0,N.jsx)(qe,{"aria-label":`pinned purge entries`,children:Ve.map(e=>(0,N.jsxs)(Je,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,N.jsx)(`div`,{children:(0,N.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,c(e.moneyBits)]})})]}),(0,N.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,N.jsx)(o,{children:`Unpin`})})]},`pin-${e.id}`))})]}),(0,N.jsx)(X,{children:`Recent history`}),Ze.length===0?(0,N.jsx)(X,{children:`No purges recorded yet.`}):(0,N.jsx)(qe,{"aria-label":`system log history`,children:Ze.map(e=>(0,N.jsxs)(Je,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`strong`,{children:[`Purge #`,e.purgeNumber]}),(0,N.jsx)(`div`,{children:(0,N.jsxs)(`span`,{children:[`+`,e.pointsAwarded,` PP · `,r(e.moneyBits)]})})]}),J.has(e.id)?(0,N.jsx)(_,{"aria-label":`unpin purge ${e.purgeNumber}`,onClick:()=>f.actions.unpinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,N.jsx)(o,{children:`Unpin`})}):(0,N.jsx)(_,{"aria-label":`pin purge ${e.purgeNumber}`,disabled:J.size>=10,onClick:()=>f.actions.pinMuseumEntry(e.id),type:`button`,variant:`neutral`,children:(0,N.jsx)(o,{children:`Pin`})})]},e.id))})]}):(0,N.jsxs)(X,{children:[`History still records in the background.`,F&&` Unlock Supporter to browse past purges and pin up to 10.`,Y.length>0&&` Latest: Purge #${Y[0].purgeNumber} (+${Y[0].pointsAwarded} PP).`]})]})}),ze&&(0,N.jsx)($,{icon:`📈`,label:`Task Manager`,onOpen:()=>f.actions.recordEasterEgg?.(`taskManagerOpened`),value:P?null:`🔒`,children:(0,N.jsxs)(I,{"aria-label":`task manager section`,children:[(0,N.jsx)(`h2`,{children:`Task Manager`}),P?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,c(f.state.resources?.base??0),` · PP: `,f.state.purge?.points??0]}),(0,N.jsx)(X,{children:`Bits`}),(0,N.jsx)(Ye,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,N.jsx)(`path`,{d:st||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,N.jsx)(X,{children:`Purge Points`}),(0,N.jsx)(Ye,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,N.jsx)(`path`,{d:ct||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,N.jsx)(X,{children:F?`Unlock Supporter for live Bits and Purge Point sparklines.`:`Live Bits and Purge Point sparklines are locked.`})]})})]}),(0,N.jsxs)(Z,{label:`Data`,children:[!j&&(0,N.jsx)(mt,{cloudAvailable:!1,iCloudAvailable:!!ge,iCloudPending:!!(e&&e.backend===void 0),iCloudSyncEnabled:!!e?.linked}),!1,ge&&!j&&(0,N.jsx)($,{icon:`☁`,label:`iCloud backup`,children:(0,N.jsx)(xe,{backend:ge,game:f,sync:e,slotId:f.savesMeta?.activeSlotId??`0`})},f.savesMeta?.activeSlotId),!j&&(0,N.jsx)($,{icon:`🗄`,label:`Back up progress`,children:(0,N.jsx)(Ce,{game:f})}),(0,N.jsx)($,{icon:`ℹ`,label:`About`,children:(0,N.jsx)(Ie,{})}),(0,N.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,N.jsx)(Ee,{onTermsSkimmed:()=>f.actions.recordEasterEgg?.(`termsSkimmed`)})})]}),ot&&(0,N.jsx)(Z,{label:`Purchases`,landmark:!0,children:(0,N.jsx)(Q,{children:(0,N.jsx)(wt,{children:(0,N.jsx)(Ae,{kind:`restore`,onRestored:()=>it(e=>e+1)})})})}),(0,N.jsxs)(Z,{label:`Display`,children:[(0,N.jsx)(Dt,{}),h?.supported&&(0,N.jsx)($,{icon:`◈`,label:`Haptics`,children:(0,N.jsxs)(I,{"aria-label":`haptic feedback`,children:[(0,N.jsx)(`h2`,{children:`Haptics`}),(0,N.jsxs)(vt,{children:[(0,N.jsx)(`span`,{children:`Taps`}),(0,N.jsx)(t,{type:`button`,$on:h.taps,role:`switch`,"aria-label":`Tap haptics`,"aria-checked":h.taps,onClick:()=>h.change(`taps`,!h.taps)})]}),(0,N.jsxs)(vt,{children:[(0,N.jsx)(`span`,{children:`Game events`}),(0,N.jsx)(t,{type:`button`,$on:h.events,role:`switch`,"aria-label":`Game event haptics`,"aria-checked":h.events,onClick:()=>h.change(`events`,!h.events)})]})]})}),m.enabled&&d&&(0,N.jsx)($,{icon:`🏆`,label:`Achievements`,value:`${u} s`,children:(0,N.jsxs)(I,{"aria-label":`achievement notification settings`,children:[(0,N.jsx)(`h2`,{children:`Achievements`}),(0,N.jsx)(`p`,{children:`How long each achievement notification stays on screen.`}),(0,N.jsx)(_e,{seconds:u,onCommit:d}),l&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(vt,{children:[(0,N.jsx)(`span`,{children:`Swipe to dismiss`}),(0,N.jsx)(t,{type:`button`,$on:n.swipeDismiss,role:`switch`,"aria-label":`Swipe to dismiss`,"aria-checked":n.swipeDismiss,onClick:()=>l(`swipeDismiss`,!n.swipeDismiss)})]}),(0,N.jsxs)(vt,{children:[(0,N.jsx)(`span`,{children:`Tap to expand`}),(0,N.jsx)(t,{type:`button`,$on:n.tapExpand,role:`switch`,"aria-label":`Tap to expand`,"aria-checked":n.tapExpand,onClick:()=>l(`tapExpand`,!n.tapExpand)})]})]})]})}),(0,N.jsx)($,{icon:`🎨`,inline:(0,N.jsx)(Xe,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,N.jsx)(_,{"aria-label":`use ${e} theme`,"aria-pressed":ce===e,onClick:()=>ue?.(e),type:`button`,variant:ce===e?`primary`:`neutral`,children:(0,N.jsx)(o,{children:t})},e))}),label:`Theme`}),C&&(0,N.jsx)($,{icon:`✦`,label:`Style`,value:O[je]?.label??O.tens.label,children:(0,N.jsxs)(I,{"aria-label":`style settings`,children:[(0,N.jsx)(s,{as:`h2`,children:`Style`}),(0,N.jsx)(lt,{value:je,previewing:E,isLocked:H,prices:U,onChange:C,onPreview:D}),Me&&(0,N.jsx)(He,{style:E,prices:U,onBought:C,onStop:()=>D?.(null)}),k&&!Me&&T&&!T.themeBundle&&(0,N.jsx)(Ue,{price:U.themeBundle}),(0,N.jsxs)(at,{children:[`Each style has a light and a dark version, picked by Theme above.`,k&&(T?.themeBundle?` All themes is yours, so every style is unlocked.`:` Tap a locked style to try it on.`)]})]})}),se&&(0,N.jsx)($,{icon:`◫`,label:`Layout`,inline:(0,N.jsx)(Xe,{role:`group`,"aria-label":`layout preference`,children:de.map(e=>(0,N.jsx)(_,{"aria-label":`use ${e} layout`,"aria-pressed":oe===e,onClick:()=>se(e),type:`button`,variant:oe===e?`primary`:`neutral`,children:(0,N.jsx)(o,{children:e[0].toUpperCase()+e.slice(1)})},e))})})]}),(0,N.jsx)(Z,{danger:!0,label:`Danger zone`,children:(0,N.jsx)($,{danger:!0,icon:`⚠`,label:j?`Reset, Restart, Reformat…`:`Reset, Restart, Reformat, Erase…`,children:(0,N.jsxs)(I,{"aria-label":`danger zone`,children:[(0,N.jsx)(`h2`,{children:`Danger zone`}),(0,N.jsx)(`p`,{children:j?`Reset Sandbox progress and start from the Byte Foundry.`:(0,N.jsxs)(N.Fragment,{children:[`Erase progress in “`,f.saveSlots?.find(e=>e.isActive)?.name??`Game 1`,`” and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]})}),(0,N.jsxs)(_,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:A,onClick:te,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active game slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,N.jsxs)(o,{children:[`↺ `,j?`Reset Sandbox…`:`Reset current game…`]}),(0,N.jsx)(s,{id:`settings-reset-description`,children:j?`Erases Sandbox progress and starts over`:`Erases the active game slot and starts over; other slots and Supporter unlock stay`})]}),f.state.intro?.mainGameUnlocked&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`p`,{children:`Restart the Factory from scratch with no Purge Points awarded. Byte Foundry and Purge progress stay.`}),(0,N.jsx)(_,{"aria-label":`Restart current Purge`,disabled:A,onClick:re,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Factory cycle with no reward (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,N.jsx)(o,{children:`↺ Restart current Purge…`})})]}),(0,N.jsx)(`p`,{children:`Restart the Data Stream, Disks and Data Lakes. Foundry upgrades rebuild automatically up to their previous levels. Power tiers with Auto-charge reset; other Power tiers, Factory and Purge progress stay.`}),(0,N.jsxs)(_,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:A,onClick:x,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,N.jsx)(o,{children:`↺ Reformat Byte Foundry…`}),(0,N.jsx)(s,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage and Data Lakes, then rebuilds previous Foundry upgrades automatically. Power tiers without Auto-charge, Factory and Purge progress stay.`})]}),!j&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`p`,{children:`Wipe every player slot’s progress on this device. Keeps Sandbox and Supporter.`}),(0,N.jsx)(_,{"aria-label":`Erase all game progress`,disabled:A||!1,onClick:tt,title:A?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,N.jsx)(o,{children:`Erase all game progress…`})})]})]})})}),(0,N.jsxs)(le,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>V(!1),onConfirm:nt,open:ke,title:`Reboot?`,children:[(0,N.jsxs)(`p`,{children:[`Awards `,K,` `,q(K),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,N.jsxs)(`p`,{children:[(0,N.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,N.jsxs)(`p`,{children:[(0,N.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})})};export{mt as ProgressPortabilityNote,lt as StylePicker,Ot as default};