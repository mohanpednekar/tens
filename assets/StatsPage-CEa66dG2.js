import{Ai as e,Cn as t,Gi as n,I as r,Kr as i,Nn as a,Nr as o,On as s,Qr as c,Sn as l,U as u,Ur as d,Yn as f,Zn as p,ai as m,cr as h,ei as g,fr as _,gr as v,jr as y,la as b,lr as x,mi as S,oa as C,oi as w,or as T,qi as E,qn as D,sr as O,ta as k,ti as A,ua as ee,vi as j,vr as M,wn as N,wr as P}from"./index-yDIT9J-q.js";var F=ee(b(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>g(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${g(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${g(Math.round(I(e)*100)/100)}`,V=e=>T(e),H=e=>{let t=v(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=_(e),r=s(e),i=p(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},U=()=>j.filter(e=>!e.platformDependent),W=e=>({reached:k.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:k.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:N(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(a(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],te=r=>{let a=V(r),s=I(r.era?.count),u=r.achievements?.counters??{},p=!!r.intro?.mainGameUnlocked,_=[];if(_.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:N(r.activePlaySeconds)},...a>0?[{id:`cycle`,label:`This Purge`,value:N(r.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:N(O(r))},...r.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:N(r.challenges.activeSeconds)}]:[]]}),p){let{reached:e,completedLevels:t}=W(r),n=I(r.resources?.[E]),i=e[e.length-1],a=x(r),o=M(n,c(r));_.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:A(n)},{id:`googol`,label:r.challenges?.active?`To goal`:`To Googol`,value:`${g(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${k.length}`,progress:R(e.length,k.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:L(t)},...r.globalTickspeedMultiplier!==null&&r.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(r.globalTickspeedMultiplier)}`}]:[],...I(r.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(r.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(a)}`}]]})}let v=i(r)?y(r):0;if(_.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(u.pings)},{id:`capacity`,label:`Capacity`,value:t(I(r.intro?.capacity),h(I(r.intro?.capacity),!!r.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${v}/${P()}`,progress:R(v,P())},{id:`flushed`,label:`Pools flushed`,value:`${D(r)}/${P()}`,progress:R(D(r),P())},{id:`reformats`,label:`Reformats`,value:L(u.reformats)}]}),a>0){let e=r.prestigeMuseum?.history?.[0];_.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(a)},{id:`points`,label:`Purge Points`,value:`${L(r.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(r.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${L(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(r.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:d(r)?`On`:`Locked`},...I(u.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(u.handsFreePurges)}]:[]]})}let b=m(r);if(b.length>0&&_.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:b.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:b.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:w(e?.seconds)?N(e.seconds):`Not recorded`,wide:!0}))}),r.computeFlops?.pageUnlocked){let t=e.reduce((e,t)=>e+I(r.computeFlops?.owned?.[t.id]),0),n=e.filter(e=>I(r.computeFlops?.owned?.[e.id])>0).length;_.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:l(f(r))},{id:`units`,label:`Units owned`,value:L(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${e.length}`,progress:R(n,e.length)}]})}if(s>0&&_.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(s)},{id:`kernels`,label:`Kernels`,value:L(r.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(u.kernelsEarned),I(r.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(r.hyperscalerCount)}]}),a>0){let e=[...n].filter(e=>r.challenges?.completed?.[e]).length,t=G(r);_.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${n.size}`,progress:R(e,n.size)},{id:`entered`,label:`Runs started`,value:L(r.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(t.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(r.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(t.attempts)}]})}let S=U(),C=S.filter(e=>o(r,e.id)).length,T=H(r);return _.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${C}/${S.length}`,progress:R(C,S.length)},{id:`stars`,label:`Star bonus`,value:z(T.stars)},...r.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(T.purge)}]:[],...r.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(T.playtime)}]:[],...T.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(T.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(T.total),wide:!0}]}),_},q=S(),J=C.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Y=C.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=C(r)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Z=C.span`
  font-size: 1.4rem;
  line-height: 1;
`,Q=C.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=C.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=C(r)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,re=C.h2`
  margin: 0;
`,ie=C.button`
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
`,ae=C.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,oe=C.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,se=C.div`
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
`,ce=C.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,le=({game:e})=>{let{state:t}=e,[n,r]=(0,F.useState)({}),i=K(t),a=te(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(u,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:i.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),a.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(ue,{open:t,section:e,onToggle:()=>r(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,F.useId)();return(0,q.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsx)(re,{children:(0,q.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,q.jsx)(ae,{id:r,hidden:!t,children:t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(oe,{children:e.stats.map(t=>(0,q.jsxs)(se,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};