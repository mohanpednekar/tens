import{$r as e,Ar as t,Cn as n,Cr as r,Dn as i,Gr as a,Hr as o,I as s,Jn as c,Ki as l,Kn as u,Mn as d,Mr as f,Sn as p,U as m,Wi as h,Xn as g,Zr as _,_i as v,_r as y,aa as b,ai as x,ar as S,cr as C,dr as w,ea as T,ei as E,hr as D,ii as O,ki as k,la as A,or as ee,pi as j,sr as M,ua as N,xn as P}from"./index-CrQSiGF4.js";var F=N(A(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=t=>e(Math.floor(I(t))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=t=>`+${e(Math.round((I(t)-1)*1e3)/10)}%`,B=t=>`×${e(Math.round(I(t)*100)/100)}`,V=e=>S(e),H=e=>{let t=D(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=w(e),r=i(e),a=g(e);return{purge:t,playtime:n,stars:r,streak:a,total:t*n*r*a}},U=()=>v.filter(e=>!e.platformDependent),W=e=>({reached:T.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:T.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:n(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(d(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],te=i=>{let s=V(i),d=I(i.era?.count),m=i.achievements?.counters??{},g=!!i.intro?.mainGameUnlocked,v=[];if(v.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:n(i.activePlaySeconds)},...s>0?[{id:`cycle`,label:`This Purge`,value:n(i.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:n(ee(i))},...i.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:n(i.challenges.activeSeconds)}]:[]]}),g){let{reached:t,completedLevels:n}=W(i),r=I(i.resources?.[l]),a=t[t.length-1],o=C(i),s=y(r,_(i));v.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:E(r)},{id:`googol`,label:i.challenges?.active?`To goal`:`To Googol`,value:`${e(s)}%`,progress:s/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${T.length}`,progress:R(t.length,T.length)},{id:`highestTier`,label:`Top tier`,value:a?a.name:`—`},{id:`levels`,label:`Levels completed`,value:L(n)},...i.globalTickspeedMultiplier!==null&&i.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(i.globalTickspeedMultiplier)}`}]:[],...I(i.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(i.scaleUpCount)}]:[],...o===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(o)}`}]]})}let b=a(i)?t(i):0;if(v.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(m.pings)},{id:`capacity`,label:`Capacity`,value:p(I(i.intro?.capacity),M(I(i.intro?.capacity),!!i.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${b}/${r()}`,progress:R(b,r())},{id:`flushed`,label:`Pools flushed`,value:`${u(i)}/${r()}`,progress:R(u(i),r())},{id:`reformats`,label:`Reformats`,value:L(m.reformats)}]}),s>0){let e=i.prestigeMuseum?.history?.[0];v.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(s)},{id:`points`,label:`Purge Points`,value:`${L(i.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(i.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${L(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(i.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:o(i)?`On`:`Locked`},...I(m.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(m.handsFreePurges)}]:[]]})}let S=O(i);if(S.length>0&&v.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:S.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:S.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:x(e?.seconds)?n(e.seconds):`Not recorded`,wide:!0}))}),i.computeFlops?.pageUnlocked){let e=k.reduce((e,t)=>e+I(i.computeFlops?.owned?.[t.id]),0),t=k.filter(e=>I(i.computeFlops?.owned?.[e.id])>0).length;v.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:P(c(i))},{id:`units`,label:`Units owned`,value:L(e)},{id:`tiers`,label:`Tiers owned`,value:`${t}/${k.length}`,progress:R(t,k.length)}]})}if(d>0&&v.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(d)},{id:`kernels`,label:`Kernels`,value:L(i.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(m.kernelsEarned),I(i.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(i.hyperscalerCount)}]}),s>0){let e=[...h].filter(e=>i.challenges?.completed?.[e]).length,t=G(i);v.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${h.size}`,progress:R(e,h.size)},{id:`entered`,label:`Runs started`,value:L(i.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(t.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(i.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(t.attempts)}]})}let w=U(),D=w.filter(e=>f(i,e.id)).length,A=H(i);return v.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${D}/${w.length}`,progress:R(D,w.length)},{id:`stars`,label:`Star bonus`,value:z(A.stars)},...i.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(A.purge)}]:[],...i.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(A.playtime)}]:[],...A.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(A.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(A.total),wide:!0}]}),v},q=j(),J=b.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Y=b.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=b(s)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Z=b.span`
  font-size: 1.4rem;
  line-height: 1;
`,Q=b.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=b.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=b(s)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,re=b.h2`
  margin: 0;
`,ie=b.button`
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
`,ae=b.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,oe=b.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,se=b.div`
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
`,ce=b.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,le=({game:e})=>{let{state:t}=e,[n,r]=(0,F.useState)({}),i=K(t),a=te(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(m,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:i.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),a.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(ue,{open:t,section:e,onToggle:()=>r(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,F.useId)();return(0,q.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsx)(re,{children:(0,q.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,q.jsx)(ae,{id:r,hidden:!t,children:t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(oe,{children:e.stats.map(t=>(0,q.jsxs)(se,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};