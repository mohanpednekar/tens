import{r as e,s as t}from"./_virtual_tens-features-DfWcWiOo.js";import{C as n,S as r,_ as i,b as a,c as o,d as s,f as c,g as l,h as u,m as d,o as f,p,s as m,v as h,x as g,y as _}from"./index-BBAEX753.js";import{Fs as v,Is as y,Pi as b,Rs as x,Vs as S,Xo as C,an as ee,as as w,ji as T,nt as E,t as D,zs as O}from"./StatCard-CT0mIUp0.js";import{r as te,t as ne}from"./react-DvXU6kJ2.js";import{t as re}from"./ConfirmDialog-D8sfhErb.js";var k=te(ne(),1),A=v(),j=O.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,M=O.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,N=O(M).attrs({as:`div`})`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 0.6rem;
  justify-content: center;
  margin: 0.6rem 0 0;
`,ie={"10m":`good`,"1h":`info`,"10h":`violet`},P=(e,t)=>e.color[ie[t]]??e.color.accent,ae=O(D)`
  border-left: 3px solid ${e=>P(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,oe=O.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,se=O.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,ce=O.span`
  color: ${e=>P(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,F=O.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,le=O.span`
  flex: 1;
`,I=O.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,L=O.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,R=O.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,z=O(F)`
  display: block;
  margin-top: 0.35rem;
`,B=O.div`
  align-items: center;
  display: grid;
  gap: ${e=>e.theme.space.sm};
  grid-template-columns: minmax(0, 1fr) auto;
`,V=O.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color.text};
  }
`,H=O(e)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,U=O.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>P(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,W=O.div`
  display: flex;
  gap: 0.4rem;
  margin-top: ${e=>e.theme.space.xs};

  button {
    font-size: ${e=>e.theme.type.scale.xs.size};
    min-height: 1.75rem;
    padding: 0 0.7em;
  }
