import{$n as e,$r as t,Bn as n,Cn as r,Dn as i,E as a,Fn as o,Ft as s,Hn as c,Ht as l,Mn as u,Qt as d,Sn as f,Tn as p,Ut as m,Vr as h,Vt as g,Yr as _,Zn as v,ai as y,ar as b,dn as x,fr as S,ir as C,jn as w,lr as T,mn as E,nr as D,oi as O,pn as k,qt as A,ur as ee,wn as j,wr as M,y as N,zr as P}from"./index-DL0Mat2k.js";var F=O(y(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>C(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${C(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${C(Math.round(I(e)*100)/100)}`,V=e=>f(e),H=e=>{let t=w(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=i(e),r=A(e),a=E(e);return{purge:t,playtime:n,stars:r,streak:a,total:t*n*r*a}},U=()=>S.filter(e=>!e.platformDependent),W=e=>({reached:_.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:_.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:m(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(d(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],q=t=>{let i=V(t),a=I(t.era?.count),s=t.achievements?.counters??{},d=!!t.intro?.mainGameUnlocked,f=[];if(f.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:m(t.activePlaySeconds)},...i>0?[{id:`cycle`,label:`This Purge`,value:m(t.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:m(r(t))},...t.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:m(t.challenges.activeSeconds)}]:[]]}),d){let{reached:e,completedLevels:n}=W(t),r=I(t.resources?.[h]),i=e[e.length-1],a=p(t),o=u(r,D(t));f.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:b(r)},{id:`googol`,label:t.challenges?.active?`To goal`:`To Googol`,value:`${C(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${_.length}`,progress:R(e.length,_.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:L(n)},...t.globalTickspeedMultiplier!==null&&t.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(t.globalTickspeedMultiplier)}`}]:[],...I(t.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(t.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(a)}`}]]})}let y=e(t)?n(t):0;if(f.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(s.pings)},{id:`capacity`,label:`Capacity`,value:l(I(t.intro?.capacity),j(I(t.intro?.capacity),!!t.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${y}/${o()}`,progress:R(y,o())},{id:`flushed`,label:`Pools flushed`,value:`${x(t)}/${o()}`,progress:R(x(t),o())},{id:`reformats`,label:`Reformats`,value:L(s.reformats)}]}),i>0){let e=t.prestigeMuseum?.history?.[0];f.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(i)},{id:`points`,label:`Purge Points`,value:`${L(t.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(t.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${L(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(t.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:v(t)?`On`:`Locked`},...I(s.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(s.handsFreePurges)}]:[]]})}let S=T(t);if(S.length>0&&f.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:S.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:S.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:ee(e?.seconds)?m(e.seconds):`Not recorded`,wide:!0}))}),t.computeFlops?.pageUnlocked){let e=M.reduce((e,n)=>e+I(t.computeFlops?.owned?.[n.id]),0),n=M.filter(e=>I(t.computeFlops?.owned?.[e.id])>0).length;f.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:g(k(t))},{id:`units`,label:`Units owned`,value:L(e)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${M.length}`,progress:R(n,M.length)}]})}if(a>0&&f.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(a)},{id:`kernels`,label:`Kernels`,value:L(t.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(s.kernelsEarned),I(t.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(t.hyperscalerCount)}]}),i>0){let e=[...P].filter(e=>t.challenges?.completed?.[e]).length,n=G(t);f.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${P.size}`,progress:R(e,P.size)},{id:`entered`,label:`Runs started`,value:L(t.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(t.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(n.attempts)}]})}let w=U(),E=w.filter(e=>c(t,e.id)).length,O=H(t);return f.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${E}/${w.length}`,progress:R(E,w.length)},{id:`stars`,label:`Star bonus`,value:z(O.stars)},...t.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(O.purge)}]:[],...t.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(O.playtime)}]:[],...O.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(O.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(O.total),wide:!0}]}),f},J=s(),Y=t.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,X=t.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Z=t(N)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Q=t.span`
  font-size: 1.4rem;
  line-height: 1;
`,te=t.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=t.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=t(N)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,re=t.button`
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
`,ie=t.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ae=t.div`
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
`,oe=t.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,se=({game:e})=>{let{state:t}=e,[n,r]=(0,F.useState)({}),i=K(t),o=q(t);return(0,J.jsxs)(Y,{"aria-label":`stats page`,children:[(0,J.jsx)(a,{title:`Game Statistics`}),(0,J.jsx)(X,{"aria-label":`stats overview`,children:i.map(e=>(0,J.jsxs)(Z,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,J.jsx)(Q,{"aria-hidden":`true`,children:e.icon}),(0,J.jsx)(te,{children:e.value}),(0,J.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,J.jsx)(ce,{open:t,section:e,onToggle:()=>r(n=>({...n,[e.id]:!t}))},e.id)})]})},ce=({section:e,open:t,onToggle:n})=>(0,J.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,J.jsxs)(re,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,J.jsxs)(J.Fragment,{children:[e.note&&(0,J.jsx)($,{children:e.note}),(0,J.jsx)(ie,{children:e.stats.map(t=>(0,J.jsxs)(ae,{$wide:t.wide,children:[(0,J.jsx)(`dt`,{children:t.label}),(0,J.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,J.jsx)(oe,{$tone:e.tone,"aria-hidden":`true`,children:(0,J.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})]});export{se as default};