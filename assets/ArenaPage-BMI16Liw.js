import{$ as e,Ar as t,C as n,Dt as r,E as i,G as a,H as o,J as s,K as c,Or as l,Pt as u,U as d,W as f,Wr as p,X as m,Y as h,Yn as g,Z as _,at as v,b as y,ci as b,et as x,it as ee,nt as te,or as S,q as C,rt as w,si as T,t as E,ti as D,tt as O,v as ne,x as k,y as A}from"./index-l1o7O9Ox.js";import{RootDiv as j}from"./ChallengesPage-D26x8nRt.js";import{t as M}from"./Switch-DJanLken.js";var N=b(T(),1),P=`tens_sprints_opened`,re=()=>{try{let e=JSON.parse(localStorage.getItem(P)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},F=(e,t)=>{let n={...re(),[e]:t};try{localStorage.setItem(P,JSON.stringify(n))}catch{}return n},I=u(),L=D.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ie=D.p`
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
`,pe=D(ie).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,me=e=>`${Math.round(e*100)}%`,he={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},ge={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[ge[t]]??e.color.accent,_e=D(A)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ve=D.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ye=D.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,be=D.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=D.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,xe=D(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=D.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Se=D(V).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Ce=D(B).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,H=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,we=D.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Te=D.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=D.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ee=D(W)`
  margin-inline-start: auto;
`,G=D(r)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,De=D(r)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,K=D(r)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,Oe=D.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>z(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,ke=D.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,q=D.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=D(r)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Y=D.div`
  display: flex;
  flex-direction: column;
`,Ae=D.section`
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
`,je=D.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=D.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=D.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=D(r)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=D.div`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=o.filter(t=>t.group===e.id);return(0,I.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,I.jsx)(ke,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,I.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,I.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,I.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,I.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,I.jsxs)(I.Fragment,{children:[i.length>0&&(0,I.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,I.jsx)($,{children:`Conditions`}),(0,I.jsx)(H,{children:i.map(e=>(0,I.jsx)(we,{$tone:e.tone,children:e.text},e.text))})]}),(0,I.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${S(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=D.dialog`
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
  color: ${e=>z(e.theme,e.$formatId)};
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
`,$=D(L).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=D(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(x(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:d,onClose:f,onStart:p,onRunAction:m,onToggle:g})=>{let _=(0,N.useRef)(null),v=(0,N.useRef)(null),y=(0,N.useRef)(null),b=(0,N.useRef)(null),[x,S]=(0,N.useState)(null),[C,T]=(0,N.useState)(``),[E,D]=(0,N.useState)({}),ne=!c&&r?O(n,e.id):{},k=e=>c?w(c.game,e):E[e]??ne[e]??!1,A=(e,t)=>{c?g(e,t):D(n=>({...n,[e]:t}))},j=!!(x&&c?.startedAt===x.startedAt),P=x?.kind===`restart`,re=ee(c,e.id,o),F=P?`Restart`:`Forfeit`;(0,N.useLayoutEffect)(()=>{if(u)return;let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,N.useLayoutEffect)(()=>{j&&y.current?.focus()},[j]),(0,N.useLayoutEffect)(()=>{C&&b.current?.focus()},[C]);let L=()=>{j?(S(null),v.current.focus()):f()},ie=()=>{let e=m(x);if(S(null),e)T(e);else if(u){v.current?.focus();let e=R.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},R=(0,N.useRef)(null);(0,N.useEffect)(()=>{let e=R.current;if(!u||!j||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),S(null),v.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,j]);let ae=u?{ref:R}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),L()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&L()},ref:_,role:`dialog`};return(0,I.jsxs)(u?Ue:He,{...ae,children:[(0,I.jsxs)(q,{children:[(0,I.jsxs)(`div`,{children:[(0,I.jsx)(We,{$formatId:e.id,ref:v,tabIndex:-1,children:te(t).title}),(0,I.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,I.jsx)(X,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`×`})]}),(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`Objective`}),(0,I.jsx)(V,{children:t.objective.label})]}),(r||c)&&(0,I.jsx)(ze,{def:t,formatId:e.id,isOn:k,onToggle:A}),(i||r&&c)&&(0,I.jsxs)(Q,{children:[i&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)($,{children:`Reward`}),(0,I.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,I.jsxs)(B,{children:[`Resets in `,Pe(h(e.id,o)/1e3)]})]}),(0,I.jsx)(Q,{children:(0,I.jsxs)(fe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,I.jsx)($,{children:`Auto-pause`}),(0,I.jsx)(M,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>d(!l)})]})}),c?(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`This run`}),(0,I.jsx)(U,{children:(0,I.jsxs)(`strong`,{children:[re?`Paused · `:``,Je(c),`% · `,qe(c),` left`]})}),!r&&(0,I.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),C&&(0,I.jsx)(ke,{ref:b,role:`status`,tabIndex:-1,children:C}),j?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`strong`,{children:[F,` this Sprint?`]}),(0,I.jsxs)(B,{children:[`This run’s progress is lost`,P?` and a fresh run starts.`:`.`]}),(0,I.jsxs)(W,{children:[(0,I.jsx)(G,{ref:y,onClick:L,type:`button`,variant:`neutral`,children:`Cancel`}),(0,I.jsx)(G,{onClick:ie,type:`button`,variant:P?`prestige`:`danger`,children:F})]})]}):(0,I.jsxs)(W,{children:[r&&(0,I.jsx)(K,{"aria-label":`restart sprint ${e.id}`,onClick:()=>S({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,I.jsx)(K,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>S({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,I.jsxs)(I.Fragment,{children:[s&&(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`Result`}),(0,I.jsx)(U,{$won:s.lastOutcome===`won`,children:(0,I.jsx)(Ke,{result:s})})]}),r&&(0,I.jsxs)(Ge,{children:[(0,I.jsxs)(Te,{children:[(0,I.jsxs)(B,{children:[`Resets in `,Pe(h(e.id,o)/1e3)]}),(0,I.jsx)(G,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>p(E),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,I.jsxs)(B,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,N.useState)(!1),c=(0,N.useId)(),l=(0,N.useId)(),u=(0,N.useRef)(null),d=(0,N.useRef)(null),f=(0,N.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,N.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,N.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,N.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,v=qe(t),y=o?(0,I.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,I.jsxs)(q,{children:[(0,I.jsxs)(`div`,{children:[(0,I.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,I.jsx)(B,{children:e.label})]}),(0,I.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,I.jsxs)(Me,{children:[(0,I.jsx)(V,{children:g.label}),(0,I.jsxs)(B,{children:[`Now `,S(_),` · `,v,` left`]})]}),(0,I.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>w(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,I.jsx)(Ne,{children:(0,I.jsx)(De,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,b={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:v,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:y,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,I.jsxs)(Y,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,I.jsx)(J,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,I.jsx)(E,{game:b})]})},Ze=(e,t,n)=>{let[r,i]=(0,N.useState)({});return(0,N.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-D86anmOE.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,N.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:i,actions:o,afterSprints:u,onPick:b,onRunViewChange:x})=>{let[S,w]=(0,N.useState)(()=>Date.now()),[T,E]=(0,N.useState)(null),D=Ze(_(`10m`,S),_(`1h`,S),_(`10h`,S)),[O,k]=(0,N.useState)(null);(0,N.useEffect)(()=>{let e=window.setInterval(()=>w(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let A=C(i,S),{streak:j,repair:M,run:P}=A,L=s(i,S,A),ie=e=>`${e} Checkpoint${e===1?``:`s`} received`,fe=g(i),ge=fe?m(i):[],z=i.daily.checkpoints??0,V=(t,n)=>{if(f[t]===`monthlySpeed`)return i.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${me(p)} Factory speed`;if(!fe)return null;let r=i.daily.rewardTiers?.[`${n}|${t}`]??e(i,t);return`🎁 1 ${l[r-1]}`},H=T?i.daily.runs[T]:null,we=d.find(e=>e.id===T);(0,N.useLayoutEffect)(()=>{x?.(!!H)},[x,H]);let W=(0,N.useRef)(null),K=e=>{b?.(e),W.current=e,E(e)},[ke,q]=(0,N.useState)(re),[J,Y]=(0,N.useState)(null),Ae=e=>{o.dailyStart(e),K(e)},je=e=>{let t=i.daily.runs[e.id],n=t?.def.dateId??_(e.id,Date.now());q(F(e.id,n)),k({format:e,period:n,def:t?.def}),b?.(e.id),W.current=e.id},Me=(e,t,n)=>{if(!t.wide){je(e);return}let r=i.daily.runs[e.id];q(F(e.id,r?.def.dateId??_(e.id,Date.now()))),t.show(n)},Ne=(0,N.useRef)({}),X=n(),Z=(0,N.useRef)(O);Z.current=O,(0,N.useEffect)(()=>{if(!X)return;let e=Z.current?.format.id??W.current;W.current=null,e&&Ne.current[e]?.show(),k(null)},[X]);let Fe=(e,t)=>q(F(e,t)),Ie=()=>O&&Le(O,{close:()=>k(null)}),Le=(e,{close:t,inPanel:n=!1})=>{let{format:r,period:s}=e,l=i.daily.runs[r.id],u=l?.def.dateId===s?l:null,d=s===_(r.id,S)&&!u?.pauseLocked,f=i.daily.results[s]?.[r.id];return(0,I.jsx)(Ye,{inPanel:n,autoPause:v(i,r.id),current:d,def:u?.def??e.def??c(s,r.id),format:r,now:S,onAutoPause:e=>o.setTrialAutoPause(r.id,e),onClose:t,onRunAction:({kind:e,startedAt:n})=>!u||u.startedAt!==n?`This Sprint has already ended.`:e===`restart`&&!a(i,r.id,Date.now())?(w(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?o.dailyRestart(r.id):(o.dailyForfeit(r.id),T===r.id&&E(null)),t(),null),onToggle:(e,t)=>o.dailyPlay(r.id,`automation`,{key:e,enabled:t}),onStart:e=>{let i=_(r.id,Date.now());i===s?(Object.keys(e).length?o.dailyStart(r.id,{period:s,automations:e}):o.dailyStart(r.id),K(r.id),t()):(w(Date.now()),n||k({format:r,period:i}))},period:s,result:f,reward:V(r.id,s),rewarded:!!i.daily.rewarded?.[`${s}|${r.id}`],run:u},`${r.id}|${s}`)};return(0,I.jsxs)(`div`,{"aria-label":`sprints page`,children:[H?(0,I.jsx)(Xe,{actions:o,format:we,onBack:()=>E(null),onDetails:()=>je(we),run:H}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(R,{children:[(0,I.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${P}/10 unbroken Dailies`,children:[`🔥 `,j,j>0?` (+${me(j*t)} speed)`:``]}),(z>0||M)&&(0,I.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${z} ${z===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,z,z>0?` (+${me(z*.02)} speed)`:``]})]}),(0,I.jsx)(oe,{"aria-label":`Last 10 Daily Sprints`,children:L.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ae[t],o=`${e}: ${i}${n>0?` · ${ie(n)}`:``}`;return(0,I.jsxs)(se,{$tone:a,"aria-label":o,title:o,children:[(0,I.jsx)(ce,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,I.jsx)(le,{"aria-hidden":`true`,children:`📍`})]},e)})}),M&&(0,I.jsx)(ue,{"aria-label":`sprint checkpoints`,children:(0,I.jsxs)(de,{"aria-label":`repair ${M.dates.length} missed ${M.dates.length===1?`day`:`days`} for ${M.cost}`,title:z<M.cost?`Not enough Checkpoints`:void 0,disabled:z<M.cost,$pulse:z>=M.cost,onClick:()=>o.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,M.cost]})}),(0,I.jsx)(ve,{children:d.map(e=>{let t=i.daily.runs[e.id],n=_(e.id,S),r=i.daily.results[n]?.[e.id],a=!t&&!r&&V(e.id,n),o=t&&(t.pauseLocked||t.def.dateId!==n),s=ee(t,e.id,S),c=s?`Resume`:`Continue`,l=t?Je(t):0,u=!!(t||r),d=t?te(t.def):D[e.id]?.period===n?D[e.id]:null;return(0,I.jsx)(y,{id:e.id,title:`${e.cadenceLabel} Sprint`,children:i=>(Ne.current[e.id]=i,(0,I.jsxs)(_e,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,I.jsxs)(ye,{children:[(0,I.jsx)(be,{$formatId:e.id,children:e.cadenceLabel}),(0,I.jsxs)(B,{children:[`· `,he[e.id]]}),(0,I.jsxs)(xe,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,Pe(h(e.id,S)/1e3)]})]}),(0,I.jsx)(Se,{children:d?.title??`${e.cadenceLabel} Sprint`}),(0,I.jsx)(Ce,{children:d?.hook??e.style}),(0,I.jsxs)(Te,{children:[(t||r||a)&&(0,I.jsx)(U,{$won:r?.lastOutcome===`won`&&!t,children:t?(0,I.jsxs)(I.Fragment,{children:[o&&(0,I.jsxs)(B,{children:[`From `,t.def.dateId,` · `]}),(0,I.jsxs)(`strong`,{children:[s?`Paused · `:``,l,`% · `,qe(t),` left`]})]}):r?(0,I.jsx)(Ke,{result:r}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`strong`,{children:`Not started`}),(0,I.jsx)(`br`,{}),(0,I.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:a})]})}),!t&&!r&&!a&&(0,I.jsx)(U,{children:`Not started`}),(0,I.jsxs)(Ee,{children:[u?(0,I.jsx)(De,{"aria-controls":i.controls,"aria-expanded":i.wide?i.open:void 0,"aria-label":`sprint ${e.id} details`,onClick:t=>Me(e,i,t),type:`button`,variant:`plain`,children:`Details`}):(0,I.jsx)(G,{$pulse:ke[e.id]!==n,"aria-controls":i.controls,"aria-expanded":i.wide?i.open:void 0,"aria-label":`open sprint ${e.id}`,onClick:t=>Me(e,i,t),type:`button`,variant:`prestige`,children:`Open`}),!t&&r&&(0,I.jsx)(G,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?Y(e):Ae(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,I.jsxs)(G,{"aria-label":`${c.toLowerCase()} sprint ${e.id}`,onClick:()=>K(e.id),type:`button`,variant:`primary`,children:[`▶ `,c]})]})]}),t&&(0,I.jsx)(Oe,{$formatId:e.id,$percent:l,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":l,role:`progressbar`,children:(0,I.jsx)(`span`,{})}),i.wide&&i.render((0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Qe,{formatId:e.id,onOpened:Fe,period:t?.def.dateId??n}),Le({format:e,period:t?.def.dateId??n},{close:()=>{},inPanel:!0})]}))]}))},e.id)})}),ge.length>0&&(0,I.jsx)(pe,{"aria-label":`sprint rewards to claim`,children:ge.map(e=>(0,I.jsxs)(N.Fragment,{children:[(0,I.jsxs)(`span`,{children:[`🎁 1 `,l[e.tier-1]]}),(0,I.jsx)(r,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>o.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,I.jsx)(r,{"aria-label":`spend reward ${e.key}`,onClick:()=>o.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),u]}),Ie(),(0,I.jsx)(ne,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{Ae(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=D.aside`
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
`,tt=(0,I.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,I.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,I.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,N.useState)(!1),[a,o]=(0,N.useState)(null),s=a??d.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,I.jsx)(k,{defaultId:s,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,I.jsxs)(j,{children:[(0,I.jsx)(i,{title:`Arena`}),(0,I.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:o,onRunViewChange:r})]})})};export{nt as default};