import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Bi as t,Fr as n,G as r,Gn as i,Hi as a,Jn as o,Kn as s,Or as c,Pr as l,R as u,Rn as d,Ti as f,Tr as p,Vn as m,Xi as h,Xr as g,Yr as _,Zn as v,_r as y,cr as b,ei as x,hn as S,hr as C,ia as w,li as T,mn as E,nr as D,pi as O,qn as k,qr as ee,ta as A,ti as j,tr as M,wn as N,yn as P}from"./index-DkHUPXzT.js";var F=e(w(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>_(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${_(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${_(Math.round(I(e)*100)/100)}`,V=e=>i(e),H=e=>{let t=M(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=v(e),r=P(e),i=m(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},U=()=>O.filter(e=>!e.platformDependent),W=e=>({reached:h.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:h.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:S(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(N(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],q=e=>{let r=V(e),i=I(e.era?.count),u=e.achievements?.counters??{},m=!!e.intro?.mainGameUnlocked,v=[];if(v.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:S(e.activePlaySeconds)},...r>0?[{id:`cycle`,label:`This Purge`,value:S(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:S(s(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:S(e.challenges.activeSeconds)}]:[]]}),m){let{reached:t,completedLevels:n}=W(e),r=I(e.resources?.[a]),i=t[t.length-1],s=o(e),c=D(r,ee(e));v.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:g(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${_(c)}%`,progress:c/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${h.length}`,progress:R(t.length,h.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:L(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(e.globalTickspeedMultiplier)}`}]:[],...I(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(e.scaleUpCount)}]:[],...s===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(s)}`}]]})}let w=c(e)?C(e):0;if(v.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(u.pings)},{id:`capacity`,label:`Capacity`,value:E(I(e.intro?.capacity),k(I(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${w}/${b()}`,progress:R(w,b())},{id:`flushed`,label:`Pools flushed`,value:`${d(e)}/${b()}`,progress:R(d(e),b())},{id:`reformats`,label:`Reformats`,value:L(u.reformats)}]}),r>0){let t=e.prestigeMuseum?.history?.[0];v.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(r)},{id:`points`,label:`Purge Points`,value:`${L(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(e.purge?.highestAward)} PP`},...t?[{id:`last`,label:`Last award`,value:`${L(t.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:p(e)?`On`:`Locked`},...I(u.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(u.handsFreePurges)}]:[]]})}let T=x(e);if(T.length>0&&v.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:T.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:T.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:j(e?.seconds)?S(e.seconds):`Not recorded`,wide:!0}))}),e.computeFlops?.pageUnlocked){let t=f.reduce((t,n)=>t+I(e.computeFlops?.owned?.[n.id]),0),r=f.filter(t=>I(e.computeFlops?.owned?.[t.id])>0).length;v.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:l(n(e))},{id:`units`,label:`Units owned`,value:L(t)},{id:`tiers`,label:`Tiers owned`,value:`${r}/${f.length}`,progress:R(r,f.length)}]})}if(i>0&&v.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(i)},{id:`kernels`,label:`Kernels`,value:L(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(u.kernelsEarned),I(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(e.hyperscalerCount)}]}),r>0){let n=[...t].filter(t=>e.challenges?.completed?.[t]).length,r=G(e);v.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${n}/${t.size}`,progress:R(n,t.size)},{id:`entered`,label:`Runs started`,value:L(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(r.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(r.attempts)}]})}let O=U(),A=O.filter(t=>y(e,t.id)).length,M=H(e);return v.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${A}/${O.length}`,progress:R(A,O.length)},{id:`stars`,label:`Star bonus`,value:z(M.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(M.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(M.playtime)}]:[],...M.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(M.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(M.total),wide:!0}]}),v},J=T(),Y=A.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,X=A.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Z=A(u)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Q=A.span`
  font-size: 1.4rem;
  line-height: 1;
`,te=A.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=A.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=A(u)`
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
`,le=({game:e})=>{let{state:t}=e,[n,i]=(0,F.useState)({}),a=K(t),o=q(t);return(0,J.jsxs)(Y,{"aria-label":`stats page`,children:[(0,J.jsx)(r,{title:`Game Statistics`}),(0,J.jsx)(X,{"aria-label":`stats overview`,children:a.map(e=>(0,J.jsxs)(Z,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,J.jsx)(Q,{"aria-hidden":`true`,children:e.icon}),(0,J.jsx)(te,{children:e.value}),(0,J.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,J.jsx)(ue,{open:t,section:e,onToggle:()=>i(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,F.useId)();return(0,J.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,J.jsx)(re,{children:(0,J.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,J.jsx)(ae,{id:r,hidden:!t,children:t&&(0,J.jsxs)(J.Fragment,{children:[e.note&&(0,J.jsx)($,{children:e.note}),(0,J.jsx)(oe,{children:e.stats.map(t=>(0,J.jsxs)(se,{$wide:t.wide,children:[(0,J.jsx)(`dt`,{children:t.label}),(0,J.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,J.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,J.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};