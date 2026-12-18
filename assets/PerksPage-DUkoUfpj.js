import{$ as e,$n as t,$r as n,$t as r,Ai as i,B as a,Bn as o,Ci as s,Cn as c,Ct as l,Dr as u,Ei as d,Er as f,F as p,Fn as m,Fr as h,H as g,Hn as _,Hr as v,I as y,In as b,Ir as x,J as ee,Jr as te,Ln as ne,Lr as re,N as ie,Nn as ae,Or as oe,P as se,Pn as ce,Pr as le,Q as ue,Qi as de,Qn as S,Qr as fe,Ri as C,Rn as pe,Rr as me,Si as he,Sr as ge,Ti as w,Tr as _e,U as T,Ur as ve,Vi as E,Vn as ye,Wn as be,X as xe,Xr as Se,Y as Ce,Zn as D,_n as we,aa as O,br as Te,ca as Ee,ci as k,cn as De,di as Oe,dr as ke,ea as Ae,er as je,et as Me,fi as A,fr as Ne,gn as Pe,hn as Fe,hr as Ie,ia as j,ir as Le,ki as Re,la as ze,ln as Be,mn as M,mr as N,ni as Ve,nr as He,oi as Ue,or as We,pi as P,pn as F,pr as Ge,q as Ke,ri as qe,sa as I,si as Je,tt as Ye,ui as Xe,ur as Ze,vn as Qe,vr as $e,w as et,wi as tt,xr as nt,yr as rt,zn as it,zr as at}from"./index-DBOZzLTe.js";import{t as L}from"./Switch-BW_tHqgR.js";import{t as ot}from"./FactoryTab-CabLr3-G.js";var R=P(),st=({game:e})=>{if(!h(e.state))return null;let t=!!e.buyMaxMode;return(0,R.jsx)(L,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},z=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,ct=O(k)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&j`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,lt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ut=({game:e})=>(0,R.jsx)(z,{role:`group`,"aria-label":`buy mode`,children:lt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,R.jsx)(ct,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),dt=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,ft=O(k)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&j`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=({value:e,onChange:t})=>(0,R.jsx)(dt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(w).map(n=>{let i=r[n],a=e===n;return(0,R.jsx)(ft,{"aria-label":`set auto boost preference to ${i.label.toLowerCase()}`,"aria-pressed":a,onClick:()=>t(n),title:`Spent Sprint reward preset: ${i.label}${a?` (selected)`:``}`,type:`button`,variant:a?`prestige`:`neutral`,$selected:a,children:`${i.icon} ${i.label}`},`auto-${n}`)})}),mt=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,ht=O(k)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&j`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,B=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],gt=({value:e,onChange:t})=>(0,R.jsx)(mt,{role:`group`,"aria-label":`sprint reward choice`,children:B.map(n=>{let r=e===n.id;return(0,R.jsx)(ht,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),_t=ze(Ee(),1),vt=O.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,yt=O.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,bt=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,V=O(a)`
  gap: 0.4rem;
`,H=O.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,U=O.div`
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
`,xt=O.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,St=({tier:e})=>(0,R.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,R.jsx)(A,{children:e.name}),(0,R.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Ct=O.div`
  background: ${e=>e.$bare?`transparent`:e.theme.color.surfaceSunken};
  border: ${e=>e.$bare?`none`:`1px solid ${e.theme.color.border}`};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
  font-size: ${e=>e.$narrow?`0.88em`:`1em`};

  /* Narrow cells use a shorter track, not a scaled-down touch target. */
  ${e=>e.$narrow&&`
    & button[aria-pressed] {
      flex-shrink: 0;
      width: 2.2rem;
    }
  `}
  padding: ${e=>e.$bare?`0`:`0.35rem 0.3rem 0.35rem 0.4rem`};
`,wt=O.div`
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
`,Tt=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Et=O.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Dt=O.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,Ot=O.div`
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
`,kt=O.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,At=O.span`
  display: flex;
  gap: 4px;
`,jt=O.button`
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
  justify-content: center;
  min-height: 28px;
  min-width: 28px;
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
`,Mt=O.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Nt=O.div`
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

    ${e=>e.$wrap&&!e.$narrow&&`
      overflow: visible;
      text-overflow: clip;
      white-space: normal;
      overflow-wrap: anywhere;
    `}
  }
