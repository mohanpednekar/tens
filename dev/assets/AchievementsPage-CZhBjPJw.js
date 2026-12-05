import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-BNeRZ4tS.js";import{Ct as r,Dt as i,Et as a,Jo as o,Ot as s,St as c,Tt as l,Xo as u,Yo as d,Yt as f,cc as p,gi as m,hi as h,ic as g,kt as _,lc as v,mi as y,n as b,uc as x,wt as ee}from"./PageHeader-BJCFqJ2J.js";import{j as S}from"./index-C-_M6yQ9.js";var C=e(t(),1),w=g(),T={page:`#0d0a16`,surface:`#17122a`,surfaceRaised:`#1e1631`,surfaceSunken:`#241b3d`,border:`#3a2d5c`,borderStrong:`#4d3d78`,text:`#ece8ff`,textMuted:`#a89fc4`,textFaint:`#7a6f9a`,accent:`#b39bff`,warn:`#b39bff`,good:`#7ee0a3`},te=e=>({...e,color:{...e.color,...T},font:{...e.font,display:e.font.mono,body:e.font.mono}}),E=`tens2dkwebq7ylr3x.onion`,ne=p.div`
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
`,re=p.span`
  color: ${T.textFaint};
  font-size: 0.75rem;
`,ie=p.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,D=p.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,O=p.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ae=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,oe=p(n)`
  gap: 0.4rem;
`,se=p(n)`
  gap: 0.35rem;
`,ce=p.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,le=p.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ue=p.span`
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
`,de=p.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=p.button`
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
`,fe=p(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,pe=p.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,A=p.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=p.span`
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
`,M=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,N=p.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,P=p.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,F=p(P)`
  margin-left: 0.5em;
`,I={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},L=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,w.jsxs)(N,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,w.jsx)(P,{"aria-label":I[e].label,role:`img`,children:I[e].glyph}),a]}),R={earned:`✓`,open:`○`,hidden:`🔒`},z=p(P)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,me=({state:e})=>(0,w.jsx)(z,{$earned:e===`earned`,"aria-hidden":`true`,children:R[e]}),he=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ge=p.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,B=p(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,_e=p.span`
  color: ${e=>e.theme.color.textMuted};
`,ve=p.span`
  color: ${e=>e.theme.color.good};
