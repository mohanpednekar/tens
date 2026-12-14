import{A as e,Ar as t,At as n,Bn as r,Bt as i,Cn as a,D as o,Dn as s,Dr as c,E as l,En as u,Fn as d,Fr as f,Ft as p,Gt as m,Hn as h,Ht as g,In as _,It as v,Jn as y,Kn as b,Kr as x,Ln as S,M as ee,Mt as C,N as te,Nn as ne,O as re,Or as ie,Pn as ae,Pr as oe,Pt as w,Rn as se,S as T,Sn as E,Un as ce,Ur as le,Ut as ue,Vn as de,Vt as D,Wn as fe,Wt as pe,Yn as me,Yt as he,_ as ge,_i as _e,_r as ve,a as ye,ai as be,an as xe,ar as O,ci as Se,cn as Ce,cr as we,di as k,dn as Te,dr as Ee,er as De,et as Oe,fn as ke,g as Ae,h as je,hn as Me,i as Ne,ii as Pe,ir as Fe,j as Ie,jr as A,k as Le,kn as Re,kr as ze,li as Be,ln as Ve,m as He,mn as Ue,mr as j,nr as We,on as Ge,pi as Ke,pn as qe,pr as Je,qn as Ye,ri as Xe,rr as Ze,sn as Qe,sr as $e,tr as et,ui as M,un as tt,ur as nt,vi as N,vr as rt,wn as it,x as at,xn as ot,y as st,zt as ct}from"./index-D6emHeF7.js";import{t as lt}from"./Switch-DGKxb77G.js";import{t as ut}from"./FactoryTab-BIqSGIjh.js";var P=ct(),dt=({game:e})=>{if(!et(e.state))return null;let t=!!e.buyMaxMode;return(0,P.jsx)(lt,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},ft=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,F=k(C)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&M`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],mt=({game:e})=>(0,P.jsx)(ft,{role:`group`,"aria-label":`buy mode`,children:pt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,P.jsx)(F,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ht=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,gt=k(C)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&M`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=({value:e,onChange:r})=>(0,P.jsx)(ht,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(t).map(t=>{let i=n[t],a=e===t;return(0,P.jsx)(gt,{"aria-label":`set auto boost preference to ${i.label.toLowerCase()}`,"aria-pressed":a,onClick:()=>r(t),title:`Spent Sprint reward preset: ${i.label}${a?` (selected)`:``}`,type:`button`,variant:a?`prestige`:`neutral`,$selected:a,children:`${i.icon} ${i.label}`},`auto-${t}`)})}),vt=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,yt=k(C)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&M`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,bt=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],xt=({value:e,onChange:t})=>(0,P.jsx)(vt,{role:`group`,"aria-label":`sprint reward choice`,children:bt.map(n=>{let r=e===n.id;return(0,P.jsx)(yt,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),St=N(_e(),1),Ct=k.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,wt=k.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,Tt=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,I=k(st)`
  gap: 0.4rem;
`,L=k.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,R=k.div`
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
`,Et=k.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,Dt=({tier:e})=>(0,P.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,P.jsx)(v,{children:e.name}),(0,P.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Ot=k.div`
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
`,kt=k.div`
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
`,At=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,jt=k.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Mt=k.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,Nt=k.div`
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
`,Pt=k.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Ft=k.span`
  display: flex;
  gap: 4px;
`,It=k.button`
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
`,Lt=k.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Rt=k.div`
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
`,z=k.span`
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
`,B=k.span`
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
`,zt=k.div`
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
`,Bt=k.span`
  font-weight: 600;
  min-width: 0;
