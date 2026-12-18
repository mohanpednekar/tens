import{$r as e,At as t,B as n,Dt as r,Et as i,H as a,Lr as o,Ni as s,Ot as c,St as l,Tt as u,V as d,W as f,_t as p,aa as m,bt as h,ca as g,ci as _,gt as v,ht as ee,ji as y,kt as te,la as b,mt as x,pi as S,pt as C,q as w,qi as T,r as E,vt as ne,wt as re,xt as ie,yt as ae,z as oe}from"./index-glLnYtCS.js";import{RootDiv as D}from"./ChallengesPage-DKrQ_WJ5.js";import{t as se}from"./Switch-BkpzRGBd.js";var O=b(g(),1),k=`tens_sprints_opened`,ce=()=>{try{let e=JSON.parse(localStorage.getItem(k)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},A=(e,t)=>{let n={...ce(),[e]:t};try{localStorage.setItem(k,JSON.stringify(n))}catch{}return n},j=S(),M=m.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,N=m.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,P=m.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,le={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},ue=m.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,de=m.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,fe=m.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,pe=m.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,me=m.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,he=m(_)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,F=m.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,ge=m(N).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,I=e=>`${Math.round(e*100)}%`,_e={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},L={"10m":`good`,"1h":`info`,"10h":`violet`},R=(e,t)=>e.color[L[t]]??e.color.accent,ve=m(n)`
  border-left: 3px solid ${e=>R(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ye=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,be=m.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,xe=m.span`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,z=m.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Se=m(z)`
  margin-inline-start: auto;
  white-space: nowrap;
`,B=m.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Ce=m(B).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,we=m(z).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,Te=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,V=m.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Ee=m.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,H=m.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,U=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,De=m(U)`
  margin-inline-start: auto;
`,W=m(_)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,G=m(_)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,K=m(_)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,Oe=m.div`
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
`,q=m.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,J=m.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Y=m(_)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,ke=m.div`
  display: flex;
  flex-direction: column;
`,Ae=m.section`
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
`,je=m.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Me=m.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ne=m.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=m(_)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=m.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=m.button`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=C.filter(t=>t.group===e.id);return(0,j.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,j.jsx)(q,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,j.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,j.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,j.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,j.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,j.jsxs)(j.Fragment,{children:[i.length>0&&(0,j.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,j.jsx)($,{children:`Conditions`}),(0,j.jsx)(Te,{children:i.map(e=>(0,j.jsx)(V,{$tone:e.tone,children:e.text},e.text))})]}),(0,j.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=t=>[...(t.conditions??[]).map(e=>({text:e,tone:`rule`})),t.startBytes>0&&{text:`Start ${e(t.startBytes)} B`,tone:`start`},t.headStart?.scaleUps>0&&{text:`${t.headStart.scaleUps} Scale Up${t.headStart.scaleUps===1?``:`s`}`,tone:`start`},t.headStart?.overclock>0&&{text:`Overclock ${t.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=m.dialog`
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
`,Ue=m.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=m.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=m.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=m(M).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=m(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(u(e)*100),Ye=({format:e,def:t,period:n,current:a,reward:o,rewarded:s,now:l,result:u,run:d,autoPause:f,inPanel:p=!1,onAutoPause:m,onClose:g,onStart:_,onRunAction:v,onToggle:ee})=>{let y=(0,O.useRef)(null),b=(0,O.useRef)(null),x=(0,O.useRef)(null),S=(0,O.useRef)(null),[C,w]=(0,O.useState)(null),[T,E]=(0,O.useState)(``),[ne,re]=(0,O.useState)({}),ie=!d&&a?i(n,e.id):{},ae=e=>d?c(d.game,e):ne[e]??ie[e]??!1,oe=(e,t)=>{d?ee(e,t):re(n=>({...n,[e]:t}))},D=!!(C&&d?.startedAt===C.startedAt),k=C?.kind===`restart`,ce=te(d,e.id,l),A=k?`Restart`:`Forfeit`;(0,O.useLayoutEffect)(()=>{if(p)return;let e=y.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[p]),(0,O.useLayoutEffect)(()=>{D&&x.current?.focus()},[D]),(0,O.useLayoutEffect)(()=>{T&&S.current?.focus()},[T]);let M=()=>{D?(w(null),b.current.focus()):g()},N=()=>{let e=v(C);if(w(null),e)E(e);else if(p){b.current?.focus();let e=P.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},P=(0,O.useRef)(null);(0,O.useEffect)(()=>{let e=P.current;if(!p||!D||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),b.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[p,D]);let le=p?{ref:P}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),M()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&M()},ref:y,role:`dialog`};return(0,j.jsxs)(p?Ue:He,{...le,children:[(0,j.jsxs)(J,{children:[(0,j.jsxs)(`div`,{children:[(0,j.jsx)(We,{$formatId:e.id,ref:b,tabIndex:-1,children:r(t).title}),(0,j.jsxs)(z,{children:[e.cadenceLabel,` Sprint · `,e.label,!a&&` · from ${n}`]})]}),!p&&(0,j.jsx)(X,{"aria-label":`Close Sprint details`,onClick:g,type:`button`,variant:`ghost`,children:`×`})]}),(0,j.jsxs)(Q,{children:[(0,j.jsx)($,{children:`Objective`}),(0,j.jsx)(B,{children:t.objective.label})]}),(a||d)&&(0,j.jsx)(ze,{def:t,formatId:e.id,isOn:ae,onToggle:oe}),(o||a&&d)&&(0,j.jsxs)(Q,{children:[o&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)($,{children:`Reward`}),(0,j.jsxs)(`div`,{children:[s?`✓ `:``,o]})]}),a&&d&&(0,j.jsxs)(z,{children:[`Resets in `,Pe(h(e.id,l)/1e3)]})]}),(0,j.jsx)(Q,{children:(0,j.jsxs)(F,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,j.jsx)($,{children:`Auto-pause`}),(0,j.jsx)(se,{$on:f,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":f,onClick:()=>m(!f)})]})}),d?(0,j.jsxs)(Q,{children:[(0,j.jsx)($,{children:`This run`}),(0,j.jsx)(H,{children:(0,j.jsxs)(`strong`,{children:[ce?`Paused · `:``,Je(d),`% · `,qe(d),` left`]})}),!a&&(0,j.jsx)(z,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,j.jsx)(q,{ref:S,role:`status`,tabIndex:-1,children:T}),D?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(`strong`,{children:[A,` this Sprint?`]}),(0,j.jsxs)(z,{children:[`This run’s progress is lost`,k?` and a fresh run starts.`:`.`]}),(0,j.jsxs)(U,{children:[(0,j.jsx)(W,{ref:x,onClick:M,type:`button`,variant:`neutral`,children:`Cancel`}),(0,j.jsx)(W,{onClick:N,type:`button`,variant:k?`prestige`:`danger`,children:A})]})]}):(0,j.jsxs)(U,{children:[a&&(0,j.jsx)(K,{"aria-label":`restart sprint ${e.id}`,onClick:()=>w({kind:`restart`,startedAt:d.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,j.jsx)(K,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:d.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,j.jsxs)(j.Fragment,{children:[u&&(0,j.jsxs)(Q,{children:[(0,j.jsx)($,{children:`Result`}),(0,j.jsx)(H,{$won:u.lastOutcome===`won`,children:(0,j.jsx)(Ke,{result:u})})]}),a&&(0,j.jsxs)(Ge,{children:[(0,j.jsxs)(Ee,{children:[(0,j.jsxs)(z,{children:[`Resets in `,Pe(h(e.id,l)/1e3)]}),(0,j.jsx)(W,{"aria-label":`${u?`replay`:`start`} sprint ${e.id}`,onClick:()=>_(ne),type:`button`,variant:`prestige`,children:u?`↻ Replay`:`Start`})]}),(0,j.jsxs)(z,{children:[`Your timer starts when you tap `,u?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:t,run:n,actions:r,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=r,[s,l]=(0,O.useState)(!1),u=(0,O.useId)(),d=(0,O.useId)(),f=(0,O.useRef)(null),p=(0,O.useRef)(null),m=(0,O.useRef)(null),h=()=>{f.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),l(!1)};(0,O.useLayoutEffect)(()=>{s&&p.current?.focus({preventScroll:!0})},[s]),(0,O.useEffect)(()=>{if(!s)return;let e=e=>{f.current?.contains(e.target)||m.current?.contains(e.target)||(f.current?.contains(document.activeElement)&&m.current?.focus({preventScroll:!0}),l(!1))},t=e=>{e.key===`Escape`&&(f.current?.contains(e.target)||m.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),m.current?.focus({preventScroll:!0}),l(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,O.useLayoutEffect)(()=>(o(t.id,!0),()=>o(t.id,!1)),[t.id,o]);let g=(e,n)=>r.dailyPlay(t.id,e,n),_=Je(n),v=n.def.objective??{label:``,target:0},ee=n.metrics?.[v.key]??0,y=qe(n),te=s?(0,j.jsxs)(Ae,{"aria-labelledby":d,"data-no-view-swipe":!0,id:u,ref:f,role:`dialog`,children:[(0,j.jsxs)(J,{children:[(0,j.jsxs)(`div`,{children:[(0,j.jsxs)(je,{$formatId:t.id,id:d,ref:p,tabIndex:-1,children:[t.cadenceLabel,` Sprint controls`]}),(0,j.jsx)(z,{children:t.label})]}),(0,j.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,j.jsxs)(Me,{children:[(0,j.jsx)(B,{children:v.label}),(0,j.jsxs)(z,{children:[`Now `,e(ee),` · `,y,` left`]})]}),(0,j.jsx)(ze,{def:n.def,formatId:t.id,isOn:e=>c(n.game,e),onToggle:(e,t)=>g(`automation`,{key:e,enabled:t})}),(0,j.jsx)(Ne,{children:(0,j.jsx)(G,{"aria-label":`sprint ${t.id} details`,onClick:()=>{m.current?.focus({preventScroll:!0}),l(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,b={state:n.game,goal:{percent:_,label:`${_}% · ${v.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${v.label}`,panel:te,panelId:s?u:void 0,open:s,onToggle:()=>s?h():l(!0),triggerRef:m},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:r.recordTitleDescriptionOpened,buyTierQuantity:e=>g(`buyTier`,e),buyTickspeedMultiplier:e=>g(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>g(`clockSpeed`),scaleUp:()=>g(`scaleUp`),overclock:()=>g(`overclock`),consumeXpForLastTierTickspeed:e=>g(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,j.jsxs)(ke,{"aria-label":`sprint run ${t.id}`,"data-guide-blocker":!0,children:[(0,j.jsx)(Y,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,j.jsx)(E,{game:b})]})},Ze=(e,t,n)=>{let[r,i]=(0,O.useState)({});return(0,O.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-CoH8sg5A.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,O.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:e,actions:n,afterSprints:i,onPick:a,onRunViewChange:c})=>{let[u,m]=(0,O.useState)(()=>Date.now()),[g,_]=(0,O.useState)(null),b=Ze(l(`10m`,u),l(`1h`,u),l(`10h`,u)),[S,C]=(0,O.useState)(null);(0,O.useEffect)(()=>{let e=window.setInterval(()=>m(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let w=ne(e,u),{streak:E,repair:D,run:se}=w,k=ae(e,u,w),M=e=>`${e} Checkpoint${e===1?``:`s`} received`,N=o(e),F=N?ie(e):[],L=e.daily.checkpoints??0,R=(t,n)=>{if(ee[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${I(T)} Factory speed`;if(!N)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??re(e,t);return`🎁 1 ${y[r-1]}`},B=g?e.daily.runs[g]:null,Te=x.find(e=>e.id===g);(0,O.useLayoutEffect)(()=>{c?.(!!B)},[c,B]);let V=(0,O.useRef)(null),U=e=>{a?.(e),V.current=e,_(e)},[K,q]=(0,O.useState)(ce),[J,Y]=(0,O.useState)(null),ke=e=>{n.dailyStart(e),U(e)},Ae=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??l(t.id,Date.now());q(A(t.id,r)),C({format:t,period:r,def:n?.def}),a?.(t.id),V.current=t.id},je=(t,n,r)=>{if(!n.wide){Ae(t);return}let i=e.daily.runs[t.id];q(A(t.id,i?.def.dateId??l(t.id,Date.now()))),n.show(r)},Me=(0,O.useRef)({}),Ne=f(),X=(0,O.useRef)(S);X.current=S,(0,O.useEffect)(()=>{if(!Ne)return;let e=X.current?.format.id??V.current;V.current=null,e&&Me.current[e]?.show(),C(null)},[Ne]);let Z=(e,t)=>q(A(e,t)),Fe=()=>S&&Ie(S,{close:()=>C(null)}),Ie=(r,{close:i,inPanel:a=!1})=>{let{format:o,period:s}=r,c=e.daily.runs[o.id],d=c?.def.dateId===s?c:null,f=s===l(o.id,u)&&!d?.pauseLocked,h=e.daily.results[s]?.[o.id];return(0,j.jsx)(Ye,{inPanel:a,autoPause:t(e,o.id),current:f,def:d?.def??r.def??p(s,o.id),format:o,now:u,onAutoPause:e=>n.setTrialAutoPause(o.id,e),onClose:i,onRunAction:({kind:t,startedAt:r})=>!d||d.startedAt!==r?`This Sprint has already ended.`:t===`restart`&&!v(e,o.id,Date.now())?(m(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?n.dailyRestart(o.id):(n.dailyForfeit(o.id),g===o.id&&_(null)),i(),null),onToggle:(e,t)=>n.dailyPlay(o.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=l(o.id,Date.now());t===s?(Object.keys(e).length?n.dailyStart(o.id,{period:s,automations:e}):n.dailyStart(o.id),U(o.id),i()):(m(Date.now()),a||C({format:o,period:t}))},period:s,result:h,reward:R(o.id,s),rewarded:!!e.daily.rewarded?.[`${s}|${o.id}`],run:d},`${o.id}|${s}`)};return(0,j.jsxs)(`div`,{"aria-label":`sprints page`,children:[B?(0,j.jsx)(Xe,{actions:n,format:Te,onBack:()=>_(null),onDetails:()=>Ae(Te),run:B}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsxs)(P,{children:[(0,j.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${se}/10 unbroken Dailies`,children:[`🔥 `,E,E>0?` (+${I(E*s)} speed)`:``]}),(L>0||D)&&(0,j.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${L} ${L===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,L,L>0?` (+${I(L*.02)} speed)`:``]})]}),(0,j.jsx)(ue,{"aria-label":`Last 10 Daily Sprints`,children:k.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=le[t],o=`${e}: ${i}${n>0?` · ${M(n)}`:``}`;return(0,j.jsxs)(de,{$tone:a,"aria-label":o,title:o,children:[(0,j.jsx)(fe,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,j.jsx)(pe,{"aria-hidden":`true`,children:`📍`})]},e)})}),D&&(0,j.jsx)(me,{"aria-label":`sprint checkpoints`,children:(0,j.jsxs)(he,{"aria-label":`repair ${D.dates.length} missed ${D.dates.length===1?`day`:`days`} for ${D.cost}`,title:L<D.cost?`Not enough Checkpoints`:void 0,disabled:L<D.cost,$pulse:L>=D.cost,onClick:()=>n.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,D.cost]})}),(0,j.jsx)(ye,{children:x.map(t=>{let n=e.daily.runs[t.id],i=l(t.id,u),a=e.daily.results[i]?.[t.id],o=!n&&!a&&R(t.id,i),s=n&&(n.pauseLocked||n.def.dateId!==i),c=te(n,t.id,u),f=c?`Resume`:`Continue`,p=n?Je(n):0,m=!!(n||a),g=n?r(n.def):b[t.id]?.period===i?b[t.id]:null;return(0,j.jsx)(d,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Me.current[t.id]=e,(0,j.jsxs)(ve,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,j.jsxs)(be,{children:[(0,j.jsx)(xe,{$formatId:t.id,children:t.cadenceLabel}),(0,j.jsxs)(z,{children:[`· `,_e[t.id]]}),(0,j.jsxs)(Se,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(h(t.id,u)/1e3)]})]}),(0,j.jsx)(Ce,{children:g?.title??`${t.cadenceLabel} Sprint`}),(0,j.jsx)(we,{children:g?.hook??t.style}),(0,j.jsxs)(Ee,{children:[(n||a||o)&&(0,j.jsx)(H,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,j.jsxs)(j.Fragment,{children:[s&&(0,j.jsxs)(z,{children:[`From `,n.def.dateId,` · `]}),(0,j.jsxs)(`strong`,{children:[c?`Paused · `:``,p,`% · `,qe(n),` left`]})]}):a?(0,j.jsx)(Ke,{result:a}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`strong`,{children:`Not started`}),(0,j.jsx)(`br`,{}),(0,j.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})]})}),!n&&!a&&!o&&(0,j.jsx)(H,{children:`Not started`}),(0,j.jsxs)(De,{children:[m?(0,j.jsx)(G,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>je(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,j.jsx)(W,{$pulse:K[t.id]!==i,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>je(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,j.jsx)(W,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):ke(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,j.jsxs)(W,{"aria-label":`${f.toLowerCase()} sprint ${t.id}`,onClick:()=>U(t.id),type:`button`,variant:`primary`,children:[`▶ `,f]})]})]}),n&&(0,j.jsx)(Oe,{$formatId:t.id,$percent:p,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":p,role:`progressbar`,children:(0,j.jsx)(`span`,{})}),e.wide&&e.render((0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Qe,{formatId:t.id,onOpened:Z,period:n?.def.dateId??i}),Ie({format:t,period:n?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),F.length>0&&(0,j.jsx)(ge,{"aria-label":`sprint rewards to claim`,children:F.map(e=>(0,j.jsxs)(O.Fragment,{children:[(0,j.jsxs)(`span`,{children:[`🎁 1 `,y[e.tier-1]]}),(0,j.jsx)(G,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>n.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,j.jsx)(G,{"aria-label":`spend reward ${e.key}`,onClick:()=>n.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),i]}),Fe(),(0,j.jsx)(oe,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{ke(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=m.aside`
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
`,tt=(0,j.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,j.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,j.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,O.useState)(!1),[i,o]=(0,O.useState)(null),s=i??x.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,j.jsx)(a,{defaultId:s,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,j.jsxs)(D,{children:[(0,j.jsx)(w,{title:`Sprints`}),(0,j.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:o,onRunViewChange:r})]})})};export{nt as default};