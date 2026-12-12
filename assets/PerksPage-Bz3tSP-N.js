import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./Switch-tR7YUFCW.js";import{$a as n,$s as r,Ai as i,As as a,Bn as o,Ca as s,Cc as c,Fn as l,Gn as u,Hc as d,Hi as f,In as p,Is as m,It as h,Jr as g,Kr as _,Ks as ee,Ln as te,Ls as v,Lt as ne,M as re,Mi as ie,Mn as ae,Ni as oe,Nn as se,Os as ce,Pi as le,Pn as ue,Pt as de,Q as y,Qc as fe,Rn as pe,Rt as me,Ta as he,Uc as ge,Ui as _e,Vc as ve,Vn as ye,Wa as be,Xc as b,Xr as xe,Xs as Se,Yc as x,Zs as S,a as C,ba as Ce,ea as we,ei as Te,et as w,g as Ee,h as De,ha as Oe,hi as ke,i as Ae,js as T,l as je,li as Me,m as Ne,mc as Pe,n as Fe,na as Ie,nc as Le,no as Re,nt as E,o as ze,p as Be,qr as Ve,qs as He,ra as Ue,rc as We,ri as Ge,st as D,ta as Ke,tt as O,vn as qe,ws as Je,ya as k,zn as Ye}from"./PageHeader-CNKgabRt.js";import{B as A,_ as Xe,a as Ze,g as Qe,h as $e,i as et,m as tt}from"./index-CY_nytJv.js";import{a as nt,n as rt}from"./SidePanel-DOnF76nz.js";import{t as it}from"./StatCard-BsUHJF_l.js";import{t as at}from"./FactoryTab-Cy1GWcDP.js";import{t as ot}from"./react-DlmbjZJV.js";var j=D(),st=({game:e})=>{if(!k(e.state))return null;let n=!!e.buyMaxMode;return(0,j.jsx)(t,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>e.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},ct=b.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,M=b(y)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&x`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,N=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],lt=({game:e})=>(0,j.jsx)(ct,{role:`group`,"aria-label":`buy mode`,children:N.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,j.jsx)(M,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),P=b.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,F=b(y)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&x`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ut=({value:e,onChange:t})=>(0,j.jsx)(P,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(S).map(n=>{let r=A[n],i=e===n;return(0,j.jsx)(F,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),I=b.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,L=b(y)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&x`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,dt=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],ft=({value:e,onChange:t})=>(0,j.jsx)(I,{role:`group`,"aria-label":`sprint reward choice`,children:dt.map(n=>{let r=e===n.id;return(0,j.jsx)(L,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),pt=e(ot(),1),mt=b.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,ht=b.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,gt=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,R=b(it)`
  gap: 0.4rem;
