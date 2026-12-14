import{$n as e,$r as t,An as n,Bn as r,Bt as i,C as a,Cn as o,Cr as s,D as c,E as l,Fr as u,Ft as d,Gn as ee,Gt as f,Hn as p,Hr as m,In as h,Ir as g,It as _,Ln as v,Lr as y,Lt as b,Mn as x,Nn as S,O as te,Ot as C,Pn as ne,Pr as re,Pt as ie,Qn as ae,Rn as oe,Rr as w,Rt as se,S as ce,Sn as le,Sr as T,T as ue,Tn as de,Tr as fe,Un as pe,Vr as me,Vt as he,Wn as ge,X as _e,Xn as ve,Xr as ye,Zn as be,_ as xe,_n as Se,an as Ce,bi as we,bn as Te,br as E,cn as Ee,cr as De,d as Oe,di as ke,dn as Ae,dr as D,er as je,f as Me,fi as Ne,gi as O,h as Pe,hi as k,hr as Fe,in as Ie,ir as Le,jn as Re,k as ze,kn as Be,ln as Ve,mr as He,nn as Ue,on as We,p as Ge,rn as Ke,rr as qe,sn as Je,sr as Ye,tn as Xe,tr as A,u as Ze,ui as Qe,un as $e,ur as et,v as j,vi as tt,vn as M,vr as nt,w as rt,wr as N,xi as it,yn as P,yr as at,zn as ot,zt as st}from"./index-DJpAa2lV.js";import{t as ct}from"./Switch-CASwyCmv.js";import{t as lt}from"./FactoryTab-D9rAcUvU.js";var F=fe(),ut=({game:e})=>{if(!be(e.state))return null;let t=!!e.buyMaxMode;return(0,F.jsx)(ct,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},dt=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,I=O(E)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ft=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],pt=({game:e})=>(0,F.jsx)(dt,{role:`group`,"aria-label":`buy mode`,children:ft.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,F.jsx)(I,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),mt=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,ht=O(E)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,gt=({value:e,onChange:t})=>(0,F.jsx)(mt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(y).map(n=>{let r=C[n],i=e===n;return(0,F.jsx)(ht,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),_t=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,vt=O(E)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,L=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],yt=({value:e,onChange:t})=>(0,F.jsx)(_t,{role:`group`,"aria-label":`sprint reward choice`,children:L.map(n=>{let r=e===n.id;return(0,F.jsx)(vt,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),R=it(we(),1),bt=O.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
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
`,z=O(Pe)`
  gap: 0.4rem;
`,B=O.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,V=O.div`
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
`,Ct=O.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,wt=({tier:e})=>(0,F.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,F.jsx)(N,{children:e.name}),(0,F.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=O.div`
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
`,Et=O.div`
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
`,Dt=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Ot=O.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,kt=O.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,At=O.div`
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
`,jt=O.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Mt=O.span`
  display: flex;
  gap: 4px;
`,Nt=O.button`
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
`,Pt=O.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ft=O.div`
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
`,H=O.span`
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
`,U=O.span`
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
`,It=O.div`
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
`,Lt=O.span`
  font-weight: 600;
  min-width: 0;
`,Rt=O.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,W=O.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,zt=O.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Bt=O.button`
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
`,Vt=O.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ht=O.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ut=O.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,G=O(E)`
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
`,Gt=(e,t)=>Math.min(100,Math.round(e/t*100)),Kt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=tt();return(0,F.jsxs)(Ht,{children:[(0,F.jsx)(Wt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,F.jsxs)(F.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,F.jsx)(N,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=tt();return(0,F.jsxs)(Wt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:c,label:l,progressLabel:u})=>(0,F.jsxs)(G,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Gt(r,n),$progressColor:t,children:[(0,F.jsx)(T,{children:c}),(0,F.jsx)(s,{children:l}),(0,F.jsx)(N,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),qt=O(ct)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:ee,subText:f,lockedBadge:p,lockedAction:m,ownedBadge:h,ownedAction:g})=>{let _=`${a} ${c?`active`:`paused`}`,v=s?g:m;return(0,F.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:ee,children:[(0,F.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,F.jsxs)(Lt,{children:[s&&l&&!i&&(0,F.jsx)(N,{role:`img`,"aria-label":_,children:c?`active `:`paused `}),i&&(s&&l?(0,F.jsx)(W,{$dimmed:!c,role:`img`,"aria-label":_,title:d,children:i}):(0,F.jsx)(Rt,{children:i})),o]}),s&&f&&(0,F.jsx)(H,{$wide:!t,children:f}),r&&(v||!t&&s&&l)&&(0,F.jsx)(U,{$narrow:t,children:v}),s&&l&&(0,F.jsx)(qt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&h,!s&&p]}),!r&&v&&(0,F.jsx)(It,{$narrow:t,children:v})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=O.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=O.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=O(E)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Qt({game:e}){let{state:n,actions:r}=e,i=tt(),a=n.eons?.balance??0,s=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:o})=>(0,F.jsx)(q,{ariaLabel:e,color:i.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${D(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:a,progressLabel:o}),c=e=>`${D(e*100)}%/s`,l=n.hyperscalerCount??0,u=M(n,`hyperscalerEfficiency`),d=A(n,`hyperscalerEfficiency`),ee=w,f=e=>ee+e*t,p=Se(`hyperscalerEfficiency`,u),m=M(n,`eonAmplifier`),h=A(n,`eonAmplifier`),g=Se(`eonAmplifier`,m),v=!!n.eonsUpgrades?.autoHyperscalerUnlocked,y=n.eonsUpgrades?.autoHyperscalerEnabled??!0,x=o(l);return(0,F.jsxs)(z,{"aria-label":`kernels category`,children:[(0,F.jsx)(B,{children:`Kernel upgrades`}),(0,F.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${c(f(u))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${l} owned · +${c(f(u))} each`,children:s({ariaLabel:`Buy hyperscaler for ${D(x)} Kernels`,cost:x,disabled:!st(n),onClick:r.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,F.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${c(t)} per second to every hyperscaler. Level ${u} of ${ye.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:d?`Level ${u} (max)`:`+${c(f(u))} → +${c(f(u+1))} each`,children:d?(0,F.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):s({ariaLabel:`Buy hyperscaler efficiency for ${D(p)} Kernels`,cost:p,disabled:!b(n,`hyperscalerEfficiency`),onClick:()=>r.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,F.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${m} of ${ye.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:h?`${D(P(n))} Kernels per Reboot (max)`:`${D(P(n))} → ${D(P({...n,eonsUpgrades:{...n.eonsUpgrades,eonAmplifierLevel:m+1}}))} Kernels per Reboot`,children:h?(0,F.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):s({ariaLabel:`Buy kernel amplifier for ${D(g)} Kernels`,cost:g,disabled:!b(n,`eonAmplifier`),onClick:()=>r.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,F.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:v?null:`Buys hyperscalers for you`,children:v?(0,F.jsx)(qt,{$on:y,"aria-label":`Auto Hyperscaler`,"aria-pressed":y,onClick:()=>r.setAutoHyperscalerEnabled(!y),title:`${y?`Pause`:`Resume`} Auto Hyperscaler`}):s({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!_(n),onClick:r.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var $t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),nn=e=>`${Number((e/3600).toFixed(1))}h`,rn=e=>{let t=S(e+1);if(t>1)return`${D(S(e))} → ${D(t)} PP per extra digit`;let[n,r]=[x(e),x(e+1)];return`1 PP per ${D(n)} → ${D(r)} extra digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=j(e??n,{title:n});return(0,F.jsxs)(V,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,F.jsxs)(zt,{children:[(0,F.jsx)(Lt,{children:(0,F.jsxs)(Bt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,F.jsx)(Rt,{children:t}),n]})}),r&&(0,F.jsx)(Ut,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,F.jsxs)(X,{"aria-label":`${n} description`,children:[r&&(0,F.jsx)(an,{children:r}),(0,F.jsx)(Z,{children:i})]}):(0,F.jsx)(Vt,{"aria-label":`${n} description`,children:i}))]})},X=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,an=O.p`
  font-weight: 600;
  margin: 0;
`,Z=O.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,on=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Q=({game:t,ref:o,onTabChange:s,tabletSinglePage:_=!1,fullScreens:y=!1})=>{let{state:b,actions:x}=t,S=tt(),{purge:C}=b,w=C.points??0,T=C.count??0,fe=b.era?.count??0,ye=T===0,Se=Le(b),[we,O]=(0,R.useState)(`automation`),[Pe,k]=(0,R.useState)(null),A=Ye(b),j=b.prestigeDoublePpLevel??0,M=Re(j),it=!ye&&w>=M,P=!b.prestigeSpeedBonusUnlocked&&w>=1,st=ne(T,!0),ct=!b.playtimeBonusUnlocked&&w>=100,dt=ot(b),I=r(dt),ft=nn(de(b)),mt=nn(de({...b,sleepModeCapLevel:dt+1})),ht=nn(Qe),_t=!b.cacheWarmUnlocked&&w>=20,vt=Ae(b),L=v(b),V=h(b),H=C.dividend?.level??0,U=He(C.dividend),It=U===null?H:H+1,{amount:Rt,interval:W}=Fe(C.dividend,Math.max(1,H)),zt=e=>Math.round(e*100/10),Bt=A?`Paused in Challenge`:W>0?`+${D(Rt)} PP every ${W<60?`${D(W)}s`:f(W)}`:`Complete a timed Purge`,Vt=n({...b,playtimeBonusUnlocked:!0}),Ht=m.some(e=>!!b.intro?.[e.autoFlagField]),Ut=b.computeAutoChargeEnabled??!0,G=b.intro?.computeAutoBoostEnabled??!0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},qt=Gt(on,e=>e.owned(b)),Qt=Gt(Ne,e=>(b.autobuyers?.[e.id]??null)!==null||!!b.tierTickspeedAutobuyer?.[e.id]),X=T>=1||fe>=1,an=be(b),Z=[...Jt.filter(e=>e.id===`automation`?X||Ht:X||an)],Q=Z.some(e=>e.id===we)?we:Z[0]?.id;(0,R.useEffect)(()=>(s?.(Q),()=>s?.(null)),[s,Q]);let $=Oe(Z,Q,O,{inner:!0,dark:S.mode===`dark`});(0,R.useImperativeHandle)(o,()=>({cycleTab(){Z.length<2||O(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let sn={automation:c(b)&&`automation perk available`,prestige:te(b)&&`prestige perk available`},cn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,F.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Se||w<t,icon:`⏫`,label:r??`${D(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),ln=e=>ae(b,e.id)?(0,F.jsxs)(E,{"aria-label":`Start challenge ${ie(e)} to unlock ${e.target} speed upgrades${A?` (disabled: another challenge is active)`:``}`,disabled:!!A,onClick:()=>k(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,F.jsxs)(E,{"aria-label":`Challenge ${e.id} ${d(e).toLowerCase()}`,disabled:!0,title:d(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),un=(e,t)=>{let n=De(e,t);return n&&!et(b,n.id)?n:null},dn=Ne.every(e=>{let t=b.autobuyerIntervalLevels?.[e.id]??0,n=b.tierTickspeedIntervalLevels?.[e.id]??0;return(b.autobuyers[e.id]??null)!==null&&!!b.tierTickspeedAutobuyer?.[e.id]&&t>=We(e.id)&&n>=pe()&&!un(`tierTickspeed`,e.id)&&!un(`tierAutobuyer`,e.id)}),fn=()=>{let e=Xe(b),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:u,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:re,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,F.jsx)(F.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,F.jsxs)(Yt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,F.jsx)(Zt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>x.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,F.jsx)(Xt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,F.jsx)(Zt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>x.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,F.jsxs)(St,{"aria-label":`automation firmware page`,children:[X&&(0,F.jsxs)(z,{"aria-label":`global automation category`,children:[(0,F.jsx)(B,{children:`Global Automation`}),(0,F.jsx)(Ct,{children:qt.map(e=>{let t=e.owned(b),n=e.enabled(b),r=ve(b,e.key),i=b.automationIntervalLevels?.[e.key]??0,a=i>=Ee(e.key),o=$e(e.key,i),s=De(`global`,e.key),c=s&&!et(b,s.id)?s:null;return(0,F.jsx)(J,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,F.jsx)(Kt,{current:T,milestone:le(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>x[e.setEnabled](!n),owned:t,ownedAction:r?c?ln(c):cn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${D(o)} Purge Points — interval ×0.9`,onClick:()=>x.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?en(Ve(b,e.key)*1e3):null,title:r&&a?`${e.name}: every ${$t(Ve(b,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),b.autoPurge!=null&&fn()]}),X&&(0,F.jsxs)(z,{"aria-label":`tier autobuyers category`,children:[(0,F.jsx)(B,{children:`Tier Autobuyers`}),dn?(0,F.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Ne.map((e,t)=>{let n=b.autobuyersEnabled?.[e.id]??!0,r=b.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,F.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,F.jsx)(jt,{$color:S.tierAccents[t%S.tierAccents.length],children:(0,F.jsx)(wt,{tier:e})}),(0,F.jsxs)(Mt,{children:[(0,F.jsx)(N,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,F.jsx)(N,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>x.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,F.jsxs)(Dt,{children:[(0,F.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,F.jsx)(`span`,{children:`Tier`}),(0,F.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,F.jsx)(`span`,{children:`🤖 Buy`})]}),Qt.map((e,t)=>{let n=(b.autobuyers[e.id]??null)!==null,r=b.autobuyersEnabled?.[e.id]??!0,i=Je(e.id),a=b.autobuyerIntervalLevels?.[e.id]??0,o=a>=We(e.id),s=a>=Ke(e.id),c=n?Ue(b,e.id):1,l=Ce(a,e.id),u=b.tierTickspeedAutobuyer?.[e.id]??!1,d=b.tierTickspeedAutobuyerEnabled?.[e.id]??!0,f=b.tierTickspeedIntervalLevels?.[e.id]??0,m=f>=pe(),h=ee(f,e.id),g=un(`tierTickspeed`,e.id),_=un(`tierAutobuyer`,e.id);return(0,F.jsxs)(Et,{$accent:S.tierAccents[t%S.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,F.jsx)(wt,{tier:e}),(0,F.jsx)(J,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:d,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(Kt,{current:T,milestone:p(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!d),owned:u,ownedAction:g?ln(g):cn({maxed:m,cost:h,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${f+1} for ${D(h)} Purge Points — interval ×0.9`,onClick:()=>x.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:u&&!m?en(ge(b,e.id)*1e3):null,title:u&&m?`${e.name} tickspeed autobuyer: every ${$t(ge(b,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,F.jsx)(J,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,F.jsx)(Kt,{current:T,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>x.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:_?ln(_):cn({maxed:o,cost:l,ariaLabel:s?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${D(l)} Purge Points — doubles levels bought per attempt to up to ${c*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${D(l)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>x.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:s?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?c>1?`×${c}`:en(Ie(b,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${$t(Ie(b,e.id)*1e3)} · ${c}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Ht&&(0,F.jsxs)(z,{"aria-label":`power automation category`,children:[(0,F.jsx)(B,{children:`Power Automation`}),(0,F.jsxs)(Ct,{children:[Ht&&(0,F.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>x.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,F.jsx)(J,{ariaLabel:`auto boost row`,enabled:G,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>x.setComputeAutoBoostEnabled(!G),owned:!0,statusTitle:G?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,F.jsxs)(Tt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,F.jsx)(Ft,{children:(0,F.jsx)(Lt,{children:`Preset for spent Sprint rewards`})}),(0,F.jsx)(gt,{onChange:x.setComputeAutoBoostType,value:b.intro.computeAutoBoostType??`standard`})]})]})]}),b.computeFlops?.pageUnlocked&&(0,F.jsxs)(z,{"aria-label":`compute autobuyers category`,children:[(0,F.jsx)(B,{children:`Compute Autobuyers`}),(0,F.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:me.map(e=>{let t=(b.computeFlopsAutobuyers?.[e.id]??null)!==null,n=b.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=Te(e.id);return(0,F.jsxs)(At,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,F.jsx)(jt,{$dimmed:!t,children:(0,F.jsx)(wt,{tier:e})}),t?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(N,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,F.jsx)(Nt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>x.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,F.jsx)(Pt,{children:(0,F.jsx)(Kt,{current:fe,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,F.jsxs)(St,{"aria-label":`prestige firmware page`,children:[X&&(0,F.jsxs)(z,{"aria-label":`purge points category`,children:[(0,F.jsx)(B,{children:`Purge Points`}),[[b.prestigeSpeedBonusUnlocked?null:1,(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:b.prestigeSpeedBonusUnlocked?`Production ×${tn(st)}`:`Production ×1 → ×${tn(st)}`,children:b.prestigeSpeedBonusUnlocked?(0,F.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,F.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!P,icon:`🔓`,label:`${D(1)} PP`,onClick:x.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[I,(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${ht}: ${ke.map(e=>D(e)).join(` / `)} PP, up to ${nn(86400)}.`,icon:`😴`,name:`Sleep mode`,value:I===null?`Time away: up to ${ft}`:`Time away: up to ${ft} → ${mt}`,children:I===null?(0,F.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,F.jsx)(q,{ariaLabel:`Buy Sleep mode level ${dt+1} for ${D(I)} Purge Points — +${ht} of time away`,color:`#a78bfa`,cost:I,disabled:w<I,icon:`⏫`,label:`${D(I)} PP`,onClick:x.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[M,(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:rn(j),children:(0,F.jsx)(q,{ariaLabel:`Buy Compression level ${j+1} for ${D(M)} Purge Points — ${j<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:M,disabled:!it,icon:`⏫`,label:`${D(M)} PP`,onClick:x.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,oe,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,Be,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=at(b,e),o=nt(b,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,F.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,F.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${D(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!se(b,e),icon:`⏫`,label:`${D(o)} PP`,onClick:()=>x.buyFactoryTuning(e),points:w,progressLabel:`${t} PP progress`})},e)]}),[V,(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:L?`${L} completed at start`:`Skip the first Scale Up`,children:V===null?(0,F.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,F.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${L+1} for ${D(V)} Purge Points`,color:S.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:V,disabled:!he(b),icon:`⏩`,label:`${D(V)} PP`,onClick:x.buyScaleUpHeadStart,points:w,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,H>0&&(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Level 1 is free at 16 lifetime Purges. Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${zt(Math.max(1,H))}% · ${Bt}`,children:U===null?(0,F.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,F.jsx)(q,{ariaLabel:`Buy Purge Dividend ${zt(It)}% for ${D(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!i(b),icon:`🔓`,label:`${D(U)} PP`,onClick:x.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[b.cacheWarmUnlocked?null:20,(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${vt.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:b.cacheWarmUnlocked?`Runs start with ${vt.symbol} level 1 done`:`Start runs with ${vt.symbol} level 1 done`,children:b.cacheWarmUnlocked?(0,F.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,F.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!_t,icon:`🔓`,label:`${D(20)} PP`,onClick:x.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[b.playtimeBonusUnlocked?null:100,(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:b.playtimeBonusUnlocked?`Production ×${tn(Vt)}`:`+1% production per hour played`,children:b.playtimeBonusUnlocked?(0,F.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,F.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!ct,icon:`🔓`,label:`${D(100)} PP`,onClick:x.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(b.autoPurge!=null||qe(b))&&(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:qe(b)?null:`Keep producing past 1 Googol Bytes`,children:qe(b)?(0,F.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,F.jsx)(Wt,{$color:S.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,F.jsxs)(z,{"aria-label":`purchasing category`,children:[(0,F.jsx)(B,{children:`Purchasing`}),(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,F.jsx)(pt,{game:t})}),(an||X)&&(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:be(b)?null:`Locked: earn the Click fast, buy max achievement`,children:be(b)?(0,F.jsx)(ut,{game:t}):null})]}),e(b)&&je(b)&&(0,F.jsxs)(z,{"aria-label":`sprint rewards category`,children:[(0,F.jsx)(B,{children:`Sprints`}),(0,F.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,F.jsx)(yt,{onChange:x.setTrialRewardChoice,value:_e(b)})})]})]}),hn=Q!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=y?l(b):null,vn=(e,t=!1)=>{let n=Z.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Ze(Z,e,t);return n&&{...n,title:n.label}},i=Z.findIndex(t=>t.id===e),o={currentAttention:_n[e],previousAttention:ze(_n,Z.slice(0,i).map(e=>e.id)),nextAttention:ze(_n,Z.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:$.navigateAdjacent,focusSource:!t&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,F.jsx)(a.Provider,{value:o,children:(0,F.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,F.jsx)(ce,{title:n.label,icon:n.icon,children:X&&(0,F.jsxs)(rt,{"aria-label":`purge points display`,children:[`✦ `,D(w),` PP`]})}),gn(e),t&&(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,F.jsx)(xe,{enabled:_&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,F.jsxs)(bt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[y?(0,F.jsx)(Ge,{swipe:$,renderPreview:e=>vn(e,!0),children:vn(Q)}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(ce,{title:`Firmware Upgrades`,children:X&&(0,F.jsxs)(rt,{"aria-label":`purge points display`,children:[`✦ `,D(w),` PP`]})}),(0,F.jsx)(ue,{label:`firmware view`,onChange:O,tabs:Z.map(e=>({...e,adornment:sn[e.id]&&(0,F.jsx)(xt,{"aria-label":sn[e.id]})})),value:Q}),(0,F.jsx)(Ge,{swipe:$,renderPreview:e=>(0,F.jsxs)(F.Fragment,{children:[gn(e),(0,F.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Q)})]}),(0,F.jsx)(Me,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,F.jsx)(lt,{def:Pe?g.find(e=>e.id===Pe):null,onCancel:()=>k(null),onConfirm:()=>{x.enterChallenge(Pe),k(null)},state:b})]})})};export{Qt as KernelUpgrades,Jt as PERKS_TABS,Q as default};