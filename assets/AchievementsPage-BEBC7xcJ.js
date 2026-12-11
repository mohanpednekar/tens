import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-BHMwonYL.js";import{At as r,Ei as i,Ft as a,It as o,Mt as s,Nt as c,Pt as l,Ti as u,dc as d,fc as f,h as p,jt as m,kt as h,n as g,nn as _,ns as v,rs as y,ts as b,uc as x,wi as S}from"./PageHeader-vXLI9eLS.js";import{t as C}from"./manualReveals-Aes3RlA8.js";import{_ as w,v as ee}from"./index-BC27Pbso.js";var T=e(t(),1),E=p(),te=`tens2dkwebq7ylr3x.onion`,ne=x.div`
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
`,re=x.button`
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
`,ie=x.span`
  color: ${w.text};
  font-size: 0.75rem;
`,ae=x.main`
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
`,oe=x.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,se=x(n)`
  gap: 0.4rem;
`,ce=x(n)`
  gap: 0.35rem;
`,le=x.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ue=x.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,de=x.span`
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
`,fe=x.span`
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
`,pe=x(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,me=x.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,he=x.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,A=x.span`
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
`,ge=x.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=x.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=x.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,N=x(M)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,E.jsxs)(j,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,E.jsx)(M,{"aria-label":P[e].label,role:`img`,children:P[e].glyph}),a]}),I={earned:`✓`,open:`○`,hidden:`🔒`},L=x(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,_e=({state:e})=>(0,E.jsx)(L,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),ve=x.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ye=x.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=x(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,be=x.span`
  color: ${e=>e.theme.color.textMuted};
`,xe=x.span`
  color: ${e=>e.theme.color.good};
