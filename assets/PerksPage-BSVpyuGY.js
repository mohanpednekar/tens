import{t as e}from"./Switch-CfQTmYey.js";import{$ as t,A as n,An as r,At as i,Bn as a,Bt as o,Cr as s,D as c,Dr as l,E as u,Et as d,Fn as f,Ft as p,Hn as ee,In as m,Ir as h,It as te,Jn as g,Ln as _,Lt as v,M as ne,Mn as re,Mt as y,N as ie,O as b,On as ae,Or as oe,Ot as x,P as se,Pn as ce,Qn as le,Qr as ue,Rt as de,S,Sn as fe,Sr as pe,Vn as me,Wt as he,Xn as ge,Xr as _e,Yn as ve,Zn as ye,Zr as be,_ as xe,_n as Se,a as Ce,an as we,br as Te,ci as C,cn as Ee,dr as De,en as Oe,er as ke,g as Ae,gn as je,h as Me,i as Ne,ii as Pe,in as Fe,ir as Ie,j as Le,jn as w,jt as T,k as Re,kn as ze,li as E,ln as Be,m as Ve,ni as D,nn as He,on as Ue,or as We,qn as Ge,rn as Ke,rr as qe,sn as Je,sr as O,ti as Ye,tn as Xe,tr as Ze,un as Qe,ur as $e,vn as et,wn as tt,wr as nt,x as rt,xn as it,xr as at,y as ot,yn as st,zn as ct,zr as lt,zt as ut}from"./index-B2YjfRmW.js";import{t as dt}from"./FactoryTab-Bk8rDtFS.js";var k=p(),ft=({game:t})=>{if(!g(t.state))return null;let n=!!t.buyMaxMode;return(0,k.jsx)(e,{$on:n,"aria-label":`Buy max mode`,"aria-pressed":n,onClick:()=>t.setBuyMaxMode(!n),title:n?`Buy max is on: each purchase buys as many levels as you can afford (Factory tiers buy full levels only — a partial level takes its own click). Click to turn off.`:`Buy max is off: each purchase buys one level. Click to buy as many levels as you can afford instead.`})},pt=D.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  width: 100%;
`,A=D(x)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&Ye`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,mt=[{id:`level`,unit:!1,icon:`📶`,label:`Bytes`,title:`Buy Bytes: each Buy fills as many units as you can afford, up to the end of the current level.`},{id:`single`,unit:!0,icon:`1️⃣`,label:`Bits`,title:`Buy Bits: each Buy — and each autobuyer attempt, at the same interval — purchases exactly one unit, so autobuying is much slower (bulk-level upgrades are suspended).`}],ht=({game:e})=>(0,k.jsx)(pt,{role:`group`,"aria-label":`buy mode`,children:mt.map(t=>{let n=!!e.buyUnitMode===t.unit;return(0,k.jsx)(A,{"aria-label":`buy ${t.id} mode`,"aria-pressed":n,onClick:()=>e.setBuyUnitMode(t.unit),title:`${t.title}${n?` (selected)`:``}`,type:`button`,variant:n?`prestige`:`neutral`,$selected:n,children:`${t.icon} ${t.label}`},t.id)})}),gt=D.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(auto-fit, minmax(5.5rem, 1fr));
  width: 100%;
`,_t=D(x)`
  min-width: 0;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&Ye`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,vt=({value:e,onChange:t})=>(0,k.jsx)(gt,{role:`group`,"aria-label":`auto boost preference`,children:Object.keys(s).map(n=>{let r=d[n],i=e===n;return(0,k.jsx)(_t,{"aria-label":`set auto boost preference to ${r.label.toLowerCase()}`,"aria-pressed":i,onClick:()=>t(n),title:`Spent Sprint reward preset: ${r.label}${i?` (selected)`:``}`,type:`button`,variant:i?`prestige`:`neutral`,$selected:i,children:`${r.icon} ${r.label}`},`auto-${n}`)})}),j=D.div`
  display: grid;
  gap: 0.4rem;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
`,M=D(x)`
  min-width: 0;
  padding-inline: 0.4rem;
  white-space: nowrap;
  width: 100%;

  ${e=>e.$selected&&Ye`
    background: color-mix(in srgb, ${e.theme.color.warn} 22%, transparent);
    border-width: 2px;
    font-weight: 700;
  `}
