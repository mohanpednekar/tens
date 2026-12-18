import{Ai as e,B as t,Ct as n,Dt as r,Et as i,G as a,H as o,L as s,Oi as c,Ot as l,Pr as u,R as d,St as f,Tt as p,Wi as m,Xr as h,_t as g,aa as _,ai as v,bt as y,dt as b,ft as x,gt as S,ht as C,mt as w,na as T,oa as E,pt as ee,r as D,ui as O,vt as te,wt as k,yt as ne,z as re}from"./index-Bt8zHFuY.js";import{RootDiv as A}from"./ChallengesPage-BCNy8Xp8.js";import{t as ie}from"./Switch-CUn7AKcF.js";var j=E(_(),1),M=`tens_sprints_opened`,ae=()=>{try{let e=JSON.parse(localStorage.getItem(M)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...ae(),[e]:t};try{localStorage.setItem(M,JSON.stringify(n))}catch{}return n},P=O(),F=T.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,I=T.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,L=T.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,oe={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},se=T.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ce=T.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,le=T.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ue=T.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,de=T.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,fe=T(v)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,pe=T.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=T(I).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,_e=T(d)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ve=T.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ye=T.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,be=T.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=T.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,xe=T(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=T.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Se=T(V).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Ce=T(B).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,we=T.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,H=T.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Te=T.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=T.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=T.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ee=T(W)`
  margin-inline-start: auto;
`,G=T(v)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,K=T(v)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,De=T(v)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,Oe=T.div`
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
`,q=T.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,J=T.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Y=T(v)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,ke=T.div`
  display: flex;
  flex-direction: column;
`,Ae=T.section`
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
`,je=T.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=T.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=T.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=T(v)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=T.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=T.button`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=b.filter(t=>t.group===e.id);return(0,P.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,P.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,P.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,P.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,P.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,P.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,P.jsxs)(P.Fragment,{children:[i.length>0&&(0,P.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,P.jsx)($,{children:`Conditions`}),(0,P.jsx)(we,{children:i.map(e=>(0,P.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,P.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${h(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=T.dialog`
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
`,Ue=T.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=T.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=T.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=T(F).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=T(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(n(e)*100),Ye=({format:e,def:t,period:n,current:a,reward:o,rewarded:s,now:c,result:l,run:u,autoPause:d,inPanel:f=!1,onAutoPause:m,onClose:h,onStart:g,onRunAction:_,onToggle:v})=>{let y=(0,j.useRef)(null),b=(0,j.useRef)(null),x=(0,j.useRef)(null),S=(0,j.useRef)(null),[C,w]=(0,j.useState)(null),[T,E]=(0,j.useState)(``),[ee,D]=(0,j.useState)({}),O=!u&&a?k(n,e.id):{},ne=e=>u?i(u.game,e):ee[e]??O[e]??!1,re=(e,t)=>{u?v(e,t):D(n=>({...n,[e]:t}))},A=!!(C&&u?.startedAt===C.startedAt),M=C?.kind===`restart`,ae=r(u,e.id,c),N=M?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{if(f)return;let e=y.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[f]),(0,j.useLayoutEffect)(()=>{A&&x.current?.focus()},[A]),(0,j.useLayoutEffect)(()=>{T&&S.current?.focus()},[T]);let F=()=>{A?(w(null),b.current.focus()):h()},I=()=>{let e=_(C);if(w(null),e)E(e);else if(f){b.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,j.useRef)(null);(0,j.useEffect)(()=>{let e=L.current;if(!f||!A||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),b.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[f,A]);let oe=f?{ref:L}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:y,role:`dialog`};return(0,P.jsxs)(f?Ue:He,{...oe,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(We,{$formatId:e.id,ref:b,tabIndex:-1,children:p(t).title}),(0,P.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!a&&` · from ${n}`]})]}),!f&&(0,P.jsx)(X,{"aria-label":`Close Sprint details`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Objective`}),(0,P.jsx)(V,{children:t.objective.label})]}),(a||u)&&(0,P.jsx)(ze,{def:t,formatId:e.id,isOn:ne,onToggle:re}),(o||a&&u)&&(0,P.jsxs)(Q,{children:[o&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)($,{children:`Reward`}),(0,P.jsxs)(`div`,{children:[s?`✓ `:``,o]})]}),a&&u&&(0,P.jsxs)(B,{children:[`Resets in `,Pe(te(e.id,c)/1e3)]})]}),(0,P.jsx)(Q,{children:(0,P.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,P.jsx)($,{children:`Auto-pause`}),(0,P.jsx)(ie,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>m(!d)})]})}),u?(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`This run`}),(0,P.jsx)(U,{children:(0,P.jsxs)(`strong`,{children:[ae?`Paused · `:``,Je(u),`% · `,qe(u),` left`]})}),!a&&(0,P.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,P.jsx)(q,{ref:S,role:`status`,tabIndex:-1,children:T}),A?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,P.jsxs)(B,{children:[`This run’s progress is lost`,M?` and a fresh run starts.`:`.`]}),(0,P.jsxs)(W,{children:[(0,P.jsx)(G,{ref:x,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,P.jsx)(G,{onClick:I,type:`button`,variant:M?`prestige`:`danger`,children:N})]})]}):(0,P.jsxs)(W,{children:[a&&(0,P.jsx)(De,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:u.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,P.jsx)(De,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:u.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,P.jsxs)(P.Fragment,{children:[l&&(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Result`}),(0,P.jsx)(U,{$won:l.lastOutcome===`won`,children:(0,P.jsx)(Ke,{result:l})})]}),a&&(0,P.jsxs)(Ge,{children:[(0,P.jsxs)(Te,{children:[(0,P.jsxs)(B,{children:[`Resets in `,Pe(te(e.id,c)/1e3)]}),(0,P.jsx)(G,{"aria-label":`${l?`replay`:`start`} sprint ${e.id}`,onClick:()=>g(ee),type:`button`,variant:`prestige`,children:l?`↻ Replay`:`Start`})]}),(0,P.jsxs)(B,{children:[`Your timer starts when you tap `,l?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:a})=>{let{setTrialViewing:o}=n,[s,c]=(0,j.useState)(!1),l=(0,j.useId)(),u=(0,j.useId)(),d=(0,j.useRef)(null),f=(0,j.useRef)(null),p=(0,j.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,j.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,j.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,j.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let g=(t,r)=>n.dailyPlay(e.id,t,r),_=Je(t),v=t.def.objective??{label:``,target:0},y=t.metrics?.[v.key]??0,b=qe(t),x=s?(0,P.jsxs)(Ae,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(je,{$formatId:e.id,id:u,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,P.jsx)(B,{children:e.label})]}),(0,P.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Me,{children:[(0,P.jsx)(V,{children:v.label}),(0,P.jsxs)(B,{children:[`Now `,h(y),` · `,b,` left`]})]}),(0,P.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>i(t.game,e),onToggle:(e,t)=>g(`automation`,{key:e,enabled:t})}),(0,P.jsx)(Ne,{children:(0,P.jsx)(K,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:t.game,goal:{percent:_,label:`${_}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>g(`buyTier`,e),buyTickspeedMultiplier:e=>g(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>g(`clockSpeed`),scaleUp:()=>g(`scaleUp`),overclock:()=>g(`overclock`),consumeXpForLastTierTickspeed:e=>g(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,P.jsxs)(ke,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,P.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,P.jsx)(D,{game:S})]})},Ze=(e,t,n)=>{let[r,i]=(0,j.useState)({});return(0,j.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-CG_PWbEJ.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,j.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:t,actions:n,afterSprints:i,onPick:a,onRunViewChange:d})=>{let[h,_]=(0,j.useState)(()=>Date.now()),[v,b]=(0,j.useState)(null),T=Ze(y(`10m`,h),y(`1h`,h),y(`10h`,h)),[E,D]=(0,j.useState)(null);(0,j.useEffect)(()=>{let e=window.setInterval(()=>_(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let O=S(t,h),{streak:k,repair:A,run:ie}=O,M=g(t,h,O),F=e=>`${e} Checkpoint${e===1?``:`s`} received`,I=u(t),pe=I?ne(t):[],R=t.daily.checkpoints??0,z=(e,n)=>{if(ee[e]===`monthlySpeed`)return t.daily.rewarded?.[`${n}|${e}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(m)} Factory speed`;if(!I)return null;let r=t.daily.rewardTiers?.[`${n}|${e}`]??f(t,e);return`🎁 1 ${c[r-1]}`},V=v?t.daily.runs[v]:null,we=x.find(e=>e.id===v);(0,j.useLayoutEffect)(()=>{d?.(!!V)},[d,V]);let H=(0,j.useRef)(null),W=e=>{a?.(e),H.current=e,b(e)},[De,q]=(0,j.useState)(ae),[J,Y]=(0,j.useState)(null),ke=e=>{n.dailyStart(e),W(e)},Ae=e=>{let n=t.daily.runs[e.id],r=n?.def.dateId??y(e.id,Date.now());q(N(e.id,r)),D({format:e,period:r,def:n?.def}),a?.(e.id),H.current=e.id},je=(e,n,r)=>{if(!n.wide){Ae(e);return}let i=t.daily.runs[e.id];q(N(e.id,i?.def.dateId??y(e.id,Date.now()))),n.show(r)},Me=(0,j.useRef)({}),Ne=o(),X=(0,j.useRef)(E);X.current=E,(0,j.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??H.current;H.current=null,e&&Me.current[e]?.show(),D(null)},[Ne]);let Z=(e,t)=>q(N(e,t)),Fe=()=>E&&Ie(E,{close:()=>D(null)}),Ie=(e,{close:r,inPanel:i=!1})=>{let{format:a,period:o}=e,s=t.daily.runs[a.id],c=s?.def.dateId===o?s:null,u=o===y(a.id,h)&&!c?.pauseLocked,d=t.daily.results[o]?.[a.id];return(0,P.jsx)(Ye,{inPanel:i,autoPause:l(t,a.id),current:u,def:c?.def??e.def??C(o,a.id),format:a,now:h,onAutoPause:e=>n.setTrialAutoPause(a.id,e),onClose:r,onRunAction:({kind:e,startedAt:i})=>!c||c.startedAt!==i?`This Sprint has already ended.`:e===`restart`&&!w(t,a.id,Date.now())?(_(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?n.dailyRestart(a.id):(n.dailyForfeit(a.id),v===a.id&&b(null)),r(),null),onToggle:(e,t)=>n.dailyPlay(a.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=y(a.id,Date.now());t===o?(Object.keys(e).length?n.dailyStart(a.id,{period:o,automations:e}):n.dailyStart(a.id),W(a.id),r()):(_(Date.now()),i||D({format:a,period:t}))},period:o,result:d,reward:z(a.id,o),rewarded:!!t.daily.rewarded?.[`${o}|${a.id}`],run:c},`${a.id}|${o}`)};return(0,P.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,P.jsx)(Xe,{actions:n,format:we,onBack:()=>b(null),onDetails:()=>Ae(we),run:V}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(L,{children:[(0,P.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${ie}/10 unbroken Dailies`,children:[`🔥 `,k,k>0?` (+${he(k*e)} speed)`:``]}),(R>0||A)&&(0,P.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,P.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:M.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${F(n)}`:``}`;return(0,P.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,P.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,P.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),A&&(0,P.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,P.jsxs)(fe,{"aria-label":`repair ${A.dates.length} missed ${A.dates.length===1?`day`:`days`} for ${A.cost}`,title:R<A.cost?`Not enough Checkpoints`:void 0,disabled:R<A.cost,$pulse:R>=A.cost,onClick:()=>n.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,A.cost]})}),(0,P.jsx)(ve,{children:x.map(e=>{let n=t.daily.runs[e.id],i=y(e.id,h),a=t.daily.results[i]?.[e.id],o=!n&&!a&&z(e.id,i),s=n&&(n.pauseLocked||n.def.dateId!==i),c=r(n,e.id,h),l=c?`Resume`:`Continue`,u=n?Je(n):0,d=!!(n||a),f=n?p(n.def):T[e.id]?.period===i?T[e.id]:null;return(0,P.jsx)(re,{id:e.id,title:`${e.cadenceLabel} Sprint`,children:t=>(Me.current[e.id]=t,(0,P.jsxs)(_e,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,P.jsxs)(ye,{children:[(0,P.jsx)(be,{$formatId:e.id,children:e.cadenceLabel}),(0,P.jsxs)(B,{children:[`· `,ge[e.id]]}),(0,P.jsxs)(xe,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,Pe(te(e.id,h)/1e3)]})]}),(0,P.jsx)(Se,{children:f?.title??`${e.cadenceLabel} Sprint`}),(0,P.jsx)(Ce,{children:f?.hook??e.style}),(0,P.jsxs)(Te,{children:[(n||a||o)&&(0,P.jsx)(U,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,P.jsxs)(P.Fragment,{children:[s&&(0,P.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,P.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,qe(n),` left`]})]}):a?(0,P.jsx)(Ke,{result:a}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:`Not started`}),(0,P.jsx)(`br`,{}),(0,P.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:o})]})}),!n&&!a&&!o&&(0,P.jsx)(U,{children:`Not started`}),(0,P.jsxs)(Ee,{children:[d?(0,P.jsx)(K,{"aria-controls":t.controls,"aria-expanded":t.wide?t.open:void 0,"aria-label":`sprint ${e.id} details`,onClick:n=>je(e,t,n),type:`button`,variant:`plain`,children:`Details`}):(0,P.jsx)(G,{$pulse:De[e.id]!==i,"aria-controls":t.controls,"aria-expanded":t.wide?t.open:void 0,"aria-label":`open sprint ${e.id}`,onClick:n=>je(e,t,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,P.jsx)(G,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?Y(e):ke(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,P.jsxs)(G,{"aria-label":`${l.toLowerCase()} sprint ${e.id}`,onClick:()=>W(e.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,P.jsx)(Oe,{$formatId:e.id,$percent:u,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,P.jsx)(`span`,{})}),t.wide&&t.render((0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Qe,{formatId:e.id,onOpened:Z,period:n?.def.dateId??i}),Ie({format:e,period:n?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},e.id)})}),pe.length>0&&(0,P.jsx)(me,{"aria-label":`sprint rewards to claim`,children:pe.map(e=>(0,P.jsxs)(j.Fragment,{children:[(0,P.jsxs)(`span`,{children:[`🎁 1 `,c[e.tier-1]]}),(0,P.jsx)(K,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>n.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,P.jsx)(K,{"aria-label":`spend reward ${e.key}`,onClick:()=>n.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),i]}),Fe(),(0,P.jsx)(s,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=T.aside`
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
`,tt=(0,P.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:n=!1})=>{let[r,i]=(0,j.useState)(!1),[o,s]=(0,j.useState)(null),c=o??x.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,P.jsx)(t,{defaultId:c,enabled:n&&!r,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,P.jsxs)(A,{children:[(0,P.jsx)(a,{title:`Sprints`}),(0,P.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:s,onRunViewChange:i})]})})};export{nt as default};