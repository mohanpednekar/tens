import{t as e}from"./Switch-DO8lr9by.js";import{$n as t,$t as n,A as r,An as i,At as a,Bn as o,Cn as s,Cr as c,D as l,Dn as u,Dr as d,Dt as f,E as p,Er as m,Fn as h,Fr as g,Ft as _,In as v,It as y,Jn as b,Kn as ee,Lt as x,M as S,N as C,Nn as te,O as ne,On as re,Pn as ie,Pt as w,Q as ae,Rn as oe,Rr as T,Rt as se,S as E,Sr as ce,Tt as le,Ut as ue,Vn as de,Xn as fe,Xr as pe,Yn as me,Yr as he,Zn as ge,Zr as _e,_ as ve,_n as D,a as ye,an as be,ar as xe,bn as Se,br as Ce,ci as O,cn as we,ei as k,en as Te,er as Ee,g as De,gn as A,h as Oe,hn as j,i as ke,in as Ae,j as je,jn as Me,jt as M,k as Ne,kn as N,kt as P,ln as Pe,lr as Fe,m as Ie,nn as Le,nr as Re,on as ze,or as F,qn as Be,ri as Ve,rn as He,rr as Ue,si as We,sn as Ge,ti as I,tn as Ke,ur as qe,vn as Je,x as Ye,xn as Xe,xr as Ze,y as Qe,yr as $e,zn as et,zt as tt}from"./index-BBqvEpoF.js";import{t as nt}from"./FactoryTab-wEFSj-j3.js";var L=w(),rt=({game:t})=>{if(!Be(t.state))return null;let n=!!t.buyMaxMode;return(0,L.jsx)(e,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>t.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},it=I.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,R=I(f)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,at=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ot=({game:e})=>(0,L.jsx)(it,{role:`group`,"aria-label":`buy mode`,children:at.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,L.jsx)(R,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),st=I.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,ct=I(f)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,lt=({value:e,onChange:t})=>(0,L.jsx)(st,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(ce).map(n=>{let r=le[n],i=e===n;return(0,L.jsx)(ct,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),ut=I.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,z=I(f)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&k`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,dt=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],ft=({value:e,onChange:t})=>(0,L.jsx)(ut,{role:`group`,"aria-label":`sprint reward choice`,children:dt.map(n=>{let r=e===n.id;return(0,L.jsx)(z,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),pt=O(We(),1),mt=I.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,ht=I.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,gt=I.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,B=I(Qe)`
  gap: 0.4rem;
`,V=I.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,H=I.div`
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
`,_t=I.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$narrow?`4.75rem`:`18.5rem`}, 1fr));
`,vt=({tier:e})=>(0,L.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,L.jsx)(M,{children:e.name}),(0,L.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),yt=I.div`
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
`,bt=I.div`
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
`,xt=I.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,St=I.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Ct=I.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,wt=I.div`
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
`,Tt=I.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Et=I.span`
  display: flex;
  gap: 4px;
`,Dt=I.button`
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
`,Ot=I.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,kt=I.div`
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
`,U=I.span`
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
`,W=I.span`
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
`,At=I.div`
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
`,jt=I.span`
  font-weight: 600;
  min-width: 0;
`,Mt=I.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,G=I.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Nt=I.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Pt=I.button`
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
`,Ft=I.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,It=I.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Lt=I.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,Rt=I(f)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,zt=I.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Bt=(e,t)=>Math.min(100,Math.round(e/t*100)),Vt=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Ve();return(0,L.jsxs)(It,{children:[(0,L.jsx)(zt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,L.jsxs)(L.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,L.jsx)(M,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},K=({name:e,icon:t,title:n})=>{let r=Ve();return(0,L.jsxs)(zt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},q=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:o,title:s,icon:c,label:l,progressLabel:u})=>(0,L.jsxs)(Rt,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:o,title:s,type:`button`,$progress:Bt(r,n),$progressColor:t,children:[(0,L.jsx)(P,{children:c}),(0,L.jsx)(a,{children:l}),(0,L.jsx)(M,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),J=({ariaLabel:t,narrow:n=!1,bare:r=!1,inlineAction:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:v})=>{let y=`${o} ${l?`active`:`paused`}`,b=c?v:g;return(0,L.jsxs)(yt,{$bare:r,$narrow:n,"aria-label":t,title:p,children:[(0,L.jsxs)(kt,{$narrow:n,$wrap:i,children:[(0,L.jsxs)(jt,{children:[c&&u&&!a&&(0,L.jsx)(M,{role:`img`,"aria-label":y,children:l?`active `:`paused `}),a&&(c&&u?(0,L.jsx)(G,{$dimmed:!l,role:`img`,"aria-label":y,title:f,children:a}):(0,L.jsx)(Mt,{children:a})),s]}),c&&m&&(0,L.jsx)(U,{$wide:!n,children:m}),i&&(b||!n&&c&&u)&&(0,L.jsx)(W,{$narrow:n,children:b}),c&&u&&(0,L.jsx)(e,{$on:l,"aria-label":d,"aria-pressed":l,onClick:u,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!u&&_,!c&&h]}),!i&&b&&(0,L.jsx)(At,{$narrow:n,children:b})]})},Ht=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Ut=I.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Wt=I.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Gt=I(f)`
  min-width: 32px;
  min-height: 32px;
  padding: 0;
`;function Kt({game:t}){let{state:n,actions:r}=t,i=Ve(),a=n.eons?.balance??0,o=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:o})=>(0,L.jsx)(q,{ariaLabel:e,color:i.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:t,disabled:n,icon:`🏷️`,label:`${F(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:a,progressLabel:o}),s=e=>`${F(e*100)}%/s`,l=n.hyperscalerCount??0,u=A(n,`hyperscalerEfficiency`),d=ge(n,`hyperscalerEfficiency`),f=c,p=e=>f+e*T,m=j(`hyperscalerEfficiency`,u),h=A(n,`eonAmplifier`),v=ge(n,`eonAmplifier`),b=j(`eonAmplifier`,h),ee=!!n.eonsUpgrades?.autoHyperscalerUnlocked,S=n.eonsUpgrades?.autoHyperscalerEnabled??!0,C=Xe(l);return(0,L.jsxs)(B,{"aria-label":`kernels category`,children:[(0,L.jsx)(V,{children:`Kernel upgrades`}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${s(p(u))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${l} owned · +${s(p(u))} each`,children:o({ariaLabel:`Buy hyperscaler for ${F(C)} Kernels`,cost:C,disabled:!x(n),onClick:r.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${s(T)} per second to every hyperscaler. Level ${u} of ${g.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:d?`Level ${u} (max)`:`+${s(p(u))} → +${s(p(u+1))} each`,children:d?(0,L.jsx)(K,{icon:`⚙`,name:`Hyperscaler efficiency`}):o({ariaLabel:`Buy hyperscaler efficiency for ${F(m)} Kernels`,cost:m,disabled:!y(n,`hyperscalerEfficiency`),onClick:()=>r.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${h} of ${g.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:v?`${F(D(n))} Kernels per Reboot (max)`:`${F(D(n))} → ${F(D({...n,eonsUpgrades:{...n.eonsUpgrades,eonAmplifierLevel:h+1}}))} Kernels per Reboot`,children:v?(0,L.jsx)(K,{icon:`🔆`,name:`Kernel amplifier`}):o({ariaLabel:`Buy kernel amplifier for ${F(b)} Kernels`,cost:b,disabled:!y(n,`eonAmplifier`),onClick:()=>r.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,L.jsx)(Y,{onOpen:r?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:ee?null:`Buys hyperscalers for you`,children:ee?(0,L.jsx)(e,{$on:S,"aria-label":`Auto Hyperscaler`,"aria-pressed":S,onClick:()=>r.setAutoHyperscalerEnabled(!S),title:`${S?`Pause`:`Resume`} Auto Hyperscaler`}):o({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!_(n),onClick:r.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})}var qt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Jt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,Yt=e=>String(Number(e.toFixed(2))),Xt=e=>`${Number((e/3600).toFixed(1))}h`,Zt=e=>{let t=i(e+1);if(t>1)return`${F(i(e))} → ${F(t)} PP per extra digit`;let[n,r]=[N(e),N(e+1)];return`1 PP per ${F(n)} → ${F(r)} extra digit${r===1?``:`s`}`},Y=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=E(e??n,{title:n});return(0,L.jsxs)(H,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,L.jsxs)(Nt,{children:[(0,L.jsx)(jt,{children:(0,L.jsxs)(Pt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,L.jsx)(Mt,{children:t}),n]})}),r&&(0,L.jsx)(Lt,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,L.jsxs)(Qt,{"aria-label":`${n} description`,children:[r&&(0,L.jsx)(X,{children:r}),(0,L.jsx)($t,{children:i})]}):(0,L.jsx)(Ft,{"aria-label":`${n} description`,children:i}))]})},Qt=I.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,X=I.p`
  font-weight: 600;
  margin: 0;
`,$t=I.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,en=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],Z=({game:e,ref:i,onTabChange:a,tabletSinglePage:c=!1,fullScreens:g=!1})=>{let{state:_,actions:y}=e,x=Ve(),{purge:w}=_,T=w.points??0,E=w.count??0,ce=_.era?.count??0,le=E===0,ge=Ee(_),[D,O]=(0,pt.useState)(`automation`),[k,A]=(0,pt.useState)(null),j=Re(_),N=_.prestigeDoublePpLevel??0,P=re(N),We=!le&&T>=P,I=!_.prestigeSpeedBonusUnlocked&&T>=1,Xe=Me(E,!0),Qe=!_.playtimeBonusUnlocked&&T>=100,it=h(_),R=v(it),at=Xt(s(_)),st=Xt(s({..._,sleepModeCapLevel:it+1})),ct=Xt(he),ut=!_.cacheWarmUnlocked&&T>=20,z=Pe(_),dt=ie(_),H=te(_),U=w.dividend?.level??0,W=Fe(w.dividend),At=W===null?U:U+1,{amount:Mt,interval:G}=qe(w.dividend,Math.max(1,U)),Nt=e=>Math.round(e*100/10),Pt=j?`Paused in Challenge`:G>0?`+${F(Mt)} PP every ${G<60?`${F(G)}s`:ue(G)}`:`Complete a timed Purge`,Ft=u({..._,playtimeBonusUnlocked:!0}),It=d.some(e=>!!_.intro?.[e.autoFlagField]),Lt=_.computeAutoChargeEnabled??!0,Rt=_.intro?.computeAutoBoostEnabled??!0,Bt=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},Kt=Bt(en,e=>e.owned(_)),Qt=Bt(_e,e=>(_.autobuyers?.[e.id]??null)!==null||!!_.tierTickspeedAutobuyer?.[e.id]),X=E>=1||ce>=1,$t=Be(_),Z=[...Ht.filter(e=>e.id===`automation`?X||It:X||$t)],Q=Z.some(e=>e.id===D)?D:Z[0]?.id;(0,pt.useEffect)(()=>(a?.(Q),()=>a?.(null)),[a,Q]);let $=Oe(Z,Q,O,{inner:!0,dark:x.mode===`dark`});(0,pt.useImperativeHandle)(i,()=>({cycleTab(){Z.length<2||O(e=>{let t=Z.findIndex(t=>t.id===e);return Z[(Math.max(t,0)+1)%Z.length].id})}}));let tn={automation:je(_)&&`automation perk available`,prestige:S(_)&&`prestige perk available`},nn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,L.jsx)(q,{ariaLabel:n,color:`#34d399`,cost:t,disabled:ge||T<t,icon:`⏫`,label:r??`${F(t)} PP`,onClick:i,points:T,progressLabel:a,title:o}),rn=e=>b(_,e.id)?(0,L.jsxs)(f,{"aria-label":`Start challenge ${ke(e)} to unlock ${e.target} speed upgrades${j?` (disabled: another challenge is active)`:``}`,disabled:!!j,onClick:()=>A(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,L.jsxs)(f,{"aria-label":`Challenge ${e.id} ${ye(e).toLowerCase()}`,disabled:!0,title:ye(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),an=(e,t)=>{let n=Ue(e,t);return n&&!xe(_,n.id)?n:null},on=_e.every(e=>{let t=_.autobuyerIntervalLevels?.[e.id]??0,n=_.tierTickspeedIntervalLevels?.[e.id]??0;return(_.autobuyers[e.id]??null)!==null&&!!_.tierTickspeedAutobuyer?.[e.id]&&t>=Ae(e.id)&&n>=et()&&!an(`tierTickspeed`,e.id)&&!an(`tierAutobuyer`,e.id)}),sn=()=>{let e=n(_),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},r=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:Ce,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:$e,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,L.jsx)(L.Fragment,{children:r.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,L.jsxs)(Ut,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,L.jsx)(Gt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>y.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,L.jsx)(Wt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,L.jsx)(Gt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>y.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},cn=()=>(0,L.jsxs)(gt,{"aria-label":`automation firmware page`,children:[X&&(0,L.jsxs)(B,{"aria-label":`global automation category`,children:[(0,L.jsx)(V,{children:`Global Automation`}),(0,L.jsx)(_t,{children:Kt.map(e=>{let t=e.owned(_),n=e.enabled(_),r=ee(_,e.key),i=_.automationIntervalLevels?.[e.key]??0,a=i>=ze(e.key),o=we(e.key,i),s=Ue(`global`,e.key),c=s&&!xe(_,s.id)?s:null;return(0,L.jsx)(J,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,L.jsx)(Vt,{current:E,milestone:Se(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>y[e.setEnabled](!n),owned:t,ownedAction:r?c?rn(c):nn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${F(o)} Purge Points — interval ×0.9`,onClick:()=>y.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?Jt(Ge(_,e.key)*1e3):null,title:r&&a?`${e.name}: every ${qt(Ge(_,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),_.autoPurge!=null&&sn()]}),X&&(0,L.jsxs)(B,{"aria-label":`tier autobuyers category`,children:[(0,L.jsx)(V,{children:`Tier Autobuyers`}),on?(0,L.jsx)(Ct,{"aria-label":`tier autobuyer tiles`,role:`group`,children:_e.map((e,t)=>{let n=_.autobuyersEnabled?.[e.id]??!0,r=_.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,L.jsxs)(wt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,L.jsx)(Tt,{$color:x.tierAccents[t%x.tierAccents.length],children:(0,L.jsx)(vt,{tier:e})}),(0,L.jsxs)(Et,{children:[(0,L.jsx)(M,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,L.jsx)(Dt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>y.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,L.jsx)(M,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,L.jsx)(Dt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>y.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,L.jsxs)(xt,{children:[(0,L.jsxs)(St,{"aria-hidden":`true`,children:[(0,L.jsx)(`span`,{children:`Tier`}),(0,L.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,L.jsx)(`span`,{children:`🤖 Buy`})]}),Qt.map((e,t)=>{let n=(_.autobuyers[e.id]??null)!==null,r=_.autobuyersEnabled?.[e.id]??!0,i=be(e.id),a=_.autobuyerIntervalLevels?.[e.id]??0,s=a>=Ae(e.id),c=a>=Ke(e.id),l=n?Te(_,e.id):1,u=He(a,e.id),d=_.tierTickspeedAutobuyer?.[e.id]??!1,f=_.tierTickspeedAutobuyerEnabled?.[e.id]??!0,p=_.tierTickspeedIntervalLevels?.[e.id]??0,m=p>=et(),h=de(p,e.id),g=an(`tierTickspeed`,e.id),v=an(`tierAutobuyer`,e.id);return(0,L.jsxs)(bt,{$accent:x.tierAccents[t%x.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,L.jsx)(vt,{tier:e}),(0,L.jsx)(J,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:f,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Vt,{current:E,milestone:oe(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>y.setTierTickspeedAutobuyerEnabled(e.id,!f),owned:d,ownedAction:g?rn(g):nn({maxed:m,cost:h,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${p+1} for ${F(h)} Purge Points — interval ×0.9`,onClick:()=>y.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:d&&!m?Jt(o(_,e.id)*1e3):null,title:d&&m?`${e.name} tickspeed autobuyer: every ${qt(o(_,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,L.jsx)(J,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,L.jsx)(Vt,{current:E,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>y.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:v?rn(v):nn({maxed:s,cost:u,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${F(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${F(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>y.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?l>1?`×${l}`:Jt(Le(_,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${qt(Le(_,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),It&&(0,L.jsxs)(B,{"aria-label":`power automation category`,children:[(0,L.jsx)(V,{children:`Power Automation`}),(0,L.jsxs)(_t,{children:[It&&(0,L.jsx)(J,{ariaLabel:`auto-charge row`,enabled:Lt,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>y.setComputeAutoChargeEnabled(!Lt),owned:!0,statusTitle:Lt?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,L.jsx)(J,{ariaLabel:`auto boost row`,enabled:Rt,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>y.setComputeAutoBoostEnabled(!Rt),owned:!0,statusTitle:Rt?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,L.jsxs)(yt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,L.jsx)(kt,{children:(0,L.jsx)(jt,{children:`Preset for spent Sprint rewards`})}),(0,L.jsx)(lt,{onChange:y.setComputeAutoBoostType,value:_.intro.computeAutoBoostType??`standard`})]})]})]}),_.computeFlops?.pageUnlocked&&(0,L.jsxs)(B,{"aria-label":`compute autobuyers category`,children:[(0,L.jsx)(V,{children:`Compute Autobuyers`}),(0,L.jsx)(Ct,{"aria-label":`compute autobuyer tiles`,role:`group`,children:m.map(e=>{let t=(_.computeFlopsAutobuyers?.[e.id]??null)!==null,n=_.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=Je(e.id);return(0,L.jsxs)(wt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,L.jsx)(Tt,{$dimmed:!t,children:(0,L.jsx)(vt,{tier:e})}),t?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(M,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,L.jsx)(Dt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>y.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,L.jsx)(Ot,{children:(0,L.jsx)(Vt,{current:ce,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),ln=()=>(0,L.jsxs)(gt,{"aria-label":`prestige firmware page`,children:[X&&(0,L.jsxs)(B,{"aria-label":`purge points category`,children:[(0,L.jsx)(V,{children:`Purge Points`}),[[_.prestigeSpeedBonusUnlocked?null:1,(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:_.prestigeSpeedBonusUnlocked?`Production ×${Yt(Xe)}`:`Production ×1 → ×${Yt(Xe)}`,children:_.prestigeSpeedBonusUnlocked?(0,L.jsx)(K,{icon:`🚀`,name:`Speed bonus`}):(0,L.jsx)(q,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!I,icon:`🔓`,label:`${F(1)} PP`,onClick:y.buyPrestigeSpeedBonus,points:T,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[R,(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${ct}: ${pe.map(e=>F(e)).join(` / `)} PP, up to ${Xt(86400)}.`,icon:`😴`,name:`Sleep mode`,value:R===null?`Time away: up to ${at}`:`Time away: up to ${at} → ${st}`,children:R===null?(0,L.jsx)(K,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,L.jsx)(q,{ariaLabel:`Buy Sleep mode level ${it+1} for ${F(R)} Purge Points — +${ct} of time away`,color:`#a78bfa`,cost:R,disabled:T<R,icon:`⏫`,label:`${F(R)} PP`,onClick:y.buySleepModeCapUpgrade,points:T,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[P,(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:Zt(N),children:(0,L.jsx)(q,{ariaLabel:`Buy Compression level ${N+1} for ${F(P)} Purge Points — ${N<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:P,disabled:!We,icon:`⏫`,label:`${F(P)} PP`,onClick:y.buyPrestigeDoublePp,points:T,progressLabel:`Compression upgrade PP progress`})},`compression`)],[H,(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:dt?`${dt} completed at start`:`Skip the first Scale Up`,children:H===null?(0,L.jsx)(K,{icon:`⏩`,name:`Scale Up Head Start`}):(0,L.jsx)(q,{ariaLabel:`Buy Scale Up Head Start level ${dt+1} for ${F(H)} Purge Points`,color:x.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:H,disabled:!tt(_),icon:`⏩`,label:`${F(H)} PP`,onClick:y.buyScaleUpHeadStart,points:T,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[W,(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${Nt(Math.max(1,U))}% · ${Pt}`,children:W===null?(0,L.jsx)(K,{icon:`📈`,name:`Purge Dividend`}):(0,L.jsx)(q,{ariaLabel:`Buy Purge Dividend ${Nt(At)}% for ${F(W)} Purge Points`,color:`#22c55e`,cost:W,disabled:!se(_),icon:`🔓`,label:`${F(W)} PP`,onClick:y.buyPurgeDividend,points:T,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[_.cacheWarmUnlocked?null:20,(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${z.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:_.cacheWarmUnlocked?`Runs start with ${z.symbol} level 1 done`:`Start runs with ${z.symbol} level 1 done`,children:_.cacheWarmUnlocked?(0,L.jsx)(K,{icon:`🔥`,name:`Cache Warm`}):(0,L.jsx)(q,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!ut,icon:`🔓`,label:`${F(20)} PP`,onClick:y.buyCacheWarm,points:T,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[_.playtimeBonusUnlocked?null:100,(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:_.playtimeBonusUnlocked?`Production ×${Yt(Ft)}`:`+1% production per hour played`,children:_.playtimeBonusUnlocked?(0,L.jsx)(K,{icon:`⏱`,name:`Playtime bonus`}):(0,L.jsx)(q,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!Qe,icon:`🔓`,label:`${F(100)} PP`,onClick:y.buyPlaytimeBonus,points:T,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(_.autoPurge!=null||t(_))&&(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:t(_)?null:`Keep producing past 1 Googol Bytes`,children:t(_)?(0,L.jsx)(K,{icon:`♾`,name:`Overflow mode`}):(0,L.jsx)(zt,{$color:x.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,L.jsxs)(B,{"aria-label":`purchasing category`,children:[(0,L.jsx)(V,{children:`Purchasing`}),(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,L.jsx)(ot,{game:e})}),($t||X)&&(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:Be(_)?null:`Locked: earn the Click fast, buy max achievement`,children:Be(_)?(0,L.jsx)(rt,{game:e}):null})]}),me(_)&&fe(_)&&(0,L.jsxs)(B,{"aria-label":`sprint rewards category`,children:[(0,L.jsx)(V,{children:`Sprints`}),(0,L.jsx)(Y,{onOpen:y?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,L.jsx)(ft,{onChange:y.setTrialRewardChoice,value:ae(_)})})]})]}),un=Q!==`automation`,dn=e=>({automation:cn,prestige:ln})[e]?.(),fn=g?r(_):null,pn=(e,t=!1)=>{let n=Z.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Ie(Z,e,t);return n&&{...n,title:n.label}},i=Z.findIndex(t=>t.id===e),a={currentAttention:fn[e],previousAttention:C(fn,Z.slice(0,i).map(e=>e.id)),nextAttention:C(fn,Z.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:$.navigateAdjacent,focusSource:!t&&$.keyboardLanding?.id===e?$.keyboardLanding.source:null,clearFocus:$.clearKeyboardLanding};return(0,L.jsx)(l.Provider,{value:a,children:(0,L.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,L.jsx)(p,{title:n.label,icon:n.icon,children:X&&(0,L.jsxs)(ne,{"aria-label":`purge points display`,children:[`✦ `,F(T),` PP`]})}),dn(e),t&&(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,L.jsx)(Ye,{enabled:c&&un,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,L.jsxs)(mt,{ref:$.ref,"data-swipe-views":$.enabled?!0:void 0,children:[g?(0,L.jsx)(ve,{swipe:$,renderPreview:e=>pn(e,!0),children:pn(Q)}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(p,{title:`Firmware Upgrades`,children:X&&(0,L.jsxs)(ne,{"aria-label":`purge points display`,children:[`✦ `,F(T),` PP`]})}),(0,L.jsx)(Ne,{label:`firmware view`,onChange:O,tabs:Z.map(e=>({...e,adornment:tn[e.id]&&(0,L.jsx)(ht,{"aria-label":tn[e.id]})})),value:Q}),(0,L.jsx)(ve,{swipe:$,renderPreview:e=>(0,L.jsxs)(L.Fragment,{children:[dn(e),(0,L.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:dn(Q)})]}),(0,L.jsx)(De,{swipe:$,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,L.jsx)(nt,{def:k?Ze.find(e=>e.id===k):null,onCancel:()=>A(null),onConfirm:()=>{y.enterChallenge(k),A(null)},state:_})]})})};export{Kt as KernelUpgrades,Ht as PERKS_TABS,Z as default};