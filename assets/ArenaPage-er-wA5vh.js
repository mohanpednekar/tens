import{$ as e,C as t,E as n,G as r,Ir as i,J as a,K as o,Mt as s,Q as c,Qr as l,Rr as u,W as d,X as f,Y as p,Z as m,_i as h,at as g,b as _,di as v,it as y,mr as b,nt as x,ot as ee,q as te,rr as S,rt as C,st as w,t as T,tt as ne,v as re,vi as E,x as D,y as O,zt as k}from"./index-CZHxv2O-.js";import{RootDiv as A}from"./ChallengesPage-CsNxFrBz.js";import{t as ie}from"./Switch-Dj9JsAIQ.js";var j=E(h(),1),M=`tens_sprints_opened`,ae=()=>{try{let e=JSON.parse(localStorage.getItem(M)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...ae(),[e]:t};try{localStorage.setItem(M,JSON.stringify(n))}catch{}return n},P=k(),F=v.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,I=v.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,L=v.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,oe={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},se=v.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ce=v.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,le=v.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ue=v.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,de=v.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,fe=v(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,pe=v.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=v(I).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,_e=v(O)`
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
`,G=v(s)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,K=v(s)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,De=v(s)`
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
`,Y=v(s)`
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
`,X=v(s)`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=d.filter(t=>t.group===e.id);return(0,P.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,P.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,P.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,P.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,P.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,P.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,P.jsxs)(P.Fragment,{children:[i.length>0&&(0,P.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,P.jsx)($,{children:`Conditions`}),(0,P.jsx)(we,{children:i.map(e=>(0,P.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,P.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${b(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=v.dialog`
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
`,$=v(F).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=v(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(x(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:d,onClose:f,onStart:p,onRunAction:h,onToggle:_})=>{let v=(0,j.useRef)(null),b=(0,j.useRef)(null),x=(0,j.useRef)(null),te=(0,j.useRef)(null),[S,w]=(0,j.useState)(null),[T,ne]=(0,j.useState)(``),[re,E]=(0,j.useState)({}),D=!c&&r?C(n,e.id):{},O=e=>c?g(c.game,e):re[e]??D[e]??!1,k=(e,t)=>{c?_(e,t):E(n=>({...n,[e]:t}))},A=!!(S&&c?.startedAt===S.startedAt),M=S?.kind===`restart`,ae=ee(c,e.id,o),N=M?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{if(u)return;let e=v.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,j.useLayoutEffect)(()=>{A&&x.current?.focus()},[A]),(0,j.useLayoutEffect)(()=>{T&&te.current?.focus()},[T]);let F=()=>{A?(w(null),b.current.focus()):f()},I=()=>{let e=h(S);if(w(null),e)ne(e);else if(u){b.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,j.useRef)(null);(0,j.useEffect)(()=>{let e=L.current;if(!u||!A||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),b.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,A]);let oe=u?{ref:L}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:v,role:`dialog`};return(0,P.jsxs)(u?Ue:He,{...oe,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(We,{$formatId:e.id,ref:b,tabIndex:-1,children:y(t).title}),(0,P.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,P.jsx)(X,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Objective`}),(0,P.jsx)(V,{children:t.objective.label})]}),(r||c)&&(0,P.jsx)(ze,{def:t,formatId:e.id,isOn:O,onToggle:k}),(i||r&&c)&&(0,P.jsxs)(Q,{children:[i&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)($,{children:`Reward`}),(0,P.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,P.jsxs)(B,{children:[`Resets in `,Pe(m(e.id,o)/1e3)]})]}),(0,P.jsx)(Q,{children:(0,P.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,P.jsx)($,{children:`Auto-pause`}),(0,P.jsx)(ie,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>d(!l)})]})}),c?(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`This run`}),(0,P.jsx)(U,{children:(0,P.jsxs)(`strong`,{children:[ae?`Paused · `:``,Je(c),`% · `,qe(c),` left`]})}),!r&&(0,P.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,P.jsx)(q,{ref:te,role:`status`,tabIndex:-1,children:T}),A?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,P.jsxs)(B,{children:[`This run’s progress is lost`,M?` and a fresh run starts.`:`.`]}),(0,P.jsxs)(W,{children:[(0,P.jsx)(G,{ref:x,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,P.jsx)(G,{onClick:I,type:`button`,variant:M?`prestige`:`danger`,children:N})]})]}):(0,P.jsxs)(W,{children:[r&&(0,P.jsx)(De,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,P.jsx)(De,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,P.jsxs)(P.Fragment,{children:[s&&(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Result`}),(0,P.jsx)(U,{$won:s.lastOutcome===`won`,children:(0,P.jsx)(Ke,{result:s})})]}),r&&(0,P.jsxs)(Ge,{children:[(0,P.jsxs)(Te,{children:[(0,P.jsxs)(B,{children:[`Resets in `,Pe(m(e.id,o)/1e3)]}),(0,P.jsx)(G,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>p(re),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,P.jsxs)(B,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,j.useState)(!1),c=(0,j.useId)(),l=(0,j.useId)(),u=(0,j.useRef)(null),d=(0,j.useRef)(null),f=(0,j.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,j.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,j.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,j.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),_=t.def.objective??{label:``,target:0},v=t.metrics?.[_.key]??0,y=qe(t),x=o?(0,P.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,P.jsxs)(J,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,P.jsx)(B,{children:e.label})]}),(0,P.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Me,{children:[(0,P.jsx)(V,{children:_.label}),(0,P.jsxs)(B,{children:[`Now `,b(v),` · `,y,` left`]})]}),(0,P.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>g(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,P.jsx)(Ne,{children:(0,P.jsx)(K,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,ee={state:t.game,goal:{percent:h,label:`${h}% · ${_.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${_.label}`,panel:x,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,P.jsxs)(ke,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,P.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,P.jsx)(T,{game:ee})]})},Ze=(e,t,n)=>{let[r,i]=(0,j.useState)({});return(0,j.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-CImIApPS.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,j.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:n,actions:s,afterSprints:d,onPick:h,onRunViewChange:g})=>{let[v,b]=(0,j.useState)(()=>Date.now()),[x,C]=(0,j.useState)(null),T=Ze(e(`10m`,v),e(`1h`,v),e(`10h`,v)),[E,D]=(0,j.useState)(null);(0,j.useEffect)(()=>{let e=window.setInterval(()=>b(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let O=p(n,v),{streak:k,repair:A,run:ie}=O,M=f(n,v,O),F=e=>`${e} Checkpoint${e===1?``:`s`} received`,I=S(n),pe=I?c(n):[],R=n.daily.checkpoints??0,z=(e,t)=>{if(o[e]===`monthlySpeed`)return n.daily.rewarded?.[`${t}|${e}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(l)} Factory speed`;if(!I)return null;let r=n.daily.rewardTiers?.[`${t}|${e}`]??ne(n,e);return`🎁 1 ${i[r-1]}`},V=x?n.daily.runs[x]:null,we=r.find(e=>e.id===x);(0,j.useLayoutEffect)(()=>{g?.(!!V)},[g,V]);let H=(0,j.useRef)(null),W=e=>{h?.(e),H.current=e,C(e)},[De,q]=(0,j.useState)(ae),[J,Y]=(0,j.useState)(null),ke=e=>{s.dailyStart(e),W(e)},Ae=t=>{let r=n.daily.runs[t.id],i=r?.def.dateId??e(t.id,Date.now());q(N(t.id,i)),D({format:t,period:i,def:r?.def}),h?.(t.id),H.current=t.id},je=(t,r,i)=>{if(!r.wide){Ae(t);return}let a=n.daily.runs[t.id];q(N(t.id,a?.def.dateId??e(t.id,Date.now()))),r.show(i)},Me=(0,j.useRef)({}),Ne=t(),X=(0,j.useRef)(E);X.current=E,(0,j.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??H.current;H.current=null,e&&Me.current[e]?.show(),D(null)},[Ne]);let Z=(e,t)=>q(N(e,t)),Fe=()=>E&&Ie(E,{close:()=>D(null)}),Ie=(t,{close:r,inPanel:i=!1})=>{let{format:o,period:c}=t,l=n.daily.runs[o.id],u=l?.def.dateId===c?l:null,d=c===e(o.id,v)&&!u?.pauseLocked,f=n.daily.results[c]?.[o.id];return(0,P.jsx)(Ye,{inPanel:i,autoPause:w(n,o.id),current:d,def:u?.def??t.def??a(c,o.id),format:o,now:v,onAutoPause:e=>s.setTrialAutoPause(o.id,e),onClose:r,onRunAction:({kind:e,startedAt:t})=>!u||u.startedAt!==t?`This Sprint has already ended.`:e===`restart`&&!te(n,o.id,Date.now())?(b(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?s.dailyRestart(o.id):(s.dailyForfeit(o.id),x===o.id&&C(null)),r(),null),onToggle:(e,t)=>s.dailyPlay(o.id,`automation`,{key:e,enabled:t}),onStart:t=>{let n=e(o.id,Date.now());n===c?(Object.keys(t).length?s.dailyStart(o.id,{period:c,automations:t}):s.dailyStart(o.id),W(o.id),r()):(b(Date.now()),i||D({format:o,period:n}))},period:c,result:f,reward:z(o.id,c),rewarded:!!n.daily.rewarded?.[`${c}|${o.id}`],run:u},`${o.id}|${c}`)};return(0,P.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,P.jsx)(Xe,{actions:s,format:we,onBack:()=>C(null),onDetails:()=>Ae(we),run:V}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(L,{children:[(0,P.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${ie}/10 unbroken Dailies`,children:[`🔥 `,k,k>0?` (+${he(k*u)} speed)`:``]}),(R>0||A)&&(0,P.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,P.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:M.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${F(n)}`:``}`;return(0,P.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,P.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,P.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),A&&(0,P.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,P.jsxs)(fe,{"aria-label":`repair ${A.dates.length} missed ${A.dates.length===1?`day`:`days`} for ${A.cost}`,title:R<A.cost?`Not enough Checkpoints`:void 0,disabled:R<A.cost,$pulse:R>=A.cost,onClick:()=>s.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,A.cost]})}),(0,P.jsx)(ve,{children:r.map(t=>{let r=n.daily.runs[t.id],i=e(t.id,v),a=n.daily.results[i]?.[t.id],o=!r&&!a&&z(t.id,i),s=r&&(r.pauseLocked||r.def.dateId!==i),c=ee(r,t.id,v),l=c?`Resume`:`Continue`,u=r?Je(r):0,d=!!(r||a),f=r?y(r.def):T[t.id]?.period===i?T[t.id]:null;return(0,P.jsx)(_,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Me.current[t.id]=e,(0,P.jsxs)(_e,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,P.jsxs)(ye,{children:[(0,P.jsx)(be,{$formatId:t.id,children:t.cadenceLabel}),(0,P.jsxs)(B,{children:[`· `,ge[t.id]]}),(0,P.jsxs)(xe,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(m(t.id,v)/1e3)]})]}),(0,P.jsx)(Se,{children:f?.title??`${t.cadenceLabel} Sprint`}),(0,P.jsx)(Ce,{children:f?.hook??t.style}),(0,P.jsxs)(Te,{children:[(r||a||o)&&(0,P.jsx)(U,{$won:a?.lastOutcome===`won`&&!r,children:r?(0,P.jsxs)(P.Fragment,{children:[s&&(0,P.jsxs)(B,{children:[`From `,r.def.dateId,` · `]}),(0,P.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,qe(r),` left`]})]}):a?(0,P.jsx)(Ke,{result:a}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:`Not started`}),(0,P.jsx)(`br`,{}),(0,P.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})]})}),!r&&!a&&!o&&(0,P.jsx)(U,{children:`Not started`}),(0,P.jsxs)(Ee,{children:[d?(0,P.jsx)(K,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>je(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,P.jsx)(G,{$pulse:De[t.id]!==i,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>je(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!r&&a&&(0,P.jsx)(G,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):ke(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),r&&(0,P.jsxs)(G,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>W(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),r&&(0,P.jsx)(Oe,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,P.jsx)(`span`,{})}),e.wide&&e.render((0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Qe,{formatId:t.id,onOpened:Z,period:r?.def.dateId??i}),Ie({format:t,period:r?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),pe.length>0&&(0,P.jsx)(me,{"aria-label":`sprint rewards to claim`,children:pe.map(e=>(0,P.jsxs)(j.Fragment,{children:[(0,P.jsxs)(`span`,{children:[`🎁 1 `,i[e.tier-1]]}),(0,P.jsx)(K,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>s.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,P.jsx)(K,{"aria-label":`spend reward ${e.key}`,onClick:()=>s.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),d]}),Fe(),(0,P.jsx)(re,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=v.aside`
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
`,tt=(0,P.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[i,a]=(0,j.useState)(!1),[o,s]=(0,j.useState)(null),c=o??r.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,P.jsx)(D,{defaultId:c,enabled:t&&!i,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,P.jsxs)(A,{children:[(0,P.jsx)(n,{title:`Arena`}),(0,P.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:s,onRunViewChange:a})]})})};export{nt as default};