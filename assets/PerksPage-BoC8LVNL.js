import{$n as e,$t as t,An as n,Bn as r,Br as i,C as a,Cn as o,Cr as s,D as c,Dn as l,E as u,Et as d,Fn as f,Fr as p,Ft as m,Hn as h,In as g,Ir as _,It as v,Jn as y,Jr as b,Ln as x,Lt as S,Mn as ee,Mr as te,Mt as ne,Nr as re,Nt as ie,O as ae,On as oe,Pn as se,Pr as ce,Pt as C,Qn as le,Rn as ue,Rt as de,S as fe,Sr as w,T as pe,Un as me,Ut as he,Vn as ge,X as _e,Xn as ve,Yn as T,Zn as ye,Zr as E,_ as be,_n as D,_r as xe,an as Se,ar as Ce,bn as we,br as Te,ci as Ee,cn as De,cr as Oe,d as ke,en as Ae,f as je,fr as Me,gi as O,gn as Ne,gr as Pe,h as Fe,hn as k,in as Ie,jn as A,k as Le,kn as Re,li as ze,ln as Be,lr as j,mi as M,nn as Ve,nr as He,on as Ue,or as We,p as Ge,pi as N,pr as Ke,rn as qe,sn as Je,tn as Ye,tr as Xe,u as Ze,ui as Qe,v as P,vi as F,vn as $e,vr as I,w as et,xn as tt,xr as nt,yi as rt,zr as it,zt as at}from"./index-ZuFRzkA6.js";import{t as ot}from"./Switch-DIpZ_eT8.js";import{t as st}from"./FactoryTab-Dv3_WRdA.js";var L=s(),ct=({game:e})=>{if(!T(e.state))return null;let t=!!e.buyMaxMode;return(0,L.jsx)(ot,{$on:t,"aria-label":`Buy max mode`,"aria-pressed":t,onClick:()=>e.setBuyMaxMode(!t),title:t?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},R=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,z=M(I)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&N`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,lt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ut=({game:e})=>(0,L.jsx)(R,{role:`group`,"aria-label":`buy mode`,children:lt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,L.jsx)(z,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),dt=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,ft=M(I)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&N`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=({value:e,onChange:t})=>(0,L.jsx)(dt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(p).map(n=>{let r=d[n],i=e===n;return(0,L.jsx)(ft,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),mt=M.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,ht=M(I)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&N`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,gt=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],_t=({value:e,onChange:t})=>(0,L.jsx)(mt,{role:`group`,"aria-label":`sprint reward choice`,children:gt.map(n=>{let r=e===n.id;return(0,L.jsx)(ht,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),vt=rt(F(),1),yt=M.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,bt=M.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,xt=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,B=M(Fe)`
  gap: 0.4rem;
`,V=M.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,H=M.div`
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
`,St=M.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(min(100%, ${e=>e.$narrow?`4.75rem`:`18.5rem`}), 1fr));
`,Ct=({tier:e})=>(0,L.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,L.jsx)(w,{children:e.name}),(0,L.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),wt=M.div`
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
`,Tt=M.div`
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
`,Et=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Dt=M.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Ot=M.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));

  @container game-pane (max-width: 28rem) {
    grid-template-columns: ${e=>e.$paired?`repeat(auto-fill, minmax(min(100%, 4rem), 1fr))`:`repeat(5, minmax(0, 1fr))`};
  }
`,kt=M.div`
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
`,At=M.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,jt=M.span`
  display: flex;
  gap: 4px;
`,Mt=M.button`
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
`,Nt=M.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Pt=M.div`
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
`,U=M.span`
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
`,W=M.span`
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
`,Ft=M.div`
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
`,It=M.span`
  font-weight: 600;
  min-width: 0;
`,Lt=M.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,G=M.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Rt=M.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,zt=M.button`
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
`,Bt=M.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Vt=M.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ht=M.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Ut=M(I)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-height: 44px;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Wt=M.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Gt=(e,t)=>Math.min(100,Math.round(e/t*100)),Kt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=O();return(0,L.jsxs)(Vt,{children:[(0,L.jsx)(Wt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,L.jsxs)(L.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,L.jsx)(w,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=O();return(0,L.jsxs)(Wt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,L.jsxs)(Ut,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Gt(r,n),$progressColor:t,children:[(0,L.jsx)(Te,{children:s}),(0,L.jsx)(nt,{children:c}),(0,L.jsx)(w,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),qt=M(ot)`
  height: 28px;

  &::after {
    top: 50%;
    transform: translateY(-50%);
  }
`,J=({ariaLabel:e,narrow:t=!1,bare:n=!1,inlineAction:r=!1,icon:i,name:a,label:o=a,owned:s,enabled:c=!0,onToggle:l,toggleLabel:u,statusTitle:d,title:f,subText:p,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let v=`${a} ${c?`active`:`paused`}`,y=s?_:h;return(0,L.jsxs)(wt,{$bare:n,$narrow:t,"aria-label":e,title:f,children:[(0,L.jsxs)(Pt,{$narrow:t,$wrap:r,children:[(0,L.jsxs)(It,{children:[s&&l&&!i&&(0,L.jsx)(w,{role:`img`,"aria-label":v,children:c?`active `:`paused `}),i&&(s&&l?(0,L.jsx)(G,{$dimmed:!c,role:`img`,"aria-label":v,title:d,children:i}):(0,L.jsx)(Lt,{children:i})),o]}),s&&p&&(0,L.jsx)(U,{$wide:!t,children:p}),r&&(y||!t&&s&&l)&&(0,L.jsx)(W,{$narrow:t,children:y}),s&&l&&(0,L.jsx)(qt,{$on:c,"aria-label":u,"aria-pressed":c,onClick:l,title:`${c?`Pause`:`Resume`} ${u}`}),s&&!l&&g,!s&&m]}),!r&&y&&(0,L.jsx)(Ft,{$narrow:t,children:y})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=M.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=M.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=M(I)`
  min-width: 44px;
  min-height: 44px;
  padding: 0;
`;function Qt({game:t}){let{state:n,actions:r}=t,i=O(),a=n.eons?.balance??0,o=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:o})=>(0,L.jsx)(q,{ariaLabel:e,color:i.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${j(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:a,progressLabel:o}),s=e=>`${j(e*100)}%/s`,c=n.hyperscalerCount??0,l=Ne(n,`hyperscalerEfficiency`),u=e(n,`hyperscalerEfficiency`),d=_,f=e=>d+e*E,p=k(`hyperscalerEfficiency`,l),h=Ne(n,`eonAmplifier`),g=e(n,`eonAmplifier`),v=k(`eonAmplifier`,h),y=!!n.eonsUpgrades?.autoHyperscalerUnlocked,x=n.eonsUpgrades?.autoHyperscalerEnabled??!0,ee=tt(c);return(0,L.jsxs)(B,{"aria-label":`kernels category`,children:[(0,L.jsx)(V,{children:`Kernel upgrades`}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${s(f(l))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${c} owned · +${s(f(l))} each`,children:o({ariaLabel:`Buy hyperscaler for ${j(ee)} Kernels`,cost:ee,disabled:!S(n),onClick:r.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${s(E)} per second to every hyperscaler. Level ${l} of ${b.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:u?`Level ${l} (max)`:`+${s(f(l))} → +${s(f(l+1))} each`,children:u?(0,L.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):o({ariaLabel:`Buy hyperscaler efficiency for ${j(p)} Kernels`,cost:p,disabled:!m(n,`hyperscalerEfficiency`),onClick:()=>r.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${h} of ${b.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:g?`${j(D(n))} Kernels per Reboot (max)`:`${j(D(n))} → ${j(D({...n,eonsUpgrades:{...n.eonsUpgrades,eonAmplifierLevel:h+1}}))} Kernels per Reboot`,children:g?(0,L.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):o({ariaLabel:`Buy kernel amplifier for ${j(v)} Kernels`,cost:v,disabled:!m(n,`eonAmplifier`),onClick:()=>r.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:y?null:`Buys hyperscalers for you`,children:y?(0,L.jsx)(qt,{$on:x,"aria-label":`Auto Hyperscaler`,"aria-pressed":x,onClick:()=>r.setAutoHyperscalerEnabled(!x),title:`${x?`Pause`:`Resume`} Auto Hyperscaler`}):o({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!C(n),onClick:r.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var $t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),nn=e=>`${Number((e/3600).toFixed(1))}h`,rn=e=>{let t=A(e+1);if(t>1)return`${j(A(e))} → ${j(t)} PP per extra digit`;let[r,i]=[n(e),n(e+1)];return`1 PP per ${j(r)} → ${j(i)} extra digit${i===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=P(e??n,{title:n});return(0,L.jsxs)(H,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,L.jsxs)(Rt,{children:[(0,L.jsx)(It,{children:(0,L.jsxs)(zt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,L.jsx)(Lt,{children:t}),n]})}),r&&(0,L.jsx)(Ht,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,L.jsxs)(X,{"aria-label":`${n} description`,children:[r&&(0,L.jsx)(an,{children:r}),(0,L.jsx)(Z,{children:i})]}):(0,L.jsx)(Bt,{"aria-label":`${n} description`,children:i}))]})},X=M.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,an=M.p`
  font-weight: 600;
  margin: 0;
`,Z=M.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,on=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Q=({game:e,ref:n,onTabChange:s,tabletSinglePage:d=!1,fullScreens:p=!1})=>{let{state:m,actions:_}=e,b=O(),{purge:S}=m,C=S.points??0,E=S.count??0,D=m.era?.count??0,Te=E===0,Ne=He(m),[Fe,k]=(0,vt.useState)(`automation`),[A,M]=(0,vt.useState)(null),N=Ce(m),P=m.prestigeDoublePpLevel??0,F=Re(P),tt=!Te&&C>=F,nt=!m.prestigeSpeedBonusUnlocked&&C>=1,rt=ee(E,!0),ot=!m.playtimeBonusUnlocked&&C>=100,R=x(m),z=ue(R),lt=nn(o(m)),dt=nn(o({...m,sleepModeCapLevel:R+1})),ft=nn(Ee),mt=!m.cacheWarmUnlocked&&C>=20,ht=Be(m),gt=f(m),H=se(m),U=S.dividend?.level??0,W=Me(S.dividend),Ft=W===null?U:U+1,{amount:Lt,interval:G}=Ke(S.dividend,Math.max(1,U)),Rt=e=>Math.round(e*100/10),zt=N?`Paused in Challenge`:G>0?`+${j(Lt)} PP every ${G<60?`${j(G)}s`:he(G)}`:`Complete a timed Purge`,Bt=oe({...m,playtimeBonusUnlocked:!0}),Vt=i.some(e=>!!m.intro?.[e.autoFlagField]),Ht=m.computeAutoChargeEnabled??!0,Ut=m.intro?.computeAutoBoostEnabled??!0,Gt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},qt=Gt(on,e=>e.owned(m)),Qt=Gt(Qe,e=>(m.autobuyers?.[e.id]??null)!==null||!!m.tierTickspeedAutobuyer?.[e.id]),X=E>=1||D>=1,an=T(m),Z=[...Jt.filter(e=>e.id===`automation`?X||Vt:X||an)],Q=Z.some(e=>e.id===Fe)?Fe:Z[0]?.id;(0,vt.useEffect)(()=>(s?.(Q),()=>s?.(null)),[s,Q]);let $=ke(Z,Q,k,{inner:!0,dark:b.mode===`dark`});(0,vt.useImperativeHandle)(n,()=>({cycleTab(){Z.length<2||k(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let sn={automation:c(m)&&`automation perk available`,prestige:ae(m)&&`prestige perk available`},cn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,L.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:Ne||C<t,icon:`⏫`,label:r??`${j(t)} PP`,onClick:i,points:C,progressLabel:a,title:o}),ln=e=>ve(m,e.id)?(0,L.jsxs)(I,{"aria-label":`Start challenge ${ne(e)} to unlock ${e.target} speed upgrades${N?` (disabled: another challenge is active)`:``}`,disabled:!!N,onClick:()=>M(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,L.jsxs)(I,{"aria-label":`Challenge ${e.id} ${ie(e).toLowerCase()}`,disabled:!0,title:ie(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),un=(e,t)=>{let n=We(e,t);return n&&!Oe(m,n.id)?n:null},dn=Qe.every(e=>{let t=m.autobuyerIntervalLevels?.[e.id]??0,n=m.tierTickspeedIntervalLevels?.[e.id]??0;return(m.autobuyers[e.id]??null)!==null&&!!m.tierTickspeedAutobuyer?.[e.id]&&t>=Ie(e.id)&&n>=ge()&&!un(`tierTickspeed`,e.id)&&!un(`tierAutobuyer`,e.id)}),fn=()=>{let e=t(m),n=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},r=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:re,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:te,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,L.jsx)(L.Fragment,{children:r.map(t=>{let r=e[t.key],i=n(t.options,r,-1),a=n(t.options,r,1);return(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${t.name.toLowerCase()} setting`,details:t.details,icon:t.icon,name:t.name,children:(0,L.jsxs)(Yt,{role:`group`,"aria-label":`${t.name} stepper`,children:[(0,L.jsx)(Zt,{"aria-label":`Decrease ${t.name}`,disabled:i===r,onClick:()=>_.setAutoPurgeSetting(t.key,i),type:`button`,children:`−`}),(0,L.jsx)(Xt,{"aria-label":`${t.name} value`,children:t.label(r)}),(0,L.jsx)(Zt,{"aria-label":`Increase ${t.name}`,disabled:a===r,onClick:()=>_.setAutoPurgeSetting(t.key,a),type:`button`,children:`+`})]})},t.key)})})},pn=()=>(0,L.jsxs)(xt,{"aria-label":`automation firmware page`,children:[X&&(0,L.jsxs)(B,{"aria-label":`global automation category`,children:[(0,L.jsx)(V,{children:`Global Automation`}),(0,L.jsx)(St,{children:qt.map(e=>{let t=e.owned(m),n=e.enabled(m),r=y(m,e.key),i=m.automationIntervalLevels?.[e.key]??0,a=i>=Ue(e.key),o=De(e.key,i),s=We(`global`,e.key),c=s&&!Oe(m,s.id)?s:null;return(0,L.jsx)(J,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,L.jsx)(Kt,{current:E,milestone:we(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>_[e.setEnabled](!n),owned:t,ownedAction:r?c?ln(c):cn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${j(o)} Purge Points — interval ×0.9`,onClick:()=>_.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?en(Je(m,e.key)*1e3):null,title:r&&a?`${e.name}: every ${$t(Je(m,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),m.autoPurge!=null&&fn()]}),X&&(0,L.jsxs)(B,{"aria-label":`tier autobuyers category`,children:[(0,L.jsx)(V,{children:`Tier Autobuyers`}),dn?(0,L.jsx)(Ot,{$paired:!0,"aria-label":`tier autobuyer tiles`,role:`group`,children:Qe.map((e,t)=>{let n=m.autobuyersEnabled?.[e.id]??!0,r=m.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,L.jsxs)(kt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,L.jsx)(At,{$color:b.tierAccents[t%b.tierAccents.length],children:(0,L.jsx)(Ct,{tier:e})}),(0,L.jsxs)(jt,{children:[(0,L.jsx)(w,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,L.jsx)(Mt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>_.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,L.jsx)(w,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,L.jsx)(Mt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>_.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,L.jsxs)(Et,{children:[(0,L.jsxs)(Dt,{"aria-hidden":`true`,children:[(0,L.jsx)(`span`,{children:`Tier`}),(0,L.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,L.jsx)(`span`,{children:`🤖 Buy`})]}),Qt.map((e,t)=>{let n=(m.autobuyers[e.id]??null)!==null,i=m.autobuyersEnabled?.[e.id]??!0,a=Se(e.id),o=m.autobuyerIntervalLevels?.[e.id]??0,s=o>=Ie(e.id),c=o>=Ye(e.id),l=n?Ae(m,e.id):1,u=qe(o,e.id),d=m.tierTickspeedAutobuyer?.[e.id]??!1,f=m.tierTickspeedAutobuyerEnabled?.[e.id]??!0,p=m.tierTickspeedIntervalLevels?.[e.id]??0,g=p>=ge(),v=me(p,e.id),y=un(`tierTickspeed`,e.id),x=un(`tierAutobuyer`,e.id);return(0,L.jsxs)(Tt,{$accent:b.tierAccents[t%b.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,L.jsx)(Ct,{tier:e}),(0,L.jsx)(J,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:f,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Kt,{current:E,milestone:r(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>_.setTierTickspeedAutobuyerEnabled(e.id,!f),owned:d,ownedAction:y?ln(y):cn({maxed:g,cost:v,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${p+1} for ${j(v)} Purge Points — interval ×0.9`,onClick:()=>_.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:d&&!g?en(h(m,e.id)*1e3):null,title:d&&g?`${e.name} tickspeed autobuyer: every ${$t(h(m,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,L.jsx)(J,{ariaLabel:`${e.name} autobuyer`,enabled:i,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Kt,{current:E,milestone:a,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>_.setAutobuyerEnabled(e.id,!i),owned:n,ownedAction:x?ln(x):cn({maxed:s,cost:u,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${o+1} for ${j(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${o+1} for ${j(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>_.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?l>1?`×${l}`:en(Ve(m,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${$t(Ve(m,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),Vt&&(0,L.jsxs)(B,{"aria-label":`power automation category`,children:[(0,L.jsx)(V,{children:`Power Automation`}),(0,L.jsxs)(St,{children:[Vt&&(0,L.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Ht,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>_.setComputeAutoChargeEnabled(!Ht),owned:!0,statusTitle:Ht?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,L.jsx)(J,{ariaLabel:`auto boost row`,enabled:Ut,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>_.setComputeAutoBoostEnabled(!Ut),owned:!0,statusTitle:Ut?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,L.jsxs)(wt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,L.jsx)(Pt,{children:(0,L.jsx)(It,{children:`Preset for spent Sprint rewards`})}),(0,L.jsx)(pt,{onChange:_.setComputeAutoBoostType,value:m.intro.computeAutoBoostType??`standard`})]})]})]}),m.computeFlops?.pageUnlocked&&(0,L.jsxs)(B,{"aria-label":`compute autobuyers category`,children:[(0,L.jsx)(V,{children:`Compute Autobuyers`}),(0,L.jsx)(Ot,{"aria-label":`compute autobuyer tiles`,role:`group`,children:it.map(e=>{let t=(m.computeFlopsAutobuyers?.[e.id]??null)!==null,n=m.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=$e(e.id);return(0,L.jsxs)(kt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,L.jsx)(At,{$dimmed:!t,children:(0,L.jsx)(Ct,{tier:e})}),t?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(w,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,L.jsx)(Mt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>_.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,L.jsx)(Nt,{children:(0,L.jsx)(Kt,{current:D,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),mn=()=>(0,L.jsxs)(xt,{"aria-label":`prestige firmware page`,children:[X&&(0,L.jsxs)(B,{"aria-label":`purge points category`,children:[(0,L.jsx)(V,{children:`Purge Points`}),[[m.prestigeSpeedBonusUnlocked?null:1,(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:m.prestigeSpeedBonusUnlocked?`Production ×${tn(rt)}`:`Production ×1 → ×${tn(rt)}`,children:m.prestigeSpeedBonusUnlocked?(0,L.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,L.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!nt,icon:`🔓`,label:`${j(1)} PP`,onClick:_.buyPrestigeSpeedBonus,points:C,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[z,(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${ft}: ${ze.map(e=>j(e)).join(` / `)} PP, up to ${nn(86400)}.`,icon:`😴`,name:`Sleep mode`,value:z===null?`Time away: up to ${lt}`:`Time away: up to ${lt} → ${dt}`,children:z===null?(0,L.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,L.jsx)(q,{ariaLabel:`Buy Sleep mode level ${R+1} for ${j(z)} Purge Points — +${ft} of time away`,color:`#a78bfa`,cost:z,disabled:C<z,icon:`⏫`,label:`${j(z)} PP`,onClick:_.buySleepModeCapUpgrade,points:C,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[F,(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:rn(P),children:(0,L.jsx)(q,{ariaLabel:`Buy Compression level ${P+1} for ${j(F)} Purge Points — ${P<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:F,disabled:!tt,icon:`⏫`,label:`${j(F)} PP`,onClick:_.buyPrestigeDoublePp,points:C,progressLabel:`Compression upgrade PP progress`})},`compression`)],...[[`scaleUp`,`Scale Up Tuning`,`↗`,g,`Adds ×0.5 to production per Scale Up, up to ×5.`],[`overclock`,`Overclock Tuning`,`⚡`,l,`+1% per Overclock level per upgrade, up to +20%. Makes Accelerate stronger.`]].map(([e,t,n,r,i])=>{let a=xe(m,e),o=Pe(m,e),s=t=>e===`overclock`?`+${Math.round((r(t)-1)*100)}%`:`×${r(t)}`,c=o===null?s(a):`${s(a)} → ${s(a+1)}`;return[o,(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`${t} upgrade`,icon:n,name:t,value:c,details:`${i} Does not apply in Challenges or Sprints.`,children:o===null?(0,L.jsx)(K,{icon:n,name:t,title:`${t} at its maximum`}):(0,L.jsx)(q,{ariaLabel:`Buy ${t} level ${a+1} for ${j(o)} Purge Points`,color:`#38bdf8`,cost:o,disabled:!v(m,e),icon:`⏫`,label:`${j(o)} PP`,onClick:()=>_.buyFactoryTuning(e),points:C,progressLabel:`${t} PP progress`})},e)]}),[H,(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:gt?`${gt} completed at start`:`Skip the first Scale Up`,children:H===null?(0,L.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,L.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${gt+1} for ${j(H)} Purge Points`,color:b.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:H,disabled:!at(m),icon:`⏩`,label:`${j(H)} PP`,onClick:_.buyScaleUpHeadStart,points:C,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[W,U>0&&(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Level 1 is free at 16 lifetime Purges. Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${Rt(Math.max(1,U))}% · ${zt}`,children:W===null?(0,L.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,L.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Rt(Ft)}% for ${j(W)} Purge Points`,color:`#22c55e`,cost:W,disabled:!de(m),icon:`🔓`,label:`${j(W)} PP`,onClick:_.buyPurgeDividend,points:C,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[m.cacheWarmUnlocked?null:20,(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${ht.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:m.cacheWarmUnlocked?`Runs start with ${ht.symbol} level 1 done`:`Start runs with ${ht.symbol} level 1 done`,children:m.cacheWarmUnlocked?(0,L.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,L.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!mt,icon:`🔓`,label:`${j(20)} PP`,onClick:_.buyCacheWarm,points:C,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[m.playtimeBonusUnlocked?null:100,(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:m.playtimeBonusUnlocked?`Production ×${tn(Bt)}`:`+1% production per hour played`,children:m.playtimeBonusUnlocked?(0,L.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,L.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!ot,icon:`🔓`,label:`${j(100)} PP`,onClick:_.buyPlaytimeBonus,points:C,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(m.autoPurge!=null||Xe(m))&&(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:Xe(m)?null:`Keep producing past 1 Googol Bytes`,children:Xe(m)?(0,L.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,L.jsx)(Wt,{$color:b.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,L.jsxs)(B,{"aria-label":`purchasing category`,children:[(0,L.jsx)(V,{children:`Purchasing`}),(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,L.jsx)(ut,{game:e})}),(an||X)&&(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:T(m)?null:`Locked: earn the Click fast, buy max achievement`,children:T(m)?(0,L.jsx)(ct,{game:e}):null})]}),ye(m)&&le(m)&&(0,L.jsxs)(B,{"aria-label":`sprint rewards category`,children:[(0,L.jsx)(V,{children:`Sprints`}),(0,L.jsx)(Y,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,L.jsx)(_t,{onChange:_.setTrialRewardChoice,value:_e(m)})})]})]}),hn=Q!==`automation`,gn=e=>({automation:pn,prestige:mn})[e]?.(),_n=p?u(m):null,vn=(e,t=!1)=>{let n=Z.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Ze(Z,e,t);return n&&{...n,title:n.label}},i=Z.findIndex(t=>t.id===e),o={currentAttention:_n[e],previousAttention:Le(_n,Z.slice(0,i).map(e=>e.id)),nextAttention:Le(_n,Z.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:$.navigateAdjacent,focusSource:!t&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,L.jsx)(a.Provider,{value:o,children:(0,L.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,L.jsx)(fe,{title:n.label,icon:n.icon,children:X&&(0,L.jsxs)(et,{"aria-label":`purge points display`,children:[`✦ `,j(C),` PP`]})}),gn(e),t&&(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,L.jsx)(be,{enabled:d&&hn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,L.jsxs)(yt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[p?(0,L.jsx)(Ge,{swipe:$,renderPreview:e=>vn(e,!0),children:vn(Q)}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(fe,{title:`Firmware Upgrades`,children:X&&(0,L.jsxs)(et,{"aria-label":`purge points display`,children:[`✦ `,j(C),` PP`]})}),(0,L.jsx)(pe,{label:`firmware view`,onChange:k,tabs:Z.map(e=>({...e,adornment:sn[e.id]&&(0,L.jsx)(bt,{"aria-label":sn[e.id]})})),value:Q}),(0,L.jsx)(Ge,{swipe:$,renderPreview:e=>(0,L.jsxs)(L.Fragment,{children:[gn(e),(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:gn(Q)})]}),(0,L.jsx)(je,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,L.jsx)(st,{def:A?ce.find(e=>e.id===A):null,onCancel:()=>M(null),onConfirm:()=>{_.enterChallenge(A),M(null)},state:m})]})})};export{Qt as KernelUpgrades,Jt as PERKS_TABS,Q as default};