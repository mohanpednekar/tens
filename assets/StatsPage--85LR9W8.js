import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Ei as t,Fr as n,G as r,Jn as i,Kn as a,Or as o,Pr as s,Qn as c,R as l,Rn as u,Tr as d,Ui as f,Vi as p,Vn as m,Xr as h,Yn as g,Yr as _,Zi as v,aa as y,gr as b,hn as x,lr as S,mi as C,mn as w,ni as T,nr as E,qn as D,qr as O,rr as k,ta as A,ti as ee,ui as j,vr as M,wn as N,yn as P}from"./index-CFBtBOr7.js";var F=e(y(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>_(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${_(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${_(Math.round(I(e)*100)/100)}`,V=e=>a(e),H=e=>{let t=E(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=c(e),r=P(e),i=m(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},U=()=>C.filter(e=>!e.platformDependent),W=e=>({reached:v.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:v.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:x(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(N(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],te=e=>{let r=V(e),a=I(e.era?.count),c=e.achievements?.counters??{},l=!!e.intro?.mainGameUnlocked,m=[];if(m.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:x(e.activePlaySeconds)},...r>0?[{id:`cycle`,label:`This Purge`,value:x(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:x(D(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:x(e.challenges.activeSeconds)}]:[]]}),l){let{reached:t,completedLevels:n}=W(e),r=I(e.resources?.[f]),i=t[t.length-1],a=g(e),o=k(r,O(e));m.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:h(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${_(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${v.length}`,progress:R(t.length,v.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:L(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(e.globalTickspeedMultiplier)}`}]:[],...I(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(e.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(a)}`}]]})}let y=o(e)?b(e):0;if(m.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(c.pings)},{id:`capacity`,label:`Capacity`,value:w(I(e.intro?.capacity),i(I(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${y}/${S()}`,progress:R(y,S())},{id:`flushed`,label:`Pools flushed`,value:`${u(e)}/${S()}`,progress:R(u(e),S())},{id:`reformats`,label:`Reformats`,value:L(c.reformats)}]}),r>0){let t=e.prestigeMuseum?.history?.[0];m.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(r)},{id:`points`,label:`Purge Points`,value:`${L(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(e.purge?.highestAward)} PP`},...t?[{id:`last`,label:`Last award`,value:`${L(t.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:d(e)?`On`:`Locked`},...I(c.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(c.handsFreePurges)}]:[]]})}let C=ee(e);if(C.length>0&&m.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:C.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:C.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:T(e?.seconds)?x(e.seconds):`Not recorded`,wide:!0}))}),e.computeFlops?.pageUnlocked){let r=t.reduce((t,n)=>t+I(e.computeFlops?.owned?.[n.id]),0),i=t.filter(t=>I(e.computeFlops?.owned?.[t.id])>0).length;m.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:s(n(e))},{id:`units`,label:`Units owned`,value:L(r)},{id:`tiers`,label:`Tiers owned`,value:`${i}/${t.length}`,progress:R(i,t.length)}]})}if(a>0&&m.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(a)},{id:`kernels`,label:`Kernels`,value:L(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(c.kernelsEarned),I(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(e.hyperscalerCount)}]}),r>0){let t=[...p].filter(t=>e.challenges?.completed?.[t]).length,n=G(e);m.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${p.size}`,progress:R(t,p.size)},{id:`entered`,label:`Runs started`,value:L(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(n.attempts)}]})}let E=U(),A=E.filter(t=>M(e,t.id)).length,j=H(e);return m.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${A}/${E.length}`,progress:R(A,E.length)},{id:`stars`,label:`Star bonus`,value:z(j.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(j.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(j.playtime)}]:[],...j.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(j.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(j.total),wide:!0}]}),m},q=j(),J=A.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Y=A.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=A(l)`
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
`,ne=A(l)`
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
`,le=({game:e})=>{let{state:t}=e,[n,i]=(0,F.useState)({}),a=K(t),o=te(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(r,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:a.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(ue,{open:t,section:e,onToggle:()=>i(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,F.useId)();return(0,q.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsx)(re,{children:(0,q.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,q.jsx)(ae,{id:r,hidden:!t,children:t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(oe,{children:e.stats.map(t=>(0,q.jsxs)(se,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};