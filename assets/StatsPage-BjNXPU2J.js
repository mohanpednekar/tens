import{$n as e,Cn as t,Dn as n,E as r,Er as i,Hn as a,Ht as o,Ln as s,Mn as c,Pt as l,Qt as u,Sn as d,Tn as ee,Ur as f,Ut as p,Vr as m,Vt as h,Wn as g,Zr as _,ci as v,dn as y,dr as te,fr as b,ir as x,jn as S,mn as C,mr as w,or as T,pn as E,qt as D,si as O,sr as k,ti as A,tr as j,wn as M,y as N}from"./index-BhvnvNQw.js";var P=v(O(),1),F=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,I=e=>T(Math.floor(F(e))),L=(e,t)=>t>0?Math.min(1,F(e)/t):0,R=e=>`+${T(Math.round((F(e)-1)*1e3)/10)}%`,z=e=>`×${T(Math.round(F(e)*100)/100)}`,B=e=>d(e),V=e=>{let t=S(F(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),r=n(e),i=D(e),a=C(e);return{purge:t,playtime:r,stars:i,streak:a,total:t*r*i*a}},H=()=>w.filter(e=>!e.platformDependent),U=e=>({reached:_.filter(t=>F(e.owned?.[t.id])>0||F(e.purchased?.[t.id])>0),completedLevels:_.reduce((t,n)=>t+Math.max(0,F(e.purchaseLevels?.[n.id]??1)-1),0)}),W=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=F(e?.attempts)})}),{wins:t,attempts:n}},G=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:p(e.activePlaySeconds)},B(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:I(B(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:I(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:I(u(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:z(V(e).total)}],K=n=>{let r=B(n),l=F(n.era?.count),u=n.achievements?.counters??{},d=!!n.intro?.mainGameUnlocked,v=[];if(v.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:p(n.activePlaySeconds)},...r>0?[{id:`cycle`,label:`This Purge`,value:p(n.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:p(t(n))},...n.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:p(n.challenges.activeSeconds)}]:[]]}),d){let{reached:e,completedLevels:t}=U(n),r=F(n.resources?.[f]),i=e[e.length-1],a=ee(n),o=c(r,x(n));v.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:k(r)},{id:`googol`,label:n.challenges?.active?`To goal`:`To Googol`,value:`${T(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${_.length}`,progress:L(e.length,_.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:I(t)},...n.globalTickspeedMultiplier!==null&&n.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${I(n.globalTickspeedMultiplier)}`}]:[],...F(n.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:I(n.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${I(a)}`}]]})}let S=j(n)?a(n):0;if(v.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:I(u.pings)},{id:`capacity`,label:`Capacity`,value:o(F(n.intro?.capacity),M(F(n.intro?.capacity),!!n.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${S}/${s()}`,progress:L(S,s())},{id:`flushed`,label:`Pools flushed`,value:`${y(n)}/${s()}`,progress:L(y(n),s())},{id:`reformats`,label:`Reformats`,value:I(u.reformats)}]}),r>0){let t=n.prestigeMuseum?.history?.[0];v.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:I(r)},{id:`points`,label:`Purge Points`,value:`${I(n.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${I(n.purge?.highestAward)} PP`},...t?[{id:`last`,label:`Last award`,value:`${I(t.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${I(n.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:e(n)?`On`:`Locked`},...F(u.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:I(u.handsFreePurges)}]:[]]})}let C=te(n);if(C.length>0&&v.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:C.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:C.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${I(e.number)}`:``}`,value:b(e?.seconds)?p(e.seconds):`Not recorded`,wide:!0}))}),n.computeFlops?.pageUnlocked){let e=i.reduce((e,t)=>e+F(n.computeFlops?.owned?.[t.id]),0),t=i.filter(e=>F(n.computeFlops?.owned?.[e.id])>0).length;v.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:h(E(n))},{id:`units`,label:`Units owned`,value:I(e)},{id:`tiers`,label:`Tiers owned`,value:`${t}/${i.length}`,progress:L(t,i.length)}]})}if(l>0&&v.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:I(l)},{id:`kernels`,label:`Kernels`,value:I(n.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:I(Math.max(F(u.kernelsEarned),F(n.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:I(n.hyperscalerCount)}]}),r>0){let e=[...m].filter(e=>n.challenges?.completed?.[e]).length,t=W(n);v.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${m.size}`,progress:L(e,m.size)},{id:`entered`,label:`Runs started`,value:I(n.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:I(t.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:I(n.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:I(t.attempts)}]})}let w=H(),D=w.filter(e=>g(n,e.id)).length,O=V(n);return v.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${D}/${w.length}`,progress:L(D,w.length)},{id:`stars`,label:`Star bonus`,value:R(O.stars)},...n.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:z(O.purge)}]:[],...n.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:R(O.playtime)}]:[],...O.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:R(O.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:z(O.total),wide:!0}]}),v},q=l(),J=A.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Y=A.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=A(N)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Z=A.span`
  font-size: 1.4rem;
  line-height: 1;
`,Q=A.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=A.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=A(N)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,re=A.h2`
  margin: 0;
`,ie=A.button`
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
`,ae=A.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,oe=A.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,se=A.div`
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
`,ce=A.div`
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