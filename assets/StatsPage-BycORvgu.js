import{Bn as e,Cn as t,Dn as n,E as r,Fn as i,Ft as a,Hn as o,Ht as s,Ir as c,Kr as l,Mn as u,Qr as d,Qt as f,Rr as p,Sn as m,Tn as h,Ut as g,Vt as _,Xr as ee,Yr as v,Zn as y,ai as b,dn as x,ii as S,ir as C,jn as w,lr as T,mn as E,pn as D,qt as O,rr as k,tr as A,wn as j,xr as M,y as N}from"./index-CMVcGt_6.js";var P=b(S(),1),F=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,I=e=>k(Math.floor(F(e))),L=(e,t)=>t>0?Math.min(1,F(e)/t):0,R=e=>`+${k(Math.round((F(e)-1)*1e3)/10)}%`,z=e=>`×${k(Math.round(F(e)*100)/100)}`,B=e=>m(e),V=e=>{let t=w(F(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),r=n(e),i=O(e),a=E(e);return{purge:t,playtime:r,stars:i,streak:a,total:t*r*i*a}},H=()=>T.filter(e=>!e.platformDependent),U=e=>({reached:l.filter(t=>F(e.owned?.[t.id])>0||F(e.purchased?.[t.id])>0),completedLevels:l.reduce((t,n)=>t+Math.max(0,F(e.purchaseLevels?.[n.id]??1)-1),0)}),W=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=F(e?.attempts)})}),{wins:t,attempts:n}},G=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:g(e.activePlaySeconds)},B(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:I(B(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:I(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:I(f(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:z(V(e).total)}],K=n=>{let r=B(n),a=F(n.era?.count),d=n.achievements?.counters??{},f=!!n.intro?.mainGameUnlocked,m=[];if(m.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:g(n.activePlaySeconds)},...r>0?[{id:`cycle`,label:`This Purge`,value:g(n.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:g(t(n))},...n.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:g(n.challenges.activeSeconds)}]:[]]}),f){let{reached:e,completedLevels:t}=U(n),r=F(n.resources?.[p]),i=e[e.length-1],a=h(n),o=u(r,A(n));m.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:C(r)},{id:`googol`,label:n.challenges?.active?`To goal`:`To Googol`,value:`${k(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${l.length}`,progress:L(e.length,l.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:I(t)},...n.globalTickspeedMultiplier!==null&&n.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${I(n.globalTickspeedMultiplier)}`}]:[],...F(n.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:I(n.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${I(a)}`}]]})}if(m.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:I(d.pings)},{id:`capacity`,label:`Capacity`,value:s(F(n.intro?.capacity),j(F(n.intro?.capacity),!!n.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${e(n)}/${i()}`,progress:L(e(n),i())},{id:`flushed`,label:`Pools flushed`,value:`${x(n)}/${i()}`,progress:L(x(n),i())},{id:`reformats`,label:`Reformats`,value:I(d.reformats)}]}),r>0){let e=n.prestigeMuseum?.history?.[0];m.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:I(r)},{id:`points`,label:`Purge Points`,value:`${I(n.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${I(n.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${I(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${I(n.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:y(n)?`On`:`Locked`},...F(d.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:I(d.handsFreePurges)}]:[]]})}let b=v(n);if(b.length>0&&m.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:b.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:b.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${I(e.number)}`:``}`,value:ee(e?.seconds)?g(e.seconds):`Not recorded`,wide:!0}))}),n.computeFlops?.pageUnlocked){let e=M.reduce((e,t)=>e+F(n.computeFlops?.owned?.[t.id]),0),t=M.filter(e=>F(n.computeFlops?.owned?.[e.id])>0).length;m.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:_(D(n))},{id:`units`,label:`Units owned`,value:I(e)},{id:`tiers`,label:`Tiers owned`,value:`${t}/${M.length}`,progress:L(t,M.length)}]})}if(a>0&&m.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:I(a)},{id:`kernels`,label:`Kernels`,value:I(n.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:I(Math.max(F(d.kernelsEarned),F(n.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:I(n.hyperscalerCount)}]}),r>0){let e=[...c].filter(e=>n.challenges?.completed?.[e]).length,t=W(n);m.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${c.size}`,progress:L(e,c.size)},{id:`entered`,label:`Runs started`,value:I(n.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:I(t.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:I(n.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:I(t.attempts)}]})}let S=H(),w=S.filter(e=>o(n,e.id)).length,T=V(n);return m.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${w}/${S.length}`,progress:L(w,S.length)},{id:`stars`,label:`Star bonus`,value:R(T.stars)},...n.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:z(T.purge)}]:[],...n.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:R(T.playtime)}]:[],...T.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:R(T.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:z(T.total),wide:!0}]}),m},q=a(),J=d.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,Y=d.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=d(N)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Z=d.span`
  font-size: 1.4rem;
  line-height: 1;
`,Q=d.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=d.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,te=d(N)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,ne=d.button`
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
`,re=d.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ie=d.div`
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
`,ae=d.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,oe=({game:e})=>{let{state:t}=e,[n,i]=(0,P.useState)({}),a=G(t),o=K(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(r,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:a.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(se,{open:t,section:e,onToggle:()=>i(n=>({...n,[e.id]:!t}))},e.id)})]})},se=({section:e,open:t,onToggle:n})=>(0,q.jsxs)(te,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsxs)(ne,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(re,{children:e.stats.map(t=>(0,q.jsxs)(ie,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(ae,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})]});export{oe as default};