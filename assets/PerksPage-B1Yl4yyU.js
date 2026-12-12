import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./Switch-PzeoF7p1.js";import{$i as n,Ai as r,An as i,Bi as a,Ca as o,Es as s,Fn as c,Ft as l,Gc as u,Gr as d,Gs as f,Ha as p,Hs as m,Ic as h,In as ee,It as te,Jr as g,Js as _,Kr as v,Ks as ne,Lc as re,Ln as ie,M as ae,Mi as oe,Mn as se,Nn as ce,Nt as le,Oi as ue,Os as de,Pn as fe,Q as y,Qi as pe,Qr as me,Qs as he,Rc as ge,Rn as _e,Ss as ve,Un as ye,Vi as be,Vs as xe,Wc as b,Wr as Se,Za as Ce,Zs as we,_a as x,a as S,ea as Te,eo as Ee,et as C,g as De,h as Oe,i as ke,ji as w,jn as Ae,ks as T,l as je,lc as Me,m as Ne,n as Pe,nt as E,o as Fe,p as Ie,pa as Le,pi as Re,qc as ze,si as Be,st as Ve,ta as He,ti as Ue,tt as D,va as We,vc as Ge,xa as Ke,zn as qe}from"./PageHeader-CgVLdqbS.js";import{R as O,_ as Je,a as Ye,g as Xe,h as Ze,i as Qe,m as $e}from"./index-We8JF_dv.js";import{a as k,n as et}from"./SidePanel-BfcXm-TI.js";import{t as tt}from"./StatCard-C3FBESF7.js";import{t as nt}from"./FactoryTab-BKn-ECCX.js";import{t as rt}from"./react-DlmbjZJV.js";var A=Ve(),it=({game:e})=>{if(!x(e.state))return null;let n=!!e.buyMaxMode;return(0,A.jsx)(t,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>e.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},at=u.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,j=u(y)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&b`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,M=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ot=({game:e})=>(0,A.jsx)(at,{role:`group`,"aria-label":`buy mode`,children:M.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,A.jsx)(j,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),N=u.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,st=u(y)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&b`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ct=({value:e,onChange:t})=>(0,A.jsx)(N,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(ne).map(n=>{let r=O[n],i=e===n;return(0,A.jsx)(st,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),P=u.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,F=u(y)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&b`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,lt=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],ut=({value:e,onChange:t})=>(0,A.jsx)(P,{role:`group`,"aria-label":`sprint reward choice`,children:lt.map(n=>{let r=e===n.id;return(0,A.jsx)(F,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),dt=e(rt(),1),ft=u.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,pt=u.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,mt=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,I=u(tt)`
  gap: 0.4rem;
