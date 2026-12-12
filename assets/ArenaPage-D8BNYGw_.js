import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{Cs as t,Ks as n,Li as r,Xo as i,fc as a,g as o,n as s,s as c,xs as l}from"./PageHeader-yQY6gMhl.js";import{RootDiv as u}from"./ChallengesPage-C-3rRE35.js";import{A as d,B as f,F as p,G as m,H as h,I as g,K as _,L as ee,M as v,N as y,P as b,R as x,U as te,V as S,W as C,b as w,j as T,k as E,t as D}from"./index-BOlCkxfz.js";import{n as O,o as ne,t as re}from"./SidePanel-BfMfXAaU.js";import{t as k}from"./react-DlmbjZJV.js";import{t as A}from"./StatCard-Ch4c3f7O.js";import{t as j}from"./Switch--VDMfdhw.js";var M=e(k(),1),N=`tens_sprints_opened`,ie=()=>{try{let e=JSON.parse(localStorage.getItem(N)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},P=(e,t)=>{let n={...ie(),[e]:t};try{localStorage.setItem(N,JSON.stringify(n))}catch{}return n},F=o(),I=a.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ae=a.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,L=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,oe={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},se=a.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ce=a.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,le=a.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ue=a.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,de=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,fe=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,pe=a.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=a(ae).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},_e={"10m":`good`,"1h":`info`,"10h":`violet`},R=(e,t)=>e.color[_e[t]]??e.color.accent,ve=a(A)`
  border-left: 3px solid ${e=>R(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ye=a.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,be=a.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,xe=a.span`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,z=a.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Se=a(z)`
  margin-inline-start: auto;
  white-space: nowrap;
`,B=a.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Ce=a(B).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,we=a(z).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,V=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,Te=a.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Ee=a.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,H=a.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,U=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,De=a(U)`
  margin-inline-start: auto;
`,W=a(c)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Oe=a(c)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,G=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,ke=a.div`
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
`,Ae=a.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,K=a.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,q=a(c)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,J=a.div`
  display: flex;
  flex-direction: column;
`,Y=a.section`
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
`,je=a.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=a.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=a.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=a(c)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=a.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=a.button`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=E.filter(t=>t.group===e.id);return(0,F.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(Ae,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(V,{children:i.map(e=>(0,F.jsx)(Te,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${i(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=a.dialog`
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
`,Ue=a.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=a.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=a.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=a(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=a(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(S(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:d,onClose:f,onStart:p,onRunAction:_,onToggle:ee})=>{let v=(0,M.useRef)(null),y=(0,M.useRef)(null),b=(0,M.useRef)(null),x=(0,M.useRef)(null),[S,w]=(0,M.useState)(null),[T,E]=(0,M.useState)(``),[D,O]=(0,M.useState)({}),ne=!c&&r?h(n,e.id):{},re=e=>c?C(c.game,e):D[e]??ne[e]??!1,k=(e,t)=>{c?ee(e,t):O(n=>({...n,[e]:t}))},A=!!(S&&c?.startedAt===S.startedAt),N=S?.kind===`restart`,ie=m(c,e.id,o),P=N?`Restart`:`Forfeit`;(0,M.useLayoutEffect)(()=>{if(u)return;let e=v.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),y.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,M.useLayoutEffect)(()=>{A&&b.current?.focus()},[A]),(0,M.useLayoutEffect)(()=>{T&&x.current?.focus()},[T]);let I=()=>{A?(w(null),y.current.focus()):f()},ae=()=>{let e=_(S);if(w(null),e)E(e);else if(u){y.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,M.useRef)(null);(0,M.useEffect)(()=>{let e=L.current;if(!u||!A||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),y.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,A]);let oe=u?{ref:L}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),I()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&I()},ref:v,role:`dialog`};return(0,F.jsxs)(u?Ue:He,{...oe,children:[(0,F.jsxs)(K,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(We,{$formatId:e.id,ref:y,tabIndex:-1,children:te(t).title}),(0,F.jsxs)(z,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,F.jsx)(X,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(B,{children:t.objective.label})]}),(r||c)&&(0,F.jsx)(ze,{def:t,formatId:e.id,isOn:re,onToggle:k}),(i||r&&c)&&(0,F.jsxs)(Q,{children:[i&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,F.jsxs)(z,{children:[`Resets in `,Pe(g(e.id,o)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(j,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>d(!l)})]})}),c?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(H,{children:(0,F.jsxs)(`strong`,{children:[ie?`Paused · `:``,Je(c),`% · `,qe(c),` left`]})}),!r&&(0,F.jsx)(z,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,F.jsx)(Ae,{ref:x,role:`status`,tabIndex:-1,children:T}),A?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,F.jsxs)(z,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(U,{children:[(0,F.jsx)(W,{ref:b,onClick:I,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(W,{onClick:ae,type:`button`,variant:N?`prestige`:`danger`,children:P})]})]}):(0,F.jsxs)(U,{children:[r&&(0,F.jsx)(G,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(G,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(H,{$won:s.lastOutcome===`won`,children:(0,F.jsx)(Ke,{result:s})})]}),r&&(0,F.jsxs)(Ge,{children:[(0,F.jsxs)(Ee,{children:[(0,F.jsxs)(z,{children:[`Resets in `,Pe(g(e.id,o)/1e3)]}),(0,F.jsx)(W,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>p(D),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,F.jsxs)(z,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:a})=>{let{setTrialViewing:o}=n,[s,c]=(0,M.useState)(!1),l=(0,M.useId)(),u=(0,M.useId)(),d=(0,M.useRef)(null),f=(0,M.useRef)(null),p=(0,M.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,M.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,M.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,M.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let h=(t,r)=>n.dailyPlay(e.id,t,r),g=Je(t),_=t.def.objective??{label:``,target:0},ee=t.metrics?.[_.key]??0,v=qe(t),y=s?(0,F.jsxs)(Y,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,F.jsxs)(K,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(je,{$formatId:e.id,id:u,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(z,{children:e.label})]}),(0,F.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Me,{children:[(0,F.jsx)(B,{children:_.label}),(0,F.jsxs)(z,{children:[`Now `,i(ee),` · `,v,` left`]})]}),(0,F.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>C(t.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,F.jsx)(Ne,{children:(0,F.jsx)(Oe,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,b={state:t.game,goal:{percent:g,label:`${g}% · ${_.label}`,timeLeft:v,ariaLabel:`progress toward the sprint objective: ${_.label}`,panel:y,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(J,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(q,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(D,{game:b})]})},Ze=(e,t,n)=>{let[r,i]=(0,M.useState)({});return(0,M.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-CFTD-JjO.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,M.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:e,actions:i,afterSprints:a,onPick:o,onRunViewChange:s})=>{let[u,h]=(0,M.useState)(()=>Date.now()),[S,C]=(0,M.useState)(null),E=Ze(x(`10m`,u),x(`1h`,u),x(`10h`,u)),[D,O]=(0,M.useState)(null);(0,M.useEffect)(()=>{let e=window.setInterval(()=>h(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let k=b(e,u),{streak:A,repair:j,run:N}=k,I=p(e,u,k),ae=e=>`${e} Checkpoint${e===1?``:`s`} received`,pe=r(e),_e=pe?ee(e):[],R=e.daily.checkpoints??0,B=(t,r)=>{if(T[t]===`monthlySpeed`)return e.daily.rewarded?.[`${r}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(n)} Factory speed`;if(!pe)return null;let i=e.daily.rewardTiers?.[`${r}|${t}`]??f(e,t);return`🎁 1 ${l[i-1]}`},V=S?e.daily.runs[S]:null,Te=d.find(e=>e.id===S);(0,M.useLayoutEffect)(()=>{s?.(!!V)},[s,V]);let U=(0,M.useRef)(null),G=e=>{o?.(e),U.current=e,C(e)},[Ae,K]=(0,M.useState)(ie),[q,J]=(0,M.useState)(null),Y=e=>{i.dailyStart(e),G(e)},je=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??x(t.id,Date.now());K(P(t.id,r)),O({format:t,period:r,def:n?.def}),o?.(t.id),U.current=t.id},Me=(t,n,r)=>{if(!n.wide){je(t);return}let i=e.daily.runs[t.id];K(P(t.id,i?.def.dateId??x(t.id,Date.now()))),n.show(r)},Ne=(0,M.useRef)({}),X=ne(),Z=(0,M.useRef)(D);Z.current=D,(0,M.useEffect)(()=>{if(!X)return;let e=Z.current?.format.id??U.current;U.current=null,e&&Ne.current[e]?.show(),O(null)},[X]);let Fe=(e,t)=>K(P(e,t)),Ie=()=>D&&Le(D,{close:()=>O(null)}),Le=(t,{close:n,inPanel:r=!1})=>{let{format:a,period:o}=t,s=e.daily.runs[a.id],c=s?.def.dateId===o?s:null,l=o===x(a.id,u)&&!c?.pauseLocked,d=e.daily.results[o]?.[a.id];return(0,F.jsx)(Ye,{inPanel:r,autoPause:_(e,a.id),current:l,def:c?.def??t.def??y(o,a.id),format:a,now:u,onAutoPause:e=>i.setTrialAutoPause(a.id,e),onClose:n,onRunAction:({kind:t,startedAt:r})=>!c||c.startedAt!==r?`This Sprint has already ended.`:t===`restart`&&!v(e,a.id,Date.now())?(h(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?i.dailyRestart(a.id):(i.dailyForfeit(a.id),S===a.id&&C(null)),n(),null),onToggle:(e,t)=>i.dailyPlay(a.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=x(a.id,Date.now());t===o?(Object.keys(e).length?i.dailyStart(a.id,{period:o,automations:e}):i.dailyStart(a.id),G(a.id),n()):(h(Date.now()),r||O({format:a,period:t}))},period:o,result:d,reward:B(a.id,o),rewarded:!!e.daily.rewarded?.[`${o}|${a.id}`],run:c},`${a.id}|${o}`)};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,F.jsx)(Xe,{actions:i,format:Te,onBack:()=>C(null),onDetails:()=>je(Te),run:V}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(L,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${N}/10 unbroken Dailies`,children:[`🔥 `,A,A>0?` (+${he(A*t)} speed)`:``]}),(R>0||j)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,F.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:I.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${ae(n)}`:``}`;return(0,F.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),j&&(0,F.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(fe,{"aria-label":`repair ${j.dates.length} missed ${j.dates.length===1?`day`:`days`} for ${j.cost}`,title:R<j.cost?`Not enough Checkpoints`:void 0,disabled:R<j.cost,$pulse:R>=j.cost,onClick:()=>i.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,j.cost]})}),(0,F.jsx)(ye,{children:d.map(t=>{let n=e.daily.runs[t.id],r=x(t.id,u),i=e.daily.results[r]?.[t.id],a=!n&&!i&&B(t.id,r),o=n&&(n.pauseLocked||n.def.dateId!==r),s=m(n,t.id,u),c=s?`Resume`:`Continue`,l=n?Je(n):0,d=!!(n||i),f=n?te(n.def):E[t.id]?.period===r?E[t.id]:null;return(0,F.jsx)(re,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Ne.current[t.id]=e,(0,F.jsxs)(ve,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,F.jsxs)(be,{children:[(0,F.jsx)(xe,{$formatId:t.id,children:t.cadenceLabel}),(0,F.jsxs)(z,{children:[`· `,ge[t.id]]}),(0,F.jsxs)(Se,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(g(t.id,u)/1e3)]})]}),(0,F.jsx)(Ce,{children:f?.title??`${t.cadenceLabel} Sprint`}),(0,F.jsx)(we,{children:f?.hook??t.style}),(0,F.jsxs)(Ee,{children:[(n||i||a)&&(0,F.jsx)(H,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,F.jsxs)(F.Fragment,{children:[o&&(0,F.jsxs)(z,{children:[`From `,n.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[s?`Paused · `:``,l,`% · `,qe(n),` left`]})]}):i?(0,F.jsx)(Ke,{result:i}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:a})]})}),!n&&!i&&!a&&(0,F.jsx)(H,{children:`Not started`}),(0,F.jsxs)(De,{children:[d?(0,F.jsx)(Oe,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>Me(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(W,{$pulse:Ae[t.id]!==r,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>Me(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,F.jsx)(W,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?J(t):Y(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,F.jsxs)(W,{"aria-label":`${c.toLowerCase()} sprint ${t.id}`,onClick:()=>G(t.id),type:`button`,variant:`primary`,children:[`▶ `,c]})]})]}),n&&(0,F.jsx)(ke,{$formatId:t.id,$percent:l,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":l,role:`progressbar`,children:(0,F.jsx)(`span`,{})}),e.wide&&e.render((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Qe,{formatId:t.id,onOpened:Fe,period:n?.def.dateId??r}),Le({format:t,period:n?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),_e.length>0&&(0,F.jsx)(me,{"aria-label":`sprint rewards to claim`,children:_e.map(e=>(0,F.jsxs)(M.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,l[e.tier-1]]}),(0,F.jsx)(c,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>i.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(c,{"aria-label":`spend reward ${e.key}`,onClick:()=>i.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),a]}),Ie(),(0,F.jsx)(w,{confirmLabel:`Replay`,onCancel:()=>J(null),onConfirm:()=>{Y(q.id),J(null)},open:!!q,title:q?`Replay ${q.cadenceLabel} Sprint?`:``,children:q&&`Starts a new run lasting ${q.label}.`})]})},et=a.aside`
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
`,tt=(0,F.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/beta`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · Android planned.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,M.useState)(!1),[i,a]=(0,M.useState)(null),o=i??d.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,F.jsx)(O,{defaultId:o,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,F.jsxs)(u,{children:[(0,F.jsx)(s,{title:`Arena`}),(0,F.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:a,onRunViewChange:r})]})})};export{nt as default};