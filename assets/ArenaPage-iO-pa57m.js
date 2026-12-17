import{Ai as e,B as t,Ct as n,Dt as r,Et as i,Ir as a,K as o,Ki as s,Mi as c,Ot as l,Qr as u,R as d,Tt as f,U as p,V as m,_t as h,bt as g,ca as _,fi as v,ft as y,gt as b,ht as x,ia as S,kt as ee,mt as C,pt as w,r as T,sa as E,si as D,vt as te,wt as O,xt as k,yt as ne,z as A}from"./index-DyY-PSZu.js";import{RootDiv as j}from"./ChallengesPage-ZnufURZN.js";import{t as re}from"./Switch-D5pDGb0j.js";var M=_(E(),1),N=`tens_sprints_opened`,ie=()=>{try{let e=JSON.parse(localStorage.getItem(N)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},P=(e,t)=>{let n={...ie(),[e]:t};try{localStorage.setItem(N,JSON.stringify(n))}catch{}return n},F=v(),I=S.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ae=S.p`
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
`,fe=S(D)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,pe=S.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=S(ae).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,_e=S(A)`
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
`,G=S(D)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,K=S(D)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,De=S(D)`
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
`,Y=S(D)`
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
`,X=S(D)`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=y.filter(t=>t.group===e.id);return(0,F.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(we,{children:i.map(e=>(0,F.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${u(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=S.dialog`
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
`,$=S(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=S(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(O(e)*100),Ye=({format:e,def:t,period:n,current:a,reward:o,rewarded:s,now:c,result:u,run:d,autoPause:p,inPanel:m=!1,onAutoPause:h,onClose:g,onStart:_,onRunAction:v,onToggle:y})=>{let b=(0,M.useRef)(null),x=(0,M.useRef)(null),S=(0,M.useRef)(null),ee=(0,M.useRef)(null),[C,w]=(0,M.useState)(null),[T,E]=(0,M.useState)(``),[D,te]=(0,M.useState)({}),O=!d&&a?f(n,e.id):{},k=e=>d?r(d.game,e):D[e]??O[e]??!1,A=(e,t)=>{d?y(e,t):te(n=>({...n,[e]:t}))},j=!!(C&&d?.startedAt===C.startedAt),N=C?.kind===`restart`,ie=l(d,e.id,c),P=N?`Restart`:`Forfeit`;(0,M.useLayoutEffect)(()=>{if(m)return;let e=b.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),x.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[m]),(0,M.useLayoutEffect)(()=>{j&&S.current?.focus()},[j]),(0,M.useLayoutEffect)(()=>{T&&ee.current?.focus()},[T]);let I=()=>{j?(w(null),x.current.focus()):g()},ae=()=>{let e=v(C);if(w(null),e)E(e);else if(m){x.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,M.useRef)(null);(0,M.useEffect)(()=>{let e=L.current;if(!m||!j||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),x.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[m,j]);let oe=m?{ref:L}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),I()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&I()},ref:b,role:`dialog`};return(0,F.jsxs)(m?Ue:He,{...oe,children:[(0,F.jsxs)(J,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(We,{$formatId:e.id,ref:x,tabIndex:-1,children:i(t).title}),(0,F.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!a&&` · from ${n}`]})]}),!m&&(0,F.jsx)(X,{"aria-label":`Close Sprint details`,onClick:g,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(V,{children:t.objective.label})]}),(a||d)&&(0,F.jsx)(ze,{def:t,formatId:e.id,isOn:k,onToggle:A}),(o||a&&d)&&(0,F.jsxs)(Q,{children:[o&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[s?`✓ `:``,o]})]}),a&&d&&(0,F.jsxs)(B,{children:[`Resets in `,Pe(ne(e.id,c)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(re,{$on:p,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":p,onClick:()=>h(!p)})]})}),d?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(U,{children:(0,F.jsxs)(`strong`,{children:[ie?`Paused · `:``,Je(d),`% · `,qe(d),` left`]})}),!a&&(0,F.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,F.jsx)(q,{ref:ee,role:`status`,tabIndex:-1,children:T}),j?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,F.jsxs)(B,{children:[`This run’s progress is lost`,N?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(W,{children:[(0,F.jsx)(G,{ref:S,onClick:I,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(G,{onClick:ae,type:`button`,variant:N?`prestige`:`danger`,children:P})]})]}):(0,F.jsxs)(W,{children:[a&&(0,F.jsx)(De,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:d.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(De,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:d.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[u&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(U,{$won:u.lastOutcome===`won`,children:(0,F.jsx)(Ke,{result:u})})]}),a&&(0,F.jsxs)(Ge,{children:[(0,F.jsxs)(Te,{children:[(0,F.jsxs)(B,{children:[`Resets in `,Pe(ne(e.id,c)/1e3)]}),(0,F.jsx)(G,{"aria-label":`${u?`replay`:`start`} sprint ${e.id}`,onClick:()=>_(D),type:`button`,variant:`prestige`,children:u?`↻ Replay`:`Start`})]}),(0,F.jsxs)(B,{children:[`Your timer starts when you tap `,u?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=n,[s,c]=(0,M.useState)(!1),l=(0,M.useId)(),d=(0,M.useId)(),f=(0,M.useRef)(null),p=(0,M.useRef)(null),m=(0,M.useRef)(null),h=()=>{f.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),c(!1)};(0,M.useLayoutEffect)(()=>{s&&p.current?.focus({preventScroll:!0})},[s]),(0,M.useEffect)(()=>{if(!s)return;let e=e=>{f.current?.contains(e.target)||m.current?.contains(e.target)||(f.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(f.current?.contains(e.target)||m.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),m.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,M.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let g=(t,r)=>n.dailyPlay(e.id,t,r),_=Je(t),v=t.def.objective??{label:``,target:0},y=t.metrics?.[v.key]??0,b=qe(t),x=s?(0,F.jsxs)(Ae,{"aria-labelledby":d,"data-no-view-swipe":!0,id:l,ref:f,role:`dialog`,children:[(0,F.jsxs)(J,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(je,{$formatId:e.id,id:d,ref:p,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(B,{children:e.label})]}),(0,F.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Me,{children:[(0,F.jsx)(V,{children:v.label}),(0,F.jsxs)(B,{children:[`Now `,u(y),` · `,b,` left`]})]}),(0,F.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>r(t.game,e),onToggle:(e,t)=>g(`automation`,{key:e,enabled:t})}),(0,F.jsx)(Ne,{children:(0,F.jsx)(K,{"aria-label":`sprint ${e.id} details`,onClick:()=>{m.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:t.game,goal:{percent:_,label:`${_}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:s?l:void 0,open:s,onToggle:()=>s?h():c(!0),triggerRef:m},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>g(`buyTier`,e),buyTickspeedMultiplier:e=>g(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>g(`clockSpeed`),scaleUp:()=>g(`scaleUp`),overclock:()=>g(`overclock`),consumeXpForLastTierTickspeed:e=>g(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(ke,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(Y,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(T,{game:S})]})},Ze=(e,t,n)=>{let[r,i]=(0,M.useState)({});return(0,M.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-CoH8sg5A.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,M.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:r,actions:o,afterSprints:u,onPick:f,onRunViewChange:m})=>{let[_,v]=(0,M.useState)(()=>Date.now()),[y,S]=(0,M.useState)(null),T=Ze(k(`10m`,_),k(`1h`,_),k(`10h`,_)),[E,D]=(0,M.useState)(null);(0,M.useEffect)(()=>{let e=window.setInterval(()=>v(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let O=h(r,_),{streak:A,repair:j,run:re}=O,N=te(r,_,O),I=e=>`${e} Checkpoint${e===1?``:`s`} received`,ae=a(r),pe=ae?g(r):[],R=r.daily.checkpoints??0,z=(t,i)=>{if(C[t]===`monthlySpeed`)return r.daily.rewarded?.[`${i}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(s)} Factory speed`;if(!ae)return null;let a=r.daily.rewardTiers?.[`${i}|${t}`]??n(r,t);return`🎁 1 ${e[a-1]}`},V=y?r.daily.runs[y]:null,we=w.find(e=>e.id===y);(0,M.useLayoutEffect)(()=>{m?.(!!V)},[m,V]);let H=(0,M.useRef)(null),W=e=>{f?.(e),H.current=e,S(e)},[De,q]=(0,M.useState)(ie),[J,Y]=(0,M.useState)(null),ke=e=>{o.dailyStart(e),W(e)},Ae=e=>{let t=r.daily.runs[e.id],n=t?.def.dateId??k(e.id,Date.now());q(P(e.id,n)),D({format:e,period:n,def:t?.def}),f?.(e.id),H.current=e.id},je=(e,t,n)=>{if(!t.wide){Ae(e);return}let i=r.daily.runs[e.id];q(P(e.id,i?.def.dateId??k(e.id,Date.now()))),t.show(n)},Me=(0,M.useRef)({}),Ne=p(),X=(0,M.useRef)(E);X.current=E,(0,M.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??H.current;H.current=null,e&&Me.current[e]?.show(),D(null)},[Ne]);let Z=(e,t)=>q(P(e,t)),Fe=()=>E&&Ie(E,{close:()=>D(null)}),Ie=(e,{close:t,inPanel:n=!1})=>{let{format:i,period:a}=e,s=r.daily.runs[i.id],c=s?.def.dateId===a?s:null,l=a===k(i.id,_)&&!c?.pauseLocked,u=r.daily.results[a]?.[i.id];return(0,F.jsx)(Ye,{inPanel:n,autoPause:ee(r,i.id),current:l,def:c?.def??e.def??b(a,i.id),format:i,now:_,onAutoPause:e=>o.setTrialAutoPause(i.id,e),onClose:t,onRunAction:({kind:e,startedAt:n})=>!c||c.startedAt!==n?`This Sprint has already ended.`:e===`restart`&&!x(r,i.id,Date.now())?(v(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?o.dailyRestart(i.id):(o.dailyForfeit(i.id),y===i.id&&S(null)),t(),null),onToggle:(e,t)=>o.dailyPlay(i.id,`automation`,{key:e,enabled:t}),onStart:e=>{let r=k(i.id,Date.now());r===a?(Object.keys(e).length?o.dailyStart(i.id,{period:a,automations:e}):o.dailyStart(i.id),W(i.id),t()):(v(Date.now()),n||D({format:i,period:r}))},period:a,result:u,reward:z(i.id,a),rewarded:!!r.daily.rewarded?.[`${a}|${i.id}`],run:c},`${i.id}|${a}`)};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,F.jsx)(Xe,{actions:o,format:we,onBack:()=>S(null),onDetails:()=>Ae(we),run:V}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(L,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${re}/10 unbroken Dailies`,children:[`🔥 `,A,A>0?` (+${he(A*c)} speed)`:``]}),(R>0||j)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,F.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:N.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${I(n)}`:``}`;return(0,F.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),j&&(0,F.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(fe,{"aria-label":`repair ${j.dates.length} missed ${j.dates.length===1?`day`:`days`} for ${j.cost}`,title:R<j.cost?`Not enough Checkpoints`:void 0,disabled:R<j.cost,$pulse:R>=j.cost,onClick:()=>o.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,j.cost]})}),(0,F.jsx)(ve,{children:w.map(e=>{let n=r.daily.runs[e.id],a=k(e.id,_),o=r.daily.results[a]?.[e.id],s=!n&&!o&&z(e.id,a),c=n&&(n.pauseLocked||n.def.dateId!==a),u=l(n,e.id,_),d=u?`Resume`:`Continue`,f=n?Je(n):0,p=!!(n||o),m=n?i(n.def):T[e.id]?.period===a?T[e.id]:null;return(0,F.jsx)(t,{id:e.id,title:`${e.cadenceLabel} Sprint`,children:t=>(Me.current[e.id]=t,(0,F.jsxs)(_e,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,F.jsxs)(ye,{children:[(0,F.jsx)(be,{$formatId:e.id,children:e.cadenceLabel}),(0,F.jsxs)(B,{children:[`· `,ge[e.id]]}),(0,F.jsxs)(xe,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,Pe(ne(e.id,_)/1e3)]})]}),(0,F.jsx)(Se,{children:m?.title??`${e.cadenceLabel} Sprint`}),(0,F.jsx)(Ce,{children:m?.hook??e.style}),(0,F.jsxs)(Te,{children:[(n||o||s)&&(0,F.jsx)(U,{$won:o?.lastOutcome===`won`&&!n,children:n?(0,F.jsxs)(F.Fragment,{children:[c&&(0,F.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[u?`Paused · `:``,f,`% · `,qe(n),` left`]})]}):o?(0,F.jsx)(Ke,{result:o}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:s})]})}),!n&&!o&&!s&&(0,F.jsx)(U,{children:`Not started`}),(0,F.jsxs)(Ee,{children:[p?(0,F.jsx)(K,{"aria-controls":t.controls,"aria-expanded":t.wide?t.open:void 0,"aria-label":`sprint ${e.id} details`,onClick:n=>je(e,t,n),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(G,{$pulse:De[e.id]!==a,"aria-controls":t.controls,"aria-expanded":t.wide?t.open:void 0,"aria-label":`open sprint ${e.id}`,onClick:n=>je(e,t,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&o&&(0,F.jsx)(G,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?Y(e):ke(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,F.jsxs)(G,{"aria-label":`${d.toLowerCase()} sprint ${e.id}`,onClick:()=>W(e.id),type:`button`,variant:`primary`,children:[`▶ `,d]})]})]}),n&&(0,F.jsx)(Oe,{$formatId:e.id,$percent:f,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":f,role:`progressbar`,children:(0,F.jsx)(`span`,{})}),t.wide&&t.render((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Qe,{formatId:e.id,onOpened:Z,period:n?.def.dateId??a}),Ie({format:e,period:n?.def.dateId??a},{close:()=>{},inPanel:!0})]}))]}))},e.id)})}),pe.length>0&&(0,F.jsx)(me,{"aria-label":`sprint rewards to claim`,children:pe.map(t=>(0,F.jsxs)(M.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,e[t.tier-1]]}),(0,F.jsx)(K,{"aria-label":`store reward ${t.key}`,disabled:t.full,onClick:()=>o.dailyClaimReward(t.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(K,{"aria-label":`spend reward ${t.key}`,onClick:()=>o.dailyClaimReward(t.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},t.key))}),u]}),Fe(),(0,F.jsx)(d,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=S.aside`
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
`,tt=(0,F.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,M.useState)(!1),[i,a]=(0,M.useState)(null),s=i??w.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,F.jsx)(m,{defaultId:s,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,F.jsxs)(j,{children:[(0,F.jsx)(o,{title:`Sprints`}),(0,F.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:a,onRunViewChange:r})]})})};export{nt as default};