import{$ as e,$i as t,$n as n,Bi as r,Bn as i,Ci as a,Dr as o,Er as s,F as c,Fn as l,Fr as u,H as d,Hr as f,In as p,Ir as m,J as h,K as g,Li as _,Ln as v,Lr as y,M as b,Mn as ee,N as te,Nn as ne,Nr as re,Oi as ie,P as ae,Pn as oe,Pr as se,Q as ce,Qi as le,Qn as ue,Qr as x,Qt as de,Rn as fe,Rr as S,Si as pe,Sn as me,St as he,Ti as C,Tr as ge,Un as _e,V as ve,Vn as ye,Vr as be,Xn as w,Y as xe,Yr as Se,Z as Ce,Zi as we,Zn as T,Zr as Te,_n as Ee,_r as De,ai as Oe,ar as ke,br as Ae,ca as E,cn as je,di as D,dr as Me,et as Ne,fi as O,fn as Pe,fr as Fe,gn as Ie,hn as Le,ia as k,ki as Re,li as ze,lr as Be,mn as Ve,mr as He,ni as Ue,oa as We,oi as Ge,pn as A,pr as j,q as Ke,qr as qe,ra as M,rr as N,sa as P,si as F,sn as Je,ti as Ye,tr as Xe,ui as Ze,ur as Qe,vr as $e,wi as et,wr as tt,xi as nt,xr as rt,yr as it,z as at,zn as ot}from"./index-C9AhKAhF.js";import{t as st}from"./Switch-WQesbzV4.js";import{t as ct}from"./FactoryTab-gscnh638.js";var I=O(),lt=({game:e})=>{if(!se(e.state))return null;let t=!!e.buyMaxMode;return(0,I.jsx)(st,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},ut=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,L=k(F)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&M`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,dt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ft=({game:e})=>(0,I.jsx)(ut,{role:`group`,"aria-label":`buy mode`,children:dt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,I.jsx)(L,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),pt=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,mt=k(F)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&M`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ht=({value:e,onChange:t})=>(0,I.jsx)(pt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(et).map(n=>{let r=de[n],i=e===n;return(0,I.jsx)(mt,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),gt=k.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,R=k(F)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&M`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],vt=({value:e,onChange:t})=>(0,I.jsx)(gt,{role:`group`,"aria-label":`sprint reward choice`,children:_t.map(n=>{let r=e===n.id;return(0,I.jsx)(R,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),yt=E(P(),1),bt=k.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,xt=k.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,St=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,z=k(at)`
  gap: 0.4rem;
`,B=k.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,V=k.div`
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
`,Ct=k.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,wt=({tier:e})=>(0,I.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,I.jsx)(D,{children:e.name}),(0,I.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=k.div`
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
`,Et=k.div`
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
`,Dt=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Ot=k.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,kt=k.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,At=k.div`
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
`,jt=k.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Mt=k.span`
  display: flex;
  gap: 4px;
`,Nt=k.button`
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
`,Pt=k.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ft=k.div`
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
`,H=k.span`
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
`,U=k.span`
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
`,It=k.div`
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
`,Lt=k.span`
  font-weight: 600;
  min-width: 0;
`,Rt=k.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,W=k.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,zt=k.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Bt=k.button`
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
`,Vt=k.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ht=k.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ut=k.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Wt=k(F)`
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
`,Kt=(e,t)=>Math.min(100,Math.round(e/t*100)),qt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=We();return(0,I.jsxs)(Ht,{children:[(0,I.jsx)(Gt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,I.jsxs)(I.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,I.jsx)(D,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=We();return(0,I.jsxs)(Gt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,I.jsxs)(Wt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Kt(r,n),$progressColor:t,children:[(0,I.jsx)(ze,{children:s}),(0,I.jsx)(Ze,{children:c}),(0,I.jsx)(D,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Jt=k(st)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,q=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,I.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,I.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,I.jsxs)(Lt,{children:[s&&l&&!i&&(0,I.jsx)(D,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,I.jsx)(W,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,I.jsx)(Rt,{children:i})),o]}),s&&p&&(0,I.jsx)(H,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,I.jsx)(U,{$narrow:t,children:y}),s&&l&&(0,I.jsx)(Jt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,I.jsx)(It,{$narrow:t,children:y})]})},Yt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Xt=k.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Zt=k.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Qt=k(F)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function $t({game:e}){let{state:t,actions:n}=e,i=We(),a=t.eons?.balance??0,o=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:o})=>(0,I.jsx)(K,{ariaLabel:e,color:i.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${x(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:a,progressLabel:o}),s=e=>`${x(e*100)}%/s`,c=t.hyperscalerCount??0,l=T(t,`hyperscalerEfficiency`),u=S(t,`hyperscalerEfficiency`),d=C,f=e=>d+e*r,p=w(`hyperscalerEfficiency`,l),m=T(t,`eonAmplifier`),h=S(t,`eonAmplifier`),g=w(`eonAmplifier`,m),v=!!t.eonsUpgrades?.autoHyperscalerUnlocked,y=t.eonsUpgrades?.autoHyperscalerEnabled??!0,b=N(c);return(0,I.jsxs)(z,{"aria-label":`kernels category`,children:[(0,I.jsx)(B,{children:`Kernel upgrades`}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${s(f(l))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${c} owned · +${s(f(l))} each`,children:o({ariaLabel:`Buy hyperscaler for ${x(b)} Kernels`,cost:b,disabled:!Le(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${s(r)} per second to every hyperscaler. Level ${l} of ${_.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:u?`Level ${l} (max)`:`+${s(f(l))} → +${s(f(l+1))} each`,children:u?(0,I.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):o({ariaLabel:`Buy hyperscaler efficiency for ${x(p)} Kernels`,cost:p,disabled:!A(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${m} of ${_.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:h?`${x(ue(t))} Kernels per Reboot (max)`:`${x(ue(t))} → ${x(ue({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:m+1}}))} Kernels per Reboot`,children:h?(0,I.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):o({ariaLabel:`Buy kernel amplifier for ${x(g)} Kernels`,cost:g,disabled:!A(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,I.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:v?null:`Buys hyperscalers for you`,children:v?(0,I.jsx)(Jt,{$on:y,"aria-label":`Auto Hyperscaler`,"aria-pressed":y,onClick:()=>n.setAutoHyperscalerEnabled(!y),title:`${y?`Pause`:`Resume`} Auto Hyperscaler`}):o({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!Pe(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var en=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,tn=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,nn=e=>String(Number(e.toFixed(2))),rn=e=>`${Number((e/3600).toFixed(1))}h`,an=e=>{let t=j(e+1);if(t>1)return`${x(j(e))} → ${x(t)} PP per extra digit`;let[n,r]=[Fe(e),Fe(e+1)];return`1 PP per ${x(n)} → ${x(r)} extra digit${r===1?``:`s`}`},J=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=d(e??n,{title:n});return(0,I.jsxs)(V,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,I.jsxs)(zt,{children:[(0,I.jsx)(Lt,{children:(0,I.jsxs)(Bt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,I.jsx)(Rt,{children:t}),n]})}),r&&(0,I.jsx)(Ut,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,I.jsxs)(Y,{"aria-label":`${n} description`,children:[r&&(0,I.jsx)(on,{children:r}),(0,I.jsx)(X,{children:i})]}):(0,I.jsx)(Vt,{"aria-label":`${n} description`,children:i}))]})},Y=k.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,on=k.p`
  font-weight: 600;
  margin: 0;
`,X=k.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,sn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:r,ref:d,onTabChange:_,tabletSinglePage:ue=!1,fullScreens:de=!1})=>{let{state:S,actions:C}=r,w=We(),{purge:T}=S,E=T.points??0,O=T.count??0,Pe=S.era?.count??0,Fe=O===0,Le=f(S),[k,ze]=(0,yt.useState)(`automation`),[A,j]=(0,yt.useState)(null),M=qe(S),N=S.prestigeDoublePpLevel??0,P=Me(N),Ze=!Fe&&E>=P,et=!S.prestigeSpeedBonusUnlocked&&E>=1,at=He(O,!0),st=!S.playtimeBonusUnlocked&&E>=100,ut=Ae(S),L=rt(ut),dt=rn(ke(S)),pt=rn(ke({...S,sleepModeCapLevel:ut+1})),mt=rn(we),gt=!S.cacheWarmUnlocked&&E>=20,R=_e(S),_t=$e(S),V=De(S),H=T.dividend?.level??0,U=Ye(T.dividend),It=U===null?H:H+1,{amount:Rt,interval:W}=Ue(T.dividend,Math.max(1,H)),zt=e=>Math.round(e*100/10),Bt=M?`Paused in Challenge`:W>0?`+${x(Rt)} PP every ${W<60?`${x(W)}s`:me(W)}`:`Complete a timed Purge`,Vt=Qe({...S,playtimeBonusUnlocked:!0}),Ht=Re.some(e=>!!S.intro?.[e.autoFlagField]),Ut=S.computeAutoChargeEnabled??!0,Wt=S.intro?.computeAutoBoostEnabled??!0,Kt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Jt=Kt(sn,e=>e.owned(S)),$t=Kt(t,e=>(S.autobuyers?.[e.id]??null)!==null||!!S.tierTickspeedAutobuyer?.[e.id]),Y=O>=1||Pe>=1,on=se(S),X=[...Yt.filter(e=>e.id===`automation`?Y||Ht:Y||on)],Z=X.some(e=>e.id===k)?k:X[0]?.id;(0,yt.useEffect)(()=>(_?.(Z),()=>_?.(null)),[_,Z]);let Q=te(X,Z,ze,{inner:!0,dark:w.mode===`dark`});(0,yt.useImperativeHandle)(d,()=>({cycleTab(){X.length<2||ze(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let cn={automation:ce(S)&&`automation perk available`,prestige:e(S)&&`prestige perk available`},ln=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,I.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Le||E<t,icon:`⏫`,label:r??`${x(t)} PP`,onClick:i,points:E,progressLabel:a,title:o}),un=e=>u(S,e.id)?(0,I.jsxs)(F,{"aria-label":`Start challenge ${Je(e)} to unlock ${e.target} speed upgrades${M?` (disabled: another challenge is active)`:``}`,disabled:!!M,onClick:()=>j(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,I.jsxs)(F,{"aria-label":`Challenge ${e.id} ${je(e).toLowerCase()}`,disabled:!0,title:je(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),$=(e,t)=>{let n=Se(e,t);return n&&!Te(S,n.id)?n:null},dn=t.every(e=>{let t=S.autobuyerIntervalLevels?.[e.id]??0,n=S.tierTickspeedIntervalLevels?.[e.id]??0;return(S.autobuyers[e.id]??null)!==null&&!!S.tierTickspeedAutobuyer?.[e.id]&&t>=v(e.id)&&n>=ge()&&!$(`tierTickspeed`,e.id)&&!$(`tierAutobuyer`,e.id)}),fn=()=>{let e=ee(S),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:pe,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:nt,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,I.jsx)(I.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,I.jsxs)(Xt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,I.jsx)(Qt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>C.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,I.jsx)(Zt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,I.jsx)(Qt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>C.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,I.jsxs)(St,{"aria-label":`automation firmware page`,children:[Y&&(0,I.jsxs)(z,{"aria-label":`global automation category`,children:[(0,I.jsx)(B,{children:`Global Automation`}),(0,I.jsx)(Ct,{children:Jt.map(e=>{let t=e.owned(S),n=e.enabled(S),r=re(S,e.key),a=S.automationIntervalLevels?.[e.key]??0,o=a>=ot(e.key),s=ye(e.key,a),c=Se(`global`,e.key),l=c&&!Te(S,c.id)?c:null;return(0,I.jsx)(q,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,I.jsx)(qt,{current:O,milestone:Xe(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>C[e.setEnabled](!n),owned:t,ownedAction:r?l?un(l):ln({maxed:o,cost:s,ariaLabel:`Upgrade ${e.name} speed to level ${a+1} for ${x(s)} Purge Points — interval ×0.9`,onClick:()=>C.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!o?tn(i(S,e.key)*1e3):null,title:r&&o?`${e.name}: every ${en(i(S,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),S.autoPurge!=null&&fn()]}),Y&&(0,I.jsxs)(z,{"aria-label":`tier autobuyers category`,children:[(0,I.jsx)(B,{children:`Tier Autobuyers`}),dn?(0,I.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:t.map((e,t)=>{let n=S.autobuyersEnabled?.[e.id]??!0,r=S.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,I.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,I.jsx)(jt,{$color:w.tierAccents[t%w.tierAccents.length],children:(0,I.jsx)(wt,{tier:e})}),(0,I.jsxs)(Mt,{children:[(0,I.jsx)(D,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>C.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,I.jsx)(D,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,I.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>C.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,I.jsxs)(Dt,{children:[(0,I.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,I.jsx)(`span`,{children:`Tier`}),(0,I.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,I.jsx)(`span`,{children:`🤖 Buy`})]}),$t.map((e,t)=>{let n=(S.autobuyers[e.id]??null)!==null,r=S.autobuyersEnabled?.[e.id]??!0,i=fe(e.id),a=S.autobuyerIntervalLevels?.[e.id]??0,c=a>=v(e.id),u=a>=oe(e.id),d=n?ne(S,e.id):1,f=p(a,e.id),m=S.tierTickspeedAutobuyer?.[e.id]??!1,h=S.tierTickspeedAutobuyerEnabled?.[e.id]??!0,g=S.tierTickspeedIntervalLevels?.[e.id]??0,_=g>=ge(),y=o(g,e.id),b=$(`tierTickspeed`,e.id),ee=$(`tierAutobuyer`,e.id);return(0,I.jsxs)(Et,{$accent:w.tierAccents[t%w.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,I.jsx)(wt,{tier:e}),(0,I.jsx)(q,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:h,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(qt,{current:O,milestone:tt(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>C.setTierTickspeedAutobuyerEnabled(e.id,!h),owned:m,ownedAction:b?un(b):ln({maxed:_,cost:y,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${g+1} for ${x(y)} Purge Points — interval ×0.9`,onClick:()=>C.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:m&&!_?tn(s(S,e.id)*1e3):null,title:m&&_?`${e.name} tickspeed autobuyer: every ${en(s(S,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,I.jsx)(q,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(qt,{current:O,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>C.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:ee?un(ee):ln({maxed:c,cost:f,ariaLabel:u?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${x(f)} Purge Points — doubles levels bought per attempt to up to ${d*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${x(f)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>C.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:u?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!c?d>1?`×${d}`:tn(l(S,e.id)*1e3):null,title:n&&c?`${e.name} autobuyer: every ${en(l(S,e.id)*1e3)} · ${d}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Ht&&(0,I.jsxs)(z,{"aria-label":`power automation category`,children:[(0,I.jsx)(B,{children:`Power Automation`}),(0,I.jsxs)(Ct,{children:[Ht&&(0,I.jsx)(q,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>C.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,I.jsx)(q,{ariaLabel:`auto boost row`,enabled:Wt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>C.setComputeAutoBoostEnabled(!Wt),owned:!0,statusTitle:Wt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,I.jsxs)(Tt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,I.jsx)(Ft,{children:(0,I.jsx)(Lt,{children:`Preset for spent Sprint rewards`})}),(0,I.jsx)(ht,{onChange:C.setComputeAutoBoostType,value:S.intro.computeAutoBoostType??`standard`})]})]})]}),S.computeFlops?.pageUnlocked&&(0,I.jsxs)(z,{"aria-label":`compute autobuyers category`,children:[(0,I.jsx)(B,{children:`Compute Autobuyers`}),(0,I.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:ie.map(e=>{let t=(S.computeFlopsAutobuyers?.[e.id]??null)!==null,r=S.computeFlopsAutobuyersEnabled?.[e.id]??!0,i=`${e.name} (${e.outputLabel}) autobuyer`,a=n(e.id);return(0,I.jsxs)(At,{$on:t&&r,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,I.jsx)(jt,{$dimmed:!t,children:(0,I.jsx)(wt,{tier:e})}),t?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(D,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>C.setComputeFlopsAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:r?`on`:`paused`})]}):(0,I.jsx)(Pt,{children:(0,I.jsx)(qt,{current:Pe,display:`🔒 R${a}`,milestone:a,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,I.jsxs)(St,{"aria-label":`prestige firmware page`,children:[Y&&(0,I.jsxs)(z,{"aria-label":`purge points category`,children:[(0,I.jsx)(B,{children:`Purge Points`}),[[S.prestigeSpeedBonusUnlocked?null:1,(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:S.prestigeSpeedBonusUnlocked?`Production ×${nn(at)}`:`Production ×1 → ×${nn(at)}`,children:S.prestigeSpeedBonusUnlocked?(0,I.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,I.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!et,icon:`🔓`,label:`${x(1)} PP`,onClick:C.buyPrestigeSpeedBonus,points:E,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[L,(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${mt}: ${le.map(e=>x(e)).join(` / `)} PP, up to ${rn(86400)}.`,icon:`😴`,name:`Sleep mode`,value:L===null?`Time away: up to ${dt}`:`Time away: up to ${dt} → ${pt}`,children:L===null?(0,I.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,I.jsx)(K,{ariaLabel:`Buy Sleep mode level ${ut+1} for ${x(L)} Purge Points — +${mt} of time away`,color:`#a78bfa`,cost:L,disabled:E<L,icon:`⏫`,label:`${x(L)} PP`,onClick:C.buySleepModeCapUpgrade,points:E,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[P,(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:an(N),children:(0,I.jsx)(K,{ariaLabel:`Buy Compression level ${N+1} for ${x(P)} Purge Points — ${N<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:P,disabled:!Ze,icon:`⏫`,label:`${x(P)} PP`,onClick:C.buyPrestigeDoublePp,points:E,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,it,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,Be,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=Ge(S,e),o=Oe(S,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,I.jsx)(G,{icon:n,name:t,title:`${t} at its maximum`}):(0,I.jsx)(K,{ariaLabel:`Buy ${t} level ${a+1} for ${x(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Ve(S,e),icon:`⏫`,label:`${x(o)} PP`,onClick:()=>C.buyFactoryTuning(e),points:E,progressLabel:`${t} PP progress`})},e)]}),[V,(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply in Challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:_t?`${_t} completed at start`:`Skip the first Scale Up`,children:V===null?(0,I.jsx)(G,{icon:`⏩`,name:`Scale Up Head Start`}):(0,I.jsx)(K,{ariaLabel:`Buy Scale Up Head Start level ${_t+1} for ${x(V)} Purge Points`,color:w.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:V,disabled:!Ee(S),icon:`⏩`,label:`${x(V)} PP`,onClick:C.buyScaleUpHeadStart,points:E,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,H>0&&(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Level 1 is free at 16 lifetime Purges. Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${zt(Math.max(1,H))}% · ${Bt}`,children:U===null?(0,I.jsx)(G,{icon:`📈`,name:`Purge Dividend`}):(0,I.jsx)(K,{ariaLabel:`Buy Purge Dividend ${zt(It)}% for ${x(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!Ie(S),icon:`🔓`,label:`${x(U)} PP`,onClick:C.buyPurgeDividend,points:E,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[S.cacheWarmUnlocked?null:20,(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${R.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:S.cacheWarmUnlocked?`Runs start with ${R.symbol} level 1 done`:`Start runs with ${R.symbol} level 1 done`,children:S.cacheWarmUnlocked?(0,I.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,I.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!gt,icon:`🔓`,label:`${x(20)} PP`,onClick:C.buyCacheWarm,points:E,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[S.playtimeBonusUnlocked?null:100,(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:S.playtimeBonusUnlocked?`Production ×${nn(Vt)}`:`+1% production per hour played`,children:S.playtimeBonusUnlocked?(0,I.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,I.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!st,icon:`🔓`,label:`${x(100)} PP`,onClick:C.buyPlaytimeBonus,points:E,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(S.autoPurge!=null||be(S))&&(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:be(S)?null:`Keep producing past 1 Googol Bytes`,children:be(S)?(0,I.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,I.jsx)(Gt,{$color:w.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,I.jsxs)(z,{"aria-label":`purchasing category`,children:[(0,I.jsx)(B,{children:`Purchasing`}),(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,I.jsx)(ft,{game:r})}),(on||Y)&&(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:se(S)?null:`Locked: earn the Click fast, buy max achievement`,children:se(S)?(0,I.jsx)(lt,{game:r}):null})]}),m(S)&&y(S)&&(0,I.jsxs)(z,{"aria-label":`sprint rewards category`,children:[(0,I.jsx)(B,{children:`Sprints`}),(0,I.jsx)(J,{onOpen:C?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,I.jsx)(vt,{onChange:C.setTrialRewardChoice,value:he(S)})})]})]}),hn=Z!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=de?Ce(S):null,vn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=b(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:_n[e],previousAttention:Ne(_n,X.slice(0,i).map(e=>e.id)),nextAttention:Ne(_n,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,I.jsx)(Ke.Provider,{value:a,children:(0,I.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,I.jsx)(g,{title:n.label,icon:n.icon,children:Y&&(0,I.jsxs)(h,{"aria-label":`purge points display`,children:[`✦ `,x(E),` PP`]})}),gn(e),t&&(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,I.jsx)(ve,{enabled:ue&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,I.jsxs)(bt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[de?(0,I.jsx)(c,{swipe:Q,renderPreview:e=>vn(e,!0),children:vn(Z)}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(g,{title:`Firmware Upgrades`,children:Y&&(0,I.jsxs)(h,{"aria-label":`purge points display`,children:[`✦ `,x(E),` PP`]})}),(0,I.jsx)(xe,{label:`firmware view`,onChange:ze,tabs:X.map(e=>({...e,adornment:cn[e.id]&&(0,I.jsx)(xt,{"aria-label":cn[e.id]})})),value:Z}),(0,I.jsx)(c,{swipe:Q,renderPreview:e=>(0,I.jsxs)(I.Fragment,{children:[gn(e),(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Z)})]}),(0,I.jsx)(ae,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,I.jsx)(ct,{def:A?a.find(e=>e.id===A):null,onCancel:()=>j(null),onConfirm:()=>{C.enterChallenge(A),j(null)},state:S})]})})};export{$t as KernelUpgrades,Yt as PERKS_TABS,Z as default};