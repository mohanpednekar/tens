import{C as e,Cr as t,E as n,Ft as r,G as i,J as a,K as o,Ot as s,Q as c,Qr as l,Tr as u,U as d,W as f,X as p,Y as m,Z as h,ai as g,at as ee,b as _,et as v,ii as y,it as b,nt as x,ot as te,q as S,qn as C,rr as w,rt as ne,t as T,tt as E,v as re,x as D,y as O,zr as ie}from"./index-CMVcGt_6.js";import{RootDiv as k}from"./ChallengesPage-DA0U5f7P.js";import{t as A}from"./Switch-DeIeEWHe.js";var j=g(y(),1),M=`tens_sprints_opened`,N=()=>{try{let e=JSON.parse(localStorage.getItem(M)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},P=(e,t)=>{let n={...N(),[e]:t};try{localStorage.setItem(M,JSON.stringify(n))}catch{}return n},F=r(),I=l.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ae=l.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,L=l.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,oe={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},se=l.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,ce=l.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,le=l.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ue=l.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,de=l.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,fe=l(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,pe=l.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,me=l(ae).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,he=e=>`${Math.round(e*100)}%`,ge={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},_e={"10m":`good`,"1h":`info`,"10h":`violet`},R=(e,t)=>e.color[_e[t]]??e.color.accent,ve=l(O)`
  border-left: 3px solid ${e=>R(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ye=l.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,be=l.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,xe=l.span`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,z=l.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Se=l(z)`
  margin-inline-start: auto;
  white-space: nowrap;
`,B=l.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Ce=l(B).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,we=l(z).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,V=l.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,Te=l.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Ee=l.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,H=l.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,U=l.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,De=l(U)`
  margin-inline-start: auto;
`,W=l(s)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Oe=l(s)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,G=l(s)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.15rem;
  min-width: 2.6rem;
  padding: 0 0.7em;
`,ke=l.div`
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
`,Ae=l.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,K=l.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,q=l(s)`
  align-self: start;
  min-height: 2.5rem;
  padding-inline: ${e=>e.theme.space.sm};
`,J=l.div`
  display: flex;
  flex-direction: column;
`,je=l.section`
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
`,Me=l.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Ne=l.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Y=l.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,X=l(s)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Z=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Pe=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Z(e)},Fe=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Ie=l.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Le=l.button`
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
`,Re=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Fe.map(e=>{let i=d.filter(t=>t.group===e.id);return(0,F.jsxs)(Ie,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,F.jsx)(Ae,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,F.jsxs)(Le,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,F.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,F.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,F.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ze=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Be(e);return(0,F.jsxs)(F.Fragment,{children:[i.length>0&&(0,F.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,F.jsx)($,{children:`Conditions`}),(0,F.jsx)(V,{children:i.map(e=>(0,F.jsx)(Te,{$tone:e.tone,children:e.text},e.text))})]}),(0,F.jsx)(Re,{def:e,isOn:t,onToggle:n})]})},Be=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${w(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ve={won:`✓ Won`,expired:`Expired`},He=l.dialog`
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
`,Ue=l.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,We=l.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=l.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=l(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ge=l(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Ke=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Ve[e.lastOutcome]??Ve.expired}),e.bestSeconds!=null&&` · best ${Z(e.bestSeconds)}`]}),qe=e=>Z(e.def.limitSeconds-e.simSeconds),Je=e=>Math.round(E(e)*100),Ye=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:d,onClose:f,onStart:m,onRunAction:h,onToggle:g})=>{let _=(0,j.useRef)(null),v=(0,j.useRef)(null),y=(0,j.useRef)(null),te=(0,j.useRef)(null),[S,C]=(0,j.useState)(null),[w,T]=(0,j.useState)(``),[E,re]=(0,j.useState)({}),D=!c&&r?x(n,e.id):{},O=e=>c?b(c.game,e):E[e]??D[e]??!1,ie=(e,t)=>{c?g(e,t):re(n=>({...n,[e]:t}))},k=!!(S&&c?.startedAt===S.startedAt),M=S?.kind===`restart`,N=ee(c,e.id,o),P=M?`Restart`:`Forfeit`;(0,j.useLayoutEffect)(()=>{if(u)return;let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,j.useLayoutEffect)(()=>{k&&y.current?.focus()},[k]),(0,j.useLayoutEffect)(()=>{w&&te.current?.focus()},[w]);let I=()=>{k?(C(null),v.current.focus()):f()},ae=()=>{let e=h(S);if(C(null),e)T(e);else if(u){v.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,j.useRef)(null);(0,j.useEffect)(()=>{let e=L.current;if(!u||!k||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),C(null),v.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,k]);let oe=u?{ref:L}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),I()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&I()},ref:_,role:`dialog`};return(0,F.jsxs)(u?Ue:He,{...oe,children:[(0,F.jsxs)(K,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(We,{$formatId:e.id,ref:v,tabIndex:-1,children:ne(t).title}),(0,F.jsxs)(z,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,F.jsx)(X,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Objective`}),(0,F.jsx)(B,{children:t.objective.label})]}),(r||c)&&(0,F.jsx)(ze,{def:t,formatId:e.id,isOn:O,onToggle:ie}),(i||r&&c)&&(0,F.jsxs)(Q,{children:[i&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)($,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,F.jsxs)(z,{children:[`Resets in `,Pe(p(e.id,o)/1e3)]})]}),(0,F.jsx)(Q,{children:(0,F.jsxs)(pe,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,F.jsx)($,{children:`Auto-pause`}),(0,F.jsx)(A,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>d(!l)})]})}),c?(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`This run`}),(0,F.jsx)(H,{children:(0,F.jsxs)(`strong`,{children:[N?`Paused · `:``,Je(c),`% · `,qe(c),` left`]})}),!r&&(0,F.jsx)(z,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),w&&(0,F.jsx)(Ae,{ref:te,role:`status`,tabIndex:-1,children:w}),k?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,F.jsxs)(z,{children:[`This run’s progress is lost`,M?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(U,{children:[(0,F.jsx)(W,{ref:y,onClick:I,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(W,{onClick:ae,type:`button`,variant:M?`prestige`:`danger`,children:P})]})]}):(0,F.jsxs)(U,{children:[r&&(0,F.jsx)(G,{"aria-label":`restart sprint ${e.id}`,onClick:()=>C({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(G,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>C({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(Q,{children:[(0,F.jsx)($,{children:`Result`}),(0,F.jsx)(H,{$won:s.lastOutcome===`won`,children:(0,F.jsx)(Ke,{result:s})})]}),r&&(0,F.jsxs)(Ge,{children:[(0,F.jsxs)(Ee,{children:[(0,F.jsxs)(z,{children:[`Resets in `,Pe(p(e.id,o)/1e3)]}),(0,F.jsx)(W,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>m(E),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,F.jsxs)(z,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},Xe=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,j.useState)(!1),c=(0,j.useId)(),l=(0,j.useId)(),u=(0,j.useRef)(null),d=(0,j.useRef)(null),f=(0,j.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,j.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,j.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,j.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Je(t),g=t.def.objective??{label:``,target:0},ee=t.metrics?.[g.key]??0,_=qe(t),v=o?(0,F.jsxs)(je,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,F.jsxs)(K,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(Me,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,F.jsx)(z,{children:e.label})]}),(0,F.jsx)(X,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,F.jsxs)(Ne,{children:[(0,F.jsx)(B,{children:g.label}),(0,F.jsxs)(z,{children:[`Now `,w(ee),` · `,_,` left`]})]}),(0,F.jsx)(ze,{def:t.def,formatId:e.id,isOn:e=>b(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,F.jsx)(Y,{children:(0,F.jsx)(Oe,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,y={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:_,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:v,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(J,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsx)(q,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,F.jsx)(T,{game:y})]})},Ze=(e,t,n)=>{let[r,i]=(0,j.useState)({});return(0,j.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-3ICBcvUW.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},Qe=({formatId:e,period:t,onOpened:n})=>((0,j.useEffect)(()=>{n(e,t)},[e,t]),null),$e=({state:n,actions:r,afterSprints:l,onPick:d,onRunViewChange:g})=>{let[y,b]=(0,j.useState)(()=>Date.now()),[x,w]=(0,j.useState)(null),T=Ze(c(`10m`,y),c(`1h`,y),c(`10h`,y)),[E,D]=(0,j.useState)(null);(0,j.useEffect)(()=>{let e=window.setInterval(()=>b(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let O=a(n,y),{streak:k,repair:A,run:M}=O,I=m(n,y,O),ae=e=>`${e} Checkpoint${e===1?``:`s`} received`,pe=C(n),_e=pe?h(n):[],R=n.daily.checkpoints??0,B=(e,r)=>{if(i[e]===`monthlySpeed`)return n.daily.rewarded?.[`${r}|${e}`]===!0?`🎁 1 Checkpoint`:`🎁 +${he(ie)} Factory speed`;if(!pe)return null;let a=n.daily.rewardTiers?.[`${r}|${e}`]??v(n,e);return`🎁 1 ${t[a-1]}`},V=x?n.daily.runs[x]:null,Te=f.find(e=>e.id===x);(0,j.useLayoutEffect)(()=>{g?.(!!V)},[g,V]);let U=(0,j.useRef)(null),G=e=>{d?.(e),U.current=e,w(e)},[Ae,K]=(0,j.useState)(N),[q,J]=(0,j.useState)(null),je=e=>{r.dailyStart(e),G(e)},Me=e=>{let t=n.daily.runs[e.id],r=t?.def.dateId??c(e.id,Date.now());K(P(e.id,r)),D({format:e,period:r,def:t?.def}),d?.(e.id),U.current=e.id},Ne=(e,t,r)=>{if(!t.wide){Me(e);return}let i=n.daily.runs[e.id];K(P(e.id,i?.def.dateId??c(e.id,Date.now()))),t.show(r)},Y=(0,j.useRef)({}),X=e(),Z=(0,j.useRef)(E);Z.current=E,(0,j.useEffect)(()=>{if(!X)return;let e=Z.current?.format.id??U.current;U.current=null,e&&Y.current[e]?.show(),D(null)},[X]);let Fe=(e,t)=>K(P(e,t)),Ie=()=>E&&Le(E,{close:()=>D(null)}),Le=(e,{close:t,inPanel:i=!1})=>{let{format:a,period:s}=e,l=n.daily.runs[a.id],u=l?.def.dateId===s?l:null,d=s===c(a.id,y)&&!u?.pauseLocked,f=n.daily.results[s]?.[a.id];return(0,F.jsx)(Ye,{inPanel:i,autoPause:te(n,a.id),current:d,def:u?.def??e.def??S(s,a.id),format:a,now:y,onAutoPause:e=>r.setTrialAutoPause(a.id,e),onClose:t,onRunAction:({kind:e,startedAt:i})=>!u||u.startedAt!==i?`This Sprint has already ended.`:e===`restart`&&!o(n,a.id,Date.now())?(b(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(e===`restart`?r.dailyRestart(a.id):(r.dailyForfeit(a.id),x===a.id&&w(null)),t(),null),onToggle:(e,t)=>r.dailyPlay(a.id,`automation`,{key:e,enabled:t}),onStart:e=>{let n=c(a.id,Date.now());n===s?(Object.keys(e).length?r.dailyStart(a.id,{period:s,automations:e}):r.dailyStart(a.id),G(a.id),t()):(b(Date.now()),i||D({format:a,period:n}))},period:s,result:f,reward:B(a.id,s),rewarded:!!n.daily.rewarded?.[`${s}|${a.id}`],run:u},`${a.id}|${s}`)};return(0,F.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,F.jsx)(Xe,{actions:r,format:Te,onBack:()=>w(null),onDetails:()=>Me(Te),run:V}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(L,{children:[(0,F.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${M}/10 unbroken Dailies`,children:[`🔥 `,k,k>0?` (+${he(k*u)} speed)`:``]}),(R>0||A)&&(0,F.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${he(R*.02)} speed)`:``]})]}),(0,F.jsx)(se,{"aria-label":`Last 10 Daily Sprints`,children:I.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=oe[t],o=`${e}: ${i}${n>0?` · ${ae(n)}`:``}`;return(0,F.jsxs)(ce,{$tone:a,"aria-label":o,title:o,children:[(0,F.jsx)(le,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,F.jsx)(ue,{"aria-hidden":`true`,children:`📍`})]},e)})}),A&&(0,F.jsx)(de,{"aria-label":`sprint checkpoints`,children:(0,F.jsxs)(fe,{"aria-label":`repair ${A.dates.length} missed ${A.dates.length===1?`day`:`days`} for ${A.cost}`,title:R<A.cost?`Not enough Checkpoints`:void 0,disabled:R<A.cost,$pulse:R>=A.cost,onClick:()=>r.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,A.cost]})}),(0,F.jsx)(ye,{children:f.map(e=>{let t=n.daily.runs[e.id],r=c(e.id,y),i=n.daily.results[r]?.[e.id],a=!t&&!i&&B(e.id,r),o=t&&(t.pauseLocked||t.def.dateId!==r),s=ee(t,e.id,y),l=s?`Resume`:`Continue`,u=t?Je(t):0,d=!!(t||i),f=t?ne(t.def):T[e.id]?.period===r?T[e.id]:null;return(0,F.jsx)(_,{id:e.id,title:`${e.cadenceLabel} Sprint`,children:n=>(Y.current[e.id]=n,(0,F.jsxs)(ve,{$formatId:e.id,"aria-label":`sprint ${e.id}`,children:[(0,F.jsxs)(be,{children:[(0,F.jsx)(xe,{$formatId:e.id,children:e.cadenceLabel}),(0,F.jsxs)(z,{children:[`· `,ge[e.id]]}),(0,F.jsxs)(Se,{"aria-label":`sprint ${e.id} reset`,children:[`Resets in `,Pe(p(e.id,y)/1e3)]})]}),(0,F.jsx)(Ce,{children:f?.title??`${e.cadenceLabel} Sprint`}),(0,F.jsx)(we,{children:f?.hook??e.style}),(0,F.jsxs)(Ee,{children:[(t||i||a)&&(0,F.jsx)(H,{$won:i?.lastOutcome===`won`&&!t,children:t?(0,F.jsxs)(F.Fragment,{children:[o&&(0,F.jsxs)(z,{children:[`From `,t.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[s?`Paused · `:``,u,`% · `,qe(t),` left`]})]}):i?(0,F.jsx)(Ke,{result:i}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:`Not started`}),(0,F.jsx)(`br`,{}),(0,F.jsx)(`span`,{"aria-label":`sprint ${e.id} reward`,children:a})]})}),!t&&!i&&!a&&(0,F.jsx)(H,{children:`Not started`}),(0,F.jsxs)(De,{children:[d?(0,F.jsx)(Oe,{"aria-controls":n.controls,"aria-expanded":n.wide?n.open:void 0,"aria-label":`sprint ${e.id} details`,onClick:t=>Ne(e,n,t),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(W,{$pulse:Ae[e.id]!==r,"aria-controls":n.controls,"aria-expanded":n.wide?n.open:void 0,"aria-label":`open sprint ${e.id}`,onClick:t=>Ne(e,n,t),type:`button`,variant:`prestige`,children:`Open`}),!t&&i&&(0,F.jsx)(W,{"aria-label":`reattempt sprint ${e.id}`,onClick:()=>e.cadence===`monthly`?J(e):je(e.id),type:`button`,variant:`primary`,children:`↻ Replay`}),t&&(0,F.jsxs)(W,{"aria-label":`${l.toLowerCase()} sprint ${e.id}`,onClick:()=>G(e.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),t&&(0,F.jsx)(ke,{$formatId:e.id,$percent:u,"aria-label":`sprint ${e.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,F.jsx)(`span`,{})}),n.wide&&n.render((0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Qe,{formatId:e.id,onOpened:Fe,period:t?.def.dateId??r}),Le({format:e,period:t?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},e.id)})}),_e.length>0&&(0,F.jsx)(me,{"aria-label":`sprint rewards to claim`,children:_e.map(e=>(0,F.jsxs)(j.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 1 `,t[e.tier-1]]}),(0,F.jsx)(s,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>r.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,F.jsx)(s,{"aria-label":`spend reward ${e.key}`,onClick:()=>r.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),l]}),Ie(),(0,F.jsx)(re,{confirmLabel:`Replay`,onCancel:()=>J(null),onConfirm:()=>{je(q.id),J(null)},open:!!q,title:q?`Replay ${q.cadenceLabel} Sprint?`:``,children:q&&`Starts a new run lasting ${q.label}.`})]})},et=l.aside`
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
`,tt=(0,F.jsxs)(et,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,F.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),nt=({game:e,tabletSinglePage:t=!1})=>{let[r,i]=(0,j.useState)(!1),[a,o]=(0,j.useState)(null),s=a??f.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,F.jsx)(D,{defaultId:s,enabled:t&&!r,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,F.jsxs)(k,{children:[(0,F.jsx)(n,{title:`Arena`}),(0,F.jsx)($e,{actions:e.actions,state:e.state,afterSprints:tt,onPick:o,onRunViewChange:i})]})})};export{nt as default};