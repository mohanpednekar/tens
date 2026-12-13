import{t as e}from"./Switch-DJCSYYuW.js";import{$ as t,$r as n,$t as r,A as i,An as a,At as o,Cn as s,D as c,Dn as l,E as u,Et as d,Ft as f,Gn as p,In as ee,Ir as m,It as h,Jn as g,Jr as _,Kn as te,Ln as v,Lt as ne,M as re,Mt as y,N as ie,Nn as ae,Nr as oe,O as se,On as ce,Ot as b,P as le,Pn as ue,Qn as de,Qr as x,Rn as fe,Rt as pe,S,Tr as me,Ut as he,Wn as ge,Yn as _e,Yr as ve,Zn as ye,_ as be,_n as xe,_r as Se,a as Ce,ai as C,an as we,bn as Te,br as w,cn as Ee,cr as De,en as Oe,er as ke,g as Ae,gn as je,h as Me,hn as Ne,i as Pe,in as Fe,ir as T,j as Ie,jn as Le,jt as E,k as Re,kn as D,ln as ze,m as Be,nn as Ve,oi as He,on as Ue,qn as We,qr as Ge,rn as Ke,rr as qe,sn as Je,sr as Ye,ti as Xe,tn as Ze,tr as Qe,vn as $e,vr as et,wr as tt,x as nt,xn as rt,xr as it,y as at,yr as ot,zn as st,zt as ct}from"./index-DL0Mat2k.js";import{t as lt}from"./FactoryTab-DfK7lfOP.js";var O=f(),ut=({game:t})=>{if(!p(t.state))return null;let n=!!t.buyMaxMode;return(0,O.jsx)(e,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>t.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},dt=n.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,k=n(b)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&x`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,A=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ft=({game:e})=>(0,O.jsx)(dt,{role:`group`,"aria-label":`buy mode`,children:A.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,O.jsx)(k,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),j=n.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,M=n(b)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&x`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,pt=({value:e,onChange:t})=>(0,O.jsx)(j,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(w).map(n=>{let r=d[n],i=e===n;return(0,O.jsx)(M,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),N=n.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,P=n(b)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&x`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,mt=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],ht=({value:e,onChange:t})=>(0,O.jsx)(N,{role:`group`,"aria-label":`sprint reward choice`,children:mt.map(n=>{let r=e===n.id;return(0,O.jsx)(P,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),gt=He(C(),1),_t=n.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,vt=n.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,yt=n.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,F=n(at)`
  gap: 0.4rem;
`,I=n.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,bt=n.div`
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
`,xt=n.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$narrow?`4.75rem`:`18.5rem`}, 1fr));
`,St=({tier:e})=>(0,O.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,O.jsx)(y,{children:e.name}),(0,O.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Ct=n.div`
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
`,wt=n.div`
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
`,Tt=n.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Et=n.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Dt=n.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,Ot=n.div`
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
`,kt=n.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,At=n.span`
  display: flex;
  gap: 4px;
`,jt=n.button`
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
`,Mt=n.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Nt=n.div`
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
`,Pt=n.span`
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
`,Ft=n.span`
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
`,L=n.div`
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
`,It=n.span`
  font-weight: 600;
  min-width: 0;
`,R=n.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Lt=n.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Rt=n.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,zt=n.button`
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
`,Bt=n.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,z=n.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,B=n.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,V=n(b)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Vt=n.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Ht=(e,t)=>Math.min(100,Math.round(e/t*100)),H=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Xe();return(0,O.jsxs)(z,{children:[(0,O.jsx)(Vt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,O.jsxs)(O.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,O.jsx)(y,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},U=({name:e,icon:t,title:n})=>{let r=Xe();return(0,O.jsxs)(Vt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},W=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:s,icon:c,label:l,progressLabel:u})=>(0,O.jsxs)(V,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:s,type:`button`,$progress:Ht(r,n),$progressColor:t,children:[(0,O.jsx)(o,{children:c}),(0,O.jsx)(E,{children:l}),(0,O.jsx)(y,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),G=({ariaLabel:t,narrow:n=!1,bare:r=!1,inlineAction:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:ee,lockedBadge:m,lockedAction:h,ownedBadge:g,ownedAction:_})=>{let te=`${o} ${l?`active`:`paused`}`,v=c?_:h;return(0,O.jsxs)(Ct,{$bare:r,$narrow:n,"aria-label":t,title:p,children:[(0,O.jsxs)(Nt,{$narrow:n,$wrap:i,children:[(0,O.jsxs)(It,{children:[c&&u&&!a&&(0,O.jsx)(y,{role:`img`,"aria-label":te,children:l?`active `:`paused `}),a&&(c&&u?(0,O.jsx)(Lt,{$dimmed:!l,role:`img`,"aria-label":te,title:f,children:a}):(0,O.jsx)(R,{children:a})),s]}),c&&ee&&(0,O.jsx)(Pt,{$wide:!n,children:ee}),i&&(v||!n&&c&&u)&&(0,O.jsx)(Ft,{$narrow:n,children:v}),c&&u&&(0,O.jsx)(e,{$on:l,"aria-label":d,"aria-pressed":l,onClick:u,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!u&&g,!c&&m]}),!i&&v&&(0,O.jsx)(L,{$narrow:n,children:v})]})},Ut=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Wt=n.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Gt=n.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Kt=n(b)`
  min-width: 32px;
  min-height: 32px;
  padding: 0;
`,qt={id:`kernels`,icon:`⏻`,label:`Kernels`,ariaLabel:`open kernels`,title:`Kernels — spend Kernels earned by Rebooting`},Jt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Yt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,Xt=e=>String(Number(e.toFixed(2))),Zt=e=>`${Number((e/3600).toFixed(1))}h`,Qt=e=>{let t=a(e+1);if(t>1)return`${T(a(e))} → ${T(t)} PP per extra digit`;let[n,r]=[D(e),D(e+1)];return`1 PP per ${T(n)} → ${T(r)} extra digit${r===1?``:`s`}`},K=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=S(e??n,{title:n});return(0,O.jsxs)(bt,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,O.jsxs)(Rt,{children:[(0,O.jsx)(It,{children:(0,O.jsxs)(zt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,O.jsx)(R,{children:t}),n]})}),r&&(0,O.jsx)(B,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,O.jsxs)($t,{"aria-label":`${n} description`,children:[r&&(0,O.jsx)(q,{children:r}),(0,O.jsx)(en,{children:i})]}):(0,O.jsx)(Bt,{"aria-label":`${n} description`,children:i}))]})},$t=n.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,q=n.p`
  font-weight: 600;
  margin: 0;
`,en=n.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,tn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],nn=({game:n,ref:a,tabletSinglePage:o=!1,fullScreens:d=!1})=>{let{state:f,actions:x}=n,S=Xe(),{purge:C}=f,w=C.points??0,E=C.count??0,D=f.era?.count??0,He=E===0,at=de(f),[dt,k]=(0,gt.useState)(`automation`),[A,j]=(0,gt.useState)(null),M=ke(f),N=f.prestigeDoublePpLevel??0,P=ce(N),mt=!He&&w>=P,bt=!f.prestigeSpeedBonusUnlocked&&w>=1,Pt=Le(E,!0),Ft=!f.playtimeBonusUnlocked&&w>=100,L=ae(f),R=ue(L),Lt=Zt(s(f)),Rt=Zt(s({...f,sleepModeCapLevel:L+1})),zt=Zt(Ge),Bt=!f.cacheWarmUnlocked&&w>=20,z=ze(f),B=C.dividend?.level??0,V=Ye(C.dividend),Ht=V===null?B:B+1,{amount:$t,interval:q}=De(C.dividend,Math.max(1,B)),en=e=>Math.round(e*100/10),nn=M?`Paused in Challenge`:q>0?`+${T($t)} PP every ${q<60?`${T(q)}s`:he(q)}`:`Complete a timed Purge`,rn=l({...f,playtimeBonusUnlocked:!0}),an=me.some(e=>!!f.intro?.[e.autoFlagField]),on=f.computeAutoChargeEnabled??!0,sn=f.intro?.computeAutoBoostEnabled??!0,J=f.eons?.balance??0,cn=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},ln=cn(tn,e=>e.owned(f)),un=cn(ve,e=>(f.autobuyers?.[e.id]??null)!==null||!!f.tierTickspeedAutobuyer?.[e.id]),dn=D>=1||J>0,Y=E>=1||D>=1,fn=p(f),X=[...Ut.filter(e=>e.id===`automation`?Y||an:Y||fn),...dn?[qt]:[]],Z=X.some(e=>e.id===dt)?dt:X[0]?.id,Q=Me(X,Z,k,{inner:!0,dark:S.mode===`dark`}),pn=re(f);(0,gt.useImperativeHandle)(a,()=>({cycleTab(){X.length<2||k(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let mn={kernels:dn&&pn&&`kernel upgrade available`,automation:Ie(f)&&`automation perk available`,prestige:ie(f)&&`prestige perk available`},hn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,O.jsx)(W,{ariaLabel:n,color:`#34d399`,cost:t,disabled:at||w<t,icon:`⏫`,label:r??`${T(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),gn=e=>te(f,e.id)?(0,O.jsxs)(b,{"aria-label":`Start challenge ${Pe(e)} to unlock ${e.target} speed upgrades${M?` (disabled: another challenge is active)`:``}`,disabled:!!M,onClick:()=>j(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,O.jsxs)(b,{"aria-label":`Challenge ${e.id} ${Ce(e).toLowerCase()}`,disabled:!0,title:Ce(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),_n=(e,t)=>{let n=Qe(e,t);return n&&!qe(f,n.id)?n:null},vn=ve.every(e=>{let t=f.autobuyerIntervalLevels?.[e.id]??0,n=f.tierTickspeedIntervalLevels?.[e.id]??0;return(f.autobuyers[e.id]??null)!==null&&!!f.tierTickspeedAutobuyer?.[e.id]&&t>=Fe(e.id)&&n>=v()&&!_n(`tierTickspeed`,e.id)&&!_n(`tierAutobuyer`,e.id)}),yn=()=>{let e=r(f),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:et,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:Se,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,O.jsx)(O.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,O.jsxs)(Wt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,O.jsx)(Kt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>x.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,O.jsx)(Gt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,O.jsx)(Kt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>x.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},bn=()=>(0,O.jsxs)(yt,{"aria-label":`automation firmware page`,children:[Y&&(0,O.jsxs)(F,{"aria-label":`global automation category`,children:[(0,O.jsx)(I,{children:`Global Automation`}),(0,O.jsx)(xt,{children:ln.map(e=>{let t=e.owned(f),n=e.enabled(f),r=ge(f,e.key),i=f.automationIntervalLevels?.[e.key]??0,a=i>=Ue(e.key),o=Ee(e.key,i),s=Qe(`global`,e.key),c=s&&!qe(f,s.id)?s:null;return(0,O.jsx)(G,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,O.jsx)(H,{current:E,milestone:Te(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>x[e.setEnabled](!n),owned:t,ownedAction:r?c?gn(c):hn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${T(o)} Purge Points — interval ×0.9`,onClick:()=>x.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?Yt(Je(f,e.key)*1e3):null,title:r&&a?`${e.name}: every ${Jt(Je(f,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),f.autoPurge!=null&&yn()]}),Y&&(0,O.jsxs)(F,{"aria-label":`tier autobuyers category`,children:[(0,O.jsx)(I,{children:`Tier Autobuyers`}),vn?(0,O.jsx)(Dt,{"aria-label":`tier autobuyer tiles`,role:`group`,children:ve.map((e,t)=>{let n=f.autobuyersEnabled?.[e.id]??!0,r=f.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,O.jsxs)(Ot,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,O.jsx)(kt,{$color:S.tierAccents[t%S.tierAccents.length],children:(0,O.jsx)(St,{tier:e})}),(0,O.jsxs)(At,{children:[(0,O.jsx)(y,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,O.jsx)(jt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,O.jsx)(y,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,O.jsx)(jt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>x.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,O.jsxs)(Tt,{children:[(0,O.jsxs)(Et,{"aria-hidden":`true`,children:[(0,O.jsx)(`span`,{children:`Tier`}),(0,O.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,O.jsx)(`span`,{children:`🤖 Buy`})]}),un.map((e,t)=>{let n=(f.autobuyers[e.id]??null)!==null,r=f.autobuyersEnabled?.[e.id]??!0,i=we(e.id),a=f.autobuyerIntervalLevels?.[e.id]??0,o=a>=Fe(e.id),s=a>=Ze(e.id),c=n?Oe(f,e.id):1,l=Ke(a,e.id),u=f.tierTickspeedAutobuyer?.[e.id]??!1,d=f.tierTickspeedAutobuyerEnabled?.[e.id]??!0,p=f.tierTickspeedIntervalLevels?.[e.id]??0,m=p>=v(),h=st(p,e.id),g=_n(`tierTickspeed`,e.id),_=_n(`tierAutobuyer`,e.id);return(0,O.jsxs)(wt,{$accent:S.tierAccents[t%S.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,O.jsx)(St,{tier:e}),(0,O.jsx)(G,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:d,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,O.jsx)(H,{current:E,milestone:ee(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!d),owned:u,ownedAction:g?gn(g):hn({maxed:m,cost:h,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${p+1} for ${T(h)} Purge Points — interval ×0.9`,onClick:()=>x.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:u&&!m?Yt(fe(f,e.id)*1e3):null,title:u&&m?`${e.name} tickspeed autobuyer: every ${Jt(fe(f,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,O.jsx)(G,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,O.jsx)(H,{current:E,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>x.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:_?gn(_):hn({maxed:o,cost:l,ariaLabel:s?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${T(l)} Purge Points — doubles levels bought per attempt to up to ${c*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${T(l)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>x.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:s?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?c>1?`×${c}`:Yt(Ve(f,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${Jt(Ve(f,e.id)*1e3)} · ${c}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),an&&(0,O.jsxs)(F,{"aria-label":`power automation category`,children:[(0,O.jsx)(I,{children:`Power Automation`}),(0,O.jsxs)(xt,{children:[an&&(0,O.jsx)(G,{ariaLabel:`auto-charge row`,enabled:on,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>x.setComputeAutoChargeEnabled(!on),owned:!0,statusTitle:on?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,O.jsx)(G,{ariaLabel:`auto boost row`,enabled:sn,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>x.setComputeAutoBoostEnabled(!sn),owned:!0,statusTitle:sn?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,O.jsxs)(Ct,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,O.jsx)(Nt,{children:(0,O.jsx)(It,{children:`Preset for spent Sprint rewards`})}),(0,O.jsx)(pt,{onChange:x.setComputeAutoBoostType,value:f.intro.computeAutoBoostType??`standard`})]})]})]}),f.computeFlops?.pageUnlocked&&(0,O.jsxs)(F,{"aria-label":`compute autobuyers category`,children:[(0,O.jsx)(I,{children:`Compute Autobuyers`}),(0,O.jsx)(Dt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:tt.map(e=>{let t=(f.computeFlopsAutobuyers?.[e.id]??null)!==null,n=f.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=$e(e.id);return(0,O.jsxs)(Ot,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,O.jsx)(kt,{$dimmed:!t,children:(0,O.jsx)(St,{tier:e})}),t?(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(y,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,O.jsx)(jt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>x.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,O.jsx)(Mt,{children:(0,O.jsx)(H,{current:D,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),xn=()=>(0,O.jsxs)(yt,{"aria-label":`prestige firmware page`,children:[Y&&(0,O.jsxs)(F,{"aria-label":`purge points category`,children:[(0,O.jsx)(I,{children:`Purge Points`}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Multiplies all production, growing with your Purge count: ×1.1 after the 1st Purge, ×2 at 10, ×3 at 100, ×4 at 1,000… (×(1 + log₁₀ Purges)). One-time purchase, permanent.`,icon:`🚀`,name:`Speed bonus`,value:f.prestigeSpeedBonusUnlocked?`Production ×${Xt(Pt)}`:`Production ×1 → ×${Xt(Pt)}`,children:f.prestigeSpeedBonusUnlocked?(0,O.jsx)(U,{icon:`🚀`,name:`Speed bonus`}):(0,O.jsx)(W,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!bt,icon:`🔓`,label:`${T(1)} PP`,onClick:x.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${zt}: ${_.map(e=>T(e)).join(` / `)} PP, up to ${Zt(86400)}.`,icon:`😴`,name:`Sleep mode`,value:R===null?`Time away: up to ${Lt}`:`Time away: up to ${Lt} → ${Rt}`,children:R===null?(0,O.jsx)(U,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,O.jsx)(W,{ariaLabel:`Buy Sleep mode level ${L+1} for ${T(R)} Purge Points — +${zt} of time away`,color:`#a78bfa`,cost:R,disabled:w<R,icon:`⏫`,label:`${T(R)} PP`,onClick:x.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:Qt(N),children:(0,O.jsx)(W,{ariaLabel:`Buy Compression level ${N+1} for ${T(P)} Purge Points — ${N<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:P,disabled:!mt,icon:`⏫`,label:`${T(P)} PP`,onClick:x.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${en(Math.max(1,B))}% · ${nn}`,children:V===null?(0,O.jsx)(U,{icon:`📈`,name:`Purge Dividend`}):(0,O.jsx)(W,{ariaLabel:`Buy Purge Dividend ${en(Ht)}% for ${T(V)} Purge Points`,color:`#22c55e`,cost:V,disabled:!ct(f),icon:`🔓`,label:`${T(V)} PP`,onClick:x.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${z.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:f.cacheWarmUnlocked?`Runs start with ${z.symbol} level 1 done`:`Start runs with ${z.symbol} level 1 done`,children:f.cacheWarmUnlocked?(0,O.jsx)(U,{icon:`🔥`,name:`Cache Warm`}):(0,O.jsx)(W,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!Bt,icon:`🔓`,label:`${T(20)} PP`,onClick:x.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:f.playtimeBonusUnlocked?`Production ×${Xt(rn)}`:`+1% production per hour played`,children:f.playtimeBonusUnlocked?(0,O.jsx)(U,{icon:`⏱`,name:`Playtime bonus`}):(0,O.jsx)(W,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!Ft,icon:`🔓`,label:`${T(100)} PP`,onClick:x.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})}),(f.autoPurge!=null||ye(f))&&(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:ye(f)?null:`Keep producing past 1 Googol Bytes`,children:ye(f)?(0,O.jsx)(U,{icon:`♾`,name:`Overflow mode`}):(0,O.jsx)(Vt,{$color:S.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,O.jsxs)(F,{"aria-label":`purchasing category`,children:[(0,O.jsx)(I,{children:`Purchasing`}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,O.jsx)(ft,{game:n})}),(fn||Y)&&(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:p(f)?null:`Locked: earn the Click fast, buy max achievement`,children:p(f)?(0,O.jsx)(ut,{game:n}):null})]}),We(f)&&g(f)&&(0,O.jsxs)(F,{"aria-label":`sprint rewards category`,children:[(0,O.jsx)(I,{children:`Sprints`}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,O.jsx)(ht,{onChange:x.setTrialRewardChoice,value:t(f)})})]})]}),Sn=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:i})=>(0,O.jsx)(W,{ariaLabel:e,color:`#a78bfa`,cost:t,disabled:n,icon:`🏷️`,label:`${T(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:J,progressLabel:i}),$=e=>`${T(e*100)}%/s`,Cn=()=>{let t=f.hyperscalerCount??0,n=je(f,`hyperscalerEfficiency`),r=_e(f,`hyperscalerEfficiency`),i=it,a=e=>i+e*m,o=Ne(`hyperscalerEfficiency`,n),s=je(f,`eonAmplifier`),c=_e(f,`eonAmplifier`),l=Ne(`eonAmplifier`,s),u=!!f.eonsUpgrades?.autoHyperscalerUnlocked,d=f.eonsUpgrades?.autoHyperscalerEnabled??!0,p=rt(t);return(0,O.jsx)(yt,{children:(0,O.jsxs)(F,{"aria-label":`kernels category`,children:[(0,O.jsx)(I,{children:`Kernels`}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${$(a(n))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${t} owned · +${$(a(n))} each`,children:Sn({ariaLabel:`Buy hyperscaler for ${T(p)} Kernels`,cost:p,disabled:!pe(f),onClick:x.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${$(m)} per second to every hyperscaler. Level ${n} of ${oe.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:r?`Level ${n} (max)`:`+${$(a(n))} → +${$(a(n+1))} each`,children:r?(0,O.jsx)(U,{icon:`⚙`,name:`Hyperscaler efficiency`}):Sn({ariaLabel:`Buy hyperscaler efficiency for ${T(o)} Kernels`,cost:o,disabled:!ne(f,`hyperscalerEfficiency`),onClick:()=>x.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${s} of ${oe.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:c?`${T(xe(f))} Kernels per Reboot (max)`:`${T(xe(f))} → ${T(xe({...f,eonsUpgrades:{...f.eonsUpgrades,eonAmplifierLevel:s+1}}))} Kernels per Reboot`,children:c?(0,O.jsx)(U,{icon:`🔆`,name:`Kernel amplifier`}):Sn({ariaLabel:`Buy kernel amplifier for ${T(l)} Kernels`,cost:l,disabled:!ne(f,`eonAmplifier`),onClick:()=>x.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,O.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:u?null:`Buys hyperscalers for you`,children:u?(0,O.jsx)(e,{$on:d,"aria-label":`Auto Hyperscaler`,"aria-pressed":d,onClick:()=>x.setAutoHyperscalerEnabled(!d),title:`${d?`Pause`:`Resume`} Auto Hyperscaler`}):Sn({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!h(f),onClick:x.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})})},wn=Z!==`automation`,Tn=e=>({automation:bn,prestige:xn,kernels:Cn})[e]?.(),En=d?i(f):null,Dn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Be(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:En[e],previousAttention:le(En,X.slice(0,i).map(e=>e.id)),nextAttention:le(En,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,O.jsx)(c.Provider,{value:a,children:(0,O.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,O.jsx)(u,{title:n.label,icon:n.icon,children:e===`kernels`?(0,O.jsxs)(se,{"aria-label":`kernels display`,children:[`⏻ `,T(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,O.jsxs)(se,{"aria-label":`purge points display`,children:[`✦ `,T(w),` PP`]})}),Tn(e),t&&(0,O.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,O.jsx)(nt,{enabled:o&&wn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,O.jsxs)(_t,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[d?(0,O.jsx)(be,{swipe:Q,renderPreview:e=>Dn(e,!0),children:Dn(Z)}):(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(u,{title:`Firmware Upgrades`,children:Z===`kernels`&&dn?(0,O.jsxs)(se,{"aria-label":`kernels display`,children:[`⏻ `,T(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,O.jsxs)(se,{"aria-label":`purge points display`,children:[`✦ `,T(w),` PP`]})}),(0,O.jsx)(Re,{label:`firmware view`,onChange:k,tabs:X.map(e=>({...e,adornment:mn[e.id]&&(0,O.jsx)(vt,{"aria-label":mn[e.id]})})),value:Z}),(0,O.jsx)(be,{swipe:Q,renderPreview:e=>(0,O.jsxs)(O.Fragment,{children:[Tn(e),(0,O.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:Tn(Z)})]}),(0,O.jsx)(Ae,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,O.jsx)(lt,{def:A?ot.find(e=>e.id===A):null,onCancel:()=>j(null),onConfirm:()=>{x.enterChallenge(A),j(null)},state:f})]})})};export{qt as KERNELS_TAB,Ut as PERKS_TABS,nn as default};