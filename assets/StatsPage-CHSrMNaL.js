import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ei as t,Fr as n,G as r,Gn as i,Jn as a,Kn as o,Or as s,Pr as c,R as l,Rn as u,Tr as d,Ui as f,Vi as p,Vn as m,Xr as ee,Yr as h,Zi as g,Zn as _,_r as v,aa as y,cr as b,hn as x,hr as S,mi as C,mn as w,ni as T,nr as E,qn as te,qr as D,ta as O,ti as k,tr as A,ui as j,wn as M,yn as N}from"./index-DaqgQGLU.js";var P=e(y(),1),F=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,I=e=>h(Math.floor(F(e))),L=(e,t)=>t>0?Math.min(1,F(e)/t):0,R=e=>`+${h(Math.round((F(e)-1)*1e3)/10)}%`,z=e=>`×${h(Math.round(F(e)*100)/100)}`,B=e=>i(e),V=e=>{let t=A(F(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=_(e),r=N(e),i=m(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},H=()=>C.filter(e=>!e.platformDependent),U=e=>({reached:g.filter(t=>F(e.owned?.[t.id])>0||F(e.purchased?.[t.id])>0),completedLevels:g.reduce((t,n)=>t+Math.max(0,F(e.purchaseLevels?.[n.id]??1)-1),0)}),W=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=F(e?.attempts)})}),{wins:t,attempts:n}},G=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:x(e.activePlaySeconds)},B(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:I(B(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:I(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:I(M(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:z(V(e).total)}],K=e=>{let r=B(e),i=F(e.era?.count),l=e.achievements?.counters??{},m=!!e.intro?.mainGameUnlocked,_=[];if(_.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:x(e.activePlaySeconds)},...r>0?[{id:`cycle`,label:`This Purge`,value:x(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:x(o(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:x(e.challenges.activeSeconds)}]:[]]}),m){let{reached:t,completedLevels:n}=U(e),r=F(e.resources?.[f]),i=t[t.length-1],o=a(e),s=E(r,D(e));_.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:ee(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${h(s)}%`,progress:s/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${g.length}`,progress:L(t.length,g.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:I(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${I(e.globalTickspeedMultiplier)}`}]:[],...F(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:I(e.scaleUpCount)}]:[],...o===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${I(o)}`}]]})}let y=s(e)?S(e):0;if(_.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:I(l.pings)},{id:`capacity`,label:`Capacity`,value:w(F(e.intro?.capacity),te(F(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${y}/${b()}`,progress:L(y,b())},{id:`flushed`,label:`Pools flushed`,value:`${u(e)}/${b()}`,progress:L(u(e),b())},{id:`reformats`,label:`Reformats`,value:I(l.reformats)}]}),r>0){let t=e.prestigeMuseum?.history?.[0];_.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:I(r)},{id:`points`,label:`Purge Points`,value:`${I(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${I(e.purge?.highestAward)} PP`},...t?[{id:`last`,label:`Last award`,value:`${I(t.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${I(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:d(e)?`On`:`Locked`},...F(l.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:I(l.handsFreePurges)}]:[]]})}let C=k(e);if(C.length>0&&_.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:C.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:C.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${I(e.number)}`:``}`,value:T(e?.seconds)?x(e.seconds):`Not recorded`,wide:!0}))}),e.computeFlops?.pageUnlocked){let r=t.reduce((t,n)=>t+F(e.computeFlops?.owned?.[n.id]),0),i=t.filter(t=>F(e.computeFlops?.owned?.[t.id])>0).length;_.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:c(n(e))},{id:`units`,label:`Units owned`,value:I(r)},{id:`tiers`,label:`Tiers owned`,value:`${i}/${t.length}`,progress:L(i,t.length)}]})}if(i>0&&_.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:I(i)},{id:`kernels`,label:`Kernels`,value:I(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:I(Math.max(F(l.kernelsEarned),F(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:I(e.hyperscalerCount)}]}),r>0){let t=[...p].filter(t=>e.challenges?.completed?.[t]).length,n=W(e);_.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${p.size}`,progress:L(t,p.size)},{id:`entered`,label:`Runs started`,value:I(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:I(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:I(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:I(n.attempts)}]})}let O=H(),A=O.filter(t=>v(e,t.id)).length,j=V(e);return _.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${A}/${O.length}`,progress:L(A,O.length)},{id:`stars`,label:`Star bonus`,value:R(j.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:z(j.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:R(j.playtime)}]:[],...j.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:R(j.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:z(j.total),wide:!0}]}),_},q=j(),J=O.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Y=O.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=O(l)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Z=O.span`
  font-size: 1.4rem;
  line-height: 1;
`,Q=O.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=O.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=O(l)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,re=O.h2`
  margin: 0;
`,ie=O.button`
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
`,ae=O.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,oe=O.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,se=O.div`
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
`,ce=O.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,le=({game:e})=>{let{state:t}=e,[n,i]=(0,P.useState)({}),a=G(t),o=K(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(r,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:a.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(ue,{open:t,section:e,onToggle:()=>i(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,P.useId)();return(0,q.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsx)(re,{children:(0,q.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,q.jsx)(ae,{id:r,hidden:!t,children:t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(oe,{children:e.stats.map(t=>(0,q.jsxs)(se,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};