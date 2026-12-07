import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-fAvElbcH.js";import{$t as r,At as i,Dt as a,Et as o,Jo as s,Mt as c,Nt as l,Ot as u,Xo as d,Yo as f,bi as p,f as m,ic as h,jt as g,kt as _,n as v,nc as y,rc as b,xi as x,yi as S}from"./PageHeader-iopvLcEu.js";import{t as C}from"./manualReveals-Djpdy-n2.js";import{d as w,f as ee}from"./index-BoeLZPHk.js";var T=e(t(),1),E=m(),te=`tens2dkwebq7ylr3x.onion`,ne=y.div`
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
`,re=y.span`
  color: ${w.textFaint};
  font-size: 0.75rem;
`,ie=y.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,D=y.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,O=y.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ae=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,oe=y(n)`
  gap: 0.4rem;
`,se=y(n)`
  gap: 0.35rem;
`,ce=y.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,le=y.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ue=y.span`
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
`,de=y.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=y.button`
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
`,fe=y(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,pe=y.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,A=y.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=y.span`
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
`,M=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,N=y.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,P=y.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,F=y(P)`
  margin-left: 0.5em;
`,I={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},L=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,E.jsxs)(N,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,E.jsx)(P,{"aria-label":I[e].label,role:`img`,children:I[e].glyph}),a]}),R={earned:`✓`,open:`○`,hidden:`🔒`},z=y(P)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,me=({state:e})=>(0,E.jsx)(z,{$earned:e===`earned`,"aria-hidden":`true`,children:R[e]}),he=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ge=y.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,B=y(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,_e=y.span`
  color: ${e=>e.theme.color.textMuted};
`,ve=y.span`
  color: ${e=>e.theme.color.good};
