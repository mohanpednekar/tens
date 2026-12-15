import{$ as e,Ai as t,An as n,Br as r,Bt as i,C as a,Di as o,Er as s,Fi as c,Fr as l,G as u,H as d,Ii as f,J as p,Jt as m,K as h,Q as g,Sr as _,U as v,Un as y,V as b,Vt as x,W as S,X as C,Y as w,Yt as T,Zn as E,_ as D,b as O,bi as k,br as A,et as j,g as M,h as N,ii as P,it as F,ji as I,mr as L,mt as R,n as z,nr as B,nt as V,oi as ee,q as te,rt as ne,t as H,tt as re,ur as ie,v as U,yi as W,yr as ae,zt as oe}from"./index-DIPqV8KF.js";import{RootDiv as se}from"./ChallengesPage-D2CuU8Hw.js";import{t as ce}from"./Switch-BacSavQd.js";var G=f(c(),1),le=`tens_sprints_opened`,ue=()=>{try{let e=JSON.parse(localStorage.getItem(le)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},de=(e,t)=>{let n={...ue(),[e]:t};try{localStorage.setItem(le,JSON.stringify(n))}catch{}return n},K=r(),fe=I.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,pe=I.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,me=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,he={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},ge=I.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,_e=I.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,ve=I.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,ye=I.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,be=I.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,xe=I(l)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,Se=I.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,Ce=I(pe).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,we=e=>`${Math.round(e*100)}%`,Te={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},Ee={"10m":`good`,"1h":`info`,"10h":`violet`},De=(e,t)=>e.color[Ee[t]]??e.color.accent,Oe=I(M)`
  border-left: 3px solid ${e=>De(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ke=I.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,Ae=I.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,je=I.span`
  color: ${e=>De(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,q=I.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Me=I(q)`
  margin-inline-start: auto;
  white-space: nowrap;
`,Ne=I.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Pe=I(Ne).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Fe=I(q).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,Ie=I.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,Le=I.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Re=I.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,ze=I.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,Be=I.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ve=I(Be)`
  margin-inline-start: auto;
`,J=I(l)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,He=I(l)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,Ue=I(l)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,We=I.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>De(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,Ge=I.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,Ke=I.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,qe=I(l)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,Je=I.div`
  display: flex;
  flex-direction: column;
`,Ye=I.section`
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
`,Xe=I.h2`
  color: ${e=>De(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Ze=I.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Qe=I.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,$e=I(l)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,et=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},tt=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:et(e)},nt=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],rt=I.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,it=I.button`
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
`,at=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return nt.map(e=>{let i=b.filter(t=>t.group===e.id);return(0,K.jsxs)(rt,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,K.jsx)(Ge,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,K.jsxs)(it,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,K.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,K.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,K.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},ot=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=st(e);return(0,K.jsxs)(K.Fragment,{children:[i.length>0&&(0,K.jsxs)(Y,{"aria-label":`sprint ${r} conditions`,children:[(0,K.jsx)(ft,{children:`Conditions`}),(0,K.jsx)(Ie,{children:i.map(e=>(0,K.jsx)(Le,{$tone:e.tone,children:e.text},e.text))})]}),(0,K.jsx)(at,{def:e,isOn:t,onToggle:n})]})},st=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${s(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),ct={won:`✓ Won`,expired:`Expired`},lt=I.dialog`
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
`,ut=I.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,dt=I.h2`
  color: ${e=>De(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Y=I.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,ft=I(fe).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,pt=I(Y)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,mt=({result:e})=>(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`strong`,{children:ct[e.lastOutcome]??ct.expired}),e.bestSeconds!=null&&` · best ${et(e.bestSeconds)}`]}),ht=e=>et(e.def.limitSeconds-e.simSeconds),gt=t=>Math.round(e(t)*100),_t=({format:e,def:t,period:n,current:r,reward:i,rewarded:a,now:o,result:s,run:c,autoPause:l,inPanel:u=!1,onAutoPause:d,onClose:f,onStart:m,onRunAction:h,onToggle:g})=>{let _=(0,G.useRef)(null),v=(0,G.useRef)(null),y=(0,G.useRef)(null),b=(0,G.useRef)(null),[x,S]=(0,G.useState)(null),[C,w]=(0,G.useState)(``),[T,E]=(0,G.useState)({}),D=!c&&r?j(n,e.id):{},O=e=>c?V(c.game,e):T[e]??D[e]??!1,k=(e,t)=>{c?g(e,t):E(n=>({...n,[e]:t}))},A=!!(x&&c?.startedAt===x.startedAt),M=x?.kind===`restart`,N=ne(c,e.id,o),P=M?`Restart`:`Forfeit`;(0,G.useLayoutEffect)(()=>{if(u)return;let e=_.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),v.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[u]),(0,G.useLayoutEffect)(()=>{A&&y.current?.focus()},[A]),(0,G.useLayoutEffect)(()=>{C&&b.current?.focus()},[C]);let F=()=>{A?(S(null),v.current.focus()):f()},I=()=>{let e=h(x);if(S(null),e)w(e);else if(u){v.current?.focus();let e=L.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},L=(0,G.useRef)(null);(0,G.useEffect)(()=>{let e=L.current;if(!u||!A||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),S(null),v.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[u,A]);let R=u?{ref:L}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),F()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&F()},ref:_,role:`dialog`};return(0,K.jsxs)(u?ut:lt,{...R,children:[(0,K.jsxs)(Ke,{children:[(0,K.jsxs)(`div`,{children:[(0,K.jsx)(dt,{$formatId:e.id,ref:v,tabIndex:-1,children:re(t).title}),(0,K.jsxs)(q,{children:[e.cadenceLabel,` Sprint · `,e.label,!r&&` · from ${n}`]})]}),!u&&(0,K.jsx)($e,{"aria-label":`Close Sprint details`,onClick:f,type:`button`,variant:`ghost`,children:`×`})]}),(0,K.jsxs)(Y,{children:[(0,K.jsx)(ft,{children:`Objective`}),(0,K.jsx)(Ne,{children:t.objective.label})]}),(r||c)&&(0,K.jsx)(ot,{def:t,formatId:e.id,isOn:O,onToggle:k}),(i||r&&c)&&(0,K.jsxs)(Y,{children:[i&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(ft,{children:`Reward`}),(0,K.jsxs)(`div`,{children:[a?`✓ `:``,i]})]}),r&&c&&(0,K.jsxs)(q,{children:[`Resets in `,tt(p(e.id,o)/1e3)]})]}),(0,K.jsx)(Y,{children:(0,K.jsxs)(Se,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,K.jsx)(ft,{children:`Auto-pause`}),(0,K.jsx)(ce,{$on:l,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":l,onClick:()=>d(!l)})]})}),c?(0,K.jsxs)(Y,{children:[(0,K.jsx)(ft,{children:`This run`}),(0,K.jsx)(ze,{children:(0,K.jsxs)(`strong`,{children:[N?`Paused · `:``,gt(c),`% · `,ht(c),` left`]})}),!r&&(0,K.jsx)(q,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),C&&(0,K.jsx)(Ge,{ref:b,role:`status`,tabIndex:-1,children:C}),A?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(`strong`,{children:[P,` this Sprint?`]}),(0,K.jsxs)(q,{children:[`This run’s progress is lost`,M?` and a fresh run starts.`:`.`]}),(0,K.jsxs)(Be,{children:[(0,K.jsx)(J,{ref:y,onClick:F,type:`button`,variant:`neutral`,children:`Cancel`}),(0,K.jsx)(J,{onClick:I,type:`button`,variant:M?`prestige`:`danger`,children:P})]})]}):(0,K.jsxs)(Be,{children:[r&&(0,K.jsx)(Ue,{"aria-label":`restart sprint ${e.id}`,onClick:()=>S({kind:`restart`,startedAt:c.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,K.jsx)(Ue,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>S({kind:`forfeit`,startedAt:c.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,K.jsxs)(K.Fragment,{children:[s&&(0,K.jsxs)(Y,{children:[(0,K.jsx)(ft,{children:`Result`}),(0,K.jsx)(ze,{$won:s.lastOutcome===`won`,children:(0,K.jsx)(mt,{result:s})})]}),r&&(0,K.jsxs)(pt,{children:[(0,K.jsxs)(Re,{children:[(0,K.jsxs)(q,{children:[`Resets in `,tt(p(e.id,o)/1e3)]}),(0,K.jsx)(J,{"aria-label":`${s?`replay`:`start`} sprint ${e.id}`,onClick:()=>m(T),type:`button`,variant:`prestige`,children:s?`↻ Replay`:`Start`})]}),(0,K.jsxs)(q,{children:[`Your timer starts when you tap `,s?`Replay`:`Start`,`.`]})]})]})]})},vt=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,c]=(0,G.useState)(!1),l=(0,G.useId)(),u=(0,G.useId)(),d=(0,G.useRef)(null),f=(0,G.useRef)(null),p=(0,G.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,G.useLayoutEffect)(()=>{o&&f.current?.focus({preventScroll:!0})},[o]),(0,G.useEffect)(()=>{if(!o)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,G.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let h=(t,r)=>n.dailyPlay(e.id,t,r),g=gt(t),_=t.def.objective??{label:``,target:0},v=t.metrics?.[_.key]??0,y=ht(t),b=o?(0,K.jsxs)(Ye,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,K.jsxs)(Ke,{children:[(0,K.jsxs)(`div`,{children:[(0,K.jsxs)(Xe,{$formatId:e.id,id:u,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,K.jsx)(q,{children:e.label})]}),(0,K.jsx)($e,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,K.jsxs)(Ze,{children:[(0,K.jsx)(Ne,{children:_.label}),(0,K.jsxs)(q,{children:[`Now `,s(v),` · `,y,` left`]})]}),(0,K.jsx)(ot,{def:t.def,formatId:e.id,isOn:e=>V(t.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,K.jsx)(Qe,{children:(0,K.jsx)(He,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,x={state:t.game,goal:{percent:g,label:`${g}% · ${_.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${_.label}`,panel:b,panelId:o?l:void 0,open:o,onToggle:()=>o?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,K.jsxs)(Je,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,K.jsx)(qe,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,K.jsx)(z,{game:x})]})},yt=(e,t,n)=>{let[r,i]=(0,G.useState)({});return(0,G.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-BpzNiXAW.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},bt=({formatId:e,period:t,onOpened:n})=>((0,G.useEffect)(()=>{n(e,t)},[e,t]),null),xt=({state:e,actions:t,afterSprints:n,onPick:r,onRunViewChange:i})=>{let[a,o]=(0,G.useState)(()=>Date.now()),[s,c]=(0,G.useState)(null),l=yt(C(`10m`,a),C(`1h`,a),C(`10h`,a)),[f,m]=(0,G.useState)(null);(0,G.useEffect)(()=>{let e=window.setInterval(()=>o(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let _=h(e,a),{streak:y,repair:b,run:x}=_,T=te(e,a,_),E=e=>`${e} Checkpoint${e===1?``:`s`} received`,A=ie(e),j=A?w(e):[],M=e.daily.checkpoints??0,I=(t,n)=>{if(v[t]===`monthlySpeed`)return e.daily.rewarded?.[`${n}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${we(k)} Factory speed`;if(!A)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??g(e,t);return`🎁 1 ${P[r-1]}`},L=s?e.daily.runs[s]:null,R=d.find(e=>e.id===s);(0,G.useLayoutEffect)(()=>{i?.(!!L)},[i,L]);let z=(0,G.useRef)(null),B=e=>{r?.(e),z.current=e,c(e)},[V,H]=(0,G.useState)(ue),[U,W]=(0,G.useState)(null),ae=e=>{t.dailyStart(e),B(e)},oe=t=>{let n=e.daily.runs[t.id],i=n?.def.dateId??C(t.id,Date.now());H(de(t.id,i)),m({format:t,period:i,def:n?.def}),r?.(t.id),z.current=t.id},se=(t,n,r)=>{if(!n.wide){oe(t);return}let i=e.daily.runs[t.id];H(de(t.id,i?.def.dateId??C(t.id,Date.now()))),n.show(r)},ce=(0,G.useRef)({}),le=O(),fe=(0,G.useRef)(f);fe.current=f,(0,G.useEffect)(()=>{if(!le)return;let e=fe.current?.format.id??z.current;z.current=null,e&&ce.current[e]?.show(),m(null)},[le]);let pe=(e,t)=>H(de(e,t)),Se=()=>f&&Ee(f,{close:()=>m(null)}),Ee=(n,{close:r,inPanel:i=!1})=>{let{format:l,period:d}=n,f=e.daily.runs[l.id],p=f?.def.dateId===d?f:null,h=d===C(l.id,a)&&!p?.pauseLocked,g=e.daily.results[d]?.[l.id];return(0,K.jsx)(_t,{inPanel:i,autoPause:F(e,l.id),current:h,def:p?.def??n.def??u(d,l.id),format:l,now:a,onAutoPause:e=>t.setTrialAutoPause(l.id,e),onClose:r,onRunAction:({kind:n,startedAt:i})=>!p||p.startedAt!==i?`This Sprint has already ended.`:n===`restart`&&!S(e,l.id,Date.now())?(o(Date.now()),`This period ended. You can finish the Sprint or forfeit it.`):(n===`restart`?t.dailyRestart(l.id):(t.dailyForfeit(l.id),s===l.id&&c(null)),r(),null),onToggle:(e,n)=>t.dailyPlay(l.id,`automation`,{key:e,enabled:n}),onStart:e=>{let n=C(l.id,Date.now());n===d?(Object.keys(e).length?t.dailyStart(l.id,{period:d,automations:e}):t.dailyStart(l.id),B(l.id),r()):(o(Date.now()),i||m({format:l,period:n}))},period:d,result:g,reward:I(l.id,d),rewarded:!!e.daily.rewarded?.[`${d}|${l.id}`],run:p},`${l.id}|${d}`)};return(0,K.jsxs)(`div`,{"aria-label":`sprints page`,children:[L?(0,K.jsx)(vt,{actions:t,format:R,onBack:()=>c(null),onDetails:()=>oe(R),run:L}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(me,{children:[(0,K.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${x}/10 unbroken Dailies`,children:[`🔥 `,y,y>0?` (+${we(y*ee)} speed)`:``]}),(M>0||b)&&(0,K.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${M} ${M===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,M,M>0?` (+${we(M*.02)} speed)`:``]})]}),(0,K.jsx)(ge,{"aria-label":`Last 10 Daily Sprints`,children:T.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=he[t],o=`${e}: ${i}${n>0?` · ${E(n)}`:``}`;return(0,K.jsxs)(_e,{$tone:a,"aria-label":o,title:o,children:[(0,K.jsx)(ve,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,K.jsx)(ye,{"aria-hidden":`true`,children:`📍`})]},e)})}),b&&(0,K.jsx)(be,{"aria-label":`sprint checkpoints`,children:(0,K.jsxs)(xe,{"aria-label":`repair ${b.dates.length} missed ${b.dates.length===1?`day`:`days`} for ${b.cost}`,title:M<b.cost?`Not enough Checkpoints`:void 0,disabled:M<b.cost,$pulse:M>=b.cost,onClick:()=>t.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,b.cost]})}),(0,K.jsx)(ke,{children:d.map(t=>{let n=e.daily.runs[t.id],r=C(t.id,a),i=e.daily.results[r]?.[t.id],o=!n&&!i&&I(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),c=ne(n,t.id,a),u=c?`Resume`:`Continue`,d=n?gt(n):0,f=!!(n||i),m=n?re(n.def):l[t.id]?.period===r?l[t.id]:null;return(0,K.jsx)(D,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(ce.current[t.id]=e,(0,K.jsxs)(Oe,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,K.jsxs)(Ae,{children:[(0,K.jsx)(je,{$formatId:t.id,children:t.cadenceLabel}),(0,K.jsxs)(q,{children:[`· `,Te[t.id]]}),(0,K.jsxs)(Me,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,tt(p(t.id,a)/1e3)]})]}),(0,K.jsx)(Pe,{children:m?.title??`${t.cadenceLabel} Sprint`}),(0,K.jsx)(Fe,{children:m?.hook??t.style}),(0,K.jsxs)(Re,{children:[(n||i||o)&&(0,K.jsx)(ze,{$won:i?.lastOutcome===`won`&&!n,children:n?(0,K.jsxs)(K.Fragment,{children:[s&&(0,K.jsxs)(q,{children:[`From `,n.def.dateId,` · `]}),(0,K.jsxs)(`strong`,{children:[c?`Paused · `:``,d,`% · `,ht(n),` left`]})]}):i?(0,K.jsx)(mt,{result:i}):(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(`strong`,{children:`Not started`}),(0,K.jsx)(`br`,{}),(0,K.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,children:o})]})}),!n&&!i&&!o&&(0,K.jsx)(ze,{children:`Not started`}),(0,K.jsxs)(Ve,{children:[f?(0,K.jsx)(He,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>se(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,K.jsx)(J,{$pulse:V[t.id]!==r,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>se(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&i&&(0,K.jsx)(J,{"aria-label":`reattempt sprint ${t.id}`,onClick:()=>t.cadence===`monthly`?W(t):ae(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,K.jsxs)(J,{"aria-label":`${u.toLowerCase()} sprint ${t.id}`,onClick:()=>B(t.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),n&&(0,K.jsx)(We,{$formatId:t.id,$percent:d,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,K.jsx)(`span`,{})}),e.wide&&e.render((0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(bt,{formatId:t.id,onOpened:pe,period:n?.def.dateId??r}),Ee({format:t,period:n?.def.dateId??r},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),j.length>0&&(0,K.jsx)(Ce,{"aria-label":`sprint rewards to claim`,children:j.map(e=>(0,K.jsxs)(G.Fragment,{children:[(0,K.jsxs)(`span`,{children:[`🎁 1 `,P[e.tier-1]]}),(0,K.jsx)(He,{"aria-label":`store reward ${e.key}`,disabled:e.full,onClick:()=>t.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Store`}),(0,K.jsx)(He,{"aria-label":`spend reward ${e.key}`,onClick:()=>t.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),n]}),Se(),(0,K.jsx)(N,{confirmLabel:`Replay`,onCancel:()=>W(null),onConfirm:()=>{ae(U.id),W(null)},open:!!U,title:U?`Replay ${U.cadenceLabel} Sprint?`:``,children:U&&`Starts a new run lasting ${U.label}.`})]})},X=6e4,St=864e5,Ct=252e5,wt=o.slice(0,5),Tt={id:`accelerate`,label:`Accelerate`,description:`Make every generator deliver faster.`,type:`clock`},Et=e=>{let t=wt.slice(0,e.profile.units.length),n=t.map(e=>({id:e.id,tier:e,type:`block`,label:`Buy ${e.symbol}`,description:`Buy the rest of this level.`})),r=t.map(e=>({id:`speed:${e.id}`,tier:e,type:`speed`,label:`${e.symbol} speed`,description:`Spend generators to speed up this tier.`})),i=t.map(e=>({id:`one:${e.id}`,tier:e,type:`single`,label:`+1 ${e.symbol}`,description:`Buy one generator instead of a full level.`}));return[...n,Tt,...r,...i].slice(0,10)},Dt=[{name:`Chain reaction`,production:48,clockSpeedPower:1,costMultiplier:1,startBytes:22e5,units:[28,14,1],levels:[2,1,0],progress:[4,2,1],resets:2,clock:2},{name:`Clock rush`,production:32,clockSpeedPower:4,costMultiplier:1,startBytes:65e4,units:[48,15,0],levels:[2,1,0],progress:[3,5,0],resets:1,clock:3,overclock:5},{name:`Bulk order`,production:56,clockSpeedPower:2,costMultiplier:.125,startBytes:12e7,units:[40,16,6,0],levels:[3,1,0,0],progress:[4,5,6,0],resets:3,clock:3},{name:`Heavy output`,production:96,clockSpeedPower:1.5,costMultiplier:1,startBytes:35e8,units:[80,38,20,1,0],levels:[4,3,2,0,0],progress:[2,2,3,1,0],resets:4,clock:4,overclock:5}],Ot=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t=Math.imul(t^t>>>16,0x85ebca6b),(t^t>>>13)>>>0},kt=e=>{let t=Math.floor((e-Ct)/St)*St+Ct;return{day:new Date(t).toISOString().slice(0,10),startAt:t,endAt:t+St}},At=e=>{let t=Ot(`minute-to-win-it:v1:${e}`),n=Dt[t%Dt.length],r=90+(t>>>9)%21,i=wt[(t>>>3)%(n.units.length-1)],a=[{kind:`balance`,label:`Peak balance`,measure:`bytes`},{kind:`tier`,label:`Most ${i.symbol} generators`,measure:`count`,tierId:i.id},{kind:`levels`,label:`Most levels completed`,measure:`count`},{kind:`clock`,label:`Highest Accelerate level`,measure:`count`},{kind:`production`,label:`Most Bytes produced`,measure:`bytes`},{kind:`buys`,label:`Most generators bought`,measure:`count`}];return{profile:{...n,startBytes:Math.round(n.startBytes*r/100),units:n.units.map((e,r)=>e+(r<n.units.length-1?(t>>>r*4+5)%Math.max(1,Math.ceil(e/7)):0)),progress:n.progress.map((e,r)=>r<n.progress.length-1?(e+(t>>>r*4+2)%3)%8:e)},objective:a[(t>>>16)%a.length]}},jt=e=>{let t=kt(e);return{...t,id:`practice-${t.day}`,...At(t.day)}},Mt=e=>({id:`match-v1-${e}`,...At(e)}),Z=e=>e.resources[W],Nt=({profile:e})=>{let t=m();t.runLevers={production:e.production,costMultiplier:e.costMultiplier,clockSpeedPower:e.clockSpeedPower},t.resources[W]=e.startBytes*8,t.globalTickspeedMultiplier=e.clock,t.scaleUpCount=e.resets,t.scaleUpTargetTierIndex=Math.min(e.resets,e.units.length-1),e.overclock&&(t.overclockCount=1,t.overclockLastClaimCompletedLevels=e.overclock);for(let[n,r]of wt.slice(0,e.units.length).entries()){let i=y(t);t.purchased[r.id]=e.levels[n]*i+e.progress[n],t.owned[r.id]=Math.max(e.units[n],t.purchased[r.id]),t.resources[r.id]=t.owned[r.id],t.purchaseLevels[r.id]=e.levels[n]+1,t.purchaseLevelProgress[r.id]=e.progress[n],t.scaleUpTierCounts[r.id]=Math.max(0,e.resets-n),t.everUnlockedTierIds[r.id]=!0}if(e.units.at(-1)===0&&e.levels.at(-1)===0){let n=wt[e.units.length-2];t.purchaseLevels[n.id]<3&&(t.purchaseLevels[n.id]=3,t.purchased[n.id]=2*y(t)+t.purchaseLevelProgress[n.id],t.owned[n.id]=Math.max(t.owned[n.id],t.purchased[n.id]),t.resources[n.id]=t.owned[n.id])}return t},Pt=e=>Object.values(e).reduce((e,t)=>e+t,0),Ft=(e,t,n,r)=>{switch(e.kind){case`tier`:return t.owned[e.tierId]??0;case`clock`:return t.globalTickspeedMultiplier??0;case`levels`:return Pt(t.purchaseLevels)-n.levels;case`buys`:return Pt(t.purchased)-n.purchased;case`production`:return r;default:return Z(t)}},It=(e,t)=>{let n=Nt(e),r={levels:Pt(n.purchaseLevels),purchased:Pt(n.purchased)};return{problem:e,game:n,baseline:r,production:0,score:Ft(e.objective,n,r,0),startedAt:t,step:0,remaining:10,peak:Z(n),finished:!1}},Lt=(e,t)=>Math.max(0,Math.min(X,X-(t-e.startedAt))),Rt=(e,t)=>{if(e.finished)return e;let n=Math.floor((X-Lt(e,t))/250);if(n<=e.step)return e;let{game:r,peak:i,step:a,score:o,production:s}=e;for(;a<n;){let t=Z(r);r=A(.25)(r),s+=Math.max(0,Z(r)-t),o=Math.max(o,Ft(e.problem.objective,r,e.baseline,s)),i=Math.max(i,Z(r)),a++}return{...e,game:r,peak:i,score:o,production:s,step:a,finished:a===X/250}},zt=(e,t)=>{if(t.type===`clock`)return n(e);let r=t.tier.id;return t.type===`speed`?B(e,r,(e.tickspeedLevels[r]??1)+1):E(_(e,r),e.purchaseLevels[r],y(e),e.purchaseLevelProgress[r],t.type===`single`?1:2**53-1)},Bt=(e,t)=>(t.type===`clock`?L(e):ae(e)(t.tier))&&(t.type===`speed`?e.owned[t.tier.id]:Z(e))>=zt(e,t),Vt=(e,t)=>t.type===`clock`?oe(e):t.type===`speed`?i(t.tier.id)(e):x(t.tier.id,t.type===`single`?1:2**53-1)(e),Ht=e=>Et(e.problem).map(t=>({id:t.id,label:t.label,description:t.description,cost:zt(e.game,t),costUnit:t.type===`speed`?t.tier.symbol:null,affordable:Bt(e.game,t),enabled:!e.finished&&e.remaining>0})),Ut=(e,t,n)=>{let r=Rt(e,n),i=Et(r.problem).find(e=>e.id===t);if(n<e.startedAt||r.finished||r.remaining<=0||!i)return r;let a=r.game,o=Bt(a,i)?Vt(a,i):a;return{...r,game:o,remaining:r.remaining-1,score:Math.max(r.score,Ft(r.problem.objective,o,r.baseline,r.production)),peak:Math.max(r.peak,Z(a),Z(o))}},Wt=e=>e.finished&&Number.isFinite(e.score)&&e.score>=0?e.score:null,Gt={duel:void 0,group:void 0},Kt=!!(R===`ios`&&Gt.duel&&Gt.group&&null),qt=Promise.resolve(),Jt=()=>{let e=!1,t=[];return{connect:async({kind:e,partyCode:t,onRoster:n,onPacket:r,onFailure:i})=>{throw await qt,Error(`Minute to Win It is unavailable`)},send:e=>void 0,seal:()=>void 0,leave:()=>{if(e)return qt;e=!0;let n=t.splice(0);return qt=qt.catch(()=>{}).then(async()=>{await Promise.allSettled(n.map(e=>e.remove())),await void 0})}}},Yt=()=>{let e={localPlayerId:`bot-match-local`,localName:`You`,players:[],expectedPlayerCount:0};return{connect:async()=>e,seal:async()=>e,send:async()=>{},leave:async()=>{}}},Xt=36e5,Zt=`tens:minute:attempt-bank:v1`,Qt=/^match-v[1-9]\d*-[0-9a-f]{32}$/,$t=64,en=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>$t||n.spent.some(e=>typeof e!=`string`||!Qt.test(e)))throw Error(`Invalid attempt bank`);return n},tn=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/Xt);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*Xt}},nn=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(Zt);return{record:tn(en(n,t),t),raw:n}},rn=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(Zt,r)},an=(e,t)=>{try{let{record:n,raw:r}=nn(e,t);return rn(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+Xt}}catch{return null}},on=(e,t,n)=>{if(typeof t!=`string`||!Qt.test(t))return!1;try{let{record:r,raw:i}=nn(e,n);return r.spent.includes(t)?!0:r.balance?(rn(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},sn=[{order:[`tier02`,`accelerate`,`tier01`,`tier03`],openMs:1250,repeatMs:4250,lastMs:38e3},{order:[`accelerate`,`tier03`,`tier01`,`tier02`],openMs:1750,repeatMs:3750,lastMs:34e3},{order:[`tier03`,`tier02`,`tier01`,`accelerate`],openMs:2500,repeatMs:4500,lastMs:48e3}],cn=(e,t)=>({id:e,name:`Bot ${t+1}`,bot:!0,botStyle:t%sn.length}),ln=e=>({style:e,nextAt:sn[e].openMs}),un=(e,t)=>{let{run:n,actions:r,seq:i,accepted:a,botState:o}=e,s=sn[o.style],c=o.nextAt,l=Math.min(t-n.startedAt,X);for(;c<=s.lastMs&&c<=l&&n.remaining>0;){n=Rt(n,n.startedAt+c);let e=Ht(n).filter(e=>e.enabled&&e.affordable),t=(n.problem.objective.kind===`tier`&&e.some(e=>e.id===n.problem.objective.tierId)?n.problem.objective.tierId:null)??s.order.find(t=>e.some(e=>e.id===t))??e[0]?.id;if(t){let e=Ut(n,t,n.startedAt+c);e.remaining<n.remaining&&(r=[...r,{id:t,at:c,seq:++i}],a++),n=e}c+=s.repeatMs}return{...e,run:Rt(n,t),actions:r,seq:i,accepted:a,botState:{...o,nextAt:c}}},dn=1e3,fn=e=>e===`duel`?2:6,pn=(e,t)=>(e===`duel`||e===`group`)&&Number.isInteger(t)&&t>=2&&t<=fn(e),mn=({kind:e,seed:t,startAt:n,players:r})=>{if(!pn(e,r.length)||new Set(r.map(e=>e.id)).size!==r.length)return null;let i=Mt(t);return{kind:e,seed:t,problem:i,startAt:n,endAt:n+X,finished:!1,players:new Map(r.map(({id:e,name:t,bot:r=!1,botStyle:a=0})=>[e,{id:e,name:t,bot:r,botState:r?ln(a):null,accepted:0,seq:0,actions:[],left:!1,run:It(i,n)}]))}},hn=(e,t)=>{if(e.finished||t<e.startAt)return e;let n=t>=e.endAt,r=new Map;for(let[n,i]of e.players)r.set(n,i.left?i:i.bot?un(i,t):{...i,run:Rt(i.run,t)});return{...e,players:r,finished:n}},gn=(e,t,n,r)=>{let i=e.players.get(t);if(!i||i.left||i.bot||e.finished||r<e.startAt||r>=e.endAt||!Number.isSafeInteger(n?.seq)||n.seq<=i.seq||n.seq>1e3||typeof n?.id!=`string`)return e;let a=Math.floor(r-e.startAt),o=Ut(i.run,n.id,e.startAt+a),s=10-o.remaining,c=s>i.accepted?[...i.actions,{id:n.id,seq:n.seq,at:a}]:i.actions,l=new Map(e.players);return l.set(t,{...i,run:o,seq:n.seq,accepted:s,actions:c}),{...e,players:l}},_n=(e,t)=>{let n=e.players.get(t);return e.finished||!n||n.left?e:{...e,players:new Map(e.players).set(t,{...n,left:!0})}},vn=e=>{if(!e.finished)return null;let t=[...e.players.values()].map(e=>({id:e.id,name:e.name,bot:e.bot,score:e.left?null:Wt(e.run),left:e.left,actions:e.actions})).sort((e,t)=>(t.score??-1)-(e.score??-1)),n=t.filter(e=>e.score!=null),r=n[0]?.score,i=n.length>=2?n.filter(e=>e.score===r).map(e=>e.id):[];return{seed:e.seed,rows:t,winners:i}},yn=(e,t,n,r)=>{if(!e||!/^[0-9a-f]{32}$/.test(e.seed)||!Array.isArray(e.rows)||!Array.isArray(e.winners)||e.rows.length<2||e.rows.length>6||new Set(e.rows.map(e=>e.id)).size!==e.rows.length||!e.rows.some(e=>e.id===n))return!1;let i=Mt(e.seed);if(i.id!==t)return!1;let a=-1;for(let t of e.rows){if(!Array.isArray(t.actions)||t.actions.length>10||typeof t.left!=`boolean`)return!1;if(t.left){if(t.score!==null)return!1;continue}let e=It(i,0),o=-1,s=0;for(let i of t.actions){if(!Number.isInteger(i?.at)||i.at<0||i.at<o||i.at>=6e4||!Number.isSafeInteger(i.seq)||i.seq<=s||t.id===n&&r.get(i.seq)!==i.id)return!1;let a=Ut(e,i.id,i.at);if(a.remaining!==e.remaining-1)return!1;e=a,o=i.at,s=i.seq}let c=Wt(Rt(e,X));if(c===null||t.score!==c)return!1;a=Math.max(a,c)}let o=e.rows.filter(e=>e.score!=null),s=o.length>=2?o.filter(e=>e.score===a).map(e=>e.id).sort():[];return JSON.stringify(s)===JSON.stringify([...e.winners].sort())},bn=(e,t,n)=>{let r=e.players.get(t);return r?{hostNow:n,startAt:e.startAt,endAt:e.endAt,remaining:r.run.remaining,balance:r.run.game.resources[W],peak:r.run.peak,score:r.run.score,problem:{id:e.problem.id,name:e.problem.profile.name,production:e.problem.profile.production,objective:e.problem.objective,resets:e.problem.profile.resets,overclock:e.problem.profile.overclock},choices:Ht(r.run),results:e.finished?vn(e):null}:null},xn=1,Sn=`23456789ABCDEFGHJKLMNPQRSTUVWXYZ`,Cn=/^[DG]-[2-9A-HJ-NP-Z]{8}$/,wn=8192,Tn=1e4,En=13e3,Dn=18e4,On=/^[0-9a-f]{32}$/,kn=()=>performance.timeOrigin+performance.now(),An=e=>e===`D`?`duel`:`group`,jn=(e,t=crypto)=>`${e===`duel`?`D`:`G`}-${Array.from(t.getRandomValues(new Uint8Array(8)),e=>Sn[e&31]).join(``)}`,Mn=e=>{let t=e.trim().toUpperCase();return Cn.test(t)?{code:t,kind:An(t[0])}:null},Nn=async e=>{let t=new TextEncoder().encode(`tens-private-minute-v${xn}:${e}`),n=await crypto.subtle.digest(`SHA-256`,t);return Array.from(new Uint8Array(n),e=>e.toString(16).padStart(2,`0`)).join(``)},Pn=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),e=>e.toString(16).padStart(2,`0`)).join(``),Fn=e=>typeof e==`number`&&Number.isFinite(e),In=e=>Number.isFinite(e)&&e>=0,Ln=e=>{if(!e||!Fn(e.hostNow)||!Fn(e.startAt)||e.endAt-e.startAt!==6e4||!Number.isInteger(e.remaining)||e.remaining<0||e.remaining>10||!In(e.balance)||!In(e.peak)||!In(e.score)||e.peak<e.balance||typeof e.problem?.id!=`string`||typeof e.problem?.name!=`string`||!Fn(e.problem?.production)||typeof e.problem?.objective?.label!=`string`||![`bytes`,`count`].includes(e.problem?.objective?.measure)||!Array.isArray(e.choices)||e.choices.length!==10||e.choices.some(e=>typeof e?.id!=`string`||typeof e.label!=`string`||typeof e.description!=`string`||!Fn(e.cost)||typeof e.enabled!=`boolean`||typeof e.affordable!=`boolean`))return null;let{results:t}=e;return t&&(!Array.isArray(t.rows)||t.rows.length<2||t.rows.length>6||!Array.isArray(t.winners)||t.winners.some(e=>!On.test(e))||t.rows.some(e=>!On.test(e?.id)||typeof e.name!=`string`||e.score!==null&&!In(e.score)))?null:e},Rn=({transport:e,kind:t,code:n,creator:r,soloBots:i=0,onChange:a=()=>{},commitAttempt:o=()=>!1,now:s=kn,randomToken:c=Pn,computeProof:l=Nn,every:u=setInterval,stopEvery:d=clearInterval})=>{let f=c(),p=!1,m={phase:`waiting`,creator:r,solo:i>0,attemptConfirmed:!1,canAddBot:!1,people:[],seats:[],ready:0,canStart:!1,frame:null,error:``,code:n,me:f,offset:null},h=null,g=new Map,_=null,v=null,y=null,b=Array.from({length:Math.max(0,Math.min(i,fn(t)-1))},(e,t)=>cn(c(),t)),x=0,S=!1,C=new Map,w=null,T=null,E=!1,D=null,O=null,k=null,A=null,j=new Set,M=e=>{p||(m={...m,...e},a(m))},N=()=>{D!==null&&d(D),D=null},P=t=>{m.phase!==`finished`&&m.phase!==`error`&&(N(),M({phase:`error`,error:t}),Promise.resolve(e.leave()).catch(()=>{}))},F=(t,n={},r)=>{if(p)return;let i=JSON.stringify({v:xn,type:t,...n});i.length>wn||Promise.resolve(e.send({data:i,to:r})).catch(()=>{})},I=(e,t=!1)=>F(`hello`,{nonce:f,creator:r,reply:t,proof:O},e),L=()=>new Map((h?.players??[]).map(e=>[e.id,e.name])),R=()=>[...g.entries()].filter(([e])=>L().has(e)),z=()=>R().filter(([,e])=>e.ready),B=()=>h&&pn(t,h.players.length+b.length+1)&&z().length===h.players.length,V=()=>{if(y||m.frame||m.phase===`error`)return;let e=[{name:h?.localName||`You`,bot:!1,self:!0,ready:!0},...[...L().entries()].map(([e,t])=>({name:t,bot:!1,ready:!!g.get(e)?.ready})),...b.map(e=>({name:e.name,bot:!0,ready:!0}))],n=e.map(e=>e.name);M({people:n,seats:e,ready:r?1+z().length+b.length:1,canStart:r&&B()&&!E,canAddBot:r&&t===`group`&&!!h&&n.length<fn(t)&&!E})},ee=()=>{!m.canAddBot||p||y||E||(b=[...b,cn(c(),b.length)],V())},te=(e,t)=>{v=e,M({phase:e.results?`finished`:`play`,frame:e,offset:t,attemptConfirmed:S})},ne=()=>{let e=s();if(e>=y.startAt&&!S){if(!pn(t,[...y.players.values()].filter(e=>!e.left).length)){P(`Not enough players reached the shared start. No attempt was used.`);return}if(e>=y.endAt||!o(y.problem.id)){P(`No attempt could be used. This match won’t start.`);return}S=!0}y=hn(y,e);let n=bn(y,f,e);te(n,0);for(let[t,n]of R()){let r=bn(y,n.nonce,e);!r||y.finished&&j.has(n.nonce)||F(`frame`,{frame:r},t)}y.finished&&(A??=e,(!R().some(([,e])=>y.players.has(e.nonce)&&!j.has(e.nonce))||e-A>=Tn)&&N())},H=async()=>{if(!r||p||E||y||!B())return;E=!0;let n=z().map(([e,t])=>({id:t.nonce,name:L().get(e)})),i=n.map(e=>e.id).sort().join(`|`);V();try{let r=await e.seal();if(p)return;if(!r||!Array.isArray(r.players)){P(`Game Center couldn’t confirm who was in the room.`);return}U(r);let a=z().map(([,e])=>e.nonce).sort().join(`|`);if(!B()||a!==i){P(`The room changed before the round. Share a new code to try again.`);return}if(y=mn({kind:t,seed:c(),startAt:s()+dn,players:[{id:f,name:h.localName||`Host`},...n,...b]}),!y){P(`Game Center couldn’t lock this room.`);return}ne()}catch{P(`Game Center couldn’t start the match.`)}finally{E=!1,y||V()}},re=()=>{!_||T||w&&s()-w.sent<500||(w={nonce:c(),sent:s()},F(`ping`,{nonce:w.nonce},_))},ie=()=>{let e=R().filter(([,e])=>e.creator);e.length>+!r?P(`This code has more than one host. Create a new code.`):!r&&e.length&&(_=e[0][0],re())},U=e=>{if(p||m.phase===`finished`||m.phase===`error`||!e?.localPlayerId||!Array.isArray(e.players))return;let n=h;h=e,y||(b=b.slice(0,Math.max(0,fn(t)-1-e.players.length)));let i=L();(!n||n.players.length!==e.players.length||e.players.some(e=>!n.players.some(t=>t.id===e.id)))&&(k=s()+Dn);for(let[e,t]of g)i.has(e)||(g.delete(e),y&&=_n(y,t.nonce));if(!r&&_&&!i.has(_))P(`The host disconnected. This round has no result.`);else{for(let e of i.keys())n?.players.some(t=>t.id===e)&&g.has(e)||I(e);V()}},W=({from:n,data:i}={})=>{if(p||m.phase===`error`||typeof i!=`string`||i.length>wn||!L().has(n))return;let a;try{a=JSON.parse(i)}catch{return}if(!a||a.v!==xn||m.phase===`finished`&&a.type!==(r?`finished-ack`:`frame`))return;if(a.type===`hello`){if(!O||a.proof!==O||y||m.frame||typeof a.creator!=`boolean`||!On.test(a.nonce)||a.nonce===f||[...g.entries()].some(([e,t])=>e!==n&&t.nonce===a.nonce))return;let e=g.get(n);if(e&&(e.nonce!==a.nonce||e.creator!==a.creator))return;e||g.set(n,{nonce:a.nonce,creator:a.creator,ready:!1}),a.reply||I(n,!0),ie(),V();return}let c=g.get(n);if(c){if(r){if(y?.finished&&a.type===`finished-ack`&&a.problem===y.problem.id){j.add(c.nonce);return}a.type===`ping`&&On.test(a.nonce)&&F(`pong`,{nonce:a.nonce,time:s()},n),a.type===`ready`&&!y&&!c.creator&&(c.ready||(k=s()+Dn),c.ready=!0,V(),t===`duel`&&H()),a.type===`tap`&&y&&(y=gn(y,c.nonce,a,s()))}else if(n===_&&c.creator){if(a.type===`pong`&&w&&a.nonce===w.nonce&&Fn(a.time)){let e=s(),t=e-w.sent;t>=0&&t<=2e3&&(T=a.time-(w.sent+e)/2,F(`ready`,{},_))}if(a.type===`frame`&&T!==null){let t=Ln(a.frame);if(!t||v&&(v.startAt!==t.startAt||v.problem.id!==t.problem.id||v.hostNow>t.hostNow||v.peak>t.peak||v.score>t.score||v.remaining<t.remaining))return;if(t.results){if(v?.results){F(`finished-ack`,{problem:v.problem.id},_);return}if(!yn(t.results,t.problem.id,f,C)){P(`The final scores couldn’t be verified.`);return}}if(!S&&t.hostNow>=t.startAt){if(t.results||s()+T>=t.endAt||!o(t.problem.id)){P(`No attempt could be used. You did not enter this match.`);return}S=!0}v||Promise.resolve(e.seal()).catch(()=>{}),te(t,T),t.results&&(F(`finished-ack`,{problem:t.problem.id},_),N())}}}},ae=()=>{if(!(p||m.phase===`error`)){if(y)ne();else if(v&&!v.results&&T!==null&&s()+T>v.endAt+En)P(`The final result didn’t arrive from the host.`);else if(!m.frame){if(k!==null&&s()>=k){P(`This room waited too long to start. Share a new code to try again.`);return}for(let e of L().keys())g.has(e)||I(e);re(),!r&&T!==null&&_&&F(`ready`,{},_)}}};return{connect:async()=>{M({});try{if(O=await l(n),p)return;let r=await e.connect({kind:t,partyCode:n,onRoster:U,onPacket:W,onFailure:()=>P(`The Game Center match disconnected.`)});if(p)return;U(r),m.phase!==`error`&&(D=u(ae,250)),i>0&&H()}catch{P(`Couldn’t connect to Game Center. Try the code again.`)}},close:()=>{p=!0,N(),Promise.resolve(e.leave()).catch(()=>{})},action:e=>{if(p||m.phase!==`play`||!S||!m.frame?.choices.some(t=>t.id===e&&t.enabled))return;let t=s(),n=t+(r?0:T??0);n<m.frame.startAt||n>=m.frame.endAt||(r&&y?y=gn(y,f,{id:e,seq:++x},t):_&&x<1e3&&(C.set(++x,e),F(`tap`,{id:e,seq:x},_)))},start:H,addBot:ee}},zn=I.section`
  --mt-accent: ${e=>e.theme.color.accent};
  --mt-surface: ${e=>e.theme.color.surface};
  --mt-text: ${e=>e.theme.color.text};
  --mt-muted: ${e=>e.theme.color.textMuted};
  --mt-peak: ${e=>e.theme.color.warn};
  --mt-ready: ${e=>e.theme.color.good};
  --mt-display: ${e=>e.theme.font.display};
  --mt-mono: ${e=>e.theme.font.mono};
  --mt-line: color-mix(in srgb, var(--mt-accent) 23%, ${e=>e.theme.color.border});
  --mt-panel: color-mix(in srgb, var(--mt-accent) 7%, var(--mt-surface));

  display: grid;
  gap: clamp(.67rem, 2.55vw, 1rem);
  width: 100%;
  max-width: 44rem;
  min-width: 0;
  margin-inline: auto;
  padding: clamp(.72rem, 3vw, 1.22rem);
  border: 1px solid var(--mt-line);
  border-radius: 1.04rem;
  color: var(--mt-text);
  background: linear-gradient(155deg, var(--mt-panel), var(--mt-surface) 75%);
  box-shadow: ${e=>e.theme.shadow.sm};

  h2, h3, p, dl, dd { margin: 0; }
  p { line-height: 1.45; }
  & > p:empty:not([aria-live]) { display: none; }
`,Bn=I.header`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: grid;
  gap: .23rem;
  min-width: 0;
  padding: ${e=>e.$compact?`.58rem .71rem`:`.87rem clamp(.72rem, 2.7vw, 1rem)`};
  border: 1px solid var(--mt-line);
  border-radius: .76rem;
  background:
    radial-gradient(ellipse at 98% 112%, color-mix(in srgb, var(--mt-accent) 20%, transparent), transparent 65%),
    var(--mt-panel);

  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    pointer-events: none;
    inset-block-end: .55rem;
    inset-inline-end: .65rem;
    width: clamp(3.7rem, 22%, 8rem);
    height: 66%;
    background: repeating-linear-gradient(
      90deg,
      color-mix(in srgb, var(--mt-accent) 35%, transparent) 0 7%,
      transparent 7% 10%
    );
    clip-path: polygon(0 90%, 10% 83%, 20% 80%, 30% 73%, 40% 61%, 50% 53%, 60% 45%, 70% 28%, 80% 21%, 90% 6%, 100% 0, 100% 100%, 0 100%);
  }

  [data-kicker] {
    display: flex;
    align-items: center;
    gap: .41rem;
    font: 650 .68rem/1.25 var(--mt-mono);
    text-transform: uppercase;
    letter-spacing: .1em;
  }

  [data-kicker]::before {
    content: '';
    flex: 0 0 .42rem;
    block-size: .42rem;
    border-radius: .12rem;
    background: var(--mt-accent);
    box-shadow: 0 0 .65rem color-mix(in srgb, var(--mt-accent) 48%, transparent);
  }

  h2 {
    font: 700 ${e=>e.$compact?`clamp(1.26rem, 5vw, 1.65rem)`:`clamp(1.49rem, 6.1vw, 2.15rem)`}/1.08 var(--mt-display);
    letter-spacing: -.035em;
    overflow-wrap: anywhere;
  }

  p { color: var(--mt-muted); font-size: ${e=>e.theme.type.scale.sm.size}; }
`,Vn=I.div`
  display: flex;
  flex-wrap: wrap;
  gap: .25rem .55rem;
  align-items: baseline;
  justify-content: space-between;
  min-width: 0;
  padding: .37rem .62rem;
  border-inline-start: 2px solid var(--mt-accent);
  border-radius: 0 .42rem .42rem 0;
  background: var(--mt-panel);
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.3;
  overflow-wrap: anywhere;

  strong { color: var(--mt-text); font: 650 .75rem/1.3 var(--mt-mono); }
`,Hn=I.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  min-width: 0;
  border: 1px solid var(--mt-line);
  border-radius: .76rem;
  background: var(--mt-line);
  overflow: hidden;

  & > div { min-width: 0; padding: .49rem .61rem; background: var(--mt-surface); }
  dt { color: var(--mt-muted); font-size: ${e=>e.theme.type.scale.sm.size}; line-height: 1.2; overflow-wrap: anywhere; }
  dd {
    margin-block-start: .15rem;
    font: 650 clamp(1.02rem, 4.3vw, 1.24rem)/1.12 var(--mt-display);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  [data-stat='clock'], [data-stat='peak'] { background: var(--mt-panel); }
  [data-stat='clock'] dd, [data-stat='peak'] dd { font-size: clamp(1.22rem, 5.2vw, 1.72rem); letter-spacing: -.035em; }
  [data-stat='clock'] dd { font-family: var(--mt-mono); font-weight: 700; }
  [data-stat='peak'] dd { color: var(--mt-peak); }

  @media (min-width: 680px) { grid-template-columns: repeat(4, minmax(0, 1fr)); }
`,Un=I.progress`
  --mt-time: ${e=>e.$urgent?`var(--mt-peak)`:`var(--mt-accent)`};
  appearance: none;
  display: block;
  width: 100%;
  height: .33rem;
  overflow: hidden;
  border: none;
  border-radius: .35rem;
  background: var(--mt-line);
  accent-color: var(--mt-time);
  &::-webkit-progress-bar { border-radius: inherit; background: var(--mt-line); }
  &::-webkit-progress-value {
    border-radius: inherit;
    background: var(--mt-time);
    box-shadow: 0 0 .7rem color-mix(in srgb, var(--mt-time) 42%, transparent);
  }
  &::-moz-progress-bar { border-radius: inherit; background: var(--mt-time); }
`,Wn=I.div`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(2px, 1vw, 5px);
  min-width: 0;
  span {
    block-size: .46rem;
    border: 1px solid var(--mt-line);
    border-radius: .17rem;
    background: var(--mt-surface);
  }
  span[data-remaining='true'] {
    background: color-mix(in srgb, var(--mt-accent) 72%, var(--mt-panel));
    border-color: var(--mt-accent);
    box-shadow: inset 0 1px color-mix(in srgb, white 22%, transparent);
  }
`;function Gn({$remaining:e=0}){return(0,K.jsx)(Wn,{"aria-hidden":`true`,children:Array.from({length:10},(t,n)=>(0,K.jsx)(`span`,{"data-remaining":n<e},n))})}var Kn=I.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
  gap: .48rem;
  min-width: 0;
  &[data-variant='factory'] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  &[data-variant='factory'] > button { text-align: start; }
  @media (min-width: 680px) {
    &[data-variant='factory'] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  }
`,qn=t`
  min-width: 0;
  min-height: 44px;
  border-radius: .62rem;
  color: var(--mt-text);
  &:focus-visible { outline: 2px solid var(--mt-accent); outline-offset: 2px; }
`,Q=I.button`
  ${qn}
  padding: .48rem .64rem;
  border: 1px solid ${e=>e.$primary?`var(--mt-accent)`:`var(--mt-line)`};
  background: ${e=>e.$primary?`color-mix(in srgb, var(--mt-accent) 16%, var(--mt-surface))`:`var(--mt-surface)`};
  font: inherit;
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 600;
  text-align: center;
  line-height: 1.2;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition: background-color ${e=>e.theme.motion.duration.base}, border-color ${e=>e.theme.motion.duration.base};
  &:hover:not(:disabled) { border-color: var(--mt-accent); background: var(--mt-panel); }
  &:active:not(:disabled) { background: color-mix(in srgb, var(--mt-accent) 25%, var(--mt-surface)); }
  &:disabled { color: var(--mt-muted); background: var(--mt-surface); border-color: var(--mt-line); cursor: not-allowed; }
  small {
    display: block;
    margin-block-start: .22rem;
    color: var(--mt-muted);
    font: 500 .72rem/1.2 var(--mt-mono);
    font-variant-numeric: tabular-nums;
  }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`,Jn=I.div`
  display: grid;
  gap: .71rem;
  min-width: 0;

  form {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 7rem), 1fr));
    align-items: end;
    gap: .42rem .55rem;
    min-width: 0;
    padding-block-start: .65rem;
    border-block-start: 1px solid var(--mt-line);
  }

  label { grid-column: 1 / -1; color: var(--mt-muted); font-size: ${e=>e.theme.type.scale.sm.size}; }
  h3 { font: 700 clamp(1.22rem, 4vw, 1.65rem)/1.12 var(--mt-display); overflow-wrap: anywhere; }
  ol { display: grid; gap: .4rem; margin-block: 0; padding-inline-start: 1.35rem; overflow-wrap: anywhere; }
  small { color: var(--mt-muted); }
`,Yn=I.input`
  ${qn}
  width: 100%;
  padding: .46rem .6rem;
  border: 1px solid var(--mt-line);
  background: var(--mt-surface);
  font: 600 1rem/1.2 var(--mt-mono);
  text-transform: uppercase;
  letter-spacing: .025em;
  caret-color: var(--mt-accent);
  &::placeholder { color: var(--mt-muted); opacity: 1; }
`,$=I.p`
  color: var(--mt-muted);
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,Xn=I.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .46rem .72rem;
  min-width: 0;
  padding: .56rem .64rem;
  border: 1px dashed var(--mt-line);
  border-radius: .71rem;
  background: var(--mt-panel);

  & > div { min-width: 0; }
  small, code { display: block; }
  small { font: 600 .69rem/1.2 var(--mt-mono); text-transform: uppercase; letter-spacing: .075em; color: var(--mt-muted); }
  code {
    margin-block-start: .19rem;
    font: 700 clamp(1.03rem, 4.5vw, 1.38rem)/1.12 var(--mt-mono);
    letter-spacing: .035em;
    user-select: all;
    overflow-wrap: anywhere;
  }
  & > button { flex: 0 1 auto; }
`,Zn=I.ul`
  display: grid;
  list-style: none;
  gap: .36rem;
  margin: 0;
  padding: 0;
  min-width: 0;
`,Qn=I.li`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: .24rem .45rem;
  min-inline-size: 0;
  padding: .36rem .52rem;
  border: 1px solid var(--mt-line);
  border-radius: .5rem;
  background: var(--mt-surface);
  overflow-wrap: anywhere;

  & > :not([data-seat-status]):not([data-seat-avatar]) {
    flex: 1 1 4rem;
    min-width: 0;
  }

  [data-seat-avatar] {
    display: grid;
    flex: 0 0 1.45rem;
    block-size: 1.45rem;
    place-items: center;
    border: 1px solid var(--mt-line);
    border-radius: .39rem;
    background: var(--mt-panel);
    color: var(--mt-text);
    font: 700 .7rem/1 var(--mt-mono);
  }

  [data-seat-status] {
    display: inline-flex;
    margin-inline-start: auto;
    align-items: center;
    gap: .2rem;
    padding: .17rem .36rem;
    border-radius: 999px;
    color: var(--mt-text);
    background: var(--mt-panel);
    font: 600 .67rem/1.15 var(--mt-mono);
    text-transform: uppercase;
    letter-spacing: .045em;
  }
  [data-seat-status='ready'] {
    color: var(--mt-ready);
    background: color-mix(in srgb, var(--mt-ready) 7%, var(--mt-surface));
  }
  [data-seat-status='bot'] { border-radius: .23rem; border: 1px dashed var(--mt-line); }
`,$n=I.dialog`
  position: fixed;
  inset: 0;
  width: 100%;
  max-width: none;
  height: 100%;
  max-height: none;
  margin: 0;
  overflow-y: auto;
  padding: calc(.75rem + env(safe-area-inset-top)) clamp(.65rem, 3.5vw, 1.4rem) calc(.75rem + env(safe-area-inset-bottom));
  border: 0;
  background: ${e=>e.theme.color.surface};
  color: ${e=>e.theme.color.text};

  &::backdrop { background: ${e=>e.theme.color.surface}; }
  & [data-variant="factory"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    @media (min-width: 510px) { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
`,er=()=>({wall:Date.now(),mono:performance.now(),last:0}),tr=e=>(e.last=Math.max(e.last,performance.now()-e.mono,Date.now()-e.wall),e.last),nr=e=>{let t=Math.ceil(e/1e3);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`},rr=(e,t)=>t===`bytes`?T(e):new Intl.NumberFormat(void 0,{notation:e>=1e6?`compact`:`standard`,maximumFractionDigits:2}).format(e),ir=(e,t)=>`${e.toLocaleString()}${t.measure===`bytes`?` bits`:``}`;function ar({active:e,children:t}){let n=(0,G.useRef)(null);return(0,G.useLayoutEffect)(()=>{if(!e)return;let t=n.current;return t?.showModal(),()=>{t?.open&&t.close()}},[e]),e?(0,K.jsx)($n,{ref:n,"aria-label":`Active Minute to Win It round`,onCancel:e=>e.preventDefault(),children:t}):t}function or({balance:e,peak:t,score:n,objective:r,remaining:i,choices:a,timeLeft:o,waiting:s,onTap:c}){return(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Hn,{children:[(0,K.jsxs)(`div`,{"data-stat":`clock`,children:[(0,K.jsx)(`dt`,{children:`Time left`}),(0,K.jsx)(`dd`,{children:nr(o)})]}),(0,K.jsxs)(`div`,{"data-stat":`taps`,children:[(0,K.jsx)(`dt`,{children:`Taps left`}),(0,K.jsxs)(`dd`,{children:[i,(0,K.jsx)(Gn,{$remaining:i})]})]}),(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`dt`,{children:`Balance`}),(0,K.jsx)(`dd`,{children:T(e)})]}),(0,K.jsxs)(`div`,{"data-stat":`peak`,children:[(0,K.jsx)(`dt`,{children:r.label}),(0,K.jsx)(`dd`,{children:rr(n,r.measure)})]})]}),r.kind!==`balance`&&(0,K.jsxs)($,{children:[`Peak balance: `,T(t)]}),a&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)(Un,{value:o,max:6e4,"aria-label":`Time remaining`}),s&&(0,K.jsx)($,{role:`status`,children:`Starting together…`}),i===0&&(0,K.jsx)($,{children:`All ten taps used. Your Factory keeps earning until time is up.`}),(0,K.jsx)(Kn,{"data-variant":`factory`,role:`group`,"aria-label":`Tournament actions`,children:a.map(e=>{let t=e.costUnit?`${rr(e.cost,`count`)} ${e.costUnit}`:T(e.cost);return(0,K.jsxs)(Q,{"aria-label":e.label,"aria-description":`${e.description} Cost: ${t}. ${e.affordable?``:`Not enough resources. A tap still counts.`}`,title:e.description,"data-short":e.affordable?void 0:`true`,disabled:s||o===0||!e.enabled,onClick:()=>c(e.id),children:[e.label,(0,K.jsxs)(`small`,{children:[t,!e.affordable&&` · short`]})]},e.id)})})]})]})}function sr({allowFriends:e=!1,allowPractice:t=!1,allowBots:n=!1,onRoundActive:r}){let i=e&&Kt,a=i||n,[o,s]=(0,G.useState)(null),[c,l]=(0,G.useState)(0),[u,d]=(0,G.useState)(0),[f,p]=(0,G.useState)(null),[m,h]=(0,G.useState)(null),[g,_]=(0,G.useState)(``),[v,y]=(0,G.useState)(``),b=(0,G.useRef)(null),x=(0,G.useRef)(null),S=(0,G.useRef)(null),C=(0,G.useRef)(null),w=()=>C.current?Math.round(C.current.wall+performance.now()-C.current.monotonic):NaN,T=m?.phase===`finished`,E=!!o?.finished,D=m?.frame,O=!(!o||o.finished),k=m?.phase===`play`,A=O||k;(0,G.useLayoutEffect)(()=>(r?.(A),()=>r?.(!1)),[A,r]),(0,G.useEffect)(()=>()=>x.current?.close(),[]),(0,G.useEffect)(()=>{if(!O)return;let e=()=>{let e=tr(b.current);l(e),s(t=>Rt(t,e))},t=setInterval(e,125);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[O]),(0,G.useEffect)(()=>{if(!k)return;let e=()=>d(performance.timeOrigin+performance.now());e();let t=setInterval(e,125);return()=>clearInterval(t)},[k]),(0,G.useEffect)(()=>{(E||T)&&S.current?.focus()},[E,T]),(0,G.useEffect)(()=>{if(!a)return;let e=!1,t=!1,n=()=>p(an(window.localStorage,w())),r=async()=>{if(!t){t=!0;try{let t=await H();if(e||!t.ok)return;C.current={wall:t.serverNowMs,monotonic:performance.now()},n()}finally{t=!1}}};r();let i=setInterval(n,15e3),o=setInterval(r,6e4),s=()=>{document.hidden||r()};return document.addEventListener(`visibilitychange`,s),()=>{e=!0,clearInterval(i),clearInterval(o),document.removeEventListener(`visibilitychange`,s)}},[a]);let j=()=>{b.current=er(),l(0),s(It(jt(Date.now()),0))},M=e=>{let t=tr(b.current);l(t),s(n=>Ut(n,e,t))},N=(e,t,r,a=!1)=>{if((a?!n:!i)||x.current)return;y(``);let o=an(window.localStorage,w());if(p(o),!o?.balance){y(`No attempt is available right now.`);return}let s=Rn({transport:a?Yt():Jt(),kind:e,code:t,creator:r,soloBots:+!!a,onChange:h,commitAttempt:e=>{let t=on(window.localStorage,e,w());return p(an(window.localStorage,w())),t}});x.current=s,s.connect()},P=()=>{x.current?.close(),x.current=null,h(null),s(null),y(``)},F=()=>{x.current&&P(),N(`duel`,jn(`duel`),!0,!0)},I=e=>{e.preventDefault();let t=Mn(g);t?N(t.kind,t.code,!1):y(`Enter the duel or group code your friend shared.`)},L=async()=>{try{await navigator.clipboard.writeText(m.code),y(`Code copied.`)}catch{y(`Select and copy the code to share it.`)}},R=D?Math.max(D.hostNow,u+(m.offset??0)):null,z=D?Math.max(0,Math.min(X,D.endAt-R)):X,B=!m&&!o,V=D?.results,ee=V?.winners.length?V.winners.length>1?V.winners.includes(m.me)?`You tied for first`:`Tie for first`:V.winners.includes(m.me)?`You won`:`${V.rows[0]?.name} wins`:`No winner`;return(0,K.jsx)(ar,{active:A,children:(0,K.jsxs)(zn,{"aria-labelledby":`minute-to-win-heading`,children:[(0,K.jsxs)(Bn,{$compact:!!(o||D),children:[(0,K.jsx)(`span`,{"data-kicker":!0,children:D?`Live round`:o?`Practice run`:`Arena challenge`}),(0,K.jsx)(`h2`,{id:`minute-to-win-heading`,children:`Minute to Win It`}),(0,K.jsx)(`p`,{children:`Every tap matters.`})]}),B&&(0,K.jsxs)(Jn,{children:[(0,K.jsx)(`p`,{children:`One shared Factory problem. 60 seconds and ten taps across ten actions. Even an unaffordable tap counts. No autobuyers.`}),a&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)($,{children:f?`${f.balance} of 10 attempts available. One refills each hour.`:`Attempt balance unavailable.`}),(0,K.jsx)($,{children:`A match uses one attempt when it starts, regardless of the result.`})]}),i?(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Kn,{children:[(0,K.jsx)(Q,{$primary:!0,disabled:!f?.balance,onClick:()=>N(`duel`,jn(`duel`),!0),children:`Host a duel`}),(0,K.jsx)(Q,{$primary:!0,disabled:!f?.balance,onClick:()=>N(`group`,jn(`group`),!0),children:`Host a group`})]}),(0,K.jsxs)(`form`,{onSubmit:I,children:[(0,K.jsx)(`label`,{htmlFor:`minute-code`,children:`Friend’s room code`}),(0,K.jsx)(Yn,{id:`minute-code`,value:g,onChange:e=>_(e.target.value),maxLength:10,autoCorrect:`off`,autoCapitalize:`characters`,spellCheck:`false`,placeholder:`D-XXXXXXXX`}),(0,K.jsx)(Q,{type:`submit`,disabled:!f?.balance,children:`Join friends`})]})]}):(0,K.jsx)($,{children:n?`Friends matches need Game Center.`:`Practice preview. Live matches are not available in this build.`}),n&&(0,K.jsx)(Q,{$primary:!i,disabled:!f?.balance,onClick:F,children:`Play a bot`}),t&&(0,K.jsx)(Q,{$primary:!i,onClick:j,children:`Start practice`})]}),m?.phase===`waiting`&&(0,K.jsxs)(Jn,{children:[m.solo?(0,K.jsx)(`p`,{children:`Setting up a bot duel…`}):(0,K.jsx)(K.Fragment,{children:(0,K.jsxs)(Xn,{children:[(0,K.jsxs)(`div`,{children:[(0,K.jsx)(`small`,{children:`Private room code`}),(0,K.jsx)(`code`,{children:m.code})]}),(0,K.jsx)(Q,{onClick:L,children:`Copy code`})]})}),(0,K.jsxs)($,{role:`status`,children:[m.people.length||1,` connected · `,m.code.startsWith(`D`)?`Duel starts when both players are ready`:`Group · 2–6 friends`]}),(0,K.jsx)(Zn,{"aria-label":`Connected players`,children:m.seats.map((e,t)=>(0,K.jsxs)(Qn,{children:[(0,K.jsx)(`span`,{"data-seat-avatar":!0,"aria-hidden":`true`,children:e.bot?`◆`:e.name.trim().slice(0,1).toUpperCase()||`•`}),(0,K.jsx)(`span`,{children:e.self?`You`:e.name}),(0,K.jsx)(`span`,{"data-seat-status":e.bot?`bot`:e.ready?`ready`:`waiting`,children:e.bot?`Bot`:e.ready?`Ready`:`Connected`})]},t))}),(0,K.jsxs)(Kn,{children:[m.creator&&m.code.startsWith(`G`)&&(0,K.jsx)(Q,{$primary:!0,disabled:!m.canStart,onClick:()=>x.current.start(),children:`Start group`}),m.canAddBot&&(0,K.jsx)(Q,{onClick:()=>x.current.addBot(),children:`Add a bot`}),n&&!m.solo&&m.people.length<=1&&(0,K.jsx)(Q,{onClick:F,children:`Play a bot instead`}),(0,K.jsx)(Q,{onClick:P,children:`Leave room`})]})]}),m?.phase===`error`&&(0,K.jsxs)(Jn,{children:[(0,K.jsx)(`p`,{role:`alert`,children:m.error}),(0,K.jsx)(Q,{onClick:P,children:`Back to Arena modes`})]}),D&&m.phase!==`error`&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Vn,{children:[(0,K.jsx)(`span`,{children:D.problem.name}),(0,K.jsxs)(`strong`,{children:[`×`,D.problem.production,` production`]})]}),(0,K.jsxs)($,{children:[D.problem.resets,` earlier Scale Ups`,D.problem.overclock?` · 1 Overclock`:``]}),(0,K.jsx)(or,{balance:D.balance,peak:D.peak,score:D.score,objective:D.problem.objective,remaining:D.remaining,timeLeft:z,choices:T?null:D.choices,waiting:!m.attemptConfirmed||R<D.startAt,onTap:e=>x.current?.action(e)}),T&&V&&(0,K.jsxs)(Jn,{children:[(0,K.jsx)(`h3`,{tabIndex:-1,ref:S,children:ee}),(0,K.jsx)(`ol`,{"aria-label":`Match results`,children:V.rows.map(e=>(0,K.jsxs)(`li`,{children:[e.id===m.me?`You`:e.name,`: `,e.score==null?`Forfeit`:(0,K.jsx)(`span`,{title:ir(e.score,D.problem.objective),children:rr(e.score,D.problem.objective.measure)})]},e.id))}),(0,K.jsx)(Q,{$primary:!0,onClick:P,children:`Back to Arena modes`})]})]}),o&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(Vn,{children:[(0,K.jsx)(`span`,{children:o.problem.profile.name}),(0,K.jsxs)(`strong`,{children:[`×`,o.problem.profile.production,` production`]})]}),(0,K.jsxs)($,{children:[o.problem.profile.resets,` earlier Scale Ups`,o.problem.profile.overclock?` · 1 Overclock`:``]}),(0,K.jsx)(or,{balance:o.game.resources.base,peak:o.peak,score:o.score,objective:o.problem.objective,remaining:o.remaining,timeLeft:Lt(o,c),choices:O?Ht(o):null,onTap:M}),E&&(0,K.jsxs)(Jn,{children:[(0,K.jsx)($,{tabIndex:-1,ref:S,children:`Round complete`}),(0,K.jsxs)(`p`,{children:[`Practice score: `,(0,K.jsx)(`strong`,{children:rr(o.score,o.problem.objective.measure)})]}),(0,K.jsx)(Q,{$primary:!0,onClick:P,children:`Back to the round`})]})]}),(0,K.jsx)($,{"aria-live":`polite`,role:`status`,children:v})]})})}var cr=I.aside`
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
`,lr=(0,K.jsxs)(cr,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,K.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,K.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),ur=I.div`
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
  & button {
    min-height: 44px;
    border: 1px solid ${e=>e.theme.color.border};
    border-radius: .6rem;
    padding: .4rem .75rem;
    color: ${e=>e.theme.color.text};
    background: transparent;
    font: inherit;
    cursor: pointer;
  }
  & button[aria-pressed="true"] { border-color: ${e=>e.theme.color.accent}; font-weight: 700; }
  & button:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }
`,dr=({game:e,onMinuteViewChange:t,onMinuteRoundChange:n,tabletSinglePage:r=!1})=>{let[i,o]=(0,G.useState)(!1),[s,c]=(0,G.useState)(`sprints`),[l,u]=(0,G.useState)(null),f=l??d.find(t=>e.state.daily.runs[t.id])?.id??null,p=R===`ios`&&!e.devModeActive,m=(Kt||p)&&!e.sandboxActive,h=m&&s===`minute`;return(0,G.useEffect)(()=>(t?.(h),()=>t?.(!1)),[h,t]),(0,K.jsx)(U,{defaultId:f,enabled:r&&!i&&!h,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,K.jsxs)(se,{children:[(0,K.jsx)(a,{title:`Arena`}),m&&!i&&(0,K.jsxs)(ur,{role:`group`,"aria-label":`Arena mode`,children:[(0,K.jsx)(`button`,{type:`button`,"aria-pressed":!h,onClick:()=>c(`sprints`),children:`Sprints`}),(0,K.jsx)(`button`,{type:`button`,"aria-pressed":h,onClick:()=>c(`minute`),children:`Minute to Win It`})]}),h?(0,K.jsx)(sr,{allowFriends:!e.devModeActive,allowPractice:!1,allowBots:p,onRoundActive:n},`${e.savesMeta?.activeSlotId}:${e.devModeActive}`):(0,K.jsx)(xt,{actions:e.actions,state:e.state,afterSprints:lr,onPick:u,onRunViewChange:o})]})})};export{dr as default};