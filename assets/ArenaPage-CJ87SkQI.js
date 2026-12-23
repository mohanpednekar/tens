import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{B as t,Cr as n,Ct as r,Dt as i,Et as a,G as o,H as s,L as c,Ni as l,R as u,St as d,Tt as f,Yr as p,_t as m,bt as h,ca as g,ci as _,dt as v,ft as y,gt as b,ht as x,ia as S,ji as C,mt as w,pi as T,pt as ee,qi as E,r as D,vt as O,wt as te,xt as ne,yt as re,z as ie}from"./index-CFtF6X-3.js";import{n as k}from"./ChallengesPage-CKY9wppB.js";import{t as ae}from"./Switch-B5yt_EwX.js";var A=e(g(),1),j=`tens_sprints_opened`,M=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...M(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},P=T(),F=S.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,I=S.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,L=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,oe={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},se=S.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ce=S.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,le=S.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ue=S.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,de=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,fe=S(_)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,pe=S.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=S(I).attrs({as:`div`})`
  display: grid;
  gap: 0.25rem;
  justify-items: start;
  margin: 0.6rem 0 0;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.25;
  overflow-wrap: anywhere;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,_e=S(u)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ve=S.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ye=S.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,be=S.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=S.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,xe=S(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=S.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Se=S(V).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Ce=S(B).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,H=S.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,U=S.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,we=S.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,W=S.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,G=S.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Te=S(G)`
  margin-inline-start: auto;
`,K=S(_)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Ee=S(_)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,De=S(_)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,Oe=S.div`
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
`,q=S.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,J=S.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Y=S(_)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,ke=S.div`
  display: flex;
  flex-direction: column;