`,W=O.span`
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
`,Pt=O.span`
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
      min-height: 28px;
      min-width: 0;
      padding: 0.15em 0.45em;
    }
  `}
`,Ft=O.div`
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
`,It=O.span`
  font-weight: 600;
  min-width: 0;
`,G=O.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Lt=O.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Rt=O.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,zt=O.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  min-block-size: 44px;
  min-inline-size: 44px;
  overflow-wrap: anywhere;
  padding: 0;
  text-align: left;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Bt=O.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Vt=O.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ht=O.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ut=O(k)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Wt=O.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Gt=(e,t)=>Math.min(100,Math.round(e/t*100)),Kt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=I();return(0,R.jsxs)(Vt,{children:[(0,R.jsx)(Wt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,R.jsxs)(R.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,R.jsx)(A,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=I();return(0,R.jsxs)(Wt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,R.jsxs)(Ut,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Gt(r,n),$progressColor:t,children:[(0,R.jsx)(Xe,{children:s}),(0,R.jsx)(Oe,{children:c}),(0,R.jsx)(A,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),qt=O(L)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,R.jsxs)(Ct,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,R.jsxs)(Nt,{$narrow:t,$wrap:r,children:[(0,R.jsxs)(It,{children:[s&&l&&!i&&(0,R.jsx)(A,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,R.jsx)(Lt,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,R.jsx)(G,{children:i})),o]}),s&&p&&(0,R.jsx)(W,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,R.jsx)(Pt,{$narrow:t,children:y}),s&&l&&(0,R.jsx)(qt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,R.jsx)(Ft,{$narrow:t,children:y})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=O.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=O.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=O(k)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Y({game:e}){let{state:r,actions:i}=e,a=I(),o=r.eons?.balance??0,s=({ariaLabel:e,cost:t,disabled:r,onClick:i,progressLabel:s})=>(0,R.jsx)(q,{ariaLabel:e,color:a.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:r,icon:`🏷️`,label:`${n(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:i,points:o,progressLabel:s}),c=e=>`${n(e*100)}%/s`,l=r.hyperscalerCount??0,u=S(r,`hyperscalerEfficiency`),f=at(r,`hyperscalerEfficiency`),p=d,m=e=>p+e*E,h=D(`hyperscalerEfficiency`,u),g=S(r,`eonAmplifier`),_=at(r,`eonAmplifier`),v=D(`eonAmplifier`,g),y=!!r.eonsUpgrades?.autoHyperscalerUnlocked,b=r.eonsUpgrades?.autoHyperscalerEnabled??!0,x=Le(l);return(0,R.jsxs)(V,{"aria-label":`kernels category`,children:[(0,R.jsx)(H,{children:`Kernel upgrades`}),(0,R.jsx)(X,{onOpen:i?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,c(m(u)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${l} owned · +${c(m(u))} each`,children:s({ariaLabel:`Buy hyperscaler for ${n(x)} Kernels`,cost:x,disabled:!Pe(r),onClick:i.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,R.jsx)(X,{onOpen:i?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,c(E),`Flops per second`],[`Level`,`${u} / ${C.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:f?`Level ${u} (max)`:`+${c(m(u))} → +${c(m(u+1))} each`,children:f?(0,R.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):s({ariaLabel:`Buy hyperscaler efficiency for ${n(h)} Kernels`,cost:h,disabled:!M(r,`hyperscalerEfficiency`),onClick:()=>i.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,R.jsx)(X,{onOpen:i?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${g} / ${C.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:_?`${n(t(r))} Kernels per Reboot (max)`:`${n(t(r))} → ${n(t({...r,eonsUpgrades:{...r.eonsUpgrades,eonAmplifierLevel:g+1}}))} Kernels per Reboot`,children:_?(0,R.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):s({ariaLabel:`Buy kernel amplifier for ${n(v)} Kernels`,cost:v,disabled:!M(r,`eonAmplifier`),onClick:()=>i.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,R.jsx)(X,{onOpen:i?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:y?null:`Buys hyperscalers for you`,children:y?(0,R.jsx)(qt,{$on:b,"aria-label":`Auto Hyperscaler`,"aria-pressed":b,onClick:()=>i.setAutoHyperscalerEnabled(!b),title:`${b?`Pause`:`Resume`} Auto Hyperscaler`}):s({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!F(r),onClick:i.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var Qt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,$t=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,en=e=>String(Number(e.toFixed(2))),tn=e=>`${Number((e/3600).toFixed(1))}h`,nn=e=>{let t=N(e+1);if(t>1)return`${n(N(e))} → ${n(t)} PP per extra digit`;let[r,i]=[Ge(e),Ge(e+1)];return`1 PP per ${n(r)} → ${n(i)} extra digit${i===1?``:`s`}`},X=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=T(e??n,{title:n});return(0,R.jsxs)(U,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,R.jsxs)(Rt,{children:[(0,R.jsx)(It,{children:(0,R.jsxs)(zt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,R.jsx)(G,{children:t}),n]})}),r&&(0,R.jsx)(Ht,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,R.jsxs)(rn,{"aria-label":`${n} description`,children:[r&&(0,R.jsx)(Z,{children:r}),(0,R.jsx)(et,{...i})]}):(0,R.jsx)(Bt,{"aria-label":`${n} description`,children:(0,R.jsx)(et,{...i})}))]})},rn=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,Z=O.p`
  font-weight: 600;
  margin: 0;
`,an=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Q=({game:t,ref:r,onTabChange:a,tabletSinglePage:d=!1,fullScreens:S=!1})=>{let{state:C,actions:w}=t,T=I(),{purge:E}=C,D=E.points??0,O=E.count??0,Ee=C.era?.count??0,Oe=O===0,Pe=ve(C),[j,Le]=(0,_t.useState)(`automation`),[ze,M]=(0,_t.useState)(null),N=te(C),P=C.prestigeDoublePpLevel??0,F=Ne(P),Ge=!Oe&&D>=F,Xe=!C.prestigeSpeedBonusUnlocked&&D>=1,et=Ie(O,!0),at=!C.playtimeBonusUnlocked&&D>=100,L=nt(C),z=ge(L),ct=tn(We(C)),lt=tn(We({...C,sleepModeCapLevel:L+1})),dt=tn(de),ft=!C.cacheWarmUnlocked&&D>=20,mt=be(C),ht=rt(C),B=$e(C),U=E.dividend?.level??0,W=Ve(E.dividend),Pt=W===null?U:U+1,{amount:Ft,interval:G}=qe(E.dividend,Math.max(1,U)),Lt=e=>Math.round(e*100/10),Rt=N?`Paused in Challenge`:G>0?`+${n(Ft)} PP every ${G<60?`${n(G)}s`:c(G)}`:`Complete a timed Purge`,zt=ke({...C,playtimeBonusUnlocked:!0}),Bt=i.some(e=>!!C.intro?.[e.autoFlagField]),Vt=C.computeAutoChargeEnabled??!0,Ht=C.intro?.computeAutoBoostEnabled??!0,Ut=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Gt=Ut(an,e=>e.owned(C)),qt=Ut(Ae,e=>(C.autobuyers?.[e.id]??null)!==null||!!C.tierTickspeedAutobuyer?.[e.id]),Y=O>=1||Ee>=1,rn=h(C),Z=[...Jt.filter(e=>e.id===`automation`?Y||Bt:Y||rn)],Q=Z.some(e=>e.id===j)?j:Z[0]?.id;(0,_t.useEffect)(()=>(a?.(Q),()=>a?.(null)),[a,Q]);let $=se(Z,Q,Le,{inner:!0,dark:T.mode===`dark`});(0,_t.useImperativeHandle)(r,()=>({cycleTab(){Z.length<2||Le(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let on={automation:e(C)&&`automation perk available`,prestige:Me(C)&&`prestige perk available`},sn=({maxed:e,cost:t,ariaLabel:r,label:i,onClick:a,progressLabel:o,title:s})=>e?null:(0,R.jsx)(q,{ariaLabel:r,color:`#34d399`,cost:t,disabled:Pe||D<t,icon:`⏫`,label:i??`${n(t)} PP`,onClick:a,points:D,progressLabel:o,title:s}),cn=e=>x(C,e.id)?(0,R.jsxs)(k,{"aria-label":`Start challenge ${De(e)} to unlock ${e.target} speed upgrades${N?` (disabled: another challenge is active)`:``}`,disabled:!!N,onClick:()=>M(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,R.jsxs)(k,{"aria-label":`Challenge ${e.id} ${Be(e).toLowerCase()}`,disabled:!0,title:Be(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),ln=(e,t)=>{let n=Se(e,t);return n&&!fe(C,n.id)?n:null},un=Ae.every(e=>{let t=C.autobuyerIntervalLevels?.[e.id]??0,n=C.tierTickspeedIntervalLevels?.[e.id]??0;return(C.autobuyers[e.id]??null)!==null&&!!C.tierTickspeedAutobuyer?.[e.id]&&t>=pe(e.id)&&n>=f()&&!ln(`tierTickspeed`,e.id)&&!ln(`tierAutobuyer`,e.id)}),dn=()=>{let e=ae(C),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:s,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:he,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,R.jsx)(R.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,R.jsxs)(Yt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,R.jsx)(Zt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>w.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,R.jsx)(Xt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,R.jsx)(Zt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>w.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},fn=()=>(0,R.jsxs)(bt,{"aria-label":`automation firmware page`,children:[Y&&(0,R.jsxs)(V,{"aria-label":`global automation category`,children:[(0,R.jsx)(H,{children:`Global Automation`}),(0,R.jsx)(xt,{children:Gt.map(e=>{let t=e.owned(C),r=e.enabled(C),i=le(C,e.key),a=C.automationIntervalLevels?.[e.key]??0,s=a>=o(e.key),c=_(e.key,a),l=Se(`global`,e.key),u=l&&!fe(C,l.id)?l:null;return(0,R.jsx)(J,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:r,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,R.jsx)(Kt,{current:O,milestone:He(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>w[e.setEnabled](!r),owned:t,ownedAction:i?u?cn(u):sn({maxed:s,cost:c,ariaLabel:`Upgrade ${e.name} speed to level ${a+1} for ${n(c)} Purge Points — interval ×0.9`,onClick:()=>w.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(r),subText:i&&!s?$t(ye(C,e.key)*1e3):null,title:i&&s?`${e.name}: every ${Qt(ye(C,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),C.autoPurge!=null&&dn()]}),Y&&(0,R.jsxs)(V,{"aria-label":`tier autobuyers category`,children:[(0,R.jsx)(H,{children:`Tier Autobuyers`}),un?(0,R.jsx)(Dt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Ae.map((e,t)=>{let n=C.autobuyersEnabled?.[e.id]??!0,r=C.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,R.jsxs)(Ot,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,R.jsx)(kt,{$color:T.tierAccents[t%T.tierAccents.length],children:(0,R.jsx)(St,{tier:e})}),(0,R.jsxs)(At,{children:[(0,R.jsx)(A,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,R.jsx)(jt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>w.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,R.jsx)(A,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,R.jsx)(jt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>w.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,R.jsxs)(Tt,{children:[(0,R.jsxs)(Et,{"aria-hidden":`true`,children:[(0,R.jsx)(`span`,{children:`Tier`}),(0,R.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,R.jsx)(`span`,{children:`🤖 Buy`})]}),qt.map((e,t)=>{let r=(C.autobuyers[e.id]??null)!==null,i=C.autobuyersEnabled?.[e.id]??!0,a=it(e.id),o=C.autobuyerIntervalLevels?.[e.id]??0,s=o>=pe(e.id),c=o>=m(e.id),l=r?ce(C,e.id):1,d=ne(o,e.id),p=C.tierTickspeedAutobuyer?.[e.id]??!1,h=C.tierTickspeedAutobuyerEnabled?.[e.id]??!0,g=C.tierTickspeedIntervalLevels?.[e.id]??0,_=g>=f(),v=oe(g,e.id),y=ln(`tierTickspeed`,e.id),x=ln(`tierAutobuyer`,e.id);return(0,R.jsxs)(wt,{$accent:T.tierAccents[t%T.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,R.jsx)(St,{tier:e}),(0,R.jsx)(J,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:h,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,R.jsx)(Kt,{current:O,milestone:_e(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>w.setTierTickspeedAutobuyerEnabled(e.id,!h),owned:p,ownedAction:y?cn(y):sn({maxed:_,cost:v,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${g+1} for ${n(v)} Purge Points — interval ×0.9`,onClick:()=>w.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:p&&!_?$t(u(C,e.id)*1e3):null,title:p&&_?`${e.name} tickspeed autobuyer: every ${Qt(u(C,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,R.jsx)(J,{ariaLabel:`${e.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,R.jsx)(Kt,{current:O,milestone:a,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>w.setAutobuyerEnabled(e.id,!i),owned:r,ownedAction:x?cn(x):sn({maxed:s,cost:d,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${o+1} for ${n(d)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${o+1} for ${n(d)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>w.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r&&!s?l>1?`×${l}`:$t(b(C,e.id)*1e3):null,title:r&&s?`${e.name} autobuyer: every ${Qt(b(C,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Bt&&(0,R.jsxs)(V,{"aria-label":`power automation category`,children:[(0,R.jsx)(H,{children:`Power Automation`}),(0,R.jsxs)(xt,{children:[Bt&&(0,R.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Vt,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>w.setComputeAutoChargeEnabled(!Vt),owned:!0,statusTitle:Vt?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,R.jsx)(J,{ariaLabel:`auto boost row`,enabled:Ht,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>w.setComputeAutoBoostEnabled(!Ht),owned:!0,statusTitle:Ht?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,R.jsxs)(Ct,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,R.jsx)(Nt,{children:(0,R.jsx)(It,{children:`Preset for spent Sprint rewards`})}),(0,R.jsx)(pt,{onChange:w.setComputeAutoBoostType,value:C.intro.computeAutoBoostType??`standard`})]})]})]}),C.computeFlops?.pageUnlocked&&(0,R.jsxs)(V,{"aria-label":`compute autobuyers category`,children:[(0,R.jsx)(H,{children:`Compute Autobuyers`}),(0,R.jsx)(Dt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:Re.map(e=>{let t=(C.computeFlopsAutobuyers?.[e.id]??null)!==null,n=C.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=je(e.id);return(0,R.jsxs)(Ot,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,R.jsx)(kt,{$dimmed:!t,children:(0,R.jsx)(St,{tier:e})}),t?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(A,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,R.jsx)(jt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>w.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,R.jsx)(Mt,{children:(0,R.jsx)(Kt,{current:Ee,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),pn=()=>(0,R.jsxs)(bt,{"aria-label":`prestige firmware page`,children:[Y&&(0,R.jsxs)(V,{"aria-label":`purge points category`,children:[(0,R.jsx)(H,{children:`Purge Points`}),[[C.prestigeSpeedBonusUnlocked?null:1,(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:C.prestigeSpeedBonusUnlocked?`Production ×${en(et)}`:`Production ×1 → ×${en(et)}`,children:C.prestigeSpeedBonusUnlocked?(0,R.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,R.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!Xe,icon:`🔓`,label:`${n(1)} PP`,onClick:w.buyPrestigeSpeedBonus,points:D,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[z,(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${dt} away`],[`Cap`,tn(86400)]],note:`Offline progress runs at 50% speed after 10 min.`},icon:`😴`,name:`Sleep mode`,value:z===null?`Time away: up to ${ct}`:`Time away: up to ${ct} → ${lt}`,children:z===null?(0,R.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,R.jsx)(q,{ariaLabel:`Buy Sleep mode level ${L+1} for ${n(z)} Purge Points — +${dt} of time away`,color:`#a78bfa`,cost:z,disabled:D<z,icon:`⏫`,label:`${n(z)} PP`,onClick:w.buySleepModeCapUpgrade,points:D,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[F,(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Applies to extra digits past 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:nn(P),children:(0,R.jsx)(q,{ariaLabel:`Buy Compression level ${P+1} for ${n(F)} Purge Points — ${P<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:F,disabled:!Ge,icon:`⏫`,label:`${n(F)} PP`,onClick:w.buyPrestigeDoublePp,points:D,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Te,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,Ze,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,r,i,a])=>{let o=Je(C,e),s=Ue(C,e),c=t=>e===`overclock`?`+${Math.round((i(t)-1)*100)}%`:`×${i(t)}`,l=s===null?c(o):`${c(o)} → ${c(o+1)}`;return[s,(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:r,name:t,value:l,details:{stats:a,note:`Does not apply in Challenges or Sprints.`},children:s===null?(0,R.jsx)(K,{icon:r,name:t,title:`${t} at its maximum`}):(0,R.jsx)(q,{ariaLabel:`Buy ${t} level ${o+1} for ${n(s)} Purge Points`,color:`#38bdf8`,cost:s,disabled:!Fe(C,e),icon:`⏫`,label:`${n(s)} PP`,onClick:()=>w.buyFactoryTuning(e),points:D,progressLabel:`${t} PP progress`})},e)]}),[B,(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:ht?`${ht} completed at start`:`Skip the first Scale Up`,children:B===null?(0,R.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,R.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${ht+1} for ${n(B)} Purge Points`,color:T.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:B,disabled:!Qe(C),icon:`⏩`,label:`${n(B)} PP`,onClick:w.buyScaleUpHeadStart,points:D,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[W,U>0&&(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays a share of your best Purge PP rate. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${Lt(Math.max(1,U))}% · ${Rt}`,children:W===null?(0,R.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,R.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Lt(Pt)}% for ${n(W)} Purge Points`,color:`#22c55e`,cost:W,disabled:!we(C),icon:`🔓`,label:`${n(W)} PP`,onClick:w.buyPurgeDividend,points:D,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[C.cacheWarmUnlocked?null:20,(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,mt.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:C.cacheWarmUnlocked?`Runs start with ${mt.symbol} level 1 done`:`Start runs with ${mt.symbol} level 1 done`,children:C.cacheWarmUnlocked?(0,R.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,R.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!ft,icon:`🔓`,label:`${n(20)} PP`,onClick:w.buyCacheWarm,points:D,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[C.playtimeBonusUnlocked?null:100,(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:C.playtimeBonusUnlocked?`Production ×${en(zt)}`:`+1% production per hour played`,children:C.playtimeBonusUnlocked?(0,R.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,R.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!at,icon:`🔓`,label:`${n(100)} PP`,onClick:w.buyPlaytimeBonus,points:D,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(C.autoPurge!=null||v(C))&&(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:v(C)?null:`Keep producing past 1 Googol Bytes`,children:v(C)?(0,R.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,R.jsx)(Wt,{$color:T.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,R.jsxs)(V,{"aria-label":`purchasing category`,children:[(0,R.jsx)(H,{children:`Purchasing`}),(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,R.jsx)(ut,{game:t})}),(rn||Y)&&(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:h(C)?null:`Locked: earn the Click fast, buy max achievement`,children:h(C)?(0,R.jsx)(st,{game:t}):null})]}),re(C)&&me(C)&&(0,R.jsxs)(V,{"aria-label":`sprint rewards category`,children:[(0,R.jsx)(H,{children:`Sprints`}),(0,R.jsx)(X,{onOpen:w?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:{stats:[[`Ask`,`Choose each time`],[`Store`,`Keep the booster`],[`Spend`,`Apply your Auto Boost preset`]],note:`For Daily and Weekly rewards. A full tier always spends the booster.`},icon:`🎁`,name:`Rewards`,children:(0,R.jsx)(gt,{onChange:w.setTrialRewardChoice,value:l(C)})})]})]}),mn=Q!==`automation`,hn=e=>({automation:fn,prestige:pn})[e]?.(),gn=S?ue(C):null,_n=(e,t=!1)=>{let r=Z.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=ie(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:gn[e],previousAttention:Ye(gn,Z.slice(0,a).map(e=>e.id)),nextAttention:Ye(gn,Z.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:t?void 0:$.navigateAdjacent,focusSource:!t&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,R.jsx)(ee.Provider,{value:o,children:(0,R.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,R.jsx)(Ke,{title:r.label,icon:r.icon,children:Y&&(0,R.jsxs)(Ce,{"aria-label":`purge points display`,children:[`✦ `,n(D),` PP`]})}),hn(e),t&&(0,R.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,R.jsx)(g,{enabled:d&&mn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,R.jsxs)(vt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[S?(0,R.jsx)(y,{swipe:$,renderPreview:e=>_n(e,!0),children:_n(Q)}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Ke,{title:`Firmware Upgrades`,children:Y&&(0,R.jsxs)(Ce,{"aria-label":`purge points display`,children:[`✦ `,n(D),` PP`]})}),(0,R.jsx)(xe,{label:`firmware view`,onChange:Le,tabs:Z.map(e=>({...e,adornment:on[e.id]&&(0,R.jsx)(yt,{"aria-label":on[e.id]})})),value:Q}),(0,R.jsx)(y,{swipe:$,renderPreview:e=>(0,R.jsxs)(R.Fragment,{children:[hn(e),(0,R.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:hn(Q)})]}),(0,R.jsx)(p,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,R.jsx)(ot,{def:ze?tt.find(e=>e.id===ze):null,onCancel:()=>M(null),onConfirm:()=>{w.enterChallenge(ze),M(null)},state:C})]})})};export{Y as KernelUpgrades,Jt as PERKS_TABS,Q as default};