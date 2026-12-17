import{$n as e,$r as t,An as n,B as r,Br as i,Ci as a,Cr as o,Di as s,Ei as c,F as l,Fi as u,Fn as d,Fr as f,G as p,Gr as m,In as h,Ir as g,Jn as _,K as v,L as y,Ln as b,M as x,Mn as ee,Mr as te,N as ne,Nn as re,Nr as ie,P as ae,Pn as oe,Pr as se,Q as ce,Ri as S,Rn as le,Si as C,Sr as ue,Tr as de,Vn as fe,W as pe,X as me,Xi as he,Xn as w,Xr as T,Xt as E,Y as ge,Yi as _e,Yn as D,Yr as ve,Z as ye,Zi as be,Zn as xe,_r as Se,aa as Ce,ai as O,an as we,bi as Te,bn as Ee,bt as De,ci as Oe,cr as ke,dn as Ae,dr as k,ei as je,fn as Me,fr as Ne,gr as Pe,hn as Fe,hr as Ie,ia as A,ii as Le,jn as Re,jr as ze,li as j,lr as Be,mn as Ve,na as M,oa as N,on as He,pn as Ue,q as We,qr as Ge,ri as Ke,rr as qe,si as Je,sr as Ye,ta as P,tr as F,ui as Xe,un as Ze,ur as I,vr as Qe,wr as $e,xi as et,yi as tt,yr as nt,z as rt,zn as it,zr as at}from"./index-DFog-QgK.js";import{t as ot}from"./Switch-EJYXZF2Y.js";import{t as st}from"./FactoryTab-DuXgQShF.js";var L=Xe(),ct=({game:e})=>{if(!te(e.state))return null;let t=!!e.buyMaxMode;return(0,L.jsx)(ot,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},lt=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,R=M(O)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&P`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ut=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],dt=({game:e})=>(0,L.jsx)(lt,{role:`group`,"aria-label":`buy mode`,children:ut.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,L.jsx)(R,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ft=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,pt=M(O)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&P`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,mt=({value:e,onChange:t})=>(0,L.jsx)(ft,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(C).map(n=>{let r=E[n],i=e===n;return(0,L.jsx)(pt,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),ht=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,gt=M(O)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&P`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],vt=({value:e,onChange:t})=>(0,L.jsx)(ht,{role:`group`,"aria-label":`sprint reward choice`,children:_t.map(n=>{let r=e===n.id;return(0,L.jsx)(gt,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),yt=N(Ce(),1),bt=M.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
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
`,z=M(y)`
  gap: 0.4rem;
`,B=M.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,V=M.div`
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
`,H=M.span`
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
`,U=M.span`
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
`,It=M.div`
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
`,W=M.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,zt=M.span`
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
`,Vt=M.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ht=M.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ut=M.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Wt=M(O)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Gt=M.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Kt=(e,t)=>Math.min(100,Math.round(e/t*100)),qt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=A();return(0,L.jsxs)(Ht,{children:[(0,L.jsx)(Gt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,L.jsxs)(L.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,L.jsx)(j,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=A();return(0,L.jsxs)(Gt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,L.jsxs)(Wt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Kt(r,n),$progressColor:t,children:[(0,L.jsx)(Je,{children:s}),(0,L.jsx)(Oe,{children:c}),(0,L.jsx)(j,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Jt=M(ot)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,q=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,L.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,L.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,L.jsxs)(Lt,{children:[s&&l&&!i&&(0,L.jsx)(j,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,L.jsx)(W,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,L.jsx)(Rt,{children:i})),o]}),s&&p&&(0,L.jsx)(H,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,L.jsx)(U,{$narrow:t,children:y}),s&&l&&(0,L.jsx)(Jt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,L.jsx)(It,{$narrow:t,children:y})]})},Yt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Xt=M.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Zt=M.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Qt=M(O)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function $t({game:e}){let{state:t,actions:n}=e,r=A(),i=t.eons?.balance??0,o=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,L.jsx)(K,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${T(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),s=e=>`${T(e*100)}%/s`,c=t.hyperscalerCount??0,l=D(t,`hyperscalerEfficiency`),d=g(t,`hyperscalerEfficiency`),f=a,p=e=>f+e*S,m=_(`hyperscalerEfficiency`,l),h=D(t,`eonAmplifier`),v=g(t,`eonAmplifier`),y=_(`eonAmplifier`,h),b=!!t.eonsUpgrades?.autoHyperscalerUnlocked,x=t.eonsUpgrades?.autoHyperscalerEnabled??!0,ee=F(c);return(0,L.jsxs)(z,{"aria-label":`kernels category`,children:[(0,L.jsx)(B,{children:`Kernel upgrades`}),(0,L.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${s(p(l))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${c} owned · +${s(p(l))} each`,children:o({ariaLabel:`Buy hyperscaler for ${T(ee)} Kernels`,cost:ee,disabled:!Ue(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,L.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${s(S)} per second to every hyperscaler. Level ${l} of ${u.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:d?`Level ${l} (max)`:`+${s(p(l))} → +${s(p(l+1))} each`,children:d?(0,L.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):o({ariaLabel:`Buy hyperscaler efficiency for ${T(m)} Kernels`,cost:m,disabled:!Ae(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,L.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${h} of ${u.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:v?`${T(w(t))} Kernels per Reboot (max)`:`${T(w(t))} → ${T(w({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:h+1}}))} Kernels per Reboot`,children:v?(0,L.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):o({ariaLabel:`Buy kernel amplifier for ${T(y)} Kernels`,cost:y,disabled:!Ae(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,L.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:b?null:`Buys hyperscalers for you`,children:b?(0,L.jsx)(Jt,{$on:x,"aria-label":`Auto Hyperscaler`,"aria-pressed":x,onClick:()=>n.setAutoHyperscalerEnabled(!x),title:`${x?`Pause`:`Resume`} Auto Hyperscaler`}):o({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!Ze(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var en=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,tn=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,nn=e=>String(Number(e.toFixed(2))),rn=e=>`${Number((e/3600).toFixed(1))}h`,an=e=>{let t=k(e+1);if(t>1)return`${T(k(e))} → ${T(t)} PP per extra digit`;let[n,r]=[I(e),I(e+1)];return`1 PP per ${T(n)} → ${T(r)} extra digit${r===1?``:`s`}`},J=({ariaLabel:e,icon:t,name:n,value:i,details:a,onOpen:o,children:s})=>{let c=r(e??n,{title:n});return(0,L.jsxs)(V,{$selected:c.wide&&c.open,"aria-label":e,children:[(0,L.jsxs)(zt,{children:[(0,L.jsx)(Lt,{children:(0,L.jsxs)(Bt,{"aria-controls":c.controls,"aria-expanded":c.open,"aria-label":`${n} details`,onClick:e=>{c.open||o?.(),c.toggle(e)},type:`button`,children:[(0,L.jsx)(Rt,{children:t}),n]})}),i&&(0,L.jsx)(Ut,{"aria-label":`${n} value`,children:i})]}),s,c.render(c.wide?(0,L.jsxs)(Y,{"aria-label":`${n} description`,children:[i&&(0,L.jsx)(on,{children:i}),(0,L.jsx)(X,{children:a})]}):(0,L.jsx)(Vt,{"aria-label":`${n} description`,children:a}))]})},Y=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,on=M.p`
  font-weight: 600;
  margin: 0;
`,X=M.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,sn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:r,ref:a,onTabChange:u,tabletSinglePage:g=!1,fullScreens:_=!1})=>{let{state:y,actions:S}=r,C=A(),{purge:w}=y,E=w.points??0,D=w.count??0,Ce=y.era?.count??0,Oe=D===0,Ae=i(y),[k,M]=(0,yt.useState)(`automation`),[N,Ue]=(0,yt.useState)(null),Je=m(y),P=y.prestigeDoublePpLevel??0,F=Be(P),Xe=!Oe&&E>=F,Ze=!y.prestigeSpeedBonusUnlocked&&E>=1,I=Ne(D,!0),ot=!y.playtimeBonusUnlocked&&E>=100,lt=Qe(y),R=nt(lt),ut=rn(qe(y)),ft=rn(qe({...y,sleepModeCapLevel:lt+1})),pt=rn(_e),ht=!y.cacheWarmUnlocked&&E>=20,gt=fe(y),_t=Pe(y),V=Ie(y),H=w.dividend?.level??0,U=t(w.dividend),It=U===null?H:H+1,{amount:Rt,interval:W}=je(w.dividend,Math.max(1,H)),zt=e=>Math.round(e*100/10),Bt=Je?`Paused in Challenge`:W>0?`+${T(Rt)} PP every ${W<60?`${T(W)}s`:Ee(W)}`:`Complete a timed Purge`,Vt=ke({...y,playtimeBonusUnlocked:!0}),Ht=s.some(e=>!!y.intro?.[e.autoFlagField]),Ut=y.computeAutoChargeEnabled??!0,Wt=y.intro?.computeAutoBoostEnabled??!0,Kt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Jt=Kt(sn,e=>e.owned(y)),$t=Kt(be,e=>(y.autobuyers?.[e.id]??null)!==null||!!y.tierTickspeedAutobuyer?.[e.id]),Y=D>=1||Ce>=1,on=te(y),X=[...Yt.filter(e=>e.id===`automation`?Y||Ht:Y||on)],Z=X.some(e=>e.id===k)?k:X[0]?.id;(0,yt.useEffect)(()=>(u?.(Z),()=>u?.(null)),[u,Z]);let Q=ne(X,Z,M,{inner:!0,dark:C.mode===`dark`});(0,yt.useImperativeHandle)(a,()=>({cycleTab(){X.length<2||M(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let cn={automation:me(y)&&`automation perk available`,prestige:ye(y)&&`prestige perk available`},ln=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,L.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Ae||E<t,icon:`⏫`,label:r??`${T(t)} PP`,onClick:i,points:E,progressLabel:a,title:o}),un=e=>ie(y,e.id)?(0,L.jsxs)(O,{"aria-label":`Start challenge ${we(e)} to unlock ${e.target} speed upgrades${Je?` (disabled: another challenge is active)`:``}`,disabled:!!Je,onClick:()=>Ue(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,L.jsxs)(O,{"aria-label":`Challenge ${e.id} ${He(e).toLowerCase()}`,disabled:!0,title:He(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),$=(e,t)=>{let n=Ge(e,t);return n&&!ve(y,n.id)?n:null},dn=be.every(e=>{let t=y.autobuyerIntervalLevels?.[e.id]??0,n=y.tierTickspeedIntervalLevels?.[e.id]??0;return(y.autobuyers[e.id]??null)!==null&&!!y.tierTickspeedAutobuyer?.[e.id]&&t>=d(e.id)&&n>=o()&&!$(`tierTickspeed`,e.id)&&!$(`tierAutobuyer`,e.id)}),fn=()=>{let e=n(y),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},r=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:Te,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:tt,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,L.jsx)(L.Fragment,{children:r.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,L.jsxs)(Xt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,L.jsx)(Qt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>S.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,L.jsx)(Zt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,L.jsx)(Qt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>S.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,L.jsxs)(St,{"aria-label":`automation firmware page`,children:[Y&&(0,L.jsxs)(z,{"aria-label":`global automation category`,children:[(0,L.jsx)(B,{children:`Global Automation`}),(0,L.jsx)(Ct,{children:Jt.map(t=>{let n=t.owned(y),r=t.enabled(y),i=ze(y,t.key),a=y.automationIntervalLevels?.[t.key]??0,o=a>=b(t.key),s=it(t.key,a),c=Ge(`global`,t.key),l=c&&!ve(y,c.id)?c:null;return(0,L.jsx)(q,{ariaLabel:`${t.name.toLowerCase()} row`,enabled:r,icon:t.icon,inlineAction:!0,label:t.name.replace(/^Auto /,``),lockedBadge:(0,L.jsx)(qt,{current:D,milestone:e(t.key),progressLabel:`${t.name} unlock milestone progress`,subject:t.name,unit:`Purge`}),name:t.name,onToggle:()=>S[t.setEnabled](!r),owned:n,ownedAction:i?l?un(l):ln({maxed:o,cost:s,ariaLabel:`Upgrade ${t.name} speed to level ${a+1} for ${T(s)} Purge Points — interval ×0.9`,onClick:()=>S.buyAutomationIntervalUpgrade(t.key),progressLabel:`${t.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:t.statusTitle?.(r),subText:i&&!o?tn(le(y,t.key)*1e3):null,title:i&&o?`${t.name}: every ${en(le(y,t.key)*1e3)} (max)`:void 0,toggleLabel:`${t.name} automation`},t.key)})}),y.autoPurge!=null&&fn()]}),Y&&(0,L.jsxs)(z,{"aria-label":`tier autobuyers category`,children:[(0,L.jsx)(B,{children:`Tier Autobuyers`}),dn?(0,L.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:be.map((e,t)=>{let n=y.autobuyersEnabled?.[e.id]??!0,r=y.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,L.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,L.jsx)(jt,{$color:C.tierAccents[t%C.tierAccents.length],children:(0,L.jsx)(wt,{tier:e})}),(0,L.jsxs)(Mt,{children:[(0,L.jsx)(j,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,L.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,L.jsx)(j,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,L.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>S.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,L.jsxs)(Dt,{children:[(0,L.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,L.jsx)(`span`,{children:`Tier`}),(0,L.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,L.jsx)(`span`,{children:`🤖 Buy`})]}),$t.map((e,t)=>{let n=(y.autobuyers[e.id]??null)!==null,r=y.autobuyersEnabled?.[e.id]??!0,i=h(e.id),a=y.autobuyerIntervalLevels?.[e.id]??0,s=a>=d(e.id),c=a>=ee(e.id),l=n?Re(y,e.id):1,u=oe(a,e.id),f=y.tierTickspeedAutobuyer?.[e.id]??!1,p=y.tierTickspeedAutobuyerEnabled?.[e.id]??!0,m=y.tierTickspeedIntervalLevels?.[e.id]??0,g=m>=o(),_=de(m,e.id),v=$(`tierTickspeed`,e.id),b=$(`tierAutobuyer`,e.id);return(0,L.jsxs)(Et,{$accent:C.tierAccents[t%C.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,L.jsx)(wt,{tier:e}),(0,L.jsx)(q,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:p,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(qt,{current:D,milestone:ue(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!p),owned:f,ownedAction:v?un(v):ln({maxed:g,cost:_,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${m+1} for ${T(_)} Purge Points — interval ×0.9`,onClick:()=>S.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:f&&!g?tn($e(y,e.id)*1e3):null,title:f&&g?`${e.name} tickspeed autobuyer: every ${en($e(y,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,L.jsx)(q,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(qt,{current:D,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>S.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:b?un(b):ln({maxed:s,cost:u,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${T(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${T(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>S.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?l>1?`×${l}`:tn(re(y,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${en(re(y,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Ht&&(0,L.jsxs)(z,{"aria-label":`power automation category`,children:[(0,L.jsx)(B,{children:`Power Automation`}),(0,L.jsxs)(Ct,{children:[Ht&&(0,L.jsx)(q,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>S.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,L.jsx)(q,{ariaLabel:`auto boost row`,enabled:Wt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>S.setComputeAutoBoostEnabled(!Wt),owned:!0,statusTitle:Wt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,L.jsxs)(Tt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,L.jsx)(Ft,{children:(0,L.jsx)(Lt,{children:`Preset for spent Sprint rewards`})}),(0,L.jsx)(mt,{onChange:S.setComputeAutoBoostType,value:y.intro.computeAutoBoostType??`standard`})]})]})]}),y.computeFlops?.pageUnlocked&&(0,L.jsxs)(z,{"aria-label":`compute autobuyers category`,children:[(0,L.jsx)(B,{children:`Compute Autobuyers`}),(0,L.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:c.map(e=>{let t=(y.computeFlopsAutobuyers?.[e.id]??null)!==null,n=y.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=xe(e.id);return(0,L.jsxs)(At,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,L.jsx)(jt,{$dimmed:!t,children:(0,L.jsx)(wt,{tier:e})}),t?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(j,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,L.jsx)(Nt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>S.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,L.jsx)(Pt,{children:(0,L.jsx)(qt,{current:Ce,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,L.jsxs)(St,{"aria-label":`prestige firmware page`,children:[Y&&(0,L.jsxs)(z,{"aria-label":`purge points category`,children:[(0,L.jsx)(B,{children:`Purge Points`}),[[y.prestigeSpeedBonusUnlocked?null:1,(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:y.prestigeSpeedBonusUnlocked?`Production ×${nn(I)}`:`Production ×1 → ×${nn(I)}`,children:y.prestigeSpeedBonusUnlocked?(0,L.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,L.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!Ze,icon:`🔓`,label:`${T(1)} PP`,onClick:S.buyPrestigeSpeedBonus,points:E,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[R,(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${pt}: ${he.map(e=>T(e)).join(` / `)} PP, up to ${rn(86400)}.`,icon:`😴`,name:`Sleep mode`,value:R===null?`Time away: up to ${ut}`:`Time away: up to ${ut} → ${ft}`,children:R===null?(0,L.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,L.jsx)(K,{ariaLabel:`Buy Sleep mode level ${lt+1} for ${T(R)} Purge Points — +${pt} of time away`,color:`#a78bfa`,cost:R,disabled:E<R,icon:`⏫`,label:`${T(R)} PP`,onClick:S.buySleepModeCapUpgrade,points:E,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[F,(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:an(P),children:(0,L.jsx)(K,{ariaLabel:`Buy Compression level ${P+1} for ${T(F)} Purge Points — ${P<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:F,disabled:!Xe,icon:`⏫`,label:`${T(F)} PP`,onClick:S.buyPrestigeDoublePp,points:E,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Se,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,Ye,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=Le(y,e),o=Ke(y,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,L.jsx)(G,{icon:n,name:t,title:`${t} at its maximum`}):(0,L.jsx)(K,{ariaLabel:`Buy ${t} level ${a+1} for ${T(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Me(y,e),icon:`⏫`,label:`${T(o)} PP`,onClick:()=>S.buyFactoryTuning(e),points:E,progressLabel:`${t} PP progress`})},e)]}),[V,(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply in Challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:_t?`${_t} completed at start`:`Skip the first Scale Up`,children:V===null?(0,L.jsx)(G,{icon:`⏩`,name:`Scale Up Head Start`}):(0,L.jsx)(K,{ariaLabel:`Buy Scale Up Head Start level ${_t+1} for ${T(V)} Purge Points`,color:C.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:V,disabled:!Fe(y),icon:`⏩`,label:`${T(V)} PP`,onClick:S.buyScaleUpHeadStart,points:E,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,H>0&&(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Level 1 is free at 16 lifetime Purges. Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${zt(Math.max(1,H))}% · ${Bt}`,children:U===null?(0,L.jsx)(G,{icon:`📈`,name:`Purge Dividend`}):(0,L.jsx)(K,{ariaLabel:`Buy Purge Dividend ${zt(It)}% for ${T(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!Ve(y),icon:`🔓`,label:`${T(U)} PP`,onClick:S.buyPurgeDividend,points:E,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[y.cacheWarmUnlocked?null:20,(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${gt.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:y.cacheWarmUnlocked?`Runs start with ${gt.symbol} level 1 done`:`Start runs with ${gt.symbol} level 1 done`,children:y.cacheWarmUnlocked?(0,L.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,L.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!ht,icon:`🔓`,label:`${T(20)} PP`,onClick:S.buyCacheWarm,points:E,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[y.playtimeBonusUnlocked?null:100,(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:y.playtimeBonusUnlocked?`Production ×${nn(Vt)}`:`+1% production per hour played`,children:y.playtimeBonusUnlocked?(0,L.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,L.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!ot,icon:`🔓`,label:`${T(100)} PP`,onClick:S.buyPlaytimeBonus,points:E,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(y.autoPurge!=null||at(y))&&(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:at(y)?null:`Keep producing past 1 Googol Bytes`,children:at(y)?(0,L.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,L.jsx)(Gt,{$color:C.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,L.jsxs)(z,{"aria-label":`purchasing category`,children:[(0,L.jsx)(B,{children:`Purchasing`}),(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,L.jsx)(dt,{game:r})}),(on||Y)&&(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:te(y)?null:`Locked: earn the Click fast, buy max achievement`,children:te(y)?(0,L.jsx)(ct,{game:r}):null})]}),se(y)&&f(y)&&(0,L.jsxs)(z,{"aria-label":`sprint rewards category`,children:[(0,L.jsx)(B,{children:`Sprints`}),(0,L.jsx)(J,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,L.jsx)(vt,{onChange:S.setTrialRewardChoice,value:De(y)})})]})]}),hn=Z!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=_?ge(y):null,vn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=x(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:_n[e],previousAttention:ce(_n,X.slice(0,i).map(e=>e.id)),nextAttention:ce(_n,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,L.jsx)(p.Provider,{value:a,children:(0,L.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,L.jsx)(pe,{title:n.label,icon:n.icon,children:Y&&(0,L.jsxs)(v,{"aria-label":`purge points display`,children:[`✦ `,T(E),` PP`]})}),gn(e),t&&(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,L.jsx)(rt,{enabled:g&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,L.jsxs)(bt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[_?(0,L.jsx)(l,{swipe:Q,renderPreview:e=>vn(e,!0),children:vn(Z)}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(pe,{title:`Firmware Upgrades`,children:Y&&(0,L.jsxs)(v,{"aria-label":`purge points display`,children:[`✦ `,T(E),` PP`]})}),(0,L.jsx)(We,{label:`firmware view`,onChange:M,tabs:X.map(e=>({...e,adornment:cn[e.id]&&(0,L.jsx)(xt,{"aria-label":cn[e.id]})})),value:Z}),(0,L.jsx)(l,{swipe:Q,renderPreview:e=>(0,L.jsxs)(L.Fragment,{children:[gn(e),(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Z)})]}),(0,L.jsx)(ae,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,L.jsx)(st,{def:N?et.find(e=>e.id===N):null,onCancel:()=>Ue(null),onConfirm:()=>{S.enterChallenge(N),Ue(null)},state:y})]})})};export{$t as KernelUpgrades,Yt as PERKS_TABS,Z as default};