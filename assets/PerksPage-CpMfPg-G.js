import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./Switch-BC77c4LU.js";import{$r as n,Bs as r,Bt as i,Er as a,G as o,Go as s,Gr as c,Gt as l,H as u,Ht as d,Jo as f,Jt as p,Kt as m,Mi as h,Ni as g,Oi as _,Qt as ee,Ri as v,Ur as y,Ut as te,Vi as ne,Vo as re,Vr as ie,Vt as ae,W as oe,Wr as se,Wt as ce,Zo as b,a as le,ac as ue,ar as de,br as fe,bs as pe,d as x,ei as me,fc as S,fi as he,g as C,gs as ge,ha as _e,hc as ve,hi as ye,ic as be,js as xe,l as w,ls as Se,mi as Ce,mr as we,ms as Te,n as Ee,nr as De,o as Oe,oa as ke,oc as Ae,pc as T,pi as je,ps as Me,qt as Ne,rr as Pe,s as E,tr as Fe,u as D,ur as Ie,us as Le,va as Re,ys as ze,zt as Be}from"./PageHeader-8PLhIvkB.js";import{_ as Ve,a as He,g as Ue,h as We,i as Ge,it as O,m as Ke,v as qe,y as Je,z as Ye}from"./index-C88Nl-X8.js";import{a as Xe,n as Ze}from"./SidePanel-CHrtT2kT.js";import{t as Qe}from"./StatCard-BxRH5sJ9.js";import{t as $e}from"./FactoryTab-B4gPtFKd.js";import{t as et}from"./react-DlmbjZJV.js";var k=C(),tt=({game:e})=>{if(!h(e.state))return null;let n=!!e.buyMaxMode;return(0,k.jsx)(t,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>e.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},A=T.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,j=T(E)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&S`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,M=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],nt=({game:e})=>(0,k.jsx)(A,{role:`group`,"aria-label":`buy mode`,children:M.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,k.jsx)(j,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),rt=T.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,N=T(E)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&S`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,it=({value:e,onChange:t})=>(0,k.jsx)(rt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(Te).map(n=>{let r=O[n],i=e===n;return(0,k.jsx)(N,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),P=T.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,at=T(E)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&S`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ot=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],st=({value:e,onChange:t})=>(0,k.jsx)(P,{role:`group`,"aria-label":`sprint reward choice`,children:ot.map(n=>{let r=e===n.id;return(0,k.jsx)(at,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),ct=e(et(),1),lt=T.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ut=T.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,dt=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,F=T(Qe)`
  gap: 0.4rem;
`,I=T.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ft=T.div`
  align-items: center;
  column-gap: 0.6rem;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  min-height: 2.75rem;
  padding: 0.35rem 0;
  /* The upgrade shown in the side panel on a wide iPad. */
  ${e=>e.$selected&&`box-shadow: inset 3px 0 0 ${e.theme.color.accent}; margin-left: -0.6rem; padding-left: 0.6rem;`}

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }

  & > :last-child {
    justify-self: end;
  }
