import{i as e,t}from"./react-sySUN5R7.js";import{t as n}from"./StatCard-DxUipDas.js";import{At as r,Di as i,Ei as a,Ft as o,It as s,Lt as c,Mt as l,Nt as u,Pt as d,Ti as f,dc as p,fc as m,g as h,is as g,jt as ee,n as _,ns as v,pc as y,rn as b,rs as x}from"./PageHeader-BCOI0yst.js";import{t as S}from"./manualReveals-Aes3RlA8.js";import{_ as C,v as te}from"./index-nQQuo3yp.js";var w=e(t(),1),T=h(),E=`tens2dkwebq7ylr3x.onion`,ne=p.div`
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
`,re=p.button`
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
`,ie=p.span`
  color: ${C.text};
  font-size: 0.75rem;
`,ae=p.main`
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
`,oe=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,se=p(n)`
  gap: 0.4rem;
`,ce=p(n)`
  gap: 0.35rem;
`,le=p.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ue=p.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,de=p.span`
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
`,fe=p.span`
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
`,pe=p(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,me=p.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,he=p.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,A=p.span`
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
`,j=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,M=p.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,N=p.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,P=p(N)`
  margin-left: 0.5em;
`,F={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},I=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,T.jsxs)(M,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,T.jsx)(N,{"aria-label":F[e].label,role:`img`,children:F[e].glyph}),a]}),L={earned:`✓`,open:`○`,hidden:`🔒`},R=p(N)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,ge=({state:e})=>(0,T.jsx)(R,{$earned:e===`earned`,"aria-hidden":`true`,children:L[e]}),_e=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,ve=p.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,z=p(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,ye=p.span`
  color: ${e=>e.theme.color.textMuted};
`,be=p.span`
  color: ${e=>e.theme.color.good};
`,xe=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,B=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&a(e,r.id)),Se=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),V=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},H=e=>e>5?10:14,Ce=p.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${H(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,we=p.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,U=p.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Te=p.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ee=p(k)`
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
`,De=p.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,W=p.span`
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
`,G=p.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,K=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Oe=e=>{let t=[],n={};return e.forEach(e=>{let r=g[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},ke=3,Ae=(e,t)=>t.filter(t=>!t.secret&&!a(e,t.id)&&i(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,ke),je=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!a(t,e.id)),i=e.levels.filter(e=>a(t,e.id)).length;return(0,T.jsx)(Ce,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,T.jsx)(U,{$state:a(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},Me=({game:e,onOpenManual:t,onOpenLeak:n,darkWeb:u=!1})=>{let{state:p,actions:h}=e,[C,N]=(0,w.useState)({}),F=(0,w.useRef)({}),[L,R]=(0,w.useState)({}),[H,Ce]=(0,w.useState)(null),U=(0,w.useRef)(null);(0,w.useLayoutEffect)(()=>{if(!H)return;let e=U.current?.querySelector(`[data-achievement-target="${H.id}"]`);e?.focus({preventScroll:!0}),e?.scrollIntoView?.({block:`center`,behavior:`instant`})},[H]);let ke=e=>{let t=g[e.id];N(t=>({...t,[e.group]:!0})),R(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ce({id:e.id})},[Me,Ne]=(0,w.useState)(!1),Pe=(e,t)=>e(e=>({...e,[t]:!e[t]})),q=(e,t=!1)=>{L[e]||(h?.recordTitleDescriptionOpened?.(),u&&t&&n?.(e)),Pe(R,e)},J=y(),Fe=!!t&&f(p,S[`achievements section`]),Ie=new Set(b(p)),Y=x.map(e=>({...e,members:v.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===u).filter(e=>!e.reveal||f(p,e.reveal)||e.members.some(e=>i(p,e))),X=u?Y.reduce((e,t)=>e+t.members.length,0):0,Z=u?Y.reduce((e,t)=>e+t.members.filter(e=>a(p,e.id)).length,0):0,Le=Ae(p,Y.flatMap(e=>e.members)),Q=c(p),Re=Y.reduce((e,t)=>e+r(p,t.id).bonus,0),$=Y.reduce((e,t)=>e+r(p,t.id).total,0),ze=(0,T.jsxs)(ae,{ref:U,children:[u?(0,T.jsxs)(D,{children:[(0,T.jsxs)(_,{title:`Dark web`,children:[(0,T.jsx)(re,{type:`button`,onClick:()=>{h?.recordEasterEgg?.(`darkWebAddressTapped`),Ne(!0)},children:E}),(0,T.jsx)(ie,{role:`status`,children:Me?`404 · Address not found.`:``}),(0,T.jsxs)(O,{"aria-label":`secrets ${Z} of ${X}`,children:[Z,`/`,X,` leaks`]})]}),(0,T.jsx)(W,{$percent:X>0?Math.round(Z/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,T.jsxs)(D,{children:[(0,T.jsx)(_,{title:`Achievements`,children:(0,T.jsxs)(O,{children:[(0,T.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${Re>0?`, including ${Re} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,T.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((l(p)-1)*100),`%`]})]})}),(0,T.jsx)(W,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Le.length>0&&(0,T.jsxs)(se,{"aria-label":`up next`,children:[(0,T.jsx)(ue,{children:`Up next`}),Le.map(({def:e,current:t,target:n})=>(0,T.jsxs)(Ee,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>ke(e),type:`button`,children:[(0,T.jsxs)(De,{children:[(0,T.jsx)(`strong`,{children:e.name}),(0,T.jsxs)(G,{$color:J.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,T.jsx)(me,{"aria-hidden":`true`,children:`›`})]})]}),(0,T.jsx)(W,{$percent:Math.round(t/n*100)}),(0,T.jsx)(I,{kind:`requirement`,label:`${e.name} up next details`,children:o(e)})]},e.id))]}),(0,T.jsx)(oe,{"aria-label":`achievements page`,children:Y.map(e=>{let n=e.members.filter(e=>a(p,e.id)).length,c=Ie.has(e.id),l=r(p,e.id),f=Oe(e.members),m=f.length===1&&f[0].levels?f[0]:null;F.current[e.id]??=n>0&&!c;let h=u||(C[e.id]??F.current[e.id]),g=c&&!h?null:[...e.members].reverse().find(e=>a(p,e.id)),_=`${n}/${e.members.length}${c&&l.bonus>0?` · +${l.bonus} star${l.bonus===1?``:`s`}`:``}`;return(0,T.jsxs)(ce,{"aria-label":`${e.name} achievement group`,children:[!u&&(0,T.jsx)(le,{children:(0,T.jsxs)(pe,{"aria-expanded":h,"aria-label":`${e.name}${g?` · ${g.name}`:``} · ${_} group`,onClick:()=>N(t=>({...t,[e.id]:!h})),type:`button`,children:[(0,T.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,T.jsxs)(de,{children:[g&&(0,T.jsx)(fe,{"aria-label":`${e.name} latest ${g.name}`,children:g.name}),g&&(0,T.jsx)(`span`,{children:`\xA0·\xA0`}),(0,T.jsx)(G,{$color:c?J.color.good:J.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${c?`, group complete`:``}`,style:{fontSize:`inherit`},children:_}),(0,T.jsx)(me,{$open:h,"aria-hidden":`true`,children:`›`})]})]})}),!h&&n>0&&(0,T.jsx)(W,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),h&&f.map(e=>{if(e.levels){let n=e.levels.filter(e=>a(p,e.id)).length,r=e.levels.length,c=n===r,l=e.levels.find(e=>!a(p,e.id)),u=i(p,l),f=[...e.levels].reverse().find(e=>a(p,e.id))??e.levels[0],h=!!L[e.key],g=m?l?`Next: ${l.name}`:`All ${r} levels`:f.name,_=!m&&l&&l!==f?`Next: ${l.name}`:!m&&l?`Next`:``,v=l&&u?V(o(l),K(p,l,!1)):``,y=l&&(v||_!==`Next`)?[_,v].filter(Boolean).join(_===`Next`?`: `:` · `):null,b=s(e.levels[0])&&e.levels.every(t=>s(t)===s(e.levels[0]))?e.levels[0]:null,x=b&&(e.levels.every(e=>d(e)===d(b))?d(b):s(b)),S=c?b?[`Each level: ${s(b)}`]:Se(e.levels.filter((t,n)=>!B(p,e.levels,n)).map(s).filter(Boolean)):[];return(0,T.jsxs)(he,{"aria-label":`${e.name} achievement level ${n} of ${r}`,children:[(0,T.jsx)(A,{$earned:c,"aria-hidden":`true`,children:c?`✓`:m?n:`○`}),(0,T.jsxs)(j,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,T.jsxs)(Te,{children:[(0,T.jsx)(`span`,{style:{minWidth:0},children:(0,T.jsx)(k,{"aria-expanded":h,"aria-label":`${g}, ${e.name} details`,onClick:()=>q(e.key),type:`button`,children:(0,T.jsx)(`strong`,{children:g})})}),(0,T.jsxs)(we,{children:[!h&&(0,T.jsx)(je,{compact:!0,entry:e,state:p}),!m&&!c&&(0,T.jsxs)(G,{$color:J.color.textMuted,children:[n,`/`,r]})]})]}),h&&(0,T.jsx)(je,{entry:e,state:p}),!h&&y&&(0,T.jsx)(I,{kind:`requirement`,label:`${e.name} next requirement`,children:y}),!h&&S.length>0&&(0,T.jsx)(I,{earned:!0,kind:`reward`,label:`${e.name} reward`,children:S.join(`, `)}),h&&e.levels.map((n,r)=>{let c=a(p,n.id),l=i(p,n),u=!!L[n.id],f=l?c?`earned`:`open`:`hidden`,m=c?null:K(p,n,!1),h=!b&&(u||!B(p,e.levels,r));return(0,T.jsxs)(_e,{"aria-label":`${e.name} level ${r+1} ${l?c?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,T.jsx)(ve,{children:(0,T.jsxs)(M,{$oneLine:!0,style:{color:J.color.text,minWidth:0},children:[(0,T.jsx)(ge,{state:f}),l?(0,T.jsxs)(k,{"data-achievement-target":n.id,"aria-expanded":u,"aria-label":`${n.name} details`,onClick:()=>q(n.id),type:`button`,children:[r+1,`. `,n.name]}):`${r+1}. ${n.name}`,l&&n.details&&Fe&&(0,T.jsx)(z,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`}),l&&!u&&(!c||!s(n))&&(0,T.jsxs)(ye,{children:[(0,T.jsx)(P,{"aria-label":`requirement`,role:`img`,children:`◎`}),V(o(n),m,n.progressLabel)]}),l&&!u&&c&&h&&s(n)&&(0,T.jsxs)(be,{children:[(0,T.jsx)(P,{"aria-label":`reward`,role:`img`,children:`🎁`}),s(n)]})]})}),l&&u&&(0,T.jsxs)(xe,{children:[(0,T.jsx)(I,{full:!0,kind:`requirement`,label:`${n.name} requirement`,children:V(ee(n),m,n.progressLabel)}),d(n)&&(0,T.jsx)(I,{earned:c,full:!0,kind:`reward`,label:`${n.name} reward ${c?`earned`:`pending`}`,children:d(n)})]})]},n.id)}),h&&b&&(0,T.jsxs)(I,{earned:n>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,x]})]})]},e.key)}let{def:n}=e,r=a(p,n.id),c=n.secret&&!r,l=!c&&!i(p,n),f=!!L[n.id],h=c||l||r?null:K(p,n,!1),g=c?`???`:n.name,_=c||l?null:f?d(n):s(n),v=c||l||r&&!f&&_?``:V(f?ee(n):o(n),h,n.progressLabel),y=_&&(r||f);return(0,T.jsxs)(he,{"aria-label":`${g} achievement ${r?`earned`:`not yet earned`}`,children:[r?(0,T.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,T.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,T.jsx)(A,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,T.jsxs)(j,{$earned:r,style:{flex:1,minWidth:0},children:[c||l?(0,T.jsx)(`strong`,{children:g}):(0,T.jsxs)(`span`,{children:[(0,T.jsx)(k,{"data-achievement-target":n.id,"aria-expanded":f,"aria-label":`${n.name} details`,onClick:()=>q(n.id,r),type:`button`,children:(0,T.jsx)(`strong`,{children:g})}),n.details&&Fe&&(0,T.jsx)(z,{"aria-label":`${n.name} in the Manual`,onClick:()=>t(n.id),type:`button`,children:`ⓘ`})]}),v&&(0,T.jsx)(I,{full:f,kind:`requirement`,label:`${n.name} requirement`,children:v}),y&&(0,T.jsx)(I,{earned:r,full:f||u,kind:`reward`,label:`${n.name} reward ${r?`earned`:`pending`}`,children:_})]})]},n.id)})]},e.id)})})]});return u?(0,T.jsx)(m,{theme:te,children:(0,T.jsx)(ne,{"data-dark-web-frame":!0,children:ze})}):ze};export{E as DARK_WEB_ADDRESS,Me as default};