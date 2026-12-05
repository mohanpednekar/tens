import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Et as r,Go as i,Hs as a,Js as o,Ko as s,Ks as c,Kt as l,St as u,Tt as d,bt as f,di as p,fi as m,pi as h,qo as g,qs as _,t as v,wt as y,xt as b,yt as x}from"./StatCard-Buiopu9d.js";import{t as ee}from"./manualReveals-Djpdy-n2.js";var S=e(t(),1),C=a(),w={page:`#0d0a16`,surface:`#17122a`,surfaceRaised:`#1e1631`,surfaceSunken:`#241b3d`,border:`#3a2d5c`,borderStrong:`#4d3d78`,text:`#ece8ff`,textMuted:`#a89fc4`,textFaint:`#7a6f9a`,accent:`#b39bff`,warn:`#b39bff`,good:`#7ee0a3`},te=e=>({...e,color:{...e.color,...w},font:{...e.font,display:e.font.mono,body:e.font.mono}}),T=`tens2dkwebq7ylr3x.onion`,ne=c.div`
  background: linear-gradient(135deg, ${w.page} 0%, #1e1631 100%);
  border: 1px dashed ${w.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${w.text};
  font-family: ${e=>e.theme.font.mono};
  margin: calc(1.25rem + env(safe-area-inset-top)) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,re=c.span`
  color: ${w.textFaint};
  font-size: 0.75rem;