`,pt=T.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$narrow?`4.75rem`:`18.5rem`}, 1fr));
`,mt=({tier:e})=>(0,k.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,k.jsx)(x,{children:e.name}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),ht=T.div`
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
`,gt=T.div`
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
`,_t=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,vt=T.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,yt=T.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,bt=T.div`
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
`,xt=T.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,St=T.span`
  display: flex;
  gap: 4px;
`,Ct=T.button`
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
`,wt=T.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Tt=T.div`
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
`,Et=T.span`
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
`,L=T.span`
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
`,R=T.div`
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
`,Dt=T.span`
  font-weight: 600;
  min-width: 0;
`,z=T.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Ot=T.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,kt=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,At=T.button`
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
`,B=T.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,jt=T.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,V=T.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,H=T(E)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Mt=T.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Nt=(e,t)=>Math.min(100,Math.round(e/t*100)),Pt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=ve();return(0,k.jsxs)(jt,{children:[(0,k.jsx)(Mt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,k.jsxs)(k.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,k.jsx)(x,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},U=({name:e,icon:t,title:n})=>{let r=ve();return(0,k.jsxs)(Mt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},W=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,k.jsxs)(H,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Nt(r,n),$progressColor:t,children:[(0,k.jsx)(w,{children:s}),(0,k.jsx)(D,{children:c}),(0,k.jsx)(x,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),G=({ariaLabel:e,narrow:n=!1,bare:r=!1,inlineAction:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:ee})=>{let v=`${o} ${l?`active`:`paused`}`,y=c?ee:g;return(0,k.jsxs)(ht,{$bare:r,$narrow:n,"aria-label":e,title:p,children:[(0,k.jsxs)(Tt,{$narrow:n,$wrap:i,children:[(0,k.jsxs)(Dt,{children:[c&&u&&!a&&(0,k.jsx)(x,{role:`img`,"aria-label":v,children:l?`active `:`paused `}),a&&(c&&u?(0,k.jsx)(Ot,{$dimmed:!l,role:`img`,"aria-label":v,title:f,children:a}):(0,k.jsx)(z,{children:a})),s]}),c&&m&&(0,k.jsx)(Et,{$wide:!n,children:m}),i&&(y||!n&&c&&u)&&(0,k.jsx)(L,{$narrow:n,children:y}),c&&u&&(0,k.jsx)(t,{$on:l,"aria-label":d,"aria-pressed":l,onClick:u,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!u&&_,!c&&h]}),!i&&y&&(0,k.jsx)(R,{$narrow:n,children:y})]})},Ft=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],It=T.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Lt=T.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Rt=T(E)`
  min-width: 32px;
  min-height: 32px;
  padding: 0;
`,zt={id:`kernels`,icon:`⏻`,label:`Kernels`,ariaLabel:`open kernels`,title:`Kernels — spend Kernels earned by Rebooting`},Bt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Vt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,Ht=e=>String(Number(e.toFixed(2))),Ut=e=>`${Number((e/3600).toFixed(1))}h`,Wt=e=>{let t=se(e+1);if(t>1)return`${b(se(e))} → ${b(t)} PP per extra digit`;let[n,r]=[y(e),y(e+1)];return`1 PP per ${b(n)} → ${b(r)} extra digit${r===1?``:`s`}`},K=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=Xe(e??n,{title:n});return(0,k.jsxs)(ft,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,k.jsxs)(kt,{children:[(0,k.jsx)(Dt,{children:(0,k.jsxs)(At,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,k.jsx)(z,{children:t}),n]})}),r&&(0,k.jsx)(V,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,k.jsxs)(q,{"aria-label":`${n} description`,children:[r&&(0,k.jsx)(Gt,{children:r}),(0,k.jsx)(Kt,{children:i})]}):(0,k.jsx)(B,{"aria-label":`${n} description`,children:i}))]})},q=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,Gt=T.p`
  font-weight: 600;
  margin: 0;
`,Kt=T.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,qt=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Jt=({game:e,ref:y,tabletSinglePage:se=!1})=>{let{state:S,actions:C}=e,w=ve(),{purge:Te}=S,T=Te.points??0,D=Te.count??0,O=S.era?.count??0,Xe=D===0,Qe=Re(S),[et,A]=(0,ct.useState)(`automation`),[j,M]=(0,ct.useState)(null),rt=re(S),N=S.prestigeDoublePpLevel??0,P=ie(N),at=!Xe&&T>=P,ot=!S.prestigeSpeedBonusUnlocked&&T>=1,ft=c(D,!0),Et=!S.playtimeBonusUnlocked&&T>=100,L=n(S),R=me(L),z=Ut(fe(S)),Ot=Ut(fe({...S,sleepModeCapLevel:L+1})),kt=Ut(be),At=!S.cacheWarmUnlocked&&T>=20,B=ee(S),jt=a({...S,playtimeBonusUnlocked:!0}),V=pe.some(e=>!!S.intro?.[e.autoFlagField]),H=S.computeAutoChargeEnabled??!0,Nt=S.intro?.computeAutoBoostEnabled??!0,q=S.eons?.balance??0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Kt=Gt(qt,e=>e.owned(S)),Jt=Gt(Ae,e=>(S.autobuyers?.[e.id]??null)!==null||!!S.tierTickspeedAutobuyer?.[e.id]),Yt=O>=1||q>0,J=D>=1||O>=1,Xt=h(S),Y=[...Ft.filter(e=>e.id===`automation`?J||V:J||Xt),...Yt?[zt]:[]],X=Y.some(e=>e.id===et)?et:Y[0]?.id,Zt=Ke(Y,X,A,{inner:!0,dark:w.mode===`dark`}),Qt=qe(S);(0,ct.useImperativeHandle)(y,()=>({cycleTab(){Y.length<2||A(e=>{let t=Y.findIndex(t=>t.id===e);return Y[(Math.max(t,0)+1)%Y.length].id})}}));let $t={kernels:Yt&&Qt&&`kernel upgrade available`,automation:Ve(S)&&`automation perk available`,prestige:Je(S)&&`prestige perk available`},en=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,k.jsx)(W,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Qe||T<t,icon:`⏫`,label:r??`${b(t)} PP`,onClick:i,points:T,progressLabel:a,title:o}),tn=e=>g(S,e.id)?(0,k.jsxs)(E,{"aria-label":`Start challenge ${Ge(e)} to unlock ${e.target} speed upgrades${rt?` (disabled: another challenge is active)`:``}`,disabled:!!rt,onClick:()=>M(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,k.jsxs)(E,{"aria-label":`Challenge ${e.id} ${He(e).toLowerCase()}`,disabled:!0,title:He(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),Z=(e,t)=>{let n=s(e,t);return n&&!f(S,n.id)?n:null},nn=Ae.every(e=>{let t=S.autobuyerIntervalLevels?.[e.id]??0,n=S.tierTickspeedIntervalLevels?.[e.id]??0;return(S.autobuyers[e.id]??null)!==null&&!!S.tierTickspeedAutobuyer?.[e.id]&&t>=ce(e.id)&&n>=je()&&!Z(`tierTickspeed`,e.id)&&!Z(`tierAutobuyer`,e.id)}),rn=()=>{let e=Be(S),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:Le,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:Se,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,k.jsx)(k.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,k.jsxs)(It,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,k.jsx)(Rt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>C.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,k.jsx)(Lt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,k.jsx)(Rt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>C.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},an=()=>(0,k.jsxs)(dt,{"aria-label":`automation firmware page`,children:[J&&(0,k.jsxs)(F,{"aria-label":`global automation category`,children:[(0,k.jsx)(I,{children:`Global Automation`}),(0,k.jsx)(pt,{children:Kt.map(e=>{let t=e.owned(S),n=e.enabled(S),r=_(S,e.key),i=S.automationIntervalLevels?.[e.key]??0,a=i>=m(e.key),o=p(e.key,i),c=s(`global`,e.key),l=c&&!f(S,c.id)?c:null;return(0,k.jsx)(G,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,k.jsx)(Pt,{current:D,milestone:Ie(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>C[e.setEnabled](!n),owned:t,ownedAction:r?l?tn(l):en({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${b(o)} Purge Points — interval ×0.9`,onClick:()=>C.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?Vt(Ne(S,e.key)*1e3):null,title:r&&a?`${e.name}: every ${Bt(Ne(S,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),S.autoPurge!=null&&rn()]}),J&&(0,k.jsxs)(F,{"aria-label":`tier autobuyers category`,children:[(0,k.jsx)(I,{children:`Tier Autobuyers`}),nn?(0,k.jsx)(yt,{"aria-label":`tier autobuyer tiles`,role:`group`,children:Ae.map((e,t)=>{let n=S.autobuyersEnabled?.[e.id]??!0,r=S.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,k.jsxs)(bt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,k.jsx)(xt,{$color:w.tierAccents[t%w.tierAccents.length],children:(0,k.jsx)(mt,{tier:e})}),(0,k.jsxs)(St,{children:[(0,k.jsx)(x,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,k.jsx)(Ct,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>C.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,k.jsx)(x,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,k.jsx)(Ct,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>C.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,k.jsxs)(_t,{children:[(0,k.jsxs)(vt,{"aria-hidden":`true`,children:[(0,k.jsx)(`span`,{children:`Tier`}),(0,k.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,k.jsx)(`span`,{children:`🤖 Buy`})]}),Jt.map((e,t)=>{let n=(S.autobuyers[e.id]??null)!==null,r=S.autobuyersEnabled?.[e.id]??!0,a=l(e.id),o=S.autobuyerIntervalLevels?.[e.id]??0,s=o>=ce(e.id),c=o>=ae(e.id),u=n?i(S,e.id):1,f=te(o,e.id),p=S.tierTickspeedAutobuyer?.[e.id]??!1,m=S.tierTickspeedAutobuyerEnabled?.[e.id]??!0,h=S.tierTickspeedIntervalLevels?.[e.id]??0,g=h>=je(),_=ye(h,e.id),ee=Z(`tierTickspeed`,e.id),v=Z(`tierAutobuyer`,e.id);return(0,k.jsxs)(gt,{$accent:w.tierAccents[t%w.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,k.jsx)(mt,{tier:e}),(0,k.jsx)(G,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:m,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,k.jsx)(Pt,{current:D,milestone:he(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>C.setTierTickspeedAutobuyerEnabled(e.id,!m),owned:p,ownedAction:ee?tn(ee):en({maxed:g,cost:_,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${h+1} for ${b(_)} Purge Points — interval ×0.9`,onClick:()=>C.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:p&&!g?Vt(Ce(S,e.id)*1e3):null,title:p&&g?`${e.name} tickspeed autobuyer: every ${Bt(Ce(S,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,k.jsx)(G,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,k.jsx)(Pt,{current:D,milestone:a,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>C.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:v?tn(v):en({maxed:s,cost:f,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${o+1} for ${b(f)} Purge Points — doubles levels bought per attempt to up to ${u*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${o+1} for ${b(f)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>C.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?u>1?`×${u}`:Vt(d(S,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${Bt(d(S,e.id)*1e3)} · ${u}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),V&&(0,k.jsxs)(F,{"aria-label":`power automation category`,children:[(0,k.jsx)(I,{children:`Power Automation`}),(0,k.jsxs)(pt,{children:[V&&(0,k.jsx)(G,{ariaLabel:`auto-charge row`,enabled:H,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>C.setComputeAutoChargeEnabled(!H),owned:!0,statusTitle:H?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,k.jsx)(G,{ariaLabel:`auto boost row`,enabled:Nt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>C.setComputeAutoBoostEnabled(!Nt),owned:!0,statusTitle:Nt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,k.jsxs)(ht,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,k.jsx)(Tt,{children:(0,k.jsx)(Dt,{children:`Preset for spent Sprint rewards`})}),(0,k.jsx)(it,{onChange:C.setComputeAutoBoostType,value:S.intro.computeAutoBoostType??`standard`})]})]})]}),S.computeFlops?.pageUnlocked&&(0,k.jsxs)(F,{"aria-label":`compute autobuyers category`,children:[(0,k.jsx)(I,{children:`Compute Autobuyers`}),(0,k.jsx)(yt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:ze.map(e=>{let t=(S.computeFlopsAutobuyers?.[e.id]??null)!==null,n=S.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=de(e.id);return(0,k.jsxs)(bt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,k.jsx)(xt,{$dimmed:!t,children:(0,k.jsx)(mt,{tier:e})}),t?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(x,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,k.jsx)(Ct,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>C.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,k.jsx)(wt,{children:(0,k.jsx)(Pt,{current:O,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),on=()=>(0,k.jsxs)(dt,{"aria-label":`prestige firmware page`,children:[J&&(0,k.jsxs)(F,{"aria-label":`purge points category`,children:[(0,k.jsx)(I,{children:`Purge Points`}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Multiplies all production, growing with your Purge count: ×1.1 after the 1st Purge, ×2 at 10, ×3 at 100, ×4 at 1,000… (×(1 + log₁₀ Purges)). One-time purchase, permanent.`,icon:`🚀`,name:`Speed bonus`,value:S.prestigeSpeedBonusUnlocked?`Production ×${Ht(ft)}`:`Production ×1 → ×${Ht(ft)}`,children:S.prestigeSpeedBonusUnlocked?(0,k.jsx)(U,{icon:`🚀`,name:`Speed bonus`}):(0,k.jsx)(W,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!ot,icon:`🔓`,label:`${b(1)} PP`,onClick:C.buyPrestigeSpeedBonus,points:T,progressLabel:`Speed bonus unlock PP progress`})}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${kt}: ${ue.map(e=>b(e)).join(` / `)} PP, up to ${Ut(86400)}.`,icon:`😴`,name:`Sleep mode`,value:R===null?`Time away: up to ${z}`:`Time away: up to ${z} → ${Ot}`,children:R===null?(0,k.jsx)(U,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,k.jsx)(W,{ariaLabel:`Buy Sleep mode level ${L+1} for ${b(R)} Purge Points — +${kt} of time away`,color:`#a78bfa`,cost:R,disabled:T<R,icon:`⏫`,label:`${b(R)} PP`,onClick:C.buySleepModeCapUpgrade,points:T,progressLabel:`Sleep mode upgrade PP progress`})}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:Wt(N),children:(0,k.jsx)(W,{ariaLabel:`Buy Compression level ${N+1} for ${b(P)} Purge Points — ${N<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:P,disabled:!at,icon:`⏫`,label:`${b(P)} PP`,onClick:C.buyPrestigeDoublePp,points:T,progressLabel:`Compression upgrade PP progress`})}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${B.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:S.cacheWarmUnlocked?`Runs start with ${B.symbol} level 1 done`:`Start runs with ${B.symbol} level 1 done`,children:S.cacheWarmUnlocked?(0,k.jsx)(U,{icon:`🔥`,name:`Cache Warm`}):(0,k.jsx)(W,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!At,icon:`🔓`,label:`${b(20)} PP`,onClick:C.buyCacheWarm,points:T,progressLabel:`Cache Warm unlock PP progress`})}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:S.playtimeBonusUnlocked?`Production ×${Ht(jt)}`:`+1% production per hour played`,children:S.playtimeBonusUnlocked?(0,k.jsx)(U,{icon:`⏱`,name:`Playtime bonus`}):(0,k.jsx)(W,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!Et,icon:`🔓`,label:`${b(100)} PP`,onClick:C.buyPlaytimeBonus,points:T,progressLabel:`Playtime bonus unlock PP progress`})}),(S.autoPurge!=null||_e(S))&&(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:_e(S)?null:`Keep producing past 1 Googol Bytes`,children:_e(S)?(0,k.jsx)(U,{icon:`♾`,name:`Overflow mode`}):(0,k.jsx)(Mt,{$color:w.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,k.jsxs)(F,{"aria-label":`purchasing category`,children:[(0,k.jsx)(I,{children:`Purchasing`}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,k.jsx)(nt,{game:e})}),(Xt||J)&&(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:h(S)?null:`Locked: earn the Click fast, buy max achievement`,children:h(S)?(0,k.jsx)(tt,{game:e}):null})]}),v(S)&&ne(S)&&(0,k.jsxs)(F,{"aria-label":`sprint rewards category`,children:[(0,k.jsx)(I,{children:`Sprints`}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,k.jsx)(st,{onChange:C.setTrialRewardChoice,value:Ye(S)})})]})]}),Q=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:i})=>(0,k.jsx)(W,{ariaLabel:e,color:`#a78bfa`,cost:t,disabled:n,icon:`🏷️`,label:`${b(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:q,progressLabel:i}),$=e=>`${b(e*100)}%/s`,sn=()=>{let e=S.hyperscalerCount??0,n=De(S,`hyperscalerEfficiency`),i=ke(S,`hyperscalerEfficiency`),a=ge,s=e=>a+e*r,c=Fe(`hyperscalerEfficiency`,n),l=De(S,`eonAmplifier`),d=ke(S,`eonAmplifier`),f=Fe(`eonAmplifier`,l),p=!!S.eonsUpgrades?.autoHyperscalerUnlocked,m=S.eonsUpgrades?.autoHyperscalerEnabled??!0,h=we(e);return(0,k.jsx)(dt,{children:(0,k.jsxs)(F,{"aria-label":`kernels category`,children:[(0,k.jsx)(I,{children:`Kernels`}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${$(s(n))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${e} owned · +${$(s(n))} each`,children:Q({ariaLabel:`Buy hyperscaler for ${b(h)} Kernels`,cost:h,disabled:!o(S),onClick:C.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${$(r)} per second to every hyperscaler. Level ${n} of ${xe.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:i?`Level ${n} (max)`:`+${$(s(n))} → +${$(s(n+1))} each`,children:i?(0,k.jsx)(U,{icon:`⚙`,name:`Hyperscaler efficiency`}):Q({ariaLabel:`Buy hyperscaler efficiency for ${b(c)} Kernels`,cost:c,disabled:!oe(S,`hyperscalerEfficiency`),onClick:()=>C.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${l} of ${xe.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:d?`${b(Pe(S))} Kernels per Reboot (max)`:`${b(Pe(S))} → ${b(Pe({...S,eonsUpgrades:{...S.eonsUpgrades,eonAmplifierLevel:l+1}}))} Kernels per Reboot`,children:d?(0,k.jsx)(U,{icon:`🔆`,name:`Kernel amplifier`}):Q({ariaLabel:`Buy kernel amplifier for ${b(f)} Kernels`,cost:f,disabled:!oe(S,`eonAmplifier`),onClick:()=>C.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,k.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:p?null:`Buys hyperscalers for you`,children:p?(0,k.jsx)(t,{$on:m,"aria-label":`Auto Hyperscaler`,"aria-pressed":m,onClick:()=>C.setAutoHyperscalerEnabled(!m),title:`${m?`Pause`:`Resume`} Auto Hyperscaler`}):Q({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!u(S),onClick:C.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})})},cn=X!==`automation`,ln=e=>({automation:an,prestige:on,kernels:sn})[e]?.();return(0,k.jsx)(Ze,{enabled:se&&cn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,k.jsxs)(lt,{ref:Zt.ref,"data-swipe-views":Zt.enabled?!0:void 0,children:[(0,k.jsx)(Ee,{title:`Firmware Upgrades`,children:X===`kernels`&&Yt?(0,k.jsxs)(le,{"aria-label":`kernels display`,children:[`⏻ `,b(q),` `,q===1?`Kernel`:`Kernels`]}):J&&(0,k.jsxs)(le,{"aria-label":`purge points display`,children:[`✦ `,b(T),` PP`]})}),(0,k.jsx)(Oe,{label:`firmware view`,onChange:A,tabs:Y.map(e=>({...e,adornment:$t[e.id]&&(0,k.jsx)(ut,{"aria-label":$t[e.id]})})),value:X}),(0,k.jsx)(Ue,{swipe:Zt,renderPreview:e=>(0,k.jsxs)(k.Fragment,{children:[ln(e),(0,k.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:ln(X)}),(0,k.jsx)(We,{swipe:Zt,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,k.jsx)($e,{def:j?Me.find(e=>e.id===j):null,onCancel:()=>M(null),onConfirm:()=>{C.enterChallenge(j),M(null)},state:S})]})})};export{zt as KERNELS_TAB,Ft as PERKS_TABS,Jt as default};