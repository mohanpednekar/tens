import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./react-DlmbjZJV.js";import{t as n}from"./StatCard-BIQ3sbwM.js";import{Cr as r,Go as i,Gs as a,Lt as o,Mt as s,Qo as c,St as l,Ti as u,Tr as d,Us as f,Wr as p,Xo as m,ac as h,bi as g,br as _,fc as v,g as y,hn as b,ma as x,n as S,nn as C,qr as w,ri as T,rs as E,vr as D,vs as O,wt as k,yn as A,yr as j,yt as M}from"./PageHeader-zA4-07s7.js";var N=e(t(),1),P=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,F=e=>m(Math.floor(P(e))),I=(e,t)=>t>0?Math.min(1,P(e)/t):0,L=e=>`+${m(Math.round((P(e)-1)*1e3)/10)}%`,R=e=>`×${m(Math.round(P(e)*100)/100)}`,z=e=>D(e),B=e=>{let t=p(P(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=d(e),r=s(e),i=A(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},V=()=>E.filter(e=>!e.platformDependent),H=e=>({reached:h.filter(t=>P(e.owned?.[t.id])>0||P(e.purchased?.[t.id])>0),completedLevels:h.reduce((t,n)=>t+Math.max(0,P(e.purchaseLevels?.[n.id]??1)-1),0)}),U=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=P(e?.attempts)})}),{wins:t,attempts:n}},W=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:k(e.activePlaySeconds)},z(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:F(z(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:F(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:F(o(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:R(B(e).total)}],G=e=>{let t=z(e),n=P(e.era?.count),o=e.achievements?.counters??{},s=!!e.intro?.mainGameUnlocked,d=[];if(d.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:k(e.activePlaySeconds)},...t>0?[{id:`cycle`,label:`This Purge`,value:k(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:k(j(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:k(e.challenges.activeSeconds)}]:[]]}),s){let{reached:t,completedLevels:n}=H(e),o=P(e.resources?.[a]),s=t[t.length-1],l=r(e),u=w(o,i(e));d.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:c(o)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${m(u)}%`,progress:u/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${h.length}`,progress:I(t.length,h.length)},{id:`highestTier`,label:`Top tier`,value:s?s.name:`—`},{id:`levels`,label:`Levels completed`,value:F(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${F(e.globalTickspeedMultiplier)}`}]:[],...P(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:F(e.scaleUpCount)}]:[],...l===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${F(l)}`}]]})}if(d.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:F(o.pings)},{id:`capacity`,label:`Capacity`,value:l(P(e.intro?.capacity),_(P(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${g(e)}/${T()}`,progress:I(g(e),T())},{id:`flushed`,label:`Pools flushed`,value:`${C(e)}/${T()}`,progress:I(C(e),T())},{id:`reformats`,label:`Reformats`,value:F(o.reformats)}]}),t>0){let n=e.prestigeMuseum?.history?.[0];d.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:F(t)},{id:`points`,label:`Purge Points`,value:`${F(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${F(e.purge?.highestAward)} PP`},...n?[{id:`last`,label:`Last award`,value:`${F(n.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${F(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:x(e)?`On`:`Locked`},...P(o.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:F(o.handsFreePurges)}]:[]]})}if(e.computeFlops?.pageUnlocked){let t=O.reduce((t,n)=>t+P(e.computeFlops?.owned?.[n.id]),0),n=O.filter(t=>P(e.computeFlops?.owned?.[t.id])>0).length;d.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:M(b(e))},{id:`units`,label:`Units owned`,value:F(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${O.length}`,progress:I(n,O.length)}]})}if(n>0&&d.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:F(n)},{id:`kernels`,label:`Kernels`,value:F(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:F(Math.max(P(o.kernelsEarned),P(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:F(e.hyperscalerCount)}]}),t>0){let t=[...f].filter(t=>e.challenges?.completed?.[t]).length,n=U(e);d.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${f.size}`,progress:I(t,f.size)},{id:`entered`,label:`Runs started`,value:F(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:F(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:F(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:F(n.attempts)}]})}let p=V(),v=p.filter(t=>u(e,t.id)).length,y=B(e);return d.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${v}/${p.length}`,progress:I(v,p.length)},{id:`stars`,label:`Star bonus`,value:L(y.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:R(y.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:L(y.playtime)}]:[],...y.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:L(y.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:R(y.total),wide:!0}]}),d},K=y(),q=v.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,J=v.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Y=v(n)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,X=v.span`
  font-size: 1.4rem;
  line-height: 1;
`,Z=v.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,Q=v.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,$=v(n)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,ee=v.button`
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
`,te=v.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ne=v.div`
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
`,re=v.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,ie=({game:e})=>{let{state:t}=e,[n,r]=(0,N.useState)({}),i=W(t),a=G(t);return(0,K.jsxs)(q,{"aria-label":`stats page`,children:[(0,K.jsx)(S,{title:`Game Statistics`}),(0,K.jsx)(J,{"aria-label":`stats overview`,children:i.map(e=>(0,K.jsxs)(Y,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,K.jsx)(X,{"aria-hidden":`true`,children:e.icon}),(0,K.jsx)(Z,{children:e.value}),(0,K.jsx)(Q,{children:e.label})]},e.id))}),a.map(e=>{let t=!n[e.id];return(0,K.jsx)(ae,{open:t,section:e,onToggle:()=>r(t=>({...t,[e.id]:!t[e.id]}))},e.id)})]})},ae=({section:e,open:t,onToggle:n})=>(0,K.jsxs)($,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,K.jsxs)(ee,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,K.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,K.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,K.jsx)(te,{children:e.stats.map(t=>(0,K.jsxs)(ne,{$wide:t.wide,children:[(0,K.jsx)(`dt`,{children:t.label}),(0,K.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,K.jsx)(re,{$tone:e.tone,"aria-hidden":`true`,children:(0,K.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]});export{ie as default};