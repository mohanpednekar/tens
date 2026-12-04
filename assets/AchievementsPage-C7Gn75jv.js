import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Et as r,Go as i,Hs as a,Js as o,Ko as s,Ks as c,Kt as l,St as u,Tt as d,bt as f,di as p,fi as m,pi as h,qo as g,t as _,wt as v,xt as y,yt as b}from"./StatCard-Buiopu9d.js";import{t as x}from"./manualReveals-Djpdy-n2.js";var S=e(t(),1),C=a(),w=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ee=c.header`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,T=c.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  justify-content: space-between;
`,E=c.span`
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
`,le=c.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,O=c.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.45rem 0;
`,k=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,A=c.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=c.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,M=c(j)`
  margin-left: 0.5em;
`,N={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},P=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,C.jsxs)(A,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,C.jsx)(j,{"aria-label":N[e].label,role:`img`,children:N[e].glyph}),a]}),F={earned:`✓`,open:`○`,hidden:`🔒`},I=c(j)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,ue=({state:e})=>(0,C.jsx)(I,{$earned:e===`earned`,"aria-hidden":`true`,children:F[e]}),de=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,fe=c.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,L=c(D)`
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
`,R=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&m(e,r.id)),ge=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),z=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},B=e=>e>5?10:14,V=c.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${B(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,H=c.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,U=c.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,_e=c.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,ve=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,ye=c.span`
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
`,K=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},be=e=>{let t=[],n={};return e.forEach(e=>{let r=g[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},q=3,xe=(e,t)=>t.filter(t=>!t.secret&&!m(e,t.id)&&h(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,q),J=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!m(t,e.id)),i=e.levels.filter(e=>m(t,e.id)).length;return(0,C.jsx)(V,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,C.jsx)(U,{$state:m(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Y=({game:e,onOpenManual:t,darkWeb:a=!1})=>{let{state:c}=e,[u,g]=(0,S.useState)({}),_=(0,S.useRef)({}),[j,N]=(0,S.useState)({}),F=(e,t)=>e(e=>({...e,[t]:!e[t]})),I=o(),B=!!t&&p(c,x[`achievements section`]),V=new Set(l(c)),U=s.map(e=>({...e,members:i.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===a).filter(e=>!e.reveal||p(c,e.reveal)||e.members.some(e=>h(c,e))),q=a?U.reduce((e,t)=>e+t.members.length,0):0,Y=a?U.reduce((e,t)=>e+t.members.filter(e=>m(c,e.id)).length,0):0,X=xe(c,U.flatMap(e=>e.members)),Z=r(c),Q=U.reduce((e,t)=>e+b(c,t.id).bonus,0),$=U.reduce((e,t)=>e+b(c,t.id).total,0);return(0,C.jsxs)(w,{children:[a?(0,C.jsxs)(ee,{children:[(0,C.jsxs)(T,{children:[(0,C.jsx)(`h1`,{children:`Dark web`}),(0,C.jsxs)(E,{"aria-label":`secrets ${Y} of ${q}`,children:[Y,`/`,q,` secrets`]})]}),(0,C.jsx)(W,{$percent:q>0?Math.round(Y/q*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,C.jsxs)(ee,{children:[(0,C.jsxs)(T,{children:[(0,C.jsx)(`h1`,{children:`Achievements`}),(0,C.jsxs)(E,{children:[(0,C.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${$}${Q>0?`, including ${Q} bonus`:``}`,children:[Z,`/`,$,` stars`]}),` · `,(0,C.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((y(c)-1)*100),`%`]})]})]}),(0,C.jsx)(W,{$percent:$>0?Math.round(Z/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,C.jsxs)(ne,{"aria-label":`up next`,children:[(0,C.jsx)(ae,{children:`Up next`}),X.map(({def:e,current:t,target:n})=>(0,C.jsxs)(ve,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,C.jsxs)(ye,{children:[(0,C.jsx)(`strong`,{children:e.name}),(0,C.jsxs)(G,{$color:I.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,C.jsx)(W,{$percent:Math.round(t/n*100)}),(0,C.jsx)(P,{kind:`requirement`,label:`${e.name} up next details`,children:v(e)})]},e.id))]}),(0,C.jsx)(te,{"aria-label":`achievements page`,children:U.map(e=>{let r=e.members.filter(e=>m(c,e.id)).length,i=V.has(e.id),o=b(c,e.id),s=be(e.members),l=s.length===1&&s[0].levels?s[0]:null,p=[...e.members].reverse().find(e=>m(c,e.id));_.current[e.id]??=r>0&&!i;let y=a||(u[e.id]??_.current[e.id]),x=`${r}/${e.members.length}${i&&o.bonus>0?` · +${o.bonus} star${o.bonus===1?``:`s`}`:``}`;return(0,C.jsxs)(re,{"aria-label":`${e.name} achievement group`,children:[!a&&(0,C.jsx)(ie,{$rule:y||r===0,children:(0,C.jsxs)(ce,{"aria-expanded":y,"aria-label":`${e.name}${p?` · ${p.name}`:``} · ${x} group`,onClick:()=>g(t=>({...t,[e.id]:!y})),type:`button`,children:[(0,C.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,C.jsxs)(oe,{children:[p&&(0,C.jsx)(se,{"aria-label":`${e.name} latest ${p.name}`,children:p.name}),p&&(0,C.jsx)(`span`,{children:`\xA0·\xA0`}),(0,C.jsx)(G,{$color:i?I.color.good:I.color.textMuted,"aria-label":`${e.name} ${r} of ${e.members.length} earned${i?`, group complete`:``}`,style:{fontSize:`inherit`},children:x}),(0,C.jsx)(le,{$open:y,"aria-hidden":`true`,children:`›`})]})]})}),!y&&r>0&&(0,C.jsx)(W,{$percent:Math.round(r/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),y&&s.map(e=>{if(e.levels){let r=e.levels.filter(e=>m(c,e.id)).length,i=e.levels.length,a=r===i,o=e.levels.find(e=>!m(c,e.id)),s=h(c,o),u=[...e.levels].reverse().find(e=>m(c,e.id))??e.levels[0],p=!!j[e.key],g=l?o?`Next: ${o.name}`:`All ${i} levels`:u.name,_=!l&&o&&o!==u?`Next: ${o.name}`:!l&&o?`Next`:``,y=o&&s?z(v(o),K(c,o,!1)):``,b=o&&(y||_!==`Next`)?[_,y].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=d(e.levels[0])&&e.levels.every(t=>d(t)===d(e.levels[0]))?e.levels[0]:null,S=x&&(e.levels.every(e=>n(e)===n(x))?n(x):d(x)),w=a?x?[`Each level: ${d(x)}`]:ge(e.levels.filter((t,n)=>!R(c,e.levels,n)).map(d).filter(Boolean)):[];return(0,C.jsx)(O,{"aria-label":`${e.name} achievement level ${r} of ${i}`,style:{alignItems:`flex-start`},children:(0,C.jsxs)(k,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,C.jsxs)(_e,{children:[(0,C.jsx)(`span`,{style:{minWidth:0},children:(0,C.jsx)(D,{"aria-expanded":p,"aria-label":`${g}, ${e.name} details`,onClick:()=>F(N,e.key),type:`button`,children:(0,C.jsx)(`strong`,{children:g})})}),(0,C.jsxs)(H,{children:[!p&&(0,C.jsx)(J,{compact:!0,entry:e,state:c}),!l&&!a&&(0,C.jsxs)(G,{$color:I.color.textMuted,children:[r,`/`,i]})]})]}),p&&(0,C.jsx)(J,{entry:e,state:c}),!p&&b&&(0,C.jsx)(P,{kind:`requirement`,label:`${e.name} next requirement`,children:b}),!p&&w.length>0&&(0,C.jsx)(P,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:w.join(`, `)}),p&&e.levels.map((r,i)=>{let a=m(c,r.id),o=h(c,r),s=!!j[r.id],l=o?a?`earned`:`open`:`hidden`,u=a?null:K(c,r,!1),p=!x&&(s||!R(c,e.levels,i));return(0,C.jsxs)(de,{"aria-label":`${e.name} level ${i+1} ${o?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,C.jsx)(fe,{children:(0,C.jsxs)(A,{$oneLine:!0,style:{color:I.color.text,minWidth:0},children:[(0,C.jsx)(ue,{state:l}),o?(0,C.jsxs)(D,{"aria-expanded":s,"aria-label":`${r.name} details`,onClick:()=>F(N,r.id),type:`button`,children:[i+1,`. `,r.name]}):`${i+1}. ${r.name}`,o&&r.details&&B&&(0,C.jsx)(L,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`}),o&&!s&&(!a||!d(r))&&(0,C.jsxs)(pe,{children:[(0,C.jsx)(M,{"aria-label":`requirement`,role:`img`,children:`◎`}),z(v(r),u,r.progressLabel)]}),o&&!s&&a&&p&&d(r)&&(0,C.jsxs)(me,{children:[(0,C.jsx)(M,{"aria-label":`reward`,role:`img`,children:`🎁`}),d(r)]})]})}),o&&s&&(0,C.jsxs)(he,{children:[(0,C.jsx)(P,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:z(f(r),u,r.progressLabel)}),n(r)&&(0,C.jsx)(P,{earned:a,full:!0,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:n(r)})]})]},r.id)}),p&&x&&(0,C.jsxs)(P,{earned:r>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]})},e.key)}let{def:r}=e,i=m(c,r.id),a=r.secret&&!i,o=!a&&!h(c,r),s=!!j[r.id],u=a||o||i?null:K(c,r,!1),p=a?`???`:r.name,g=a||o?null:s?n(r):d(r),_=a||o||i&&!s&&g?``:z(s?f(r):v(r),u,r.progressLabel),y=g&&(i||s);return(0,C.jsxs)(O,{"aria-label":`${p} achievement ${i?`earned`:`not yet earned`}`,style:{alignItems:`flex-start`},children:[(0,C.jsxs)(k,{$earned:i,style:{flex:1,minWidth:0},children:[a||o?(0,C.jsx)(`strong`,{children:p}):(0,C.jsxs)(`span`,{children:[(0,C.jsx)(D,{"aria-expanded":s,"aria-label":`${r.name} details`,onClick:()=>F(N,r.id),type:`button`,children:(0,C.jsx)(`strong`,{children:p})}),r.details&&B&&(0,C.jsx)(L,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`})]}),_&&(0,C.jsx)(P,{full:s,kind:`requirement`,label:`${r.name} requirement`,children:_}),y&&(0,C.jsx)(P,{earned:i,full:s,kind:`reward`,label:`${r.name} reward ${i?`earned`:`pending`}`,children:g})]}),(0,C.jsxs)(H,{style:{alignSelf:`baseline`},children:[i&&(0,C.jsx)(G,{$color:I.color.good,"aria-label":`done`,role:`img`,style:{fontSize:`1rem`,fontWeight:700},children:`✓`}),o&&(0,C.jsx)(G,{$color:I.color.textMuted,"aria-label":`not yet revealed`,role:`img`,children:`🔒`})]})]},r.id)})]},e.id)})})]})};export{Y as default};