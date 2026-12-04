import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Go as r,Gt as i,Ls as a,St as o,Tt as s,Uo as c,Us as l,Vs as u,Wo as d,bt as f,di as p,fi as m,t as h,ui as g,vt as _,wt as v,xt as y,yt as b}from"./StatCard-p_Ke8o9_.js";import{t as x}from"./manualReveals-Djpdy-n2.js";var S=e(t(),1),C=a(),w=u.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,T=u.header`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,E=u.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  justify-content: space-between;
`,ee=u.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,te=u.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`,ne=u(h)`
  gap: 0.4rem;
`,re=u.section`
  display: flex;
  flex-direction: column;
`,ie=u.h2`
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
`,ae=u.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,oe=u.span`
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
`,se=u.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,D=u.button`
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
`,ce=u(D)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,O=u.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,k=u.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.45rem 0;
`,A=u.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=u.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=u.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,N=u(M)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,C.jsxs)(j,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,C.jsx)(M,{"aria-label":P[e].label,role:`img`,children:P[e].glyph}),a]}),I={earned:`✓`,open:`○`,hidden:`🔒`},L=u(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,le=({state:e})=>(0,C.jsx)(L,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),ue=u.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,de=u.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=u(D)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,fe=u.span`
  color: ${e=>e.theme.color.textMuted};
`,z=u.span`
  color: ${e=>e.theme.color.good};
`,B=u.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&p(e,r.id)),pe=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=u.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${U(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,G=u.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,K=u.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,me=u.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,he=u.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,ge=u.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,q=u.span`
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
`,J=u.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,Y=(e,t,n)=>{let r=y(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},_e=e=>{let t=[],n={};return e.forEach(e=>{let i=r[e.id];i?(n[i.id]||(n[i.id]={key:i.id,name:i.name,levels:[]},t.push(n[i.id])),n[i.id].levels.push(e)):t.push({key:e.id,def:e})}),t},X=3,ve=(e,t)=>t.filter(t=>!t.secret&&!p(e,t.id)&&m(e,t)).map(t=>({def:t,progress:y(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,X),Z=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!p(t,e.id)),i=e.levels.filter(e=>p(t,e.id)).length;return(0,C.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,C.jsx)(K,{$state:p(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Q=({game:e,onOpenManual:t})=>{let{state:r}=e,[a,u]=(0,S.useState)({}),h=(0,S.useRef)({}),[y,M]=(0,S.useState)({}),P=(e,t)=>e(e=>({...e,[t]:!e[t]})),I=l(),L=!!t&&g(r,x[`achievements section`]),U=new Set(i(r)),W=d.map(e=>({...e,members:c.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||g(r,e.reveal)||e.members.some(e=>m(r,e))),K=ve(r,W.flatMap(e=>e.members)),X=s(r),Q=W.reduce((e,t)=>e+_(r,t.id).bonus,0),$=W.reduce((e,t)=>e+_(r,t.id).total,0);return(0,C.jsxs)(w,{children:[(0,C.jsxs)(T,{children:[(0,C.jsxs)(E,{children:[(0,C.jsx)(`h1`,{children:`Achievements`}),(0,C.jsxs)(ee,{children:[(0,C.jsxs)(`span`,{"aria-label":`total stars ${X} of ${$}${Q>0?`, including ${Q} bonus`:``}`,children:[X,`/`,$,` stars`]}),` · `,(0,C.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((f(r)-1)*100),`%`]})]})]}),(0,C.jsx)(q,{$percent:$>0?Math.round(X/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),K.length>0&&(0,C.jsxs)(ne,{"aria-label":`up next`,children:[(0,C.jsx)(ae,{children:`Up next`}),K.map(({def:e,current:t,target:r})=>(0,C.jsxs)(he,{"aria-label":`${e.name} up next ${t} of ${r}`,children:[(0,C.jsxs)(ge,{children:[(0,C.jsx)(`strong`,{children:e.name}),(0,C.jsxs)(J,{$color:I.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,r]})]}),(0,C.jsx)(q,{$percent:Math.round(t/r*100)}),(0,C.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:n(e)})]},e.id))]}),(0,C.jsx)(te,{"aria-label":`achievements page`,children:W.map(e=>{let i=e.members.filter(e=>p(r,e.id)).length,s=U.has(e.id),c=_(r,e.id),l=_e(e.members),d=l.length===1&&l[0].levels?l[0]:null,f=[...e.members].reverse().find(e=>p(r,e.id));h.current[e.id]??=i>0&&!s;let g=a[e.id]??h.current[e.id],x=`${i}/${e.members.length}${s&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,C.jsxs)(re,{"aria-label":`${e.name} achievement group`,children:[(0,C.jsx)(ie,{$rule:g||i===0,children:(0,C.jsxs)(ce,{"aria-expanded":g,"aria-label":`${e.name}${f?` · ${f.name}`:``} · ${x} group`,onClick:()=>u(t=>({...t,[e.id]:!g})),type:`button`,children:[(0,C.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,C.jsxs)(oe,{children:[f&&(0,C.jsx)(se,{"aria-label":`${e.name} latest ${f.name}`,children:f.name}),f&&(0,C.jsx)(`span`,{children:`\xA0·\xA0`}),(0,C.jsx)(J,{$color:s?I.color.good:I.color.textMuted,"aria-label":`${e.name} ${i} of ${e.members.length} earned${s?`, group complete`:``}`,style:{fontSize:`inherit`},children:x}),(0,C.jsx)(O,{$open:g,"aria-hidden":`true`,children:`›`})]})]})}),!g&&i>0&&(0,C.jsx)(q,{$percent:Math.round(i/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),g&&l.map(e=>{if(e.levels){let i=e.levels.filter(e=>p(r,e.id)).length,a=e.levels.length,s=i===a,c=e.levels.find(e=>!p(r,e.id)),l=m(r,c),u=[...e.levels].reverse().find(e=>p(r,e.id))??e.levels[0],f=!!y[e.key],h=d?c?`Next: ${c.name}`:`All ${a} levels`:u.name,g=!d&&c&&c!==u?`Next: ${c.name}`:!d&&c?`Next`:``,_=c&&l?H(n(c),Y(r,c,!1)):``,x=c&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,S=v(e.levels[0])&&e.levels.every(t=>v(t)===v(e.levels[0]))?e.levels[0]:null,w=S&&(e.levels.every(e=>o(e)===o(S))?o(S):v(S)),T=s?S?[`Each level: ${v(S)}`]:pe(e.levels.filter((t,n)=>!V(r,e.levels,n)).map(v).filter(Boolean)):[];return(0,C.jsx)(k,{"aria-label":`${e.name} achievement level ${i} of ${a}`,style:{alignItems:`flex-start`},children:(0,C.jsxs)(A,{$earned:i>0,style:{flex:1,minWidth:0},children:[(0,C.jsxs)(me,{children:[(0,C.jsx)(`span`,{style:{minWidth:0},children:(0,C.jsx)(D,{"aria-expanded":f,"aria-label":`${h}, ${e.name} details`,onClick:()=>P(M,e.key),type:`button`,children:(0,C.jsx)(`strong`,{children:h})})}),(0,C.jsxs)(G,{children:[!f&&(0,C.jsx)(Z,{compact:!0,entry:e,state:r}),!d&&!s&&(0,C.jsxs)(J,{$color:I.color.textMuted,children:[i,`/`,a]})]})]}),f&&(0,C.jsx)(Z,{entry:e,state:r}),!f&&x&&(0,C.jsx)(F,{kind:`requirement`,label:`${e.name} next requirement`,children:x}),!f&&T.length>0&&(0,C.jsx)(F,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:T.join(`, `)}),f&&e.levels.map((i,a)=>{let s=p(r,i.id),c=m(r,i),l=!!y[i.id],u=c?s?`earned`:`open`:`hidden`,d=s?null:Y(r,i,!1),f=!S&&(l||!V(r,e.levels,a));return(0,C.jsxs)(ue,{"aria-label":`${e.name} level ${a+1} ${c?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,C.jsx)(de,{children:(0,C.jsxs)(j,{$oneLine:!0,style:{color:I.color.text,minWidth:0},children:[(0,C.jsx)(le,{state:u}),c?(0,C.jsxs)(D,{"aria-expanded":l,"aria-label":`${i.name} details`,onClick:()=>P(M,i.id),type:`button`,children:[a+1,`. `,i.name]}):`${a+1}. ${i.name}`,c&&i.details&&L&&(0,C.jsx)(R,{"aria-label":`${i.name} in the Manual`,onClick:()=>t(i.id),type:`button`,children:`ⓘ`}),c&&!l&&(!s||!v(i))&&(0,C.jsxs)(fe,{children:[(0,C.jsx)(N,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(n(i),d,i.progressLabel)]}),c&&!l&&s&&f&&v(i)&&(0,C.jsxs)(z,{children:[(0,C.jsx)(N,{"aria-label":`reward`,role:`img`,children:`🎁`}),v(i)]})]})}),c&&l&&(0,C.jsxs)(B,{children:[(0,C.jsx)(F,{full:!0,kind:`requirement`,label:`${i.name} requirement`,children:H(b(i),d,i.progressLabel)}),o(i)&&(0,C.jsx)(F,{earned:s,full:!0,kind:`reward`,label:`${i.name} reward ${s?`earned`:`pending`}`,children:o(i)})]})]},i.id)}),f&&S&&(0,C.jsxs)(F,{earned:i>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,w]})]})},e.key)}let{def:i}=e,a=p(r,i.id),s=i.secret&&!a,c=!s&&!m(r,i),l=!!y[i.id],u=s||c||a?null:Y(r,i,!1),f=s?`???`:i.name,h=s||c?null:l?o(i):v(i),g=s||c||a&&!l&&h?``:H(l?b(i):n(i),u,i.progressLabel),_=h&&(a||l);return(0,C.jsxs)(k,{"aria-label":`${f} achievement ${a?`earned`:`not yet earned`}`,style:{alignItems:`flex-start`},children:[(0,C.jsxs)(A,{$earned:a,style:{flex:1,minWidth:0},children:[s||c?(0,C.jsx)(`strong`,{children:f}):(0,C.jsxs)(`span`,{children:[(0,C.jsx)(D,{"aria-expanded":l,"aria-label":`${i.name} details`,onClick:()=>P(M,i.id),type:`button`,children:(0,C.jsx)(`strong`,{children:f})}),i.details&&L&&(0,C.jsx)(R,{"aria-label":`${i.name} in the Manual`,onClick:()=>t(i.id),type:`button`,children:`ⓘ`})]}),g&&(0,C.jsx)(F,{full:l,kind:`requirement`,label:`${i.name} requirement`,children:g}),_&&(0,C.jsx)(F,{earned:a,full:l,kind:`reward`,label:`${i.name} reward ${a?`earned`:`pending`}`,children:h})]}),(0,C.jsxs)(G,{style:{alignSelf:`baseline`},children:[a&&(0,C.jsx)(J,{$color:I.color.good,"aria-label":`done`,role:`img`,style:{fontSize:`1rem`,fontWeight:700},children:`✓`}),c&&(0,C.jsx)(J,{$color:I.color.textMuted,"aria-label":`not yet revealed`,role:`img`,children:`🔒`})]})]},i.id)})]},e.id)})})]})};export{Q as default};