`,L=u.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ht=u.div`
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
`,gt=u.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$narrow?`4.75rem`:`18.5rem`}, 1fr));
`,_t=({tier:e})=>(0,A.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,A.jsx)(E,{children:e.name}),(0,A.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),vt=u.div`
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
`,yt=u.div`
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
`,bt=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,xt=u.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,St=u.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,Ct=u.div`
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
`,wt=u.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Tt=u.span`
  display: flex;
  gap: 4px;
`,Et=u.button`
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
`,Dt=u.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ot=u.div`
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
`,kt=u.span`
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
`,At=u.span`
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
`,R=u.div`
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
`,jt=u.span`
  font-weight: 600;
  min-width: 0;
`,z=u.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Mt=u.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Nt=u.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Pt=u.button`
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
`,Ft=u.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,B=u.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,It=u.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,V=u(y)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Lt=u.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,H=(e,t)=>Math.min(100,Math.round(e/t*100)),Rt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=ze();return(0,A.jsxs)(B,{children:[(0,A.jsx)(Lt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,A.jsxs)(A.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,A.jsx)(E,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},U=({name:e,icon:t,title:n})=>{let r=ze();return(0,A.jsxs)(Lt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},W=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,A.jsxs)(V,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:H(r,n),$progressColor:t,children:[(0,A.jsx)(C,{children:s}),(0,A.jsx)(D,{children:c}),(0,A.jsx)(E,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),G=({ariaLabel:e,narrow:n=!1,bare:r=!1,inlineAction:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:ee,ownedBadge:te,ownedAction:g})=>{let _=`${o} ${l?`active`:`paused`}`,v=c?g:ee;return(0,A.jsxs)(vt,{$bare:r,$narrow:n,"aria-label":e,title:p,children:[(0,A.jsxs)(Ot,{$narrow:n,$wrap:i,children:[(0,A.jsxs)(jt,{children:[c&&u&&!a&&(0,A.jsx)(E,{role:`img`,"aria-label":_,children:l?`active `:`paused `}),a&&(c&&u?(0,A.jsx)(Mt,{$dimmed:!l,role:`img`,"aria-label":_,title:f,children:a}):(0,A.jsx)(z,{children:a})),s]}),c&&m&&(0,A.jsx)(kt,{$wide:!n,children:m}),i&&(v||!n&&c&&u)&&(0,A.jsx)(At,{$narrow:n,children:v}),c&&u&&(0,A.jsx)(t,{$on:l,"aria-label":d,"aria-pressed":l,onClick:u,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!u&&te,!c&&h]}),!i&&v&&(0,A.jsx)(R,{$narrow:n,children:v})]})},zt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Bt=u.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Vt=u.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Ht=u(y)`
  min-width: 32px;
  min-height: 32px;
  padding: 0;
`,Ut={id:`kernels`,icon:`⏻`,label:`Kernels`,ariaLabel:`open kernels`,title:`Kernels — spend Kernels earned by Rebooting`},Wt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Gt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,Kt=e=>String(Number(e.toFixed(2))),qt=e=>`${Number((e/3600).toFixed(1))}h`,Jt=e=>{let t=w(e+1);if(t>1)return`${T(w(e))} → ${T(t)} PP per extra digit`;let[n,i]=[r(e),r(e+1)];return`1 PP per ${T(n)} → ${T(i)} extra digit${i===1?``:`s`}`},K=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=k(e??n,{title:n});return(0,A.jsxs)(ht,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,A.jsxs)(Nt,{children:[(0,A.jsx)(jt,{children:(0,A.jsxs)(Pt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,A.jsx)(z,{children:t}),n]})}),r&&(0,A.jsx)(It,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,A.jsxs)(q,{"aria-label":`${n} description`,children:[r&&(0,A.jsx)(J,{children:r}),(0,A.jsx)(Yt,{children:i})]}):(0,A.jsx)(Ft,{"aria-label":`${n} description`,children:i}))]})},q=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,J=u.p`
  font-weight: 600;
  margin: 0;
`,Yt=u.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,Xt=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Zt=({game:e,ref:r,tabletSinglePage:u=!1,fullScreens:ne=!1})=>{let{state:b,actions:C}=e,w=ze(),{purge:Ve}=b,D=Ve.points??0,O=Ve.count??0,k=b.era?.count??0,tt=O===0,rt=Ee(b),[at,j]=(0,dt.useState)(`automation`),[M,N]=(0,dt.useState)(null),st=ve(b),P=b.prestigeDoublePpLevel??0,F=ue(P),lt=!tt&&D>=F,ht=!b.prestigeSpeedBonusUnlocked&&D>=1,kt=oe(O,!0),At=!b.playtimeBonusUnlocked&&D>=100,R=a(b),z=be(R),Mt=qt(Be(b)),Nt=qt(Be({...b,sleepModeCapLevel:R+1})),Pt=qt(h),Ft=!b.cacheWarmUnlocked&&D>=20,B=ye(b),It=Re({...b,playtimeBonusUnlocked:!0}),V=he.some(e=>!!b.intro?.[e.autoFlagField]),H=b.computeAutoChargeEnabled??!0,q=b.intro?.computeAutoBoostEnabled??!0,J=b.eons?.balance??0,Yt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Zt=Yt(Xt,e=>e.owned(b)),Qt=Yt(ge,e=>(b.autobuyers?.[e.id]??null)!==null||!!b.tierTickspeedAutobuyer?.[e.id]),$t=k>=1||J>0,Y=O>=1||k>=1,en=x(b),X=[...zt.filter(e=>e.id===`automation`?Y||V:Y||en),...$t?[Ut]:[]],Z=X.some(e=>e.id===at)?at:X[0]?.id,Q=Ze(X,Z,j,{inner:!0,dark:w.mode===`dark`}),tn=Ne(b);(0,dt.useImperativeHandle)(r,()=>({cycleTab(){X.length<2||j(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let nn={kernels:$t&&tn&&`kernel upgrade available`,automation:Ie(b)&&`automation perk available`,prestige:Oe(b)&&`prestige perk available`},rn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,A.jsx)(W,{ariaLabel:n,color:`#34d399`,cost:t,disabled:rt||D<t,icon:`⏫`,label:r??`${T(t)} PP`,onClick:i,points:D,progressLabel:a,title:o}),an=e=>We(b,e.id)?(0,A.jsxs)(y,{"aria-label":`Start challenge ${Qe(e)} to unlock ${e.target} speed upgrades${st?` (disabled: another challenge is active)`:``}`,disabled:!!st,onClick:()=>N(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,A.jsxs)(y,{"aria-label":`Challenge ${e.id} ${Ye(e).toLowerCase()}`,disabled:!0,title:Ye(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),on=(e,t)=>{let n=s(e,t);return n&&!de(b,n.id)?n:null},sn=ge.every(e=>{let t=b.autobuyerIntervalLevels?.[e.id]??0,r=b.tierTickspeedIntervalLevels?.[e.id]??0;return(b.autobuyers[e.id]??null)!==null&&!!b.tierTickspeedAutobuyer?.[e.id]&&t>=c(e.id)&&r>=n()&&!on(`tierTickspeed`,e.id)&&!on(`tierAutobuyer`,e.id)}),cn=()=>{let e=i(b),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:m,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:xe,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,A.jsx)(A.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,A.jsxs)(Bt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,A.jsx)(Ht,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>C.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,A.jsx)(Vt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,A.jsx)(Ht,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>C.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},ln=()=>(0,A.jsxs)(mt,{"aria-label":`automation firmware page`,children:[Y&&(0,A.jsxs)(I,{"aria-label":`global automation category`,children:[(0,A.jsx)(L,{children:`Global Automation`}),(0,A.jsx)(gt,{children:Zt.map(e=>{let t=e.owned(b),n=e.enabled(b),r=Le(b,e.key),i=b.automationIntervalLevels?.[e.key]??0,a=i>=ie(e.key),o=qe(e.key,i),c=s(`global`,e.key),l=c&&!de(b,c.id)?c:null;return(0,A.jsx)(G,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,A.jsx)(Rt,{current:O,milestone:me(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>C[e.setEnabled](!n),owned:t,ownedAction:r?l?an(l):rn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${T(o)} Purge Points — interval ×0.9`,onClick:()=>C.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?Gt(_e(b,e.key)*1e3):null,title:r&&a?`${e.name}: every ${Wt(_e(b,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),b.autoPurge!=null&&cn()]}),Y&&(0,A.jsxs)(I,{"aria-label":`tier autobuyers category`,children:[(0,A.jsx)(L,{children:`Tier Autobuyers`}),sn?(0,A.jsx)(St,{"aria-label":`tier autobuyer tiles`,role:`group`,children:ge.map((e,t)=>{let n=b.autobuyersEnabled?.[e.id]??!0,r=b.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,A.jsxs)(Ct,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,A.jsx)(wt,{$color:w.tierAccents[t%w.tierAccents.length],children:(0,A.jsx)(_t,{tier:e})}),(0,A.jsxs)(Tt,{children:[(0,A.jsx)(E,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,A.jsx)(Et,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>C.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,A.jsx)(E,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,A.jsx)(Et,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>C.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,A.jsxs)(bt,{children:[(0,A.jsxs)(xt,{"aria-hidden":`true`,children:[(0,A.jsx)(`span`,{children:`Tier`}),(0,A.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,A.jsx)(`span`,{children:`🤖 Buy`})]}),Qt.map((e,t)=>{let r=(b.autobuyers[e.id]??null)!==null,i=b.autobuyersEnabled?.[e.id]??!0,a=ee(e.id),o=b.autobuyerIntervalLevels?.[e.id]??0,s=o>=c(e.id),l=o>=se(e.id),u=r?Ae(b,e.id):1,d=fe(o,e.id),f=b.tierTickspeedAutobuyer?.[e.id]??!1,p=b.tierTickspeedAutobuyerEnabled?.[e.id]??!0,m=b.tierTickspeedIntervalLevels?.[e.id]??0,h=m>=n(),te=He(m,e.id),g=on(`tierTickspeed`,e.id),_=on(`tierAutobuyer`,e.id);return(0,A.jsxs)(yt,{$accent:w.tierAccents[t%w.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,A.jsx)(_t,{tier:e}),(0,A.jsx)(G,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:p,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,A.jsx)(Rt,{current:O,milestone:pe(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>C.setTierTickspeedAutobuyerEnabled(e.id,!p),owned:f,ownedAction:g?an(g):rn({maxed:h,cost:te,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${m+1} for ${T(te)} Purge Points — interval ×0.9`,onClick:()=>C.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:f&&!h?Gt(Te(b,e.id)*1e3):null,title:f&&h?`${e.name} tickspeed autobuyer: every ${Wt(Te(b,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,A.jsx)(G,{ariaLabel:`${e.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,A.jsx)(Rt,{current:O,milestone:a,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>C.setAutobuyerEnabled(e.id,!i),owned:r,ownedAction:_?an(_):rn({maxed:s,cost:d,ariaLabel:l?`Upgrade ${e.name}'s autobuyer to level ${o+1} for ${T(d)} Purge Points — doubles levels bought per attempt to up to ${u*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${o+1} for ${T(d)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>C.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:l?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r&&!s?u>1?`×${u}`:Gt(ce(b,e.id)*1e3):null,title:r&&s?`${e.name} autobuyer: every ${Wt(ce(b,e.id)*1e3)} · ${u}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),V&&(0,A.jsxs)(I,{"aria-label":`power automation category`,children:[(0,A.jsx)(L,{children:`Power Automation`}),(0,A.jsxs)(gt,{children:[V&&(0,A.jsx)(G,{ariaLabel:`auto-charge row`,enabled:H,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>C.setComputeAutoChargeEnabled(!H),owned:!0,statusTitle:H?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,A.jsx)(G,{ariaLabel:`auto boost row`,enabled:q,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>C.setComputeAutoBoostEnabled(!q),owned:!0,statusTitle:q?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,A.jsxs)(vt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,A.jsx)(Ot,{children:(0,A.jsx)(jt,{children:`Preset for spent Sprint rewards`})}),(0,A.jsx)(ct,{onChange:C.setComputeAutoBoostType,value:b.intro.computeAutoBoostType??`standard`})]})]})]}),b.computeFlops?.pageUnlocked&&(0,A.jsxs)(I,{"aria-label":`compute autobuyers category`,children:[(0,A.jsx)(L,{children:`Compute Autobuyers`}),(0,A.jsx)(St,{"aria-label":`compute autobuyer tiles`,role:`group`,children:we.map(e=>{let t=(b.computeFlopsAutobuyers?.[e.id]??null)!==null,n=b.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=g(e.id);return(0,A.jsxs)(Ct,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,A.jsx)(wt,{$dimmed:!t,children:(0,A.jsx)(_t,{tier:e})}),t?(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(E,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,A.jsx)(Et,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>C.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,A.jsx)(Dt,{children:(0,A.jsx)(Rt,{current:k,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),un=()=>(0,A.jsxs)(mt,{"aria-label":`prestige firmware page`,children:[Y&&(0,A.jsxs)(I,{"aria-label":`purge points category`,children:[(0,A.jsx)(L,{children:`Purge Points`}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Multiplies all production, growing with your Purge count: ×1.1 after the 1st Purge, ×2 at 10, ×3 at 100, ×4 at 1,000… (×(1 + log₁₀ Purges)). One-time purchase, permanent.`,icon:`🚀`,name:`Speed bonus`,value:b.prestigeSpeedBonusUnlocked?`Production ×${Kt(kt)}`:`Production ×1 → ×${Kt(kt)}`,children:b.prestigeSpeedBonusUnlocked?(0,A.jsx)(U,{icon:`🚀`,name:`Speed bonus`}):(0,A.jsx)(W,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!ht,icon:`🔓`,label:`${T(1)} PP`,onClick:C.buyPrestigeSpeedBonus,points:D,progressLabel:`Speed bonus unlock PP progress`})}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${Pt}: ${re.map(e=>T(e)).join(` / `)} PP, up to ${qt(86400)}.`,icon:`😴`,name:`Sleep mode`,value:z===null?`Time away: up to ${Mt}`:`Time away: up to ${Mt} → ${Nt}`,children:z===null?(0,A.jsx)(U,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,A.jsx)(W,{ariaLabel:`Buy Sleep mode level ${R+1} for ${T(z)} Purge Points — +${Pt} of time away`,color:`#a78bfa`,cost:z,disabled:D<z,icon:`⏫`,label:`${T(z)} PP`,onClick:C.buySleepModeCapUpgrade,points:D,progressLabel:`Sleep mode upgrade PP progress`})}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:Jt(P),children:(0,A.jsx)(W,{ariaLabel:`Buy Compression level ${P+1} for ${T(F)} Purge Points — ${P<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:F,disabled:!lt,icon:`⏫`,label:`${T(F)} PP`,onClick:C.buyPrestigeDoublePp,points:D,progressLabel:`Compression upgrade PP progress`})}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${B.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:b.cacheWarmUnlocked?`Runs start with ${B.symbol} level 1 done`:`Start runs with ${B.symbol} level 1 done`,children:b.cacheWarmUnlocked?(0,A.jsx)(U,{icon:`🔥`,name:`Cache Warm`}):(0,A.jsx)(W,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!Ft,icon:`🔓`,label:`${T(20)} PP`,onClick:C.buyCacheWarm,points:D,progressLabel:`Cache Warm unlock PP progress`})}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:b.playtimeBonusUnlocked?`Production ×${Kt(It)}`:`+1% production per hour played`,children:b.playtimeBonusUnlocked?(0,A.jsx)(U,{icon:`⏱`,name:`Playtime bonus`}):(0,A.jsx)(W,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!At,icon:`🔓`,label:`${T(100)} PP`,onClick:C.buyPlaytimeBonus,points:D,progressLabel:`Playtime bonus unlock PP progress`})}),(b.autoPurge!=null||Ce(b))&&(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:Ce(b)?null:`Keep producing past 1 Googol Bytes`,children:Ce(b)?(0,A.jsx)(U,{icon:`♾`,name:`Overflow mode`}):(0,A.jsx)(Lt,{$color:w.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,A.jsxs)(I,{"aria-label":`purchasing category`,children:[(0,A.jsx)(L,{children:`Purchasing`}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,A.jsx)(ot,{game:e})}),(en||Y)&&(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:x(b)?null:`Locked: earn the Click fast, buy max achievement`,children:x(b)?(0,A.jsx)(it,{game:e}):null})]}),Ke(b)&&o(b)&&(0,A.jsxs)(I,{"aria-label":`sprint rewards category`,children:[(0,A.jsx)(L,{children:`Sprints`}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,A.jsx)(ut,{onChange:C.setTrialRewardChoice,value:ae(b)})})]})]}),dn=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:i})=>(0,A.jsx)(W,{ariaLabel:e,color:`#a78bfa`,cost:t,disabled:n,icon:`🏷️`,label:`${T(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:J,progressLabel:i}),$=e=>`${T(e*100)}%/s`,fn=()=>{let e=b.hyperscalerCount??0,n=d(b,`hyperscalerEfficiency`),r=p(b,`hyperscalerEfficiency`),i=_,a=e=>i+e*Ge,o=Se(`hyperscalerEfficiency`,n),s=d(b,`eonAmplifier`),c=p(b,`eonAmplifier`),u=Se(`eonAmplifier`,s),f=!!b.eonsUpgrades?.autoHyperscalerUnlocked,m=b.eonsUpgrades?.autoHyperscalerEnabled??!0,h=Ue(e);return(0,A.jsx)(mt,{children:(0,A.jsxs)(I,{"aria-label":`kernels category`,children:[(0,A.jsx)(L,{children:`Kernels`}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${$(a(n))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${e} owned · +${$(a(n))} each`,children:dn({ariaLabel:`Buy hyperscaler for ${T(h)} Kernels`,cost:h,disabled:!te(b),onClick:C.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${$(Ge)} per second to every hyperscaler. Level ${n} of ${Me.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:r?`Level ${n} (max)`:`+${$(a(n))} → +${$(a(n+1))} each`,children:r?(0,A.jsx)(U,{icon:`⚙`,name:`Hyperscaler efficiency`}):dn({ariaLabel:`Buy hyperscaler efficiency for ${T(o)} Kernels`,cost:o,disabled:!l(b,`hyperscalerEfficiency`),onClick:()=>C.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${s} of ${Me.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:c?`${T(v(b))} Kernels per Reboot (max)`:`${T(v(b))} → ${T(v({...b,eonsUpgrades:{...b.eonsUpgrades,eonAmplifierLevel:s+1}}))} Kernels per Reboot`,children:c?(0,A.jsx)(U,{icon:`🔆`,name:`Kernel amplifier`}):dn({ariaLabel:`Buy kernel amplifier for ${T(u)} Kernels`,cost:u,disabled:!l(b,`eonAmplifier`),onClick:()=>C.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,A.jsx)(K,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:f?null:`Buys hyperscalers for you`,children:f?(0,A.jsx)(t,{$on:m,"aria-label":`Auto Hyperscaler`,"aria-pressed":m,onClick:()=>C.setAutoHyperscalerEnabled(!m),title:`${m?`Pause`:`Resume`} Auto Hyperscaler`}):dn({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!le(b),onClick:C.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})})},pn=Z!==`automation`,mn=e=>({automation:ln,prestige:un,kernels:fn})[e]?.(),hn=ne?je(b):null,gn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=$e(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:hn[e],previousAttention:De(hn,X.slice(0,i).map(e=>e.id)),nextAttention:De(hn,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,A.jsx)(ke.Provider,{value:a,children:(0,A.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,A.jsx)(Pe,{title:n.label,icon:n.icon,children:e===`kernels`?(0,A.jsxs)(S,{"aria-label":`kernels display`,children:[`⏻ `,T(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,A.jsxs)(S,{"aria-label":`purge points display`,children:[`✦ `,T(D),` PP`]})}),mn(e),t&&(0,A.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,A.jsx)(et,{enabled:u&&pn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,A.jsxs)(ft,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[ne?(0,A.jsx)(Je,{swipe:Q,renderPreview:e=>gn(e,!0),children:gn(Z)}):(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(Pe,{title:`Firmware Upgrades`,children:Z===`kernels`&&$t?(0,A.jsxs)(S,{"aria-label":`kernels display`,children:[`⏻ `,T(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,A.jsxs)(S,{"aria-label":`purge points display`,children:[`✦ `,T(D),` PP`]})}),(0,A.jsx)(Fe,{label:`firmware view`,onChange:j,tabs:X.map(e=>({...e,adornment:nn[e.id]&&(0,A.jsx)(pt,{"aria-label":nn[e.id]})})),value:Z}),(0,A.jsx)(Je,{swipe:Q,renderPreview:e=>(0,A.jsxs)(A.Fragment,{children:[mn(e),(0,A.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:mn(Z)})]}),(0,A.jsx)(Xe,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,A.jsx)(nt,{def:M?f.find(e=>e.id===M):null,onCancel:()=>N(null),onConfirm:()=>{C.enterChallenge(M),N(null)},state:b})]})})};export{Ut as KERNELS_TAB,zt as PERKS_TABS,Zt as default};