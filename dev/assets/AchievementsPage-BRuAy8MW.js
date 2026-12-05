import{r as e,t}from"./react-DvXU6kJ2.js";import{At as n,Ct as r,Dt as i,Et as a,Ot as o,Tt as s,Xo as c,Xt as l,Yo as u,Zo as d,_i as f,ac as p,ec as m,gi as h,hi as g,ic as _,kt as v,oc as y,r as b,t as x,wt as ee}from"./StatCard-Bkp-h5U-.js";import{t as S}from"./manualReveals-Djpdy-n2.js";var C=e(t(),1),w=m(),T={page:`#0d0a16`,surface:`#17122a`,surfaceRaised:`#1e1631`,surfaceSunken:`#241b3d`,border:`#3a2d5c`,borderStrong:`#4d3d78`,text:`#ece8ff`,textMuted:`#a89fc4`,textFaint:`#7a6f9a`,accent:`#b39bff`,warn:`#b39bff`,good:`#7ee0a3`},te=e=>({...e,color:{...e.color,...T},font:{...e.font,display:e.font.mono,body:e.font.mono}}),E=`tens2dkwebq7ylr3x.onion`,ne=_.div`
  background: linear-gradient(135deg, ${T.page} 0%, #1e1631 100%);
  border: 1px dashed ${T.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${T.text};
  font-family: ${e=>e.theme.font.mono};
  margin: calc(1.25rem + env(safe-area-inset-top)) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,re=_.span`
  color: ${T.textFaint};
  font-size: 0.75rem;
`,ie=_.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,D=_.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,O=_.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ae=_.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,oe=_(x)`
  gap: 0.4rem;
`,se=_(x)`
  gap: 0.35rem;
`,ce=_.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,le=_.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ue=_.span`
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
`,de=_.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=_.button`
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
`,fe=_(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,pe=_.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,A=_.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=_.span`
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
`,M=_.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,N=_.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,P=_.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,F=_(P)`
  margin-left: 0.5em;
`,I={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},L=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,w.jsxs)(N,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,w.jsx)(P,{"aria-label":I[e].label,role:`img`,children:I[e].glyph}),a]}),R={earned:`✓`,open:`○`,hidden:`🔒`},z=_(P)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,me=({state:e})=>(0,w.jsx)(z,{$earned:e===`earned`,"aria-hidden":`true`,children:R[e]}),he=_.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ge=_.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,B=_(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,_e=_.span`
  color: ${e=>e.theme.color.textMuted};
`,ve=_.span`
  color: ${e=>e.theme.color.good};
