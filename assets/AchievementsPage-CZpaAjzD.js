import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-DxigADJm.js";import{$o as r,At as i,Ci as a,Ft as o,It as s,Mt as c,Nt as l,Pt as u,Si as d,cc as f,es as p,h as m,jt as h,kt as g,lc as _,n as v,nn as y,ts as b,uc as ee,wi as x}from"./PageHeader-b8KgYB10.js";import{t as S}from"./manualReveals-Aes3RlA8.js";import{_ as C,v as te}from"./index-DCrCNhFR.js";var w=e(t(),1),T=m(),E=`tens2dkwebq7ylr3x.onion`,ne=f.div`
  background: linear-gradient(145deg, #1c122b, ${C.surface});
  border: 2px dotted ${C.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${C.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,re=f.button`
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
  &:focus-visible { outline: 2px solid ${C.accent}; }
  color: ${C.textFaint};
  font-size: 0.75rem;
`,ie=f.span`
  color: ${C.text};
  font-size: 0.75rem;
`,ae=f.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,D=f.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,O=f.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,oe=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,se=f(n)`
  gap: 0.4rem;
`,ce=f(n)`
  gap: 0.35rem;
`,le=f.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ue=f.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,de=f.span`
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
`,fe=f.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=f.button`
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
`,pe=f(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,me=f.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,he=f.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,A=f.span`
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
`,ge=f.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=f.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=f.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,N=f(M)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,T.jsxs)(j,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,T.jsx)(M,{"aria-label":P[e].label,role:`img`,children:P[e].glyph}),a]}),I={earned:`✓`,open:`○`,hidden:`🔒`},L=f(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,_e=({state:e})=>(0,T.jsx)(L,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),ve=f.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ye=f.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=f(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,be=f.span`
  color: ${e=>e.theme.color.textMuted};
`,xe=f.span`
  color: ${e=>e.theme.color.good};
`,Se=f.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,z=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&a(e,r.id)),Ce=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),B=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},V=e=>e>5?10:14,H=f.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${V(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,we=f.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,U=f.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Te=f.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ee=f(k)`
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
`,De=f.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,W=f.span`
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
`,G=f.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,K=(e,t,n)=>{let r=c(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Oe=e=>{let t=[],n={};return e.forEach(e=>{let r=b[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},ke=3,Ae=(e,t)=>t.filter(t=>!t.secret&&!a(e,t.id)&&x(e,t)).map(t=>({def:t,progress:c(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,ke),je=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!a(t,e.id)),i=e.levels.filter(e=>a(t,e.id)).length;return(0,T.jsx)(H,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,T.jsx)(U,{$state:a(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Me=({game:e,onOpenManual:t,onOpenLeak:n,darkWeb:c=!1})=>{let{state:f,actions:m}=e,[C,M]=(0,w.useState)({}),P=(0,w.useRef)({}),[I,L]=(0,w.useState)({}),[V,H]=(0,w.useState)(null),U=(0,w.useRef)(null);(0,w.useLayoutEffect)(()=>{if(!V)return;let e=U.current?.querySelector(`[data-achievement-target="${V.id}"]`);e?.focus({preventScroll:!0}),e?.scrollIntoView?.({block:`center`,behavior:`instant`})},[V]);let ke=e=>{let t=b[e.id];M(t=>({...t,[e.group]:!0})),L(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),H({id:e.id})},[Me,Ne]=(0,w.useState)(!1),Pe=(e,t)=>e(e=>({...e,[t]:!e[t]})),q=(e,t=!1)=>{I[e]||(m?.recordTitleDescriptionOpened?.(),c&&t&&n?.(e)),Pe(L,e)},J=ee(),Fe=!!t&&d(f,S[`achievements section`]),Ie=new Set(y(f)),Y=p.map(e=>({...e,members:r.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===c).filter(e=>!e.reveal||d(f,e.reveal)||e.members.some(e=>x(f,e))),X=c?Y.reduce((e,t)=>e+t.members.length,0):0,Z=c?Y.reduce((e,t)=>e+t.members.filter(e=>a(f,e.id)).length,0):0,Le=Ae(f,Y.flatMap(e=>e.members)),Q=s(f),Re=Y.reduce((e,t)=>e+g(f,t.id).bonus,0),$=Y.reduce((e,t)=>e+g(f,t.id).total,0),ze=(0,T.jsxs)(ae,{ref:U,children:[c?(0,T.jsxs)(D,{children:[(0,T.jsxs)(v,{title:`Dark web`,children:[(0,T.jsx)(re,{type:`button`,onClick:()=>{m?.recordEasterEgg?.(`darkWebAddressTapped`),Ne(!0)},children:E}),(0,T.jsx)(ie,{role:`status`,children:Me?`404 · Address not found.`:``}),(0,T.jsxs)(O,{"aria-label":`secrets ${Z} of ${X}`,children:[Z,`/`,X,` leaks`]})]}),(0,T.jsx)(W,{$percent:X>0?Math.round(Z/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,T.jsxs)(D,{children:[(0,T.jsx)(v,{title:`Achievements`,children:(0,T.jsxs)(O,{children:[(0,T.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${Re>0?`, including ${Re} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,T.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((h(f)-1)*100),`%`]})]})}),(0,T.jsx)(W,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Le.length>0&&(0,T.jsxs)(se,{"aria-label":`up next`,children:[(0,T.jsx)(ue,{children:`Up next`}),Le.map(({def:e,current:t,target:n})=>(0,T.jsxs)(Ee,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>ke(e),type:`button`,children:[(0,T.jsxs)(De,{children:[(0,T.jsx)(`strong`,{children:e.name}),(0,T.jsxs)(G,{$color:J.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,T.jsx)(me,{"aria-hidden":`true`,children:`›`})]})]}),(0,T.jsx)(W,{$percent:Math.round(t/n*100)}),(0,T.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:u(e)})]},e.id))]}),(0,T.jsx)(oe,{"aria-label":`achievements page`,children:Y.map(e=>{let n=e.members.filter(e=>a(f,e.id)).length,r=Ie.has(e.id),s=g(f,e.id),d=Oe(e.members),p=d.length===1&&d[0].levels?d[0]:null;P.current[e.id]??=n>0&&!r;let m=c||(C[e.id]??P.current[e.id]),h=r&&!m?null:[...e.members].reverse().find(e=>a(f,e.id)),_=`${n}/${e.members.length}${r&&s.bonus>0?` · +${s.bonus} star${s.bonus===1?``:`s`}`:``}`;return(0,T.jsxs)(ce,{"aria-label":`${e.name} achievement group`,children:[!c&&(0,T.jsx)(le,{children:(0,T.jsxs)(pe,{"aria-expanded":m,"aria-label":`${e.name}${h?` · ${h.name}`:``} · ${_} group`,onClick:()=>M(t=>({...t,[e.id]:!m})),type:`button`,children:[(0,T.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,T.jsxs)(de,{children:[h&&(0,T.jsx)(fe,{"aria-label":`${e.name} latest ${h.name}`,children:h.name}),h&&(0,T.jsx)(`span`,{children:`\xA0·\xA0`}),(0,T.jsx)(G,{$color:r?J.color.good:J.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:_}),(0,T.jsx)(me,{$open:m,"aria-hidden":`true`,children:`›`})]})]})}),!m&&n>0&&(0,T.jsx)(W,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),m&&d.map(e=>{if(e.levels){let n=e.levels.filter(e=>a(f,e.id)).length,r=e.levels.length,s=n===r,c=e.levels.find(e=>!a(f,e.id)),d=x(f,c),m=[...e.levels].reverse().find(e=>a(f,e.id))??e.levels[0],h=!!I[e.key],g=p?c?`Next: ${c.name}`:`All ${r} levels`:m.name,_=!p&&c&&c!==m?`Next: ${c.name}`:!p&&c?`Next`:``,v=c&&d?B(u(c),K(f,c,!1)):``,y=c&&(v||_!==`Next`)?[_,v].filter(Boolean).join(_===`Next`?`: `:` · `):null,b=o(e.levels[0])&&e.levels.every(t=>o(t)===o(e.levels[0]))?e.levels[0]:null,ee=b&&(e.levels.every(e=>l(e)===l(b))?l(b):o(b)),S=s?b?[`Each level: ${o(b)}`]:Ce(e.levels.filter((t,n)=>!z(f,e.levels,n)).map(o).filter(Boolean)):[];return(0,T.jsxs)(he,{"aria-label":`${e.name} achievement level ${n} of ${r}`,children:[(0,T.jsx)(A,{$earned:s,"aria-hidden":`true`,children:s?`✓`:p?n:`○`}),(0,T.jsxs)(ge,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,T.jsxs)(Te,{children:[(0,T.jsx)(`span`,{style:{minWidth:0},children:(0,T.jsx)(k,{"aria-expanded":h,"aria-label":`${g}, ${e.name} details`,onClick:()=>q(e.key),type:`button`,children:(0,T.jsx)(`strong`,{children:g})})}),(0,T.jsxs)(we,{children:[!h&&(0,T.jsx)(je,{compact:!0,entry:e,state:f}),!p&&!s&&(0,T.jsxs)(G,{$color:J.color.textMuted,children:[n,`/`,r]})]})]}),h&&(0,T.jsx)(je,{entry:e,state:f}),!h&&y&&(0,T.jsx)(F,{kind:`requirement`,label:`${e.name} next requirement`,children:y}),!h&&S.length>0&&(0,T.jsx)(F,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:S.join(`, `)}),h&&e.levels.map((n,r)=>{let s=a(f,n.id),c=x(f,n),d=!!I[n.id],p=c?s?`earned`:`open`:`hidden`,m=s?null:K(f,n,!1),h=!b&&(d||!z(f,e.levels,r));return(0,T.jsxs)(ve,{"aria-label":`${e.name} level ${r+1} ${c?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,T.jsx)(ye,{children:(0,T.jsxs)(j,{$oneLine:!0,style:{color:J.color.text,minWidth:0},children:[(0,T.jsx)(_e,{state:p}),c?(0,T.jsxs)(k,{"data-achievement-target":n.id,"aria-expanded":d,"aria-label":`${n.name} details`,onClick:()=>q(n.id),type:`button`,children:[r+1,`. `,n.name]}):`${r+1}. ${n.name}`,c&&n.details&&Fe&&(0,T.jsx)(R,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),c&&!d&&(!s||!o(n))&&(0,T.jsxs)(be,{children:[(0,T.jsx)(N,{"aria-label":`requirement`,role:`img`,children:`◎`}),B(u(n),m,n.progressLabel)]}),c&&!d&&s&&h&&o(n)&&(0,T.jsxs)(xe,{children:[(0,T.jsx)(N,{"aria-label":`reward`,role:`img`,children:`🎁`}),o(n)]})]})}),c&&d&&(0,T.jsxs)(Se,{children:[(0,T.jsx)(F,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:B(i(n),m,n.progressLabel)}),l(n)&&(0,T.jsx)(F,{earned:s,full:!0,kind:`reward`,label:`${n.name} reward ${s?`earned`:`pending`}`,children:l(n)})]})]},n.id)}),h&&b&&(0,T.jsxs)(F,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,ee]})]})]},e.key)}let{def:n}=e,r=a(f,n.id),s=n.secret&&!r,d=!s&&!x(f,n),m=!!I[n.id],h=s||d||r?null:K(f,n,!1),g=s?`???`:n.name,_=s||d?null:m?l(n):o(n),v=s||d||r&&!m&&_?``:B(m?i(n):u(n),h,n.progressLabel),y=_&&(r||m);return(0,T.jsxs)(he,{"aria-label":`${g} achievement ${r?`earned`:`not yet earned`}`,children:[r?(0,T.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):d?(0,T.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,T.jsx)(A,{"aria-hidden":`true`,children:s?`?`:`○`}),(0,T.jsxs)(ge,{$earned:r,style:{flex:1,minWidth:0},children:[s||d?(0,T.jsx)(`strong`,{children:g}):(0,T.jsxs)(`span`,{children:[(0,T.jsx)(k,{"data-achievement-target":n.id,"aria-expanded":m,"aria-label":`${n.name} details`,onClick:()=>q(n.id,r),type:`button`,children:(0,T.jsx)(`strong`,{children:g})}),n.details&&Fe&&(0,T.jsx)(R,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`})]}),v&&(0,T.jsx)(F,{full:m,kind:`requirement`,label:`${n.name} requirement`,children:v}),y&&(0,T.jsx)(F,{earned:r,full:m||c,kind:`reward`,label:`${n.name} reward ${r?`earned`:`pending`}`,children:_})]})]},n.id)})]},e.id)})})]});return c?(0,T.jsx)(_,{theme:te,children:(0,T.jsx)(ne,{"data-dark-web-frame":!0,children:ze})}):ze};export{E as DARK_WEB_ADDRESS,Me as default};