import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$t as t,An as n,Ci as r,Cn as i,Cr as a,Di as o,Dn as s,En as c,G as l,Gn as u,J as d,K as f,Oi as p,On as m,Tn as h,Tr as g,W as _,X as v,Y as y,Z as b,_a as x,ha as ee,ki as S,kn as C,ma as w,va as te,vi as T,wn as E,wr as D}from"./index-B9KykWVQ.js";var O=e(te(),1),k=r(),ne=`tens2dkwebq7ylr3x.onion`,re=w.div`
  background: linear-gradient(145deg, #1c122b, ${y.surface});
  border: 2px dotted ${y.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${y.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-dark-page-gap, var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ie=w.button`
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
  &:focus-visible { outline: 2px solid ${y.accent}; }
  color: ${y.textFaint};
  font-size: 0.75rem;
`,ae=w.span`
  color: ${y.text};
  font-size: 0.75rem;
`,oe=w.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,se=w.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ce=w.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,le=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,ue=w(_)`
  gap: 0.4rem;
`,de=w(_)`
  gap: 0.35rem;
`,fe=w.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,pe=w.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=w.span`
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
`,he=w.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,A=w.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  letter-spacing: inherit;
  min-height: 1.5rem;
  min-width: 1.5rem;
  padding: 0;
  text-align: left;
  text-transform: inherit;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,ge=w(A)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,_e=w.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ve=w.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,ye=w.div`
  align-items: flex-start;
  display: flex;
  gap: 0.65rem;
  justify-content: space-between;
  padding: 0.5rem 0;
  /* The row whose details show in the side panel (wide iPad). */
  ${e=>e.$selected&&`box-shadow: inset 3px 0 0 ${e.theme.color.accent}; margin-left: -0.6rem; padding-left: 0.6rem;`}

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=w.span`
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
`,be=w.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,M=w.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,N=w(M)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,P=w.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,xe=w(P)`
  margin-left: 0.5em;
`,F={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},I=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,k.jsxs)(o?N:M,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,k.jsx)(P,{"aria-hidden":o||void 0,"aria-label":o?void 0:F[e].label,role:o?void 0:`img`,children:F[e].glyph}),a]})},L={earned:`✓`,open:`○`,hidden:`🔒`},Se=w(P)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Ce=({state:e})=>(0,k.jsx)(Se,{$earned:e===`earned`,"aria-hidden":`true`,children:L[e]}),we=w.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Te=w.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ee=w(A)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,De=w.span`
  color: ${e=>e.theme.color.textMuted};
`,Oe=w.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,ke=w.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Ae=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&D(e,r.id)),je=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),R=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},z=e=>e>5?10:14,Me=w.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${z(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Ne=w.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Pe=w.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Fe=w.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ie=w(A)`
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
`,Le=w.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,B=w.span`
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
`,V=w.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,H=(e,t,n)=>{let r=c(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Re=e=>{let t=[],n={};return e.forEach(e=>{let r=S[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},ze=3,Be=(e,t)=>t.filter(t=>!t.secret&&!D(e,t.id)&&g(e,t)).map(t=>({def:t,progress:c(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,ze),U=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!D(t,e.id)),i=e.levels.filter(e=>D(t,e.id)).length;return(0,k.jsx)(Me,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,k.jsx)(Pe,{$state:D(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},W=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,G=w.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,Ve=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,He=w.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,K=({def:e,onOpenManual:t})=>(0,k.jsx)(T,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ue=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=D(t,e.id),o=a?null:H(t,e,!1),c=s(e);return(0,k.jsxs)(W,{"aria-label":`${e.name} details`,children:[(0,k.jsxs)(G,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,k.jsx)(I,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:R(E(e),o,e.progressLabel)}),c&&(0,k.jsx)(I,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:c}),e.details&&r&&(0,k.jsx)(K,{def:e,onOpenManual:i})]})},We=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>D(t,e.id)).length;return(0,k.jsxs)(W,{"aria-label":`${e.name} details`,children:[(0,k.jsxs)(G,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,k.jsx)(U,{entry:e,state:t}),e.levels.map((r,o)=>{let c=D(t,r.id),l=g(t,r),u=c?null:H(t,r,!1),d=!n&&s(r);return(0,k.jsxs)(Ve,{"aria-label":`${e.name} level ${o+1} ${l?c?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsxs)(He,{children:[(0,k.jsx)(Ce,{state:l?c?`earned`:`open`:`hidden`}),(0,k.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),l&&(0,k.jsx)(I,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:R(E(r),u,r.progressLabel)}),l&&d&&(0,k.jsx)(I,{earned:c,full:!0,kind:`reward`,label:`${r.name} reward ${c?`earned`:`pending`}`,children:d}),l&&r.details&&i&&(0,k.jsx)(K,{def:r,onOpenManual:a})]},r.id)}),n&&(0,k.jsxs)(I,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Ge=({onChange:e})=>{let t=d(),n=(0,O.useRef)(e);return n.current=e,(0,O.useLayoutEffect)(()=>{n.current(t)},[t]),null},q=({game:e,onOpenManual:r,onOpenLeak:c,darkWeb:d=!1,tabletSinglePage:_=!1})=>{let{state:y,actions:w}=e,[te,T]=(0,O.useState)({}),N=(0,O.useRef)({}),[P,F]=(0,O.useState)({}),[L,Se]=(0,O.useState)(null),z=(0,O.useRef)(null);(0,O.useLayoutEffect)(()=>{if(!L)return;let e=S[L.id],t=z.current?.querySelector(`[data-achievement-target="${L.id}"]`)??(e&&z.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[L]);let Me=e=>{let t=S[e.id];T(t=>({...t,[e.group]:!0})),F(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Se({id:e.id})},[Pe,ze]=(0,O.useState)(!1),W=(e,t)=>e(e=>({...e,[t]:!e[t]})),G=(0,O.useRef)(!1),Ve=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!P[e]&&(w?.recordTitleDescriptionOpened?.(),d&&t&&c?.(e)),F(t=>!n||!G.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>S[e])),[e]:!0})},He=(e,t=!1)=>{P[e]||(w?.recordTitleDescriptionOpened?.(),d&&t&&c?.(e)),W(F,e)},K=x(),q=!!r&&a(y,t[`achievements section`]),Ke=new Set(u(y)),J=p.map(e=>({...e,members:o.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===d).filter(e=>!e.reveal||a(y,e.reveal)||e.members.some(e=>g(y,e))),Y=d?J.reduce((e,t)=>e+t.members.length,0):0,qe=d?J.reduce((e,t)=>e+t.members.filter(e=>D(y,e.id)).length,0):0,X=Be(y,J.flatMap(e=>e.members)),Z=n(y),Je=J.reduce((e,t)=>e+i(y,t.id).bonus,0),Q=J.reduce((e,t)=>e+i(y,t.id).total,0),Ye=(0,k.jsxs)(oe,{ref:z,children:[d?(0,k.jsxs)(se,{children:[(0,k.jsxs)(b,{title:`Dark web`,children:[(0,k.jsx)(ie,{type:`button`,onClick:()=>{w?.recordEasterEgg?.(`darkWebAddressTapped`),ze(!0)},children:ne}),(0,k.jsx)(ae,{role:`status`,children:Pe?`404 · Address not found.`:``}),(0,k.jsxs)(ce,{"aria-label":`secrets ${qe} of ${Y}`,children:[qe,`/`,Y,` leaks`]})]}),(0,k.jsx)(B,{$percent:Y>0?Math.round(qe/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,k.jsxs)(se,{children:[(0,k.jsx)(b,{title:`Achievements`,children:(0,k.jsxs)(ce,{children:[(0,k.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[Z,`/`,Q,` stars`]}),` · `,(0,k.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((h(y)-1)*100),`%`]})]})}),(0,k.jsx)(B,{$percent:Q>0?Math.round(Z/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,k.jsxs)(ue,{"aria-label":`up next`,children:[(0,k.jsx)(pe,{children:`Up next`}),X.map(({def:e,current:t,target:n})=>(0,k.jsxs)(Ie,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Me(e),type:`button`,children:[(0,k.jsxs)(Le,{children:[(0,k.jsx)(`strong`,{children:e.name}),(0,k.jsxs)(V,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,k.jsx)(ve,{"aria-hidden":`true`,children:`›`})]})]}),(0,k.jsx)(B,{$percent:Math.round(t/n*100)}),(0,k.jsx)(I,{kind:`requirement`,label:`${e.name} up next details`,children:m(e)})]},e.id))]}),(0,k.jsx)(le,{"aria-label":`achievements page`,children:J.map(e=>{let t=e.members.filter(e=>D(y,e.id)).length,n=Ke.has(e.id),a=i(y,e.id),o=Re(e.members),c=o.length===1&&o[0].levels?o[0]:null;N.current[e.id]??=t>0&&!n;let u=d||(te[e.id]??N.current[e.id]),f=n&&!u?null:[...e.members].reverse().find(e=>D(y,e.id)),p=`${t}/${e.members.length}${n&&a.bonus>0?` · +${a.bonus} star${a.bonus===1?``:`s`}`:``}`;return(0,k.jsxs)(de,{"aria-label":`${e.name} achievement group`,children:[!d&&(0,k.jsx)(fe,{children:(0,k.jsxs)(ge,{"aria-expanded":u,"aria-label":`${e.name}${f?` · ${f.name}`:``} · ${p} group`,onClick:()=>T(t=>({...t,[e.id]:!u})),type:`button`,children:[(0,k.jsx)(_e,{children:e.name}),(0,k.jsxs)(me,{children:[f&&(0,k.jsx)(he,{"aria-label":`${e.name} latest ${f.name}`,children:f.name}),f&&(0,k.jsx)(`span`,{children:`\xA0·\xA0`}),(0,k.jsx)(V,{$color:n?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${n?`, group complete`:``}`,style:{fontSize:`inherit`},children:p}),(0,k.jsx)(ve,{$open:u,"aria-hidden":`true`,children:`›`})]})]})}),!u&&t>0&&(0,k.jsx)(B,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),u&&o.map(t=>{if(t.levels){let n=t.levels.filter(e=>D(y,e.id)).length,i=t.levels.length,a=n===i,o=t.levels.find(e=>!D(y,e.id)),u=g(y,o),d=[...t.levels].reverse().find(e=>D(y,e.id))??t.levels[0],f=c?o?`Next: ${o.name}`:`All ${i} levels`:d.name,p=!c&&o&&o!==d?`Next: ${o.name}`:!c&&o?`Next`:``,h=o&&u?R(m(o),H(y,o,!1)):``,_=o&&(h||p!==`Next`)?[p,h].filter(Boolean).join(p===`Next`?`: `:` · `):null,v=C(t.levels[0])&&t.levels.every(e=>C(e)===C(t.levels[0]))?t.levels[0]:null,b=v&&(t.levels.every(e=>s(e)===s(v))?s(v):C(v)),x=a?v?[`Each level: ${C(v)}`]:je(t.levels.filter((e,n)=>!Ae(y,t.levels,n)).map(C).filter(Boolean)):[];return(0,k.jsx)(l,{id:t.key,onOpenChange:Ve(t.key),open:!!P[t.key],title:c?e.name:t.name,children:e=>{let o=!e.wide&&e.open;return(0,k.jsxs)(ye,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${n} of ${i}`,children:[(0,k.jsx)(j,{$earned:a,"aria-hidden":`true`,children:a?`✓`:c?n:`○`}),(0,k.jsxs)(be,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,k.jsxs)(Fe,{children:[(0,k.jsx)(`span`,{style:{minWidth:0},children:(0,k.jsx)(A,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${f}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:f})})}),(0,k.jsxs)(Ne,{children:[!o&&(0,k.jsx)(U,{compact:!0,entry:t,state:y}),!c&&!a&&(0,k.jsxs)(V,{$color:K.color.textMuted,children:[n,`/`,i]})]})]}),o&&(0,k.jsx)(U,{entry:t,state:y}),!o&&_&&(0,k.jsx)(I,{kind:`requirement`,label:`${t.name} next requirement`,children:_}),!o&&x.length>0&&(0,k.jsx)(I,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:x.join(`, `)}),o&&t.levels.map((e,n)=>{let i=D(y,e.id),a=g(y,e),o=!!P[e.id],c=a?i?`earned`:`open`:`hidden`,l=i?null:H(y,e,!1),u=!v&&(o||!Ae(y,t.levels,n));return(0,k.jsxs)(we,{"aria-label":`${t.name} level ${n+1} ${a?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsx)(Te,{children:(0,k.jsxs)(M,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,k.jsx)(Ce,{state:c}),a?(0,k.jsxs)(A,{"data-achievement-target":e.id,"aria-expanded":o,"aria-label":`${e.name} details`,onClick:()=>He(e.id),type:`button`,children:[n+1,`. `,e.name]}):`${n+1}. ${e.name}`,a&&e.details&&q&&(0,k.jsx)(Ee,{"aria-label":`${e.name} in the Manual`,onClick:()=>r(e.id),type:`button`,children:`ⓘ`}),a&&!o&&(!i||!C(e))&&(0,k.jsxs)(De,{children:[(0,k.jsx)(xe,{"aria-label":`requirement`,role:`img`,children:`◎`}),R(m(e),l,e.progressLabel)]}),a&&!o&&i&&u&&C(e)&&(0,k.jsxs)(Oe,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,k.jsx)(xe,{"aria-hidden":`true`,children:`🎁`}),C(e)]})]})}),a&&o&&(0,k.jsxs)(ke,{children:[(0,k.jsx)(I,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:R(E(e),l,e.progressLabel)}),s(e)&&(0,k.jsx)(I,{earned:i,full:!0,kind:`reward`,label:`${e.name} reward ${i?`earned`:`pending`}`,children:s(e)})]})]},e.id)}),o&&v&&(0,k.jsxs)(I,{earned:n>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,b]})]}),e.wide&&e.render((0,k.jsx)(We,{entry:t,manualOpen:q,onOpenManual:r,sharedBonus:v,sharedText:b,state:y}))]})}},t.key)}let{def:n}=t,i=D(y,n.id),a=n.secret&&!i,o=!a&&!g(y,n),u=(t=null)=>{let c=!t?.wide&&!!t?.open,l=a||o||i?null:H(y,n,!1),u=a?`???`:n.name,f=a||o?null:c?s(n):C(n),p=a||o||i&&!c&&f?``:R(c?E(n):m(n),l,n.progressLabel),h=f&&(i||c);return(0,k.jsxs)(ye,{$selected:!!(t?.wide&&t.open),"aria-label":`${u} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,k.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):o?(0,k.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,k.jsx)(j,{"aria-hidden":`true`,children:a?`?`:`○`}),(0,k.jsxs)(be,{$earned:i,style:{flex:1,minWidth:0},children:[a||o?(0,k.jsx)(`strong`,{children:u}):(0,k.jsxs)(`span`,{children:[(0,k.jsx)(A,{"data-achievement-target":n.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${n.name} details`,onClick:t.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:u})}),n.details&&q&&(0,k.jsx)(Ee,{"aria-label":`${n.name} in the Manual`,onClick:()=>r(n.id),type:`button`,children:`ⓘ`})]}),p&&(0,k.jsx)(I,{full:c,kind:`requirement`,label:`${n.name} requirement`,children:p}),h&&(0,k.jsx)(I,{earned:i,full:c||d,kind:`reward`,label:`${n.name} reward ${i?`earned`:`pending`}`,children:f})]}),t?.wide&&t.render((0,k.jsx)(Ue,{def:n,groupName:e.name,manualOpen:q,onOpenManual:r,state:y}))]})};return a||o?(0,k.jsx)(O.Fragment,{children:u()},n.id):(0,k.jsx)(l,{id:n.id,onOpenChange:Ve(n.id,i),open:!!P[n.id],title:n.name,children:u},n.id)})]},e.id)})})]});if(d)return(0,k.jsx)(ee,{theme:v,children:(0,k.jsx)(re,{"data-dark-web-frame":!0,children:Ye})});let Xe=X[0]&&(S[X[0].def.id]?.id??X[0].def.id),$=X[0]?.def.group;return(0,k.jsxs)(f,{defaultId:Xe??null,enabled:_,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,k.jsx)(Ge,{onChange:e=>{G.current=e,e&&Xe&&te[$]!==!1&&(Object.entries(P).some(([e,t])=>t&&!S[e])||(T(e=>$ in e?e:{...e,[$]:!0}),F(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{ne as DARK_WEB_ADDRESS,q as default};