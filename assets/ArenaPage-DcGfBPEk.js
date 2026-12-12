import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{A as t,B as n,D as r,Gc as i,I as a,L as o,N as s,O as c,P as l,Q as u,T as d,Tc as f,U as p,_ as m,ec as h,j as g,k as _,ks as v,n as y,nc as b,st as x,v as S,x as ee,xa as C,y as w,z as T}from"./PageHeader-CgVLdqbS.js";import{RootDiv as E}from"./ChallengesPage-CIz2oYsl.js";import{t as D,v as te}from"./index-We8JF_dv.js";import{n as O,o as ne,t as re}from"./SidePanel-BfcXm-TI.js";import{t as k}from"./react-DlmbjZJV.js";import{t as A}from"./StatCard-C3FBESF7.js";import{t as j}from"./Switch-PzeoF7p1.js";var M=e(k(),1),N=`tens_sprints_opened`,ie=()=>{try{let e=JSON.parse(localStorage.getItem(N)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},P=(e,t)=>{let n={...ie(),[e]:t};try{localStorage.setItem(N,JSON.stringify(n))}catch{}return n},F=x(),I=i.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ae=i.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,L=i.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,oe={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},se=i.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ce=i.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,le=i.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ue=i.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,de=i.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,fe=i(u)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,pe=i.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=i(ae).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},_e={"10m":`good`,"1h":`info`,"10h":`violet`},R=(e,t)=>e.color[_e[t]]??e.color.accent,ve=i(A)`
  border-left: 3px solid ${e=>R(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ye=i.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,be=i.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,xe=i.span`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,z=i.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Se=i(z)`
  margin-inline-start: auto;
  white-space: nowrap;
`,B=i.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Ce=i(B).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,we=i(z).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,V=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,Te=i.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Ee=i.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,H=i.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,U=i.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,De=i(U)`
  margin-inline-start: auto;
`,W=i(u)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Oe=i(u)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,G=i(u)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,ke=i.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>R(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,K=i.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,q=i.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=i(u)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Y=i.div`
  display: flex;
  flex-direction: column;
`,Ae=i.section`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  position: absolute;
  inset: auto 0 calc(100% + 0.4rem);
  width: min(27rem, calc(100% - 2rem));
  max-height: min(65dvh, calc(100dvh - 10rem - env(safe-area-inset-top) - env(safe-area-inset-bottom)));
  overflow-y: auto;
  overscroll-behavior: contain;
  margin: 0 auto;
  padding: ${e=>e.theme.space.md};
`,je=i.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=i.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=i.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=i(u)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=i.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=i.button`
  background: ${e=>e.$on?`color-mix(in srgb, ${e.theme.color.good} 18%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.good:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-width: 0;
  min-height: 2.4rem;
  padding: 0.1rem 0.15rem;

  > svg {
    width: 0.64rem;
    height: 0.64rem;
    margin-inline-start: 0.13rem;
    vertical-align: -0.02rem;
  }

  &:not(:disabled):hover {
    border-color: ${e=>e.theme.color.accent};
  }

  &:disabled {
    border-style: dashed;
    cursor: default;
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=m.filter(t=>t.group===e.id);return(0,F.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(K,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(V,{children:i.map(e=>(0,F.jsx)(Te,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${v(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=i.dialog`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  color: ${e=>e.theme.color.text};
  inset: auto 0 calc(${e=>e.theme.space.md} + env(safe-area-inset-bottom));
  margin: 0 auto;
  max-height: calc(100dvh - 2rem - env(safe-area-inset-top) - env(safe-area-inset-bottom));
  max-width: calc(100% - 2rem - env(safe-area-inset-left) - env(safe-area-inset-right));
  overflow: auto;
  overscroll-behavior: contain;
  padding: clamp(0.7rem, 4vw, ${e=>e.theme.space.lg});
  width: 27rem;

  &::backdrop {
    background: color-mix(in srgb, ${e=>e.theme.color.page} 68%, transparent);
  }
`,Ue=i.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=i.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=i.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=i(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=i(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(l(e)*100),Ye=({format:e,def:t,period:r,current:i,reward:s,rewarded:c,now:l,result:u,run:d,autoPause:f,inPanel:p=!1,onAutoPause:m,onClose:h,onStart:g,onRunAction:v,onToggle:y})=>{let b=(0,M.useRef)(null),x=(0,M.useRef)(null),S=(0,M.useRef)(null),ee=(0,M.useRef)(null),[C,w]=(0,M.useState)(null),[E,D]=(0,M.useState)(``),[te,O]=(0,M.useState)({}),ne=!d&&i?a(r,e.id):{},re=e=>d?T(d.game,e):te[e]??ne[e]??!1,k=(e,t)=>{d?y(e,t):O(n=>({...n,[e]:t}))},A=!!(C&&d?.startedAt===C.startedAt),N=C?.kind===`restart`,ie=n(d,e.id,l),P=N?`Restart`:`Forfeit`;(0,M.useLayoutEffect)(()=>{if(p)return;let e=b.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),x.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[p]),(0,M.useLayoutEffect)(()=>{A&&S.current?.focus()},[A]),(0,M.useLayoutEffect)(()=>{E&&ee.current?.focus()},[E]);let I=()=>{A?(w(null),x.current.focus()):h()},ae=()=>{let e=v(C);if(w(null),e)D(e);else if(p){x.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,M.useRef)(null);(0,M.useEffect)(()=>{let e=L.current;if(!p||!A||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),x.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[p,A]);let oe=p?{ref:L}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),I()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&I()},ref:b,role:`dialog`};return(0,F.jsxs)(p?Ue:He,{...oe,children:[(0,F.jsxs)(q,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(We,{$formatId:e.id,ref:x,tabIndex:-1,children:o(t).title}),(0,F.jsxs)(z,{children:[e.cadenceLabel,` Sprint · `,e.label,!i&&` · from ${r}`]})]}),!p&&(0,F.jsx)(X,{"aria-label":`Close Sprint details`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(B,{children:t.objective.label})]}),(i||d)&&(0,F.jsx)(ze,{def:t,formatId:e.id,isOn:re,onToggle:k}),(s||i&&d)&&(0,F.jsxs)(Q,{children:[s&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[c?`✓ `:``,s]})]}),i&&d&&(0,F.jsxs)(z,{children:[`Resets in `,Pe(_(e.id,l)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(j,{$on:f,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":f,onClick:()=>m(!f)})]})}),d?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(H,{children:(0,F.jsxs)(`strong`,{children:[ie?`Paused · `:``,Je(d),`% · `,qe(d),` left`]})}),!i&&(0,F.jsx)(z,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),E&&(0,F.jsx)(K,{ref:ee,role:`status`,tabIndex:-1,children:E}),A?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,F.jsxs)(z,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(U,{children:[(0,F.jsx)(W,{ref:S,onClick:I,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(W,{onClick:ae,type:`button`,variant:N?`prestige`:`danger`,children:P})]})]}):(0,F.jsxs)(U,{children:[i&&(0,F.jsx)(G,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:d.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(G,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:d.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[u&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(H,{$won:u.lastOutcome===`won`,children:(0,F.jsx)(Ke,{result:u})})]}),i&&(0,F.jsxs)(Ge,{children:[(0,F.jsxs)(Ee,{children:[(0,F.jsxs)(z,{children:[`Resets in `,Pe(_(e.id,l)/1e3)]}),(0,F.jsx)(W,{"aria-label":`${u?`replay`:`start`} sprint ${e.id}`,onClick:()=>g(te),type:`button`,variant:`prestige`,children:u?`↻ Replay`:`Start`})]}),(0,F.jsxs)(z,{children:[`Your timer starts when you tap `,u?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,M.useState)(!1),c=(0,M.useId)(),l=(0,M.useId)(),u=(0,M.useRef)(null),d=(0,M.useRef)(null),f=(0,M.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,M.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,M.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,M.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,y=qe(t),b=o?(0,F.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,F.jsxs)(q,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(z,{children:e.label})]}),(0,F.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Me,{children:[(0,F.jsx)(B,{children:g.label}),(0,F.jsxs)(z,{children:[`Now `,v(_),` · `,y,` left`]})]}),(0,F.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>T(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,F.jsx)(Ne,{children:(0,F.jsx)(Oe,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,x={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:b,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(Y,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(J,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(D,{game:x})]})},Ze=(e,t,n)=>{let[r,i]=(0,M.useState)({});return(0,M.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-DZjKAOqo.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,M.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:e,actions:i,afterSprints:a,onPick:l,onRunViewChange:m})=>{let[v,y]=(0,M.useState)(()=>Date.now()),[x,T]=(0,M.useState)(null),E=Ze(g(`10m`,v),g(`1h`,v),g(`10h`,v)),[D,O]=(0,M.useState)(null);(0,M.useEffect)(()=>{let e=window.setInterval(()=>y(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let k=r(e,v),{streak:A,repair:j,run:N}=k,I=c(e,v,k),ae=e=>`${e} Checkpoint${e===1?``:`s`} received`,pe=C(e),_e=pe?t(e):[],R=e.daily.checkpoints??0,B=(t,n)=>{if(w[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(f)} Factory speed`;if(!pe)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??s(e,t);return`🎁 1 ${h[r-1]}`},V=x?e.daily.runs[x]:null,Te=S.find(e=>e.id===x);(0,M.useLayoutEffect)(()=>{m?.(!!V)},[m,V]);let U=(0,M.useRef)(null),G=e=>{l?.(e),U.current=e,T(e)},[K,q]=(0,M.useState)(ie),[J,Y]=(0,M.useState)(null),Ae=e=>{i.dailyStart(e),G(e)},je=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??g(t.id,Date.now());q(P(t.id,r)),O({format:t,period:r,def:n?.def}),l?.(t.id),U.current=t.id},Me=(t,n,r)=>{if(!n.wide){je(t);return}let i=e.daily.runs[t.id];q(P(t.id,i?.def.dateId??g(t.id,Date.now()))),n.show(r)},Ne=(0,M.useRef)({}),X=ne(),Z=(0,M.useRef)(D);Z.current=D,(0,M.useEffect)(()=>{if(!X)return;let e=Z.current?.format.id??U.current;U.current=null,e&&Ne.current[e]?.show(),O(null)},[X]);let Fe=(e,t)=>q(P(e,t)),Ie=()=>D&&Le(D,{close:()=>O(null)}),Le=(t,{close:n,inPanel:r=!1})=>{let{format:a,period:o}=t,s=e.daily.runs[a.id],c=s?.def.dateId===o?s:null,l=o===g(a.id,v)&&!c?.pauseLocked,u=e.daily.results[o]?.[a.id];return(0,F.jsx)(Ye,{inPanel:r,autoPause:p(e,a.id),current:l,def:c?.def??t.def??d(o,a.id),format:a,now:v,onAutoPause:e=>i.setTrialAutoPause(a.id,e),onClose:n,onRunAction:({kind:t,startedAt:r})=>!c||c.startedAt!==r?`This Sprint has already ended.`:t===`restart`&&!ee(e,a.id,Date.now())?(y(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?i.dailyRestart(a.id):(i.dailyForfeit(a.id),x===a.id&&T(null)),n(),null),onToggle:(e,t)=>i.dailyPlay(a.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=g(a.id,Date.now());t===o?(Object.keys(e).length?i.dailyStart(a.id,{period:o,automations:e}):i.dailyStart(a.id),G(a.id),n()):(y(Date.now()),r||O({format:a,period:t}))},period:o,result:u,reward:B(a.id,o),rewarded:!!e.daily.rewarded?.[`${o}|${a.id}`],run:c},`${a.id}|${o}`)};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,F.jsx)(Xe,{actions:i,format:Te,onBack:()=>T(null),onDetails:()=>je(Te),run:V}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(L,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${N}/10 unbroken Dailies`,children:[`🔥 `,A,A>0?` (+${he(A*b)} speed)`:``]}),(R>0||j)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,F.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:I.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${ae(n)}`:``}`;return(0,F.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),j&&(0,F.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(fe,{"aria-label":`repair ${j.dates.length} missed ${j.dates.length===1?`day`:`days`} for ${j.cost}`,title:R<j.cost?`Not enough Checkpoints`:void 0,disabled:R<j.cost,$pulse:R>=j.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,j.cost]})}),(0,F.jsx)(ye,{children:S.map(t=>{let r=e.daily.runs[t.id],i=g(t.id,v),a=e.daily.results[i]?.[t.id],s=!r&&!a&&B(t.id,i),c=r&&(r.pauseLocked||r.def.dateId!==i),l=n(r,t.id,v),u=l?`Resume`:`Continue`,d=r?Je(r):0,f=!!(r||a),p=r?o(r.def):E[t.id]?.period===i?E[t.id]:null;return(0,F.jsx)(re,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Ne.current[t.id]=e,(0,F.jsxs)(ve,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,F.jsxs)(be,{children:[(0,F.jsx)(xe,{$formatId:t.id,children:t.cadenceLabel}),(0,F.jsxs)(z,{children:[`· `,ge[t.id]]}),(0,F.jsxs)(Se,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(_(t.id,v)/1e3)]})]}),(0,F.jsx)(Ce,{children:p?.title??`${t.cadenceLabel} Sprint`}),(0,F.jsx)(we,{children:p?.hook??t.style}),(0,F.jsxs)(Ee,{children:[(r||a||s)&&(0,F.jsx)(H,{$won:a?.lastOutcome===`won`&&!r,children:r?(0,F.jsxs)(F.Fragment,{children:[c&&(0,F.jsxs)(z,{children:[`From `,r.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[l?`Paused · `:``,d,`% · `,qe(r),` left`]})]}):a?(0,F.jsx)(Ke,{result:a}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:s})]})}),!r&&!a&&!s&&(0,F.jsx)(H,{children:`Not started`}),(0,F.jsxs)(De,{children:[f?(0,F.jsx)(Oe,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>Me(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(W,{$pulse:K[t.id]!==i,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>Me(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!r&&a&&(0,F.jsx)(W,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):Ae(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),r&&(0,F.jsxs)(W,{"aria-label":`${u.toLowerCase()} sprint ${t.id}`,onClick:()=>G(t.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),r&&(0,F.jsx)(ke,{$formatId:t.id,$percent:d,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,F.jsx)(`span`,{})}),e.wide&&e.render((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Qe,{formatId:t.id,onOpened:Fe,period:r?.def.dateId??i}),Le({format:t,period:r?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),_e.length>0&&(0,F.jsx)(me,{"aria-label":`sprint rewards to claim`,children:_e.map(e=>(0,F.jsxs)(M.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,h[e.tier-1]]}),(0,F.jsx)(u,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>i.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(u,{"aria-label":`spend reward ${e.key}`,onClick:()=>i.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),a]}),Ie(),(0,F.jsx)(te,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{Ae(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=i.aside`
  margin-top: 0.85rem;
  padding-top: 0.7rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.5;

  & a {
    color: ${e=>e.theme.color.text};
    text-underline-offset: 0.15em;
  }
`,tt=(0,F.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/beta`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · Android planned.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,M.useState)(!1),[i,a]=(0,M.useState)(null),o=i??S.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,F.jsx)(O,{defaultId:o,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,F.jsxs)(E,{children:[(0,F.jsx)(y,{title:`Arena`}),(0,F.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:a,onRunViewChange:r})]})})};export{nt as default};