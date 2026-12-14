import{$ as e,B as t,Cr as n,G as r,H as i,J as a,K as o,Q as s,S as c,U as l,Ur as u,V as d,Vr as f,W as p,Y as m,Z as h,Zn as g,_,et as v,g as y,h as b,lr as x,m as S,mi as C,nt as ee,q as te,ri as w,rt as ne,t as T,tt as E,vi as D,vr as O,y as re,yi as k}from"./index-ZuFRzkA6.js";import{RootDiv as A}from"./ChallengesPage-6xt87kgD.js";import{t as ie}from"./Switch-DIpZ_eT8.js";var j=k(D(),1),M=`tens_sprints_opened`,ae=()=>{try{let e=JSON.parse(localStorage.getItem(M)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...ae(),[e]:t};try{localStorage.setItem(M,JSON.stringify(n))}catch{}return n},P=n(),F=C.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,I=C.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,L=C.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,oe={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},se=C.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ce=C.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,le=C.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ue=C.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,de=C.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,fe=C(O)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,pe=C.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=C(I).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,_e=C(b)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ve=C.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ye=C.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,be=C.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=C.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,xe=C(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=C.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Se=C(V).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Ce=C(B).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,we=C.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,H=C.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Te=C.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=C.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=C.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ee=C(W)`
  margin-inline-start: auto;
`,G=C(O)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,K=C(O)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,De=C(O)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,Oe=C.div`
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
`,q=C.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,J=C.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Y=C(O)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,ke=C.div`
  display: flex;
  flex-direction: column;
`,Ae=C.section`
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
`,je=C.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=C.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=C.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=C(O)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=C.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=C.button`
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
`,Re=({def:e,isOn:n,onToggle:r})=>{let i=new Set(e.automations??[]);return Fe.map(e=>{let a=t.filter(t=>t.group===e.id);return(0,P.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,P.jsx)(q,{as:`span`,children:e.title}),a.map(t=>{let a=i.has(t.key),o=a&&n(t.key),s=`${e.title} ${t.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,P.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>r(t.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[t.label,!a&&(0,P.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,P.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,P.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},t.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,P.jsxs)(P.Fragment,{children:[i.length>0&&(0,P.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,P.jsx)($,{children:`Conditions`}),(0,P.jsx)(we,{children:i.map(e=>(0,P.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,P.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${x(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=C.dialog`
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
`,Ue=C.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=C.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=C.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=C(F).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=C(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(s(e)*100),Ye=({format:t,def:n,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:u,inPanel:d=!1,onAutoPause:f,onClose:p,onStart:m,onRunAction:h,onToggle:g})=>{let _=(0,j.useRef)(null),y=(0,j.useRef)(null),b=(0,j.useRef)(null),x=(0,j.useRef)(null),[S,C]=(0,j.useState)(null),[w,ne]=(0,j.useState)(``),[T,D]=(0,j.useState)({}),O=!l&&i?e(r,t.id):{},re=e=>l?E(l.game,e):T[e]??O[e]??!1,k=(e,t)=>{l?g(e,t):D(n=>({...n,[e]:t}))},A=!!(S&&l?.startedAt===S.startedAt),M=S?.kind===`restart`,ae=ee(l,t.id,s),N=M?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{if(d)return;let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),y.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[d]),(0,j.useLayoutEffect)(()=>{A&&b.current?.focus()},[A]),(0,j.useLayoutEffect)(()=>{w&&x.current?.focus()},[w]);let F=()=>{A?(C(null),y.current.focus()):p()},I=()=>{let e=h(S);if(C(null),e)ne(e);else if(d){y.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,j.useRef)(null);(0,j.useEffect)(()=>{let e=L.current;if(!d||!A||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),C(null),y.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[d,A]);let oe=d?{ref:L}:{"aria-label":`${t.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:_,role:`dialog`};return(0,P.jsxs)(d?Ue:He,{...oe,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(We,{$formatId:t.id,ref:y,tabIndex:-1,children:v(n).title}),(0,P.jsxs)(B,{children:[t.cadenceLabel,` Sprint · `,t.label,!i&&` · from ${r}`]})]}),!d&&(0,P.jsx)(X,{"aria-label":`Close Sprint details`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Objective`}),(0,P.jsx)(V,{children:n.objective.label})]}),(i||l)&&(0,P.jsx)(ze,{def:n,formatId:t.id,isOn:re,onToggle:k}),(a||i&&l)&&(0,P.jsxs)(Q,{children:[a&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)($,{children:`Reward`}),(0,P.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&l&&(0,P.jsxs)(B,{children:[`Resets in `,Pe(te(t.id,s)/1e3)]})]}),(0,P.jsx)(Q,{children:(0,P.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,P.jsx)($,{children:`Auto-pause`}),(0,P.jsx)(ie,{$on:u,"aria-label":`Auto-pause sprint ${t.id}`,"aria-pressed":u,onClick:()=>f(!u)})]})}),l?(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`This run`}),(0,P.jsx)(U,{children:(0,P.jsxs)(`strong`,{children:[ae?`Paused · `:``,Je(l),`% · `,qe(l),` left`]})}),!i&&(0,P.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,P.jsx)(q,{ref:x,role:`status`,tabIndex:-1,children:w}),A?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,P.jsxs)(B,{children:[`This run’s progress is lost`,M?` and a fresh run starts.`:`.`]}),(0,P.jsxs)(W,{children:[(0,P.jsx)(G,{ref:b,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,P.jsx)(G,{onClick:I,type:`button`,variant:M?`prestige`:`danger`,children:N})]})]}):(0,P.jsxs)(W,{children:[i&&(0,P.jsx)(De,{"aria-label":`restart sprint ${t.id}`,onClick:()=>C({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,P.jsx)(De,{"aria-label":`forfeit sprint ${t.id}`,onClick:()=>C({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,P.jsxs)(P.Fragment,{children:[c&&(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Result`}),(0,P.jsx)(U,{$won:c.lastOutcome===`won`,children:(0,P.jsx)(Ke,{result:c})})]}),i&&(0,P.jsxs)(Ge,{children:[(0,P.jsxs)(Te,{children:[(0,P.jsxs)(B,{children:[`Resets in `,Pe(te(t.id,s)/1e3)]}),(0,P.jsx)(G,{"aria-label":`${c?`replay`:`start`} sprint ${t.id}`,onClick:()=>m(T),type:`button`,variant:`prestige`,children:c?`↻ Replay`:`Start`})]}),(0,P.jsxs)(B,{children:[`Your timer starts when you tap `,c?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,j.useState)(!1),c=(0,j.useId)(),l=(0,j.useId)(),u=(0,j.useRef)(null),d=(0,j.useRef)(null),f=(0,j.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,j.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,j.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,j.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,v=qe(t),y=o?(0,P.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,P.jsx)(B,{children:e.label})]}),(0,P.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Me,{children:[(0,P.jsx)(V,{children:g.label}),(0,P.jsxs)(B,{children:[`Now `,x(_),` · `,v,` left`]})]}),(0,P.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>E(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,P.jsx)(Ne,{children:(0,P.jsx)(K,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,b={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:v,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:y,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,P.jsxs)(ke,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,P.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,P.jsx)(T,{game:b})]})},Ze=(e,t,n)=>{let[r,i]=(0,j.useState)({});return(0,j.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-BvJ7zwJJ.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,j.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:e,actions:t,afterSprints:n,onPick:s,onRunViewChange:c})=>{let[_,b]=(0,j.useState)(()=>Date.now()),[x,C]=(0,j.useState)(null),T=Ze(m(`10m`,_),m(`1h`,_),m(`10h`,_)),[E,D]=(0,j.useState)(null);(0,j.useEffect)(()=>{let e=window.setInterval(()=>b(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let O=r(e,_),{streak:k,repair:A,run:ie}=O,M=o(e,_,O),F=e=>`${e} Checkpoint${e===1?``:`s`} received`,I=g(e),pe=I?a(e):[],R=e.daily.checkpoints??0,z=(t,n)=>{if(i[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(w)} Factory speed`;if(!I)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??h(e,t);return`🎁 1 ${f[r-1]}`},V=x?e.daily.runs[x]:null,we=d.find(e=>e.id===x);(0,j.useLayoutEffect)(()=>{c?.(!!V)},[c,V]);let H=(0,j.useRef)(null),W=e=>{s?.(e),H.current=e,C(e)},[De,q]=(0,j.useState)(ae),[J,Y]=(0,j.useState)(null),ke=e=>{t.dailyStart(e),W(e)},Ae=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??m(t.id,Date.now());q(N(t.id,r)),D({format:t,period:r,def:n?.def}),s?.(t.id),H.current=t.id},je=(t,n,r)=>{if(!n.wide){Ae(t);return}let i=e.daily.runs[t.id];q(N(t.id,i?.def.dateId??m(t.id,Date.now()))),n.show(r)},Me=(0,j.useRef)({}),Ne=re(),X=(0,j.useRef)(E);X.current=E,(0,j.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??H.current;H.current=null,e&&Me.current[e]?.show(),D(null)},[Ne]);let Z=(e,t)=>q(N(e,t)),Fe=()=>E&&Ie(E,{close:()=>D(null)}),Ie=(n,{close:r,inPanel:i=!1})=>{let{format:a,period:o}=n,s=e.daily.runs[a.id],c=s?.def.dateId===o?s:null,u=o===m(a.id,_)&&!c?.pauseLocked,d=e.daily.results[o]?.[a.id];return(0,P.jsx)(Ye,{inPanel:i,autoPause:ne(e,a.id),current:u,def:c?.def??n.def??p(o,a.id),format:a,now:_,onAutoPause:e=>t.setTrialAutoPause(a.id,e),onClose:r,onRunAction:({kind:n,startedAt:i})=>!c||c.startedAt!==i?`This Sprint has already ended.`:n===`restart`&&!l(e,a.id,Date.now())?(b(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(n===`restart`?t.dailyRestart(a.id):(t.dailyForfeit(a.id),x===a.id&&C(null)),r(),null),onToggle:(e,n)=>t.dailyPlay(a.id,`automation`,{key:e,enabled:n}),onStart:e=>{let n=m(a.id,Date.now());n===o?(Object.keys(e).length?t.dailyStart(a.id,{period:o,automations:e}):t.dailyStart(a.id),W(a.id),r()):(b(Date.now()),i||D({format:a,period:n}))},period:o,result:d,reward:z(a.id,o),rewarded:!!e.daily.rewarded?.[`${o}|${a.id}`],run:c},`${a.id}|${o}`)};return(0,P.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,P.jsx)(Xe,{actions:t,format:we,onBack:()=>C(null),onDetails:()=>Ae(we),run:V}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(L,{children:[(0,P.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${ie}/10 unbroken Dailies`,children:[`🔥 `,k,k>0?` (+${he(k*u)} speed)`:``]}),(R>0||A)&&(0,P.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,P.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:M.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${F(n)}`:``}`;return(0,P.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,P.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,P.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),A&&(0,P.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,P.jsxs)(fe,{"aria-label":`repair ${A.dates.length} missed ${A.dates.length===1?`day`:`days`} for ${A.cost}`,title:R<A.cost?`Not enough Checkpoints`:void 0,disabled:R<A.cost,$pulse:R>=A.cost,onClick:()=>t.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,A.cost]})}),(0,P.jsx)(ve,{children:d.map(t=>{let n=e.daily.runs[t.id],r=m(t.id,_),i=e.daily.results[r]?.[t.id],a=!n&&!i&&z(t.id,r),o=n&&(n.pauseLocked||n.def.dateId!==r),s=ee(n,t.id,_),c=s?`Resume`:`Continue`,l=n?Je(n):0,u=!!(n||i),d=n?v(n.def):T[t.id]?.period===r?T[t.id]:null;return(0,P.jsx)(y,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Me.current[t.id]=e,(0,P.jsxs)(_e,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,P.jsxs)(ye,{children:[(0,P.jsx)(be,{$formatId:t.id,children:t.cadenceLabel}),(0,P.jsxs)(B,{children:[`· `,ge[t.id]]}),(0,P.jsxs)(xe,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(te(t.id,_)/1e3)]})]}),(0,P.jsx)(Se,{children:d?.title??`${t.cadenceLabel} Sprint`}),(0,P.jsx)(Ce,{children:d?.hook??t.style}),(0,P.jsxs)(Te,{children:[(n||i||a)&&(0,P.jsx)(U,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,P.jsxs)(P.Fragment,{children:[o&&(0,P.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,P.jsxs)(`strong`,{children:[s?`Paused · `:``,l,`% · `,qe(n),` left`]})]}):i?(0,P.jsx)(Ke,{result:i}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:`Not started`}),(0,P.jsx)(`br`,{}),(0,P.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:a})]})}),!n&&!i&&!a&&(0,P.jsx)(U,{children:`Not started`}),(0,P.jsxs)(Ee,{children:[u?(0,P.jsx)(K,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>je(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,P.jsx)(G,{$pulse:De[t.id]!==r,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>je(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,P.jsx)(G,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):ke(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,P.jsxs)(G,{"aria-label":`${c.toLowerCase()} sprint ${t.id}`,onClick:()=>W(t.id),type:`button`,variant:`primary`,children:[`▶ `,c]})]})]}),n&&(0,P.jsx)(Oe,{$formatId:t.id,$percent:l,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":l,role:`progressbar`,children:(0,P.jsx)(`span`,{})}),e.wide&&e.render((0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Qe,{formatId:t.id,onOpened:Z,period:n?.def.dateId??r}),Ie({format:t,period:n?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),pe.length>0&&(0,P.jsx)(me,{"aria-label":`sprint rewards to claim`,children:pe.map(e=>(0,P.jsxs)(j.Fragment,{children:[(0,P.jsxs)(`span`,{children:[`🎁 1 `,f[e.tier-1]]}),(0,P.jsx)(K,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>t.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,P.jsx)(K,{"aria-label":`spend reward ${e.key}`,onClick:()=>t.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),n]}),Fe(),(0,P.jsx)(S,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=C.aside`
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
`,tt=(0,P.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,j.useState)(!1),[i,a]=(0,j.useState)(null),o=i??d.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,P.jsx)(_,{defaultId:o,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,P.jsxs)(A,{children:[(0,P.jsx)(c,{title:`Arena`}),(0,P.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:a,onRunViewChange:r})]})})};export{nt as default};