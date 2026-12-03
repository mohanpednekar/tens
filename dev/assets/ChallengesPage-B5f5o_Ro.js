import{r as e,s as t}from"./_virtual_tens-features-DVAPHDxp.js";import{_ as n,b as r,c as i,d as a,f as o,g as s,h as c,m as l,o as u,p as d,s as f,v as p,y as m}from"./index-DOZTQ8mh.js";import{Ai as h,As as g,Ds as _,Ns as v,Os as y,Uo as b,js as x,nt as S,t as C}from"./StatCard-BXuEteUG.js";import{r as w,t as T}from"./react-DvXU6kJ2.js";import{t as E}from"./ConfirmDialog-Cgy-nKCx.js";var D=w(T(),1),O=_(),k=x.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ee=x.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  margin: 0.1rem 0 0.5rem;
  text-align: center;
`,A={"10m":`good`,"1h":`info`,"10h":`violet`},j=(e,t)=>e.color[A[t]]??e.color.accent,te=x(C)`
  border-left: 3px solid ${e=>j(e.theme,e.$formatId)};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.md} ${e=>e.theme.space.md} calc(${e=>e.theme.space.md} + 2px);
`,ne=x.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,re=x.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem ${e=>e.theme.space.sm};
`,M=x.span`
  color: ${e=>j(e.theme,e.$formatId)};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
`,N=x.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
`,P=x.span`
  flex: 1;
`,F=x.p`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.05rem;
  font-weight: 600;
  line-height: 1.3;
  margin: 0;
