import{$ as e,$n as t,$r as n,An as r,B as i,Br as a,Ci as o,Cr as s,Di as c,Ei as l,Fi as u,Fn as d,Fr as f,G as p,Gr as m,In as h,Ir as g,J as _,Jn as v,K as y,Ln as ee,M as b,Mn as te,Mr as ne,N as re,Nn as ie,Nr as ae,P as oe,Pn as se,Pr as ce,Q as le,R as ue,Ri as x,Rn as de,Si as S,Sr as fe,Tr as pe,V as C,Vn as me,X as he,Xn as w,Xr as T,Yi as ge,Yn as E,Yr as _e,Yt as D,Z as ve,Zi as ye,Zn as be,_r as xe,aa as Se,ai as O,an as Ce,bi as we,bn as Te,ci as Ee,cr as De,dn as Oe,dr as k,ei as ke,fn as Ae,fr as je,gr as Me,hn as Ne,hr as Pe,ia as A,ii as Fe,in as Ie,j as Le,jn as Re,jr as ze,li as j,ln as Be,lr as Ve,mn as He,na as M,oa as Ue,pn as We,q as Ge,qr as Ke,ri as qe,rr as Je,si as N,sr as Ye,ta as P,tr as Xe,ui as Ze,un as Qe,ur as F,vr as $e,w as et,wr as tt,xi as nt,xt as rt,yi as it,yr as at,zn as ot,zr as st}from"./index-Bt8zHFuY.js";import{t as I}from"./Switch-CUn7AKcF.js";import{t as ct}from"./FactoryTab-C4JPvL4z.js";var L=Ze(),lt=({game:e})=>{if(!ne(e.state))return null;let t=!!e.buyMaxMode;return(0,L.jsx)(I,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},R=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,ut=M(O)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&P`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,dt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ft=({game:e})=>(0,L.jsx)(R,{role:`group`,"aria-label":`buy mode`,children:dt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,L.jsx)(ut,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),pt=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,mt=M(O)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&P`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ht=({value:e,onChange:t})=>(0,L.jsx)(pt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(S).map(n=>{let r=D[n],i=e===n;return(0,L.jsx)(mt,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),gt=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,_t=M(O)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&P`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,z=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],vt=({value:e,onChange:t})=>(0,L.jsx)(gt,{role:`group`,"aria-label":`sprint reward choice`,children:z.map(n=>{let r=e===n.id;return(0,L.jsx)(_t,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),yt=Ue(Se(),1),bt=M.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,xt=M.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,St=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,B=M(ue)`
  gap: 0.4rem;
`,V=M.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,H=M.div`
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
`,Ct=M.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,wt=({tier:e})=>(0,L.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,L.jsx)(j,{children:e.name}),(0,L.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=M.div`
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
`,Et=M.div`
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
`,Dt=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Ot=M.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,kt=M.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,At=M.div`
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
`,jt=M.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Mt=M.span`
  display: flex;
  gap: 4px;
`,Nt=M.button`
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
`,Pt=M.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ft=M.div`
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
`,U=M.span`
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
`,It=M.span`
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
`,Lt=M.div`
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
`,Rt=M.span`
  font-weight: 600;
  min-width: 0;
`,W=M.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,zt=M.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Bt=M.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Vt=M.button`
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
`,Ht=M.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Ut=M.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Wt=M.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Gt=M(O)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Kt=M.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,qt=(e,t)=>Math.min(100,Math.round(e/t*100)),Jt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=A();return(0,L.jsxs)(Ut,{children:[(0,L.jsx)(Kt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,L.jsxs)(L.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,L.jsx)(j,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=A();return(0,L.jsxs)(Kt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,L.jsxs)(Gt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:qt(r,n),$progressColor:t,children:[(0,L.jsx)(N,{children:s}),(0,L.jsx)(Ee,{children:c}),(0,L.jsx)(j,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Yt=M(I)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,q=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,L.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,L.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,L.jsxs)(Rt,{children:[s&&l&&!i&&(0,L.jsx)(j,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,L.jsx)(zt,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,L.jsx)(W,{children:i})),o]}),s&&p&&(0,L.jsx)(U,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,L.jsx)(It,{$narrow:t,children:y}),s&&l&&(0,L.jsx)(Yt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,L.jsx)(Lt,{$narrow:t,children:y})]})},Xt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Zt=M.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Qt=M.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,$t=M(O)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function J({game:e}){let{state:t,actions:n}=e,r=A(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,L.jsx)(K,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${T(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),s=e=>`${T(e*100)}%/s`,c=t.hyperscalerCount??0,l=E(t,`hyperscalerEfficiency`),d=g(t,`hyperscalerEfficiency`),f=o,p=e=>f+e*x,m=v(`hyperscalerEfficiency`,l),h=E(t,`eonAmplifier`),_=g(t,`eonAmplifier`),y=v(`eonAmplifier`,h),ee=!!t.eonsUpgrades?.autoHyperscalerUnlocked,b=t.eonsUpgrades?.autoHyperscalerEnabled??!0,te=Xe(c);return(0,L.jsxs)(B,{"aria-label":`kernels category`,children:[(0,L.jsx)(V,{children:`Kernel upgrades`}),(0,L.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,s(p(l)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${c} owned · +${s(p(l))} each`,children:a({ariaLabel:`Buy hyperscaler for ${T(te)} Kernels`,cost:te,disabled:!We(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,L.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,s(x),`Flops per second`],[`Level`,`${l} / ${u.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:d?`Level ${l} (max)`:`+${s(p(l))} → +${s(p(l+1))} each`,children:d?(0,L.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${T(m)} Kernels`,cost:m,disabled:!Oe(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,L.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${h} / ${u.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:_?`${T(w(t))} Kernels per Reboot (max)`:`${T(w(t))} → ${T(w({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:h+1}}))} Kernels per Reboot`,children:_?(0,L.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${T(y)} Kernels`,cost:y,disabled:!Oe(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,L.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:ee?null:`Buys hyperscalers for you`,children:ee?(0,L.jsx)(Yt,{$on:b,"aria-label":`Auto Hyperscaler`,"aria-pressed":b,onClick:()=>n.setAutoHyperscalerEnabled(!b),title:`${b?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!Be(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var en=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,tn=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,nn=e=>String(Number(e.toFixed(2))),rn=e=>`${Number((e/3600).toFixed(1))}h`,an=e=>{let t=k(e+1);if(t>1)return`${T(k(e))} → ${T(t)} PP per extra digit`;let[n,r]=[F(e),F(e+1)];return`1 PP per ${T(n)} → ${T(r)} extra digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=C(e??n,{title:n});return(0,L.jsxs)(H,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,L.jsxs)(Bt,{children:[(0,L.jsx)(Rt,{children:(0,L.jsxs)(Vt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,L.jsx)(W,{children:t}),n]})}),r&&(0,L.jsx)(Wt,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,L.jsxs)(on,{"aria-label":`${n} description`,children:[r&&(0,L.jsx)(X,{children:r}),(0,L.jsx)(et,{...i})]}):(0,L.jsx)(Ht,{"aria-label":`${n} description`,children:(0,L.jsx)(et,{...i})}))]})},on=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,X=M.p`
  font-weight: 600;
  margin: 0;
`,sn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:o,ref:u,onTabChange:g,tabletSinglePage:v=!1,fullScreens:ue=!1})=>{let{state:x,actions:S}=o,C=A(),{purge:w}=x,E=w.points??0,D=w.count??0,Se=x.era?.count??0,Ee=D===0,Oe=a(x),[k,Be]=(0,yt.useState)(`automation`),[M,Ue]=(0,yt.useState)(null),We=m(x),N=x.prestigeDoublePpLevel??0,P=Ve(N),Xe=!Ee&&E>=P,Ze=!x.prestigeSpeedBonusUnlocked&&E>=1,F=je(D,!0),et=!x.playtimeBonusUnlocked&&E>=100,I=$e(x),R=at(I),ut=rn(Je(x)),dt=rn(Je({...x,sleepModeCapLevel:I+1})),pt=rn(ge),mt=!x.cacheWarmUnlocked&&E>=20,gt=me(x),_t=Me(x),z=Pe(x),H=w.dividend?.level??0,U=n(w.dividend),It=U===null?H:H+1,{amount:Lt,interval:W}=ke(w.dividend,Math.max(1,H)),zt=e=>Math.round(e*100/10),Bt=We?`Paused in Challenge`:W>0?`+${T(Lt)} PP every ${W<60?`${T(W)}s`:Te(W)}`:`Complete a timed Purge`,Vt=De({...x,playtimeBonusUnlocked:!0}),Ht=c.some(e=>!!x.intro?.[e.autoFlagField]),Ut=x.computeAutoChargeEnabled??!0,Wt=x.intro?.computeAutoBoostEnabled??!0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},qt=Gt(sn,e=>e.owned(x)),Yt=Gt(ye,e=>(x.autobuyers?.[e.id]??null)!==null||!!x.tierTickspeedAutobuyer?.[e.id]),J=D>=1||Se>=1,on=ne(x),X=[...Xt.filter(e=>e.id===`automation`?J||Ht:J||on)],Z=X.some(e=>e.id===k)?k:X[0]?.id;(0,yt.useEffect)(()=>(g?.(Z),()=>g?.(null)),[g,Z]);let Q=b(X,Z,Be,{inner:!0,dark:C.mode===`dark`});(0,yt.useImperativeHandle)(u,()=>({cycleTab(){X.length<2||Be(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let cn={automation:ve(x)&&`automation perk available`,prestige:le(x)&&`prestige perk available`},ln=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,L.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Oe||E<t,icon:`⏫`,label:r??`${T(t)} PP`,onClick:i,points:E,progressLabel:a,title:o}),un=e=>ae(x,e.id)?(0,L.jsxs)(O,{"aria-label":`Start challenge ${Ie(e)} to unlock ${e.target} speed upgrades${We?` (disabled: another challenge is active)`:``}`,disabled:!!We,onClick:()=>Ue(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,L.jsxs)(O,{"aria-label":`Challenge ${e.id} ${Ce(e).toLowerCase()}`,disabled:!0,title:Ce(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),$=(e,t)=>{let n=Ke(e,t);return n&&!_e(x,n.id)?n:null},dn=ye.every(e=>{let t=x.autobuyerIntervalLevels?.[e.id]??0,n=x.tierTickspeedIntervalLevels?.[e.id]??0;return(x.autobuyers[e.id]??null)!==null&&!!x.tierTickspeedAutobuyer?.[e.id]&&t>=d(e.id)&&n>=s()&&!$(`tierTickspeed`,e.id)&&!$(`tierAutobuyer`,e.id)}),fn=()=>{let e=r(x),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:we,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:it,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,L.jsx)(L.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,L.jsxs)(Zt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,L.jsx)($t,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>S.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,L.jsx)(Qt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,L.jsx)($t,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>S.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,L.jsxs)(St,{"aria-label":`automation firmware page`,children:[J&&(0,L.jsxs)(B,{"aria-label":`global automation category`,children:[(0,L.jsx)(V,{children:`Global Automation`}),(0,L.jsx)(Ct,{children:qt.map(e=>{let n=e.owned(x),r=e.enabled(x),i=ze(x,e.key),a=x.automationIntervalLevels?.[e.key]??0,o=a>=ee(e.key),s=ot(e.key,a),c=Ke(`global`,e.key),l=c&&!_e(x,c.id)?c:null;return(0,L.jsx)(q,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:r,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,L.jsx)(Jt,{current:D,milestone:t(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>S[e.setEnabled](!r),owned:n,ownedAction:i?l?un(l):ln({maxed:o,cost:s,ariaLabel:`Upgrade ${e.name} speed to level ${a+1} for ${T(s)} Purge Points — interval ×0.9`,onClick:()=>S.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(r),subText:i&&!o?tn(de(x,e.key)*1e3):null,title:i&&o?`${e.name}: every ${en(de(x,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),x.autoPurge!=null&&fn()]}),J&&(0,L.jsxs)(B,{"aria-label":`tier autobuyers category`,children:[(0,L.jsx)(V,{children:`Tier Autobuyers`}),dn?(0,L.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:ye.map((e,t)=>{let n=x.autobuyersEnabled?.[e.id]??!0,r=x.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,L.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,L.jsx)(jt,{$color:C.tierAccents[t%C.tierAccents.length],children:(0,L.jsx)(wt,{tier:e})}),(0,L.jsxs)(Mt,{children:[(0,L.jsx)(j,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,L.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,L.jsx)(j,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,L.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>S.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,L.jsxs)(Dt,{children:[(0,L.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,L.jsx)(`span`,{children:`Tier`}),(0,L.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,L.jsx)(`span`,{children:`🤖 Buy`})]}),Yt.map((e,t)=>{let n=(x.autobuyers[e.id]??null)!==null,r=x.autobuyersEnabled?.[e.id]??!0,i=h(e.id),a=x.autobuyerIntervalLevels?.[e.id]??0,o=a>=d(e.id),c=a>=te(e.id),l=n?Re(x,e.id):1,u=se(a,e.id),f=x.tierTickspeedAutobuyer?.[e.id]??!1,p=x.tierTickspeedAutobuyerEnabled?.[e.id]??!0,m=x.tierTickspeedIntervalLevels?.[e.id]??0,g=m>=s(),_=pe(m,e.id),v=$(`tierTickspeed`,e.id),y=$(`tierAutobuyer`,e.id);return(0,L.jsxs)(Et,{$accent:C.tierAccents[t%C.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,L.jsx)(wt,{tier:e}),(0,L.jsx)(q,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:p,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Jt,{current:D,milestone:fe(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!p),owned:f,ownedAction:v?un(v):ln({maxed:g,cost:_,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${m+1} for ${T(_)} Purge Points — interval ×0.9`,onClick:()=>S.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:f&&!g?tn(tt(x,e.id)*1e3):null,title:f&&g?`${e.name} tickspeed autobuyer: every ${en(tt(x,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,L.jsx)(q,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Jt,{current:D,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>S.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:y?un(y):ln({maxed:o,cost:u,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${T(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${T(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>S.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?l>1?`×${l}`:tn(ie(x,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${en(ie(x,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Ht&&(0,L.jsxs)(B,{"aria-label":`power automation category`,children:[(0,L.jsx)(V,{children:`Power Automation`}),(0,L.jsxs)(Ct,{children:[Ht&&(0,L.jsx)(q,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>S.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,L.jsx)(q,{ariaLabel:`auto boost row`,enabled:Wt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>S.setComputeAutoBoostEnabled(!Wt),owned:!0,statusTitle:Wt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,L.jsxs)(Tt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,L.jsx)(Ft,{children:(0,L.jsx)(Rt,{children:`Preset for spent Sprint rewards`})}),(0,L.jsx)(ht,{onChange:S.setComputeAutoBoostType,value:x.intro.computeAutoBoostType??`standard`})]})]})]}),x.computeFlops?.pageUnlocked&&(0,L.jsxs)(B,{"aria-label":`compute autobuyers category`,children:[(0,L.jsx)(V,{children:`Compute Autobuyers`}),(0,L.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:l.map(e=>{let t=(x.computeFlopsAutobuyers?.[e.id]??null)!==null,n=x.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=be(e.id);return(0,L.jsxs)(At,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,L.jsx)(jt,{$dimmed:!t,children:(0,L.jsx)(wt,{tier:e})}),t?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(j,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,L.jsx)(Nt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>S.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,L.jsx)(Pt,{children:(0,L.jsx)(Jt,{current:Se,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,L.jsxs)(St,{"aria-label":`prestige firmware page`,children:[J&&(0,L.jsxs)(B,{"aria-label":`purge points category`,children:[(0,L.jsx)(V,{children:`Purge Points`}),[[x.prestigeSpeedBonusUnlocked?null:1,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:x.prestigeSpeedBonusUnlocked?`Production ×${nn(F)}`:`Production ×1 → ×${nn(F)}`,children:x.prestigeSpeedBonusUnlocked?(0,L.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,L.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!Ze,icon:`🔓`,label:`${T(1)} PP`,onClick:S.buyPrestigeSpeedBonus,points:E,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[R,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${pt} away`],[`Cap`,rn(86400)]],note:`Offline progress runs at 50% speed after 10 min.`},icon:`😴`,name:`Sleep mode`,value:R===null?`Time away: up to ${ut}`:`Time away: up to ${ut} → ${dt}`,children:R===null?(0,L.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,L.jsx)(K,{ariaLabel:`Buy Sleep mode level ${I+1} for ${T(R)} Purge Points — +${pt} of time away`,color:`#a78bfa`,cost:R,disabled:E<R,icon:`⏫`,label:`${T(R)} PP`,onClick:S.buySleepModeCapUpgrade,points:E,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[P,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Applies to extra digits past 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:an(N),children:(0,L.jsx)(K,{ariaLabel:`Buy Compression level ${N+1} for ${T(P)} Purge Points — ${N<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:P,disabled:!Xe,icon:`⏫`,label:`${T(P)} PP`,onClick:S.buyPrestigeDoublePp,points:E,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,xe,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,Ye,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=Fe(x,e),o=qe(x,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,L.jsx)(G,{icon:n,name:t,title:`${t} at its maximum`}):(0,L.jsx)(K,{ariaLabel:`Buy ${t} level ${a+1} for ${T(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Ae(x,e),icon:`⏫`,label:`${T(o)} PP`,onClick:()=>S.buyFactoryTuning(e),points:E,progressLabel:`${t} PP progress`})},e)]}),[z,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:_t?`${_t} completed at start`:`Skip the first Scale Up`,children:z===null?(0,L.jsx)(G,{icon:`⏩`,name:`Scale Up Head Start`}):(0,L.jsx)(K,{ariaLabel:`Buy Scale Up Head Start level ${_t+1} for ${T(z)} Purge Points`,color:C.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:z,disabled:!Ne(x),icon:`⏩`,label:`${T(z)} PP`,onClick:S.buyScaleUpHeadStart,points:E,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,H>0&&(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays a share of your best Purge PP rate. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${zt(Math.max(1,H))}% · ${Bt}`,children:U===null?(0,L.jsx)(G,{icon:`📈`,name:`Purge Dividend`}):(0,L.jsx)(K,{ariaLabel:`Buy Purge Dividend ${zt(It)}% for ${T(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!He(x),icon:`🔓`,label:`${T(U)} PP`,onClick:S.buyPurgeDividend,points:E,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[x.autobuyerJumpStartUnlocked?null:20,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:x.autobuyerJumpStartUnlocked?(0,L.jsx)(G,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,L.jsx)(K,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:C.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!Qe(x),icon:`🔓`,label:`20 PP`,onClick:S.buyAutobuyerJumpStart,points:E,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[x.cacheWarmUnlocked?null:20,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,gt.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:x.cacheWarmUnlocked?`Runs start with ${gt.symbol} level 1 done`:`Start runs with ${gt.symbol} level 1 done`,children:x.cacheWarmUnlocked?(0,L.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,L.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!mt,icon:`🔓`,label:`${T(20)} PP`,onClick:S.buyCacheWarm,points:E,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[x.playtimeBonusUnlocked?null:100,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:x.playtimeBonusUnlocked?`Production ×${nn(Vt)}`:`+1% production per hour played`,children:x.playtimeBonusUnlocked?(0,L.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,L.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!et,icon:`🔓`,label:`${T(100)} PP`,onClick:S.buyPlaytimeBonus,points:E,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(x.autoPurge!=null||st(x))&&(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:st(x)?null:`Keep producing past 1 Googol Bytes`,children:st(x)?(0,L.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,L.jsx)(Kt,{$color:C.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,L.jsxs)(B,{"aria-label":`purchasing category`,children:[(0,L.jsx)(V,{children:`Purchasing`}),(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,L.jsx)(ft,{game:o})}),(on||J)&&(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:ne(x)?null:`Locked: earn the Click fast, buy max achievement`,children:ne(x)?(0,L.jsx)(lt,{game:o}):null})]}),ce(x)&&f(x)&&(0,L.jsxs)(B,{"aria-label":`sprint rewards category`,children:[(0,L.jsx)(V,{children:`Sprints`}),(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:{stats:[[`Ask`,`Choose each time`],[`Store`,`Keep the booster`],[`Spend`,`Apply your Auto Boost preset`]],note:`For Daily and Weekly rewards. A full tier always spends the booster.`},icon:`🎁`,name:`Rewards`,children:(0,L.jsx)(vt,{onChange:S.setTrialRewardChoice,value:rt(x)})})]})]}),hn=Z!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=ue?he(x):null,vn=(t,n=!1)=>{let r=X.find(e=>e.id===t);if(!r)return null;let i=e=>{let n=Le(X,t,e);return n&&{...n,title:n.label}},a=X.findIndex(e=>e.id===t),o={currentAttention:_n[t],previousAttention:e(_n,X.slice(0,a).map(e=>e.id)),nextAttention:e(_n,X.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:Q.navigateAdjacent,focusSource:!n&&Q.keyboardLanding?.id===t?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,L.jsx)(y.Provider,{value:o,children:(0,L.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,L.jsx)(p,{title:r.label,icon:r.icon,children:J&&(0,L.jsxs)(Ge,{"aria-label":`purge points display`,children:[`✦ `,T(E),` PP`]})}),gn(t),n&&(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,L.jsx)(i,{enabled:v&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,L.jsxs)(bt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[ue?(0,L.jsx)(oe,{swipe:Q,renderPreview:e=>vn(e,!0),children:vn(Z)}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(p,{title:`Firmware Upgrades`,children:J&&(0,L.jsxs)(Ge,{"aria-label":`purge points display`,children:[`✦ `,T(E),` PP`]})}),(0,L.jsx)(_,{label:`firmware view`,onChange:Be,tabs:X.map(e=>({...e,adornment:cn[e.id]&&(0,L.jsx)(xt,{"aria-label":cn[e.id]})})),value:Z}),(0,L.jsx)(oe,{swipe:Q,renderPreview:e=>(0,L.jsxs)(L.Fragment,{children:[gn(e),(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Z)})]}),(0,L.jsx)(re,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,L.jsx)(ct,{def:M?nt.find(e=>e.id===M):null,onCancel:()=>Ue(null),onConfirm:()=>{S.enterChallenge(M),Ue(null)},state:x})]})})};export{J as KernelUpgrades,Xt as PERKS_TABS,Z as default};