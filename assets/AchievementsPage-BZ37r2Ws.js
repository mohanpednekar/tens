import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{B as t,Cn as n,G as r,H as i,Jt as a,R as o,Sn as s,U as c,W as l,_n as u,_r as d,bn as f,ea as p,gr as m,hi as h,ia as g,ii as _,li as v,mi as y,pi as b,ra as ee,ta as te,vn as x,vr as S,wn as ne,xn as C,yn as re,z as ie,zn as ae}from"./index-CUuQVPV9.js";var w=e(g(),1),T=v(),oe=`tens2dkwebq7ylr3x.onion`,se=p.div`
  background: linear-gradient(145deg, #1c122b, ${c.surface});
  border: 2px dotted ${c.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${c.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ce=p.button`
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
  &:focus-visible { outline: 2px solid ${c.accent}; }
  color: ${c.textFaint};
  font-size: 0.75rem;
`,le=p.span`
  color: ${c.text};
  font-size: 0.75rem;
`,ue=p.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,de=p.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,fe=p.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,pe=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,me=p(o)`
  gap: 0.4rem;
`,he=p(o)`
  gap: 0.35rem;
`,ge=p.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,_e=p.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ve=p.span`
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
`,ye=p.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,E=p.button`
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
`,be=p(E)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,xe=p.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,Se=p.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,Ce=p.div`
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
`,D=p.span`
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
`,we=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,O=p.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,k=p(O)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,A=p.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Te=p(A)`
  margin-left: 0.5em;
`,j={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},M=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,T.jsxs)(o?k:O,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,T.jsx)(A,{"aria-hidden":o||void 0,"aria-label":o?void 0:j[e].label,role:o?void 0:`img`,children:j[e].glyph}),a]})},N={earned:`✓`,open:`○`,hidden:`🔒`},Ee=p(A)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,De=({state:e})=>(0,T.jsx)(Ee,{$earned:e===`earned`,"aria-hidden":`true`,children:N[e]}),Oe=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ke=p.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ae=p(E)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,je=p.span`
  color: ${e=>e.theme.color.textMuted};