`,ye=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&p(e,r.id)),be=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=y.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${U(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,xe=y.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,G=y.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Se=y.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ce=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,we=y.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,K=y.span`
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
`,q=y.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,J=(e,t,n)=>{let r=_(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Te=e=>{let t=[],n={};return e.forEach(e=>{let r=d[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Y=3,Ee=(e,t)=>t.filter(t=>!t.secret&&!p(e,t.id)&&x(e,t)).map(t=>({def:t,progress:_(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Y),De=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!p(t,e.id)),i=e.levels.filter(e=>p(t,e.id)).length;return(0,E.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,E.jsx)(G,{$state:p(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},X=({game:e,onOpenManual:t,darkWeb:n=!1})=>{let{state:d,actions:m}=e,[_,y]=(0,T.useState)({}),w=(0,T.useRef)({}),[P,I]=(0,T.useState)({}),R=(e,t)=>e(e=>({...e,[t]:!e[t]})),z=e=>{P[e]||m?.recordTitleDescriptionOpened?.(),R(I,e)},U=h(),W=!!t&&S(d,C[`achievements section`]),G=new Set(r(d)),Y=f.map(e=>({...e,members:s.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===n).filter(e=>!e.reveal||S(d,e.reveal)||e.members.some(e=>x(d,e))),X=n?Y.reduce((e,t)=>e+t.members.length,0):0,Z=n?Y.reduce((e,t)=>e+t.members.filter(e=>p(d,e.id)).length,0):0,Oe=Ee(d,Y.flatMap(e=>e.members)),Q=l(d),ke=Y.reduce((e,t)=>e+o(d,t.id).bonus,0),$=Y.reduce((e,t)=>e+o(d,t.id).total,0),Ae=(0,E.jsxs)(ie,{children:[n?(0,E.jsxs)(D,{children:[(0,E.jsxs)(v,{title:`Dark web`,children:[(0,E.jsx)(re,{"aria-hidden":`true`,children:te}),(0,E.jsxs)(O,{"aria-label":`secrets ${Z} of ${X}`,children:[Z,`/`,X,` leaks`]})]}),(0,E.jsx)(K,{$percent:X>0?Math.round(Z/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,E.jsxs)(D,{children:[(0,E.jsx)(v,{title:`Achievements`,children:(0,E.jsxs)(O,{children:[(0,E.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${ke>0?`, including ${ke} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,E.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((u(d)-1)*100),`%`]})]})}),(0,E.jsx)(K,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Oe.length>0&&(0,E.jsxs)(oe,{"aria-label":`up next`,children:[(0,E.jsx)(le,{children:`Up next`}),Oe.map(({def:e,current:t,target:n})=>(0,E.jsxs)(Ce,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,E.jsxs)(we,{children:[(0,E.jsx)(`strong`,{children:e.name}),(0,E.jsxs)(q,{$color:U.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,E.jsx)(K,{$percent:Math.round(t/n*100)}),(0,E.jsx)(L,{kind:`requirement`,label:`${e.name} up next details`,children:g(e)})]},e.id))]}),(0,E.jsx)(ae,{"aria-label":`achievements page`,children:Y.map(e=>{let r=e.members.filter(e=>p(d,e.id)).length,s=G.has(e.id),l=o(d,e.id),u=Te(e.members),f=u.length===1&&u[0].levels?u[0]:null,m=[...e.members].reverse().find(e=>p(d,e.id));w.current[e.id]??=r>0&&!s;let h=n||(_[e.id]??w.current[e.id]),v=`${r}/${e.members.length}${s&&l.bonus>0?` · +${l.bonus} star${l.bonus===1?``:`s`}`:``}`;return(0,E.jsxs)(se,{"aria-label":`${e.name} achievement group`,children:[!n&&(0,E.jsx)(ce,{children:(0,E.jsxs)(fe,{"aria-expanded":h,"aria-label":`${e.name}${m?` · ${m.name}`:``} · ${v} group`,onClick:()=>y(t=>({...t,[e.id]:!h})),type:`button`,children:[(0,E.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,E.jsxs)(ue,{children:[m&&(0,E.jsx)(de,{"aria-label":`${e.name} latest ${m.name}`,children:m.name}),m&&(0,E.jsx)(`span`,{children:`\xA0·\xA0`}),(0,E.jsx)(q,{$color:s?U.color.good:U.color.textMuted,"aria-label":`${e.name} ${r} of ${e.members.length} earned${s?`, group complete`:``}`,style:{fontSize:`inherit`},children:v}),(0,E.jsx)(pe,{$open:h,"aria-hidden":`true`,children:`›`})]})]})}),!h&&r>0&&(0,E.jsx)(K,{$percent:Math.round(r/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),h&&u.map(e=>{if(e.levels){let n=e.levels.filter(e=>p(d,e.id)).length,r=e.levels.length,o=n===r,s=e.levels.find(e=>!p(d,e.id)),l=x(d,s),u=[...e.levels].reverse().find(e=>p(d,e.id))??e.levels[0],m=!!P[e.key],h=f?s?`Next: ${s.name}`:`All ${r} levels`:u.name,_=!f&&s&&s!==u?`Next: ${s.name}`:!f&&s?`Next`:``,v=s&&l?H(g(s),J(d,s,!1)):``,y=s&&(v||_!==`Next`)?[_,v].filter(Boolean).join(_===`Next`?`: `:` · `):null,b=c(e.levels[0])&&e.levels.every(t=>c(t)===c(e.levels[0]))?e.levels[0]:null,S=b&&(e.levels.every(e=>i(e)===i(b))?i(b):c(b)),C=o?b?[`Each level: ${c(b)}`]:be(e.levels.filter((t,n)=>!V(d,e.levels,n)).map(c).filter(Boolean)):[];return(0,E.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${r}`,children:[(0,E.jsx)(j,{$earned:o,"aria-hidden":`true`,children:o?`✓`:f?n:`○`}),(0,E.jsxs)(M,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,E.jsxs)(Se,{children:[(0,E.jsx)(`span`,{style:{minWidth:0},children:(0,E.jsx)(k,{"aria-expanded":m,"aria-label":`${h}, ${e.name} details`,onClick:()=>z(e.key),type:`button`,children:(0,E.jsx)(`strong`,{children:h})})}),(0,E.jsxs)(xe,{children:[!m&&(0,E.jsx)(De,{compact:!0,entry:e,state:d}),!f&&!o&&(0,E.jsxs)(q,{$color:U.color.textMuted,children:[n,`/`,r]})]})]}),m&&(0,E.jsx)(De,{entry:e,state:d}),!m&&y&&(0,E.jsx)(L,{kind:`requirement`,label:`${e.name} next requirement`,children:y}),!m&&C.length>0&&(0,E.jsx)(L,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:C.join(`, `)}),m&&e.levels.map((n,r)=>{let o=p(d,n.id),s=x(d,n),l=!!P[n.id],u=s?o?`earned`:`open`:`hidden`,f=o?null:J(d,n,!1),m=!b&&(l||!V(d,e.levels,r));return(0,E.jsxs)(he,{"aria-label":`${e.name} level ${r+1} ${s?o?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,E.jsx)(ge,{children:(0,E.jsxs)(N,{$oneLine:!0,style:{color:U.color.text,minWidth:0},children:[(0,E.jsx)(me,{state:u}),s?(0,E.jsxs)(k,{"aria-expanded":l,"aria-label":`${n.name} details`,onClick:()=>z(n.id),type:`button`,children:[r+1,`. `,n.name]}):`${r+1}. ${n.name}`,s&&n.details&&W&&(0,E.jsx)(B,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),s&&!l&&(!o||!c(n))&&(0,E.jsxs)(_e,{children:[(0,E.jsx)(F,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(g(n),f,n.progressLabel)]}),s&&!l&&o&&m&&c(n)&&(0,E.jsxs)(ve,{children:[(0,E.jsx)(F,{"aria-label":`reward`,role:`img`,children:`🎁`}),c(n)]})]})}),s&&l&&(0,E.jsxs)(ye,{children:[(0,E.jsx)(L,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:H(a(n),f,n.progressLabel)}),i(n)&&(0,E.jsx)(L,{earned:o,full:!0,kind:`reward`,label:`${n.name} reward ${o?`earned`:`pending`}`,children:i(n)})]})]},n.id)}),m&&b&&(0,E.jsxs)(L,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]})]},e.key)}let{def:r}=e,o=p(d,r.id),s=r.secret&&!o,l=!s&&!x(d,r),u=!!P[r.id],m=s||l||o?null:J(d,r,!1),h=s?`???`:r.name,_=s||l?null:u?i(r):c(r),v=s||l||o&&!u&&_?``:H(u?a(r):g(r),m,r.progressLabel),y=_&&(o||u);return(0,E.jsxs)(A,{"aria-label":`${h} achievement ${o?`earned`:`not yet earned`}`,children:[o?(0,E.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,E.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,E.jsx)(j,{"aria-hidden":`true`,children:s?`?`:`○`}),(0,E.jsxs)(M,{$earned:o,style:{flex:1,minWidth:0},children:[s||l?(0,E.jsx)(`strong`,{children:h}):(0,E.jsxs)(`span`,{children:[(0,E.jsx)(k,{"aria-expanded":u,"aria-label":`${r.name} details`,onClick:()=>z(r.id),type:`button`,children:(0,E.jsx)(`strong`,{children:h})}),r.details&&W&&(0,E.jsx)(B,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`})]}),v&&(0,E.jsx)(L,{full:u,kind:`requirement`,label:`${r.name} requirement`,children:v}),y&&(0,E.jsx)(L,{earned:o,full:u||n,kind:`reward`,label:`${r.name} reward ${o?`earned`:`pending`}`,children:_})]})]},r.id)})]},e.id)})})]});return n?(0,E.jsx)(b,{theme:ee,children:(0,E.jsx)(ne,{"data-dark-web-frame":!0,children:Ae})}):Ae};export{te as DARK_WEB_ADDRESS,X as default};