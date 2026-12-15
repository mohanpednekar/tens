import{$t as e,Ar as t,Dt as n,Er as r,Jn as i,Jt as a,Mr as o,Qt as s,S as c,Si as l,Xn as u,Xt as d,Yn as f,Yt as p,Zt as m,_ as h,_i as g,b as _,en as v,g as ee,h as y,hn as b,jr as x,tn as S,vi as te,x as ne,xi as C,xr as w,y as T,yi as re}from"./index-BI2pOjUK.js";var E=l(C(),1),D=r(),ie=`tens2dkwebq7ylr3x.onion`,ae=g.div`
  background: linear-gradient(145deg, #1c122b, ${_.surface});
  border: 2px dotted ${_.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${_.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,oe=g.button`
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
  &:focus-visible { outline: 2px solid ${_.accent}; }
  color: ${_.textFaint};
  font-size: 0.75rem;
`,se=g.span`
  color: ${_.text};
  font-size: 0.75rem;
`,ce=g.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=g.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=g.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=g(y)`
  gap: 0.4rem;
`,pe=g(y)`
  gap: 0.35rem;
`,me=g.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=g.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=g.span`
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
`,_e=g.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=g.button`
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
`,ve=g(O)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ye=g.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,be=g.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,xe=g.div`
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
`,k=g.span`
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
`,Se=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Ce=g.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,A=g.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,we=g(A)`
  margin-left: 0.5em;
`,j={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},M=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,D.jsxs)(Ce,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(A,{"aria-label":j[e].label,role:`img`,children:j[e].glyph}),a]}),N={earned:`✓`,open:`○`,hidden:`🔒`},P=g(A)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Te=({state:e})=>(0,D.jsx)(P,{$earned:e===`earned`,"aria-hidden":`true`,children:N[e]}),Ee=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,De=g.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Oe=g(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,ke=g.span`
  color: ${e=>e.theme.color.textMuted};
`,Ae=g.span`
  color: ${e=>e.theme.color.good};
