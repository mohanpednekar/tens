import{$s as e,Bi as t,Ks as n,Li as r,Qs as i,Xs as a,a as o,dn as s,is as c,nc as l,ot as u,ps as d,r as f,t as p,tc as m}from"./StatCard-dhlM9vXP.js";import{a as h,b as g,c as _,d as v,f as y,g as b,h as x,i as S,l as C,n as w,p as T,r as E,t as D,u as O,v as k,y as A}from"./Switch-CEMpQB9J.js";import{r as j,t as M}from"./react-DvXU6kJ2.js";import{c as N,o as ee,s as te}from"./index-xMlQq9Pn.js";var P=j(M(),1),F=i(),I=l.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ne=l.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,re=l.div`
  align-items: center;
  display: flex;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,L=l(ne).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,ie={"10m":`good`,"1h":`info`,"10h":`violet`},R=(e,t)=>e.color[ie[t]]??e.color.accent,ae=l(p)`
  border-left: 3px solid ${e=>R(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,oe=l.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,se=l.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,ce=l.span`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,z=l.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,le=l(z)`
  margin-inline-start: auto;
  white-space: nowrap;
`,ue=l.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,de=l.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,fe=l.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,pe=l(z)`
  display: block;
  margin-top: 0.35rem;
`,me=l.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
`,B=l.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin-top: ${e=>e.theme.space.xs};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color[e.$won?`good`:`text`]};
  }
