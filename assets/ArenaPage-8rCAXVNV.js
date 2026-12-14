import{$ as e,C as t,Dt as n,E as r,G as i,H as a,J as o,K as s,Nr as c,Pt as l,Qn as u,U as d,W as f,X as p,Y as m,Z as h,at as g,b as _,et as v,fi as y,it as ee,jr as b,lr as x,nt as te,oi as S,pi as C,q as ne,qr as re,rt as w,t as T,tt as E,v as ie,x as D,y as O}from"./index-KZYUpXHU.js";import{RootDiv as k}from"./ChallengesPage-BRAYK4MM.js";import{t as ae}from"./Switch-BJDyw0-5.js";var A=C(y(),1),j=`tens_sprints_opened`,oe=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},M=(e,t)=>{let n={...oe(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},N=l(),P=S.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,F=S.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,I=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,se={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},ce=S.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,le=S.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ue=S.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,de=S.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,fe=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,pe=S(n)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,L=S.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=S(F).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,_e=S(O)`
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
`,G=S(n)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,K=S(n)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,De=S(n)`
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
`,Y=S(n)`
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
`,X=S(n)`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=a.filter(t=>t.group===e.id);return(0,N.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,N.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,N.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,N.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,N.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,N.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,N.jsxs)(N.Fragment,{children:[i.length>0&&(0,N.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,N.jsx)($,{children:`Conditions`}),(0,N.jsx)(we,{children:i.map(e=>(0,N.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,N.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${x(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=S.dialog`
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
`,$=S(P).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=S(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(v(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:d,onClose:f,onStart:p,onRunAction:h,onToggle:g})=>{let _=(0,A.useRef)(null),v=(0,A.useRef)(null),y=(0,A.useRef)(null),b=(0,A.useRef)(null),[x,S]=(0,A.useState)(null),[C,ne]=(0,A.useState)(``),[re,T]=(0,A.useState)({}),ie=!c&&r?E(n,e.id):{},D=e=>c?w(c.game,e):re[e]??ie[e]??!1,O=(e,t)=>{c?g(e,t):T(n=>({...n,[e]:t}))},k=!!(x&&c?.startedAt===x.startedAt),j=x?.kind===`restart`,oe=ee(c,e.id,o),M=j?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{if(u)return;let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,A.useLayoutEffect)(()=>{k&&y.current?.focus()},[k]),(0,A.useLayoutEffect)(()=>{C&&b.current?.focus()},[C]);let P=()=>{k?(S(null),v.current.focus()):f()},F=()=>{let e=h(x);if(S(null),e)ne(e);else if(u){v.current?.focus();let e=I.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},I=(0,A.useRef)(null);(0,A.useEffect)(()=>{let e=I.current;if(!u||!k||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),S(null),v.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,k]);let se=u?{ref:I}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),P()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&P()},ref:_,role:`dialog`};return(0,N.jsxs)(u?Ue:He,{...se,children:[(0,N.jsxs)(J,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(We,{$formatId:e.id,ref:v,tabIndex:-1,children:te(t).title}),(0,N.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,N.jsx)(X,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Objective`}),(0,N.jsx)(V,{children:t.objective.label})]}),(r||c)&&(0,N.jsx)(ze,{def:t,formatId:e.id,isOn:D,onToggle:O}),(i||r&&c)&&(0,N.jsxs)(Q,{children:[i&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)($,{children:`Reward`}),(0,N.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,N.jsxs)(B,{children:[`Resets in `,Pe(m(e.id,o)/1e3)]})]}),(0,N.jsx)(Q,{children:(0,N.jsxs)(L,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,N.jsx)($,{children:`Auto-pause`}),(0,N.jsx)(ae,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>d(!l)})]})}),c?(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`This run`}),(0,N.jsx)(U,{children:(0,N.jsxs)(`strong`,{children:[oe?`Paused · `:``,Je(c),`% · `,qe(c),` left`]})}),!r&&(0,N.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),C&&(0,N.jsx)(q,{ref:b,role:`status`,tabIndex:-1,children:C}),k?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`strong`,{children:[M,` this Sprint?`]}),(0,N.jsxs)(B,{children:[`This run’s progress is lost`,j?` and a fresh run starts.`:`.`]}),(0,N.jsxs)(W,{children:[(0,N.jsx)(G,{ref:y,onClick:P,type:`button`,variant:`neutral`,children:`Cancel`}),(0,N.jsx)(G,{onClick:F,type:`button`,variant:j?`prestige`:`danger`,children:M})]})]}):(0,N.jsxs)(W,{children:[r&&(0,N.jsx)(De,{"aria-label":`restart sprint ${e.id}`,onClick:()=>S({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,N.jsx)(De,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>S({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,N.jsxs)(N.Fragment,{children:[s&&(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Result`}),(0,N.jsx)(U,{$won:s.lastOutcome===`won`,children:(0,N.jsx)(Ke,{result:s})})]}),r&&(0,N.jsxs)(Ge,{children:[(0,N.jsxs)(Te,{children:[(0,N.jsxs)(B,{children:[`Resets in `,Pe(m(e.id,o)/1e3)]}),(0,N.jsx)(G,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>p(re),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,N.jsxs)(B,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,A.useState)(!1),c=(0,A.useId)(),l=(0,A.useId)(),u=(0,A.useRef)(null),d=(0,A.useRef)(null),f=(0,A.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,A.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,A.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,A.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,v=qe(t),y=o?(0,N.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,N.jsxs)(J,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,N.jsx)(B,{children:e.label})]}),(0,N.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Me,{children:[(0,N.jsx)(V,{children:g.label}),(0,N.jsxs)(B,{children:[`Now `,x(_),` · `,v,` left`]})]}),(0,N.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>w(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,N.jsx)(Ne,{children:(0,N.jsx)(K,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,ee={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:v,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:y,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,N.jsxs)(ke,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,N.jsx)(Y,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,N.jsx)(T,{game:ee})]})},Ze=(e,t,n)=>{let[r,i]=(0,A.useState)({});return(0,A.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-CXn_7Usw.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,A.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:n,actions:r,afterSprints:a,onPick:l,onRunViewChange:v})=>{let[y,x]=(0,A.useState)(()=>Date.now()),[S,C]=(0,A.useState)(null),w=Ze(h(`10m`,y),h(`1h`,y),h(`10h`,y)),[T,E]=(0,A.useState)(null);(0,A.useEffect)(()=>{let e=window.setInterval(()=>x(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let D=ne(n,y),{streak:O,repair:k,run:ae}=D,j=o(n,y,D),P=e=>`${e} Checkpoint${e===1?``:`s`} received`,F=u(n),L=F?p(n):[],R=n.daily.checkpoints??0,z=(t,r)=>{if(f[t]===`monthlySpeed`)return n.daily.rewarded?.[`${r}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(re)} Factory speed`;if(!F)return null;let i=n.daily.rewardTiers?.[`${r}|${t}`]??e(n,t);return`🎁 1 ${b[i-1]}`},V=S?n.daily.runs[S]:null,we=d.find(e=>e.id===S);(0,A.useLayoutEffect)(()=>{v?.(!!V)},[v,V]);let H=(0,A.useRef)(null),W=e=>{l?.(e),H.current=e,C(e)},[De,q]=(0,A.useState)(oe),[J,Y]=(0,A.useState)(null),ke=e=>{r.dailyStart(e),W(e)},Ae=e=>{let t=n.daily.runs[e.id],r=t?.def.dateId??h(e.id,Date.now());q(M(e.id,r)),E({format:e,period:r,def:t?.def}),l?.(e.id),H.current=e.id},je=(e,t,r)=>{if(!t.wide){Ae(e);return}let i=n.daily.runs[e.id];q(M(e.id,i?.def.dateId??h(e.id,Date.now()))),t.show(r)},Me=(0,A.useRef)({}),Ne=t(),X=(0,A.useRef)(T);X.current=T,(0,A.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??H.current;H.current=null,e&&Me.current[e]?.show(),E(null)},[Ne]);let Z=(e,t)=>q(M(e,t)),Fe=()=>T&&Ie(T,{close:()=>E(null)}),Ie=(e,{close:t,inPanel:a=!1})=>{let{format:o,period:c}=e,l=n.daily.runs[o.id],u=l?.def.dateId===c?l:null,d=c===h(o.id,y)&&!u?.pauseLocked,f=n.daily.results[c]?.[o.id];return(0,N.jsx)(Ye,{inPanel:a,autoPause:g(n,o.id),current:d,def:u?.def??e.def??s(c,o.id),format:o,now:y,onAutoPause:e=>r.setTrialAutoPause(o.id,e),onClose:t,onRunAction:({kind:e,startedAt:a})=>!u||u.startedAt!==a?`This Sprint has already ended.`:e===`restart`&&!i(n,o.id,Date.now())?(x(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?r.dailyRestart(o.id):(r.dailyForfeit(o.id),S===o.id&&C(null)),t(),null),onToggle:(e,t)=>r.dailyPlay(o.id,`automation`,{key:e,enabled:t}),onStart:e=>{let n=h(o.id,Date.now());n===c?(Object.keys(e).length?r.dailyStart(o.id,{period:c,automations:e}):r.dailyStart(o.id),W(o.id),t()):(x(Date.now()),a||E({format:o,period:n}))},period:c,result:f,reward:z(o.id,c),rewarded:!!n.daily.rewarded?.[`${c}|${o.id}`],run:u},`${o.id}|${c}`)};return(0,N.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,N.jsx)(Xe,{actions:r,format:we,onBack:()=>C(null),onDetails:()=>Ae(we),run:V}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(I,{children:[(0,N.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${ae}/10 unbroken Dailies`,children:[`🔥 `,O,O>0?` (+${he(O*c)} speed)`:``]}),(R>0||k)&&(0,N.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,N.jsx)(ce,{"aria-label":`Last 10 Daily Sprints`,children:j.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=se[t],o=`${e}: ${i}${n>0?` · ${P(n)}`:``}`;return(0,N.jsxs)(le,{$tone:a,"aria-label":o,title:o,children:[(0,N.jsx)(ue,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,N.jsx)(de,{"aria-hidden":`true`,children:`📍`})]},e)})}),k&&(0,N.jsx)(fe,{"aria-label":`sprint checkpoints`,children:(0,N.jsxs)(pe,{"aria-label":`repair ${k.dates.length} missed ${k.dates.length===1?`day`:`days`} for ${k.cost}`,title:R<k.cost?`Not enough Checkpoints`:void 0,disabled:R<k.cost,$pulse:R>=k.cost,onClick:()=>r.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,k.cost]})}),(0,N.jsx)(ve,{children:d.map(e=>{let t=n.daily.runs[e.id],r=h(e.id,y),i=n.daily.results[r]?.[e.id],a=!t&&!i&&z(e.id,r),o=t&&(t.pauseLocked||t.def.dateId!==r),s=ee(t,e.id,y),c=s?`Resume`:`Continue`,l=t?Je(t):0,u=!!(t||i),d=t?te(t.def):w[e.id]?.period===r?w[e.id]:null;return(0,N.jsx)(_,{id:e.id,title:`${e.cadenceLabel} Sprint`,children:n=>(Me.current[e.id]=n,(0,N.jsxs)(_e,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,N.jsxs)(ye,{children:[(0,N.jsx)(be,{$formatId:e.id,children:e.cadenceLabel}),(0,N.jsxs)(B,{children:[`· `,ge[e.id]]}),(0,N.jsxs)(xe,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,Pe(m(e.id,y)/1e3)]})]}),(0,N.jsx)(Se,{children:d?.title??`${e.cadenceLabel} Sprint`}),(0,N.jsx)(Ce,{children:d?.hook??e.style}),(0,N.jsxs)(Te,{children:[(t||i||a)&&(0,N.jsx)(U,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,N.jsxs)(N.Fragment,{children:[o&&(0,N.jsxs)(B,{children:[`From `,t.def.dateId,` · `]}),(0,N.jsxs)(`strong`,{children:[s?`Paused · `:``,l,`% · `,qe(t),` left`]})]}):i?(0,N.jsx)(Ke,{result:i}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:`Not started`}),(0,N.jsx)(`br`,{}),(0,N.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:a})]})}),!t&&!i&&!a&&(0,N.jsx)(U,{children:`Not started`}),(0,N.jsxs)(Ee,{children:[u?(0,N.jsx)(K,{"aria-controls":n.controls,"aria-expanded":n.wide?n.open:void 0,"aria-label":`sprint ${e.id} details`,onClick:t=>je(e,n,t),type:`button`,variant:`plain`,children:`Details`}):(0,N.jsx)(G,{$pulse:De[e.id]!==r,"aria-controls":n.controls,"aria-expanded":n.wide?n.open:void 0,"aria-label":`open sprint ${e.id}`,onClick:t=>je(e,n,t),type:`button`,variant:`prestige`,children:`Open`}),!t&&i&&(0,N.jsx)(G,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?Y(e):ke(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,N.jsxs)(G,{"aria-label":`${c.toLowerCase()} sprint ${e.id}`,onClick:()=>W(e.id),type:`button`,variant:`primary`,children:[`▶ `,c]})]})]}),t&&(0,N.jsx)(Oe,{$formatId:e.id,$percent:l,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":l,role:`progressbar`,children:(0,N.jsx)(`span`,{})}),n.wide&&n.render((0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Qe,{formatId:e.id,onOpened:Z,period:t?.def.dateId??r}),Ie({format:e,period:t?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},e.id)})}),L.length>0&&(0,N.jsx)(me,{"aria-label":`sprint rewards to claim`,children:L.map(e=>(0,N.jsxs)(A.Fragment,{children:[(0,N.jsxs)(`span`,{children:[`🎁 1 `,b[e.tier-1]]}),(0,N.jsx)(K,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>r.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,N.jsx)(K,{"aria-label":`spend reward ${e.key}`,onClick:()=>r.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),a]}),Fe(),(0,N.jsx)(ie,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=S.aside`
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
`,tt=(0,N.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,i]=(0,A.useState)(!1),[a,o]=(0,A.useState)(null),s=a??d.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,N.jsx)(D,{defaultId:s,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,N.jsxs)(k,{children:[(0,N.jsx)(r,{title:`Arena`}),(0,N.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:o,onRunViewChange:i})]})})};export{nt as default};