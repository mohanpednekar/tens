import{Br as e,C as t,Fi as n,Fr as r,Gr as i,Ii as a,Kr as o,Mi as s,Ni as c,S as l,Wr as u,_ as d,an as f,ar as p,b as m,en as h,g,in as _,ir as v,ji as y,kt as b,nn as x,on as S,or as C,rn as w,sn as ee,tn as T,v as te,x as E,xn as ne}from"./index-C4VWZEK6.js";var D=a(n(),1),O=e(),re=`tens2dkwebq7ylr3x.onion`,ie=y.div`
  background: linear-gradient(145deg, #1c122b, ${E.surface});
  border: 2px dotted ${E.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${E.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ae=y.button`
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
  &:focus-visible { outline: 2px solid ${E.accent}; }
  color: ${E.textFaint};
  font-size: 0.75rem;
`,oe=y.span`
  color: ${E.text};
  font-size: 0.75rem;
`,se=y.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ce=y.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,le=y.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ue=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,de=y(g)`
  gap: 0.4rem;
`,fe=y(g)`
  gap: 0.35rem;
`,pe=y.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=y.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=y.span`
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
`,ge=y.span`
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
  min-height: 1.5rem;
  min-width: 1.5rem;
  padding: 0;
  text-align: left;
  text-transform: inherit;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,_e=y(k)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ve=y.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ye=y.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=y.div`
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
`,A=y.span`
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
`,xe=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=y.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=y.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=y(j)`
  margin-left: 0.5em;
`,M={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},N=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,O.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(j,{"aria-label":M[e].label,role:`img`,children:M[e].glyph}),a]}),P={earned:`✓`,open:`○`,hidden:`🔒`},F=y(j)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,O.jsx)(F,{$earned:e===`earned`,"aria-hidden":`true`,children:P[e]}),Te=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=y.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=y(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=y.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=y.span`
  color: ${e=>e.theme.color.good};
`,Ae=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&p(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,L=y.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=y.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=y.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=y.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=y(k)`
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
`,Re=y.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=y.span`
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
`,z=y.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=w(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=o[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!p(e,t.id)&&C(e,t)).map(t=>({def:t,progress:w(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!p(t,e.id)),i=e.levels.filter(e=>p(t,e.id)).length;return(0,O.jsx)(L,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:p(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=y.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,G=y.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(r,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=p(t,e.id),o=a?null:B(t,e,!1),s=_(e);return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(T(e),o,e.progressLabel)}),s&&(0,O.jsx)(N,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s}),e.details&&r&&(0,O.jsx)(K,{def:e,onOpenManual:i})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>p(t,e.id)).length;return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,O.jsx)(V,{entry:e,state:t}),e.levels.map((r,o)=>{let s=p(t,r.id),c=C(t,r),l=s?null:B(t,r,!1),u=!n&&_(r);return(0,O.jsxs)(W,{"aria-label":`${e.name} level ${o+1} ${c?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(G,{children:[(0,O.jsx)(we,{state:c?s?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),c&&(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:I(T(r),l,r.progressLabel)}),c&&u&&(0,O.jsx)(N,{earned:s,full:!0,kind:`reward`,label:`${r.name} reward ${s?`earned`:`pending`}`,children:u}),c&&r.details&&i&&(0,O.jsx)(K,{def:r,onOpenManual:a})]},r.id)}),n&&(0,O.jsxs)(N,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},We=({onChange:e})=>{let t=m(),n=(0,D.useRef)(e);return n.current=e,(0,D.useLayoutEffect)(()=>{n.current(t)},[t]),null},q=({game:e,onOpenManual:n,onOpenLeak:r,darkWeb:a=!1,tabletSinglePage:m=!1})=>{let{state:g,actions:y}=e,[w,E]=(0,D.useState)({}),j=(0,D.useRef)({}),[M,P]=(0,D.useState)({}),[F,Ne]=(0,D.useState)(null),L=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!F)return;let e=o[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Fe=e=>{let t=o[e.id];E(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,H]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:i})=>{n&&i&&!M[e]&&(y?.recordTitleDescriptionOpened?.(),a&&t&&r?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>o[e])),[e]:!0})},K=(e,t=!1)=>{M[e]||(y?.recordTitleDescriptionOpened?.(),a&&t&&r?.(e)),U(P,e)},q=c(),J=!!n&&v(g,b[`achievements section`]),Ge=new Set(ne(g)),Y=i.map(e=>({...e,members:u.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===a).filter(e=>!e.reveal||v(g,e.reveal)||e.members.some(e=>C(g,e))),X=a?Y.reduce((e,t)=>e+t.members.length,0):0,Ke=a?Y.reduce((e,t)=>e+t.members.filter(e=>p(g,e.id)).length,0):0,Z=Ve(g,Y.flatMap(e=>e.members)),qe=ee(g),Je=Y.reduce((e,t)=>e+h(g,t.id).bonus,0),Q=Y.reduce((e,t)=>e+h(g,t.id).total,0),Ye=(0,O.jsxs)(se,{ref:L,children:[a?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(t,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{y?.recordEasterEgg?.(`darkWebAddressTapped`),H(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${Ke} of ${X}`,children:[Ke,`/`,X,` leaks`]})]}),(0,O.jsx)(R,{$percent:X>0?Math.round(Ke/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(t,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((x(g)-1)*100),`%`]})]})}),(0,O.jsx)(R,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(z,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(R,{$percent:Math.round(t/n*100)}),(0,O.jsx)(N,{kind:`requirement`,label:`${e.name} up next details`,children:f(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:Y.map(e=>{let t=e.members.filter(e=>p(g,e.id)).length,r=Ge.has(e.id),i=h(g,e.id),o=ze(e.members),s=o.length===1&&o[0].levels?o[0]:null;j.current[e.id]??=t>0&&!r;let c=a||(w[e.id]??j.current[e.id]),l=r&&!c?null:[...e.members].reverse().find(e=>p(g,e.id)),u=`${t}/${e.members.length}${r&&i.bonus>0?` · +${i.bonus} star${i.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${e.name} achievement group`,children:[!a&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":c,"aria-label":`${e.name}${l?` · ${l.name}`:``} · ${u} group`,onClick:()=>E(t=>({...t,[e.id]:!c})),type:`button`,children:[(0,O.jsx)(ve,{children:e.name}),(0,O.jsxs)(he,{children:[l&&(0,O.jsx)(ge,{"aria-label":`${e.name} latest ${l.name}`,children:l.name}),l&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(z,{$color:r?q.color.good:q.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:u}),(0,O.jsx)(ye,{$open:c,"aria-hidden":`true`,children:`›`})]})]})}),!c&&t>0&&(0,O.jsx)(R,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),c&&o.map(t=>{if(t.levels){let r=t.levels.filter(e=>p(g,e.id)).length,i=t.levels.length,a=r===i,o=t.levels.find(e=>!p(g,e.id)),c=C(g,o),l=[...t.levels].reverse().find(e=>p(g,e.id))??t.levels[0],u=s?o?`Next: ${o.name}`:`All ${i} levels`:l.name,m=!s&&o&&o!==l?`Next: ${o.name}`:!s&&o?`Next`:``,h=o&&c?I(f(o),B(g,o,!1)):``,v=o&&(h||m!==`Next`)?[m,h].filter(Boolean).join(m===`Next`?`: `:` · `):null,y=S(t.levels[0])&&t.levels.every(e=>S(e)===S(t.levels[0]))?t.levels[0]:null,b=y&&(t.levels.every(e=>_(e)===_(y))?_(y):S(y)),x=a?y?[`Each level: ${S(y)}`]:Me(t.levels.filter((e,n)=>!je(g,t.levels,n)).map(S).filter(Boolean)):[];return(0,O.jsx)(d,{id:t.key,onOpenChange:G(t.key),open:!!M[t.key],title:s?e.name:t.name,children:e=>{let o=!e.wide&&e.open;return(0,O.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${r} of ${i}`,children:[(0,O.jsx)(A,{$earned:a,"aria-hidden":`true`,children:a?`✓`:s?r:`○`}),(0,O.jsxs)(xe,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${u}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:u})})}),(0,O.jsxs)(Pe,{children:[!o&&(0,O.jsx)(V,{compact:!0,entry:t,state:g}),!s&&!a&&(0,O.jsxs)(z,{$color:q.color.textMuted,children:[r,`/`,i]})]})]}),o&&(0,O.jsx)(V,{entry:t,state:g}),!o&&v&&(0,O.jsx)(N,{kind:`requirement`,label:`${t.name} next requirement`,children:v}),!o&&x.length>0&&(0,O.jsx)(N,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:x.join(`, `)}),o&&t.levels.map((e,r)=>{let i=p(g,e.id),a=C(g,e),o=!!M[e.id],s=a?i?`earned`:`open`:`hidden`,c=i?null:B(g,e,!1),l=!y&&(o||!je(g,t.levels,r));return(0,O.jsxs)(Te,{"aria-label":`${t.name} level ${r+1} ${a?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(Se,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:s}),a?(0,O.jsxs)(k,{"data-achievement-target":e.id,"aria-expanded":o,"aria-label":`${e.name} details`,onClick:()=>K(e.id),type:`button`,children:[r+1,`. `,e.name]}):`${r+1}. ${e.name}`,a&&e.details&&J&&(0,O.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>n(e.id),type:`button`,children:`ⓘ`}),a&&!o&&(!i||!S(e))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(f(e),c,e.progressLabel)]}),a&&!o&&i&&l&&S(e)&&(0,O.jsxs)(ke,{children:[(0,O.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),S(e)]})]})}),a&&o&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(T(e),c,e.progressLabel)}),_(e)&&(0,O.jsx)(N,{earned:i,full:!0,kind:`reward`,label:`${e.name} reward ${i?`earned`:`pending`}`,children:_(e)})]})]},e.id)}),o&&y&&(0,O.jsxs)(N,{earned:r>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,b]})]}),e.wide&&e.render((0,O.jsx)(Ue,{entry:t,manualOpen:J,onOpenManual:n,sharedBonus:y,sharedText:b,state:g}))]})}},t.key)}let{def:r}=t,i=p(g,r.id),o=r.secret&&!i,c=!o&&!C(g,r),l=(t=null)=>{let s=!t?.wide&&!!t?.open,l=o||c||i?null:B(g,r,!1),u=o?`???`:r.name,d=o||c?null:s?_(r):S(r),p=o||c||i&&!s&&d?``:I(s?T(r):f(r),l,r.progressLabel),m=d&&(i||s);return(0,O.jsxs)(be,{$selected:!!(t?.wide&&t.open),"aria-label":`${u} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):c?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:o?`?`:`○`}),(0,O.jsxs)(xe,{$earned:i,style:{flex:1,minWidth:0},children:[o||c?(0,O.jsx)(`strong`,{children:u}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":r.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${r.name} details`,onClick:t.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:u})}),r.details&&J&&(0,O.jsx)(De,{"aria-label":`${r.name} in the Manual`,onClick:()=>n(r.id),type:`button`,children:`ⓘ`})]}),p&&(0,O.jsx)(N,{full:s,kind:`requirement`,label:`${r.name} requirement`,children:p}),m&&(0,O.jsx)(N,{earned:i,full:s||a,kind:`reward`,label:`${r.name} reward ${i?`earned`:`pending`}`,children:d})]}),t?.wide&&t.render((0,O.jsx)(He,{def:r,groupName:e.name,manualOpen:J,onOpenManual:n,state:g}))]})};return o||c?(0,O.jsx)(D.Fragment,{children:l()},r.id):(0,O.jsx)(d,{id:r.id,onOpenChange:G(r.id,i),open:!!M[r.id],title:r.name,children:l},r.id)})]},e.id)})})]});if(a)return(0,O.jsx)(s,{theme:l,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(o[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,O.jsxs)(te,{defaultId:Xe??null,enabled:m,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(We,{onChange:e=>{W.current=e,e&&Xe&&w[$]!==!1&&(Object.entries(M).some(([e,t])=>t&&!o[e])||(E(e=>$ in e?e:{...e,[$]:!0}),P(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{re as DARK_WEB_ADDRESS,q as default};