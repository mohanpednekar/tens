import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$ as t,$r as n,$t as r,An as i,Ar as a,Dr as o,Er as s,Fi as c,Fn as l,G as u,Gr as d,I as f,In as p,Ir as m,Jr as h,K as g,Kr as _,L as v,Ln as y,Mi as b,Mn as x,Ni as S,Nn as ee,Or as te,Pi as C,Pn as ne,Q as re,Qn as ie,R as ae,Ri as oe,Rn as se,Rr as w,Si as T,Tr as ce,U as le,Vn as ue,Wr as de,X as fe,Xi as pe,Xr as me,Yn as he,Z as ge,_a as _e,_i as E,_r as ve,ar as D,bi as ye,bn as be,ci as xe,cn as Se,dr as Ce,fr as we,ga as Te,gi as Ee,gn as De,gr as Oe,ha as O,hi as ke,hn as Ae,ii as k,ir as je,it as Me,ji as Ne,jn as Pe,jr as Fe,k as A,la as Ie,li as Le,lr as Re,mn as ze,nr as Be,nt as Ve,or as j,pa as M,pn as He,pr as Ue,qi as We,qn as Ge,qr as Ke,ri as qe,rr as Je,rt as Ye,sa as Xe,si as Ze,sn as Qe,sr as $e,ti as et,tt,ur as nt,vr as rt,xi as N,yi as it,yr as at,z as ot,zi as st,zn as ct,zr as lt}from"./index-IxVL_Eg1.js";import{t as P}from"./Switch-CwL8mf3P.js";import{t as ut}from"./FactoryTab-dXdEFM3d.js";var F=T(),dt=({game:e})=>{if(!s(e.state))return null;let t=!!e.buyMaxMode;return(0,F.jsx)(P,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},I=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,ft=M(E)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&O`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],mt=({game:e})=>(0,F.jsx)(I,{role:`group`,"aria-label":`buy mode`,children:pt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,F.jsx)(ft,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ht=M.div`
  display: grid;
  gap: clamp(0.2rem, 1.2vw, 0.4rem);
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,gt=M(E)`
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

  ${e=>e.$selected&&O`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=({value:e,onChange:t})=>(0,F.jsx)(ht,{role:`group`,"aria-label":`default boost preference`,children:Object.keys(C).map(n=>{let i=r[n],a=e===n;return(0,F.jsxs)(gt,{"aria-label":`set default boost to ${i.label.toLowerCase()}`,"aria-pressed":a,onClick:()=>t(n),title:`Default boost: ${i.label}${a?` (selected)`:``}`,type:`button`,variant:a?`prestige`:`neutral`,$selected:a,children:[(0,F.jsx)(`span`,{"aria-hidden":`true`,children:i.icon}),(0,F.jsx)(`span`,{children:i.label})]},`auto-${n}`)})}),vt=e(_e(),1),yt=M.main`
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
`,L=M(le)`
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
`,It=M.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  justify-content: flex-end;
  min-width: 0;

  & > span {
    margin-inline: 0;
  }
`,z=M.span`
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
`,B=M.span`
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
`,V=M.div`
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
`,Lt=M.span`
  font-weight: 600;
  min-width: 0;
`,Rt=M.span.attrs({"aria-hidden":!0})`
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
`,H=M.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Bt=M.button`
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
`,Vt=M.div`
  grid-column: 1 / -1;
  justify-self: stretch;
  min-width: 0;
  margin: 0.3rem 0 0;
`,Ht=M.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,U=M.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ut=M(E)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Wt=M.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Gt=(e,t)=>Math.min(100,Math.round(e/t*100)),W=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Te();return(0,F.jsxs)(Ht,{children:[(0,F.jsx)(Wt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,F.jsxs)(F.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,F.jsx)(N,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=Te();return(0,F.jsxs)(Wt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,F.jsxs)(Ut,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Gt(r,n),$progressColor:t,children:[(0,F.jsx)(it,{children:s}),(0,F.jsx)(ye,{children:c}),(0,F.jsx)(N,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Kt=M(P)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,q=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,upgrades:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:v})=>{let y=`${o} ${l?`active`:`paused`}`,b=i||!r?c?v:g:null,x=i?null:u,S=(0,F.jsxs)(F.Fragment,{children:[c&&m&&(0,F.jsx)(z,{$wide:!t,children:m}),r&&b&&(0,F.jsx)(B,{$narrow:t,children:b}),c&&x&&(0,F.jsx)(Kt,{$on:l,"aria-label":d,"aria-pressed":l,onClick:x,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!x&&_,i&&!c&&h]});return(0,F.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:p,children:[(0,F.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,F.jsxs)(Lt,{children:[c&&x&&!a&&(0,F.jsx)(N,{role:`img`,"aria-label":y,children:l?`active `:`paused `}),a&&(c&&x?(0,F.jsx)(zt,{$dimmed:!l,role:`img`,"aria-label":y,title:f,children:a}):(0,F.jsx)(Rt,{children:a})),s]}),r?(0,F.jsx)(It,{"data-automation-controls":!0,children:S}):S]}),!r&&b&&(0,F.jsx)(V,{$narrow:t,children:b})]})},qt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Pause or resume owned automations`},{id:`upgrades`,icon:`⏫`,label:`Upgrades`,ariaLabel:`open upgrade controls`,title:`Unlock and upgrade automations`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Jt=M.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Yt=M.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Xt=M(E)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Zt({game:e}){let{state:t,actions:n}=e,r=Te(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,F.jsx)(K,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${k(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),o=e=>`${k(e*100)}%/s`,s=t.hyperscalerCount??0,l=d(t,`hyperscalerEfficiency`),u=me(t,`hyperscalerEfficiency`),f=c,p=e=>f+e*pe,g=de(`hyperscalerEfficiency`,l),v=d(t,`eonAmplifier`),y=me(t,`eonAmplifier`),b=de(`eonAmplifier`,v),x=!!t.eonsUpgrades?.autoHyperscalerUnlocked,S=t.eonsUpgrades?.autoHyperscalerEnabled??!0,ee=h(s);return(0,F.jsxs)(L,{"aria-label":`kernels category`,children:[(0,F.jsx)(R,{children:`Kernel upgrades`}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:{stats:[[`Flops per second`,o(p(l)),`Per hyperscaler`]],note:`Hyperscalers survive Purge and Reboot. Their built-up boost resets on Purge, Scale Up or Overclock.`},icon:`☁`,name:`Hyperscaler`,value:`${s} owned · +${o(p(l))} each`,children:a({ariaLabel:`Buy hyperscaler for ${k(ee)} Kernels`,cost:ee,disabled:!lt(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:{stats:[[`Per level`,o(pe),`Flops per second`],[`Level`,`${l} / ${We.hyperscalerEfficiency.maxLevel}`]]},icon:`⚙`,name:`Hyperscaler efficiency`,value:u?`Level ${l} (max)`:`+${o(p(l))} → +${o(p(l+1))} each`,children:u?(0,F.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${k(g)} Kernels`,cost:g,disabled:!w(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:{stats:[[`Per level`,`×10`,`Kernels per Reboot`],[`Level`,`${v} / ${We.eonAmplifier.maxLevel}`]]},icon:`🔆`,name:`Kernel amplifier`,value:y?`${k(_(t))} Kernels per Reboot (max)`:`${k(_(t))} → ${k(_({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:v+1}}))} Kernels per Reboot`,children:y?(0,F.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${k(b)} Kernels`,cost:b,disabled:!w(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,F.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:{stats:[[`Auto-buy`,`When affordable`],[`Purchase`,`Permanent`]],note:`Pause to save Kernels for other upgrades.`},icon:`🤖`,name:`Auto Hyperscaler`,value:x?null:`Buys hyperscalers for you`,children:x?(0,F.jsx)(Kt,{$on:S,"aria-label":`Auto Hyperscaler`,"aria-pressed":S,onClick:()=>n.setAutoHyperscalerEnabled(!S),title:`${S?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!m(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var Qt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,$t=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,en=e=>String(Number(e.toFixed(2))),J=e=>`${Number((e/3600).toFixed(1))}h`,tn=e=>{let t=j(e+1);if(t>1)return`${k(j(e))} → ${k(t)} PP per digit`;let[n,r]=[D(e),D(e+1)];return`1 PP per ${k(n)} → ${k(r)} digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=g(e??n,{title:n});return(0,F.jsxs)(St,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,F.jsxs)(H,{children:[(0,F.jsx)(Lt,{children:(0,F.jsxs)(Bt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,F.jsx)(Rt,{children:t}),n]})}),r&&(0,F.jsx)(U,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,F.jsxs)(nn,{"aria-label":`${n} description`,children:[r&&(0,F.jsx)(X,{children:r}),(0,F.jsx)(A,{...i})]}):(0,F.jsx)(Vt,{"aria-label":`${n} description`,children:(0,F.jsx)(A,{...i})}))]})},nn=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,X=M.p`
  font-weight: 600;
  margin: 0;
`,rn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],an=({game:e,ref:r,onTabChange:c,tabletSinglePage:d=!1,fullScreens:m=!1})=>{let{state:h,actions:g}=e,_=Te(),{purge:C}=h,w=C.points??0,T=C.count??0,le=h.era?.count??0,de=T===0,pe=Fe(h),[me,_e]=(0,vt.useState)(`automation`),[D,ye]=(0,vt.useState)(null),O=n(h),A=h.prestigeDoublePpLevel??0,j=je(A),M=!de&&w>=j,We=!h.prestigeSpeedBonusUnlocked&&w>=1,it=$e(T,!0),lt=!h.playtimeBonusUnlocked&&w>=100,P=we(h),I=Ue(P),ft=J(ie(h)),pt=J(ie({...h,sleepModeCapLevel:P+1})),ht=J(Xe),gt=!h.cacheWarmUnlocked&&w>=20,St=ue(h),It=nt(h),z=Re(h),B=C.dividend?.level??0,V=xe(C.dividend),Rt=V===null?B:B+1,{amount:zt,interval:H}=Le(C.dividend,Math.max(1,B)),Bt=e=>Math.round(e*100/10),Vt=O?`Paused in Challenge`:H>0?`+${k(Ze(zt))} PP every ${H<60?`${k(H)}s`:be(H)}`:`Complete a timed Purge`,Ht=Je({...h,playtimeBonusUnlocked:!0}),U=st.some(e=>!!h.intro?.[e.autoFlagField]),Ut=h.computeAutoChargeEnabled??!0,Gt=h.intro?.computeAutoBoostEnabled??!0,Kt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Zt=Kt(rn,e=>e.owned(h)),nn=Kt(Ie,e=>(h.autobuyers?.[e.id]??null)!==null||!!h.tierTickspeedAutobuyer?.[e.id]),X=T>=1||le>=1,an=s(h),Z=[...qt.filter(e=>e.id===`automation`?X||U:e.id===`upgrades`?X:X||an)],Q=Z.some(e=>e.id===me)?me:Z[0]?.id;(0,vt.useEffect)(()=>(c?.(Q),()=>c?.(null)),[c,Q]);let $=v(Z,Q,_e,{inner:!0,dark:_.mode===`dark`});(0,vt.useImperativeHandle)(r,()=>({cycleTab(){Z.length<2||_e(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let on={upgrades:Ve(h)&&`automation upgrade available`,prestige:Ye(h)&&`prestige perk available`},sn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,F.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:pe||w<t,icon:`⏫`,label:r??`${k(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),cn=e=>o(h,e.id)?(0,F.jsxs)(E,{"aria-label":`Start challenge ${Qe(e)} to unlock ${e.target} speed upgrades${O?` (disabled: another challenge is active)`:``}`,disabled:!!O,onClick:()=>ye(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,F.jsxs)(E,{"aria-label":`Challenge ${e.id} ${Se(e).toLowerCase()}`,disabled:!0,title:Se(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),ln=(e,t)=>{let n=et(e,t);return n&&!qe(h,n.id)?n:null},un=Ie.every(e=>(h.autobuyers[e.id]??null)!==null&&!!h.tierTickspeedAutobuyer?.[e.id]),dn=()=>{let e=i(h),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:{stats:[[`Trigger`,`Reach the selected PP`],[`Needs`,`Overflow`]],note:`Manual Purge still works.`}},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:b,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:{stats:[[`Trigger`,`Selected time since last Purge`],[`Also needs`,`1 Googol Bytes`]]}},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:Ne,label:e=>e===0?`Off`:`×${e}`,details:{stats:[[`Trigger`,`Selected multiple of best PP`],[`Needs`,`Overflow`]],note:`Only Purges since the last Reboot count toward the record.`}}];return(0,F.jsx)(F.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,F.jsxs)(Jt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,F.jsx)(Xt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>g.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,F.jsx)(Yt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,F.jsx)(Xt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>g.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},fn=(e=!1)=>(0,F.jsxs)(xt,{"aria-label":e?`upgrades firmware page`:`automation firmware page`,children:[X&&(0,F.jsxs)(L,{"aria-label":`global automation category`,children:[(0,F.jsx)(R,{children:`Global Automation`}),(0,F.jsx)(Ct,{children:Zt.filter(t=>e||t.owned(h)).map(t=>{let n=t.owned(h),r=t.enabled(h),i=ce(h,t.key),a=h.automationIntervalLevels?.[t.key]??0,o=a>=y(t.key),s=ct(t.key,a),c=et(`global`,t.key),l=c&&!qe(h,c.id)?c:null;return(0,F.jsx)(q,{ariaLabel:`${t.name.toLowerCase()} row`,enabled:r,icon:t.icon,inlineAction:!0,upgrades:e,label:t.name.replace(/^Auto /,``),lockedBadge:(0,F.jsx)(W,{current:T,milestone:he(t.key),progressLabel:`${t.name} unlock milestone progress`,subject:t.name,unit:`Purge`}),name:t.name,onToggle:()=>g[t.setEnabled](!r),owned:n,ownedAction:i?l?cn(l):sn({maxed:o,cost:s,ariaLabel:`Upgrade ${t.name} speed to level ${a+1} for ${k(s)} Purge Points — interval ×0.9`,onClick:()=>g.buyAutomationIntervalUpgrade(t.key),progressLabel:`${t.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:t.statusTitle?.(r),subText:n?$t(se(h,t.key)*1e3):null,title:i&&o?`${t.name}: every ${Qt(se(h,t.key)*1e3)} (max)`:void 0,toggleLabel:`${t.name} automation`},t.key)})}),!e&&h.autoPurge!=null&&dn()]}),X&&(0,F.jsxs)(L,{"aria-label":`tier autobuyers category`,children:[(0,F.jsx)(R,{children:`Tier Autobuyers`}),!e&&un?(0,F.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Ie.map((e,t)=>{let n=h.autobuyersEnabled?.[e.id]??!0,r=h.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,F.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer controls`,children:[(0,F.jsx)(jt,{$color:_.tierAccents[t%_.tierAccents.length],children:(0,F.jsx)(wt,{tier:e})}),(0,F.jsxs)(Mt,{children:[(0,F.jsx)(N,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>g.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,F.jsx)(N,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>g.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,F.jsxs)(Dt,{children:[(0,F.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,F.jsx)(`span`,{children:`Tier`}),(0,F.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,F.jsx)(`span`,{children:`🤖 Buy`})]}),nn.map((t,n)=>{let r=(h.autobuyers[t.id]??null)!==null,i=h.autobuyersEnabled?.[t.id]??!0,a=p(t.id),o=h.autobuyerIntervalLevels?.[t.id]??0,s=o>=l(t.id),c=o>=x(t.id),u=r?Pe(h,t.id):1,d=ne(o,t.id),f=h.tierTickspeedAutobuyer?.[t.id]??!1,m=h.tierTickspeedAutobuyerEnabled?.[t.id]??!0,v=h.tierTickspeedIntervalLevels?.[t.id]??0,y=v>=ve(),b=at(v,t.id),S=ln(`tierTickspeed`,t.id),te=ln(`tierAutobuyer`,t.id);return!e&&!f&&!r?null:(0,F.jsxs)(Et,{$accent:_.tierAccents[n%_.tierAccents.length],"aria-label":`${t.name} automation`,children:[(0,F.jsx)(wt,{tier:t}),e||f?(0,F.jsx)(q,{upgrades:e,ariaLabel:`${t.name} tickspeed autobuyer`,enabled:m,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(W,{current:T,milestone:Oe(t.id),progressLabel:`${t.name} tickspeed autobuyer milestone progress`,subject:`${t.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${t.name}'s tickspeed autobuyer`,onToggle:()=>g.setTierTickspeedAutobuyerEnabled(t.id,!m),owned:f,ownedAction:S?cn(S):sn({maxed:y,cost:b,ariaLabel:`Upgrade ${t.name}'s tickspeed autobuyer speed to level ${v+1} for ${k(b)} Purge Points — interval ×0.9`,onClick:()=>g.buyTierTickspeedIntervalUpgrade(t.id),progressLabel:`${t.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:f?$t(rt(h,t.id)*1e3):null,title:f&&y?`${t.name} tickspeed autobuyer: every ${Qt(rt(h,t.id)*1e3)} (max)`:void 0,toggleLabel:`${t.name}'s tickspeed autobuyer`}):(0,F.jsx)(`span`,{}),e||r?(0,F.jsx)(q,{upgrades:e,ariaLabel:`${t.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(W,{current:T,milestone:a,progressLabel:`${t.name} autobuyer unlock milestone progress`,subject:`${t.name}'s autobuyer`,unit:`Purge`}),name:`${t.name}'s autobuyer`,onToggle:()=>g.setAutobuyerEnabled(t.id,!i),owned:r,ownedAction:te?cn(te):sn({maxed:s,cost:d,ariaLabel:c?`Upgrade ${t.name}'s autobuyer to level ${o+1} for ${k(d)} Purge Points — doubles levels bought per attempt to up to ${u*2}`:`Upgrade ${t.name}'s autobuyer speed to level ${o+1} for ${k(d)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>g.buyAutobuyerIntervalUpgrade(t.id),progressLabel:`${t.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r?$t(ee(h,t.id)*1e3)+(u>1?` · ×${u}`:``):null,title:r&&s?`${t.name} autobuyer: every ${Qt(ee(h,t.id)*1e3)} · ${u}/buy (max)`:void 0,toggleLabel:`${t.name}'s autobuyer`}):(0,F.jsx)(`span`,{})]},t.id)})]})]}),!e&&(U||te(h))&&(0,F.jsxs)(L,{"aria-label":`power automation category`,children:[(0,F.jsx)(R,{children:U?`Power Automation`:`Power`}),(0,F.jsxs)(Ct,{children:[U&&(0,F.jsx)(q,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>g.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),U&&(0,F.jsx)(q,{ariaLabel:`auto boost row`,enabled:Gt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>g.setComputeAutoBoostEnabled(!Gt),owned:!0,statusTitle:Gt?`If no Boost is running at login, use the default preset from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,F.jsxs)(Tt,{"aria-label":`default boost`,$fullWidth:!0,children:[(0,F.jsx)(Ft,{children:(0,F.jsx)(Lt,{children:`Default Boost`})}),(0,F.jsx)(_t,{onChange:g.setDefaultComputeBoostType,value:Ge(h)})]})]})]}),h.computeFlops?.pageUnlocked&&(0,F.jsxs)(L,{"aria-label":`compute autobuyers category`,children:[(0,F.jsx)(R,{children:`Compute Autobuyers`}),(0,F.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:oe.map(t=>{let n=(h.computeFlopsAutobuyers?.[t.id]??null)!==null;if(e===n)return null;let r=h.computeFlopsAutobuyersEnabled?.[t.id]??!0,i=`${t.name} (${t.outputLabel}) autobuyer`,a=Ke(t.id);return(0,F.jsxs)(At,{$on:n&&r,"aria-label":`${t.name} · ${t.outputLabel} autobuyer`,children:[(0,F.jsx)(jt,{$dimmed:!n,children:(0,F.jsx)(wt,{tier:t})}),n?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(N,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>g.setComputeFlopsAutobuyerEnabled(t.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:r?`on`:`paused`})]}):(0,F.jsx)(Pt,{children:(0,F.jsx)(W,{current:le,display:`🔒 R${a}`,milestone:a,progressLabel:`${t.name} (${t.outputLabel}) autobuyer unlock milestone progress`,subject:`${t.name} (${t.outputLabel}) autobuyer`,unit:`Reboot`})})]},t.id)})})]})]}),pn=()=>(0,F.jsxs)(xt,{"aria-label":`prestige firmware page`,children:[X&&(0,F.jsxs)(L,{"aria-label":`purge points category`,children:[(0,F.jsx)(R,{children:`Purge Points`}),[[h.prestigeSpeedBonusUnlocked?null:1,(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:{stats:[[`Base production`,`+10% per Purge`],[`Purchase`,`Permanent`]]},icon:`🚀`,name:`Speed bonus`,value:h.prestigeSpeedBonusUnlocked?`Production ×${en(it)}`:`Production ×1 → ×${en(it)}`,children:h.prestigeSpeedBonusUnlocked?(0,F.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,F.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!We,icon:`🔓`,label:`${k(1)} PP`,onClick:g.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[I,(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:{stats:[[`Per level`,`+${ht} away`],[`Cap`,J(86400)]],note:`Offline progress runs at 50% speed after 10 min.`},icon:`😴`,name:`Sleep mode`,value:I===null?`Time away: up to ${ft}`:`Time away: up to ${ft} → ${pt}`,children:I===null?(0,F.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,F.jsx)(K,{ariaLabel:`Buy Sleep mode level ${P+1} for ${k(I)} Purge Points — +${ht} of time away`,color:`#a78bfa`,cost:I,disabled:w<I,icon:`⏫`,label:`${k(I)} PP`,onClick:g.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[j,(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:{stats:[[`Until 1 digit per PP`,`½ digits needed`],[`After that`,`×2 PP per digit`]],note:`Counts all powers of ten. Claim at 1 Googol Bytes.`},icon:`✦`,name:`Compression`,value:tn(A),children:(0,F.jsx)(K,{ariaLabel:`Buy Compression level ${A+1} for ${k(j)} Purge Points — ${A<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:j,disabled:!M,icon:`⏫`,label:`${k(j)} PP`,onClick:g.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Ce,[[`Per upgrade`,`+0.5× per Scale Up`],[`Cap`,`×5`]]],[`overclock`,`Overclock Tuning`,`⚡`,Be,[[`Per upgrade`,`+1% per Overclock level`],[`Cap`,`+20%`],[`Effect`,`Stronger Accelerate`]]]].map(([e,t,n,r,i])=>{let a=Ee(h,e),o=ke(h,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:{stats:i,note:`Does not apply in Challenges or Sprints.`},children:o===null?(0,F.jsx)(G,{icon:n,name:t,title:`${t} at its maximum`}):(0,F.jsx)(K,{ariaLabel:`Buy ${t} level ${a+1} for ${k(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!ze(h,e),icon:`⏫`,label:`${k(o)} PP`,onClick:()=>g.buyFactoryTuning(e),points:w,progressLabel:`${t} PP progress`})},e)]}),[z,(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:{stats:[[`Per level`,`1 Scale Up done`],[`Cap`,`10 Scale Ups`]],note:`Includes production bonuses. Applies after Purge, Restart, Overclock or Reboot. Not in Challenges or Sprints.`},icon:`⏩`,name:`Scale Up Head Start`,value:It?`${It} completed at start`:`Skip the first Scale Up`,children:z===null?(0,F.jsx)(G,{icon:`⏩`,name:`Scale Up Head Start`}):(0,F.jsx)(K,{ariaLabel:`Buy Scale Up Head Start level ${It+1} for ${k(z)} Purge Points`,color:_.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:z,disabled:!De(h),icon:`⏩`,label:`${k(z)} PP`,onClick:g.buyScaleUpHeadStart,points:w,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[V,B>0&&(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:{stats:[[`Free first level`,`16 lifetime Purges`],[`Per level`,`+10 percentage points`,`Up to 100%`],[`Payday`,`Every shortest Purge interval`]],note:`Pays whole PP only, rounded down each interval. Manual, automatic and offline-assisted Purges count; Challenges and events do not.`},icon:`📈`,name:`Purge Dividend`,value:`${Bt(Math.max(1,B))}% · ${Vt}`,children:V===null?(0,F.jsx)(G,{icon:`📈`,name:`Purge Dividend`}):(0,F.jsx)(K,{ariaLabel:`Buy Purge Dividend ${Bt(Rt)}% for ${k(V)} Purge Points`,color:`#22c55e`,cost:V,disabled:!Ae(h),icon:`🔓`,label:`${k(V)} PP`,onClick:g.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[h.autobuyerJumpStartUnlocked?null:20,(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`autobuyer jump start upgrade`,details:{stats:[[`First generator`,`No autobuyer wait`],[`Later buys`,`Normal interval`]],note:`Requires an active autobuyer, an untouched tier, and enough Bytes. Does not apply in Challenges or Sprints.`},icon:`⚡`,name:`Autobuyer Jump Start`,value:`Instant first autobuy`,children:h.autobuyerJumpStartUnlocked?(0,F.jsx)(G,{icon:`⚡`,name:`Autobuyer Jump Start`}):(0,F.jsx)(K,{ariaLabel:`Unlock Autobuyer Jump Start for 20 Purge Points`,color:_.mode===`dark`?`#fbbf24`:`#b45309`,cost:20,disabled:!He(h),icon:`🔓`,label:`20 PP`,onClick:g.buyAutobuyerJumpStart,points:w,progressLabel:`Autobuyer Jump Start PP progress`})},`jump-start`)],[h.cacheWarmUnlocked?null:20,(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:{stats:[[`Starts at level 1`,St.name],[`Purchase`,`Permanent`]],note:`Uses your highest unlocked Storage pool, even without disks. Applies after Purge, Scale Up, Overclock, challenge exit or Reboot, not inside Challenges.`},icon:`🔥`,name:`Cache Warm`,value:h.cacheWarmUnlocked?`Runs start with ${St.symbol} level 1 done`:`Start runs with ${St.symbol} level 1 done`,children:h.cacheWarmUnlocked?(0,F.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,F.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!gt,icon:`🔓`,label:`${k(20)} PP`,onClick:g.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[h.playtimeBonusUnlocked?null:100,(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:{stats:[[`Production`,`+1% per active hour`],[`Purchase`,`Permanent`]],note:`Offline, background and hidden-tab time do not count.`},icon:`⏱`,name:`Playtime bonus`,value:h.playtimeBonusUnlocked?`Production ×${en(Ht)}`:`+1% production per hour played`,children:h.playtimeBonusUnlocked?(0,F.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,F.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!lt,icon:`🔓`,label:`${k(100)} PP`,onClick:g.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(h.autoPurge!=null||a(h))&&(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:{stats:[[`Production`,`Continues past 1 Googol Bytes`],[`Unlock`,`Auto Purge ≤ 1s`]],note:`Purge manually whenever you want to claim PP.`},icon:`♾`,name:`Overflow mode`,value:a(h)?null:`Keep producing past 1 Googol Bytes`,children:a(h)?(0,F.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,F.jsx)(Wt,{$color:_.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,F.jsxs)(L,{"aria-label":`purchasing category`,children:[(0,F.jsx)(R,{children:`Purchasing`}),(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:{stats:[[`Bytes`,`Buy up to the end of this level`,`Default`],[`Bits`,`Buy 1 unit at a time`,`Overrides Buy Max`]],note:`Autobuyers follow this mode without changing their interval. Set per device.`},icon:`🛒`,name:`Buy mode`,children:(0,F.jsx)(mt,{game:e})}),(an||X)&&(0,F.jsx)(Y,{onOpen:g?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:{stats:[[`Per purchase`,`Max affordable levels`],[`Setting`,`Per device`]],note:`Factory buys full levels; finish any partial level separately. Unlock with Click fast, buy max.`},icon:`⏭`,name:`Buy max`,value:s(h)?null:`Locked: earn the Click fast, buy max achievement`,children:s(h)?(0,F.jsx)(dt,{game:e}):null})]})]}),mn=Q===`prestige`,hn=e=>({automation:()=>fn(!1),upgrades:()=>fn(!0),prestige:pn})[e]?.(),gn=m?tt(h):null,_n=(e,t=!1)=>{let n=Z.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=f(Z,e,t);return n&&{...n,title:n.label}},i=Z.findIndex(t=>t.id===e),a={currentAttention:gn[e],previousAttention:Me(gn,Z.slice(0,i).map(e=>e.id)),nextAttention:Me(gn,Z.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:$.navigateAdjacent,focusSource:!t&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,F.jsx)(ge.Provider,{value:a,children:(0,F.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,F.jsx)(fe,{title:n.label,icon:n.icon,children:X&&(0,F.jsxs)(re,{"aria-label":`purge points display`,children:[`✦ `,k(w),` PP`]})}),hn(e),t&&(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,F.jsx)(u,{enabled:d&&mn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,F.jsxs)(yt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[m?(0,F.jsx)(ot,{swipe:$,renderPreview:e=>_n(e,!0),children:_n(Q)}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(fe,{title:`Firmware Upgrades`,children:X&&(0,F.jsxs)(re,{"aria-label":`purge points display`,children:[`✦ `,k(w),` PP`]})}),(0,F.jsx)(t,{label:`firmware view`,onChange:_e,tabs:Z.map(e=>({...e,adornment:on[e.id]&&(0,F.jsx)(bt,{"aria-label":on[e.id]})})),value:Q}),(0,F.jsx)(ot,{swipe:$,renderPreview:e=>(0,F.jsxs)(F.Fragment,{children:[hn(e),(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:hn(Q)})]}),(0,F.jsx)(ae,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,F.jsx)(ut,{def:D?S.find(e=>e.id===D):null,onCancel:()=>ye(null),onConfirm:()=>{g.enterChallenge(D),ye(null)},state:h})]})})};export{Zt as KernelUpgrades,qt as PERKS_TABS,an as default};