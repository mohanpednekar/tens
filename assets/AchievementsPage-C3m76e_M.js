import{r as e,t}from"./react-DvXU6kJ2.js";import{Bs as n,Ct as r,Gt as i,Ho as a,Hs as o,Is as s,St as c,Tt as l,Uo as u,Wo as d,bt as f,di as p,fi as m,t as h,ui as g,vt as _,wt as v,xt as y,yt as b}from"./StatCard-DB8ilF7D.js";var x=e(t(),1),S=s(),C=n.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,w=n.header`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,T=n.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  justify-content: space-between;
`,ee=n.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,te=n.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`,ne=n(h)`
  gap: 0.4rem;
`,E=n.section`
  display: flex;
  flex-direction: column;
`,D=n.h2`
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
`,re=n.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ie=n.span`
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
`,ae=n.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=n.button`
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
`,oe=n(O)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,k=n.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,A=n.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.45rem 0;
`,j=n.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,M=n.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,N=n.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,P=n(N)`
  margin-left: 0.5em;
`,F={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},I=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,S.jsxs)(M,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,S.jsx)(N,{"aria-label":F[e].label,role:`img`,children:F[e].glyph}),a]}),L={earned:`✓`,open:`○`,hidden:`🔒`},R=n(N)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,se=({state:e})=>(0,S.jsx)(R,{$earned:e===`earned`,"aria-hidden":`true`,children:L[e]}),ce=n.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,le=n.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,z=n.span`
  color: ${e=>e.theme.color.textMuted};
`,B=n.span`
  color: ${e=>e.theme.color.good};
`,V=n.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,H=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&p(e,r.id)),U=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),W=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},G=e=>e>5?10:14,K=n.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${G(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,q=n.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,J=n.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,ue=n.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,de=n.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,fe=n.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Y=n.span`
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
`,X=n.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,Z=(e,t,n)=>{let r=y(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},pe=e=>{let t=[],n={};return e.forEach(e=>{let r=d[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Q=3,me=(e,t)=>t.filter(t=>!t.secret&&!p(e,t.id)&&m(e,t)).map(t=>({def:t,progress:y(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Q),$=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!p(t,e.id)),i=e.levels.filter(e=>p(t,e.id)).length;return(0,S.jsx)(K,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,S.jsx)(J,{$state:p(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},he=({game:e})=>{let{state:t}=e,[n,s]=(0,x.useState)({}),d=(0,x.useRef)({}),[h,y]=(0,x.useState)({}),N=(e,t)=>e(e=>({...e,[t]:!e[t]})),F=o(),L=new Set(i(t)),R=u.map(e=>({...e,members:a.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||g(t,e.reveal)||e.members.some(e=>m(t,e))),G=me(t,R.flatMap(e=>e.members)),K=l(t),J=R.reduce((e,n)=>e+_(t,n.id).bonus,0),Q=R.reduce((e,n)=>e+_(t,n.id).total,0);return(0,S.jsxs)(C,{children:[(0,S.jsxs)(w,{children:[(0,S.jsxs)(T,{children:[(0,S.jsx)(`h1`,{children:`Achievements`}),(0,S.jsxs)(ee,{children:[(0,S.jsxs)(`span`,{"aria-label":`total stars ${K} of ${Q}${J>0?`, including ${J} bonus`:``}`,children:[K,`/`,Q,` stars`]}),` · `,(0,S.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((f(t)-1)*100),`%`]})]})]}),(0,S.jsx)(Y,{$percent:Q>0?Math.round(K/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),G.length>0&&(0,S.jsxs)(ne,{"aria-label":`up next`,children:[(0,S.jsx)(re,{children:`Up next`}),G.map(({def:e,current:t,target:n})=>(0,S.jsxs)(de,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,S.jsxs)(fe,{children:[(0,S.jsx)(`strong`,{children:e.name}),(0,S.jsxs)(X,{$color:F.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,S.jsx)(Y,{$percent:Math.round(t/n*100)}),(0,S.jsx)(I,{kind:`requirement`,label:`${e.name} up next details`,children:r(e)})]},e.id))]}),(0,S.jsx)(te,{"aria-label":`achievements page`,children:R.map(e=>{let i=e.members.filter(e=>p(t,e.id)).length,a=L.has(e.id),o=_(t,e.id),l=pe(e.members),u=l.length===1&&l[0].levels?l[0]:null,f=[...e.members].reverse().find(e=>p(t,e.id));d.current[e.id]??=i>0&&!a;let g=n[e.id]??d.current[e.id],x=`${i}/${e.members.length}${a&&o.bonus>0?` · +${o.bonus} star${o.bonus===1?``:`s`}`:``}`;return(0,S.jsxs)(E,{"aria-label":`${e.name} achievement group`,children:[(0,S.jsx)(D,{$rule:g||i===0,children:(0,S.jsxs)(oe,{"aria-expanded":g,"aria-label":`${e.name}${f?` · ${f.name}`:``} · ${x} group`,onClick:()=>s(t=>({...t,[e.id]:!g})),type:`button`,children:[(0,S.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,S.jsxs)(ie,{children:[f&&(0,S.jsx)(ae,{"aria-label":`${e.name} latest ${f.name}`,children:f.name}),f&&(0,S.jsx)(`span`,{children:`\xA0·\xA0`}),(0,S.jsx)(X,{$color:a?F.color.good:F.color.textMuted,"aria-label":`${e.name} ${i} of ${e.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:x}),(0,S.jsx)(k,{$open:g,"aria-hidden":`true`,children:`›`})]})]})}),!g&&i>0&&(0,S.jsx)(Y,{$percent:Math.round(i/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),g&&l.map(e=>{if(e.levels){let n=e.levels.filter(e=>p(t,e.id)).length,i=e.levels.length,a=n===i,o=e.levels.find(e=>!p(t,e.id)),s=m(t,o),l=[...e.levels].reverse().find(e=>p(t,e.id))??e.levels[0],d=!!h[e.key],f=u?o?`Next: ${o.name}`:`All ${i} levels`:l.name,g=!u&&o&&o!==l?`Next: ${o.name}`:!u&&o?`Next`:``,_=o&&s?W(r(o),Z(t,o,!1)):``,x=o&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,C=v(e.levels[0])&&e.levels.every(t=>v(t)===v(e.levels[0]))?e.levels[0]:null,w=C&&(e.levels.every(e=>c(e)===c(C))?c(C):v(C)),T=a?C?[`Each level: ${v(C)}`]:U(e.levels.filter((n,r)=>!H(t,e.levels,r)).map(v).filter(Boolean)):[];return(0,S.jsx)(A,{"aria-label":`${e.name} achievement level ${n} of ${i}`,style:{alignItems:`flex-start`},children:(0,S.jsxs)(j,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,S.jsxs)(ue,{children:[(0,S.jsx)(`span`,{style:{minWidth:0},children:(0,S.jsx)(O,{"aria-expanded":d,"aria-label":`${f}, ${e.name} details`,onClick:()=>N(y,e.key),type:`button`,children:(0,S.jsx)(`strong`,{children:f})})}),(0,S.jsxs)(q,{children:[!d&&(0,S.jsx)($,{compact:!0,entry:e,state:t}),!u&&!a&&(0,S.jsxs)(X,{$color:F.color.textMuted,children:[n,`/`,i]})]})]}),d&&(0,S.jsx)($,{entry:e,state:t}),!d&&x&&(0,S.jsx)(I,{kind:`requirement`,label:`${e.name} next requirement`,children:x}),!d&&T.length>0&&(0,S.jsx)(I,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:T.join(`, `)}),d&&e.levels.map((n,i)=>{let a=p(t,n.id),o=m(t,n),s=!!h[n.id],l=o?a?`earned`:`open`:`hidden`,u=a?null:Z(t,n,!1),d=!C&&(s||!H(t,e.levels,i));return(0,S.jsxs)(ce,{"aria-label":`${e.name} level ${i+1} ${o?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,S.jsx)(le,{children:(0,S.jsxs)(M,{$oneLine:!0,style:{color:F.color.text,minWidth:0},children:[(0,S.jsx)(se,{state:l}),o?(0,S.jsxs)(O,{"aria-expanded":s,"aria-label":`${n.name} details`,onClick:()=>N(y,n.id),type:`button`,children:[i+1,`. `,n.name]}):`${i+1}. ${n.name}`,o&&!s&&(!a||!v(n))&&(0,S.jsxs)(z,{children:[(0,S.jsx)(P,{"aria-label":`requirement`,role:`img`,children:`◎`}),W(r(n),u,n.progressLabel)]}),o&&!s&&a&&d&&v(n)&&(0,S.jsxs)(B,{children:[(0,S.jsx)(P,{"aria-label":`reward`,role:`img`,children:`🎁`}),v(n)]})]})}),o&&s&&(0,S.jsxs)(V,{children:[(0,S.jsx)(I,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:W(b(n),u,n.progressLabel)}),c(n)&&(0,S.jsx)(I,{earned:a,full:!0,kind:`reward`,label:`${n.name} reward ${a?`earned`:`pending`}`,children:c(n)})]})]},n.id)}),d&&C&&(0,S.jsxs)(I,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,w]})]})},e.key)}let{def:n}=e,i=p(t,n.id),a=n.secret&&!i,o=!a&&!m(t,n),s=!!h[n.id],l=a||o||i?null:Z(t,n,!1),d=a?`???`:n.name,f=a||o?null:s?c(n):v(n),g=a||o||i&&!s&&f?``:W(s?b(n):r(n),l,n.progressLabel),_=f&&(i||s);return(0,S.jsxs)(A,{"aria-label":`${d} achievement ${i?`earned`:`not yet earned`}`,style:{alignItems:`flex-start`},children:[(0,S.jsxs)(j,{$earned:i,style:{flex:1,minWidth:0},children:[a||o?(0,S.jsx)(`strong`,{children:d}):(0,S.jsx)(O,{"aria-expanded":s,"aria-label":`${n.name} details`,onClick:()=>N(y,n.id),type:`button`,children:(0,S.jsx)(`strong`,{children:d})}),g&&(0,S.jsx)(I,{full:s,kind:`requirement`,label:`${n.name} requirement`,children:g}),_&&(0,S.jsx)(I,{earned:i,full:s,kind:`reward`,label:`${n.name} reward ${i?`earned`:`pending`}`,children:f})]}),(0,S.jsxs)(q,{style:{alignSelf:`baseline`},children:[i&&(0,S.jsx)(X,{$color:F.color.good,"aria-label":`done`,role:`img`,style:{fontSize:`1rem`,fontWeight:700},children:`✓`}),o&&(0,S.jsx)(X,{$color:F.color.textMuted,"aria-label":`not yet revealed`,role:`img`,children:`🔒`})]})]},n.id)})]},e.id)})})]})};export{he as default};