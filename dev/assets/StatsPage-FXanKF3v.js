import{r as e,t}from"./react-DvXU6kJ2.js";import{Cs as n,Et as r,Fr as i,Go as a,Gr as o,Gt as s,Hs as c,Ks as l,Rs as u,Ts as d,ci as f,cr as p,fa as m,fi as h,fr as g,in as _,jr as v,lr as y,mr as b,nt as x,or as S,os as C,ot as w,pt as T,sn as E,st as D,t as O,ut as k,xt as A,zo as j}from"./StatCard-Buiopu9d.js";var M=e(t(),1),N=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,P=e=>x(Math.floor(N(e))),F=(e,t)=>t>0?Math.min(1,N(e)/t):0,I=e=>`+${x(Math.round((N(e)-1)*1e3)/10)}%`,L=e=>`×${x(Math.round(N(e)*100)/100)}`,R=e=>S(e),z=e=>{let t=v(N(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=b(e),r=A(e),i=E(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},B=()=>a.filter(e=>!e.platformDependent),V=e=>({reached:u.filter(t=>N(e.owned?.[t.id])>0||N(e.purchased?.[t.id])>0),completedLevels:u.reduce((t,n)=>t+Math.max(0,N(e.purchaseLevels?.[n.id]??1)-1),0)}),H=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=N(e?.attempts)})}),{wins:t,attempts:n}},U=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:T(e.activePlaySeconds)},R(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:P(R(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:P(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:P(r(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:L(z(e).total)}],W=e=>{let t=R(e),r=N(e.era?.count),a=e.achievements?.counters??{},c=!!e.intro?.mainGameUnlocked,l=[];if(l.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:T(e.activePlaySeconds)},...t>0?[{id:`cycle`,label:`This Purge`,value:T(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:T(p(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:T(e.challenges.activeSeconds)}]:[]]}),c){let{reached:t,completedLevels:n}=V(e),r=N(e.resources?.[d]),a=t[t.length-1],o=g(e),s=i(r,j(e));l.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:D(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${x(s)}%`,progress:s/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${u.length}`,progress:F(t.length,u.length)},{id:`highestTier`,label:`Top tier`,value:a?a.name:`—`},{id:`levels`,label:`Levels completed`,value:P(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${P(e.globalTickspeedMultiplier)}`}]:[],...N(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:P(e.scaleUpCount)}]:[],...o===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${P(o)}`}]]})}if(l.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:P(a.pings)},{id:`capacity`,label:`Capacity`,value:k(N(e.intro?.capacity),y(N(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${f(e)}/${o()}`,progress:F(f(e),o())},{id:`flushed`,label:`Pools flushed`,value:`${s(e)}/${o()}`,progress:F(s(e),o())},{id:`reformats`,label:`Reformats`,value:P(a.reformats)}]}),t>0){let n=e.prestigeMuseum?.history?.[0];l.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:P(t)},{id:`points`,label:`Purge Points`,value:`${P(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${P(e.purge?.highestAward)} PP`},...n?[{id:`last`,label:`Last award`,value:`${P(n.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${P(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:m(e)?`On`:`Locked`},...N(a.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:P(a.handsFreePurges)}]:[]]})}if(e.computeFlops?.pageUnlocked){let t=C.reduce((t,n)=>t+N(e.computeFlops?.owned?.[n.id]),0),n=C.filter(t=>N(e.computeFlops?.owned?.[t.id])>0).length;l.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:w(_(e))},{id:`units`,label:`Units owned`,value:P(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${C.length}`,progress:F(n,C.length)}]})}if(r>0&&l.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:P(r)},{id:`kernels`,label:`Kernels`,value:P(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:P(Math.max(N(a.kernelsEarned),N(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:P(e.hyperscalerCount)}]}),t>0){let t=[...n].filter(t=>e.challenges?.completed?.[t]).length,r=H(e);l.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${n.size}`,progress:F(t,n.size)},{id:`entered`,label:`Runs started`,value:P(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Trial wins`,value:P(r.wins)},{id:`dailyStreak`,label:`Trial streak`,value:P(e.daily?.streak)},{id:`dailyAttempts`,label:`Trial attempts`,value:P(r.attempts)}]})}let v=B(),b=v.filter(t=>h(e,t.id)).length,S=z(e);return l.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${b}/${v.length}`,progress:F(b,v.length)},{id:`stars`,label:`Star bonus`,value:I(S.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:L(S.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:I(S.playtime)}]:[],...S.streak>1?[{id:`trialStreak`,label:`Trial bonus`,value:I(S.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:L(S.total),wide:!0}]}),l},G=c(),K=l.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,q=l.h1`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.5rem;
  margin: 0;
  text-align: center;
`,J=l.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Y=l(O)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,X=l.span`
  font-size: 1.4rem;
  line-height: 1;
`,Z=l.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,Q=l.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,$=l(O)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,ee=l.button`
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
`,te=l.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ne=l.div`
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
`,re=l.div`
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