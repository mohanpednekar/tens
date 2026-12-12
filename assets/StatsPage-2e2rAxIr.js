import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./react-DlmbjZJV.js";import{t as n}from"./StatCard-CJOA6qG5.js";import{$a as r,Dc as i,En as a,Ki as o,Li as s,Ns as c,Pi as l,Uc as u,Vs as d,Xc as f,Xn as p,ci as m,cr as h,dr as g,gn as _,hi as v,jn as y,js as b,kc as x,ks as S,la as C,li as w,n as T,nc as E,pa as D,pi as O,pn as k,st as A,ui as j,vn as M}from"./PageHeader-ZezXIx08.js";var N=e(t(),1),P=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,F=e=>b(Math.floor(P(e))),I=(e,t)=>t>0?Math.min(1,P(e)/t):0,L=e=>`+${b(Math.round((P(e)-1)*1e3)/10)}%`,R=e=>`×${b(Math.round(P(e)*100)/100)}`,z=e=>m(e),B=e=>{let t=l(P(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=v(e),r=a(e),i=g(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},V=()=>d.filter(e=>!e.platformDependent),H=e=>({reached:u.filter(t=>P(e.owned?.[t.id])>0||P(e.purchased?.[t.id])>0),completedLevels:u.reduce((t,n)=>t+Math.max(0,P(e.purchaseLevels?.[n.id]??1)-1),0)}),ee=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=P(e?.attempts)})}),{wins:t,attempts:n}},U=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:M(e.activePlaySeconds)},z(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:F(z(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:F(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:F(y(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:R(B(e).total)}],W=e=>{let t=z(e),n=P(e.era?.count),a=e.achievements?.counters??{},l=!!e.intro?.mainGameUnlocked,d=[];if(d.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:M(e.activePlaySeconds)},...t>0?[{id:`cycle`,label:`This Purge`,value:M(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:M(w(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:M(e.challenges.activeSeconds)}]:[]]}),l){let{reached:t,completedLevels:n}=H(e),r=P(e.resources?.[x]),i=t[t.length-1],a=O(e),o=s(r,S(e));d.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:c(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${b(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${u.length}`,progress:I(t.length,u.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:F(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${F(e.globalTickspeedMultiplier)}`}]:[],...P(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:F(e.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${F(a)}`}]]})}if(d.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:F(a.pings)},{id:`capacity`,label:`Capacity`,value:_(P(e.intro?.capacity),j(P(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${C(e)}/${o()}`,progress:I(C(e),o())},{id:`flushed`,label:`Pools flushed`,value:`${p(e)}/${o()}`,progress:I(p(e),o())},{id:`reformats`,label:`Reformats`,value:F(a.reformats)}]}),t>0){let n=e.prestigeMuseum?.history?.[0];d.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:F(t)},{id:`points`,label:`Purge Points`,value:`${F(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${F(e.purge?.highestAward)} PP`},...n?[{id:`last`,label:`Last award`,value:`${F(n.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${F(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:r(e)?`On`:`Locked`},...P(a.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:F(a.handsFreePurges)}]:[]]})}if(e.computeFlops?.pageUnlocked){let t=E.reduce((t,n)=>t+P(e.computeFlops?.owned?.[n.id]),0),n=E.filter(t=>P(e.computeFlops?.owned?.[t.id])>0).length;d.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:k(h(e))},{id:`units`,label:`Units owned`,value:F(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${E.length}`,progress:I(n,E.length)}]})}if(n>0&&d.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:F(n)},{id:`kernels`,label:`Kernels`,value:F(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:F(Math.max(P(a.kernelsEarned),P(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:F(e.hyperscalerCount)}]}),t>0){let t=[...i].filter(t=>e.challenges?.completed?.[t]).length,n=ee(e);d.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${i.size}`,progress:I(t,i.size)},{id:`entered`,label:`Runs started`,value:F(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:F(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:F(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:F(n.attempts)}]})}let f=V(),m=f.filter(t=>D(e,t.id)).length,g=B(e);return d.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${m}/${f.length}`,progress:I(m,f.length)},{id:`stars`,label:`Star bonus`,value:L(g.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:R(g.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:L(g.playtime)}]:[],...g.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:L(g.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:R(g.total),wide:!0}]}),d},G=A(),K=f.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,q=f.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,J=f(n)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Y=f.span`
  font-size: 1.4rem;
  line-height: 1;
`,X=f.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,Z=f.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,Q=f(n)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,$=f.button`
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
`,te=f.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ne=f.div`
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
`,re=f.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,ie=({game:e})=>{let{state:t}=e,[n,r]=(0,N.useState)({}),i=U(t),a=W(t);return(0,G.jsxs)(K,{"aria-label":`stats page`,children:[(0,G.jsx)(T,{title:`Game Statistics`}),(0,G.jsx)(q,{"aria-label":`stats overview`,children:i.map(e=>(0,G.jsxs)(J,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,G.jsx)(Y,{"aria-hidden":`true`,children:e.icon}),(0,G.jsx)(X,{children:e.value}),(0,G.jsx)(Z,{children:e.label})]},e.id))}),a.map(e=>{let t=!n[e.id];return(0,G.jsx)(ae,{open:t,section:e,onToggle:()=>r(t=>({...t,[e.id]:!t[e.id]}))},e.id)})]})},ae=({section:e,open:t,onToggle:n})=>(0,G.jsxs)(Q,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,G.jsxs)($,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,G.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,G.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,G.jsx)(te,{children:e.stats.map(t=>(0,G.jsxs)(ne,{$wide:t.wide,children:[(0,G.jsx)(`dt`,{children:t.label}),(0,G.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,G.jsx)(re,{$tone:e.tone,"aria-hidden":`true`,children:(0,G.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]});export{ie as default};