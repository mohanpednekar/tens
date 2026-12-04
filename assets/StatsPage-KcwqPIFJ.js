import{r as e,t}from"./react-DvXU6kJ2.js";import{Ar as n,Cs as r,Lo as i,Ls as a,Ns as o,Pr as s,Tt as c,Uo as l,Vs as u,Wr as d,Wt as f,ar as p,bt as m,cr as h,da as g,di as _,dr as v,is as y,nt as b,on as x,ot as S,pr as C,pt as w,rn as T,si as E,sr as D,st as O,t as k,ut as A,xs as j}from"./StatCard-p_Ke8o9_.js";var M=e(t(),1),N=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,P=e=>b(Math.floor(N(e))),F=(e,t)=>t>0?Math.min(1,N(e)/t):0,I=e=>`+${b(Math.round((N(e)-1)*1e3)/10)}%`,L=e=>`×${b(Math.round(N(e)*100)/100)}`,R=e=>p(e),z=e=>{let t=n(N(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),r=C(e),i=m(e),a=x(e);return{purge:t,playtime:r,stars:i,streak:a,total:t*r*i*a}},B=()=>l.filter(e=>!e.platformDependent),V=e=>({reached:o.filter(t=>N(e.owned?.[t.id])>0||N(e.purchased?.[t.id])>0),completedLevels:o.reduce((t,n)=>t+Math.max(0,N(e.purchaseLevels?.[n.id]??1)-1),0)}),H=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=N(e?.attempts)})}),{wins:t,attempts:n}},U=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:w(e.activePlaySeconds)},R(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:P(R(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:P(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:P(c(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:L(z(e).total)}],W=e=>{let t=R(e),n=N(e.era?.count),a=e.achievements?.counters??{},c=!!e.intro?.mainGameUnlocked,l=[];if(l.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:w(e.activePlaySeconds)},...t>0?[{id:`cycle`,label:`This Purge`,value:w(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:w(D(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:w(e.challenges.activeSeconds)}]:[]]}),c){let{reached:t,completedLevels:n}=V(e),a=N(e.resources?.[r]),c=t[t.length-1],u=v(e),d=s(a,i(e));l.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:O(a)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${b(d)}%`,progress:d/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${o.length}`,progress:F(t.length,o.length)},{id:`highestTier`,label:`Top tier`,value:c?c.name:`—`},{id:`levels`,label:`Levels completed`,value:P(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${P(e.globalTickspeedMultiplier)}`}]:[],...N(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:P(e.scaleUpCount)}]:[],...u===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${P(u)}`}]]})}if(l.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:P(a.pings)},{id:`capacity`,label:`Capacity`,value:A(N(e.intro?.capacity),h(N(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${E(e)}/${d()}`,progress:F(E(e),d())},{id:`flushed`,label:`Pools flushed`,value:`${f(e)}/${d()}`,progress:F(f(e),d())},{id:`reformats`,label:`Reformats`,value:P(a.reformats)}]}),t>0){let n=e.prestigeMuseum?.history?.[0];l.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:P(t)},{id:`points`,label:`Purge Points`,value:`${P(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${P(e.purge?.highestAward)} PP`},...n?[{id:`last`,label:`Last award`,value:`${P(n.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${P(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:g(e)?`On`:`Locked`},...N(a.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:P(a.handsFreePurges)}]:[]]})}if(e.computeFlops?.pageUnlocked){let t=y.reduce((t,n)=>t+N(e.computeFlops?.owned?.[n.id]),0),n=y.filter(t=>N(e.computeFlops?.owned?.[t.id])>0).length;l.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:S(T(e))},{id:`units`,label:`Units owned`,value:P(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${y.length}`,progress:F(n,y.length)}]})}if(n>0&&l.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:P(n)},{id:`kernels`,label:`Kernels`,value:P(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:P(Math.max(N(a.kernelsEarned),N(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:P(e.hyperscalerCount)}]}),t>0){let t=[...j].filter(t=>e.challenges?.completed?.[t]).length,n=H(e);l.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${j.size}`,progress:F(t,j.size)},{id:`entered`,label:`Runs started`,value:P(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Trial wins`,value:P(n.wins)},{id:`dailyStreak`,label:`Trial streak`,value:P(e.daily?.streak)},{id:`dailyAttempts`,label:`Trial attempts`,value:P(n.attempts)}]})}let u=B(),p=u.filter(t=>_(e,t.id)).length,m=z(e);return l.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${p}/${u.length}`,progress:F(p,u.length)},{id:`stars`,label:`Star bonus`,value:I(m.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:L(m.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:I(m.playtime)}]:[],...m.streak>1?[{id:`trialStreak`,label:`Trial bonus`,value:I(m.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:L(m.total),wide:!0}]}),l},G=a(),K=u.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,q=u.h1`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.5rem;
  margin: 0;
  text-align: center;
`,J=u.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Y=u(k)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,X=u.span`
  font-size: 1.4rem;
  line-height: 1;
`,Z=u.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,Q=u.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,$=u(k)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,ee=u.button`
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
`,te=u.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ne=u.div`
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
`,re=u.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,ie=({game:e})=>{let{state:t}=e,[n,r]=(0,M.useState)({}),i=U(t),a=W(t);return(0,G.jsxs)(K,{"aria-label":`stats page`,children:[(0,G.jsx)(q,{children:`Stats`}),(0,G.jsx)(J,{"aria-label":`stats overview`,children:i.map(e=>(0,G.jsxs)(Y,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,G.jsx)(X,{"aria-hidden":`true`,children:e.icon}),(0,G.jsx)(Z,{children:e.value}),(0,G.jsx)(Q,{children:e.label})]},e.id))}),a.map(e=>{let t=!n[e.id];return(0,G.jsx)(ae,{open:t,section:e,onToggle:()=>r(t=>({...t,[e.id]:!t[e.id]}))},e.id)})]})},ae=({section:e,open:t,onToggle:n})=>(0,G.jsxs)($,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,G.jsxs)(ee,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,G.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,G.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,G.jsx)(te,{children:e.stats.map(t=>(0,G.jsxs)(ne,{$wide:t.wide,children:[(0,G.jsx)(`dt`,{children:t.label}),(0,G.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,G.jsx)(re,{$tone:e.tone,"aria-hidden":`true`,children:(0,G.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]});export{ie as default};