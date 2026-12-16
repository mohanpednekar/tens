import{$i as e,$n as t,$r as n,Ai as r,Bn as i,Br as a,Ci as o,Cr as s,Di as c,Dr as l,Ei as u,Er as d,Fn as ee,Fr as f,G as p,Gn as m,Hi as h,Hn as g,I as _,In as v,Ir as y,J as b,K as x,Ln as te,Lr as ne,M as re,N as ie,Or as ae,P as oe,Pn as se,Qn as S,R as ce,Rn as le,Rr as ue,Sr as de,Ti as fe,U as pe,Un as me,Ur as he,Vn as ge,W as _e,Wr as ve,X as ye,Y as be,Yr as xe,Z as Se,Zr as Ce,_n as C,aa as w,ar as T,br as we,ca as E,ci as Te,di as D,dr as Ee,ea as De,ei as O,en as Oe,er as ke,fi as Ae,fr as je,gn as Me,gr as Ne,hn as k,hr as A,ii as Pe,j as Fe,ji as Ie,kr as Le,la as Re,li as j,ln as ze,mi as M,mn as N,mr as P,oa as F,pi as I,pr as Be,ri as Ve,rr as He,si as Ue,sr as We,ta as Ge,tr as Ke,ua as qe,un as Je,vn as Ye,wi as Xe,wn as Ze,xr as Qe,yn as $e,yr as et,yt as tt,z as nt,zi as rt,zn as it,zr as at}from"./index-BiYa6_wA.js";import{t as ot}from"./Switch-BUWPL-MP.js";import{t as st}from"./FactoryTab-BX5PwcVa.js";var L=M(),ct=({game:e})=>{if(!y(e.state))return null;let t=!!e.buyMaxMode;return(0,L.jsx)(ot,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},lt=F.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,R=F(j)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&w`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ut=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],dt=({game:e})=>(0,L.jsx)(lt,{role:`group`,"aria-label":`buy mode`,children:ut.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,L.jsx)(R,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ft=F.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,pt=F(j)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&w`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,mt=({value:e,onChange:t})=>(0,L.jsx)(ft,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(u).map(n=>{let r=Oe[n],i=e===n;return(0,L.jsx)(pt,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),ht=F.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,gt=F(j)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&w`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,_t=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],vt=({value:e,onChange:t})=>(0,L.jsx)(ht,{role:`group`,"aria-label":`sprint reward choice`,children:_t.map(n=>{let r=e===n.id;return(0,L.jsx)(gt,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),z=qe(Re(),1),yt=F.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,bt=F.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,xt=F.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,B=F(_)`
  gap: 0.4rem;
`,V=F.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,H=F.div`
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
`,St=F.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,Ct=({tier:e})=>(0,L.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,L.jsx)(I,{children:e.name}),(0,L.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),wt=F.div`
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
`,Tt=F.div`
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
`,Et=F.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Dt=F.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Ot=F.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,kt=F.div`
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
`,At=F.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,jt=F.span`
  display: flex;
  gap: 4px;
`,Mt=F.button`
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
`,Nt=F.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Pt=F.div`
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
`,U=F.span`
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
`,W=F.span`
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
`,Ft=F.div`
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
`,It=F.span`
  font-weight: 600;
  min-width: 0;
`,Lt=F.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,G=F.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Rt=F.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,zt=F.button`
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
`,Bt=F.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Vt=F.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ht=F.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ut=F(j)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Wt=F.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Gt=(e,t)=>Math.min(100,Math.round(e/t*100)),Kt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=E();return(0,L.jsxs)(Vt,{children:[(0,L.jsx)(Wt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,L.jsxs)(L.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,L.jsx)(I,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=E();return(0,L.jsxs)(Wt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,L.jsxs)(Ut,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Gt(r,n),$progressColor:t,children:[(0,L.jsx)(D,{children:s}),(0,L.jsx)(Ae,{children:c}),(0,L.jsx)(I,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),qt=F(ot)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:ee,subText:f,lockedBadge:p,lockedAction:m,ownedBadge:h,ownedAction:g})=>{let _=`${a} ${c?`active`:`paused`}`,v=s?g:m;return(0,L.jsxs)(wt,{$bare:n,$narrow:t,"aria-label":e,title:ee,children:[(0,L.jsxs)(Pt,{$narrow:t,$wrap:r,children:[(0,L.jsxs)(It,{children:[s&&l&&!i&&(0,L.jsx)(I,{role:`img`,"aria-label":_,children:c?`active `:`paused `}),i&&(s&&l?(0,L.jsx)(G,{$dimmed:!c,role:`img`,"aria-label":_,title:d,children:i}):(0,L.jsx)(Lt,{children:i})),o]}),s&&f&&(0,L.jsx)(U,{$wide:!t,children:f}),r&&(v||!t&&s&&l)&&(0,L.jsx)(W,{$narrow:t,children:v}),s&&l&&(0,L.jsx)(qt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&h,!s&&p]}),!r&&v&&(0,L.jsx)(Ft,{$narrow:t,children:v})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=F.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=F.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=F(j)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Qt({game:e}){let{state:n,actions:r}=e,i=E(),o=n.eons?.balance??0,s=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:a})=>(0,L.jsx)(q,{ariaLabel:e,color:i.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${O(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:o,progressLabel:a}),l=e=>`${O(e*100)}%/s`,u=n.hyperscalerCount??0,d=t(n,`hyperscalerEfficiency`),ee=a(n,`hyperscalerEfficiency`),f=c,p=e=>f+e*h,m=S(`hyperscalerEfficiency`,d),g=t(n,`eonAmplifier`),_=a(n,`eonAmplifier`),v=S(`eonAmplifier`,g),y=!!n.eonsUpgrades?.autoHyperscalerUnlocked,b=n.eonsUpgrades?.autoHyperscalerEnabled??!0,x=T(u);return(0,L.jsxs)(B,{"aria-label":`kernels category`,children:[(0,L.jsx)(V,{children:`Kernel upgrades`}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${l(p(d))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${u} owned · +${l(p(d))} each`,children:s({ariaLabel:`Buy hyperscaler for ${O(x)} Kernels`,cost:x,disabled:!C(n),onClick:r.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${l(h)} per second to every hyperscaler. Level ${d} of ${rt.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:ee?`Level ${d} (max)`:`+${l(p(d))} → +${l(p(d+1))} each`,children:ee?(0,L.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):s({ariaLabel:`Buy hyperscaler efficiency for ${O(m)} Kernels`,cost:m,disabled:!k(n,`hyperscalerEfficiency`),onClick:()=>r.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${g} of ${rt.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:_?`${O(ke(n))} Kernels per Reboot (max)`:`${O(ke(n))} → ${O(ke({...n,eonsUpgrades:{...n.eonsUpgrades,eonAmplifierLevel:g+1}}))} Kernels per Reboot`,children:_?(0,L.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):s({ariaLabel:`Buy kernel amplifier for ${O(v)} Kernels`,cost:v,disabled:!k(n,`eonAmplifier`),onClick:()=>r.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:y?null:`Buys hyperscalers for you`,children:y?(0,L.jsx)(qt,{$on:b,"aria-label":`Auto Hyperscaler`,"aria-pressed":b,onClick:()=>r.setAutoHyperscalerEnabled(!b),title:`${b?`Pause`:`Resume`} Auto Hyperscaler`}):s({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!N(n),onClick:r.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var $t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),nn=e=>`${Number((e/3600).toFixed(1))}h`,rn=e=>{let t=A(e+1);if(t>1)return`${O(A(e))} → ${O(t)} PP per extra digit`;let[n,r]=[P(e),P(e+1)];return`1 PP per ${O(n)} → ${O(r)} extra digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=nt(e??n,{title:n});return(0,L.jsxs)(H,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,L.jsxs)(Rt,{children:[(0,L.jsx)(It,{children:(0,L.jsxs)(zt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,L.jsx)(Lt,{children:t}),n]})}),r&&(0,L.jsx)(Ht,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,L.jsxs)(X,{"aria-label":`${n} description`,children:[r&&(0,L.jsx)(an,{children:r}),(0,L.jsx)(Z,{children:i})]}):(0,L.jsx)(Bt,{"aria-label":`${n} description`,children:i}))]})},X=F.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,an=F.p`
  font-weight: 600;
  margin: 0;
`,Z=F.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,on=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Q=({game:t,ref:a,onTabChange:c,tabletSinglePage:u=!1,fullScreens:h=!1})=>{let{state:_,actions:S}=t,C=E(),{purge:w}=_,T=w.points??0,D=w.count??0,Oe=_.era?.count??0,ke=D===0,Ae=ve(_),[k,A]=(0,z.useState)(`automation`),[Re,M]=(0,z.useState)(null),N=xe(_),P=_.prestigeDoublePpLevel??0,F=Be(P),qe=!ke&&T>=F,nt=!_.prestigeSpeedBonusUnlocked&&T>=1,rt=Ne(D,!0),ot=!_.playtimeBonusUnlocked&&T>=100,lt=de(_),R=s(lt),ut=nn(We(_)),ft=nn(We({..._,sleepModeCapLevel:lt+1})),pt=nn(e),ht=!_.cacheWarmUnlocked&&T>=20,gt=m(_),_t=we(_),H=et(_),U=w.dividend?.level??0,W=Ve(w.dividend),Ft=W===null?U:U+1,{amount:Lt,interval:G}=Pe(w.dividend,Math.max(1,U)),Rt=e=>Math.round(e*100/10),zt=N?`Paused in Challenge`:G>0?`+${O(Lt)} PP every ${G<60?`${O(G)}s`:Ze(G)}`:`Complete a timed Purge`,Bt=je({..._,playtimeBonusUnlocked:!0}),Vt=Ie.some(e=>!!_.intro?.[e.autoFlagField]),Ht=_.computeAutoChargeEnabled??!0,Ut=_.intro?.computeAutoBoostEnabled??!0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},qt=Gt(on,e=>e.owned(_)),Qt=Gt(Ge,e=>(_.autobuyers?.[e.id]??null)!==null||!!_.tierTickspeedAutobuyer?.[e.id]),X=D>=1||Oe>=1,an=y(_),Z=[...Jt.filter(e=>e.id===`automation`?X||Vt:X||an)],Q=Z.some(e=>e.id===k)?k:Z[0]?.id;(0,z.useEffect)(()=>(c?.(Q),()=>c?.(null)),[c,Q]);let $=re(Z,Q,A,{inner:!0,dark:C.mode===`dark`});(0,z.useImperativeHandle)(a,()=>({cycleTab(){Z.length<2||A(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let sn={automation:be(_)&&`automation perk available`,prestige:ye(_)&&`prestige perk available`},cn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,L.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Ae||T<t,icon:`⏫`,label:r??`${O(t)} PP`,onClick:i,points:T,progressLabel:a,title:o}),ln=e=>ne(_,e.id)?(0,L.jsxs)(j,{"aria-label":`Start challenge ${ze(e)} to unlock ${e.target} speed upgrades${N?` (disabled: another challenge is active)`:``}`,disabled:!!N,onClick:()=>M(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,L.jsxs)(j,{"aria-label":`Challenge ${e.id} ${Je(e).toLowerCase()}`,disabled:!0,title:Je(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),un=(e,t)=>{let r=Ce(e,t);return r&&!n(_,r.id)?r:null},dn=Ge.every(e=>{let t=_.autobuyerIntervalLevels?.[e.id]??0,n=_.tierTickspeedIntervalLevels?.[e.id]??0;return(_.autobuyers[e.id]??null)!==null&&!!_.tierTickspeedAutobuyer?.[e.id]&&t>=it(e.id)&&n>=l()&&!un(`tierTickspeed`,e.id)&&!un(`tierAutobuyer`,e.id)}),fn=()=>{let e=se(_),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:Xe,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:o,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,L.jsx)(L.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,L.jsxs)(Yt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,L.jsx)(Zt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>S.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,L.jsx)(Xt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,L.jsx)(Zt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>S.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},pn=()=>(0,L.jsxs)(xt,{"aria-label":`automation firmware page`,children:[X&&(0,L.jsxs)(B,{"aria-label":`global automation category`,children:[(0,L.jsx)(V,{children:`Global Automation`}),(0,L.jsx)(St,{children:qt.map(e=>{let t=e.owned(_),r=e.enabled(_),i=f(_,e.key),a=_.automationIntervalLevels?.[e.key]??0,o=a>=ge(e.key),s=me(e.key,a),c=Ce(`global`,e.key),l=c&&!n(_,c.id)?c:null;return(0,L.jsx)(J,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:r,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,L.jsx)(Kt,{current:D,milestone:He(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>S[e.setEnabled](!r),owned:t,ownedAction:i?l?ln(l):cn({maxed:o,cost:s,ariaLabel:`Upgrade ${e.name} speed to level ${a+1} for ${O(s)} Purge Points — interval ×0.9`,onClick:()=>S.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(r),subText:i&&!o?en(g(_,e.key)*1e3):null,title:i&&o?`${e.name}: every ${$t(g(_,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),_.autoPurge!=null&&fn()]}),X&&(0,L.jsxs)(B,{"aria-label":`tier autobuyers category`,children:[(0,L.jsx)(V,{children:`Tier Autobuyers`}),dn?(0,L.jsx)(Ot,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Ge.map((e,t)=>{let n=_.autobuyersEnabled?.[e.id]??!0,r=_.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,L.jsxs)(kt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,L.jsx)(At,{$color:C.tierAccents[t%C.tierAccents.length],children:(0,L.jsx)(Ct,{tier:e})}),(0,L.jsxs)(jt,{children:[(0,L.jsx)(I,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,L.jsx)(Mt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,L.jsx)(I,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,L.jsx)(Mt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>S.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,L.jsxs)(Et,{children:[(0,L.jsxs)(Dt,{"aria-hidden":`true`,children:[(0,L.jsx)(`span`,{children:`Tier`}),(0,L.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,L.jsx)(`span`,{children:`🤖 Buy`})]}),Qt.map((e,t)=>{let n=(_.autobuyers[e.id]??null)!==null,r=_.autobuyersEnabled?.[e.id]??!0,a=i(e.id),o=_.autobuyerIntervalLevels?.[e.id]??0,s=o>=it(e.id),c=o>=v(e.id),u=n?ee(_,e.id):1,f=le(o,e.id),p=_.tierTickspeedAutobuyer?.[e.id]??!1,m=_.tierTickspeedAutobuyerEnabled?.[e.id]??!0,h=_.tierTickspeedIntervalLevels?.[e.id]??0,g=h>=l(),y=Le(h,e.id),b=un(`tierTickspeed`,e.id),x=un(`tierAutobuyer`,e.id);return(0,L.jsxs)(Tt,{$accent:C.tierAccents[t%C.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,L.jsx)(Ct,{tier:e}),(0,L.jsx)(J,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:m,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Kt,{current:D,milestone:d(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!m),owned:p,ownedAction:b?ln(b):cn({maxed:g,cost:y,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${h+1} for ${O(y)} Purge Points — interval ×0.9`,onClick:()=>S.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:p&&!g?en(ae(_,e.id)*1e3):null,title:p&&g?`${e.name} tickspeed autobuyer: every ${$t(ae(_,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,L.jsx)(J,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Kt,{current:D,milestone:a,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>S.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:x?ln(x):cn({maxed:s,cost:f,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${o+1} for ${O(f)} Purge Points — doubles levels bought per attempt to up to ${u*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${o+1} for ${O(f)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>S.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?u>1?`×${u}`:en(te(_,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${$t(te(_,e.id)*1e3)} · ${u}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Vt&&(0,L.jsxs)(B,{"aria-label":`power automation category`,children:[(0,L.jsx)(V,{children:`Power Automation`}),(0,L.jsxs)(St,{children:[Vt&&(0,L.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Ht,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>S.setComputeAutoChargeEnabled(!Ht),owned:!0,statusTitle:Ht?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,L.jsx)(J,{ariaLabel:`auto boost row`,enabled:Ut,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>S.setComputeAutoBoostEnabled(!Ut),owned:!0,statusTitle:Ut?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,L.jsxs)(wt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,L.jsx)(Pt,{children:(0,L.jsx)(It,{children:`Preset for spent Sprint rewards`})}),(0,L.jsx)(mt,{onChange:S.setComputeAutoBoostType,value:_.intro.computeAutoBoostType??`standard`})]})]})]}),_.computeFlops?.pageUnlocked&&(0,L.jsxs)(B,{"aria-label":`compute autobuyers category`,children:[(0,L.jsx)(V,{children:`Compute Autobuyers`}),(0,L.jsx)(Ot,{"aria-label":`compute autobuyer tiles`,role:`group`,children:r.map(e=>{let t=(_.computeFlopsAutobuyers?.[e.id]??null)!==null,n=_.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=Ke(e.id);return(0,L.jsxs)(kt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,L.jsx)(At,{$dimmed:!t,children:(0,L.jsx)(Ct,{tier:e})}),t?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(I,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,L.jsx)(Mt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>S.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,L.jsx)(Nt,{children:(0,L.jsx)(Kt,{current:Oe,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,L.jsxs)(xt,{"aria-label":`prestige firmware page`,children:[X&&(0,L.jsxs)(B,{"aria-label":`purge points category`,children:[(0,L.jsx)(V,{children:`Purge Points`}),[[_.prestigeSpeedBonusUnlocked?null:1,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:_.prestigeSpeedBonusUnlocked?`Production ×${tn(rt)}`:`Production ×1 → ×${tn(rt)}`,children:_.prestigeSpeedBonusUnlocked?(0,L.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,L.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!nt,icon:`🔓`,label:`${O(1)} PP`,onClick:S.buyPrestigeSpeedBonus,points:T,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[R,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${pt}: ${De.map(e=>O(e)).join(` / `)} PP, up to ${nn(86400)}.`,icon:`😴`,name:`Sleep mode`,value:R===null?`Time away: up to ${ut}`:`Time away: up to ${ut} → ${ft}`,children:R===null?(0,L.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,L.jsx)(q,{ariaLabel:`Buy Sleep mode level ${lt+1} for ${O(R)} Purge Points — +${pt} of time away`,color:`#a78bfa`,cost:R,disabled:T<R,icon:`⏫`,label:`${O(R)} PP`,onClick:S.buySleepModeCapUpgrade,points:T,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[F,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:rn(P),children:(0,L.jsx)(q,{ariaLabel:`Buy Compression level ${P+1} for ${O(F)} Purge Points — ${P<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:F,disabled:!qe,icon:`⏫`,label:`${O(F)} PP`,onClick:S.buyPrestigeDoublePp,points:T,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,Qe,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,Ee,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=Te(_,e),o=Ue(_,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,L.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,L.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${O(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!Me(_,e),icon:`⏫`,label:`${O(o)} PP`,onClick:()=>S.buyFactoryTuning(e),points:T,progressLabel:`${t} PP progress`})},e)]}),[H,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply in Challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:_t?`${_t} completed at start`:`Skip the first Scale Up`,children:H===null?(0,L.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,L.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${_t+1} for ${O(H)} Purge Points`,color:C.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:H,disabled:!$e(_),icon:`⏩`,label:`${O(H)} PP`,onClick:S.buyScaleUpHeadStart,points:T,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[W,U>0&&(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Level 1 is free at 16 lifetime Purges. Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${Rt(Math.max(1,U))}% · ${zt}`,children:W===null?(0,L.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,L.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Rt(Ft)}% for ${O(W)} Purge Points`,color:`#22c55e`,cost:W,disabled:!Ye(_),icon:`🔓`,label:`${O(W)} PP`,onClick:S.buyPurgeDividend,points:T,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[_.cacheWarmUnlocked?null:20,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${gt.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:_.cacheWarmUnlocked?`Runs start with ${gt.symbol} level 1 done`:`Start runs with ${gt.symbol} level 1 done`,children:_.cacheWarmUnlocked?(0,L.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,L.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!ht,icon:`🔓`,label:`${O(20)} PP`,onClick:S.buyCacheWarm,points:T,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[_.playtimeBonusUnlocked?null:100,(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:_.playtimeBonusUnlocked?`Production ×${tn(Bt)}`:`+1% production per hour played`,children:_.playtimeBonusUnlocked?(0,L.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,L.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!ot,icon:`🔓`,label:`${O(100)} PP`,onClick:S.buyPlaytimeBonus,points:T,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(_.autoPurge!=null||he(_))&&(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:he(_)?null:`Keep producing past 1 Googol Bytes`,children:he(_)?(0,L.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,L.jsx)(Wt,{$color:C.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,L.jsxs)(B,{"aria-label":`purchasing category`,children:[(0,L.jsx)(V,{children:`Purchasing`}),(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,L.jsx)(dt,{game:t})}),(an||X)&&(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:y(_)?null:`Locked: earn the Click fast, buy max achievement`,children:y(_)?(0,L.jsx)(ct,{game:t}):null})]}),ue(_)&&at(_)&&(0,L.jsxs)(B,{"aria-label":`sprint rewards category`,children:[(0,L.jsx)(V,{children:`Sprints`}),(0,L.jsx)(Y,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,L.jsx)(vt,{onChange:S.setTrialRewardChoice,value:tt(_)})})]})]}),hn=Q!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=h?b(_):null,vn=(e,t=!1)=>{let n=Z.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Fe(Z,e,t);return n&&{...n,title:n.label}},i=Z.findIndex(t=>t.id===e),a={currentAttention:_n[e],previousAttention:Se(_n,Z.slice(0,i).map(e=>e.id)),nextAttention:Se(_n,Z.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:$.navigateAdjacent,focusSource:!t&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,L.jsx)(_e.Provider,{value:a,children:(0,L.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,L.jsx)(pe,{title:n.label,icon:n.icon,children:X&&(0,L.jsxs)(p,{"aria-label":`purge points display`,children:[`✦ `,O(T),` PP`]})}),gn(e),t&&(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,L.jsx)(ce,{enabled:u&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,L.jsxs)(yt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[h?(0,L.jsx)(oe,{swipe:$,renderPreview:e=>vn(e,!0),children:vn(Q)}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(pe,{title:`Firmware Upgrades`,children:X&&(0,L.jsxs)(p,{"aria-label":`purge points display`,children:[`✦ `,O(T),` PP`]})}),(0,L.jsx)(x,{label:`firmware view`,onChange:A,tabs:Z.map(e=>({...e,adornment:sn[e.id]&&(0,L.jsx)(bt,{"aria-label":sn[e.id]})})),value:Q}),(0,L.jsx)(oe,{swipe:$,renderPreview:e=>(0,L.jsxs)(L.Fragment,{children:[gn(e),(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Q)})]}),(0,L.jsx)(ie,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,L.jsx)(st,{def:Re?fe.find(e=>e.id===Re):null,onCancel:()=>M(null),onConfirm:()=>{S.enterChallenge(Re),M(null)},state:_})]})})};export{Qt as KernelUpgrades,Jt as PERKS_TABS,Q as default};