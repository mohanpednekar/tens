import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$n as n,$r as r,An as i,B as a,Br as o,Ci as s,Cr as c,Di as l,Dn as u,Ei as d,En as ee,Er as f,Fi as p,G as m,In as h,Ir as g,J as _,Jr as v,K as y,Kn as b,Kr as te,Lr as x,M as ne,Mn as re,Mr as S,N as ie,Nn as ae,Nr as C,On as oe,P as se,Pn as ce,Q as le,Qn as ue,Qr as de,R as w,Ri as T,Rr as E,Si as fe,Sr as pe,Tn as me,Tr as he,Un as ge,V as _e,Vr as D,Wr as ve,X as ye,Xn as be,Yi as xe,Yr as O,Yt as Se,Z as Ce,Zi as we,Zn as Te,aa as Ee,ai as k,ar as De,bi as Oe,br as ke,ci as Ae,cn as je,dn as Me,dr as Ne,ei as Pe,er as A,fr as Fe,hn as Ie,ia as Le,ii as Re,in as ze,ir as Be,j as Ve,jn as He,jr as j,kn as Ue,li as M,ln as We,or as Ge,pr as Ke,q as qe,ra as N,ri as Je,rn as Ye,rr as Xe,si as Ze,sr as Qe,ta as P,tr as $e,ui as et,un as tt,ur as nt,w as rt,xi as it,xr as at,xt as ot,yi as st,yr as ct,zr as lt}from"./index-DaqgQGLU.js";import{t as F}from"./Switch-DF1CiTf3.js";import{t as ut}from"./FactoryTab-CZdqf0HI.js";var I=et(),dt=({game:e})=>{if(!ke(e.state))return null;let t=!!e.buyMaxMode;return(0,I.jsx)(F,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},L=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,ft=P(k)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&N`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],mt=({game:e})=>(0,I.jsx)(L,{role:`group`,"aria-label":`buy mode`,children:pt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,I.jsx)(ft,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ht=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,gt=P(k)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&N`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=({value:e,onChange:t})=>(0,I.jsx)(ht,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(fe).map(n=>{let r=Se[n],i=e===n;return(0,I.jsx)(gt,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),vt=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,R=P(k)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&N`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,z=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],yt=({value:e,onChange:t})=>(0,I.jsx)(vt,{role:`group`,"aria-label":`sprint reward choice`,children:z.map(n=>{let r=e===n.id;return(0,I.jsx)(R,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),bt=e(Ee(),1),xt=P.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,St=P.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,Ct=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,B=P(w)`
  gap: 0.4rem;
`,V=P.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,H=P.div`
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
`,wt=P.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,Tt=({tier:e})=>(0,I.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,I.jsx)(M,{children:e.name}),(0,I.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Et=P.div`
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
`,Dt=P.div`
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
`,Ot=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,kt=P.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,At=P.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,jt=P.div`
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
`,Mt=P.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Nt=P.span`
  display: flex;
  gap: 4px;
`,Pt=P.button`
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
`,Ft=P.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,It=P.div`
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
`,U=P.span`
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
`,Lt=P.span`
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
`,Rt=P.div`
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
`,zt=P.span`
  font-weight: 600;
  min-width: 0;
`,W=P.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Bt=P.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Vt=P.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Ht=P.button`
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
`,Ut=P.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Wt=P.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Gt=P.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Kt=P(k)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,qt=P.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Jt=(e,t)=>Math.min(100,Math.round(e/t*100)),Yt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Le();return(0,I.jsxs)(Wt,{children:[(0,I.jsx)(qt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,I.jsxs)(I.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,I.jsx)(M,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=Le();return(0,I.jsxs)(qt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,I.jsxs)(Kt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Jt(r,n),$progressColor:t,children:[(0,I.jsx)(Ze,{children:s}),(0,I.jsx)(Ae,{children:c}),(0,I.jsx)(M,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Xt=P(F)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,q=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:ee,subText:f,lockedBadge:p,lockedAction:m,ownedBadge:h,ownedAction:g})=>{let _=`${a} ${c?`active`:`paused`}`,v=s?g:m;return(0,I.jsxs)(Et,{$bare:n,$narrow:t,"aria-label":e,title:ee,children:[(0,I.jsxs)(It,{$narrow:t,$wrap:r,children:[(0,I.jsxs)(zt,{children:[s&&l&&!i&&(0,I.jsx)(M,{role:`img`,"aria-label":_,children:c?`active `:`paused `}),i&&(s&&l?(0,I.jsx)(Bt,{$dimmed:!c,role:`img`,"aria-label":_,title:d,children:i}):(0,I.jsx)(W,{children:i})),o]}),s&&f&&(0,I.jsx)(U,{$wide:!t,children:f}),r&&(v||!t&&s&&l)&&(0,I.jsx)(Lt,{$narrow:t,children:v}),s&&l&&(0,I.jsx)(Xt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&h,!s&&p]}),!r&&v&&(0,I.jsx)(Rt,{$narrow:t,children:v})]})},Zt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Qt=P.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,$t=P.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,en=P(k)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function J({game:e}){let{state:t,actions:n}=e,r=Le(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,I.jsx)(K,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${O(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),c=e=>`${O(e*100)}%/s`,l=t.hyperscalerCount??0,u=x(t,`hyperscalerEfficiency`),d=D(t,`hyperscalerEfficiency`),ee=s,f=e=>ee+e*T,m=g(`hyperscalerEfficiency`,u),h=x(t,`eonAmplifier`),_=D(t,`eonAmplifier`),v=g(`eonAmplifier`,h),y=!!t.eonsUpgrades?.autoHyperscalerUnlocked,b=t.eonsUpgrades?.autoHyperscalerEnabled??!0,te=o(l);return(0,I.jsxs)(B,{"aria-label":`kernels category`,children:[(0,I.jsx)(V,{children:`Kernel upgrades`}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,c(f(u)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${l} owned · +${c(f(u))} each`,children:a({ariaLabel:`Buy hyperscaler for ${O(te)} Kernels`,cost:te,disabled:!C(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,c(T),`Flops per second`],[`Level`,`${u} / ${p.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:d?`Level ${u} (max)`:`+${c(f(u))} → +${c(f(u+1))} each`,children:d?(0,I.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${O(m)} Kernels`,cost:m,disabled:!S(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${h} / ${p.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:_?`${O(E(t))} Kernels per Reboot (max)`:`${O(E(t))} → ${O(E({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:h+1}}))} Kernels per Reboot`,children:_?(0,I.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${O(v)} Kernels`,cost:v,disabled:!S(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:y?null:`Buys hyperscalers for you`,children:y?(0,I.jsx)(Xt,{$on:b,"aria-label":`Auto Hyperscaler`,"aria-pressed":b,onClick:()=>n.setAutoHyperscalerEnabled(!b),title:`${b?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!j(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var tn=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,nn=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,rn=e=>String(Number(e.toFixed(2))),an=e=>`${Number((e/3600).toFixed(1))}h`,on=e=>{let t=A(e+1);if(t>1)return`${O(A(e))} → ${O(t)} PP per digit`;let[r,i]=[n(e),n(e+1)];return`1 PP per ${O(r)} → ${O(i)} digit${i===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=_e(e??n,{title:n});return(0,I.jsxs)(H,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,I.jsxs)(Vt,{children:[(0,I.jsx)(zt,{children:(0,I.jsxs)(Ht,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,I.jsx)(W,{children:t}),n]})}),r&&(0,I.jsx)(Gt,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,I.jsxs)(sn,{"aria-label":`${n} description`,children:[r&&(0,I.jsx)(X,{children:r}),(0,I.jsx)(rt,{...i})]}):(0,I.jsx)(Ut,{"aria-label":`${n} description`,children:(0,I.jsx)(rt,{...i})}))]})},sn=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,X=P.p`
  font-weight: 600;
  margin: 0;
`,cn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:e,ref:n,onTabChange:o,tabletSinglePage:s=!1,fullScreens:p=!1})=>{let{state:g,actions:x}=e,S=Le(),{purge:C}=g,w=C.points??0,T=C.count??0,E=g.era?.count??0,fe=T===0,_e=f(g),[D,Se]=(0,bt.useState)(`automation`),[Ee,Ae]=(0,bt.useState)(null),A=ve(g),j=g.prestigeDoublePpLevel??0,N=ue(j),Ze=!fe&&w>=N,P=!g.prestigeSpeedBonusUnlocked&&w>=1,et=$e(T,!0),rt=!g.playtimeBonusUnlocked&&w>=100,F=Ge(g),L=Qe(F),ft=an(b(g)),pt=an(b({...g,sleepModeCapLevel:F+1})),ht=an(xe),gt=!g.cacheWarmUnlocked&&w>=20,vt=h(g),R=Be(g),z=Xe(g),H=C.dividend?.level??0,U=r(C.dividend),Lt=U===null?H:H+1,{amount:Rt,interval:W}=Pe(C.dividend,Math.max(1,H)),Bt=e=>Math.round(e*100/10),Vt=A?`Paused in Challenge`:W>0?`+${O(de(Rt))} PP every ${W<60?`${O(W)}s`:Ie(W)}`:`Complete a timed Purge`,Ht=Te({...g,playtimeBonusUnlocked:!0}),Ut=l.some(e=>!!g.intro?.[e.autoFlagField]),Wt=g.computeAutoChargeEnabled??!0,Gt=g.intro?.computeAutoBoostEnabled??!0,Kt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Jt=Kt(cn,e=>e.owned(g)),Xt=Kt(we,e=>(g.autobuyers?.[e.id]??null)!==null||!!g.tierTickspeedAutobuyer?.[e.id]),J=T>=1||E>=1,sn=ke(g),X=[...Zt.filter(e=>e.id===`automation`?J||Ut:J||sn)],Z=X.some(e=>e.id===D)?D:X[0]?.id;(0,bt.useEffect)(()=>(o?.(Z),()=>o?.(null)),[o,Z]);let Q=ne(X,Z,Se,{inner:!0,dark:S.mode===`dark`});(0,bt.useImperativeHandle)(n,()=>({cycleTab(){X.length<2||Se(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let ln={automation:Ce(g)&&`automation perk available`,prestige:le(g)&&`prestige perk available`},un=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,I.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:_e||w<t,icon:`⏫`,label:r??`${O(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),dn=e=>at(g,e.id)?(0,I.jsxs)(k,{"aria-label":`Start challenge ${Ye(e)} to unlock ${e.target} speed upgrades${A?` (disabled: another challenge is active)`:``}`,disabled:!!A,onClick:()=>Ae(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,I.jsxs)(k,{"aria-label":`Challenge ${e.id} ${ze(e).toLowerCase()}`,disabled:!0,title:ze(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),$=(e,t)=>{let n=te(e,t);return n&&!v(g,n.id)?n:null},fn=we.every(e=>{let t=g.autobuyerIntervalLevels?.[e.id]??0,n=g.tierTickspeedIntervalLevels?.[e.id]??0;return(g.autobuyers[e.id]??null)!==null&&!!g.tierTickspeedAutobuyer?.[e.id]&&t>=i(e.id)&&n>=Ne()&&!$(`tierTickspeed`,e.id)&&!$(`tierAutobuyer`,e.id)}),pn=()=>{let e=me(g),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:Oe,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:st,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,I.jsx)(I.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,I.jsxs)(Qt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,I.jsx)(en,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>x.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,I.jsx)($t,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,I.jsx)(en,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>x.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},mn=()=>(0,I.jsxs)(Ct,{"aria-label":`automation firmware page`,children:[J&&(0,I.jsxs)(B,{"aria-label":`global automation category`,children:[(0,I.jsx)(V,{children:`Global Automation`}),(0,I.jsx)(wt,{children:Jt.map(e=>{let t=e.owned(g),n=e.enabled(g),r=ct(g,e.key),i=g.automationIntervalLevels?.[e.key]??0,a=i>=re(e.key),o=ce(e.key,i),s=te(`global`,e.key),c=s&&!v(g,s.id)?s:null;return(0,I.jsx)(q,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,I.jsx)(Yt,{current:T,milestone:ge(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>x[e.setEnabled](!n),owned:t,ownedAction:r?c?dn(c):un({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${O(o)} Purge Points — interval ×0.9`,onClick:()=>x.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?nn(ae(g,e.key)*1e3):null,title:r&&a?`${e.name}: every ${tn(ae(g,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),g.autoPurge!=null&&pn()]}),J&&(0,I.jsxs)(B,{"aria-label":`tier autobuyers category`,children:[(0,I.jsx)(V,{children:`Tier Autobuyers`}),fn?(0,I.jsx)(At,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:we.map((e,t)=>{let n=g.autobuyersEnabled?.[e.id]??!0,r=g.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,I.jsxs)(jt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,I.jsx)(Mt,{$color:S.tierAccents[t%S.tierAccents.length],children:(0,I.jsx)(Tt,{tier:e})}),(0,I.jsxs)(Nt,{children:[(0,I.jsx)(M,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Pt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,I.jsx)(M,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,I.jsx)(Pt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>x.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,I.jsxs)(Ot,{children:[(0,I.jsxs)(kt,{"aria-hidden":`true`,children:[(0,I.jsx)(`span`,{children:`Tier`}),(0,I.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,I.jsx)(`span`,{children:`🤖 Buy`})]}),Xt.map((e,t)=>{let n=(g.autobuyers[e.id]??null)!==null,r=g.autobuyersEnabled?.[e.id]??!0,a=He(e.id),o=g.autobuyerIntervalLevels?.[e.id]??0,s=o>=i(e.id),c=o>=u(e.id),l=n?ee(g,e.id):1,d=Ue(o,e.id),f=g.tierTickspeedAutobuyer?.[e.id]??!1,p=g.tierTickspeedAutobuyerEnabled?.[e.id]??!0,m=g.tierTickspeedIntervalLevels?.[e.id]??0,h=m>=Ne(),_=Ke(m,e.id),v=$(`tierTickspeed`,e.id),y=$(`tierAutobuyer`,e.id);return(0,I.jsxs)(Dt,{$accent:S.tierAccents[t%S.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,I.jsx)(Tt,{tier:e}),(0,I.jsx)(q,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:p,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(Yt,{current:T,milestone:nt(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!p),owned:f,ownedAction:v?dn(v):un({maxed:h,cost:_,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${m+1} for ${O(_)} Purge Points — interval ×0.9`,onClick:()=>x.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:f&&!h?nn(Fe(g,e.id)*1e3):null,title:f&&h?`${e.name} tickspeed autobuyer: every ${tn(Fe(g,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,I.jsx)(q,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(Yt,{current:T,milestone:a,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>x.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:y?dn(y):un({maxed:s,cost:d,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${o+1} for ${O(d)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${o+1} for ${O(d)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>x.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?l>1?`×${l}`:nn(oe(g,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${tn(oe(g,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Ut&&(0,I.jsxs)(B,{"aria-label":`power automation category`,children:[(0,I.jsx)(V,{children:`Power Automation`}),(0,I.jsxs)(wt,{children:[Ut&&(0,I.jsx)(q,{ariaLabel:`auto-charge row`,enabled:Wt,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>x.setComputeAutoChargeEnabled(!Wt),owned:!0,statusTitle:Wt?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,I.jsx)(q,{ariaLabel:`auto boost row`,enabled:Gt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>x.setComputeAutoBoostEnabled(!Gt),owned:!0,statusTitle:Gt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,I.jsxs)(Et,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,I.jsx)(It,{children:(0,I.jsx)(zt,{children:`Preset for spent Sprint rewards`})}),(0,I.jsx)(_t,{onChange:x.setComputeAutoBoostType,value:g.intro.computeAutoBoostType??`standard`})]})]})]}),g.computeFlops?.pageUnlocked&&(0,I.jsxs)(B,{"aria-label":`compute autobuyers category`,children:[(0,I.jsx)(V,{children:`Compute Autobuyers`}),(0,I.jsx)(At,{"aria-label":`compute autobuyer tiles`,role:`group`,children:d.map(e=>{let t=(g.computeFlopsAutobuyers?.[e.id]??null)!==null,n=g.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=lt(e.id);return(0,I.jsxs)(jt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,I.jsx)(Mt,{$dimmed:!t,children:(0,I.jsx)(Tt,{tier:e})}),t?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(M,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,I.jsx)(Pt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>x.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,I.jsx)(Ft,{children:(0,I.jsx)(Yt,{current:E,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),hn=()=>(0,I.jsxs)(Ct,{"aria-label":`prestige firmware page`,children:[J&&(0,I.jsxs)(B,{"aria-label":`purge points category`,children:[(0,I.jsx)(V,{children:`Purge Points`}),[[g.prestigeSpeedBonusUnlocked?null:1,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:g.prestigeSpeedBonusUnlocked?`Production ×${rn(et)}`:`Production ×1 → ×${rn(et)}`,children:g.prestigeSpeedBonusUnlocked?(0,I.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,I.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!P,icon:`🔓`,label:`${O(1)} PP`,onClick:x.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[L,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${ht} away`],[`Cap`,an(86400)]],note:`Offline progress runs at 50% speed after 10 min.`},icon:`😴`,name:`Sleep mode`,value:L===null?`Time away: up to ${ft}`:`Time away: up to ${ft} → ${pt}`,children:L===null?(0,I.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,I.jsx)(K,{ariaLabel:`Buy Sleep mode level ${F+1} for ${O(L)} Purge Points — +${ht} of time away`,color:`#a78bfa`,cost:L,disabled:w<L,icon:`⏫`,label:`${O(L)} PP`,onClick:x.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[N,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Counts all powers of ten. Claim at 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:on(j),children:(0,I.jsx)(K,{ariaLabel:`Buy Compression level ${j+1} for ${O(N)} Purge Points — ${j<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:N,disabled:!Ze,icon:`⏫`,label:`${O(N)} PP`,onClick:x.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,De,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,be,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=Re(g,e),o=Je(g,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,I.jsx)(G,{icon:n,name:t,title:`${t} at its maximum`}):(0,I.jsx)(K,{ariaLabel:`Buy ${t} level ${a+1} for ${O(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!We(g,e),icon:`⏫`,label:`${O(o)} PP`,onClick:()=>x.buyFactoryTuning(e),points:w,progressLabel:`${t} PP progress`})},e)]}),[z,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:R?`${R} completed at start`:`Skip the first Scale Up`,children:z===null?(0,I.jsx)(G,{icon:`⏩`,name:`Scale Up Head Start`}):(0,I.jsx)(K,{ariaLabel:`Buy Scale Up Head Start level ${R+1} for ${O(z)} Purge Points`,color:S.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:z,disabled:!Me(g),icon:`⏩`,label:`${O(z)} PP`,onClick:x.buyScaleUpHeadStart,points:w,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,H>0&&(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays whole PP only, rounded down each interval. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${Bt(Math.max(1,H))}% · ${Vt}`,children:U===null?(0,I.jsx)(G,{icon:`📈`,name:`Purge Dividend`}):(0,I.jsx)(K,{ariaLabel:`Buy Purge Dividend ${Bt(Lt)}% for ${O(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!tt(g),icon:`🔓`,label:`${O(U)} PP`,onClick:x.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[g.autobuyerJumpStartUnlocked?null:20,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:g.autobuyerJumpStartUnlocked?(0,I.jsx)(G,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,I.jsx)(K,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:S.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!je(g),icon:`🔓`,label:`20 PP`,onClick:x.buyAutobuyerJumpStart,points:w,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[g.cacheWarmUnlocked?null:20,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,vt.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:g.cacheWarmUnlocked?`Runs start with ${vt.symbol} level 1 done`:`Start runs with ${vt.symbol} level 1 done`,children:g.cacheWarmUnlocked?(0,I.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,I.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!gt,icon:`🔓`,label:`${O(20)} PP`,onClick:x.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[g.playtimeBonusUnlocked?null:100,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:g.playtimeBonusUnlocked?`Production ×${rn(Ht)}`:`+1% production per hour played`,children:g.playtimeBonusUnlocked?(0,I.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,I.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!rt,icon:`🔓`,label:`${O(100)} PP`,onClick:x.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(g.autoPurge!=null||he(g))&&(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:he(g)?null:`Keep producing past 1 Googol Bytes`,children:he(g)?(0,I.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,I.jsx)(qt,{$color:S.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,I.jsxs)(B,{"aria-label":`purchasing category`,children:[(0,I.jsx)(V,{children:`Purchasing`}),(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,I.jsx)(mt,{game:e})}),(sn||J)&&(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:ke(g)?null:`Locked: earn the Click fast, buy max achievement`,children:ke(g)?(0,I.jsx)(dt,{game:e}):null})]}),pe(g)&&c(g)&&(0,I.jsxs)(B,{"aria-label":`sprint rewards category`,children:[(0,I.jsx)(V,{children:`Sprints`}),(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:{stats:[[`Ask`,`Choose each time`],[`Store`,`Keep the booster`],[`Spend`,`Apply your Auto Boost preset`]],note:`For Daily and Weekly rewards. A full tier always spends the booster.`},icon:`🎁`,name:`Rewards`,children:(0,I.jsx)(yt,{onChange:x.setTrialRewardChoice,value:ot(g)})})]})]}),gn=Z!==`automation`,_n=e=>({automation:mn,prestige:hn})[e]?.(),vn=p?ye(g):null,yn=(e,n=!1)=>{let r=X.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=Ve(X,e,t);return n&&{...n,title:n.label}},a=X.findIndex(t=>t.id===e),o={currentAttention:vn[e],previousAttention:t(vn,X.slice(0,a).map(e=>e.id)),nextAttention:t(vn,X.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:Q.navigateAdjacent,focusSource:!n&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,I.jsx)(y.Provider,{value:o,children:(0,I.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,I.jsx)(m,{title:r.label,icon:r.icon,children:J&&(0,I.jsxs)(qe,{"aria-label":`purge points display`,children:[`✦ `,O(w),` PP`]})}),_n(e),n&&(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,I.jsx)(a,{enabled:s&&gn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,I.jsxs)(xt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[p?(0,I.jsx)(se,{swipe:Q,renderPreview:e=>yn(e,!0),children:yn(Z)}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(m,{title:`Firmware Upgrades`,children:J&&(0,I.jsxs)(qe,{"aria-label":`purge points display`,children:[`✦ `,O(w),` PP`]})}),(0,I.jsx)(_,{label:`firmware view`,onChange:Se,tabs:X.map(e=>({...e,adornment:ln[e.id]&&(0,I.jsx)(St,{"aria-label":ln[e.id]})})),value:Z}),(0,I.jsx)(se,{swipe:Q,renderPreview:e=>(0,I.jsxs)(I.Fragment,{children:[_n(e),(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:_n(Z)})]}),(0,I.jsx)(ie,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,I.jsx)(ut,{def:Ee?it.find(e=>e.id===Ee):null,onCancel:()=>Ae(null),onConfirm:()=>{x.enterChallenge(Ee),Ae(null)},state:g})]})})};export{J as KernelUpgrades,Zt as PERKS_TABS,Z as default};