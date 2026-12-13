import{t as e}from"./Switch-DeIeEWHe.js";import{$ as t,$n as n,$t as r,A as i,An as a,Ar as o,At as s,Cn as c,D as l,Dn as u,E as d,Et as f,Ft as p,Gn as m,Gr as ee,In as te,It as h,Jn as ne,Kn as re,Kr as g,Ln as ie,Lt as ae,M as oe,Mt as _,N as se,Nn as ce,Nr as le,O as v,On as ue,Ot as y,P as de,Pn as fe,Qn as pe,Qr as b,Rn as me,Rt as he,S as x,Sr as ge,Ut as _e,Wn as ve,Wr as ye,Yn as be,Zn as xe,Zr as S,_ as Se,_n as Ce,_r as C,a as we,ai as w,an as Te,bn as Ee,cn as De,ei as Oe,en as ke,er as Ae,g as je,gn as Me,gr as Ne,h as Pe,hn as Fe,hr as Ie,i as Le,ii as T,in as Re,j as ze,jn as Be,jt as Ve,k as He,kn as Ue,ln as We,m as Ge,mr as Ke,nn as qe,nr as Je,on as Ye,or as Xe,qn as Ze,rn as Qe,rr as E,sn as $e,sr as et,tn as tt,vn as nt,vr as rt,x as it,xn as at,xr as ot,y as st,zn as ct,zt as lt}from"./index-CMVcGt_6.js";import{t as ut}from"./FactoryTab-DEmlH_5k.js";var D=p(),dt=({game:t})=>{if(!m(t.state))return null;let n=!!t.buyMaxMode;return(0,D.jsx)(e,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>t.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},ft=b.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,O=b(y)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&S`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,k=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],pt=({game:e})=>(0,D.jsx)(ft,{role:`group`,"aria-label":`buy mode`,children:k.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,D.jsx)(O,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),A=b.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,j=b(y)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&S`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,mt=({value:e,onChange:t})=>(0,D.jsx)(A,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(C).map(n=>{let r=f[n],i=e===n;return(0,D.jsx)(j,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),M=b.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,N=b(y)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&S`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,ht=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],gt=({value:e,onChange:t})=>(0,D.jsx)(M,{role:`group`,"aria-label":`sprint reward choice`,children:ht.map(n=>{let r=e===n.id;return(0,D.jsx)(N,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),_t=w(T(),1),vt=b.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,yt=b.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,bt=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,P=b(st)`
  gap: 0.4rem;
`,F=b.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,xt=b.div`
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
`,St=b.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$narrow?`4.75rem`:`18.5rem`}, 1fr));
`,Ct=({tier:e})=>(0,D.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,D.jsx)(_,{children:e.name}),(0,D.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),wt=b.div`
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
`,Tt=b.div`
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
`,Et=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,Dt=b.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Ot=b.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,kt=b.div`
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
`,At=b.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,jt=b.span`
  display: flex;
  gap: 4px;
`,Mt=b.button`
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
`,Nt=b.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Pt=b.div`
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
`,Ft=b.span`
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
`,It=b.span`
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
`,I=b.div`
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
`,Lt=b.span`
  font-weight: 600;
  min-width: 0;
`,L=b.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Rt=b.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,zt=b.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Bt=b.button`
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
`,Vt=b.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,R=b.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,z=b.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,B=b(y)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,Ht=b.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,Ut=(e,t)=>Math.min(100,Math.round(e/t*100)),V=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Oe();return(0,D.jsxs)(R,{children:[(0,D.jsx)(Ht,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,D.jsxs)(D.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,D.jsx)(_,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},H=({name:e,icon:t,title:n})=>{let r=Oe();return(0,D.jsxs)(Ht,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},U=({ariaLabel:e,color:t,cost:n,points:r,disabled:i,onClick:a,title:o,icon:c,label:l,progressLabel:u})=>(0,D.jsxs)(B,{"aria-label":e,color:i?`darkgrey`:t,disabled:i,onClick:a,title:o,type:`button`,$progress:Ut(r,n),$progressColor:t,children:[(0,D.jsx)(s,{children:c}),(0,D.jsx)(Ve,{children:l}),(0,D.jsx)(_,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),W=({ariaLabel:t,narrow:n=!1,bare:r=!1,inlineAction:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:m,lockedBadge:ee,lockedAction:te,ownedBadge:h,ownedAction:ne})=>{let re=`${o} ${l?`active`:`paused`}`,g=c?ne:te;return(0,D.jsxs)(wt,{$bare:r,$narrow:n,"aria-label":t,title:p,children:[(0,D.jsxs)(Pt,{$narrow:n,$wrap:i,children:[(0,D.jsxs)(Lt,{children:[c&&u&&!a&&(0,D.jsx)(_,{role:`img`,"aria-label":re,children:l?`active `:`paused `}),a&&(c&&u?(0,D.jsx)(Rt,{$dimmed:!l,role:`img`,"aria-label":re,title:f,children:a}):(0,D.jsx)(L,{children:a})),s]}),c&&m&&(0,D.jsx)(Ft,{$wide:!n,children:m}),i&&(g||!n&&c&&u)&&(0,D.jsx)(It,{$narrow:n,children:g}),c&&u&&(0,D.jsx)(e,{$on:l,"aria-label":d,"aria-pressed":l,onClick:u,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!u&&h,!c&&ee]}),!i&&g&&(0,D.jsx)(I,{$narrow:n,children:g})]})},Wt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Gt=b.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Kt=b.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,qt=b(y)`
  min-width: 32px;
  min-height: 32px;
  padding: 0;
`,Jt={id:`kernels`,icon:`⏻`,label:`Kernels`,ariaLabel:`open kernels`,title:`Kernels — spend Kernels earned by Rebooting`},Yt=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,Xt=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,Zt=e=>String(Number(e.toFixed(2))),G=e=>`${Number((e/3600).toFixed(1))}h`,Qt=e=>{let t=a(e+1);if(t>1)return`${E(a(e))} → ${E(t)} PP per extra digit`;let[n,r]=[Ue(e),Ue(e+1)];return`1 PP per ${E(n)} → ${E(r)} extra digit${r===1?``:`s`}`},K=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=x(e??n,{title:n});return(0,D.jsxs)(xt,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,D.jsxs)(zt,{children:[(0,D.jsx)(Lt,{children:(0,D.jsxs)(Bt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,D.jsx)(L,{children:t}),n]})}),r&&(0,D.jsx)(z,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,D.jsxs)($t,{"aria-label":`${n} description`,children:[r&&(0,D.jsx)(q,{children:r}),(0,D.jsx)(en,{children:i})]}):(0,D.jsx)(Vt,{"aria-label":`${n} description`,children:i}))]})},$t=b.div`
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
`,tn=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],nn=({game:a,ref:s,tabletSinglePage:f=!1,fullScreens:p=!1})=>{let{state:b,actions:x}=a,S=Oe(),{purge:C}=b,w=C.points??0,T=C.count??0,Ve=b.era?.count??0,Ue=T===0,st=pe(b),[ft,O]=(0,_t.useState)(`automation`),[k,A]=(0,_t.useState)(null),j=n(b),M=b.prestigeDoublePpLevel??0,N=ue(M),ht=!Ue&&w>=N,xt=!b.prestigeSpeedBonusUnlocked&&w>=1,Ft=Be(T,!0),It=!b.playtimeBonusUnlocked&&w>=100,I=ce(b),L=fe(I),Rt=G(c(b)),zt=G(c({...b,sleepModeCapLevel:I+1})),Bt=G(ye),Vt=!b.cacheWarmUnlocked&&w>=20,R=We(b),z=C.dividend?.level??0,B=Xe(C.dividend),Ut=B===null?z:z+1,{amount:$t,interval:q}=et(C.dividend,Math.max(1,z)),en=e=>Math.round(e*100/10),nn=j?`Paused in Challenge`:q>0?`+${E($t)} PP every ${q<60?`${E(q)}s`:_e(q)}`:`Complete a timed Purge`,rn=u({...b,playtimeBonusUnlocked:!0}),an=ge.some(e=>!!b.intro?.[e.autoFlagField]),on=b.computeAutoChargeEnabled??!0,sn=b.intro?.computeAutoBoostEnabled??!0,J=b.eons?.balance??0,cn=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},ln=cn(tn,e=>e.owned(b)),un=cn(g,e=>(b.autobuyers?.[e.id]??null)!==null||!!b.tierTickspeedAutobuyer?.[e.id]),dn=Ve>=1||J>0,Y=T>=1||Ve>=1,fn=m(b),X=[...Wt.filter(e=>e.id===`automation`?Y||an:Y||fn),...dn?[Jt]:[]],Z=X.some(e=>e.id===ft)?ft:X[0]?.id,Q=Pe(X,Z,O,{inner:!0,dark:S.mode===`dark`}),pn=oe(b);(0,_t.useImperativeHandle)(s,()=>({cycleTab(){X.length<2||O(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let mn={kernels:dn&&pn&&`kernel upgrade available`,automation:ze(b)&&`automation perk available`,prestige:se(b)&&`prestige perk available`},hn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,D.jsx)(U,{ariaLabel:n,color:`#34d399`,cost:t,disabled:st||w<t,icon:`⏫`,label:r??`${E(t)} PP`,onClick:i,points:w,progressLabel:a,title:o}),gn=e=>re(b,e.id)?(0,D.jsxs)(y,{"aria-label":`Start challenge ${Le(e)} to unlock ${e.target} speed upgrades${j?` (disabled: another challenge is active)`:``}`,disabled:!!j,onClick:()=>A(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,D.jsxs)(y,{"aria-label":`Challenge ${e.id} ${we(e).toLowerCase()}`,disabled:!0,title:we(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),_n=(e,t)=>{let n=Ae(e,t);return n&&!Je(b,n.id)?n:null},vn=g.every(e=>{let t=b.autobuyerIntervalLevels?.[e.id]??0,n=b.tierTickspeedIntervalLevels?.[e.id]??0;return(b.autobuyers[e.id]??null)!==null&&!!b.tierTickspeedAutobuyer?.[e.id]&&t>=Re(e.id)&&n>=ie()&&!_n(`tierTickspeed`,e.id)&&!_n(`tierAutobuyer`,e.id)}),yn=()=>{let e=r(b),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:Ie,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:Ke,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,D.jsx)(D.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,D.jsxs)(Gt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,D.jsx)(qt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>x.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,D.jsx)(Kt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,D.jsx)(qt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>x.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},bn=()=>(0,D.jsxs)(bt,{"aria-label":`automation firmware page`,children:[Y&&(0,D.jsxs)(P,{"aria-label":`global automation category`,children:[(0,D.jsx)(F,{children:`Global Automation`}),(0,D.jsx)(St,{children:ln.map(e=>{let t=e.owned(b),n=e.enabled(b),r=ve(b,e.key),i=b.automationIntervalLevels?.[e.key]??0,a=i>=Ye(e.key),o=De(e.key,i),s=Ae(`global`,e.key),c=s&&!Je(b,s.id)?s:null;return(0,D.jsx)(W,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,D.jsx)(V,{current:T,milestone:Ee(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>x[e.setEnabled](!n),owned:t,ownedAction:r?c?gn(c):hn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${E(o)} Purge Points — interval ×0.9`,onClick:()=>x.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?Xt($e(b,e.key)*1e3):null,title:r&&a?`${e.name}: every ${Yt($e(b,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),b.autoPurge!=null&&yn()]}),Y&&(0,D.jsxs)(P,{"aria-label":`tier autobuyers category`,children:[(0,D.jsx)(F,{children:`Tier Autobuyers`}),vn?(0,D.jsx)(Ot,{"aria-label":`tier autobuyer tiles`,role:`group`,children:g.map((e,t)=>{let n=b.autobuyersEnabled?.[e.id]??!0,r=b.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,D.jsxs)(kt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,D.jsx)(At,{$color:S.tierAccents[t%S.tierAccents.length],children:(0,D.jsx)(Ct,{tier:e})}),(0,D.jsxs)(jt,{children:[(0,D.jsx)(_,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,D.jsx)(Mt,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,D.jsx)(_,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,D.jsx)(Mt,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>x.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,D.jsxs)(Et,{children:[(0,D.jsxs)(Dt,{"aria-hidden":`true`,children:[(0,D.jsx)(`span`,{children:`Tier`}),(0,D.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,D.jsx)(`span`,{children:`🤖 Buy`})]}),un.map((e,t)=>{let n=(b.autobuyers[e.id]??null)!==null,r=b.autobuyersEnabled?.[e.id]??!0,i=Te(e.id),a=b.autobuyerIntervalLevels?.[e.id]??0,o=a>=Re(e.id),s=a>=tt(e.id),c=n?ke(b,e.id):1,l=Qe(a,e.id),u=b.tierTickspeedAutobuyer?.[e.id]??!1,d=b.tierTickspeedAutobuyerEnabled?.[e.id]??!0,f=b.tierTickspeedIntervalLevels?.[e.id]??0,p=f>=ie(),m=ct(f,e.id),ee=_n(`tierTickspeed`,e.id),h=_n(`tierAutobuyer`,e.id);return(0,D.jsxs)(Tt,{$accent:S.tierAccents[t%S.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,D.jsx)(Ct,{tier:e}),(0,D.jsx)(W,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:d,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,D.jsx)(V,{current:T,milestone:te(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>x.setTierTickspeedAutobuyerEnabled(e.id,!d),owned:u,ownedAction:ee?gn(ee):hn({maxed:p,cost:m,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${f+1} for ${E(m)} Purge Points — interval ×0.9`,onClick:()=>x.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:u&&!p?Xt(me(b,e.id)*1e3):null,title:u&&p?`${e.name} tickspeed autobuyer: every ${Yt(me(b,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,D.jsx)(W,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,D.jsx)(V,{current:T,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>x.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:h?gn(h):hn({maxed:o,cost:l,ariaLabel:s?`Upgrade ${e.name}'s autobuyer to level ${a+1} for ${E(l)} Purge Points — doubles levels bought per attempt to up to ${c*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${a+1} for ${E(l)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>x.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:s?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!o?c>1?`×${c}`:Xt(qe(b,e.id)*1e3):null,title:n&&o?`${e.name} autobuyer: every ${Yt(qe(b,e.id)*1e3)} · ${c}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),an&&(0,D.jsxs)(P,{"aria-label":`power automation category`,children:[(0,D.jsx)(F,{children:`Power Automation`}),(0,D.jsxs)(St,{children:[an&&(0,D.jsx)(W,{ariaLabel:`auto-charge row`,enabled:on,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>x.setComputeAutoChargeEnabled(!on),owned:!0,statusTitle:on?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,D.jsx)(W,{ariaLabel:`auto boost row`,enabled:sn,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>x.setComputeAutoBoostEnabled(!sn),owned:!0,statusTitle:sn?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,D.jsxs)(wt,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,D.jsx)(Pt,{children:(0,D.jsx)(Lt,{children:`Preset for spent Sprint rewards`})}),(0,D.jsx)(mt,{onChange:x.setComputeAutoBoostType,value:b.intro.computeAutoBoostType??`standard`})]})]})]}),b.computeFlops?.pageUnlocked&&(0,D.jsxs)(P,{"aria-label":`compute autobuyers category`,children:[(0,D.jsx)(F,{children:`Compute Autobuyers`}),(0,D.jsx)(Ot,{"aria-label":`compute autobuyer tiles`,role:`group`,children:ot.map(e=>{let t=(b.computeFlopsAutobuyers?.[e.id]??null)!==null,n=b.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=nt(e.id);return(0,D.jsxs)(kt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,D.jsx)(At,{$dimmed:!t,children:(0,D.jsx)(Ct,{tier:e})}),t?(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(_,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,D.jsx)(Mt,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>x.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,D.jsx)(Nt,{children:(0,D.jsx)(V,{current:Ve,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),xn=()=>(0,D.jsxs)(bt,{"aria-label":`prestige firmware page`,children:[Y&&(0,D.jsxs)(P,{"aria-label":`purge points category`,children:[(0,D.jsx)(F,{children:`Purge Points`}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Multiplies all production, growing with your Purge count: ×1.1 after the 1st Purge, ×2 at 10, ×3 at 100, ×4 at 1,000… (×(1 + log₁₀ Purges)). One-time purchase, permanent.`,icon:`🚀`,name:`Speed bonus`,value:b.prestigeSpeedBonusUnlocked?`Production ×${Zt(Ft)}`:`Production ×1 → ×${Zt(Ft)}`,children:b.prestigeSpeedBonusUnlocked?(0,D.jsx)(H,{icon:`🚀`,name:`Speed bonus`}):(0,D.jsx)(U,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!xt,icon:`🔓`,label:`${E(1)} PP`,onClick:x.buyPrestigeSpeedBonus,points:w,progressLabel:`Speed bonus unlock PP progress`})}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${Bt}: ${ee.map(e=>E(e)).join(` / `)} PP, up to ${G(86400)}.`,icon:`😴`,name:`Sleep mode`,value:L===null?`Time away: up to ${Rt}`:`Time away: up to ${Rt} → ${zt}`,children:L===null?(0,D.jsx)(H,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,D.jsx)(U,{ariaLabel:`Buy Sleep mode level ${I+1} for ${E(L)} Purge Points — +${Bt} of time away`,color:`#a78bfa`,cost:L,disabled:w<L,icon:`⏫`,label:`${E(L)} PP`,onClick:x.buySleepModeCapUpgrade,points:w,progressLabel:`Sleep mode upgrade PP progress`})}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:Qt(M),children:(0,D.jsx)(U,{ariaLabel:`Buy Compression level ${M+1} for ${E(N)} Purge Points — ${M<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:N,disabled:!ht,icon:`⏫`,label:`${E(N)} PP`,onClick:x.buyPrestigeDoublePp,points:w,progressLabel:`Compression upgrade PP progress`})}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${en(Math.max(1,z))}% · ${nn}`,children:B===null?(0,D.jsx)(H,{icon:`📈`,name:`Purge Dividend`}):(0,D.jsx)(U,{ariaLabel:`Buy Purge Dividend ${en(Ut)}% for ${E(B)} Purge Points`,color:`#22c55e`,cost:B,disabled:!lt(b),icon:`🔓`,label:`${E(B)} PP`,onClick:x.buyPurgeDividend,points:w,progressLabel:`Purge Dividend unlock PP progress`})}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${R.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:b.cacheWarmUnlocked?`Runs start with ${R.symbol} level 1 done`:`Start runs with ${R.symbol} level 1 done`,children:b.cacheWarmUnlocked?(0,D.jsx)(H,{icon:`🔥`,name:`Cache Warm`}):(0,D.jsx)(U,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!Vt,icon:`🔓`,label:`${E(20)} PP`,onClick:x.buyCacheWarm,points:w,progressLabel:`Cache Warm unlock PP progress`})}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:b.playtimeBonusUnlocked?`Production ×${Zt(rn)}`:`+1% production per hour played`,children:b.playtimeBonusUnlocked?(0,D.jsx)(H,{icon:`⏱`,name:`Playtime bonus`}):(0,D.jsx)(U,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!It,icon:`🔓`,label:`${E(100)} PP`,onClick:x.buyPlaytimeBonus,points:w,progressLabel:`Playtime bonus unlock PP progress`})}),(b.autoPurge!=null||xe(b))&&(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:xe(b)?null:`Keep producing past 1 Googol Bytes`,children:xe(b)?(0,D.jsx)(H,{icon:`♾`,name:`Overflow mode`}):(0,D.jsx)(Ht,{$color:S.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,D.jsxs)(P,{"aria-label":`purchasing category`,children:[(0,D.jsx)(F,{children:`Purchasing`}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,D.jsx)(pt,{game:a})}),(fn||Y)&&(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:m(b)?null:`Locked: earn the Click fast, buy max achievement`,children:m(b)?(0,D.jsx)(dt,{game:a}):null})]}),Ze(b)&&ne(b)&&(0,D.jsxs)(P,{"aria-label":`sprint rewards category`,children:[(0,D.jsx)(F,{children:`Sprints`}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,D.jsx)(gt,{onChange:x.setTrialRewardChoice,value:t(b)})})]})]}),Sn=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:i})=>(0,D.jsx)(U,{ariaLabel:e,color:`#a78bfa`,cost:t,disabled:n,icon:`🏷️`,label:`${E(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:J,progressLabel:i}),$=e=>`${E(e*100)}%/s`,Cn=()=>{let t=b.hyperscalerCount??0,n=Me(b,`hyperscalerEfficiency`),r=be(b,`hyperscalerEfficiency`),i=rt,a=e=>i+e*le,s=Fe(`hyperscalerEfficiency`,n),c=Me(b,`eonAmplifier`),l=be(b,`eonAmplifier`),u=Fe(`eonAmplifier`,c),d=!!b.eonsUpgrades?.autoHyperscalerUnlocked,f=b.eonsUpgrades?.autoHyperscalerEnabled??!0,p=at(t);return(0,D.jsx)(bt,{children:(0,D.jsxs)(P,{"aria-label":`kernels category`,children:[(0,D.jsx)(F,{children:`Kernels`}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${$(a(n))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${t} owned · +${$(a(n))} each`,children:Sn({ariaLabel:`Buy hyperscaler for ${E(p)} Kernels`,cost:p,disabled:!he(b),onClick:x.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${$(le)} per second to every hyperscaler. Level ${n} of ${o.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:r?`Level ${n} (max)`:`+${$(a(n))} → +${$(a(n+1))} each`,children:r?(0,D.jsx)(H,{icon:`⚙`,name:`Hyperscaler efficiency`}):Sn({ariaLabel:`Buy hyperscaler efficiency for ${E(s)} Kernels`,cost:s,disabled:!ae(b,`hyperscalerEfficiency`),onClick:()=>x.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${c} of ${o.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:l?`${E(Ce(b))} Kernels per Reboot (max)`:`${E(Ce(b))} → ${E(Ce({...b,eonsUpgrades:{...b.eonsUpgrades,eonAmplifierLevel:c+1}}))} Kernels per Reboot`,children:l?(0,D.jsx)(H,{icon:`🔆`,name:`Kernel amplifier`}):Sn({ariaLabel:`Buy kernel amplifier for ${E(u)} Kernels`,cost:u,disabled:!ae(b,`eonAmplifier`),onClick:()=>x.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,D.jsx)(K,{onOpen:x?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:d?null:`Buys hyperscalers for you`,children:d?(0,D.jsx)(e,{$on:f,"aria-label":`Auto Hyperscaler`,"aria-pressed":f,onClick:()=>x.setAutoHyperscalerEnabled(!f),title:`${f?`Pause`:`Resume`} Auto Hyperscaler`}):Sn({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!h(b),onClick:x.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})})},wn=Z!==`automation`,Tn=e=>({automation:bn,prestige:xn,kernels:Cn})[e]?.(),En=p?i(b):null,Dn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Ge(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:En[e],previousAttention:de(En,X.slice(0,i).map(e=>e.id)),nextAttention:de(En,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,D.jsx)(l.Provider,{value:a,children:(0,D.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,D.jsx)(d,{title:n.label,icon:n.icon,children:e===`kernels`?(0,D.jsxs)(v,{"aria-label":`kernels display`,children:[`⏻ `,E(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,D.jsxs)(v,{"aria-label":`purge points display`,children:[`✦ `,E(w),` PP`]})}),Tn(e),t&&(0,D.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,D.jsx)(it,{enabled:f&&wn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,D.jsxs)(vt,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[p?(0,D.jsx)(Se,{swipe:Q,renderPreview:e=>Dn(e,!0),children:Dn(Z)}):(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(d,{title:`Firmware Upgrades`,children:Z===`kernels`&&dn?(0,D.jsxs)(v,{"aria-label":`kernels display`,children:[`⏻ `,E(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,D.jsxs)(v,{"aria-label":`purge points display`,children:[`✦ `,E(w),` PP`]})}),(0,D.jsx)(He,{label:`firmware view`,onChange:O,tabs:X.map(e=>({...e,adornment:mn[e.id]&&(0,D.jsx)(yt,{"aria-label":mn[e.id]})})),value:Z}),(0,D.jsx)(Se,{swipe:Q,renderPreview:e=>(0,D.jsxs)(D.Fragment,{children:[Tn(e),(0,D.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:Tn(Z)})]}),(0,D.jsx)(je,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,D.jsx)(ut,{def:k?Ne.find(e=>e.id===k):null,onCancel:()=>A(null),onConfirm:()=>{x.enterChallenge(k),A(null)},state:b})]})})};export{Jt as KERNELS_TAB,Wt as PERKS_TABS,nn as default};