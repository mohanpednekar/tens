import{$i as e,$r as t,En as n,Gi as r,Gn as i,K as a,Oi as o,Qr as s,Sn as c,Sr as l,Ui as u,Vr as d,Wr as f,Xr as p,Yn as m,ar as h,bn as g,ca as _,fi as v,gi as y,gr as b,ia as x,ii as S,ir as C,jn as w,jr as T,kr as E,mr as D,or as O,qn as ee,ri as k,sa as A,sr as j,ur as M,xn as N,z as P}from"./index-JFZtIshA.js";var F=_(A(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>s(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${s(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${s(Math.round(I(e)*100)/100)}`,V=e=>C(e),H=e=>{let t=D(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),r=M(e),i=n(e),a=m(e);return{purge:t,playtime:r,stars:i,streak:a,total:t*r*i*a}},U=()=>y.filter(e=>!e.platformDependent),W=t=>({reached:e.filter(e=>I(t.owned?.[e.id])>0||I(t.purchased?.[e.id])>0),completedLevels:e.reduce((e,n)=>e+Math.max(0,I(t.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:c(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(w(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],te=n=>{let a=V(n),m=I(n.era?.count),_=n.achievements?.counters??{},v=!!n.intro?.mainGameUnlocked,y=[];if(y.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:c(n.activePlaySeconds)},...a>0?[{id:`cycle`,label:`This Purge`,value:c(n.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:c(h(n))},...n.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:c(n.challenges.activeSeconds)}]:[]]}),v){let{reached:i,completedLevels:a}=W(n),o=I(n.resources?.[r]),c=i[i.length-1],l=j(n),u=b(o,p(n));y.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:t(o)},{id:`googol`,label:n.challenges?.active?`To goal`:`To Googol`,value:`${s(u)}%`,progress:u/100},{id:`tiers`,label:`Tiers reached`,value:`${i.length}/${e.length}`,progress:R(i.length,e.length)},{id:`highestTier`,label:`Top tier`,value:c?c.name:`—`},{id:`levels`,label:`Levels completed`,value:L(a)},...n.globalTickspeedMultiplier!==null&&n.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(n.globalTickspeedMultiplier)}`}]:[],...I(n.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(n.scaleUpCount)}]:[],...l===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(l)}`}]]})}let x=f(n)?E(n):0;if(y.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(_.pings)},{id:`capacity`,label:`Capacity`,value:N(I(n.intro?.capacity),O(I(n.intro?.capacity),!!n.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${x}/${l()}`,progress:R(x,l())},{id:`flushed`,label:`Pools flushed`,value:`${i(n)}/${l()}`,progress:R(i(n),l())},{id:`reformats`,label:`Reformats`,value:L(_.reformats)}]}),a>0){let e=n.prestigeMuseum?.history?.[0];y.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(a)},{id:`points`,label:`Purge Points`,value:`${L(n.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(n.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${L(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(n.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:d(n)?`On`:`Locked`},...I(_.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(_.handsFreePurges)}]:[]]})}let C=k(n);if(C.length>0&&y.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:C.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:C.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:S(e?.seconds)?c(e.seconds):`Not recorded`,wide:!0}))}),n.computeFlops?.pageUnlocked){let e=o.reduce((e,t)=>e+I(n.computeFlops?.owned?.[t.id]),0),t=o.filter(e=>I(n.computeFlops?.owned?.[e.id])>0).length;y.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:g(ee(n))},{id:`units`,label:`Units owned`,value:L(e)},{id:`tiers`,label:`Tiers owned`,value:`${t}/${o.length}`,progress:R(t,o.length)}]})}if(m>0&&y.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(m)},{id:`kernels`,label:`Kernels`,value:L(n.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(_.kernelsEarned),I(n.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(n.hyperscalerCount)}]}),a>0){let e=[...u].filter(e=>n.challenges?.completed?.[e]).length,t=G(n);y.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${u.size}`,progress:R(e,u.size)},{id:`entered`,label:`Runs started`,value:L(n.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(t.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(n.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(t.attempts)}]})}let w=U(),D=w.filter(e=>T(n,e.id)).length,A=H(n);return y.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${D}/${w.length}`,progress:R(D,w.length)},{id:`stars`,label:`Star bonus`,value:z(A.stars)},...n.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(A.purge)}]:[],...n.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(A.playtime)}]:[],...A.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(A.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(A.total),wide:!0}]}),y},q=v(),J=x.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Y=x.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=x(P)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Z=x.span`
  font-size: 1.4rem;
  line-height: 1;
`,Q=x.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=x.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=x(P)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,re=x.h2`
  margin: 0;
`,ie=x.button`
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
`,ae=x.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,oe=x.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,se=x.div`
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
`,ce=x.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,le=({game:e})=>{let{state:t}=e,[n,r]=(0,F.useState)({}),i=K(t),o=te(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(a,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:i.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(ue,{open:t,section:e,onToggle:()=>r(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,F.useId)();return(0,q.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsx)(re,{children:(0,q.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,q.jsx)(ae,{id:r,hidden:!t,children:t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(oe,{children:e.stats.map(t=>(0,q.jsxs)(se,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};