import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-BvSMD2uo.js";import{Ei as r,Er as i,Hs as a,Jr as o,Lt as s,Mt as c,St as l,Wo as u,Wr as d,Ws as f,Yo as p,Zo as m,_s as h,br as g,dc as _,g as v,hn as y,ic as b,ii as x,ma as S,n as C,nn as w,ns as T,vr as E,wr as D,wt as O,xi as k,xr as A,yn as j,yt as M}from"./PageHeader-D-giXp2r.js";var N=e(t(),1),P=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,F=e=>p(Math.floor(P(e))),I=(e,t)=>t>0?Math.min(1,P(e)/t):0,L=e=>`+${p(Math.round((P(e)-1)*1e3)/10)}%`,R=e=>`×${p(Math.round(P(e)*100)/100)}`,z=e=>E(e),B=e=>{let t=d(P(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=i(e),r=c(e),a=j(e);return{purge:t,playtime:n,stars:r,streak:a,total:t*n*r*a}},V=()=>T.filter(e=>!e.platformDependent),H=e=>({reached:b.filter(t=>P(e.owned?.[t.id])>0||P(e.purchased?.[t.id])>0),completedLevels:b.reduce((t,n)=>t+Math.max(0,P(e.purchaseLevels?.[n.id]??1)-1),0)}),ee=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=P(e?.attempts)})}),{wins:t,attempts:n}},U=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:O(e.activePlaySeconds)},z(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:F(z(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:F(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:F(s(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:R(B(e).total)}],W=e=>{let t=z(e),n=P(e.era?.count),i=e.achievements?.counters??{},s=!!e.intro?.mainGameUnlocked,c=[];if(c.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:O(e.activePlaySeconds)},...t>0?[{id:`cycle`,label:`This Purge`,value:O(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:O(g(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:O(e.challenges.activeSeconds)}]:[]]}),s){let{reached:t,completedLevels:n}=H(e),r=P(e.resources?.[f]),i=t[t.length-1],a=D(e),s=o(r,u(e));c.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:m(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${p(s)}%`,progress:s/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${b.length}`,progress:I(t.length,b.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:F(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${F(e.globalTickspeedMultiplier)}`}]:[],...P(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:F(e.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${F(a)}`}]]})}if(c.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:F(i.pings)},{id:`capacity`,label:`Capacity`,value:l(P(e.intro?.capacity),A(P(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${k(e)}/${x()}`,progress:I(k(e),x())},{id:`flushed`,label:`Pools flushed`,value:`${w(e)}/${x()}`,progress:I(w(e),x())},{id:`reformats`,label:`Reformats`,value:F(i.reformats)}]}),t>0){let n=e.prestigeMuseum?.history?.[0];c.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:F(t)},{id:`points`,label:`Purge Points`,value:`${F(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${F(e.purge?.highestAward)} PP`},...n?[{id:`last`,label:`Last award`,value:`${F(n.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${F(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:S(e)?`On`:`Locked`},...P(i.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:F(i.handsFreePurges)}]:[]]})}if(e.computeFlops?.pageUnlocked){let t=h.reduce((t,n)=>t+P(e.computeFlops?.owned?.[n.id]),0),n=h.filter(t=>P(e.computeFlops?.owned?.[t.id])>0).length;c.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:M(y(e))},{id:`units`,label:`Units owned`,value:F(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${h.length}`,progress:I(n,h.length)}]})}if(n>0&&c.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:F(n)},{id:`kernels`,label:`Kernels`,value:F(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:F(Math.max(P(i.kernelsEarned),P(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:F(e.hyperscalerCount)}]}),t>0){let t=[...a].filter(t=>e.challenges?.completed?.[t]).length,n=ee(e);c.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${a.size}`,progress:I(t,a.size)},{id:`entered`,label:`Runs started`,value:F(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:F(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:F(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:F(n.attempts)}]})}let d=V(),_=d.filter(t=>r(e,t.id)).length,v=B(e);return c.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${_}/${d.length}`,progress:I(_,d.length)},{id:`stars`,label:`Star bonus`,value:L(v.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:R(v.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:L(v.playtime)}]:[],...v.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:L(v.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:R(v.total),wide:!0}]}),c},G=v(),K=_.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,q=_.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,J=_(n)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Y=_.span`
  font-size: 1.4rem;
  line-height: 1;
`,X=_.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,Z=_.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,Q=_(n)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,$=_.button`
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
`,te=_.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ne=_.div`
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
`,re=_.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,ie=({game:e})=>{let{state:t}=e,[n,r]=(0,N.useState)({}),i=U(t),a=W(t);return(0,G.jsxs)(K,{"aria-label":`stats page`,children:[(0,G.jsx)(C,{title:`Game Statistics`}),(0,G.jsx)(q,{"aria-label":`stats overview`,children:i.map(e=>(0,G.jsxs)(J,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,G.jsx)(Y,{"aria-hidden":`true`,children:e.icon}),(0,G.jsx)(X,{children:e.value}),(0,G.jsx)(Z,{children:e.label})]},e.id))}),a.map(e=>{let t=!n[e.id];return(0,G.jsx)(ae,{open:t,section:e,onToggle:()=>r(t=>({...t,[e.id]:!t[e.id]}))},e.id)})]})},ae=({section:e,open:t,onToggle:n})=>(0,G.jsxs)(Q,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,G.jsxs)($,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,G.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,G.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,G.jsx)(te,{children:e.stats.map(t=>(0,G.jsxs)(ne,{$wide:t.wide,children:[(0,G.jsx)(`dt`,{children:t.label}),(0,G.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,G.jsx)(re,{$tone:e.tone,"aria-hidden":`true`,children:(0,G.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]});export{ie as default};