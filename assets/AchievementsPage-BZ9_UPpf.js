import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-BkjvzXSm.js";import{At as r,Ci as i,Ft as a,It as o,Mt as s,Nt as c,Pt as l,Qo as u,Si as d,Xo as f,Zo as p,ac as m,h,jt as g,kt as _,n as v,nn as y,oc as b,sc as x,xi as S}from"./PageHeader-CPXhuCZ0.js";import{Z as C,g as ee,h as w}from"./index-DKtfaRlz.js";var T=e(t(),1),E=h(),D=`tens2dkwebq7ylr3x.onion`,te=m.div`
  background: linear-gradient(145deg, #1c122b, ${w.surface});
  border: 2px dotted ${w.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${w.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ne=m.button`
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
  &:focus-visible { outline: 2px solid ${w.accent}; }
  color: ${w.textFaint};
  font-size: 0.75rem;
`,re=m.span`
  color: ${w.text};
  font-size: 0.75rem;
`,ie=m.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ae=m.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,oe=m.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,se=m.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,ce=m(n)`
  gap: 0.4rem;
`,le=m(n)`
  gap: 0.35rem;
`,ue=m.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,de=m.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,fe=m.span`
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
`,pe=m.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=m.button`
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
`,me=m(O)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,he=m.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,ge=m.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,k=m.span`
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
`,A=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=m.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=m.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,N=m(M)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,E.jsxs)(j,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,E.jsx)(M,{"aria-label":P[e].label,role:`img`,children:P[e].glyph}),a]}),I={earned:`✓`,open:`○`,hidden:`🔒`},L=m(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,_e=({state:e})=>(0,E.jsx)(L,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),ve=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ye=m.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=m(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,be=m.span`
  color: ${e=>e.theme.color.textMuted};
`,xe=m.span`
  color: ${e=>e.theme.color.good};
`,Se=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,z=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&d(e,r.id)),Ce=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),B=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},V=e=>e>5?10:14,we=m.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${V(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Te=m.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,H=m.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ee=m.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=m.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,Oe=m.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,U=m.span`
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
`,W=m.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,G=(e,t,n)=>{let r=s(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ke=e=>{let t=[],n={};return e.forEach(e=>{let r=u[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},K=3,Ae=(e,t)=>t.filter(t=>!t.secret&&!d(e,t.id)&&i(e,t)).map(t=>({def:t,progress:s(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,K),je=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!d(t,e.id)),i=e.levels.filter(e=>d(t,e.id)).length;return(0,E.jsx)(we,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,E.jsx)(H,{$state:d(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},q=({game:e,onOpenManual:t,onOpenLeak:n,darkWeb:s=!1})=>{let{state:u,actions:m}=e,[h,w]=(0,T.useState)({}),M=(0,T.useRef)({}),[P,I]=(0,T.useState)({}),[L,V]=(0,T.useState)(!1),we=(e,t)=>e(e=>({...e,[t]:!e[t]})),H=(e,t=!1)=>{P[e]||(m?.recordTitleDescriptionOpened?.(),s&&t&&n?.(e)),we(I,e)},K=x(),q=!!t&&S(u,C[`achievements section`]),Me=new Set(y(u)),J=p.map(e=>({...e,members:f.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===s).filter(e=>!e.reveal||S(u,e.reveal)||e.members.some(e=>i(u,e))),Y=s?J.reduce((e,t)=>e+t.members.length,0):0,X=s?J.reduce((e,t)=>e+t.members.filter(e=>d(u,e.id)).length,0):0,Z=Ae(u,J.flatMap(e=>e.members)),Q=o(u),Ne=J.reduce((e,t)=>e+_(u,t.id).bonus,0),$=J.reduce((e,t)=>e+_(u,t.id).total,0),Pe=(0,E.jsxs)(ie,{children:[s?(0,E.jsxs)(ae,{children:[(0,E.jsxs)(v,{title:`Dark web`,children:[(0,E.jsx)(ne,{type:`button`,onClick:()=>{m?.recordEasterEgg?.(`darkWebAddressTapped`),V(!0)},children:D}),(0,E.jsx)(re,{role:`status`,children:L?`404 · Address not found.`:``}),(0,E.jsxs)(oe,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,E.jsx)(U,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,E.jsxs)(ae,{children:[(0,E.jsx)(v,{title:`Achievements`,children:(0,E.jsxs)(oe,{children:[(0,E.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${Ne>0?`, including ${Ne} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,E.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((g(u)-1)*100),`%`]})]})}),(0,E.jsx)(U,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,E.jsxs)(ce,{"aria-label":`up next`,children:[(0,E.jsx)(de,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,E.jsxs)(De,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,E.jsxs)(Oe,{children:[(0,E.jsx)(`strong`,{children:e.name}),(0,E.jsxs)(W,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,E.jsx)(U,{$percent:Math.round(t/n*100)}),(0,E.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:l(e)})]},e.id))]}),(0,E.jsx)(se,{"aria-label":`achievements page`,children:J.map(e=>{let n=e.members.filter(e=>d(u,e.id)).length,o=Me.has(e.id),f=_(u,e.id),p=ke(e.members),m=p.length===1&&p[0].levels?p[0]:null;M.current[e.id]??=n>0&&!o;let g=s||(h[e.id]??M.current[e.id]),v=o&&!g?null:[...e.members].reverse().find(e=>d(u,e.id)),y=`${n}/${e.members.length}${o&&f.bonus>0?` · +${f.bonus} star${f.bonus===1?``:`s`}`:``}`;return(0,E.jsxs)(le,{"aria-label":`${e.name} achievement group`,children:[!s&&(0,E.jsx)(ue,{children:(0,E.jsxs)(me,{"aria-expanded":g,"aria-label":`${e.name}${v?` · ${v.name}`:``} · ${y} group`,onClick:()=>w(t=>({...t,[e.id]:!g})),type:`button`,children:[(0,E.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,E.jsxs)(fe,{children:[v&&(0,E.jsx)(pe,{"aria-label":`${e.name} latest ${v.name}`,children:v.name}),v&&(0,E.jsx)(`span`,{children:`\xA0·\xA0`}),(0,E.jsx)(W,{$color:o?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${o?`, group complete`:``}`,style:{fontSize:`inherit`},children:y}),(0,E.jsx)(he,{$open:g,"aria-hidden":`true`,children:`›`})]})]})}),!g&&n>0&&(0,E.jsx)(U,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),g&&p.map(e=>{if(e.levels){let n=e.levels.filter(e=>d(u,e.id)).length,o=e.levels.length,s=n===o,f=e.levels.find(e=>!d(u,e.id)),p=i(u,f),h=[...e.levels].reverse().find(e=>d(u,e.id))??e.levels[0],g=!!P[e.key],_=m?f?`Next: ${f.name}`:`All ${o} levels`:h.name,v=!m&&f&&f!==h?`Next: ${f.name}`:!m&&f?`Next`:``,y=f&&p?B(l(f),G(u,f,!1)):``,b=f&&(y||v!==`Next`)?[v,y].filter(Boolean).join(v===`Next`?`: `:` · `):null,x=a(e.levels[0])&&e.levels.every(t=>a(t)===a(e.levels[0]))?e.levels[0]:null,S=x&&(e.levels.every(e=>c(e)===c(x))?c(x):a(x)),C=s?x?[`Each level: ${a(x)}`]:Ce(e.levels.filter((t,n)=>!z(u,e.levels,n)).map(a).filter(Boolean)):[];return(0,E.jsxs)(ge,{"aria-label":`${e.name} achievement level ${n} of ${o}`,children:[(0,E.jsx)(k,{$earned:s,"aria-hidden":`true`,children:s?`✓`:m?n:`○`}),(0,E.jsxs)(A,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,E.jsxs)(Ee,{children:[(0,E.jsx)(`span`,{style:{minWidth:0},children:(0,E.jsx)(O,{"aria-expanded":g,"aria-label":`${_}, ${e.name} details`,onClick:()=>H(e.key),type:`button`,children:(0,E.jsx)(`strong`,{children:_})})}),(0,E.jsxs)(Te,{children:[!g&&(0,E.jsx)(je,{compact:!0,entry:e,state:u}),!m&&!s&&(0,E.jsxs)(W,{$color:K.color.textMuted,children:[n,`/`,o]})]})]}),g&&(0,E.jsx)(je,{entry:e,state:u}),!g&&b&&(0,E.jsx)(F,{kind:`requirement`,label:`${e.name} next requirement`,children:b}),!g&&C.length>0&&(0,E.jsx)(F,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:C.join(`, `)}),g&&e.levels.map((n,o)=>{let s=d(u,n.id),f=i(u,n),p=!!P[n.id],m=f?s?`earned`:`open`:`hidden`,h=s?null:G(u,n,!1),g=!x&&(p||!z(u,e.levels,o));return(0,E.jsxs)(ve,{"aria-label":`${e.name} level ${o+1} ${f?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,E.jsx)(ye,{children:(0,E.jsxs)(j,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,E.jsx)(_e,{state:m}),f?(0,E.jsxs)(O,{"aria-expanded":p,"aria-label":`${n.name} details`,onClick:()=>H(n.id),type:`button`,children:[o+1,`. `,n.name]}):`${o+1}. ${n.name}`,f&&n.details&&q&&(0,E.jsx)(R,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),f&&!p&&(!s||!a(n))&&(0,E.jsxs)(be,{children:[(0,E.jsx)(N,{"aria-label":`requirement`,role:`img`,children:`◎`}),B(l(n),h,n.progressLabel)]}),f&&!p&&s&&g&&a(n)&&(0,E.jsxs)(xe,{children:[(0,E.jsx)(N,{"aria-label":`reward`,role:`img`,children:`🎁`}),a(n)]})]})}),f&&p&&(0,E.jsxs)(Se,{children:[(0,E.jsx)(F,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:B(r(n),h,n.progressLabel)}),c(n)&&(0,E.jsx)(F,{earned:s,full:!0,kind:`reward`,label:`${n.name} reward ${s?`earned`:`pending`}`,children:c(n)})]})]},n.id)}),g&&x&&(0,E.jsxs)(F,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]})]},e.key)}let{def:n}=e,o=d(u,n.id),f=n.secret&&!o,p=!f&&!i(u,n),h=!!P[n.id],g=f||p||o?null:G(u,n,!1),_=f?`???`:n.name,v=f||p?null:h?c(n):a(n),y=f||p||o&&!h&&v?``:B(h?r(n):l(n),g,n.progressLabel),b=v&&(o||h);return(0,E.jsxs)(ge,{"aria-label":`${_} achievement ${o?`earned`:`not yet earned`}`,children:[o?(0,E.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):p?(0,E.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,E.jsx)(k,{"aria-hidden":`true`,children:f?`?`:`○`}),(0,E.jsxs)(A,{$earned:o,style:{flex:1,minWidth:0},children:[f||p?(0,E.jsx)(`strong`,{children:_}):(0,E.jsxs)(`span`,{children:[(0,E.jsx)(O,{"aria-expanded":h,"aria-label":`${n.name} details`,onClick:()=>H(n.id,o),type:`button`,children:(0,E.jsx)(`strong`,{children:_})}),n.details&&q&&(0,E.jsx)(R,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`})]}),y&&(0,E.jsx)(F,{full:h,kind:`requirement`,label:`${n.name} requirement`,children:y}),b&&(0,E.jsx)(F,{earned:o,full:h||s,kind:`reward`,label:`${n.name} reward ${o?`earned`:`pending`}`,children:v})]})]},n.id)})]},e.id)})})]});return s?(0,E.jsx)(b,{theme:ee,children:(0,E.jsx)(te,{"data-dark-web-frame":!0,children:Pe})}):Pe};export{D as DARK_WEB_ADDRESS,q as default};