`,yt=[{id:`ask`,icon:`❓`,label:`Ask`,title:`Ask each time a booster reward arrives with room to store it.`},{id:`save`,icon:`💾`,label:`Store`,title:`Always store the reward as a unit.`},{id:`spend`,icon:`⚡`,label:`Spend`,title:`Always use the reward at once as a boost (the preset chosen on Firmware → Automation).`}],bt=({value:e,onChange:t})=>(0,k.jsx)(j,{role:`group`,"aria-label":`sprint reward choice`,children:yt.map(n=>{let r=e===n.id;return(0,k.jsx)(M,{"aria-label":`sprint rewards: ${n.id}`,"aria-pressed":r,onClick:()=>t(n.id),title:`${n.title}${r?` (selected)`:``}`,type:`button`,variant:r?`prestige`:`neutral`,$selected:r,children:`${n.icon} ${n.label}`},n.id)})}),xt=E(C(),1),St=D.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
  & [data-firmware-screen] > header { margin-bottom: .85rem; }
`,Ct=D.span`
  background: ${e=>e.theme.color.good};
  border-radius: 50%;
  height: 0.5rem;
  position: absolute;
  right: 0.4rem;
  top: 0.3rem;
  width: 0.5rem;
`,wt=D.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,N=D(ot)`
  gap: 0.4rem;
`,P=D.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,Tt=D.div`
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
`,Et=D.div`
  align-items: start;
  display: grid;
  gap: 0.4rem;
  /* $narrow: tier/Flops cells show only the symbol (KB, MF…), so three fit a 320px phone; named
     (global) cells need a full row on a phone and go two-up on wider screens. */
  grid-template-columns: repeat(auto-fill, minmax(${e=>e.$narrow?`4.75rem`:`18.5rem`}, 1fr));
`,Dt=({tier:e})=>(0,k.jsxs)(`span`,{title:e.name,style:{flexShrink:0},children:[(0,k.jsx)(y,{children:e.name}),(0,k.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]}),Ot=D.div`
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
`,kt=D.div`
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
`,At=D.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,jt=D.div`
  color: ${e=>e.theme.color.textFaint};
  column-gap: 0.3rem;
  display: grid;
  font-size: 0.68rem;
  font-weight: 600;
  grid-template-columns: 1.8rem minmax(0, 1fr) minmax(0, 1fr);
  letter-spacing: 0.06em;
  padding: 0 0.25rem 0 calc(0.45rem + 3px);
  text-transform: uppercase;
`,Mt=D.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,Nt=D.div`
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
`,Pt=D.span`
  color: ${e=>e.$color??e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.1;
  opacity: ${e=>e.$dimmed?.55:1};
`,Ft=D.span`
  display: flex;
  gap: 4px;
`,It=D.button`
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
`,Lt=D.span`
  color: ${e=>e.theme.color.textFaint};
  font-size: 0.68rem;
  white-space: nowrap;
`,Rt=D.div`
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
`,zt=D.span`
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
`,Bt=D.span`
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
`,Vt=D.div`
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
`,Ht=D.span`
  font-weight: 600;
  min-width: 0;
`,F=D.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  margin-right: 0.45rem;
  text-align: center;
  width: 1.5em;
`,Ut=D.span`
  display: inline-block;
  margin-right: 0.45rem;
  opacity: ${e=>e.$dimmed?.55:1};
  text-align: center;
  width: 1.5em;
`,Wt=D.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
`,Gt=D.button`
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
`,Kt=D.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  grid-column: 1 / -1;
  justify-self: stretch;
  line-height: 1.35;
  margin: 0.3rem 0 0;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,I=D.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,L=D.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  font-weight: 400;
  padding-left: calc(1.5em / 0.82 + 0.45rem);
`,R=D(x)`
  font-size: 0.85em;
  gap: 0.35rem;
  min-width: 5.5rem;
  padding: 0.45em 0.7em;
  white-space: nowrap;
`,qt=D.span`
  align-items: center;
  color: ${e=>e.$color};
  display: inline-flex;
  font-size: 0.92em;
  font-variant-numeric: tabular-nums;
  gap: 0.3rem;
  opacity: ${e=>e.$dimmed?.55:1};
  white-space: nowrap;
`,z=(e,t)=>Math.min(100,Math.round(e/t*100)),B=({icon:e,subject:t,unit:n,milestone:r,current:i,progressLabel:a,display:o})=>{let s=Pe();return(0,k.jsxs)(I,{children:[(0,k.jsx)(qt,{$color:s.color.disabled,$dimmed:!0,"aria-label":`${t} unlocks at ${n} ${r}`,title:`${t} — unlocks at ${n} ${r} (you're at ${n} ${i})`,children:o??(0,k.jsxs)(k.Fragment,{children:[e&&`${e} `,`🔒 `,r]})}),(0,k.jsx)(y,{role:`progressbar`,"aria-label":a,"aria-valuenow":Math.min(i,r),"aria-valuemin":0,"aria-valuemax":r})]})},V=({name:e,icon:t,title:n})=>{let r=Pe();return(0,k.jsxs)(qt,{$color:r.color.good,"aria-label":`${e} unlocked`,title:n??`${e} unlocked`,children:[t,` ✓`]})},H=({ariaLabel:e,color:t,cost:n,points:r,disabled:a,onClick:o,title:s,icon:c,label:l,progressLabel:u})=>(0,k.jsxs)(R,{"aria-label":e,color:a?`darkgrey`:t,disabled:a,onClick:o,title:s,type:`button`,$progress:z(r,n),$progressColor:t,children:[(0,k.jsx)(i,{children:c}),(0,k.jsx)(T,{children:l}),(0,k.jsx)(y,{role:`progressbar`,"aria-label":u,"aria-valuenow":Math.min(r,n),"aria-valuemin":0,"aria-valuemax":n})]}),U=({ariaLabel:t,narrow:n=!1,bare:r=!1,inlineAction:i=!1,icon:a,name:o,label:s=o,owned:c,enabled:l=!0,onToggle:u,toggleLabel:d,statusTitle:f,title:p,subText:ee,lockedBadge:m,lockedAction:h,ownedBadge:te,ownedAction:g})=>{let _=`${o} ${l?`active`:`paused`}`,v=c?g:h;return(0,k.jsxs)(Ot,{$bare:r,$narrow:n,"aria-label":t,title:p,children:[(0,k.jsxs)(Rt,{$narrow:n,$wrap:i,children:[(0,k.jsxs)(Ht,{children:[c&&u&&!a&&(0,k.jsx)(y,{role:`img`,"aria-label":_,children:l?`active `:`paused `}),a&&(c&&u?(0,k.jsx)(Ut,{$dimmed:!l,role:`img`,"aria-label":_,title:f,children:a}):(0,k.jsx)(F,{children:a})),s]}),c&&ee&&(0,k.jsx)(zt,{$wide:!n,children:ee}),i&&(v||!n&&c&&u)&&(0,k.jsx)(Bt,{$narrow:n,children:v}),c&&u&&(0,k.jsx)(e,{$on:l,"aria-label":d,"aria-pressed":l,onClick:u,title:`${l?`Pause`:`Resume`} ${d}`}),c&&!u&&te,!c&&m]}),!i&&v&&(0,k.jsx)(Vt,{$narrow:n,children:v})]})},Jt=[{id:`automation`,icon:`🤖`,label:`Automation`,ariaLabel:`open automation`,title:`Automation — unlock, pause/resume and speed up every automation`},{id:`prestige`,icon:`✦`,label:`Prestige`,ariaLabel:`open prestige`,title:`Prestige — Speed bonus, Sleep mode, Compression, playtime bonus, Overflow mode and Buy max`}],Yt=D.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
  color: ${e=>e.theme.color.text};
`,Xt=D.span`
  min-width: 4.5em;
  text-align: center;
  font-size: 0.9rem;
`,Zt=D(x)`
  min-width: 32px;
  min-height: 32px;
  padding: 0;
`,Qt={id:`kernels`,icon:`⏻`,label:`Kernels`,ariaLabel:`open kernels`,title:`Kernels — spend Kernels earned by Rebooting`},$t=e=>e>=1e3?`${Math.round(e)/1e3} s`:`${Math.round(e*10)/10} ms`,en=e=>e>=1e3?`${Number((e/1e3).toFixed(e>=1e4?0:1))}s`:`${Math.round(e)}ms`,tn=e=>String(Number(e.toFixed(2))),W=e=>`${Number((e/3600).toFixed(1))}h`,nn=e=>{let t=w(e+1);if(t>1)return`${O(w(e))} → ${O(t)} PP per extra digit`;let[n,i]=[r(e),r(e+1)];return`1 PP per ${O(n)} → ${O(i)} extra digit${i===1?``:`s`}`},G=({ariaLabel:e,icon:t,name:n,value:r,details:i,onOpen:a,children:o})=>{let s=S(e??n,{title:n});return(0,k.jsxs)(Tt,{$selected:s.wide&&s.open,"aria-label":e,children:[(0,k.jsxs)(Wt,{children:[(0,k.jsx)(Ht,{children:(0,k.jsxs)(Gt,{"aria-controls":s.controls,"aria-expanded":s.open,"aria-label":`${n} details`,onClick:e=>{s.open||a?.(),s.toggle(e)},type:`button`,children:[(0,k.jsx)(F,{children:t}),n]})}),r&&(0,k.jsx)(L,{"aria-label":`${n} value`,children:r})]}),o,s.render(s.wide?(0,k.jsxs)(K,{"aria-label":`${n} description`,children:[r&&(0,k.jsx)(rn,{children:r}),(0,k.jsx)(an,{children:i})]}):(0,k.jsx)(Kt,{"aria-label":`${n} description`,children:i}))]})},K=D.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,rn=D.p`
  font-weight: 600;
  margin: 0;
`,an=D.p`
  color: ${e=>e.theme.color.textMuted};
  line-height: 1.45;
  margin: 0;
`,on=[{key:`speedUp`,name:`Auto Accelerate`,icon:`🌐`,owned:e=>e.autoGlobalTickspeed??!1,enabled:e=>e.autoGlobalTickspeedEnabled??!0,setEnabled:`setAutoGlobalTickspeedEnabled`},{key:`scaleUp`,name:`Auto Scale Up`,icon:`⏩`,owned:e=>e.autoScaleUp??!1,enabled:e=>e.autoScaleUpEnabled??!0,setEnabled:`setAutoScaleUpEnabled`,statusTitle:e=>e?`Scale Up triggers automatically the instant it's eligible`:`Auto Scale Up is paused — it will not trigger until resumed`},{key:`restage`,name:`Auto Restage`,icon:`🧬`,owned:e=>e.autoXpTickspeed??!1,enabled:e=>e.autoXpTickspeedEnabled??!0,setEnabled:`setAutoXpTickspeedEnabled`},{key:`overclock`,name:`Auto Overclock`,icon:`🚀`,owned:e=>e.autoOverclock??!1,enabled:e=>e.autoOverclockEnabled??!0,setEnabled:`setAutoOverclockEnabled`},{key:`purge`,name:`Auto Purge`,icon:`✦`,owned:e=>(e.autoPurge??null)!==null,enabled:e=>e.autoPurgeEnabled??!0,setEnabled:`setAutoPurgeEnabled`}],q=({game:r,ref:i,tabletSinglePage:s=!1,fullScreens:d=!1})=>{let{state:p,actions:S}=r,C=Pe(),{purge:w}=p,T=w.points??0,E=w.count??0,D=p.era?.count??0,Ye=E===0,ot=Ze(p),[pt,A]=(0,xt.useState)(`automation`),[mt,gt]=(0,xt.useState)(null),_t=qe(p),j=p.prestigeDoublePpLevel??0,M=ze(j),yt=!Ye&&T>=M,Tt=!p.prestigeSpeedBonusUnlocked&&T>=1,zt=re(E,!0),Bt=!p.playtimeBonusUnlocked&&T>=100,Vt=m(p),F=_(Vt),Ut=W(tt(p)),Wt=W(tt({...p,sleepModeCapLevel:Vt+1})),Gt=W(_e),Kt=!p.cacheWarmUnlocked&&T>=20,I=Qe(p),L=f(p),R=ce(p),z=w.dividend?.level??0,K=$e(w.dividend),rn=K===null?z:z+1,{amount:an,interval:q}=De(w.dividend,Math.max(1,z)),sn=e=>Math.round(e*100/10),cn=_t?`Paused in Challenge`:q>0?`+${O(an)} PP every ${q<60?`${O(q)}s`:he(q)}`:`Complete a timed Purge`,ln=ae({...p,playtimeBonusUnlocked:!0}),un=oe.some(e=>!!p.intro?.[e.autoFlagField]),dn=p.computeAutoChargeEnabled??!0,fn=p.intro?.computeAutoBoostEnabled??!0,J=p.eons?.balance??0,pn=(e,t)=>{let n=e.findIndex(e=>!t(e));return n===-1?e:e.filter((e,r)=>r<=n||t(e))},mn=pn(on,e=>e.owned(p)),hn=pn(ue,e=>(p.autobuyers?.[e.id]??null)!==null||!!p.tierTickspeedAutobuyer?.[e.id]),gn=D>=1||J>0,Y=E>=1||D>=1,_n=g(p),X=[...Jt.filter(e=>e.id===`automation`?Y||un:Y||_n),...gn?[Qt]:[]],Z=X.some(e=>e.id===pt)?pt:X[0]?.id,Q=Me(X,Z,A,{inner:!0,dark:C.mode===`dark`}),vn=ne(p);(0,xt.useImperativeHandle)(i,()=>({cycleTab(){X.length<2||A(e=>{let t=X.findIndex(t=>t.id===e);return X[(Math.max(t,0)+1)%X.length].id})}}));let yn={kernels:gn&&vn&&`kernel upgrade available`,automation:Le(p)&&`automation perk available`,prestige:ie(p)&&`prestige perk available`},bn=({maxed:e,cost:t,ariaLabel:n,label:r,onClick:i,progressLabel:a,title:o})=>e?null:(0,k.jsx)(H,{ariaLabel:n,color:`#34d399`,cost:t,disabled:ot||T<t,icon:`⏫`,label:r??`${O(t)} PP`,onClick:i,points:T,progressLabel:a,title:o}),xn=e=>ve(p,e.id)?(0,k.jsxs)(x,{"aria-label":`Start challenge ${Ne(e)} to unlock ${e.target} speed upgrades${_t?` (disabled: another challenge is active)`:``}`,disabled:!!_t,onClick:()=>gt(e.id),title:`Complete challenge ${e.id} to unlock this automation's speed upgrades`,type:`button`,variant:`prestige`,children:[`🏁 `,e.id]}):(0,k.jsxs)(x,{"aria-label":`Challenge ${e.id} ${Ce(e).toLowerCase()}`,disabled:!0,title:Ce(e),type:`button`,variant:`prestige`,children:[`🔒 `,e.id]}),Sn=(e,t)=>{let n=Ie(e,t);return n&&!We(p,n.id)?n:null},Cn=ue.every(e=>{let t=p.autobuyerIntervalLevels?.[e.id]??0,n=p.tierTickspeedIntervalLevels?.[e.id]??0;return(p.autobuyers[e.id]??null)!==null&&!!p.tierTickspeedAutobuyer?.[e.id]&&t>=we(e.id)&&n>=a()&&!Sn(`tierTickspeed`,e.id)&&!Sn(`tierAutobuyer`,e.id)}),wn=()=>{let e=Oe(p),t=(e,t,n)=>{let r=Math.max(0,e.indexOf(t));return e[Math.min(e.length-1,Math.max(0,r+n))]},n=[{key:`targetPpExponent`,icon:`✦`,name:`Purge at PP`,options:Array.from({length:101},(e,t)=>t),label:e=>e===0?`Off`:`10^${e} PP`,details:`Auto Purge waits until a Purge would award at least this many PP. Needs Overflow mode (production must keep running past 1 Googol Bytes); the manual Purge always works.`},{key:`minSeconds`,icon:`⏳`,name:`Minimum time`,options:at,label:e=>e===0?`Off`:e>=3600?`${e/3600} h`:e>=60?`${e/60} min`:`${e} s`,details:`Auto Purge waits until this much time has passed since the last Purge, or Googol Bytes is reached, whichever is later.`},{key:`bestMultiplier`,icon:`📈`,name:`Best PP multiple`,options:Te,label:e=>e===0?`Off`:`×${e}`,details:`Auto Purge waits until a Purge would award at least this multiple of your best Purge award since the last Reboot. Needs Overflow mode.`}];return(0,k.jsx)(k.Fragment,{children:n.map(n=>{let r=e[n.key],i=t(n.options,r,-1),a=t(n.options,r,1);return(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`auto purge ${n.name.toLowerCase()} setting`,details:n.details,icon:n.icon,name:n.name,children:(0,k.jsxs)(Yt,{role:`group`,"aria-label":`${n.name} stepper`,children:[(0,k.jsx)(Zt,{"aria-label":`Decrease ${n.name}`,disabled:i===r,onClick:()=>S.setAutoPurgeSetting(n.key,i),type:`button`,children:`−`}),(0,k.jsx)(Xt,{"aria-label":`${n.name} value`,children:n.label(r)}),(0,k.jsx)(Zt,{"aria-label":`Increase ${n.name}`,disabled:a===r,onClick:()=>S.setAutoPurgeSetting(n.key,a),type:`button`,children:`+`})]})},n.key)})})},Tn=()=>(0,k.jsxs)(wt,{"aria-label":`automation firmware page`,children:[Y&&(0,k.jsxs)(N,{"aria-label":`global automation category`,children:[(0,k.jsx)(P,{children:`Global Automation`}),(0,k.jsx)(Et,{children:mn.map(e=>{let t=e.owned(p),n=e.enabled(p),r=Ge(p,e.key),i=p.automationIntervalLevels?.[e.key]??0,a=i>=Je(e.key),o=Be(e.key,i),s=Ie(`global`,e.key),c=s&&!We(p,s.id)?s:null;return(0,k.jsx)(U,{ariaLabel:`${e.name.toLowerCase()} row`,enabled:n,icon:e.icon,inlineAction:!0,label:e.name.replace(/^Auto /,``),lockedBadge:(0,k.jsx)(B,{current:E,milestone:it(e.key),progressLabel:`${e.name} unlock milestone progress`,subject:e.name,unit:`Purge`}),name:e.name,onToggle:()=>S[e.setEnabled](!n),owned:t,ownedAction:r?c?xn(c):bn({maxed:a,cost:o,ariaLabel:`Upgrade ${e.name} speed to level ${i+1} for ${O(o)} Purge Points — interval ×0.9`,onClick:()=>S.buyAutomationIntervalUpgrade(e.key),progressLabel:`${e.name} speed PP progress`,title:`Spend Purge Points to shorten this automation's interval by 10% (floor 10 ms); cost doubles each level`}):null,statusTitle:e.statusTitle?.(n),subText:r&&!a?en(Ee(p,e.key)*1e3):null,title:r&&a?`${e.name}: every ${$t(Ee(p,e.key)*1e3)} (max)`:void 0,toggleLabel:`${e.name} automation`},e.key)})}),p.autoPurge!=null&&wn()]}),Y&&(0,k.jsxs)(N,{"aria-label":`tier autobuyers category`,children:[(0,k.jsx)(P,{children:`Tier Autobuyers`}),Cn?(0,k.jsx)(Mt,{"aria-label":`tier autobuyer tiles`,role:`group`,children:ue.map((e,t)=>{let n=p.autobuyersEnabled?.[e.id]??!0,r=p.tierTickspeedAutobuyerEnabled?.[e.id]??!0,i=`${e.name}'s tickspeed autobuyer`,a=`${e.name}'s autobuyer`;return(0,k.jsxs)(Nt,{$on:n&&r,"aria-label":`${e.name} automation`,title:`${e.name}: tickspeed autobuyer and autobuyer fully upgraded`,children:[(0,k.jsx)(Pt,{$color:C.tierAccents[t%C.tierAccents.length],children:(0,k.jsx)(Dt,{tier:e})}),(0,k.jsxs)(Ft,{children:[(0,k.jsx)(y,{role:`img`,"aria-label":`${i} ${r?`active`:`paused`}`}),(0,k.jsx)(It,{$on:r,"aria-label":i,"aria-pressed":r,onClick:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!r),title:`${r?`Pause`:`Resume`} ${i}`,type:`button`,children:`⚙`}),(0,k.jsx)(y,{role:`img`,"aria-label":`${a} ${n?`active`:`paused`}`}),(0,k.jsx)(It,{$on:n,"aria-label":a,"aria-pressed":n,onClick:()=>S.setAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${a}`,type:`button`,children:`🤖`})]})]},e.id)})}):(0,k.jsxs)(At,{children:[(0,k.jsxs)(jt,{"aria-hidden":`true`,children:[(0,k.jsx)(`span`,{children:`Tier`}),(0,k.jsx)(`span`,{children:`⚙ Tickspeed`}),(0,k.jsx)(`span`,{children:`🤖 Buy`})]}),hn.map((e,t)=>{let n=(p.autobuyers[e.id]??null)!==null,r=p.autobuyersEnabled?.[e.id]??!0,i=Ue(e.id),o=p.autobuyerIntervalLevels?.[e.id]??0,s=o>=we(e.id),c=o>=He(e.id),l=n?Xe(p,e.id):1,u=Fe(o,e.id),d=p.tierTickspeedAutobuyer?.[e.id]??!1,f=p.tierTickspeedAutobuyerEnabled?.[e.id]??!0,m=p.tierTickspeedIntervalLevels?.[e.id]??0,h=m>=a(),te=ee(m,e.id),g=Sn(`tierTickspeed`,e.id),_=Sn(`tierAutobuyer`,e.id);return(0,k.jsxs)(kt,{$accent:C.tierAccents[t%C.tierAccents.length],"aria-label":`${e.name} automation`,children:[(0,k.jsx)(Dt,{tier:e}),(0,k.jsx)(U,{ariaLabel:`${e.name} tickspeed autobuyer`,enabled:f,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,k.jsx)(B,{current:E,milestone:ct(e.id),progressLabel:`${e.name} tickspeed autobuyer milestone progress`,subject:`${e.name}'s tickspeed autobuyer`,unit:`Purge`}),name:`${e.name}'s tickspeed autobuyer`,onToggle:()=>S.setTierTickspeedAutobuyerEnabled(e.id,!f),owned:d,ownedAction:g?xn(g):bn({maxed:h,cost:te,ariaLabel:`Upgrade ${e.name}'s tickspeed autobuyer speed to level ${m+1} for ${O(te)} Purge Points — interval ×0.9`,onClick:()=>S.buyTierTickspeedIntervalUpgrade(e.id),progressLabel:`${e.name} tickspeed autobuyer speed PP progress`,title:`Spend Purge Points to shorten this tier's tickspeed autobuyer interval by 10% (floor 10 ms); cost doubles each level`}),subText:d&&!h?en(me(p,e.id)*1e3):null,title:d&&h?`${e.name} tickspeed autobuyer: every ${$t(me(p,e.id)*1e3)} (max)`:void 0,toggleLabel:`${e.name}'s tickspeed autobuyer`}),(0,k.jsx)(U,{ariaLabel:`${e.name} autobuyer`,enabled:r,bare:!0,inlineAction:!0,label:``,narrow:!0,lockedBadge:(0,k.jsx)(B,{current:E,milestone:i,progressLabel:`${e.name} autobuyer unlock milestone progress`,subject:`${e.name}'s autobuyer`,unit:`Purge`}),name:`${e.name}'s autobuyer`,onToggle:()=>S.setAutobuyerEnabled(e.id,!r),owned:n,ownedAction:_?xn(_):bn({maxed:s,cost:u,ariaLabel:c?`Upgrade ${e.name}'s autobuyer to level ${o+1} for ${O(u)} Purge Points — doubles levels bought per attempt to up to ${l*2}`:`Upgrade ${e.name}'s autobuyer speed to level ${o+1} for ${O(u)} Purge Points — interval ×0.9`,label:void 0,onClick:()=>S.buyAutobuyerIntervalUpgrade(e.id),progressLabel:`${e.name} autobuyer speed PP progress`,title:c?`At the 10 ms floor, each further level doubles how many full levels one autobuyer attempt can buy (as many as are affordable, at least one); cost keeps rising`:`Spend Purge Points to shorten this autobuyer's purchase interval by 10% (floor 10 ms); past the floor, levels double how many levels it buys per attempt`}),subText:n&&!s?l>1?`×${l}`:en(Ke(p,e.id)*1e3):null,title:n&&s?`${e.name} autobuyer: every ${$t(Ke(p,e.id)*1e3)} · ${l}/buy (max)`:void 0,toggleLabel:`${e.name}'s autobuyer`})]},e.id)})]})]}),un&&(0,k.jsxs)(N,{"aria-label":`power automation category`,children:[(0,k.jsx)(P,{children:`Power Automation`}),(0,k.jsxs)(Et,{children:[un&&(0,k.jsx)(U,{ariaLabel:`auto-charge row`,enabled:dn,icon:`🔌`,inlineAction:!0,label:`Charge`,name:`Auto-charge`,onToggle:()=>S.setComputeAutoChargeEnabled(!dn),owned:!0,statusTitle:dn?`Auto-charge starts timed reserve charges on its own`:`Auto-charge is paused — no new automatic charge starts until resumed (instant charge-ups still work)`,title:`Bought per tier on Power; pause or resume all of them here`,toggleLabel:`Auto-charge`}),(0,k.jsx)(U,{ariaLabel:`auto boost row`,enabled:fn,icon:`🤖`,inlineAction:!0,label:`Boost`,name:`Auto Boost`,onToggle:()=>S.setComputeAutoBoostEnabled(!fn),owned:!0,statusTitle:fn?`Each time you log in with no Boost running, Auto Boost starts a 10-hour Eco Boost from your highest automated Power tier`:`Auto Boost is paused`,title:`Automatic once any tier's Auto-charge is bought on Power; pause it here`,toggleLabel:`Auto Boost`}),(0,k.jsxs)(Ot,{"aria-label":`compute auto boost`,style:{gridColumn:`1 / -1`},children:[(0,k.jsx)(Rt,{children:(0,k.jsx)(Ht,{children:`Preset for spent Sprint rewards`})}),(0,k.jsx)(vt,{onChange:S.setComputeAutoBoostType,value:p.intro.computeAutoBoostType??`standard`})]})]})]}),p.computeFlops?.pageUnlocked&&(0,k.jsxs)(N,{"aria-label":`compute autobuyers category`,children:[(0,k.jsx)(P,{children:`Compute Autobuyers`}),(0,k.jsx)(Mt,{"aria-label":`compute autobuyer tiles`,role:`group`,children:l.map(e=>{let t=(p.computeFlopsAutobuyers?.[e.id]??null)!==null,n=p.computeFlopsAutobuyersEnabled?.[e.id]??!0,r=`${e.name} (${e.outputLabel}) autobuyer`,i=st(e.id);return(0,k.jsxs)(Nt,{$on:t&&n,"aria-label":`${e.name} · ${e.outputLabel} autobuyer`,children:[(0,k.jsx)(Pt,{$dimmed:!t,children:(0,k.jsx)(Dt,{tier:e})}),t?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(y,{role:`img`,"aria-label":`${r} ${n?`active`:`paused`}`}),(0,k.jsx)(It,{$on:n,"aria-label":r,"aria-pressed":n,onClick:()=>S.setComputeFlopsAutobuyerEnabled(e.id,!n),title:`${n?`Pause`:`Resume`} ${r}`,type:`button`,children:n?`on`:`paused`})]}):(0,k.jsx)(Lt,{children:(0,k.jsx)(B,{current:D,display:`🔒 R${i}`,milestone:i,progressLabel:`${e.name} (${e.outputLabel}) autobuyer unlock milestone progress`,subject:`${e.name} (${e.outputLabel}) autobuyer`,unit:`Reboot`})})]},e.id)})})]})]}),En=()=>(0,k.jsxs)(wt,{"aria-label":`prestige firmware page`,children:[Y&&(0,k.jsxs)(N,{"aria-label":`purge points category`,children:[(0,k.jsx)(P,{children:`Purge Points`}),[[p.prestigeSpeedBonusUnlocked?null:1,(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`speed bonus upgrade`,details:`Adds 10% of base Factory production per completed Purge: ×1.1 after one, ×2 after ten, ×11 after 100. One-time purchase.`,icon:`🚀`,name:`Speed bonus`,value:p.prestigeSpeedBonusUnlocked?`Production ×${tn(zt)}`:`Production ×1 → ×${tn(zt)}`,children:p.prestigeSpeedBonusUnlocked?(0,k.jsx)(V,{icon:`🚀`,name:`Speed bonus`}):(0,k.jsx)(H,{ariaLabel:`Unlock speed bonus for 1 Purge Points`,color:`#38bdf8`,cost:1,disabled:!Tt,icon:`🔓`,label:`${O(1)} PP`,onClick:S.buyPrestigeSpeedBonus,points:T,progressLabel:`Speed bonus unlock PP progress`})},`speed`)],[F,(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sleep mode upgrade`,details:`Longest time away simulated when you come back (at 50% speed past 10 min). Each level adds ${Gt}: ${be.map(e=>O(e)).join(` / `)} PP, up to ${W(86400)}.`,icon:`😴`,name:`Sleep mode`,value:F===null?`Time away: up to ${Ut}`:`Time away: up to ${Ut} → ${Wt}`,children:F===null?(0,k.jsx)(V,{icon:`😴`,name:`Sleep mode`,title:`Sleep mode at its maximum`}):(0,k.jsx)(H,{ariaLabel:`Buy Sleep mode level ${Vt+1} for ${O(F)} Purge Points — +${Gt} of time away`,color:`#a78bfa`,cost:F,disabled:T<F,icon:`⏫`,label:`${O(F)} PP`,onClick:S.buySleepModeCapUpgrade,points:T,progressLabel:`Sleep mode upgrade PP progress`})},`sleep`)],[M,(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`compression upgrade`,details:`Past 1 Googol Bytes, each extra digit of your balance earns more Purge Points. Each level halves the digits needed per PP until 1, then doubles PP per digit. Costs 10, 100, 1,000… PP.`,icon:`✦`,name:`Compression`,value:nn(j),children:(0,k.jsx)(H,{ariaLabel:`Buy Compression level ${j+1} for ${O(M)} Purge Points — ${j<6?`halves powers needed per PP`:`doubles PP per power`}`,color:`#fbbf24`,cost:M,disabled:!yt,icon:`⏫`,label:`${O(M)} PP`,onClick:S.buyPrestigeDoublePp,points:T,progressLabel:`Compression upgrade PP progress`})},`compression`)],[R,(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`scale up head start upgrade`,details:`Start the next normal Factory run with your first Scale Ups already completed, including their production bonuses. Applies after Purge, Restart, Overclock or Reboot. Does not apply inside challenges or Sprints. Each level adds one, up to ten.`,icon:`⏩`,name:`Scale Up Head Start`,value:L?`${L} completed at start`:`Skip the first Scale Up`,children:R===null?(0,k.jsx)(V,{icon:`⏩`,name:`Scale Up Head Start`}):(0,k.jsx)(H,{ariaLabel:`Buy Scale Up Head Start level ${L+1} for ${O(R)} Purge Points`,color:C.mode===`dark`?`#a78bfa`:`#6d28d9`,cost:R,disabled:!o(p),icon:`⏩`,label:`${O(R)} PP`,onClick:S.buyScaleUpHeadStart,points:T,progressLabel:`Scale Up Head Start PP progress`})},`head-start`)],[K,(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`purge dividend upgrade`,details:`Earn a share of your best Purge PP per second. Each credit covers the time of your shortest Purge, and repeats at that interval. Each upgrade adds 10 percentage points, up to 100%. Normal manual, automatic, and offline-assisted Purges set both records. Challenge and event runs do not count.`,icon:`📈`,name:`Purge Dividend`,value:`${sn(Math.max(1,z))}% · ${cn}`,children:K===null?(0,k.jsx)(V,{icon:`📈`,name:`Purge Dividend`}):(0,k.jsx)(H,{ariaLabel:`Buy Purge Dividend ${sn(rn)}% for ${O(K)} Purge Points`,color:`#22c55e`,cost:K,disabled:!ut(p),icon:`🔓`,label:`${O(K)} PP`,onClick:S.buyPurgeDividend,points:T,progressLabel:`Purge Dividend unlock PP progress`})},`dividend`)],[p.cacheWarmUnlocked?null:20,(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`cache warm upgrade`,details:`Every Purge, Scale Up, Overclock, challenge exit and Reboot starts with level 1 already complete, free, for the tier of your highest unlocked Storage pool, disks or not (now ${I.name}). One-time purchase, permanent. Not applied inside challenges.`,icon:`🔥`,name:`Cache Warm`,value:p.cacheWarmUnlocked?`Runs start with ${I.symbol} level 1 done`:`Start runs with ${I.symbol} level 1 done`,children:p.cacheWarmUnlocked?(0,k.jsx)(V,{icon:`🔥`,name:`Cache Warm`}):(0,k.jsx)(H,{ariaLabel:`Unlock Cache Warm for 20 Purge Points`,color:`#f97316`,cost:20,disabled:!Kt,icon:`🔓`,label:`${O(20)} PP`,onClick:S.buyCacheWarm,points:T,progressLabel:`Cache Warm unlock PP progress`})},`cache`)],[p.playtimeBonusUnlocked?null:100,(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`playtime bonus upgrade`,details:`+1% production per hour of active play. Offline, hidden-tab and background time don't count. One-time purchase, permanent.`,icon:`⏱`,name:`Playtime bonus`,value:p.playtimeBonusUnlocked?`Production ×${tn(ln)}`:`+1% production per hour played`,children:p.playtimeBonusUnlocked?(0,k.jsx)(V,{icon:`⏱`,name:`Playtime bonus`}):(0,k.jsx)(H,{ariaLabel:`Unlock playtime bonus for 100 Purge Points`,color:`#38bdf8`,cost:100,disabled:!Bt,icon:`🔓`,label:`${O(100)} PP`,onClick:S.buyPlaytimeBonus,points:T,progressLabel:`Playtime bonus unlock PP progress`})},`playtime`)]].sort(([e],[t])=>(e??1/0)-(t??1/0)).map(([,e])=>e),(p.autoPurge!=null||ke(p))&&(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`overflow mode unlock`,details:`Keep earning past 1 Googol Bytes without freezing; Purge whenever you choose to claim PP. Unlocks when Auto Purge's interval reaches 1 s or less.`,icon:`♾`,name:`Overflow mode`,value:ke(p)?null:`Keep producing past 1 Googol Bytes`,children:ke(p)?(0,k.jsx)(V,{icon:`♾`,name:`Overflow mode`}):(0,k.jsx)(qt,{$color:C.color.disabled,$dimmed:!0,"aria-label":`Overflow mode locked`,title:`Unlocks when Auto Purge's interval reaches 1 s or less`,children:`♾ 🔒`})})]}),(0,k.jsxs)(N,{"aria-label":`purchasing category`,children:[(0,k.jsx)(P,{children:`Purchasing`}),(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy mode toggle`,details:`Bytes (default): each Factory Buy fills as many units as you can afford, up to the end of the current level. Bits: each Buy purchases exactly one unit (it overrides Buy max for the Buy button). Autobuyers follow the mode at the same interval, so in Bits they buy one unit per attempt — a level takes several times longer. The choice is per device.`,icon:`🛒`,name:`Buy mode`,children:(0,k.jsx)(ht,{game:r})}),(_n||Y)&&(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`buy max toggle`,details:`When on, each purchase buys as many levels as you can afford. Factory tiers buy full levels only — a partly bought level takes its own click. Unlocked by the Click fast, buy max achievement; the switch is per device.`,icon:`⏭`,name:`Buy max`,value:g(p)?null:`Locked: earn the Click fast, buy max achievement`,children:g(p)?(0,k.jsx)(ft,{game:r}):null})]}),ge(p)&&ye(p)&&(0,k.jsxs)(N,{"aria-label":`sprint rewards category`,children:[(0,k.jsx)(P,{children:`Sprints`}),(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`sprint reward choice row`,details:`What a booster reward from a Daily or Weekly Sprint does when its tier has room: Ask each time, Store it as a unit, or Spend it at once as a boost on your Auto Boost preset. A full tier always spends it.`,icon:`🎁`,name:`Rewards`,children:(0,k.jsx)(bt,{onChange:S.setTrialRewardChoice,value:t(p)})})]})]}),Dn=({ariaLabel:e,cost:t,disabled:n,onClick:r,progressLabel:i})=>(0,k.jsx)(H,{ariaLabel:e,color:`#a78bfa`,cost:t,disabled:n,icon:`🏷️`,label:`${O(t)} ${t===1?`Kernel`:`Kernels`}`,onClick:r,points:J,progressLabel:i}),$=e=>`${O(e*100)}%/s`,On=()=>{let t=p.hyperscalerCount??0,n=Se(p,`hyperscalerEfficiency`),r=le(p,`hyperscalerEfficiency`),i=nt,a=e=>i+e*lt,o=je(`hyperscalerEfficiency`,n),s=Se(p,`eonAmplifier`),c=le(p,`eonAmplifier`),l=je(`eonAmplifier`,s),u=!!p.eonsUpgrades?.autoHyperscalerUnlocked,d=p.eonsUpgrades?.autoHyperscalerEnabled??!0,f=fe(t);return(0,k.jsx)(wt,{children:(0,k.jsxs)(N,{"aria-label":`kernels category`,children:[(0,k.jsx)(P,{children:`Kernels`}),(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler upgrade`,details:`Each hyperscaler adds ${$(a(n))} per second to every Factory tier's Flops boost until the next Purge, Scale Up or Overclock. Hyperscalers are permanent and survive Purge and Reboot; the boost they have built resets with it.`,icon:`☁`,name:`Hyperscaler`,value:`${t} owned · +${$(a(n))} each`,children:Dn({ariaLabel:`Buy hyperscaler for ${O(f)} Kernels`,cost:f,disabled:!de(p),onClick:S.buyHyperscaler,progressLabel:`Hyperscaler Kernel progress`})}),(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`hyperscaler efficiency upgrade`,details:`Each level adds ${$(lt)} per second to every hyperscaler. Level ${n} of ${h.hyperscalerEfficiency.maxLevel}.`,icon:`⚙`,name:`Hyperscaler efficiency`,value:r?`Level ${n} (max)`:`+${$(a(n))} → +${$(a(n+1))} each`,children:r?(0,k.jsx)(V,{icon:`⚙`,name:`Hyperscaler efficiency`}):Dn({ariaLabel:`Buy hyperscaler efficiency for ${O(o)} Kernels`,cost:o,disabled:!v(p,`hyperscalerEfficiency`),onClick:()=>S.buyEonUpgrade(`hyperscalerEfficiency`),progressLabel:`Hyperscaler efficiency Kernel progress`})}),(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`kernel amplifier upgrade`,details:`Each level multiplies the Kernels a Reboot awards by 10. Level ${s} of ${h.eonAmplifier.maxLevel}.`,icon:`🔆`,name:`Kernel amplifier`,value:c?`${O(et(p))} Kernels per Reboot (max)`:`${O(et(p))} → ${O(et({...p,eonsUpgrades:{...p.eonsUpgrades,eonAmplifierLevel:s+1}}))} Kernels per Reboot`,children:c?(0,k.jsx)(V,{icon:`🔆`,name:`Kernel amplifier`}):Dn({ariaLabel:`Buy kernel amplifier for ${O(l)} Kernels`,cost:l,disabled:!v(p,`eonAmplifier`),onClick:()=>S.buyEonUpgrade(`eonAmplifier`),progressLabel:`Kernel amplifier Kernel progress`})}),(0,k.jsx)(G,{onOpen:S?.recordTitleDescriptionOpened,ariaLabel:`auto hyperscaler upgrade`,details:`Buys a hyperscaler automatically whenever you can afford one. Pause it to keep Kernels for other upgrades. One-time purchase, permanent.`,icon:`🤖`,name:`Auto Hyperscaler`,value:u?null:`Buys hyperscalers for you`,children:u?(0,k.jsx)(e,{$on:d,"aria-label":`Auto Hyperscaler`,"aria-pressed":d,onClick:()=>S.setAutoHyperscalerEnabled(!d),title:`${d?`Pause`:`Resume`} Auto Hyperscaler`}):Dn({ariaLabel:`Unlock Auto Hyperscaler for 100 Kernels`,cost:100,disabled:!te(p),onClick:S.buyAutoHyperscaler,progressLabel:`Auto Hyperscaler Kernel progress`})})]})})},kn=Z!==`automation`,An=e=>({automation:Tn,prestige:En,kernels:On})[e]?.(),jn=d?n(p):null,Mn=(e,t=!1)=>{let n=X.find(t=>t.id===e);if(!n)return null;let r=t=>{let n=Ve(X,e,t);return n&&{...n,title:n.label}},i=X.findIndex(t=>t.id===e),a={currentAttention:jn[e],previousAttention:se(jn,X.slice(0,i).map(e=>e.id)),nextAttention:se(jn,X.slice(i+1).map(e=>e.id)),previous:r(-1),next:r(1),onNavigate:t?void 0:Q.navigateAdjacent,focusSource:!t&&Q.keyboardLanding?.id===e?Q.keyboardLanding.source:null,clearFocus:Q.clearKeyboardLanding};return(0,k.jsx)(c.Provider,{value:a,children:(0,k.jsxs)(`div`,{"data-firmware-screen":!0,children:[(0,k.jsx)(u,{title:n.label,icon:n.icon,children:e===`kernels`?(0,k.jsxs)(b,{"aria-label":`kernels display`,children:[`⏻ `,O(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,k.jsxs)(b,{"aria-label":`purge points display`,children:[`✦ `,O(T),` PP`]})}),An(e),t&&(0,k.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]})})};return(0,k.jsx)(rt,{enabled:s&&kn,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,k.jsxs)(St,{ref:Q.ref,"data-swipe-views":Q.enabled?!0:void 0,children:[d?(0,k.jsx)(xe,{swipe:Q,renderPreview:e=>Mn(e,!0),children:Mn(Z)}):(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(u,{title:`Firmware Upgrades`,children:Z===`kernels`&&gn?(0,k.jsxs)(b,{"aria-label":`kernels display`,children:[`⏻ `,O(J),` `,J===1?`Kernel`:`Kernels`]}):Y&&(0,k.jsxs)(b,{"aria-label":`purge points display`,children:[`✦ `,O(T),` PP`]})}),(0,k.jsx)(Re,{label:`firmware view`,onChange:A,tabs:X.map(e=>({...e,adornment:yn[e.id]&&(0,k.jsx)(Ct,{"aria-label":yn[e.id]})})),value:Z}),(0,k.jsx)(xe,{swipe:Q,renderPreview:e=>(0,k.jsxs)(k.Fragment,{children:[An(e),(0,k.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),children:An(Z)})]}),(0,k.jsx)(Ae,{swipe:Q,inset:`var(--tens-page-indicator-bottom, 12px)`}),(0,k.jsx)(dt,{def:mt?pe.find(e=>e.id===mt):null,onCancel:()=>gt(null),onConfirm:()=>{S.enterChallenge(mt),gt(null)},state:p})]})})};export{Qt as KERNELS_TAB,Jt as PERKS_TABS,q as default};