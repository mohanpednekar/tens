import{t as e}from"./Switch-BKk-htEw.js";import{$n as t,$t as n,A as r,An as i,At as a,Bn as o,Cn as s,Cr as c,D as l,Dn as u,Dr as d,Dt as f,E as p,Er as m,Fn as h,Fr as g,Ft as _,In as v,It as y,Jn as b,Kn as ee,Lt as x,M as S,N as C,Nn as te,O as ne,On as re,Pn as ie,Pt as w,Q as ae,Rn as oe,Rr as T,Rt as se,S as ce,Sr as le,Tt as ue,Ut as de,Vn as fe,Xn as pe,Xr as me,Yn as he,Yr as ge,Zn as _e,Zr as ve,_ as ye,_n as E,a as be,an as xe,ar as Se,bn as Ce,br as we,ci as D,cn as Te,ei as O,en as Ee,er as De,g as Oe,gn as k,h as ke,hn as A,i as Ae,in as je,j as Me,jn as Ne,jt as j,k as Pe,kn as M,kt as Fe,ln as Ie,lr as Le,m as Re,nn as ze,nr as Be,on as Ve,or as N,qn as He,ri as Ue,rn as We,rr as Ge,si as Ke,sn as qe,ti as P,tn as Je,ur as Ye,vn as Xe,x as Ze,xn as Qe,xr as $e,y as F,yr as et,zn as tt,zt as nt}from"./index-CKB8hOZI.js";import{t as rt}from"./FactoryTab-DTY5_P-P.js";var I=w(),it=({game:t})=>{if(!He(t.state))return null;let n=!!t.buyMaxMode;return(0,I.jsx)(e,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>t.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},L=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,at=P(f)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&O`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ot=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],st=({game:e})=>(0,I.jsx)(L,{role:`group`,"aria-label":`buy mode`,children:ot.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,I.jsx)(at,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),ct=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,lt=P(f)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&O`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ut=({value:e,onChange:t})=>(0,I.jsx)(ct,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(le).map(n=>{let r=ue[n],i=e===n;return(0,I.jsx)(lt,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),R=P.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,dt=P(f)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&O`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,z=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],ft=({value:e,onChange:t})=>(0,I.jsx)(R,{role:`group`,"aria-label":`sprint reward choice`,children:z.map(n=>{let r=e===n.id;return(0,I.jsx)(dt,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),pt=D(Ke(),1),mt=P.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,ht=P.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,gt=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,B=P(F)`
  gap: 0.4rem;
`,V=P.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,H=P.div`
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
`,_t=P.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$narrow?`4.75rem`:`18.5rem`}, 1fr));
`,vt=({tier:e})=>(0,I.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,I.jsx)(j,{children:e.name}),(0,I.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),yt=P.div`
  background: ${e=>e.$bare?`transparent`:e.theme.color.surfaceSunken};
  border: ${e=>e.$bare?`none`:`1px solid ${e.theme.color.border}`};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
  font-size: ${e=>e.$narrow?`0.88em`:`1em`};

  /* Narrow (symbol-only) cells: a slightly smaller Switch so even "MB" + Switch fit three-up at 320px. */
  ${e=>e.$narrow&&`
    & button[aria-pressed] {
      flex-shrink: 0;
      zoom: 0.85;
    }
  `}
  padding: ${e=>e.$bare?`0`:`0.35rem 0.3rem 0.35rem 0.4rem`};
`,bt=P.div`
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
`,xt=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,St=P.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Ct=P.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,wt=P.div`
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
`,Tt=P.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Et=P.span`
  display: flex;
  gap: 4px;
`,Dt=P.button`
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
  min-height: 1.4rem;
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
`,Ot=P.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,kt=P.div`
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
  }
`,U=P.span`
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
`,At=P.span`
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
      min-height: 1.6rem;
      min-width: 0;
      padding: 0.15em 0.45em;
    }
  `}
`,jt=P.div`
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
`,Mt=P.span`
  font-weight: 600;
  min-width: 0;
`,W=P.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Nt=P.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Pt=P.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Ft=P.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
  text-align: left;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,It=P.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Lt=P.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Rt=P.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,zt=P(f)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Bt=P.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Vt=(e,t)=>Math.min(100,Math.round(e/t*100)),Ht=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Ue();return(0,I.jsxs)(Lt,{children:[(0,I.jsx)(Bt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,I.jsxs)(I.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,I.jsx)(j,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},G=({name:e,icon:t,title:n})=>{let r=Ue();return(0,I.jsxs)(Bt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},K=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:o,title:s,icon:c,label:l,progressLabel:u})=>(0,I.jsxs)(zt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:o,title:s,type:`button`,$progress:Vt(r,n),$progressColor:t,children:[(0,I.jsx)(Fe,{children:c}),(0,I.jsx)(a,{children:l}),(0,I.jsx)(j,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),q=({ariaLabel:t,narrow:n=!1,bare:r=!1,inlineAction:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:v})=>{let y=`${o} ${l?`active`:`paused`}`,b=c?v:g;return(0,I.jsxs)(yt,{$bare:r,$narrow:n,"aria-label":t,title:p,children:[(0,I.jsxs)(kt,{$narrow:n,$wrap:i,children:[(0,I.jsxs)(Mt,{children:[c&&u&&!a&&(0,I.jsx)(j,{role:`img`,"aria-label":y,children:l?`active `:`paused `}),a&&(c&&u?(0,I.jsx)(Nt,{$dimmed:!l,role:`img`,"aria-label":y,title:f,children:a}):(0,I.jsx)(W,{children:a})),s]}),c&&m&&(0,I.jsx)(U,{$wide:!n,children:m}),i&&(b||!n&&c&&u)&&(0,I.jsx)(At,{$narrow:n,children:b}),c&&u&&(0,I.jsx)(e,{$on:l,"aria-label":d,"aria-pressed":l,onClick:u,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!u&&_,!c&&h]}),!i&&b&&(0,I.jsx)(jt,{$narrow:n,children:b})]})},Ut=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Wt=P.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Gt=P.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Kt=P(f)`
  min-width: 32px;
  min-height: 32px;
  padding: 0;
`;function qt({game:t}){let{state:n,actions:r}=t,i=Ue(),a=n.eons?.balance??0,o=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:o})=>(0,I.jsx)(K,{ariaLabel:e,color:i.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${N(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:a,progressLabel:o}),s=e=>`${N(e*100)}%/s`,l=n.hyperscalerCount??0,u=k(n,`hyperscalerEfficiency`),d=_e(n,`hyperscalerEfficiency`),f=c,p=e=>f+e*T,m=A(`hyperscalerEfficiency`,u),h=k(n,`eonAmplifier`),v=_e(n,`eonAmplifier`),b=A(`eonAmplifier`,h),ee=!!n.eonsUpgrades?.autoHyperscalerUnlocked,S=n.eonsUpgrades?.autoHyperscalerEnabled??!0,C=Qe(l);return(0,I.jsxs)(B,{"aria-label":`kernels category`,children:[(0,I.jsx)(V,{children:`Kernel upgrades`}),(0,I.jsx)(J,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${s(p(u))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${l} owned · +${s(p(u))} each`,children:o({ariaLabel:`Buy hyperscaler for ${N(C)} Kernels`,cost:C,disabled:!x(n),onClick:r.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,I.jsx)(J,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${s(T)} per second to every hyperscaler. Level ${u} of ${g.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:d?`Level ${u} (max)`:`+${s(p(u))} → +${s(p(u+1))} each`,children:d?(0,I.jsx)(G,{icon:`⚙`,name:`Hyperscaler efficiency`}):o({ariaLabel:`Buy hyperscaler efficiency for ${N(m)} Kernels`,cost:m,disabled:!y(n,`hyperscalerEfficiency`),onClick:()=>r.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,I.jsx)(J,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${h} of ${g.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:v?`${N(E(n))} Kernels per Reboot (max)`:`${N(E(n))} → ${N(E({...n,eonsUpgrades:{...n.eonsUpgrades,eonAmplifierLevel:h+1}}))} Kernels per Reboot`,children:v?(0,I.jsx)(G,{icon:`🔆`,name:`Kernel amplifier`}):o({ariaLabel:`Buy kernel amplifier for ${N(b)} Kernels`,cost:b,disabled:!y(n,`eonAmplifier`),onClick:()=>r.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,I.jsx)(J,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:ee?null:`Buys hyperscalers for you`,children:ee?(0,I.jsx)(e,{$on:S,"aria-label":`Auto Hyperscaler`,"aria-pressed":S,onClick:()=>r.setAutoHyperscalerEnabled(!S),title:`${S?`Pause`:`Resume`} Auto Hyperscaler`}):o({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!_(n),onClick:r.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var Jt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Yt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,Xt=e=>String(Number(e.toFixed(2))),Zt=e=>`${Number((e/3600).toFixed(1))}h`,Qt=e=>{let t=i(e+1);if(t>1)return`${N(i(e))} → ${N(t)} PP per extra digit`;let[n,r]=[M(e),M(e+1)];return`1 PP per ${N(n)} → ${N(r)} extra digit${r===1?``:`s`}`},J=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=ce(e??n,{title:n});return(0,I.jsxs)(H,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,I.jsxs)(Pt,{children:[(0,I.jsx)(Mt,{children:(0,I.jsxs)(Ft,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,I.jsx)(W,{children:t}),n]})}),r&&(0,I.jsx)(Rt,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,I.jsxs)(Y,{"aria-label":`${n} description`,children:[r&&(0,I.jsx)($t,{children:r}),(0,I.jsx)(X,{children:i})]}):(0,I.jsx)(It,{"aria-label":`${n} description`,children:i}))]})},Y=P.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,$t=P.p`
  font-weight: 600;
  margin: 0;
`,X=P.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,en=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:e,ref:i,tabletSinglePage:a=!1,fullScreens:c=!1})=>{let{state:g,actions:_}=e,y=Ue(),{purge:x}=g,w=x.points??0,T=x.count??0,ce=g.era?.count??0,le=T===0,ue=De(g),[_e,E]=(0,pt.useState)(`automation`),[D,O]=(0,pt.useState)(null),k=Be(g),A=g.prestigeDoublePpLevel??0,M=re(A),Fe=!le&&w>=M,Ke=!g.prestigeSpeedBonusUnlocked&&w>=1,P=Ne(T,!0),Qe=!g.playtimeBonusUnlocked&&w>=100,F=h(g),L=v(F),at=Zt(s(g)),ot=Zt(s({...g,sleepModeCapLevel:F+1})),ct=Zt(ge),lt=!g.cacheWarmUnlocked&&w>=20,R=Ie(g),dt=ie(g),z=te(g),H=x.dividend?.level??0,U=Le(x.dividend),At=U===null?H:H+1,{amount:jt,interval:W}=Ye(x.dividend,Math.max(1,H)),Nt=e=>Math.round(e*100/10),Pt=k?`Paused in Challenge`:W>0?`+${N(jt)} PP every ${W<60?`${N(W)}s`:de(W)}`:`Complete a timed Purge`,Ft=u({...g,playtimeBonusUnlocked:!0}),It=d.some(e=>!!g.intro?.[e.autoFlagField]),Lt=g.computeAutoChargeEnabled??!0,Rt=g.intro?.computeAutoBoostEnabled??!0,zt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Vt=zt(en,e=>e.owned(g)),qt=zt(ve,e=>(g.autobuyers?.[e.id]??null)!==null||!!g.tierTickspeedAutobuyer?.[e.id]),Y=T>=1||ce>=1,$t=He(g),X=[...Ut.filter(e=>e.id===`automation`?Y||It:Y||$t)],Z=X.some(e=>e.id===_e)?_e:X[0]?.id,Q=ke(X,Z,E,{inner:!0,dark:y.mode===`dark`});(0,pt.useImperativeHandle)(i,()=>({cycleTab(){X.length<2||E(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let tn={automation:Me(g)&&`automation perk available`,prestige:S(g)&&`prestige perk available`},nn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,I.jsx)(K,{ariaLabel:n,color:`#34d399`,cost:t,disabled:ue||w<t,icon:`⏫`,label:r??`${N(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),rn=e=>b(g,e.id)?(0,I.jsxs)(f,{"aria-label":`Start challenge ${Ae(e)} to unlock ${e.target} speed upgrades${k?` (disabled: another challenge is active)`:``}`,disabled:!!k,onClick:()=>O(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,I.jsxs)(f,{"aria-label":`Challenge ${e.id} ${be(e).toLowerCase()}`,disabled:!0,title:be(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),$=(e,t)=>{let n=Ge(e,t);return n&&!Se(g,n.id)?n:null},an=ve.every(e=>{let t=g.autobuyerIntervalLevels?.[e.id]??0,n=g.tierTickspeedIntervalLevels?.[e.id]??0;return(g.autobuyers[e.id]??null)!==null&&!!g.tierTickspeedAutobuyer?.[e.id]&&t>=je(e.id)&&n>=tt()&&!$(`tierTickspeed`,e.id)&&!$(`tierAutobuyer`,e.id)}),on=()=>{let e=n(g),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},r=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:we,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:et,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,I.jsx)(I.Fragment,{children:r.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,I.jsxs)(Wt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,I.jsx)(Kt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>_.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,I.jsx)(Gt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,I.jsx)(Kt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>_.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},sn=()=>(0,I.jsxs)(gt,{"aria-label":`automation firmware page`,children:[Y&&(0,I.jsxs)(B,{"aria-label":`global automation category`,children:[(0,I.jsx)(V,{children:`Global Automation`}),(0,I.jsx)(_t,{children:Vt.map(e=>{let t=e.owned(g),n=e.enabled(g),r=ee(g,e.key),i=g.automationIntervalLevels?.[e.key]??0,a=i>=Ve(e.key),o=Te(e.key,i),s=Ge(`global`,e.key),c=s&&!Se(g,s.id)?s:null;return(0,I.jsx)(q,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,I.jsx)(Ht,{current:T,milestone:Ce(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>_[e.setEnabled](!n),owned:t,ownedAction:r?c?rn(c):nn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${N(o)} Purge Points — interval ×0.9`,onClick:()=>_.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?Yt(qe(g,e.key)*1e3):null,title:r&&a?`${e.name}: every ${Jt(qe(g,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),g.autoPurge!=null&&on()]}),Y&&(0,I.jsxs)(B,{"aria-label":`tier autobuyers category`,children:[(0,I.jsx)(V,{children:`Tier Autobuyers`}),an?(0,I.jsx)(Ct,{"aria-label":`tier autobuyer tiles`,role:`group`,children:ve.map((e,t)=>{let n=g.autobuyersEnabled?.[e.id]??!0,r=g.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,I.jsxs)(wt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,I.jsx)(Tt,{$color:y.tierAccents[t%y.tierAccents.length],children:(0,I.jsx)(vt,{tier:e})}),(0,I.jsxs)(Et,{children:[(0,I.jsx)(j,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,I.jsx)(Dt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>_.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,I.jsx)(j,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,I.jsx)(Dt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>_.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,I.jsxs)(xt,{children:[(0,I.jsxs)(St,{"aria-hidden":`true`,children:[(0,I.jsx)(`span`,{children:`Tier`}),(0,I.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,I.jsx)(`span`,{children:`🤖 Buy`})]}),qt.map((e,t)=>{let n=(g.autobuyers[e.id]??null)!==null,r=g.autobuyersEnabled?.[e.id]??!0,i=xe(e.id),a=g.autobuyerIntervalLevels?.[e.id]??0,s=a>=je(e.id),c=a>=Je(e.id),l=n?Ee(g,e.id):1,u=We(a,e.id),d=g.tierTickspeedAutobuyer?.[e.id]??!1,f=g.tierTickspeedAutobuyerEnabled?.[e.id]??!0,p=g.tierTickspeedIntervalLevels?.[e.id]??0,m=p>=tt(),h=fe(p,e.id),v=$(`tierTickspeed`,e.id),b=$(`tierAutobuyer`,e.id);return(0,I.jsxs)(bt,{$accent:y.tierAccents[t%y.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,I.jsx)(vt,{tier:e}),(0,I.jsx)(q,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:f,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(Ht,{current:T,milestone:oe(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>_.setTierTickspeedAutobuyerEnabled(e.id,!f),owned:d,ownedAction:v?rn(v):nn({maxed:m,cost:h,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${p+1} for ${N(h)} Purge Points — interval ×0.9`,onClick:()=>_.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:d&&!m?Yt(o(g,e.id)*1e3):null,title:d&&m?`${e.name} tickspeed autobuyer: every ${Jt(o(g,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,I.jsx)(q,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,I.jsx)(Ht,{current:T,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>_.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:b?rn(b):nn({maxed:s,cost:u,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${N(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${N(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>_.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?l>1?`×${l}`:Yt(ze(g,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${Jt(ze(g,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),It&&(0,I.jsxs)(B,{"aria-label":`power automation category`,children:[(0,I.jsx)(V,{children:`Power Automation`}),(0,I.jsxs)(_t,{children:[It&&(0,I.jsx)(q,{ariaLabel:`auto-charge row`,enabled:Lt,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>_.setComputeAutoChargeEnabled(!Lt),owned:!0,statusTitle:Lt?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,I.jsx)(q,{ariaLabel:`auto boost row`,enabled:Rt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>_.setComputeAutoBoostEnabled(!Rt),owned:!0,statusTitle:Rt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,I.jsxs)(yt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,I.jsx)(kt,{children:(0,I.jsx)(Mt,{children:`Preset for spent Sprint rewards`})}),(0,I.jsx)(ut,{onChange:_.setComputeAutoBoostType,value:g.intro.computeAutoBoostType??`standard`})]})]})]}),g.computeFlops?.pageUnlocked&&(0,I.jsxs)(B,{"aria-label":`compute autobuyers category`,children:[(0,I.jsx)(V,{children:`Compute Autobuyers`}),(0,I.jsx)(Ct,{"aria-label":`compute autobuyer tiles`,role:`group`,children:m.map(e=>{let t=(g.computeFlopsAutobuyers?.[e.id]??null)!==null,n=g.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=Xe(e.id);return(0,I.jsxs)(wt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,I.jsx)(Tt,{$dimmed:!t,children:(0,I.jsx)(vt,{tier:e})}),t?(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(j,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,I.jsx)(Dt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>_.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,I.jsx)(Ot,{children:(0,I.jsx)(Ht,{current:ce,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),cn=()=>(0,I.jsxs)(gt,{"aria-label":`prestige firmware page`,children:[Y&&(0,I.jsxs)(B,{"aria-label":`purge points category`,children:[(0,I.jsx)(V,{children:`Purge Points`}),[[g.prestigeSpeedBonusUnlocked?null:1,(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:g.prestigeSpeedBonusUnlocked?`Production ×${Xt(P)}`:`Production ×1 → ×${Xt(P)}`,children:g.prestigeSpeedBonusUnlocked?(0,I.jsx)(G,{icon:`🚀`,name:`Speed bonus`}):(0,I.jsx)(K,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!Ke,icon:`🔓`,label:`${N(1)} PP`,onClick:_.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[L,(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${ct}: ${me.map(e=>N(e)).join(` / `)} PP, up to ${Zt(86400)}.`,icon:`😴`,name:`Sleep mode`,value:L===null?`Time away: up to ${at}`:`Time away: up to ${at} → ${ot}`,children:L===null?(0,I.jsx)(G,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,I.jsx)(K,{ariaLabel:`Buy Sleep mode level ${F+1} for ${N(L)} Purge Points — +${ct} of time away`,color:`#a78bfa`,cost:L,disabled:w<L,icon:`⏫`,label:`${N(L)} PP`,onClick:_.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[M,(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:Qt(A),children:(0,I.jsx)(K,{ariaLabel:`Buy Compression level ${A+1} for ${N(M)} Purge Points — ${A<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:M,disabled:!Fe,icon:`⏫`,label:`${N(M)} PP`,onClick:_.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})},`compression`)],[z,(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:dt?`${dt} completed at start`:`Skip the first Scale Up`,children:z===null?(0,I.jsx)(G,{icon:`⏩`,name:`Scale Up Head Start`}):(0,I.jsx)(K,{ariaLabel:`Buy Scale Up Head Start level ${dt+1} for ${N(z)} Purge Points`,color:y.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:z,disabled:!nt(g),icon:`⏩`,label:`${N(z)} PP`,onClick:_.buyScaleUpHeadStart,points:w,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[U,(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${Nt(Math.max(1,H))}% · ${Pt}`,children:U===null?(0,I.jsx)(G,{icon:`📈`,name:`Purge Dividend`}):(0,I.jsx)(K,{ariaLabel:`Buy Purge Dividend ${Nt(At)}% for ${N(U)} Purge Points`,color:`#22c55e`,cost:U,disabled:!se(g),icon:`🔓`,label:`${N(U)} PP`,onClick:_.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[g.cacheWarmUnlocked?null:20,(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${R.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:g.cacheWarmUnlocked?`Runs start with ${R.symbol} level 1 done`:`Start runs with ${R.symbol} level 1 done`,children:g.cacheWarmUnlocked?(0,I.jsx)(G,{icon:`🔥`,name:`Cache Warm`}):(0,I.jsx)(K,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!lt,icon:`🔓`,label:`${N(20)} PP`,onClick:_.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[g.playtimeBonusUnlocked?null:100,(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:g.playtimeBonusUnlocked?`Production ×${Xt(Ft)}`:`+1% production per hour played`,children:g.playtimeBonusUnlocked?(0,I.jsx)(G,{icon:`⏱`,name:`Playtime bonus`}):(0,I.jsx)(K,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!Qe,icon:`🔓`,label:`${N(100)} PP`,onClick:_.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(g.autoPurge!=null||t(g))&&(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:t(g)?null:`Keep producing past 1 Googol Bytes`,children:t(g)?(0,I.jsx)(G,{icon:`♾`,name:`Overflow mode`}):(0,I.jsx)(Bt,{$color:y.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,I.jsxs)(B,{"aria-label":`purchasing category`,children:[(0,I.jsx)(V,{children:`Purchasing`}),(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,I.jsx)(st,{game:e})}),($t||Y)&&(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:He(g)?null:`Locked: earn the Click fast, buy max achievement`,children:He(g)?(0,I.jsx)(it,{game:e}):null})]}),he(g)&&pe(g)&&(0,I.jsxs)(B,{"aria-label":`sprint rewards category`,children:[(0,I.jsx)(V,{children:`Sprints`}),(0,I.jsx)(J,{onOpen:_?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,I.jsx)(ft,{onChange:_.setTrialRewardChoice,value:ae(g)})})]})]}),ln=Z!==`automation`,un=e=>({automation:sn,prestige:cn})[e]?.(),dn=c?r(g):null,fn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Re(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:dn[e],previousAttention:C(dn,X.slice(0,i).map(e=>e.id)),nextAttention:C(dn,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,I.jsx)(l.Provider,{value:a,children:(0,I.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,I.jsx)(p,{title:n.label,icon:n.icon,children:Y&&(0,I.jsxs)(ne,{"aria-label":`purge points display`,children:[`✦ `,N(w),` PP`]})}),un(e),t&&(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,I.jsx)(Ze,{enabled:a&&ln,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,I.jsxs)(mt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[c?(0,I.jsx)(ye,{swipe:Q,renderPreview:e=>fn(e,!0),children:fn(Z)}):(0,I.jsxs)(I.Fragment,{children:[(0,I.jsx)(p,{title:`Firmware Upgrades`,children:Y&&(0,I.jsxs)(ne,{"aria-label":`purge points display`,children:[`✦ `,N(w),` PP`]})}),(0,I.jsx)(Pe,{label:`firmware view`,onChange:E,tabs:X.map(e=>({...e,adornment:tn[e.id]&&(0,I.jsx)(ht,{"aria-label":tn[e.id]})})),value:Z}),(0,I.jsx)(ye,{swipe:Q,renderPreview:e=>(0,I.jsxs)(I.Fragment,{children:[un(e),(0,I.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:un(Z)})]}),(0,I.jsx)(Oe,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,I.jsx)(rt,{def:D?$e.find(e=>e.id===D):null,onCancel:()=>O(null),onConfirm:()=>{_.enterChallenge(D),O(null)},state:g})]})})};export{qt as KernelUpgrades,Ut as PERKS_TABS,Z as default};