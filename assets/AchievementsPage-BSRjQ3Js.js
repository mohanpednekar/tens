import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./react-DlmbjZJV.js";import{T as n,w as r,x as i}from"./index-CIEH-n70.js";import{At as a,Ei as o,Ft as s,It as c,Lt as l,Mt as u,Nt as d,Pt as f,Ti as p,as as m,fc as h,g,is as _,jt as v,mc as y,n as b,pc as x,rn as S,rs as C,wi as ee}from"./PageHeader-yQY6gMhl.js";import{t as te}from"./manualReveals-Aes3RlA8.js";var w=e(t(),1),T=g(),E=`tens2dkwebq7ylr3x.onion`,ne=h.div`
  background: linear-gradient(145deg, #1c122b, ${r.surface});
  border: 2px dotted ${r.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${r.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,re=h.button`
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
  &:focus-visible { outline: 2px solid ${r.accent}; }
  color: ${r.textFaint};
  font-size: 0.75rem;
`,ie=h.span`
  color: ${r.text};
  font-size: 0.75rem;
`,ae=h.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,D=h.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,oe=h.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,se=h.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,ce=h(i)`
  gap: 0.4rem;
`,le=h(i)`
  gap: 0.35rem;
`,ue=h.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,de=h.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,fe=h.span`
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
`,pe=h.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=h.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  letter-spacing: inherit;
  padding: 0;
  text-align: left;
  text-transform: inherit;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,me=h(O)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,he=h.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,ge=h.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,k=h.span`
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
`,A=h.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=h.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=h.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,N=h(M)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,T.jsxs)(j,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,T.jsx)(M,{"aria-label":P[e].label,role:`img`,children:P[e].glyph}),a]}),I={earned:`✓`,open:`○`,hidden:`🔒`},L=h(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,_e=({state:e})=>(0,T.jsx)(L,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),ve=h.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ye=h.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=h(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,be=h.span`
  color: ${e=>e.theme.color.textMuted};
`,xe=h.span`
  color: ${e=>e.theme.color.good};
`,Se=h.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,z=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&p(e,r.id)),Ce=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),B=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},V=e=>e>5?10:14,we=h.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${V(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Te=h.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,H=h.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ee=h.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=h(O)`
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
`,Oe=h.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,U=h.span`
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
`,W=h.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,G=(e,t,n)=>{let r=d(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ke=e=>{let t=[],n={};return e.forEach(e=>{let r=m[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Ae=3,je=(e,t)=>t.filter(t=>!t.secret&&!p(e,t.id)&&o(e,t)).map(t=>({def:t,progress:d(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Ae),Me=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!p(t,e.id)),i=e.levels.filter(e=>p(t,e.id)).length;return(0,T.jsx)(we,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,T.jsx)(H,{$state:p(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Ne=({game:e,onOpenManual:t,onOpenLeak:r,darkWeb:i=!1})=>{let{state:d,actions:h}=e,[g,M]=(0,w.useState)({}),P=(0,w.useRef)({}),[I,L]=(0,w.useState)({}),[V,we]=(0,w.useState)(null),H=(0,w.useRef)(null);(0,w.useLayoutEffect)(()=>{if(!V)return;let e=H.current?.querySelector(`[data-achievement-target="${V.id}"]`);e?.focus({preventScroll:!0}),e?.scrollIntoView?.({block:`center`,behavior:`instant`})},[V]);let Ae=e=>{let t=m[e.id];M(t=>({...t,[e.group]:!0})),L(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),we({id:e.id})},[Ne,Pe]=(0,w.useState)(!1),Fe=(e,t)=>e(e=>({...e,[t]:!e[t]})),K=(e,t=!1)=>{I[e]||(h?.recordTitleDescriptionOpened?.(),i&&t&&r?.(e)),Fe(L,e)},q=y(),Ie=!!t&&ee(d,te[`achievements section`]),Le=new Set(S(d)),J=_.map(e=>({...e,members:C.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===i).filter(e=>!e.reveal||ee(d,e.reveal)||e.members.some(e=>o(d,e))),Y=i?J.reduce((e,t)=>e+t.members.length,0):0,X=i?J.reduce((e,t)=>e+t.members.filter(e=>p(d,e.id)).length,0):0,Re=je(d,J.flatMap(e=>e.members)),Z=l(d),ze=J.reduce((e,t)=>e+a(d,t.id).bonus,0),Q=J.reduce((e,t)=>e+a(d,t.id).total,0),$=(0,T.jsxs)(ae,{ref:H,children:[i?(0,T.jsxs)(D,{children:[(0,T.jsxs)(b,{title:`Dark web`,children:[(0,T.jsx)(re,{type:`button`,onClick:()=>{h?.recordEasterEgg?.(`darkWebAddressTapped`),Pe(!0)},children:E}),(0,T.jsx)(ie,{role:`status`,children:Ne?`404 · Address not found.`:``}),(0,T.jsxs)(oe,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,T.jsx)(U,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,T.jsxs)(D,{children:[(0,T.jsx)(b,{title:`Achievements`,children:(0,T.jsxs)(oe,{children:[(0,T.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${Q}${ze>0?`, including ${ze} bonus`:``}`,children:[Z,`/`,Q,` stars`]}),` · `,(0,T.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((u(d)-1)*100),`%`]})]})}),(0,T.jsx)(U,{$percent:Q>0?Math.round(Z/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Re.length>0&&(0,T.jsxs)(ce,{"aria-label":`up next`,children:[(0,T.jsx)(de,{children:`Up next`}),Re.map(({def:e,current:t,target:n})=>(0,T.jsxs)(De,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ae(e),type:`button`,children:[(0,T.jsxs)(Oe,{children:[(0,T.jsx)(`strong`,{children:e.name}),(0,T.jsxs)(W,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,T.jsx)(he,{"aria-hidden":`true`,children:`›`})]})]}),(0,T.jsx)(U,{$percent:Math.round(t/n*100)}),(0,T.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:s(e)})]},e.id))]}),(0,T.jsx)(se,{"aria-label":`achievements page`,children:J.map(e=>{let n=e.members.filter(e=>p(d,e.id)).length,r=Le.has(e.id),l=a(d,e.id),u=ke(e.members),m=u.length===1&&u[0].levels?u[0]:null;P.current[e.id]??=n>0&&!r;let h=i||(g[e.id]??P.current[e.id]),_=r&&!h?null:[...e.members].reverse().find(e=>p(d,e.id)),y=`${n}/${e.members.length}${r&&l.bonus>0?` · +${l.bonus} star${l.bonus===1?``:`s`}`:``}`;return(0,T.jsxs)(le,{"aria-label":`${e.name} achievement group`,children:[!i&&(0,T.jsx)(ue,{children:(0,T.jsxs)(me,{"aria-expanded":h,"aria-label":`${e.name}${_?` · ${_.name}`:``} · ${y} group`,onClick:()=>M(t=>({...t,[e.id]:!h})),type:`button`,children:[(0,T.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,T.jsxs)(fe,{children:[_&&(0,T.jsx)(pe,{"aria-label":`${e.name} latest ${_.name}`,children:_.name}),_&&(0,T.jsx)(`span`,{children:`\xA0·\xA0`}),(0,T.jsx)(W,{$color:r?q.color.good:q.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:y}),(0,T.jsx)(he,{$open:h,"aria-hidden":`true`,children:`›`})]})]})}),!h&&n>0&&(0,T.jsx)(U,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),h&&u.map(e=>{if(e.levels){let n=e.levels.filter(e=>p(d,e.id)).length,r=e.levels.length,i=n===r,a=e.levels.find(e=>!p(d,e.id)),l=o(d,a),u=[...e.levels].reverse().find(e=>p(d,e.id))??e.levels[0],h=!!I[e.key],g=m?a?`Next: ${a.name}`:`All ${r} levels`:u.name,_=!m&&a&&a!==u?`Next: ${a.name}`:!m&&a?`Next`:``,y=a&&l?B(s(a),G(d,a,!1)):``,b=a&&(y||_!==`Next`)?[_,y].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=c(e.levels[0])&&e.levels.every(t=>c(t)===c(e.levels[0]))?e.levels[0]:null,S=x&&(e.levels.every(e=>f(e)===f(x))?f(x):c(x)),C=i?x?[`Each level: ${c(x)}`]:Ce(e.levels.filter((t,n)=>!z(d,e.levels,n)).map(c).filter(Boolean)):[];return(0,T.jsxs)(ge,{"aria-label":`${e.name} achievement level ${n} of ${r}`,children:[(0,T.jsx)(k,{$earned:i,"aria-hidden":`true`,children:i?`✓`:m?n:`○`}),(0,T.jsxs)(A,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,T.jsxs)(Ee,{children:[(0,T.jsx)(`span`,{style:{minWidth:0},children:(0,T.jsx)(O,{"aria-expanded":h,"aria-label":`${g}, ${e.name} details`,onClick:()=>K(e.key),type:`button`,children:(0,T.jsx)(`strong`,{children:g})})}),(0,T.jsxs)(Te,{children:[!h&&(0,T.jsx)(Me,{compact:!0,entry:e,state:d}),!m&&!i&&(0,T.jsxs)(W,{$color:q.color.textMuted,children:[n,`/`,r]})]})]}),h&&(0,T.jsx)(Me,{entry:e,state:d}),!h&&b&&(0,T.jsx)(F,{kind:`requirement`,label:`${e.name} next requirement`,children:b}),!h&&C.length>0&&(0,T.jsx)(F,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:C.join(`, `)}),h&&e.levels.map((n,r)=>{let i=p(d,n.id),a=o(d,n),l=!!I[n.id],u=a?i?`earned`:`open`:`hidden`,m=i?null:G(d,n,!1),h=!x&&(l||!z(d,e.levels,r));return(0,T.jsxs)(ve,{"aria-label":`${e.name} level ${r+1} ${a?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,T.jsx)(ye,{children:(0,T.jsxs)(j,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,T.jsx)(_e,{state:u}),a?(0,T.jsxs)(O,{"data-achievement-target":n.id,"aria-expanded":l,"aria-label":`${n.name} details`,onClick:()=>K(n.id),type:`button`,children:[r+1,`. `,n.name]}):`${r+1}. ${n.name}`,a&&n.details&&Ie&&(0,T.jsx)(R,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),a&&!l&&(!i||!c(n))&&(0,T.jsxs)(be,{children:[(0,T.jsx)(N,{"aria-label":`requirement`,role:`img`,children:`◎`}),B(s(n),m,n.progressLabel)]}),a&&!l&&i&&h&&c(n)&&(0,T.jsxs)(xe,{children:[(0,T.jsx)(N,{"aria-label":`reward`,role:`img`,children:`🎁`}),c(n)]})]})}),a&&l&&(0,T.jsxs)(Se,{children:[(0,T.jsx)(F,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:B(v(n),m,n.progressLabel)}),f(n)&&(0,T.jsx)(F,{earned:i,full:!0,kind:`reward`,label:`${n.name} reward ${i?`earned`:`pending`}`,children:f(n)})]})]},n.id)}),h&&x&&(0,T.jsxs)(F,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]})]},e.key)}let{def:n}=e,r=p(d,n.id),a=n.secret&&!r,l=!a&&!o(d,n),u=!!I[n.id],h=a||l||r?null:G(d,n,!1),g=a?`???`:n.name,_=a||l?null:u?f(n):c(n),y=a||l||r&&!u&&_?``:B(u?v(n):s(n),h,n.progressLabel),b=_&&(r||u);return(0,T.jsxs)(ge,{"aria-label":`${g} achievement ${r?`earned`:`not yet earned`}`,children:[r?(0,T.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,T.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,T.jsx)(k,{"aria-hidden":`true`,children:a?`?`:`○`}),(0,T.jsxs)(A,{$earned:r,style:{flex:1,minWidth:0},children:[a||l?(0,T.jsx)(`strong`,{children:g}):(0,T.jsxs)(`span`,{children:[(0,T.jsx)(O,{"data-achievement-target":n.id,"aria-expanded":u,"aria-label":`${n.name} details`,onClick:()=>K(n.id,r),type:`button`,children:(0,T.jsx)(`strong`,{children:g})}),n.details&&Ie&&(0,T.jsx)(R,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`})]}),y&&(0,T.jsx)(F,{full:u,kind:`requirement`,label:`${n.name} requirement`,children:y}),b&&(0,T.jsx)(F,{earned:r,full:u||i,kind:`reward`,label:`${n.name} reward ${r?`earned`:`pending`}`,children:_})]})]},n.id)})]},e.id)})})]});return i?(0,T.jsx)(x,{theme:n,children:(0,T.jsx)(ne,{"data-dark-web-frame":!0,children:$})}):$};export{E as DARK_WEB_ADDRESS,Ne as default};