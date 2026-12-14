import{$ as e,$r as t,C as n,E as r,G as i,J as a,K as o,Lr as s,Mt as c,Q as l,W as u,X as d,Y as f,Z as p,at as m,b as h,fi as g,hr as _,it as v,nt as y,ot as ee,q as b,rr as x,rt as S,st as te,t as C,tt as w,v as T,vi as E,x as D,y as O,yi as k,zr as ne,zt as A}from"./index-C_p5OtTe.js";import{RootDiv as j}from"./ChallengesPage-CtVsTmN4.js";import{t as re}from"./Switch-H9FLD9cH.js";var M=k(E(),1),N=`tens_sprints_opened`,ie=()=>{try{let e=JSON.parse(localStorage.getItem(N)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},P=(e,t)=>{let n={...ie(),[e]:t};try{localStorage.setItem(N,JSON.stringify(n))}catch{}return n},F=A(),I=g.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,L=g.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,R=g.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ae={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},oe=g.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,se=g.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ce=g.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,le=g.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,ue=g.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,de=g(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,fe=g.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,pe=g(L).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,me=e=>`${Math.round(e*100)}%`,he={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},z={"10m":`good`,"1h":`info`,"10h":`violet`},B=(e,t)=>e.color[z[t]]??e.color.accent,ge=g(O)`
  border-left: 3px solid ${e=>B(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,_e=g.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ve=g.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,ye=g.span`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,V=g.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,be=g(V)`
  margin-inline-start: auto;
  white-space: nowrap;
`,H=g.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,xe=g(H).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Se=g(V).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,Ce=g.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,U=g.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,we=g.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,W=g.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,G=g.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Te=g(G)`
  margin-inline-start: auto;
`,K=g(c)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,q=g(c)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,Ee=g(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,De=g.div`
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
`,J=g.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,Y=g.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,X=g(c)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Oe=g.div`
  display: flex;
  flex-direction: column;
`,ke=g.section`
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
`,Ae=g.h2`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,je=g.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Me=g.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,Z=g(c)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Ne=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Ne(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=g.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=g.button`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=u.filter(t=>t.group===e.id);return(0,F.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(J,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(Ce,{children:i.map(e=>(0,F.jsx)(U,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${_(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=g.dialog`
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
`,Ue=g.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=g.h2`
  color: ${e=>B(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=g.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=g(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=g(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Ne(e.bestSeconds)}`]}),qe=e=>Ne(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(y(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:d,onClose:f,onStart:h,onRunAction:g,onToggle:_})=>{let y=(0,M.useRef)(null),b=(0,M.useRef)(null),x=(0,M.useRef)(null),te=(0,M.useRef)(null),[C,w]=(0,M.useState)(null),[T,E]=(0,M.useState)(``),[D,O]=(0,M.useState)({}),k=!c&&r?S(n,e.id):{},ne=e=>c?m(c.game,e):D[e]??k[e]??!1,A=(e,t)=>{c?_(e,t):O(n=>({...n,[e]:t}))},j=!!(C&&c?.startedAt===C.startedAt),N=C?.kind===`restart`,ie=ee(c,e.id,o),P=N?`Restart`:`Forfeit`;(0,M.useLayoutEffect)(()=>{if(u)return;let e=y.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,M.useLayoutEffect)(()=>{j&&x.current?.focus()},[j]),(0,M.useLayoutEffect)(()=>{T&&te.current?.focus()},[T]);let I=()=>{j?(w(null),b.current.focus()):f()},L=()=>{let e=g(C);if(w(null),e)E(e);else if(u){b.current?.focus();let e=R.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},R=(0,M.useRef)(null);(0,M.useEffect)(()=>{let e=R.current;if(!u||!j||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),b.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,j]);let ae=u?{ref:R}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),I()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&I()},ref:y,role:`dialog`};return(0,F.jsxs)(u?Ue:He,{...ae,children:[(0,F.jsxs)(Y,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(We,{$formatId:e.id,ref:b,tabIndex:-1,children:v(t).title}),(0,F.jsxs)(V,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,F.jsx)(Z,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(H,{children:t.objective.label})]}),(r||c)&&(0,F.jsx)(ze,{def:t,formatId:e.id,isOn:ne,onToggle:A}),(i||r&&c)&&(0,F.jsxs)(Q,{children:[i&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,F.jsxs)(V,{children:[`Resets in `,Pe(p(e.id,o)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(fe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(re,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>d(!l)})]})}),c?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(W,{children:(0,F.jsxs)(`strong`,{children:[ie?`Paused · `:``,Je(c),`% · `,qe(c),` left`]})}),!r&&(0,F.jsx)(V,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,F.jsx)(J,{ref:te,role:`status`,tabIndex:-1,children:T}),j?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,F.jsxs)(V,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(G,{children:[(0,F.jsx)(K,{ref:x,onClick:I,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(K,{onClick:L,type:`button`,variant:N?`prestige`:`danger`,children:P})]})]}):(0,F.jsxs)(G,{children:[r&&(0,F.jsx)(Ee,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(Ee,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(W,{$won:s.lastOutcome===`won`,children:(0,F.jsx)(Ke,{result:s})})]}),r&&(0,F.jsxs)(Ge,{children:[(0,F.jsxs)(we,{children:[(0,F.jsxs)(V,{children:[`Resets in `,Pe(p(e.id,o)/1e3)]}),(0,F.jsx)(K,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>h(D),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,F.jsxs)(V,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,M.useState)(!1),c=(0,M.useId)(),l=(0,M.useId)(),u=(0,M.useRef)(null),d=(0,M.useRef)(null),f=(0,M.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,M.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,M.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,M.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let h=(t,r)=>n.dailyPlay(e.id,t,r),g=Je(t),v=t.def.objective??{label:``,target:0},y=t.metrics?.[v.key]??0,ee=qe(t),b=o?(0,F.jsxs)(ke,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,F.jsxs)(Y,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(Ae,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(V,{children:e.label})]}),(0,F.jsx)(Z,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(je,{children:[(0,F.jsx)(H,{children:v.label}),(0,F.jsxs)(V,{children:[`Now `,_(y),` · `,ee,` left`]})]}),(0,F.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>m(t.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,F.jsx)(Me,{children:(0,F.jsx)(q,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,x={state:t.game,goal:{percent:g,label:`${g}% · ${v.label}`,timeLeft:ee,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:b,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(Oe,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(X,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(C,{game:x})]})},Ze=(e,t,n)=>{let[r,i]=(0,M.useState)({});return(0,M.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-6TrtV7Ti.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,M.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:r,actions:c,afterSprints:u,onPick:m,onRunViewChange:g})=>{let[_,y]=(0,M.useState)(()=>Date.now()),[S,C]=(0,M.useState)(null),E=Ze(e(`10m`,_),e(`1h`,_),e(`10h`,_)),[D,O]=(0,M.useState)(null);(0,M.useEffect)(()=>{let e=window.setInterval(()=>y(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let k=f(r,_),{streak:A,repair:j,run:re}=k,N=d(r,_,k),I=e=>`${e} Checkpoint${e===1?``:`s`} received`,L=x(r),fe=L?l(r):[],z=r.daily.checkpoints??0,B=(e,n)=>{if(o[e]===`monthlySpeed`)return r.daily.rewarded?.[`${n}|${e}`]===!0?`🎁 1 Checkpoint`:`🎁 +${me(t)} Factory speed`;if(!L)return null;let i=r.daily.rewardTiers?.[`${n}|${e}`]??w(r,e);return`🎁 1 ${s[i-1]}`},H=S?r.daily.runs[S]:null,Ce=i.find(e=>e.id===S);(0,M.useLayoutEffect)(()=>{g?.(!!H)},[g,H]);let U=(0,M.useRef)(null),G=e=>{m?.(e),U.current=e,C(e)},[Ee,J]=(0,M.useState)(ie),[Y,X]=(0,M.useState)(null),Oe=e=>{c.dailyStart(e),G(e)},ke=t=>{let n=r.daily.runs[t.id],i=n?.def.dateId??e(t.id,Date.now());J(P(t.id,i)),O({format:t,period:i,def:n?.def}),m?.(t.id),U.current=t.id},Ae=(t,n,i)=>{if(!n.wide){ke(t);return}let a=r.daily.runs[t.id];J(P(t.id,a?.def.dateId??e(t.id,Date.now()))),n.show(i)},je=(0,M.useRef)({}),Me=n(),Z=(0,M.useRef)(D);Z.current=D,(0,M.useEffect)(()=>{if(!Me)return;let e=Z.current?.format.id??U.current;U.current=null,e&&je.current[e]?.show(),O(null)},[Me]);let Ne=(e,t)=>J(P(e,t)),Fe=()=>D&&Ie(D,{close:()=>O(null)}),Ie=(t,{close:n,inPanel:i=!1})=>{let{format:o,period:s}=t,l=r.daily.runs[o.id],u=l?.def.dateId===s?l:null,d=s===e(o.id,_)&&!u?.pauseLocked,f=r.daily.results[s]?.[o.id];return(0,F.jsx)(Ye,{inPanel:i,autoPause:te(r,o.id),current:d,def:u?.def??t.def??a(s,o.id),format:o,now:_,onAutoPause:e=>c.setTrialAutoPause(o.id,e),onClose:n,onRunAction:({kind:e,startedAt:t})=>!u||u.startedAt!==t?`This Sprint has already ended.`:e===`restart`&&!b(r,o.id,Date.now())?(y(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?c.dailyRestart(o.id):(c.dailyForfeit(o.id),S===o.id&&C(null)),n(),null),onToggle:(e,t)=>c.dailyPlay(o.id,`automation`,{key:e,enabled:t}),onStart:t=>{let r=e(o.id,Date.now());r===s?(Object.keys(t).length?c.dailyStart(o.id,{period:s,automations:t}):c.dailyStart(o.id),G(o.id),n()):(y(Date.now()),i||O({format:o,period:r}))},period:s,result:f,reward:B(o.id,s),rewarded:!!r.daily.rewarded?.[`${s}|${o.id}`],run:u},`${o.id}|${s}`)};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[H?(0,F.jsx)(Xe,{actions:c,format:Ce,onBack:()=>C(null),onDetails:()=>ke(Ce),run:H}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(R,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${re}/10 unbroken Dailies`,children:[`🔥 `,A,A>0?` (+${me(A*ne)} speed)`:``]}),(z>0||j)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${z} ${z===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,z,z>0?` (+${me(z*.02)} speed)`:``]})]}),(0,F.jsx)(oe,{"aria-label":`Last 10 Daily Sprints`,children:N.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ae[t],o=`${e}: ${i}${n>0?` · ${I(n)}`:``}`;return(0,F.jsxs)(se,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(ce,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(le,{"aria-hidden":`true`,children:`📍`})]},e)})}),j&&(0,F.jsx)(ue,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(de,{"aria-label":`repair ${j.dates.length} missed ${j.dates.length===1?`day`:`days`} for ${j.cost}`,title:z<j.cost?`Not enough Checkpoints`:void 0,disabled:z<j.cost,$pulse:z>=j.cost,onClick:()=>c.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,j.cost]})}),(0,F.jsx)(_e,{children:i.map(t=>{let n=r.daily.runs[t.id],i=e(t.id,_),a=r.daily.results[i]?.[t.id],o=!n&&!a&&B(t.id,i),s=n&&(n.pauseLocked||n.def.dateId!==i),c=ee(n,t.id,_),l=c?`Resume`:`Continue`,u=n?Je(n):0,d=!!(n||a),f=n?v(n.def):E[t.id]?.period===i?E[t.id]:null;return(0,F.jsx)(h,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(je.current[t.id]=e,(0,F.jsxs)(ge,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,F.jsxs)(ve,{children:[(0,F.jsx)(ye,{$formatId:t.id,children:t.cadenceLabel}),(0,F.jsxs)(V,{children:[`· `,he[t.id]]}),(0,F.jsxs)(be,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(p(t.id,_)/1e3)]})]}),(0,F.jsx)(xe,{children:f?.title??`${t.cadenceLabel} Sprint`}),(0,F.jsx)(Se,{children:f?.hook??t.style}),(0,F.jsxs)(we,{children:[(n||a||o)&&(0,F.jsx)(W,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(V,{children:[`From `,n.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,qe(n),` left`]})]}):a?(0,F.jsx)(Ke,{result:a}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})]})}),!n&&!a&&!o&&(0,F.jsx)(W,{children:`Not started`}),(0,F.jsxs)(Te,{children:[d?(0,F.jsx)(q,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>Ae(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(K,{$pulse:Ee[t.id]!==i,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>Ae(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,F.jsx)(K,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?X(t):Oe(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,F.jsxs)(K,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>G(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,F.jsx)(De,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,F.jsx)(`span`,{})}),e.wide&&e.render((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Qe,{formatId:t.id,onOpened:Ne,period:n?.def.dateId??i}),Ie({format:t,period:n?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),fe.length>0&&(0,F.jsx)(pe,{"aria-label":`sprint rewards to claim`,children:fe.map(e=>(0,F.jsxs)(M.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,s[e.tier-1]]}),(0,F.jsx)(q,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>c.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(q,{"aria-label":`spend reward ${e.key}`,onClick:()=>c.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),u]}),Fe(),(0,F.jsx)(T,{confirmLabel:`Replay`,onCancel:()=>X(null),onConfirm:()=>{Oe(Y.id),X(null)},open:!!Y,title:Y?`Replay ${Y.cadenceLabel} Sprint?`:``,children:Y&&`Starts a new run lasting ${Y.label}.`})]})},et=g.aside`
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
`,tt=(0,F.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,a]=(0,M.useState)(!1),[o,s]=(0,M.useState)(null),c=o??i.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,F.jsx)(D,{defaultId:c,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,F.jsxs)(j,{children:[(0,F.jsx)(r,{title:`Arena`}),(0,F.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:s,onRunViewChange:a})]})})};export{nt as default};