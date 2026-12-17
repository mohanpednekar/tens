import{Ai as e,Ct as t,Dt as n,Et as r,I as i,L as a,Oi as o,Pr as s,R as c,St as l,Tt as u,V as d,W as f,Wi as p,Xr as m,_t as h,aa as g,ai as _,dt as v,ft as ee,gt as y,ht as b,mt as x,na as S,oa as C,pt as w,r as T,ui as E,ut as D,vt as te,wt as ne,xt as re,yt as O,z as k}from"./index-DT5m_Dbi.js";import{RootDiv as A}from"./ChallengesPage-CZxIesG5.js";import{t as ie}from"./Switch-Cn_Vi7_f.js";var j=C(g(),1),M=`tens_sprints_opened`,ae=()=>{try{let e=JSON.parse(localStorage.getItem(M)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...ae(),[e]:t};try{localStorage.setItem(M,JSON.stringify(n))}catch{}return n},P=E(),F=S.h2`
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
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,_e=S(a)`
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
`,we=S.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,H=S.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Te=S.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=S.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=S.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ee=S(W)`
  margin-inline-start: auto;
`,G=S(_)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,K=S(_)`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=D.filter(t=>t.group===e.id);return(0,P.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,P.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,P.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,P.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,P.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,P.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,P.jsxs)(P.Fragment,{children:[i.length>0&&(0,P.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,P.jsx)($,{children:`Conditions`}),(0,P.jsx)(we,{children:i.map(e=>(0,P.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,P.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${m(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=S.dialog`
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
`,Ke=({result:e})=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(l(e)*100),Ye=({format:e,def:n,period:i,current:a,reward:o,rewarded:s,now:c,result:l,run:d,autoPause:f,inPanel:p=!1,onAutoPause:m,onClose:g,onStart:_,onRunAction:v,onToggle:ee})=>{let y=(0,j.useRef)(null),b=(0,j.useRef)(null),x=(0,j.useRef)(null),S=(0,j.useRef)(null),[C,w]=(0,j.useState)(null),[T,E]=(0,j.useState)(``),[D,te]=(0,j.useState)({}),re=!d&&a?t(i,e.id):{},O=e=>d?u(d.game,e):D[e]??re[e]??!1,k=(e,t)=>{d?ee(e,t):te(n=>({...n,[e]:t}))},A=!!(C&&d?.startedAt===C.startedAt),M=C?.kind===`restart`,ae=r(d,e.id,c),N=M?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{if(p)return;let e=y.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[p]),(0,j.useLayoutEffect)(()=>{A&&x.current?.focus()},[A]),(0,j.useLayoutEffect)(()=>{T&&S.current?.focus()},[T]);let F=()=>{A?(w(null),b.current.focus()):g()},I=()=>{let e=v(C);if(w(null),e)E(e);else if(p){b.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,j.useRef)(null);(0,j.useEffect)(()=>{let e=L.current;if(!p||!A||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),b.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[p,A]);let oe=p?{ref:L}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:y,role:`dialog`};return(0,P.jsxs)(p?Ue:He,{...oe,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(We,{$formatId:e.id,ref:b,tabIndex:-1,children:ne(n).title}),(0,P.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!a&&` · from ${i}`]})]}),!p&&(0,P.jsx)(X,{"aria-label":`Close Sprint details`,onClick:g,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Objective`}),(0,P.jsx)(V,{children:n.objective.label})]}),(a||d)&&(0,P.jsx)(ze,{def:n,formatId:e.id,isOn:O,onToggle:k}),(o||a&&d)&&(0,P.jsxs)(Q,{children:[o&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)($,{children:`Reward`}),(0,P.jsxs)(`div`,{children:[s?`✓ `:``,o]})]}),a&&d&&(0,P.jsxs)(B,{children:[`Resets in `,Pe(h(e.id,c)/1e3)]})]}),(0,P.jsx)(Q,{children:(0,P.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,P.jsx)($,{children:`Auto-pause`}),(0,P.jsx)(ie,{$on:f,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":f,onClick:()=>m(!f)})]})}),d?(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`This run`}),(0,P.jsx)(U,{children:(0,P.jsxs)(`strong`,{children:[ae?`Paused · `:``,Je(d),`% · `,qe(d),` left`]})}),!a&&(0,P.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,P.jsx)(q,{ref:S,role:`status`,tabIndex:-1,children:T}),A?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,P.jsxs)(B,{children:[`This run’s progress is lost`,M?` and a fresh run starts.`:`.`]}),(0,P.jsxs)(W,{children:[(0,P.jsx)(G,{ref:x,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,P.jsx)(G,{onClick:I,type:`button`,variant:M?`prestige`:`danger`,children:N})]})]}):(0,P.jsxs)(W,{children:[a&&(0,P.jsx)(De,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:d.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,P.jsx)(De,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:d.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,P.jsxs)(P.Fragment,{children:[l&&(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Result`}),(0,P.jsx)(U,{$won:l.lastOutcome===`won`,children:(0,P.jsx)(Ke,{result:l})})]}),a&&(0,P.jsxs)(Ge,{children:[(0,P.jsxs)(Te,{children:[(0,P.jsxs)(B,{children:[`Resets in `,Pe(h(e.id,c)/1e3)]}),(0,P.jsx)(G,{"aria-label":`${l?`replay`:`start`} sprint ${e.id}`,onClick:()=>_(D),type:`button`,variant:`prestige`,children:l?`↻ Replay`:`Start`})]}),(0,P.jsxs)(B,{children:[`Your timer starts when you tap `,l?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,j.useState)(!1),c=(0,j.useId)(),l=(0,j.useId)(),d=(0,j.useRef)(null),f=(0,j.useRef)(null),p=(0,j.useRef)(null),h=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),s(!1)};(0,j.useLayoutEffect)(()=>{o&&f.current?.focus({preventScroll:!0})},[o]),(0,j.useEffect)(()=>{if(!o)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,j.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let g=(t,r)=>n.dailyPlay(e.id,t,r),_=Je(t),v=t.def.objective??{label:``,target:0},ee=t.metrics?.[v.key]??0,y=qe(t),b=o?(0,P.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:d,role:`dialog`,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(je,{$formatId:e.id,id:l,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,P.jsx)(B,{children:e.label})]}),(0,P.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Me,{children:[(0,P.jsx)(V,{children:v.label}),(0,P.jsxs)(B,{children:[`Now `,m(ee),` · `,y,` left`]})]}),(0,P.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>u(t.game,e),onToggle:(e,t)=>g(`automation`,{key:e,enabled:t})}),(0,P.jsx)(Ne,{children:(0,P.jsx)(K,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,x={state:t.game,goal:{percent:_,label:`${_}% · ${v.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:b,panelId:o?c:void 0,open:o,onToggle:()=>o?h():s(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>g(`buyTier`,e),buyTickspeedMultiplier:e=>g(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>g(`clockSpeed`),scaleUp:()=>g(`scaleUp`),overclock:()=>g(`overclock`),consumeXpForLastTierTickspeed:e=>g(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,P.jsxs)(ke,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,P.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,P.jsx)(T,{game:x})]})},Ze=(e,t,n)=>{let[r,i]=(0,j.useState)({});return(0,j.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-BULjECk4.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,j.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:t,actions:a,afterSprints:l,onPick:u,onRunViewChange:f})=>{let[m,g]=(0,j.useState)(()=>Date.now()),[_,S]=(0,j.useState)(null),C=Ze(O(`10m`,m),O(`1h`,m),O(`10h`,m)),[T,E]=(0,j.useState)(null);(0,j.useEffect)(()=>{let e=window.setInterval(()=>g(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let D=b(t,m),{streak:k,repair:A,run:ie}=D,M=y(t,m,D),F=e=>`${e} Checkpoint${e===1?``:`s`} received`,I=s(t),pe=I?te(t):[],R=t.daily.checkpoints??0,z=(e,n)=>{if(ee[e]===`monthlySpeed`)return t.daily.rewarded?.[`${n}|${e}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(p)} Factory speed`;if(!I)return null;let r=t.daily.rewardTiers?.[`${n}|${e}`]??re(t,e);return`🎁 1 ${o[r-1]}`},V=_?t.daily.runs[_]:null,we=v.find(e=>e.id===_);(0,j.useLayoutEffect)(()=>{f?.(!!V)},[f,V]);let H=(0,j.useRef)(null),W=e=>{u?.(e),H.current=e,S(e)},[De,q]=(0,j.useState)(ae),[J,Y]=(0,j.useState)(null),ke=e=>{a.dailyStart(e),W(e)},Ae=e=>{let n=t.daily.runs[e.id],r=n?.def.dateId??O(e.id,Date.now());q(N(e.id,r)),E({format:e,period:r,def:n?.def}),u?.(e.id),H.current=e.id},je=(e,n,r)=>{if(!n.wide){Ae(e);return}let i=t.daily.runs[e.id];q(N(e.id,i?.def.dateId??O(e.id,Date.now()))),n.show(r)},Me=(0,j.useRef)({}),Ne=d(),X=(0,j.useRef)(T);X.current=T,(0,j.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??H.current;H.current=null,e&&Me.current[e]?.show(),E(null)},[Ne]);let Z=(e,t)=>q(N(e,t)),Fe=()=>T&&Ie(T,{close:()=>E(null)}),Ie=(e,{close:r,inPanel:i=!1})=>{let{format:o,period:s}=e,c=t.daily.runs[o.id],l=c?.def.dateId===s?c:null,u=s===O(o.id,m)&&!l?.pauseLocked,d=t.daily.results[s]?.[o.id];return(0,P.jsx)(Ye,{inPanel:i,autoPause:n(t,o.id),current:u,def:l?.def??e.def??x(s,o.id),format:o,now:m,onAutoPause:e=>a.setTrialAutoPause(o.id,e),onClose:r,onRunAction:({kind:e,startedAt:n})=>!l||l.startedAt!==n?`This Sprint has already ended.`:e===`restart`&&!w(t,o.id,Date.now())?(g(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?a.dailyRestart(o.id):(a.dailyForfeit(o.id),_===o.id&&S(null)),r(),null),onToggle:(e,t)=>a.dailyPlay(o.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=O(o.id,Date.now());t===s?(Object.keys(e).length?a.dailyStart(o.id,{period:s,automations:e}):a.dailyStart(o.id),W(o.id),r()):(g(Date.now()),i||E({format:o,period:t}))},period:s,result:d,reward:z(o.id,s),rewarded:!!t.daily.rewarded?.[`${s}|${o.id}`],run:l},`${o.id}|${s}`)};return(0,P.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,P.jsx)(Xe,{actions:a,format:we,onBack:()=>S(null),onDetails:()=>Ae(we),run:V}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(L,{children:[(0,P.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${ie}/10 unbroken Dailies`,children:[`🔥 `,k,k>0?` (+${he(k*e)} speed)`:``]}),(R>0||A)&&(0,P.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,P.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:M.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${F(n)}`:``}`;return(0,P.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,P.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,P.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),A&&(0,P.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,P.jsxs)(fe,{"aria-label":`repair ${A.dates.length} missed ${A.dates.length===1?`day`:`days`} for ${A.cost}`,title:R<A.cost?`Not enough Checkpoints`:void 0,disabled:R<A.cost,$pulse:R>=A.cost,onClick:()=>a.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,A.cost]})}),(0,P.jsx)(ve,{children:v.map(e=>{let n=t.daily.runs[e.id],i=O(e.id,m),a=t.daily.results[i]?.[e.id],o=!n&&!a&&z(e.id,i),s=n&&(n.pauseLocked||n.def.dateId!==i),l=r(n,e.id,m),u=l?`Resume`:`Continue`,d=n?Je(n):0,f=!!(n||a),p=n?ne(n.def):C[e.id]?.period===i?C[e.id]:null;return(0,P.jsx)(c,{id:e.id,title:`${e.cadenceLabel} Sprint`,children:t=>(Me.current[e.id]=t,(0,P.jsxs)(_e,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,P.jsxs)(ye,{children:[(0,P.jsx)(be,{$formatId:e.id,children:e.cadenceLabel}),(0,P.jsxs)(B,{children:[`· `,ge[e.id]]}),(0,P.jsxs)(xe,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,Pe(h(e.id,m)/1e3)]})]}),(0,P.jsx)(Se,{children:p?.title??`${e.cadenceLabel} Sprint`}),(0,P.jsx)(Ce,{children:p?.hook??e.style}),(0,P.jsxs)(Te,{children:[(n||a||o)&&(0,P.jsx)(U,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,P.jsxs)(P.Fragment,{children:[s&&(0,P.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,P.jsxs)(`strong`,{children:[l?`Paused · `:``,d,`% · `,qe(n),` left`]})]}):a?(0,P.jsx)(Ke,{result:a}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:`Not started`}),(0,P.jsx)(`br`,{}),(0,P.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:o})]})}),!n&&!a&&!o&&(0,P.jsx)(U,{children:`Not started`}),(0,P.jsxs)(Ee,{children:[f?(0,P.jsx)(K,{"aria-controls":t.controls,"aria-expanded":t.wide?t.open:void 0,"aria-label":`sprint ${e.id} details`,onClick:n=>je(e,t,n),type:`button`,variant:`plain`,children:`Details`}):(0,P.jsx)(G,{$pulse:De[e.id]!==i,"aria-controls":t.controls,"aria-expanded":t.wide?t.open:void 0,"aria-label":`open sprint ${e.id}`,onClick:n=>je(e,t,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,P.jsx)(G,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?Y(e):ke(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,P.jsxs)(G,{"aria-label":`${u.toLowerCase()} sprint ${e.id}`,onClick:()=>W(e.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),n&&(0,P.jsx)(Oe,{$formatId:e.id,$percent:d,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,P.jsx)(`span`,{})}),t.wide&&t.render((0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Qe,{formatId:e.id,onOpened:Z,period:n?.def.dateId??i}),Ie({format:e,period:n?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},e.id)})}),pe.length>0&&(0,P.jsx)(me,{"aria-label":`sprint rewards to claim`,children:pe.map(e=>(0,P.jsxs)(j.Fragment,{children:[(0,P.jsxs)(`span`,{children:[`🎁 1 `,o[e.tier-1]]}),(0,P.jsx)(K,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>a.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,P.jsx)(K,{"aria-label":`spend reward ${e.key}`,onClick:()=>a.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),l]}),Fe(),(0,P.jsx)(i,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=S.aside`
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
`,tt=(0,P.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,j.useState)(!1),[i,a]=(0,j.useState)(null),o=i??v.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,P.jsx)(k,{defaultId:o,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,P.jsxs)(A,{children:[(0,P.jsx)(f,{title:`Sprints`}),(0,P.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:a,onRunViewChange:r})]})})};export{nt as default};