`,Vt=k.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,V=k.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Ht=k.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Ut=k.button`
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
`,Wt=k.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,H=k.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,U=k.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,W=k(C)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Gt=k.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Kt=(e,t)=>Math.min(100,Math.round(e/t*100)),G=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Ke();return(0,P.jsxs)(H,{children:[(0,P.jsx)(Gt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,P.jsxs)(P.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,P.jsx)(v,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=Ke();return(0,P.jsxs)(Gt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,P.jsxs)(W,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Kt(r,n),$progressColor:t,children:[(0,P.jsx)(w,{children:s}),(0,P.jsx)(p,{children:c}),(0,P.jsx)(v,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),qt=k(lt)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let y=`${a} ${c?`active`:`paused`}`,b=s?_:h;return(0,P.jsxs)(Ot,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,P.jsxs)(Rt,{$narrow:t,$wrap:r,children:[(0,P.jsxs)(Bt,{children:[s&&l&&!i&&(0,P.jsx)(v,{role:`img`,"aria-label":y,children:c?`active `:`paused `}),i&&(s&&l?(0,P.jsx)(V,{$dimmed:!c,role:`img`,"aria-label":y,title:d,children:i}):(0,P.jsx)(Vt,{children:i})),o]}),s&&p&&(0,P.jsx)(z,{$wide:!t,children:p}),r&&(b||!t&&s&&l)&&(0,P.jsx)(B,{$narrow:t,children:b}),s&&l&&(0,P.jsx)(qt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&b&&(0,P.jsx)(zt,{$narrow:t,children:b})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=k.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=k.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=k(C)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Qt({game:e}){let{state:t,actions:n}=e,r=Ke(),o=t.eons?.balance??0,c=({ariaLabel:e,cost:t,disabled:n,onClick:i,progressLabel:a})=>(0,P.jsx)(q,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${j(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:i,points:o,progressLabel:a}),l=e=>`${j(e*100)}%/s`,u=t.hyperscalerCount??0,d=E(t,`hyperscalerEfficiency`),f=O(t,`hyperscalerEfficiency`),p=A,m=e=>p+e*x,h=ot(`hyperscalerEfficiency`,d),g=E(t,`eonAmplifier`),_=O(t,`eonAmplifier`),v=ot(`eonAmplifier`,g),y=!!t.eonsUpgrades?.autoHyperscalerUnlocked,b=t.eonsUpgrades?.autoHyperscalerEnabled??!0,S=s(u);return(0,P.jsxs)(I,{"aria-label":`kernels category`,children:[(0,P.jsx)(L,{children:`Kernel upgrades`}),(0,P.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${l(m(d))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${u} owned · +${l(m(d))} each`,children:c({ariaLabel:`Buy hyperscaler for ${j(S)} Kernels`,cost:S,disabled:!ue(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,P.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${l(x)} per second to every hyperscaler. Level ${d} of ${le.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:f?`Level ${d} (max)`:`+${l(m(d))} → +${l(m(d+1))} each`,children:f?(0,P.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):c({ariaLabel:`Buy hyperscaler efficiency for ${j(h)} Kernels`,cost:h,disabled:!D(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,P.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${g} of ${le.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:_?`${j(a(t))} Kernels per Reboot (max)`:`${j(a(t))} → ${j(a({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:g+1}}))} Kernels per Reboot`,children:_?(0,P.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):c({ariaLabel:`Buy kernel amplifier for ${j(v)} Kernels`,cost:v,disabled:!D(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,P.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:y?null:`Buys hyperscalers for you`,children:y?(0,P.jsx)(qt,{$on:b,"aria-label":`Auto Hyperscaler`,"aria-pressed":b,onClick:()=>n.setAutoHyperscalerEnabled(!b),title:`${b?`Pause`:`Resume`} Auto Hyperscaler`}):c({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!i(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var $t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),nn=e=>`${Number((e/3600).toFixed(1))}h`,rn=e=>{let t=S(e+1);if(t>1)return`${j(S(e))} → ${j(t)} PP per extra digit`;let[n,r]=[_(e),_(e+1)];return`1 PP per ${j(n)} → ${j(r)} extra digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=T(e??n,{title:n});return(0,P.jsxs)(R,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,P.jsxs)(Ht,{children:[(0,P.jsx)(Bt,{children:(0,P.jsxs)(Ut,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,P.jsx)(Vt,{children:t}),n]})}),r&&(0,P.jsx)(U,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,P.jsxs)(X,{"aria-label":`${n} description`,children:[r&&(0,P.jsx)(an,{children:r}),(0,P.jsx)(Z,{children:i})]}):(0,P.jsx)(Wt,{"aria-label":`${n} description`,children:i}))]})},X=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,an=k.p`
  font-weight: 600;
  margin: 0;
`,Z=k.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,on=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Q=({game:t,ref:n,onTabChange:i,tabletSinglePage:a=!1,fullScreens:s=!1})=>{let{state:p,actions:_}=t,x=Ke(),{purge:S}=p,w=S.points??0,T=S.count??0,E=p.era?.count??0,le=T===0,ue=we(p),[D,_e]=(0,St.useState)(`automation`),[O,k]=(0,St.useState)(null),A=nt(p),M=p.prestigeDoublePpLevel??0,N=d(M),ot=!le&&w>=N,st=!p.prestigeSpeedBonusUnlocked&&w>=1,ct=se(T,!0),lt=!p.playtimeBonusUnlocked&&w>=100,ft=ce(p),F=fe(ft),pt=nn(Re(p)),ht=nn(Re({...p,sleepModeCapLevel:ft+1})),gt=nn(Xe),vt=!p.cacheWarmUnlocked&&w>=20,yt=Me(p),bt=de(p),R=r(p),z=S.dividend?.level??0,B=ve(S.dividend),zt=B===null?z:z+1,{amount:Vt,interval:V}=rt(S.dividend,Math.max(1,z)),Ht=e=>Math.round(e*100/10),Ut=A?`Paused in Challenge`:V>0?`+${j(Vt)} PP every ${V<60?`${j(V)}s`:he(V)}`:`Complete a timed Purge`,Wt=ae({...p,playtimeBonusUnlocked:!0}),H=f.some(e=>!!p.intro?.[e.autoFlagField]),U=p.computeAutoChargeEnabled??!0,W=p.intro?.computeAutoBoostEnabled??!0,Kt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},qt=Kt(on,e=>e.owned(p)),Qt=Kt(be,e=>(p.autobuyers?.[e.id]??null)!==null||!!p.tierTickspeedAutobuyer?.[e.id]),X=T>=1||E>=1,an=et(p),Z=[...Jt.filter(e=>e.id===`automation`?X||H:X||an)],Q=Z.some(e=>e.id===D)?D:Z[0]?.id;(0,St.useEffect)(()=>(i?.(Q),()=>i?.(null)),[i,Q]);let $=je(Z,Q,_e,{inner:!0,dark:x.mode===`dark`});(0,St.useImperativeHandle)(n,()=>({cycleTab(){Z.length<2||_e(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let sn={automation:Ie(p)&&`automation perk available`,prestige:ee(p)&&`prestige perk available`},cn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,P.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:ue||w<t,icon:`⏫`,label:r??`${j(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),ln=e=>We(p,e.id)?(0,P.jsxs)(C,{"aria-label":`Start challenge ${Ne(e)} to unlock ${e.target} speed upgrades${A?` (disabled: another challenge is active)`:``}`,disabled:!!A,onClick:()=>k(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,P.jsxs)(C,{"aria-label":`Challenge ${e.id} ${ye(e).toLowerCase()}`,disabled:!0,title:ye(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),un=(e,t)=>{let n=Ee(e,t);return n&&!Je(p,n.id)?n:null},dn=be.every(e=>{let t=p.autobuyerIntervalLevels?.[e.id]??0,n=p.tierTickspeedIntervalLevels?.[e.id]??0;return(p.autobuyers[e.id]??null)!==null&&!!p.tierTickspeedAutobuyer?.[e.id]&&t>=tt(e.id)&&n>=Ye()&&!un(`tierTickspeed`,e.id)&&!un(`tierAutobuyer`,e.id)}),fn=()=>{let e=xe(p),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:ie,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:c,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,P.jsx)(P.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,P.jsxs)(Yt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,P.jsx)(Zt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>_.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,P.jsx)(Xt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,P.jsx)(Zt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>_.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,P.jsxs)(Tt,{"aria-label":`automation firmware page`,children:[X&&(0,P.jsxs)(I,{"aria-label":`global automation category`,children:[(0,P.jsx)(L,{children:`Global Automation`}),(0,P.jsx)(Et,{children:qt.map(e=>{let t=e.owned(p),n=e.enabled(p),r=De(p,e.key),i=p.automationIntervalLevels?.[e.key]??0,a=i>=ke(e.key),o=Ue(e.key,i),s=Ee(`global`,e.key),c=s&&!Je(p,s.id)?s:null;return(0,P.jsx)(J,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,P.jsx)(G,{current:T,milestone:u(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>_[e.setEnabled](!n),owned:t,ownedAction:r?c?ln(c):cn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${j(o)} Purge Points — interval ×0.9`,onClick:()=>_.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?en(qe(p,e.key)*1e3):null,title:r&&a?`${e.name}: every ${$t(qe(p,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),p.autoPurge!=null&&fn()]}),X&&(0,P.jsxs)(I,{"aria-label":`tier autobuyers category`,children:[(0,P.jsx)(L,{children:`Tier Autobuyers`}),dn?(0,P.jsx)(Mt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:be.map((e,t)=>{let n=p.autobuyersEnabled?.[e.id]??!0,r=p.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,P.jsxs)(Nt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,P.jsx)(Pt,{$color:x.tierAccents[t%x.tierAccents.length],children:(0,P.jsx)(Dt,{tier:e})}),(0,P.jsxs)(Ft,{children:[(0,P.jsx)(v,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,P.jsx)(It,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>_.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,P.jsx)(v,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,P.jsx)(It,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>_.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,P.jsxs)(At,{children:[(0,P.jsxs)(jt,{"aria-hidden":`true`,children:[(0,P.jsx)(`span`,{children:`Tier`}),(0,P.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,P.jsx)(`span`,{children:`🤖 Buy`})]}),Qt.map((e,t)=>{let n=(p.autobuyers[e.id]??null)!==null,r=p.autobuyersEnabled?.[e.id]??!0,i=Te(e.id),a=p.autobuyerIntervalLevels?.[e.id]??0,o=a>=tt(e.id),s=a>=Qe(e.id),c=n?Ge(p,e.id):1,l=Ve(a,e.id),u=p.tierTickspeedAutobuyer?.[e.id]??!1,d=p.tierTickspeedAutobuyerEnabled?.[e.id]??!0,f=p.tierTickspeedIntervalLevels?.[e.id]??0,m=f>=Ye(),h=me(f,e.id),g=un(`tierTickspeed`,e.id),v=un(`tierAutobuyer`,e.id);return(0,P.jsxs)(kt,{$accent:x.tierAccents[t%x.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,P.jsx)(Dt,{tier:e}),(0,P.jsx)(J,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:d,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,P.jsx)(G,{current:T,milestone:b(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>_.setTierTickspeedAutobuyerEnabled(e.id,!d),owned:u,ownedAction:g?ln(g):cn({maxed:m,cost:h,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${f+1} for ${j(h)} Purge Points — interval ×0.9`,onClick:()=>_.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:u&&!m?en(y(p,e.id)*1e3):null,title:u&&m?`${e.name} tickspeed autobuyer: every ${$t(y(p,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,P.jsx)(J,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,P.jsx)(G,{current:T,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>_.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:v?ln(v):cn({maxed:o,cost:l,ariaLabel:s?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${j(l)} Purge Points — doubles levels bought per attempt to up to ${c*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${j(l)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>_.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:s?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?c>1?`×${c}`:en(Ce(p,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${$t(Ce(p,e.id)*1e3)} · ${c}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),H&&(0,P.jsxs)(I,{"aria-label":`power automation category`,children:[(0,P.jsx)(L,{children:`Power Automation`}),(0,P.jsxs)(Et,{children:[H&&(0,P.jsx)(J,{ariaLabel:`auto-charge row`,enabled:U,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>_.setComputeAutoChargeEnabled(!U),owned:!0,statusTitle:U?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,P.jsx)(J,{ariaLabel:`auto boost row`,enabled:W,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>_.setComputeAutoBoostEnabled(!W),owned:!0,statusTitle:W?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,P.jsxs)(Ot,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,P.jsx)(Rt,{children:(0,P.jsx)(Bt,{children:`Preset for spent Sprint rewards`})}),(0,P.jsx)(_t,{onChange:_.setComputeAutoBoostType,value:p.intro.computeAutoBoostType??`standard`})]})]})]}),p.computeFlops?.pageUnlocked&&(0,P.jsxs)(I,{"aria-label":`compute autobuyers category`,children:[(0,P.jsx)(L,{children:`Compute Autobuyers`}),(0,P.jsx)(Mt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:oe.map(e=>{let t=(p.computeFlopsAutobuyers?.[e.id]??null)!==null,n=p.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=it(e.id);return(0,P.jsxs)(Nt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,P.jsx)(Pt,{$dimmed:!t,children:(0,P.jsx)(Dt,{tier:e})}),t?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(v,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,P.jsx)(It,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>_.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,P.jsx)(Lt,{children:(0,P.jsx)(G,{current:E,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,P.jsxs)(Tt,{"aria-label":`prestige firmware page`,children:[X&&(0,P.jsxs)(I,{"aria-label":`purge points category`,children:[(0,P.jsx)(L,{children:`Purge Points`}),[[p.prestigeSpeedBonusUnlocked?null:1,(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:p.prestigeSpeedBonusUnlocked?`Production ×${tn(ct)}`:`Production ×1 → ×${tn(ct)}`,children:p.prestigeSpeedBonusUnlocked?(0,P.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,P.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!st,icon:`🔓`,label:`${j(1)} PP`,onClick:_.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[F,(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${gt}: ${Pe.map(e=>j(e)).join(` / `)} PP, up to ${nn(86400)}.`,icon:`😴`,name:`Sleep mode`,value:F===null?`Time away: up to ${pt}`:`Time away: up to ${pt} → ${ht}`,children:F===null?(0,P.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,P.jsx)(q,{ariaLabel:`Buy Sleep mode level ${ft+1} for ${j(F)} Purge Points — +${gt} of time away`,color:`#a78bfa`,cost:F,disabled:w<F,icon:`⏫`,label:`${j(F)} PP`,onClick:_.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[N,(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:rn(M),children:(0,P.jsx)(q,{ariaLabel:`Buy Compression level ${M+1} for ${j(N)} Purge Points — ${M<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:N,disabled:!ot,icon:`⏫`,label:`${j(N)} PP`,onClick:_.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,h,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,ne,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=Be(p,e),o=Se(p,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,P.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,P.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${j(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!g(p,e),icon:`⏫`,label:`${j(o)} PP`,onClick:()=>_.buyFactoryTuning(e),points:w,progressLabel:`${t} PP progress`})},e)]}),[R,(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:bt?`${bt} completed at start`:`Skip the first Scale Up`,children:R===null?(0,P.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,P.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${bt+1} for ${j(R)} Purge Points`,color:x.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:R,disabled:!m(p),icon:`⏩`,label:`${j(R)} PP`,onClick:_.buyScaleUpHeadStart,points:w,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[B,(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${Ht(Math.max(1,z))}% · ${Ut}`,children:B===null?(0,P.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,P.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Ht(zt)}% for ${j(B)} Purge Points`,color:`#22c55e`,cost:B,disabled:!pe(p),icon:`🔓`,label:`${j(B)} PP`,onClick:_.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[p.cacheWarmUnlocked?null:20,(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${yt.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:p.cacheWarmUnlocked?`Runs start with ${yt.symbol} level 1 done`:`Start runs with ${yt.symbol} level 1 done`,children:p.cacheWarmUnlocked?(0,P.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,P.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!vt,icon:`🔓`,label:`${j(20)} PP`,onClick:_.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[p.playtimeBonusUnlocked?null:100,(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:p.playtimeBonusUnlocked?`Production ×${tn(Wt)}`:`+1% production per hour played`,children:p.playtimeBonusUnlocked?(0,P.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,P.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!lt,icon:`🔓`,label:`${j(100)} PP`,onClick:_.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(p.autoPurge!=null||$e(p))&&(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:$e(p)?null:`Keep producing past 1 Googol Bytes`,children:$e(p)?(0,P.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,P.jsx)(Gt,{$color:x.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,P.jsxs)(I,{"aria-label":`purchasing category`,children:[(0,P.jsx)(L,{children:`Purchasing`}),(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,P.jsx)(mt,{game:t})}),(an||X)&&(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:et(p)?null:`Locked: earn the Click fast, buy max achievement`,children:et(p)?(0,P.jsx)(dt,{game:t}):null})]}),Ze(p)&&Fe(p)&&(0,P.jsxs)(I,{"aria-label":`sprint rewards category`,children:[(0,P.jsx)(L,{children:`Sprints`}),(0,P.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,P.jsx)(xt,{onChange:_.setTrialRewardChoice,value:Oe(p)})})]})]}),hn=Q!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=s?e(p):null,vn=(e,t=!1)=>{let n=Z.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=He(Z,e,t);return n&&{...n,title:n.label}},i=Z.findIndex(t=>t.id===e),a={currentAttention:_n[e],previousAttention:te(_n,Z.slice(0,i).map(e=>e.id)),nextAttention:te(_n,Z.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:$.navigateAdjacent,focusSource:!t&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,P.jsx)(o.Provider,{value:a,children:(0,P.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,P.jsx)(l,{title:n.label,icon:n.icon,children:X&&(0,P.jsxs)(re,{"aria-label":`purge points display`,children:[`✦ `,j(w),` PP`]})}),gn(e),t&&(0,P.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,P.jsx)(at,{enabled:a&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,P.jsxs)(Ct,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[s?(0,P.jsx)(ge,{swipe:$,renderPreview:e=>vn(e,!0),children:vn(Q)}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(l,{title:`Firmware Upgrades`,children:X&&(0,P.jsxs)(re,{"aria-label":`purge points display`,children:[`✦ `,j(w),` PP`]})}),(0,P.jsx)(Le,{label:`firmware view`,onChange:_e,tabs:Z.map(e=>({...e,adornment:sn[e.id]&&(0,P.jsx)(wt,{"aria-label":sn[e.id]})})),value:Q}),(0,P.jsx)(ge,{swipe:$,renderPreview:e=>(0,P.jsxs)(P.Fragment,{children:[gn(e),(0,P.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Q)})]}),(0,P.jsx)(Ae,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,P.jsx)(ut,{def:O?ze.find(e=>e.id===O):null,onCancel:()=>k(null),onConfirm:()=>{_.enterChallenge(O),k(null)},state:p})]})})};export{Qt as KernelUpgrades,Jt as PERKS_TABS,Q as default};