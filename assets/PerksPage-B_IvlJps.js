import{A as e,Ar as t,At as n,Bn as r,Bt as i,Cn as a,D as o,Dn as s,E as c,En as l,Fn as u,Fr as d,Ft as f,Gt as p,Hn as m,Ht as h,In as g,Ir as _,It as v,Jn as y,Kn as b,Ln as x,M as ee,Mr as S,Mt as C,N as te,Nn as ne,O as re,Or as ie,Pn as ae,Pt as w,Rn as oe,S as T,Sn as E,Un as se,Ut as ce,Vn as le,Vt as ue,Wn as de,Wr as fe,Wt as pe,Yn as me,Yt as he,_ as ge,a as _e,ai as ve,an as ye,ar as be,cn as xe,cr as Se,di as D,dn as Ce,dr as we,er as Te,et as Ee,fi as O,fn as De,fr as Oe,g as ke,h as Ae,hn as je,hr as k,i as Me,ii as Ne,ir as Pe,j as Fe,jr as A,k as Ie,kn as Le,kr as Re,li as ze,ln as Be,m as Ve,mi as j,mn as He,mr as Ue,nr as We,oi as Ge,on as Ke,pn as qe,qn as Je,qr as M,rr as Ye,sn as Xe,sr as Ze,tr as N,ui as Qe,un as $e,vi as P,vr as et,wn as tt,x as nt,xn as F,y as rt,yi as it,yr as at,zt as ot}from"./index-BMRSREjs.js";import{t as st}from"./Switch-g4nfvmV_.js";import{t as ct}from"./FactoryTab-8KwRZdf1.js";var I=ot(),lt=({game:e})=>{if(!N(e.state))return null;let t=!!e.buyMaxMode;return(0,I.jsx)(st,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},L=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,R=O(C)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ut=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],dt=({game:e})=>(0,I.jsx)(L,{role:`group`,"aria-label":`buy mode`,children:ut.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,I.jsx)(R,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ft=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,pt=O(C)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,mt=({value:e,onChange:t})=>(0,I.jsx)(ft,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(A).map(r=>{let i=n[r],a=e===r;return(0,I.jsx)(pt,{"aria-label":`set auto boost preference to ${i.label.toLowerCase()}`,"aria-pressed":a,onClick:()=>t(r),title:`Spent Sprint reward preset: ${i.label}${a?` (selected)`:``}`,type:`button`,variant:a?`prestige`:`neutral`,$selected:a,children:`${i.icon} ${i.label}`},`auto-${r}`)})}),ht=O.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,gt=O(C)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&D`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],vt=({value:e,onChange:t})=>(0,I.jsx)(ht,{role:`group`,"aria-label":`sprint reward choice`,children:_t.map(n=>{let r=e===n.id;return(0,I.jsx)(gt,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),yt=it(P(),1),bt=O.main`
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
`,z=O(rt)`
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
`,wt=({tier:e})=>(0,I.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,I.jsx)(v,{children:e.name}),(0,I.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=O.div`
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
`,Wt=O(C)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Gt=O.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Kt=(e,t)=>Math.min(100,Math.round(e/t*100)),qt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=j();return(0,I.jsxs)(Ht,{children:[(0,I.jsx)(Gt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,I.jsxs)(I.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,I.jsx)(v,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=j();return(0,I.jsxs)(Gt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,I.jsxs)(Wt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Kt(r,n),$progressColor:t,children:[(0,I.jsx)(w,{children:s}),(0,I.jsx)(f,{children:c}),(0,I.jsx)(v,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Jt=O(st)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,q=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let y=`${a} ${c?`active`:`paused`}`,b=s?_:h;return(0,I.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,I.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,I.jsxs)(Lt,{children:[s&&l&&!i&&(0,I.jsx)(v,{role:`img`,"aria-label":y,children:c?`active `:`paused `}),i&&(s&&l?(0,I.jsx)(W,{$dimmed:!c,role:`img`,"aria-label":y,title:d,children:i}):(0,I.jsx)(Rt,{children:i})),o]}),s&&p&&(0,I.jsx)(H,{$wide:!t,children:p}),r&&(b||!t&&s&&l)&&(0,I.jsx)(U,{$narrow:t,children:b}),s&&l&&(0,I.jsx)(Jt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&b&&(0,I.jsx)(It,{$narrow:t,children:b})]})},Yt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Xt=O.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Zt=O.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Qt=O(C)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function $t({game:e}){let{state:t,actions:n}=e,r=j(),o=t.eons?.balance??0,c=({ariaLabel:e,cost:t,disabled:n,onClick:i,progressLabel:a})=>(0,I.jsx)(K,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${k(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:i,points:o,progressLabel:a}),l=e=>`${k(e*100)}%/s`,u=t.hyperscalerCount??0,d=E(t,`hyperscalerEfficiency`),f=be(t,`hyperscalerEfficiency`),p=S,m=e=>p+e*M,h=F(`hyperscalerEfficiency`,d),g=E(t,`eonAmplifier`),_=be(t,`eonAmplifier`),v=F(`eonAmplifier`,g),y=!!t.eonsUpgrades?.autoHyperscalerUnlocked,b=t.eonsUpgrades?.autoHyperscalerEnabled??!0,x=s(u);return(0,I.jsxs)(z,{"aria-label":`kernels category`,children:[(0,I.jsx)(B,{children:`Kernel upgrades`}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${l(m(d))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${u} owned · +${l(m(d))} each`,children:c({ariaLabel:`Buy hyperscaler for ${k(x)} Kernels`,cost:x,disabled:!ce(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${l(M)} per second to every hyperscaler. Level ${d} of ${fe.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:f?`Level ${d} (max)`:`+${l(m(d))} → +${l(m(d+1))} each`,children:f?(0,I.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):c({ariaLabel:`Buy hyperscaler efficiency for ${k(h)} Kernels`,cost:h,disabled:!ue(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${g} of ${fe.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:_?`${k(a(t))} Kernels per Reboot (max)`:`${k(a(t))} → ${k(a({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:g+1}}))} Kernels per Reboot`,children:_?(0,I.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):c({ariaLabel:`Buy kernel amplifier for ${k(v)} Kernels`,cost:v,disabled:!ue(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:y?null:`Buys hyperscalers for you`,children:y?(0,I.jsx)(Jt,{$on:b,"aria-label":`Auto Hyperscaler`,"aria-pressed":b,onClick:()=>n.setAutoHyperscalerEnabled(!b),title:`${b?`Pause`:`Resume`} Auto Hyperscaler`}):c({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!i(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var en=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,tn=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,nn=e=>String(Number(e.toFixed(2))),rn=e=>`${Number((e/3600).toFixed(1))}h`,an=e=>{let t=x(e+1);if(t>1)return`${k(x(e))} → ${k(t)} PP per extra digit`;let[n,r]=[g(e),g(e+1)];return`1 PP per ${k(n)} → ${k(r)} extra digit${r===1?``:`s`}`},J=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=T(e??n,{title:n});return(0,I.jsxs)(V,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,I.jsxs)(zt,{children:[(0,I.jsx)(Lt,{children:(0,I.jsxs)(Bt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,I.jsx)(Rt,{children:t}),n]})}),r&&(0,I.jsx)(Ut,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,I.jsxs)(Y,{"aria-label":`${n} description`,children:[r&&(0,I.jsx)(on,{children:r}),(0,I.jsx)(X,{children:i})]}):(0,I.jsx)(Vt,{"aria-label":`${n} description`,children:i}))]})},Y=O.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,on=O.p`
  font-weight: 600;
  margin: 0;
`,X=O.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,sn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:n,ref:i,onTabChange:a,tabletSinglePage:s=!1,fullScreens:f=!1})=>{let{state:g,actions:x}=n,S=j(),{purge:w}=g,T=w.points??0,E=w.count??0,ce=g.era?.count??0,ue=E===0,fe=Se(g),[be,D]=(0,yt.useState)(`automation`),[O,A]=(0,yt.useState)(null),M=we(g),P=g.prestigeDoublePpLevel??0,F=u(P),rt=!ue&&T>=F,it=!g.prestigeSpeedBonusUnlocked&&T>=1,ot=oe(E,!0),st=!g.playtimeBonusUnlocked&&T>=100,L=se(g),R=de(L),ut=rn(Le(g)),ft=rn(Le({...g,sleepModeCapLevel:L+1})),pt=rn(Ne),ht=!g.cacheWarmUnlocked&&T>=20,gt=je(g),_t=le(g),V=r(g),H=w.dividend?.level??0,U=et(w.dividend),It=U===null?H:H+1,{amount:Rt,interval:W}=at(w.dividend,Math.max(1,H)),zt=e=>Math.round(e*100/10),Bt=M?`Paused in Challenge`:W>0?`+${k(Rt)} PP every ${W<60?`${k(W)}s`:he(W)}`:`Complete a timed Purge`,Vt=ae({...g,playtimeBonusUnlocked:!0}),Ht=_.some(e=>!!g.intro?.[e.autoFlagField]),Ut=g.computeAutoChargeEnabled??!0,Wt=g.intro?.computeAutoBoostEnabled??!0,Kt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Jt=Kt(sn,e=>e.owned(g)),$t=Kt(Ge,e=>(g.autobuyers?.[e.id]??null)!==null||!!g.tierTickspeedAutobuyer?.[e.id]),Y=E>=1||ce>=1,on=N(g),X=[...Yt.filter(e=>e.id===`automation`?Y||Ht:Y||on)],Z=X.some(e=>e.id===be)?be:X[0]?.id;(0,yt.useEffect)(()=>(a?.(Z),()=>a?.(null)),[a,Z]);let Q=Ae(X,Z,D,{inner:!0,dark:S.mode===`dark`});(0,yt.useImperativeHandle)(i,()=>({cycleTab(){X.length<2||D(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let cn={automation:Fe(g)&&`automation perk available`,prestige:ee(g)&&`prestige perk available`},ln=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,I.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:fe||T<t,icon:`⏫`,label:r??`${k(t)} PP`,onClick:i,points:T,progressLabel:a,title:o}),un=e=>We(g,e.id)?(0,I.jsxs)(C,{"aria-label":`Start challenge ${Me(e)} to unlock ${e.target} speed upgrades${M?` (disabled: another challenge is active)`:``}`,disabled:!!M,onClick:()=>A(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,I.jsxs)(C,{"aria-label":`Challenge ${e.id} ${_e(e).toLowerCase()}`,disabled:!0,title:_e(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),$=(e,t)=>{let n=Oe(e,t);return n&&!Ue(g,n.id)?n:null},dn=Ge.every(e=>{let t=g.autobuyerIntervalLevels?.[e.id]??0,n=g.tierTickspeedIntervalLevels?.[e.id]??0;return(g.autobuyers[e.id]??null)!==null&&!!g.tierTickspeedAutobuyer?.[e.id]&&t>=$e(e.id)&&n>=Je()&&!$(`tierTickspeed`,e.id)&&!$(`tierAutobuyer`,e.id)}),fn=()=>{let e=ye(g),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:Re,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:ie,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,I.jsx)(I.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,I.jsxs)(Xt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,I.jsx)(Qt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>x.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,I.jsx)(Zt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,I.jsx)(Qt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>x.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,I.jsxs)(St,{"aria-label":`automation firmware page`,children:[Y&&(0,I.jsxs)(z,{"aria-label":`global automation category`,children:[(0,I.jsx)(B,{children:`Global Automation`}),(0,I.jsx)(Ct,{children:Jt.map(e=>{let t=e.owned(g),n=e.enabled(g),r=Te(g,e.key),i=g.automationIntervalLevels?.[e.key]??0,a=i>=De(e.key),o=He(e.key,i),s=Oe(`global`,e.key),c=s&&!Ue(g,s.id)?s:null;return(0,I.jsx)(q,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,I.jsx)(qt,{current:E,milestone:l(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>x[e.setEnabled](!n),owned:t,ownedAction:r?c?un(c):ln({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${k(o)} Purge Points — interval ×0.9`,onClick:()=>x.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?tn(qe(g,e.key)*1e3):null,title:r&&a?`${e.name}: every ${en(qe(g,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),g.autoPurge!=null&&fn()]}),Y&&(0,I.jsxs)(z,{"aria-label":`tier autobuyers category`,children:[(0,I.jsx)(B,{children:`Tier Autobuyers`}),dn?(0,I.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Ge.map((e,t)=>{let n=g.autobuyersEnabled?.[e.id]??!0,r=g.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,I.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,I.jsx)(jt,{$color:S.tierAccents[t%S.tierAccents.length],children:(0,I.jsx)(wt,{tier:e})}),(0,I.jsxs)(Mt,{children:[(0,I.jsx)(v,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,I.jsx)(v,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,I.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>x.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,I.jsxs)(Dt,{children:[(0,I.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,I.jsx)(`span`,{children:`Tier`}),(0,I.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,I.jsx)(`span`,{children:`🤖 Buy`})]}),$t.map((e,t)=>{let n=(g.autobuyers[e.id]??null)!==null,r=g.autobuyersEnabled?.[e.id]??!0,i=Ce(e.id),a=g.autobuyerIntervalLevels?.[e.id]??0,o=a>=$e(e.id),s=a>=Xe(e.id),c=n?Ke(g,e.id):1,l=Be(a,e.id),u=g.tierTickspeedAutobuyer?.[e.id]??!1,d=g.tierTickspeedAutobuyerEnabled?.[e.id]??!0,f=g.tierTickspeedIntervalLevels?.[e.id]??0,p=f>=Je(),m=me(f,e.id),h=$(`tierTickspeed`,e.id),_=$(`tierAutobuyer`,e.id);return(0,I.jsxs)(Et,{$accent:S.tierAccents[t%S.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,I.jsx)(wt,{tier:e}),(0,I.jsx)(q,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:d,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(qt,{current:E,milestone:b(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!d),owned:u,ownedAction:h?un(h):ln({maxed:p,cost:m,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${f+1} for ${k(m)} Purge Points — interval ×0.9`,onClick:()=>x.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:u&&!p?tn(y(g,e.id)*1e3):null,title:u&&p?`${e.name} tickspeed autobuyer: every ${en(y(g,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,I.jsx)(q,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(qt,{current:E,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>x.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:_?un(_):ln({maxed:o,cost:l,ariaLabel:s?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${k(l)} Purge Points — doubles levels bought per attempt to up to ${c*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${k(l)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>x.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:s?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?c>1?`×${c}`:tn(xe(g,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${en(xe(g,e.id)*1e3)} · ${c}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Ht&&(0,I.jsxs)(z,{"aria-label":`power automation category`,children:[(0,I.jsx)(B,{children:`Power Automation`}),(0,I.jsxs)(Ct,{children:[Ht&&(0,I.jsx)(q,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>x.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,I.jsx)(q,{ariaLabel:`auto boost row`,enabled:Wt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>x.setComputeAutoBoostEnabled(!Wt),owned:!0,statusTitle:Wt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,I.jsxs)(Tt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,I.jsx)(Ft,{children:(0,I.jsx)(Lt,{children:`Preset for spent Sprint rewards`})}),(0,I.jsx)(mt,{onChange:x.setComputeAutoBoostType,value:g.intro.computeAutoBoostType??`standard`})]})]})]}),g.computeFlops?.pageUnlocked&&(0,I.jsxs)(z,{"aria-label":`compute autobuyers category`,children:[(0,I.jsx)(B,{children:`Compute Autobuyers`}),(0,I.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:d.map(e=>{let t=(g.computeFlopsAutobuyers?.[e.id]??null)!==null,n=g.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=tt(e.id);return(0,I.jsxs)(At,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,I.jsx)(jt,{$dimmed:!t,children:(0,I.jsx)(wt,{tier:e})}),t?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(v,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,I.jsx)(Nt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>x.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,I.jsx)(Pt,{children:(0,I.jsx)(qt,{current:ce,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,I.jsxs)(St,{"aria-label":`prestige firmware page`,children:[Y&&(0,I.jsxs)(z,{"aria-label":`purge points category`,children:[(0,I.jsx)(B,{children:`Purge Points`}),[[g.prestigeSpeedBonusUnlocked?null:1,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:g.prestigeSpeedBonusUnlocked?`Production ×${nn(ot)}`:`Production ×1 → ×${nn(ot)}`,children:g.prestigeSpeedBonusUnlocked?(0,I.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,I.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!it,icon:`🔓`,label:`${k(1)} PP`,onClick:x.buyPrestigeSpeedBonus,points:T,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[R,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${pt}: ${ve.map(e=>k(e)).join(` / `)} PP, up to ${rn(86400)}.`,icon:`😴`,name:`Sleep mode`,value:R===null?`Time away: up to ${ut}`:`Time away: up to ${ut} → ${ft}`,children:R===null?(0,I.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,I.jsx)(K,{ariaLabel:`Buy Sleep mode level ${L+1} for ${k(R)} Purge Points — +${pt} of time away`,color:`#a78bfa`,cost:R,disabled:T<R,icon:`⏫`,label:`${k(R)} PP`,onClick:x.buySleepModeCapUpgrade,points:T,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[F,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:an(P),children:(0,I.jsx)(K,{ariaLabel:`Buy Compression level ${P+1} for ${k(F)} Purge Points — ${P<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:F,disabled:!rt,icon:`⏫`,label:`${k(F)} PP`,onClick:x.buyPrestigeDoublePp,points:T,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,m,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,ne,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=Qe(g,e),o=ze(g,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,I.jsx)(G,{icon:n,name:t,title:`${t} at its maximum`}):(0,I.jsx)(K,{ariaLabel:`Buy ${t} level ${a+1} for ${k(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!h(g,e),icon:`⏫`,label:`${k(o)} PP`,onClick:()=>x.buyFactoryTuning(e),points:T,progressLabel:`${t} PP progress`})},e)]}),[V,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:_t?`${_t} completed at start`:`Skip the first Scale Up`,children:V===null?(0,I.jsx)(G,{icon:`⏩`,name:`Scale Up Head Start`}):(0,I.jsx)(K,{ariaLabel:`Buy Scale Up Head Start level ${_t+1} for ${k(V)} Purge Points`,color:S.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:V,disabled:!p(g),icon:`⏩`,label:`${k(V)} PP`,onClick:x.buyScaleUpHeadStart,points:T,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,H>0&&(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Level 1 is free at 16 lifetime Purges. Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${zt(Math.max(1,H))}% · ${Bt}`,children:U===null?(0,I.jsx)(G,{icon:`📈`,name:`Purge Dividend`}):(0,I.jsx)(K,{ariaLabel:`Buy Purge Dividend ${zt(It)}% for ${k(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!pe(g),icon:`🔓`,label:`${k(U)} PP`,onClick:x.buyPurgeDividend,points:T,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[g.cacheWarmUnlocked?null:20,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${gt.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:g.cacheWarmUnlocked?`Runs start with ${gt.symbol} level 1 done`:`Start runs with ${gt.symbol} level 1 done`,children:g.cacheWarmUnlocked?(0,I.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,I.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!ht,icon:`🔓`,label:`${k(20)} PP`,onClick:x.buyCacheWarm,points:T,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[g.playtimeBonusUnlocked?null:100,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:g.playtimeBonusUnlocked?`Production ×${nn(Vt)}`:`+1% production per hour played`,children:g.playtimeBonusUnlocked?(0,I.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,I.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!st,icon:`🔓`,label:`${k(100)} PP`,onClick:x.buyPlaytimeBonus,points:T,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(g.autoPurge!=null||Ze(g))&&(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:Ze(g)?null:`Keep producing past 1 Googol Bytes`,children:Ze(g)?(0,I.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,I.jsx)(Gt,{$color:S.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,I.jsxs)(z,{"aria-label":`purchasing category`,children:[(0,I.jsx)(B,{children:`Purchasing`}),(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,I.jsx)(dt,{game:n})}),(on||Y)&&(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:N(g)?null:`Locked: earn the Click fast, buy max achievement`,children:N(g)?(0,I.jsx)(lt,{game:n}):null})]}),Ye(g)&&Pe(g)&&(0,I.jsxs)(z,{"aria-label":`sprint rewards category`,children:[(0,I.jsx)(B,{children:`Sprints`}),(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,I.jsx)(vt,{onChange:x.setTrialRewardChoice,value:Ee(g)})})]})]}),hn=Z!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=f?e(g):null,vn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Ve(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:_n[e],previousAttention:te(_n,X.slice(0,i).map(e=>e.id)),nextAttention:te(_n,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,I.jsx)(o.Provider,{value:a,children:(0,I.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,I.jsx)(c,{title:n.label,icon:n.icon,children:Y&&(0,I.jsxs)(re,{"aria-label":`purge points display`,children:[`✦ `,k(T),` PP`]})}),gn(e),t&&(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,I.jsx)(nt,{enabled:s&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,I.jsxs)(bt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[f?(0,I.jsx)(ge,{swipe:Q,renderPreview:e=>vn(e,!0),children:vn(Z)}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(c,{title:`Firmware Upgrades`,children:Y&&(0,I.jsxs)(re,{"aria-label":`purge points display`,children:[`✦ `,k(T),` PP`]})}),(0,I.jsx)(Ie,{label:`firmware view`,onChange:D,tabs:X.map(e=>({...e,adornment:cn[e.id]&&(0,I.jsx)(xt,{"aria-label":cn[e.id]})})),value:Z}),(0,I.jsx)(ge,{swipe:Q,renderPreview:e=>(0,I.jsxs)(I.Fragment,{children:[gn(e),(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Z)})]}),(0,I.jsx)(ke,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,I.jsx)(ct,{def:O?t.find(e=>e.id===O):null,onCancel:()=>A(null),onConfirm:()=>{x.enterChallenge(O),A(null)},state:g})]})})};export{$t as KernelUpgrades,Yt as PERKS_TABS,Z as default};