`,je=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Me=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&f(e,r.id)),Ne=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),F=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Pe=e=>e>5?10:14,I=g.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Pe(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Fe=g.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ie=g.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Le=g.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Re=g(O)`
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
`,ze=g.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,L=g.span`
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
`,R=g.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,z=(e,t,n)=>{let r=m(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Be=e=>{let t=[],n={};return e.forEach(e=>{let r=o[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Ve=3,He=(e,t)=>t.filter(t=>!t.secret&&!f(e,t.id)&&u(e,t)).map(t=>({def:t,progress:m(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Ve),B=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!f(t,e.id)),i=e.levels.filter(e=>f(t,e.id)).length;return(0,D.jsx)(I,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Ie,{$state:f(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},V=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,H=g.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,U=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,W=g.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(w,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ue=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=f(t,e.id),o=a?null:z(t,e,!1),c=s(e);return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(p(e),o,e.progressLabel)}),c&&(0,D.jsx)(M,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:c}),e.details&&r&&(0,D.jsx)(G,{def:e,onOpenManual:i})]})},We=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>f(t,e.id)).length;return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,D.jsx)(B,{entry:e,state:t}),e.levels.map((r,o)=>{let c=f(t,r.id),l=u(t,r),d=c?null:z(t,r,!1),m=!n&&s(r);return(0,D.jsxs)(U,{"aria-label":`${e.name} level ${o+1} ${l?c?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(W,{children:[(0,D.jsx)(Te,{state:l?c?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),l&&(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:F(p(r),d,r.progressLabel)}),l&&m&&(0,D.jsx)(M,{earned:c,full:!0,kind:`reward`,label:`${r.name} reward ${c?`earned`:`pending`}`,children:m}),l&&r.details&&i&&(0,D.jsx)(G,{def:r,onOpenManual:a})]},r.id)}),n&&(0,D.jsxs)(M,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Ge=({onChange:e})=>{let t=T(),n=(0,E.useRef)(e);return n.current=e,(0,E.useLayoutEffect)(()=>{n.current(t)},[t]),null},K=({game:r,onOpenManual:l,onOpenLeak:m,darkWeb:g=!1,tabletSinglePage:_=!1})=>{let{state:y,actions:C}=r,[w,T]=(0,E.useState)({}),A=(0,E.useRef)({}),[j,N]=(0,E.useState)({}),[P,Pe]=(0,E.useState)(null),I=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!P)return;let e=o[P.id],t=I.current?.querySelector(`[data-achievement-target="${P.id}"]`)??(e&&I.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[P]);let Ie=e=>{let t=o[e.id];T(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Pe({id:e.id})},[Ve,V]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!j[e]&&(C?.recordTitleDescriptionOpened?.(),g&&t&&m?.(e)),N(t=>!n||!U.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>o[e])),[e]:!0})},G=(e,t=!1)=>{j[e]||(C?.recordTitleDescriptionOpened?.(),g&&t&&m?.(e)),H(N,e)},K=re(),q=!!l&&i(y,n[`achievements section`]),Ke=new Set(b(y)),J=x.map(e=>({...e,members:t.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===g).filter(e=>!e.reveal||i(y,e.reveal)||e.members.some(e=>u(y,e))),Y=g?J.reduce((e,t)=>e+t.members.length,0):0,X=g?J.reduce((e,t)=>e+t.members.filter(e=>f(y,e.id)).length,0):0,Z=He(y,J.flatMap(e=>e.members)),qe=S(y),Je=J.reduce((e,t)=>e+a(y,t.id).bonus,0),Q=J.reduce((e,t)=>e+a(y,t.id).total,0),Ye=(0,D.jsxs)(ce,{ref:I,children:[g?(0,D.jsxs)(le,{children:[(0,D.jsxs)(c,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{C?.recordEasterEgg?.(`darkWebAddressTapped`),V(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Ve?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,D.jsx)(L,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(c,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((d(y)-1)*100),`%`]})]})}),(0,D.jsx)(L,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),Z.map(({def:t,current:n,target:r})=>(0,D.jsxs)(Re,{"aria-label":`${t.name} up next ${n} of ${r}`,onClick:()=>Ie(t),type:`button`,children:[(0,D.jsxs)(ze,{children:[(0,D.jsx)(`strong`,{children:t.name}),(0,D.jsxs)(R,{$color:K.color.textMuted,children:[t.progressLabel?`${t.progressLabel}: `:``,n,`/`,r,(0,D.jsx)(be,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(L,{$percent:Math.round(n/r*100)}),(0,D.jsx)(M,{kind:`requirement`,label:`${t.name} up next details`,children:e(t)})]},t.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:J.map(t=>{let n=t.members.filter(e=>f(y,e.id)).length,r=Ke.has(t.id),i=a(y,t.id),o=Be(t.members),c=o.length===1&&o[0].levels?o[0]:null;A.current[t.id]??=n>0&&!r;let d=g||(w[t.id]??A.current[t.id]),m=r&&!d?null:[...t.members].reverse().find(e=>f(y,e.id)),h=`${n}/${t.members.length}${r&&i.bonus>0?` · +${i.bonus} star${i.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${t.name} achievement group`,children:[!g&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":d,"aria-label":`${t.name}${m?` · ${m.name}`:``} · ${h} group`,onClick:()=>T(e=>({...e,[t.id]:!d})),type:`button`,children:[(0,D.jsx)(ye,{children:t.name}),(0,D.jsxs)(ge,{children:[m&&(0,D.jsx)(_e,{"aria-label":`${t.name} latest ${m.name}`,children:m.name}),m&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(R,{$color:r?K.color.good:K.color.textMuted,"aria-label":`${t.name} ${n} of ${t.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:h}),(0,D.jsx)(be,{$open:d,"aria-hidden":`true`,children:`›`})]})]})}),!d&&n>0&&(0,D.jsx)(L,{$percent:Math.round(n/t.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),d&&o.map(n=>{if(n.levels){let r=n.levels.filter(e=>f(y,e.id)).length,i=n.levels.length,a=r===i,o=n.levels.find(e=>!f(y,e.id)),d=u(y,o),m=[...n.levels].reverse().find(e=>f(y,e.id))??n.levels[0],h=c?o?`Next: ${o.name}`:`All ${i} levels`:m.name,g=!c&&o&&o!==m?`Next: ${o.name}`:!c&&o?`Next`:``,_=o&&d?F(e(o),z(y,o,!1)):``,b=o&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,x=v(n.levels[0])&&n.levels.every(e=>v(e)===v(n.levels[0]))?n.levels[0]:null,S=x&&(n.levels.every(e=>s(e)===s(x))?s(x):v(x)),te=a?x?[`Each level: ${v(x)}`]:Ne(n.levels.filter((e,t)=>!Me(y,n.levels,t)).map(v).filter(Boolean)):[];return(0,D.jsx)(ee,{id:n.key,onOpenChange:W(n.key),open:!!j[n.key],title:c?t.name:n.name,children:t=>{let o=!t.wide&&t.open;return(0,D.jsxs)(xe,{$selected:t.wide&&t.open,"aria-label":`${n.name} achievement level ${r} of ${i}`,children:[(0,D.jsx)(k,{$earned:a,"aria-hidden":`true`,children:a?`✓`:c?r:`○`}),(0,D.jsxs)(Se,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Le,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${h}, ${n.name} details`,"data-achievement-series":n.key,onClick:t.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:h})})}),(0,D.jsxs)(Fe,{children:[!o&&(0,D.jsx)(B,{compact:!0,entry:n,state:y}),!c&&!a&&(0,D.jsxs)(R,{$color:K.color.textMuted,children:[r,`/`,i]})]})]}),o&&(0,D.jsx)(B,{entry:n,state:y}),!o&&b&&(0,D.jsx)(M,{kind:`requirement`,label:`${n.name} next requirement`,children:b}),!o&&te.length>0&&(0,D.jsx)(M,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:te.join(`, `)}),o&&n.levels.map((t,r)=>{let i=f(y,t.id),a=u(y,t),o=!!j[t.id],c=a?i?`earned`:`open`:`hidden`,d=i?null:z(y,t,!1),m=!x&&(o||!Me(y,n.levels,r));return(0,D.jsxs)(Ee,{"aria-label":`${n.name} level ${r+1} ${a?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(De,{children:(0,D.jsxs)(Ce,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,D.jsx)(Te,{state:c}),a?(0,D.jsxs)(O,{"data-achievement-target":t.id,"aria-expanded":o,"aria-label":`${t.name} details`,onClick:()=>G(t.id),type:`button`,children:[r+1,`. `,t.name]}):`${r+1}. ${t.name}`,a&&t.details&&q&&(0,D.jsx)(Oe,{"aria-label":`${t.name} in the Manual`,onClick:()=>l(t.id),type:`button`,children:`ⓘ`}),a&&!o&&(!i||!v(t))&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(we,{"aria-label":`requirement`,role:`img`,children:`◎`}),F(e(t),d,t.progressLabel)]}),a&&!o&&i&&m&&v(t)&&(0,D.jsxs)(Ae,{children:[(0,D.jsx)(we,{"aria-label":`reward`,role:`img`,children:`🎁`}),v(t)]})]})}),a&&o&&(0,D.jsxs)(je,{children:[(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${t.name} requirement`,children:F(p(t),d,t.progressLabel)}),s(t)&&(0,D.jsx)(M,{earned:i,full:!0,kind:`reward`,label:`${t.name} reward ${i?`earned`:`pending`}`,children:s(t)})]})]},t.id)}),o&&x&&(0,D.jsxs)(M,{earned:r>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),t.wide&&t.render((0,D.jsx)(We,{entry:n,manualOpen:q,onOpenManual:l,sharedBonus:x,sharedText:S,state:y}))]})}},n.key)}let{def:r}=n,i=f(y,r.id),a=r.secret&&!i,o=!a&&!u(y,r),d=(n=null)=>{let c=!n?.wide&&!!n?.open,u=a||o||i?null:z(y,r,!1),d=a?`???`:r.name,f=a||o?null:c?s(r):v(r),m=a||o||i&&!c&&f?``:F(c?p(r):e(r),u,r.progressLabel),h=f&&(i||c);return(0,D.jsxs)(xe,{$selected:!!(n?.wide&&n.open),"aria-label":`${d} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):o?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:a?`?`:`○`}),(0,D.jsxs)(Se,{$earned:i,style:{flex:1,minWidth:0},children:[a||o?(0,D.jsx)(`strong`,{children:d}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":r.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${r.name} details`,onClick:n.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:d})}),r.details&&q&&(0,D.jsx)(Oe,{"aria-label":`${r.name} in the Manual`,onClick:()=>l(r.id),type:`button`,children:`ⓘ`})]}),m&&(0,D.jsx)(M,{full:c,kind:`requirement`,label:`${r.name} requirement`,children:m}),h&&(0,D.jsx)(M,{earned:i,full:c||g,kind:`reward`,label:`${r.name} reward ${i?`earned`:`pending`}`,children:f})]}),n?.wide&&n.render((0,D.jsx)(Ue,{def:r,groupName:t.name,manualOpen:q,onOpenManual:l,state:y}))]})};return a||o?(0,D.jsx)(E.Fragment,{children:d()},r.id):(0,D.jsx)(ee,{id:r.id,onOpenChange:W(r.id,i),open:!!j[r.id],title:r.name,children:d},r.id)})]},t.id)})})]});if(g)return(0,D.jsx)(te,{theme:ne,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(o[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,D.jsxs)(h,{defaultId:Xe??null,enabled:_,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(Ge,{onChange:e=>{U.current=e,e&&Xe&&w[$]!==!1&&(Object.entries(j).some(([e,t])=>t&&!o[e])||(T(e=>$ in e?e:{...e,[$]:!0}),N(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{ie as DARK_WEB_ADDRESS,K as default};