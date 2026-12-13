import{C as e,Cr as t,E as n,Ft as r,G as i,J as a,K as o,Ot as s,Q as c,Tr as l,U as u,W as d,X as f,Xr as p,Y as m,Z as h,at as g,b as ee,et as _,it as v,ni as y,nt as b,ot as te,q as ne,qn as x,ri as S,rr as C,rt as re,t as w,tt as T,v as ie,x as E,y as D,zr as ae}from"./index-CuskQZd1.js";import{RootDiv as O}from"./ChallengesPage-D2hyoxol.js";import{t as k}from"./Switch-BTosZdAO.js";var A=S(y(),1),j=`tens_sprints_opened`,M=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},N=(e,t)=>{let n={...M(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},P=r(),F=p.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,oe=p.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,I=p.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,se={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},ce=p.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,le=p.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ue=p.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,de=p.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,fe=p.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,pe=p(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,L=p.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=p(oe).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},_e={"10m":`good`,"1h":`info`,"10h":`violet`},R=(e,t)=>e.color[_e[t]]??e.color.accent,ve=p(D)`
  border-left: 3px solid ${e=>R(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ye=p.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,be=p.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,xe=p.span`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,z=p.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Se=p(z)`
  margin-inline-start: auto;
  white-space: nowrap;
`,B=p.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Ce=p(B).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,we=p(z).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,V=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,Te=p.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Ee=p.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,H=p.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,U=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,De=p(U)`
  margin-inline-start: auto;
`,W=p(s)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Oe=p(s)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,G=p(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,ke=p.div`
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
`,K=p.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,q=p.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=p(s)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Y=p.div`
  display: flex;
  flex-direction: column;
`,Ae=p.section`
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
`,je=p.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=p.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=p.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=p(s)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=p.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=p.button`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=u.filter(t=>t.group===e.id);return(0,P.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,P.jsx)(K,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,P.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,P.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,P.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,P.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,P.jsxs)(P.Fragment,{children:[i.length>0&&(0,P.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,P.jsx)($,{children:`Conditions`}),(0,P.jsx)(V,{children:i.map(e=>(0,P.jsx)(Te,{$tone:e.tone,children:e.text},e.text))})]}),(0,P.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${C(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=p.dialog`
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
`,Ue=p.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=p.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=p.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=p(F).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=p(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(T(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:d,onClose:p,onStart:m,onRunAction:h,onToggle:ee})=>{let _=(0,A.useRef)(null),y=(0,A.useRef)(null),te=(0,A.useRef)(null),ne=(0,A.useRef)(null),[x,S]=(0,A.useState)(null),[C,w]=(0,A.useState)(``),[T,ie]=(0,A.useState)({}),E=!c&&r?b(n,e.id):{},D=e=>c?v(c.game,e):T[e]??E[e]??!1,ae=(e,t)=>{c?ee(e,t):ie(n=>({...n,[e]:t}))},O=!!(x&&c?.startedAt===x.startedAt),j=x?.kind===`restart`,M=g(c,e.id,o),N=j?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{if(u)return;let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),y.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,A.useLayoutEffect)(()=>{O&&te.current?.focus()},[O]),(0,A.useLayoutEffect)(()=>{C&&ne.current?.focus()},[C]);let F=()=>{O?(S(null),y.current.focus()):p()},oe=()=>{let e=h(x);if(S(null),e)w(e);else if(u){y.current?.focus();let e=I.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},I=(0,A.useRef)(null);(0,A.useEffect)(()=>{let e=I.current;if(!u||!O||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),S(null),y.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,O]);let se=u?{ref:I}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:_,role:`dialog`};return(0,P.jsxs)(u?Ue:He,{...se,children:[(0,P.jsxs)(q,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsx)(We,{$formatId:e.id,ref:y,tabIndex:-1,children:re(t).title}),(0,P.jsxs)(z,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,P.jsx)(X,{"aria-label":`Close Sprint details`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Objective`}),(0,P.jsx)(B,{children:t.objective.label})]}),(r||c)&&(0,P.jsx)(ze,{def:t,formatId:e.id,isOn:D,onToggle:ae}),(i||r&&c)&&(0,P.jsxs)(Q,{children:[i&&(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)($,{children:`Reward`}),(0,P.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,P.jsxs)(z,{children:[`Resets in `,Pe(f(e.id,o)/1e3)]})]}),(0,P.jsx)(Q,{children:(0,P.jsxs)(L,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,P.jsx)($,{children:`Auto-pause`}),(0,P.jsx)(k,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>d(!l)})]})}),c?(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`This run`}),(0,P.jsx)(H,{children:(0,P.jsxs)(`strong`,{children:[M?`Paused · `:``,Je(c),`% · `,qe(c),` left`]})}),!r&&(0,P.jsx)(z,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),C&&(0,P.jsx)(K,{ref:ne,role:`status`,tabIndex:-1,children:C}),O?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,P.jsxs)(z,{children:[`This run’s progress is lost`,j?` and a fresh run starts.`:`.`]}),(0,P.jsxs)(U,{children:[(0,P.jsx)(W,{ref:te,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,P.jsx)(W,{onClick:oe,type:`button`,variant:j?`prestige`:`danger`,children:N})]})]}):(0,P.jsxs)(U,{children:[r&&(0,P.jsx)(G,{"aria-label":`restart sprint ${e.id}`,onClick:()=>S({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,P.jsx)(G,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>S({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,P.jsxs)(P.Fragment,{children:[s&&(0,P.jsxs)(Q,{children:[(0,P.jsx)($,{children:`Result`}),(0,P.jsx)(H,{$won:s.lastOutcome===`won`,children:(0,P.jsx)(Ke,{result:s})})]}),r&&(0,P.jsxs)(Ge,{children:[(0,P.jsxs)(Ee,{children:[(0,P.jsxs)(z,{children:[`Resets in `,Pe(f(e.id,o)/1e3)]}),(0,P.jsx)(W,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>m(T),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,P.jsxs)(z,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,A.useState)(!1),c=(0,A.useId)(),l=(0,A.useId)(),u=(0,A.useRef)(null),d=(0,A.useRef)(null),f=(0,A.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,A.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,A.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,A.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},ee=t.metrics?.[g.key]??0,_=qe(t),y=o?(0,P.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,P.jsxs)(q,{children:[(0,P.jsxs)(`div`,{children:[(0,P.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,P.jsx)(z,{children:e.label})]}),(0,P.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,P.jsxs)(Me,{children:[(0,P.jsx)(B,{children:g.label}),(0,P.jsxs)(z,{children:[`Now `,C(ee),` · `,_,` left`]})]}),(0,P.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>v(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,P.jsx)(Ne,{children:(0,P.jsx)(Oe,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,b={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:_,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:y,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,P.jsxs)(Y,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,P.jsx)(J,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,P.jsx)(w,{game:b})]})},Ze=(e,t,n)=>{let[r,i]=(0,A.useState)({});return(0,A.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-akoc88ll.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,A.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:n,actions:r,afterSprints:u,onPick:p,onRunViewChange:v})=>{let[y,b]=(0,A.useState)(()=>Date.now()),[S,C]=(0,A.useState)(null),w=Ze(c(`10m`,y),c(`1h`,y),c(`10h`,y)),[T,E]=(0,A.useState)(null);(0,A.useEffect)(()=>{let e=window.setInterval(()=>b(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let D=a(n,y),{streak:O,repair:k,run:j}=D,F=m(n,y,D),oe=e=>`${e} Checkpoint${e===1?``:`s`} received`,L=x(n),_e=L?h(n):[],R=n.daily.checkpoints??0,B=(e,r)=>{if(i[e]===`monthlySpeed`)return n.daily.rewarded?.[`${r}|${e}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(ae)} Factory speed`;if(!L)return null;let a=n.daily.rewardTiers?.[`${r}|${e}`]??_(n,e);return`🎁 1 ${t[a-1]}`},V=S?n.daily.runs[S]:null,Te=d.find(e=>e.id===S);(0,A.useLayoutEffect)(()=>{v?.(!!V)},[v,V]);let U=(0,A.useRef)(null),G=e=>{p?.(e),U.current=e,C(e)},[K,q]=(0,A.useState)(M),[J,Y]=(0,A.useState)(null),Ae=e=>{r.dailyStart(e),G(e)},je=e=>{let t=n.daily.runs[e.id],r=t?.def.dateId??c(e.id,Date.now());q(N(e.id,r)),E({format:e,period:r,def:t?.def}),p?.(e.id),U.current=e.id},Me=(e,t,r)=>{if(!t.wide){je(e);return}let i=n.daily.runs[e.id];q(N(e.id,i?.def.dateId??c(e.id,Date.now()))),t.show(r)},Ne=(0,A.useRef)({}),X=e(),Z=(0,A.useRef)(T);Z.current=T,(0,A.useEffect)(()=>{if(!X)return;let e=Z.current?.format.id??U.current;U.current=null,e&&Ne.current[e]?.show(),E(null)},[X]);let Fe=(e,t)=>q(N(e,t)),Ie=()=>T&&Le(T,{close:()=>E(null)}),Le=(e,{close:t,inPanel:i=!1})=>{let{format:a,period:s}=e,l=n.daily.runs[a.id],u=l?.def.dateId===s?l:null,d=s===c(a.id,y)&&!u?.pauseLocked,f=n.daily.results[s]?.[a.id];return(0,P.jsx)(Ye,{inPanel:i,autoPause:te(n,a.id),current:d,def:u?.def??e.def??ne(s,a.id),format:a,now:y,onAutoPause:e=>r.setTrialAutoPause(a.id,e),onClose:t,onRunAction:({kind:e,startedAt:i})=>!u||u.startedAt!==i?`This Sprint has already ended.`:e===`restart`&&!o(n,a.id,Date.now())?(b(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?r.dailyRestart(a.id):(r.dailyForfeit(a.id),S===a.id&&C(null)),t(),null),onToggle:(e,t)=>r.dailyPlay(a.id,`automation`,{key:e,enabled:t}),onStart:e=>{let n=c(a.id,Date.now());n===s?(Object.keys(e).length?r.dailyStart(a.id,{period:s,automations:e}):r.dailyStart(a.id),G(a.id),t()):(b(Date.now()),i||E({format:a,period:n}))},period:s,result:f,reward:B(a.id,s),rewarded:!!n.daily.rewarded?.[`${s}|${a.id}`],run:u},`${a.id}|${s}`)};return(0,P.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,P.jsx)(Xe,{actions:r,format:Te,onBack:()=>C(null),onDetails:()=>je(Te),run:V}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsxs)(I,{children:[(0,P.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${j}/10 unbroken Dailies`,children:[`🔥 `,O,O>0?` (+${he(O*l)} speed)`:``]}),(R>0||k)&&(0,P.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,P.jsx)(ce,{"aria-label":`Last 10 Daily Sprints`,children:F.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=se[t],o=`${e}: ${i}${n>0?` · ${oe(n)}`:``}`;return(0,P.jsxs)(le,{$tone:a,"aria-label":o,title:o,children:[(0,P.jsx)(ue,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,P.jsx)(de,{"aria-hidden":`true`,children:`📍`})]},e)})}),k&&(0,P.jsx)(fe,{"aria-label":`sprint checkpoints`,children:(0,P.jsxs)(pe,{"aria-label":`repair ${k.dates.length} missed ${k.dates.length===1?`day`:`days`} for ${k.cost}`,title:R<k.cost?`Not enough Checkpoints`:void 0,disabled:R<k.cost,$pulse:R>=k.cost,onClick:()=>r.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,k.cost]})}),(0,P.jsx)(ye,{children:d.map(e=>{let t=n.daily.runs[e.id],r=c(e.id,y),i=n.daily.results[r]?.[e.id],a=!t&&!i&&B(e.id,r),o=t&&(t.pauseLocked||t.def.dateId!==r),s=g(t,e.id,y),l=s?`Resume`:`Continue`,u=t?Je(t):0,d=!!(t||i),p=t?re(t.def):w[e.id]?.period===r?w[e.id]:null;return(0,P.jsx)(ee,{id:e.id,title:`${e.cadenceLabel} Sprint`,children:n=>(Ne.current[e.id]=n,(0,P.jsxs)(ve,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,P.jsxs)(be,{children:[(0,P.jsx)(xe,{$formatId:e.id,children:e.cadenceLabel}),(0,P.jsxs)(z,{children:[`· `,ge[e.id]]}),(0,P.jsxs)(Se,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,Pe(f(e.id,y)/1e3)]})]}),(0,P.jsx)(Ce,{children:p?.title??`${e.cadenceLabel} Sprint`}),(0,P.jsx)(we,{children:p?.hook??e.style}),(0,P.jsxs)(Ee,{children:[(t||i||a)&&(0,P.jsx)(H,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,P.jsxs)(P.Fragment,{children:[o&&(0,P.jsxs)(z,{children:[`From `,t.def.dateId,` · `]}),(0,P.jsxs)(`strong`,{children:[s?`Paused · `:``,u,`% · `,qe(t),` left`]})]}):i?(0,P.jsx)(Ke,{result:i}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(`strong`,{children:`Not started`}),(0,P.jsx)(`br`,{}),(0,P.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:a})]})}),!t&&!i&&!a&&(0,P.jsx)(H,{children:`Not started`}),(0,P.jsxs)(De,{children:[d?(0,P.jsx)(Oe,{"aria-controls":n.controls,"aria-expanded":n.wide?n.open:void 0,"aria-label":`sprint ${e.id} details`,onClick:t=>Me(e,n,t),type:`button`,variant:`plain`,children:`Details`}):(0,P.jsx)(W,{$pulse:K[e.id]!==r,"aria-controls":n.controls,"aria-expanded":n.wide?n.open:void 0,"aria-label":`open sprint ${e.id}`,onClick:t=>Me(e,n,t),type:`button`,variant:`prestige`,children:`Open`}),!t&&i&&(0,P.jsx)(W,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?Y(e):Ae(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,P.jsxs)(W,{"aria-label":`${l.toLowerCase()} sprint ${e.id}`,onClick:()=>G(e.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),t&&(0,P.jsx)(ke,{$formatId:e.id,$percent:u,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,P.jsx)(`span`,{})}),n.wide&&n.render((0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(Qe,{formatId:e.id,onOpened:Fe,period:t?.def.dateId??r}),Le({format:e,period:t?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},e.id)})}),_e.length>0&&(0,P.jsx)(me,{"aria-label":`sprint rewards to claim`,children:_e.map(e=>(0,P.jsxs)(A.Fragment,{children:[(0,P.jsxs)(`span`,{children:[`🎁 1 `,t[e.tier-1]]}),(0,P.jsx)(s,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>r.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,P.jsx)(s,{"aria-label":`spend reward ${e.key}`,onClick:()=>r.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),u]}),Ie(),(0,P.jsx)(ie,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{Ae(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=p.aside`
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
`,tt=(0,P.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,P.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[r,i]=(0,A.useState)(!1),[a,o]=(0,A.useState)(null),s=a??d.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,P.jsx)(E,{defaultId:s,enabled:t&&!r,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,P.jsxs)(O,{children:[(0,P.jsx)(n,{title:`Arena`}),(0,P.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:o,onRunViewChange:i})]})})};export{nt as default};