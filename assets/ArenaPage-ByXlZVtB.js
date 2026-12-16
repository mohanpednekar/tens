import{$r as e,B as t,Ct as n,F as r,I as i,L as a,Lr as o,Ni as s,R as c,St as l,Tt as u,U as d,_t as f,aa as p,bt as m,ci as h,ct as g,dt as _,ft as v,gt as y,ht as b,ji as x,la as S,lt as C,mt as w,n as T,pi as E,pt as ee,qi as te,ua as D,ut as ne,wt as re,xt as O,yt as ie}from"./index-Dwq9y8ur.js";import{RootDiv as k}from"./ChallengesPage-DZBNWd57.js";import{t as ae}from"./Switch-DEJCm8mA.js";var A=D(S(),1),j=`tens_sprints_opened`,oe=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},M=(e,t)=>{let n={...oe(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},N=E(),P=p.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,F=p.p`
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
`,pe=p(h)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,me=p.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,he=p(F).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,ge=e=>`${Math.round(e*100)}%`,_e={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},L={"10m":`good`,"1h":`info`,"10h":`violet`},R=(e,t)=>e.color[L[t]]??e.color.accent,ve=p(i)`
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
`,H=p.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Te=p.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=p.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ee=p(W)`
  margin-inline-start: auto;
`,G=p(h)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,K=p(h)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,De=p(h)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,Oe=p.div`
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
`,q=p.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,J=p.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Y=p(h)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,ke=p.div`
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
`,X=p(h)`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=g.filter(t=>t.group===e.id);return(0,N.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,N.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,N.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,N.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,N.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,N.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,N.jsxs)(N.Fragment,{children:[i.length>0&&(0,N.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,N.jsx)($,{children:`Conditions`}),(0,N.jsx)(V,{children:i.map(e=>(0,N.jsx)(H,{$tone:e.tone,children:e.text},e.text))})]}),(0,N.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=t=>[...(t.conditions??[]).map(e=>({text:e,tone:`rule`})),t.startBytes>0&&{text:`Start ${e(t.startBytes)} B`,tone:`start`},t.headStart?.scaleUps>0&&{text:`${t.headStart.scaleUps} Scale Up${t.headStart.scaleUps===1?``:`s`}`,tone:`start`},t.headStart?.overclock>0&&{text:`Overclock ${t.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=p.dialog`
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
`,$=p(P).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=p(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(m(e)*100),Ye=({format:e,def:t,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:u,autoPause:d,inPanel:f=!1,onAutoPause:p,onClose:m,onStart:h,onRunAction:g,onToggle:_})=>{let v=(0,A.useRef)(null),y=(0,A.useRef)(null),x=(0,A.useRef)(null),S=(0,A.useRef)(null),[C,w]=(0,A.useState)(null),[T,E]=(0,A.useState)(``),[ee,te]=(0,A.useState)({}),D=!u&&i?O(r,e.id):{},ne=e=>u?n(u.game,e):ee[e]??D[e]??!1,ie=(e,t)=>{u?_(e,t):te(n=>({...n,[e]:t}))},k=!!(C&&u?.startedAt===C.startedAt),j=C?.kind===`restart`,oe=re(u,e.id,s),M=j?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{if(f)return;let e=v.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),y.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[f]),(0,A.useLayoutEffect)(()=>{k&&x.current?.focus()},[k]),(0,A.useLayoutEffect)(()=>{T&&S.current?.focus()},[T]);let P=()=>{k?(w(null),y.current.focus()):m()},F=()=>{let e=g(C);if(w(null),e)E(e);else if(f){y.current?.focus();let e=I.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},I=(0,A.useRef)(null);(0,A.useEffect)(()=>{let e=I.current;if(!f||!k||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),y.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[f,k]);let se=f?{ref:I}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),P()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&P()},ref:v,role:`dialog`};return(0,N.jsxs)(f?Ue:He,{...se,children:[(0,N.jsxs)(J,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(We,{$formatId:e.id,ref:y,tabIndex:-1,children:l(t).title}),(0,N.jsxs)(z,{children:[e.cadenceLabel,` Sprint · `,e.label,!i&&` · from ${r}`]})]}),!f&&(0,N.jsx)(X,{"aria-label":`Close Sprint details`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Objective`}),(0,N.jsx)(B,{children:t.objective.label})]}),(i||u)&&(0,N.jsx)(ze,{def:t,formatId:e.id,isOn:ne,onToggle:ie}),(a||i&&u)&&(0,N.jsxs)(Q,{children:[a&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)($,{children:`Reward`}),(0,N.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&u&&(0,N.jsxs)(z,{children:[`Resets in `,Pe(b(e.id,s)/1e3)]})]}),(0,N.jsx)(Q,{children:(0,N.jsxs)(me,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,N.jsx)($,{children:`Auto-pause`}),(0,N.jsx)(ae,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>p(!d)})]})}),u?(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`This run`}),(0,N.jsx)(U,{children:(0,N.jsxs)(`strong`,{children:[oe?`Paused · `:``,Je(u),`% · `,qe(u),` left`]})}),!i&&(0,N.jsx)(z,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,N.jsx)(q,{ref:S,role:`status`,tabIndex:-1,children:T}),k?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`strong`,{children:[M,` this Sprint?`]}),(0,N.jsxs)(z,{children:[`This run’s progress is lost`,j?` and a fresh run starts.`:`.`]}),(0,N.jsxs)(W,{children:[(0,N.jsx)(G,{ref:x,onClick:P,type:`button`,variant:`neutral`,children:`Cancel`}),(0,N.jsx)(G,{onClick:F,type:`button`,variant:j?`prestige`:`danger`,children:M})]})]}):(0,N.jsxs)(W,{children:[i&&(0,N.jsx)(De,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:u.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,N.jsx)(De,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:u.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,N.jsxs)(N.Fragment,{children:[c&&(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Result`}),(0,N.jsx)(U,{$won:c.lastOutcome===`won`,children:(0,N.jsx)(Ke,{result:c})})]}),i&&(0,N.jsxs)(Ge,{children:[(0,N.jsxs)(Te,{children:[(0,N.jsxs)(z,{children:[`Resets in `,Pe(b(e.id,s)/1e3)]}),(0,N.jsx)(G,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,onClick:()=>h(ee),type:`button`,variant:`prestige`,children:c?`↻ Replay`:`Start`})]}),(0,N.jsxs)(z,{children:[`Your timer starts when you tap `,c?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:t,run:r,actions:i,onBack:a,onDetails:o})=>{let{setTrialViewing:s}=i,[c,l]=(0,A.useState)(!1),u=(0,A.useId)(),d=(0,A.useId)(),f=(0,A.useRef)(null),p=(0,A.useRef)(null),m=(0,A.useRef)(null),h=()=>{f.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),l(!1)};(0,A.useLayoutEffect)(()=>{c&&p.current?.focus({preventScroll:!0})},[c]),(0,A.useEffect)(()=>{if(!c)return;let e=e=>{f.current?.contains(e.target)||m.current?.contains(e.target)||(f.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),l(!1))},t=e=>{e.key===`Escape`&&(f.current?.contains(e.target)||m.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),m.current?.focus({preventScroll:!0}),l(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[c]),(0,A.useLayoutEffect)(()=>(s(t.id,!0),()=>s(t.id,!1)),[t.id,s]);let g=(e,n)=>i.dailyPlay(t.id,e,n),_=Je(r),v=r.def.objective??{label:``,target:0},y=r.metrics?.[v.key]??0,b=qe(r),x=c?(0,N.jsxs)(Ae,{"aria-labelledby":d,"data-no-view-swipe":!0,id:u,ref:f,role:`dialog`,children:[(0,N.jsxs)(J,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(je,{$formatId:t.id,id:d,ref:p,tabIndex:-1,children:[t.cadenceLabel,` Sprint controls`]}),(0,N.jsx)(z,{children:t.label})]}),(0,N.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Me,{children:[(0,N.jsx)(B,{children:v.label}),(0,N.jsxs)(z,{children:[`Now `,e(y),` · `,b,` left`]})]}),(0,N.jsx)(ze,{def:r.def,formatId:t.id,isOn:e=>n(r.game,e),onToggle:(e,t)=>g(`automation`,{key:e,enabled:t})}),(0,N.jsx)(Ne,{children:(0,N.jsx)(K,{"aria-label":`sprint ${t.id} details`,onClick:()=>{m.current?.focus({preventScroll:!0}),l(!1),o()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:r.game,goal:{percent:_,label:`${_}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:c?u:void 0,open:c,onToggle:()=>c?h():l(!0),triggerRef:m},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:i.recordTitleDescriptionOpened,buyTierQuantity:e=>g(`buyTier`,e),buyTickspeedMultiplier:e=>g(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>g(`clockSpeed`),scaleUp:()=>g(`scaleUp`),overclock:()=>g(`overclock`),consumeXpForLastTierTickspeed:e=>g(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,N.jsxs)(ke,{"aria-label":`sprint run ${t.id}`,"data-guide-blocker":!0,children:[(0,N.jsx)(Y,{"aria-label":`back to sprints`,onClick:a,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,N.jsx)(T,{game:S})]})},Ze=(e,t,n)=>{let[r,i]=(0,A.useState)({});return(0,A.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-BpzNiXAW.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,A.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:e,actions:n,afterSprints:i,onPick:c,onRunViewChange:d})=>{let[p,m]=(0,A.useState)(()=>Date.now()),[h,g]=(0,A.useState)(null),S=Ze(f(`10m`,p),f(`1h`,p),f(`10h`,p)),[T,E]=(0,A.useState)(null);(0,A.useEffect)(()=>{let e=window.setInterval(()=>m(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let D=ee(e,p),{streak:O,repair:k,run:ae}=D,j=w(e,p,D),P=e=>`${e} Checkpoint${e===1?``:`s`} received`,F=o(e),me=F?y(e):[],L=e.daily.checkpoints??0,R=(t,n)=>{if(ne[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${ge(te)} Factory speed`;if(!F)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??ie(e,t);return`🎁 1 ${x[r-1]}`},B=h?e.daily.runs[h]:null,V=C.find(e=>e.id===h);(0,A.useLayoutEffect)(()=>{d?.(!!B)},[d,B]);let H=(0,A.useRef)(null),W=e=>{c?.(e),H.current=e,g(e)},[De,q]=(0,A.useState)(oe),[J,Y]=(0,A.useState)(null),ke=e=>{n.dailyStart(e),W(e)},Ae=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??f(t.id,Date.now());q(M(t.id,r)),E({format:t,period:r,def:n?.def}),c?.(t.id),H.current=t.id},je=(t,n,r)=>{if(!n.wide){Ae(t);return}let i=e.daily.runs[t.id];q(M(t.id,i?.def.dateId??f(t.id,Date.now()))),n.show(r)},Me=(0,A.useRef)({}),Ne=t(),X=(0,A.useRef)(T);X.current=T,(0,A.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??H.current;H.current=null,e&&Me.current[e]?.show(),E(null)},[Ne]);let Z=(e,t)=>q(M(e,t)),Fe=()=>T&&Ie(T,{close:()=>E(null)}),Ie=(t,{close:r,inPanel:i=!1})=>{let{format:a,period:o}=t,s=e.daily.runs[a.id],c=s?.def.dateId===o?s:null,l=o===f(a.id,p)&&!c?.pauseLocked,d=e.daily.results[o]?.[a.id];return(0,N.jsx)(Ye,{inPanel:i,autoPause:u(e,a.id),current:l,def:c?.def??t.def??v(o,a.id),format:a,now:p,onAutoPause:e=>n.setTrialAutoPause(a.id,e),onClose:r,onRunAction:({kind:t,startedAt:i})=>!c||c.startedAt!==i?`This Sprint has already ended.`:t===`restart`&&!_(e,a.id,Date.now())?(m(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?n.dailyRestart(a.id):(n.dailyForfeit(a.id),h===a.id&&g(null)),r(),null),onToggle:(e,t)=>n.dailyPlay(a.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=f(a.id,Date.now());t===o?(Object.keys(e).length?n.dailyStart(a.id,{period:o,automations:e}):n.dailyStart(a.id),W(a.id),r()):(m(Date.now()),i||E({format:a,period:t}))},period:o,result:d,reward:R(a.id,o),rewarded:!!e.daily.rewarded?.[`${o}|${a.id}`],run:c},`${a.id}|${o}`)};return(0,N.jsxs)(`div`,{"aria-label":`sprints page`,children:[B?(0,N.jsx)(Xe,{actions:n,format:V,onBack:()=>g(null),onDetails:()=>Ae(V),run:B}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(I,{children:[(0,N.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${ae}/10 unbroken Dailies`,children:[`🔥 `,O,O>0?` (+${ge(O*s)} speed)`:``]}),(L>0||k)&&(0,N.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${L} ${L===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,L,L>0?` (+${ge(L*.02)} speed)`:``]})]}),(0,N.jsx)(ce,{"aria-label":`Last 10 Daily Sprints`,children:j.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=se[t],o=`${e}: ${i}${n>0?` · ${P(n)}`:``}`;return(0,N.jsxs)(le,{$tone:a,"aria-label":o,title:o,children:[(0,N.jsx)(ue,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,N.jsx)(de,{"aria-hidden":`true`,children:`📍`})]},e)})}),k&&(0,N.jsx)(fe,{"aria-label":`sprint checkpoints`,children:(0,N.jsxs)(pe,{"aria-label":`repair ${k.dates.length} missed ${k.dates.length===1?`day`:`days`} for ${k.cost}`,title:L<k.cost?`Not enough Checkpoints`:void 0,disabled:L<k.cost,$pulse:L>=k.cost,onClick:()=>n.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,k.cost]})}),(0,N.jsx)(ye,{children:C.map(t=>{let n=e.daily.runs[t.id],r=f(t.id,p),i=e.daily.results[r]?.[t.id],o=!n&&!i&&R(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=re(n,t.id,p),u=c?`Resume`:`Continue`,d=n?Je(n):0,m=!!(n||i),h=n?l(n.def):S[t.id]?.period===r?S[t.id]:null;return(0,N.jsx)(a,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Me.current[t.id]=e,(0,N.jsxs)(ve,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,N.jsxs)(be,{children:[(0,N.jsx)(xe,{$formatId:t.id,children:t.cadenceLabel}),(0,N.jsxs)(z,{children:[`· `,_e[t.id]]}),(0,N.jsxs)(Se,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(b(t.id,p)/1e3)]})]}),(0,N.jsx)(Ce,{children:h?.title??`${t.cadenceLabel} Sprint`}),(0,N.jsx)(we,{children:h?.hook??t.style}),(0,N.jsxs)(Te,{children:[(n||i||o)&&(0,N.jsx)(U,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,N.jsxs)(N.Fragment,{children:[s&&(0,N.jsxs)(z,{children:[`From `,n.def.dateId,` · `]}),(0,N.jsxs)(`strong`,{children:[c?`Paused · `:``,d,`% · `,qe(n),` left`]})]}):i?(0,N.jsx)(Ke,{result:i}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:`Not started`}),(0,N.jsx)(`br`,{}),(0,N.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})]})}),!n&&!i&&!o&&(0,N.jsx)(U,{children:`Not started`}),(0,N.jsxs)(Ee,{children:[m?(0,N.jsx)(K,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>je(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,N.jsx)(G,{$pulse:De[t.id]!==r,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>je(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,N.jsx)(G,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):ke(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,N.jsxs)(G,{"aria-label":`${u.toLowerCase()} sprint ${t.id}`,onClick:()=>W(t.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),n&&(0,N.jsx)(Oe,{$formatId:t.id,$percent:d,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,N.jsx)(`span`,{})}),e.wide&&e.render((0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Qe,{formatId:t.id,onOpened:Z,period:n?.def.dateId??r}),Ie({format:t,period:n?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),me.length>0&&(0,N.jsx)(he,{"aria-label":`sprint rewards to claim`,children:me.map(e=>(0,N.jsxs)(A.Fragment,{children:[(0,N.jsxs)(`span`,{children:[`🎁 1 `,x[e.tier-1]]}),(0,N.jsx)(K,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>n.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,N.jsx)(K,{"aria-label":`spend reward ${e.key}`,onClick:()=>n.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),i]}),Fe(),(0,N.jsx)(r,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=p.aside`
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
`,tt=(0,N.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,A.useState)(!1),[i,a]=(0,A.useState)(null),o=i??C.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,N.jsx)(c,{defaultId:o,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,N.jsxs)(k,{children:[(0,N.jsx)(d,{title:`Sprints`}),(0,N.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:a,onRunViewChange:r})]})})};export{nt as default};