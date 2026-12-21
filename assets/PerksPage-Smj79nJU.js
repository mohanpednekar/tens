import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$n as n,$r as r,An as i,B as a,Br as o,Ci as s,Cr as c,Di as l,Dn as ee,Dr as u,En as d,Er as f,Fn as p,G as m,Gr as h,Hr as g,Ii as _,J as v,K as te,Ln as ne,Lr as re,M as ie,Mn as ae,Mr as y,N as oe,Nn as se,Nr as b,Oi as ce,On as le,P as ue,Pn as de,Pr as x,Q as fe,Qi as pe,Qn as me,R as S,Rr as C,Si as he,Sr as ge,V as w,Vr as _e,Wn as ve,X as ye,Xi as be,Xr as T,Yr as xe,Yt as Se,Z as Ce,Zn as we,aa as Te,ai as Ee,ar as De,bi as Oe,br as ke,ci as Ae,cr as je,di as Me,dn as Ne,dr as Pe,ei as Fe,er as E,fn as Ie,fr as Le,gn as Re,ia as D,ii as ze,in as Be,ir as Ve,j as He,jn as Ue,kn as We,li as O,ln as Ge,mr as Ke,na as k,nr as qe,oa as A,oi as j,or as Je,pr as Ye,q as Xe,qn as Ze,qr as Qe,rn as $e,sr as et,ti as tt,tr as M,ui as N,un as nt,w as rt,wi as it,wr as at,xi as ot,xr as P,xt as st,zi as F,zr as I}from"./index-C22D_Z86.js";import{t as L}from"./Switch-BJBDBbla.js";import{t as ct}from"./FactoryTab-DwTIG7s7.js";var R=Me(),lt=({game:e})=>{if(!P(e.state))return null;let t=!!e.buyMaxMode;return(0,R.jsx)(L,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},z=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,ut=k(j)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,dt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ft=({game:e})=>(0,R.jsx)(z,{role:`group`,"aria-label":`buy mode`,children:dt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,R.jsx)(ut,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),pt=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,mt=k(j)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ht=({value:e,onChange:t})=>(0,R.jsx)(pt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(s).map(n=>{let r=Se[n],i=e===n;return(0,R.jsx)(mt,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),gt=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,_t=k(j)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,B=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],vt=({value:e,onChange:t})=>(0,R.jsx)(gt,{role:`group`,"aria-label":`sprint reward choice`,children:B.map(n=>{let r=e===n.id;return(0,R.jsx)(_t,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),yt=e(A(),1),bt=k.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,xt=k.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,St=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,V=k(S)`
  gap: 0.4rem;
`,H=k.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,U=k.div`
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
`,Ct=k.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,wt=({tier:e})=>(0,R.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,R.jsx)(N,{children:e.name}),(0,R.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=k.div`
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
`,Et=k.div`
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
`,Dt=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Ot=k.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,kt=k.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,At=k.div`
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
`,jt=k.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Mt=k.span`
  display: flex;
  gap: 4px;
`,Nt=k.button`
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
`,Pt=k.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ft=k.div`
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
`,W=k.span`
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
`,It=k.span`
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
`,Lt=k.div`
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
`,Rt=k.span`
  font-weight: 600;
  min-width: 0;
`,G=k.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,zt=k.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Bt=k.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Vt=k.button`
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
`,Ht=k.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Ut=k.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Wt=k.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Gt=k(j)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Kt=k.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,qt=(e,t)=>Math.min(100,Math.round(e/t*100)),Jt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Te();return(0,R.jsxs)(Ut,{children:[(0,R.jsx)(Kt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,R.jsxs)(R.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,R.jsx)(N,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=Te();return(0,R.jsxs)(Kt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,R.jsxs)(Gt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:qt(r,n),$progressColor:t,children:[(0,R.jsx)(Ae,{children:s}),(0,R.jsx)(O,{children:c}),(0,R.jsx)(N,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Yt=k(L)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:ee,statusTitle:u,title:d,subText:f,lockedBadge:p,lockedAction:m,ownedBadge:h,ownedAction:g})=>{let _=`${a} ${c?`active`:`paused`}`,v=s?g:m;return(0,R.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:d,children:[(0,R.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,R.jsxs)(Rt,{children:[s&&l&&!i&&(0,R.jsx)(N,{role:`img`,"aria-label":_,children:c?`active `:`paused `}),i&&(s&&l?(0,R.jsx)(zt,{$dimmed:!c,role:`img`,"aria-label":_,title:u,children:i}):(0,R.jsx)(G,{children:i})),o]}),s&&f&&(0,R.jsx)(W,{$wide:!t,children:f}),r&&(v||!t&&s&&l)&&(0,R.jsx)(It,{$narrow:t,children:v}),s&&l&&(0,R.jsx)(Yt,{$on:c,"aria-label":ee,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${ee}`}),s&&!l&&h,!s&&p]}),!r&&v&&(0,R.jsx)(Lt,{$narrow:t,children:v})]})},Xt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Zt=k.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Qt=k.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,$t=k(j)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Y({game:e}){let{state:t,actions:n}=e,r=Te(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,R.jsx)(q,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${T(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),o=e=>`${T(e*100)}%/s`,s=t.hyperscalerCount??0,c=C(t,`hyperscalerEfficiency`),l=g(t,`hyperscalerEfficiency`),ee=it,u=e=>ee+e*F,d=re(`hyperscalerEfficiency`,c),f=C(t,`eonAmplifier`),p=g(t,`eonAmplifier`),m=re(`eonAmplifier`,f),h=!!t.eonsUpgrades?.autoHyperscalerUnlocked,v=t.eonsUpgrades?.autoHyperscalerEnabled??!0,te=_e(s);return(0,R.jsxs)(V,{"aria-label":`kernels category`,children:[(0,R.jsx)(H,{children:`Kernel upgrades`}),(0,R.jsx)(X,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,o(u(c)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${s} owned · +${o(u(c))} each`,children:a({ariaLabel:`Buy hyperscaler for ${T(te)} Kernels`,cost:te,disabled:!x(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,R.jsx)(X,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,o(F),`Flops per second`],[`Level`,`${c} / ${_.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:l?`Level ${c} (max)`:`+${o(u(c))} → +${o(u(c+1))} each`,children:l?(0,R.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${T(d)} Kernels`,cost:d,disabled:!b(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,R.jsx)(X,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${f} / ${_.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:p?`${T(I(t))} Kernels per Reboot (max)`:`${T(I(t))} → ${T(I({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:f+1}}))} Kernels per Reboot`,children:p?(0,R.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${T(m)} Kernels`,cost:m,disabled:!b(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,R.jsx)(X,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:h?null:`Buys hyperscalers for you`,children:h?(0,R.jsx)(Yt,{$on:v,"aria-label":`Auto Hyperscaler`,"aria-pressed":v,onClick:()=>n.setAutoHyperscalerEnabled(!v),title:`${v?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!y(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var en=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,tn=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,nn=e=>String(Number(e.toFixed(2))),rn=e=>`${Number((e/3600).toFixed(1))}h`,an=e=>{let t=M(e+1);if(t>1)return`${T(M(e))} → ${T(t)} PP per digit`;let[n,r]=[E(e),E(e+1)];return`1 PP per ${T(n)} → ${T(r)} digit${r===1?``:`s`}`},X=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=w(e??n,{title:n});return(0,R.jsxs)(U,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,R.jsxs)(Bt,{children:[(0,R.jsx)(Rt,{children:(0,R.jsxs)(Vt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,R.jsx)(G,{children:t}),n]})}),r&&(0,R.jsx)(Wt,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,R.jsxs)(on,{"aria-label":`${n} description`,children:[r&&(0,R.jsx)(Z,{children:r}),(0,R.jsx)(rt,{...i})]}):(0,R.jsx)(Ht,{"aria-label":`${n} description`,children:(0,R.jsx)(rt,{...i})}))]})},on=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,Z=k.p`
  font-weight: 600;
  margin: 0;
`,sn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Q=({game:e,ref:s,onTabChange:g,tabletSinglePage:_=!1,fullScreens:re=!1})=>{let{state:y,actions:b}=e,x=Te(),{purge:S}=y,C=S.points??0,w=S.count??0,_e=y.era?.count??0,Se=w===0,Ae=u(y),[Me,E]=(0,yt.useState)(`automation`),[D,O]=(0,yt.useState)(null),k=h(y),A=y.prestigeDoublePpLevel??0,M=n(A),rt=!Se&&C>=M,it=!y.prestigeSpeedBonusUnlocked&&C>=1,F=qe(w,!0),I=!y.playtimeBonusUnlocked&&C>=100,L=et(y),z=je(L),ut=rn(Ze(y)),dt=rn(Ze({...y,sleepModeCapLevel:L+1})),pt=rn(be),mt=!y.cacheWarmUnlocked&&C>=20,gt=ne(y),_t=De(y),B=Ve(y),U=S.dividend?.level??0,W=Fe(S.dividend),It=W===null?U:U+1,{amount:Lt,interval:G}=tt(S.dividend,Math.max(1,U)),zt=e=>Math.round(e*100/10),Bt=k?`Paused in Challenge`:G>0?`+${T(r(Lt))} PP every ${G<60?`${T(G)}s`:Re(G)}`:`Complete a timed Purge`,Vt=me({...y,playtimeBonusUnlocked:!0}),Ht=ce.some(e=>!!y.intro?.[e.autoFlagField]),Ut=y.computeAutoChargeEnabled??!0,Wt=y.intro?.computeAutoBoostEnabled??!0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},qt=Gt(sn,e=>e.owned(y)),Yt=Gt(pe,e=>(y.autobuyers?.[e.id]??null)!==null||!!y.tierTickspeedAutobuyer?.[e.id]),Y=w>=1||_e>=1,on=P(y),Z=[...Xt.filter(e=>e.id===`automation`?Y||Ht:Y||on)],Q=Z.some(e=>e.id===Me)?Me:Z[0]?.id;(0,yt.useEffect)(()=>(g?.(Q),()=>g?.(null)),[g,Q]);let $=ie(Z,Q,E,{inner:!0,dark:x.mode===`dark`});(0,yt.useImperativeHandle)(s,()=>({cycleTab(){Z.length<2||E(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let cn={automation:Ce(y)&&`automation perk available`,prestige:fe(y)&&`prestige perk available`},ln=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,R.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Ae||C<t,icon:`⏫`,label:r??`${T(t)} PP`,onClick:i,points:C,progressLabel:a,title:o}),un=e=>ge(y,e.id)?(0,R.jsxs)(j,{"aria-label":`Start challenge ${$e(e)} to unlock ${e.target} speed upgrades${k?` (disabled: another challenge is active)`:``}`,disabled:!!k,onClick:()=>O(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,R.jsxs)(j,{"aria-label":`Challenge ${e.id} ${Be(e).toLowerCase()}`,disabled:!0,title:Be(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),dn=(e,t)=>{let n=Qe(e,t);return n&&!xe(y,n.id)?n:null},fn=pe.every(e=>{let t=y.autobuyerIntervalLevels?.[e.id]??0,n=y.tierTickspeedIntervalLevels?.[e.id]??0;return(y.autobuyers[e.id]??null)!==null&&!!y.tierTickspeedAutobuyer?.[e.id]&&t>=Ue(e.id)&&n>=Le()&&!dn(`tierTickspeed`,e.id)&&!dn(`tierAutobuyer`,e.id)}),pn=()=>{let e=d(y),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:ot,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:Oe,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,R.jsx)(R.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,R.jsxs)(Zt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,R.jsx)($t,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>b.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,R.jsx)(Qt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,R.jsx)($t,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>b.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},mn=()=>(0,R.jsxs)(St,{"aria-label":`automation firmware page`,children:[Y&&(0,R.jsxs)(V,{"aria-label":`global automation category`,children:[(0,R.jsx)(H,{children:`Global Automation`}),(0,R.jsx)(Ct,{children:qt.map(e=>{let t=e.owned(y),n=e.enabled(y),r=ke(y,e.key),i=y.automationIntervalLevels?.[e.key]??0,a=i>=se(e.key),o=p(e.key,i),s=Qe(`global`,e.key),c=s&&!xe(y,s.id)?s:null;return(0,R.jsx)(J,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,R.jsx)(Jt,{current:w,milestone:ve(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>b[e.setEnabled](!n),owned:t,ownedAction:r?c?un(c):ln({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${T(o)} Purge Points — interval ×0.9`,onClick:()=>b.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?tn(de(y,e.key)*1e3):null,title:r&&a?`${e.name}: every ${en(de(y,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),y.autoPurge!=null&&pn()]}),Y&&(0,R.jsxs)(V,{"aria-label":`tier autobuyers category`,children:[(0,R.jsx)(H,{children:`Tier Autobuyers`}),fn?(0,R.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:pe.map((e,t)=>{let n=y.autobuyersEnabled?.[e.id]??!0,r=y.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,R.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,R.jsx)(jt,{$color:x.tierAccents[t%x.tierAccents.length],children:(0,R.jsx)(wt,{tier:e})}),(0,R.jsxs)(Mt,{children:[(0,R.jsx)(N,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,R.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>b.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,R.jsx)(N,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,R.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>b.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,R.jsxs)(Dt,{children:[(0,R.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,R.jsx)(`span`,{children:`Tier`}),(0,R.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,R.jsx)(`span`,{children:`🤖 Buy`})]}),Yt.map((e,t)=>{let n=(y.autobuyers[e.id]??null)!==null,r=y.autobuyersEnabled?.[e.id]??!0,a=ae(e.id),o=y.autobuyerIntervalLevels?.[e.id]??0,s=o>=Ue(e.id),c=o>=le(e.id),l=n?ee(y,e.id):1,u=i(o,e.id),d=y.tierTickspeedAutobuyer?.[e.id]??!1,f=y.tierTickspeedAutobuyerEnabled?.[e.id]??!0,p=y.tierTickspeedIntervalLevels?.[e.id]??0,m=p>=Le(),h=Ke(p,e.id),g=dn(`tierTickspeed`,e.id),_=dn(`tierAutobuyer`,e.id);return(0,R.jsxs)(Et,{$accent:x.tierAccents[t%x.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,R.jsx)(wt,{tier:e}),(0,R.jsx)(J,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:f,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,R.jsx)(Jt,{current:w,milestone:Pe(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>b.setTierTickspeedAutobuyerEnabled(e.id,!f),owned:d,ownedAction:g?un(g):ln({maxed:m,cost:h,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${p+1} for ${T(h)} Purge Points — interval ×0.9`,onClick:()=>b.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:d&&!m?tn(Ye(y,e.id)*1e3):null,title:d&&m?`${e.name} tickspeed autobuyer: every ${en(Ye(y,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,R.jsx)(J,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,R.jsx)(Jt,{current:w,milestone:a,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>b.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:_?un(_):ln({maxed:s,cost:u,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${o+1} for ${T(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${o+1} for ${T(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>b.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?l>1?`×${l}`:tn(We(y,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${en(We(y,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Ht&&(0,R.jsxs)(V,{"aria-label":`power automation category`,children:[(0,R.jsx)(H,{children:`Power Automation`}),(0,R.jsxs)(Ct,{children:[Ht&&(0,R.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>b.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,R.jsx)(J,{ariaLabel:`auto boost row`,enabled:Wt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>b.setComputeAutoBoostEnabled(!Wt),owned:!0,statusTitle:Wt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,R.jsxs)(Tt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,R.jsx)(Ft,{children:(0,R.jsx)(Rt,{children:`Preset for spent Sprint rewards`})}),(0,R.jsx)(ht,{onChange:b.setComputeAutoBoostType,value:y.intro.computeAutoBoostType??`standard`})]})]})]}),y.computeFlops?.pageUnlocked&&(0,R.jsxs)(V,{"aria-label":`compute autobuyers category`,children:[(0,R.jsx)(H,{children:`Compute Autobuyers`}),(0,R.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:l.map(e=>{let t=(y.computeFlopsAutobuyers?.[e.id]??null)!==null,n=y.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=o(e.id);return(0,R.jsxs)(At,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,R.jsx)(jt,{$dimmed:!t,children:(0,R.jsx)(wt,{tier:e})}),t?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(N,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,R.jsx)(Nt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>b.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,R.jsx)(Pt,{children:(0,R.jsx)(Jt,{current:_e,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),hn=()=>(0,R.jsxs)(St,{"aria-label":`prestige firmware page`,children:[Y&&(0,R.jsxs)(V,{"aria-label":`purge points category`,children:[(0,R.jsx)(H,{children:`Purge Points`}),[[y.prestigeSpeedBonusUnlocked?null:1,(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:y.prestigeSpeedBonusUnlocked?`Production ×${nn(F)}`:`Production ×1 → ×${nn(F)}`,children:y.prestigeSpeedBonusUnlocked?(0,R.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,R.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!it,icon:`🔓`,label:`${T(1)} PP`,onClick:b.buyPrestigeSpeedBonus,points:C,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[z,(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${pt} away`],[`Cap`,rn(86400)]],note:`Offline progress runs at 50% speed after 10 min.`},icon:`😴`,name:`Sleep mode`,value:z===null?`Time away: up to ${ut}`:`Time away: up to ${ut} → ${dt}`,children:z===null?(0,R.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,R.jsx)(q,{ariaLabel:`Buy Sleep mode level ${L+1} for ${T(z)} Purge Points — +${pt} of time away`,color:`#a78bfa`,cost:z,disabled:C<z,icon:`⏫`,label:`${T(z)} PP`,onClick:b.buySleepModeCapUpgrade,points:C,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[M,(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Counts all powers of ten. Claim at 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:an(A),children:(0,R.jsx)(q,{ariaLabel:`Buy Compression level ${A+1} for ${T(M)} Purge Points — ${A<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:M,disabled:!rt,icon:`⏫`,label:`${T(M)} PP`,onClick:b.buyPrestigeDoublePp,points:C,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Je,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,we,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=Ee(y,e),o=ze(y,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,R.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,R.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${T(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!nt(y,e),icon:`⏫`,label:`${T(o)} PP`,onClick:()=>b.buyFactoryTuning(e),points:C,progressLabel:`${t} PP progress`})},e)]}),[B,(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:_t?`${_t} completed at start`:`Skip the first Scale Up`,children:B===null?(0,R.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,R.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${_t+1} for ${T(B)} Purge Points`,color:x.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:B,disabled:!Ie(y),icon:`⏩`,label:`${T(B)} PP`,onClick:b.buyScaleUpHeadStart,points:C,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[W,U>0&&(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays whole PP only, rounded down each interval. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${zt(Math.max(1,U))}% · ${Bt}`,children:W===null?(0,R.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,R.jsx)(q,{ariaLabel:`Buy Purge Dividend ${zt(It)}% for ${T(W)} Purge Points`,color:`#22c55e`,cost:W,disabled:!Ne(y),icon:`🔓`,label:`${T(W)} PP`,onClick:b.buyPurgeDividend,points:C,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[y.autobuyerJumpStartUnlocked?null:20,(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:y.autobuyerJumpStartUnlocked?(0,R.jsx)(K,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,R.jsx)(q,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:x.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!Ge(y),icon:`🔓`,label:`20 PP`,onClick:b.buyAutobuyerJumpStart,points:C,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[y.cacheWarmUnlocked?null:20,(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,gt.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:y.cacheWarmUnlocked?`Runs start with ${gt.symbol} level 1 done`:`Start runs with ${gt.symbol} level 1 done`,children:y.cacheWarmUnlocked?(0,R.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,R.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!mt,icon:`🔓`,label:`${T(20)} PP`,onClick:b.buyCacheWarm,points:C,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[y.playtimeBonusUnlocked?null:100,(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:y.playtimeBonusUnlocked?`Production ×${nn(Vt)}`:`+1% production per hour played`,children:y.playtimeBonusUnlocked?(0,R.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,R.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!I,icon:`🔓`,label:`${T(100)} PP`,onClick:b.buyPlaytimeBonus,points:C,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(y.autoPurge!=null||f(y))&&(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:f(y)?null:`Keep producing past 1 Googol Bytes`,children:f(y)?(0,R.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,R.jsx)(Kt,{$color:x.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,R.jsxs)(V,{"aria-label":`purchasing category`,children:[(0,R.jsx)(H,{children:`Purchasing`}),(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,R.jsx)(ft,{game:e})}),(on||Y)&&(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:P(y)?null:`Locked: earn the Click fast, buy max achievement`,children:P(y)?(0,R.jsx)(lt,{game:e}):null})]}),c(y)&&at(y)&&(0,R.jsxs)(V,{"aria-label":`sprint rewards category`,children:[(0,R.jsx)(H,{children:`Sprints`}),(0,R.jsx)(X,{onOpen:b?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:{stats:[[`Ask`,`Choose each time`],[`Store`,`Keep the booster`],[`Spend`,`Apply your Auto Boost preset`]],note:`For Daily and Weekly rewards. A full tier always spends the booster.`},icon:`🎁`,name:`Rewards`,children:(0,R.jsx)(vt,{onChange:b.setTrialRewardChoice,value:st(y)})})]})]}),gn=Q!==`automation`,_n=e=>({automation:mn,prestige:hn})[e]?.(),vn=re?ye(y):null,yn=(e,n=!1)=>{let r=Z.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=He(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:vn[e],previousAttention:t(vn,Z.slice(0,a).map(e=>e.id)),nextAttention:t(vn,Z.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:$.navigateAdjacent,focusSource:!n&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,R.jsx)(te.Provider,{value:o,children:(0,R.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,R.jsx)(m,{title:r.label,icon:r.icon,children:Y&&(0,R.jsxs)(Xe,{"aria-label":`purge points display`,children:[`✦ `,T(C),` PP`]})}),_n(e),n&&(0,R.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,R.jsx)(a,{enabled:_&&gn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,R.jsxs)(bt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[re?(0,R.jsx)(ue,{swipe:$,renderPreview:e=>yn(e,!0),children:yn(Q)}):(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(m,{title:`Firmware Upgrades`,children:Y&&(0,R.jsxs)(Xe,{"aria-label":`purge points display`,children:[`✦ `,T(C),` PP`]})}),(0,R.jsx)(v,{label:`firmware view`,onChange:E,tabs:Z.map(e=>({...e,adornment:cn[e.id]&&(0,R.jsx)(xt,{"aria-label":cn[e.id]})})),value:Q}),(0,R.jsx)(ue,{swipe:$,renderPreview:e=>(0,R.jsxs)(R.Fragment,{children:[_n(e),(0,R.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:_n(Q)})]}),(0,R.jsx)(oe,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,R.jsx)(ct,{def:D?he.find(e=>e.id===D):null,onCancel:()=>O(null),onConfirm:()=>{b.enterChallenge(D),O(null)},state:y})]})})};export{Y as KernelUpgrades,Xt as PERKS_TABS,Q as default};