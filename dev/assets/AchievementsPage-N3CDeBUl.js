import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-CGS8pkcb.js";import{Ct as r,Et as i,Kt as a,St as o,Tt as s,Xo as c,Yo as l,Zo as u,bt as ee,dc as d,di as f,fc as p,fi as m,n as h,oc as g,pi as _,uc as v,wt as y,xt as b,yt as x}from"./PageHeader-CtRvyoUd.js";import{t as S}from"./manualReveals-Djpdy-n2.js";var C=e(t(),1),w=g(),T={page:`#0d0a16`,surface:`#17122a`,surfaceRaised:`#1e1631`,surfaceSunken:`#241b3d`,border:`#3a2d5c`,borderStrong:`#4d3d78`,text:`#ece8ff`,textMuted:`#a89fc4`,textFaint:`#7a6f9a`,accent:`#b39bff`,warn:`#b39bff`,good:`#7ee0a3`},te=e=>({...e,color:{...e.color,...T},font:{...e.font,display:e.font.mono,body:e.font.mono}}),E=`tens2dkwebq7ylr3x.onion`,ne=v.div`
  background: linear-gradient(135deg, ${T.page} 0%, #1e1631 100%);
  border: 1px dashed ${T.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${T.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,re=v.span`
  color: ${T.textFaint};
  font-size: 0.75rem;
`,ie=v.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,D=v.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,O=v.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ae=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,oe=v(n)`
  gap: 0.4rem;
`,se=v(n)`
  gap: 0.35rem;
`,ce=v.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,le=v.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ue=v.span`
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
`,de=v.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=v.button`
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
`,fe=v(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,pe=v.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,A=v.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=v.span`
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
`,M=v.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,N=v.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,P=v.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,F=v(P)`
  margin-left: 0.5em;
`,I={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},L=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,w.jsxs)(N,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,w.jsx)(P,{"aria-label":I[e].label,role:`img`,children:I[e].glyph}),a]}),R={earned:`✓`,open:`○`,hidden:`🔒`},z=v(P)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,me=({state:e})=>(0,w.jsx)(z,{$earned:e===`earned`,"aria-hidden":`true`,children:R[e]}),he=v.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ge=v.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,B=v(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,_e=v.span`
  color: ${e=>e.theme.color.textMuted};
`,ve=v.span`
  color: ${e=>e.theme.color.good};
`,ye=v.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&m(e,r.id)),be=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=v.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${U(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,xe=v.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,G=v.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Se=v.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ce=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,we=v.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,K=v.span`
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
`,q=v.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,J=(e,t,n)=>{let r=o(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Te=e=>{let t=[],n={};return e.forEach(e=>{let r=u[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Y=3,Ee=(e,t)=>t.filter(t=>!t.secret&&!m(e,t.id)&&_(e,t)).map(t=>({def:t,progress:o(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Y),X=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!m(t,e.id)),i=e.levels.filter(e=>m(t,e.id)).length;return(0,w.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,w.jsx)(G,{$state:m(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Z=({game:e,onOpenManual:t,darkWeb:n=!1})=>{let{state:o}=e,[u,g]=(0,C.useState)({}),v=(0,C.useRef)({}),[T,P]=(0,C.useState)({}),I=(e,t)=>e(e=>({...e,[t]:!e[t]})),R=p(),z=!!t&&f(o,S[`achievements section`]),U=new Set(a(o)),W=c.map(e=>({...e,members:l.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===n).filter(e=>!e.reveal||f(o,e.reveal)||e.members.some(e=>_(o,e))),G=n?W.reduce((e,t)=>e+t.members.length,0):0,Y=n?W.reduce((e,t)=>e+t.members.filter(e=>m(o,e.id)).length,0):0,Z=Ee(o,W.flatMap(e=>e.members)),Q=i(o),De=W.reduce((e,t)=>e+x(o,t.id).bonus,0),$=W.reduce((e,t)=>e+x(o,t.id).total,0),Oe=(0,w.jsxs)(ie,{children:[n?(0,w.jsxs)(D,{children:[(0,w.jsxs)(h,{title:`Dark web`,children:[(0,w.jsx)(re,{"aria-hidden":`true`,children:E}),(0,w.jsxs)(O,{"aria-label":`secrets ${Y} of ${G}`,children:[Y,`/`,G,` leaks`]})]}),(0,w.jsx)(K,{$percent:G>0?Math.round(Y/G*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,w.jsxs)(D,{children:[(0,w.jsx)(h,{title:`Achievements`,children:(0,w.jsxs)(O,{children:[(0,w.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${De>0?`, including ${De} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,w.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((b(o)-1)*100),`%`]})]})}),(0,w.jsx)(K,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,w.jsxs)(oe,{"aria-label":`up next`,children:[(0,w.jsx)(le,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,w.jsxs)(Ce,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,w.jsxs)(we,{children:[(0,w.jsx)(`strong`,{children:e.name}),(0,w.jsxs)(q,{$color:R.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,w.jsx)(K,{$percent:Math.round(t/n*100)}),(0,w.jsx)(L,{kind:`requirement`,label:`${e.name} up next details`,children:y(e)})]},e.id))]}),(0,w.jsx)(ae,{"aria-label":`achievements page`,children:W.map(e=>{let i=e.members.filter(e=>m(o,e.id)).length,a=U.has(e.id),c=x(o,e.id),l=Te(e.members),d=l.length===1&&l[0].levels?l[0]:null,f=[...e.members].reverse().find(e=>m(o,e.id));v.current[e.id]??=i>0&&!a;let p=n||(u[e.id]??v.current[e.id]),h=`${i}/${e.members.length}${a&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,w.jsxs)(se,{"aria-label":`${e.name} achievement group`,children:[!n&&(0,w.jsx)(ce,{children:(0,w.jsxs)(fe,{"aria-expanded":p,"aria-label":`${e.name}${f?` · ${f.name}`:``} · ${h} group`,onClick:()=>g(t=>({...t,[e.id]:!p})),type:`button`,children:[(0,w.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,w.jsxs)(ue,{children:[f&&(0,w.jsx)(de,{"aria-label":`${e.name} latest ${f.name}`,children:f.name}),f&&(0,w.jsx)(`span`,{children:`\xA0·\xA0`}),(0,w.jsx)(q,{$color:a?R.color.good:R.color.textMuted,"aria-label":`${e.name} ${i} of ${e.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:h}),(0,w.jsx)(pe,{$open:p,"aria-hidden":`true`,children:`›`})]})]})}),!p&&i>0&&(0,w.jsx)(K,{$percent:Math.round(i/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),p&&l.map(e=>{if(e.levels){let n=e.levels.filter(e=>m(o,e.id)).length,i=e.levels.length,a=n===i,c=e.levels.find(e=>!m(o,e.id)),l=_(o,c),u=[...e.levels].reverse().find(e=>m(o,e.id))??e.levels[0],f=!!T[e.key],p=d?c?`Next: ${c.name}`:`All ${i} levels`:u.name,h=!d&&c&&c!==u?`Next: ${c.name}`:!d&&c?`Next`:``,g=c&&l?H(y(c),J(o,c,!1)):``,v=c&&(g||h!==`Next`)?[h,g].filter(Boolean).join(h===`Next`?`: `:` · `):null,b=s(e.levels[0])&&e.levels.every(t=>s(t)===s(e.levels[0]))?e.levels[0]:null,x=b&&(e.levels.every(e=>r(e)===r(b))?r(b):s(b)),S=a?b?[`Each level: ${s(b)}`]:be(e.levels.filter((t,n)=>!V(o,e.levels,n)).map(s).filter(Boolean)):[];return(0,w.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${i}`,children:[(0,w.jsx)(j,{$earned:a,"aria-hidden":`true`,children:a?`✓`:d?n:`○`}),(0,w.jsxs)(M,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,w.jsxs)(Se,{children:[(0,w.jsx)(`span`,{style:{minWidth:0},children:(0,w.jsx)(k,{"aria-expanded":f,"aria-label":`${p}, ${e.name} details`,onClick:()=>I(P,e.key),type:`button`,children:(0,w.jsx)(`strong`,{children:p})})}),(0,w.jsxs)(xe,{children:[!f&&(0,w.jsx)(X,{compact:!0,entry:e,state:o}),!d&&!a&&(0,w.jsxs)(q,{$color:R.color.textMuted,children:[n,`/`,i]})]})]}),f&&(0,w.jsx)(X,{entry:e,state:o}),!f&&v&&(0,w.jsx)(L,{kind:`requirement`,label:`${e.name} next requirement`,children:v}),!f&&S.length>0&&(0,w.jsx)(L,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:S.join(`, `)}),f&&e.levels.map((n,i)=>{let a=m(o,n.id),c=_(o,n),l=!!T[n.id],u=c?a?`earned`:`open`:`hidden`,d=a?null:J(o,n,!1),f=!b&&(l||!V(o,e.levels,i));return(0,w.jsxs)(he,{"aria-label":`${e.name} level ${i+1} ${c?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,w.jsx)(ge,{children:(0,w.jsxs)(N,{$oneLine:!0,style:{color:R.color.text,minWidth:0},children:[(0,w.jsx)(me,{state:u}),c?(0,w.jsxs)(k,{"aria-expanded":l,"aria-label":`${n.name} details`,onClick:()=>I(P,n.id),type:`button`,children:[i+1,`. `,n.name]}):`${i+1}. ${n.name}`,c&&n.details&&z&&(0,w.jsx)(B,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),c&&!l&&(!a||!s(n))&&(0,w.jsxs)(_e,{children:[(0,w.jsx)(F,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(y(n),d,n.progressLabel)]}),c&&!l&&a&&f&&s(n)&&(0,w.jsxs)(ve,{children:[(0,w.jsx)(F,{"aria-label":`reward`,role:`img`,children:`🎁`}),s(n)]})]})}),c&&l&&(0,w.jsxs)(ye,{children:[(0,w.jsx)(L,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:H(ee(n),d,n.progressLabel)}),r(n)&&(0,w.jsx)(L,{earned:a,full:!0,kind:`reward`,label:`${n.name} reward ${a?`earned`:`pending`}`,children:r(n)})]})]},n.id)}),f&&b&&(0,w.jsxs)(L,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,x]})]})]},e.key)}let{def:n}=e,i=m(o,n.id),a=n.secret&&!i,c=!a&&!_(o,n),l=!!T[n.id],u=a||c||i?null:J(o,n,!1),f=a?`???`:n.name,p=a||c?null:l?r(n):s(n),h=a||c||i&&!l&&p?``:H(l?ee(n):y(n),u,n.progressLabel),g=p&&(i||l);return(0,w.jsxs)(A,{"aria-label":`${f} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,w.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):c?(0,w.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,w.jsx)(j,{"aria-hidden":`true`,children:a?`?`:`○`}),(0,w.jsxs)(M,{$earned:i,style:{flex:1,minWidth:0},children:[a||c?(0,w.jsx)(`strong`,{children:f}):(0,w.jsxs)(`span`,{children:[(0,w.jsx)(k,{"aria-expanded":l,"aria-label":`${n.name} details`,onClick:()=>I(P,n.id),type:`button`,children:(0,w.jsx)(`strong`,{children:f})}),n.details&&z&&(0,w.jsx)(B,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`})]}),h&&(0,w.jsx)(L,{full:l,kind:`requirement`,label:`${n.name} requirement`,children:h}),g&&(0,w.jsx)(L,{earned:i,full:l,kind:`reward`,label:`${n.name} reward ${i?`earned`:`pending`}`,children:p})]})]},n.id)})]},e.id)})})]});return n?(0,w.jsx)(d,{theme:te,children:(0,w.jsx)(ne,{children:Oe})}):Oe};export{E as DARK_WEB_ADDRESS,Z as default};