`,Ae=S.section`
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
`,je=S.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=S.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=S.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=S(_)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=S.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=S.button`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=v.filter(t=>t.group===e.id);return(0,P.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,P.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,P.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,P.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,P.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,P.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,P.jsxs)(P.Fragment,{children:[i.length>0&&(0,P.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,P.jsx)($,{children:`Conditions`}),(0,P.jsx)(H,{children:i.map(e=>(0,P.jsx)(U,{$tone:e.tone,children:e.text},e.text))})]}),(0,P.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${p(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=S.dialog`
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
`,Ue=S.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=S.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=S.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=S(F).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=S(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(d(e)*100),Ye=({format:e,def:t,period:n,current:i,reward:o,rewarded:s,now:c,result:l,run:u,autoPause:d,inPanel:p=!1,onAutoPause:m,onClose:h,onStart:g,onRunAction:_,onToggle:v})=>{let y=(0,A.useRef)(null),b=(0,A.useRef)(null),x=(0,A.useRef)(null),S=(0,A.useRef)(null),[C,w]=(0,A.useState)(null),[T,ee]=(0,A.useState)(``),[E,D]=(0,A.useState)({}),ne=!u&&i?r(n,e.id):{},re=e=>u?f(u.game,e):E[e]??ne[e]??!1,ie=(e,t)=>{u?v(e,t):D(n=>({...n,[e]:t}))},k=!!(C&&u?.startedAt===C.startedAt),j=C?.kind===`restart`,M=a(u,e.id,c),N=j?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{if(p)return;let e=y.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[p]),(0,A.useLayoutEffect)(()=>{k&&x.current?.focus()},[k]),(0,A.useLayoutEffect)(()=>{T&&S.current?.focus()},[T]);let F=()=>{k?(w(null),b.current.focus()):h()},I=()=>{let e=_(C);if(w(null),e)ee(e);else if(p){b.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,A.useRef)(null);(0,A.useEffect)(()=>{let e=L.current;if(!p||!k||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),b.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[p,k]);let oe=p?{ref:L}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:y,role:`dialog`};return(0,P.jsxs)(p?Ue:He,{...oe,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(We,{$formatId:e.id,ref:b,tabIndex:-1,children:te(t).title}),(0,P.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!i&&` · from ${n}`]})]}),!p&&(0,P.jsx)(X,{"aria-label":`Close Sprint details`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Objective`}),(0,P.jsx)(V,{children:t.objective.label})]}),(i||u)&&(0,P.jsx)(ze,{def:t,formatId:e.id,isOn:re,onToggle:ie}),(o||i&&u)&&(0,P.jsxs)(Q,{children:[o&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)($,{children:`Reward`}),(0,P.jsxs)(`div`,{children:[s?`✓ `:``,o]})]}),i&&u&&(0,P.jsxs)(B,{children:[`Resets in `,Pe(O(e.id,c)/1e3)]})]}),(0,P.jsx)(Q,{children:(0,P.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,P.jsx)($,{children:`Auto-pause`}),(0,P.jsx)(ae,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>m(!d)})]})}),u?(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`This run`}),(0,P.jsx)(W,{children:(0,P.jsxs)(`strong`,{children:[M?`Paused · `:``,Je(u),`% · `,qe(u),` left`]})}),!i&&(0,P.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,P.jsx)(q,{ref:S,role:`status`,tabIndex:-1,children:T}),k?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,P.jsxs)(B,{children:[`This run’s progress is lost`,j?` and a fresh run starts.`:`.`]}),(0,P.jsxs)(G,{children:[(0,P.jsx)(K,{ref:x,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,P.jsx)(K,{onClick:I,type:`button`,variant:j?`prestige`:`danger`,children:N})]})]}):(0,P.jsxs)(G,{children:[i&&(0,P.jsx)(De,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:u.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,P.jsx)(De,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:u.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,P.jsxs)(P.Fragment,{children:[l&&(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Result`}),(0,P.jsx)(W,{$won:l.lastOutcome===`won`,children:(0,P.jsx)(Ke,{result:l})})]}),i&&(0,P.jsxs)(Ge,{children:[(0,P.jsxs)(we,{children:[(0,P.jsxs)(B,{children:[`Resets in `,Pe(O(e.id,c)/1e3)]}),(0,P.jsx)(K,{"aria-label":`${l?`replay`:`start`} sprint ${e.id}`,onClick:()=>g(E),type:`button`,variant:`prestige`,children:l?`↻ Replay`:`Start`})]}),(0,P.jsxs)(B,{children:[`Your timer starts when you tap `,l?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,A.useState)(!1),c=(0,A.useId)(),l=(0,A.useId)(),u=(0,A.useRef)(null),d=(0,A.useRef)(null),m=(0,A.useRef)(null),h=()=>{u.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),s(!1)};(0,A.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,A.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||m.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||m.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),m.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,A.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let g=(t,r)=>n.dailyPlay(e.id,t,r),_=Je(t),v=t.def.objective??{label:``,target:0},y=t.metrics?.[v.key]??0,b=qe(t),x=o?(0,P.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,P.jsx)(B,{children:e.label})]}),(0,P.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Me,{children:[(0,P.jsx)(V,{children:v.label}),(0,P.jsxs)(B,{children:[`Now `,p(y),` · `,b,` left`]})]}),(0,P.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>f(t.game,e),onToggle:(e,t)=>g(`automation`,{key:e,enabled:t})}),(0,P.jsx)(Ne,{children:(0,P.jsx)(Ee,{"aria-label":`sprint ${e.id} details`,onClick:()=>{m.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:t.game,goal:{percent:_,label:`${_}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:o?c:void 0,open:o,onToggle:()=>o?h():s(!0),triggerRef:m},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>g(`buyTier`,e),buyTickspeedMultiplier:e=>g(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>g(`clockSpeed`),scaleUp:()=>g(`scaleUp`),overclock:()=>g(`overclock`),consumeXpForLastTierTickspeed:e=>g(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,P.jsxs)(ke,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,P.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,P.jsx)(D,{game:S})]})},Ze=(e,t,n)=>{let[r,i]=(0,A.useState)({});return(0,A.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-D8wZorkZ.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,A.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:e,actions:t,afterSprints:r,onPick:o,onRunViewChange:u})=>{let[d,f]=(0,A.useState)(()=>Date.now()),[p,g]=(0,A.useState)(null),_=Ze(h(`10m`,d),h(`1h`,d),h(`10h`,d)),[v,S]=(0,A.useState)(null);(0,A.useEffect)(()=>{let e=window.setInterval(()=>f(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let T=b(e,d),{streak:D,repair:k,run:ae}=T,j=m(e,d,T),F=e=>`${e} Checkpoint${e===1?``:`s`} received`,I=n(e),pe=I?re(e):[],R=e.daily.checkpoints??0,z=(t,n)=>{if(ee[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(E)} Factory speed`;if(!I)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??ne(e,t);return`🎁 1 ${C[r-1]}`},V=p?e.daily.runs[p]:null,H=y.find(e=>e.id===p);(0,A.useLayoutEffect)(()=>{u?.(!!V)},[u,V]);let U=(0,A.useRef)(null),G=e=>{o?.(e),U.current=e,g(e)},[De,q]=(0,A.useState)(M),[J,Y]=(0,A.useState)(null),ke=e=>{t.dailyStart(e),G(e)},Ae=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??h(t.id,Date.now());q(N(t.id,r)),S({format:t,period:r,def:n?.def}),o?.(t.id),U.current=t.id},je=(t,n,r)=>{if(!n.wide){Ae(t);return}let i=e.daily.runs[t.id];q(N(t.id,i?.def.dateId??h(t.id,Date.now()))),n.show(r)},Me=(0,A.useRef)({}),Ne=s(),X=(0,A.useRef)(v);X.current=v,(0,A.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??U.current;U.current=null,e&&Me.current[e]?.show(),S(null)},[Ne]);let Z=(e,t)=>q(N(e,t)),Fe=()=>v&&Ie(v,{close:()=>S(null)}),Ie=(n,{close:r,inPanel:a=!1})=>{let{format:o,period:s}=n,c=e.daily.runs[o.id],l=c?.def.dateId===s?c:null,u=s===h(o.id,d)&&!l?.pauseLocked,m=e.daily.results[s]?.[o.id];return(0,P.jsx)(Ye,{inPanel:a,autoPause:i(e,o.id),current:u,def:l?.def??n.def??x(s,o.id),format:o,now:d,onAutoPause:e=>t.setTrialAutoPause(o.id,e),onClose:r,onRunAction:({kind:n,startedAt:i})=>!l||l.startedAt!==i?`This Sprint has already ended.`:n===`restart`&&!w(e,o.id,Date.now())?(f(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(n===`restart`?t.dailyRestart(o.id):(t.dailyForfeit(o.id),p===o.id&&g(null)),r(),null),onToggle:(e,n)=>t.dailyPlay(o.id,`automation`,{key:e,enabled:n}),onStart:e=>{let n=h(o.id,Date.now());n===s?(Object.keys(e).length?t.dailyStart(o.id,{period:s,automations:e}):t.dailyStart(o.id),G(o.id),r()):(f(Date.now()),a||S({format:o,period:n}))},period:s,result:m,reward:z(o.id,s),rewarded:!!e.daily.rewarded?.[`${s}|${o.id}`],run:l},`${o.id}|${s}`)};return(0,P.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,P.jsx)(Xe,{actions:t,format:H,onBack:()=>g(null),onDetails:()=>Ae(H),run:V}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(L,{children:[(0,P.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${ae}/10 unbroken Dailies`,children:[`🔥 `,D,D>0?` (+${he(D*l)} speed)`:``]}),(R>0||k)&&(0,P.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,P.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:j.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${F(n)}`:``}`;return(0,P.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,P.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,P.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),k&&(0,P.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,P.jsxs)(fe,{"aria-label":`repair ${k.dates.length} missed ${k.dates.length===1?`day`:`days`} for ${k.cost}`,title:R<k.cost?`Not enough Checkpoints`:void 0,disabled:R<k.cost,$pulse:R>=k.cost,onClick:()=>t.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,k.cost]})}),(0,P.jsx)(ve,{children:y.map(t=>{let n=e.daily.runs[t.id],r=h(t.id,d),i=e.daily.results[r]?.[t.id],o=!n&&!i&&z(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=a(n,t.id,d),l=c?`Resume`:`Continue`,u=n?Je(n):0,f=!!(n||i),p=n?te(n.def):_[t.id]?.period===r?_[t.id]:null;return(0,P.jsx)(ie,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Me.current[t.id]=e,(0,P.jsxs)(_e,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,P.jsxs)(ye,{children:[(0,P.jsx)(be,{$formatId:t.id,children:t.cadenceLabel}),(0,P.jsxs)(B,{children:[`· `,ge[t.id]]}),(0,P.jsxs)(xe,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(O(t.id,d)/1e3)]})]}),(0,P.jsx)(Se,{children:p?.title??`${t.cadenceLabel} Sprint`}),(0,P.jsx)(Ce,{children:p?.hook??t.style}),(0,P.jsxs)(we,{children:[(n||i||o)&&(0,P.jsx)(W,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,P.jsxs)(P.Fragment,{children:[s&&(0,P.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,P.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,qe(n),` left`]})]}):i?(0,P.jsx)(Ke,{result:i}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:`Not started`}),(0,P.jsx)(`br`,{}),(0,P.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,style:{overflowWrap:`anywhere`},children:o})]})}),!n&&!i&&!o&&(0,P.jsx)(W,{children:`Not started`}),(0,P.jsxs)(Te,{children:[f?(0,P.jsx)(Ee,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>je(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,P.jsx)(K,{$pulse:De[t.id]!==r,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>je(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,P.jsx)(K,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):ke(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,P.jsxs)(K,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>G(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,P.jsx)(Oe,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,P.jsx)(`span`,{})}),e.wide&&e.render((0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Qe,{formatId:t.id,onOpened:Z,period:n?.def.dateId??r}),Ie({format:t,period:n?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),pe.length>0&&(0,P.jsxs)(me,{"aria-label":`pending Sprint rewards`,children:[(0,P.jsx)(`strong`,{children:`Rewards pending`}),(0,P.jsx)(`span`,{children:`Stored or used automatically when there’s room.`})]}),r]}),Fe(),(0,P.jsx)(c,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=S.aside`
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
`,tt=(0,P.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:n=!1})=>{let[r,i]=(0,A.useState)(!1),[a,s]=(0,A.useState)(null),c=a??y.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,P.jsx)(t,{defaultId:c,enabled:n&&!r,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,P.jsxs)(k,{children:[(0,P.jsx)(o,{title:`Sprints`}),(0,P.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:s,onRunViewChange:i})]})})};export{nt as default};