`,Me=p.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,Ne=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Pe=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&d(e,r.id)),Fe=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),P=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},F=e=>e>5?10:14,Ie=p.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${F(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Le=p.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Re=p.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,ze=p.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Be=p(E)`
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
`,Ve=p.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,I=p.span`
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
`,L=p.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,R=(e,t,n)=>{let r=f(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},He=e=>{let t=[],n={};return e.forEach(e=>{let r=h[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Ue=3,We=(e,t)=>t.filter(t=>!t.secret&&!d(e,t.id)&&S(e,t)).map(t=>({def:t,progress:f(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Ue),z=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!d(t,e.id)),i=e.levels.filter(e=>d(t,e.id)).length;return(0,T.jsx)(Ie,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,T.jsx)(Re,{$state:d(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},B=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,V=p.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,H=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,Ge=p.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,U=({def:e,onOpenManual:t})=>(0,T.jsx)(_,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ke=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=d(t,e.id),o=a?null:R(t,e,!1),s=C(e);return(0,T.jsxs)(B,{"aria-label":`${e.name} details`,children:[(0,T.jsxs)(V,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,T.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:P(x(e),o,e.progressLabel)}),s&&(0,T.jsx)(M,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s}),e.details&&r&&(0,T.jsx)(U,{def:e,onOpenManual:i})]})},qe=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>d(t,e.id)).length;return(0,T.jsxs)(B,{"aria-label":`${e.name} details`,children:[(0,T.jsxs)(V,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,T.jsx)(z,{entry:e,state:t}),e.levels.map((r,o)=>{let s=d(t,r.id),c=S(t,r),l=s?null:R(t,r,!1),u=!n&&C(r);return(0,T.jsxs)(H,{"aria-label":`${e.name} level ${o+1} ${c?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,T.jsxs)(Ge,{children:[(0,T.jsx)(De,{state:c?s?`earned`:`open`:`hidden`}),(0,T.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),c&&(0,T.jsx)(M,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:P(x(r),l,r.progressLabel)}),c&&u&&(0,T.jsx)(M,{earned:s,full:!0,kind:`reward`,label:`${r.name} reward ${s?`earned`:`pending`}`,children:u}),c&&r.details&&i&&(0,T.jsx)(U,{def:r,onOpenManual:a})]},r.id)}),n&&(0,T.jsxs)(M,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Je=({onChange:e})=>{let t=i(),n=(0,w.useRef)(e);return n.current=e,(0,w.useLayoutEffect)(()=>{n.current(t)},[t]),null},W=({game:e,onOpenManual:i,onOpenLeak:o,darkWeb:c=!1,tabletSinglePage:f=!1})=>{let{state:p,actions:g}=e,[_,v]=(0,w.useState)({}),k=(0,w.useRef)({}),[A,j]=(0,w.useState)({}),[N,Ee]=(0,w.useState)(null),F=(0,w.useRef)(null);(0,w.useLayoutEffect)(()=>{if(!N)return;let e=h[N.id],t=F.current?.querySelector(`[data-achievement-target="${N.id}"]`)??(e&&F.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[N]);let Ie=e=>{let t=h[e.id];v(t=>({...t,[e.group]:!0})),j(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ee({id:e.id})},[Re,Ue]=(0,w.useState)(!1),B=(e,t)=>e(e=>({...e,[t]:!e[t]})),V=(0,w.useRef)(!1),H=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!A[e]&&(g?.recordTitleDescriptionOpened?.(),c&&t&&o?.(e)),j(t=>!n||!V.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>h[e])),[e]:!0})},Ge=(e,t=!1)=>{A[e]||(g?.recordTitleDescriptionOpened?.(),c&&t&&o?.(e)),B(j,e)},U=ee(),W=!!i&&m(p,a[`achievements section`]),Ye=new Set(ae(p)),G=y.map(e=>({...e,members:b.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===c).filter(e=>!e.reveal||m(p,e.reveal)||e.members.some(e=>S(p,e))),K=c?G.reduce((e,t)=>e+t.members.length,0):0,q=c?G.reduce((e,t)=>e+t.members.filter(e=>d(p,e.id)).length,0):0,J=We(p,G.flatMap(e=>e.members)),Y=ne(p),X=G.reduce((e,t)=>e+u(p,t.id).bonus,0),Z=G.reduce((e,t)=>e+u(p,t.id).total,0),Xe=(0,T.jsxs)(ue,{ref:F,children:[c?(0,T.jsxs)(de,{children:[(0,T.jsxs)(r,{title:`Dark web`,children:[(0,T.jsx)(ce,{type:`button`,onClick:()=>{g?.recordEasterEgg?.(`darkWebAddressTapped`),Ue(!0)},children:oe}),(0,T.jsx)(le,{role:`status`,children:Re?`404 · Address not found.`:``}),(0,T.jsxs)(fe,{"aria-label":`secrets ${q} of ${K}`,children:[q,`/`,K,` leaks`]})]}),(0,T.jsx)(I,{$percent:K>0?Math.round(q/K*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,T.jsxs)(de,{children:[(0,T.jsx)(r,{title:`Achievements`,children:(0,T.jsxs)(fe,{children:[(0,T.jsxs)(`span`,{"aria-label":`total stars ${Y} of ${Z}${X>0?`, including ${X} bonus`:``}`,children:[Y,`/`,Z,` stars`]}),` · `,(0,T.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((re(p)-1)*100),`%`]})]})}),(0,T.jsx)(I,{$percent:Z>0?Math.round(Y/Z*100):0,$tone:`warn`,"aria-hidden":`true`})]}),J.length>0&&(0,T.jsxs)(me,{"aria-label":`up next`,children:[(0,T.jsx)(_e,{children:`Up next`}),J.map(({def:e,current:t,target:n})=>(0,T.jsxs)(Be,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ie(e),type:`button`,children:[(0,T.jsxs)(Ve,{children:[(0,T.jsx)(`strong`,{children:e.name}),(0,T.jsxs)(L,{$color:U.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,T.jsx)(Se,{"aria-hidden":`true`,children:`›`})]})]}),(0,T.jsx)(I,{$percent:Math.round(t/n*100)}),(0,T.jsx)(M,{kind:`requirement`,label:`${e.name} up next details`,children:s(e)})]},e.id))]}),(0,T.jsx)(pe,{"aria-label":`achievements page`,children:G.map(e=>{let t=e.members.filter(e=>d(p,e.id)).length,r=Ye.has(e.id),a=u(p,e.id),o=He(e.members),l=o.length===1&&o[0].levels?o[0]:null;k.current[e.id]??=t>0&&!r;let f=c||(_[e.id]??k.current[e.id]),m=r&&!f?null:[...e.members].reverse().find(e=>d(p,e.id)),h=`${t}/${e.members.length}${r&&a.bonus>0?` · +${a.bonus} star${a.bonus===1?``:`s`}`:``}`;return(0,T.jsxs)(he,{"aria-label":`${e.name} achievement group`,children:[!c&&(0,T.jsx)(ge,{children:(0,T.jsxs)(be,{"aria-expanded":f,"aria-label":`${e.name}${m?` · ${m.name}`:``} · ${h} group`,onClick:()=>v(t=>({...t,[e.id]:!f})),type:`button`,children:[(0,T.jsx)(xe,{children:e.name}),(0,T.jsxs)(ve,{children:[m&&(0,T.jsx)(ye,{"aria-label":`${e.name} latest ${m.name}`,children:m.name}),m&&(0,T.jsx)(`span`,{children:`\xA0·\xA0`}),(0,T.jsx)(L,{$color:r?U.color.good:U.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:h}),(0,T.jsx)(Se,{$open:f,"aria-hidden":`true`,children:`›`})]})]})}),!f&&t>0&&(0,T.jsx)(I,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),f&&o.map(t=>{if(t.levels){let r=t.levels.filter(e=>d(p,e.id)).length,a=t.levels.length,o=r===a,c=t.levels.find(e=>!d(p,e.id)),u=S(p,c),f=[...t.levels].reverse().find(e=>d(p,e.id))??t.levels[0],m=l?c?`Next: ${c.name}`:`All ${a} levels`:f.name,h=!l&&c&&c!==f?`Next: ${c.name}`:!l&&c?`Next`:``,g=c&&u?P(s(c),R(p,c,!1)):``,_=c&&(g||h!==`Next`)?[h,g].filter(Boolean).join(h===`Next`?`: `:` · `):null,v=n(t.levels[0])&&t.levels.every(e=>n(e)===n(t.levels[0]))?t.levels[0]:null,y=v&&(t.levels.every(e=>C(e)===C(v))?C(v):n(v)),b=o?v?[`Each level: ${n(v)}`]:Fe(t.levels.filter((e,n)=>!Pe(p,t.levels,n)).map(n).filter(Boolean)):[];return(0,T.jsx)(ie,{id:t.key,onOpenChange:H(t.key),open:!!A[t.key],title:l?e.name:t.name,children:e=>{let c=!e.wide&&e.open;return(0,T.jsxs)(Ce,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${r} of ${a}`,children:[(0,T.jsx)(D,{$earned:o,"aria-hidden":`true`,children:o?`✓`:l?r:`○`}),(0,T.jsxs)(we,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,T.jsxs)(ze,{children:[(0,T.jsx)(`span`,{style:{minWidth:0},children:(0,T.jsx)(E,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${m}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,T.jsx)(`strong`,{children:m})})}),(0,T.jsxs)(Le,{children:[!c&&(0,T.jsx)(z,{compact:!0,entry:t,state:p}),!l&&!o&&(0,T.jsxs)(L,{$color:U.color.textMuted,children:[r,`/`,a]})]})]}),c&&(0,T.jsx)(z,{entry:t,state:p}),!c&&_&&(0,T.jsx)(M,{kind:`requirement`,label:`${t.name} next requirement`,children:_}),!c&&b.length>0&&(0,T.jsx)(M,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:b.join(`, `)}),c&&t.levels.map((e,r)=>{let a=d(p,e.id),o=S(p,e),c=!!A[e.id],l=o?a?`earned`:`open`:`hidden`,u=a?null:R(p,e,!1),f=!v&&(c||!Pe(p,t.levels,r));return(0,T.jsxs)(Oe,{"aria-label":`${t.name} level ${r+1} ${o?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,T.jsx)(ke,{children:(0,T.jsxs)(O,{$oneLine:!0,style:{color:U.color.text,minWidth:0},children:[(0,T.jsx)(De,{state:l}),o?(0,T.jsxs)(E,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>Ge(e.id),type:`button`,children:[r+1,`. `,e.name]}):`${r+1}. ${e.name}`,o&&e.details&&W&&(0,T.jsx)(Ae,{"aria-label":`${e.name} in the Manual`,onClick:()=>i(e.id),type:`button`,children:`ⓘ`}),o&&!c&&(!a||!n(e))&&(0,T.jsxs)(je,{children:[(0,T.jsx)(Te,{"aria-label":`requirement`,role:`img`,children:`◎`}),P(s(e),u,e.progressLabel)]}),o&&!c&&a&&f&&n(e)&&(0,T.jsxs)(Me,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,T.jsx)(Te,{"aria-hidden":`true`,children:`🎁`}),n(e)]})]})}),o&&c&&(0,T.jsxs)(Ne,{children:[(0,T.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:P(x(e),u,e.progressLabel)}),C(e)&&(0,T.jsx)(M,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:C(e)})]})]},e.id)}),c&&v&&(0,T.jsxs)(M,{earned:r>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,y]})]}),e.wide&&e.render((0,T.jsx)(qe,{entry:t,manualOpen:W,onOpenManual:i,sharedBonus:v,sharedText:y,state:p}))]})}},t.key)}let{def:r}=t,a=d(p,r.id),o=r.secret&&!a,u=!o&&!S(p,r),f=(t=null)=>{let l=!t?.wide&&!!t?.open,d=o||u||a?null:R(p,r,!1),f=o?`???`:r.name,m=o||u?null:l?C(r):n(r),h=o||u||a&&!l&&m?``:P(l?x(r):s(r),d,r.progressLabel),g=m&&(a||l);return(0,T.jsxs)(Ce,{$selected:!!(t?.wide&&t.open),"aria-label":`${f} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,T.jsx)(D,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):u?(0,T.jsx)(D,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,T.jsx)(D,{"aria-hidden":`true`,children:o?`?`:`○`}),(0,T.jsxs)(we,{$earned:a,style:{flex:1,minWidth:0},children:[o||u?(0,T.jsx)(`strong`,{children:f}):(0,T.jsxs)(`span`,{children:[(0,T.jsx)(E,{"data-achievement-target":r.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${r.name} details`,onClick:t.toggle,type:`button`,children:(0,T.jsx)(`strong`,{children:f})}),r.details&&W&&(0,T.jsx)(Ae,{"aria-label":`${r.name} in the Manual`,onClick:()=>i(r.id),type:`button`,children:`ⓘ`})]}),h&&(0,T.jsx)(M,{full:l,kind:`requirement`,label:`${r.name} requirement`,children:h}),g&&(0,T.jsx)(M,{earned:a,full:l||c,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:m})]}),t?.wide&&t.render((0,T.jsx)(Ke,{def:r,groupName:e.name,manualOpen:W,onOpenManual:i,state:p}))]})};return o||u?(0,T.jsx)(w.Fragment,{children:f()},r.id):(0,T.jsx)(ie,{id:r.id,onOpenChange:H(r.id,a),open:!!A[r.id],title:r.name,children:f},r.id)})]},e.id)})})]});if(c)return(0,T.jsx)(te,{theme:l,children:(0,T.jsx)(se,{"data-dark-web-frame":!0,children:Xe})});let Q=J[0]&&(h[J[0].def.id]?.id??J[0].def.id),$=J[0]?.def.group;return(0,T.jsxs)(t,{defaultId:Q??null,enabled:f,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,T.jsx)(Je,{onChange:e=>{V.current=e,e&&Q&&_[$]!==!1&&(Object.entries(A).some(([e,t])=>t&&!h[e])||(v(e=>$ in e?e:{...e,[$]:!0}),j(e=>({...e,[Q]:!0}))))}}),Xe]})};export{oe as DARK_WEB_ADDRESS,W as default};