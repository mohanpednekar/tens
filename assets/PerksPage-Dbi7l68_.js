import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$n as n,A as r,Ai as i,B as a,Bn as o,Dr as s,Er as c,Fi as l,Fn as u,Gr as d,Hn as f,Hr as p,Ii as m,In as ee,Jn as h,K as g,Kr as _,L as v,Ln as y,Lr as b,Mi as x,Mn as te,Mr as ne,Nn as re,Oi as ie,Or as ae,Pn as oe,Q as se,Qr as ce,R as le,Rn as ue,Rr as S,Ur as C,W as w,Wi as T,Wr as E,Xn as de,Xr as fe,Z as pe,_i as me,_n as he,_r as ge,ai as _e,ar as ve,at as ye,br as be,cn as xe,cr as Se,dr as Ce,ei as we,en as Te,et as Ee,fa as De,fi as Oe,fr as ke,gi as Ae,gn as je,hn as Me,ia as Ne,ii as Pe,ir as Fe,it as Ie,ji as Le,jn as Re,jr as ze,ki as Be,kr as Ve,ln as He,ma as Ue,mi as D,mn as We,mr as Ge,nt as Ke,oa as qe,oi as Je,or as O,pa as Ye,pi as Xe,pr as Ze,q as Qe,qi as k,qr as A,rr as $e,rt as et,sr as tt,ti as j,ua as M,ur as nt,vi as N,vr as rt,xn as it,yi as at,yr as ot,z as st,zn as ct,zr as lt}from"./index-D53gNwAJ.js";import{t as P}from"./Switch-BobNyCQB.js";import{t as ut}from"./FactoryTab-ewViqsPT.js";var F=at(),dt=({game:e})=>{if(!s(e.state))return null;let t=!!e.buyMaxMode;return(0,F.jsx)(P,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},I=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,ft=M(D)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&De`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],mt=({game:e})=>(0,F.jsx)(I,{role:`group`,"aria-label":`buy mode`,children:pt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,F.jsx)(ft,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ht=M.div`
  display: grid;
  gap: clamp(0.2rem, 1.2vw, 0.4rem);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,gt=M(D)`
  min-width: 0;
  min-height: 2.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.3rem 0.15rem;
  font-size: clamp(0.8rem, 3.5vw, 0.9rem);
  line-height: 1.2;
  white-space: normal;
  overflow-wrap: anywhere;
  width: 100%;

  ${e=>e.$selected&&De`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=({value:e,onChange:t})=>(0,F.jsx)(ht,{role:`group`,"aria-label":`default boost preference`,children:Object.keys(Le).map(n=>{let r=Te[n],i=e===n;return(0,F.jsxs)(gt,{"aria-label":`set default boost to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Default boost: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:[(0,F.jsx)(`span`,{"aria-hidden":`true`,children:r.icon}),(0,F.jsx)(`span`,{children:r.label})]},`auto-${n}`)})}),vt=e(Ue(),1),yt=M.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,bt=M.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,xt=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,L=M(w)`
  gap: 0.4rem;
`,R=M.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,St=M.div`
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
`,wt=({tier:e})=>(0,F.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,F.jsx)(N,{children:e.name}),(0,F.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=M.div`
  background: ${e=>e.$bare?`transparent`:e.theme.color.surfaceSunken};
  border: ${e=>e.$bare?`none`:`1px solid ${e.theme.color.border}`};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
  grid-column: ${e=>e.$fullWidth?`1 / -1`:`auto`};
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

  & > :not(:first-child) { text-align: center; }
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

  ${e=>e.$wrap&&`
    display: grid;
    grid-template-columns: ${e.$narrow?`minmax(0, 1fr)`:`minmax(0, 45fr) minmax(0, 55fr)`};
    column-gap: 0.4rem;
    ${e.$narrow?`& > span:first-child { position: absolute; }`:``}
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
`,z=M.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  justify-content: flex-end;
  min-width: 0;

  & > span {
    margin-inline: 0;
  }
`,B=M.span`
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
`,V=M.span`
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
`,H=M.div`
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
`,It=M.span`
  font-weight: 600;
  min-width: 0;
`,Lt=M.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Rt=M.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,U=M.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,zt=M.button`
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
`,Bt=M.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Vt=M.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,W=M.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ht=M(D)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Ut=M.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,G=(e,t)=>Math.min(100,Math.round(e/t*100)),Wt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Ye();return(0,F.jsxs)(Vt,{children:[(0,F.jsx)(Ut,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,F.jsxs)(F.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,F.jsx)(N,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=Ye();return(0,F.jsxs)(Ut,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,F.jsxs)(Ht,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:G(r,n),$progressColor:t,children:[(0,F.jsx)(Ae,{children:s}),(0,F.jsx)(me,{children:c}),(0,F.jsx)(N,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Gt=M(P)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,upgrades:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:ee,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${o} ${l?`active`:`paused`}`,y=i||!r?c?_:h:null,b=i?null:u,x=(0,F.jsxs)(F.Fragment,{children:[c&&m&&(0,F.jsx)(B,{$wide:!t,children:m}),r&&y&&(0,F.jsx)(V,{$narrow:t,children:y}),c&&b&&(0,F.jsx)(Gt,{$on:l,"aria-label":d,"aria-pressed":l,onClick:b,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!b&&g,i&&!c&&ee]});return(0,F.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:p,children:[(0,F.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,F.jsxs)(It,{children:[c&&b&&!a&&(0,F.jsx)(N,{role:`img`,"aria-label":v,children:l?`active `:`paused `}),a&&(c&&b?(0,F.jsx)(Rt,{$dimmed:!l,role:`img`,"aria-label":v,title:f,children:a}):(0,F.jsx)(Lt,{children:a})),s]}),r?(0,F.jsx)(z,{"data-automation-controls":!0,children:x}):x]}),!r&&y&&(0,F.jsx)(H,{$narrow:t,children:y})]})},Kt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Pause or resume owned automations`},{id:`upgrades`,icon:`⏫`,label:`Upgrades`,ariaLabel:`open upgrade controls`,title:`Unlock and upgrade automations`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],qt=M.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Jt=M.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Yt=M(D)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Xt({game:e}){let{state:t,actions:n}=e,r=Ye(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,F.jsx)(q,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${j(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),o=e=>`${j(e*100)}%/s`,s=t.hyperscalerCount??0,c=C(t,`hyperscalerEfficiency`),l=A(t,`hyperscalerEfficiency`),u=x,d=e=>u+e*k,f=p(`hyperscalerEfficiency`,c),m=C(t,`eonAmplifier`),ee=A(t,`eonAmplifier`),h=p(`eonAmplifier`,m),g=!!t.eonsUpgrades?.autoHyperscalerUnlocked,v=t.eonsUpgrades?.autoHyperscalerEnabled??!0,y=_(s);return(0,F.jsxs)(L,{"aria-label":`kernels category`,children:[(0,F.jsx)(R,{children:`Kernel upgrades`}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,o(d(c)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${s} owned · +${o(d(c))} each`,children:a({ariaLabel:`Buy hyperscaler for ${j(y)} Kernels`,cost:y,disabled:!lt(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,o(k),`Flops per second`],[`Level`,`${c} / ${T.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:l?`Level ${c} (max)`:`+${o(d(c))} → +${o(d(c+1))} each`,children:l?(0,F.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${j(f)} Kernels`,cost:f,disabled:!S(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${m} / ${T.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:ee?`${j(E(t))} Kernels per Reboot (max)`:`${j(E(t))} → ${j(E({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:m+1}}))} Kernels per Reboot`,children:ee?(0,F.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${j(h)} Kernels`,cost:h,disabled:!S(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:g?null:`Buys hyperscalers for you`,children:g?(0,F.jsx)(Gt,{$on:v,"aria-label":`Auto Hyperscaler`,"aria-pressed":v,onClick:()=>n.setAutoHyperscalerEnabled(!v),title:`${v?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!b(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var Zt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Qt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,$t=e=>String(Number(e.toFixed(2))),en=e=>`${Number((e/3600).toFixed(1))}h`,tn=e=>{let t=tt(e+1);if(t>1)return`${j(tt(e))} → ${j(t)} PP per digit`;let[n,r]=[O(e),O(e+1)];return`1 PP per ${j(n)} → ${j(r)} digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:i,details:a,onOpen:o,children:s})=>{let c=Qe(e??n,{title:n});return(0,F.jsxs)(St,{$selected:c.wide&&c.open,"aria-label":e,children:[(0,F.jsxs)(U,{children:[(0,F.jsx)(It,{children:(0,F.jsxs)(zt,{"aria-controls":c.controls,"aria-expanded":c.open,"aria-label":`${n} details`,onClick:e=>{c.open||o?.(),c.toggle(e)},type:`button`,children:[(0,F.jsx)(Lt,{children:t}),n]})}),i&&(0,F.jsx)(W,{"aria-label":`${n} value`,children:i})]}),s,c.render(c.wide?(0,F.jsxs)(nn,{"aria-label":`${n} description`,children:[i&&(0,F.jsx)(X,{children:i}),(0,F.jsx)(r,{...a})]}):(0,F.jsx)(Bt,{"aria-label":`${n} description`,children:(0,F.jsx)(r,{...a})}))]})},nn=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,X=M.p`
  font-weight: 600;
  margin: 0;
`,rn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],an=({game:e,ref:r,onTabChange:p,tabletSinglePage:_=!1,fullScreens:b=!1})=>{let{state:x,actions:S}=e,C=Ye(),{purge:w}=x,T=w.points??0,E=w.count??0,me=x.era?.count??0,Te=E===0,De=ne(x),[Ae,Le]=(0,vt.useState)(`automation`),[Ue,O]=(0,vt.useState)(null),Qe=fe(x),k=x.prestigeDoublePpLevel??0,A=ve(k),tt=!Te&&T>=A,M=!x.prestigeSpeedBonusUnlocked&&T>=1,at=Se(E,!0),lt=!x.playtimeBonusUnlocked&&T>=100,P=Ze(x),I=Ge(P),ft=en(n(x)),pt=en(n({...x,sleepModeCapLevel:P+1})),ht=en(Ne),gt=!x.cacheWarmUnlocked&&T>=20,St=f(x),z=Ce(x),B=nt(x),V=w.dividend?.level??0,H=_e(w.dividend),Lt=H===null?V:V+1,{amount:Rt,interval:U}=Je(w.dividend,Math.max(1,V)),zt=e=>Math.round(e*100/10),Bt=Qe?`Paused in Challenge`:U>0?`+${j(Pe(Rt))} PP every ${U<60?`${j(U)}s`:it(U)}`:`Complete a timed Purge`,Vt=Fe({...x,playtimeBonusUnlocked:!0}),W=m.some(e=>!!x.intro?.[e.autoFlagField]),Ht=x.computeAutoChargeEnabled??!0,G=x.intro?.computeAutoBoostEnabled??!0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Xt=Gt(rn,e=>e.owned(x)),nn=Gt(qe,e=>(x.autobuyers?.[e.id]??null)!==null||!!x.tierTickspeedAutobuyer?.[e.id]),X=E>=1||me>=1,an=s(x),Z=[...Kt.filter(e=>e.id===`automation`?X||W:e.id===`upgrades`?X:X||an)],Q=Z.some(e=>e.id===Ae)?Ae:Z[0]?.id;(0,vt.useEffect)(()=>(p?.(Q),()=>p?.(null)),[p,Q]);let $=le(Z,Q,Le,{inner:!0,dark:C.mode===`dark`});(0,vt.useImperativeHandle)(r,()=>({cycleTab(){Z.length<2||Le(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let on={upgrades:et(x)&&`automation upgrade available`,prestige:Ie(x)&&`prestige perk available`},sn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,F.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:De||T<t,icon:`⏫`,label:r??`${j(t)} PP`,onClick:i,points:T,progressLabel:a,title:o}),cn=e=>ae(x,e.id)?(0,F.jsxs)(D,{"aria-label":`Start challenge ${xe(e)} to unlock ${e.target} speed upgrades${Qe?` (disabled: another challenge is active)`:``}`,disabled:!!Qe,onClick:()=>O(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,F.jsxs)(D,{"aria-label":`Challenge ${e.id} ${He(e).toLowerCase()}`,disabled:!0,title:He(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),ln=(e,t)=>{let n=ce(e,t);return n&&!we(x,n.id)?n:null},un=qe.every(e=>(x.autobuyers[e.id]??null)!==null&&!!x.tierTickspeedAutobuyer?.[e.id]),dn=()=>{let e=Re(x),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:Be,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:ie,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,F.jsx)(F.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,F.jsxs)(qt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,F.jsx)(Yt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>S.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,F.jsx)(Jt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,F.jsx)(Yt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>S.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},fn=(e=!1)=>(0,F.jsxs)(xt,{"aria-label":e?`upgrades firmware page`:`automation firmware page`,children:[X&&(0,F.jsxs)(L,{"aria-label":`global automation category`,children:[(0,F.jsx)(R,{children:`Global Automation`}),(0,F.jsx)(Ct,{children:Xt.filter(t=>e||t.owned(x)).map(t=>{let n=t.owned(x),r=t.enabled(x),i=c(x,t.key),a=x.automationIntervalLevels?.[t.key]??0,s=a>=ue(t.key),l=o(t.key,a),u=ce(`global`,t.key),d=u&&!we(x,u.id)?u:null;return(0,F.jsx)(J,{ariaLabel:`${t.name.toLowerCase()} row`,enabled:r,icon:t.icon,inlineAction:!0,upgrades:e,label:t.name.replace(/^Auto /,``),lockedBadge:(0,F.jsx)(Wt,{current:E,milestone:de(t.key),progressLabel:`${t.name} unlock milestone progress`,subject:t.name,unit:`Purge`}),name:t.name,onToggle:()=>S[t.setEnabled](!r),owned:n,ownedAction:i?d?cn(d):sn({maxed:s,cost:l,ariaLabel:`Upgrade ${t.name} speed to level ${a+1} for ${j(l)} Purge Points — interval ×0.9`,onClick:()=>S.buyAutomationIntervalUpgrade(t.key),progressLabel:`${t.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:t.statusTitle?.(r),subText:n?Qt(ct(x,t.key)*1e3):null,title:i&&s?`${t.name}: every ${Zt(ct(x,t.key)*1e3)} (max)`:void 0,toggleLabel:`${t.name} automation`},t.key)})}),!e&&x.autoPurge!=null&&dn()]}),X&&(0,F.jsxs)(L,{"aria-label":`tier autobuyers category`,children:[(0,F.jsx)(R,{children:`Tier Autobuyers`}),!e&&un?(0,F.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:qe.map((e,t)=>{let n=x.autobuyersEnabled?.[e.id]??!0,r=x.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,F.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer controls`,children:[(0,F.jsx)(jt,{$color:C.tierAccents[t%C.tierAccents.length],children:(0,F.jsx)(wt,{tier:e})}),(0,F.jsxs)(Mt,{children:[(0,F.jsx)(N,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,F.jsx)(N,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>S.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,F.jsxs)(Dt,{children:[(0,F.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,F.jsx)(`span`,{children:`Tier`}),(0,F.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,F.jsx)(`span`,{children:`🤖 Buy`})]}),nn.map((t,n)=>{let r=(x.autobuyers[t.id]??null)!==null,i=x.autobuyersEnabled?.[t.id]??!0,a=y(t.id),o=x.autobuyerIntervalLevels?.[t.id]??0,s=o>=ee(t.id),c=o>=re(t.id),l=r?te(x,t.id):1,d=u(o,t.id),f=x.tierTickspeedAutobuyer?.[t.id]??!1,p=x.tierTickspeedAutobuyerEnabled?.[t.id]??!0,m=x.tierTickspeedIntervalLevels?.[t.id]??0,h=m>=rt(),g=be(m,t.id),_=ln(`tierTickspeed`,t.id),v=ln(`tierAutobuyer`,t.id);return!e&&!f&&!r?null:(0,F.jsxs)(Et,{$accent:C.tierAccents[n%C.tierAccents.length],"aria-label":`${t.name} automation`,children:[(0,F.jsx)(wt,{tier:t}),e||f?(0,F.jsx)(J,{upgrades:e,ariaLabel:`${t.name} tickspeed autobuyer`,enabled:p,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(Wt,{current:E,milestone:ge(t.id),progressLabel:`${t.name} tickspeed autobuyer milestone progress`,subject:`${t.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${t.name}'s tickspeed autobuyer`,onToggle:()=>S.setTierTickspeedAutobuyerEnabled(t.id,!p),owned:f,ownedAction:_?cn(_):sn({maxed:h,cost:g,ariaLabel:`Upgrade ${t.name}'s tickspeed autobuyer speed to level ${m+1} for ${j(g)} Purge Points — interval ×0.9`,onClick:()=>S.buyTierTickspeedIntervalUpgrade(t.id),progressLabel:`${t.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:f?Qt(ot(x,t.id)*1e3):null,title:f&&h?`${t.name} tickspeed autobuyer: every ${Zt(ot(x,t.id)*1e3)} (max)`:void 0,toggleLabel:`${t.name}'s tickspeed autobuyer`}):(0,F.jsx)(`span`,{}),e||r?(0,F.jsx)(J,{upgrades:e,ariaLabel:`${t.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(Wt,{current:E,milestone:a,progressLabel:`${t.name} autobuyer unlock milestone progress`,subject:`${t.name}'s autobuyer`,unit:`Purge`}),name:`${t.name}'s autobuyer`,onToggle:()=>S.setAutobuyerEnabled(t.id,!i),owned:r,ownedAction:v?cn(v):sn({maxed:s,cost:d,ariaLabel:c?`Upgrade ${t.name}'s autobuyer to level ${o+1} for ${j(d)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${t.name}'s autobuyer speed to level ${o+1} for ${j(d)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>S.buyAutobuyerIntervalUpgrade(t.id),progressLabel:`${t.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r?Qt(oe(x,t.id)*1e3)+(l>1?` · ×${l}`:``):null,title:r&&s?`${t.name} autobuyer: every ${Zt(oe(x,t.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${t.name}'s autobuyer`}):(0,F.jsx)(`span`,{})]},t.id)})]})]}),!e&&(W||Ve(x))&&(0,F.jsxs)(L,{"aria-label":`power automation category`,children:[(0,F.jsx)(R,{children:W?`Power Automation`:`Power`}),(0,F.jsxs)(Ct,{children:[W&&(0,F.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Ht,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>S.setComputeAutoChargeEnabled(!Ht),owned:!0,statusTitle:Ht?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),W&&(0,F.jsx)(J,{ariaLabel:`auto boost row`,enabled:G,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>S.setComputeAutoBoostEnabled(!G),owned:!0,statusTitle:G?`If no Boost is running at login, use the default preset from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,F.jsxs)(Tt,{"aria-label":`default boost`,$fullWidth:!0,children:[(0,F.jsx)(Ft,{children:(0,F.jsx)(It,{children:`Default Boost`})}),(0,F.jsx)(_t,{onChange:S.setDefaultComputeBoostType,value:h(x)})]})]})]}),x.computeFlops?.pageUnlocked&&(0,F.jsxs)(L,{"aria-label":`compute autobuyers category`,children:[(0,F.jsx)(R,{children:`Compute Autobuyers`}),(0,F.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:l.map(t=>{let n=(x.computeFlopsAutobuyers?.[t.id]??null)!==null;if(e===n)return null;let r=x.computeFlopsAutobuyersEnabled?.[t.id]??!0,i=`${t.name} (${t.outputLabel}) autobuyer`,a=d(t.id);return(0,F.jsxs)(At,{$on:n&&r,"aria-label":`${t.name} · ${t.outputLabel} autobuyer`,children:[(0,F.jsx)(jt,{$dimmed:!n,children:(0,F.jsx)(wt,{tier:t})}),n?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(N,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>S.setComputeFlopsAutobuyerEnabled(t.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:r?`on`:`paused`})]}):(0,F.jsx)(Pt,{children:(0,F.jsx)(Wt,{current:me,display:`🔒 R${a}`,milestone:a,progressLabel:`${t.name} (${t.outputLabel}) autobuyer unlock milestone progress`,subject:`${t.name} (${t.outputLabel}) autobuyer`,unit:`Reboot`})})]},t.id)})})]})]}),pn=()=>(0,F.jsxs)(xt,{"aria-label":`prestige firmware page`,children:[X&&(0,F.jsxs)(L,{"aria-label":`purge points category`,children:[(0,F.jsx)(R,{children:`Purge Points`}),[[x.prestigeSpeedBonusUnlocked?null:1,(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:x.prestigeSpeedBonusUnlocked?`Production ×${$t(at)}`:`Production ×1 → ×${$t(at)}`,children:x.prestigeSpeedBonusUnlocked?(0,F.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,F.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!M,icon:`🔓`,label:`${j(1)} PP`,onClick:S.buyPrestigeSpeedBonus,points:T,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[I,(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${ht} away`],[`Cap`,en(86400)]],note:`Offline progress runs at 50% speed after 10 min.`},icon:`😴`,name:`Sleep mode`,value:I===null?`Time away: up to ${ft}`:`Time away: up to ${ft} → ${pt}`,children:I===null?(0,F.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,F.jsx)(q,{ariaLabel:`Buy Sleep mode level ${P+1} for ${j(I)} Purge Points — +${ht} of time away`,color:`#a78bfa`,cost:I,disabled:T<I,icon:`⏫`,label:`${j(I)} PP`,onClick:S.buySleepModeCapUpgrade,points:T,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[A,(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Counts all powers of ten. Claim at 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:tn(k),children:(0,F.jsx)(q,{ariaLabel:`Buy Compression level ${k+1} for ${j(A)} Purge Points — ${k<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:A,disabled:!tt,icon:`⏫`,label:`${j(A)} PP`,onClick:S.buyPrestigeDoublePp,points:T,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,ke,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,$e,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=Xe(x,e),o=Oe(x,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,F.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,F.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${j(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Me(x,e),icon:`⏫`,label:`${j(o)} PP`,onClick:()=>S.buyFactoryTuning(e),points:T,progressLabel:`${t} PP progress`})},e)]}),[B,(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:z?`${z} completed at start`:`Skip the first Scale Up`,children:B===null?(0,F.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,F.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${z+1} for ${j(B)} Purge Points`,color:C.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:B,disabled:!he(x),icon:`⏩`,label:`${j(B)} PP`,onClick:S.buyScaleUpHeadStart,points:T,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[H,V>0&&(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays whole PP only, rounded down each interval. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${zt(Math.max(1,V))}% · ${Bt}`,children:H===null?(0,F.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,F.jsx)(q,{ariaLabel:`Buy Purge Dividend ${zt(Lt)}% for ${j(H)} Purge Points`,color:`#22c55e`,cost:H,disabled:!je(x),icon:`🔓`,label:`${j(H)} PP`,onClick:S.buyPurgeDividend,points:T,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[x.autobuyerJumpStartUnlocked?null:20,(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:x.autobuyerJumpStartUnlocked?(0,F.jsx)(K,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,F.jsx)(q,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:C.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!We(x),icon:`🔓`,label:`20 PP`,onClick:S.buyAutobuyerJumpStart,points:T,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[x.cacheWarmUnlocked?null:20,(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,St.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:x.cacheWarmUnlocked?`Runs start with ${St.symbol} level 1 done`:`Start runs with ${St.symbol} level 1 done`,children:x.cacheWarmUnlocked?(0,F.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,F.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!gt,icon:`🔓`,label:`${j(20)} PP`,onClick:S.buyCacheWarm,points:T,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[x.playtimeBonusUnlocked?null:100,(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:x.playtimeBonusUnlocked?`Production ×${$t(Vt)}`:`+1% production per hour played`,children:x.playtimeBonusUnlocked?(0,F.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,F.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!lt,icon:`🔓`,label:`${j(100)} PP`,onClick:S.buyPlaytimeBonus,points:T,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(x.autoPurge!=null||ze(x))&&(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:ze(x)?null:`Keep producing past 1 Googol Bytes`,children:ze(x)?(0,F.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,F.jsx)(Ut,{$color:C.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,F.jsxs)(L,{"aria-label":`purchasing category`,children:[(0,F.jsx)(R,{children:`Purchasing`}),(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,F.jsx)(mt,{game:e})}),(an||X)&&(0,F.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:s(x)?null:`Locked: earn the Click fast, buy max achievement`,children:s(x)?(0,F.jsx)(dt,{game:e}):null})]})]}),mn=Q===`prestige`,hn=e=>({automation:()=>fn(!1),upgrades:()=>fn(!0),prestige:pn})[e]?.(),gn=b?Ke(x):null,_n=(e,n=!1)=>{let r=Z.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=v(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:gn[e],previousAttention:ye(gn,Z.slice(0,a).map(e=>e.id)),nextAttention:ye(gn,Z.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:$.navigateAdjacent,focusSource:!n&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,F.jsx)(se.Provider,{value:o,children:(0,F.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,F.jsx)(pe,{title:r.label,icon:r.icon,children:X&&(0,F.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,j(T),` PP`]})}),hn(e),n&&(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,F.jsx)(g,{enabled:_&&mn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,F.jsxs)(yt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[b?(0,F.jsx)(a,{swipe:$,renderPreview:e=>_n(e,!0),children:_n(Q)}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(pe,{title:`Firmware Upgrades`,children:X&&(0,F.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,j(T),` PP`]})}),(0,F.jsx)(Ee,{label:`firmware view`,onChange:Le,tabs:Z.map(e=>({...e,adornment:on[e.id]&&(0,F.jsx)(bt,{"aria-label":on[e.id]})})),value:Q}),(0,F.jsx)(a,{swipe:$,renderPreview:e=>(0,F.jsxs)(F.Fragment,{children:[hn(e),(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:hn(Q)})]}),(0,F.jsx)(st,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,F.jsx)(ut,{def:Ue?i.find(e=>e.id===Ue):null,onCancel:()=>O(null),onConfirm:()=>{S.enterChallenge(Ue),O(null)},state:x})]})})};export{Xt as KernelUpgrades,Kt as PERKS_TABS,an as default};