`,ye=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&h(e,r.id)),be=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=p.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${U(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,xe=p.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,G=p.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Se=p.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ce=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,we=p.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,K=p.span`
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
`,q=p.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,J=(e,t,n)=>{let r=l(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Te=e=>{let t=[],n={};return e.forEach(e=>{let r=u[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Y=3,Ee=(e,t)=>t.filter(t=>!t.secret&&!h(e,t.id)&&m(e,t)).map(t=>({def:t,progress:l(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Y),X=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!h(t,e.id)),i=e.levels.filter(e=>h(t,e.id)).length;return(0,w.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,w.jsx)(G,{$state:h(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Z=({game:e,onOpenManual:t,darkWeb:n=!1})=>{let{state:l}=e,[u,p]=(0,C.useState)({}),g=(0,C.useRef)({}),[T,P]=(0,C.useState)({}),I=(e,t)=>e(e=>({...e,[t]:!e[t]})),R=x(),z=!!t&&y(l,S[`achievements section`]),U=new Set(f(l)),W=d.map(e=>({...e,members:o.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===n).filter(e=>!e.reveal||y(l,e.reveal)||e.members.some(e=>m(l,e))),G=n?W.reduce((e,t)=>e+t.members.length,0):0,Y=n?W.reduce((e,t)=>e+t.members.filter(e=>h(l,e.id)).length,0):0,Z=Ee(l,W.flatMap(e=>e.members)),Q=_(l),De=W.reduce((e,t)=>e+c(l,t.id).bonus,0),$=W.reduce((e,t)=>e+c(l,t.id).total,0),Oe=(0,w.jsxs)(ie,{children:[n?(0,w.jsxs)(D,{children:[(0,w.jsxs)(b,{title:`Dark web`,children:[(0,w.jsx)(re,{"aria-hidden":`true`,children:E}),(0,w.jsxs)(O,{"aria-label":`secrets ${Y} of ${G}`,children:[Y,`/`,G,` leaks`]})]}),(0,w.jsx)(K,{$percent:G>0?Math.round(Y/G*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,w.jsxs)(D,{children:[(0,w.jsx)(b,{title:`Achievements`,children:(0,w.jsxs)(O,{children:[(0,w.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${De>0?`, including ${De} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,w.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((ee(l)-1)*100),`%`]})]})}),(0,w.jsx)(K,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,w.jsxs)(oe,{"aria-label":`up next`,children:[(0,w.jsx)(le,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,w.jsxs)(Ce,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,w.jsxs)(we,{children:[(0,w.jsx)(`strong`,{children:e.name}),(0,w.jsxs)(q,{$color:R.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,w.jsx)(K,{$percent:Math.round(t/n*100)}),(0,w.jsx)(L,{kind:`requirement`,label:`${e.name} up next details`,children:i(e)})]},e.id))]}),(0,w.jsx)(ae,{"aria-label":`achievements page`,children:W.map(e=>{let o=e.members.filter(e=>h(l,e.id)).length,d=U.has(e.id),f=c(l,e.id),_=Te(e.members),v=_.length===1&&_[0].levels?_[0]:null,y=[...e.members].reverse().find(e=>h(l,e.id));g.current[e.id]??=o>0&&!d;let b=n||(u[e.id]??g.current[e.id]),x=`${o}/${e.members.length}${d&&f.bonus>0?` · +${f.bonus} star${f.bonus===1?``:`s`}`:``}`;return(0,w.jsxs)(se,{"aria-label":`${e.name} achievement group`,children:[!n&&(0,w.jsx)(ce,{children:(0,w.jsxs)(fe,{"aria-expanded":b,"aria-label":`${e.name}${y?` · ${y.name}`:``} · ${x} group`,onClick:()=>p(t=>({...t,[e.id]:!b})),type:`button`,children:[(0,w.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,w.jsxs)(ue,{children:[y&&(0,w.jsx)(de,{"aria-label":`${e.name} latest ${y.name}`,children:y.name}),y&&(0,w.jsx)(`span`,{children:`\xA0·\xA0`}),(0,w.jsx)(q,{$color:d?R.color.good:R.color.textMuted,"aria-label":`${e.name} ${o} of ${e.members.length} earned${d?`, group complete`:``}`,style:{fontSize:`inherit`},children:x}),(0,w.jsx)(pe,{$open:b,"aria-hidden":`true`,children:`›`})]})]})}),!b&&o>0&&(0,w.jsx)(K,{$percent:Math.round(o/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),b&&_.map(e=>{if(e.levels){let n=e.levels.filter(e=>h(l,e.id)).length,o=e.levels.length,c=n===o,u=e.levels.find(e=>!h(l,e.id)),d=m(l,u),f=[...e.levels].reverse().find(e=>h(l,e.id))??e.levels[0],p=!!T[e.key],g=v?u?`Next: ${u.name}`:`All ${o} levels`:f.name,_=!v&&u&&u!==f?`Next: ${u.name}`:!v&&u?`Next`:``,y=u&&d?H(i(u),J(l,u,!1)):``,b=u&&(y||_!==`Next`)?[_,y].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=s(e.levels[0])&&e.levels.every(t=>s(t)===s(e.levels[0]))?e.levels[0]:null,ee=x&&(e.levels.every(e=>a(e)===a(x))?a(x):s(x)),S=c?x?[`Each level: ${s(x)}`]:be(e.levels.filter((t,n)=>!V(l,e.levels,n)).map(s).filter(Boolean)):[];return(0,w.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${o}`,children:[(0,w.jsx)(j,{$earned:c,"aria-hidden":`true`,children:c?`✓`:v?n:`○`}),(0,w.jsxs)(M,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,w.jsxs)(Se,{children:[(0,w.jsx)(`span`,{style:{minWidth:0},children:(0,w.jsx)(k,{"aria-expanded":p,"aria-label":`${g}, ${e.name} details`,onClick:()=>I(P,e.key),type:`button`,children:(0,w.jsx)(`strong`,{children:g})})}),(0,w.jsxs)(xe,{children:[!p&&(0,w.jsx)(X,{compact:!0,entry:e,state:l}),!v&&!c&&(0,w.jsxs)(q,{$color:R.color.textMuted,children:[n,`/`,o]})]})]}),p&&(0,w.jsx)(X,{entry:e,state:l}),!p&&b&&(0,w.jsx)(L,{kind:`requirement`,label:`${e.name} next requirement`,children:b}),!p&&S.length>0&&(0,w.jsx)(L,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:S.join(`, `)}),p&&e.levels.map((n,o)=>{let c=h(l,n.id),u=m(l,n),d=!!T[n.id],f=u?c?`earned`:`open`:`hidden`,p=c?null:J(l,n,!1),g=!x&&(d||!V(l,e.levels,o));return(0,w.jsxs)(he,{"aria-label":`${e.name} level ${o+1} ${u?c?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,w.jsx)(ge,{children:(0,w.jsxs)(N,{$oneLine:!0,style:{color:R.color.text,minWidth:0},children:[(0,w.jsx)(me,{state:f}),u?(0,w.jsxs)(k,{"aria-expanded":d,"aria-label":`${n.name} details`,onClick:()=>I(P,n.id),type:`button`,children:[o+1,`. `,n.name]}):`${o+1}. ${n.name}`,u&&n.details&&z&&(0,w.jsx)(B,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),u&&!d&&(!c||!s(n))&&(0,w.jsxs)(_e,{children:[(0,w.jsx)(F,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(i(n),p,n.progressLabel)]}),u&&!d&&c&&g&&s(n)&&(0,w.jsxs)(ve,{children:[(0,w.jsx)(F,{"aria-label":`reward`,role:`img`,children:`🎁`}),s(n)]})]})}),u&&d&&(0,w.jsxs)(ye,{children:[(0,w.jsx)(L,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:H(r(n),p,n.progressLabel)}),a(n)&&(0,w.jsx)(L,{earned:c,full:!0,kind:`reward`,label:`${n.name} reward ${c?`earned`:`pending`}`,children:a(n)})]})]},n.id)}),p&&x&&(0,w.jsxs)(L,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,ee]})]})]},e.key)}let{def:n}=e,o=h(l,n.id),c=n.secret&&!o,u=!c&&!m(l,n),d=!!T[n.id],f=c||u||o?null:J(l,n,!1),p=c?`???`:n.name,g=c||u?null:d?a(n):s(n),_=c||u||o&&!d&&g?``:H(d?r(n):i(n),f,n.progressLabel),y=g&&(o||d);return(0,w.jsxs)(A,{"aria-label":`${p} achievement ${o?`earned`:`not yet earned`}`,children:[o?(0,w.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):u?(0,w.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,w.jsx)(j,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,w.jsxs)(M,{$earned:o,style:{flex:1,minWidth:0},children:[c||u?(0,w.jsx)(`strong`,{children:p}):(0,w.jsxs)(`span`,{children:[(0,w.jsx)(k,{"aria-expanded":d,"aria-label":`${n.name} details`,onClick:()=>I(P,n.id),type:`button`,children:(0,w.jsx)(`strong`,{children:p})}),n.details&&z&&(0,w.jsx)(B,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`})]}),_&&(0,w.jsx)(L,{full:d,kind:`requirement`,label:`${n.name} requirement`,children:_}),y&&(0,w.jsx)(L,{earned:o,full:d,kind:`reward`,label:`${n.name} reward ${o?`earned`:`pending`}`,children:g})]})]},n.id)})]},e.id)})})]});return n?(0,w.jsx)(v,{theme:te,children:(0,w.jsx)(ne,{children:Oe})}):Oe};export{E as DARK_WEB_ADDRESS,Z as default};