import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{A as t,Ac as n,B as r,Ca as i,D as a,I as o,L as s,N as c,O as l,P as u,Q as d,T as f,U as p,Xc as m,_ as h,ac as g,j as _,js as v,k as y,n as b,sc as x,st as S,v as C,x as w,y as T,z as E}from"./PageHeader-ZezXIx08.js";import{RootDiv as D}from"./ChallengesPage-CYYeRREi.js";import{t as O,v as ee}from"./index-Df_w2Cmi.js";import{n as k,o as te,t as ne}from"./SidePanel-BOazOo0o.js";import{t as A}from"./react-DlmbjZJV.js";import{t as j}from"./StatCard-CJOA6qG5.js";import{t as M}from"./Switch-Csp5LtXL.js";var N=e(A(),1),P=`tens_sprints_opened`,re=()=>{try{let e=JSON.parse(localStorage.getItem(P)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},F=(e,t)=>{let n={...re(),[e]:t};try{localStorage.setItem(P,JSON.stringify(n))}catch{}return n},I=S(),L=m.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ie=m.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,R=m.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ae={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},oe=m.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,se=m.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ce=m.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,le=m.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,ue=m.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,de=m(d)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,fe=m.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,pe=m(ie).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,me=e=>`${Math.round(e*100)}%`,he={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},ge={"10m":`good`,"1h":`info`,"10h":`violet`},z=(e,t)=>e.color[ge[t]]??e.color.accent,_e=m(j)`
  border-left: 3px solid ${e=>z(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ve=m.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,ye=m.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,be=m.span`
  color: ${e=>z(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,B=m.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,xe=m(B)`
  margin-inline-start: auto;
  white-space: nowrap;
`,V=m.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Se=m(V).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Ce=m(B).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,H=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,we=m.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Te=m.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,U=m.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,W=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ee=m(W)`
  margin-inline-start: auto;
`,G=m(d)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,De=m(d)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,K=m(d)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,Oe=m.div`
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
`,ke=m.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,q=m.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,J=m(d)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Y=m.div`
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
  color: ${e=>z(e.theme,e.$formatId)};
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
`,X=m(d)`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=h.filter(t=>t.group===e.id);return(0,I.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,I.jsx)(ke,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,I.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,I.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,I.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,I.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,I.jsxs)(I.Fragment,{children:[i.length>0&&(0,I.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,I.jsx)($,{children:`Conditions`}),(0,I.jsx)(H,{children:i.map(e=>(0,I.jsx)(we,{$tone:e.tone,children:e.text},e.text))})]}),(0,I.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${v(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=m.dialog`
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
  color: ${e=>z(e.theme,e.$formatId)};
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
`,$=m(L).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=m(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(u(e)*100),Ye=({format:e,def:t,period:n,current:i,reward:a,rewarded:c,now:l,result:u,run:d,autoPause:f,inPanel:p=!1,onAutoPause:m,onClose:h,onStart:g,onRunAction:_,onToggle:v})=>{let b=(0,N.useRef)(null),x=(0,N.useRef)(null),S=(0,N.useRef)(null),C=(0,N.useRef)(null),[w,T]=(0,N.useState)(null),[D,O]=(0,N.useState)(``),[ee,k]=(0,N.useState)({}),te=!d&&i?o(n,e.id):{},ne=e=>d?E(d.game,e):ee[e]??te[e]??!1,A=(e,t)=>{d?v(e,t):k(n=>({...n,[e]:t}))},j=!!(w&&d?.startedAt===w.startedAt),P=w?.kind===`restart`,re=r(d,e.id,l),F=P?`Restart`:`Forfeit`;(0,N.useLayoutEffect)(()=>{if(p)return;let e=b.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),x.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[p]),(0,N.useLayoutEffect)(()=>{j&&S.current?.focus()},[j]),(0,N.useLayoutEffect)(()=>{D&&C.current?.focus()},[D]);let L=()=>{j?(T(null),x.current.focus()):h()},ie=()=>{let e=_(w);if(T(null),e)O(e);else if(p){x.current?.focus();let e=R.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},R=(0,N.useRef)(null);(0,N.useEffect)(()=>{let e=R.current;if(!p||!j||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),T(null),x.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[p,j]);let ae=p?{ref:R}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),L()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&L()},ref:b,role:`dialog`};return(0,I.jsxs)(p?Ue:He,{...ae,children:[(0,I.jsxs)(q,{children:[(0,I.jsxs)(`div`,{children:[(0,I.jsx)(We,{$formatId:e.id,ref:x,tabIndex:-1,children:s(t).title}),(0,I.jsxs)(B,{children:[e.cadenceLabel,` Sprint · `,e.label,!i&&` · from ${n}`]})]}),!p&&(0,I.jsx)(X,{"aria-label":`Close Sprint details`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`Objective`}),(0,I.jsx)(V,{children:t.objective.label})]}),(i||d)&&(0,I.jsx)(ze,{def:t,formatId:e.id,isOn:ne,onToggle:A}),(a||i&&d)&&(0,I.jsxs)(Q,{children:[a&&(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)($,{children:`Reward`}),(0,I.jsxs)(`div`,{children:[c?`✓ `:``,a]})]}),i&&d&&(0,I.jsxs)(B,{children:[`Resets in `,Pe(y(e.id,l)/1e3)]})]}),(0,I.jsx)(Q,{children:(0,I.jsxs)(fe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,I.jsx)($,{children:`Auto-pause`}),(0,I.jsx)(M,{$on:f,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":f,onClick:()=>m(!f)})]})}),d?(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`This run`}),(0,I.jsx)(U,{children:(0,I.jsxs)(`strong`,{children:[re?`Paused · `:``,Je(d),`% · `,qe(d),` left`]})}),!i&&(0,I.jsx)(B,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),D&&(0,I.jsx)(ke,{ref:C,role:`status`,tabIndex:-1,children:D}),j?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(`strong`,{children:[F,` this Sprint?`]}),(0,I.jsxs)(B,{children:[`This run’s progress is lost`,P?` and a fresh run starts.`:`.`]}),(0,I.jsxs)(W,{children:[(0,I.jsx)(G,{ref:S,onClick:L,type:`button`,variant:`neutral`,children:`Cancel`}),(0,I.jsx)(G,{onClick:ie,type:`button`,variant:P?`prestige`:`danger`,children:F})]})]}):(0,I.jsxs)(W,{children:[i&&(0,I.jsx)(K,{"aria-label":`restart sprint ${e.id}`,onClick:()=>T({kind:`restart`,startedAt:d.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,I.jsx)(K,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>T({kind:`forfeit`,startedAt:d.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,I.jsxs)(I.Fragment,{children:[u&&(0,I.jsxs)(Q,{children:[(0,I.jsx)($,{children:`Result`}),(0,I.jsx)(U,{$won:u.lastOutcome===`won`,children:(0,I.jsx)(Ke,{result:u})})]}),i&&(0,I.jsxs)(Ge,{children:[(0,I.jsxs)(Te,{children:[(0,I.jsxs)(B,{children:[`Resets in `,Pe(y(e.id,l)/1e3)]}),(0,I.jsx)(G,{"aria-label":`${u?`replay`:`start`} sprint ${e.id}`,onClick:()=>g(ee),type:`button`,variant:`prestige`,children:u?`↻ Replay`:`Start`})]}),(0,I.jsxs)(B,{children:[`Your timer starts when you tap `,u?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,N.useState)(!1),c=(0,N.useId)(),l=(0,N.useId)(),u=(0,N.useRef)(null),d=(0,N.useRef)(null),f=(0,N.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,N.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,N.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,N.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,y=qe(t),b=o?(0,I.jsxs)(Ae,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,I.jsxs)(q,{children:[(0,I.jsxs)(`div`,{children:[(0,I.jsxs)(je,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,I.jsx)(B,{children:e.label})]}),(0,I.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,I.jsxs)(Me,{children:[(0,I.jsx)(V,{children:g.label}),(0,I.jsxs)(B,{children:[`Now `,v(_),` · `,y,` left`]})]}),(0,I.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>E(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,I.jsx)(Ne,{children:(0,I.jsx)(De,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,x={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:b,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,I.jsxs)(Y,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,I.jsx)(J,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,I.jsx)(O,{game:x})]})},Ze=(e,t,n)=>{let[r,i]=(0,N.useState)({});return(0,N.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-Dzw3OQXn.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,N.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:e,actions:o,afterSprints:u,onPick:m,onRunViewChange:h})=>{let[v,b]=(0,N.useState)(()=>Date.now()),[S,E]=(0,N.useState)(null),D=Ze(_(`10m`,v),_(`1h`,v),_(`10h`,v)),[O,k]=(0,N.useState)(null);(0,N.useEffect)(()=>{let e=window.setInterval(()=>b(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let A=a(e,v),{streak:j,repair:M,run:P}=A,L=l(e,v,A),ie=e=>`${e} Checkpoint${e===1?``:`s`} received`,fe=i(e),ge=fe?t(e):[],z=e.daily.checkpoints??0,V=(t,r)=>{if(T[t]===`monthlySpeed`)return e.daily.rewarded?.[`${r}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${me(n)} Factory speed`;if(!fe)return null;let i=e.daily.rewardTiers?.[`${r}|${t}`]??c(e,t);return`🎁 1 ${g[i-1]}`},H=S?e.daily.runs[S]:null,we=C.find(e=>e.id===S);(0,N.useLayoutEffect)(()=>{h?.(!!H)},[h,H]);let W=(0,N.useRef)(null),K=e=>{m?.(e),W.current=e,E(e)},[ke,q]=(0,N.useState)(re),[J,Y]=(0,N.useState)(null),Ae=e=>{o.dailyStart(e),K(e)},je=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??_(t.id,Date.now());q(F(t.id,r)),k({format:t,period:r,def:n?.def}),m?.(t.id),W.current=t.id},Me=(t,n,r)=>{if(!n.wide){je(t);return}let i=e.daily.runs[t.id];q(F(t.id,i?.def.dateId??_(t.id,Date.now()))),n.show(r)},Ne=(0,N.useRef)({}),X=te(),Z=(0,N.useRef)(O);Z.current=O,(0,N.useEffect)(()=>{if(!X)return;let e=Z.current?.format.id??W.current;W.current=null,e&&Ne.current[e]?.show(),k(null)},[X]);let Fe=(e,t)=>q(F(e,t)),Ie=()=>O&&Le(O,{close:()=>k(null)}),Le=(t,{close:n,inPanel:r=!1})=>{let{format:i,period:a}=t,s=e.daily.runs[i.id],c=s?.def.dateId===a?s:null,l=a===_(i.id,v)&&!c?.pauseLocked,u=e.daily.results[a]?.[i.id];return(0,I.jsx)(Ye,{inPanel:r,autoPause:p(e,i.id),current:l,def:c?.def??t.def??f(a,i.id),format:i,now:v,onAutoPause:e=>o.setTrialAutoPause(i.id,e),onClose:n,onRunAction:({kind:t,startedAt:r})=>!c||c.startedAt!==r?`This Sprint has already ended.`:t===`restart`&&!w(e,i.id,Date.now())?(b(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(t===`restart`?o.dailyRestart(i.id):(o.dailyForfeit(i.id),S===i.id&&E(null)),n(),null),onToggle:(e,t)=>o.dailyPlay(i.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=_(i.id,Date.now());t===a?(Object.keys(e).length?o.dailyStart(i.id,{period:a,automations:e}):o.dailyStart(i.id),K(i.id),n()):(b(Date.now()),r||k({format:i,period:t}))},period:a,result:u,reward:V(i.id,a),rewarded:!!e.daily.rewarded?.[`${a}|${i.id}`],run:c},`${i.id}|${a}`)};return(0,I.jsxs)(`div`,{"aria-label":`sprints page`,children:[H?(0,I.jsx)(Xe,{actions:o,format:we,onBack:()=>E(null),onDetails:()=>je(we),run:H}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsxs)(R,{children:[(0,I.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${P}/10 unbroken Dailies`,children:[`🔥 `,j,j>0?` (+${me(j*x)} speed)`:``]}),(z>0||M)&&(0,I.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${z} ${z===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,z,z>0?` (+${me(z*.02)} speed)`:``]})]}),(0,I.jsx)(oe,{"aria-label":`Last 10 Daily Sprints`,children:L.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ae[t],o=`${e}: ${i}${n>0?` · ${ie(n)}`:``}`;return(0,I.jsxs)(se,{$tone:a,"aria-label":o,title:o,children:[(0,I.jsx)(ce,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,I.jsx)(le,{"aria-hidden":`true`,children:`📍`})]},e)})}),M&&(0,I.jsx)(ue,{"aria-label":`sprint checkpoints`,children:(0,I.jsxs)(de,{"aria-label":`repair ${M.dates.length} missed ${M.dates.length===1?`day`:`days`} for ${M.cost}`,title:z<M.cost?`Not enough Checkpoints`:void 0,disabled:z<M.cost,$pulse:z>=M.cost,onClick:()=>o.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,M.cost]})}),(0,I.jsx)(ve,{children:C.map(t=>{let n=e.daily.runs[t.id],i=_(t.id,v),a=e.daily.results[i]?.[t.id],o=!n&&!a&&V(t.id,i),c=n&&(n.pauseLocked||n.def.dateId!==i),l=r(n,t.id,v),u=l?`Resume`:`Continue`,d=n?Je(n):0,f=!!(n||a),p=n?s(n.def):D[t.id]?.period===i?D[t.id]:null;return(0,I.jsx)(ne,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Ne.current[t.id]=e,(0,I.jsxs)(_e,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,I.jsxs)(ye,{children:[(0,I.jsx)(be,{$formatId:t.id,children:t.cadenceLabel}),(0,I.jsxs)(B,{children:[`· `,he[t.id]]}),(0,I.jsxs)(xe,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Pe(y(t.id,v)/1e3)]})]}),(0,I.jsx)(Se,{children:p?.title??`${t.cadenceLabel} Sprint`}),(0,I.jsx)(Ce,{children:p?.hook??t.style}),(0,I.jsxs)(Te,{children:[(n||a||o)&&(0,I.jsx)(U,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,I.jsxs)(I.Fragment,{children:[c&&(0,I.jsxs)(B,{children:[`From `,n.def.dateId,` · `]}),(0,I.jsxs)(`strong`,{children:[l?`Paused · `:``,d,`% · `,qe(n),` left`]})]}):a?(0,I.jsx)(Ke,{result:a}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(`strong`,{children:`Not started`}),(0,I.jsx)(`br`,{}),(0,I.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})]})}),!n&&!a&&!o&&(0,I.jsx)(U,{children:`Not started`}),(0,I.jsxs)(Ee,{children:[f?(0,I.jsx)(De,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>Me(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,I.jsx)(G,{$pulse:ke[t.id]!==i,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>Me(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,I.jsx)(G,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?Y(t):Ae(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,I.jsxs)(G,{"aria-label":`${u.toLowerCase()} sprint ${t.id}`,onClick:()=>K(t.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),n&&(0,I.jsx)(Oe,{$formatId:t.id,$percent:d,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,I.jsx)(`span`,{})}),e.wide&&e.render((0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(Qe,{formatId:t.id,onOpened:Fe,period:n?.def.dateId??i}),Le({format:t,period:n?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),ge.length>0&&(0,I.jsx)(pe,{"aria-label":`sprint rewards to claim`,children:ge.map(e=>(0,I.jsxs)(N.Fragment,{children:[(0,I.jsxs)(`span`,{children:[`🎁 1 `,g[e.tier-1]]}),(0,I.jsx)(d,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>o.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,I.jsx)(d,{"aria-label":`spend reward ${e.key}`,onClick:()=>o.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),u]}),Ie(),(0,I.jsx)(ee,{confirmLabel:`Replay`,onCancel:()=>Y(null),onConfirm:()=>{Ae(J.id),Y(null)},open:!!J,title:J?`Replay ${J.cadenceLabel} Sprint?`:``,children:J&&`Starts a new run lasting ${J.label}.`})]})},et=m.aside`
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
`,tt=(0,I.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,I.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,I.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,N.useState)(!1),[i,a]=(0,N.useState)(null),o=i??C.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,I.jsx)(k,{defaultId:o,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,I.jsxs)(D,{children:[(0,I.jsx)(b,{title:`Arena`}),(0,I.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:a,onRunViewChange:r})]})})};export{nt as default};