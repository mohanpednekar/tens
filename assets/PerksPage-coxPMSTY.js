import{t as e}from"./Switch-CjhJ8wGW.js";import{$n as t,$t as n,A as r,An as i,At as a,Bn as o,Cn as s,Cr as c,D as l,Dn as u,Dr as d,Dt as f,E as p,Er as m,Fn as h,Fr as g,Ft as _,In as v,It as y,Jn as ee,Kn as b,Lt as x,M as te,N as ne,Nn as re,O as ie,On as ae,Pn as oe,Pt as S,Q as se,Rn as ce,Rr as C,Rt as le,S as w,Sr as ue,Tt as de,Ut as fe,Vn as pe,Xn as me,Xr as he,Yn as ge,Yr as _e,Zn as ve,Zr as ye,_ as be,_n as T,a as xe,an as Se,ar as Ce,bn as we,br as Te,ci as Ee,cn as De,ei as E,en as Oe,er as ke,g as Ae,gn as D,h as je,hn as O,i as Me,in as Ne,j as Pe,jn as Fe,jt as k,k as Ie,kn as A,kt as j,ln as Le,lr as Re,m as ze,nn as Be,nr as Ve,on as He,or as M,qn as Ue,ri as We,rn as Ge,rr as Ke,si as qe,sn as Je,ti as N,tn as Ye,ur as Xe,vn as Ze,x as Qe,xn as $e,xr as et,y as tt,yr as nt,zn as rt,zt as it}from"./index-BynDUeBN.js";import{t as at}from"./FactoryTab-Dz-qebmv.js";var P=S(),ot=({game:t})=>{if(!Ue(t.state))return null;let n=!!t.buyMaxMode;return(0,P.jsx)(e,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>t.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},F=N.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,I=N(f)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&E`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,st=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ct=({game:e})=>(0,P.jsx)(F,{role:`group`,"aria-label":`buy mode`,children:st.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,P.jsx)(I,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),lt=N.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,ut=N(f)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&E`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,dt=({value:e,onChange:t})=>(0,P.jsx)(lt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(ue).map(n=>{let r=de[n],i=e===n;return(0,P.jsx)(ut,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),ft=N.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,L=N(f)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&E`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],mt=({value:e,onChange:t})=>(0,P.jsx)(ft,{role:`group`,"aria-label":`sprint reward choice`,children:pt.map(n=>{let r=e===n.id;return(0,P.jsx)(L,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),ht=Ee(qe(),1),gt=N.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,_t=N.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,vt=N.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,R=N(tt)`
  gap: 0.4rem;
`,z=N.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,B=N.div`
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
`,yt=N.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,bt=({tier:e})=>(0,P.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,P.jsx)(k,{children:e.name}),(0,P.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),xt=N.div`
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
`,St=N.div`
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
`,Ct=N.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,wt=N.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Tt=N.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,Et=N.div`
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
`,Dt=N.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Ot=N.span`
  display: flex;
  gap: 4px;
`,kt=N.button`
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
`,At=N.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,jt=N.div`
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
`,V=N.span`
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
`,H=N.span`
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
`,Mt=N.div`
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
`,Nt=N.span`
  font-weight: 600;
  min-width: 0;
`,Pt=N.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,U=N.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Ft=N.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,It=N.button`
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
`,Lt=N.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Rt=N.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,zt=N.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Bt=N(f)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Vt=N.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Ht=(e,t)=>Math.min(100,Math.round(e/t*100)),Ut=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=We();return(0,P.jsxs)(Rt,{children:[(0,P.jsx)(Vt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,P.jsxs)(P.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,P.jsx)(k,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},W=({name:e,icon:t,title:n})=>{let r=We();return(0,P.jsxs)(Vt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},G=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:o,title:s,icon:c,label:l,progressLabel:u})=>(0,P.jsxs)(Bt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:o,title:s,type:`button`,$progress:Ht(r,n),$progressColor:t,children:[(0,P.jsx)(j,{children:c}),(0,P.jsx)(a,{children:l}),(0,P.jsx)(k,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),Wt=N(e)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,K=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,P.jsxs)(xt,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,P.jsxs)(jt,{$narrow:t,$wrap:r,children:[(0,P.jsxs)(Nt,{children:[s&&l&&!i&&(0,P.jsx)(k,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,P.jsx)(U,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,P.jsx)(Pt,{children:i})),o]}),s&&p&&(0,P.jsx)(V,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,P.jsx)(H,{$narrow:t,children:y}),s&&l&&(0,P.jsx)(Wt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,P.jsx)(Mt,{$narrow:t,children:y})]})},Gt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Kt=N.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,qt=N.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Jt=N(f)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Yt({game:e}){let{state:t,actions:n}=e,r=We(),i=t.eons?.balance??0,a=({ariaLabel:e,cost:t,disabled:n,onClick:a,progressLabel:o})=>(0,P.jsx)(G,{ariaLabel:e,color:r.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${M(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:a,points:i,progressLabel:o}),o=e=>`${M(e*100)}%/s`,s=t.hyperscalerCount??0,l=D(t,`hyperscalerEfficiency`),u=ve(t,`hyperscalerEfficiency`),d=c,f=e=>d+e*C,p=O(`hyperscalerEfficiency`,l),m=D(t,`eonAmplifier`),h=ve(t,`eonAmplifier`),v=O(`eonAmplifier`,m),ee=!!t.eonsUpgrades?.autoHyperscalerUnlocked,b=t.eonsUpgrades?.autoHyperscalerEnabled??!0,te=$e(s);return(0,P.jsxs)(R,{"aria-label":`kernels category`,children:[(0,P.jsx)(z,{children:`Kernel upgrades`}),(0,P.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${o(f(l))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${s} owned · +${o(f(l))} each`,children:a({ariaLabel:`Buy hyperscaler for ${M(te)} Kernels`,cost:te,disabled:!x(t),onClick:n.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,P.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${o(C)} per second to every hyperscaler. Level ${l} of ${g.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:u?`Level ${l} (max)`:`+${o(f(l))} → +${o(f(l+1))} each`,children:u?(0,P.jsx)(W,{icon:`⚙`,name:`Hyperscaler efficiency`}):a({ariaLabel:`Buy hyperscaler efficiency for ${M(p)} Kernels`,cost:p,disabled:!y(t,`hyperscalerEfficiency`),onClick:()=>n.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,P.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${m} of ${g.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:h?`${M(T(t))} Kernels per Reboot (max)`:`${M(T(t))} → ${M(T({...t,eonsUpgrades:{...t.eonsUpgrades,eonAmplifierLevel:m+1}}))} Kernels per Reboot`,children:h?(0,P.jsx)(W,{icon:`🔆`,name:`Kernel amplifier`}):a({ariaLabel:`Buy kernel amplifier for ${M(v)} Kernels`,cost:v,disabled:!y(t,`eonAmplifier`),onClick:()=>n.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,P.jsx)(J,{onOpen:n?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:ee?null:`Buys hyperscalers for you`,children:ee?(0,P.jsx)(Wt,{$on:b,"aria-label":`Auto Hyperscaler`,"aria-pressed":b,onClick:()=>n.setAutoHyperscalerEnabled(!b),title:`${b?`Pause`:`Resume`} Auto Hyperscaler`}):a({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!_(t),onClick:n.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var Xt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Zt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,Qt=e=>String(Number(e.toFixed(2))),q=e=>`${Number((e/3600).toFixed(1))}h`,$t=e=>{let t=i(e+1);if(t>1)return`${M(i(e))} → ${M(t)} PP per extra digit`;let[n,r]=[A(e),A(e+1)];return`1 PP per ${M(n)} → ${M(r)} extra digit${r===1?``:`s`}`},J=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=w(e??n,{title:n});return(0,P.jsxs)(B,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,P.jsxs)(Ft,{children:[(0,P.jsx)(Nt,{children:(0,P.jsxs)(It,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,P.jsx)(Pt,{children:t}),n]})}),r&&(0,P.jsx)(zt,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,P.jsxs)(Y,{"aria-label":`${n} description`,children:[r&&(0,P.jsx)(en,{children:r}),(0,P.jsx)(X,{children:i})]}):(0,P.jsx)(Lt,{"aria-label":`${n} description`,children:i}))]})},Y=N.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,en=N.p`
  font-weight: 600;
  margin: 0;
`,X=N.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,tn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:e,ref:i,onTabChange:a,tabletSinglePage:c=!1,fullScreens:g=!1})=>{let{state:_,actions:y}=e,x=We(),{purge:S}=_,C=S.points??0,w=S.count??0,ue=_.era?.count??0,de=w===0,ve=ke(_),[T,Ee]=(0,ht.useState)(`automation`),[E,D]=(0,ht.useState)(null),O=Ve(_),A=_.prestigeDoublePpLevel??0,j=ae(A),qe=!de&&C>=j,N=!_.prestigeSpeedBonusUnlocked&&C>=1,$e=Fe(w,!0),tt=!_.playtimeBonusUnlocked&&C>=100,F=h(_),I=v(F),st=q(s(_)),lt=q(s({..._,sleepModeCapLevel:F+1})),ut=q(_e),ft=!_.cacheWarmUnlocked&&C>=20,L=Le(_),pt=oe(_),B=re(_),V=S.dividend?.level??0,H=Re(S.dividend),Mt=H===null?V:V+1,{amount:Pt,interval:U}=Xe(S.dividend,Math.max(1,V)),Ft=e=>Math.round(e*100/10),It=O?`Paused in Challenge`:U>0?`+${M(Pt)} PP every ${U<60?`${M(U)}s`:fe(U)}`:`Complete a timed Purge`,Lt=u({..._,playtimeBonusUnlocked:!0}),Rt=d.some(e=>!!_.intro?.[e.autoFlagField]),zt=_.computeAutoChargeEnabled??!0,Bt=_.intro?.computeAutoBoostEnabled??!0,Ht=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Wt=Ht(tn,e=>e.owned(_)),Yt=Ht(ye,e=>(_.autobuyers?.[e.id]??null)!==null||!!_.tierTickspeedAutobuyer?.[e.id]),Y=w>=1||ue>=1,en=Ue(_),X=[...Gt.filter(e=>e.id===`automation`?Y||Rt:Y||en)],Z=X.some(e=>e.id===T)?T:X[0]?.id;(0,ht.useEffect)(()=>(a?.(Z),()=>a?.(null)),[a,Z]);let Q=je(X,Z,Ee,{inner:!0,dark:x.mode===`dark`});(0,ht.useImperativeHandle)(i,()=>({cycleTab(){X.length<2||Ee(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let nn={automation:Pe(_)&&`automation perk available`,prestige:te(_)&&`prestige perk available`},rn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,P.jsx)(G,{ariaLabel:n,color:`#34d399`,cost:t,disabled:ve||C<t,icon:`⏫`,label:r??`${M(t)} PP`,onClick:i,points:C,progressLabel:a,title:o}),an=e=>ee(_,e.id)?(0,P.jsxs)(f,{"aria-label":`Start challenge ${Me(e)} to unlock ${e.target} speed upgrades${O?` (disabled: another challenge is active)`:``}`,disabled:!!O,onClick:()=>D(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,P.jsxs)(f,{"aria-label":`Challenge ${e.id} ${xe(e).toLowerCase()}`,disabled:!0,title:xe(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),$=(e,t)=>{let n=Ke(e,t);return n&&!Ce(_,n.id)?n:null},on=ye.every(e=>{let t=_.autobuyerIntervalLevels?.[e.id]??0,n=_.tierTickspeedIntervalLevels?.[e.id]??0;return(_.autobuyers[e.id]??null)!==null&&!!_.tierTickspeedAutobuyer?.[e.id]&&t>=Ne(e.id)&&n>=rt()&&!$(`tierTickspeed`,e.id)&&!$(`tierAutobuyer`,e.id)}),sn=()=>{let e=n(_),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},r=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:Te,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:nt,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,P.jsx)(P.Fragment,{children:r.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,P.jsxs)(Kt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,P.jsx)(Jt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>y.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,P.jsx)(qt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,P.jsx)(Jt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>y.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},cn=()=>(0,P.jsxs)(vt,{"aria-label":`automation firmware page`,children:[Y&&(0,P.jsxs)(R,{"aria-label":`global automation category`,children:[(0,P.jsx)(z,{children:`Global Automation`}),(0,P.jsx)(yt,{children:Wt.map(e=>{let t=e.owned(_),n=e.enabled(_),r=b(_,e.key),i=_.automationIntervalLevels?.[e.key]??0,a=i>=He(e.key),o=De(e.key,i),s=Ke(`global`,e.key),c=s&&!Ce(_,s.id)?s:null;return(0,P.jsx)(K,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,P.jsx)(Ut,{current:w,milestone:we(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>y[e.setEnabled](!n),owned:t,ownedAction:r?c?an(c):rn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${M(o)} Purge Points — interval ×0.9`,onClick:()=>y.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?Zt(Je(_,e.key)*1e3):null,title:r&&a?`${e.name}: every ${Xt(Je(_,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),_.autoPurge!=null&&sn()]}),Y&&(0,P.jsxs)(R,{"aria-label":`tier autobuyers category`,children:[(0,P.jsx)(z,{children:`Tier Autobuyers`}),on?(0,P.jsx)(Tt,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:ye.map((e,t)=>{let n=_.autobuyersEnabled?.[e.id]??!0,r=_.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,P.jsxs)(Et,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,P.jsx)(Dt,{$color:x.tierAccents[t%x.tierAccents.length],children:(0,P.jsx)(bt,{tier:e})}),(0,P.jsxs)(Ot,{children:[(0,P.jsx)(k,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,P.jsx)(kt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>y.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,P.jsx)(k,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,P.jsx)(kt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>y.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,P.jsxs)(Ct,{children:[(0,P.jsxs)(wt,{"aria-hidden":`true`,children:[(0,P.jsx)(`span`,{children:`Tier`}),(0,P.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,P.jsx)(`span`,{children:`🤖 Buy`})]}),Yt.map((e,t)=>{let n=(_.autobuyers[e.id]??null)!==null,r=_.autobuyersEnabled?.[e.id]??!0,i=Se(e.id),a=_.autobuyerIntervalLevels?.[e.id]??0,s=a>=Ne(e.id),c=a>=Ye(e.id),l=n?Oe(_,e.id):1,u=Ge(a,e.id),d=_.tierTickspeedAutobuyer?.[e.id]??!1,f=_.tierTickspeedAutobuyerEnabled?.[e.id]??!0,p=_.tierTickspeedIntervalLevels?.[e.id]??0,m=p>=rt(),h=pe(p,e.id),g=$(`tierTickspeed`,e.id),v=$(`tierAutobuyer`,e.id);return(0,P.jsxs)(St,{$accent:x.tierAccents[t%x.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,P.jsx)(bt,{tier:e}),(0,P.jsx)(K,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:f,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,P.jsx)(Ut,{current:w,milestone:ce(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>y.setTierTickspeedAutobuyerEnabled(e.id,!f),owned:d,ownedAction:g?an(g):rn({maxed:m,cost:h,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${p+1} for ${M(h)} Purge Points — interval ×0.9`,onClick:()=>y.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:d&&!m?Zt(o(_,e.id)*1e3):null,title:d&&m?`${e.name} tickspeed autobuyer: every ${Xt(o(_,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,P.jsx)(K,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,P.jsx)(Ut,{current:w,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>y.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:v?an(v):rn({maxed:s,cost:u,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${M(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${M(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>y.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?l>1?`×${l}`:Zt(Be(_,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${Xt(Be(_,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Rt&&(0,P.jsxs)(R,{"aria-label":`power automation category`,children:[(0,P.jsx)(z,{children:`Power Automation`}),(0,P.jsxs)(yt,{children:[Rt&&(0,P.jsx)(K,{ariaLabel:`auto-charge row`,enabled:zt,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>y.setComputeAutoChargeEnabled(!zt),owned:!0,statusTitle:zt?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,P.jsx)(K,{ariaLabel:`auto boost row`,enabled:Bt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>y.setComputeAutoBoostEnabled(!Bt),owned:!0,statusTitle:Bt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,P.jsxs)(xt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,P.jsx)(jt,{children:(0,P.jsx)(Nt,{children:`Preset for spent Sprint rewards`})}),(0,P.jsx)(dt,{onChange:y.setComputeAutoBoostType,value:_.intro.computeAutoBoostType??`standard`})]})]})]}),_.computeFlops?.pageUnlocked&&(0,P.jsxs)(R,{"aria-label":`compute autobuyers category`,children:[(0,P.jsx)(z,{children:`Compute Autobuyers`}),(0,P.jsx)(Tt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:m.map(e=>{let t=(_.computeFlopsAutobuyers?.[e.id]??null)!==null,n=_.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=Ze(e.id);return(0,P.jsxs)(Et,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,P.jsx)(Dt,{$dimmed:!t,children:(0,P.jsx)(bt,{tier:e})}),t?(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(k,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,P.jsx)(kt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>y.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,P.jsx)(At,{children:(0,P.jsx)(Ut,{current:ue,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),ln=()=>(0,P.jsxs)(vt,{"aria-label":`prestige firmware page`,children:[Y&&(0,P.jsxs)(R,{"aria-label":`purge points category`,children:[(0,P.jsx)(z,{children:`Purge Points`}),[[_.prestigeSpeedBonusUnlocked?null:1,(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:_.prestigeSpeedBonusUnlocked?`Production ×${Qt($e)}`:`Production ×1 → ×${Qt($e)}`,children:_.prestigeSpeedBonusUnlocked?(0,P.jsx)(W,{icon:`🚀`,name:`Speed bonus`}):(0,P.jsx)(G,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!N,icon:`🔓`,label:`${M(1)} PP`,onClick:y.buyPrestigeSpeedBonus,points:C,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[I,(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${ut}: ${he.map(e=>M(e)).join(` / `)} PP, up to ${q(86400)}.`,icon:`😴`,name:`Sleep mode`,value:I===null?`Time away: up to ${st}`:`Time away: up to ${st} → ${lt}`,children:I===null?(0,P.jsx)(W,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,P.jsx)(G,{ariaLabel:`Buy Sleep mode level ${F+1} for ${M(I)} Purge Points — +${ut} of time away`,color:`#a78bfa`,cost:I,disabled:C<I,icon:`⏫`,label:`${M(I)} PP`,onClick:y.buySleepModeCapUpgrade,points:C,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[j,(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:$t(A),children:(0,P.jsx)(G,{ariaLabel:`Buy Compression level ${A+1} for ${M(j)} Purge Points — ${A<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:j,disabled:!qe,icon:`⏫`,label:`${M(j)} PP`,onClick:y.buyPrestigeDoublePp,points:C,progressLabel:`Compression upgrade PP progress`})},`compression`)],[B,(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:pt?`${pt} completed at start`:`Skip the first Scale Up`,children:B===null?(0,P.jsx)(W,{icon:`⏩`,name:`Scale Up Head Start`}):(0,P.jsx)(G,{ariaLabel:`Buy Scale Up Head Start level ${pt+1} for ${M(B)} Purge Points`,color:x.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:B,disabled:!it(_),icon:`⏩`,label:`${M(B)} PP`,onClick:y.buyScaleUpHeadStart,points:C,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[H,(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${Ft(Math.max(1,V))}% · ${It}`,children:H===null?(0,P.jsx)(W,{icon:`📈`,name:`Purge Dividend`}):(0,P.jsx)(G,{ariaLabel:`Buy Purge Dividend ${Ft(Mt)}% for ${M(H)} Purge Points`,color:`#22c55e`,cost:H,disabled:!le(_),icon:`🔓`,label:`${M(H)} PP`,onClick:y.buyPurgeDividend,points:C,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[_.cacheWarmUnlocked?null:20,(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${L.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:_.cacheWarmUnlocked?`Runs start with ${L.symbol} level 1 done`:`Start runs with ${L.symbol} level 1 done`,children:_.cacheWarmUnlocked?(0,P.jsx)(W,{icon:`🔥`,name:`Cache Warm`}):(0,P.jsx)(G,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!ft,icon:`🔓`,label:`${M(20)} PP`,onClick:y.buyCacheWarm,points:C,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[_.playtimeBonusUnlocked?null:100,(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:_.playtimeBonusUnlocked?`Production ×${Qt(Lt)}`:`+1% production per hour played`,children:_.playtimeBonusUnlocked?(0,P.jsx)(W,{icon:`⏱`,name:`Playtime bonus`}):(0,P.jsx)(G,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!tt,icon:`🔓`,label:`${M(100)} PP`,onClick:y.buyPlaytimeBonus,points:C,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(_.autoPurge!=null||t(_))&&(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:t(_)?null:`Keep producing past 1 Googol Bytes`,children:t(_)?(0,P.jsx)(W,{icon:`♾`,name:`Overflow mode`}):(0,P.jsx)(Vt,{$color:x.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,P.jsxs)(R,{"aria-label":`purchasing category`,children:[(0,P.jsx)(z,{children:`Purchasing`}),(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,P.jsx)(ct,{game:e})}),(en||Y)&&(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:Ue(_)?null:`Locked: earn the Click fast, buy max achievement`,children:Ue(_)?(0,P.jsx)(ot,{game:e}):null})]}),ge(_)&&me(_)&&(0,P.jsxs)(R,{"aria-label":`sprint rewards category`,children:[(0,P.jsx)(z,{children:`Sprints`}),(0,P.jsx)(J,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,P.jsx)(mt,{onChange:y.setTrialRewardChoice,value:se(_)})})]})]}),un=Z!==`automation`,dn=e=>({automation:cn,prestige:ln})[e]?.(),fn=g?r(_):null,pn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=ze(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:fn[e],previousAttention:ne(fn,X.slice(0,i).map(e=>e.id)),nextAttention:ne(fn,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,P.jsx)(l.Provider,{value:a,children:(0,P.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,P.jsx)(p,{title:n.label,icon:n.icon,children:Y&&(0,P.jsxs)(ie,{"aria-label":`purge points display`,children:[`✦ `,M(C),` PP`]})}),dn(e),t&&(0,P.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,P.jsx)(Qe,{enabled:c&&un,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,P.jsxs)(gt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[g?(0,P.jsx)(be,{swipe:Q,renderPreview:e=>pn(e,!0),children:pn(Z)}):(0,P.jsxs)(P.Fragment,{children:[(0,P.jsx)(p,{title:`Firmware Upgrades`,children:Y&&(0,P.jsxs)(ie,{"aria-label":`purge points display`,children:[`✦ `,M(C),` PP`]})}),(0,P.jsx)(Ie,{label:`firmware view`,onChange:Ee,tabs:X.map(e=>({...e,adornment:nn[e.id]&&(0,P.jsx)(_t,{"aria-label":nn[e.id]})})),value:Z}),(0,P.jsx)(be,{swipe:Q,renderPreview:e=>(0,P.jsxs)(P.Fragment,{children:[dn(e),(0,P.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:dn(Z)})]}),(0,P.jsx)(Ae,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,P.jsx)(at,{def:E?et.find(e=>e.id===E):null,onCancel:()=>D(null),onConfirm:()=>{y.enterChallenge(E),D(null)},state:_})]})})};export{Yt as KernelUpgrades,Gt as PERKS_TABS,Z as default};