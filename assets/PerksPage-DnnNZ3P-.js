import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$n as n,A as r,B as i,Bi as a,Bn as o,Br as s,Ci as c,Dr as l,Er as u,Fi as d,Fn as f,Gr as p,Hn as m,Ii as h,In as g,Ji as _,Jn as v,Jr as y,K as b,Kr as x,L as S,Ln as ee,Lr as C,Mi as te,Mn as ne,Mr as re,Ni as ie,Nn as ae,Or as oe,Pi as se,Pn as ce,Q as le,R as ue,Rn as de,Si as w,W as T,Xn as fe,Yr as pe,Z as me,Zi as he,Zr as ge,_a as _e,_i as ve,_n as ye,_r as be,ai as E,ar as xe,at as Se,bi as Ce,br as we,ca as Te,ci as Ee,cn as De,cr as Oe,dr as ke,ei as Ae,en as je,et as Me,fr as Ne,ga as D,gi as Pe,gn as Fe,hn as Ie,ii as Le,ir as Re,it as ze,jn as Be,jr as Ve,kr as He,li as Ue,ln as We,ma as O,mn as Ge,mr as Ke,ni as qe,nt as Je,or as k,pr as Ye,q as A,qr as j,rr as Xe,rt as Ze,sr as Qe,ua as $e,ui as et,ur as tt,va as nt,vi as M,vr as rt,xi as it,xn as at,yr as ot,z as st,zi as ct,zn as lt,zr as ut}from"./index-B9KykWVQ.js";import{t as N}from"./Switch-CWUZPL-N.js";import{t as dt}from"./FactoryTab-DvPcDH6s.js";var P=c(),ft=({game:e})=>{if(!l(e.state))return null;let t=!!e.buyMaxMode;return(0,P.jsx)(N,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},F=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,pt=O(M)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,mt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ht=({game:e})=>(0,P.jsx)(F,{role:`group`,"aria-label":`buy mode`,children:mt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,P.jsx)(pt,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),gt=O.div`
  display: grid;
  gap: clamp(0.2rem, 1.2vw, 0.4rem);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,_t=O(M)`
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

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,vt=({value:e,onChange:t})=>(0,P.jsx)(gt,{role:`group`,"aria-label":`default boost preference`,children:Object.keys(d).map(n=>{let r=je[n],i=e===n;return(0,P.jsxs)(_t,{"aria-label":`set default boost to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Default boost: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:[(0,P.jsx)(`span`,{"aria-hidden":`true`,children:r.icon}),(0,P.jsx)(`span`,{children:r.label})]},`auto-${n}`)})}),yt=e(nt(),1),bt=O.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,xt=O.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,St=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,I=O(T)`
  gap: 0.4rem;
`,L=O.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,Ct=O.div`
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
`,wt=O.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,Tt=({tier:e})=>(0,P.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,P.jsx)(w,{children:e.name}),(0,P.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Et=O.div`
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
`,Dt=O.div`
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
`,Ot=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,kt=O.div`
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
`,At=O.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,jt=O.div`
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
`,Mt=O.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Nt=O.span`
  display: flex;
  gap: 4px;
`,Pt=O.button`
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
`,Ft=O.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,It=O.div`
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
`,Lt=O.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  justify-content: flex-end;
  min-width: 0;

  & > span {
    margin-inline: 0;
  }
`,R=O.span`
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
`,z=O.span`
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
`,B=O.div`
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
`,Rt=O.span`
  font-weight: 600;
  min-width: 0;
`,zt=O.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Bt=O.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,V=O.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Vt=O.button`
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
`,Ht=O.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Ut=O.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,H=O.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,U=O(M)`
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
`,W=(e,t)=>Math.min(100,Math.round(e/t*100)),G=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=_e();return(0,P.jsxs)(Ut,{children:[(0,P.jsx)(Wt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,P.jsxs)(P.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,P.jsx)(w,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=_e();return(0,P.jsxs)(Wt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,P.jsxs)(U,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:W(r,n),$progressColor:t,children:[(0,P.jsx)(Ce,{children:s}),(0,P.jsx)(it,{children:c}),(0,P.jsx)(w,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Gt=O(N)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,upgrades:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:v})=>{let y=`${o} ${l?`active`:`paused`}`,b=i||!r?c?v:g:null,x=i?null:u,S=(0,P.jsxs)(P.Fragment,{children:[c&&m&&(0,P.jsx)(R,{$wide:!t,children:m}),r&&b&&(0,P.jsx)(z,{$narrow:t,children:b}),c&&x&&(0,P.jsx)(Gt,{$on:l,"aria-label":d,"aria-pressed":l,onClick:x,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!x&&_,i&&!c&&h]});return(0,P.jsxs)(Et,{$bare:n,$narrow:t,"aria-label":e,title:p,children:[(0,P.jsxs)(It,{$narrow:t,$wrap:r,children:[(0,P.jsxs)(Rt,{children:[c&&x&&!a&&(0,P.jsx)(w,{role:`img`,"aria-label":y,children:l?`active `:`paused `}),a&&(c&&x?(0,P.jsx)(Bt,{$dimmed:!l,role:`img`,"aria-label":y,title:f,children:a}):(0,P.jsx)(zt,{children:a})),s]}),r?(0,P.jsx)(Lt,{"data-automation-controls":!0,children:S}):S]}),!r&&b&&(0,P.jsx)(B,{$narrow:t,children:b})]})},Kt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Pause or resume owned automations`},{id:`upgrades`,icon:`⏫`,label:`Upgrades`,ariaLabel:`open upgrade controls`,title:`Unlock and upgrade automations`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],qt=O.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Jt=O.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Yt=O(M)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Xt({game:e}){let{state:t,actions:n}=e,r=_e(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,P.jsx)(q,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${E(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),o=e=>`${E(e*100)}%/s`,c=t.hyperscalerCount??0,l=x(t,`hyperscalerEfficiency`),u=ge(t,`hyperscalerEfficiency`),d=h,f=e=>d+e*he,m=p(`hyperscalerEfficiency`,l),g=x(t,`eonAmplifier`),v=ge(t,`eonAmplifier`),y=p(`eonAmplifier`,g),b=!!t.eonsUpgrades?.autoHyperscalerUnlocked,S=t.eonsUpgrades?.autoHyperscalerEnabled??!0,ee=pe(c);return(0,P.jsxs)(I,{"aria-label":`kernels category`,children:[(0,P.jsx)(L,{children:`Kernel upgrades`}),(0,P.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,o(f(l)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${c} owned · +${o(f(l))} each`,children:a({ariaLabel:`Buy hyperscaler for ${E(ee)} Kernels`,cost:ee,disabled:!s(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,P.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,o(he),`Flops per second`],[`Level`,`${l} / ${_.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:u?`Level ${l} (max)`:`+${o(f(l))} → +${o(f(l+1))} each`,children:u?(0,P.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${E(m)} Kernels`,cost:m,disabled:!ut(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,P.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${g} / ${_.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:v?`${E(j(t))} Kernels per Reboot (max)`:`${E(j(t))} → ${E(j({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:g+1}}))} Kernels per Reboot`,children:v?(0,P.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${E(y)} Kernels`,cost:y,disabled:!ut(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,P.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:b?null:`Buys hyperscalers for you`,children:b?(0,P.jsx)(Gt,{$on:S,"aria-label":`Auto Hyperscaler`,"aria-pressed":S,onClick:()=>n.setAutoHyperscalerEnabled(!S),title:`${S?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!C(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var Zt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Qt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,$t=e=>String(Number(e.toFixed(2))),en=e=>`${Number((e/3600).toFixed(1))}h`,tn=e=>{let t=Qe(e+1);if(t>1)return`${E(Qe(e))} → ${E(t)} PP per digit`;let[n,r]=[k(e),k(e+1)];return`1 PP per ${E(n)} → ${E(r)} digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:i,details:a,onOpen:o,children:s})=>{let c=A(e??n,{title:n});return(0,P.jsxs)(Ct,{$selected:c.wide&&c.open,"aria-label":e,children:[(0,P.jsxs)(V,{children:[(0,P.jsx)(Rt,{children:(0,P.jsxs)(Vt,{"aria-controls":c.controls,"aria-expanded":c.open,"aria-label":`${n} details`,onClick:e=>{c.open||o?.(),c.toggle(e)},type:`button`,children:[(0,P.jsx)(zt,{children:t}),n]})}),i&&(0,P.jsx)(H,{"aria-label":`${n} value`,children:i})]}),s,c.render(c.wide?(0,P.jsxs)(nn,{"aria-label":`${n} description`,children:[i&&(0,P.jsx)(X,{children:i}),(0,P.jsx)(r,{...a})]}):(0,P.jsx)(Ht,{"aria-label":`${n} description`,children:(0,P.jsx)(r,{...a})}))]})},nn=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,X=O.p`
  font-weight: 600;
  margin: 0;
`,rn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],an=({game:e,ref:r,onTabChange:s,tabletSinglePage:c=!1,fullScreens:d=!1})=>{let{state:p,actions:h}=e,_=_e(),{purge:x}=p,C=x.points??0,T=x.count??0,pe=p.era?.count??0,he=T===0,ge=re(p),[Ce,je]=(0,yt.useState)(`automation`),[D,O]=(0,yt.useState)(null),k=Ae(p),A=p.prestigeDoublePpLevel??0,j=xe(A),Qe=!he&&C>=j,nt=!p.prestigeSpeedBonusUnlocked&&C>=1,it=Oe(T,!0),ut=!p.playtimeBonusUnlocked&&C>=100,N=Ye(p),F=Ke(N),pt=en(n(p)),mt=en(n({...p,sleepModeCapLevel:N+1})),gt=en(Te),_t=!p.cacheWarmUnlocked&&C>=20,Ct=m(p),Lt=ke(p),R=tt(p),z=x.dividend?.level??0,B=Ue(x.dividend),zt=B===null?z:z+1,{amount:Bt,interval:V}=et(x.dividend,Math.max(1,z)),Vt=e=>Math.round(e*100/10),Ht=k?`Paused in Challenge`:V>0?`+${E(Ee(Bt))} PP every ${V<60?`${E(V)}s`:at(V)}`:`Complete a timed Purge`,Ut=Re({...p,playtimeBonusUnlocked:!0}),H=a.some(e=>!!p.intro?.[e.autoFlagField]),U=p.computeAutoChargeEnabled??!0,W=p.intro?.computeAutoBoostEnabled??!0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Xt=Gt(rn,e=>e.owned(p)),nn=Gt($e,e=>(p.autobuyers?.[e.id]??null)!==null||!!p.tierTickspeedAutobuyer?.[e.id]),X=T>=1||pe>=1,an=l(p),Z=[...Kt.filter(e=>e.id===`automation`?X||H:e.id===`upgrades`?X:X||an)],Q=Z.some(e=>e.id===Ce)?Ce:Z[0]?.id;(0,yt.useEffect)(()=>(s?.(Q),()=>s?.(null)),[s,Q]);let $=ue(Z,Q,je,{inner:!0,dark:_.mode===`dark`});(0,yt.useImperativeHandle)(r,()=>({cycleTab(){Z.length<2||je(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let on={upgrades:Ze(p)&&`automation upgrade available`,prestige:ze(p)&&`prestige perk available`},sn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,P.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:ge||C<t,icon:`⏫`,label:r??`${E(t)} PP`,onClick:i,points:C,progressLabel:a,title:o}),cn=e=>oe(p,e.id)?(0,P.jsxs)(M,{"aria-label":`Start challenge ${De(e)} to unlock ${e.target} speed upgrades${k?` (disabled: another challenge is active)`:``}`,disabled:!!k,onClick:()=>O(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,P.jsxs)(M,{"aria-label":`Challenge ${e.id} ${We(e).toLowerCase()}`,disabled:!0,title:We(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),ln=(e,t)=>{let n=qe(e,t);return n&&!Le(p,n.id)?n:null},un=$e.every(e=>(p.autobuyers[e.id]??null)!==null&&!!p.tierTickspeedAutobuyer?.[e.id]),dn=()=>{let e=Be(p),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:ie,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:te,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,P.jsx)(P.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,P.jsxs)(qt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,P.jsx)(Yt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>h.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,P.jsx)(Jt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,P.jsx)(Yt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>h.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},fn=(e=!1)=>(0,P.jsxs)(St,{"aria-label":e?`upgrades firmware page`:`automation firmware page`,children:[X&&(0,P.jsxs)(I,{"aria-label":`global automation category`,children:[(0,P.jsx)(L,{children:`Global Automation`}),(0,P.jsx)(wt,{children:Xt.filter(t=>e||t.owned(p)).map(t=>{let n=t.owned(p),r=t.enabled(p),i=u(p,t.key),a=p.automationIntervalLevels?.[t.key]??0,s=a>=de(t.key),c=o(t.key,a),l=qe(`global`,t.key),d=l&&!Le(p,l.id)?l:null;return(0,P.jsx)(J,{ariaLabel:`${t.name.toLowerCase()} row`,enabled:r,icon:t.icon,inlineAction:!0,upgrades:e,label:t.name.replace(/^Auto /,``),lockedBadge:(0,P.jsx)(G,{current:T,milestone:fe(t.key),progressLabel:`${t.name} unlock milestone progress`,subject:t.name,unit:`Purge`}),name:t.name,onToggle:()=>h[t.setEnabled](!r),owned:n,ownedAction:i?d?cn(d):sn({maxed:s,cost:c,ariaLabel:`Upgrade ${t.name} speed to level ${a+1} for ${E(c)} Purge Points — interval ×0.9`,onClick:()=>h.buyAutomationIntervalUpgrade(t.key),progressLabel:`${t.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:t.statusTitle?.(r),subText:n?Qt(lt(p,t.key)*1e3):null,title:i&&s?`${t.name}: every ${Zt(lt(p,t.key)*1e3)} (max)`:void 0,toggleLabel:`${t.name} automation`},t.key)})}),!e&&p.autoPurge!=null&&dn()]}),X&&(0,P.jsxs)(I,{"aria-label":`tier autobuyers category`,children:[(0,P.jsx)(L,{children:`Tier Autobuyers`}),!e&&un?(0,P.jsx)(At,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:$e.map((e,t)=>{let n=p.autobuyersEnabled?.[e.id]??!0,r=p.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,P.jsxs)(jt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer controls`,children:[(0,P.jsx)(Mt,{$color:_.tierAccents[t%_.tierAccents.length],children:(0,P.jsx)(Tt,{tier:e})}),(0,P.jsxs)(Nt,{children:[(0,P.jsx)(w,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,P.jsx)(Pt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>h.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,P.jsx)(w,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,P.jsx)(Pt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>h.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,P.jsxs)(Ot,{children:[(0,P.jsxs)(kt,{"aria-hidden":`true`,children:[(0,P.jsx)(`span`,{children:`Tier`}),(0,P.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,P.jsx)(`span`,{children:`🤖 Buy`})]}),nn.map((t,n)=>{let r=(p.autobuyers[t.id]??null)!==null,i=p.autobuyersEnabled?.[t.id]??!0,a=ee(t.id),o=p.autobuyerIntervalLevels?.[t.id]??0,s=o>=g(t.id),c=o>=ae(t.id),l=r?ne(p,t.id):1,u=f(o,t.id),d=p.tierTickspeedAutobuyer?.[t.id]??!1,m=p.tierTickspeedAutobuyerEnabled?.[t.id]??!0,v=p.tierTickspeedIntervalLevels?.[t.id]??0,y=v>=rt(),b=we(v,t.id),x=ln(`tierTickspeed`,t.id),S=ln(`tierAutobuyer`,t.id);return!e&&!d&&!r?null:(0,P.jsxs)(Dt,{$accent:_.tierAccents[n%_.tierAccents.length],"aria-label":`${t.name} automation`,children:[(0,P.jsx)(Tt,{tier:t}),e||d?(0,P.jsx)(J,{upgrades:e,ariaLabel:`${t.name} tickspeed autobuyer`,enabled:m,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,P.jsx)(G,{current:T,milestone:be(t.id),progressLabel:`${t.name} tickspeed autobuyer milestone progress`,subject:`${t.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${t.name}'s tickspeed autobuyer`,onToggle:()=>h.setTierTickspeedAutobuyerEnabled(t.id,!m),owned:d,ownedAction:x?cn(x):sn({maxed:y,cost:b,ariaLabel:`Upgrade ${t.name}'s tickspeed autobuyer speed to level ${v+1} for ${E(b)} Purge Points — interval ×0.9`,onClick:()=>h.buyTierTickspeedIntervalUpgrade(t.id),progressLabel:`${t.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:d?Qt(ot(p,t.id)*1e3):null,title:d&&y?`${t.name} tickspeed autobuyer: every ${Zt(ot(p,t.id)*1e3)} (max)`:void 0,toggleLabel:`${t.name}'s tickspeed autobuyer`}):(0,P.jsx)(`span`,{}),e||r?(0,P.jsx)(J,{upgrades:e,ariaLabel:`${t.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,P.jsx)(G,{current:T,milestone:a,progressLabel:`${t.name} autobuyer unlock milestone progress`,subject:`${t.name}'s autobuyer`,unit:`Purge`}),name:`${t.name}'s autobuyer`,onToggle:()=>h.setAutobuyerEnabled(t.id,!i),owned:r,ownedAction:S?cn(S):sn({maxed:s,cost:u,ariaLabel:c?`Upgrade ${t.name}'s autobuyer to level ${o+1} for ${E(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${t.name}'s autobuyer speed to level ${o+1} for ${E(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>h.buyAutobuyerIntervalUpgrade(t.id),progressLabel:`${t.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r?Qt(ce(p,t.id)*1e3)+(l>1?` · ×${l}`:``):null,title:r&&s?`${t.name} autobuyer: every ${Zt(ce(p,t.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${t.name}'s autobuyer`}):(0,P.jsx)(`span`,{})]},t.id)})]})]}),!e&&(H||He(p))&&(0,P.jsxs)(I,{"aria-label":`power automation category`,children:[(0,P.jsx)(L,{children:H?`Power Automation`:`Power`}),(0,P.jsxs)(wt,{children:[H&&(0,P.jsx)(J,{ariaLabel:`auto-charge row`,enabled:U,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>h.setComputeAutoChargeEnabled(!U),owned:!0,statusTitle:U?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),H&&(0,P.jsx)(J,{ariaLabel:`auto boost row`,enabled:W,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>h.setComputeAutoBoostEnabled(!W),owned:!0,statusTitle:W?`If no Boost is running at login, use the default preset from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,P.jsxs)(Et,{"aria-label":`default boost`,$fullWidth:!0,children:[(0,P.jsx)(It,{children:(0,P.jsx)(Rt,{children:`Default Boost`})}),(0,P.jsx)(vt,{onChange:h.setDefaultComputeBoostType,value:v(p)})]})]})]}),p.computeFlops?.pageUnlocked&&(0,P.jsxs)(I,{"aria-label":`compute autobuyers category`,children:[(0,P.jsx)(L,{children:`Compute Autobuyers`}),(0,P.jsx)(At,{"aria-label":`compute autobuyer tiles`,role:`group`,children:ct.map(t=>{let n=(p.computeFlopsAutobuyers?.[t.id]??null)!==null;if(e===n)return null;let r=p.computeFlopsAutobuyersEnabled?.[t.id]??!0,i=`${t.name} (${t.outputLabel}) autobuyer`,a=y(t.id);return(0,P.jsxs)(jt,{$on:n&&r,"aria-label":`${t.name} · ${t.outputLabel} autobuyer`,children:[(0,P.jsx)(Mt,{$dimmed:!n,children:(0,P.jsx)(Tt,{tier:t})}),n?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(w,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,P.jsx)(Pt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>h.setComputeFlopsAutobuyerEnabled(t.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:r?`on`:`paused`})]}):(0,P.jsx)(Ft,{children:(0,P.jsx)(G,{current:pe,display:`🔒 R${a}`,milestone:a,progressLabel:`${t.name} (${t.outputLabel}) autobuyer unlock milestone progress`,subject:`${t.name} (${t.outputLabel}) autobuyer`,unit:`Reboot`})})]},t.id)})})]})]}),pn=()=>(0,P.jsxs)(St,{"aria-label":`prestige firmware page`,children:[X&&(0,P.jsxs)(I,{"aria-label":`purge points category`,children:[(0,P.jsx)(L,{children:`Purge Points`}),[[p.prestigeSpeedBonusUnlocked?null:1,(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:p.prestigeSpeedBonusUnlocked?`Production ×${$t(it)}`:`Production ×1 → ×${$t(it)}`,children:p.prestigeSpeedBonusUnlocked?(0,P.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,P.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!nt,icon:`🔓`,label:`${E(1)} PP`,onClick:h.buyPrestigeSpeedBonus,points:C,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[F,(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${gt} away`],[`Cap`,en(86400)]],note:`Offline progress runs at 50% speed after 10 min.`},icon:`😴`,name:`Sleep mode`,value:F===null?`Time away: up to ${pt}`:`Time away: up to ${pt} → ${mt}`,children:F===null?(0,P.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,P.jsx)(q,{ariaLabel:`Buy Sleep mode level ${N+1} for ${E(F)} Purge Points — +${gt} of time away`,color:`#a78bfa`,cost:F,disabled:C<F,icon:`⏫`,label:`${E(F)} PP`,onClick:h.buySleepModeCapUpgrade,points:C,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[j,(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Counts all powers of ten. Claim at 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:tn(A),children:(0,P.jsx)(q,{ariaLabel:`Buy Compression level ${A+1} for ${E(j)} Purge Points — ${A<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:j,disabled:!Qe,icon:`⏫`,label:`${E(j)} PP`,onClick:h.buyPrestigeDoublePp,points:C,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Ne,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,Xe,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=ve(p,e),o=Pe(p,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,P.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,P.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${E(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Ie(p,e),icon:`⏫`,label:`${E(o)} PP`,onClick:()=>h.buyFactoryTuning(e),points:C,progressLabel:`${t} PP progress`})},e)]}),[R,(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:Lt?`${Lt} completed at start`:`Skip the first Scale Up`,children:R===null?(0,P.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,P.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${Lt+1} for ${E(R)} Purge Points`,color:_.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:R,disabled:!ye(p),icon:`⏩`,label:`${E(R)} PP`,onClick:h.buyScaleUpHeadStart,points:C,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[B,z>0&&(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays whole PP only, rounded down each interval. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${Vt(Math.max(1,z))}% · ${Ht}`,children:B===null?(0,P.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,P.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Vt(zt)}% for ${E(B)} Purge Points`,color:`#22c55e`,cost:B,disabled:!Fe(p),icon:`🔓`,label:`${E(B)} PP`,onClick:h.buyPurgeDividend,points:C,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[p.autobuyerJumpStartUnlocked?null:20,(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:p.autobuyerJumpStartUnlocked?(0,P.jsx)(K,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,P.jsx)(q,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:_.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!Ge(p),icon:`🔓`,label:`20 PP`,onClick:h.buyAutobuyerJumpStart,points:C,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[p.cacheWarmUnlocked?null:20,(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,Ct.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:p.cacheWarmUnlocked?`Runs start with ${Ct.symbol} level 1 done`:`Start runs with ${Ct.symbol} level 1 done`,children:p.cacheWarmUnlocked?(0,P.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,P.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!_t,icon:`🔓`,label:`${E(20)} PP`,onClick:h.buyCacheWarm,points:C,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[p.playtimeBonusUnlocked?null:100,(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:p.playtimeBonusUnlocked?`Production ×${$t(Ut)}`:`+1% production per hour played`,children:p.playtimeBonusUnlocked?(0,P.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,P.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!ut,icon:`🔓`,label:`${E(100)} PP`,onClick:h.buyPlaytimeBonus,points:C,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(p.autoPurge!=null||Ve(p))&&(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:Ve(p)?null:`Keep producing past 1 Googol Bytes`,children:Ve(p)?(0,P.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,P.jsx)(Wt,{$color:_.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,P.jsxs)(I,{"aria-label":`purchasing category`,children:[(0,P.jsx)(L,{children:`Purchasing`}),(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,P.jsx)(ht,{game:e})}),(an||X)&&(0,P.jsx)(Y,{onOpen:h?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:l(p)?null:`Locked: earn the Click fast, buy max achievement`,children:l(p)?(0,P.jsx)(ft,{game:e}):null})]})]}),mn=Q===`prestige`,hn=e=>({automation:()=>fn(!1),upgrades:()=>fn(!0),prestige:pn})[e]?.(),gn=d?Je(p):null,_n=(e,n=!1)=>{let r=Z.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=S(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:gn[e],previousAttention:Se(gn,Z.slice(0,a).map(e=>e.id)),nextAttention:Se(gn,Z.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:$.navigateAdjacent,focusSource:!n&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,P.jsx)(le.Provider,{value:o,children:(0,P.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,P.jsx)(me,{title:r.label,icon:r.icon,children:X&&(0,P.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,E(C),` PP`]})}),hn(e),n&&(0,P.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,P.jsx)(b,{enabled:c&&mn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,P.jsxs)(bt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[d?(0,P.jsx)(i,{swipe:$,renderPreview:e=>_n(e,!0),children:_n(Q)}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(me,{title:`Firmware Upgrades`,children:X&&(0,P.jsxs)(t,{"aria-label":`purge points display`,children:[`✦ `,E(C),` PP`]})}),(0,P.jsx)(Me,{label:`firmware view`,onChange:je,tabs:Z.map(e=>({...e,adornment:on[e.id]&&(0,P.jsx)(xt,{"aria-label":on[e.id]})})),value:Q}),(0,P.jsx)(i,{swipe:$,renderPreview:e=>(0,P.jsxs)(P.Fragment,{children:[hn(e),(0,P.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:hn(Q)})]}),(0,P.jsx)(st,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,P.jsx)(dt,{def:D?se.find(e=>e.id===D):null,onCancel:()=>O(null),onConfirm:()=>{h.enterChallenge(D),O(null)},state:p})]})})};export{Xt as KernelUpgrades,Kt as PERKS_TABS,an as default};