`,ie=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,E=c.header`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,D=c.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,O=c.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ae=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,oe=c(v)`
  gap: 0.4rem;
`,se=c(v)`
  gap: 0.35rem;
`,ce=c.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,le=c.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ue=c.span`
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
`,de=c.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=c.button`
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
`,fe=c(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,pe=c.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,A=c.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=c.span`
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
`,M=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,N=c.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,P=c.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,F=c(P)`
  margin-left: 0.5em;
`,I={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},L=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,C.jsxs)(N,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,C.jsx)(P,{"aria-label":I[e].label,role:`img`,children:I[e].glyph}),a]}),R={earned:`✓`,open:`○`,hidden:`🔒`},z=c(P)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,me=({state:e})=>(0,C.jsx)(z,{$earned:e===`earned`,"aria-hidden":`true`,children:R[e]}),he=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ge=c.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,B=c(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,_e=c.span`
  color: ${e=>e.theme.color.textMuted};
`,ve=c.span`
  color: ${e=>e.theme.color.good};
`,ye=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&m(e,r.id)),be=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=c.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${U(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,xe=c.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,G=c.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Se=c.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ce=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,we=c.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,K=c.span`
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
`,q=c.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,J=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Te=e=>{let t=[],n={};return e.forEach(e=>{let r=g[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Y=3,Ee=(e,t)=>t.filter(t=>!t.secret&&!m(e,t.id)&&h(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Y),De=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!m(t,e.id)),i=e.levels.filter(e=>m(t,e.id)).length;return(0,C.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,C.jsx)(G,{$state:m(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},X=({game:e,onOpenManual:t,darkWeb:a=!1})=>{let{state:c}=e,[u,g]=(0,S.useState)({}),v=(0,S.useRef)({}),[w,P]=(0,S.useState)({}),I=(e,t)=>e(e=>({...e,[t]:!e[t]})),R=o(),z=!!t&&p(c,ee[`achievements section`]),U=new Set(l(c)),W=s.map(e=>({...e,members:i.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===a).filter(e=>!e.reveal||p(c,e.reveal)||e.members.some(e=>h(c,e))),G=a?W.reduce((e,t)=>e+t.members.length,0):0,Y=a?W.reduce((e,t)=>e+t.members.filter(e=>m(c,e.id)).length,0):0,X=Ee(c,W.flatMap(e=>e.members)),Z=r(c),Oe=W.reduce((e,t)=>e+x(c,t.id).bonus,0),Q=W.reduce((e,t)=>e+x(c,t.id).total,0),$=(0,C.jsxs)(ie,{children:[a?(0,C.jsxs)(E,{children:[(0,C.jsxs)(D,{children:[(0,C.jsxs)(`h1`,{children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`🧅 `}),`Dark web`]}),(0,C.jsx)(re,{"aria-hidden":`true`,children:T}),(0,C.jsxs)(O,{"aria-label":`secrets ${Y} of ${G}`,children:[Y,`/`,G,` leaks`]})]}),(0,C.jsx)(K,{$percent:G>0?Math.round(Y/G*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,C.jsxs)(E,{children:[(0,C.jsxs)(D,{children:[(0,C.jsx)(`h1`,{children:`Achievements`}),(0,C.jsxs)(O,{children:[(0,C.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${Q}${Oe>0?`, including ${Oe} bonus`:``}`,children:[Z,`/`,Q,` stars`]}),` · `,(0,C.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((b(c)-1)*100),`%`]})]})]}),(0,C.jsx)(K,{$percent:Q>0?Math.round(Z/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,C.jsxs)(oe,{"aria-label":`up next`,children:[(0,C.jsx)(le,{children:`Up next`}),X.map(({def:e,current:t,target:n})=>(0,C.jsxs)(Ce,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,C.jsxs)(we,{children:[(0,C.jsx)(`strong`,{children:e.name}),(0,C.jsxs)(q,{$color:R.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,C.jsx)(K,{$percent:Math.round(t/n*100)}),(0,C.jsx)(L,{kind:`requirement`,label:`${e.name} up next details`,children:y(e)})]},e.id))]}),(0,C.jsx)(ae,{"aria-label":`achievements page`,children:W.map(e=>{let r=e.members.filter(e=>m(c,e.id)).length,i=U.has(e.id),o=x(c,e.id),s=Te(e.members),l=s.length===1&&s[0].levels?s[0]:null,p=[...e.members].reverse().find(e=>m(c,e.id));v.current[e.id]??=r>0&&!i;let _=a||(u[e.id]??v.current[e.id]),b=`${r}/${e.members.length}${i&&o.bonus>0?` · +${o.bonus} star${o.bonus===1?``:`s`}`:``}`;return(0,C.jsxs)(se,{"aria-label":`${e.name} achievement group`,children:[!a&&(0,C.jsx)(ce,{children:(0,C.jsxs)(fe,{"aria-expanded":_,"aria-label":`${e.name}${p?` · ${p.name}`:``} · ${b} group`,onClick:()=>g(t=>({...t,[e.id]:!_})),type:`button`,children:[(0,C.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,C.jsxs)(ue,{children:[p&&(0,C.jsx)(de,{"aria-label":`${e.name} latest ${p.name}`,children:p.name}),p&&(0,C.jsx)(`span`,{children:`\xA0·\xA0`}),(0,C.jsx)(q,{$color:i?R.color.good:R.color.textMuted,"aria-label":`${e.name} ${r} of ${e.members.length} earned${i?`, group complete`:``}`,style:{fontSize:`inherit`},children:b}),(0,C.jsx)(pe,{$open:_,"aria-hidden":`true`,children:`›`})]})]})}),!_&&r>0&&(0,C.jsx)(K,{$percent:Math.round(r/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),_&&s.map(e=>{if(e.levels){let r=e.levels.filter(e=>m(c,e.id)).length,i=e.levels.length,a=r===i,o=e.levels.find(e=>!m(c,e.id)),s=h(c,o),u=[...e.levels].reverse().find(e=>m(c,e.id))??e.levels[0],p=!!w[e.key],g=l?o?`Next: ${o.name}`:`All ${i} levels`:u.name,_=!l&&o&&o!==u?`Next: ${o.name}`:!l&&o?`Next`:``,v=o&&s?H(y(o),J(c,o,!1)):``,b=o&&(v||_!==`Next`)?[_,v].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=d(e.levels[0])&&e.levels.every(t=>d(t)===d(e.levels[0]))?e.levels[0]:null,ee=x&&(e.levels.every(e=>n(e)===n(x))?n(x):d(x)),S=a?x?[`Each level: ${d(x)}`]:be(e.levels.filter((t,n)=>!V(c,e.levels,n)).map(d).filter(Boolean)):[];return(0,C.jsxs)(A,{"aria-label":`${e.name} achievement level ${r} of ${i}`,children:[(0,C.jsx)(j,{$earned:a,"aria-hidden":`true`,children:a?`✓`:l?r:`○`}),(0,C.jsxs)(M,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,C.jsxs)(Se,{children:[(0,C.jsx)(`span`,{style:{minWidth:0},children:(0,C.jsx)(k,{"aria-expanded":p,"aria-label":`${g}, ${e.name} details`,onClick:()=>I(P,e.key),type:`button`,children:(0,C.jsx)(`strong`,{children:g})})}),(0,C.jsxs)(xe,{children:[!p&&(0,C.jsx)(De,{compact:!0,entry:e,state:c}),!l&&!a&&(0,C.jsxs)(q,{$color:R.color.textMuted,children:[r,`/`,i]})]})]}),p&&(0,C.jsx)(De,{entry:e,state:c}),!p&&b&&(0,C.jsx)(L,{kind:`requirement`,label:`${e.name} next requirement`,children:b}),!p&&S.length>0&&(0,C.jsx)(L,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:S.join(`, `)}),p&&e.levels.map((r,i)=>{let a=m(c,r.id),o=h(c,r),s=!!w[r.id],l=o?a?`earned`:`open`:`hidden`,u=a?null:J(c,r,!1),p=!x&&(s||!V(c,e.levels,i));return(0,C.jsxs)(he,{"aria-label":`${e.name} level ${i+1} ${o?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,C.jsx)(ge,{children:(0,C.jsxs)(N,{$oneLine:!0,style:{color:R.color.text,minWidth:0},children:[(0,C.jsx)(me,{state:l}),o?(0,C.jsxs)(k,{"aria-expanded":s,"aria-label":`${r.name} details`,onClick:()=>I(P,r.id),type:`button`,children:[i+1,`. `,r.name]}):`${i+1}. ${r.name}`,o&&r.details&&z&&(0,C.jsx)(B,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`}),o&&!s&&(!a||!d(r))&&(0,C.jsxs)(_e,{children:[(0,C.jsx)(F,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(y(r),u,r.progressLabel)]}),o&&!s&&a&&p&&d(r)&&(0,C.jsxs)(ve,{children:[(0,C.jsx)(F,{"aria-label":`reward`,role:`img`,children:`🎁`}),d(r)]})]})}),o&&s&&(0,C.jsxs)(ye,{children:[(0,C.jsx)(L,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:H(f(r),u,r.progressLabel)}),n(r)&&(0,C.jsx)(L,{earned:a,full:!0,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:n(r)})]})]},r.id)}),p&&x&&(0,C.jsxs)(L,{earned:r>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,ee]})]})]},e.key)}let{def:r}=e,i=m(c,r.id),a=r.secret&&!i,o=!a&&!h(c,r),s=!!w[r.id],u=a||o||i?null:J(c,r,!1),p=a?`???`:r.name,g=a||o?null:s?n(r):d(r),_=a||o||i&&!s&&g?``:H(s?f(r):y(r),u,r.progressLabel),v=g&&(i||s);return(0,C.jsxs)(A,{"aria-label":`${p} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,C.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):o?(0,C.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,C.jsx)(j,{"aria-hidden":`true`,children:a?`?`:`○`}),(0,C.jsxs)(M,{$earned:i,style:{flex:1,minWidth:0},children:[a||o?(0,C.jsx)(`strong`,{children:p}):(0,C.jsxs)(`span`,{children:[(0,C.jsx)(k,{"aria-expanded":s,"aria-label":`${r.name} details`,onClick:()=>I(P,r.id),type:`button`,children:(0,C.jsx)(`strong`,{children:p})}),r.details&&z&&(0,C.jsx)(B,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`})]}),_&&(0,C.jsx)(L,{full:s,kind:`requirement`,label:`${r.name} requirement`,children:_}),v&&(0,C.jsx)(L,{earned:i,full:s,kind:`reward`,label:`${r.name} reward ${i?`earned`:`pending`}`,children:g})]})]},r.id)})]},e.id)})})]});return a?(0,C.jsx)(_,{theme:te,children:(0,C.jsx)(ne,{children:$})}):$};export{T as DARK_WEB_ADDRESS,X as default};