`,z=b.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,_t=b.div`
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
`,vt=b.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$narrow?`4.75rem`:`18.5rem`}, 1fr));
`,yt=({tier:e})=>(0,j.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,j.jsx)(E,{children:e.name}),(0,j.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),bt=b.div`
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
`,xt=b.div`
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
`,St=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Ct=b.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,wt=b.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,Tt=b.div`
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
`,Et=b.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Dt=b.span`
  display: flex;
  gap: 4px;
`,Ot=b.button`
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
`,kt=b.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,At=b.div`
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
`,jt=b.span`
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
`,Mt=b.span`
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
`,Nt=b.div`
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
`,Pt=b.span`
  font-weight: 600;
  min-width: 0;
`,B=b.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Ft=b.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,It=b.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Lt=b.button`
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
`,Rt=b.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,zt=b.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,V=b.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,H=b(y)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Bt=b.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Vt=(e,t)=>Math.min(100,Math.round(e/t*100)),Ht=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=fe();return(0,j.jsxs)(zt,{children:[(0,j.jsx)(Bt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,j.jsxs)(j.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,j.jsx)(E,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},U=({name:e,icon:t,title:n})=>{let r=fe();return(0,j.jsxs)(Bt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},W=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:s,label:c,progressLabel:l})=>(0,j.jsxs)(H,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Vt(r,n),$progressColor:t,children:[(0,j.jsx)(w,{children:s}),(0,j.jsx)(O,{children:c}),(0,j.jsx)(E,{role:`progressbar`,"aria-label":l,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),G=({ariaLabel:e,narrow:n=!1,bare:r=!1,inlineAction:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:h,lockedAction:g,ownedBadge:_,ownedAction:ee})=>{let te=`${o} ${l?`active`:`paused`}`,v=c?ee:g;return(0,j.jsxs)(bt,{$bare:r,$narrow:n,"aria-label":e,title:p,children:[(0,j.jsxs)(At,{$narrow:n,$wrap:i,children:[(0,j.jsxs)(Pt,{children:[c&&u&&!a&&(0,j.jsx)(E,{role:`img`,"aria-label":te,children:l?`active `:`paused `}),a&&(c&&u?(0,j.jsx)(Ft,{$dimmed:!l,role:`img`,"aria-label":te,title:f,children:a}):(0,j.jsx)(B,{children:a})),s]}),c&&m&&(0,j.jsx)(jt,{$wide:!n,children:m}),i&&(v||!n&&c&&u)&&(0,j.jsx)(Mt,{$narrow:n,children:v}),c&&u&&(0,j.jsx)(t,{$on:l,"aria-label":d,"aria-pressed":l,onClick:u,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!u&&_,!c&&h]}),!i&&v&&(0,j.jsx)(Nt,{$narrow:n,children:v})]})},Ut=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Wt=b.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Gt=b.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Kt=b(y)`
  min-width: 32px;
  min-height: 32px;
  padding: 0;
`,qt={id:`kernels`,icon:`⏻`,label:`Kernels`,ariaLabel:`open kernels`,title:`Kernels — spend Kernels earned by Rebooting`},Jt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Yt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,Xt=e=>String(Number(e.toFixed(2))),Zt=e=>`${Number((e/3600).toFixed(1))}h`,Qt=e=>{let t=oe(e+1);if(t>1)return`${T(oe(e))} → ${T(t)} PP per extra digit`;let[n,r]=[ie(e),ie(e+1)];return`1 PP per ${T(n)} → ${T(r)} extra digit${r===1?``:`s`}`},K=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=nt(e??n,{title:n});return(0,j.jsxs)(_t,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,j.jsxs)(It,{children:[(0,j.jsx)(Pt,{children:(0,j.jsxs)(Lt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,j.jsx)(B,{children:t}),n]})}),r&&(0,j.jsx)(V,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,j.jsxs)($t,{"aria-label":`${n} description`,children:[r&&(0,j.jsx)(q,{children:r}),(0,j.jsx)(en,{children:i})]}):(0,j.jsx)(Rt,{"aria-label":`${n} description`,children:i}))]})},$t=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,q=b.p`
  font-weight: 600;
  margin: 0;
`,en=b.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,tn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],nn=({game:e,ref:ie,tabletSinglePage:oe=!1,fullScreens:b=!1})=>{let{state:x,actions:S}=e,w=fe(),{purge:D}=x,O=D.points??0,A=D.count??0,nt=x.era?.count??0,it=A===0,ot=Re(x),[ct,M]=(0,pt.useState)(`automation`),[N,P]=(0,pt.useState)(null),F=Je(x),I=x.prestigeDoublePpLevel??0,L=i(I),dt=!it&&O>=L,_t=!x.prestigeSpeedBonusUnlocked&&O>=1,jt=le(A,!0),Mt=!x.playtimeBonusUnlocked&&O>=100,Nt=f(x),B=_e(Nt),Ft=Zt(Me(x)),It=Zt(Me({...x,sleepModeCapLevel:Nt+1})),Lt=Zt(ve),Rt=!x.cacheWarmUnlocked&&O>=20,zt=u(x),V=D.dividend?.level??0,H=m(D.dividend),Vt=H===null?V:V+1,{amount:$t,interval:q}=v(D.dividend,Math.max(1,V)),en=e=>Math.round(e*100/10),nn=F?`Paused in Challenge`:q>0?`+${T($t)} PP every ${q<60?`${T(q)}s`:qe(q)}`:`Complete a timed Purge`,rn=ke({...x,playtimeBonusUnlocked:!0}),an=We.some(e=>!!x.intro?.[e.autoFlagField]),on=x.computeAutoChargeEnabled??!0,sn=x.intro?.computeAutoBoostEnabled??!0,J=x.eons?.balance??0,cn=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},ln=cn(tn,e=>e.owned(x)),un=cn(ge,e=>(x.autobuyers?.[e.id]??null)!==null||!!x.tierTickspeedAutobuyer?.[e.id]),dn=nt>=1||J>0,Y=A>=1||nt>=1,fn=k(x),X=[...Ut.filter(e=>e.id===`automation`?Y||an:Y||fn),...dn?[qt]:[]],Z=X.some(e=>e.id===ct)?ct:X[0]?.id,Q=$e(X,Z,M,{inner:!0,dark:w.mode===`dark`}),pn=Ne(x);(0,pt.useImperativeHandle)(ie,()=>({cycleTab(){X.length<2||M(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let mn={kernels:dn&&pn&&`kernel upgrade available`,automation:Be(x)&&`automation perk available`,prestige:De(x)&&`prestige perk available`},hn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,j.jsx)(W,{ariaLabel:n,color:`#34d399`,cost:t,disabled:ot||O<t,icon:`⏫`,label:r??`${T(t)} PP`,onClick:i,points:O,progressLabel:a,title:o}),gn=e=>Ce(x,e.id)?(0,j.jsxs)(y,{"aria-label":`Start challenge ${et(e)} to unlock ${e.target} speed upgrades${F?` (disabled: another challenge is active)`:``}`,disabled:!!F,onClick:()=>P(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,j.jsxs)(y,{"aria-label":`Challenge ${e.id} ${Ze(e).toLowerCase()}`,disabled:!0,title:Ze(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),_n=(e,t)=>{let n=ce(e,t);return n&&!a(x,n.id)?n:null},vn=ge.every(e=>{let t=x.autobuyerIntervalLevels?.[e.id]??0,n=x.tierTickspeedIntervalLevels?.[e.id]??0;return(x.autobuyers[e.id]??null)!==null&&!!x.tierTickspeedAutobuyer?.[e.id]&&t>=te(e.id)&&n>=Ke()&&!_n(`tierTickspeed`,e.id)&&!_n(`tierAutobuyer`,e.id)}),yn=()=>{let e=ae(x),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:He,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:ee,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,j.jsx)(j.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,j.jsxs)(Wt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,j.jsx)(Kt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>S.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,j.jsx)(Gt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,j.jsx)(Kt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>S.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},bn=()=>(0,j.jsxs)(gt,{"aria-label":`automation firmware page`,children:[Y&&(0,j.jsxs)(R,{"aria-label":`global automation category`,children:[(0,j.jsx)(z,{children:`Global Automation`}),(0,j.jsx)(vt,{children:ln.map(e=>{let t=e.owned(x),n=e.enabled(x),r=Oe(x,e.key),i=x.automationIntervalLevels?.[e.key]??0,s=i>=Ye(e.key),c=ye(e.key,i),l=ce(`global`,e.key),u=l&&!a(x,l.id)?l:null;return(0,j.jsx)(G,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,j.jsx)(Ht,{current:A,milestone:Te(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>S[e.setEnabled](!n),owned:t,ownedAction:r?u?gn(u):hn({maxed:s,cost:c,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${T(c)} Purge Points — interval ×0.9`,onClick:()=>S.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!s?Yt(o(x,e.key)*1e3):null,title:r&&s?`${e.name}: every ${Jt(o(x,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),x.autoPurge!=null&&yn()]}),Y&&(0,j.jsxs)(R,{"aria-label":`tier autobuyers category`,children:[(0,j.jsx)(z,{children:`Tier Autobuyers`}),vn?(0,j.jsx)(wt,{"aria-label":`tier autobuyer tiles`,role:`group`,children:ge.map((e,t)=>{let n=x.autobuyersEnabled?.[e.id]??!0,r=x.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,j.jsxs)(Tt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,j.jsx)(Et,{$color:w.tierAccents[t%w.tierAccents.length],children:(0,j.jsx)(yt,{tier:e})}),(0,j.jsxs)(Dt,{children:[(0,j.jsx)(E,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,j.jsx)(Ot,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,j.jsx)(E,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,j.jsx)(Ot,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>S.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,j.jsxs)(St,{children:[(0,j.jsxs)(Ct,{"aria-hidden":`true`,children:[(0,j.jsx)(`span`,{children:`Tier`}),(0,j.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,j.jsx)(`span`,{children:`🤖 Buy`})]}),un.map((e,t)=>{let n=(x.autobuyers[e.id]??null)!==null,r=x.autobuyersEnabled?.[e.id]??!0,i=pe(e.id),a=x.autobuyerIntervalLevels?.[e.id]??0,o=a>=te(e.id),s=a>=ue(e.id),c=n?se(x,e.id):1,u=p(a,e.id),d=x.tierTickspeedAutobuyer?.[e.id]??!1,f=x.tierTickspeedAutobuyerEnabled?.[e.id]??!0,m=x.tierTickspeedIntervalLevels?.[e.id]??0,h=m>=Ke(),g=Ue(m,e.id),_=_n(`tierTickspeed`,e.id),ee=_n(`tierAutobuyer`,e.id);return(0,j.jsxs)(xt,{$accent:w.tierAccents[t%w.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,j.jsx)(yt,{tier:e}),(0,j.jsx)(G,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:f,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,j.jsx)(Ht,{current:A,milestone:we(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!f),owned:d,ownedAction:_?gn(_):hn({maxed:h,cost:g,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${m+1} for ${T(g)} Purge Points — interval ×0.9`,onClick:()=>S.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:d&&!h?Yt(Ie(x,e.id)*1e3):null,title:d&&h?`${e.name} tickspeed autobuyer: every ${Jt(Ie(x,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,j.jsx)(G,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,j.jsx)(Ht,{current:A,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>S.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:ee?gn(ee):hn({maxed:o,cost:u,ariaLabel:s?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${T(u)} Purge Points — doubles levels bought per attempt to up to ${c*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${T(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>S.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:s?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?c>1?`×${c}`:Yt(l(x,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${Jt(l(x,e.id)*1e3)} · ${c}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),an&&(0,j.jsxs)(R,{"aria-label":`power automation category`,children:[(0,j.jsx)(z,{children:`Power Automation`}),(0,j.jsxs)(vt,{children:[an&&(0,j.jsx)(G,{ariaLabel:`auto-charge row`,enabled:on,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>S.setComputeAutoChargeEnabled(!on),owned:!0,statusTitle:on?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,j.jsx)(G,{ariaLabel:`auto boost row`,enabled:sn,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>S.setComputeAutoBoostEnabled(!sn),owned:!0,statusTitle:sn?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,j.jsxs)(bt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,j.jsx)(At,{children:(0,j.jsx)(Pt,{children:`Preset for spent Sprint rewards`})}),(0,j.jsx)(ut,{onChange:S.setComputeAutoBoostType,value:x.intro.computeAutoBoostType??`standard`})]})]})]}),x.computeFlops?.pageUnlocked&&(0,j.jsxs)(R,{"aria-label":`compute autobuyers category`,children:[(0,j.jsx)(z,{children:`Compute Autobuyers`}),(0,j.jsx)(wt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:Le.map(e=>{let t=(x.computeFlopsAutobuyers?.[e.id]??null)!==null,n=x.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=xe(e.id);return(0,j.jsxs)(Tt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,j.jsx)(Et,{$dimmed:!t,children:(0,j.jsx)(yt,{tier:e})}),t?(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(E,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,j.jsx)(Ot,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>S.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,j.jsx)(kt,{children:(0,j.jsx)(Ht,{current:nt,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),xn=()=>(0,j.jsxs)(gt,{"aria-label":`prestige firmware page`,children:[Y&&(0,j.jsxs)(R,{"aria-label":`purge points category`,children:[(0,j.jsx)(z,{children:`Purge Points`}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Multiplies all production, growing with your Purge count: ×1.1 after the 1st Purge, ×2 at 10, ×3 at 100, ×4 at 1,000… (×(1 + log₁₀ Purges)). One-time purchase, permanent.`,icon:`🚀`,name:`Speed bonus`,value:x.prestigeSpeedBonusUnlocked?`Production ×${Xt(jt)}`:`Production ×1 → ×${Xt(jt)}`,children:x.prestigeSpeedBonusUnlocked?(0,j.jsx)(U,{icon:`🚀`,name:`Speed bonus`}):(0,j.jsx)(W,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!_t,icon:`🔓`,label:`${T(1)} PP`,onClick:S.buyPrestigeSpeedBonus,points:O,progressLabel:`Speed bonus unlock PP progress`})}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${Lt}: ${d.map(e=>T(e)).join(` / `)} PP, up to ${Zt(86400)}.`,icon:`😴`,name:`Sleep mode`,value:B===null?`Time away: up to ${Ft}`:`Time away: up to ${Ft} → ${It}`,children:B===null?(0,j.jsx)(U,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,j.jsx)(W,{ariaLabel:`Buy Sleep mode level ${Nt+1} for ${T(B)} Purge Points — +${Lt} of time away`,color:`#a78bfa`,cost:B,disabled:O<B,icon:`⏫`,label:`${T(B)} PP`,onClick:S.buySleepModeCapUpgrade,points:O,progressLabel:`Sleep mode upgrade PP progress`})}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:Qt(I),children:(0,j.jsx)(W,{ariaLabel:`Buy Compression level ${I+1} for ${T(L)} Purge Points — ${I<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:L,disabled:!dt,icon:`⏫`,label:`${T(L)} PP`,onClick:S.buyPrestigeDoublePp,points:O,progressLabel:`Compression upgrade PP progress`})}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${en(Math.max(1,V))}% · ${nn}`,children:H===null?(0,j.jsx)(U,{icon:`📈`,name:`Purge Dividend`}):(0,j.jsx)(W,{ariaLabel:`Buy Purge Dividend ${en(Vt)}% for ${T(H)} Purge Points`,color:`#22c55e`,cost:H,disabled:!me(x),icon:`🔓`,label:`${T(H)} PP`,onClick:S.buyPurgeDividend,points:O,progressLabel:`Purge Dividend unlock PP progress`})}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${zt.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:x.cacheWarmUnlocked?`Runs start with ${zt.symbol} level 1 done`:`Start runs with ${zt.symbol} level 1 done`,children:x.cacheWarmUnlocked?(0,j.jsx)(U,{icon:`🔥`,name:`Cache Warm`}):(0,j.jsx)(W,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!Rt,icon:`🔓`,label:`${T(20)} PP`,onClick:S.buyCacheWarm,points:O,progressLabel:`Cache Warm unlock PP progress`})}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:x.playtimeBonusUnlocked?`Production ×${Xt(rn)}`:`+1% production per hour played`,children:x.playtimeBonusUnlocked?(0,j.jsx)(U,{icon:`⏱`,name:`Playtime bonus`}):(0,j.jsx)(W,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!Mt,icon:`🔓`,label:`${T(100)} PP`,onClick:S.buyPlaytimeBonus,points:O,progressLabel:`Playtime bonus unlock PP progress`})}),(x.autoPurge!=null||n(x))&&(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:n(x)?null:`Keep producing past 1 Googol Bytes`,children:n(x)?(0,j.jsx)(U,{icon:`♾`,name:`Overflow mode`}):(0,j.jsx)(Bt,{$color:w.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,j.jsxs)(R,{"aria-label":`purchasing category`,children:[(0,j.jsx)(z,{children:`Purchasing`}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,j.jsx)(lt,{game:e})}),(fn||Y)&&(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:k(x)?null:`Locked: earn the Click fast, buy max achievement`,children:k(x)?(0,j.jsx)(st,{game:e}):null})]}),s(x)&&he(x)&&(0,j.jsxs)(R,{"aria-label":`sprint rewards category`,children:[(0,j.jsx)(z,{children:`Sprints`}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,j.jsx)(ft,{onChange:S.setTrialRewardChoice,value:re(x)})})]})]}),Sn=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:i})=>(0,j.jsx)(W,{ariaLabel:e,color:`#a78bfa`,cost:t,disabled:n,icon:`🏷️`,label:`${T(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:J,progressLabel:i}),$=e=>`${T(e*100)}%/s`,Cn=()=>{let e=x.hyperscalerCount??0,n=Ve(x,`hyperscalerEfficiency`),i=be(x,`hyperscalerEfficiency`),a=r,o=e=>a+e*c,s=_(`hyperscalerEfficiency`,n),l=Ve(x,`eonAmplifier`),u=be(x,`eonAmplifier`),d=_(`eonAmplifier`,l),f=!!x.eonsUpgrades?.autoHyperscalerUnlocked,p=x.eonsUpgrades?.autoHyperscalerEnabled??!0,m=Ge(e);return(0,j.jsx)(gt,{children:(0,j.jsxs)(R,{"aria-label":`kernels category`,children:[(0,j.jsx)(z,{children:`Kernels`}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${$(o(n))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${e} owned · +${$(o(n))} each`,children:Sn({ariaLabel:`Buy hyperscaler for ${T(m)} Kernels`,cost:m,disabled:!ne(x),onClick:S.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${$(c)} per second to every hyperscaler. Level ${n} of ${Pe.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:i?`Level ${n} (max)`:`+${$(o(n))} → +${$(o(n+1))} each`,children:i?(0,j.jsx)(U,{icon:`⚙`,name:`Hyperscaler efficiency`}):Sn({ariaLabel:`Buy hyperscaler efficiency for ${T(s)} Kernels`,cost:s,disabled:!h(x,`hyperscalerEfficiency`),onClick:()=>S.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${l} of ${Pe.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:u?`${T(g(x))} Kernels per Reboot (max)`:`${T(g(x))} → ${T(g({...x,eonsUpgrades:{...x.eonsUpgrades,eonAmplifierLevel:l+1}}))} Kernels per Reboot`,children:u?(0,j.jsx)(U,{icon:`🔆`,name:`Kernel amplifier`}):Sn({ariaLabel:`Buy kernel amplifier for ${T(d)} Kernels`,cost:d,disabled:!h(x,`eonAmplifier`),onClick:()=>S.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,j.jsx)(K,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:f?null:`Buys hyperscalers for you`,children:f?(0,j.jsx)(t,{$on:p,"aria-label":`Auto Hyperscaler`,"aria-pressed":p,onClick:()=>S.setAutoHyperscalerEnabled(!p),title:`${p?`Pause`:`Resume`} Auto Hyperscaler`}):Sn({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!de(x),onClick:S.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})})},wn=Z!==`automation`,Tn=e=>({automation:bn,prestige:xn,kernels:Cn})[e]?.(),En=b?je(x):null,Dn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=tt(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:En[e],previousAttention:Ee(En,X.slice(0,i).map(e=>e.id)),nextAttention:Ee(En,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,j.jsx)(Ae.Provider,{value:a,children:(0,j.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,j.jsx)(Fe,{title:n.label,icon:n.icon,children:e===`kernels`?(0,j.jsxs)(C,{"aria-label":`kernels display`,children:[`⏻ `,T(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,j.jsxs)(C,{"aria-label":`purge points display`,children:[`✦ `,T(O),` PP`]})}),Tn(e),t&&(0,j.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,j.jsx)(rt,{enabled:oe&&wn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,j.jsxs)(mt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[b?(0,j.jsx)(Xe,{swipe:Q,renderPreview:e=>Dn(e,!0),children:Dn(Z)}):(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(Fe,{title:`Firmware Upgrades`,children:Z===`kernels`&&dn?(0,j.jsxs)(C,{"aria-label":`kernels display`,children:[`⏻ `,T(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,j.jsxs)(C,{"aria-label":`purge points display`,children:[`✦ `,T(O),` PP`]})}),(0,j.jsx)(ze,{label:`firmware view`,onChange:M,tabs:X.map(e=>({...e,adornment:mn[e.id]&&(0,j.jsx)(ht,{"aria-label":mn[e.id]})})),value:Z}),(0,j.jsx)(Xe,{swipe:Q,renderPreview:e=>(0,j.jsxs)(j.Fragment,{children:[Tn(e),(0,j.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:Tn(Z)})]}),(0,j.jsx)(Qe,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,j.jsx)(at,{def:N?Se.find(e=>e.id===N):null,onCancel:()=>P(null),onConfirm:()=>{S.enterChallenge(N),P(null)},state:x})]})})};export{qt as KERNELS_TAB,Ut as PERKS_TABS,nn as default};