`,G=O.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,ue=O.div`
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
`,de=O.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,K=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},q=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:K(e)},J=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],Y=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=J.map(e=>({group:e,missing:s.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},fe=O.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,pe=O.button`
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
`,me=({run:e,onToggle:t})=>{let r=new Set(e.def.automations??[]);return J.map(i=>{let a=s.filter(e=>e.group===i.id&&r.has(e.key));return a.length===0?null:(0,A.jsxs)(fe,{"aria-label":`${i.title} switches`,role:`group`,children:[(0,A.jsx)(G,{as:`span`,children:i.title}),a.map(r=>{let a=n(e.game,r.key),o=`${i.title} ${r.label}`;return(0,A.jsx)(pe,{"aria-label":`${o}: ${a?`on`:`paused`}`,"aria-pressed":a,onClick:()=>t(r.key,!a),title:`${o} is ${a?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:a,children:r.label},r.key)})]},i.id)})},X=e=>[...e.conditions??[],e.startBytes>0&&`starts with ${E(e.startBytes)} B`,e.headStart?.scaleUps>0&&`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,e.headStart?.overclock>0&&`Overclock ${e.headStart.overclock}`,Y(e)].filter(Boolean).join(` · `),he=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${E(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Z={won:`✓ Won`,expired:`Expired`},ge=({format:t,run:n,actions:i,onBack:a})=>{let s=(e,n)=>i.dailyPlay(t.id,e,n),c=Math.round(r(n)*100),l=n.def.objective??{label:``,target:0},u=n.metrics?.[l.key]??0,d={state:n.game,goal:{percent:c,label:`${c}% · ${l.label}`,ariaLabel:`progress toward the trial objective: ${l.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{buyTierQuantity:e=>s(`buyTier`,e),buyTickspeedMultiplier:e=>s(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>s(`clockSpeed`),scaleUp:()=>s(`scaleUp`),overclock:()=>s(`overclock`),consumeXpForLastTierTickspeed:e=>s(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(D,{"aria-label":`trial run ${t.id}`,"data-guide-blocker":!0,children:[(0,A.jsxs)(de,{children:[(0,A.jsxs)(j,{children:[t.cadenceLabel,` · `,t.label]}),(0,A.jsx)(e,{"aria-label":`back to trials`,onClick:a,type:`button`,variant:`prestige`,children:`Back`})]}),(0,A.jsxs)(G,{children:[l.label,` · now `,E(u),` · `,K(n.def.limitSeconds-n.simSeconds),` left`]}),X(n.def)&&(0,A.jsx)(G,{"aria-label":`trial run conditions`,children:X(n.def)}),(0,A.jsx)(ue,{$percent:c,children:(0,A.jsx)(`span`,{})}),(0,A.jsx)(me,{onToggle:(e,t)=>s(`automation`,{key:e,enabled:t}),run:n})]}),(0,A.jsx)(o,{game:d})]})},_e=({state:t,actions:n})=>{let[o,s]=(0,k.useState)(()=>Date.now()),[l,f]=(0,k.useState)(null),[m,v]=(0,k.useState)(null);(0,k.useEffect)(()=>{let e=window.setInterval(()=>s(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let{streak:y,repair:b,run:x}=i(t,o),S=T(t)?_(t):[],C=t.daily.checkpoints??0,E=T(t),D=e=>p[e]===`checkpoint`?`+1 Checkpoint`:E?`+1 ${w[g(t,e)-1]}`:null,O=l?t.daily.runs[l]:null;return O?(0,A.jsx)(`div`,{"aria-label":`trials page`,children:(0,A.jsx)(ge,{actions:n,format:c.find(e=>e.id===l),onBack:()=>f(null),run:O})}):(0,A.jsxs)(`div`,{"aria-label":`trials page`,children:[(0,A.jsxs)(M,{children:[(0,A.jsxs)(`span`,{"aria-label":`trial streak`,title:`${x} of 10 unbroken Dailies toward a Checkpoint`,children:[`🔥 `,y,y>0||C>0?` (+${Math.round((ee({daily:{streak:y,checkpoints:C}})-1)*100)}% speed)`:``,` · `,x,`/`,10]}),` · daily resets in `,q(h(`10m`,o)/1e3)]}),(0,A.jsx)(oe,{children:c.map(i=>{let s=t.daily.runs[i.id],c=a(i.id,o),l=t.daily.results[c]?.[i.id],d=s&&s.def.dateId!==c,p=s?s.def:u(c,i.id),m=he(p),g=Y(p),_=s?Math.round(r(s)*100):0;return(0,A.jsxs)(ae,{$formatId:i.id,"aria-label":`trial ${i.id}`,children:[(0,A.jsxs)(se,{children:[(0,A.jsx)(ce,{$formatId:i.id,children:i.cadenceLabel}),(0,A.jsx)(F,{children:i.label}),(0,A.jsx)(le,{}),(0,A.jsxs)(F,{children:[`resets in `,q(h(i.id,o)/1e3)]})]}),(0,A.jsx)(I,{children:p.objective.label}),D(i.id)&&(0,A.jsxs)(F,{"aria-label":`trial ${i.id} reward`,children:[t.daily.rewarded?.[`${c}|${i.id}`]?`✓ `:``,D(i.id)]}),(m.length>0||g)&&(0,A.jsxs)(`div`,{"aria-label":`trial ${i.id} conditions`,children:[(0,A.jsx)(L,{children:m.map(e=>(0,A.jsx)(R,{$tone:e.tone,children:e.text},e.text))}),g&&(0,A.jsx)(z,{children:g})]}),s&&(0,A.jsx)(U,{$formatId:i.id,$percent:_,"aria-label":`trial ${i.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":_,role:`progressbar`,children:(0,A.jsx)(`span`,{})}),(0,A.jsxs)(B,{children:[(0,A.jsxs)(V,{children:[s?(0,A.jsxs)(A.Fragment,{children:[d?`from ${s.def.dateId} · `:``,(0,A.jsxs)(`strong`,{children:[K(s.def.limitSeconds-s.simSeconds),` left · `,_,`%`]})]}):l?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`strong`,{children:Z[l.lastOutcome]??Z.expired}),l.bestSeconds!=null&&` · best ${K(l.bestSeconds)}`]}):`Not played yet`,s&&(0,A.jsxs)(W,{children:[!d&&(0,A.jsx)(e,{"aria-label":`restart trial ${i.id}`,onClick:()=>v({kind:`restart`,formatId:i.id}),type:`button`,variant:`plain`,children:`Restart`}),(0,A.jsx)(e,{"aria-label":`forfeit trial ${i.id}`,onClick:()=>v({kind:`forfeit`,formatId:i.id}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}),s?(0,A.jsx)(H,{"aria-label":`open trial ${i.id}`,onClick:()=>f(i.id),type:`button`,variant:`primary`,children:`▶ Resume`}):(0,A.jsx)(H,{"aria-label":`${l?`replay`:`start`} trial ${i.id}`,onClick:()=>{n.dailyStart(i.id),f(i.id)},type:`button`,variant:`prestige`,children:l?`↻ Replay`:`🏁 Start`})]})]},i.id)})}),S.length>0&&(0,A.jsx)(N,{"aria-label":`trial rewards to claim`,children:S.map(t=>(0,A.jsxs)(k.Fragment,{children:[(0,A.jsxs)(`span`,{children:[`🎁 +1 `,w[t.tier-1]]}),(0,A.jsx)(e,{"aria-label":`save reward ${t.key}`,disabled:t.full,onClick:()=>n.dailyClaimReward(t.key,`save`),type:`button`,variant:`neutral`,children:`Save`}),(0,A.jsx)(e,{"aria-label":`spend reward ${t.key}`,onClick:()=>n.dailyClaimReward(t.key,`spend`),type:`button`,variant:`prestige`,children:`Spend`})]},t.key))}),(C>0||b)&&(0,A.jsxs)(N,{"aria-label":`trial checkpoints`,children:[(0,A.jsxs)(`span`,{children:[C,` `,C===1?`Checkpoint`:`Checkpoints`]}),b&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsxs)(`span`,{children:[b.dates.length,` missed `,b.dates.length===1?`day`:`days`]}),(0,A.jsxs)(e,{"aria-label":`repair ${b.dates.length} missed days for ${b.cost}`,disabled:C<b.cost,onClick:()=>n.dailyRepair(),type:`button`,variant:`prestige`,children:[`Repair all · `,b.cost]})]})]}),(0,A.jsx)(re,{confirmLabel:m?.kind===`restart`?`Restart`:`Forfeit`,onCancel:()=>v(null),onConfirm:()=>{m.kind===`restart`?d(t,m.formatId,Date.now())&&n.dailyRestart(m.formatId):n.dailyForfeit(m.formatId),v(null)},open:!!m,title:m?.kind===`restart`?`Restart this challenge?`:`Forfeit this challenge?`,children:(0,A.jsxs)(`p`,{children:[`This run's progress is lost`,m?.kind===`restart`?` and a fresh run starts.`:`.`]})})]})},Q=O.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ve=O.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
    font-weight: 700;
  }
`,ye=O.div`
  display: flex;
  gap: 0.5rem;
`,be=y`
  50% { transform: scale(1.18); }
`,xe=O.span`
  background: ${e=>e.theme.color[e.$high?`warn`:`accent`]};
  border-radius: 999px;
  color: ${e=>e.theme.color.surface};
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1;
  padding: 0.2em 0.5em;
  ${e=>e.$high&&x`animation: ${be} 1.6s ease-in-out infinite;`}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Se=O(e)`
  flex: 1;
  font-size: 0.95rem;
  gap: 0.4rem;
`,$=[{id:`trials`,icon:`🏆`,label:`Trials`,ariaLabel:`open trials`,title:`Trials — Daily, Weekly and Monthly timed Factory challenges`},{id:`factory`,icon:`🏁`,label:`Factory`,ariaLabel:`open factory challenges`,title:`Factory — beat a nerfed run to unlock each automation's speed upgrades`}],Ce=({game:e,ref:n})=>{let{state:r,actions:a}=e,o=S(),s=(0,k.useId)(),[c,u]=(0,k.useState)(null),[d,p]=(0,k.useState)(null),h=b(r),g=$.filter(e=>e.id!==`trials`||h),_=h?l(r,Date.now()):!1,v=h?i(r,Date.now()).streak:0,y=g.some(e=>e.id===c)?c:g[0].id;return(0,k.useImperativeHandle)(n,()=>({cycleTab(){g.length<2||u(e=>{let t=g.findIndex(t=>t.id===(e??g[0].id));return g[(Math.max(t,0)+1)%g.length].id})}})),(0,A.jsxs)(Q,{children:[(0,A.jsx)(ve,{children:(0,A.jsx)(`h1`,{children:`Challenges`})}),(0,A.jsx)(ye,{role:`tablist`,"aria-label":`challenge types`,children:g.map(e=>(0,A.jsxs)(Se,{"aria-describedby":e.id===`trials`?s:void 0,"aria-label":e.ariaLabel,"aria-selected":y===e.id,color:y===e.id?o.color.text:o.color.textMuted,onClick:()=>u(e.id),role:`tab`,title:e.title,type:`button`,children:[(0,A.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),` `,e.label,e.id===`trials`&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(xe,{$high:_===`high`,"aria-hidden":`true`,children:_===`high`?`NEW`:`🔥${v}`}),(0,A.jsx)(t,{id:s,children:_===`high`?`New daily trial available`:`Trial streak ${v}`})]})]},e.id))}),y===`factory`&&(0,A.jsx)(m,{onExit:a.exitChallenge,onStart:p,state:r}),y===`trials`&&(0,A.jsx)(_e,{actions:a,state:r}),(0,A.jsx)(f,{def:d?C.find(e=>e.id===d):null,onCancel:()=>p(null),onConfirm:()=>{a.enterChallenge(d),p(null)},state:r})]})};export{$ as CHALLENGE_TABS,Ce as default};