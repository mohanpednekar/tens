import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./Switch--VDMfdhw.js";import{$r as n,As as r,Bi as i,Bo as a,Br as o,Bt as s,Di as c,Gt as l,Hr as u,Ht as d,Kt as f,Li as p,Mi as m,Qr as h,Rt as g,Tr as _,U as v,Ur as y,Ut as b,V as ee,Vt as te,W as ne,Wo as re,Wr as ie,Wt as ae,Xo as x,Zt as oe,_a as se,a as ce,aa as le,ac as ue,cs as de,d as S,dc as C,di as fe,er as pe,fc as w,fi as me,fs as he,g as ge,hs as _e,ic as ve,ir as ye,ji as T,l as E,lr as be,ls as xe,ma as Se,mc as Ce,mi as we,n as Te,nr as Ee,o as De,pi as Oe,pr as ke,ps as D,qo as Ae,qt as je,rc as Me,s as O,tr as Ne,u as k,vs as Pe,yr as Fe,ys as Ie,zs as Le,zt as Re}from"./PageHeader-yQY6gMhl.js";import{a as ze,b as Be,g as Ve,h as He,i as Ue,m as We,q as Ge,x as Ke,y as qe}from"./index-DwzuEFmk.js";import{t as Je}from"./StatCard-Ch4c3f7O.js";import{_ as Ye}from"./dailyChallenges-CE2BeZDC.js";import{t as Xe}from"./FactoryTab-DUjNRWBu.js";import{t as Ze}from"./react-DlmbjZJV.js";var A=ge(),Qe=({game:e})=>{if(!T(e.state))return null;let n=!!e.buyMaxMode;return(0,A.jsx)(t,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>e.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},j=w.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,$e=w(O)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&C`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,et=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],tt=({game:e})=>(0,A.jsx)(j,{role:`group`,"aria-label":`buy mode`,children:et.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,A.jsx)($e,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),nt=w.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,M=w(O)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&C`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,rt=({value:e,onChange:t})=>(0,A.jsx)(nt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(D).map(n=>{let r=Ge[n],i=e===n;return(0,A.jsx)(M,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Auto Boost preference: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),N=w.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,it=w(O)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&C`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,at=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (your Auto Boost preset).`}],ot=({value:e,onChange:t})=>(0,A.jsx)(N,{role:`group`,"aria-label":`sprint reward choice`,children:at.map(n=>{let r=e===n.id;return(0,A.jsx)(it,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),P=e(Ze(),1),st=w.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ct=w.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,lt=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,F=w(Je)`
  gap: 0.4rem;
`,I=w.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ut=w.div`
  align-items: center;
  column-gap: 0.6rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  min-height: 2.75rem;
  padding: 0.35rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }

  & > :last-child {
    justify-self: end;
  }
