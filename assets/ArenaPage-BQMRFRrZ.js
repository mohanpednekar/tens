import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$i as t,At as n,Ct as r,Dt as i,Et as a,G as o,J as s,K as c,Li as l,Mt as u,Nt as d,Ot as f,St as p,Tt as m,U as h,W as g,Z as _,_t as v,bt as y,c as b,jt as ee,kr as te,kt as x,l as S,ma as C,mi as w,ti as T,ua as E,vt as D,wt as ne,xt as re,yi as O,yt as ie,zi as ae}from"./index-Dlh-qjnS.js";import{n as k}from"./ChallengesPage-Dsua0cxi.js";import{t as oe}from"./Switch-BZSfcfKP.js";var A=e(C(),1),j=`tens_sprints_opened`,se=()=>{try{let e=JSON.parse(localStorage.getItem(j)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},M=(e,t)=>{let n={...se(),[e]:t};try{localStorage.setItem(j,JSON.stringify(n))}catch{}return n},N=O(),P=E.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ce=E.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,F=E.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,le={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},ue=E.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,de=E.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,fe=E.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,pe=E.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,me=E.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,he=E(w)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,ge=E.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,_e=E(ce).attrs({as:`div`})`
  display: grid;
  gap: 0.25rem;
  justify-items: start;
  margin: 0.6rem 0 0;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.25;
  overflow-wrap: anywhere;
`,ve=e=>`${Math.round(e*100)}%`,ye={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},be={"10m":`good`,"1h":`info`,"10h":`violet`},I=(e,t)=>e.color[be[t]]??e.color.accent,xe=E(g)`
  border-left: 3px solid ${e=>I(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,Se=E.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,Ce=E.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,we=E.span`
  color: ${e=>I(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,L=E.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Te=E(L)`
  margin-inline-start: auto;
  white-space: nowrap;
`,R=E.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,Ee=E(R).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,De=E(L).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,z=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,Oe=E.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,ke=E.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,B=E.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,V=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,Ae=E(V)`
  margin-inline-start: auto;
`,H=E(w)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,je=E(w)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,U=E(w)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,Me=E.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>I(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,W=E.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,G=E.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Ne=E(w)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,K=E.div`
  display: flex;
  flex-direction: column;
`,q=E.section`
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
`,J=E.h2`
  color: ${e=>I(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Pe=E.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Fe=E.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,Y=E(w)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,X=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Ie=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:X(e)},Le=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Re=E.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,ze=E.button`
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
`,Be=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Le.map(e=>{let i=v.filter(t=>t.group===e.id);return(0,N.jsxs)(Re,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,N.jsx)(W,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,N.jsxs)(ze,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,N.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,N.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,N.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},Z=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=Ve(e);return(0,N.jsxs)(N.Fragment,{children:[i.length>0&&(0,N.jsxs)(Q,{"aria-label":`sprint ${r} conditions`,children:[(0,N.jsx)($,{children:`Conditions`}),(0,N.jsx)(z,{children:i.map(e=>(0,N.jsx)(Oe,{$tone:e.tone,children:e.text},e.text))})]}),(0,N.jsx)(Be,{def:e,isOn:t,onToggle:n})]})},Ve=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${T(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),He={won:`✓ Won`,expired:`Expired`},Ue=E.dialog`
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
`,We=E.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,Ge=E.h2`
  color: ${e=>I(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Q=E.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,$=E(P).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ke=E(Q)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,qe=({result:e})=>(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:He[e.lastOutcome]??He.expired}),e.bestSeconds!=null&&` · best ${X(e.bestSeconds)}`]}),Je=e=>X(e.def.limitSeconds-e.simSeconds),Ye=e=>Math.round(f(e)*100),Xe=({format:e,def:t,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:d,timePending:f=!1,inPanel:p=!1,onAutoPause:m,onClose:h,onStart:g,onRunAction:_,onToggle:v})=>{let y=(0,A.useRef)(null),b=(0,A.useRef)(null),te=(0,A.useRef)(null),S=(0,A.useRef)(null),[C,w]=(0,A.useState)(null),[T,E]=(0,A.useState)(``),[D,re]=(0,A.useState)({}),O=!l&&i?x(r,e.id):{},ie=e=>l?ee(l.game,e):D[e]??O[e]??!1,ae=(e,t)=>{l?v(e,t):re(n=>({...n,[e]:t}))},k=!!(C&&l?.startedAt===C.startedAt),j=C?.kind===`restart`,se=u(l,e.id,s),M=j?`Restart`:`Forfeit`;(0,A.useLayoutEffect)(()=>{if(p)return;let e=y.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),b.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[p]),(0,A.useLayoutEffect)(()=>{k&&te.current?.focus()},[k]),(0,A.useLayoutEffect)(()=>{T&&S.current?.focus()},[T]);let P=()=>{k?(w(null),b.current.focus()):h()},ce=()=>{let e=_(C);if(w(null),e)E(e);else if(p){b.current?.focus();let e=F.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},F=(0,A.useRef)(null);(0,A.useEffect)(()=>{let e=F.current;if(!p||!k||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),w(null),b.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[p,k]);let le=p?{ref:F}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),P()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&P()},ref:y,role:`dialog`};return(0,N.jsxs)(p?We:Ue,{...le,children:[(0,N.jsxs)(G,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(Ge,{$formatId:e.id,ref:b,tabIndex:-1,children:n(t).title}),(0,N.jsxs)(L,{children:[e.cadenceLabel,` Sprint · `,e.label,!i&&` · from ${r}`]})]}),!p&&(0,N.jsx)(Y,{"aria-label":`Close Sprint details`,onClick:h,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Objective`}),(0,N.jsx)(R,{children:t.objective.label})]}),(i||l)&&(0,N.jsx)(Z,{def:t,formatId:e.id,isOn:ie,onToggle:ae}),(a||i&&l)&&(0,N.jsxs)(Q,{children:[a&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)($,{children:`Reward`}),(0,N.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&l&&(0,N.jsxs)(L,{children:[`Resets in `,Ie(ne(e.id,s)/1e3)]})]}),(0,N.jsx)(Q,{children:(0,N.jsxs)(ge,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,N.jsx)($,{children:`Auto-pause`}),(0,N.jsx)(oe,{$on:d,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":d,onClick:()=>m(!d)})]})}),l?(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`This run`}),(0,N.jsx)(B,{children:(0,N.jsxs)(`strong`,{children:[se?`Paused · `:``,Ye(l),`% · `,Je(l),` left`]})}),!i&&(0,N.jsx)(L,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),T&&(0,N.jsx)(W,{ref:S,role:`status`,tabIndex:-1,children:T}),k?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`strong`,{children:[M,` this Sprint?`]}),(0,N.jsxs)(L,{children:[`This run’s progress is lost`,j?` and a fresh run starts.`:`.`]}),(0,N.jsxs)(V,{children:[(0,N.jsx)(H,{ref:te,onClick:P,type:`button`,variant:`neutral`,children:`Cancel`}),(0,N.jsx)(H,{onClick:ce,type:`button`,variant:j?`prestige`:`danger`,children:M})]})]}):(0,N.jsxs)(V,{children:[i&&(0,N.jsx)(U,{"aria-label":`restart sprint ${e.id}`,disabled:f,onClick:()=>w({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,N.jsx)(U,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>w({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,N.jsxs)(N.Fragment,{children:[c&&(0,N.jsxs)(Q,{children:[(0,N.jsx)($,{children:`Result`}),(0,N.jsx)(B,{$won:c.lastOutcome===`won`,children:(0,N.jsx)(qe,{result:c})})]}),i&&(0,N.jsxs)(Ke,{children:[(0,N.jsxs)(ke,{children:[(0,N.jsxs)(L,{children:[`Resets in `,Ie(ne(e.id,s)/1e3)]}),(0,N.jsx)(H,{"aria-label":`${c?`replay`:`start`} sprint ${e.id}`,disabled:f,onClick:()=>g(D),type:`button`,variant:`prestige`,children:c?`↻ Replay`:`Start`})]}),(0,N.jsx)(L,{children:f?`Waiting for the new period.`:(0,N.jsxs)(N.Fragment,{children:[`Your timer starts when you tap `,c?`Replay`:`Start`,`.`]})})]})]})]})},Ze=({format:e,run:t,actions:n,onBack:r,onDetails:i})=>{let{setTrialViewing:a}=n,[o,s]=(0,A.useState)(!1),c=(0,A.useId)(),l=(0,A.useId)(),u=(0,A.useRef)(null),d=(0,A.useRef)(null),f=(0,A.useRef)(null),p=()=>{u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1)};(0,A.useLayoutEffect)(()=>{o&&d.current?.focus({preventScroll:!0})},[o]),(0,A.useEffect)(()=>{if(!o)return;let e=e=>{u.current?.contains(e.target)||f.current?.contains(e.target)||(u.current?.contains(document.activeElement)&&f.current?.focus({preventScroll:!0}),s(!1))},t=e=>{e.key===`Escape`&&(u.current?.contains(e.target)||f.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),f.current?.focus({preventScroll:!0}),s(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[o]),(0,A.useLayoutEffect)(()=>(a(e.id,!0),()=>a(e.id,!1)),[e.id,a]);let m=(t,r)=>n.dailyPlay(e.id,t,r),h=Ye(t),g=t.def.objective??{label:``,target:0},_=t.metrics?.[g.key]??0,v=Je(t),y=o?(0,N.jsxs)(q,{"aria-labelledby":l,"data-no-view-swipe":!0,id:c,ref:u,role:`dialog`,children:[(0,N.jsxs)(G,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(J,{$formatId:e.id,id:l,ref:d,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,N.jsx)(L,{children:e.label})]}),(0,N.jsx)(Y,{"aria-label":`Close Sprint controls`,onClick:p,type:`button`,variant:`ghost`,children:`×`})]}),(0,N.jsxs)(Pe,{children:[(0,N.jsx)(R,{children:g.label}),(0,N.jsxs)(L,{children:[`Now `,T(_),` · `,v,` left`]})]}),(0,N.jsx)(Z,{def:t.def,formatId:e.id,isOn:e=>ee(t.game,e),onToggle:(e,t)=>m(`automation`,{key:e,enabled:t})}),(0,N.jsx)(Fe,{children:(0,N.jsx)(je,{"aria-label":`sprint ${e.id} details`,onClick:()=>{f.current?.focus({preventScroll:!0}),s(!1),i()},type:`button`,variant:`plain`,children:`Details`})})]}):null,b={state:t.game,goal:{percent:h,label:`${h}% · ${g.label}`,timeLeft:v,ariaLabel:`progress toward the sprint objective: ${g.label}`,panel:y,panelId:o?c:void 0,open:o,onToggle:()=>o?p():s(!0),triggerRef:f},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:n.recordTitleDescriptionOpened,buyTierQuantity:e=>m(`buyTier`,e),buyTickspeedMultiplier:e=>m(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>m(`clockSpeed`),scaleUp:()=>m(`scaleUp`),overclock:()=>m(`overclock`),consumeXpForLastTierTickspeed:e=>m(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,N.jsxs)(K,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,N.jsx)(Ne,{"aria-label":`back to sprints`,onClick:r,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,N.jsx)(S,{game:b})]})},Qe=(e,t,n)=>{let[r,i]=(0,A.useState)({});return(0,A.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-jgJGM4L5.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},$e=({formatId:e,period:t,onOpened:n})=>((0,A.useEffect)(()=>{n(e,t)},[e,t]),null),et=({state:e,actions:c,afterSprints:f,onPick:g,onRunViewChange:_,onlineTimeMs:v})=>{let[ee,x]=(0,A.useState)(()=>Date.now()),S=v??ee,C=()=>v??Date.now(),[w,T]=(0,A.useState)(null),E=Qe(a(`10m`,S),a(`1h`,S),a(`10h`,S)),[O,k]=(0,A.useState)(null);(0,A.useEffect)(()=>{if(v!==void 0)return;let e=window.setInterval(()=>x(Date.now()),1e3);return()=>window.clearInterval(e)},[v!==void 0]);let oe=p(e,S),{streak:j,repair:P,run:ce}=oe,ge=r(e,S,oe),be=e=>`${e} Checkpoint${e===1?``:`s`} received`,I=te(e),R=I?m(e):[],z=e.daily.checkpoints??0,Oe=(n,r)=>{if(ie[n]===`monthlySpeed`)return e.daily.rewarded?.[`${r}|${n}`]===!0?`🎁 1 Checkpoint`:`🎁 +${ve(t)} Factory speed`;if(!I)return null;let a=e.daily.rewardTiers?.[`${r}|${n}`]??i(e,n);return`🎁 1 ${l[a-1]}`},V=w?e.daily.runs[w]:null,U=D.find(e=>e.id===w);(0,A.useLayoutEffect)(()=>{_?.(!!V)},[_,V]);let W=(0,A.useRef)(null),G=e=>{g?.(e),W.current=e,T(e)},[Ne,K]=(0,A.useState)(se),[q,J]=(0,A.useState)(null),Pe=e=>{let t=v===void 0?c.dailyStart(e):c.dailyStart(e,{period:a(e,C())});(v===void 0||t!==!1)&&G(e)},Fe=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??a(t.id,C());K(M(t.id,r)),k({format:t,period:r,def:n?.def}),g?.(t.id),W.current=t.id},Y=(t,n,r)=>{if(!n.wide){Fe(t);return}let i=e.daily.runs[t.id];K(M(t.id,i?.def.dateId??a(t.id,C()))),n.show(r)},X=(0,A.useRef)({}),Le=s(),Re=(0,A.useRef)(O);Re.current=O,(0,A.useEffect)(()=>{if(!Le)return;let e=Re.current?.format.id??W.current;W.current=null,e&&X.current[e]?.show(),k(null)},[Le]);let ze=(e,t)=>K(M(e,t)),Be=()=>O&&Z(O,{close:()=>k(null)}),Z=(t,{close:n,inPanel:r=!1})=>{let{format:i,period:o}=t,s=e.daily.runs[i.id],l=s?.def.dateId===o?s:null,u=o===a(i.id,S)&&!l?.pauseLocked,f=e.daily.results[o]?.[i.id];return(0,N.jsx)(Xe,{inPanel:r,autoPause:d(e,i.id),current:u,timePending:v!==void 0&&!b(i.id,S,o),def:l?.def??t.def??re(o,i.id),format:i,now:S,onAutoPause:e=>c.setTrialAutoPause(i.id,e),onClose:n,onRunAction:({kind:t,startedAt:r})=>{if(!l||l.startedAt!==r)return`This Sprint has already ended.`;if(t===`restart`&&!y(e,i.id,C()))return x(C()),`This period ended. You can finish the Sprint or forfeit it.`;if(t===`restart`){let e=v===void 0?c.dailyRestart(i.id):c.dailyRestart(i.id,o);if(v!==void 0&&e===!1)return`Waiting for the current period to be confirmed.`}else c.dailyForfeit(i.id),w===i.id&&T(null);return n(),null},onToggle:(e,t)=>c.dailyPlay(i.id,`automation`,{key:e,enabled:t}),onStart:e=>{let t=a(i.id,C());if(t!==o){x(C()),r||k({format:i,period:t});return}let s=v!==void 0||Object.keys(e).length?c.dailyStart(i.id,{period:o,automations:e}):c.dailyStart(i.id);(v===void 0||s!==!1)&&(G(i.id),n())},period:o,result:f,reward:Oe(i.id,o),rewarded:!!e.daily.rewarded?.[`${o}|${i.id}`],run:l},`${i.id}|${o}`)};return(0,N.jsxs)(`div`,{"aria-label":`sprints page`,children:[V?(0,N.jsx)(Ze,{actions:c,format:U,onBack:()=>T(null),onDetails:()=>Fe(U),run:V}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(F,{children:[(0,N.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${ce}/10 unbroken Dailies`,children:[`🔥 `,j,j>0?` (+${ve(j*ae)} speed)`:``]}),(z>0||P)&&(0,N.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${z} ${z===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,z,z>0?` (+${ve(z*.02)} speed)`:``]})]}),(0,N.jsx)(ue,{"aria-label":`Last 10 Daily Sprints`,children:ge.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=le[t],o=`${e}: ${i}${n>0?` · ${be(n)}`:``}`;return(0,N.jsxs)(de,{$tone:a,"aria-label":o,title:o,children:[(0,N.jsx)(fe,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,N.jsx)(pe,{"aria-hidden":`true`,children:`📍`})]},e)})}),P&&(0,N.jsx)(me,{"aria-label":`sprint checkpoints`,children:(0,N.jsxs)(he,{"aria-label":`repair ${P.dates.length} missed ${P.dates.length===1?`day`:`days`} for ${P.cost}`,title:z<P.cost?`Not enough Checkpoints`:void 0,disabled:z<P.cost,$pulse:z>=P.cost,onClick:()=>c.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,P.cost]})}),(0,N.jsx)(Se,{children:D.map(t=>{let r=e.daily.runs[t.id],i=a(t.id,S),s=e.daily.results[i]?.[t.id],c=!r&&!s&&Oe(t.id,i),l=r&&(r.pauseLocked||r.def.dateId!==i),d=u(r,t.id,S),f=d?`Resume`:`Continue`,p=r?Ye(r):0,m=!!(r||s),h=r?n(r.def):E[t.id]?.period===i?E[t.id]:null;return(0,N.jsx)(o,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(X.current[t.id]=e,(0,N.jsxs)(xe,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,N.jsxs)(Ce,{children:[(0,N.jsx)(we,{$formatId:t.id,children:t.cadenceLabel}),(0,N.jsxs)(L,{children:[`· `,ye[t.id]]}),(0,N.jsxs)(Te,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Ie(ne(t.id,S)/1e3)]})]}),(0,N.jsx)(Ee,{children:h?.title??`${t.cadenceLabel} Sprint`}),(0,N.jsx)(De,{children:h?.hook??t.style}),(0,N.jsxs)(ke,{children:[(r||s||c)&&(0,N.jsx)(B,{$won:s?.lastOutcome===`won`&&!r,children:r?(0,N.jsxs)(N.Fragment,{children:[l&&(0,N.jsxs)(L,{children:[`From `,r.def.dateId,` · `]}),(0,N.jsxs)(`strong`,{children:[d?`Paused · `:``,p,`% · `,Je(r),` left`]})]}):s?(0,N.jsx)(qe,{result:s}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`strong`,{children:`Not started`}),(0,N.jsx)(`br`,{}),(0,N.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,style:{overflowWrap:`anywhere`},children:c})]})}),!r&&!s&&!c&&(0,N.jsx)(B,{children:`Not started`}),(0,N.jsxs)(Ae,{children:[m?(0,N.jsx)(je,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>Y(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,N.jsx)(H,{$pulse:Ne[t.id]!==i,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>Y(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!r&&s&&(0,N.jsx)(H,{"aria-label":`reattempt sprint ${t.id}`,disabled:v!==void 0&&!b(t.id,S,i),onClick:()=>t.cadence===`monthly`?J(t):Pe(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),r&&(0,N.jsxs)(H,{"aria-label":`${f.toLowerCase()} sprint ${t.id}`,onClick:()=>G(t.id),type:`button`,variant:`primary`,children:[`▶ `,f]})]})]}),r&&(0,N.jsx)(Me,{$formatId:t.id,$percent:p,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":p,role:`progressbar`,children:(0,N.jsx)(`span`,{})}),e.wide&&e.render((0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)($e,{formatId:t.id,onOpened:ze,period:r?.def.dateId??i}),Z({format:t,period:r?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),R.length>0&&(0,N.jsxs)(_e,{"aria-label":`pending Sprint rewards`,children:[(0,N.jsx)(`strong`,{children:`Rewards pending`}),(0,N.jsx)(`span`,{children:`Stored or used automatically when there’s room.`})]}),f]}),Be(),(0,N.jsx)(h,{confirmLabel:`Replay`,onCancel:()=>J(null),onConfirm:()=>{Pe(q.id),J(null)},open:!!q,title:q?`Replay ${q.cadenceLabel} Sprint?`:``,children:q&&`Starts a new run lasting ${q.label}.`})]})},tt=E.aside`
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
`,nt=(0,N.jsxs)(tt,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,N.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),rt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,A.useState)(!1),[i,a]=(0,A.useState)(null),o=i??D.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,N.jsx)(c,{defaultId:o,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,N.jsxs)(k,{children:[(0,N.jsx)(_,{title:`Sprints`}),(0,N.jsx)(et,{actions:e.actions,state:e.state,onlineTimeMs:e.onlineTimeMs,afterSprints:nt,onPick:a,onRunViewChange:r})]})})};export{rt as default};