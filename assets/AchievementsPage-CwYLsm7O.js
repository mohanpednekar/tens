import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-CewYTkJN.js";import{At as r,Ci as i,Ft as a,It as o,Mt as s,Nt as c,Pt as l,Si as u,Xo as d,Yo as f,Zo as p,ac as m,h,ic as g,jt as _,kt as v,n as y,nn as b,rc as x,xi as S}from"./PageHeader-CPCAPYAC.js";import{t as C}from"./manualReveals-Djpdy-n2.js";import{b as ee,y as w}from"./index-B-6Rs-C1.js";var T=e(t(),1),E=h(),te=`tens2dkwebq7ylr3x.onion`,ne=x.div`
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
`,re=x.span`
  color: ${w.textFaint};
  font-size: 0.75rem;
`,ie=x.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,D=x.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,O=x.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ae=x.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,oe=x(n)`
  gap: 0.4rem;
`,se=x(n)`
  gap: 0.35rem;
`,ce=x.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,le=x.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ue=x.span`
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
`,de=x.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=x.button`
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
`,fe=x(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,pe=x.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,A=x.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=x.span`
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
`,M=x.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,N=x.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,P=x.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,F=x(P)`
  margin-left: 0.5em;
`,I={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},L=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,E.jsxs)(N,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,E.jsx)(P,{"aria-label":I[e].label,role:`img`,children:I[e].glyph}),a]}),R={earned:`✓`,open:`○`,hidden:`🔒`},z=x(P)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,me=({state:e})=>(0,E.jsx)(z,{$earned:e===`earned`,"aria-hidden":`true`,children:R[e]}),he=x.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ge=x.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,B=x(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,_e=x.span`
  color: ${e=>e.theme.color.textMuted};
`,ve=x.span`
  color: ${e=>e.theme.color.good};
