import{$r as e,Ar as t,B as n,Cn as r,Cr as i,Dn as a,Gr as o,Hr as s,Jn as c,Ki as l,Kn as u,Mn as d,Mr as f,Sn as p,Wi as m,Xn as h,Zr as g,_i as _,_r as v,aa as y,ai as b,ar as x,ca as S,cr as C,dr as w,ea as T,ei as E,hr as D,ii as O,ki as k,la as A,or as ee,pi as j,q as M,sr as N,xn as P}from"./index-C4qTSvHu.js";var F=A(S(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=t=>e(Math.floor(I(t))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=t=>`+${e(Math.round((I(t)-1)*1e3)/10)}%`,B=t=>`×${e(Math.round(I(t)*100)/100)}`,V=e=>x(e),H=e=>{let t=D(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=w(e),r=a(e),i=h(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},U=()=>_.filter(e=>!e.platformDependent),W=e=>({reached:T.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:T.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:r(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(d(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],te=n=>{let a=V(n),d=I(n.era?.count),h=n.achievements?.counters??{},_=!!n.intro?.mainGameUnlocked,y=[];if(y.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:r(n.activePlaySeconds)},...a>0?[{id:`cycle`,label:`This Purge`,value:r(n.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:r(ee(n))},...n.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:r(n.challenges.activeSeconds)}]:[]]}),_){let{reached:t,completedLevels:r}=W(n),i=I(n.resources?.[l]),a=t[t.length-1],o=C(n),s=v(i,g(n));y.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:E(i)},{id:`googol`,label:n.challenges?.active?`To goal`:`To Googol`,value:`${e(s)}%`,progress:s/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${T.length}`,progress:R(t.length,T.length)},{id:`highestTier`,label:`Top tier`,value:a?a.name:`—`},{id:`levels`,label:`Levels completed`,value:L(r)},...n.globalTickspeedMultiplier!==null&&n.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(n.globalTickspeedMultiplier)}`}]:[],...I(n.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(n.scaleUpCount)}]:[],...o===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(o)}`}]]})}let x=o(n)?t(n):0;if(y.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(h.pings)},{id:`capacity`,label:`Capacity`,value:p(I(n.intro?.capacity),N(I(n.intro?.capacity),!!n.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${x}/${i()}`,progress:R(x,i())},{id:`flushed`,label:`Pools flushed`,value:`${u(n)}/${i()}`,progress:R(u(n),i())},{id:`reformats`,label:`Reformats`,value:L(h.reformats)}]}),a>0){let e=n.prestigeMuseum?.history?.[0];y.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(a)},{id:`points`,label:`Purge Points`,value:`${L(n.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(n.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${L(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(n.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:s(n)?`On`:`Locked`},...I(h.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(h.handsFreePurges)}]:[]]})}let S=O(n);if(S.length>0&&y.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:S.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:S.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:b(e?.seconds)?r(e.seconds):`Not recorded`,wide:!0}))}),n.computeFlops?.pageUnlocked){let e=k.reduce((e,t)=>e+I(n.computeFlops?.owned?.[t.id]),0),t=k.filter(e=>I(n.computeFlops?.owned?.[e.id])>0).length;y.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:P(c(n))},{id:`units`,label:`Units owned`,value:L(e)},{id:`tiers`,label:`Tiers owned`,value:`${t}/${k.length}`,progress:R(t,k.length)}]})}if(d>0&&y.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(d)},{id:`kernels`,label:`Kernels`,value:L(n.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(h.kernelsEarned),I(n.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(n.hyperscalerCount)}]}),a>0){let e=[...m].filter(e=>n.challenges?.completed?.[e]).length,t=G(n);y.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${m.size}`,progress:R(e,m.size)},{id:`entered`,label:`Runs started`,value:L(n.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(t.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(n.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(t.attempts)}]})}let w=U(),D=w.filter(e=>f(n,e.id)).length,A=H(n);return y.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${D}/${w.length}`,progress:R(D,w.length)},{id:`stars`,label:`Star bonus`,value:z(A.stars)},...n.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(A.purge)}]:[],...n.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(A.playtime)}]:[],...A.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(A.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(A.total),wide:!0}]}),y},q=j(),J=y.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Y=y.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=y(n)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Z=y.span`
  font-size: 1.4rem;
  line-height: 1;
`,Q=y.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=y.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=y(n)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,re=y.h2`
  margin: 0;
`,ie=y.button`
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
`,ae=y.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,oe=y.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,se=y.div`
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
`,ce=y.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,le=({game:e})=>{let{state:t}=e,[n,r]=(0,F.useState)({}),i=K(t),a=te(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(M,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:i.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),a.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(ue,{open:t,section:e,onToggle:()=>r(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,F.useId)();return(0,q.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsx)(re,{children:(0,q.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,q.jsx)(ae,{id:r,hidden:!t,children:t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(oe,{children:e.stats.map(t=>(0,q.jsxs)(se,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};