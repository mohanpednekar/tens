import{C as e,E as t,Ft as n,G as r,Gr as i,J as a,K as o,Ot as s,Q as c,U as l,W as u,X as d,Xn as f,Y as p,Z as m,at as h,b as g,ci as _,et as v,it as ee,jr as y,kr as b,li as x,ni as S,nt as C,ot as w,q as T,rt as te,sr as E,t as D,tt as O,v as ne,x as k,y as A}from"./index-B2YjfRmW.js";import{RootDiv as j}from"./ChallengesPage-CmOYMiRF.js";import{t as M}from"./Switch-CfQTmYey.js";var N=x(_(),1),P=`tens_sprints_opened`,re=()=>{try{let e=JSON.parse(localStorage.getItem(P)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},F=(e,t)=>{let n={...re(),[e]:t};try{localStorage.setItem(P,JSON.stringify(n))}catch{}return n},I=n(),L=S.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ie=S.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,R=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ae={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},oe=S.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,se=S.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ce=S.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,le=S.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,ue=S.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,de=S(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,fe=S.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,pe=S(ie).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,me=e=>`${Math.round(e*100)}%`,he={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},ge={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[ge[t]]??e.color.accent,_e=S(A)`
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
`,we=S.span`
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
`,G=S(s)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,De=S(s)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,K=S(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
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
`,ke=S.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,q=S.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=S(s)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Y=S.div`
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
`,X=S(s)`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=l.filter(t=>t.group===e.id);return(0,I.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,I.jsx)(ke,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,I.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,I.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,I.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,I.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,I.jsxs)(I.Fragment,{children:[i.length>0&&(0,I.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,I.jsx)($,{children:`Conditions`}),(0,I.jsx)(H,{children:i.map(e=>(0,I.jsx)(we,{$tone:e.tone,children:e.text},e.text))})]}),(0,I.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${E(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=S.dialog`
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
`,$=S(L).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=S(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(O(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:f,onClose:p,onStart:m,onRunAction:g,onToggle:_})=>{let v=(0,N.useRef)(null),y=(0,N.useRef)(null),b=(0,N.useRef)(null),x=(0,N.useRef)(null),[S,w]=(0,N.useState)(null),[T,E]=(0,N.useState)(``),[D,O]=(0,N.useState)({}),ne=!c&&r?C(n,e.id):{},k=e=>c?ee(c.game,e):D[e]??ne[e]??!1,A=(e,t)=>{c?_(e,t):O(n=>({...n,[e]:t}))},j=!!(S&&c?.startedAt===S.startedAt),P=S?.kind===`restart`,re=h(c,e.id,o),F=P?`Restart`:`Forfeit`;(0,N.useLayoutEffect)(()=>{if(u)return;let e=v.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),y.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,N.useLayoutEffect)(()=>{j&&b.current?.focus()},[j]),(0,N.useLayoutEffect)(()=>{T&&x.current?.focus()},[T]);let L=()=>{j?(w(null),y.current.focus()):p()},ie=()=>{let e=g(S);if(w(null),e)E(e);else if(u){y.current?.focus();let e=R.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},R=(0,N.useRef)(null);(0,N.useEffect)(()=>{let e=R.current;if(!u||!j||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),y.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,j]);let ae=u?{ref:R}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),L()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&L()},ref:v,role:`dialog`};return(0,I.jsxs)(u?Ue:He,{...ae,children:[(0,I.jsxs)(q,{children:[(0,I.jsxs)(`div`,{children:[(0,I.jsx)(We,{$formatId:e.id,ref:y,tabIndex:-1,children:te(t).title}),(0,I.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,I.jsx)(X,{"aria-label":`Close Sprint details`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`Objective`}),(0,I.jsx)(V,{children:t.objective.label})]}),(r||c)&&(0,I.jsx)(ze,{def:t,formatId:e.id,isOn:k,onToggle:A}),(i||r&&c)&&(0,I.jsxs)(Q,{children:[i&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)($,{children:`Reward`}),(0,I.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,I.jsxs)(B,{children:[`Resets in `,Pe(d(e.id,o)/1e3)]})]}),(0,I.jsx)(Q,{children:(0,I.jsxs)(fe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,I.jsx)($,{children:`Auto-pause`}),(0,I.jsx)(M,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>f(!l)})]})}),c?(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`This run`}),(0,I.jsx)(U,{children:(0,I.jsxs)(`strong`,{children:[re?`Paused · `:``,Je(c),`% · `,qe(c),` left`]})}),!r&&(0,I.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,I.jsx)(ke,{ref:x,role:`status`,tabIndex:-1,children:T}),j?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`strong`,{children:[F,` this Sprint?`]}),(0,I.jsxs)(B,{children:[`This run’s progress is lost`,P?` and a fresh run starts.`:`.`]}),(0,I.jsxs)(W,{children:[(0,I.jsx)(G,{ref:b,onClick:L,type:`button`,variant:`neutral`,children:`Cancel`}),(0,I.jsx)(G,{onClick:ie,type:`button`,variant:P?`prestige`:`danger`,children:F})]})]}):(0,I.jsxs)(W,{children:[r&&(0,I.jsx)(K,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,I.jsx)(K,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,I.jsxs)(I.Fragment,{children:[s&&(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`Result`}),(0,I.jsx)(U,{$won:s.lastOutcome===`won`,children:(0,I.jsx)(Ke,{result:s})})]}),r&&(0,I.jsxs)(Ge,{children:[(0,I.jsxs)(Te,{children:[(0,I.jsxs)(B,{children:[`Resets in `,Pe(d(e.id,o)/1e3)]}),(0,I.jsx)(G,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>m(D),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,I.jsxs)(B,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,N.useState)(!1),c=(0,N.useId)(),l=(0,N.useId)(),u=(0,N.useRef)(null),d=(0,N.useRef)(null),f=(0,N.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,N.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,N.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,N.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,v=qe(t),y=o?(0,I.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,I.jsxs)(q,{children:[(0,I.jsxs)(`div`,{children:[(0,I.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,I.jsx)(B,{children:e.label})]}),(0,I.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,I.jsxs)(Me,{children:[(0,I.jsx)(V,{children:g.label}),(0,I.jsxs)(B,{children:[`Now `,E(_),` · `,v,` left`]})]}),(0,I.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>ee(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,I.jsx)(Ne,{children:(0,I.jsx)(De,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,b={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:v,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:y,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,I.jsxs)(Y,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,I.jsx)(J,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,I.jsx)(D,{game:b})]})},Ze=(e,t,n)=>{let[r,i]=(0,N.useState)({});return(0,N.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-D5hYqga0.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,N.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:t,actions:n,afterSprints:l,onPick:_,onRunViewChange:ee})=>{let[x,S]=(0,N.useState)(()=>Date.now()),[C,E]=(0,N.useState)(null),D=Ze(c(`10m`,x),c(`1h`,x),c(`10h`,x)),[O,k]=(0,N.useState)(null);(0,N.useEffect)(()=>{let e=window.setInterval(()=>S(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let A=a(t,x),{streak:j,repair:M,run:P}=A,L=p(t,x,A),ie=e=>`${e} Checkpoint${e===1?``:`s`} received`,fe=f(t),ge=fe?m(t):[],z=t.daily.checkpoints??0,V=(e,n)=>{if(r[e]===`monthlySpeed`)return t.daily.rewarded?.[`${n}|${e}`]===!0?`🎁 1 Checkpoint`:`🎁 +${me(i)} Factory speed`;if(!fe)return null;let a=t.daily.rewardTiers?.[`${n}|${e}`]??v(t,e);return`🎁 1 ${b[a-1]}`},H=C?t.daily.runs[C]:null,we=u.find(e=>e.id===C);(0,N.useLayoutEffect)(()=>{ee?.(!!H)},[ee,H]);let W=(0,N.useRef)(null),K=e=>{_?.(e),W.current=e,E(e)},[ke,q]=(0,N.useState)(re),[J,Y]=(0,N.useState)(null),Ae=e=>{n.dailyStart(e),K(e)},je=e=>{let n=t.daily.runs[e.id],r=n?.def.dateId??c(e.id,Date.now());q(F(e.id,r)),k({format:e,period:r,def:n?.def}),_?.(e.id),W.current=e.id},Me=(e,n,r)=>{if(!n.wide){je(e);return}let i=t.daily.runs[e.id];q(F(e.id,i?.def.dateId??c(e.id,Date.now()))),n.show(r)},Ne=(0,N.useRef)({}),X=e(),Z=(0,N.useRef)(O);Z.current=O,(0,N.useEffect)(()=>{if(!X)return;let e=Z.current?.format.id??W.current;W.current=null,e&&Ne.current[e]?.show(),k(null)},[X]);let Fe=(e,t)=>q(F(e,t)),Ie=()=>O&&Le(O,{close:()=>k(null)}),Le=(e,{close:r,inPanel:i=!1})=>{let{format:a,period:s}=e,l=t.daily.runs[a.id],u=l?.def.dateId===s?l:null,d=s===c(a.id,x)&&!u?.pauseLocked,f=t.daily.results[s]?.[a.id];return(0,I.jsx)(Ye,{inPanel:i,autoPause:w(t,a.id),current:d,def:u?.def??e.def??T(s,a.id),format:a,now:x,onAutoPause:e=>n.setTrialAutoPause(a.id,e),onClose:r,onRunAction:({kind:e,startedAt:i})=>!u||u.startedAt!==i?`This Sprint has already ended.`:e===`restart`&&!o(t,a.id,Date.now())?(S(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?n.dailyRestart(a.id):(n.dailyForfeit(a.id),C===a.id&&E(null)),r(),null),onToggle:(e,t)=>n.dailyPlay(a.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=c(a.id,Date.now());t===s?(Object.keys(e).length?n.dailyStart(a.id,{period:s,automations:e}):n.dailyStart(a.id),K(a.id),r()):(S(Date.now()),i||k({format:a,period:t}))},period:s,result:f,reward:V(a.id,s),rewarded:!!t.daily.rewarded?.[`${s}|${a.id}`],run:u},`${a.id}|${s}`)};return(0,I.jsxs)(`div`,{"aria-label":`sprints page`,children:[H?(0,I.jsx)(Xe,{actions:n,format:we,onBack:()=>E(null),onDetails:()=>je(we),run:H}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(R,{children:[(0,I.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${P}/10 unbroken Dailies`,children:[`🔥 `,j,j>0?` (+${me(j*y)} speed)`:``]}),(z>0||M)&&(0,I.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${z} ${z===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,z,z>0?` (+${me(z*.02)} speed)`:``]})]}),(0,I.jsx)(oe,{"aria-label":`Last 10 Daily Sprints`,children:L.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ae[t],o=`${e}: ${i}${n>0?` · ${ie(n)}`:``}`;return(0,I.jsxs)(se,{$tone:a,"aria-label":o,title:o,children:[(0,I.jsx)(ce,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,I.jsx)(le,{"aria-hidden":`true`,children:`📍`})]},e)})}),M&&(0,I.jsx)(ue,{"aria-label":`sprint checkpoints`,children:(0,I.jsxs)(de,{"aria-label":`repair ${M.dates.length} missed ${M.dates.length===1?`day`:`days`} for ${M.cost}`,title:z<M.cost?`Not enough Checkpoints`:void 0,disabled:z<M.cost,$pulse:z>=M.cost,onClick:()=>n.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,M.cost]})}),(0,I.jsx)(ve,{children:u.map(e=>{let n=t.daily.runs[e.id],r=c(e.id,x),i=t.daily.results[r]?.[e.id],a=!n&&!i&&V(e.id,r),o=n&&(n.pauseLocked||n.def.dateId!==r),s=h(n,e.id,x),l=s?`Resume`:`Continue`,u=n?Je(n):0,f=!!(n||i),p=n?te(n.def):D[e.id]?.period===r?D[e.id]:null;return(0,I.jsx)(g,{id:e.id,title:`${e.cadenceLabel} Sprint`,children:t=>(Ne.current[e.id]=t,(0,I.jsxs)(_e,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,I.jsxs)(ye,{children:[(0,I.jsx)(be,{$formatId:e.id,children:e.cadenceLabel}),(0,I.jsxs)(B,{children:[`· `,he[e.id]]}),(0,I.jsxs)(xe,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,Pe(d(e.id,x)/1e3)]})]}),(0,I.jsx)(Se,{children:p?.title??`${e.cadenceLabel} Sprint`}),(0,I.jsx)(Ce,{children:p?.hook??e.style}),(0,I.jsxs)(Te,{children:[(n||i||a)&&(0,I.jsx)(U,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,I.jsxs)(I.Fragment,{children:[o&&(0,I.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,I.jsxs)(`strong`,{children:[s?`Paused · `:``,u,`% · `,qe(n),` left`]})]}):i?(0,I.jsx)(Ke,{result:i}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`strong`,{children:`Not started`}),(0,I.jsx)(`br`,{}),(0,I.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:a})]})}),!n&&!i&&!a&&(0,I.jsx)(U,{children:`Not started`}),(0,I.jsxs)(Ee,{children:[f?(0,I.jsx)(De,{"aria-controls":t.controls,"aria-expanded":t.wide?t.open:void 0,"aria-label":`sprint ${e.id} details`,onClick:n=>Me(e,t,n),type:`button`,variant:`plain`,children:`Details`}):(0,I.jsx)(G,{$pulse:ke[e.id]!==r,"aria-controls":t.controls,"aria-expanded":t.wide?t.open:void 0,"aria-label":`open sprint ${e.id}`,onClick:n=>Me(e,t,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,I.jsx)(G,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?Y(e):Ae(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,I.jsxs)(G,{"aria-label":`${l.toLowerCase()} sprint ${e.id}`,onClick:()=>K(e.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,I.jsx)(Oe,{$formatId:e.id,$percent:u,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,I.jsx)(`span`,{})}),t.wide&&t.render((0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Qe,{formatId:e.id,onOpened:Fe,period:n?.def.dateId??r}),Le({format:e,period:n?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},e.id)})}),ge.length>0&&(0,I.jsx)(pe,{"aria-label":`sprint rewards to claim`,children:ge.map(e=>(0,I.jsxs)(N.Fragment,{children:[(0,I.jsxs)(`span`,{children:[`🎁 1 `,b[e.tier-1]]}),(0,I.jsx)(s,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>n.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,I.jsx)(s,{"aria-label":`spend reward ${e.key}`,onClick:()=>n.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),l]}),Ie(),(0,I.jsx)(ne,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{Ae(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=S.aside`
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
`,tt=(0,I.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,I.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,I.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:n=!1})=>{let[r,i]=(0,N.useState)(!1),[a,o]=(0,N.useState)(null),s=a??u.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,I.jsx)(k,{defaultId:s,enabled:n&&!r,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,I.jsxs)(j,{children:[(0,I.jsx)(t,{title:`Arena`}),(0,I.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:o,onRunViewChange:i})]})})};export{nt as default};