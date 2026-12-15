import{$r as e,A as t,Bn as n,Br as r,Bt as i,C as a,Cr as o,D as s,Di as c,Dn as l,Dr as u,E as d,En as f,Fi as p,Fn as m,Fr as h,Gt as g,Hn as _,Hr as v,Ir as y,Jn as ee,Jt as b,Kt as te,Li as x,Lr as S,Mi as C,Mr as ne,Mt as w,Ni as T,Nn as E,O as re,Oi as ie,On as D,Or as O,Qr as ae,Ri as oe,T as se,Tr as ce,Un as le,Vn as ue,Vr as k,Wn as de,Wt as fe,Xn as pe,Yn as me,Yt as he,Z as ge,Zn as _e,Zr as ve,_n as ye,_r as be,ai as xe,bn as Se,d as Ce,dn as we,dr as Te,ei as A,en as Ee,er as De,f as Oe,fn as ke,fr as Ae,g as je,gi as j,gn as Me,hn as Ne,ii as Pe,jn as Fe,jr as Ie,k as Le,ki as Re,kn as ze,lr as Be,m as Ve,mn as He,mr as M,nr as Ue,p as We,pi as N,pn as Ge,pr as Ke,qn as qe,qt as P,rr as Je,ti as Ye,tr as Xe,un as Ze,ur as F,v as Qe,vn as $e,vr as et,w as tt,y as nt,yn as rt,zn as it,zr as at,zt as ot}from"./index-D2rNaWAk.js";import{t as st}from"./Switch-BI5sX9H_.js";import{t as ct}from"./FactoryTab-B24xMUEO.js";var I=v(),lt=({game:e})=>{if(!F(e.state))return null;let t=!!e.buyMaxMode;return(0,I.jsx)(st,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},ut=T.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,L=T(S)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&C`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,dt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ft=({game:e})=>(0,I.jsx)(ut,{role:`group`,"aria-label":`buy mode`,children:dt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,I.jsx)(L,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),pt=T.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,mt=T(S)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&C`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ht=({value:e,onChange:t})=>(0,I.jsx)(pt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(A).map(n=>{let r=w[n],i=e===n;return(0,I.jsx)(mt,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),gt=T.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,_t=T(S)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&C`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,vt=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],yt=({value:e,onChange:t})=>(0,I.jsx)(gt,{role:`group`,"aria-label":`sprint reward choice`,children:vt.map(n=>{let r=e===n.id;return(0,I.jsx)(_t,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),bt=oe(x(),1),xt=T.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,St=T.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,Ct=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,R=T(je)`
  gap: 0.4rem;
`,z=T.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,B=T.div`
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
`,wt=T.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,Tt=({tier:e})=>(0,I.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,I.jsx)(k,{children:e.name}),(0,I.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Et=T.div`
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
`,Dt=T.div`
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
`,Ot=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,kt=T.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,At=T.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,jt=T.div`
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
`,Mt=T.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Nt=T.span`
  display: flex;
  gap: 4px;
`,Pt=T.button`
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
`,Ft=T.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,It=T.div`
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
`,V=T.span`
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
`,H=T.span`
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
`,Lt=T.div`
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
`,Rt=T.span`
  font-weight: 600;
  min-width: 0;
`,zt=T.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,U=T.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Bt=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Vt=T.button`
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
`,Ht=T.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ut=T.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Wt=T.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Gt=T(S)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Kt=T.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,qt=(e,t)=>Math.min(100,Math.round(e/t*100)),Jt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=p();return(0,I.jsxs)(Ut,{children:[(0,I.jsx)(Kt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,I.jsxs)(I.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,I.jsx)(k,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},W=({name:e,icon:t,title:n})=>{let r=p();return(0,I.jsxs)(Kt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},G=({ariaLabel:e,color:t,cost:n,points:i,disabled:a,onClick:o,title:s,icon:c,label:l,progressLabel:u})=>(0,I.jsxs)(Gt,{"aria-label":e,color:a?`darkgrey`:t,disabled:a,onClick:o,title:s,type:`button`,$progress:qt(i,n),$progressColor:t,children:[(0,I.jsx)(at,{children:c}),(0,I.jsx)(r,{children:l}),(0,I.jsx)(k,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(i,n),"aria-valuemin":0,"aria-valuemax":n})]}),Yt=T(st)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,K=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,I.jsxs)(Et,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,I.jsxs)(It,{$narrow:t,$wrap:r,children:[(0,I.jsxs)(Rt,{children:[s&&l&&!i&&(0,I.jsx)(k,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,I.jsx)(U,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,I.jsx)(zt,{children:i})),o]}),s&&p&&(0,I.jsx)(V,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,I.jsx)(H,{$narrow:t,children:y}),s&&l&&(0,I.jsx)(Yt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,I.jsx)(Lt,{$narrow:t,children:y})]})},Xt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Zt=T.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Qt=T.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,$t=T(S)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function en({game:e}){let{state:t,actions:n}=e,r=p(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,I.jsx)(G,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${O(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),o=e=>`${O(e*100)}%/s`,s=t.hyperscalerCount??0,c=l(t,`hyperscalerEfficiency`),u=M(t,`hyperscalerEfficiency`),d=Ye,m=e=>d+e*j,h=f(`hyperscalerEfficiency`,c),_=l(t,`eonAmplifier`),v=M(t,`eonAmplifier`),y=f(`eonAmplifier`,_),ee=!!t.eonsUpgrades?.autoHyperscalerUnlocked,b=t.eonsUpgrades?.autoHyperscalerEnabled??!0,te=E(s);return(0,I.jsxs)(R,{"aria-label":`kernels category`,children:[(0,I.jsx)(z,{children:`Kernel upgrades`}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${o(m(c))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${s} owned · +${o(m(c))} each`,children:a({ariaLabel:`Buy hyperscaler for ${O(te)} Kernels`,cost:te,disabled:!P(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${o(j)} per second to every hyperscaler. Level ${c} of ${N.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:u?`Level ${c} (max)`:`+${o(m(c))} → +${o(m(c+1))} each`,children:u?(0,I.jsx)(W,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${O(h)} Kernels`,cost:h,disabled:!g(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${_} of ${N.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:v?`${O(D(t))} Kernels per Reboot (max)`:`${O(D(t))} → ${O(D({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:_+1}}))} Kernels per Reboot`,children:v?(0,I.jsx)(W,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${O(y)} Kernels`,cost:y,disabled:!g(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:ee?null:`Buys hyperscalers for you`,children:ee?(0,I.jsx)(Yt,{$on:b,"aria-label":`Auto Hyperscaler`,"aria-pressed":b,onClick:()=>n.setAutoHyperscalerEnabled(!b),title:`${b?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!fe(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var tn=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,nn=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,rn=e=>String(Number(e.toFixed(2))),q=e=>`${Number((e/3600).toFixed(1))}h`,an=e=>{let t=le(e+1);if(t>1)return`${O(le(e))} → ${O(t)} PP per extra digit`;let[n,r]=[_(e),_(e+1)];return`1 PP per ${O(n)} → ${O(r)} extra digit${r===1?``:`s`}`},J=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=nt(e??n,{title:n});return(0,I.jsxs)(B,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,I.jsxs)(Bt,{children:[(0,I.jsx)(Rt,{children:(0,I.jsxs)(Vt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,I.jsx)(zt,{children:t}),n]})}),r&&(0,I.jsx)(Wt,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,I.jsxs)(Y,{"aria-label":`${n} description`,children:[r&&(0,I.jsx)(on,{children:r}),(0,I.jsx)(X,{children:i})]}):(0,I.jsx)(Ht,{"aria-label":`${n} description`,children:i}))]})},Y=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,on=T.p`
  font-weight: 600;
  margin: 0;
`,X=T.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,sn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:r,ref:l,onTabChange:f,tabletSinglePage:g=!1,fullScreens:_=!1})=>{let{state:v,actions:x}=r,C=p(),{purge:w}=v,T=w.points??0,E=w.count??0,D=v.era?.count??0,oe=E===0,le=et(v),[fe,A]=(0,bt.useState)(`automation`),[je,j]=(0,bt.useState)(null),M=o(v),N=v.prestigeDoublePpLevel??0,P=ue(N),Ye=!oe&&T>=P,nt=!v.prestigeSpeedBonusUnlocked&&T>=1,at=de(E,!0),st=!v.playtimeBonusUnlocked&&T>=100,ut=pe(v),L=_e(ut),dt=q(m(v)),pt=q(m({...v,sleepModeCapLevel:ut+1})),mt=q(c),gt=!v.cacheWarmUnlocked&&T>=20,_t=Se(v),vt=ee(v),B=qe(v),V=w.dividend?.level??0,H=Ie(w.dividend),Lt=H===null?V:V+1,{amount:zt,interval:U}=ne(w.dividend,Math.max(1,V)),Bt=e=>Math.round(e*100/10),Vt=M?`Paused in Challenge`:U>0?`+${O(zt)} PP every ${U<60?`${O(U)}s`:Ee(U)}`:`Complete a timed Purge`,Ht=n({...v,playtimeBonusUnlocked:!0}),Ut=xe.some(e=>!!v.intro?.[e.autoFlagField]),Wt=v.computeAutoChargeEnabled??!0,Gt=v.intro?.computeAutoBoostEnabled??!0,qt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Yt=qt(sn,e=>e.owned(v)),en=qt(Re,e=>(v.autobuyers?.[e.id]??null)!==null||!!v.tierTickspeedAutobuyer?.[e.id]),Y=E>=1||D>=1,on=F(v),X=[...Xt.filter(e=>e.id===`automation`?Y||Ut:Y||on)],Z=X.some(e=>e.id===fe)?fe:X[0]?.id;(0,bt.useEffect)(()=>(f?.(Z),()=>f?.(null)),[f,Z]);let Q=Oe(X,Z,A,{inner:!0,dark:C.mode===`dark`});(0,bt.useImperativeHandle)(l,()=>({cycleTab(){X.length<2||A(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let cn={automation:re(v)&&`automation perk available`,prestige:Le(v)&&`prestige perk available`},ln=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,I.jsx)(G,{ariaLabel:n,color:`#34d399`,cost:t,disabled:le||T<t,icon:`⏫`,label:r??`${O(t)} PP`,onClick:i,points:T,progressLabel:a,title:o}),un=e=>Te(v,e.id)?(0,I.jsxs)(S,{"aria-label":`Start challenge ${ot(e)} to unlock ${e.target} speed upgrades${M?` (disabled: another challenge is active)`:``}`,disabled:!!M,onClick:()=>j(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,I.jsxs)(S,{"aria-label":`Challenge ${e.id} ${i(e).toLowerCase()}`,disabled:!0,title:i(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),$=(e,t)=>{let n=ce(e,t);return n&&!u(v,n.id)?n:null},dn=Re.every(e=>{let t=v.autobuyerIntervalLevels?.[e.id]??0,n=v.tierTickspeedIntervalLevels?.[e.id]??0;return(v.autobuyers[e.id]??null)!==null&&!!v.tierTickspeedAutobuyer?.[e.id]&&t>=Ne(e.id)&&n>=Xe()&&!$(`tierTickspeed`,e.id)&&!$(`tierAutobuyer`,e.id)}),fn=()=>{let e=Ze(v),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:ae,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:ve,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,I.jsx)(I.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,I.jsxs)(Zt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,I.jsx)($t,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>x.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,I.jsx)(Qt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,I.jsx)($t,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>x.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,I.jsxs)(Ct,{"aria-label":`automation firmware page`,children:[Y&&(0,I.jsxs)(R,{"aria-label":`global automation category`,children:[(0,I.jsx)(z,{children:`Global Automation`}),(0,I.jsx)(wt,{children:Yt.map(e=>{let t=e.owned(v),n=e.enabled(v),r=Be(v,e.key),i=v.automationIntervalLevels?.[e.key]??0,a=i>=ye(e.key),o=rt(e.key,i),s=ce(`global`,e.key),c=s&&!u(v,s.id)?s:null;return(0,I.jsx)(K,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,I.jsx)(Jt,{current:E,milestone:Fe(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>x[e.setEnabled](!n),owned:t,ownedAction:r?c?un(c):ln({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${O(o)} Purge Points — interval ×0.9`,onClick:()=>x.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?nn($e(v,e.key)*1e3):null,title:r&&a?`${e.name}: every ${tn($e(v,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),v.autoPurge!=null&&fn()]}),Y&&(0,I.jsxs)(R,{"aria-label":`tier autobuyers category`,children:[(0,I.jsx)(z,{children:`Tier Autobuyers`}),dn?(0,I.jsx)(At,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Re.map((e,t)=>{let n=v.autobuyersEnabled?.[e.id]??!0,r=v.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,I.jsxs)(jt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,I.jsx)(Mt,{$color:C.tierAccents[t%C.tierAccents.length],children:(0,I.jsx)(Tt,{tier:e})}),(0,I.jsxs)(Nt,{children:[(0,I.jsx)(k,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Pt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,I.jsx)(k,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,I.jsx)(Pt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>x.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,I.jsxs)(Ot,{children:[(0,I.jsxs)(kt,{"aria-hidden":`true`,children:[(0,I.jsx)(`span`,{children:`Tier`}),(0,I.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,I.jsx)(`span`,{children:`🤖 Buy`})]}),en.map((e,t)=>{let n=(v.autobuyers[e.id]??null)!==null,r=v.autobuyersEnabled?.[e.id]??!0,i=Me(e.id),a=v.autobuyerIntervalLevels?.[e.id]??0,o=a>=Ne(e.id),s=a>=ke(e.id),c=n?we(v,e.id):1,l=He(a,e.id),u=v.tierTickspeedAutobuyer?.[e.id]??!1,d=v.tierTickspeedAutobuyerEnabled?.[e.id]??!0,f=v.tierTickspeedIntervalLevels?.[e.id]??0,p=f>=Xe(),m=Je(f,e.id),h=$(`tierTickspeed`,e.id),g=$(`tierAutobuyer`,e.id);return(0,I.jsxs)(Dt,{$accent:C.tierAccents[t%C.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,I.jsx)(Tt,{tier:e}),(0,I.jsx)(K,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:d,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(Jt,{current:E,milestone:De(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!d),owned:u,ownedAction:h?un(h):ln({maxed:p,cost:m,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${f+1} for ${O(m)} Purge Points — interval ×0.9`,onClick:()=>x.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:u&&!p?nn(Ue(v,e.id)*1e3):null,title:u&&p?`${e.name} tickspeed autobuyer: every ${tn(Ue(v,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,I.jsx)(K,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(Jt,{current:E,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>x.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:g?un(g):ln({maxed:o,cost:l,ariaLabel:s?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${O(l)} Purge Points — doubles levels bought per attempt to up to ${c*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${O(l)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>x.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:s?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?c>1?`×${c}`:nn(Ge(v,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${tn(Ge(v,e.id)*1e3)} · ${c}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Ut&&(0,I.jsxs)(R,{"aria-label":`power automation category`,children:[(0,I.jsx)(z,{children:`Power Automation`}),(0,I.jsxs)(wt,{children:[Ut&&(0,I.jsx)(K,{ariaLabel:`auto-charge row`,enabled:Wt,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>x.setComputeAutoChargeEnabled(!Wt),owned:!0,statusTitle:Wt?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,I.jsx)(K,{ariaLabel:`auto boost row`,enabled:Gt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>x.setComputeAutoBoostEnabled(!Gt),owned:!0,statusTitle:Gt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,I.jsxs)(Et,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,I.jsx)(It,{children:(0,I.jsx)(Rt,{children:`Preset for spent Sprint rewards`})}),(0,I.jsx)(ht,{onChange:x.setComputeAutoBoostType,value:v.intro.computeAutoBoostType??`standard`})]})]})]}),v.computeFlops?.pageUnlocked&&(0,I.jsxs)(R,{"aria-label":`compute autobuyers category`,children:[(0,I.jsx)(z,{children:`Compute Autobuyers`}),(0,I.jsx)(At,{"aria-label":`compute autobuyer tiles`,role:`group`,children:Pe.map(e=>{let t=(v.computeFlopsAutobuyers?.[e.id]??null)!==null,n=v.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=ze(e.id);return(0,I.jsxs)(jt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,I.jsx)(Mt,{$dimmed:!t,children:(0,I.jsx)(Tt,{tier:e})}),t?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(k,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,I.jsx)(Pt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>x.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,I.jsx)(Ft,{children:(0,I.jsx)(Jt,{current:D,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,I.jsxs)(Ct,{"aria-label":`prestige firmware page`,children:[Y&&(0,I.jsxs)(R,{"aria-label":`purge points category`,children:[(0,I.jsx)(z,{children:`Purge Points`}),[[v.prestigeSpeedBonusUnlocked?null:1,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:v.prestigeSpeedBonusUnlocked?`Production ×${rn(at)}`:`Production ×1 → ×${rn(at)}`,children:v.prestigeSpeedBonusUnlocked?(0,I.jsx)(W,{icon:`🚀`,name:`Speed bonus`}):(0,I.jsx)(G,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!nt,icon:`🔓`,label:`${O(1)} PP`,onClick:x.buyPrestigeSpeedBonus,points:T,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[L,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${mt}: ${ie.map(e=>O(e)).join(` / `)} PP, up to ${q(86400)}.`,icon:`😴`,name:`Sleep mode`,value:L===null?`Time away: up to ${dt}`:`Time away: up to ${dt} → ${pt}`,children:L===null?(0,I.jsx)(W,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,I.jsx)(G,{ariaLabel:`Buy Sleep mode level ${ut+1} for ${O(L)} Purge Points — +${mt} of time away`,color:`#a78bfa`,cost:L,disabled:T<L,icon:`⏫`,label:`${O(L)} PP`,onClick:x.buySleepModeCapUpgrade,points:T,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[P,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:an(N),children:(0,I.jsx)(G,{ariaLabel:`Buy Compression level ${N+1} for ${O(P)} Purge Points — ${N<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:P,disabled:!Ye,icon:`⏫`,label:`${O(P)} PP`,onClick:x.buyPrestigeDoublePp,points:T,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,me,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,it,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=y(v,e),o=h(v,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,I.jsx)(W,{icon:n,name:t,title:`${t} at its maximum`}):(0,I.jsx)(G,{ariaLabel:`Buy ${t} level ${a+1} for ${O(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!te(v,e),icon:`⏫`,label:`${O(o)} PP`,onClick:()=>x.buyFactoryTuning(e),points:T,progressLabel:`${t} PP progress`})},e)]}),[B,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:vt?`${vt} completed at start`:`Skip the first Scale Up`,children:B===null?(0,I.jsx)(W,{icon:`⏩`,name:`Scale Up Head Start`}):(0,I.jsx)(G,{ariaLabel:`Buy Scale Up Head Start level ${vt+1} for ${O(B)} Purge Points`,color:C.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:B,disabled:!he(v),icon:`⏩`,label:`${O(B)} PP`,onClick:x.buyScaleUpHeadStart,points:T,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[H,V>0&&(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Level 1 is free at 16 lifetime Purges. Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${Bt(Math.max(1,V))}% · ${Vt}`,children:H===null?(0,I.jsx)(W,{icon:`📈`,name:`Purge Dividend`}):(0,I.jsx)(G,{ariaLabel:`Buy Purge Dividend ${Bt(Lt)}% for ${O(H)} Purge Points`,color:`#22c55e`,cost:H,disabled:!b(v),icon:`🔓`,label:`${O(H)} PP`,onClick:x.buyPurgeDividend,points:T,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[v.cacheWarmUnlocked?null:20,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${_t.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:v.cacheWarmUnlocked?`Runs start with ${_t.symbol} level 1 done`:`Start runs with ${_t.symbol} level 1 done`,children:v.cacheWarmUnlocked?(0,I.jsx)(W,{icon:`🔥`,name:`Cache Warm`}):(0,I.jsx)(G,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!gt,icon:`🔓`,label:`${O(20)} PP`,onClick:x.buyCacheWarm,points:T,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[v.playtimeBonusUnlocked?null:100,(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:v.playtimeBonusUnlocked?`Production ×${rn(Ht)}`:`+1% production per hour played`,children:v.playtimeBonusUnlocked?(0,I.jsx)(W,{icon:`⏱`,name:`Playtime bonus`}):(0,I.jsx)(G,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!st,icon:`🔓`,label:`${O(100)} PP`,onClick:x.buyPlaytimeBonus,points:T,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(v.autoPurge!=null||be(v))&&(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:be(v)?null:`Keep producing past 1 Googol Bytes`,children:be(v)?(0,I.jsx)(W,{icon:`♾`,name:`Overflow mode`}):(0,I.jsx)(Kt,{$color:C.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,I.jsxs)(R,{"aria-label":`purchasing category`,children:[(0,I.jsx)(z,{children:`Purchasing`}),(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,I.jsx)(ft,{game:r})}),(on||Y)&&(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:F(v)?null:`Locked: earn the Click fast, buy max achievement`,children:F(v)?(0,I.jsx)(lt,{game:r}):null})]}),Ae(v)&&Ke(v)&&(0,I.jsxs)(R,{"aria-label":`sprint rewards category`,children:[(0,I.jsx)(z,{children:`Sprints`}),(0,I.jsx)(J,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,I.jsx)(yt,{onChange:x.setTrialRewardChoice,value:ge(v)})})]})]}),hn=Z!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=_?s(v):null,vn=(e,n=!1)=>{let r=X.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=Ce(X,e,t);return n&&{...n,title:n.label}},o=X.findIndex(t=>t.id===e),s={currentAttention:_n[e],previousAttention:t(_n,X.slice(0,o).map(e=>e.id)),nextAttention:t(_n,X.slice(o+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:n?void 0:Q.navigateAdjacent,focusSource:!n&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,I.jsx)(tt.Provider,{value:s,children:(0,I.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,I.jsx)(a,{title:r.label,icon:r.icon,children:Y&&(0,I.jsxs)(se,{"aria-label":`purge points display`,children:[`✦ `,O(T),` PP`]})}),gn(e),n&&(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,I.jsx)(Qe,{enabled:g&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,I.jsxs)(xt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[_?(0,I.jsx)(Ve,{swipe:Q,renderPreview:e=>vn(e,!0),children:vn(Z)}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(a,{title:`Firmware Upgrades`,children:Y&&(0,I.jsxs)(se,{"aria-label":`purge points display`,children:[`✦ `,O(T),` PP`]})}),(0,I.jsx)(d,{label:`firmware view`,onChange:A,tabs:X.map(e=>({...e,adornment:cn[e.id]&&(0,I.jsx)(St,{"aria-label":cn[e.id]})})),value:Z}),(0,I.jsx)(Ve,{swipe:Q,renderPreview:e=>(0,I.jsxs)(I.Fragment,{children:[gn(e),(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Z)})]}),(0,I.jsx)(We,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,I.jsx)(ct,{def:je?e.find(e=>e.id===je):null,onCancel:()=>j(null),onConfirm:()=>{x.enterChallenge(je),j(null)},state:v})]})})};export{en as KernelUpgrades,Xt as PERKS_TABS,Z as default};