`,V=l.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
`,he=l(V)`
  margin-inline-start: auto;
`,H=l(n)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,ge=l(n)`
  min-height: 2.25rem;
  padding: 0 0.75em;
`,U=l(n)`
  font-size: ${e=>e.theme.type.scale.xs.size};
  min-height: 1.75rem;
  padding: 0 0.7em;
`,_e=l.div`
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
`,W=l.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,ve=l.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 0.4rem;
  margin-top: 0.3rem;
  overflow: hidden;

  > span {
    background: ${e=>e.theme.color.good};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,G=l.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,K=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},q=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:K(e)},J=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],ye=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=J.map(e=>({group:e,missing:w.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},be=l.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,xe=l.button`
  background: ${e=>e.$on?e.theme.color.good:`transparent`};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.$on?e.theme.color.surface:e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  min-height: 1.75rem;
  padding: 0.1rem 0.6rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Se=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return J.map(r=>{let i=w.filter(e=>e.group===r.id&&n.has(e.key));return i.length===0?null:(0,F.jsxs)(be,{"aria-label":`${r.title} switches`,role:`group`,children:[(0,F.jsx)(W,{as:`span`,children:r.title}),i.map(n=>{let i=k(e.game,n.key),a=`${r.title} ${n.label}`;return(0,F.jsx)(xe,{"aria-label":`${a}: ${i?`on`:`paused`}`,"aria-pressed":i,onClick:()=>t(n.key,!i),title:`${a} is ${i?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:i,children:n.label},n.key)})]},r.id)})},Ce=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${u(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Y={won:`✓ Won`,expired:`Expired`},we=l.dialog`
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
`,Te=l.h2`
  color: ${e=>R(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
  outline: none;
`,X=l.section`
  border-top: 1px solid ${e=>e.theme.color.border};
  display: grid;
  gap: ${e=>e.theme.space.xs};
  margin-top: ${e=>e.theme.space.md};
  padding-top: ${e=>e.theme.space.md};
`,Z=l(I).attrs({as:`h3`})`
  font-size: ${e=>e.theme.type.scale.xs.size};
`,Ee=l(H)`
  margin-top: ${e=>e.theme.space.md};
  width: 100%;
`,De=({result:e})=>(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`strong`,{children:Y[e.lastOutcome]??Y.expired}),e.bestSeconds!=null&&` · best ${K(e.bestSeconds)}`]}),Q=e=>K(e.def.limitSeconds-e.simSeconds),$=e=>Math.round(b(e)*100),Oe=({format:e,def:t,period:r,current:i,reward:a,rewarded:o,now:s,result:c,run:l,autoPause:u,onAutoPause:d,onClose:f,onStart:p,onRunAction:m})=>{let h=(0,P.useRef)(null),g=(0,P.useRef)(null),_=(0,P.useRef)(null),y=(0,P.useRef)(null),b=(0,P.useId)(),[x,S]=(0,P.useState)(null),[C,w]=(0,P.useState)(``),T=Ce(t),E=ye(t),O=!!(x&&l?.startedAt===x.startedAt),k=x?.kind===`restart`,j=A(l,e.id,s),M=k?`Restart`:`Forfeit`;(0,P.useLayoutEffect)(()=>{let e=h.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),g.current.focus(),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,P.useLayoutEffect)(()=>{O&&_.current?.focus()},[O]),(0,P.useLayoutEffect)(()=>{C&&y.current?.focus()},[C]);let N=()=>{O?(S(null),g.current.focus()):f()};return(0,F.jsxs)(we,{"aria-labelledby":b,"aria-modal":`true`,"data-guide-blocker":!0,onCancel:e=>{e.preventDefault(),e.stopPropagation(),N()},onClick:e=>{if(e.target!==e.currentTarget)return;let t=e.currentTarget.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&N()},ref:h,role:`dialog`,children:[(0,F.jsxs)(G,{children:[(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(Te,{$formatId:e.id,id:b,ref:g,tabIndex:-1,children:[e.cadenceLabel,` Trial`]}),(0,F.jsxs)(z,{children:[e.label,!i&&` · from ${r}`]})]}),(0,F.jsx)(n,{"aria-label":`Close Trial details`,onClick:f,type:`button`,variant:`ghost`,children:`Close`})]}),(0,F.jsxs)(X,{children:[(0,F.jsx)(Z,{children:`Objective`}),(0,F.jsx)(ue,{children:t.objective.label})]}),(T.length>0||E)&&(0,F.jsxs)(X,{"aria-label":`trial ${e.id} conditions`,children:[(0,F.jsx)(Z,{children:`Conditions`}),T.length>0&&(0,F.jsx)(de,{children:T.map(e=>(0,F.jsx)(fe,{$tone:e.tone,children:e.text},e.text))}),E&&(0,F.jsx)(pe,{children:E})]}),(a||i)&&(0,F.jsxs)(X,{children:[a&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Z,{children:`Reward`}),(0,F.jsxs)(`div`,{children:[o?`✓ `:``,a]})]}),i&&(0,F.jsxs)(z,{children:[`Resets in `,q(v(e.id,s)/1e3)]})]}),(0,F.jsx)(X,{children:(0,F.jsxs)(re,{title:`Pause when you leave this Trial. After reset, it keeps running.`,children:[(0,F.jsx)(Z,{children:`Auto-pause`}),(0,F.jsx)(D,{$on:u,"aria-label":`Auto-pause trial ${e.id}`,"aria-pressed":u,onClick:()=>d(!u)})]})}),l?(0,F.jsxs)(X,{children:[(0,F.jsx)(Z,{children:`This run`}),(0,F.jsx)(B,{children:(0,F.jsxs)(`strong`,{children:[j?`Paused · `:``,$(l),`% · `,Q(l),` left`]})}),!i&&(0,F.jsx)(z,{children:`This Trial keeps running after reset. Finish or forfeit it to start the new Trial.`}),C&&(0,F.jsx)(W,{ref:y,role:`status`,tabIndex:-1,children:C}),O?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`strong`,{children:[M,` this Trial?`]}),(0,F.jsxs)(z,{children:[`This run’s progress is lost`,k?` and a fresh run starts.`:`.`]}),(0,F.jsxs)(V,{children:[(0,F.jsx)(H,{ref:_,onClick:N,type:`button`,variant:`neutral`,children:`Cancel`}),(0,F.jsx)(H,{onClick:()=>{let e=m(x);S(null),e&&w(e)},type:`button`,variant:k?`prestige`:`danger`,children:M})]})]}):(0,F.jsxs)(V,{children:[i&&(0,F.jsx)(U,{"aria-label":`restart trial ${e.id}`,onClick:()=>S({kind:`restart`,startedAt:l.startedAt}),type:`button`,variant:`plain`,children:`Restart`}),(0,F.jsx)(U,{"aria-label":`forfeit trial ${e.id}`,onClick:()=>S({kind:`forfeit`,startedAt:l.startedAt}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}):(0,F.jsxs)(F.Fragment,{children:[c&&(0,F.jsxs)(X,{children:[(0,F.jsx)(Z,{children:`Result`}),(0,F.jsx)(B,{$won:c.lastOutcome===`won`,children:(0,F.jsx)(De,{result:c})})]}),i&&(0,F.jsx)(Ee,{"aria-label":`${c?`replay`:`start`} trial ${e.id}`,onClick:p,type:`button`,variant:`prestige`,children:c?`↻ Replay`:`🏁 Start`})]})]})},ke=({format:e,run:t,actions:r,onBack:i,onDetails:a})=>{let{setTrialViewing:o}=r;(0,P.useLayoutEffect)(()=>(o(e.id,!0),()=>o(e.id,!1)),[e.id,o]);let s=(t,n)=>r.dailyPlay(e.id,t,n),c=$(t),l=t.def.objective??{label:``,target:0},d=t.metrics?.[l.key]??0,f={state:t.game,goal:{percent:c,label:`${c}% · ${l.label}`,ariaLabel:`progress toward the trial objective: ${l.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{buyTierQuantity:e=>s(`buyTier`,e),buyTickspeedMultiplier:e=>s(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>s(`clockSpeed`),scaleUp:()=>s(`scaleUp`),overclock:()=>s(`overclock`),consumeXpForLastTierTickspeed:e=>s(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(p,{"aria-label":`trial run ${e.id}`,"data-guide-blocker":!0,children:[(0,F.jsxs)(G,{children:[(0,F.jsxs)(I,{children:[e.cadenceLabel,` · `,e.label]}),(0,F.jsxs)(V,{children:[(0,F.jsx)(n,{"aria-label":`trial ${e.id} details`,onClick:a,type:`button`,variant:`plain`,children:`Details`}),(0,F.jsx)(n,{"aria-label":`back to trials`,onClick:i,type:`button`,variant:`prestige`,children:`Back`})]})]}),(0,F.jsxs)(W,{children:[l.label,` · now `,u(d),` · `,Q(t),` left`]}),(0,F.jsx)(ve,{$percent:c,children:(0,F.jsx)(`span`,{})}),(0,F.jsx)(Se,{onToggle:(e,t)=>s(`automation`,{key:e,enabled:t}),run:t})]}),(0,F.jsx)(N,{game:f})]})},Ae=({state:e,actions:t})=>{let[i,a]=(0,P.useState)(()=>Date.now()),[o,c]=(0,P.useState)(null),[l,u]=(0,P.useState)(null);(0,P.useEffect)(()=>{let e=window.setInterval(()=>a(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:f,repair:p,run:m}=O(e,i),b=r(e),C=b?y(e):[],w=e.daily.checkpoints??0,D=(t,n)=>{if(S[t]===`checkpoint`)return`+1 Checkpoint`;if(!b)return null;let r=e.daily.rewardTiers?.[`${n}|${t}`]??x(e,t);return`+1 ${d[r-1]}`},k=o?e.daily.runs[o]:null,j=E.find(e=>e.id===o),M=t=>{let n=e.daily.runs[t.id];u({format:t,period:n?.def.dateId??T(t.id,Date.now()),def:n?.def})};return(0,F.jsxs)(`div`,{"aria-label":`trials page`,children:[k?(0,F.jsx)(ke,{actions:t,format:j,onBack:()=>c(null),onDetails:()=>M(j),run:k}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(ne,{children:(0,F.jsxs)(`span`,{"aria-label":`trial streak`,title:`${m} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 `,f,f>0||w>0?` (+${Math.round((s({daily:{streak:f,checkpoints:w}})-1)*100)}% speed)`:``,` · `,m,`/`,10]})}),(0,F.jsx)(oe,{children:E.map(t=>{let n=e.daily.runs[t.id],r=T(t.id,i),a=e.daily.results[r]?.[t.id],o=!n&&!a&&D(t.id,r),s=n&&(n.pauseLocked||n.def.dateId!==r),l=A(n,t.id,i),u=l?`Resume`:`Continue`,d=n?$(n):0,f=!!(n||a);return(0,F.jsxs)(ae,{$formatId:t.id,"aria-label":`trial ${t.id}`,children:[(0,F.jsxs)(se,{children:[(0,F.jsx)(ce,{$formatId:t.id,children:t.cadenceLabel}),(0,F.jsx)(z,{children:t.label}),(0,F.jsxs)(le,{"aria-label":`trial ${t.id} reset`,children:[`Resets in `,q(v(t.id,i)/1e3)]})]}),(0,F.jsxs)(me,{children:[(n||a||o)&&(0,F.jsx)(B,{$won:a?.lastOutcome===`won`&&!n,children:n?(0,F.jsxs)(F.Fragment,{children:[s&&(0,F.jsxs)(z,{children:[`From `,n.def.dateId,` · `]}),(0,F.jsxs)(`strong`,{children:[l?`Paused · `:``,d,`% · `,Q(n),` left`]})]}):a?(0,F.jsx)(De,{result:a}):(0,F.jsx)(`span`,{"aria-label":`trial ${t.id} reward`,children:o})}),(0,F.jsxs)(he,{children:[f?(0,F.jsx)(ge,{"aria-label":`trial ${t.id} details`,onClick:()=>M(t),type:`button`,variant:`plain`,children:`Details`}):(0,F.jsx)(H,{"aria-label":`open trial ${t.id}`,onClick:()=>M(t),type:`button`,variant:`prestige`,children:`Open`}),n&&(0,F.jsxs)(H,{"aria-label":`${u.toLowerCase()} trial ${t.id}`,onClick:()=>c(t.id),type:`button`,variant:`primary`,children:[`▶ `,u]})]})]}),n&&(0,F.jsx)(_e,{$formatId:t.id,$percent:d,"aria-label":`trial ${t.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":d,role:`progressbar`,children:(0,F.jsx)(`span`,{})})]},t.id)})}),C.length>0&&(0,F.jsx)(L,{"aria-label":`trial rewards to claim`,children:C.map(e=>(0,F.jsxs)(P.Fragment,{children:[(0,F.jsxs)(`span`,{children:[`🎁 +1 `,d[e.tier-1]]}),(0,F.jsx)(n,{"aria-label":`save reward ${e.key}`,disabled:e.full,onClick:()=>t.dailyClaimReward(e.key,`save`),type:`button`,variant:`neutral`,children:`Save`}),(0,F.jsx)(n,{"aria-label":`spend reward ${e.key}`,onClick:()=>t.dailyClaimReward(e.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},e.key))}),(w>0||p)&&(0,F.jsxs)(L,{"aria-label":`trial checkpoints`,children:[(0,F.jsxs)(`span`,{children:[w,` `,w===1?`Checkpoint`:`Checkpoints`]}),p&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)(`span`,{children:[p.dates.length,` missed `,p.dates.length===1?`day`:`days`]}),(0,F.jsxs)(n,{"aria-label":`repair ${p.dates.length} missed days for ${p.cost}`,disabled:w<p.cost,onClick:()=>t.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · `,p.cost]})]})]})]}),(()=>{if(!l)return null;let{format:n,period:r}=l,s=e.daily.runs[n.id],d=s?.def.dateId===r?s:null,f=r===T(n.id,i)&&!d?.pauseLocked,p=e.daily.results[r]?.[n.id],m=()=>u(null);return(0,F.jsx)(Oe,{autoPause:g(e,n.id),current:f,def:d?.def??l.def??_(r,n.id),format:n,now:i,onAutoPause:e=>t.setTrialAutoPause(n.id,e),onClose:m,onRunAction:({kind:r,startedAt:i})=>!d||d.startedAt!==i?`This Trial has already ended.`:r===`restart`&&!h(e,n.id,Date.now())?(a(Date.now()),`This period ended. You can finish the Trial or forfeit it.`):(r===`restart`?t.dailyRestart(n.id):(t.dailyForfeit(n.id),o===n.id&&c(null)),m(),null),onStart:()=>{let e=T(n.id,Date.now());e===r?(t.dailyStart(n.id),c(n.id),m()):(a(Date.now()),u({format:n,period:e}))},period:r,result:p,reward:D(n.id,r),rewarded:!!e.daily.rewarded?.[`${r}|${n.id}`],run:d})})()]})},je=l.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,Me=e`
  50% { transform: scale(1.18); }
`,Ne=l.span`
  background: ${e=>e.theme.color[e.$high?`warn`:`accent`]};
  border-radius: 999px;
  color: ${e=>e.theme.color.surface};
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1;
  padding: 0.2em 0.5em;
  ${e=>e.$high&&m`animation: ${Me} 1.6s ease-in-out infinite;`}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Pe=[{id:`trials`,icon:`🏆`,label:`Trials`,ariaLabel:`open trials`,title:`Trials — Daily, Weekly and Monthly timed Factory challenges`},{id:`factory`,icon:`🏁`,label:`Factory`,ariaLabel:`open factory challenges`,title:`Factory — beat a nerfed run to unlock each automation's speed upgrades`}],Fe=({game:e,ref:n})=>{let{state:r,actions:i}=e,s=(0,P.useId)(),[l,u]=(0,P.useState)(null),[d,p]=(0,P.useState)(null),m=t(r),h=Pe.filter(e=>e.id!==`trials`||m),g=m?C(r,Date.now()):!1,_=m?O(r,Date.now()).streak:0,v=h.some(e=>e.id===l)?l:h[0].id;return(0,P.useImperativeHandle)(n,()=>({cycleTab(){h.length<2||u(e=>{let t=h.findIndex(t=>t.id===(e??h[0].id));return h[(Math.max(t,0)+1)%h.length].id})}})),(0,F.jsxs)(je,{children:[(0,F.jsx)(f,{title:`Challenges`}),(0,F.jsx)(o,{label:`challenge types`,onChange:u,tabs:h.map(e=>e.id===`trials`?{...e,describedBy:s,adornment:(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Ne,{$high:g===`high`,"aria-hidden":`true`,children:g===`high`?`NEW`:`🔥${_}`}),(0,F.jsx)(a,{id:s,children:g===`high`?`New daily trial available`:`Trial streak ${_}`})]})}:e),value:v}),v===`factory`&&(0,F.jsx)(te,{onExit:i.exitChallenge,onStart:p,state:r}),v===`trials`&&(0,F.jsx)(Ae,{actions:i,state:r}),(0,F.jsx)(ee,{def:d?c.find(e=>e.id===d):null,onCancel:()=>p(null),onConfirm:()=>{i.enterChallenge(d),p(null)},state:r})]})};export{Pe as CHALLENGE_TABS,Fe as default};