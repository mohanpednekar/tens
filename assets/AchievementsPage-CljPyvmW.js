import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{B as t,Bn as n,Cn as r,G as i,H as a,Jt as o,R as s,Sn as c,Tn as l,U as u,W as d,_i as f,_r as p,aa as m,bn as h,di as g,gi as _,hi as v,na as y,oa as b,oi as x,ra as ee,vn as S,vr as C,wn as w,xn as T,yn as E,yr as D,z as te}from"./index-C22D_Z86.js";var O=e(b(),1),k=g(),ne=`tens2dkwebq7ylr3x.onion`,re=y.div`
  background: linear-gradient(145deg, #1c122b, ${u.surface});
  border: 2px dotted ${u.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${u.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ie=y.button`
  background: none;
  border: 0;
  cursor: pointer;
  font: inherit;
  min-height: 44px;
  max-width: 100%;
  overflow-wrap: anywhere;
  padding: 0 0.5rem;
  text-decoration: underline dotted;
  text-underline-offset: 0.2em;
  &:focus-visible { outline: 2px solid ${u.accent}; }
  color: ${u.textFaint};
  font-size: 0.75rem;
`,ae=y.span`
  color: ${u.text};
  font-size: 0.75rem;
`,oe=y.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,se=y.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ce=y.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,le=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,ue=y(s)`
  gap: 0.4rem;
`,de=y(s)`
  gap: 0.35rem;
`,fe=y.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,pe=y.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=y.span`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-family: ${e=>e.theme.font.body};
  font-size: 0.82rem;
  font-weight: 400;
  justify-content: flex-end;
  letter-spacing: 0;
  min-width: 0;
  text-transform: none;
  white-space: nowrap;

  & > * {
    flex-shrink: 0;
  }
`,he=y.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,A=y.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  letter-spacing: inherit;
  min-height: 1.5rem;
  min-width: 1.5rem;
  padding: 0;
  text-align: left;
  text-transform: inherit;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,ge=y(A)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,_e=y.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ve=y.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,ye=y.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;
  /* The row whose details show in the side panel (wide iPad). */
  ${e=>e.$selected&&`box-shadow: inset 3px 0 0 ${e.theme.color.accent}; margin-left: -0.6rem; padding-left: 0.6rem;`}

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=y.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,be=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,M=y.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,N=y(M)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,P=y.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,xe=y(P)`
  margin-left: 0.5em;
`,F={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},I=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,k.jsxs)(o?N:M,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,k.jsx)(P,{"aria-hidden":o||void 0,"aria-label":o?void 0:F[e].label,role:o?void 0:`img`,children:F[e].glyph}),a]})},L={earned:`✓`,open:`○`,hidden:`🔒`},Se=y(P)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Ce=({state:e})=>(0,k.jsx)(Se,{$earned:e===`earned`,"aria-hidden":`true`,children:L[e]}),we=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Te=y.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ee=y(A)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,De=y.span`
  color: ${e=>e.theme.color.textMuted};
