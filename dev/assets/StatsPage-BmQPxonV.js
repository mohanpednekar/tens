import{r as e,t}from"./react-DvXU6kJ2.js";import{Eo as n,Ko as r,Mo as i,Or as a,Os as o,Rr as s,Ut as c,bs as l,cs as u,ii as d,ir as f,lr as p,nt as m,ot as h,pt as g,ra as _,rr as v,sr as y,st as b,t as x,ti as S,tn as C,tr as w,us as T,ut as E,wr as D,ws as O,wt as k,yt as A}from"./StatCard-ByyGXyjR.js";var j=e(t(),1),M=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,N=e=>m(Math.floor(M(e))),P=(e,t)=>t>0?Math.min(1,M(e)/t):0,F=e=>`+${m(Math.round((M(e)-1)*1e3)/10)}%`,I=e=>`×${m(Math.round(M(e)*100)/100)}`,L=e=>w(e),R=e=>{let t=D(M(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=p(e),r=A(e);return{purge:t,playtime:n,stars:r,total:t*n*r}},z=()=>i.filter(e=>!e.platformDependent),B=e=>({reached:l.filter(t=>M(e.owned?.[t.id])>0||M(e.purchased?.[t.id])>0),completedLevels:l.reduce((t,n)=>t+Math.max(0,M(e.purchaseLevels?.[n.id]??1)-1),0)}),V=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=M(e?.attempts)})}),{wins:t,attempts:n}},H=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:g(e.activePlaySeconds)},L(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:N(L(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:N(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:N(k(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:I(R(e).total)}],U=e=>{let t=L(e),i=M(e.era?.count),o=e.achievements?.counters??{},p=!!e.intro?.mainGameUnlocked,x=[];if(x.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:g(e.activePlaySeconds)},...t>0?[{id:`cycle`,label:`This Purge`,value:g(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:g(v(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:g(e.challenges.activeSeconds)}]:[]]}),p){let{reached:t,completedLevels:r}=B(e),i=M(e.resources?.[T]),o=t[t.length-1],s=y(e),c=a(i,n(e));x.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:b(i)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${m(c)}%`,progress:c/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${l.length}`,progress:P(t.length,l.length)},{id:`highestTier`,label:`Top tier`,value:o?o.name:`—`},{id:`levels`,label:`Levels completed`,value:N(r)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${N(e.globalTickspeedMultiplier)}`}]:[],...M(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:N(e.scaleUpCount)}]:[],...s===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${N(s)}`}]]})}if(x.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:N(o.pings)},{id:`capacity`,label:`Capacity`,value:E(M(e.intro?.capacity),f(M(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${S(e)}/${s()}`,progress:P(S(e),s())},{id:`flushed`,label:`Pools flushed`,value:`${c(e)}/${s()}`,progress:P(c(e),s())},{id:`reformats`,label:`Reformats`,value:N(o.reformats)}]}),t>0){let n=e.prestigeMuseum?.history?.[0];x.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:N(t)},{id:`points`,label:`Purge Points`,value:`${N(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${N(e.purge?.highestAward)} PP`},...n?[{id:`last`,label:`Last award`,value:`${N(n.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${N(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:_(e)?`On`:`Locked`},...M(o.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:N(o.handsFreePurges)}]:[]]})}if(e.computeFlops?.pageUnlocked){let t=r.reduce((t,n)=>t+M(e.computeFlops?.owned?.[n.id]),0),n=r.filter(t=>M(e.computeFlops?.owned?.[t.id])>0).length;x.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:h(C(e))},{id:`units`,label:`Units owned`,value:N(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${r.length}`,progress:P(n,r.length)}]})}if(i>0&&x.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:N(i)},{id:`kernels`,label:`Kernels`,value:N(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:N(Math.max(M(o.kernelsEarned),M(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:N(e.hyperscalerCount)}]}),t>0){let t=[...u].filter(t=>e.challenges?.completed?.[t]).length,n=V(e);x.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${u.size}`,progress:P(t,u.size)},{id:`entered`,label:`Runs started`,value:N(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Trial wins`,value:N(n.wins)},{id:`dailyAttempts`,label:`Trial attempts`,value:N(n.attempts)}]})}let w=z(),D=w.filter(t=>d(e,t.id)).length,O=R(e);return x.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${D}/${w.length}`,progress:P(D,w.length)},{id:`stars`,label:`Star bonus`,value:F(O.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:I(O.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:F(O.playtime)}]:[],{id:`total`,label:`Bonus multiplier`,value:I(O.total),wide:!0}]}),x},W=O(),G=o.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,K=o.h1`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.5rem;
  margin: 0;
  text-align: center;
`,q=o.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,J=o(x)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Y=o.span`
  font-size: 1.4rem;
  line-height: 1;
`,X=o.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,Z=o.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,Q=o(x)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,$=o.button`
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
  padding: 0;
  text-align: left;
  text-transform: uppercase;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,ee=o.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,te=o.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  padding: 0.5rem 0.6rem;
  ${e=>e.$wide?`grid-column: 1 / -1; align-items: center; flex-direction: row; justify-content: space-between;`:``}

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
`,ne=o.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,re=({game:e})=>{let{state:t}=e,[n,r]=(0,j.useState)({}),i=H(t),a=U(t);return(0,W.jsxs)(G,{"aria-label":`stats page`,children:[(0,W.jsx)(K,{children:`Stats`}),(0,W.jsx)(q,{"aria-label":`stats overview`,children:i.map(e=>(0,W.jsxs)(J,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,W.jsx)(Y,{"aria-hidden":`true`,children:e.icon}),(0,W.jsx)(X,{children:e.value}),(0,W.jsx)(Z,{children:e.label})]},e.id))}),a.map(e=>{let t=!n[e.id];return(0,W.jsx)(ie,{open:t,section:e,onToggle:()=>r(t=>({...t,[e.id]:!t[e.id]}))},e.id)})]})},ie=({section:e,open:t,onToggle:n})=>(0,W.jsxs)(Q,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,W.jsxs)($,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,W.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,W.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,W.jsx)(ee,{children:e.stats.map(t=>(0,W.jsxs)(te,{$wide:t.wide,children:[(0,W.jsx)(`dt`,{children:t.label}),(0,W.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,W.jsx)(ne,{$tone:e.tone,"aria-hidden":`true`,children:(0,W.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]});export{re as default};