`,Se=x.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,z=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&u(e,r.id)),Ce=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),B=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},V=e=>e>5?10:14,we=x.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${V(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Te=x.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,H=x.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ee=x.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=x(k)`
  align-items: stretch;
  color: ${e=>e.theme.color.text};
  display: flex;
  min-height: 44px;
  min-width: 0;
  width: 100%;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,Oe=x.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,U=x.span`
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
`,W=x.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,G=(e,t,n)=>{let r=s(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ke=e=>{let t=[],n={};return e.forEach(e=>{let r=y[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Ae=3,je=(e,t)=>t.filter(t=>!t.secret&&!u(e,t.id)&&i(e,t)).map(t=>({def:t,progress:s(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Ae),Me=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!u(t,e.id)),i=e.levels.filter(e=>u(t,e.id)).length;return(0,E.jsx)(we,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,E.jsx)(H,{$state:u(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Ne=({game:e,onOpenManual:t,onOpenLeak:n,darkWeb:s=!1})=>{let{state:p,actions:x}=e,[w,M]=(0,T.useState)({}),P=(0,T.useRef)({}),[I,L]=(0,T.useState)({}),[V,we]=(0,T.useState)(null),H=(0,T.useRef)(null);(0,T.useLayoutEffect)(()=>{if(!V)return;let e=H.current?.querySelector(`[data-achievement-target="${V.id}"]`);e?.focus({preventScroll:!0}),e?.scrollIntoView?.({block:`center`,behavior:`instant`})},[V]);let Ae=e=>{let t=y[e.id];M(t=>({...t,[e.group]:!0})),L(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),we({id:e.id})},[Ne,Pe]=(0,T.useState)(!1),Fe=(e,t)=>e(e=>({...e,[t]:!e[t]})),K=(e,t=!1)=>{I[e]||(x?.recordTitleDescriptionOpened?.(),s&&t&&n?.(e)),Fe(L,e)},q=f(),Ie=!!t&&S(p,C[`achievements section`]),Le=new Set(_(p)),J=v.map(e=>({...e,members:b.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===s).filter(e=>!e.reveal||S(p,e.reveal)||e.members.some(e=>i(p,e))),Y=s?J.reduce((e,t)=>e+t.members.length,0):0,X=s?J.reduce((e,t)=>e+t.members.filter(e=>u(p,e.id)).length,0):0,Re=je(p,J.flatMap(e=>e.members)),Z=o(p),ze=J.reduce((e,t)=>e+h(p,t.id).bonus,0),Q=J.reduce((e,t)=>e+h(p,t.id).total,0),$=(0,E.jsxs)(ae,{ref:H,children:[s?(0,E.jsxs)(D,{children:[(0,E.jsxs)(g,{title:`Dark web`,children:[(0,E.jsx)(re,{type:`button`,onClick:()=>{x?.recordEasterEgg?.(`darkWebAddressTapped`),Pe(!0)},children:te}),(0,E.jsx)(ie,{role:`status`,children:Ne?`404 · Address not found.`:``}),(0,E.jsxs)(O,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,E.jsx)(U,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,E.jsxs)(D,{children:[(0,E.jsx)(g,{title:`Achievements`,children:(0,E.jsxs)(O,{children:[(0,E.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${Q}${ze>0?`, including ${ze} bonus`:``}`,children:[Z,`/`,Q,` stars`]}),` · `,(0,E.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((m(p)-1)*100),`%`]})]})}),(0,E.jsx)(U,{$percent:Q>0?Math.round(Z/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Re.length>0&&(0,E.jsxs)(se,{"aria-label":`up next`,children:[(0,E.jsx)(ue,{children:`Up next`}),Re.map(({def:e,current:t,target:n})=>(0,E.jsxs)(De,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ae(e),type:`button`,children:[(0,E.jsxs)(Oe,{children:[(0,E.jsx)(`strong`,{children:e.name}),(0,E.jsxs)(W,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,E.jsx)(me,{"aria-hidden":`true`,children:`›`})]})]}),(0,E.jsx)(U,{$percent:Math.round(t/n*100)}),(0,E.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:l(e)})]},e.id))]}),(0,E.jsx)(oe,{"aria-label":`achievements page`,children:J.map(e=>{let n=e.members.filter(e=>u(p,e.id)).length,o=Le.has(e.id),d=h(p,e.id),f=ke(e.members),m=f.length===1&&f[0].levels?f[0]:null;P.current[e.id]??=n>0&&!o;let g=s||(w[e.id]??P.current[e.id]),_=o&&!g?null:[...e.members].reverse().find(e=>u(p,e.id)),v=`${n}/${e.members.length}${o&&d.bonus>0?` · +${d.bonus} star${d.bonus===1?``:`s`}`:``}`;return(0,E.jsxs)(ce,{"aria-label":`${e.name} achievement group`,children:[!s&&(0,E.jsx)(le,{children:(0,E.jsxs)(pe,{"aria-expanded":g,"aria-label":`${e.name}${_?` · ${_.name}`:``} · ${v} group`,onClick:()=>M(t=>({...t,[e.id]:!g})),type:`button`,children:[(0,E.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,E.jsxs)(de,{children:[_&&(0,E.jsx)(fe,{"aria-label":`${e.name} latest ${_.name}`,children:_.name}),_&&(0,E.jsx)(`span`,{children:`\xA0·\xA0`}),(0,E.jsx)(W,{$color:o?q.color.good:q.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${o?`, group complete`:``}`,style:{fontSize:`inherit`},children:v}),(0,E.jsx)(me,{$open:g,"aria-hidden":`true`,children:`›`})]})]})}),!g&&n>0&&(0,E.jsx)(U,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),g&&f.map(e=>{if(e.levels){let n=e.levels.filter(e=>u(p,e.id)).length,o=e.levels.length,s=n===o,d=e.levels.find(e=>!u(p,e.id)),f=i(p,d),h=[...e.levels].reverse().find(e=>u(p,e.id))??e.levels[0],g=!!I[e.key],_=m?d?`Next: ${d.name}`:`All ${o} levels`:h.name,v=!m&&d&&d!==h?`Next: ${d.name}`:!m&&d?`Next`:``,y=d&&f?B(l(d),G(p,d,!1)):``,b=d&&(y||v!==`Next`)?[v,y].filter(Boolean).join(v===`Next`?`: `:` · `):null,x=a(e.levels[0])&&e.levels.every(t=>a(t)===a(e.levels[0]))?e.levels[0]:null,S=x&&(e.levels.every(e=>c(e)===c(x))?c(x):a(x)),C=s?x?[`Each level: ${a(x)}`]:Ce(e.levels.filter((t,n)=>!z(p,e.levels,n)).map(a).filter(Boolean)):[];return(0,E.jsxs)(he,{"aria-label":`${e.name} achievement level ${n} of ${o}`,children:[(0,E.jsx)(A,{$earned:s,"aria-hidden":`true`,children:s?`✓`:m?n:`○`}),(0,E.jsxs)(ge,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,E.jsxs)(Ee,{children:[(0,E.jsx)(`span`,{style:{minWidth:0},children:(0,E.jsx)(k,{"aria-expanded":g,"aria-label":`${_}, ${e.name} details`,onClick:()=>K(e.key),type:`button`,children:(0,E.jsx)(`strong`,{children:_})})}),(0,E.jsxs)(Te,{children:[!g&&(0,E.jsx)(Me,{compact:!0,entry:e,state:p}),!m&&!s&&(0,E.jsxs)(W,{$color:q.color.textMuted,children:[n,`/`,o]})]})]}),g&&(0,E.jsx)(Me,{entry:e,state:p}),!g&&b&&(0,E.jsx)(F,{kind:`requirement`,label:`${e.name} next requirement`,children:b}),!g&&C.length>0&&(0,E.jsx)(F,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:C.join(`, `)}),g&&e.levels.map((n,o)=>{let s=u(p,n.id),d=i(p,n),f=!!I[n.id],m=d?s?`earned`:`open`:`hidden`,h=s?null:G(p,n,!1),g=!x&&(f||!z(p,e.levels,o));return(0,E.jsxs)(ve,{"aria-label":`${e.name} level ${o+1} ${d?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,E.jsx)(ye,{children:(0,E.jsxs)(j,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,E.jsx)(_e,{state:m}),d?(0,E.jsxs)(k,{"data-achievement-target":n.id,"aria-expanded":f,"aria-label":`${n.name} details`,onClick:()=>K(n.id),type:`button`,children:[o+1,`. `,n.name]}):`${o+1}. ${n.name}`,d&&n.details&&Ie&&(0,E.jsx)(R,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),d&&!f&&(!s||!a(n))&&(0,E.jsxs)(be,{children:[(0,E.jsx)(N,{"aria-label":`requirement`,role:`img`,children:`◎`}),B(l(n),h,n.progressLabel)]}),d&&!f&&s&&g&&a(n)&&(0,E.jsxs)(xe,{children:[(0,E.jsx)(N,{"aria-label":`reward`,role:`img`,children:`🎁`}),a(n)]})]})}),d&&f&&(0,E.jsxs)(Se,{children:[(0,E.jsx)(F,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:B(r(n),h,n.progressLabel)}),c(n)&&(0,E.jsx)(F,{earned:s,full:!0,kind:`reward`,label:`${n.name} reward ${s?`earned`:`pending`}`,children:c(n)})]})]},n.id)}),g&&x&&(0,E.jsxs)(F,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]})]},e.key)}let{def:n}=e,o=u(p,n.id),d=n.secret&&!o,f=!d&&!i(p,n),h=!!I[n.id],g=d||f||o?null:G(p,n,!1),_=d?`???`:n.name,v=d||f?null:h?c(n):a(n),y=d||f||o&&!h&&v?``:B(h?r(n):l(n),g,n.progressLabel),b=v&&(o||h);return(0,E.jsxs)(he,{"aria-label":`${_} achievement ${o?`earned`:`not yet earned`}`,children:[o?(0,E.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):f?(0,E.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,E.jsx)(A,{"aria-hidden":`true`,children:d?`?`:`○`}),(0,E.jsxs)(ge,{$earned:o,style:{flex:1,minWidth:0},children:[d||f?(0,E.jsx)(`strong`,{children:_}):(0,E.jsxs)(`span`,{children:[(0,E.jsx)(k,{"data-achievement-target":n.id,"aria-expanded":h,"aria-label":`${n.name} details`,onClick:()=>K(n.id,o),type:`button`,children:(0,E.jsx)(`strong`,{children:_})}),n.details&&Ie&&(0,E.jsx)(R,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`})]}),y&&(0,E.jsx)(F,{full:h,kind:`requirement`,label:`${n.name} requirement`,children:y}),b&&(0,E.jsx)(F,{earned:o,full:h||s,kind:`reward`,label:`${n.name} reward ${o?`earned`:`pending`}`,children:v})]})]},n.id)})]},e.id)})})]});return s?(0,E.jsx)(d,{theme:ee,children:(0,E.jsx)(ne,{"data-dark-web-frame":!0,children:$})}):$};export{te as DARK_WEB_ADDRESS,Ne as default};