`,ye=x.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,V=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&u(e,r.id)),be=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),H=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},U=e=>e>5?10:14,W=x.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${U(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,xe=x.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,G=x.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Se=x.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ce=x.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,we=x.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,K=x.span`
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
`,q=x.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,J=(e,t,n)=>{let r=s(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Te=e=>{let t=[],n={};return e.forEach(e=>{let r=p[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Y=3,Ee=(e,t)=>t.filter(t=>!t.secret&&!u(e,t.id)&&i(e,t)).map(t=>({def:t,progress:s(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Y),De=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!u(t,e.id)),i=e.levels.filter(e=>u(t,e.id)).length;return(0,E.jsx)(W,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,E.jsx)(G,{$state:u(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},X=({game:e,onOpenManual:t,darkWeb:n=!1})=>{let{state:s,actions:p}=e,[h,x]=(0,T.useState)({}),w=(0,T.useRef)({}),[P,I]=(0,T.useState)({}),R=(e,t)=>e(e=>({...e,[t]:!e[t]})),z=e=>{P[e]||p?.recordTitleDescriptionOpened?.(),R(I,e)},U=m(),W=!!t&&S(s,C[`achievements section`]),G=new Set(b(s)),Y=d.map(e=>({...e,members:f.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===n).filter(e=>!e.reveal||S(s,e.reveal)||e.members.some(e=>i(s,e))),X=n?Y.reduce((e,t)=>e+t.members.length,0):0,Z=n?Y.reduce((e,t)=>e+t.members.filter(e=>u(s,e.id)).length,0):0,Oe=Ee(s,Y.flatMap(e=>e.members)),Q=o(s),ke=Y.reduce((e,t)=>e+v(s,t.id).bonus,0),$=Y.reduce((e,t)=>e+v(s,t.id).total,0),Ae=(0,E.jsxs)(ie,{children:[n?(0,E.jsxs)(D,{children:[(0,E.jsxs)(y,{title:`Dark web`,children:[(0,E.jsx)(re,{"aria-hidden":`true`,children:te}),(0,E.jsxs)(O,{"aria-label":`secrets ${Z} of ${X}`,children:[Z,`/`,X,` leaks`]})]}),(0,E.jsx)(K,{$percent:X>0?Math.round(Z/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,E.jsxs)(D,{children:[(0,E.jsx)(y,{title:`Achievements`,children:(0,E.jsxs)(O,{children:[(0,E.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${ke>0?`, including ${ke} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,E.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((_(s)-1)*100),`%`]})]})}),(0,E.jsx)(K,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Oe.length>0&&(0,E.jsxs)(oe,{"aria-label":`up next`,children:[(0,E.jsx)(le,{children:`Up next`}),Oe.map(({def:e,current:t,target:n})=>(0,E.jsxs)(Ce,{"aria-label":`${e.name} up next ${t} of ${n}`,children:[(0,E.jsxs)(we,{children:[(0,E.jsx)(`strong`,{children:e.name}),(0,E.jsxs)(q,{$color:U.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n]})]}),(0,E.jsx)(K,{$percent:Math.round(t/n*100)}),(0,E.jsx)(L,{kind:`requirement`,label:`${e.name} up next details`,children:l(e)})]},e.id))]}),(0,E.jsx)(ae,{"aria-label":`achievements page`,children:Y.map(e=>{let o=e.members.filter(e=>u(s,e.id)).length,d=G.has(e.id),f=v(s,e.id),p=Te(e.members),m=p.length===1&&p[0].levels?p[0]:null;w.current[e.id]??=o>0&&!d;let g=n||(h[e.id]??w.current[e.id]),_=d&&!g?null:[...e.members].reverse().find(e=>u(s,e.id)),y=`${o}/${e.members.length}${d&&f.bonus>0?` · +${f.bonus} star${f.bonus===1?``:`s`}`:``}`;return(0,E.jsxs)(se,{"aria-label":`${e.name} achievement group`,children:[!n&&(0,E.jsx)(ce,{children:(0,E.jsxs)(fe,{"aria-expanded":g,"aria-label":`${e.name}${_?` · ${_.name}`:``} · ${y} group`,onClick:()=>x(t=>({...t,[e.id]:!g})),type:`button`,children:[(0,E.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,E.jsxs)(ue,{children:[_&&(0,E.jsx)(de,{"aria-label":`${e.name} latest ${_.name}`,children:_.name}),_&&(0,E.jsx)(`span`,{children:`\xA0·\xA0`}),(0,E.jsx)(q,{$color:d?U.color.good:U.color.textMuted,"aria-label":`${e.name} ${o} of ${e.members.length} earned${d?`, group complete`:``}`,style:{fontSize:`inherit`},children:y}),(0,E.jsx)(pe,{$open:g,"aria-hidden":`true`,children:`›`})]})]})}),!g&&o>0&&(0,E.jsx)(K,{$percent:Math.round(o/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),g&&p.map(e=>{if(e.levels){let n=e.levels.filter(e=>u(s,e.id)).length,o=e.levels.length,d=n===o,f=e.levels.find(e=>!u(s,e.id)),p=i(s,f),h=[...e.levels].reverse().find(e=>u(s,e.id))??e.levels[0],g=!!P[e.key],_=m?f?`Next: ${f.name}`:`All ${o} levels`:h.name,v=!m&&f&&f!==h?`Next: ${f.name}`:!m&&f?`Next`:``,y=f&&p?H(l(f),J(s,f,!1)):``,b=f&&(y||v!==`Next`)?[v,y].filter(Boolean).join(v===`Next`?`: `:` · `):null,x=a(e.levels[0])&&e.levels.every(t=>a(t)===a(e.levels[0]))?e.levels[0]:null,S=x&&(e.levels.every(e=>c(e)===c(x))?c(x):a(x)),C=d?x?[`Each level: ${a(x)}`]:be(e.levels.filter((t,n)=>!V(s,e.levels,n)).map(a).filter(Boolean)):[];return(0,E.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${o}`,children:[(0,E.jsx)(j,{$earned:d,"aria-hidden":`true`,children:d?`✓`:m?n:`○`}),(0,E.jsxs)(M,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,E.jsxs)(Se,{children:[(0,E.jsx)(`span`,{style:{minWidth:0},children:(0,E.jsx)(k,{"aria-expanded":g,"aria-label":`${_}, ${e.name} details`,onClick:()=>z(e.key),type:`button`,children:(0,E.jsx)(`strong`,{children:_})})}),(0,E.jsxs)(xe,{children:[!g&&(0,E.jsx)(De,{compact:!0,entry:e,state:s}),!m&&!d&&(0,E.jsxs)(q,{$color:U.color.textMuted,children:[n,`/`,o]})]})]}),g&&(0,E.jsx)(De,{entry:e,state:s}),!g&&b&&(0,E.jsx)(L,{kind:`requirement`,label:`${e.name} next requirement`,children:b}),!g&&C.length>0&&(0,E.jsx)(L,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:C.join(`, `)}),g&&e.levels.map((n,o)=>{let d=u(s,n.id),f=i(s,n),p=!!P[n.id],m=f?d?`earned`:`open`:`hidden`,h=d?null:J(s,n,!1),g=!x&&(p||!V(s,e.levels,o));return(0,E.jsxs)(he,{"aria-label":`${e.name} level ${o+1} ${f?d?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,E.jsx)(ge,{children:(0,E.jsxs)(N,{$oneLine:!0,style:{color:U.color.text,minWidth:0},children:[(0,E.jsx)(me,{state:m}),f?(0,E.jsxs)(k,{"aria-expanded":p,"aria-label":`${n.name} details`,onClick:()=>z(n.id),type:`button`,children:[o+1,`. `,n.name]}):`${o+1}. ${n.name}`,f&&n.details&&W&&(0,E.jsx)(B,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),f&&!p&&(!d||!a(n))&&(0,E.jsxs)(_e,{children:[(0,E.jsx)(F,{"aria-label":`requirement`,role:`img`,children:`◎`}),H(l(n),h,n.progressLabel)]}),f&&!p&&d&&g&&a(n)&&(0,E.jsxs)(ve,{children:[(0,E.jsx)(F,{"aria-label":`reward`,role:`img`,children:`🎁`}),a(n)]})]})}),f&&p&&(0,E.jsxs)(ye,{children:[(0,E.jsx)(L,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:H(r(n),h,n.progressLabel)}),c(n)&&(0,E.jsx)(L,{earned:d,full:!0,kind:`reward`,label:`${n.name} reward ${d?`earned`:`pending`}`,children:c(n)})]})]},n.id)}),g&&x&&(0,E.jsxs)(L,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]})]},e.key)}let{def:o}=e,d=u(s,o.id),f=o.secret&&!d,p=!f&&!i(s,o),h=!!P[o.id],g=f||p||d?null:J(s,o,!1),_=f?`???`:o.name,v=f||p?null:h?c(o):a(o),y=f||p||d&&!h&&v?``:H(h?r(o):l(o),g,o.progressLabel),b=v&&(d||h);return(0,E.jsxs)(A,{"aria-label":`${_} achievement ${d?`earned`:`not yet earned`}`,children:[d?(0,E.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):p?(0,E.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,E.jsx)(j,{"aria-hidden":`true`,children:f?`?`:`○`}),(0,E.jsxs)(M,{$earned:d,style:{flex:1,minWidth:0},children:[f||p?(0,E.jsx)(`strong`,{children:_}):(0,E.jsxs)(`span`,{children:[(0,E.jsx)(k,{"aria-expanded":h,"aria-label":`${o.name} details`,onClick:()=>z(o.id),type:`button`,children:(0,E.jsx)(`strong`,{children:_})}),o.details&&W&&(0,E.jsx)(B,{"aria-label":`${o.name} in the Manual`,onClick:()=>t(o.id),type:`button`,children:`ⓘ`})]}),y&&(0,E.jsx)(L,{full:h,kind:`requirement`,label:`${o.name} requirement`,children:y}),b&&(0,E.jsx)(L,{earned:d,full:h||n,kind:`reward`,label:`${o.name} reward ${d?`earned`:`pending`}`,children:v})]})]},o.id)})]},e.id)})})]});return n?(0,E.jsx)(g,{theme:ee,children:(0,E.jsx)(ne,{"data-dark-web-frame":!0,children:Ae})}):Ae};export{te as DARK_WEB_ADDRESS,X as default};