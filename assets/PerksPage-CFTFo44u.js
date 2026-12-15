import{$n as e,$r as t,A as n,Ai as r,Ar as i,At as a,Bn as o,Br as s,C as c,Cr as l,D as u,Di as d,Dn as f,E as p,Ei as m,En as h,Er as g,Fi as _,Fr as v,Gn as y,Gt as b,Hn as x,Ht as S,Ii as C,Jn as ee,Kn as te,Kt as ne,Ln as re,Lr as w,Lt as ie,Ni as ae,Nn as oe,Nr as se,O as ce,Pr as le,Qn as ue,Qr as de,Qt as fe,Rn as pe,Rr as me,Rt as he,T as ge,Ti as _e,Tn as ve,Tr as ye,Ut as T,Vn as E,Wt as be,Xr as xe,Yn as Se,Yr as Ce,Z as we,Zr as Te,_n as Ee,cn as De,cr as D,d as Oe,di as O,dn as ke,dr as Ae,er as je,f as Me,fn as Ne,fr as k,g as A,gn as Pe,gr as Fe,hn as Ie,hr as Le,ji as j,jn as M,k as Re,kn as ze,kr as Be,ln as Ve,lr as He,m as Ue,mi as We,mn as Ge,ni as Ke,p as qe,pn as Je,qn as Ye,qt as Xe,ri as Ze,sr as Qe,tr as $e,un as et,ur as tt,v as nt,vn as rt,w as it,wn as at,xr as ot,y as st,zn as ct,zr as N}from"./index-DIPqV8KF.js";import{t as lt}from"./Switch-BacSavQd.js";import{t as ut}from"./FactoryTab-CIto2wdI.js";var P=s(),dt=({game:e})=>{if(!D(e.state))return null;let t=!!e.buyMaxMode;return(0,P.jsx)(lt,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},F=j.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,I=j(v)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&r`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ft=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],pt=({game:e})=>(0,P.jsx)(F,{role:`group`,"aria-label":`buy mode`,children:ft.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,P.jsx)(I,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),mt=j.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,ht=j(v)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&r`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,gt=({value:e,onChange:t})=>(0,P.jsx)(mt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(de).map(n=>{let r=a[n],i=e===n;return(0,P.jsx)(ht,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),_t=j.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,L=j(v)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&r`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,R=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],vt=({value:e,onChange:t})=>(0,P.jsx)(_t,{role:`group`,"aria-label":`sprint reward choice`,children:R.map(n=>{let r=e===n.id;return(0,P.jsx)(L,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),yt=C(_(),1),bt=j.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,xt=j.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,St=j.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,z=j(A)`
  gap: 0.4rem;
`,B=j.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,V=j.div`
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
`,Ct=j.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,wt=({tier:e})=>(0,P.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,P.jsx)(N,{children:e.name}),(0,P.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Tt=j.div`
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
`,Et=j.div`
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
`,Dt=j.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Ot=j.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,kt=j.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,At=j.div`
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
`,jt=j.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Mt=j.span`
  display: flex;
  gap: 4px;
`,Nt=j.button`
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
`,Pt=j.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Ft=j.div`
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
`,H=j.span`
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
`,U=j.span`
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
`,It=j.div`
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
`,Lt=j.span`
  font-weight: 600;
  min-width: 0;
`,Rt=j.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,W=j.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,zt=j.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Bt=j.button`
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
`,Vt=j.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ht=j.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ut=j.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Wt=j(v)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Gt=j.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Kt=(e,t)=>Math.min(100,Math.round(e/t*100)),qt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=ae();return(0,P.jsxs)(Ht,{children:[(0,P.jsx)(Gt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,P.jsxs)(P.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,P.jsx)(N,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=ae();return(0,P.jsxs)(Gt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,P.jsxs)(Wt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Kt(r,n),$progressColor:t,children:[(0,P.jsx)(w,{children:s}),(0,P.jsx)(me,{children:c}),(0,P.jsx)(N,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Jt=j(lt)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,q=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,P.jsxs)(Tt,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,P.jsxs)(Ft,{$narrow:t,$wrap:r,children:[(0,P.jsxs)(Lt,{children:[s&&l&&!i&&(0,P.jsx)(N,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,P.jsx)(W,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,P.jsx)(Rt,{children:i})),o]}),s&&p&&(0,P.jsx)(H,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,P.jsx)(U,{$narrow:t,children:y}),s&&l&&(0,P.jsx)(Jt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,P.jsx)(It,{$narrow:t,children:y})]})},Yt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Xt=j.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Zt=j.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Qt=j(v)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function $t({game:e}){let{state:n,actions:r}=e,i=ae(),a=n.eons?.balance??0,o=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:o})=>(0,P.jsx)(K,{ariaLabel:e,color:i.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${g(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:a,progressLabel:o}),s=e=>`${g(e*100)}%/s`,c=n.hyperscalerCount??0,l=ve(n,`hyperscalerEfficiency`),u=k(n,`hyperscalerEfficiency`),d=t,f=e=>d+e*We,p=at(`hyperscalerEfficiency`,l),m=ve(n,`eonAmplifier`),_=k(n,`eonAmplifier`),v=at(`eonAmplifier`,m),y=!!n.eonsUpgrades?.autoHyperscalerUnlocked,x=n.eonsUpgrades?.autoHyperscalerEnabled??!0,C=M(c);return(0,P.jsxs)(z,{"aria-label":`kernels category`,children:[(0,P.jsx)(B,{children:`Kernel upgrades`}),(0,P.jsx)(J,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${s(f(l))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${c} owned · +${s(f(l))} each`,children:o({ariaLabel:`Buy hyperscaler for ${g(C)} Kernels`,cost:C,disabled:!b(n),onClick:r.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,P.jsx)(J,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${s(We)} per second to every hyperscaler. Level ${l} of ${O.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:u?`Level ${l} (max)`:`+${s(f(l))} → +${s(f(l+1))} each`,children:u?(0,P.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):o({ariaLabel:`Buy hyperscaler efficiency for ${g(p)} Kernels`,cost:p,disabled:!T(n,`hyperscalerEfficiency`),onClick:()=>r.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,P.jsx)(J,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${m} of ${O.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:_?`${g(h(n))} Kernels per Reboot (max)`:`${g(h(n))} → ${g(h({...n,eonsUpgrades:{...n.eonsUpgrades,eonAmplifierLevel:m+1}}))} Kernels per Reboot`,children:_?(0,P.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):o({ariaLabel:`Buy kernel amplifier for ${g(v)} Kernels`,cost:v,disabled:!T(n,`eonAmplifier`),onClick:()=>r.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,P.jsx)(J,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:y?null:`Buys hyperscalers for you`,children:y?(0,P.jsx)(Jt,{$on:x,"aria-label":`Auto Hyperscaler`,"aria-pressed":x,onClick:()=>r.setAutoHyperscalerEnabled(!x),title:`${x?`Pause`:`Resume`} Auto Hyperscaler`}):o({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!S(n),onClick:r.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var en=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,tn=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,nn=e=>String(Number(e.toFixed(2))),rn=e=>`${Number((e/3600).toFixed(1))}h`,an=e=>{let t=E(e+1);if(t>1)return`${g(E(e))} → ${g(t)} PP per extra digit`;let[n,r]=[o(e),o(e+1)];return`1 PP per ${g(n)} → ${g(r)} extra digit${r===1?``:`s`}`},J=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=st(e??n,{title:n});return(0,P.jsxs)(V,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,P.jsxs)(zt,{children:[(0,P.jsx)(Lt,{children:(0,P.jsxs)(Bt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,P.jsx)(Rt,{children:t}),n]})}),r&&(0,P.jsx)(Ut,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,P.jsxs)(Y,{"aria-label":`${n} description`,children:[r&&(0,P.jsx)(on,{children:r}),(0,P.jsx)(X,{children:i})]}):(0,P.jsx)(Vt,{"aria-label":`${n} description`,children:i}))]})},Y=j.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,on=j.p`
  font-weight: 600;
  margin: 0;
`,X=j.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,sn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:t,ref:r,onTabChange:a,tabletSinglePage:o=!1,fullScreens:s=!1})=>{let{state:h,actions:_}=t,b=ae(),{purge:S}=h,C=S.points??0,w=S.count??0,de=h.era?.count??0,me=w===0,ve=Fe(h),[T,E]=(0,yt.useState)(`automation`),[O,k]=(0,yt.useState)(null),A=ot(h),j=h.prestigeDoublePpLevel??0,M=ct(j),We=!me&&C>=M,at=!h.prestigeSpeedBonusUnlocked&&C>=1,st=x(w,!0),lt=!h.playtimeBonusUnlocked&&C>=100,F=ee(h),I=Se(F),ft=rn(oe(h)),mt=rn(oe({...h,sleepModeCapLevel:F+1})),ht=rn(_e),_t=!h.cacheWarmUnlocked&&C>=20,L=rt(h),R=te(h),V=y(h),H=S.dividend?.level??0,U=Be(S.dividend),It=U===null?H:H+1,{amount:Rt,interval:W}=i(S.dividend,Math.max(1,H)),zt=e=>Math.round(e*100/10),Bt=A?`Paused in Challenge`:W>0?`+${g(Rt)} PP every ${W<60?`${g(W)}s`:fe(W)}`:`Complete a timed Purge`,Vt=pe({...h,playtimeBonusUnlocked:!0}),Ht=Ze.some(e=>!!h.intro?.[e.autoFlagField]),Ut=h.computeAutoChargeEnabled??!0,Wt=h.intro?.computeAutoBoostEnabled??!0,Kt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Jt=Kt(sn,e=>e.owned(h)),$t=Kt(d,e=>(h.autobuyers?.[e.id]??null)!==null||!!h.tierTickspeedAutobuyer?.[e.id]),Y=w>=1||de>=1,on=D(h),X=[...Yt.filter(e=>e.id===`automation`?Y||Ht:Y||on)],Z=X.some(e=>e.id===T)?T:X[0]?.id;(0,yt.useEffect)(()=>(a?.(Z),()=>a?.(null)),[a,Z]);let Q=Me(X,Z,E,{inner:!0,dark:b.mode===`dark`});(0,yt.useImperativeHandle)(r,()=>({cycleTab(){X.length<2||E(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let cn={automation:ce(h)&&`automation perk available`,prestige:Re(h)&&`prestige perk available`},ln=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,P.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:ve||C<t,icon:`⏫`,label:r??`${g(t)} PP`,onClick:i,points:C,progressLabel:a,title:o}),un=e=>He(h,e.id)?(0,P.jsxs)(v,{"aria-label":`Start challenge ${ie(e)} to unlock ${e.target} speed upgrades${A?` (disabled: another challenge is active)`:``}`,disabled:!!A,onClick:()=>k(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,P.jsxs)(v,{"aria-label":`Challenge ${e.id} ${he(e).toLowerCase()}`,disabled:!0,title:he(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),$=(e,t)=>{let n=l(e,t);return n&&!ye(h,n.id)?n:null},dn=d.every(t=>{let n=h.autobuyerIntervalLevels?.[t.id]??0,r=h.tierTickspeedIntervalLevels?.[t.id]??0;return(h.autobuyers[t.id]??null)!==null&&!!h.tierTickspeedAutobuyer?.[t.id]&&n>=Je(t.id)&&r>=e()&&!$(`tierTickspeed`,t.id)&&!$(`tierAutobuyer`,t.id)}),fn=()=>{let e=De(h),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:xe,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:Ce,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,P.jsx)(P.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,P.jsxs)(Xt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,P.jsx)(Qt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>_.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,P.jsx)(Zt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,P.jsx)(Qt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>_.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,P.jsxs)(St,{"aria-label":`automation firmware page`,children:[Y&&(0,P.jsxs)(z,{"aria-label":`global automation category`,children:[(0,P.jsx)(B,{children:`Global Automation`}),(0,P.jsx)(Ct,{children:Jt.map(e=>{let t=e.owned(h),n=e.enabled(h),r=Qe(h,e.key),i=h.automationIntervalLevels?.[e.key]??0,a=i>=Ie(e.key),o=Ee(e.key,i),s=l(`global`,e.key),c=s&&!ye(h,s.id)?s:null;return(0,P.jsx)(q,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,P.jsx)(qt,{current:w,milestone:ze(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>_[e.setEnabled](!n),owned:t,ownedAction:r?c?un(c):ln({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${g(o)} Purge Points — interval ×0.9`,onClick:()=>_.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?tn(Pe(h,e.key)*1e3):null,title:r&&a?`${e.name}: every ${en(Pe(h,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),h.autoPurge!=null&&fn()]}),Y&&(0,P.jsxs)(z,{"aria-label":`tier autobuyers category`,children:[(0,P.jsx)(B,{children:`Tier Autobuyers`}),dn?(0,P.jsx)(kt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:d.map((e,t)=>{let n=h.autobuyersEnabled?.[e.id]??!0,r=h.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,P.jsxs)(At,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,P.jsx)(jt,{$color:b.tierAccents[t%b.tierAccents.length],children:(0,P.jsx)(wt,{tier:e})}),(0,P.jsxs)(Mt,{children:[(0,P.jsx)(N,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,P.jsx)(Nt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>_.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,P.jsx)(N,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,P.jsx)(Nt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>_.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,P.jsxs)(Dt,{children:[(0,P.jsxs)(Ot,{"aria-hidden":`true`,children:[(0,P.jsx)(`span`,{children:`Tier`}),(0,P.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,P.jsx)(`span`,{children:`🤖 Buy`})]}),$t.map((t,n)=>{let r=(h.autobuyers[t.id]??null)!==null,i=h.autobuyersEnabled?.[t.id]??!0,a=Ge(t.id),o=h.autobuyerIntervalLevels?.[t.id]??0,s=o>=Je(t.id),c=o>=et(t.id),l=r?Ve(h,t.id):1,u=Ne(o,t.id),d=h.tierTickspeedAutobuyer?.[t.id]??!1,f=h.tierTickspeedAutobuyerEnabled?.[t.id]??!0,p=h.tierTickspeedIntervalLevels?.[t.id]??0,m=p>=e(),v=$e(p,t.id),y=$(`tierTickspeed`,t.id),x=$(`tierAutobuyer`,t.id);return(0,P.jsxs)(Et,{$accent:b.tierAccents[n%b.tierAccents.length],"aria-label":`${t.name} automation`,children:[(0,P.jsx)(wt,{tier:t}),(0,P.jsx)(q,{ariaLabel:`${t.name} tickspeed autobuyer`,enabled:f,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,P.jsx)(qt,{current:w,milestone:ue(t.id),progressLabel:`${t.name} tickspeed autobuyer milestone progress`,subject:`${t.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${t.name}'s tickspeed autobuyer`,onToggle:()=>_.setTierTickspeedAutobuyerEnabled(t.id,!f),owned:d,ownedAction:y?un(y):ln({maxed:m,cost:v,ariaLabel:`Upgrade ${t.name}'s tickspeed autobuyer speed to level ${p+1} for ${g(v)} Purge Points — interval ×0.9`,onClick:()=>_.buyTierTickspeedIntervalUpgrade(t.id),progressLabel:`${t.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:d&&!m?tn(je(h,t.id)*1e3):null,title:d&&m?`${t.name} tickspeed autobuyer: every ${en(je(h,t.id)*1e3)} (max)`:void 0,toggleLabel:`${t.name}'s tickspeed autobuyer`}),(0,P.jsx)(q,{ariaLabel:`${t.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,P.jsx)(qt,{current:w,milestone:a,progressLabel:`${t.name} autobuyer unlock milestone progress`,subject:`${t.name}'s autobuyer`,unit:`Purge`}),name:`${t.name}'s autobuyer`,onToggle:()=>_.setAutobuyerEnabled(t.id,!i),owned:r,ownedAction:x?un(x):ln({maxed:s,cost:u,ariaLabel:c?`Upgrade ${t.name}'s autobuyer to level ${o+1} for ${g(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${t.name}'s autobuyer speed to level ${o+1} for ${g(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>_.buyAutobuyerIntervalUpgrade(t.id),progressLabel:`${t.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:r&&!s?l>1?`×${l}`:tn(ke(h,t.id)*1e3):null,title:r&&s?`${t.name} autobuyer: every ${en(ke(h,t.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${t.name}'s autobuyer`})]},t.id)})]})]}),Ht&&(0,P.jsxs)(z,{"aria-label":`power automation category`,children:[(0,P.jsx)(B,{children:`Power Automation`}),(0,P.jsxs)(Ct,{children:[Ht&&(0,P.jsx)(q,{ariaLabel:`auto-charge row`,enabled:Ut,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>_.setComputeAutoChargeEnabled(!Ut),owned:!0,statusTitle:Ut?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,P.jsx)(q,{ariaLabel:`auto boost row`,enabled:Wt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>_.setComputeAutoBoostEnabled(!Wt),owned:!0,statusTitle:Wt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,P.jsxs)(Tt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,P.jsx)(Ft,{children:(0,P.jsx)(Lt,{children:`Preset for spent Sprint rewards`})}),(0,P.jsx)(gt,{onChange:_.setComputeAutoBoostType,value:h.intro.computeAutoBoostType??`standard`})]})]})]}),h.computeFlops?.pageUnlocked&&(0,P.jsxs)(z,{"aria-label":`compute autobuyers category`,children:[(0,P.jsx)(B,{children:`Compute Autobuyers`}),(0,P.jsx)(kt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:Ke.map(e=>{let t=(h.computeFlopsAutobuyers?.[e.id]??null)!==null,n=h.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=f(e.id);return(0,P.jsxs)(At,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,P.jsx)(jt,{$dimmed:!t,children:(0,P.jsx)(wt,{tier:e})}),t?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(N,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,P.jsx)(Nt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>_.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,P.jsx)(Pt,{children:(0,P.jsx)(qt,{current:de,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,P.jsxs)(St,{"aria-label":`prestige firmware page`,children:[Y&&(0,P.jsxs)(z,{"aria-label":`purge points category`,children:[(0,P.jsx)(B,{children:`Purge Points`}),[[h.prestigeSpeedBonusUnlocked?null:1,(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:h.prestigeSpeedBonusUnlocked?`Production ×${nn(st)}`:`Production ×1 → ×${nn(st)}`,children:h.prestigeSpeedBonusUnlocked?(0,P.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,P.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!at,icon:`🔓`,label:`${g(1)} PP`,onClick:_.buyPrestigeSpeedBonus,points:C,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[I,(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${ht}: ${m.map(e=>g(e)).join(` / `)} PP, up to ${rn(86400)}.`,icon:`😴`,name:`Sleep mode`,value:I===null?`Time away: up to ${ft}`:`Time away: up to ${ft} → ${mt}`,children:I===null?(0,P.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,P.jsx)(K,{ariaLabel:`Buy Sleep mode level ${F+1} for ${g(I)} Purge Points — +${ht} of time away`,color:`#a78bfa`,cost:I,disabled:C<I,icon:`⏫`,label:`${g(I)} PP`,onClick:_.buySleepModeCapUpgrade,points:C,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[M,(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:an(j),children:(0,P.jsx)(K,{ariaLabel:`Buy Compression level ${j+1} for ${g(M)} Purge Points — ${j<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:M,disabled:!We,icon:`⏫`,label:`${g(M)} PP`,onClick:_.buyPrestigeDoublePp,points:C,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Ye,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,re,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=le(h,e),o=se(h,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,P.jsx)(G,{icon:n,name:t,title:`${t} at its maximum`}):(0,P.jsx)(K,{ariaLabel:`Buy ${t} level ${a+1} for ${g(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!be(h,e),icon:`⏫`,label:`${g(o)} PP`,onClick:()=>_.buyFactoryTuning(e),points:C,progressLabel:`${t} PP progress`})},e)]}),[V,(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:R?`${R} completed at start`:`Skip the first Scale Up`,children:V===null?(0,P.jsx)(G,{icon:`⏩`,name:`Scale Up Head Start`}):(0,P.jsx)(K,{ariaLabel:`Buy Scale Up Head Start level ${R+1} for ${g(V)} Purge Points`,color:b.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:V,disabled:!Xe(h),icon:`⏩`,label:`${g(V)} PP`,onClick:_.buyScaleUpHeadStart,points:C,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,H>0&&(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Level 1 is free at 16 lifetime Purges. Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${zt(Math.max(1,H))}% · ${Bt}`,children:U===null?(0,P.jsx)(G,{icon:`📈`,name:`Purge Dividend`}):(0,P.jsx)(K,{ariaLabel:`Buy Purge Dividend ${zt(It)}% for ${g(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!ne(h),icon:`🔓`,label:`${g(U)} PP`,onClick:_.buyPurgeDividend,points:C,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[h.cacheWarmUnlocked?null:20,(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${L.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:h.cacheWarmUnlocked?`Runs start with ${L.symbol} level 1 done`:`Start runs with ${L.symbol} level 1 done`,children:h.cacheWarmUnlocked?(0,P.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,P.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!_t,icon:`🔓`,label:`${g(20)} PP`,onClick:_.buyCacheWarm,points:C,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[h.playtimeBonusUnlocked?null:100,(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:h.playtimeBonusUnlocked?`Production ×${nn(Vt)}`:`+1% production per hour played`,children:h.playtimeBonusUnlocked?(0,P.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,P.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!lt,icon:`🔓`,label:`${g(100)} PP`,onClick:_.buyPlaytimeBonus,points:C,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(h.autoPurge!=null||Le(h))&&(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:Le(h)?null:`Keep producing past 1 Googol Bytes`,children:Le(h)?(0,P.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,P.jsx)(Gt,{$color:b.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,P.jsxs)(z,{"aria-label":`purchasing category`,children:[(0,P.jsx)(B,{children:`Purchasing`}),(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,P.jsx)(pt,{game:t})}),(on||Y)&&(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:D(h)?null:`Locked: earn the Click fast, buy max achievement`,children:D(h)?(0,P.jsx)(dt,{game:t}):null})]}),tt(h)&&Ae(h)&&(0,P.jsxs)(z,{"aria-label":`sprint rewards category`,children:[(0,P.jsx)(B,{children:`Sprints`}),(0,P.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,P.jsx)(vt,{onChange:_.setTrialRewardChoice,value:we(h)})})]})]}),hn=Z!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=s?u(h):null,vn=(e,t=!1)=>{let r=X.find(t=>t.id===e);if(!r)return null;let i=t=>{let n=Oe(X,e,t);return n&&{...n,title:n.label}},a=X.findIndex(t=>t.id===e),o={currentAttention:_n[e],previousAttention:n(_n,X.slice(0,a).map(e=>e.id)),nextAttention:n(_n,X.slice(a+1).map(e=>e.id)),previous:i(-1),next:i(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,P.jsx)(it.Provider,{value:o,children:(0,P.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,P.jsx)(c,{title:r.label,icon:r.icon,children:Y&&(0,P.jsxs)(ge,{"aria-label":`purge points display`,children:[`✦ `,g(C),` PP`]})}),gn(e),t&&(0,P.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,P.jsx)(nt,{enabled:o&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,P.jsxs)(bt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[s?(0,P.jsx)(Ue,{swipe:Q,renderPreview:e=>vn(e,!0),children:vn(Z)}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(c,{title:`Firmware Upgrades`,children:Y&&(0,P.jsxs)(ge,{"aria-label":`purge points display`,children:[`✦ `,g(C),` PP`]})}),(0,P.jsx)(p,{label:`firmware view`,onChange:E,tabs:X.map(e=>({...e,adornment:cn[e.id]&&(0,P.jsx)(xt,{"aria-label":cn[e.id]})})),value:Z}),(0,P.jsx)(Ue,{swipe:Q,renderPreview:e=>(0,P.jsxs)(P.Fragment,{children:[gn(e),(0,P.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Z)})]}),(0,P.jsx)(qe,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,P.jsx)(ut,{def:O?Te.find(e=>e.id===O):null,onCancel:()=>k(null),onConfirm:()=>{_.enterChallenge(O),k(null)},state:h})]})})};export{$t as KernelUpgrades,Yt as PERKS_TABS,Z as default};