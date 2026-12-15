import{$ as e,B as t,Er as n,G as r,H as i,J as a,K as o,Kr as s,Q as c,S as l,Si as u,U as d,V as f,W as p,Wr as m,Y as h,Z as g,_,_i as v,er as y,et as ee,fr as b,g as x,h as S,m as C,nt as te,oi as ne,q as re,rt as ie,t as w,tt as T,xi as E,xr as D,y as ae}from"./index-BI2pOjUK.js";import{RootDiv as O}from"./ChallengesPage-44fba9d5.js";import{t as oe}from"./Switch-D0ZeBI1V.js";var k=u(E(),1),A=`tens_sprints_opened`,se=()=>{try{let e=JSON.parse(localStorage.getItem(A)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},j=(e,t)=>{let n={...se(),[e]:t};try{localStorage.setItem(A,JSON.stringify(n))}catch{}return n},M=n(),N=v.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,P=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,F=v.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ce={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},le=v.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ue=v.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,de=v.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,fe=v.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,pe=v.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,me=v(D)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,I=v.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,he=v(P).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,L=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,_e=v(S)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ve=v.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ye=v.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,be=v.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=v.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,xe=v(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=v.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Se=v(V).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Ce=v(B).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,we=v.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,H=v.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Te=v.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=v.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=v.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ee=v(W)`
  margin-inline-start: auto;
`,G=v(D)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,K=v(D)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,De=v(D)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,Oe=v.div`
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
`,q=v.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,J=v.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Y=v(D)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,ke=v.div`
  display: flex;
  flex-direction: column;
`,Ae=v.section`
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
`,je=v.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=v.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=v.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=v(D)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=v.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=v.button`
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
`,Re=({def:e,isOn:n,onToggle:r})=>{let i=new Set(e.automations??[]);return Fe.map(e=>{let a=t.filter(t=>t.group===e.id);return(0,M.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,M.jsx)(q,{as:`span`,children:e.title}),a.map(t=>{let a=i.has(t.key),o=a&&n(t.key),s=`${e.title} ${t.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,M.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>r(t.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[t.label,!a&&(0,M.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,M.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,M.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},t.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,M.jsxs)(M.Fragment,{children:[i.length>0&&(0,M.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,M.jsx)($,{children:`Conditions`}),(0,M.jsx)(we,{children:i.map(e=>(0,M.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,M.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${b(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=v.dialog`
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
`,Ue=v.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=v.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=v.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=v(N).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=v(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(c(e)*100),Ye=({format:t,def:n,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:u,inPanel:d=!1,onAutoPause:f,onClose:p,onStart:m,onRunAction:h,onToggle:g})=>{let _=(0,k.useRef)(null),v=(0,k.useRef)(null),y=(0,k.useRef)(null),b=(0,k.useRef)(null),[x,S]=(0,k.useState)(null),[C,ne]=(0,k.useState)(``),[ie,w]=(0,k.useState)({}),E=!l&&i?e(r,t.id):{},D=e=>l?T(l.game,e):ie[e]??E[e]??!1,ae=(e,t)=>{l?g(e,t):w(n=>({...n,[e]:t}))},O=!!(x&&l?.startedAt===x.startedAt),A=x?.kind===`restart`,se=te(l,t.id,s),j=A?`Restart`:`Forfeit`;(0,k.useLayoutEffect)(()=>{if(d)return;let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[d]),(0,k.useLayoutEffect)(()=>{O&&y.current?.focus()},[O]),(0,k.useLayoutEffect)(()=>{C&&b.current?.focus()},[C]);let N=()=>{O?(S(null),v.current.focus()):p()},P=()=>{let e=h(x);if(S(null),e)ne(e);else if(d){v.current?.focus();let e=F.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},F=(0,k.useRef)(null);(0,k.useEffect)(()=>{let e=F.current;if(!d||!O||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),S(null),v.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[d,O]);let ce=d?{ref:F}:{"aria-label":`${t.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),N()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&N()},ref:_,role:`dialog`};return(0,M.jsxs)(d?Ue:He,{...ce,children:[(0,M.jsxs)(J,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(We,{$formatId:t.id,ref:v,tabIndex:-1,children:ee(n).title}),(0,M.jsxs)(B,{children:[t.cadenceLabel,` Sprint · `,t.label,!i&&` · from ${r}`]})]}),!d&&(0,M.jsx)(X,{"aria-label":`Close Sprint details`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,M.jsxs)(Q,{children:[(0,M.jsx)($,{children:`Objective`}),(0,M.jsx)(V,{children:n.objective.label})]}),(i||l)&&(0,M.jsx)(ze,{def:n,formatId:t.id,isOn:D,onToggle:ae}),(a||i&&l)&&(0,M.jsxs)(Q,{children:[a&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)($,{children:`Reward`}),(0,M.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&l&&(0,M.jsxs)(B,{children:[`Resets in `,Pe(re(t.id,s)/1e3)]})]}),(0,M.jsx)(Q,{children:(0,M.jsxs)(I,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,M.jsx)($,{children:`Auto-pause`}),(0,M.jsx)(oe,{$on:u,"aria-label":`Auto-pause sprint ${t.id}`,"aria-pressed":u,onClick:()=>f(!u)})]})}),l?(0,M.jsxs)(Q,{children:[(0,M.jsx)($,{children:`This run`}),(0,M.jsx)(U,{children:(0,M.jsxs)(`strong`,{children:[se?`Paused · `:``,Je(l),`% · `,qe(l),` left`]})}),!i&&(0,M.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),C&&(0,M.jsx)(q,{ref:b,role:`status`,tabIndex:-1,children:C}),O?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`strong`,{children:[j,` this Sprint?`]}),(0,M.jsxs)(B,{children:[`This run’s progress is lost`,A?` and a fresh run starts.`:`.`]}),(0,M.jsxs)(W,{children:[(0,M.jsx)(G,{ref:y,onClick:N,type:`button`,variant:`neutral`,children:`Cancel`}),(0,M.jsx)(G,{onClick:P,type:`button`,variant:A?`prestige`:`danger`,children:j})]})]}):(0,M.jsxs)(W,{children:[i&&(0,M.jsx)(De,{"aria-label":`restart sprint ${t.id}`,onClick:()=>S({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,M.jsx)(De,{"aria-label":`forfeit sprint ${t.id}`,onClick:()=>S({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,M.jsxs)(M.Fragment,{children:[c&&(0,M.jsxs)(Q,{children:[(0,M.jsx)($,{children:`Result`}),(0,M.jsx)(U,{$won:c.lastOutcome===`won`,children:(0,M.jsx)(Ke,{result:c})})]}),i&&(0,M.jsxs)(Ge,{children:[(0,M.jsxs)(Te,{children:[(0,M.jsxs)(B,{children:[`Resets in `,Pe(re(t.id,s)/1e3)]}),(0,M.jsx)(G,{"aria-label":`${c?`replay`:`start`} sprint ${t.id}`,onClick:()=>m(ie),type:`button`,variant:`prestige`,children:c?`↻ Replay`:`Start`})]}),(0,M.jsxs)(B,{children:[`Your timer starts when you tap `,c?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,k.useState)(!1),c=(0,k.useId)(),l=(0,k.useId)(),u=(0,k.useRef)(null),d=(0,k.useRef)(null),f=(0,k.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,k.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,k.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,k.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,v=qe(t),y=o?(0,M.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,M.jsxs)(J,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,M.jsx)(B,{children:e.label})]}),(0,M.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,M.jsxs)(Me,{children:[(0,M.jsx)(V,{children:g.label}),(0,M.jsxs)(B,{children:[`Now `,b(_),` · `,v,` left`]})]}),(0,M.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>T(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,M.jsx)(Ne,{children:(0,M.jsx)(K,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,ee={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:v,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:y,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,M.jsxs)(ke,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,M.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,M.jsx)(w,{game:ee})]})},Ze=(e,t,n)=>{let[r,i]=(0,k.useState)({});return(0,k.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-BpzNiXAW.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,k.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:e,actions:t,afterSprints:n,onPick:c,onRunViewChange:l})=>{let[u,_]=(0,k.useState)(()=>Date.now()),[v,b]=(0,k.useState)(null),S=Ze(h(`10m`,u),h(`1h`,u),h(`10h`,u)),[w,T]=(0,k.useState)(null);(0,k.useEffect)(()=>{let e=window.setInterval(()=>_(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let E=r(e,u),{streak:D,repair:O,run:oe}=E,A=o(e,u,E),N=e=>`${e} Checkpoint${e===1?``:`s`} received`,P=y(e),I=P?a(e):[],R=e.daily.checkpoints??0,z=(t,n)=>{if(i[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${L(ne)} Factory speed`;if(!P)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??g(e,t);return`🎁 1 ${m[r-1]}`},V=v?e.daily.runs[v]:null,we=f.find(e=>e.id===v);(0,k.useLayoutEffect)(()=>{l?.(!!V)},[l,V]);let H=(0,k.useRef)(null),W=e=>{c?.(e),H.current=e,b(e)},[De,q]=(0,k.useState)(se),[J,Y]=(0,k.useState)(null),ke=e=>{t.dailyStart(e),W(e)},Ae=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??h(t.id,Date.now());q(j(t.id,r)),T({format:t,period:r,def:n?.def}),c?.(t.id),H.current=t.id},je=(t,n,r)=>{if(!n.wide){Ae(t);return}let i=e.daily.runs[t.id];q(j(t.id,i?.def.dateId??h(t.id,Date.now()))),n.show(r)},Me=(0,k.useRef)({}),Ne=ae(),X=(0,k.useRef)(w);X.current=w,(0,k.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??H.current;H.current=null,e&&Me.current[e]?.show(),T(null)},[Ne]);let Z=(e,t)=>q(j(e,t)),Fe=()=>w&&Ie(w,{close:()=>T(null)}),Ie=(n,{close:r,inPanel:i=!1})=>{let{format:a,period:o}=n,s=e.daily.runs[a.id],c=s?.def.dateId===o?s:null,l=o===h(a.id,u)&&!c?.pauseLocked,f=e.daily.results[o]?.[a.id];return(0,M.jsx)(Ye,{inPanel:i,autoPause:ie(e,a.id),current:l,def:c?.def??n.def??p(o,a.id),format:a,now:u,onAutoPause:e=>t.setTrialAutoPause(a.id,e),onClose:r,onRunAction:({kind:n,startedAt:i})=>!c||c.startedAt!==i?`This Sprint has already ended.`:n===`restart`&&!d(e,a.id,Date.now())?(_(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(n===`restart`?t.dailyRestart(a.id):(t.dailyForfeit(a.id),v===a.id&&b(null)),r(),null),onToggle:(e,n)=>t.dailyPlay(a.id,`automation`,{key:e,enabled:n}),onStart:e=>{let n=h(a.id,Date.now());n===o?(Object.keys(e).length?t.dailyStart(a.id,{period:o,automations:e}):t.dailyStart(a.id),W(a.id),r()):(_(Date.now()),i||T({format:a,period:n}))},period:o,result:f,reward:z(a.id,o),rewarded:!!e.daily.rewarded?.[`${o}|${a.id}`],run:c},`${a.id}|${o}`)};return(0,M.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,M.jsx)(Xe,{actions:t,format:we,onBack:()=>b(null),onDetails:()=>Ae(we),run:V}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(F,{children:[(0,M.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${oe}/10 unbroken Dailies`,children:[`🔥 `,D,D>0?` (+${L(D*s)} speed)`:``]}),(R>0||O)&&(0,M.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${L(R*.02)} speed)`:``]})]}),(0,M.jsx)(le,{"aria-label":`Last 10 Daily Sprints`,children:A.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ce[t],o=`${e}: ${i}${n>0?` · ${N(n)}`:``}`;return(0,M.jsxs)(ue,{$tone:a,"aria-label":o,title:o,children:[(0,M.jsx)(de,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,M.jsx)(fe,{"aria-hidden":`true`,children:`📍`})]},e)})}),O&&(0,M.jsx)(pe,{"aria-label":`sprint checkpoints`,children:(0,M.jsxs)(me,{"aria-label":`repair ${O.dates.length} missed ${O.dates.length===1?`day`:`days`} for ${O.cost}`,title:R<O.cost?`Not enough Checkpoints`:void 0,disabled:R<O.cost,$pulse:R>=O.cost,onClick:()=>t.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,O.cost]})}),(0,M.jsx)(ve,{children:f.map(t=>{let n=e.daily.runs[t.id],r=h(t.id,u),i=e.daily.results[r]?.[t.id],a=!n&&!i&&z(t.id,r),o=n&&(n.pauseLocked||n.def.dateId!==r),s=te(n,t.id,u),c=s?`Resume`:`Continue`,l=n?Je(n):0,d=!!(n||i),f=n?ee(n.def):S[t.id]?.period===r?S[t.id]:null;return(0,M.jsx)(x,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Me.current[t.id]=e,(0,M.jsxs)(_e,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,M.jsxs)(ye,{children:[(0,M.jsx)(be,{$formatId:t.id,children:t.cadenceLabel}),(0,M.jsxs)(B,{children:[`· `,ge[t.id]]}),(0,M.jsxs)(xe,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(re(t.id,u)/1e3)]})]}),(0,M.jsx)(Se,{children:f?.title??`${t.cadenceLabel} Sprint`}),(0,M.jsx)(Ce,{children:f?.hook??t.style}),(0,M.jsxs)(Te,{children:[(n||i||a)&&(0,M.jsx)(U,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,M.jsxs)(M.Fragment,{children:[o&&(0,M.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,M.jsxs)(`strong`,{children:[s?`Paused · `:``,l,`% · `,qe(n),` left`]})]}):i?(0,M.jsx)(Ke,{result:i}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`strong`,{children:`Not started`}),(0,M.jsx)(`br`,{}),(0,M.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:a})]})}),!n&&!i&&!a&&(0,M.jsx)(U,{children:`Not started`}),(0,M.jsxs)(Ee,{children:[d?(0,M.jsx)(K,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>je(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,M.jsx)(G,{$pulse:De[t.id]!==r,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>je(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,M.jsx)(G,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):ke(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,M.jsxs)(G,{"aria-label":`${c.toLowerCase()} sprint ${t.id}`,onClick:()=>W(t.id),type:`button`,variant:`primary`,children:[`▶ `,c]})]})]}),n&&(0,M.jsx)(Oe,{$formatId:t.id,$percent:l,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":l,role:`progressbar`,children:(0,M.jsx)(`span`,{})}),e.wide&&e.render((0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Qe,{formatId:t.id,onOpened:Z,period:n?.def.dateId??r}),Ie({format:t,period:n?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),I.length>0&&(0,M.jsx)(he,{"aria-label":`sprint rewards to claim`,children:I.map(e=>(0,M.jsxs)(k.Fragment,{children:[(0,M.jsxs)(`span`,{children:[`🎁 1 `,m[e.tier-1]]}),(0,M.jsx)(K,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>t.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,M.jsx)(K,{"aria-label":`spend reward ${e.key}`,onClick:()=>t.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),n]}),Fe(),(0,M.jsx)(C,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=v.aside`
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
`,tt=(0,M.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,M.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,M.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,k.useState)(!1),[i,a]=(0,k.useState)(null),o=i??f.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,M.jsx)(_,{defaultId:o,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,M.jsxs)(O,{children:[(0,M.jsx)(l,{title:`Arena`}),(0,M.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:a,onRunViewChange:r})]})})};export{nt as default};