`,Oe=y.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,ke=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Ae=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&C(e,r.id)),je=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),R=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},z=e=>e>5?10:14,Me=y.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${z(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Ne=y.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Pe=y.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Fe=y.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ie=y(A)`
  align-items: stretch;
  color: ${e=>e.theme.color.text};
  display: flex;
  min-height: 44px;
  min-width: 0;
  width: 100%;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,Le=y.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,B=y.span`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
  overflow: hidden;

  &::after {
    background: ${e=>e.theme.color[e.$tone??`accent`]};
    content: '';
    display: block;
    height: 100%;
    width: ${e=>e.$percent}%;
  }
`,V=y.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,H=(e,t,n)=>{let r=T(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Re=e=>{let t=[],n={};return e.forEach(e=>{let r=f[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},ze=3,Be=(e,t)=>t.filter(t=>!t.secret&&!C(e,t.id)&&D(e,t)).map(t=>({def:t,progress:T(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,ze),U=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!C(t,e.id)),i=e.levels.filter(e=>C(t,e.id)).length;return(0,k.jsx)(Me,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,k.jsx)(Pe,{$state:C(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},W=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,G=y.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,K=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,Ve=y.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,q=({def:e,onOpenManual:t})=>(0,k.jsx)(x,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=C(t,e.id),o=a?null:H(t,e,!1),s=c(e);return(0,k.jsxs)(W,{"aria-label":`${e.name} details`,children:[(0,k.jsxs)(G,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,k.jsx)(I,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:R(E(e),o,e.progressLabel)}),s&&(0,k.jsx)(I,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s}),e.details&&r&&(0,k.jsx)(q,{def:e,onOpenManual:i})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>C(t,e.id)).length;return(0,k.jsxs)(W,{"aria-label":`${e.name} details`,children:[(0,k.jsxs)(G,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,k.jsx)(U,{entry:e,state:t}),e.levels.map((r,o)=>{let s=C(t,r.id),l=D(t,r),u=s?null:H(t,r,!1),d=!n&&c(r);return(0,k.jsxs)(K,{"aria-label":`${e.name} level ${o+1} ${l?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsxs)(Ve,{children:[(0,k.jsx)(Ce,{state:l?s?`earned`:`open`:`hidden`}),(0,k.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),l&&(0,k.jsx)(I,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:R(E(r),u,r.progressLabel)}),l&&d&&(0,k.jsx)(I,{earned:s,full:!0,kind:`reward`,label:`${r.name} reward ${s?`earned`:`pending`}`,children:d}),l&&r.details&&i&&(0,k.jsx)(q,{def:r,onOpenManual:a})]},r.id)}),n&&(0,k.jsxs)(I,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},We=({onChange:e})=>{let t=a(),n=(0,O.useRef)(e);return n.current=e,(0,O.useLayoutEffect)(()=>{n.current(t)},[t]),null},J=({game:e,onOpenManual:a,onOpenLeak:s,darkWeb:u=!1,tabletSinglePage:g=!1})=>{let{state:y,actions:b}=e,[x,T]=(0,O.useState)({}),N=(0,O.useRef)({}),[P,F]=(0,O.useState)({}),[L,Se]=(0,O.useState)(null),z=(0,O.useRef)(null);(0,O.useLayoutEffect)(()=>{if(!L)return;let e=f[L.id],t=z.current?.querySelector(`[data-achievement-target="${L.id}"]`)??(e&&z.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[L]);let Me=e=>{let t=f[e.id];T(t=>({...t,[e.group]:!0})),F(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Se({id:e.id})},[Pe,ze]=(0,O.useState)(!1),W=(e,t)=>e(e=>({...e,[t]:!e[t]})),G=(0,O.useRef)(!1),K=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!P[e]&&(b?.recordTitleDescriptionOpened?.(),u&&t&&s?.(e)),F(t=>!n||!G.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>f[e])),[e]:!0})},Ve=(e,t=!1)=>{P[e]||(b?.recordTitleDescriptionOpened?.(),u&&t&&s?.(e)),W(F,e)},q=m(),J=!!a&&p(y,o[`achievements section`]),Ge=new Set(n(y)),Y=_.map(e=>({...e,members:v.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===u).filter(e=>!e.reveal||p(y,e.reveal)||e.members.some(e=>D(y,e))),X=u?Y.reduce((e,t)=>e+t.members.length,0):0,Z=u?Y.reduce((e,t)=>e+t.members.filter(e=>C(y,e.id)).length,0):0,Q=Be(y,Y.flatMap(e=>e.members)),Ke=l(y),qe=Y.reduce((e,t)=>e+S(y,t.id).bonus,0),$=Y.reduce((e,t)=>e+S(y,t.id).total,0),Je=(0,k.jsxs)(oe,{ref:z,children:[u?(0,k.jsxs)(se,{children:[(0,k.jsxs)(i,{title:`Dark web`,children:[(0,k.jsx)(ie,{type:`button`,onClick:()=>{b?.recordEasterEgg?.(`darkWebAddressTapped`),ze(!0)},children:ne}),(0,k.jsx)(ae,{role:`status`,children:Pe?`404 · Address not found.`:``}),(0,k.jsxs)(ce,{"aria-label":`secrets ${Z} of ${X}`,children:[Z,`/`,X,` leaks`]})]}),(0,k.jsx)(B,{$percent:X>0?Math.round(Z/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,k.jsxs)(se,{children:[(0,k.jsx)(i,{title:`Achievements`,children:(0,k.jsxs)(ce,{children:[(0,k.jsxs)(`span`,{"aria-label":`total stars ${Ke} of ${$}${qe>0?`, including ${qe} bonus`:``}`,children:[Ke,`/`,$,` stars`]}),` · `,(0,k.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((h(y)-1)*100),`%`]})]})}),(0,k.jsx)(B,{$percent:$>0?Math.round(Ke/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Q.length>0&&(0,k.jsxs)(ue,{"aria-label":`up next`,children:[(0,k.jsx)(pe,{children:`Up next`}),Q.map(({def:e,current:t,target:n})=>(0,k.jsxs)(Ie,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Me(e),type:`button`,children:[(0,k.jsxs)(Le,{children:[(0,k.jsx)(`strong`,{children:e.name}),(0,k.jsxs)(V,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,k.jsx)(ve,{"aria-hidden":`true`,children:`›`})]})]}),(0,k.jsx)(B,{$percent:Math.round(t/n*100)}),(0,k.jsx)(I,{kind:`requirement`,label:`${e.name} up next details`,children:r(e)})]},e.id))]}),(0,k.jsx)(le,{"aria-label":`achievements page`,children:Y.map(e=>{let t=e.members.filter(e=>C(y,e.id)).length,n=Ge.has(e.id),i=S(y,e.id),o=Re(e.members),s=o.length===1&&o[0].levels?o[0]:null;N.current[e.id]??=t>0&&!n;let l=u||(x[e.id]??N.current[e.id]),d=n&&!l?null:[...e.members].reverse().find(e=>C(y,e.id)),f=`${t}/${e.members.length}${n&&i.bonus>0?` · +${i.bonus} star${i.bonus===1?``:`s`}`:``}`;return(0,k.jsxs)(de,{"aria-label":`${e.name} achievement group`,children:[!u&&(0,k.jsx)(fe,{children:(0,k.jsxs)(ge,{"aria-expanded":l,"aria-label":`${e.name}${d?` · ${d.name}`:``} · ${f} group`,onClick:()=>T(t=>({...t,[e.id]:!l})),type:`button`,children:[(0,k.jsx)(_e,{children:e.name}),(0,k.jsxs)(me,{children:[d&&(0,k.jsx)(he,{"aria-label":`${e.name} latest ${d.name}`,children:d.name}),d&&(0,k.jsx)(`span`,{children:`\xA0·\xA0`}),(0,k.jsx)(V,{$color:n?q.color.good:q.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${n?`, group complete`:``}`,style:{fontSize:`inherit`},children:f}),(0,k.jsx)(ve,{$open:l,"aria-hidden":`true`,children:`›`})]})]})}),!l&&t>0&&(0,k.jsx)(B,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),l&&o.map(t=>{if(t.levels){let n=t.levels.filter(e=>C(y,e.id)).length,i=t.levels.length,o=n===i,l=t.levels.find(e=>!C(y,e.id)),u=D(y,l),d=[...t.levels].reverse().find(e=>C(y,e.id))??t.levels[0],f=s?l?`Next: ${l.name}`:`All ${i} levels`:d.name,p=!s&&l&&l!==d?`Next: ${l.name}`:!s&&l?`Next`:``,m=l&&u?R(r(l),H(y,l,!1)):``,h=l&&(m||p!==`Next`)?[p,m].filter(Boolean).join(p===`Next`?`: `:` · `):null,g=w(t.levels[0])&&t.levels.every(e=>w(e)===w(t.levels[0]))?t.levels[0]:null,_=g&&(t.levels.every(e=>c(e)===c(g))?c(g):w(g)),v=o?g?[`Each level: ${w(g)}`]:je(t.levels.filter((e,n)=>!Ae(y,t.levels,n)).map(w).filter(Boolean)):[];return(0,k.jsx)(te,{id:t.key,onOpenChange:K(t.key),open:!!P[t.key],title:s?e.name:t.name,children:e=>{let l=!e.wide&&e.open;return(0,k.jsxs)(ye,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${n} of ${i}`,children:[(0,k.jsx)(j,{$earned:o,"aria-hidden":`true`,children:o?`✓`:s?n:`○`}),(0,k.jsxs)(be,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,k.jsxs)(Fe,{children:[(0,k.jsx)(`span`,{style:{minWidth:0},children:(0,k.jsx)(A,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${f}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:f})})}),(0,k.jsxs)(Ne,{children:[!l&&(0,k.jsx)(U,{compact:!0,entry:t,state:y}),!s&&!o&&(0,k.jsxs)(V,{$color:q.color.textMuted,children:[n,`/`,i]})]})]}),l&&(0,k.jsx)(U,{entry:t,state:y}),!l&&h&&(0,k.jsx)(I,{kind:`requirement`,label:`${t.name} next requirement`,children:h}),!l&&v.length>0&&(0,k.jsx)(I,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:v.join(`, `)}),l&&t.levels.map((e,n)=>{let i=C(y,e.id),o=D(y,e),s=!!P[e.id],l=o?i?`earned`:`open`:`hidden`,u=i?null:H(y,e,!1),d=!g&&(s||!Ae(y,t.levels,n));return(0,k.jsxs)(we,{"aria-label":`${t.name} level ${n+1} ${o?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsx)(Te,{children:(0,k.jsxs)(M,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,k.jsx)(Ce,{state:l}),o?(0,k.jsxs)(A,{"data-achievement-target":e.id,"aria-expanded":s,"aria-label":`${e.name} details`,onClick:()=>Ve(e.id),type:`button`,children:[n+1,`. `,e.name]}):`${n+1}. ${e.name}`,o&&e.details&&J&&(0,k.jsx)(Ee,{"aria-label":`${e.name} in the Manual`,onClick:()=>a(e.id),type:`button`,children:`ⓘ`}),o&&!s&&(!i||!w(e))&&(0,k.jsxs)(De,{children:[(0,k.jsx)(xe,{"aria-label":`requirement`,role:`img`,children:`◎`}),R(r(e),u,e.progressLabel)]}),o&&!s&&i&&d&&w(e)&&(0,k.jsxs)(Oe,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,k.jsx)(xe,{"aria-hidden":`true`,children:`🎁`}),w(e)]})]})}),o&&s&&(0,k.jsxs)(ke,{children:[(0,k.jsx)(I,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:R(E(e),u,e.progressLabel)}),c(e)&&(0,k.jsx)(I,{earned:i,full:!0,kind:`reward`,label:`${e.name} reward ${i?`earned`:`pending`}`,children:c(e)})]})]},e.id)}),l&&g&&(0,k.jsxs)(I,{earned:n>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,_]})]}),e.wide&&e.render((0,k.jsx)(Ue,{entry:t,manualOpen:J,onOpenManual:a,sharedBonus:g,sharedText:_,state:y}))]})}},t.key)}let{def:n}=t,i=C(y,n.id),o=n.secret&&!i,l=!o&&!D(y,n),d=(t=null)=>{let s=!t?.wide&&!!t?.open,d=o||l||i?null:H(y,n,!1),f=o?`???`:n.name,p=o||l?null:s?c(n):w(n),m=o||l||i&&!s&&p?``:R(s?E(n):r(n),d,n.progressLabel),h=p&&(i||s);return(0,k.jsxs)(ye,{$selected:!!(t?.wide&&t.open),"aria-label":`${f} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,k.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,k.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,k.jsx)(j,{"aria-hidden":`true`,children:o?`?`:`○`}),(0,k.jsxs)(be,{$earned:i,style:{flex:1,minWidth:0},children:[o||l?(0,k.jsx)(`strong`,{children:f}):(0,k.jsxs)(`span`,{children:[(0,k.jsx)(A,{"data-achievement-target":n.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${n.name} details`,onClick:t.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:f})}),n.details&&J&&(0,k.jsx)(Ee,{"aria-label":`${n.name} in the Manual`,onClick:()=>a(n.id),type:`button`,children:`ⓘ`})]}),m&&(0,k.jsx)(I,{full:s,kind:`requirement`,label:`${n.name} requirement`,children:m}),h&&(0,k.jsx)(I,{earned:i,full:s||u,kind:`reward`,label:`${n.name} reward ${i?`earned`:`pending`}`,children:p})]}),t?.wide&&t.render((0,k.jsx)(He,{def:n,groupName:e.name,manualOpen:J,onOpenManual:a,state:y}))]})};return o||l?(0,k.jsx)(O.Fragment,{children:d()},n.id):(0,k.jsx)(te,{id:n.id,onOpenChange:K(n.id,i),open:!!P[n.id],title:n.name,children:d},n.id)})]},e.id)})})]});if(u)return(0,k.jsx)(ee,{theme:d,children:(0,k.jsx)(re,{"data-dark-web-frame":!0,children:Je})});let Ye=Q[0]&&(f[Q[0].def.id]?.id??Q[0].def.id),Xe=Q[0]?.def.group;return(0,k.jsxs)(t,{defaultId:Ye??null,enabled:g,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,k.jsx)(We,{onChange:e=>{G.current=e,e&&Ye&&x[Xe]!==!1&&(Object.entries(P).some(([e,t])=>t&&!f[e])||(T(e=>Xe in e?e:{...e,[Xe]:!0}),F(e=>({...e,[Ye]:!0}))))}}),Je]})};export{ne as DARK_WEB_ADDRESS,J as default};