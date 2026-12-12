import{Bn as e,Cn as t,Dn as n,E as r,Fn as i,Ft as a,Hn as o,Ht as s,Ir as c,Kr as l,Mn as u,Qt as d,Rr as f,Sn as p,Tn as m,Ut as h,Vt as g,Xr as _,Zn as v,dn as y,ir as b,jn as x,lr as S,mn as C,ni as w,pn as T,qt as E,ri as D,rr as O,tr as k,wn as A,xr as j,y as M}from"./index-TWzGVyO2.js";var N=D(w(),1),P=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,F=e=>O(Math.floor(P(e))),I=(e,t)=>t>0?Math.min(1,P(e)/t):0,L=e=>`+${O(Math.round((P(e)-1)*1e3)/10)}%`,R=e=>`×${O(Math.round(P(e)*100)/100)}`,z=e=>p(e),B=e=>{let t=x(P(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),r=n(e),i=E(e),a=C(e);return{purge:t,playtime:r,stars:i,streak:a,total:t*r*i*a}},V=()=>S.filter(e=>!e.platformDependent),H=e=>({reached:l.filter(t=>P(e.owned?.[t.id])>0||P(e.purchased?.[t.id])>0),completedLevels:l.reduce((t,n)=>t+Math.max(0,P(e.purchaseLevels?.[n.id]??1)-1),0)}),U=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=P(e?.attempts)})}),{wins:t,attempts:n}},W=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:h(e.activePlaySeconds)},z(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:F(z(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:F(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:F(d(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:R(B(e).total)}],G=n=>{let r=z(n),a=P(n.era?.count),d=n.achievements?.counters??{},p=!!n.intro?.mainGameUnlocked,_=[];if(_.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:h(n.activePlaySeconds)},...r>0?[{id:`cycle`,label:`This Purge`,value:h(n.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:h(t(n))},...n.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:h(n.challenges.activeSeconds)}]:[]]}),p){let{reached:e,completedLevels:t}=H(n),r=P(n.resources?.[f]),i=e[e.length-1],a=m(n),o=u(r,k(n));_.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:b(r)},{id:`googol`,label:n.challenges?.active?`To goal`:`To Googol`,value:`${O(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${l.length}`,progress:I(e.length,l.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:F(t)},...n.globalTickspeedMultiplier!==null&&n.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${F(n.globalTickspeedMultiplier)}`}]:[],...P(n.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:F(n.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${F(a)}`}]]})}if(_.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:F(d.pings)},{id:`capacity`,label:`Capacity`,value:s(P(n.intro?.capacity),A(P(n.intro?.capacity),!!n.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${e(n)}/${i()}`,progress:I(e(n),i())},{id:`flushed`,label:`Pools flushed`,value:`${y(n)}/${i()}`,progress:I(y(n),i())},{id:`reformats`,label:`Reformats`,value:F(d.reformats)}]}),r>0){let e=n.prestigeMuseum?.history?.[0];_.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:F(r)},{id:`points`,label:`Purge Points`,value:`${F(n.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${F(n.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${F(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${F(n.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:v(n)?`On`:`Locked`},...P(d.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:F(d.handsFreePurges)}]:[]]})}if(n.computeFlops?.pageUnlocked){let e=j.reduce((e,t)=>e+P(n.computeFlops?.owned?.[t.id]),0),t=j.filter(e=>P(n.computeFlops?.owned?.[e.id])>0).length;_.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:g(T(n))},{id:`units`,label:`Units owned`,value:F(e)},{id:`tiers`,label:`Tiers owned`,value:`${t}/${j.length}`,progress:I(t,j.length)}]})}if(a>0&&_.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:F(a)},{id:`kernels`,label:`Kernels`,value:F(n.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:F(Math.max(P(d.kernelsEarned),P(n.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:F(n.hyperscalerCount)}]}),r>0){let e=[...c].filter(e=>n.challenges?.completed?.[e]).length,t=U(n);_.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${c.size}`,progress:I(e,c.size)},{id:`entered`,label:`Runs started`,value:F(n.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:F(t.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:F(n.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:F(t.attempts)}]})}let x=V(),S=x.filter(e=>o(n,e.id)).length,C=B(n);return _.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${S}/${x.length}`,progress:I(S,x.length)},{id:`stars`,label:`Star bonus`,value:L(C.stars)},...n.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:R(C.purge)}]:[],...n.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:L(C.playtime)}]:[],...C.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:L(C.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:R(C.total),wide:!0}]}),_},K=a(),q=_.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,J=_.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Y=_(M)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,X=_.span`
  font-size: 1.4rem;
  line-height: 1;
`,Z=_.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,Q=_.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,$=_(M)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,ee=_.button`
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
`,ie=({game:e})=>{let{state:t}=e,[n,i]=(0,N.useState)({}),a=W(t),o=G(t);return(0,K.jsxs)(q,{"aria-label":`stats page`,children:[(0,K.jsx)(r,{title:`Game Statistics`}),(0,K.jsx)(J,{"aria-label":`stats overview`,children:a.map(e=>(0,K.jsxs)(Y,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,K.jsx)(X,{"aria-hidden":`true`,children:e.icon}),(0,K.jsx)(Z,{children:e.value}),(0,K.jsx)(Q,{children:e.label})]},e.id))}),o.map(e=>{let t=!n[e.id];return(0,K.jsx)(ae,{open:t,section:e,onToggle:()=>i(t=>({...t,[e.id]:!t[e.id]}))},e.id)})]})},ae=({section:e,open:t,onToggle:n})=>(0,K.jsxs)($,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,K.jsxs)(ee,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,K.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,K.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,K.jsx)(te,{children:e.stats.map(t=>(0,K.jsxs)(ne,{$wide:t.wide,children:[(0,K.jsx)(`dt`,{children:t.label}),(0,K.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,K.jsx)(re,{$tone:e.tone,"aria-hidden":`true`,children:(0,K.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]});export{ie as default};