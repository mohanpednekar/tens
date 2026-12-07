import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-BGjPMyOb.js";import{$t as r,At as i,Dt as a,Et as o,Jo as s,Ko as c,Mt as l,Nt as u,Ot as d,bi as f,ec as p,f as m,jt as h,kt as g,n as _,nc as v,qo as y,tc as b,vi as x,yi as S}from"./PageHeader-zROG6z0U.js";import{t as C}from"./manualReveals-Djpdy-n2.js";import{h as ee,m as w}from"./index-BR34YLdv.js";var T=e(t(),1),E=m(),te=`tens2dkwebq7ylr3x.onion`,ne=p.div`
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
`,re=p.span`
  color: ${w.textFaint};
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
  overflow-wrap: anywhere;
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
`,I={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},L=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,E.jsxs)(N,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,E.jsx)(P,{"aria-label":I[e].label,role:`img`,children:I[e].glyph}),a]}),R={earned:`✓`,open:`○`,hidden:`🔒`},z=p(P)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,me=({state:e})=>(0,E.jsx)(z,{$earned:e===`earned`,"aria-hidden":`true`,children:R[e]}),he=p.span`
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
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&S(e,r.id)),be=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=p.span`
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
`,J=(e,t,n)=>{let r=g(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Te=e=>{let t=[],n={};return e.forEach(e=>{let r=s[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Y=3,Ee=(e,t)=>t.filter(t=>!t.secret&&!S(e,t.id)&&f(e,t)).map(t=>({def:t,progress:g(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Y),De=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!S(t,e.id)),i=e.levels.filter(e=>S(t,e.id)).length;return(0,E.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,E.jsx)(G,{$state:S(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},X=({game:e,onOpenManual:t,darkWeb:n=!1})=>{let{state:s,actions:p}=e,[m,g]=(0,T.useState)({}),w=(0,T.useRef)({}),[P,I]=(0,T.useState)({}),R=(e,t)=>e(e=>({...e,[t]:!e[t]})),z=e=>{P[e]||p?.recordTitleDescriptionOpened?.(),R(I,e)},U=v(),W=!!t&&x(s,C[`achievements section`]),G=new Set(r(s)),Y=y.map(e=>({...e,members:c.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===n).filter(e=>!e.reveal||x(s,e.reveal)||e.members.some(e=>f(s,e))),X=n?Y.reduce((e,t)=>e+t.members.length,0):0,Z=n?Y.reduce((e,t)=>e+t.members.filter(e=>S(s,e.id)).length,0):0,Oe=Ee(s,Y.flatMap(e=>e.members)),Q=u(s),ke=Y.reduce((e,t)=>e+o(s,t.id).bonus,0),$=Y.reduce((e,t)=>e+o(s,t.id).total,0),Ae=(0,E.jsxs)(ie,{children:[n?(0,E.jsxs)(D,{children:[(0,E.jsxs)(_,{title:`Dark web`,children:[(0,E.jsx)(re,{"aria-hidden":`true`,children:te}),(0,E.jsxs)(O,{"aria-label":`secrets ${Z} of ${X}`,children:[Z,`/`,X,` leaks`]})]}),(0,E.jsx)(K,{$percent:X>0?Math.round(Z/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,E.jsxs)(D,{children:[(0,E.jsx)(_,{title:`Achievements`,children:(0,E.jsxs)(O,{children:[(0,E.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${ke>0?`, including ${ke} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,E.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((d(s)-1)*100),`%`]})]})}),(0,E.jsx)(K,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Oe.length>0&&(0,E.jsxs)(oe,{"aria-label":`up next`,children:[(0,E.jsx)(le,{children:`Up next`}),Oe.map(({def:e,current:t,target:n})=>(0,E.jsxs)(Ce,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,E.jsxs)(we,{children:[(0,E.jsx)(`strong`,{children:e.name}),(0,E.jsxs)(q,{$color:U.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,E.jsx)(K,{$percent:Math.round(t/n*100)}),(0,E.jsx)(L,{kind:`requirement`,label:`${e.name} up next details`,children:h(e)})]},e.id))]}),(0,E.jsx)(ae,{"aria-label":`achievements page`,children:Y.map(e=>{let r=e.members.filter(e=>S(s,e.id)).length,c=G.has(e.id),u=o(s,e.id),d=Te(e.members),p=d.length===1&&d[0].levels?d[0]:null,_=[...e.members].reverse().find(e=>S(s,e.id));w.current[e.id]??=r>0&&!c;let v=n||(m[e.id]??w.current[e.id]),y=`${r}/${e.members.length}${c&&u.bonus>0?` · +${u.bonus} star${u.bonus===1?``:`s`}`:``}`;return(0,E.jsxs)(se,{"aria-label":`${e.name} achievement group`,children:[!n&&(0,E.jsx)(ce,{children:(0,E.jsxs)(fe,{"aria-expanded":v,"aria-label":`${e.name}${_?` · ${_.name}`:``} · ${y} group`,onClick:()=>g(t=>({...t,[e.id]:!v})),type:`button`,children:[(0,E.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,E.jsxs)(ue,{children:[_&&(0,E.jsx)(de,{"aria-label":`${e.name} latest ${_.name}`,children:_.name}),_&&(0,E.jsx)(`span`,{children:`\xA0·\xA0`}),(0,E.jsx)(q,{$color:c?U.color.good:U.color.textMuted,"aria-label":`${e.name} ${r} of ${e.members.length} earned${c?`, group complete`:``}`,style:{fontSize:`inherit`},children:y}),(0,E.jsx)(pe,{$open:v,"aria-hidden":`true`,children:`›`})]})]})}),!v&&r>0&&(0,E.jsx)(K,{$percent:Math.round(r/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),v&&d.map(e=>{if(e.levels){let n=e.levels.filter(e=>S(s,e.id)).length,r=e.levels.length,o=n===r,c=e.levels.find(e=>!S(s,e.id)),u=f(s,c),d=[...e.levels].reverse().find(e=>S(s,e.id))??e.levels[0],m=!!P[e.key],g=p?c?`Next: ${c.name}`:`All ${r} levels`:d.name,_=!p&&c&&c!==d?`Next: ${c.name}`:!p&&c?`Next`:``,v=c&&u?H(h(c),J(s,c,!1)):``,y=c&&(v||_!==`Next`)?[_,v].filter(Boolean).join(_===`Next`?`: `:` · `):null,b=l(e.levels[0])&&e.levels.every(t=>l(t)===l(e.levels[0]))?e.levels[0]:null,x=b&&(e.levels.every(e=>i(e)===i(b))?i(b):l(b)),C=o?b?[`Each level: ${l(b)}`]:be(e.levels.filter((t,n)=>!V(s,e.levels,n)).map(l).filter(Boolean)):[];return(0,E.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${r}`,children:[(0,E.jsx)(j,{$earned:o,"aria-hidden":`true`,children:o?`✓`:p?n:`○`}),(0,E.jsxs)(M,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,E.jsxs)(Se,{children:[(0,E.jsx)(`span`,{style:{minWidth:0},children:(0,E.jsx)(k,{"aria-expanded":m,"aria-label":`${g}, ${e.name} details`,onClick:()=>z(e.key),type:`button`,children:(0,E.jsx)(`strong`,{children:g})})}),(0,E.jsxs)(xe,{children:[!m&&(0,E.jsx)(De,{compact:!0,entry:e,state:s}),!p&&!o&&(0,E.jsxs)(q,{$color:U.color.textMuted,children:[n,`/`,r]})]})]}),m&&(0,E.jsx)(De,{entry:e,state:s}),!m&&y&&(0,E.jsx)(L,{kind:`requirement`,label:`${e.name} next requirement`,children:y}),!m&&C.length>0&&(0,E.jsx)(L,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:C.join(`, `)}),m&&e.levels.map((n,r)=>{let o=S(s,n.id),c=f(s,n),u=!!P[n.id],d=c?o?`earned`:`open`:`hidden`,p=o?null:J(s,n,!1),m=!b&&(u||!V(s,e.levels,r));return(0,E.jsxs)(he,{"aria-label":`${e.name} level ${r+1} ${c?o?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,E.jsx)(ge,{children:(0,E.jsxs)(N,{$oneLine:!0,style:{color:U.color.text,minWidth:0},children:[(0,E.jsx)(me,{state:d}),c?(0,E.jsxs)(k,{"aria-expanded":u,"aria-label":`${n.name} details`,onClick:()=>z(n.id),type:`button`,children:[r+1,`. `,n.name]}):`${r+1}. ${n.name}`,c&&n.details&&W&&(0,E.jsx)(B,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),c&&!u&&(!o||!l(n))&&(0,E.jsxs)(_e,{children:[(0,E.jsx)(F,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(h(n),p,n.progressLabel)]}),c&&!u&&o&&m&&l(n)&&(0,E.jsxs)(ve,{children:[(0,E.jsx)(F,{"aria-label":`reward`,role:`img`,children:`🎁`}),l(n)]})]})}),c&&u&&(0,E.jsxs)(ye,{children:[(0,E.jsx)(L,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:H(a(n),p,n.progressLabel)}),i(n)&&(0,E.jsx)(L,{earned:o,full:!0,kind:`reward`,label:`${n.name} reward ${o?`earned`:`pending`}`,children:i(n)})]})]},n.id)}),m&&b&&(0,E.jsxs)(L,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,x]})]})]},e.key)}let{def:r}=e,o=S(s,r.id),c=r.secret&&!o,u=!c&&!f(s,r),d=!!P[r.id],m=c||u||o?null:J(s,r,!1),g=c?`???`:r.name,_=c||u?null:d?i(r):l(r),v=c||u||o&&!d&&_?``:H(d?a(r):h(r),m,r.progressLabel),y=_&&(o||d);return(0,E.jsxs)(A,{"aria-label":`${g} achievement ${o?`earned`:`not yet earned`}`,children:[o?(0,E.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):u?(0,E.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,E.jsx)(j,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,E.jsxs)(M,{$earned:o,style:{flex:1,minWidth:0},children:[c||u?(0,E.jsx)(`strong`,{children:g}):(0,E.jsxs)(`span`,{children:[(0,E.jsx)(k,{"aria-expanded":d,"aria-label":`${r.name} details`,onClick:()=>z(r.id),type:`button`,children:(0,E.jsx)(`strong`,{children:g})}),r.details&&W&&(0,E.jsx)(B,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`})]}),v&&(0,E.jsx)(L,{full:d,kind:`requirement`,label:`${r.name} requirement`,children:v}),y&&(0,E.jsx)(L,{earned:o,full:d||n,kind:`reward`,label:`${r.name} reward ${o?`earned`:`pending`}`,children:_})]})]},r.id)})]},e.id)})})]});return n?(0,E.jsx)(b,{theme:ee,children:(0,E.jsx)(ne,{"data-dark-web-frame":!0,children:Ae})}):Ae};export{te as DARK_WEB_ADDRESS,X as default};