`,ye=_.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&h(e,r.id)),be=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=_.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${U(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,xe=_.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,G=_.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Se=_.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ce=_.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,we=_.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,K=_.span`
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
`,q=_.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,J=(e,t,n)=>{let r=a(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Te=e=>{let t=[],n={};return e.forEach(e=>{let r=d[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Y=3,Ee=(e,t)=>t.filter(t=>!t.secret&&!h(e,t.id)&&f(e,t)).map(t=>({def:t,progress:a(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Y),X=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!h(t,e.id)),i=e.levels.filter(e=>h(t,e.id)).length;return(0,w.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,w.jsx)(G,{$state:h(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Z=({game:e,onOpenManual:t,darkWeb:a=!1})=>{let{state:d}=e,[m,_]=(0,C.useState)({}),x=(0,C.useRef)({}),[T,P]=(0,C.useState)({}),I=(e,t)=>e(e=>({...e,[t]:!e[t]})),R=y(),z=!!t&&g(d,S[`achievements section`]),U=new Set(l(d)),W=c.map(e=>({...e,members:u.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===a).filter(e=>!e.reveal||g(d,e.reveal)||e.members.some(e=>f(d,e))),G=a?W.reduce((e,t)=>e+t.members.length,0):0,Y=a?W.reduce((e,t)=>e+t.members.filter(e=>h(d,e.id)).length,0):0,Z=Ee(d,W.flatMap(e=>e.members)),Q=n(d),De=W.reduce((e,t)=>e+r(d,t.id).bonus,0),$=W.reduce((e,t)=>e+r(d,t.id).total,0),Oe=(0,w.jsxs)(ie,{children:[a?(0,w.jsxs)(D,{children:[(0,w.jsxs)(b,{title:`Dark web`,children:[(0,w.jsx)(re,{"aria-hidden":`true`,children:E}),(0,w.jsxs)(O,{"aria-label":`secrets ${Y} of ${G}`,children:[Y,`/`,G,` leaks`]})]}),(0,w.jsx)(K,{$percent:G>0?Math.round(Y/G*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,w.jsxs)(D,{children:[(0,w.jsx)(b,{title:`Achievements`,children:(0,w.jsxs)(O,{children:[(0,w.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${De>0?`, including ${De} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,w.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((s(d)-1)*100),`%`]})]})}),(0,w.jsx)(K,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,w.jsxs)(oe,{"aria-label":`up next`,children:[(0,w.jsx)(le,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,w.jsxs)(Ce,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,w.jsxs)(we,{children:[(0,w.jsx)(`strong`,{children:e.name}),(0,w.jsxs)(q,{$color:R.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,w.jsx)(K,{$percent:Math.round(t/n*100)}),(0,w.jsx)(L,{kind:`requirement`,label:`${e.name} up next details`,children:o(e)})]},e.id))]}),(0,w.jsx)(ae,{"aria-label":`achievements page`,children:W.map(e=>{let n=e.members.filter(e=>h(d,e.id)).length,s=U.has(e.id),c=r(d,e.id),l=Te(e.members),u=l.length===1&&l[0].levels?l[0]:null,p=[...e.members].reverse().find(e=>h(d,e.id));x.current[e.id]??=n>0&&!s;let g=a||(m[e.id]??x.current[e.id]),y=`${n}/${e.members.length}${s&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,w.jsxs)(se,{"aria-label":`${e.name} achievement group`,children:[!a&&(0,w.jsx)(ce,{children:(0,w.jsxs)(fe,{"aria-expanded":g,"aria-label":`${e.name}${p?` · ${p.name}`:``} · ${y} group`,onClick:()=>_(t=>({...t,[e.id]:!g})),type:`button`,children:[(0,w.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,w.jsxs)(ue,{children:[p&&(0,w.jsx)(de,{"aria-label":`${e.name} latest ${p.name}`,children:p.name}),p&&(0,w.jsx)(`span`,{children:`\xA0·\xA0`}),(0,w.jsx)(q,{$color:s?R.color.good:R.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${s?`, group complete`:``}`,style:{fontSize:`inherit`},children:y}),(0,w.jsx)(pe,{$open:g,"aria-hidden":`true`,children:`›`})]})]})}),!g&&n>0&&(0,w.jsx)(K,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),g&&l.map(e=>{if(e.levels){let n=e.levels.filter(e=>h(d,e.id)).length,r=e.levels.length,a=n===r,s=e.levels.find(e=>!h(d,e.id)),c=f(d,s),l=[...e.levels].reverse().find(e=>h(d,e.id))??e.levels[0],p=!!T[e.key],m=u?s?`Next: ${s.name}`:`All ${r} levels`:l.name,g=!u&&s&&s!==l?`Next: ${s.name}`:!u&&s?`Next`:``,_=s&&c?H(o(s),J(d,s,!1)):``,y=s&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,b=v(e.levels[0])&&e.levels.every(t=>v(t)===v(e.levels[0]))?e.levels[0]:null,x=b&&(e.levels.every(e=>i(e)===i(b))?i(b):v(b)),S=a?b?[`Each level: ${v(b)}`]:be(e.levels.filter((t,n)=>!V(d,e.levels,n)).map(v).filter(Boolean)):[];return(0,w.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${r}`,children:[(0,w.jsx)(j,{$earned:a,"aria-hidden":`true`,children:a?`✓`:u?n:`○`}),(0,w.jsxs)(M,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,w.jsxs)(Se,{children:[(0,w.jsx)(`span`,{style:{minWidth:0},children:(0,w.jsx)(k,{"aria-expanded":p,"aria-label":`${m}, ${e.name} details`,onClick:()=>I(P,e.key),type:`button`,children:(0,w.jsx)(`strong`,{children:m})})}),(0,w.jsxs)(xe,{children:[!p&&(0,w.jsx)(X,{compact:!0,entry:e,state:d}),!u&&!a&&(0,w.jsxs)(q,{$color:R.color.textMuted,children:[n,`/`,r]})]})]}),p&&(0,w.jsx)(X,{entry:e,state:d}),!p&&y&&(0,w.jsx)(L,{kind:`requirement`,label:`${e.name} next requirement`,children:y}),!p&&S.length>0&&(0,w.jsx)(L,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:S.join(`, `)}),p&&e.levels.map((n,r)=>{let a=h(d,n.id),s=f(d,n),c=!!T[n.id],l=s?a?`earned`:`open`:`hidden`,u=a?null:J(d,n,!1),p=!b&&(c||!V(d,e.levels,r));return(0,w.jsxs)(he,{"aria-label":`${e.name} level ${r+1} ${s?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,w.jsx)(ge,{children:(0,w.jsxs)(N,{$oneLine:!0,style:{color:R.color.text,minWidth:0},children:[(0,w.jsx)(me,{state:l}),s?(0,w.jsxs)(k,{"aria-expanded":c,"aria-label":`${n.name} details`,onClick:()=>I(P,n.id),type:`button`,children:[r+1,`. `,n.name]}):`${r+1}. ${n.name}`,s&&n.details&&z&&(0,w.jsx)(B,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),s&&!c&&(!a||!v(n))&&(0,w.jsxs)(_e,{children:[(0,w.jsx)(F,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(o(n),u,n.progressLabel)]}),s&&!c&&a&&p&&v(n)&&(0,w.jsxs)(ve,{children:[(0,w.jsx)(F,{"aria-label":`reward`,role:`img`,children:`🎁`}),v(n)]})]})}),s&&c&&(0,w.jsxs)(ye,{children:[(0,w.jsx)(L,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:H(ee(n),u,n.progressLabel)}),i(n)&&(0,w.jsx)(L,{earned:a,full:!0,kind:`reward`,label:`${n.name} reward ${a?`earned`:`pending`}`,children:i(n)})]})]},n.id)}),p&&b&&(0,w.jsxs)(L,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,x]})]})]},e.key)}let{def:n}=e,r=h(d,n.id),a=n.secret&&!r,s=!a&&!f(d,n),c=!!T[n.id],l=a||s||r?null:J(d,n,!1),p=a?`???`:n.name,m=a||s?null:c?i(n):v(n),g=a||s||r&&!c&&m?``:H(c?ee(n):o(n),l,n.progressLabel),_=m&&(r||c);return(0,w.jsxs)(A,{"aria-label":`${p} achievement ${r?`earned`:`not yet earned`}`,children:[r?(0,w.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):s?(0,w.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,w.jsx)(j,{"aria-hidden":`true`,children:a?`?`:`○`}),(0,w.jsxs)(M,{$earned:r,style:{flex:1,minWidth:0},children:[a||s?(0,w.jsx)(`strong`,{children:p}):(0,w.jsxs)(`span`,{children:[(0,w.jsx)(k,{"aria-expanded":c,"aria-label":`${n.name} details`,onClick:()=>I(P,n.id),type:`button`,children:(0,w.jsx)(`strong`,{children:p})}),n.details&&z&&(0,w.jsx)(B,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`})]}),g&&(0,w.jsx)(L,{full:c,kind:`requirement`,label:`${n.name} requirement`,children:g}),_&&(0,w.jsx)(L,{earned:r,full:c,kind:`reward`,label:`${n.name} reward ${r?`earned`:`pending`}`,children:m})]})]},n.id)})]},e.id)})})]});return a?(0,w.jsx)(p,{theme:te,children:(0,w.jsx)(ne,{children:Oe})}):Oe};export{E as DARK_WEB_ADDRESS,Z as default};