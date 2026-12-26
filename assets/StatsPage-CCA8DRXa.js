import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$i as t,$n as n,Ar as r,Br as i,Cr as a,Ei as o,Kn as s,Nr as c,Qn as l,Qt as u,Ri as d,Si as f,Sr as p,U as m,Un as h,Ur as ee,X as g,Zn as _,_a as v,_i as y,ai as te,bn as b,cr as ne,di as x,er as re,fi as S,ha as ie,ii as C,kn as ae,la as w,mi as T,mr as E,ni as oe,pa as D,pi as se,rr as ce,sr as le,ta as ue,ui as de,wn as fe,xr as pe,yn as me}from"./index-IxVL_Eg1.js";var O=e(v(),1),k=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,A=e=>C(Math.floor(k(e))),j=(e,t)=>t>0?Math.min(1,k(e)/t):0,M=e=>`+${C(Math.round((k(e)-1)*1e3)/10)}%`,N=e=>T(e)?e<59.95&&e>0?`${e<.05?`<0.1`:Math.round(e*10)/10}s`:b(Math.round(e)):`—`,P=e=>`×${C(Math.round(k(e)*100)/100)}`,F=e=>_(e),I=e=>{let t=le(k(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=ce(e),r=fe(e),i=s(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},he=()=>o.filter(e=>!e.platformDependent),L=e=>({reached:w.filter(t=>k(e.owned?.[t.id])>0||k(e.purchased?.[t.id])>0),completedLevels:w.reduce((t,n)=>t+Math.max(0,k(e.purchaseLevels?.[n.id]??1)-1),0)}),R=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=k(e?.attempts)})}),{wins:t,attempts:n}},ge=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:b(e.activePlaySeconds)},F(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:A(F(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:A(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:A(ae(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:P(I(e).total)}],_e=e=>{let o=F(e),s=k(e.era?.count),u=e.achievements?.counters??{},f=!!e.intro?.mainGameUnlocked,p=[];if(p.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:b(e.activePlaySeconds)},...o>0?[{id:`cycle`,label:`This Purge`,value:b(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:b(l(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:b(e.challenges.activeSeconds)}]:[]]}),f){let{reached:t,completedLevels:n}=L(e),r=k(e.resources?.[ue]),i=t[t.length-1],a=re(e),o=ne(r,oe(e));p.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:te(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${C(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${w.length}`,progress:j(t.length,w.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:A(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${A(e.globalTickspeedMultiplier)}`}]:[],...k(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:A(e.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${A(a)}`}]]})}let m=c(e)?pe(e):0;if(p.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:A(u.pings)},{id:`capacity`,label:`Capacity`,value:me(k(e.intro?.capacity),n(k(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${m}/${E()}`,progress:j(m,E())},{id:`flushed`,label:`Pools flushed`,value:`${h(e)}/${E()}`,progress:j(h(e),E())},{id:`reformats`,label:`Reformats`,value:A(u.reformats)}]}),o>0){let t=e.prestigeMuseum?.history?.[0];p.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:A(o)},{id:`points`,label:`Purge Points`,value:`${A(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${A(e.purge?.highestAward)} PP`},...t?[{id:`last`,label:`Last award`,value:`${A(t.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${A(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:r(e)?`On`:`Locked`},...k(u.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:A(u.handsFreePurges)}]:[]]})}let g=se(e);if(g.length>0&&p.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:g.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:g.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${A(e.number)}`:``}`,value:T(e?.seconds)?b(e.seconds):`Not recorded`,wide:!0}))}),e.computeFlops?.pageUnlocked){let t=d.reduce((t,n)=>t+k(e.computeFlops?.owned?.[n.id]),0),n=d.filter(t=>k(e.computeFlops?.owned?.[t.id])>0).length;p.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:i(ee(e))},{id:`units`,label:`Units owned`,value:A(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${d.length}`,progress:j(n,d.length)}]})}if(s>0&&p.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:A(s)},{id:`kernels`,label:`Kernels`,value:A(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:A(Math.max(k(u.kernelsEarned),k(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:A(e.hyperscalerCount)}]}),o>0){let n=[...t].filter(t=>e.challenges?.completed?.[t]).length,r=R(e);p.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${n}/${t.size}`,progress:j(n,t.size)},{id:`entered`,label:`Runs started`,value:A(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:A(r.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:A(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:A(r.attempts)}]})}let _=he(),v=_.filter(t=>a(e,t.id)).length,y=I(e);return p.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${v}/${_.length}`,progress:j(v,_.length)},{id:`stars`,label:`Star bonus`,value:M(y.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:P(y.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:M(y.playtime)}]:[],...y.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:M(y.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:P(y.total),wide:!0}]}),p},z={restage:{name:`Restage`,icon:`🧬`,parent:`Scale Up`,grandparent:`Overclock`},scaleUp:{name:`Scale Up`,icon:`📈`,parent:`Overclock`,grandparent:`Purge`},overclock:{name:`Overclock`,icon:`⏩`,parent:`Purge`,grandparent:null}},B=e=>e===null?{text:`—`,trend:`none`}:{text:P(e),trend:e>=1.005?`faster`:e<.995?`slower`:`same`},V=(e,t)=>t>0?`${e} #${A(t)}`:e,ve={"Scale Up":`scale up section`,Overclock:`overclock section`,Purge:`prestige section`},ye=(e,t)=>{let[n,r]=[e,t].map(e=>new Map(e?.runs??[])),i=new Map(x(e,t).runs.map(e=>[e.number,e.ratio]));return[...new Set([...n.keys(),...r.keys()])].sort((e,t)=>e-t).map(e=>({number:e,time:N(n.get(e)),earlier:N(r.get(e)),improvement:B(i.get(e)??null)}))},be=e=>{let t=e.era?.resetTrends;if(!t)return[];let n=t=>p(e,u[ve[t]]);return de.filter(e=>t.groups[e].length>0&&n(z[e].parent)).map(e=>{let r=z[e],i=t.groups[e],a=i.map((t,a)=>({id:`${e}-${a}`,label:V(r.parent,t.number),shortLabel:t.number>0?`#${A(t.number)}`:`—`,within:[r.grandparent&&t.within>0&&n(r.grandparent)?V(r.grandparent,t.within):null,t.endedEarly?`ended early`:null].filter(Boolean).join(`, `)||null,count:A(t.count),averageSeconds:S(t),average:N(S(t)),improvement:B(i[a+1]?x(t,i[a+1]).ratio:null)})),o=x(i[0],i[1]);return{kind:e,...r,groups:a,latest:{average:N(o.average??S(i[0])),earlierAverage:N(o.earlierAverage??S(i[1])),matched:o.runs.length,improvement:B(o.ratio),series:[i[0],i[1]].map(e=>(e?.runs??[]).filter(([,e])=>e!==null)),runs:ye(i[0],i[1])}}})},H=f(),xe=D.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(${e=>e.$count}, minmax(0, 1fr));
`,Se=D(y)`
  align-items: center;
  display: flex;
  flex-direction: column;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  gap: 0.15rem;
  line-height: 1.2;
  min-height: 2.75rem;
  min-width: 0;
  padding: 0.3rem 0.15rem;
  white-space: normal;
  width: 100%;

  ${e=>e.$selected&&ie`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,Ce=D.div`
  align-items: start;
  display: grid;
  gap: 0.55rem;

  @container stats (min-width: 38rem) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
`,U=D.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: grid;
  gap: 0.5rem;
  min-width: 0;
  padding: 0.6rem;
`,we=D.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr)) auto;
  margin: 0;

  div { min-width: 0; }

  dt {
    align-items: center;
    color: ${e=>e.theme.color.textMuted};
    display: flex;
    font-size: 0.75rem;
    gap: 0.3rem;
  }

  dd {
    font-family: ${e=>e.theme.font.display};
    font-size: 1.05rem;
    font-weight: 600;
    margin: 0.15rem 0 0;
    overflow-wrap: anywhere;
  }
