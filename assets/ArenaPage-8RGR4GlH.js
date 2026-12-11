import{Gs as e,Ri as t,Ss as n,Yo as r,bs as i,dc as a,g as o,n as s,s as c}from"./PageHeader-BCOI0yst.js";import{RootDiv as l}from"./ChallengesPage-CWuosmmE.js";import{A as u,C as d,D as f,E as p,F as m,I as h,M as g,N as _,O as v,P as y,S as b,T as x,b as S,c as C,j as w,k as T,s as E,w as D,x as ee,y as O}from"./index-nQQuo3yp.js";import{t as k}from"./StatCard-DxUipDas.js";import{i as A,t as j}from"./react-sySUN5R7.js";var M=`tens_sprints_opened`,N=()=>{try{let e=JSON.parse(localStorage.getItem(M)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},P=(e,t)=>{let n={...N(),[e]:t};try{localStorage.setItem(M,JSON.stringify(n))}catch{}return n},F=A(j(),1),I=o(),te=a.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,L=a.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,R=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ne={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},re=a.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ie=a.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ae=a.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,oe=a.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,se=a.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,ce=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,z=a.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,le=a(L).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,B=e=>`${Math.round(e*100)}%`,ue={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},V={"10m":`good`,"1h":`info`,"10h":`violet`},H=(e,t)=>e.color[V[t]]??e.color.accent,de=a(k)`
  border-left: 3px solid ${e=>H(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,fe=a.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,pe=a.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,me=a.span`
  color: ${e=>H(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,U=a.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,he=a(U)`
  margin-inline-start: auto;
  white-space: nowrap;
`,W=a.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,ge=a(W).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,_e=a(U).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,ve=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,ye=a.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,be=a.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,G=a.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,K=a.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,xe=a(K)`
  margin-inline-start: auto;
`,q=a(c)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Se=a(c)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,J=a(c)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,Ce=a.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>H(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,Y=a.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,X=a.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Z=a(c)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,we=a.div`
  display: flex;
  flex-direction: column;
`,Te=a.section`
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
`,Ee=a.h2`
  color: ${e=>H(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,De=a.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Oe=a.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,ke=a(c)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Ae=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},je=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Ae(e)},Me=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ne=a.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Pe=a.button`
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
`,Fe=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Me.map(e=>{let i=O.filter(t=>t.group===e.id);return(0,I.jsxs)(Ne,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,I.jsx)(Y,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,I.jsxs)(Pe,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,I.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,I.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,I.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Ie=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Le(e);return(0,I.jsxs)(I.Fragment,{children:[i.length>0&&(0,I.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,I.jsx)($,{children:`Conditions`}),(0,I.jsx)(ve,{children:i.map(e=>(0,I.jsx)(ye,{$tone:e.tone,children:e.text},e.text))})]}),(0,I.jsx)(Fe,{def:e,isOn:t,onToggle:n})]})},Le=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${r(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Re={won:`✓ Won`,expired:`Expired`},ze=a.dialog`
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
`,Be=a.h2`
  color: ${e=>H(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=a.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=a(te).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ve=a(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,He=({result:e})=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`strong`,{children:Re[e.lastOutcome]??Re.expired}),e.bestSeconds!=null&&` · best ${Ae(e.bestSeconds)}`]}),Ue=e=>Ae(e.def.limitSeconds-e.simSeconds),We=e=>Math.round(u(e)*100),Ge=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,onAutoPause:u,onClose:d,onStart:f,onRunAction:m,onToggle:h})=>{let v=(0,F.useRef)(null),b=(0,F.useRef)(null),x=(0,F.useRef)(null),S=(0,F.useRef)(null),[C,T]=(0,F.useState)(null),[D,ee]=(0,F.useState)(``),[O,k]=(0,F.useState)({}),A=!c&&r?w(n,e.id):{},j=e=>c?_(c.game,e):O[e]??A[e]??!1,M=(e,t)=>{c?h(e,t):k(n=>({...n,[e]:t}))},N=!!(C&&c?.startedAt===C.startedAt),P=C?.kind===`restart`,te=y(c,e.id,o),L=P?`Restart`:`Forfeit`;(0,F.useLayoutEffect)(()=>{let e=v.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,F.useLayoutEffect)(()=>{N&&x.current?.focus()},[N]),(0,F.useLayoutEffect)(()=>{D&&S.current?.focus()},[D]);let R=()=>{N?(T(null),b.current.focus()):d()};return(0,I.jsxs)(ze,{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),R()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&R()},ref:v,role:`dialog`,children:[(0,I.jsxs)(X,{children:[(0,I.jsxs)(`div`,{children:[(0,I.jsx)(Be,{$formatId:e.id,ref:b,tabIndex:-1,children:g(t).title}),(0,I.jsxs)(U,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),(0,I.jsx)(ke,{"aria-label":`Close Sprint details`,onClick:d,type:`button`,variant:`ghost`,children:`×`})]}),(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`Objective`}),(0,I.jsx)(W,{children:t.objective.label})]}),(r||c)&&(0,I.jsx)(Ie,{def:t,formatId:e.id,isOn:j,onToggle:M}),(i||r&&c)&&(0,I.jsxs)(Q,{children:[i&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)($,{children:`Reward`}),(0,I.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,I.jsxs)(U,{children:[`Resets in `,je(p(e.id,o)/1e3)]})]}),(0,I.jsx)(Q,{children:(0,I.jsxs)(z,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,I.jsx)($,{children:`Auto-pause`}),(0,I.jsx)(E,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>u(!l)})]})}),c?(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`This run`}),(0,I.jsx)(G,{children:(0,I.jsxs)(`strong`,{children:[te?`Paused · `:``,We(c),`% · `,Ue(c),` left`]})}),!r&&(0,I.jsx)(U,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),D&&(0,I.jsx)(Y,{ref:S,role:`status`,tabIndex:-1,children:D}),N?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`strong`,{children:[L,` this Sprint?`]}),(0,I.jsxs)(U,{children:[`This run’s progress is lost`,P?` and a fresh run starts.`:`.`]}),(0,I.jsxs)(K,{children:[(0,I.jsx)(q,{ref:x,onClick:R,type:`button`,variant:`neutral`,children:`Cancel`}),(0,I.jsx)(q,{onClick:()=>{let e=m(C);T(null),e&&ee(e)},type:`button`,variant:P?`prestige`:`danger`,children:L})]})]}):(0,I.jsxs)(K,{children:[r&&(0,I.jsx)(J,{"aria-label":`restart sprint ${e.id}`,onClick:()=>T({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,I.jsx)(J,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>T({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,I.jsxs)(I.Fragment,{children:[s&&(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`Result`}),(0,I.jsx)(G,{$won:s.lastOutcome===`won`,children:(0,I.jsx)(He,{result:s})})]}),r&&(0,I.jsxs)(Ve,{children:[(0,I.jsxs)(be,{children:[(0,I.jsxs)(U,{children:[`Resets in `,je(p(e.id,o)/1e3)]}),(0,I.jsx)(q,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>f(O),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,I.jsxs)(U,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Ke=({format:e,run:t,actions:n,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=n,[s,c]=(0,F.useState)(!1),l=(0,F.useId)(),u=(0,F.useId)(),d=(0,F.useRef)(null),f=(0,F.useRef)(null),p=(0,F.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,F.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,F.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,F.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let h=(t,r)=>n.dailyPlay(e.id,t,r),g=We(t),v=t.def.objective??{label:``,target:0},y=t.metrics?.[v.key]??0,b=Ue(t),x=s?(0,I.jsxs)(Te,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,I.jsxs)(X,{children:[(0,I.jsxs)(`div`,{children:[(0,I.jsxs)(Ee,{$formatId:e.id,id:u,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,I.jsx)(U,{children:e.label})]}),(0,I.jsx)(ke,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,I.jsxs)(De,{children:[(0,I.jsx)(W,{children:v.label}),(0,I.jsxs)(U,{children:[`Now `,r(y),` · `,b,` left`]})]}),(0,I.jsx)(Ie,{def:t.def,formatId:e.id,isOn:e=>_(t.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,I.jsx)(Oe,{children:(0,I.jsx)(Se,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:t.game,goal:{percent:g,label:`${g}% · ${v.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:x,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,I.jsxs)(we,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,I.jsx)(Z,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,I.jsx)(C,{game:S})]})},qe=(e,t,n)=>{let[r,i]=(0,F.useState)({});return(0,F.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-Ba_nxxbg.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Je=({state:r,actions:a,afterSprints:o})=>{let[s,l]=(0,F.useState)(()=>Date.now()),[u,_]=(0,F.useState)(null),C=qe(v(`10m`,s),v(`1h`,s),v(`10h`,s)),[w,E]=(0,F.useState)(null);(0,F.useEffect)(()=>{let e=window.setInterval(()=>l(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let O=D(r,s),{streak:k,repair:A,run:j}=O,M=x(r,s,O),te=e=>`${e} Checkpoint${e===1?``:`s`} received`,L=t(r),z=L?f(r):[],V=r.daily.checkpoints??0,H=(t,n)=>{if(ee[t]===`monthlySpeed`)return r.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${B(e)} Factory speed`;if(!L)return null;let a=r.daily.rewardTiers?.[`${n}|${t}`]??T(r,t);return`🎁 1 ${i[a-1]}`},W=u?r.daily.runs[u]:null,ve=S.find(e=>e.id===u),[ye,K]=(0,F.useState)(N),[J,Y]=(0,F.useState)(null),X=e=>{a.dailyStart(e),_(e)},Z=e=>{let t=r.daily.runs[e.id],n=t?.def.dateId??v(e.id,Date.now());K(P(e.id,n)),E({format:e,period:n,def:t?.def})};return(0,I.jsxs)(`div`,{"aria-label":`sprints page`,children:[W?(0,I.jsx)(Ke,{actions:a,format:ve,onBack:()=>_(null),onDetails:()=>Z(ve),run:W}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(R,{children:[(0,I.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${j}/10 unbroken Dailies`,children:[`🔥 `,k,k>0?` (+${B(k*n)} speed)`:``]}),(V>0||A)&&(0,I.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${V} ${V===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,V,V>0?` (+${B(V*.02)} speed)`:``]})]}),(0,I.jsx)(re,{"aria-label":`Last 10 Daily Sprints`,children:M.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ne[t],o=`${e}: ${i}${n>0?` · ${te(n)}`:``}`;return(0,I.jsxs)(ie,{$tone:a,"aria-label":o,title:o,children:[(0,I.jsx)(ae,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,I.jsx)(oe,{"aria-hidden":`true`,children:`📍`})]},e)})}),A&&(0,I.jsx)(se,{"aria-label":`sprint checkpoints`,children:(0,I.jsxs)(ce,{"aria-label":`repair ${A.dates.length} missed ${A.dates.length===1?`day`:`days`} for ${A.cost}`,title:V<A.cost?`Not enough Checkpoints`:void 0,disabled:V<A.cost,$pulse:V>=A.cost,onClick:()=>a.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,A.cost]})}),(0,I.jsx)(fe,{children:S.map(e=>{let t=r.daily.runs[e.id],n=v(e.id,s),i=r.daily.results[n]?.[e.id],a=!t&&!i&&H(e.id,n),o=t&&(t.pauseLocked||t.def.dateId!==n),c=y(t,e.id,s),l=c?`Resume`:`Continue`,u=t?We(t):0,d=!!(t||i),f=t?g(t.def):C[e.id]?.period===n?C[e.id]:null;return(0,I.jsxs)(de,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,I.jsxs)(pe,{children:[(0,I.jsx)(me,{$formatId:e.id,children:e.cadenceLabel}),(0,I.jsxs)(U,{children:[`· `,ue[e.id]]}),(0,I.jsxs)(he,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,je(p(e.id,s)/1e3)]})]}),(0,I.jsx)(ge,{children:f?.title??`${e.cadenceLabel} Sprint`}),(0,I.jsx)(_e,{children:f?.hook??e.style}),(0,I.jsxs)(be,{children:[(t||i||a)&&(0,I.jsx)(G,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,I.jsxs)(I.Fragment,{children:[o&&(0,I.jsxs)(U,{children:[`From `,t.def.dateId,` · `]}),(0,I.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,Ue(t),` left`]})]}):i?(0,I.jsx)(He,{result:i}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`strong`,{children:`Not started`}),(0,I.jsx)(`br`,{}),(0,I.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:a})]})}),!t&&!i&&!a&&(0,I.jsx)(G,{children:`Not started`}),(0,I.jsxs)(xe,{children:[d?(0,I.jsx)(Se,{"aria-label":`sprint ${e.id} details`,onClick:()=>Z(e),type:`button`,variant:`plain`,children:`Details`}):(0,I.jsx)(q,{$pulse:ye[e.id]!==n,"aria-label":`open sprint ${e.id}`,onClick:()=>Z(e),type:`button`,variant:`prestige`,children:`Open`}),!t&&i&&(0,I.jsx)(q,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?Y(e):X(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,I.jsxs)(q,{"aria-label":`${l.toLowerCase()} sprint ${e.id}`,onClick:()=>_(e.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),t&&(0,I.jsx)(Ce,{$formatId:e.id,$percent:u,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,I.jsx)(`span`,{})})]},e.id)})}),z.length>0&&(0,I.jsx)(le,{"aria-label":`sprint rewards to claim`,children:z.map(e=>(0,I.jsxs)(F.Fragment,{children:[(0,I.jsxs)(`span`,{children:[`🎁 1 `,i[e.tier-1]]}),(0,I.jsx)(c,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>a.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,I.jsx)(c,{"aria-label":`spend reward ${e.key}`,onClick:()=>a.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),o]}),(()=>{if(!w)return null;let{format:e,period:t}=w,n=r.daily.runs[e.id],i=n?.def.dateId===t?n:null,o=t===v(e.id,s)&&!i?.pauseLocked,c=r.daily.results[t]?.[e.id],f=()=>E(null);return(0,I.jsx)(Ge,{autoPause:m(r,e.id),current:o,def:i?.def??w.def??d(t,e.id),format:e,now:s,onAutoPause:t=>a.setTrialAutoPause(e.id,t),onClose:f,onRunAction:({kind:t,startedAt:n})=>!i||i.startedAt!==n?`This Sprint has already ended.`:t===`restart`&&!b(r,e.id,Date.now())?(l(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?a.dailyRestart(e.id):(a.dailyForfeit(e.id),u===e.id&&_(null)),f(),null),onToggle:(t,n)=>a.dailyPlay(e.id,`automation`,{key:t,enabled:n}),onStart:n=>{let r=v(e.id,Date.now());r===t?(Object.keys(n).length?a.dailyStart(e.id,{period:t,automations:n}):a.dailyStart(e.id),_(e.id),f()):(l(Date.now()),E({format:e,period:r}))},period:t,result:c,reward:H(e.id,t),rewarded:!!r.daily.rewarded?.[`${t}|${e.id}`],run:i},`${e.id}|${t}`)})(),(0,I.jsx)(h,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{X(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},Ye=a.aside`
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
`,Xe=(0,I.jsxs)(Ye,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,I.jsx)(`a`,{href:`https://tens.mohanpednekar.com/beta`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · Android planned.`]}),Ze=({game:e})=>(0,I.jsxs)(l,{children:[(0,I.jsx)(s,{title:`Arena`}),(0,I.jsx)(Je,{actions:e.actions,state:e.state,afterSprints:Xe})]});export{Ze as default};