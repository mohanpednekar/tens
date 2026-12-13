import{$t as e,Cn as t,Dr as n,E as r,En as i,Ft as a,Gn as o,Hr as s,Ht as c,Jt as l,Mn as u,Nn as d,On as f,Qr as p,Rn as m,Tn as h,Un as g,Ut as _,Wr as v,Wt as y,ar as b,ci as x,cr as S,er as C,fn as w,fr as T,hn as E,hr as D,li as O,mn as k,ni as A,nr as ee,pr as j,sr as M,wn as N,y as P}from"./index-B2YjfRmW.js";var F=O(x(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>M(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${M(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${M(Math.round(I(e)*100)/100)}`,V=e=>t(e),H=e=>{let t=u(I(e.purge?.count),!!e.prestigeSpeedBonusUnlocked),n=f(e),r=l(e),i=E(e);return{purge:t,playtime:n,stars:r,streak:i,total:t*n*r*i}},U=()=>D.filter(e=>!e.platformDependent),W=e=>({reached:p.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:p.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},K=t=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:y(t.activePlaySeconds)},V(t)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(t))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(t.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(e(t))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(t).total)}],q=e=>{let t=V(e),r=I(e.era?.count),a=e.achievements?.counters??{},l=!!e.intro?.mainGameUnlocked,u=[];if(u.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:y(e.activePlaySeconds)},...t>0?[{id:`cycle`,label:`This Purge`,value:y(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:y(N(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:y(e.challenges.activeSeconds)}]:[]]}),l){let{reached:t,completedLevels:n}=W(e),r=I(e.resources?.[v]),a=t[t.length-1],o=i(e),s=d(r,b(e));u.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:S(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${M(s)}%`,progress:s/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${p.length}`,progress:R(t.length,p.length)},{id:`highestTier`,label:`Top tier`,value:a?a.name:`—`},{id:`levels`,label:`Levels completed`,value:L(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(e.globalTickspeedMultiplier)}`}]:[],...I(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(e.scaleUpCount)}]:[],...o===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(o)}`}]]})}let f=ee(e)?g(e):0;if(u.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(a.pings)},{id:`capacity`,label:`Capacity`,value:_(I(e.intro?.capacity),h(I(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${f}/${m()}`,progress:R(f,m())},{id:`flushed`,label:`Pools flushed`,value:`${w(e)}/${m()}`,progress:R(w(e),m())},{id:`reformats`,label:`Reformats`,value:L(a.reformats)}]}),t>0){let n=e.prestigeMuseum?.history?.[0];u.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(t)},{id:`points`,label:`Purge Points`,value:`${L(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(e.purge?.highestAward)} PP`},...n?[{id:`last`,label:`Last award`,value:`${L(n.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:C(e)?`On`:`Locked`},...I(a.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(a.handsFreePurges)}]:[]]})}let x=T(e);if(x.length>0&&u.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:x.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:x.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:j(e?.seconds)?y(e.seconds):`Not recorded`,wide:!0}))}),e.computeFlops?.pageUnlocked){let t=n.reduce((t,n)=>t+I(e.computeFlops?.owned?.[n.id]),0),r=n.filter(t=>I(e.computeFlops?.owned?.[t.id])>0).length;u.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:c(k(e))},{id:`units`,label:`Units owned`,value:L(t)},{id:`tiers`,label:`Tiers owned`,value:`${r}/${n.length}`,progress:R(r,n.length)}]})}if(r>0&&u.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(r)},{id:`kernels`,label:`Kernels`,value:L(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(a.kernelsEarned),I(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(e.hyperscalerCount)}]}),t>0){let t=[...s].filter(t=>e.challenges?.completed?.[t]).length,n=G(e);u.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${s.size}`,progress:R(t,s.size)},{id:`entered`,label:`Runs started`,value:L(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(n.attempts)}]})}let E=U(),D=E.filter(t=>o(e,t.id)).length,O=H(e);return u.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${D}/${E.length}`,progress:R(D,E.length)},{id:`stars`,label:`Star bonus`,value:z(O.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(O.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(O.playtime)}]:[],...O.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(O.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(O.total),wide:!0}]}),u},J=a(),Y=A.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,X=A.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @media (min-width: 640px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,Z=A(P)`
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
`,ne=A(P)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.55rem;
`,re=A.button`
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
`,ie=A.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @media (min-width: 640px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,ae=A.div`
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
`,oe=A.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,se=({game:e})=>{let{state:t}=e,[n,i]=(0,F.useState)({}),a=K(t),o=q(t);return(0,J.jsxs)(Y,{"aria-label":`stats page`,children:[(0,J.jsx)(r,{title:`Game Statistics`}),(0,J.jsx)(X,{"aria-label":`stats overview`,children:a.map(e=>(0,J.jsxs)(Z,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,J.jsx)(Q,{"aria-hidden":`true`,children:e.icon}),(0,J.jsx)(te,{children:e.value}),(0,J.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,J.jsx)(ce,{open:t,section:e,onToggle:()=>i(n=>({...n,[e.id]:!t}))},e.id)})]})},ce=({section:e,open:t,onToggle:n})=>(0,J.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,J.jsxs)(re,{"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]}),t&&(0,J.jsxs)(J.Fragment,{children:[e.note&&(0,J.jsx)($,{children:e.note}),(0,J.jsx)(ie,{children:e.stats.map(t=>(0,J.jsxs)(ae,{$wide:t.wide,children:[(0,J.jsx)(`dt`,{children:t.label}),(0,J.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,J.jsx)(oe,{$tone:e.tone,"aria-hidden":`true`,children:(0,J.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})]});export{se as default};