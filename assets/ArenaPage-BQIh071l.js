import{$ as e,Ar as t,C as n,Dt as r,E as i,G as a,H as o,J as s,K as c,Or as l,Pt as u,U as d,W as f,Wr as p,X as m,Y as h,Yn as g,Z as _,at as v,b as y,ci as b,et as x,it as ee,nt as te,or as S,q as C,rt as w,si as T,t as E,ti as D,tt as O,v as ne,x as k,y as A}from"./index-BhvnvNQw.js";import{RootDiv as j}from"./ChallengesPage-COW7II2a.js";import{t as re}from"./Switch-DfJcQ3VH.js";var M=b(T(),1),N=`tens_sprints_opened`,ie=()=>{try{let e=JSON.parse(localStorage.getItem(N)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},P=(e,t)=>{let n={...ie(),[e]:t};try{localStorage.setItem(N,JSON.stringify(n))}catch{}return n},F=u(),I=D.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,L=D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,R=D.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ae={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},oe=D.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,se=D.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ce=D.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,le=D.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,ue=D.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,de=D(r)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,fe=D.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,pe=D(L).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,me=e=>`${Math.round(e*100)}%`,he={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},z={"10m":`good`,"1h":`info`,"10h":`violet`},B=(e,t)=>e.color[z[t]]??e.color.accent,ge=D(A)`
  border-left: 3px solid ${e=>B(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,_e=D.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ve=D.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,ye=D.span`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,V=D.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,be=D(V)`
  margin-inline-start: auto;
  white-space: nowrap;
`,H=D.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,xe=D(H).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Se=D(V).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,Ce=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,U=D.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,we=D.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,W=D.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,G=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Te=D(G)`
  margin-inline-start: auto;
`,K=D(r)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,q=D(r)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,Ee=D(r)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,De=D.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>B(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,J=D.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,Y=D.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,X=D(r)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Oe=D.div`
  display: flex;
  flex-direction: column;
`,ke=D.section`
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
`,Ae=D.h2`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,je=D.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Me=D.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,Z=D(r)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Ne=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Ne(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=D.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=D.button`
  background: ${e=>e.$on?`color-mix(in srgb, ${e.theme.color.good} 18%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.good:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-width: 0;
  min-height: 2.75rem;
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=o.filter(t=>t.group===e.id);return(0,F.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(J,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(Ce,{children:i.map(e=>(0,F.jsx)(U,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${S(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=D.dialog`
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
`,Ue=D.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=D.h2`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=D.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=D(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=D(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Ne(e.bestSeconds)}`]}),qe=e=>Ne(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(x(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:d,onClose:f,onStart:p,onRunAction:m,onToggle:g})=>{let _=(0,M.useRef)(null),v=(0,M.useRef)(null),y=(0,M.useRef)(null),b=(0,M.useRef)(null),[x,S]=(0,M.useState)(null),[C,T]=(0,M.useState)(``),[E,D]=(0,M.useState)({}),ne=!c&&r?O(n,e.id):{},k=e=>c?w(c.game,e):E[e]??ne[e]??!1,A=(e,t)=>{c?g(e,t):D(n=>({...n,[e]:t}))},j=!!(x&&c?.startedAt===x.startedAt),N=x?.kind===`restart`,ie=ee(c,e.id,o),P=N?`Restart`:`Forfeit`;(0,M.useLayoutEffect)(()=>{if(u)return;let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,M.useLayoutEffect)(()=>{j&&y.current?.focus()},[j]),(0,M.useLayoutEffect)(()=>{C&&b.current?.focus()},[C]);let I=()=>{j?(S(null),v.current.focus()):f()},L=()=>{let e=m(x);if(S(null),e)T(e);else if(u){v.current?.focus();let e=R.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},R=(0,M.useRef)(null);(0,M.useEffect)(()=>{let e=R.current;if(!u||!j||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),S(null),v.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,j]);let ae=u?{ref:R}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),I()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&I()},ref:_,role:`dialog`};return(0,F.jsxs)(u?Ue:He,{...ae,children:[(0,F.jsxs)(Y,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(We,{$formatId:e.id,ref:v,tabIndex:-1,children:te(t).title}),(0,F.jsxs)(V,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,F.jsx)(Z,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(H,{children:t.objective.label})]}),(r||c)&&(0,F.jsx)(ze,{def:t,formatId:e.id,isOn:k,onToggle:A}),(i||r&&c)&&(0,F.jsxs)(Q,{children:[i&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,F.jsxs)(V,{children:[`Resets in `,Pe(h(e.id,o)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(fe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(re,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>d(!l)})]})}),c?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(W,{children:(0,F.jsxs)(`strong`,{children:[ie?`Paused · `:``,Je(c),`% · `,qe(c),` left`]})}),!r&&(0,F.jsx)(V,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),C&&(0,F.jsx)(J,{ref:b,role:`status`,tabIndex:-1,children:C}),j?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,F.jsxs)(V,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(G,{children:[(0,F.jsx)(K,{ref:y,onClick:I,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(K,{onClick:L,type:`button`,variant:N?`prestige`:`danger`,children:P})]})]}):(0,F.jsxs)(G,{children:[r&&(0,F.jsx)(Ee,{"aria-label":`restart sprint ${e.id}`,onClick:()=>S({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(Ee,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>S({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(W,{$won:s.lastOutcome===`won`,children:(0,F.jsx)(Ke,{result:s})})]}),r&&(0,F.jsxs)(Ge,{children:[(0,F.jsxs)(we,{children:[(0,F.jsxs)(V,{children:[`Resets in `,Pe(h(e.id,o)/1e3)]}),(0,F.jsx)(K,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>p(E),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,F.jsxs)(V,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,M.useState)(!1),c=(0,M.useId)(),l=(0,M.useId)(),u=(0,M.useRef)(null),d=(0,M.useRef)(null),f=(0,M.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,M.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,M.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,M.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,v=qe(t),y=o?(0,F.jsxs)(ke,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,F.jsxs)(Y,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(Ae,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(V,{children:e.label})]}),(0,F.jsx)(Z,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(je,{children:[(0,F.jsx)(H,{children:g.label}),(0,F.jsxs)(V,{children:[`Now `,S(_),` · `,v,` left`]})]}),(0,F.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>w(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,F.jsx)(Me,{children:(0,F.jsx)(q,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,b={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:v,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:y,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(Oe,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(X,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(E,{game:b})]})},Ze=(e,t,n)=>{let[r,i]=(0,M.useState)({});return(0,M.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-D86anmOE.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,M.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:r,actions:i,afterSprints:o,onPick:u,onRunViewChange:b})=>{let[x,S]=(0,M.useState)(()=>Date.now()),[w,T]=(0,M.useState)(null),E=Ze(_(`10m`,x),_(`1h`,x),_(`10h`,x)),[D,O]=(0,M.useState)(null);(0,M.useEffect)(()=>{let e=window.setInterval(()=>S(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let k=C(r,x),{streak:A,repair:j,run:re}=k,N=s(r,x,k),I=e=>`${e} Checkpoint${e===1?``:`s`} received`,L=g(r),fe=L?m(r):[],z=r.daily.checkpoints??0,B=(t,n)=>{if(f[t]===`monthlySpeed`)return r.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${me(p)} Factory speed`;if(!L)return null;let i=r.daily.rewardTiers?.[`${n}|${t}`]??e(r,t);return`🎁 1 ${l[i-1]}`},H=w?r.daily.runs[w]:null,Ce=d.find(e=>e.id===w);(0,M.useLayoutEffect)(()=>{b?.(!!H)},[b,H]);let U=(0,M.useRef)(null),G=e=>{u?.(e),U.current=e,T(e)},[Ee,J]=(0,M.useState)(ie),[Y,X]=(0,M.useState)(null),Oe=e=>{i.dailyStart(e),G(e)},ke=e=>{let t=r.daily.runs[e.id],n=t?.def.dateId??_(e.id,Date.now());J(P(e.id,n)),O({format:e,period:n,def:t?.def}),u?.(e.id),U.current=e.id},Ae=(e,t,n)=>{if(!t.wide){ke(e);return}let i=r.daily.runs[e.id];J(P(e.id,i?.def.dateId??_(e.id,Date.now()))),t.show(n)},je=(0,M.useRef)({}),Me=n(),Z=(0,M.useRef)(D);Z.current=D,(0,M.useEffect)(()=>{if(!Me)return;let e=Z.current?.format.id??U.current;U.current=null,e&&je.current[e]?.show(),O(null)},[Me]);let Ne=(e,t)=>J(P(e,t)),Fe=()=>D&&Ie(D,{close:()=>O(null)}),Ie=(e,{close:t,inPanel:n=!1})=>{let{format:o,period:s}=e,l=r.daily.runs[o.id],u=l?.def.dateId===s?l:null,d=s===_(o.id,x)&&!u?.pauseLocked,f=r.daily.results[s]?.[o.id];return(0,F.jsx)(Ye,{inPanel:n,autoPause:v(r,o.id),current:d,def:u?.def??e.def??c(s,o.id),format:o,now:x,onAutoPause:e=>i.setTrialAutoPause(o.id,e),onClose:t,onRunAction:({kind:e,startedAt:n})=>!u||u.startedAt!==n?`This Sprint has already ended.`:e===`restart`&&!a(r,o.id,Date.now())?(S(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?i.dailyRestart(o.id):(i.dailyForfeit(o.id),w===o.id&&T(null)),t(),null),onToggle:(e,t)=>i.dailyPlay(o.id,`automation`,{key:e,enabled:t}),onStart:e=>{let r=_(o.id,Date.now());r===s?(Object.keys(e).length?i.dailyStart(o.id,{period:s,automations:e}):i.dailyStart(o.id),G(o.id),t()):(S(Date.now()),n||O({format:o,period:r}))},period:s,result:f,reward:B(o.id,s),rewarded:!!r.daily.rewarded?.[`${s}|${o.id}`],run:u},`${o.id}|${s}`)};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[H?(0,F.jsx)(Xe,{actions:i,format:Ce,onBack:()=>T(null),onDetails:()=>ke(Ce),run:H}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(R,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${re}/10 unbroken Dailies`,children:[`🔥 `,A,A>0?` (+${me(A*t)} speed)`:``]}),(z>0||j)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${z} ${z===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,z,z>0?` (+${me(z*.02)} speed)`:``]})]}),(0,F.jsx)(oe,{"aria-label":`Last 10 Daily Sprints`,children:N.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ae[t],o=`${e}: ${i}${n>0?` · ${I(n)}`:``}`;return(0,F.jsxs)(se,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(ce,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(le,{"aria-hidden":`true`,children:`📍`})]},e)})}),j&&(0,F.jsx)(ue,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(de,{"aria-label":`repair ${j.dates.length} missed ${j.dates.length===1?`day`:`days`} for ${j.cost}`,title:z<j.cost?`Not enough Checkpoints`:void 0,disabled:z<j.cost,$pulse:z>=j.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,j.cost]})}),(0,F.jsx)(_e,{children:d.map(e=>{let t=r.daily.runs[e.id],n=_(e.id,x),i=r.daily.results[n]?.[e.id],a=!t&&!i&&B(e.id,n),o=t&&(t.pauseLocked||t.def.dateId!==n),s=ee(t,e.id,x),c=s?`Resume`:`Continue`,l=t?Je(t):0,u=!!(t||i),d=t?te(t.def):E[e.id]?.period===n?E[e.id]:null;return(0,F.jsx)(y,{id:e.id,title:`${e.cadenceLabel} Sprint`,children:r=>(je.current[e.id]=r,(0,F.jsxs)(ge,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,F.jsxs)(ve,{children:[(0,F.jsx)(ye,{$formatId:e.id,children:e.cadenceLabel}),(0,F.jsxs)(V,{children:[`· `,he[e.id]]}),(0,F.jsxs)(be,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,Pe(h(e.id,x)/1e3)]})]}),(0,F.jsx)(xe,{children:d?.title??`${e.cadenceLabel} Sprint`}),(0,F.jsx)(Se,{children:d?.hook??e.style}),(0,F.jsxs)(we,{children:[(t||i||a)&&(0,F.jsx)(W,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,F.jsxs)(F.Fragment,{children:[o&&(0,F.jsxs)(V,{children:[`From `,t.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[s?`Paused · `:``,l,`% · `,qe(t),` left`]})]}):i?(0,F.jsx)(Ke,{result:i}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:a})]})}),!t&&!i&&!a&&(0,F.jsx)(W,{children:`Not started`}),(0,F.jsxs)(Te,{children:[u?(0,F.jsx)(q,{"aria-controls":r.controls,"aria-expanded":r.wide?r.open:void 0,"aria-label":`sprint ${e.id} details`,onClick:t=>Ae(e,r,t),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(K,{$pulse:Ee[e.id]!==n,"aria-controls":r.controls,"aria-expanded":r.wide?r.open:void 0,"aria-label":`open sprint ${e.id}`,onClick:t=>Ae(e,r,t),type:`button`,variant:`prestige`,children:`Open`}),!t&&i&&(0,F.jsx)(K,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?X(e):Oe(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,F.jsxs)(K,{"aria-label":`${c.toLowerCase()} sprint ${e.id}`,onClick:()=>G(e.id),type:`button`,variant:`primary`,children:[`▶ `,c]})]})]}),t&&(0,F.jsx)(De,{$formatId:e.id,$percent:l,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":l,role:`progressbar`,children:(0,F.jsx)(`span`,{})}),r.wide&&r.render((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Qe,{formatId:e.id,onOpened:Ne,period:t?.def.dateId??n}),Ie({format:e,period:t?.def.dateId??n},{close:()=>{},inPanel:!0})]}))]}))},e.id)})}),fe.length>0&&(0,F.jsx)(pe,{"aria-label":`sprint rewards to claim`,children:fe.map(e=>(0,F.jsxs)(M.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,l[e.tier-1]]}),(0,F.jsx)(q,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>i.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(q,{"aria-label":`spend reward ${e.key}`,onClick:()=>i.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),o]}),Fe(),(0,F.jsx)(ne,{confirmLabel:`Replay`,onCancel:()=>X(null),onConfirm:()=>{Oe(Y.id),X(null)},open:!!Y,title:Y?`Replay ${Y.cadenceLabel} Sprint?`:``,children:Y&&`Starts a new run lasting ${Y.label}.`})]})},et=D.aside`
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
`,tt=(0,F.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,M.useState)(!1),[a,o]=(0,M.useState)(null),s=a??d.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,F.jsx)(k,{defaultId:s,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,F.jsxs)(j,{children:[(0,F.jsx)(i,{title:`Arena`}),(0,F.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:o,onRunViewChange:r})]})})};export{nt as default};