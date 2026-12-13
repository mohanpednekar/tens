import{$n as e,Cn as t,Dn as n,E as r,Er as i,Hn as a,Ht as o,Ln as s,Mn as c,Pt as l,Qt as u,Sn as d,Tn as f,Ur as p,Ut as m,Vr as h,Vt as g,Wn as _,Zr as v,ci as y,dn as b,dr as x,fr as ee,ir as S,jn as C,mn as w,mr as T,or as E,pn as D,qt as O,si as k,sr as A,ti as j,tr as te,wn as M,y as N}from"./index-Dx9cshSe.js";var P=y(k(),1),F=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,I=e=>E(Math.floor(F(e))),L=(e,t)=>t>0?Math.min(1,F(e)/t):0,R=e=>`+${E(Math.round((F(e)-1)*1e3)/10)}%`,z=e=>`×${E(Math.round(F(e)*100)/100)}`,B=e=>d(e),V=e=>{let t=C(F(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),r=n(e),i=O(e),a=w(e);return{purge:t,playtime:r,stars:i,streak:a,total:t*r*i*a}},H=()=>T.filter(e=>!e.platformDependent),U=e=>({reached:v.filter(t=>F(e.owned?.[t.id])>0||F(e.purchased?.[t.id])>0),completedLevels:v.reduce((t,n)=>t+Math.max(0,F(e.purchaseLevels?.[n.id]??1)-1),0)}),W=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=F(e?.attempts)})}),{wins:t,attempts:n}},G=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:m(e.activePlaySeconds)},B(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:I(B(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:I(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:I(u(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:z(V(e).total)}],K=n=>{let r=B(n),l=F(n.era?.count),u=n.achievements?.counters??{},d=!!n.intro?.mainGameUnlocked,y=[];if(y.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:m(n.activePlaySeconds)},...r>0?[{id:`cycle`,label:`This Purge`,value:m(n.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:m(t(n))},...n.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:m(n.challenges.activeSeconds)}]:[]]}),d){let{reached:e,completedLevels:t}=U(n),r=F(n.resources?.[p]),i=e[e.length-1],a=f(n),o=c(r,S(n));y.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:A(r)},{id:`googol`,label:n.challenges?.active?`To goal`:`To Googol`,value:`${E(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${e.length}/${v.length}`,progress:L(e.length,v.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:I(t)},...n.globalTickspeedMultiplier!==null&&n.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${I(n.globalTickspeedMultiplier)}`}]:[],...F(n.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:I(n.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${I(a)}`}]]})}let C=te(n)?a(n):0;if(y.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:I(u.pings)},{id:`capacity`,label:`Capacity`,value:o(F(n.intro?.capacity),M(F(n.intro?.capacity),!!n.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${C}/${s()}`,progress:L(C,s())},{id:`flushed`,label:`Pools flushed`,value:`${b(n)}/${s()}`,progress:L(b(n),s())},{id:`reformats`,label:`Reformats`,value:I(u.reformats)}]}),r>0){let t=n.prestigeMuseum?.history?.[0];y.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:I(r)},{id:`points`,label:`Purge Points`,value:`${I(n.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${I(n.purge?.highestAward)} PP`},...t?[{id:`last`,label:`Last award`,value:`${I(t.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${I(n.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:e(n)?`On`:`Locked`},...F(u.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:I(u.handsFreePurges)}]:[]]})}let w=x(n);if(w.length>0&&y.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:w.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:w.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${I(e.number)}`:``}`,value:ee(e?.seconds)?m(e.seconds):`Not recorded`,wide:!0}))}),n.computeFlops?.pageUnlocked){let e=i.reduce((e,t)=>e+F(n.computeFlops?.owned?.[t.id]),0),t=i.filter(e=>F(n.computeFlops?.owned?.[e.id])>0).length;y.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:g(D(n))},{id:`units`,label:`Units owned`,value:I(e)},{id:`tiers`,label:`Tiers owned`,value:`${t}/${i.length}`,progress:L(t,i.length)}]})}if(l>0&&y.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:I(l)},{id:`kernels`,label:`Kernels`,value:I(n.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:I(Math.max(F(u.kernelsEarned),F(n.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:I(n.hyperscalerCount)}]}),r>0){let e=[...h].filter(e=>n.challenges?.completed?.[e]).length,t=W(n);y.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${e}/${h.size}`,progress:L(e,h.size)},{id:`entered`,label:`Runs started`,value:I(n.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:I(t.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:I(n.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:I(t.attempts)}]})}let T=H(),O=T.filter(e=>_(n,e.id)).length,k=V(n);return y.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${O}/${T.length}`,progress:L(O,T.length)},{id:`stars`,label:`Star bonus`,value:R(k.stars)},...n.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:z(k.purge)}]:[],...n.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:R(k.playtime)}]:[],...k.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:R(k.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:z(k.total),wide:!0}]}),y},q=l(),J=j.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,Y=j.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=j(N)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Z=j.span`
  font-size: 1.4rem;
  line-height: 1;
`,Q=j.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=j.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=j(N)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,re=j.button`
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
`,ie=j.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ae=j.div`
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
`,oe=j.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,se=({game:e})=>{let{state:t}=e,[n,i]=(0,P.useState)({}),a=G(t),o=K(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(r,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:a.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(ce,{open:t,section:e,onToggle:()=>i(n=>({...n,[e.id]:!t}))},e.id)})]})},ce=({section:e,open:t,onToggle:n})=>(0,q.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsxs)(re,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(ie,{children:e.stats.map(t=>(0,q.jsxs)(ae,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(oe,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})]});export{se as default};