import{$t as e,Bn as t,C as n,Er as r,Fn as i,Hr as a,In as o,Kn as s,Kr as c,Li as l,Ln as u,Ni as d,Nr as f,Or as p,Pn as m,Pr as h,Qn as g,Qt as _,Ri as v,Sn as y,Tn as b,Wn as x,_r as S,ar as C,br as w,en as T,g as E,ii as D,in as O,ki as k,kr as A,ln as j,sr as M,wn as ee,xi as N,yi as P}from"./index-D2rNaWAk.js";var F=v(l(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>p(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${p(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${p(Math.round(I(e)*100)/100)}`,V=e=>m(e),H=e=>{let n=x(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),r=t(e),i=O(e),a=b(e);return{purge:n,playtime:r,stars:i,streak:a,total:n*r*i*a}},U=()=>c.filter(e=>!e.platformDependent),W=e=>({reached:k.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:k.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:T(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(j(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],q=t=>{let n=V(t),a=I(t.era?.count),c=t.achievements?.counters??{},l=!!t.intro?.mainGameUnlocked,d=[];if(d.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:T(t.activePlaySeconds)},...n>0?[{id:`cycle`,label:`This Purge`,value:T(t.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:T(i(t))},...t.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:T(t.challenges.activeSeconds)}]:[]]}),l){let{reached:e,completedLevels:n}=W(t),i=I(t.resources?.[N]),a=e[e.length-1],o=u(t),c=s(i,r(t));d.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:A(i)},{id:`googol`,label:t.challenges?.active?`To goal`:`To Googol`,value:`${p(c)}%`,progress:c/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${k.length}`,progress:R(e.length,k.length)},{id:`highestTier`,label:`Top tier`,value:a?a.name:`—`},{id:`levels`,label:`Levels completed`,value:L(n)},...t.globalTickspeedMultiplier!==null&&t.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(t.globalTickspeedMultiplier)}`}]:[],...I(t.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(t.scaleUpCount)}]:[],...o===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(o)}`}]]})}let m=w(t)?C(t):0;if(d.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(c.pings)},{id:`capacity`,label:`Capacity`,value:e(I(t.intro?.capacity),o(I(t.intro?.capacity),!!t.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${m}/${g()}`,progress:R(m,g())},{id:`flushed`,label:`Pools flushed`,value:`${y(t)}/${g()}`,progress:R(y(t),g())},{id:`reformats`,label:`Reformats`,value:L(c.reformats)}]}),n>0){let e=t.prestigeMuseum?.history?.[0];d.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(n)},{id:`points`,label:`Purge Points`,value:`${L(t.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(t.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${L(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(t.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:S(t)?`On`:`Locked`},...I(c.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(c.handsFreePurges)}]:[]]})}let v=f(t);if(v.length>0&&d.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:v.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:v.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:h(e?.seconds)?T(e.seconds):`Not recorded`,wide:!0}))}),t.computeFlops?.pageUnlocked){let e=D.reduce((e,n)=>e+I(t.computeFlops?.owned?.[n.id]),0),n=D.filter(e=>I(t.computeFlops?.owned?.[e.id])>0).length;d.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:_(ee(t))},{id:`units`,label:`Units owned`,value:L(e)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${D.length}`,progress:R(n,D.length)}]})}if(a>0&&d.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(a)},{id:`kernels`,label:`Kernels`,value:L(t.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(c.kernelsEarned),I(t.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(t.hyperscalerCount)}]}),n>0){let e=[...P].filter(e=>t.challenges?.completed?.[e]).length,n=G(t);d.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${P.size}`,progress:R(e,P.size)},{id:`entered`,label:`Runs started`,value:L(t.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(t.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(n.attempts)}]})}let b=U(),x=b.filter(e=>M(t,e.id)).length,E=H(t);return d.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${x}/${b.length}`,progress:R(x,b.length)},{id:`stars`,label:`Star bonus`,value:z(E.stars)},...t.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(E.purge)}]:[],...t.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(E.playtime)}]:[],...E.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(E.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(E.total),wide:!0}]}),d},J=a(),Y=d.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,X=d.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Z=d(E)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Q=d.span`
  font-size: 1.4rem;
  line-height: 1;
`,te=d.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=d.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=d(E)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,re=d.h2`
  margin: 0;
`,ie=d.button`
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
`,ae=d.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,oe=d.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,se=d.div`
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
`,ce=d.div`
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