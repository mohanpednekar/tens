import{Dr as e,Ei as t,G as n,Gn as r,Hr as i,Jr as a,R as o,Ui as s,Un as c,Vi as l,Xr as u,Zi as d,Zr as f,aa as p,ar as m,bn as h,br as g,cr as _,fr as v,ir as y,kn as b,kr as x,mi as S,mr as C,na as w,ni as T,nr as E,oa as D,qn as O,rr as k,ti as A,ui as j,vn as M,wn as ee,yn as N,zr as P}from"./index-Bt8zHFuY.js";var F=D(p(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>u(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${u(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${u(Math.round(I(e)*100)/100)}`,V=e=>E(e),H=e=>{let t=v(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=_(e),r=ee(e),i=O(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},U=()=>S.filter(e=>!e.platformDependent),W=e=>({reached:d.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:d.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:h(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(b(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],q=n=>{let o=V(n),p=I(n.era?.count),_=n.achievements?.counters??{},v=!!n.intro?.mainGameUnlocked,b=[];if(b.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:h(n.activePlaySeconds)},...o>0?[{id:`cycle`,label:`This Purge`,value:h(n.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:h(k(n))},...n.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:h(n.challenges.activeSeconds)}]:[]]}),v){let{reached:e,completedLevels:t}=W(n),r=I(n.resources?.[s]),i=e[e.length-1],o=m(n),c=C(r,a(n));b.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:f(r)},{id:`googol`,label:n.challenges?.active?`To goal`:`To Googol`,value:`${u(c)}%`,progress:c/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${d.length}`,progress:R(e.length,d.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:L(t)},...n.globalTickspeedMultiplier!==null&&n.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(n.globalTickspeedMultiplier)}`}]:[],...I(n.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(n.scaleUpCount)}]:[],...o===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(o)}`}]]})}let S=i(n)?e(n):0;if(b.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(_.pings)},{id:`capacity`,label:`Capacity`,value:N(I(n.intro?.capacity),y(I(n.intro?.capacity),!!n.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${S}/${g()}`,progress:R(S,g())},{id:`flushed`,label:`Pools flushed`,value:`${c(n)}/${g()}`,progress:R(c(n),g())},{id:`reformats`,label:`Reformats`,value:L(_.reformats)}]}),o>0){let e=n.prestigeMuseum?.history?.[0];b.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(o)},{id:`points`,label:`Purge Points`,value:`${L(n.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(n.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${L(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(n.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:P(n)?`On`:`Locked`},...I(_.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(_.handsFreePurges)}]:[]]})}let w=A(n);if(w.length>0&&b.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:w.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:w.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:T(e?.seconds)?h(e.seconds):`Not recorded`,wide:!0}))}),n.computeFlops?.pageUnlocked){let e=t.reduce((e,t)=>e+I(n.computeFlops?.owned?.[t.id]),0),i=t.filter(e=>I(n.computeFlops?.owned?.[e.id])>0).length;b.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:M(r(n))},{id:`units`,label:`Units owned`,value:L(e)},{id:`tiers`,label:`Tiers owned`,value:`${i}/${t.length}`,progress:R(i,t.length)}]})}if(p>0&&b.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(p)},{id:`kernels`,label:`Kernels`,value:L(n.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(_.kernelsEarned),I(n.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(n.hyperscalerCount)}]}),o>0){let e=[...l].filter(e=>n.challenges?.completed?.[e]).length,t=G(n);b.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${l.size}`,progress:R(e,l.size)},{id:`entered`,label:`Runs started`,value:L(n.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(t.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(n.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(t.attempts)}]})}let E=U(),D=E.filter(e=>x(n,e.id)).length,O=H(n);return b.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${D}/${E.length}`,progress:R(D,E.length)},{id:`stars`,label:`Star bonus`,value:z(O.stars)},...n.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(O.purge)}]:[],...n.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(O.playtime)}]:[],...O.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(O.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(O.total),wide:!0}]}),b},J=j(),Y=w.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,X=w.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Z=w(o)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Q=w.span`
  font-size: 1.4rem;
  line-height: 1;
`,te=w.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=w.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=w(o)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,re=w.h2`
  margin: 0;
`,ie=w.button`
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
`,ae=w.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,oe=w.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,se=w.div`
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
`,ce=w.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,le=({game:e})=>{let{state:t}=e,[r,i]=(0,F.useState)({}),a=K(t),o=q(t);return(0,J.jsxs)(Y,{"aria-label":`stats page`,children:[(0,J.jsx)(n,{title:`Game Statistics`}),(0,J.jsx)(X,{"aria-label":`stats overview`,children:a.map(e=>(0,J.jsxs)(Z,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,J.jsx)(Q,{"aria-hidden":`true`,children:e.icon}),(0,J.jsx)(te,{children:e.value}),(0,J.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=r[e.id]??!e.collapsedByDefault;return(0,J.jsx)(ue,{open:t,section:e,onToggle:()=>i(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,F.useId)();return(0,J.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,J.jsx)(re,{children:(0,J.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,J.jsx)(ae,{id:r,hidden:!t,children:t&&(0,J.jsxs)(J.Fragment,{children:[e.note&&(0,J.jsx)($,{children:e.note}),(0,J.jsx)(oe,{children:e.stats.map(t=>(0,J.jsxs)(se,{$wide:t.wide,children:[(0,J.jsx)(`dt`,{children:t.label}),(0,J.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,J.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,J.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};