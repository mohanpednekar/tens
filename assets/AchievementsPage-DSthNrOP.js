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
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,E=c.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,D=c.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ee=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,te=c(_)`
  gap: 0.4rem;
`,ne=c(_)`
  gap: 0.35rem;
`,re=c.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ie=c.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ae=c.span`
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
`,oe=c.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=c.button`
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
`,se=c(O)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,ce=c.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,k=c.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,A=c.span`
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
`,j=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,le=c.span`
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
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,C.jsxs)(le,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,C.jsx)(M,{"aria-label":P[e].label,role:`img`,children:P[e].glyph}),a]}),I={earned:`✓`,open:`○`,hidden:`🔒`},L=c(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,ue=({state:e})=>(0,C.jsx)(L,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),de=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,fe=c.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=c(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,pe=c.span`
  color: ${e=>e.theme.color.textMuted};
`,me=c.span`
  color: ${e=>e.theme.color.good};
`,he=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,z=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&m(e,r.id)),ge=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),B=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},V=e=>e>5?10:14,H=c.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${V(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,_e=c.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,U=c.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,ve=c.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,ye=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,be=c.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,W=c.span`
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
`,G=c.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,K=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},xe=e=>{let t=[],n={};return e.forEach(e=>{let r=g[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},q=3,Se=(e,t)=>t.filter(t=>!t.secret&&!m(e,t.id)&&h(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,q),J=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!m(t,e.id)),i=e.levels.filter(e=>m(t,e.id)).length;return(0,C.jsx)(H,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,C.jsx)(U,{$state:m(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Y=({game:e,onOpenManual:t,darkWeb:a=!1})=>{let{state:c}=e,[u,g]=(0,S.useState)({}),_=(0,S.useRef)({}),[M,P]=(0,S.useState)({}),I=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=o(),V=!!t&&p(c,x[`achievements section`]),H=new Set(l(c)),U=s.map(e=>({...e,members:i.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===a).filter(e=>!e.reveal||p(c,e.reveal)||e.members.some(e=>h(c,e))),q=a?U.reduce((e,t)=>e+t.members.length,0):0,Y=a?U.reduce((e,t)=>e+t.members.filter(e=>m(c,e.id)).length,0):0,X=Se(c,U.flatMap(e=>e.members)),Z=r(c),Q=U.reduce((e,t)=>e+b(c,t.id).bonus,0),$=U.reduce((e,t)=>e+b(c,t.id).total,0);return(0,C.jsxs)(w,{children:[a?(0,C.jsxs)(T,{children:[(0,C.jsxs)(E,{children:[(0,C.jsx)(`h1`,{children:`Dark web`}),(0,C.jsxs)(D,{"aria-label":`secrets ${Y} of ${q}`,children:[Y,`/`,q,` secrets`]})]}),(0,C.jsx)(W,{$percent:q>0?Math.round(Y/q*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,C.jsxs)(T,{children:[(0,C.jsxs)(E,{children:[(0,C.jsx)(`h1`,{children:`Achievements`}),(0,C.jsxs)(D,{children:[(0,C.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${$}${Q>0?`, including ${Q} bonus`:``}`,children:[Z,`/`,$,` stars`]}),` · `,(0,C.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((y(c)-1)*100),`%`]})]})]}),(0,C.jsx)(W,{$percent:$>0?Math.round(Z/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,C.jsxs)(te,{"aria-label":`up next`,children:[(0,C.jsx)(ie,{children:`Up next`}),X.map(({def:e,current:t,target:n})=>(0,C.jsxs)(ye,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,C.jsxs)(be,{children:[(0,C.jsx)(`strong`,{children:e.name}),(0,C.jsxs)(G,{$color:L.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,C.jsx)(W,{$percent:Math.round(t/n*100)}),(0,C.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:v(e)})]},e.id))]}),(0,C.jsx)(ee,{"aria-label":`achievements page`,children:U.map(e=>{let r=e.members.filter(e=>m(c,e.id)).length,i=H.has(e.id),o=b(c,e.id),s=xe(e.members),l=s.length===1&&s[0].levels?s[0]:null,p=[...e.members].reverse().find(e=>m(c,e.id));_.current[e.id]??=r>0&&!i;let y=a||(u[e.id]??_.current[e.id]),x=`${r}/${e.members.length}${i&&o.bonus>0?` · +${o.bonus} star${o.bonus===1?``:`s`}`:``}`;return(0,C.jsxs)(ne,{"aria-label":`${e.name} achievement group`,children:[!a&&(0,C.jsx)(re,{children:(0,C.jsxs)(se,{"aria-expanded":y,"aria-label":`${e.name}${p?` · ${p.name}`:``} · ${x} group`,onClick:()=>g(t=>({...t,[e.id]:!y})),type:`button`,children:[(0,C.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,C.jsxs)(ae,{children:[p&&(0,C.jsx)(oe,{"aria-label":`${e.name} latest ${p.name}`,children:p.name}),p&&(0,C.jsx)(`span`,{children:`\xA0·\xA0`}),(0,C.jsx)(G,{$color:i?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${r} of ${e.members.length} earned${i?`, group complete`:``}`,style:{fontSize:`inherit`},children:x}),(0,C.jsx)(ce,{$open:y,"aria-hidden":`true`,children:`›`})]})]})}),!y&&r>0&&(0,C.jsx)(W,{$percent:Math.round(r/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),y&&s.map(e=>{if(e.levels){let r=e.levels.filter(e=>m(c,e.id)).length,i=e.levels.length,a=r===i,o=e.levels.find(e=>!m(c,e.id)),s=h(c,o),u=[...e.levels].reverse().find(e=>m(c,e.id))??e.levels[0],p=!!M[e.key],g=l?o?`Next: ${o.name}`:`All ${i} levels`:u.name,_=!l&&o&&o!==u?`Next: ${o.name}`:!l&&o?`Next`:``,y=o&&s?B(v(o),K(c,o,!1)):``,b=o&&(y||_!==`Next`)?[_,y].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=d(e.levels[0])&&e.levels.every(t=>d(t)===d(e.levels[0]))?e.levels[0]:null,S=x&&(e.levels.every(e=>n(e)===n(x))?n(x):d(x)),w=a?x?[`Each level: ${d(x)}`]:ge(e.levels.filter((t,n)=>!z(c,e.levels,n)).map(d).filter(Boolean)):[];return(0,C.jsxs)(k,{"aria-label":`${e.name} achievement level ${r} of ${i}`,children:[(0,C.jsx)(A,{$earned:a,"aria-hidden":`true`,children:a?`✓`:l?r:`○`}),(0,C.jsxs)(j,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,C.jsxs)(ve,{children:[(0,C.jsx)(`span`,{style:{minWidth:0},children:(0,C.jsx)(O,{"aria-expanded":p,"aria-label":`${g}, ${e.name} details`,onClick:()=>I(P,e.key),type:`button`,children:(0,C.jsx)(`strong`,{children:g})})}),(0,C.jsxs)(_e,{children:[!p&&(0,C.jsx)(J,{compact:!0,entry:e,state:c}),!l&&!a&&(0,C.jsxs)(G,{$color:L.color.textMuted,children:[r,`/`,i]})]})]}),p&&(0,C.jsx)(J,{entry:e,state:c}),!p&&b&&(0,C.jsx)(F,{kind:`requirement`,label:`${e.name} next requirement`,children:b}),!p&&w.length>0&&(0,C.jsx)(F,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:w.join(`, `)}),p&&e.levels.map((r,i)=>{let a=m(c,r.id),o=h(c,r),s=!!M[r.id],l=o?a?`earned`:`open`:`hidden`,u=a?null:K(c,r,!1),p=!x&&(s||!z(c,e.levels,i));return(0,C.jsxs)(de,{"aria-label":`${e.name} level ${i+1} ${o?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,C.jsx)(fe,{children:(0,C.jsxs)(le,{$oneLine:!0,style:{color:L.color.text,minWidth:0},children:[(0,C.jsx)(ue,{state:l}),o?(0,C.jsxs)(O,{"aria-expanded":s,"aria-label":`${r.name} details`,onClick:()=>I(P,r.id),type:`button`,children:[i+1,`. `,r.name]}):`${i+1}. ${r.name}`,o&&r.details&&V&&(0,C.jsx)(R,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`}),o&&!s&&(!a||!d(r))&&(0,C.jsxs)(pe,{children:[(0,C.jsx)(N,{"aria-label":`requirement`,role:`img`,children:`◎`}),B(v(r),u,r.progressLabel)]}),o&&!s&&a&&p&&d(r)&&(0,C.jsxs)(me,{children:[(0,C.jsx)(N,{"aria-label":`reward`,role:`img`,children:`🎁`}),d(r)]})]})}),o&&s&&(0,C.jsxs)(he,{children:[(0,C.jsx)(F,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:B(f(r),u,r.progressLabel)}),n(r)&&(0,C.jsx)(F,{earned:a,full:!0,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:n(r)})]})]},r.id)}),p&&x&&(0,C.jsxs)(F,{earned:r>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]})]},e.key)}let{def:r}=e,i=m(c,r.id),a=r.secret&&!i,o=!a&&!h(c,r),s=!!M[r.id],u=a||o||i?null:K(c,r,!1),p=a?`???`:r.name,g=a||o?null:s?n(r):d(r),_=a||o||i&&!s&&g?``:B(s?f(r):v(r),u,r.progressLabel),y=g&&(i||s);return(0,C.jsxs)(k,{"aria-label":`${p} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,C.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):o?(0,C.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,C.jsx)(A,{"aria-hidden":`true`,children:a?`?`:`○`}),(0,C.jsxs)(j,{$earned:i,style:{flex:1,minWidth:0},children:[a||o?(0,C.jsx)(`strong`,{children:p}):(0,C.jsxs)(`span`,{children:[(0,C.jsx)(O,{"aria-expanded":s,"aria-label":`${r.name} details`,onClick:()=>I(P,r.id),type:`button`,children:(0,C.jsx)(`strong`,{children:p})}),r.details&&V&&(0,C.jsx)(R,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`})]}),_&&(0,C.jsx)(F,{full:s,kind:`requirement`,label:`${r.name} requirement`,children:_}),y&&(0,C.jsx)(F,{earned:i,full:s,kind:`reward`,label:`${r.name} reward ${i?`earned`:`pending`}`,children:g})]})]},r.id)})]},e.id)})})]})};export{Y as default};