`,dt=w.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$narrow?`4.75rem`:`18.5rem`}, 1fr));
`,ft=({tier:e})=>(0,A.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,A.jsx)(S,{children:e.name}),(0,A.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),pt=w.div`
  background: ${e=>e.$bare?`transparent`:e.theme.color.surfaceSunken};
  border: ${e=>e.$bare?`none`:`1px solid ${e.theme.color.border}`};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
  font-size: ${e=>e.$narrow?`0.88em`:`1em`};

  /* Narrow (symbol-only) cells: a slightly smaller Switch so even "MB" + Switch fit three-up at 320px. */
  ${e=>e.$narrow&&`
    & button[aria-pressed] {
      flex-shrink: 0;
      zoom: 0.85;
    }
  `}
  padding: ${e=>e.$bare?`0`:`0.35rem 0.3rem 0.35rem 0.4rem`};
`,mt=w.div`
  align-items: start;
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-left: 3px solid ${e=>e.$accent};
  border-radius: ${e=>e.theme.radius.sm};
  column-gap: 0.3rem;
  display: grid;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  padding: 0.35rem 0.25rem 0.35rem 0.45rem;

  & > :first-child {
    align-items: center;
    display: flex;
    font-size: 0.88em;
    font-weight: 600;
    min-height: 1.9rem;
  }
`,ht=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,gt=w.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,_t=w.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,vt=w.div`
  align-items: center;
  aspect-ratio: 1.25;
  background: ${e=>e.$on?`color-mix(in srgb, ${e.theme.color.good} 14%, ${e.theme.color.surface})`:e.theme.color.surface};
  border: 1px solid ${e=>e.$on?e.theme.color.good:e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 2px;
  justify-content: center;
  min-width: 0;
  padding: 2px;
`,yt=w.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,bt=w.span`
  display: flex;
  gap: 4px;
`,xt=w.button`
  align-items: center;
  background: none;
  border: 0;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  display: inline-flex;
  font: inherit;
  font-size: 0.72rem;
  gap: 2px;
  min-height: 1.4rem;
  padding: 0 2px;

  &::after {
    // Filled when on, a hollow ring when off: the state reads by shape too, not by colour alone.
    background: ${e=>e.$on?e.theme.color.good:`transparent`};
    border-radius: 50%;
    box-shadow: ${e=>e.$on?`none`:`inset 0 0 0 1.5px ${e.theme.color.borderStrong}`};
    content: '';
    display: inline-block;
    height: 8px;
    width: 8px;
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 1px;
  }
`,St=w.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ct=w.div`
  align-items: center;
  display: flex;
  /* $wrap (inline-action cells): when a long cost won't fit, the button drops to its own line
     instead of the name collapsing to an ellipsis — one line whenever it fits. */
  flex-wrap: ${e=>e.$wrap?`wrap`:`nowrap`};
  gap: 0.15rem;
  row-gap: 0.3rem;
  justify-content: space-between;
  min-height: 1.9rem;

  /* Wide (global) rows: the name takes the slack so the interval, Switch and action columns line up row to row. */
  ${e=>e.$wrap&&!e.$narrow&&`
    column-gap: 0.4rem;

    & > span:first-child {
      flex: 1 1 auto;
    }
  `}

  & > span:first-child {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,wt=w.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.8em;
  font-weight: 400;
  margin-left: auto;
  white-space: nowrap;

  ${e=>e.$wide&&`
    margin-left: 0;
    min-width: 2.9em;
    text-align: right;
  `}
`,L=w.span`
  flex-shrink: 0;

  /* Wide rows: a fixed-width action column keeps the Switch at the same x on every row. */
  ${e=>!e.$narrow&&`
    min-width: 4.2rem;

    & > button {
      width: 100%;
    }
  `}

  & > button {
    min-width: 3.75rem;
    padding: 0.35em 0.5em;
  }

  /* Glyph dropped inline (colour already says upgrade vs unlock) so the name keeps its width. */
  & > button > :first-child {
    display: none;
  }

  ${e=>e.$narrow&&`
    flex-shrink: 0;
    margin-left: auto;
    /* Common minimum so a wide cost (1,000 PP) doesn't shift its row's interval/Switch columns. */
    min-width: 4.4rem;

    && > button {
      white-space: nowrap;
      width: 100%;
      font-size: 0.78rem;
      min-height: 1.6rem;
      min-width: 0;
      padding: 0.15em 0.45em;
    }
  `}
`,R=w.div`
  & > button {
    min-width: 0;
    padding-left: 0.4em;
    padding-right: 0.4em;
    width: 100%;
  }

  ${e=>e.$narrow&&`
    & > button > :first-child {
      display: none;
    }

    /* Long costs (1.6e15 PP) wrap rather than ellipsize, so the price is never hidden. */
    & > button > span {
      overflow: visible;
      overflow-wrap: anywhere;
      white-space: normal;
    }
  `}
`,Tt=w.span`
  font-weight: 600;
  min-width: 0;
`,z=w.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Et=w.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Dt=w.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Ot=w.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
  text-align: left;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,B=w.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,kt=w.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,V=w.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,H=w(O)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,At=w.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,U=(e,t)=>Math.min(100,Math.round(e/t*100)),W=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Ce();return(0,A.jsxs)(kt,{children:[(0,A.jsx)(At,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,A.jsxs)(A.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,A.jsx)(S,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=Ce();return(0,A.jsxs)(At,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,A.jsxs)(H,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:U(r,n),$progressColor:t,children:[(0,A.jsx)(E,{children:s}),(0,A.jsx)(k,{children:c}),(0,A.jsx)(S,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),q=({ariaLabel:e,narrow:n=!1,bare:r=!1,inlineAction:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:v})=>{let y=`${o} ${l?`active`:`paused`}`,b=c?v:g;return(0,A.jsxs)(pt,{$bare:r,$narrow:n,"aria-label":e,title:p,children:[(0,A.jsxs)(Ct,{$narrow:n,$wrap:i,children:[(0,A.jsxs)(Tt,{children:[c&&u&&!a&&(0,A.jsx)(S,{role:`img`,"aria-label":y,children:l?`active `:`paused `}),a&&(c&&u?(0,A.jsx)(Et,{$dimmed:!l,role:`img`,"aria-label":y,title:f,children:a}):(0,A.jsx)(z,{children:a})),s]}),c&&m&&(0,A.jsx)(wt,{$wide:!n,children:m}),i&&(b||!n&&c&&u)&&(0,A.jsx)(L,{$narrow:n,children:b}),c&&u&&(0,A.jsx)(t,{$on:l,"aria-label":d,"aria-pressed":l,onClick:u,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!u&&_,!c&&h]}),!i&&b&&(0,A.jsx)(R,{$narrow:n,children:b})]})},jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Mt=w.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Nt=w.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Pt=w(O)`
  min-width: 32px;
  min-height: 32px;
  padding: 0;
`,Ft={id:`kernels`,icon:`⏻`,label:`Kernels`,ariaLabel:`open kernels`,title:`Kernels — spend Kernels earned by Rebooting`},It=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Lt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,Rt=e=>String(Number(e.toFixed(2))),J=e=>`${Number((e/3600).toFixed(1))}h`,zt=e=>{let t=y(e+1);if(t>1)return`${x(y(e))} → ${x(t)} PP per extra digit`;let[n,r]=[u(e),u(e+1)];return`1 PP per ${x(n)} → ${x(r)} extra digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let[s,c]=(0,P.useState)(!1);return(0,A.jsxs)(ut,{"aria-label":e,children:[(0,A.jsxs)(Dt,{children:[(0,A.jsx)(Tt,{children:(0,A.jsxs)(Ot,{"aria-expanded":s,"aria-label":`${n} details`,onClick:()=>{s||a?.(),c(e=>!e)},type:`button`,children:[(0,A.jsx)(z,{children:t}),n]})}),r&&(0,A.jsx)(V,{"aria-label":`${n} value`,children:r})]}),o,s&&(0,A.jsx)(B,{"aria-label":`${n} description`,children:i})]})},Bt=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],X=({game:e,ref:u})=>{let{state:y,actions:C}=e,w=Ce(),{purge:ge}=y,E=ge.points??0,D=ge.count??0,k=y.era?.count??0,Ge=D===0,Je=se(y),[Ze,j]=(0,P.useState)(`automation`),[$e,et]=(0,P.useState)(null),nt=a(y),M=y.prestigeDoublePpLevel??0,N=o(M),it=!Ge&&E>=N,at=!y.prestigeSpeedBonusUnlocked&&E>=1,ut=ie(D,!0),wt=!y.playtimeBonusUnlocked&&E>=100,L=h(y),R=n(L),z=J(Fe(y)),Et=J(Fe({...y,sleepModeCapLevel:L+1})),Dt=J(Me),Ot=!y.cacheWarmUnlocked&&E>=20,B=oe(y),kt=_({...y,playtimeBonusUnlocked:!0}),V=Ie.some(e=>!!y.intro?.[e.autoFlagField]),H=y.computeAutoChargeEnabled??!0,U=y.intro?.computeAutoBoostEnabled??!0,X=y.eons?.balance??0,Vt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Ht=Vt(Bt,e=>e.owned(y)),Ut=Vt(ue,e=>(y.autobuyers?.[e.id]??null)!==null||!!y.tierTickspeedAutobuyer?.[e.id]),Wt=k>=1||X>0,Z=D>=1||k>=1,Gt=T(y),Q=[...jt.filter(e=>e.id===`automation`?Z||V:Z||Gt),...Wt?[Ft]:[]],Kt=Q.some(e=>e.id===Ze)?Ze:Q[0]?.id,qt=We(Q,Kt,j,{inner:!0,dark:w.mode===`dark`}),Jt=Be(y);(0,P.useImperativeHandle)(u,()=>({cycleTab(){Q.length<2||j(e=>{let t=Q.findIndex(t=>t.id===e);return Q[(Math.max(t,0)+1)%Q.length].id})}}));let Yt={kernels:Wt&&Jt&&`kernel upgrade available`,automation:qe(y)&&`automation perk available`,prestige:Ke(y)&&`prestige perk available`},Xt=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,A.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Je||E<t,icon:`⏫`,label:r??`${x(t)} PP`,onClick:i,points:E,progressLabel:a,title:o}),Zt=e=>m(y,e.id)?(0,A.jsxs)(O,{"aria-label":`Start challenge ${Ue(e)} to unlock ${e.target} speed upgrades${nt?` (disabled: another challenge is active)`:``}`,disabled:!!nt,onClick:()=>et(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,A.jsxs)(O,{"aria-label":`Challenge ${e.id} ${ze(e).toLowerCase()}`,disabled:!0,title:ze(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),Qt=(e,t)=>{let n=re(e,t);return n&&!Ae(y,n.id)?n:null},$t=ue.every(e=>{let t=y.autobuyerIntervalLevels?.[e.id]??0,n=y.tierTickspeedIntervalLevels?.[e.id]??0;return(y.autobuyers[e.id]??null)!==null&&!!y.tierTickspeedAutobuyer?.[e.id]&&t>=b(e.id)&&n>=me()&&!Qt(`tierTickspeed`,e.id)&&!Qt(`tierAutobuyer`,e.id)}),en=()=>{let e=g(y),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:xe,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:de,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,A.jsx)(A.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,A.jsxs)(Mt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,A.jsx)(Pt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>C.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,A.jsx)(Nt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,A.jsx)(Pt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>C.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},tn=()=>(0,A.jsxs)(lt,{"aria-label":`automation firmware page`,children:[Z&&(0,A.jsxs)(F,{"aria-label":`global automation category`,children:[(0,A.jsx)(I,{children:`Global Automation`}),(0,A.jsx)(dt,{children:Ht.map(e=>{let t=e.owned(y),n=e.enabled(y),r=c(y,e.key),i=y.automationIntervalLevels?.[e.key]??0,a=i>=l(e.key),o=je(e.key,i),s=re(`global`,e.key),u=s&&!Ae(y,s.id)?s:null;return(0,A.jsx)(q,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,A.jsx)(W,{current:D,milestone:be(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>C[e.setEnabled](!n),owned:t,ownedAction:r?u?Zt(u):Xt({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${x(o)} Purge Points — interval ×0.9`,onClick:()=>C.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?Lt(f(y,e.key)*1e3):null,title:r&&a?`${e.name}: every ${It(f(y,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),y.autoPurge!=null&&en()]}),Z&&(0,A.jsxs)(F,{"aria-label":`tier autobuyers category`,children:[(0,A.jsx)(I,{children:`Tier Autobuyers`}),$t?(0,A.jsx)(_t,{"aria-label":`tier autobuyer tiles`,role:`group`,children:ue.map((e,t)=>{let n=y.autobuyersEnabled?.[e.id]??!0,r=y.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,A.jsxs)(vt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,A.jsx)(yt,{$color:w.tierAccents[t%w.tierAccents.length],children:(0,A.jsx)(ft,{tier:e})}),(0,A.jsxs)(bt,{children:[(0,A.jsx)(S,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,A.jsx)(xt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>C.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,A.jsx)(S,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,A.jsx)(xt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>C.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,A.jsxs)(ht,{children:[(0,A.jsxs)(gt,{"aria-hidden":`true`,children:[(0,A.jsx)(`span`,{children:`Tier`}),(0,A.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,A.jsx)(`span`,{children:`🤖 Buy`})]}),Ut.map((e,t)=>{let n=(y.autobuyers[e.id]??null)!==null,r=y.autobuyersEnabled?.[e.id]??!0,i=ae(e.id),a=y.autobuyerIntervalLevels?.[e.id]??0,o=a>=b(e.id),c=a>=s(e.id),l=n?Re(y,e.id):1,u=d(a,e.id),f=y.tierTickspeedAutobuyer?.[e.id]??!1,p=y.tierTickspeedAutobuyerEnabled?.[e.id]??!0,m=y.tierTickspeedIntervalLevels?.[e.id]??0,h=m>=me(),g=we(m,e.id),_=Qt(`tierTickspeed`,e.id),v=Qt(`tierAutobuyer`,e.id);return(0,A.jsxs)(mt,{$accent:w.tierAccents[t%w.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,A.jsx)(ft,{tier:e}),(0,A.jsx)(q,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:p,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,A.jsx)(W,{current:D,milestone:fe(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>C.setTierTickspeedAutobuyerEnabled(e.id,!p),owned:f,ownedAction:_?Zt(_):Xt({maxed:h,cost:g,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${m+1} for ${x(g)} Purge Points — interval ×0.9`,onClick:()=>C.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:f&&!h?Lt(Oe(y,e.id)*1e3):null,title:f&&h?`${e.name} tickspeed autobuyer: every ${It(Oe(y,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,A.jsx)(q,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,A.jsx)(W,{current:D,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>C.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:v?Zt(v):Xt({maxed:o,cost:u,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${x(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${x(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>C.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?l>1?`×${l}`:Lt(te(y,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${It(te(y,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),V&&(0,A.jsxs)(F,{"aria-label":`power automation category`,children:[(0,A.jsx)(I,{children:`Power Automation`}),(0,A.jsxs)(dt,{children:[V&&(0,A.jsx)(q,{ariaLabel:`auto-charge row`,enabled:H,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>C.setComputeAutoChargeEnabled(!H),owned:!0,statusTitle:H?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,A.jsx)(q,{ariaLabel:`auto boost row`,enabled:U,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>C.setComputeAutoBoostEnabled(!U),owned:!0,statusTitle:U?`Auto Boost spends one token on your preferred Boost preset with each automatic charge`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it and choose its preset here`,toggleLabel:`Auto Boost`}),(0,A.jsxs)(pt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,A.jsx)(Ct,{children:(0,A.jsx)(Tt,{children:`Boost preset`})}),(0,A.jsx)(rt,{onChange:C.setComputeAutoBoostType,value:y.intro.computeAutoBoostType??`standard`})]})]})]}),y.computeFlops?.pageUnlocked&&(0,A.jsxs)(F,{"aria-label":`compute autobuyers category`,children:[(0,A.jsx)(I,{children:`Compute Autobuyers`}),(0,A.jsx)(_t,{"aria-label":`compute autobuyer tiles`,role:`group`,children:Pe.map(e=>{let t=(y.computeFlopsAutobuyers?.[e.id]??null)!==null,n=y.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=ye(e.id);return(0,A.jsxs)(vt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,A.jsx)(yt,{$dimmed:!t,children:(0,A.jsx)(ft,{tier:e})}),t?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(S,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,A.jsx)(xt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>C.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,A.jsx)(St,{children:(0,A.jsx)(W,{current:k,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),nn=()=>(0,A.jsxs)(lt,{"aria-label":`prestige firmware page`,children:[Z&&(0,A.jsxs)(F,{"aria-label":`purge points category`,children:[(0,A.jsx)(I,{children:`Purge Points`}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Multiplies all production, growing with your Purge count: ×1.1 after the 1st Purge, ×2 at 10, ×3 at 100, ×4 at 1,000… (×(1 + log₁₀ Purges)). One-time purchase, permanent.`,icon:`🚀`,name:`Speed bonus`,value:y.prestigeSpeedBonusUnlocked?`Production ×${Rt(ut)}`:`Production ×1 → ×${Rt(ut)}`,children:y.prestigeSpeedBonusUnlocked?(0,A.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,A.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!at,icon:`🔓`,label:`${x(1)} PP`,onClick:C.buyPrestigeSpeedBonus,points:E,progressLabel:`Speed bonus unlock PP progress`})}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${Dt}: ${ve.map(e=>x(e)).join(` / `)} PP, up to ${J(86400)}.`,icon:`😴`,name:`Sleep mode`,value:R===null?`Time away: up to ${z}`:`Time away: up to ${z} → ${Et}`,children:R===null?(0,A.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,A.jsx)(K,{ariaLabel:`Buy Sleep mode level ${L+1} for ${x(R)} Purge Points — +${Dt} of time away`,color:`#a78bfa`,cost:R,disabled:E<R,icon:`⏫`,label:`${x(R)} PP`,onClick:C.buySleepModeCapUpgrade,points:E,progressLabel:`Sleep mode upgrade PP progress`})}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:zt(M),children:(0,A.jsx)(K,{ariaLabel:`Buy Compression level ${M+1} for ${x(N)} Purge Points — ${M<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:N,disabled:!it,icon:`⏫`,label:`${x(N)} PP`,onClick:C.buyPrestigeDoublePp,points:E,progressLabel:`Compression upgrade PP progress`})}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${B.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:y.cacheWarmUnlocked?`Runs start with ${B.symbol} level 1 done`:`Start runs with ${B.symbol} level 1 done`,children:y.cacheWarmUnlocked?(0,A.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,A.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!Ot,icon:`🔓`,label:`${x(20)} PP`,onClick:C.buyCacheWarm,points:E,progressLabel:`Cache Warm unlock PP progress`})}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:y.playtimeBonusUnlocked?`Production ×${Rt(kt)}`:`+1% production per hour played`,children:y.playtimeBonusUnlocked?(0,A.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,A.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!wt,icon:`🔓`,label:`${x(100)} PP`,onClick:C.buyPlaytimeBonus,points:E,progressLabel:`Playtime bonus unlock PP progress`})}),(y.autoPurge!=null||Se(y))&&(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:Se(y)?null:`Keep producing past 1 Googol Bytes`,children:Se(y)?(0,A.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,A.jsx)(At,{$color:w.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,A.jsxs)(F,{"aria-label":`purchasing category`,children:[(0,A.jsx)(I,{children:`Purchasing`}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,A.jsx)(tt,{game:e})}),(Gt||Z)&&(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:T(y)?null:`Locked: earn the Click fast, buy max achievement`,children:T(y)?(0,A.jsx)(Qe,{game:e}):null})]}),p(y)&&i(y)&&(0,A.jsxs)(F,{"aria-label":`sprint rewards category`,children:[(0,A.jsx)(I,{children:`Sprints`}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,A.jsx)(ot,{onChange:C.setTrialRewardChoice,value:Ye(y)})})]})]}),rn=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:i})=>(0,A.jsx)(K,{ariaLabel:e,color:`#a78bfa`,cost:t,disabled:n,icon:`🏷️`,label:`${x(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:X,progressLabel:i}),$=e=>`${x(e*100)}%/s`,an=()=>{let e=y.hyperscalerCount??0,n=Ne(y,`hyperscalerEfficiency`),i=le(y,`hyperscalerEfficiency`),a=_e,o=e=>a+e*Le,s=pe(`hyperscalerEfficiency`,n),c=Ne(y,`eonAmplifier`),l=le(y,`eonAmplifier`),u=pe(`eonAmplifier`,c),d=!!y.eonsUpgrades?.autoHyperscalerUnlocked,f=y.eonsUpgrades?.autoHyperscalerEnabled??!0,p=ke(e);return(0,A.jsx)(lt,{children:(0,A.jsxs)(F,{"aria-label":`kernels category`,children:[(0,A.jsx)(I,{children:`Kernels`}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${$(o(n))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${e} owned · +${$(o(n))} each`,children:rn({ariaLabel:`Buy hyperscaler for ${x(p)} Kernels`,cost:p,disabled:!ne(y),onClick:C.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${$(Le)} per second to every hyperscaler. Level ${n} of ${r.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:i?`Level ${n} (max)`:`+${$(o(n))} → +${$(o(n+1))} each`,children:i?(0,A.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):rn({ariaLabel:`Buy hyperscaler efficiency for ${x(s)} Kernels`,cost:s,disabled:!v(y,`hyperscalerEfficiency`),onClick:()=>C.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${c} of ${r.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:l?`${x(Ee(y))} Kernels per Reboot (max)`:`${x(Ee(y))} → ${x(Ee({...y,eonsUpgrades:{...y.eonsUpgrades,eonAmplifierLevel:c+1}}))} Kernels per Reboot`,children:l?(0,A.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):rn({ariaLabel:`Buy kernel amplifier for ${x(u)} Kernels`,cost:u,disabled:!v(y,`eonAmplifier`),onClick:()=>C.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,A.jsx)(Y,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:d?null:`Buys hyperscalers for you`,children:d?(0,A.jsx)(t,{$on:f,"aria-label":`Auto Hyperscaler`,"aria-pressed":f,onClick:()=>C.setAutoHyperscalerEnabled(!f),title:`${f?`Pause`:`Resume`} Auto Hyperscaler`}):rn({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!ee(y),onClick:C.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})})},on=e=>({automation:tn,prestige:nn,kernels:an})[e]?.();return(0,A.jsxs)(st,{ref:qt.ref,"data-swipe-views":qt.enabled?!0:void 0,children:[(0,A.jsx)(Te,{title:`Firmware Upgrades`,children:Kt===`kernels`&&Wt?(0,A.jsxs)(ce,{"aria-label":`kernels display`,children:[`⏻ `,x(X),` `,X===1?`Kernel`:`Kernels`]}):Z&&(0,A.jsxs)(ce,{"aria-label":`purge points display`,children:[`✦ `,x(E),` PP`]})}),(0,A.jsx)(De,{label:`firmware view`,onChange:j,tabs:Q.map(e=>({...e,adornment:Yt[e.id]&&(0,A.jsx)(ct,{"aria-label":Yt[e.id]})})),value:Kt}),(0,A.jsx)(Ve,{swipe:qt,renderPreview:e=>(0,A.jsxs)(A.Fragment,{children:[on(e),(0,A.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:on(Kt)}),(0,A.jsx)(He,{swipe:qt,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,A.jsx)(Xe,{def:$e?he.find(e=>e.id===$e):null,onCancel:()=>et(null),onConfirm:()=>{C.enterChallenge($e),et(null)},state:y})]})};export{Ft as KERNELS_TAB,jt as PERKS_TABS,X as default};