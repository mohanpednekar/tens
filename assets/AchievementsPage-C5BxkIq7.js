import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Et as r,Go as i,Hs as a,Js as o,Ko as s,Ks as c,Kt as l,St as u,Tt as d,bt as f,di as p,fi as m,pi as h,qo as g,t as _,wt as v,xt as y,yt as b}from"./StatCard-Buiopu9d.js";import{t as x}from"./manualReveals-Djpdy-n2.js";var S=e(t(),1),C=a(),w=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,T=c.header`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,E=c.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  justify-content: space-between;
`,ee=c.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,te=c.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`,ne=c(_)`
  gap: 0.4rem;
`,re=c.section`
  display: flex;
  flex-direction: column;
`,ie=c.h2`
  align-items: baseline;
  border-bottom: ${e=>e.$rule?`1px solid ${e.theme.color.border}`:`0`};
  color: ${e=>e.theme.color.text};
  display: flex;
  font-family: ${e=>e.theme.font.display};
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.06em;
  margin: 0 0 0.15rem;
  padding-bottom: 0.3rem;
  text-transform: uppercase;
`,ae=c.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,oe=c.span`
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
`,se=c.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,D=c.button`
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
`,ce=c(D)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,O=c.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,k=c.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.45rem 0;
`,A=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=c.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=c.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,N=c(M)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,C.jsxs)(j,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,C.jsx)(M,{"aria-label":P[e].label,role:`img`,children:P[e].glyph}),a]}),I={earned:`✓`,open:`○`,hidden:`🔒`},L=c(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,le=({state:e})=>(0,C.jsx)(L,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),ue=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,de=c.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=c(D)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,fe=c.span`
  color: ${e=>e.theme.color.textMuted};
`,z=c.span`
  color: ${e=>e.theme.color.good};
`,B=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&m(e,r.id)),pe=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=c.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${U(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,G=c.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,K=c.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,me=c.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,he=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,ge=c.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,q=c.span`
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
`,J=c.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,Y=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},_e=e=>{let t=[],n={};return e.forEach(e=>{let r=g[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},X=3,ve=(e,t)=>t.filter(t=>!t.secret&&!m(e,t.id)&&h(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,X),Z=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!m(t,e.id)),i=e.levels.filter(e=>m(t,e.id)).length;return(0,C.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,C.jsx)(K,{$state:m(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Q=({game:e,onOpenManual:t})=>{let{state:a}=e,[c,u]=(0,S.useState)({}),g=(0,S.useRef)({}),[_,M]=(0,S.useState)({}),P=(e,t)=>e(e=>({...e,[t]:!e[t]})),I=o(),L=!!t&&p(a,x[`achievements section`]),U=new Set(l(a)),W=s.map(e=>({...e,members:i.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||p(a,e.reveal)||e.members.some(e=>h(a,e))),K=ve(a,W.flatMap(e=>e.members)),X=r(a),Q=W.reduce((e,t)=>e+b(a,t.id).bonus,0),$=W.reduce((e,t)=>e+b(a,t.id).total,0);return(0,C.jsxs)(w,{children:[(0,C.jsxs)(T,{children:[(0,C.jsxs)(E,{children:[(0,C.jsx)(`h1`,{children:`Achievements`}),(0,C.jsxs)(ee,{children:[(0,C.jsxs)(`span`,{"aria-label":`total stars ${X} of ${$}${Q>0?`, including ${Q} bonus`:``}`,children:[X,`/`,$,` stars`]}),` · `,(0,C.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((y(a)-1)*100),`%`]})]})]}),(0,C.jsx)(q,{$percent:$>0?Math.round(X/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),K.length>0&&(0,C.jsxs)(ne,{"aria-label":`up next`,children:[(0,C.jsx)(ae,{children:`Up next`}),K.map(({def:e,current:t,target:n})=>(0,C.jsxs)(he,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,C.jsxs)(ge,{children:[(0,C.jsx)(`strong`,{children:e.name}),(0,C.jsxs)(J,{$color:I.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,C.jsx)(q,{$percent:Math.round(t/n*100)}),(0,C.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:v(e)})]},e.id))]}),(0,C.jsx)(te,{"aria-label":`achievements page`,children:W.map(e=>{let r=e.members.filter(e=>m(a,e.id)).length,i=U.has(e.id),o=b(a,e.id),s=_e(e.members),l=s.length===1&&s[0].levels?s[0]:null,p=[...e.members].reverse().find(e=>m(a,e.id));g.current[e.id]??=r>0&&!i;let y=c[e.id]??g.current[e.id],x=`${r}/${e.members.length}${i&&o.bonus>0?` · +${o.bonus} star${o.bonus===1?``:`s`}`:``}`;return(0,C.jsxs)(re,{"aria-label":`${e.name} achievement group`,children:[(0,C.jsx)(ie,{$rule:y||r===0,children:(0,C.jsxs)(ce,{"aria-expanded":y,"aria-label":`${e.name}${p?` · ${p.name}`:``} · ${x} group`,onClick:()=>u(t=>({...t,[e.id]:!y})),type:`button`,children:[(0,C.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,C.jsxs)(oe,{children:[p&&(0,C.jsx)(se,{"aria-label":`${e.name} latest ${p.name}`,children:p.name}),p&&(0,C.jsx)(`span`,{children:`\xA0·\xA0`}),(0,C.jsx)(J,{$color:i?I.color.good:I.color.textMuted,"aria-label":`${e.name} ${r} of ${e.members.length} earned${i?`, group complete`:``}`,style:{fontSize:`inherit`},children:x}),(0,C.jsx)(O,{$open:y,"aria-hidden":`true`,children:`›`})]})]})}),!y&&r>0&&(0,C.jsx)(q,{$percent:Math.round(r/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),y&&s.map(e=>{if(e.levels){let r=e.levels.filter(e=>m(a,e.id)).length,i=e.levels.length,o=r===i,s=e.levels.find(e=>!m(a,e.id)),c=h(a,s),u=[...e.levels].reverse().find(e=>m(a,e.id))??e.levels[0],p=!!_[e.key],g=l?s?`Next: ${s.name}`:`All ${i} levels`:u.name,y=!l&&s&&s!==u?`Next: ${s.name}`:!l&&s?`Next`:``,b=s&&c?H(v(s),Y(a,s,!1)):``,x=s&&(b||y!==`Next`)?[y,b].filter(Boolean).join(y===`Next`?`: `:` · `):null,S=d(e.levels[0])&&e.levels.every(t=>d(t)===d(e.levels[0]))?e.levels[0]:null,w=S&&(e.levels.every(e=>n(e)===n(S))?n(S):d(S)),T=o?S?[`Each level: ${d(S)}`]:pe(e.levels.filter((t,n)=>!V(a,e.levels,n)).map(d).filter(Boolean)):[];return(0,C.jsx)(k,{"aria-label":`${e.name} achievement level ${r} of ${i}`,style:{alignItems:`flex-start`},children:(0,C.jsxs)(A,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,C.jsxs)(me,{children:[(0,C.jsx)(`span`,{style:{minWidth:0},children:(0,C.jsx)(D,{"aria-expanded":p,"aria-label":`${g}, ${e.name} details`,onClick:()=>P(M,e.key),type:`button`,children:(0,C.jsx)(`strong`,{children:g})})}),(0,C.jsxs)(G,{children:[!p&&(0,C.jsx)(Z,{compact:!0,entry:e,state:a}),!l&&!o&&(0,C.jsxs)(J,{$color:I.color.textMuted,children:[r,`/`,i]})]})]}),p&&(0,C.jsx)(Z,{entry:e,state:a}),!p&&x&&(0,C.jsx)(F,{kind:`requirement`,label:`${e.name} next requirement`,children:x}),!p&&T.length>0&&(0,C.jsx)(F,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:T.join(`, `)}),p&&e.levels.map((r,i)=>{let o=m(a,r.id),s=h(a,r),c=!!_[r.id],l=s?o?`earned`:`open`:`hidden`,u=o?null:Y(a,r,!1),p=!S&&(c||!V(a,e.levels,i));return(0,C.jsxs)(ue,{"aria-label":`${e.name} level ${i+1} ${s?o?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,C.jsx)(de,{children:(0,C.jsxs)(j,{$oneLine:!0,style:{color:I.color.text,minWidth:0},children:[(0,C.jsx)(le,{state:l}),s?(0,C.jsxs)(D,{"aria-expanded":c,"aria-label":`${r.name} details`,onClick:()=>P(M,r.id),type:`button`,children:[i+1,`. `,r.name]}):`${i+1}. ${r.name}`,s&&r.details&&L&&(0,C.jsx)(R,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`}),s&&!c&&(!o||!d(r))&&(0,C.jsxs)(fe,{children:[(0,C.jsx)(N,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(v(r),u,r.progressLabel)]}),s&&!c&&o&&p&&d(r)&&(0,C.jsxs)(z,{children:[(0,C.jsx)(N,{"aria-label":`reward`,role:`img`,children:`🎁`}),d(r)]})]})}),s&&c&&(0,C.jsxs)(B,{children:[(0,C.jsx)(F,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:H(f(r),u,r.progressLabel)}),n(r)&&(0,C.jsx)(F,{earned:o,full:!0,kind:`reward`,label:`${r.name} reward ${o?`earned`:`pending`}`,children:n(r)})]})]},r.id)}),p&&S&&(0,C.jsxs)(F,{earned:r>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,w]})]})},e.key)}let{def:r}=e,i=m(a,r.id),o=r.secret&&!i,s=!o&&!h(a,r),c=!!_[r.id],u=o||s||i?null:Y(a,r,!1),p=o?`???`:r.name,g=o||s?null:c?n(r):d(r),y=o||s||i&&!c&&g?``:H(c?f(r):v(r),u,r.progressLabel),b=g&&(i||c);return(0,C.jsxs)(k,{"aria-label":`${p} achievement ${i?`earned`:`not yet earned`}`,style:{alignItems:`flex-start`},children:[(0,C.jsxs)(A,{$earned:i,style:{flex:1,minWidth:0},children:[o||s?(0,C.jsx)(`strong`,{children:p}):(0,C.jsxs)(`span`,{children:[(0,C.jsx)(D,{"aria-expanded":c,"aria-label":`${r.name} details`,onClick:()=>P(M,r.id),type:`button`,children:(0,C.jsx)(`strong`,{children:p})}),r.details&&L&&(0,C.jsx)(R,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`})]}),y&&(0,C.jsx)(F,{full:c,kind:`requirement`,label:`${r.name} requirement`,children:y}),b&&(0,C.jsx)(F,{earned:i,full:c,kind:`reward`,label:`${r.name} reward ${i?`earned`:`pending`}`,children:g})]}),(0,C.jsxs)(G,{style:{alignSelf:`baseline`},children:[i&&(0,C.jsx)(J,{$color:I.color.good,"aria-label":`done`,role:`img`,style:{fontSize:`1rem`,fontWeight:700},children:`✓`}),s&&(0,C.jsx)(J,{$color:I.color.textMuted,"aria-label":`not yet revealed`,role:`img`,children:`🔒`})]})]},r.id)})]},e.id)})})]})};export{Q as default};