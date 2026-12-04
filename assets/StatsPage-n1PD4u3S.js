import{r as e,t}from"./react-DvXU6kJ2.js";import{Bo as n,Ls as r,Nr as i,Ns as a,Po as o,Ur as s,Ut as c,_s as l,an as u,es as d,fr as f,ir as p,kr as m,ks as h,la as g,nn as _,nt as v,oi as y,or as b,ot as x,pt as S,sr as C,st as w,t as T,ui as E,ur as D,ut as O,wt as k,ys as A,yt as j}from"./StatCard-3ZDrd-mr.js";var M=e(t(),1),N=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,P=e=>v(Math.floor(N(e))),F=(e,t)=>t>0?Math.min(1,N(e)/t):0,I=e=>`+${v(Math.round((N(e)-1)*1e3)/10)}%`,L=e=>`×${v(Math.round(N(e)*100)/100)}`,R=e=>p(e),z=e=>{let t=m(N(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=f(e),r=j(e),i=u(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},B=()=>n.filter(e=>!e.platformDependent),V=e=>({reached:h.filter(t=>N(e.owned?.[t.id])>0||N(e.purchased?.[t.id])>0),completedLevels:h.reduce((t,n)=>t+Math.max(0,N(e.purchaseLevels?.[n.id]??1)-1),0)}),H=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=N(e?.attempts)})}),{wins:t,attempts:n}},U=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:S(e.activePlaySeconds)},R(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:P(R(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:P(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:P(k(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:L(z(e).total)}],W=e=>{let t=R(e),n=N(e.era?.count),r=e.achievements?.counters??{},a=!!e.intro?.mainGameUnlocked,u=[];if(u.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:S(e.activePlaySeconds)},...t>0?[{id:`cycle`,label:`This Purge`,value:S(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:S(b(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:S(e.challenges.activeSeconds)}]:[]]}),a){let{reached:t,completedLevels:n}=V(e),r=N(e.resources?.[A]),a=t[t.length-1],s=D(e),c=i(r,o(e));u.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:w(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${v(c)}%`,progress:c/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${h.length}`,progress:F(t.length,h.length)},{id:`highestTier`,label:`Top tier`,value:a?a.name:`—`},{id:`levels`,label:`Levels completed`,value:P(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${P(e.globalTickspeedMultiplier)}`}]:[],...N(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:P(e.scaleUpCount)}]:[],...s===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${P(s)}`}]]})}if(u.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:P(r.pings)},{id:`capacity`,label:`Capacity`,value:O(N(e.intro?.capacity),C(N(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${y(e)}/${s()}`,progress:F(y(e),s())},{id:`flushed`,label:`Pools flushed`,value:`${c(e)}/${s()}`,progress:F(c(e),s())},{id:`reformats`,label:`Reformats`,value:P(r.reformats)}]}),t>0){let n=e.prestigeMuseum?.history?.[0];u.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:P(t)},{id:`points`,label:`Purge Points`,value:`${P(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${P(e.purge?.highestAward)} PP`},...n?[{id:`last`,label:`Last award`,value:`${P(n.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${P(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:g(e)?`On`:`Locked`},...N(r.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:P(r.handsFreePurges)}]:[]]})}if(e.computeFlops?.pageUnlocked){let t=d.reduce((t,n)=>t+N(e.computeFlops?.owned?.[n.id]),0),n=d.filter(t=>N(e.computeFlops?.owned?.[t.id])>0).length;u.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:x(_(e))},{id:`units`,label:`Units owned`,value:P(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${d.length}`,progress:F(n,d.length)}]})}if(n>0&&u.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:P(n)},{id:`kernels`,label:`Kernels`,value:P(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:P(Math.max(N(r.kernelsEarned),N(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:P(e.hyperscalerCount)}]}),t>0){let t=[...l].filter(t=>e.challenges?.completed?.[t]).length,n=H(e);u.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${l.size}`,progress:F(t,l.size)},{id:`entered`,label:`Runs started`,value:P(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Trial wins`,value:P(n.wins)},{id:`dailyStreak`,label:`Trial streak`,value:P(e.daily?.streak)},{id:`dailyAttempts`,label:`Trial attempts`,value:P(n.attempts)}]})}let f=B(),p=f.filter(t=>E(e,t.id)).length,m=z(e);return u.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${p}/${f.length}`,progress:F(p,f.length)},{id:`stars`,label:`Star bonus`,value:I(m.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:L(m.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:I(m.playtime)}]:[],...m.streak>1?[{id:`trialStreak`,label:`Trial bonus`,value:I(m.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:L(m.total),wide:!0}]}),u},G=a(),K=r.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,q=r.h1`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.5rem;
  margin: 0;
  text-align: center;
`,J=r.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Y=r(T)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,X=r.span`
  font-size: 1.4rem;
  line-height: 1;
`,Z=r.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,Q=r.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,$=r(T)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,ee=r.button`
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
`,te=r.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ne=r.div`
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
`,re=r.div`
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