import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Go as r,Gs as i,Gt as a,Ko as o,St as s,Tt as c,Vs as l,Wo as u,bt as d,di as f,fi as p,qs as m,t as h,ui as g,vt as _,wt as v,xt as y,yt as b}from"./StatCard-B8q9zmwd.js";import{t as x}from"./manualReveals-Djpdy-n2.js";var S=e(t(),1),C=l(),w=i.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,T=i.header`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,E=i.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  justify-content: space-between;
`,ee=i.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,te=i.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`,ne=i(h)`
  gap: 0.4rem;
`,re=i.section`
  display: flex;
  flex-direction: column;
`,ie=i.h2`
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
`,ae=i.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,oe=i.span`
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
`,se=i.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,D=i.button`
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
`,ce=i(D)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,O=i.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,k=i.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.45rem 0;
`,A=i.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=i.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=i.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,N=i(M)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,C.jsxs)(j,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,C.jsx)(M,{"aria-label":P[e].label,role:`img`,children:P[e].glyph}),a]}),I={earned:`✓`,open:`○`,hidden:`🔒`},L=i(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,le=({state:e})=>(0,C.jsx)(L,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),ue=i.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,de=i.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=i(D)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,fe=i.span`
  color: ${e=>e.theme.color.textMuted};
`,z=i.span`
  color: ${e=>e.theme.color.good};
`,B=i.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&f(e,r.id)),pe=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=i.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${U(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,G=i.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,K=i.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,me=i.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,he=i.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,ge=i.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,q=i.span`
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
`,J=i.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,Y=(e,t,n)=>{let r=y(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},_e=e=>{let t=[],n={};return e.forEach(e=>{let r=o[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},X=3,ve=(e,t)=>t.filter(t=>!t.secret&&!f(e,t.id)&&p(e,t)).map(t=>({def:t,progress:y(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,X),Z=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!f(t,e.id)),i=e.levels.filter(e=>f(t,e.id)).length;return(0,C.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,C.jsx)(K,{$state:f(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Q=({game:e,onOpenManual:t})=>{let{state:i}=e,[o,l]=(0,S.useState)({}),h=(0,S.useRef)({}),[y,M]=(0,S.useState)({}),P=(e,t)=>e(e=>({...e,[t]:!e[t]})),I=m(),L=!!t&&g(i,x[`achievements section`]),U=new Set(a(i)),W=r.map(e=>({...e,members:u.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||g(i,e.reveal)||e.members.some(e=>p(i,e))),K=ve(i,W.flatMap(e=>e.members)),X=c(i),Q=W.reduce((e,t)=>e+_(i,t.id).bonus,0),$=W.reduce((e,t)=>e+_(i,t.id).total,0);return(0,C.jsxs)(w,{children:[(0,C.jsxs)(T,{children:[(0,C.jsxs)(E,{children:[(0,C.jsx)(`h1`,{children:`Achievements`}),(0,C.jsxs)(ee,{children:[(0,C.jsxs)(`span`,{"aria-label":`total stars ${X} of ${$}${Q>0?`, including ${Q} bonus`:``}`,children:[X,`/`,$,` stars`]}),` · `,(0,C.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((d(i)-1)*100),`%`]})]})]}),(0,C.jsx)(q,{$percent:$>0?Math.round(X/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),K.length>0&&(0,C.jsxs)(ne,{"aria-label":`up next`,children:[(0,C.jsx)(ae,{children:`Up next`}),K.map(({def:e,current:t,target:r})=>(0,C.jsxs)(he,{"aria-label":`${e.name} up next ${t} of ${r}`,children:[(0,C.jsxs)(ge,{children:[(0,C.jsx)(`strong`,{children:e.name}),(0,C.jsxs)(J,{$color:I.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,r]})]}),(0,C.jsx)(q,{$percent:Math.round(t/r*100)}),(0,C.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:n(e)})]},e.id))]}),(0,C.jsx)(te,{"aria-label":`achievements page`,children:W.map(e=>{let r=e.members.filter(e=>f(i,e.id)).length,a=U.has(e.id),c=_(i,e.id),u=_e(e.members),d=u.length===1&&u[0].levels?u[0]:null,m=[...e.members].reverse().find(e=>f(i,e.id));h.current[e.id]??=r>0&&!a;let g=o[e.id]??h.current[e.id],x=`${r}/${e.members.length}${a&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,C.jsxs)(re,{"aria-label":`${e.name} achievement group`,children:[(0,C.jsx)(ie,{$rule:g||r===0,children:(0,C.jsxs)(ce,{"aria-expanded":g,"aria-label":`${e.name}${m?` · ${m.name}`:``} · ${x} group`,onClick:()=>l(t=>({...t,[e.id]:!g})),type:`button`,children:[(0,C.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,C.jsxs)(oe,{children:[m&&(0,C.jsx)(se,{"aria-label":`${e.name} latest ${m.name}`,children:m.name}),m&&(0,C.jsx)(`span`,{children:`\xA0·\xA0`}),(0,C.jsx)(J,{$color:a?I.color.good:I.color.textMuted,"aria-label":`${e.name} ${r} of ${e.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:x}),(0,C.jsx)(O,{$open:g,"aria-hidden":`true`,children:`›`})]})]})}),!g&&r>0&&(0,C.jsx)(q,{$percent:Math.round(r/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),g&&u.map(e=>{if(e.levels){let r=e.levels.filter(e=>f(i,e.id)).length,a=e.levels.length,o=r===a,c=e.levels.find(e=>!f(i,e.id)),l=p(i,c),u=[...e.levels].reverse().find(e=>f(i,e.id))??e.levels[0],m=!!y[e.key],h=d?c?`Next: ${c.name}`:`All ${a} levels`:u.name,g=!d&&c&&c!==u?`Next: ${c.name}`:!d&&c?`Next`:``,_=c&&l?H(n(c),Y(i,c,!1)):``,x=c&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,S=v(e.levels[0])&&e.levels.every(t=>v(t)===v(e.levels[0]))?e.levels[0]:null,w=S&&(e.levels.every(e=>s(e)===s(S))?s(S):v(S)),T=o?S?[`Each level: ${v(S)}`]:pe(e.levels.filter((t,n)=>!V(i,e.levels,n)).map(v).filter(Boolean)):[];return(0,C.jsx)(k,{"aria-label":`${e.name} achievement level ${r} of ${a}`,style:{alignItems:`flex-start`},children:(0,C.jsxs)(A,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,C.jsxs)(me,{children:[(0,C.jsx)(`span`,{style:{minWidth:0},children:(0,C.jsx)(D,{"aria-expanded":m,"aria-label":`${h}, ${e.name} details`,onClick:()=>P(M,e.key),type:`button`,children:(0,C.jsx)(`strong`,{children:h})})}),(0,C.jsxs)(G,{children:[!m&&(0,C.jsx)(Z,{compact:!0,entry:e,state:i}),!d&&!o&&(0,C.jsxs)(J,{$color:I.color.textMuted,children:[r,`/`,a]})]})]}),m&&(0,C.jsx)(Z,{entry:e,state:i}),!m&&x&&(0,C.jsx)(F,{kind:`requirement`,label:`${e.name} next requirement`,children:x}),!m&&T.length>0&&(0,C.jsx)(F,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:T.join(`, `)}),m&&e.levels.map((r,a)=>{let o=f(i,r.id),c=p(i,r),l=!!y[r.id],u=c?o?`earned`:`open`:`hidden`,d=o?null:Y(i,r,!1),m=!S&&(l||!V(i,e.levels,a));return(0,C.jsxs)(ue,{"aria-label":`${e.name} level ${a+1} ${c?o?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,C.jsx)(de,{children:(0,C.jsxs)(j,{$oneLine:!0,style:{color:I.color.text,minWidth:0},children:[(0,C.jsx)(le,{state:u}),c?(0,C.jsxs)(D,{"aria-expanded":l,"aria-label":`${r.name} details`,onClick:()=>P(M,r.id),type:`button`,children:[a+1,`. `,r.name]}):`${a+1}. ${r.name}`,c&&r.details&&L&&(0,C.jsx)(R,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`}),c&&!l&&(!o||!v(r))&&(0,C.jsxs)(fe,{children:[(0,C.jsx)(N,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(n(r),d,r.progressLabel)]}),c&&!l&&o&&m&&v(r)&&(0,C.jsxs)(z,{children:[(0,C.jsx)(N,{"aria-label":`reward`,role:`img`,children:`🎁`}),v(r)]})]})}),c&&l&&(0,C.jsxs)(B,{children:[(0,C.jsx)(F,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:H(b(r),d,r.progressLabel)}),s(r)&&(0,C.jsx)(F,{earned:o,full:!0,kind:`reward`,label:`${r.name} reward ${o?`earned`:`pending`}`,children:s(r)})]})]},r.id)}),m&&S&&(0,C.jsxs)(F,{earned:r>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,w]})]})},e.key)}let{def:r}=e,a=f(i,r.id),o=r.secret&&!a,c=!o&&!p(i,r),l=!!y[r.id],u=o||c||a?null:Y(i,r,!1),m=o?`???`:r.name,h=o||c?null:l?s(r):v(r),g=o||c||a&&!l&&h?``:H(l?b(r):n(r),u,r.progressLabel),_=h&&(a||l);return(0,C.jsxs)(k,{"aria-label":`${m} achievement ${a?`earned`:`not yet earned`}`,style:{alignItems:`flex-start`},children:[(0,C.jsxs)(A,{$earned:a,style:{flex:1,minWidth:0},children:[o||c?(0,C.jsx)(`strong`,{children:m}):(0,C.jsxs)(`span`,{children:[(0,C.jsx)(D,{"aria-expanded":l,"aria-label":`${r.name} details`,onClick:()=>P(M,r.id),type:`button`,children:(0,C.jsx)(`strong`,{children:m})}),r.details&&L&&(0,C.jsx)(R,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`})]}),g&&(0,C.jsx)(F,{full:l,kind:`requirement`,label:`${r.name} requirement`,children:g}),_&&(0,C.jsx)(F,{earned:a,full:l,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:h})]}),(0,C.jsxs)(G,{style:{alignSelf:`baseline`},children:[a&&(0,C.jsx)(J,{$color:I.color.good,"aria-label":`done`,role:`img`,style:{fontSize:`1rem`,fontWeight:700},children:`✓`}),c&&(0,C.jsx)(J,{$color:I.color.textMuted,"aria-label":`not yet revealed`,role:`img`,children:`🔒`})]})]},r.id)})]},e.id)})})]})};export{Q as default};