`,I=x.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
`,L=x.span`
  background: ${e=>e.$tone===`rule`?`color-mix(in srgb, ${e.theme.color.warn} 16%, ${e.theme.color.surface})`:`transparent`};
  border: 1px solid ${e=>e.$tone===`rule`?e.theme.color.warn:e.theme.color.border};
  border-radius: 999px;
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  padding: 0.1rem 0.55rem;
`,R=x(N)`
  display: block;
  margin-top: 0.35rem;
`,z=x.div`
  align-items: center;
  display: grid;
  gap: ${e=>e.theme.space.sm};
  grid-template-columns: minmax(0, 1fr) auto;
`,B=x.div`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  min-width: 0;

  strong {
    color: ${e=>e.theme.color.text};
  }
`,V=x(e)`
  min-height: 2.25rem;
  min-width: 6.5rem;
  padding: 0 0.9em;
`,H=x.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 6px;
  overflow: hidden;

  > span {
    background: ${e=>j(e.theme,e.$formatId)};
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,U=x.div`
  display: flex;
  gap: 0.4rem;
  margin-top: ${e=>e.theme.space.xs};

  button {
    font-size: ${e=>e.theme.type.scale.xs.size};
    min-height: 1.75rem;
    padding: 0 0.7em;
  }
`,W=x.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,G=x.div`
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
`,K=x.div`
  align-items: center;
  display: flex;
  gap: 0.6rem;
  justify-content: space-between;
`,q=e=>{let t=Math.max(0,Math.ceil(e)),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},J=e=>{let t=Math.floor(Math.max(0,e)/3600);return t>=24?`${Math.floor(t/24)}d ${t%24}h`:q(e)},Y=[{id:`buy`,title:`Auto-buy`,manual:e=>`${e.join(` `)} buying`},{id:`tickspeed`,title:`Auto-tickspeed`,manual:()=>`tickspeed`},{id:`global`,title:`Auto`,manual:e=>e.join(`, `)}],X=e=>{if(!e.automations)return``;let t=new Set(e.automations),n=Y.map(e=>({group:e,missing:a.filter(n=>n.group===e.id&&!t.has(n.key))})).filter(({missing:e})=>e.length>0).map(({group:e,missing:t})=>e.manual(t.map(e=>e.label)));return n.length>0?`Manual: ${n.join(`, `)}`:``},ie=x.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-top: 0.4rem;
`,ae=x.button`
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
`,oe=({run:e,onToggle:t})=>{let n=new Set(e.def.automations??[]);return Y.map(i=>{let o=a.filter(e=>e.group===i.id&&n.has(e.key));return o.length===0?null:(0,O.jsxs)(ie,{"aria-label":`${i.title} switches`,role:`group`,children:[(0,O.jsx)(W,{as:`span`,children:i.title}),o.map(n=>{let a=r(e.game,n.key),o=`${i.title} ${n.label}`;return(0,O.jsx)(ae,{"aria-label":`${o}: ${a?`on`:`paused`}`,"aria-pressed":a,onClick:()=>t(n.key,!a),title:`${o} is ${a?`on — tap to pause`:`paused — tap to resume`}`,type:`button`,$on:a,children:n.label},n.key)})]},i.id)})},Z=e=>[...e.conditions??[],e.startBytes>0&&`starts with ${S(e.startBytes)} B`,e.headStart?.scaleUps>0&&`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,e.headStart?.overclock>0&&`Overclock ${e.headStart.overclock}`,X(e)].filter(Boolean).join(` · `),se=e=>[...(e.conditions??[]).map(e=>({text:e,tone:`rule`})),e.startBytes>0&&{text:`Start ${S(e.startBytes)} B`,tone:`start`},e.headStart?.scaleUps>0&&{text:`${e.headStart.scaleUps} Scale Up${e.headStart.scaleUps===1?``:`s`}`,tone:`start`},e.headStart?.overclock>0&&{text:`Overclock ${e.headStart.overclock}`,tone:`start`}].filter(Boolean),Q={won:`✓ Won`,completed:`Attempted (no win)`,expired:`Expired`},ce=({format:t,run:n,actions:r,onBack:a})=>{let o=(e,n)=>r.dailyPlay(t.id,e,n),s=Math.round(p(n)*100),c=n.def.objective??{label:``,target:0},l=n.metrics?.[c.key]??0,u={state:n.game,goal:{percent:s,label:`${s}% · ${c.label}`,ariaLabel:`progress toward the trial objective: ${c.label}`},offlineProgress:null,buyMaxMode:!1,buyUnitMode:!1,actions:{buyTierQuantity:e=>o(`buyTier`,e),buyTickspeedMultiplier:e=>o(`tierTickspeed`,e),buyGlobalTickspeedMultiplier:()=>o(`clockSpeed`),scaleUp:()=>o(`scaleUp`),overclock:()=>o(`overclock`),consumeXpForLastTierTickspeed:e=>o(`restage`,e),purge:()=>{},exitChallenge:()=>{}}};return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)(C,{"aria-label":`trial run ${t.id}`,"data-guide-blocker":!0,children:[(0,O.jsxs)(K,{children:[(0,O.jsxs)(k,{children:[t.cadenceLabel,` · `,t.label]}),(0,O.jsx)(e,{"aria-label":`back to trials`,onClick:a,type:`button`,variant:`prestige`,children:`Back`})]}),(0,O.jsxs)(W,{children:[c.label,` · now `,S(l),` · `,q(n.def.limitSeconds-n.simSeconds),` left`]}),c.attemptLabel&&(0,O.jsxs)(W,{"aria-label":`trial run attempt mark`,children:[`Counts as attempted from: `,c.attemptLabel]}),Z(n.def)&&(0,O.jsx)(W,{"aria-label":`trial run conditions`,children:Z(n.def)}),(0,O.jsx)(G,{$percent:s,children:(0,O.jsx)(`span`,{})}),(0,O.jsx)(oe,{onToggle:(e,t)=>o(`automation`,{key:e,enabled:t}),run:n})]}),(0,O.jsx)(i,{game:u})]})},le=({state:t,actions:r})=>{let[i,a]=(0,D.useState)(()=>Date.now()),[c,u]=(0,D.useState)(null),[f,h]=(0,D.useState)(null);(0,D.useEffect)(()=>{let e=window.setInterval(()=>a(Date.now()),1e3);return()=>window.clearInterval(e)},[]);let g=m(t,i),_=c?t.daily.runs[c]:null;return _?(0,O.jsx)(`div`,{"aria-label":`trials page`,children:(0,O.jsx)(ce,{actions:r,format:o.find(e=>e.id===c),onBack:()=>u(null),run:_})}):(0,O.jsxs)(`div`,{"aria-label":`trials page`,children:[(0,O.jsxs)(ee,{children:[(0,O.jsxs)(`span`,{"aria-label":`trial points`,children:[g.earned>=g.max?`🎉 `:``,`★ `,g.earned,`/`,g.max,` pts`]}),` · daily resets in `,J(s(`10m`,i)/1e3)]}),(0,O.jsx)(ne,{children:o.map(a=>{let o=t.daily.runs[a.id],c=n(a.id,i),d=t.daily.results[c]?.[a.id],f=o&&o.def.dateId!==c,m=o?o.def:l(c,a.id),g=se(m),_=X(m),v=o?Math.round(p(o)*100):0;return(0,O.jsxs)(te,{$formatId:a.id,"aria-label":`trial ${a.id}`,children:[(0,O.jsxs)(re,{children:[(0,O.jsx)(M,{$formatId:a.id,children:a.cadenceLabel}),(0,O.jsx)(N,{children:a.label}),(0,O.jsx)(P,{}),(0,O.jsxs)(N,{children:[`resets in `,J(s(a.id,i)/1e3)]})]}),(0,O.jsx)(F,{children:m.objective.label}),(0,O.jsxs)(N,{children:[d?.won?`✓ `:``,`★ `,a.points.win,` pts (`,a.points.attempt,` for an attempt)`]}),(g.length>0||_)&&(0,O.jsxs)(`div`,{"aria-label":`trial ${a.id} conditions`,children:[(0,O.jsx)(I,{children:g.map(e=>(0,O.jsx)(L,{$tone:e.tone,children:e.text},e.text))}),_&&(0,O.jsx)(R,{children:_})]}),o&&(0,O.jsx)(H,{$formatId:a.id,$percent:v,"aria-label":`trial ${a.id} progress`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":v,role:`progressbar`,children:(0,O.jsx)(`span`,{})}),(0,O.jsxs)(z,{children:[(0,O.jsxs)(B,{children:[o?(0,O.jsxs)(O.Fragment,{children:[f?`from ${o.def.dateId} · `:``,(0,O.jsxs)(`strong`,{children:[q(o.def.limitSeconds-o.simSeconds),` left · `,v,`%`]})]}):d?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`strong`,{children:Q[d.lastOutcome]}),d.bestSeconds!=null&&` · best ${q(d.bestSeconds)}`]}):`Not played yet`,o&&(0,O.jsxs)(U,{children:[!f&&(0,O.jsx)(e,{"aria-label":`restart trial ${a.id}`,onClick:()=>h({kind:`restart`,formatId:a.id}),type:`button`,variant:`plain`,children:`Restart`}),(0,O.jsx)(e,{"aria-label":`forfeit trial ${a.id}`,onClick:()=>h({kind:`forfeit`,formatId:a.id}),type:`button`,variant:`danger`,children:`Forfeit`})]})]}),o?(0,O.jsx)(V,{"aria-label":`open trial ${a.id}`,onClick:()=>u(a.id),type:`button`,variant:`primary`,children:`▶ Resume`}):(0,O.jsx)(V,{"aria-label":`${d?`replay`:`start`} trial ${a.id}`,onClick:()=>{r.dailyStart(a.id),u(a.id)},type:`button`,variant:`prestige`,children:d?`↻ Replay`:`🏁 Start`})]})]},a.id)})}),(0,O.jsx)(E,{confirmLabel:f?.kind===`restart`?`Restart`:`Forfeit`,onCancel:()=>h(null),onConfirm:()=>{f.kind===`restart`?d(t,f.formatId,Date.now())&&r.dailyRestart(f.formatId):r.dailyForfeit(f.formatId),h(null)},open:!!f,title:f?.kind===`restart`?`Restart this challenge?`:`Forfeit this challenge?`,children:(0,O.jsxs)(`p`,{children:[`This run's progress is lost`,f?.kind===`restart`?` and a fresh run starts.`:`.`]})})]})},ue=x.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,de=x.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
    font-weight: 700;
  }
`,fe=x.div`
  display: flex;
  gap: 0.5rem;
`,pe=y`
  50% { transform: scale(1.18); }
`,me=x.span`
  background: ${e=>e.theme.color[e.$high?`warn`:`accent`]};
  border-radius: 999px;
  color: ${e=>e.theme.color.surface};
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1;
  padding: 0.2em 0.5em;
  ${e=>e.$high&&g`animation: ${pe} 1.6s ease-in-out infinite;`}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,he=x(e)`
  flex: 1;
  font-size: 0.95rem;
  gap: 0.4rem;
`,$=[{id:`trials`,icon:`🏆`,label:`Trials`,ariaLabel:`open trials`,title:`Trials — Daily, Weekly and Monthly timed Factory challenges`},{id:`factory`,icon:`🏁`,label:`Factory`,ariaLabel:`open factory challenges`,title:`Factory — beat a nerfed run to unlock each automation's speed upgrades`}],ge=({game:e,ref:n})=>{let{state:r,actions:i}=e,a=v(),o=(0,D.useId)(),[s,l]=(0,D.useState)(null),[d,p]=(0,D.useState)(null),g=h(r),_=$.filter(e=>e.id!==`trials`||g),y=g?c(r,Date.now()):!1,x=m(r,Date.now()),S=_.some(e=>e.id===s)?s:_[0].id;return(0,D.useImperativeHandle)(n,()=>({cycleTab(){_.length<2||l(e=>{let t=_.findIndex(t=>t.id===(e??_[0].id));return _[(Math.max(t,0)+1)%_.length].id})}})),(0,O.jsxs)(ue,{children:[(0,O.jsx)(de,{children:(0,O.jsx)(`h1`,{children:`Challenges`})}),(0,O.jsx)(fe,{role:`tablist`,"aria-label":`challenge types`,children:_.map(e=>(0,O.jsxs)(he,{"aria-describedby":e.id===`trials`?o:void 0,"aria-label":e.ariaLabel,"aria-selected":S===e.id,color:S===e.id?a.color.text:a.color.textMuted,onClick:()=>l(e.id),role:`tab`,title:e.title,type:`button`,children:[(0,O.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),` `,e.label,e.id===`trials`&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(me,{$high:y===`high`,"aria-hidden":`true`,children:y===`high`?`NEW`:`${x.earned}/${x.max}`}),(0,O.jsx)(t,{id:o,children:y===`high`?`New daily trial available`:`${x.earned} of ${x.max} trial points earned`})]})]},e.id))}),S===`factory`&&(0,O.jsx)(f,{onExit:i.exitChallenge,onStart:p,state:r}),S===`trials`&&(0,O.jsx)(le,{actions:i,state:r}),(0,O.jsx)(u,{def:d?b.find(e=>e.id===d):null,onCancel:()=>p(null),onConfirm:()=>{i.enterChallenge(d),p(null)},state:r})]})};export{$ as CHALLENGE_TABS,ge as default};