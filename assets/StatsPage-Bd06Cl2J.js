import{$t as e,An as t,Cr as n,E as r,Fr as i,Gn as a,Jt as o,On as s,Pn as c,Qn as l,Qr as u,Rn as d,Xn as f,Xr as p,Yt as m,_n as h,bn as g,br as ee,fi as _,gr as v,hr as y,in as b,jn as x,kn as S,oi as C,pr as w,qt as T,sr as E,ur as D,vi as O,xr as k,y as A,yi as j,yn as M,zn as N,zt as P}from"./index-C_p5OtTe.js";var F=j(O(),1),I=e=>Number.isFinite(Number(e))?Math.max(0,Number(e)):0,L=e=>y(Math.floor(I(e))),R=(e,t)=>t>0?Math.min(1,I(e)/t):0,z=e=>`+${y(Math.round((I(e)-1)*1e3)/10)}%`,B=e=>`×${y(Math.round(I(e)*100)/100)}`,V=e=>s(e),H=t=>{let n=d(I(t.purge?.count),!!t.prestigeSpeedBonusUnlocked),r=c(t),i=e(t),a=g(t);return{purge:n,playtime:r,stars:i,streak:a,total:n*r*i*a}},U=()=>n.filter(e=>!e.platformDependent),W=e=>({reached:C.filter(t=>I(e.owned?.[t.id])>0||I(e.purchased?.[t.id])>0),completedLevels:C.reduce((t,n)=>t+Math.max(0,I(e.purchaseLevels?.[n.id]??1)-1),0)}),G=e=>{let t=0,n=0;return Object.values(e.daily?.results??{}).forEach(e=>{Object.values(e??{}).forEach(e=>{e?.won&&(t+=1),n+=I(e?.attempts)})}),{wins:t,attempts:n}},te=e=>[{id:`playTime`,icon:`⏱️`,label:`Play time`,value:m(e.activePlaySeconds)},V(e)>0?{id:`purges`,icon:`🧹`,label:`Purges`,value:L(V(e))}:{id:`pings`,icon:`📡`,label:`Pings`,value:L(e.achievements?.counters?.pings)},{id:`stars`,icon:`⭐`,label:`Stars`,value:L(b(e))},{id:`bonus`,icon:`🚀`,label:`Bonus`,value:B(H(e).total)}],K=e=>{let n=V(e),r=I(e.era?.count),s=e.achievements?.counters??{},c=!!e.intro?.mainGameUnlocked,d=[];if(d.push({id:`time`,name:`Time`,icon:`⏱️`,tone:`info`,stats:[{id:`activePlay`,label:`Active play`,value:m(e.activePlaySeconds)},...n>0?[{id:`cycle`,label:`This Purge`,value:m(e.purge?.cycleSeconds)}]:[],{id:`sleepCap`,label:`Sleep mode cap`,value:m(S(e))},...e.challenges?.active?[{id:`challengeTime`,label:`Challenge run`,value:m(e.challenges.activeSeconds)}]:[]]}),c){let{reached:t,completedLevels:n}=W(e),r=I(e.resources?.[u]),i=t[t.length-1],a=x(e),o=N(r,w(e));d.push({id:`factory`,name:`Factory`,icon:`🏭`,tone:`accent`,stats:[{id:`balance`,label:`Balance`,value:v(r)},{id:`googol`,label:e.challenges?.active?`To goal`:`To Googol`,value:`${y(o)}%`,progress:o/100},{id:`tiers`,label:`Tiers reached`,value:`${t.length}/${C.length}`,progress:R(t.length,C.length)},{id:`highestTier`,label:`Top tier`,value:i?i.name:`—`},{id:`levels`,label:`Levels completed`,value:L(n)},...e.globalTickspeedMultiplier!==null&&e.globalTickspeedMultiplier!==void 0?[{id:`accelerate`,label:`Accelerate`,value:`Lv ${L(e.globalTickspeedMultiplier)}`}]:[],...I(e.scaleUpCount)>0?[{id:`scaleUps`,label:`Scale Ups`,value:L(e.scaleUpCount)}]:[],...a===null?[]:[{id:`overclock`,label:`Overclock`,value:`Lv ${L(a)}`}]]})}let g=D(e)?f(e):0;if(d.push({id:`foundry`,name:`Foundry`,icon:`🔧`,tone:`good`,stats:[{id:`pings`,label:`Pings`,value:L(s.pings)},{id:`capacity`,label:`Capacity`,value:o(I(e.intro?.capacity),t(I(e.intro?.capacity),!!e.intro?.byteCreated))},{id:`pools`,label:`Pools live`,value:`${g}/${a()}`,progress:R(g,a())},{id:`flushed`,label:`Pools flushed`,value:`${h(e)}/${a()}`,progress:R(h(e),a())},{id:`reformats`,label:`Reformats`,value:L(s.reformats)}]}),n>0){let t=e.prestigeMuseum?.history?.[0];d.push({id:`purge`,name:`Purge`,icon:`🧹`,tone:`warn`,stats:[{id:`lifetime`,label:`Lifetime Purges`,value:L(n)},{id:`points`,label:`Purge Points`,value:`${L(e.purge?.points)} PP`},{id:`best`,label:`Best award`,value:`${L(e.purge?.highestAward)} PP`},...t?[{id:`last`,label:`Last award`,value:`${L(t.pointsAwarded)} PP`}]:[],{id:`compression`,label:`Compression`,value:`Lv ${L(e.prestigeDoublePpLevel)}`},{id:`overflow`,label:`Overflow mode`,value:E(e)?`On`:`Locked`},...I(s.handsFreePurges)>0?[{id:`handsFree`,label:`Hands-free Purges`,value:L(s.handsFreePurges)}]:[]]})}let _=ee(e);if(_.length>0&&d.push({id:`recentPrestiges`,name:`Recent Prestiges`,icon:`⏱️`,tone:`warn`,collapsedByDefault:!0,note:_.some(e=>e?.kind===`reboot`)?`Purge: game time. Reboot: active play.`:`Game time`,stats:_.map((e,t)=>({id:`prestige-${t}`,label:`${e?.kind===`reboot`?`Reboot`:`Purge`}${e?.number>0?` #${L(e.number)}`:``}`,value:k(e?.seconds)?m(e.seconds):`Not recorded`,wide:!0}))}),e.computeFlops?.pageUnlocked){let t=i.reduce((t,n)=>t+I(e.computeFlops?.owned?.[n.id]),0),n=i.filter(t=>I(e.computeFlops?.owned?.[t.id])>0).length;d.push({id:`compute`,name:`Compute`,icon:`🖥️`,tone:`violet`,stats:[{id:`flops`,label:`Flops boost`,value:T(M(e))},{id:`units`,label:`Units owned`,value:L(t)},{id:`tiers`,label:`Tiers owned`,value:`${n}/${i.length}`,progress:R(n,i.length)}]})}if(r>0&&d.push({id:`reboot`,name:`Reboot`,icon:`⏻`,tone:`danger`,stats:[{id:`reboots`,label:`Reboots`,value:L(r)},{id:`kernels`,label:`Kernels`,value:L(e.eons?.balance)},{id:`kernelsEarned`,label:`Kernels earned`,value:L(Math.max(I(s.kernelsEarned),I(e.eons?.balance)))},{id:`hyperscalers`,label:`Hyperscalers`,value:L(e.hyperscalerCount)}]}),n>0){let t=[...p].filter(t=>e.challenges?.completed?.[t]).length,n=G(e);d.push({id:`challenges`,name:`Challenges`,icon:`🏁`,tone:`info`,stats:[{id:`completed`,label:`Completed`,value:`${t}/${p.size}`,progress:R(t,p.size)},{id:`entered`,label:`Runs started`,value:L(e.challenges?.enteredCount)},{id:`dailyWins`,label:`Sprint wins`,value:L(n.wins)},{id:`dailyStreak`,label:`Sprint streak`,value:L(e.daily?.streak)},{id:`dailyAttempts`,label:`Sprint attempts`,value:L(n.attempts)}]})}let b=U(),O=b.filter(t=>l(e,t.id)).length,A=H(e);return d.push({id:`bonuses`,name:`Bonuses`,icon:`🚀`,tone:`warn`,stats:[{id:`achievements`,label:`Achievements`,value:`${O}/${b.length}`,progress:R(O,b.length)},{id:`stars`,label:`Star bonus`,value:z(A.stars)},...e.prestigeSpeedBonusUnlocked?[{id:`purgeBonus`,label:`Purge bonus`,value:B(A.purge)}]:[],...e.playtimeBonusUnlocked?[{id:`playtimeBonus`,label:`Playtime bonus`,value:z(A.playtime)}]:[],...A.streak>1?[{id:`trialStreak`,label:`Sprint bonus`,value:z(A.streak)}]:[],{id:`total`,label:`Bonus multiplier`,value:B(A.total),wide:!0}]}),d},q=P(),J=_.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  container: stats / inline-size;
`,Y=_.div`
  display: grid;
  gap: 0.6rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`,X=_(A)`
  align-items: center;
  background: linear-gradient(160deg, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
  gap: 0.15rem;
  padding: 0.75rem 0.5rem;
  text-align: center;
`,Z=_.span`
  font-size: 1.4rem;
  line-height: 1;
`,Q=_.span`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
`,$=_.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  letter-spacing: 0.03em;
`,ne=_(A)`
  border-left: 3px solid ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
  gap: 0.15rem;
`,re=_.h2`
  margin: 0;
`,ie=_.button`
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
`,ae=_.div`
  &:not([hidden]) { display: grid; gap: 0.55rem; }
`,oe=_.dl`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;

  @container stats (min-width: 38rem) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
`,se=_.div`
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
`,ce=_.div`
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 4px;
  overflow: hidden;

  span {
    background: ${e=>e.theme.color[e.$tone]??e.theme.color.accent};
    display: block;
    height: 100%;
  }
`,le=({game:e})=>{let{state:t}=e,[n,i]=(0,F.useState)({}),a=te(t),o=K(t);return(0,q.jsxs)(J,{"aria-label":`stats page`,children:[(0,q.jsx)(r,{title:`Game Statistics`}),(0,q.jsx)(Y,{"aria-label":`stats overview`,children:a.map(e=>(0,q.jsxs)(X,{$raised:!0,"aria-label":`${e.label} ${e.value}`,children:[(0,q.jsx)(Z,{"aria-hidden":`true`,children:e.icon}),(0,q.jsx)(Q,{children:e.value}),(0,q.jsx)($,{children:e.label})]},e.id))}),o.map(e=>{let t=n[e.id]??!e.collapsedByDefault;return(0,q.jsx)(ue,{open:t,section:e,onToggle:()=>i(n=>({...n,[e.id]:!t}))},e.id)})]})},ue=({section:e,open:t,onToggle:n})=>{let r=(0,F.useId)();return(0,q.jsxs)(ne,{$tone:e.tone,"aria-label":`${e.name} stats`,children:[(0,q.jsx)(re,{children:(0,q.jsxs)(ie,{"aria-controls":r,"aria-expanded":t,"aria-label":`${e.name} stats toggle`,onClick:n,type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:t?`▾`:`▸`}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.name]})}),(0,q.jsx)(ae,{id:r,hidden:!t,children:t&&(0,q.jsxs)(q.Fragment,{children:[e.note&&(0,q.jsx)($,{children:e.note}),(0,q.jsx)(oe,{children:e.stats.map(t=>(0,q.jsxs)(se,{$wide:t.wide,children:[(0,q.jsx)(`dt`,{children:t.label}),(0,q.jsx)(`dd`,{"aria-label":`${t.label} ${t.value}`,children:t.value}),t.progress!==void 0&&(0,q.jsx)(ce,{$tone:e.tone,"aria-hidden":`true`,children:(0,q.jsx)(`span`,{style:{width:`${Math.round(Math.min(1,Math.max(0,t.progress))*100)}%`}})})]},t.id))})]})})]})};export{le as default};