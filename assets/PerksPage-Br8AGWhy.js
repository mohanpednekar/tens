import{$n as e,An as t,Bn as n,Bt as r,C as i,Cn as a,Cr as o,D as s,E as c,En as l,Er as u,Fn as d,Fr as f,Ft as p,Gn as m,Hr as h,Ht as g,Ir as _,It as v,Kn as y,Kt as ee,Ln as te,Lr as ne,Lt as re,Mn as ie,Nn as ae,O as oe,Ot as b,Pn as x,Qn as se,Rn as ce,Rr as S,Rt as C,S as le,Si as w,T as ue,Tr as T,Un as de,Ur as fe,Vn as pe,Vt as me,Wn as he,X as ge,Zn as _e,Zr as E,_ as ve,_i as D,an as ye,ar as be,bn as xe,br as Se,cn as Ce,cr as we,d as Te,di as Ee,dn as De,dr as Oe,ei as ke,er as Ae,f as je,fi as Me,fn as Ne,fr as O,gi as k,gr as Pe,h as Fe,hr as Ie,in as Le,ir as Re,jn as ze,k as Be,ln as Ve,lr as He,nn as Ue,nr as A,on as We,p as Ge,pi as Ke,rn as qe,sn as Je,tr as Ye,u as Xe,un as Ze,v as j,vn as M,w as Qe,wn as N,wr as P,xi as $e,xn as et,xr as F,yi as tt,yn as nt,yr as rt,zn as it,zr as at,zt as ot}from"./index-C0fFj0Gv.js";import{t as st}from"./Switch-CBMnJjAT.js";import{t as ct}from"./FactoryTab-CtLGgwX4.js";var I=u(),lt=({game:e})=>{if(!se(e.state))return null;let t=!!e.buyMaxMode;return(0,I.jsx)(st,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},ut=D.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,L=D(F)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,dt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ft=({game:e})=>(0,I.jsx)(ut,{role:`group`,"aria-label":`buy mode`,children:dt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,I.jsx)(L,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),pt=D.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,mt=D(F)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ht=({value:e,onChange:t})=>(0,I.jsx)(pt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(S).map(n=>{let r=b[n],i=e===n;return(0,I.jsx)(mt,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),gt=D.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,R=D(F)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],vt=({value:e,onChange:t})=>(0,I.jsx)(gt,{role:`group`,"aria-label":`sprint reward choice`,children:_t.map(n=>{let r=e===n.id;return(0,I.jsx)(R,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),z=w($e(),1),yt=D.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,bt=D.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,xt=D.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,B=D(Fe)`
  gap: 0.4rem;
`,V=D.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,H=D.div`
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
`,St=D.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,Ct=({tier:e})=>(0,I.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,I.jsx)(T,{children:e.name}),(0,I.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),wt=D.div`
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
`,Tt=D.div`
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
`,Et=D.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Dt=D.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Ot=D.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,kt=D.div`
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
`,At=D.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,jt=D.span`
  display: flex;
  gap: 4px;
`,Mt=D.button`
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
`,Nt=D.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Pt=D.div`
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
`,U=D.span`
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
`,W=D.span`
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
`,Ft=D.div`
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
`,It=D.span`
  font-weight: 600;
  min-width: 0;
`,Lt=D.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,G=D.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Rt=D.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,zt=D.button`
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
`,Bt=D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Vt=D.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ht=D.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ut=D(F)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Wt=D.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Gt=(e,t)=>Math.min(100,Math.round(e/t*100)),Kt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=tt();return(0,I.jsxs)(Vt,{children:[(0,I.jsx)(Wt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,I.jsxs)(I.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,I.jsx)(T,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=tt();return(0,I.jsxs)(Wt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:s,icon:c,label:l,progressLabel:u})=>(0,I.jsxs)(Ut,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:s,type:`button`,$progress:Gt(r,n),$progressColor:t,children:[(0,I.jsx)(o,{children:c}),(0,I.jsx)(P,{children:l}),(0,I.jsx)(T,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),qt=D(st)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,I.jsxs)(wt,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,I.jsxs)(Pt,{$narrow:t,$wrap:r,children:[(0,I.jsxs)(It,{children:[s&&l&&!i&&(0,I.jsx)(T,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,I.jsx)(G,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,I.jsx)(Lt,{children:i})),o]}),s&&p&&(0,I.jsx)(U,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,I.jsx)(W,{$narrow:t,children:y}),s&&l&&(0,I.jsx)(qt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,I.jsx)(Ft,{$narrow:t,children:y})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=D.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=D.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=D(F)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Qt({game:e}){let{state:t,actions:n}=e,i=tt(),a=t.eons?.balance??0,o=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:o})=>(0,I.jsx)(q,{ariaLabel:e,color:i.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${O(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:a,progressLabel:o}),s=e=>`${O(e*100)}%/s`,c=t.hyperscalerCount??0,l=nt(t,`hyperscalerEfficiency`),u=A(t,`hyperscalerEfficiency`),d=at,f=e=>d+e*ke,p=M(`hyperscalerEfficiency`,l),m=nt(t,`eonAmplifier`),h=A(t,`eonAmplifier`),g=M(`eonAmplifier`,m),_=!!t.eonsUpgrades?.autoHyperscalerUnlocked,v=t.eonsUpgrades?.autoHyperscalerEnabled??!0,y=N(c);return(0,I.jsxs)(B,{"aria-label":`kernels category`,children:[(0,I.jsx)(V,{children:`Kernel upgrades`}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${s(f(l))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${c} owned · +${s(f(l))} each`,children:o({ariaLabel:`Buy hyperscaler for ${O(y)} Kernels`,cost:y,disabled:!r(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${s(ke)} per second to every hyperscaler. Level ${l} of ${E.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:u?`Level ${l} (max)`:`+${s(f(l))} → +${s(f(l+1))} each`,children:u?(0,I.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):o({ariaLabel:`Buy hyperscaler efficiency for ${O(p)} Kernels`,cost:p,disabled:!C(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${m} of ${E.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:h?`${O(xe(t))} Kernels per Reboot (max)`:`${O(xe(t))} → ${O(xe({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:m+1}}))} Kernels per Reboot`,children:h?(0,I.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):o({ariaLabel:`Buy kernel amplifier for ${O(g)} Kernels`,cost:g,disabled:!C(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,I.jsx)(Y,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:_?null:`Buys hyperscalers for you`,children:_?(0,I.jsx)(qt,{$on:v,"aria-label":`Auto Hyperscaler`,"aria-pressed":v,onClick:()=>n.setAutoHyperscalerEnabled(!v),title:`${v?`Pause`:`Resume`} Auto Hyperscaler`}):o({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!re(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var $t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),nn=e=>`${Number((e/3600).toFixed(1))}h`,rn=e=>{let t=x(e+1);if(t>1)return`${O(x(e))} → ${O(t)} PP per extra digit`;let[n,r]=[ae(e),ae(e+1)];return`1 PP per ${O(n)} → ${O(r)} extra digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=j(e??n,{title:n});return(0,I.jsxs)(H,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,I.jsxs)(Rt,{children:[(0,I.jsx)(It,{children:(0,I.jsxs)(zt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,I.jsx)(Lt,{children:t}),n]})}),r&&(0,I.jsx)(Ht,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,I.jsxs)(X,{"aria-label":`${n} description`,children:[r&&(0,I.jsx)(an,{children:r}),(0,I.jsx)(Z,{children:i})]}):(0,I.jsx)(Bt,{"aria-label":`${n} description`,children:i}))]})},X=D.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,an=D.p`
  font-weight: 600;
  margin: 0;
`,Z=D.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,on=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Q=({game:r,ref:o,onTabChange:u,tabletSinglePage:re=!1,fullScreens:ae=!1})=>{let{state:b,actions:x}=r,S=tt(),{purge:C}=b,w=C.points??0,E=C.count??0,D=b.era?.count??0,xe=E===0,ke=be(b),[k,Fe]=(0,z.useState)(`automation`),[A,j]=(0,z.useState)(null),M=we(b),N=b.prestigeDoublePpLevel??0,P=ie(N),$e=!xe&&w>=P,nt=!b.prestigeSpeedBonusUnlocked&&w>=1,at=d(E,!0),st=!b.playtimeBonusUnlocked&&w>=100,ut=n(b),L=pe(ut),dt=nn(l(b)),pt=nn(l({...b,sleepModeCapLevel:ut+1})),mt=nn(Ee),gt=!b.cacheWarmUnlocked&&w>=20,R=Ne(b),_t=ce(b),H=te(b),U=C.dividend?.level??0,W=Ie(C.dividend),Ft=W===null?U:U+1,{amount:Lt,interval:G}=Pe(C.dividend,Math.max(1,U)),Rt=e=>Math.round(e*100/10),zt=M?`Paused in Challenge`:G>0?`+${O(Lt)} PP every ${G<60?`${O(G)}s`:ee(G)}`:`Complete a timed Purge`,Bt=ze({...b,playtimeBonusUnlocked:!0}),Vt=fe.some(e=>!!b.intro?.[e.autoFlagField]),Ht=b.computeAutoChargeEnabled??!0,Ut=b.intro?.computeAutoBoostEnabled??!0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},qt=Gt(on,e=>e.owned(b)),Qt=Gt(Ke,e=>(b.autobuyers?.[e.id]??null)!==null||!!b.tierTickspeedAutobuyer?.[e.id]),X=E>=1||D>=1,an=se(b),Z=[...Jt.filter(e=>e.id===`automation`?X||Vt:X||an)],Q=Z.some(e=>e.id===k)?k:Z[0]?.id;(0,z.useEffect)(()=>(u?.(Q),()=>u?.(null)),[u,Q]);let $=Te(Z,Q,Fe,{inner:!0,dark:S.mode===`dark`});(0,z.useImperativeHandle)(o,()=>({cycleTab(){Z.length<2||Fe(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let sn={automation:s(b)&&`automation perk available`,prestige:oe(b)&&`prestige perk available`},cn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,I.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:ke||w<t,icon:`⏫`,label:r??`${O(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),ln=t=>e(b,t.id)?(0,I.jsxs)(F,{"aria-label":`Start challenge ${p(t)} to unlock ${t.target} speed upgrades${M?` (disabled: another challenge is active)`:``}`,disabled:!!M,onClick:()=>j(t.id),title:`Complete challenge ${t.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,t.id]}):(0,I.jsxs)(F,{"aria-label":`Challenge ${t.id} ${v(t).toLowerCase()}`,disabled:!0,title:v(t),type:`button`,variant:`prestige`,children:[`🔒 `,t.id]}),un=(e,t)=>{let n=He(e,t);return n&&!Oe(b,n.id)?n:null},dn=Ke.every(e=>{let t=b.autobuyerIntervalLevels?.[e.id]??0,n=b.tierTickspeedIntervalLevels?.[e.id]??0;return(b.autobuyers[e.id]??null)!==null&&!!b.tierTickspeedAutobuyer?.[e.id]&&t>=Je(e.id)&&n>=he()&&!un(`tierTickspeed`,e.id)&&!un(`tierAutobuyer`,e.id)}),fn=()=>{let e=Ue(b),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:_,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:f,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,I.jsx)(I.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,I.jsxs)(Yt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,I.jsx)(Zt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>x.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,I.jsx)(Xt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,I.jsx)(Zt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>x.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,I.jsxs)(xt,{"aria-label":`automation firmware page`,children:[X&&(0,I.jsxs)(B,{"aria-label":`global automation category`,children:[(0,I.jsx)(V,{children:`Global Automation`}),(0,I.jsx)(St,{children:qt.map(e=>{let t=e.owned(b),n=e.enabled(b),r=_e(b,e.key),i=b.automationIntervalLevels?.[e.key]??0,o=i>=Ve(e.key),s=De(e.key,i),c=He(`global`,e.key),l=c&&!Oe(b,c.id)?c:null;return(0,I.jsx)(J,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,I.jsx)(Kt,{current:E,milestone:a(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>x[e.setEnabled](!n),owned:t,ownedAction:r?l?ln(l):cn({maxed:o,cost:s,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${O(s)} Purge Points — interval ×0.9`,onClick:()=>x.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!o?en(Ze(b,e.key)*1e3):null,title:r&&o?`${e.name}: every ${$t(Ze(b,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),b.autoPurge!=null&&fn()]}),X&&(0,I.jsxs)(B,{"aria-label":`tier autobuyers category`,children:[(0,I.jsx)(V,{children:`Tier Autobuyers`}),dn?(0,I.jsx)(Ot,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Ke.map((e,t)=>{let n=b.autobuyersEnabled?.[e.id]??!0,r=b.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,I.jsxs)(kt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,I.jsx)(At,{$color:S.tierAccents[t%S.tierAccents.length],children:(0,I.jsx)(Ct,{tier:e})}),(0,I.jsxs)(jt,{children:[(0,I.jsx)(T,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Mt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,I.jsx)(T,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,I.jsx)(Mt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>x.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,I.jsxs)(Et,{children:[(0,I.jsxs)(Dt,{"aria-hidden":`true`,children:[(0,I.jsx)(`span`,{children:`Tier`}),(0,I.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,I.jsx)(`span`,{children:`🤖 Buy`})]}),Qt.map((e,t)=>{let n=(b.autobuyers[e.id]??null)!==null,r=b.autobuyersEnabled?.[e.id]??!0,i=Ce(e.id),a=b.autobuyerIntervalLevels?.[e.id]??0,o=a>=Je(e.id),s=a>=Le(e.id),c=n?qe(b,e.id):1,l=We(a,e.id),u=b.tierTickspeedAutobuyer?.[e.id]??!1,d=b.tierTickspeedAutobuyerEnabled?.[e.id]??!0,f=b.tierTickspeedIntervalLevels?.[e.id]??0,p=f>=he(),h=y(f,e.id),g=un(`tierTickspeed`,e.id),_=un(`tierAutobuyer`,e.id);return(0,I.jsxs)(Tt,{$accent:S.tierAccents[t%S.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,I.jsx)(Ct,{tier:e}),(0,I.jsx)(J,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:d,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(Kt,{current:E,milestone:de(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!d),owned:u,ownedAction:g?ln(g):cn({maxed:p,cost:h,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${f+1} for ${O(h)} Purge Points — interval ×0.9`,onClick:()=>x.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:u&&!p?en(m(b,e.id)*1e3):null,title:u&&p?`${e.name} tickspeed autobuyer: every ${$t(m(b,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,I.jsx)(J,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(Kt,{current:E,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>x.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:_?ln(_):cn({maxed:o,cost:l,ariaLabel:s?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${O(l)} Purge Points — doubles levels bought per attempt to up to ${c*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${O(l)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>x.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:s?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?c>1?`×${c}`:en(ye(b,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${$t(ye(b,e.id)*1e3)} · ${c}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Vt&&(0,I.jsxs)(B,{"aria-label":`power automation category`,children:[(0,I.jsx)(V,{children:`Power Automation`}),(0,I.jsxs)(St,{children:[Vt&&(0,I.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Ht,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>x.setComputeAutoChargeEnabled(!Ht),owned:!0,statusTitle:Ht?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,I.jsx)(J,{ariaLabel:`auto boost row`,enabled:Ut,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>x.setComputeAutoBoostEnabled(!Ut),owned:!0,statusTitle:Ut?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,I.jsxs)(wt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,I.jsx)(Pt,{children:(0,I.jsx)(It,{children:`Preset for spent Sprint rewards`})}),(0,I.jsx)(ht,{onChange:x.setComputeAutoBoostType,value:b.intro.computeAutoBoostType??`standard`})]})]})]}),b.computeFlops?.pageUnlocked&&(0,I.jsxs)(B,{"aria-label":`compute autobuyers category`,children:[(0,I.jsx)(V,{children:`Compute Autobuyers`}),(0,I.jsx)(Ot,{"aria-label":`compute autobuyer tiles`,role:`group`,children:h.map(e=>{let t=(b.computeFlopsAutobuyers?.[e.id]??null)!==null,n=b.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=et(e.id);return(0,I.jsxs)(kt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,I.jsx)(At,{$dimmed:!t,children:(0,I.jsx)(Ct,{tier:e})}),t?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(T,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,I.jsx)(Mt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>x.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,I.jsx)(Nt,{children:(0,I.jsx)(Kt,{current:D,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,I.jsxs)(xt,{"aria-label":`prestige firmware page`,children:[X&&(0,I.jsxs)(B,{"aria-label":`purge points category`,children:[(0,I.jsx)(V,{children:`Purge Points`}),[[b.prestigeSpeedBonusUnlocked?null:1,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:b.prestigeSpeedBonusUnlocked?`Production ×${tn(at)}`:`Production ×1 → ×${tn(at)}`,children:b.prestigeSpeedBonusUnlocked?(0,I.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,I.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!nt,icon:`🔓`,label:`${O(1)} PP`,onClick:x.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[L,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${mt}: ${Me.map(e=>O(e)).join(` / `)} PP, up to ${nn(86400)}.`,icon:`😴`,name:`Sleep mode`,value:L===null?`Time away: up to ${dt}`:`Time away: up to ${dt} → ${pt}`,children:L===null?(0,I.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,I.jsx)(q,{ariaLabel:`Buy Sleep mode level ${ut+1} for ${O(L)} Purge Points — +${mt} of time away`,color:`#a78bfa`,cost:L,disabled:w<L,icon:`⏫`,label:`${O(L)} PP`,onClick:x.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[P,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:rn(N),children:(0,I.jsx)(q,{ariaLabel:`Buy Compression level ${N+1} for ${O(P)} Purge Points — ${N<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:P,disabled:!$e,icon:`⏫`,label:`${O(P)} PP`,onClick:x.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,it,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,t,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=Se(b,e),o=rt(b,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,I.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,I.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${O(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!ot(b,e),icon:`⏫`,label:`${O(o)} PP`,onClick:()=>x.buyFactoryTuning(e),points:w,progressLabel:`${t} PP progress`})},e)]}),[H,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:_t?`${_t} completed at start`:`Skip the first Scale Up`,children:H===null?(0,I.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,I.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${_t+1} for ${O(H)} Purge Points`,color:S.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:H,disabled:!g(b),icon:`⏩`,label:`${O(H)} PP`,onClick:x.buyScaleUpHeadStart,points:w,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[W,U>0&&(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Level 1 is free at 16 lifetime Purges. Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${Rt(Math.max(1,U))}% · ${zt}`,children:W===null?(0,I.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,I.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Rt(Ft)}% for ${O(W)} Purge Points`,color:`#22c55e`,cost:W,disabled:!me(b),icon:`🔓`,label:`${O(W)} PP`,onClick:x.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[b.cacheWarmUnlocked?null:20,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${R.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:b.cacheWarmUnlocked?`Runs start with ${R.symbol} level 1 done`:`Start runs with ${R.symbol} level 1 done`,children:b.cacheWarmUnlocked?(0,I.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,I.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!gt,icon:`🔓`,label:`${O(20)} PP`,onClick:x.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[b.playtimeBonusUnlocked?null:100,(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:b.playtimeBonusUnlocked?`Production ×${tn(Bt)}`:`+1% production per hour played`,children:b.playtimeBonusUnlocked?(0,I.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,I.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!st,icon:`🔓`,label:`${O(100)} PP`,onClick:x.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(b.autoPurge!=null||Re(b))&&(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:Re(b)?null:`Keep producing past 1 Googol Bytes`,children:Re(b)?(0,I.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,I.jsx)(Wt,{$color:S.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,I.jsxs)(B,{"aria-label":`purchasing category`,children:[(0,I.jsx)(V,{children:`Purchasing`}),(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,I.jsx)(ft,{game:r})}),(an||X)&&(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:se(b)?null:`Locked: earn the Click fast, buy max achievement`,children:se(b)?(0,I.jsx)(lt,{game:r}):null})]}),Ae(b)&&Ye(b)&&(0,I.jsxs)(B,{"aria-label":`sprint rewards category`,children:[(0,I.jsx)(V,{children:`Sprints`}),(0,I.jsx)(Y,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,I.jsx)(vt,{onChange:x.setTrialRewardChoice,value:ge(b)})})]})]}),hn=Q!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=ae?c(b):null,vn=(e,t=!1)=>{let n=Z.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Xe(Z,e,t);return n&&{...n,title:n.label}},a=Z.findIndex(t=>t.id===e),o={currentAttention:_n[e],previousAttention:Be(_n,Z.slice(0,a).map(e=>e.id)),nextAttention:Be(_n,Z.slice(a+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:$.navigateAdjacent,focusSource:!t&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,I.jsx)(i.Provider,{value:o,children:(0,I.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,I.jsx)(le,{title:n.label,icon:n.icon,children:X&&(0,I.jsxs)(Qe,{"aria-label":`purge points display`,children:[`✦ `,O(w),` PP`]})}),gn(e),t&&(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,I.jsx)(ve,{enabled:re&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,I.jsxs)(yt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[ae?(0,I.jsx)(Ge,{swipe:$,renderPreview:e=>vn(e,!0),children:vn(Q)}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(le,{title:`Firmware Upgrades`,children:X&&(0,I.jsxs)(Qe,{"aria-label":`purge points display`,children:[`✦ `,O(w),` PP`]})}),(0,I.jsx)(ue,{label:`firmware view`,onChange:Fe,tabs:Z.map(e=>({...e,adornment:sn[e.id]&&(0,I.jsx)(bt,{"aria-label":sn[e.id]})})),value:Q}),(0,I.jsx)(Ge,{swipe:$,renderPreview:e=>(0,I.jsxs)(I.Fragment,{children:[gn(e),(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Q)})]}),(0,I.jsx)(je,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,I.jsx)(ct,{def:A?ne.find(e=>e.id===A):null,onCancel:()=>j(null),onConfirm:()=>{x.enterChallenge(A),j(null)},state:b})]})})};export{Qt as KernelUpgrades,Jt as PERKS_TABS,Q as default};