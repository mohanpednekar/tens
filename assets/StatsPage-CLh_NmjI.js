import{Cn as e,Cr as t,Dr as n,Ht as r,Kn as i,Mn as a,Nn as o,On as s,Qt as c,S as l,Sn as u,Tn as d,Ut as f,Vt as p,Wn as m,dn as h,ei as g,h as _,hr as v,ir as y,lr as b,mi as x,mn as S,mr as C,ni as w,pn as T,qt as E,sr as D,tr as O,ui as k,ur as A,vi as ee,wn as j,yi as M,zn as N,zr as P}from"./index-ZuFRzkA6.js";var F=M(ee(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>b(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${b(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${b(Math.round(I(e)*100)/100)}`,V=e=>u(e),H=e=>{let t=a(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=s(e),r=E(e),i=S(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},U=()=>n.filter(e=>!e.platformDependent),W=e=>({reached:k.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:k.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:f(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(c(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],te=t=>{let n=V(t),a=I(t.era?.count),s=t.achievements?.counters??{},c=!!t.intro?.mainGameUnlocked,l=[];if(l.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:f(t.activePlaySeconds)},...n>0?[{id:`cycle`,label:`This Purge`,value:f(t.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:f(e(t))},...t.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:f(t.challenges.activeSeconds)}]:[]]}),c){let{reached:e,completedLevels:n}=W(t),r=I(t.resources?.[w]),i=e[e.length-1],a=d(t),s=o(r,D(t));l.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:A(r)},{id:`googol`,label:t.challenges?.active?`To goal`:`To Googol`,value:`${b(s)}%`,progress:s/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${k.length}`,progress:R(e.length,k.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:L(n)},...t.globalTickspeedMultiplier!==null&&t.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(t.globalTickspeedMultiplier)}`}]:[],...I(t.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(t.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(a)}`}]]})}let u=y(t)?m(t):0;if(l.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(s.pings)},{id:`capacity`,label:`Capacity`,value:r(I(t.intro?.capacity),j(I(t.intro?.capacity),!!t.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${u}/${N()}`,progress:R(u,N())},{id:`flushed`,label:`Pools flushed`,value:`${h(t)}/${N()}`,progress:R(h(t),N())},{id:`reformats`,label:`Reformats`,value:L(s.reformats)}]}),n>0){let e=t.prestigeMuseum?.history?.[0];l.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(n)},{id:`points`,label:`Purge Points`,value:`${L(t.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(t.purge?.highestAward)} PP`},...e?[{id:`last`,label:`Last award`,value:`${L(e.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(t.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:O(t)?`On`:`Locked`},...I(s.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(s.handsFreePurges)}]:[]]})}let _=C(t);if(_.length>0&&l.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:_.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:_.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:v(e?.seconds)?f(e.seconds):`Not recorded`,wide:!0}))}),t.computeFlops?.pageUnlocked){let e=P.reduce((e,n)=>e+I(t.computeFlops?.owned?.[n.id]),0),n=P.filter(e=>I(t.computeFlops?.owned?.[e.id])>0).length;l.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:p(T(t))},{id:`units`,label:`Units owned`,value:L(e)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${P.length}`,progress:R(n,P.length)}]})}if(a>0&&l.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(a)},{id:`kernels`,label:`Kernels`,value:L(t.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(s.kernelsEarned),I(t.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(t.hyperscalerCount)}]}),n>0){let e=[...g].filter(e=>t.challenges?.completed?.[e]).length,n=G(t);l.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${g.size}`,progress:R(e,g.size)},{id:`entered`,label:`Runs started`,value:L(t.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(t.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(n.attempts)}]})}let x=U(),S=x.filter(e=>i(t,e.id)).length,E=H(t);return l.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${S}/${x.length}`,progress:R(S,x.length)},{id:`stars`,label:`Star bonus`,value:z(E.stars)},...t.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(E.purge)}]:[],...t.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(E.playtime)}]:[],...E.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(E.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(E.total),wide:!0}]}),l},q=t(),J=x.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Y=x.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=x(_)`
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
`,ne=x(_)`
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
`,le=({game:e})=>{let{state:t}=e,[n,r]=(0,F.useState)({}),i=K(t),a=te(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(l,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:i.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),a.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(ue,{open:t,section:e,onToggle:()=>r(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,F.useId)();return(0,q.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsx)(re,{children:(0,q.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,q.jsx)(ae,{id:r,hidden:!t,children:t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(oe,{children:e.stats.map(t=>(0,q.jsxs)(se,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};