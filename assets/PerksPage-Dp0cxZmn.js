import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$r as n,An as r,Ar as i,B as a,Bn as o,Cr as s,Ei as c,Fn as l,Fr as u,G as d,In as f,J as p,Ji as m,Jn as h,Jr as g,K as _,Kr as v,Li as y,Ln as b,M as ee,Mn as te,Mr as ne,N as re,Nn as ie,Nr as ae,P as oe,Pi as se,Pn as ce,Pr as le,Q as ue,Qn as de,Qr as fe,R as x,Rn as pe,Rr as me,Si as S,Sr as he,Ti as ge,V as C,Wr as _e,X as ve,Xi as ye,Xn as be,Yn as w,Yr as T,Yt as E,Z as xe,_r as Se,bi as Ce,ci as D,cn as O,cr as we,dn as Te,dr as Ee,ea as k,er as De,fn as Oe,gr as ke,hr as Ae,ia as je,ii as A,in as Me,j as Ne,jn as Pe,jr as Fe,kn as Ie,li as Le,ln as Re,lr as j,mn as ze,mr as Be,ni as Ve,nr as He,oi as Ue,or as We,pn as Ge,q as Ke,qn as M,ra as qe,ri as Je,rn as Ye,si as N,sr as Xe,ta as P,un as Ze,ur as Qe,vi as $e,vr as et,w as tt,wr as nt,xi as rt,xr as it,xt as at,yi as ot,yn as st,zr as ct}from"./index-iboS72BH.js";import{t as F}from"./Switch-DUrKymZI.js";import{t as lt}from"./FactoryTab-Css4vAN0.js";var I=Le(),ut=({game:e})=>{if(!Fe(e.state))return null;let t=!!e.buyMaxMode;return(0,I.jsx)(F,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},L=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,dt=P(A)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ft=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],pt=({game:e})=>(0,I.jsx)(L,{role:`group`,"aria-label":`buy mode`,children:ft.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,I.jsx)(dt,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),mt=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,ht=P(A)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,gt=({value:e,onChange:t})=>(0,I.jsx)(mt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(rt).map(n=>{let r=E[n],i=e===n;return(0,I.jsx)(ht,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),_t=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,vt=P(A)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,R=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],yt=({value:e,onChange:t})=>(0,I.jsx)(_t,{role:`group`,"aria-label":`sprint reward choice`,children:R.map(n=>{let r=e===n.id;return(0,I.jsx)(vt,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),z=e(je(),1),bt=P.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,xt=P.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,St=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,B=P(x)`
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
`,Ct=P.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,wt=({tier:e})=>(0,I.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,I.jsx)(D,{children:e.name}),(0,I.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=P.div`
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
`,Et=P.div`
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
`,Dt=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Ot=P.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,kt=P.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,At=P.div`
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
`,jt=P.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Mt=P.span`
  display: flex;
  gap: 4px;
`,Nt=P.button`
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
`,Pt=P.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ft=P.div`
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
`,It=P.span`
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
`,Lt=P.div`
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
`,Rt=P.span`
  font-weight: 600;
  min-width: 0;
`,W=P.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,zt=P.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Bt=P.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Vt=P.button`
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
`,Ht=P.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Ut=P.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,G=P.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Wt=P(A)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Gt=P.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Kt=(e,t)=>Math.min(100,Math.round(e/t*100)),qt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=qe();return(0,I.jsxs)(Ut,{children:[(0,I.jsx)(Gt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,I.jsxs)(I.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,I.jsx)(D,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=qe();return(0,I.jsxs)(Gt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,I.jsxs)(Wt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Kt(r,n),$progressColor:t,children:[(0,I.jsx)(Ue,{children:s}),(0,I.jsx)(N,{children:c}),(0,I.jsx)(D,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Jt=P(F)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,I.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,I.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,I.jsxs)(Rt,{children:[s&&l&&!i&&(0,I.jsx)(D,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,I.jsx)(zt,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,I.jsx)(W,{children:i})),o]}),s&&p&&(0,I.jsx)(U,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,I.jsx)(It,{$narrow:t,children:y}),s&&l&&(0,I.jsx)(Jt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,I.jsx)(Lt,{$narrow:t,children:y})]})},Yt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Xt=P.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Zt=P.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Qt=P(A)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Y({game:e}){let{state:t,actions:n}=e,r=qe(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,I.jsx)(q,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${T(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),o=e=>`${T(e*100)}%/s`,s=t.hyperscalerCount??0,c=h(t,`hyperscalerEfficiency`),l=u(t,`hyperscalerEfficiency`),d=S,f=e=>d+e*y,p=M(`hyperscalerEfficiency`,c),m=h(t,`eonAmplifier`),g=u(t,`eonAmplifier`),_=M(`eonAmplifier`,m),v=!!t.eonsUpgrades?.autoHyperscalerUnlocked,b=t.eonsUpgrades?.autoHyperscalerEnabled??!0,ee=De(s);return(0,I.jsxs)(B,{"aria-label":`kernels category`,children:[(0,I.jsx)(V,{children:`Kernel upgrades`}),(0,I.jsx)(X,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,o(f(c)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${s} owned · +${o(f(c))} each`,children:a({ariaLabel:`Buy hyperscaler for ${T(ee)} Kernels`,cost:ee,disabled:!Oe(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,I.jsx)(X,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,o(y),`Flops per second`],[`Level`,`${c} / ${se.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:l?`Level ${c} (max)`:`+${o(f(c))} → +${o(f(c+1))} each`,children:l?(0,I.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${T(p)} Kernels`,cost:p,disabled:!Ze(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,I.jsx)(X,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${m} / ${se.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:g?`${T(w(t))} Kernels per Reboot (max)`:`${T(w(t))} → ${T(w({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:m+1}}))} Kernels per Reboot`,children:g?(0,I.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${T(_)} Kernels`,cost:_,disabled:!Ze(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,I.jsx)(X,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:v?null:`Buys hyperscalers for you`,children:v?(0,I.jsx)(Jt,{$on:b,"aria-label":`Auto Hyperscaler`,"aria-pressed":b,onClick:()=>n.setAutoHyperscalerEnabled(!b),title:`${b?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!O(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var $t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),nn=e=>`${Number((e/3600).toFixed(1))}h`,rn=e=>{let t=Qe(e+1);if(t>1)return`${T(Qe(e))} → ${T(t)} PP per extra digit`;let[n,r]=[j(e),j(e+1)];return`1 PP per ${T(n)} → ${T(r)} extra digit${r===1?``:`s`}`},X=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=C(e??n,{title:n});return(0,I.jsxs)(H,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,I.jsxs)(Bt,{children:[(0,I.jsx)(Rt,{children:(0,I.jsxs)(Vt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,I.jsx)(W,{children:t}),n]})}),r&&(0,I.jsx)(G,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,I.jsxs)(an,{"aria-label":`${n} description`,children:[r&&(0,I.jsx)(Z,{children:r}),(0,I.jsx)(tt,{...i})]}):(0,I.jsx)(Ht,{"aria-label":`${n} description`,children:(0,I.jsx)(tt,{...i})}))]})},an=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,Z=P.p`
  font-weight: 600;
  margin: 0;
`,on=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Q=({game:e,ref:u,onTabChange:h,tabletSinglePage:y=!1,fullScreens:se=!1})=>{let{state:x,actions:S}=e,C=qe(),{purge:w}=x,E=w.points??0,O=w.count??0,k=x.era?.count??0,De=O===0,Oe=ct(x),[je,Le]=(0,z.useState)(`automation`),[j,Ue]=(0,z.useState)(null),M=_e(x),N=x.prestigeDoublePpLevel??0,P=we(N),Ze=!De&&E>=P,Qe=!x.prestigeSpeedBonusUnlocked&&E>=1,tt=Ee(O,!0),rt=!x.playtimeBonusUnlocked&&E>=100,F=Se(x),L=et(F),dt=nn(He(x)),ft=nn(He({...x,sleepModeCapLevel:F+1})),mt=nn(m),ht=!x.cacheWarmUnlocked&&E>=20,_t=o(x),vt=Ae(x),R=Be(x),H=w.dividend?.level??0,U=fe(w.dividend),It=U===null?H:H+1,{amount:Lt,interval:W}=n(w.dividend,Math.max(1,H)),zt=e=>Math.round(e*100/10),Bt=M?`Paused in Challenge`:W>0?`+${T(Lt)} PP every ${W<60?`${T(W)}s`:st(W)}`:`Complete a timed Purge`,Vt=Xe({...x,playtimeBonusUnlocked:!0}),Ht=c.some(e=>!!x.intro?.[e.autoFlagField]),Ut=x.computeAutoChargeEnabled??!0,G=x.intro?.computeAutoBoostEnabled??!0,Wt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Kt=Wt(on,e=>e.owned(x)),Jt=Wt(ye,e=>(x.autobuyers?.[e.id]??null)!==null||!!x.tierTickspeedAutobuyer?.[e.id]),Y=O>=1||k>=1,an=Fe(x),Z=[...Yt.filter(e=>e.id===`automation`?Y||Ht:Y||an)],Q=Z.some(e=>e.id===je)?je:Z[0]?.id;(0,z.useEffect)(()=>(h?.(Q),()=>h?.(null)),[h,Q]);let $=ee(Z,Q,Le,{inner:!0,dark:C.mode===`dark`});(0,z.useImperativeHandle)(u,()=>({cycleTab(){Z.length<2||Le(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let sn={automation:xe(x)&&`automation perk available`,prestige:ue(x)&&`prestige perk available`},cn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,I.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Oe||E<t,icon:`⏫`,label:r??`${T(t)} PP`,onClick:i,points:E,progressLabel:a,title:o}),ln=e=>ne(x,e.id)?(0,I.jsxs)(A,{"aria-label":`Start challenge ${Ye(e)} to unlock ${e.target} speed upgrades${M?` (disabled: another challenge is active)`:``}`,disabled:!!M,onClick:()=>Ue(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,I.jsxs)(A,{"aria-label":`Challenge ${e.id} ${Me(e).toLowerCase()}`,disabled:!0,title:Me(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),un=(e,t)=>{let n=v(e,t);return n&&!g(x,n.id)?n:null},dn=ye.every(e=>{let t=x.autobuyerIntervalLevels?.[e.id]??0,n=x.tierTickspeedIntervalLevels?.[e.id]??0;return(x.autobuyers[e.id]??null)!==null&&!!x.tierTickspeedAutobuyer?.[e.id]&&t>=ce(e.id)&&n>=he()&&!un(`tierTickspeed`,e.id)&&!un(`tierAutobuyer`,e.id)}),fn=()=>{let e=Ie(x),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:ot,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:$e,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,I.jsx)(I.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,I.jsxs)(Xt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,I.jsx)(Qt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>S.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,I.jsx)(Zt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,I.jsx)(Qt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>S.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,I.jsxs)(St,{"aria-label":`automation firmware page`,children:[Y&&(0,I.jsxs)(B,{"aria-label":`global automation category`,children:[(0,I.jsx)(V,{children:`Global Automation`}),(0,I.jsx)(Ct,{children:Kt.map(e=>{let t=e.owned(x),n=e.enabled(x),r=i(x,e.key),a=x.automationIntervalLevels?.[e.key]??0,o=a>=f(e.key),s=pe(e.key,a),c=v(`global`,e.key),l=c&&!g(x,c.id)?c:null;return(0,I.jsx)(J,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,I.jsx)(qt,{current:O,milestone:de(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>S[e.setEnabled](!n),owned:t,ownedAction:r?l?ln(l):cn({maxed:o,cost:s,ariaLabel:`Upgrade ${e.name} speed to level ${a+1} for ${T(s)} Purge Points — interval ×0.9`,onClick:()=>S.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!o?en(b(x,e.key)*1e3):null,title:r&&o?`${e.name}: every ${$t(b(x,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),x.autoPurge!=null&&fn()]}),Y&&(0,I.jsxs)(B,{"aria-label":`tier autobuyers category`,children:[(0,I.jsx)(V,{children:`Tier Autobuyers`}),dn?(0,I.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:ye.map((e,t)=>{let n=x.autobuyersEnabled?.[e.id]??!0,r=x.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,I.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,I.jsx)(jt,{$color:C.tierAccents[t%C.tierAccents.length],children:(0,I.jsx)(wt,{tier:e})}),(0,I.jsxs)(Mt,{children:[(0,I.jsx)(D,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,I.jsx)(D,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,I.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>S.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,I.jsxs)(Dt,{children:[(0,I.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,I.jsx)(`span`,{children:`Tier`}),(0,I.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,I.jsx)(`span`,{children:`🤖 Buy`})]}),Jt.map((e,t)=>{let n=(x.autobuyers[e.id]??null)!==null,i=x.autobuyersEnabled?.[e.id]??!0,a=l(e.id),o=x.autobuyerIntervalLevels?.[e.id]??0,c=o>=ce(e.id),u=o>=Pe(e.id),d=n?r(x,e.id):1,f=ie(o,e.id),p=x.tierTickspeedAutobuyer?.[e.id]??!1,m=x.tierTickspeedAutobuyerEnabled?.[e.id]??!0,h=x.tierTickspeedIntervalLevels?.[e.id]??0,g=h>=he(),_=nt(h,e.id),v=un(`tierTickspeed`,e.id),y=un(`tierAutobuyer`,e.id);return(0,I.jsxs)(Et,{$accent:C.tierAccents[t%C.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,I.jsx)(wt,{tier:e}),(0,I.jsx)(J,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:m,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(qt,{current:O,milestone:it(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!m),owned:p,ownedAction:v?ln(v):cn({maxed:g,cost:_,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${h+1} for ${T(_)} Purge Points — interval ×0.9`,onClick:()=>S.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:p&&!g?en(s(x,e.id)*1e3):null,title:p&&g?`${e.name} tickspeed autobuyer: every ${$t(s(x,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,I.jsx)(J,{ariaLabel:`${e.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(qt,{current:O,milestone:a,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>S.setAutobuyerEnabled(e.id,!i),owned:n,ownedAction:y?ln(y):cn({maxed:c,cost:f,ariaLabel:u?`Upgrade ${e.name}'s autobuyer to level ${o+1} for ${T(f)} Purge Points — doubles levels bought per attempt to up to ${d*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${o+1} for ${T(f)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>S.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:u?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!c?d>1?`×${d}`:en(te(x,e.id)*1e3):null,title:n&&c?`${e.name} autobuyer: every ${$t(te(x,e.id)*1e3)} · ${d}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Ht&&(0,I.jsxs)(B,{"aria-label":`power automation category`,children:[(0,I.jsx)(V,{children:`Power Automation`}),(0,I.jsxs)(Ct,{children:[Ht&&(0,I.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>S.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,I.jsx)(J,{ariaLabel:`auto boost row`,enabled:G,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>S.setComputeAutoBoostEnabled(!G),owned:!0,statusTitle:G?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,I.jsxs)(Tt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,I.jsx)(Ft,{children:(0,I.jsx)(Rt,{children:`Preset for spent Sprint rewards`})}),(0,I.jsx)(gt,{onChange:S.setComputeAutoBoostType,value:x.intro.computeAutoBoostType??`standard`})]})]})]}),x.computeFlops?.pageUnlocked&&(0,I.jsxs)(B,{"aria-label":`compute autobuyers category`,children:[(0,I.jsx)(V,{children:`Compute Autobuyers`}),(0,I.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:ge.map(e=>{let t=(x.computeFlopsAutobuyers?.[e.id]??null)!==null,n=x.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=be(e.id);return(0,I.jsxs)(At,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,I.jsx)(jt,{$dimmed:!t,children:(0,I.jsx)(wt,{tier:e})}),t?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(D,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,I.jsx)(Nt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>S.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,I.jsx)(Pt,{children:(0,I.jsx)(qt,{current:k,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,I.jsxs)(St,{"aria-label":`prestige firmware page`,children:[Y&&(0,I.jsxs)(B,{"aria-label":`purge points category`,children:[(0,I.jsx)(V,{children:`Purge Points`}),[[x.prestigeSpeedBonusUnlocked?null:1,(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:x.prestigeSpeedBonusUnlocked?`Production ×${tn(tt)}`:`Production ×1 → ×${tn(tt)}`,children:x.prestigeSpeedBonusUnlocked?(0,I.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,I.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!Qe,icon:`🔓`,label:`${T(1)} PP`,onClick:S.buyPrestigeSpeedBonus,points:E,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[L,(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${mt} away`],[`Cap`,nn(86400)]],note:`Offline progress runs at 50% speed after 10 min.`},icon:`😴`,name:`Sleep mode`,value:L===null?`Time away: up to ${dt}`:`Time away: up to ${dt} → ${ft}`,children:L===null?(0,I.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,I.jsx)(q,{ariaLabel:`Buy Sleep mode level ${F+1} for ${T(L)} Purge Points — +${mt} of time away`,color:`#a78bfa`,cost:L,disabled:E<L,icon:`⏫`,label:`${T(L)} PP`,onClick:S.buySleepModeCapUpgrade,points:E,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[P,(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Applies to extra digits past 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:rn(N),children:(0,I.jsx)(q,{ariaLabel:`Buy Compression level ${N+1} for ${T(P)} Purge Points — ${N<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:P,disabled:!Ze,icon:`⏫`,label:`${T(P)} PP`,onClick:S.buyPrestigeDoublePp,points:E,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,ke,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,We,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=Je(x,e),o=Ve(x,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,I.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,I.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${T(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Te(x,e),icon:`⏫`,label:`${T(o)} PP`,onClick:()=>S.buyFactoryTuning(e),points:E,progressLabel:`${t} PP progress`})},e)]}),[R,(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:vt?`${vt} completed at start`:`Skip the first Scale Up`,children:R===null?(0,I.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,I.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${vt+1} for ${T(R)} Purge Points`,color:C.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:R,disabled:!ze(x),icon:`⏩`,label:`${T(R)} PP`,onClick:S.buyScaleUpHeadStart,points:E,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,H>0&&(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays a share of your best Purge PP rate. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${zt(Math.max(1,H))}% · ${Bt}`,children:U===null?(0,I.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,I.jsx)(q,{ariaLabel:`Buy Purge Dividend ${zt(It)}% for ${T(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!Ge(x),icon:`🔓`,label:`${T(U)} PP`,onClick:S.buyPurgeDividend,points:E,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[x.autobuyerJumpStartUnlocked?null:20,(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:x.autobuyerJumpStartUnlocked?(0,I.jsx)(K,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,I.jsx)(q,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:C.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!Re(x),icon:`🔓`,label:`20 PP`,onClick:S.buyAutobuyerJumpStart,points:E,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[x.cacheWarmUnlocked?null:20,(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,_t.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:x.cacheWarmUnlocked?`Runs start with ${_t.symbol} level 1 done`:`Start runs with ${_t.symbol} level 1 done`,children:x.cacheWarmUnlocked?(0,I.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,I.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!ht,icon:`🔓`,label:`${T(20)} PP`,onClick:S.buyCacheWarm,points:E,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[x.playtimeBonusUnlocked?null:100,(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:x.playtimeBonusUnlocked?`Production ×${tn(Vt)}`:`+1% production per hour played`,children:x.playtimeBonusUnlocked?(0,I.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,I.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!rt,icon:`🔓`,label:`${T(100)} PP`,onClick:S.buyPlaytimeBonus,points:E,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(x.autoPurge!=null||me(x))&&(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:me(x)?null:`Keep producing past 1 Googol Bytes`,children:me(x)?(0,I.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,I.jsx)(Gt,{$color:C.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,I.jsxs)(B,{"aria-label":`purchasing category`,children:[(0,I.jsx)(V,{children:`Purchasing`}),(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,I.jsx)(pt,{game:e})}),(an||Y)&&(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:Fe(x)?null:`Locked: earn the Click fast, buy max achievement`,children:Fe(x)?(0,I.jsx)(ut,{game:e}):null})]}),ae(x)&&le(x)&&(0,I.jsxs)(B,{"aria-label":`sprint rewards category`,children:[(0,I.jsx)(V,{children:`Sprints`}),(0,I.jsx)(X,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:{stats:[[`Ask`,`Choose each time`],[`Store`,`Keep the booster`],[`Spend`,`Apply your Auto Boost preset`]],note:`For Daily and Weekly rewards. A full tier always spends the booster.`},icon:`🎁`,name:`Rewards`,children:(0,I.jsx)(yt,{onChange:S.setTrialRewardChoice,value:at(x)})})]})]}),hn=Q!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=se?ve(x):null,vn=(e,n=!1)=>{let r=Z.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=Ne(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:_n[e],previousAttention:t(_n,Z.slice(0,a).map(e=>e.id)),nextAttention:t(_n,Z.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:$.navigateAdjacent,focusSource:!n&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,I.jsx)(_.Provider,{value:o,children:(0,I.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,I.jsx)(d,{title:r.label,icon:r.icon,children:Y&&(0,I.jsxs)(Ke,{"aria-label":`purge points display`,children:[`✦ `,T(E),` PP`]})}),gn(e),n&&(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,I.jsx)(a,{enabled:y&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,I.jsxs)(bt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[se?(0,I.jsx)(oe,{swipe:$,renderPreview:e=>vn(e,!0),children:vn(Q)}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(d,{title:`Firmware Upgrades`,children:Y&&(0,I.jsxs)(Ke,{"aria-label":`purge points display`,children:[`✦ `,T(E),` PP`]})}),(0,I.jsx)(p,{label:`firmware view`,onChange:Le,tabs:Z.map(e=>({...e,adornment:sn[e.id]&&(0,I.jsx)(xt,{"aria-label":sn[e.id]})})),value:Q}),(0,I.jsx)(oe,{swipe:$,renderPreview:e=>(0,I.jsxs)(I.Fragment,{children:[gn(e),(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Q)})]}),(0,I.jsx)(re,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,I.jsx)(lt,{def:j?Ce.find(e=>e.id===j):null,onCancel:()=>Ue(null),onConfirm:()=>{S.enterChallenge(j),Ue(null)},state:x})]})})};export{Y as KernelUpgrades,Yt as PERKS_TABS,Q as default};