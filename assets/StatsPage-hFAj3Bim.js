import{Bi as e,Cn as t,Er as n,G as r,Hi as i,Hn as a,Kn as o,On as s,Or as c,R as l,Rr as u,Ti as d,Vr as f,Wn as p,Xi as m,Xr as h,Yr as g,_n as _,aa as v,dr as y,ei as b,ia as x,ir as S,li as C,nr as w,pi as T,pr as E,qr as D,rr as O,sr as k,ta as A,ti as j,tr as ee,vn as M,yn as N,yr as P}from"./index-D6tViMmT.js";var F=v(x(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>g(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${g(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${g(Math.round(I(e)*100)/100)}`,V=e=>ee(e),H=e=>{let n=y(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),r=k(e),i=t(e),a=o(e);return{purge:n,playtime:r,stars:i,streak:a,total:n*r*i*a}},U=()=>T.filter(e=>!e.platformDependent),W=e=>({reached:m.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:m.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:N(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(s(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],te=t=>{let r=V(t),o=I(t.era?.count),s=t.achievements?.counters??{},l=!!t.intro?.mainGameUnlocked,v=[];if(v.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:N(t.activePlaySeconds)},...r>0?[{id:`cycle`,label:`This Purge`,value:N(t.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:N(w(t))},...t.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:N(t.challenges.activeSeconds)}]:[]]}),l){let{reached:e,completedLevels:n}=W(t),r=I(t.resources?.[i]),a=e[e.length-1],o=S(t),s=E(r,D(t));v.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:h(r)},{id:`googol`,label:t.challenges?.active?`To goal`:`To Googol`,value:`${g(s)}%`,progress:s/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${m.length}`,progress:R(e.length,m.length)},{id:`highestTier`,label:`Top tier`,value:a?a.name:`—`},{id:`levels`,label:`Levels completed`,value:L(n)},...t.globalTickspeedMultiplier!==null&&t.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(t.globalTickspeedMultiplier)}`}]:[],...I(t.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(t.scaleUpCount)}]:[],...o===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(o)}`}]]})}let y=f(t)?n(t):0;if(v.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(s.pings)},{id:`capacity`,label:`Capacity`,value:M(I(t.intro?.capacity),O(I(t.intro?.capacity),!!t.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${y}/${P()}`,progress:R(y,P())},{id:`flushed`,label:`Pools flushed`,value:`${a(t)}/${P()}`,progress:R(a(t),P())},{id:`reformats`,label:`Reformats`,value:L(s.reformats)}]}),r>0){let e=t.prestigeMuseum?.history?.[0];v.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(r)},{id:`points`,label:`Purge Points`,value:`${L(t.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(t.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${L(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(t.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:u(t)?`On`:`Locked`},...I(s.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(s.handsFreePurges)}]:[]]})}let x=b(t);if(x.length>0&&v.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:x.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:x.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:j(e?.seconds)?N(e.seconds):`Not recorded`,wide:!0}))}),t.computeFlops?.pageUnlocked){let e=d.reduce((e,n)=>e+I(t.computeFlops?.owned?.[n.id]),0),n=d.filter(e=>I(t.computeFlops?.owned?.[e.id])>0).length;v.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:_(p(t))},{id:`units`,label:`Units owned`,value:L(e)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${d.length}`,progress:R(n,d.length)}]})}if(o>0&&v.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(o)},{id:`kernels`,label:`Kernels`,value:L(t.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(s.kernelsEarned),I(t.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(t.hyperscalerCount)}]}),r>0){let n=[...e].filter(e=>t.challenges?.completed?.[e]).length,r=G(t);v.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${n}/${e.size}`,progress:R(n,e.size)},{id:`entered`,label:`Runs started`,value:L(t.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(r.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(t.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(r.attempts)}]})}let C=U(),T=C.filter(e=>c(t,e.id)).length,k=H(t);return v.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${T}/${C.length}`,progress:R(T,C.length)},{id:`stars`,label:`Star bonus`,value:z(k.stars)},...t.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(k.purge)}]:[],...t.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(k.playtime)}]:[],...k.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(k.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(k.total),wide:!0}]}),v},q=C(),J=A.main`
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