import{ec as e,f as t,fs as n,ji as r,n as i,o as a,us as o,zo as s}from"./PageHeader-zROG6z0U.js";import{RootDiv as c}from"./ChallengesPage-Zt5VaQwE.js";import{A as l,C as u,D as d,E as f,O as p,S as m,T as h,_ as g,b as _,c as v,g as y,k as b,l as x,v as S,w as C,x as w,y as T}from"./index-DYZSHkq7.js";import{t as E}from"./StatCard-BGjPMyOb.js";import{i as D,t as O}from"./react-sySUN5R7.js";var k=`tens_sprints_opened`,A=()=>{try{let e=JSON.parse(localStorage.getItem(k)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},ee=(e,t)=>{let n={...A(),[e]:t};try{localStorage.setItem(k,JSON.stringify(n))}catch{}return n},j=D(O(),1),M=t(),N=e.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,P=e.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,te=e.span`
  display: block;
`,F=e.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,I=e(P).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,L=e=>`${Math.round(e*100)}%`,R={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[R[t]]??e.color.accent,ne=e(E)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,re=e.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ie=e.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,ae=e.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=e.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,oe=e(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=e.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,H=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,U=e.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,W=e(B)`
  display: block;
  margin-top: 0.35rem;
`,se=e.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,G=e.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,K=e.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,ce=e(K)`
  margin-inline-start: auto;
`,q=e(a)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,J=e(a)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,le=e(a)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,ue=e.div`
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
`,de=e.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,fe=e.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,pe=e(a)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,me=e.div`
  display: flex;
  flex-direction: column;
`,he=e.section`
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
`,ge=e.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,_e=e.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,ve=e.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,ye=e(a)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Y=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},be=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Y(e)},xe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Se=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=xe.map(e=>({group:e,missing:y.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},Ce=e.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.55rem;

  > span:first-child {
    flex-basis: 100%;
  }
`,we=e.button`
  background: ${e=>e.$on?`color-mix(in srgb, ${e.theme.color.good} 18%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.good:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-height: 1.75rem;
  padding: 0.1rem 0.6rem;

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
`,Te=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return xe.map(r=>{let i=y.filter(e=>e.group===r.id);return(0,M.jsxs)(Ce,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,M.jsx)(de,{as:`span`,children:r.title}),i.map(i=>{let a=n.has(i.key),o=a&&d(e.game,i.key),s=`${r.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?` — tap to pause`:` — tap to resume`:``;return(0,M.jsx)(we,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,disabled:!a,onClick:a?()=>t(i.key,!o):void 0,title:`${s}: ${c}${l}`,type:`button`,$on:o,children:i.label},i.key)})]},r.id)})},Ee=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${s(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),De={won:`✓ Won`,expired:`Expired`},Oe=e.dialog`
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
  padding: ${e=>e.theme.space.lg};
  width: 27rem;

  &::backdrop {
    background: color-mix(in srgb, ${e=>e.theme.color.page} 68%, transparent);
  }
`,ke=e.h2`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,X=e.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,Z=e(N).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ae=e(q)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,je=({result:e})=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`strong`,{children:De[e.lastOutcome]??De.expired}),e.bestSeconds!=null&&` · best ${Y(e.bestSeconds)}`]}),Q=e=>Y(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(f(e)*100),Me=({format:e,def:t,period:n,current:r,reward:i,rewarded:o,now:s,result:c,run:l,autoPause:u,onAutoPause:d,onClose:f,onStart:h,onRunAction:g})=>{let _=(0,j.useRef)(null),v=(0,j.useRef)(null),y=(0,j.useRef)(null),b=(0,j.useRef)(null),S=(0,j.useId)(),[C,w]=(0,j.useState)(null),[T,E]=(0,j.useState)(``),D=Ee(t),O=Se(t),k=!!(C&&l?.startedAt===C.startedAt),A=C?.kind===`restart`,ee=p(l,e.id,s),N=A?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,j.useLayoutEffect)(()=>{k&&y.current?.focus()},[k]),(0,j.useLayoutEffect)(()=>{T&&b.current?.focus()},[T]);let P=()=>{k?(w(null),v.current.focus()):f()};return(0,M.jsxs)(Oe,{"aria-labelledby":S,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),P()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&P()},ref:_,role:`dialog`,children:[(0,M.jsxs)(fe,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(ke,{$formatId:e.id,id:S,ref:v,tabIndex:-1,children:[e.cadenceLabel,` Sprint`]}),(0,M.jsxs)(B,{children:[e.label,!r&&` · from ${n}`]})]}),(0,M.jsx)(a,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`Close`})]}),(0,M.jsxs)(X,{children:[(0,M.jsx)(Z,{children:`Objective`}),(0,M.jsx)(V,{children:t.objective.label})]}),(D.length>0||O)&&(0,M.jsxs)(X,{"aria-label":`sprint ${e.id} conditions`,children:[(0,M.jsx)(Z,{children:`Conditions`}),D.length>0&&(0,M.jsx)(H,{children:D.map(e=>(0,M.jsx)(U,{$tone:e.tone,children:e.text},e.text))}),O&&(0,M.jsx)(W,{children:O})]}),(i||r)&&(0,M.jsxs)(X,{children:[i&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Z,{children:`Reward`}),(0,M.jsxs)(`div`,{children:[o?`✓ `:``,i]})]}),r&&(0,M.jsxs)(B,{children:[`Resets in `,be(m(e.id,s)/1e3)]})]}),(0,M.jsx)(X,{children:(0,M.jsxs)(F,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,M.jsx)(Z,{children:`Auto-pause`}),(0,M.jsx)(x,{$on:u,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":u,onClick:()=>d(!u)})]})}),l?(0,M.jsxs)(X,{children:[(0,M.jsx)(Z,{children:`This run`}),(0,M.jsx)(G,{children:(0,M.jsxs)(`strong`,{children:[ee?`Paused · `:``,$(l),`% · `,Q(l),` left`]})}),!r&&(0,M.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,M.jsx)(de,{ref:b,role:`status`,tabIndex:-1,children:T}),k?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`strong`,{children:[N,` this Sprint?`]}),(0,M.jsxs)(B,{children:[`This run’s progress is lost`,A?` and a fresh run starts.`:`.`]}),(0,M.jsxs)(K,{children:[(0,M.jsx)(q,{ref:y,onClick:P,type:`button`,variant:`neutral`,children:`Cancel`}),(0,M.jsx)(q,{onClick:()=>{let e=g(C);w(null),e&&E(e)},type:`button`,variant:A?`prestige`:`danger`,children:N})]})]}):(0,M.jsxs)(K,{children:[r&&(0,M.jsx)(le,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,M.jsx)(le,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,M.jsxs)(M.Fragment,{children:[c&&(0,M.jsxs)(X,{children:[(0,M.jsx)(Z,{children:`Result`}),(0,M.jsx)(G,{$won:c.lastOutcome===`won`,children:(0,M.jsx)(je,{result:c})})]}),r&&(0,M.jsx)(Ae,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,onClick:h,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},Ne=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,c]=(0,j.useState)(!1),l=(0,j.useId)(),u=(0,j.useId)(),d=(0,j.useRef)(null),f=(0,j.useRef)(null),p=(0,j.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,j.useLayoutEffect)(()=>{o&&f.current?.focus({preventScroll:!0})},[o]),(0,j.useEffect)(()=>{if(!o)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,j.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let h=(t,r)=>n.dailyPlay(e.id,t,r),g=$(t),_=t.def.objective??{label:``,target:0},y=t.metrics?.[_.key]??0,b=Q(t),x=o?(0,M.jsxs)(he,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,M.jsxs)(fe,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(ge,{$formatId:e.id,id:u,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,M.jsx)(B,{children:e.label})]}),(0,M.jsx)(ye,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,M.jsxs)(_e,{children:[(0,M.jsx)(V,{children:_.label}),(0,M.jsxs)(B,{children:[`Now `,s(y),` · `,b,` left`]})]}),(0,M.jsx)(Te,{onToggle:(e,t)=>h(`automation`,{key:e,enabled:t}),run:t}),(0,M.jsx)(ve,{children:(0,M.jsx)(J,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,S={state:t.game,goal:{percent:g,label:`${g}% · ${_.label}`,timeLeft:b,ariaLabel:`progress toward the sprint objective: ${_.label}`,panel:x,panelId:o?l:void 0,open:o,onToggle:()=>o?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,M.jsxs)(me,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,M.jsx)(pe,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,M.jsx)(v,{game:S})]})},Pe=({state:e,actions:t})=>{let[i,s]=(0,j.useState)(()=>Date.now()),[c,d]=(0,j.useState)(null),[f,v]=(0,j.useState)(null);(0,j.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:y,repair:x,run:E}=w(e,i),D=r(e),O=D?u(e):[],k=e.daily.checkpoints??0,N=(t,n)=>{if(S[t]===`checkpoint`)return`🎁 1 Checkpoint`;if(!D)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??h(e,t);return`🎁 1 ${o[r-1]}`},F=c?e.daily.runs[c]:null,R=g.find(e=>e.id===c),[z,V]=(0,j.useState)(A),[H,U]=(0,j.useState)(null),W=e=>{t.dailyStart(e),d(e)},K=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??C(t.id,Date.now());V(ee(t.id,r)),v({format:t,period:r,def:n?.def})};return(0,M.jsxs)(`div`,{"aria-label":`sprints page`,children:[F?(0,M.jsx)(Ne,{actions:t,format:R,onBack:()=>d(null),onDetails:()=>K(R),run:F}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(P,{children:[(0,M.jsxs)(`span`,{"aria-label":`sprint streak`,title:`${E} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 Streak `,y,y>0?` (+${L(y*n)} speed)`:``,` · Next Checkpoint `,E,`/`,10]}),k>0&&(0,M.jsxs)(te,{"aria-label":`sprint checkpoint bonus`,children:[`📍 `,k,` `,k===1?`Checkpoint`:`Checkpoints`,` (+`,L(k*.02),` speed)`]})]}),(0,M.jsx)(re,{children:g.map(t=>{let n=e.daily.runs[t.id],r=C(t.id,i),a=e.daily.results[r]?.[t.id],o=!n&&!a&&N(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=p(n,t.id,i),l=c?`Resume`:`Continue`,u=n?$(n):0,f=!!(n||a);return(0,M.jsxs)(ne,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,M.jsxs)(ie,{children:[(0,M.jsx)(ae,{$formatId:t.id,children:t.cadenceLabel}),(0,M.jsx)(B,{children:t.label}),(0,M.jsxs)(oe,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,be(m(t.id,i)/1e3)]})]}),(0,M.jsxs)(se,{children:[(n||a||o)&&(0,M.jsx)(G,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,M.jsxs)(M.Fragment,{children:[s&&(0,M.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,M.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,Q(n),` left`]})]}):a?(0,M.jsx)(je,{result:a}):(0,M.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})}),(0,M.jsxs)(ce,{children:[f?(0,M.jsx)(J,{"aria-label":`sprint ${t.id} details`,onClick:()=>K(t),type:`button`,variant:`plain`,children:`Details`}):(0,M.jsx)(q,{$pulse:z[t.id]!==r,"aria-label":`open sprint ${t.id}`,onClick:()=>K(t),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,M.jsx)(q,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?U(t):W(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,M.jsxs)(q,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>d(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,M.jsx)(ue,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,M.jsx)(`span`,{})})]},t.id)})}),O.length>0&&(0,M.jsx)(I,{"aria-label":`sprint rewards to claim`,children:O.map(e=>(0,M.jsxs)(j.Fragment,{children:[(0,M.jsxs)(`span`,{children:[`🎁 1 `,o[e.tier-1]]}),(0,M.jsx)(a,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>t.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,M.jsx)(a,{"aria-label":`spend reward ${e.key}`,onClick:()=>t.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),x&&(0,M.jsxs)(I,{"aria-label":`sprint checkpoints`,children:[(0,M.jsxs)(`span`,{children:[x.dates.length,` missed `,x.dates.length===1?`day`:`days`]}),(0,M.jsxs)(a,{"aria-label":`repair ${x.dates.length} missed days for ${x.cost}`,disabled:k<x.cost,onClick:()=>t.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · 📍 `,x.cost]})]})]}),(()=>{if(!f)return null;let{format:n,period:r}=f,a=e.daily.runs[n.id],o=a?.def.dateId===r?a:null,l=r===C(n.id,i)&&!o?.pauseLocked,u=e.daily.results[r]?.[n.id],p=()=>v(null);return(0,M.jsx)(Me,{autoPause:b(e,n.id),current:l,def:o?.def??f.def??_(r,n.id),format:n,now:i,onAutoPause:e=>t.setTrialAutoPause(n.id,e),onClose:p,onRunAction:({kind:r,startedAt:i})=>!o||o.startedAt!==i?`This Sprint has already ended.`:r===`restart`&&!T(e,n.id,Date.now())?(s(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(r===`restart`?t.dailyRestart(n.id):(t.dailyForfeit(n.id),c===n.id&&d(null)),p(),null),onStart:()=>{let e=C(n.id,Date.now());e===r?(t.dailyStart(n.id),d(n.id),p()):(s(Date.now()),v({format:n,period:e}))},period:r,result:u,reward:N(n.id,r),rewarded:!!e.daily.rewarded?.[`${r}|${n.id}`],run:o})})(),(0,M.jsx)(l,{confirmLabel:`Replay`,onCancel:()=>U(null),onConfirm:()=>{W(H.id),U(null)},open:!!H,title:H?`Replay ${H.cadenceLabel} Sprint?`:``,children:H&&`Starts a new run lasting ${H.label}.`})]})},Fe=({game:e})=>(0,M.jsxs)(c,{children:[(0,M.jsx)(i,{title:`Arena`}),(0,M.jsx)(Pe,{actions:e.actions,state:e.state})]});export{Fe as default};