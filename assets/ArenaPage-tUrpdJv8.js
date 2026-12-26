import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{At as t,Bi as n,Ct as r,Dt as i,Et as a,G as o,H as s,Hi as c,Mt as l,Or as u,Ot as d,Si as f,St as p,Tt as m,U as h,W as g,X as _,_a as v,_i as y,_t as b,bt as x,c as S,gt as C,ii as w,jt as ee,kt as te,na as T,pa as E,q as ne,s as D,vt as re,wt as ie,xt as ae,yt as oe}from"./index-IxVL_Eg1.js";import{n as O}from"./ChallengesPage-oFleq4pF.js";import{t as se}from"./Switch-CwL8mf3P.js";var k=e(v(),1),A=`tens_sprints_opened`,ce=()=>{try{let e=JSON.parse(localStorage.getItem(A)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},j=(e,t)=>{let n={...ce(),[e]:t};try{localStorage.setItem(A,JSON.stringify(n))}catch{}return n},M=f(),N=E.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,le=E.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,P=E.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,ue={won:[`🔥`,`Won`,`good`],repaired:[`✚`,`Repaired`,`info`],pending:[`◐`,`In progress`,`accent`],repairable:[`×`,`Missed, repair available`,`warn`],missed:[`×`,`Missed, cannot be repaired`,`textMuted`],empty:[`·`,`No streak yet`,`textMuted`]},de=E.ol`
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: clamp(0.15rem, 1vw, 0.35rem);
  width: min(100%, 19rem);
  list-style: none;
  margin: 0.25rem auto 0.65rem;
  padding: 0;
`,fe=E.li`
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color[e.$tone]};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  background: color-mix(in srgb, ${e=>e.theme.color[e.$tone]} 11%, transparent);
`,pe=E.span`
  line-height: 1;
  font-size: ${e=>e.$small?`0.72em`:`1em`};
  text-decoration: ${e=>e.$repairable?`underline dotted`:`none`};
  text-underline-offset: 0.14em;
`,me=E.span`
  position: absolute;
  top: -0.4rem;
  right: -0.2rem;
  z-index: 1;
  font-size: 0.6rem;
  line-height: 1;
`,he=E.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -0.2rem 0 0.65rem;
`,ge=E(y)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
`,_e=E.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,ve=E(le).attrs({as:`div`})`
  display: grid;
  gap: 0.25rem;
  justify-items: start;
  margin: 0.6rem 0 0;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.25;
  overflow-wrap: anywhere;
`,ye=e=>`${Math.round(e*100)}%`,be={"10m":`10 min`,"1h":`1 h`,"10h":`10 h`},xe={"10m":`good`,"1h":`info`,"10h":`violet`},F=(e,t)=>e.color[xe[t]]??e.color.accent,Se=E(h)`
  border-left: 3px solid ${e=>F(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,Ce=E.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,we=E.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,Te=E.span`
  color: ${e=>F(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,I=E.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ee=E(I)`
  margin-inline-start: auto;
  white-space: nowrap;
`,L=E.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,De=E(L).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-weight: 700;
`,Oe=E(I).attrs({as:`p`})`
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.4;
  margin: 0;
`,R=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,ke=E.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,Ae=E.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,z=E.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,B=E.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,je=E(B)`
  margin-inline-start: auto;
`,V=E(y)`
  min-height: 2.75rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,Me=E(y)`
  min-height: 2.75rem;
  padding: 0 0.75em;
`,H=E(y)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 2.75rem;
  min-width: 2.75rem;
  padding: 0 0.7em;
`,Ne=E.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>F(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,U=E.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,W=E.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,Pe=E(y)`
  align-self: start;
  min-height: 2.75rem;
  padding-inline: ${e=>e.theme.space.sm};
`,G=E.div`
  display: flex;
  flex-direction: column;
`,K=E.section`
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
`,q=E.h2`
  color: ${e=>F(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  margin: 0;
  outline: none;
`,Fe=E.div`
  display: grid;
  gap: 0.15rem;
  margin-block: ${e=>e.theme.space.sm};
`,Ie=E.div`
  display: flex;
  justify-content: flex-end;
  margin-top: ${e=>e.theme.space.md};
`,J=E(y)`
  min-width: 2.75rem;
  min-height: 2.75rem;
  padding: 0;
`,Y=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},Le=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:Y(e)},Re=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],ze=E.div`
  display: grid;
  grid-template-columns: repeat(${e=>e.$global?2:5}, minmax(0, 1fr));
  gap: 0.3rem;
  margin-top: 0.65rem;

  > span:first-child {
    grid-column: 1 / -1;
  }
`,Be=E.button`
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
`,Ve=({def:e,isOn:t,onToggle:n})=>{let r=new Set(e.automations??[]);return Re.map(e=>{let i=C.filter(t=>t.group===e.id);return(0,M.jsxs)(ze,{$global:e.id===`global`,"aria-label":`${e.title} switches`,role:`group`,children:[(0,M.jsx)(U,{as:`span`,children:e.title}),i.map(i=>{let a=r.has(i.key),o=a&&t(i.key),s=`${e.title} ${i.label}`,c=a?o?`on`:`paused`:`unavailable in this Sprint`,l=a?o?`Automatic · Enabled`:`Manual · Paused`:`Manual · Locked`;return(0,M.jsxs)(Be,{"aria-label":`${s}: ${c}`,"aria-pressed":a?o:void 0,"aria-description":l,disabled:!a,onClick:a?()=>n(i.key,!o):void 0,title:`${s} · ${l}`,type:`button`,$on:o,children:[i.label,!a&&(0,M.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 12 12`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.3`,children:[(0,M.jsx)(`rect`,{x:`2.5`,y:`5`,width:`7`,height:`5.5`,rx:`1`}),(0,M.jsx)(`path`,{d:`M4 5V3a2 2 0 1 1 4 0v2`})]})]},i.key)})]},e.id)})},X=({def:e,isOn:t,onToggle:n,formatId:r})=>{let i=He(e);return(0,M.jsxs)(M.Fragment,{children:[i.length>0&&(0,M.jsxs)(Z,{"aria-label":`sprint ${r} conditions`,children:[(0,M.jsx)(Q,{children:`Conditions`}),(0,M.jsx)(R,{children:i.map(e=>(0,M.jsx)(ke,{$tone:e.tone,children:e.text},e.text))})]}),(0,M.jsx)(Ve,{def:e,isOn:t,onToggle:n})]})},He=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${w(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Ue={won:`✓ Won`,expired:`Expired`},We=E.dialog`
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
`,Ge=E.div`
  background: ${e=>e.theme.color.surfaceRaised};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} 0;
`,Ke=E.h2`
  color: ${e=>F(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,Z=E.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,Q=E(N).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,qe=E(Z)`
  background: ${e=>e.theme.color.surfaceRaised};
  bottom: -1px;
  padding-bottom: 0.2rem;
  position: sticky;
  z-index: 1;
`,Je=({result:e})=>(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`strong`,{children:Ue[e.lastOutcome]??Ue.expired}),e.bestSeconds!=null&&` · best ${Y(e.bestSeconds)}`]}),$=e=>Y(e.def.limitSeconds-e.simSeconds),Ye=e=>Math.round(i(e)*100),Xe=({format:e,def:n,period:i,current:a,reward:o,rewarded:s,now:c,result:l,run:u,autoPause:f,timePending:p=!1,inPanel:m=!1,onAutoPause:h,onClose:g,onStart:_,onRunAction:v,onToggle:y})=>{let b=(0,k.useRef)(null),x=(0,k.useRef)(null),S=(0,k.useRef)(null),C=(0,k.useRef)(null),[w,T]=(0,k.useState)(null),[E,ne]=(0,k.useState)(``),[D,re]=(0,k.useState)({}),ie=!u&&a?d(i,e.id):{},ae=e=>u?t(u.game,e):D[e]??ie[e]??!1,oe=(e,t)=>{u?y(e,t):re(n=>({...n,[e]:t}))},O=!!(w&&u?.startedAt===w.startedAt),A=w?.kind===`restart`,ce=ee(u,e.id,c),j=A?`Restart`:`Forfeit`;(0,k.useLayoutEffect)(()=>{if(m)return;let e=b.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),x.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[m]),(0,k.useLayoutEffect)(()=>{O&&S.current?.focus()},[O]),(0,k.useLayoutEffect)(()=>{E&&C.current?.focus()},[E]);let N=()=>{O?(T(null),x.current.focus()):g()},le=()=>{let e=v(w);if(T(null),e)ne(e);else if(m){x.current?.focus();let e=P.current?.closest(`aside`);setTimeout(()=>{e?.isConnected&&!e.contains(document.activeElement)&&e.querySelector(`h2[tabindex="-1"]`)?.focus()},0)}},P=(0,k.useRef)(null);(0,k.useEffect)(()=>{let e=P.current;if(!m||!O||!e)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||(e.preventDefault(),T(null),x.current?.focus())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[m,O]);let ue=m?{ref:P}:{"aria-label":`${e.cadenceLabel} Sprint`,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),N()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&N()},ref:b,role:`dialog`};return(0,M.jsxs)(m?Ge:We,{...ue,children:[(0,M.jsxs)(W,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsx)(Ke,{$formatId:e.id,ref:x,tabIndex:-1,children:te(n).title}),(0,M.jsxs)(I,{children:[e.cadenceLabel,` Sprint · `,e.label,!a&&` · from ${i}`]})]}),!m&&(0,M.jsx)(J,{"aria-label":`Close Sprint details`,onClick:g,type:`button`,variant:`ghost`,children:`×`})]}),(0,M.jsxs)(Z,{children:[(0,M.jsx)(Q,{children:`Objective`}),(0,M.jsx)(L,{children:n.objective.label})]}),(a||u)&&(0,M.jsx)(X,{def:n,formatId:e.id,isOn:ae,onToggle:oe}),(o||a&&u)&&(0,M.jsxs)(Z,{children:[o&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(Q,{children:`Reward`}),(0,M.jsxs)(`div`,{children:[s?`✓ `:``,o]})]}),a&&u&&(0,M.jsxs)(I,{children:[`Resets in `,Le(r(e.id,c)/1e3)]})]}),(0,M.jsx)(Z,{children:(0,M.jsxs)(_e,{title:`Pause when you leave this Sprint. After reset, it keeps running.`,children:[(0,M.jsx)(Q,{children:`Auto-pause`}),(0,M.jsx)(se,{$on:f,"aria-label":`Auto-pause sprint ${e.id}`,"aria-pressed":f,onClick:()=>h(!f)})]})}),u?(0,M.jsxs)(Z,{children:[(0,M.jsx)(Q,{children:`This run`}),(0,M.jsx)(z,{children:(0,M.jsxs)(`strong`,{children:[ce?`Paused · `:``,Ye(u),`% · `,$(u),` left`]})}),!a&&(0,M.jsx)(I,{children:`This Sprint keeps running after reset. Finish or forfeit it to start the new Sprint.`}),E&&(0,M.jsx)(U,{ref:C,role:`status`,tabIndex:-1,children:E}),O?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`strong`,{children:[j,` this Sprint?`]}),(0,M.jsxs)(I,{children:[`This run’s progress is lost`,A?` and a fresh run starts.`:`.`]}),(0,M.jsxs)(B,{children:[(0,M.jsx)(V,{ref:S,onClick:N,type:`button`,variant:`neutral`,children:`Cancel`}),(0,M.jsx)(V,{onClick:le,type:`button`,variant:A?`prestige`:`danger`,children:j})]})]}):(0,M.jsxs)(B,{children:[a&&(0,M.jsx)(H,{"aria-label":`restart sprint ${e.id}`,disabled:p,onClick:()=>T({kind:`restart`,startedAt:u.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,M.jsx)(H,{"aria-label":`forfeit sprint ${e.id}`,onClick:()=>T({kind:`forfeit`,startedAt:u.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,M.jsxs)(M.Fragment,{children:[l&&(0,M.jsxs)(Z,{children:[(0,M.jsx)(Q,{children:`Result`}),(0,M.jsx)(z,{$won:l.lastOutcome===`won`,children:(0,M.jsx)(Je,{result:l})})]}),a&&(0,M.jsxs)(qe,{children:[(0,M.jsxs)(Ae,{children:[(0,M.jsxs)(I,{children:[`Resets in `,Le(r(e.id,c)/1e3)]}),(0,M.jsx)(V,{"aria-label":`${l?`replay`:`start`} sprint ${e.id}`,disabled:p,onClick:()=>_(D),type:`button`,variant:`prestige`,children:l?`↻ Replay`:`Start`})]}),(0,M.jsx)(I,{children:p?`Waiting for the new period.`:(0,M.jsxs)(M.Fragment,{children:[`Your timer starts when you tap `,l?`Replay`:`Start`,`.`]})})]})]})]})},Ze=({format:e,run:n,actions:r,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=r,[s,c]=(0,k.useState)(!1),l=(0,k.useId)(),u=(0,k.useId)(),d=(0,k.useRef)(null),f=(0,k.useRef)(null),p=(0,k.useRef)(null),m=()=>{d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1)};(0,k.useLayoutEffect)(()=>{s&&f.current?.focus({preventScroll:!0})},[s]),(0,k.useEffect)(()=>{if(!s)return;let e=e=>{d.current?.contains(e.target)||p.current?.contains(e.target)||(d.current?.contains(document.activeElement)&&p.current?.focus({preventScroll:!0}),c(!1))},t=e=>{e.key===`Escape`&&(d.current?.contains(e.target)||p.current?.contains(e.target))&&(e.preventDefault(),e.stopPropagation(),p.current?.focus({preventScroll:!0}),c(!1))};return document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e),document.addEventListener(`keydown`,t,!0),()=>{document.removeEventListener(`pointerdown`,e,!0),document.removeEventListener(`focusin`,e),document.removeEventListener(`keydown`,t,!0)}},[s]),(0,k.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let h=(t,n)=>r.dailyPlay(e.id,t,n),g=Ye(n),_=n.def.objective??{label:``,target:0},v=n.metrics?.[_.key]??0,y=$(n),b=s?(0,M.jsxs)(K,{"aria-labelledby":u,"data-no-view-swipe":!0,id:l,ref:d,role:`dialog`,children:[(0,M.jsxs)(W,{children:[(0,M.jsxs)(`div`,{children:[(0,M.jsxs)(q,{$formatId:e.id,id:u,ref:f,tabIndex:-1,children:[e.cadenceLabel,` Sprint controls`]}),(0,M.jsx)(I,{children:e.label})]}),(0,M.jsx)(J,{"aria-label":`Close Sprint controls`,onClick:m,type:`button`,variant:`ghost`,children:`×`})]}),(0,M.jsxs)(Fe,{children:[(0,M.jsx)(L,{children:_.label}),(0,M.jsxs)(I,{children:[`Now `,w(v),` · `,y,` left`]})]}),(0,M.jsx)(X,{def:n.def,formatId:e.id,isOn:e=>t(n.game,e),onToggle:(e,t)=>h(`automation`,{key:e,enabled:t})}),(0,M.jsx)(Ie,{children:(0,M.jsx)(Me,{"aria-label":`sprint ${e.id} details`,onClick:()=>{p.current?.focus({preventScroll:!0}),c(!1),a()},type:`button`,variant:`plain`,children:`Details`})})]}):null,x={state:n.game,goal:{percent:g,label:`${g}% · ${_.label}`,timeLeft:y,ariaLabel:`progress toward the sprint objective: ${_.label}`,panel:b,panelId:s?l:void 0,open:s,onToggle:()=>s?m():c(!0),triggerRef:p},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{recordTitleDescriptionOpened:r.recordTitleDescriptionOpened,buyTierQuantity:e=>h(`buyTier`,e),buyTickspeedMultiplier:e=>h(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>h(`clockSpeed`),scaleUp:()=>h(`scaleUp`),overclock:()=>h(`overclock`),consumeXpForLastTierTickspeed:e=>h(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,M.jsxs)(G,{"aria-label":`sprint run ${e.id}`,"data-guide-blocker":!0,children:[(0,M.jsx)(Pe,{"aria-label":`back to sprints`,onClick:i,type:`button`,variant:`ghost`,children:`‹ Back`}),(0,M.jsx)(S,{game:x})]})},Qe=(e,t,n)=>{let[r,i]=(0,k.useState)({});return(0,k.useEffect)(()=>{if(typeof Worker>`u`)return;let r;try{r=new Worker(new URL(`/tens/assets/dailyChallenges-jgJGM4L5.js`,``+import.meta.url),{type:`module`})}catch{return}let a=3;return r.onmessage=({data:[e,t,n]})=>{i(r=>({...r,[t]:{period:e,...n}})),--a===0&&r.terminate()},r.onerror=()=>r.terminate(),r.postMessage([{id:`10m`,period:e},{id:`1h`,period:t},{id:`10h`,period:n}]),()=>r.terminate()},[e,t,n]),r},$e=({formatId:e,period:t,onOpened:n})=>((0,k.useEffect)(()=>{n(e,t)},[e,t]),null),et=({state:e,actions:t,afterSprints:i,onPick:o,onRunViewChange:d,onlineTimeMs:f})=>{let[h,_]=(0,k.useState)(()=>Date.now()),v=f??h,y=()=>f??Date.now(),[S,C]=(0,k.useState)(null),w=Qe(m(`10m`,v),m(`1h`,v),m(`10h`,v)),[E,O]=(0,k.useState)(null);(0,k.useEffect)(()=>{if(f!==void 0)return;let e=window.setInterval(()=>_(Date.now()),1e3);return()=>window.clearInterval(e)},[f!==void 0]);let se=ae(e,v),{streak:A,repair:N,run:le}=se,_e=p(e,v,se),xe=e=>`${e} Checkpoint${e===1?``:`s`} received`,F=u(e),L=F?ie(e):[],R=e.daily.checkpoints??0,ke=(t,r)=>{if(re[t]===`monthlySpeed`)return e.daily.rewarded?.[`${r}|${t}`]===!0?`🎁 1 Checkpoint`:`🎁 +${ye(T)} Factory speed`;if(!F)return null;let i=e.daily.rewardTiers?.[`${r}|${t}`]??a(e,t);return`🎁 1 ${n[i-1]}`},B=S?e.daily.runs[S]:null,H=b.find(e=>e.id===S);(0,k.useLayoutEffect)(()=>{d?.(!!B)},[d,B]);let U=(0,k.useRef)(null),W=e=>{o?.(e),U.current=e,C(e)},[Pe,G]=(0,k.useState)(ce),[K,q]=(0,k.useState)(null),Fe=e=>{let n=f===void 0?t.dailyStart(e):t.dailyStart(e,{period:m(e,y())});(f===void 0||n!==!1)&&W(e)},Ie=t=>{let n=e.daily.runs[t.id],r=n?.def.dateId??m(t.id,y());G(j(t.id,r)),O({format:t,period:r,def:n?.def}),o?.(t.id),U.current=t.id},J=(t,n,r)=>{if(!n.wide){Ie(t);return}let i=e.daily.runs[t.id];G(j(t.id,i?.def.dateId??m(t.id,y()))),n.show(r)},Y=(0,k.useRef)({}),Re=ne(),ze=(0,k.useRef)(E);ze.current=E,(0,k.useEffect)(()=>{if(!Re)return;let e=ze.current?.format.id??U.current;U.current=null,e&&Y.current[e]?.show(),O(null)},[Re]);let Be=(e,t)=>G(j(e,t)),Ve=()=>E&&X(E,{close:()=>O(null)}),X=(n,{close:r,inPanel:i=!1})=>{let{format:a,period:o}=n,s=e.daily.runs[a.id],c=s?.def.dateId===o?s:null,u=o===m(a.id,v)&&!c?.pauseLocked,d=e.daily.results[o]?.[a.id];return(0,M.jsx)(Xe,{inPanel:i,autoPause:l(e,a.id),current:u,timePending:f!==void 0&&!D(a.id,v,o),def:c?.def??n.def??x(o,a.id),format:a,now:v,onAutoPause:e=>t.setTrialAutoPause(a.id,e),onClose:r,onRunAction:({kind:n,startedAt:i})=>{if(!c||c.startedAt!==i)return`This Sprint has already ended.`;if(n===`restart`&&!oe(e,a.id,y()))return _(y()),`This period ended. You can finish the Sprint or forfeit it.`;if(n===`restart`){let e=f===void 0?t.dailyRestart(a.id):t.dailyRestart(a.id,o);if(f!==void 0&&e===!1)return`Waiting for the current period to be confirmed.`}else t.dailyForfeit(a.id),S===a.id&&C(null);return r(),null},onToggle:(e,n)=>t.dailyPlay(a.id,`automation`,{key:e,enabled:n}),onStart:e=>{let n=m(a.id,y());if(n!==o){_(y()),i||O({format:a,period:n});return}let s=f!==void 0||Object.keys(e).length?t.dailyStart(a.id,{period:o,automations:e}):t.dailyStart(a.id);(f===void 0||s!==!1)&&(W(a.id),r())},period:o,result:d,reward:ke(a.id,o),rewarded:!!e.daily.rewarded?.[`${o}|${a.id}`],run:c},`${a.id}|${o}`)};return(0,M.jsxs)(`div`,{"aria-label":`sprints page`,children:[B?(0,M.jsx)(Ze,{actions:t,format:H,onBack:()=>C(null),onDetails:()=>Ie(H),run:B}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(P,{children:[(0,M.jsxs)(`span`,{"aria-label":`sprint streak`,title:`Next Checkpoint: ${le}/10 unbroken Dailies`,children:[`🔥 `,A,A>0?` (+${ye(A*c)} speed)`:``]}),(R>0||N)&&(0,M.jsxs)(`span`,{"aria-label":`sprint checkpoint bonus`,title:`${R} ${R===1?`Checkpoint`:`Checkpoints`}`,children:[`📍 `,R,R>0?` (+${ye(R*.02)} speed)`:``]})]}),(0,M.jsx)(de,{"aria-label":`Last 10 Daily Sprints`,children:_e.map(({date:e,status:t,checkpoints:n})=>{let[r,i,a]=ue[t],o=`${e}: ${i}${n>0?` · ${xe(n)}`:``}`;return(0,M.jsxs)(fe,{$tone:a,"aria-label":o,title:o,children:[(0,M.jsx)(pe,{"aria-hidden":`true`,$small:t===`won`,$repairable:t===`repairable`,children:r}),n>0&&(0,M.jsx)(me,{"aria-hidden":`true`,children:`📍`})]},e)})}),N&&(0,M.jsx)(he,{"aria-label":`sprint checkpoints`,children:(0,M.jsxs)(ge,{"aria-label":`repair ${N.dates.length} missed ${N.dates.length===1?`day`:`days`} for ${N.cost}`,title:R<N.cost?`Not enough Checkpoints`:void 0,disabled:R<N.cost,$pulse:R>=N.cost,onClick:()=>t.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair · 📍 `,N.cost]})}),(0,M.jsx)(Ce,{children:b.map(t=>{let n=e.daily.runs[t.id],i=m(t.id,v),a=e.daily.results[i]?.[t.id],o=!n&&!a&&ke(t.id,i),s=n&&(n.pauseLocked||n.def.dateId!==i),c=ee(n,t.id,v),l=c?`Resume`:`Continue`,u=n?Ye(n):0,d=!!(n||a),p=n?te(n.def):w[t.id]?.period===i?w[t.id]:null;return(0,M.jsx)(g,{id:t.id,title:`${t.cadenceLabel} Sprint`,children:e=>(Y.current[t.id]=e,(0,M.jsxs)(Se,{$formatId:t.id,"aria-label":`sprint ${t.id}`,children:[(0,M.jsxs)(we,{children:[(0,M.jsx)(Te,{$formatId:t.id,children:t.cadenceLabel}),(0,M.jsxs)(I,{children:[`· `,be[t.id]]}),(0,M.jsxs)(Ee,{"aria-label":`sprint ${t.id} reset`,children:[`Resets in `,Le(r(t.id,v)/1e3)]})]}),(0,M.jsx)(De,{children:p?.title??`${t.cadenceLabel} Sprint`}),(0,M.jsx)(Oe,{children:p?.hook??t.style}),(0,M.jsxs)(Ae,{children:[(n||a||o)&&(0,M.jsx)(z,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,M.jsxs)(M.Fragment,{children:[s&&(0,M.jsxs)(I,{children:[`From `,n.def.dateId,` · `]}),(0,M.jsxs)(`strong`,{children:[c?`Paused · `:``,u,`% · `,$(n),` left`]})]}):a?(0,M.jsx)(Je,{result:a}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`strong`,{children:`Not started`}),(0,M.jsx)(`br`,{}),(0,M.jsx)(`span`,{"aria-label":`sprint ${t.id} reward`,style:{overflowWrap:`anywhere`},children:o})]})}),!n&&!a&&!o&&(0,M.jsx)(z,{children:`Not started`}),(0,M.jsxs)(je,{children:[d?(0,M.jsx)(Me,{"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`sprint ${t.id} details`,onClick:n=>J(t,e,n),type:`button`,variant:`plain`,children:`Details`}):(0,M.jsx)(V,{$pulse:Pe[t.id]!==i,"aria-controls":e.controls,"aria-expanded":e.wide?e.open:void 0,"aria-label":`open sprint ${t.id}`,onClick:n=>J(t,e,n),type:`button`,variant:`prestige`,children:`Open`}),!n&&a&&(0,M.jsx)(V,{"aria-label":`reattempt sprint ${t.id}`,disabled:f!==void 0&&!D(t.id,v,i),onClick:()=>t.cadence===`monthly`?q(t):Fe(t.id),type:`button`,variant:`primary`,children:`↻ Replay`}),n&&(0,M.jsxs)(V,{"aria-label":`${l.toLowerCase()} sprint ${t.id}`,onClick:()=>W(t.id),type:`button`,variant:`primary`,children:[`▶ `,l]})]})]}),n&&(0,M.jsx)(Ne,{$formatId:t.id,$percent:u,"aria-label":`sprint ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":u,role:`progressbar`,children:(0,M.jsx)(`span`,{})}),e.wide&&e.render((0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)($e,{formatId:t.id,onOpened:Be,period:n?.def.dateId??i}),X({format:t,period:n?.def.dateId??i},{close:()=>{},inPanel:!0})]}))]}))},t.id)})}),L.length>0&&(0,M.jsxs)(ve,{"aria-label":`pending Sprint rewards`,children:[(0,M.jsx)(`strong`,{children:`Rewards pending`}),(0,M.jsx)(`span`,{children:`Stored or used automatically when there’s room.`})]}),i]}),Ve(),(0,M.jsx)(s,{confirmLabel:`Replay`,onCancel:()=>q(null),onConfirm:()=>{Fe(K.id),q(null)},open:!!K,title:K?`Replay ${K.cadenceLabel} Sprint?`:``,children:K&&`Starts a new run lasting ${K.label}.`})]})},tt=E.aside`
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
`,nt=(0,M.jsxs)(tt,{"aria-label":`Planned multiplayer`,children:[`Web play is free and single-player. Native multiplayer rankings are planned.`,` `,`Your web progress stays in this browser and won’t carry over to the app.`,` `,(0,M.jsx)(`a`,{href:`https://tens.mohanpednekar.com/ios/`,target:`_blank`,rel:`noreferrer`,children:`iOS beta`}),` (no multiplayer in the current beta) · `,(0,M.jsx)(`a`,{href:`https://tens.mohanpednekar.com/android/`,target:`_blank`,rel:`noreferrer`,children:`Android planned`}),`.`]}),rt=({game:e,tabletSinglePage:t=!1})=>{let[n,r]=(0,k.useState)(!1),[i,a]=(0,k.useState)(null),s=i??b.find(t=>e.state.daily.runs[t.id])?.id??null;return(0,M.jsx)(o,{defaultId:s,enabled:t&&!n,label:`Sprint details`,placeholder:`Pick a Sprint to see its details.`,children:(0,M.jsxs)(O,{children:[(0,M.jsx)(_,{title:`Sprints`}),(0,M.jsx)(et,{actions:e.actions,state:e.state,onlineTimeMs:e.onlineTimeMs,afterSprints:nt,onPick:a,onRunViewChange:r})]})})};export{rt as default};