`,W=D.span`
  border-top: 2px ${e=>e.$earlier?`dashed`:`solid`} ${e=>e.$earlier?e.theme.color.textMuted:e.theme.color.accent};
  flex: none;
  width: 0.9rem;
`,Te={faster:`good`,slower:`warn`},G={faster:`▲ `,slower:`▼ `},K={faster:` faster`,slower:` slower`},Ee=D.span`
  color: ${e=>e.theme.color[Te[e.$trend]??`text`]};
  font-weight: 600;
  position: relative;
  white-space: nowrap;
`,De=D.span`
  clip-path: inset(50%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,q=({value:e})=>(0,H.jsxs)(Ee,{$trend:e.trend,children:[G[e.trend]&&(0,H.jsx)(`span`,{"aria-hidden":`true`,children:G[e.trend]}),e.text,K[e.trend]&&(0,H.jsx)(De,{children:K[e.trend]})]}),Oe=D.svg`
  display: block;
  height: auto;
  overflow: visible;
  width: 100%;

  path { fill: none; stroke-width: 2px; vector-effect: non-scaling-stroke; }
  .axis { stroke: ${e=>e.theme.color.border}; stroke-width: 1px; }
  .earlier { stroke: ${e=>e.theme.color.textMuted}; stroke-dasharray: 5 4; }
  .latest { stroke: ${e=>e.theme.color.accent}; }
  circle.earlier { fill: ${e=>e.theme.color.surfaceSunken}; stroke-dasharray: none; stroke-width: 2; }
  circle.latest { fill: ${e=>e.theme.color.accent}; stroke: none; }
`,J=D.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.75rem;
  justify-content: space-between;
`,ke=D.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
`,Y=D.div`
  overflow-x: auto;
`,X=D.table`
  border-collapse: collapse;
  font-size: 0.85rem;
  width: 100%;

  th, td { padding: 0.35rem 0.1rem; text-align: right; vertical-align: top; }
  th:first-child, td:first-child { text-align: left; }
  thead th { color: ${e=>e.theme.color.textMuted}; font-size: 0.7rem; font-weight: 500; }
  tbody th { font-weight: 600; }
  td { white-space: nowrap; }
  tbody tr { border-top: 1px solid ${e=>e.theme.color.border}; }
  small { color: ${e=>e.theme.color.textMuted}; display: block; font-size: 0.75rem; font-weight: 400; }
`,Ae=D.span`
  background: ${e=>e.theme.color.accent};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin: 0.25rem 0 0 auto;
  min-width: 2px;
`,je=D.button`
  background: none;
  border: 0;
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  justify-self: start;
  min-height: 2.75rem;
  padding: 0.25rem 0;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Z=640,Me=170,Ne=8,Pe=({series:e,label:t})=>{let n=e.flat(),r=n.map(([e])=>e),i=Math.min(...r),a=Math.max(...r),o=Math.max(...n.map(([,e])=>e)),s=e=>a===i?Z/2:Ne+(e-i)/(a-i)*624,c=e=>162-(o>0?e/o:0)*154,l=e=>e.map(([e,t],n)=>`${n===0?`M`:`L`}${s(e).toFixed(1)} ${c(t).toFixed(1)}`).join(``),u=[[`earlier`,e[1]],[`latest`,e[0]]];return(0,H.jsxs)(`div`,{children:[(0,H.jsx)(J,{"aria-hidden":`true`,children:(0,H.jsx)(`span`,{children:N(o)})}),(0,H.jsxs)(Oe,{"aria-label":t,role:`img`,viewBox:`0 0 ${Z} ${Me}`,children:[(0,H.jsx)(`path`,{className:`axis`,d:`M0 162H${Z}`}),u.map(([e,t])=>(0,H.jsxs)(`g`,{children:[(0,H.jsx)(`path`,{className:e,d:l(t)}),t.map(([t,n])=>(0,H.jsx)(`circle`,{className:e,cx:s(t),cy:c(n),r:`6`},t))]},e))]}),(0,H.jsxs)(J,{"aria-hidden":`true`,children:[(0,H.jsxs)(`span`,{children:[`#`,i]}),a!==i&&(0,H.jsxs)(`span`,{children:[`#`,a]})]})]})},Fe=({trends:e})=>{let[t,n]=(0,O.useState)(null),[r,i]=(0,O.useState)(!1),a=(0,O.useId)(),o=e.find(e=>e.kind===t)??e[e.length-1],{latest:s,groups:c,name:l,parent:u}=o,[d,f]=c,p=s.series.some(e=>e.length>0),m=Math.max(0,...c.map(e=>e.averageSeconds??0)),h=e=>d.label===f?.label&&e.within?`${e.label}, ${e.within}`:e.label;return(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(xe,{$count:e.length,"aria-label":`reset trends choice`,role:`group`,children:e.map(e=>(0,H.jsxs)(Se,{$selected:e.kind===o.kind,"aria-label":`show ${e.name} trends`,"aria-pressed":e.kind===o.kind,onClick:()=>n(e.kind),type:`button`,variant:e.kind===o.kind?`prestige`:`neutral`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),(0,H.jsx)(`span`,{children:e.name})]},e.kind))}),(0,H.jsxs)(Ce,{children:[(0,H.jsxs)(U,{children:[(0,H.jsxs)(we,{"aria-label":`${l} comparison`,children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`dt`,{children:[(0,H.jsx)(W,{"aria-hidden":`true`}),h(d)]}),(0,H.jsx)(`dd`,{children:s.average})]}),f&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(`div`,{children:[(0,H.jsxs)(`dt`,{children:[(0,H.jsx)(W,{$earlier:!0,"aria-hidden":`true`}),h(f)]}),(0,H.jsx)(`dd`,{children:s.earlierAverage})]}),(0,H.jsxs)(`div`,{children:[(0,H.jsx)(`dt`,{children:`Improvement`}),(0,H.jsx)(`dd`,{children:(0,H.jsx)(q,{value:s.improvement})})]})]})]}),s.matched>0&&(0,H.jsx)(ke,{children:s.matched===1?`1 matching run`:`${s.matched} matching runs`}),p&&(0,H.jsx)(Pe,{label:`Time per ${l}, by run`,series:s.series}),s.runs.length>0&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsxs)(je,{"aria-controls":a,"aria-expanded":r,onClick:()=>i(e=>!e),type:`button`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:r?`▾`:`▸`}),` Run by run`]}),(0,H.jsx)(Y,{hidden:!r,id:a,children:r&&(0,H.jsxs)(X,{"aria-label":`${l} run by run`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`col`,children:l}),(0,H.jsx)(`th`,{scope:`col`,children:h(d)}),f&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`th`,{scope:`col`,children:h(f)}),(0,H.jsx)(`th`,{scope:`col`,children:`Improvement`})]})]})}),(0,H.jsx)(`tbody`,{children:s.runs.map(e=>(0,H.jsxs)(`tr`,{children:[(0,H.jsxs)(`th`,{scope:`row`,children:[`#`,e.number]}),(0,H.jsx)(`td`,{children:e.time}),f&&(0,H.jsxs)(H.Fragment,{children:[(0,H.jsx)(`td`,{children:e.earlier}),(0,H.jsx)(`td`,{children:(0,H.jsx)(q,{value:e.improvement})})]})]},e.number))})]})})]})]}),(0,H.jsx)(U,{children:(0,H.jsx)(Y,{children:(0,H.jsxs)(X,{"aria-label":`${l} trend by ${u}`,children:[(0,H.jsx)(`thead`,{children:(0,H.jsxs)(`tr`,{children:[(0,H.jsx)(`th`,{scope:`col`,children:u}),(0,H.jsx)(`th`,{scope:`col`,children:`Runs`}),(0,H.jsx)(`th`,{scope:`col`,children:`Average`}),(0,H.jsx)(`th`,{scope:`col`,children:`Improvement`})]})}),(0,H.jsx)(`tbody`,{children:c.map(e=>(0,H.jsxs)(`tr`,{children:[(0,H.jsxs)(`th`,{scope:`row`,children:[e.shortLabel,e.within&&(0,H.jsx)(`small`,{children:e.within})]}),(0,H.jsx)(`td`,{children:e.count}),(0,H.jsxs)(`td`,{children:[e.average,e.averageSeconds!==null&&m>0&&(0,H.jsx)(Ae,{"aria-hidden":`true`,style:{width:`${e.averageSeconds/m*100}%`}})]}),(0,H.jsx)(`td`,{children:(0,H.jsx)(q,{value:e.improvement})})]},e.id))})]})})})]})]})},Q=D.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Ie=D.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Le=D(m)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Re=D.span`
  font-size: 1.4rem;
  line-height: 1;
`,ze=D.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=D.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,Be=D(m)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,Ve=D.h2`
  margin: 0;
`,He=D.button`
  align-items: center;
  background: none;
  border: 0;
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  font-family: ${e=>e.theme.font.display};
  font-size: 0.85rem;
  font-weight: 600;
  gap: 0.45rem;
  letter-spacing: 0.04em;
  min-height: 2.75rem;
  padding: 0.25rem 0;
  width: 100%;
  text-align: left;
  text-transform: uppercase;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Ue=D.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,We=D.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,Ge=D.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  padding: 0.5rem 0.6rem;
  ${e=>e.$wide?`grid-column: 1 / -1; align-items: baseline; flex-direction: row; flex-wrap: wrap; justify-content: space-between;`:``}

  dt {
    color: ${e=>e.theme.color.textMuted};
    font-size: 0.75rem;
  }

  dd {
    color: ${e=>e.theme.color.text};
    font-family: ${e=>e.theme.font.display};
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
    overflow-wrap: anywhere;
  }
`,Ke=D.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,qe=({game:e})=>{let{state:t}=e,[n,r]=(0,O.useState)({}),i=ge(t),a=be(t),o=_e(t).flatMap(e=>e.id===`factory`&&a.length>0?[e,{id:`resetTrends`,name:`Reset trends`,icon:`📉`,tone:`accent`,note:`Average game time per run`,trends:a}]:[e]);return(0,H.jsxs)(Q,{"aria-label":`stats page`,children:[(0,H.jsx)(g,{title:`Game Statistics`}),(0,H.jsx)(Ie,{"aria-label":`stats overview`,children:i.map(e=>(0,H.jsxs)(Le,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,H.jsx)(Re,{"aria-hidden":`true`,children:e.icon}),(0,H.jsx)(ze,{children:e.value}),(0,H.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,H.jsx)(Je,{open:t,section:e,onToggle:()=>r(n=>({...n,[e.id]:!t}))},e.id)})]})},Je=({section:e,open:t,onToggle:n})=>{let r=(0,O.useId)();return(0,H.jsxs)(Be,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,H.jsx)(Ve,{children:(0,H.jsxs)(He,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,H.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,H.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,H.jsx)(Ue,{id:r,hidden:!t,children:t&&(0,H.jsxs)(H.Fragment,{children:[e.note&&(0,H.jsx)($,{children:e.note}),e.trends&&(0,H.jsx)(Fe,{trends:e.trends}),e.stats&&(0,H.jsx)(We,{children:e.stats.map(t=>(0,H.jsxs)(Ge,{$wide:t.wide,children:[(0,H.jsx)(`dt`,{children:t.label}),(0,H.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,H.jsx)(Ke,{$tone:e.tone,"aria-hidden":`true`,children:(0,H.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{qe as default};