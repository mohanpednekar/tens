import{$t as e,An as t,B as n,Dn as r,En as i,H as a,I as o,Jn as s,L as c,Mn as l,Mr as u,Nn as d,Nr as f,On as p,Pr as m,R as h,U as g,V as _,bi as v,ca as y,jn as b,kn as x,la as S,li as C,mi as w,oa as T,sa as ee,ua as E,vi as te,yi as ne}from"./index-yDIT9J-q.js";var D=E(S(),1),O=w(),re=`tens2dkwebq7ylr3x.onion`,ie=T.div`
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
`,ae=T.button`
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
`,oe=T.span`
  color: ${_.text};
  font-size: 0.75rem;
`,se=T.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ce=T.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,le=T.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ue=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,de=T(o)`
  gap: 0.4rem;
`,fe=T(o)`
  gap: 0.35rem;
`,pe=T.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=T.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=T.span`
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
`,ge=T.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=T.button`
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
`,_e=T(k)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ve=T.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ye=T.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=T.div`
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
`,A=T.span`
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
`,xe=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=T.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=T.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=T(j)`
  margin-left: 0.5em;
`,M={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},N=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,O.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(j,{"aria-label":M[e].label,role:`img`,children:M[e].glyph}),a]}),P={earned:`✓`,open:`○`,hidden:`🔒`},F=T(j)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,O.jsx)(F,{$earned:e===`earned`,"aria-hidden":`true`,children:P[e]}),Te=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=T.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=T(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=T.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=T.span`
  color: ${e=>e.theme.color.good};
`,Ae=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&f(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,L=T.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=T.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=T.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=T.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=T(k)`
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
`,Re=T.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=T.span`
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
`,z=T.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=x(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=v[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!f(e,t.id)&&m(e,t)).map(t=>({def:t,progress:x(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!f(t,e.id)),i=e.levels.filter(e=>f(t,e.id)).length;return(0,O.jsx)(L,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:f(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=T.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,G=T.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(C,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:n,groupName:i,manualOpen:a,onOpenManual:o})=>{let s=f(n,e.id),c=s?null:B(n,e,!1),l=t(e);return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:s,children:[s?`✓ Earned`:`○ Not yet earned`,` · `,i]}),(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(r(e),c,e.progressLabel)}),l&&(0,O.jsx)(N,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:l}),e.details&&a&&(0,O.jsx)(K,{def:e,onOpenManual:o})]})},Ue=({entry:e,state:n,sharedBonus:i,sharedText:a,manualOpen:o,onOpenManual:s})=>{let c=e.levels.filter(e=>f(n,e.id)).length;return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,O.jsx)(V,{entry:e,state:n}),e.levels.map((a,c)=>{let l=f(n,a.id),u=m(n,a),d=l?null:B(n,a,!1),p=!i&&t(a);return(0,O.jsxs)(W,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(G,{children:[(0,O.jsx)(we,{state:u?l?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[c+1,`. `,a.name]})]}),u&&(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${a.name} requirement`,children:I(r(a),d,a.progressLabel)}),u&&p&&(0,O.jsx)(N,{earned:l,full:!0,kind:`reward`,label:`${a.name} reward ${l?`earned`:`pending`}`,children:p}),u&&a.details&&o&&(0,O.jsx)(K,{def:a,onOpenManual:s})]},a.id)}),i&&(0,O.jsxs)(N,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,a]})]})},We=({onChange:e})=>{let t=n(),r=(0,D.useRef)(e);return r.current=e,(0,D.useLayoutEffect)(()=>{r.current(t)},[t]),null},q=({game:n,onOpenManual:o,onOpenLeak:_,darkWeb:x=!1,tabletSinglePage:S=!1})=>{let{state:C,actions:w}=n,[T,E]=(0,D.useState)({}),j=(0,D.useRef)({}),[M,P]=(0,D.useState)({}),[F,Ne]=(0,D.useState)(null),L=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!F)return;let e=v[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Fe=e=>{let t=v[e.id];E(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,H]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!M[e]&&(w?.recordTitleDescriptionOpened?.(),x&&t&&_?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>v[e])),[e]:!0})},K=(e,t=!1)=>{M[e]||(w?.recordTitleDescriptionOpened?.(),x&&t&&_?.(e)),U(P,e)},q=y(),J=!!o&&u(C,e[`achievements section`]),Ge=new Set(s(C)),Y=ne.map(e=>({...e,members:te.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===x).filter(e=>!e.reveal||u(C,e.reveal)||e.members.some(e=>m(C,e))),X=x?Y.reduce((e,t)=>e+t.members.length,0):0,Ke=x?Y.reduce((e,t)=>e+t.members.filter(e=>f(C,e.id)).length,0):0,Z=Ve(C,Y.flatMap(e=>e.members)),qe=d(C),Je=Y.reduce((e,t)=>e+i(C,t.id).bonus,0),Q=Y.reduce((e,t)=>e+i(C,t.id).total,0),Ye=(0,O.jsxs)(se,{ref:L,children:[x?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(g,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{w?.recordEasterEgg?.(`darkWebAddressTapped`),H(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${Ke} of ${X}`,children:[Ke,`/`,X,` leaks`]})]}),(0,O.jsx)(R,{$percent:X>0?Math.round(Ke/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(g,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((p(C)-1)*100),`%`]})]})}),(0,O.jsx)(R,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(z,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(R,{$percent:Math.round(t/n*100)}),(0,O.jsx)(N,{kind:`requirement`,label:`${e.name} up next details`,children:b(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:Y.map(e=>{let n=e.members.filter(e=>f(C,e.id)).length,a=Ge.has(e.id),s=i(C,e.id),u=ze(e.members),d=u.length===1&&u[0].levels?u[0]:null;j.current[e.id]??=n>0&&!a;let p=x||(T[e.id]??j.current[e.id]),h=a&&!p?null:[...e.members].reverse().find(e=>f(C,e.id)),g=`${n}/${e.members.length}${a&&s.bonus>0?` · +${s.bonus} star${s.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${e.name} achievement group`,children:[!x&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":p,"aria-label":`${e.name}${h?` · ${h.name}`:``} · ${g} group`,onClick:()=>E(t=>({...t,[e.id]:!p})),type:`button`,children:[(0,O.jsx)(ve,{children:e.name}),(0,O.jsxs)(he,{children:[h&&(0,O.jsx)(ge,{"aria-label":`${e.name} latest ${h.name}`,children:h.name}),h&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(z,{$color:a?q.color.good:q.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:g}),(0,O.jsx)(ye,{$open:p,"aria-hidden":`true`,children:`›`})]})]})}),!p&&n>0&&(0,O.jsx)(R,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),p&&u.map(n=>{if(n.levels){let i=n.levels.filter(e=>f(C,e.id)).length,a=n.levels.length,s=i===a,u=n.levels.find(e=>!f(C,e.id)),p=m(C,u),h=[...n.levels].reverse().find(e=>f(C,e.id))??n.levels[0],g=d?u?`Next: ${u.name}`:`All ${a} levels`:h.name,_=!d&&u&&u!==h?`Next: ${u.name}`:!d&&u?`Next`:``,v=u&&p?I(b(u),B(C,u,!1)):``,y=u&&(v||_!==`Next`)?[_,v].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=l(n.levels[0])&&n.levels.every(e=>l(e)===l(n.levels[0]))?n.levels[0]:null,S=x&&(n.levels.every(e=>t(e)===t(x))?t(x):l(x)),w=s?x?[`Each level: ${l(x)}`]:Me(n.levels.filter((e,t)=>!je(C,n.levels,t)).map(l).filter(Boolean)):[];return(0,O.jsx)(c,{id:n.key,onOpenChange:G(n.key),open:!!M[n.key],title:d?e.name:n.name,children:e=>{let c=!e.wide&&e.open;return(0,O.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${n.name} achievement level ${i} of ${a}`,children:[(0,O.jsx)(A,{$earned:s,"aria-hidden":`true`,children:s?`✓`:d?i:`○`}),(0,O.jsxs)(xe,{$earned:i>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${g}, ${n.name} details`,"data-achievement-series":n.key,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:g})})}),(0,O.jsxs)(Pe,{children:[!c&&(0,O.jsx)(V,{compact:!0,entry:n,state:C}),!d&&!s&&(0,O.jsxs)(z,{$color:q.color.textMuted,children:[i,`/`,a]})]})]}),c&&(0,O.jsx)(V,{entry:n,state:C}),!c&&y&&(0,O.jsx)(N,{kind:`requirement`,label:`${n.name} next requirement`,children:y}),!c&&w.length>0&&(0,O.jsx)(N,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:w.join(`, `)}),c&&n.levels.map((e,i)=>{let a=f(C,e.id),s=m(C,e),c=!!M[e.id],u=s?a?`earned`:`open`:`hidden`,d=a?null:B(C,e,!1),p=!x&&(c||!je(C,n.levels,i));return(0,O.jsxs)(Te,{"aria-label":`${n.name} level ${i+1} ${s?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(Se,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:u}),s?(0,O.jsxs)(k,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>K(e.id),type:`button`,children:[i+1,`. `,e.name]}):`${i+1}. ${e.name}`,s&&e.details&&J&&(0,O.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>o(e.id),type:`button`,children:`ⓘ`}),s&&!c&&(!a||!l(e))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(b(e),d,e.progressLabel)]}),s&&!c&&a&&p&&l(e)&&(0,O.jsxs)(ke,{children:[(0,O.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),l(e)]})]})}),s&&c&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(r(e),d,e.progressLabel)}),t(e)&&(0,O.jsx)(N,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:t(e)})]})]},e.id)}),c&&x&&(0,O.jsxs)(N,{earned:i>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,O.jsx)(Ue,{entry:n,manualOpen:J,onOpenManual:o,sharedBonus:x,sharedText:S,state:C}))]})}},n.key)}let{def:i}=n,a=f(C,i.id),s=i.secret&&!a,u=!s&&!m(C,i),p=(n=null)=>{let c=!n?.wide&&!!n?.open,d=s||u||a?null:B(C,i,!1),f=s?`???`:i.name,p=s||u?null:c?t(i):l(i),m=s||u||a&&!c&&p?``:I(c?r(i):b(i),d,i.progressLabel),h=p&&(a||c);return(0,O.jsxs)(be,{$selected:!!(n?.wide&&n.open),"aria-label":`${f} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):u?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:s?`?`:`○`}),(0,O.jsxs)(xe,{$earned:a,style:{flex:1,minWidth:0},children:[s||u?(0,O.jsx)(`strong`,{children:f}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":i.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${i.name} details`,onClick:n.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:f})}),i.details&&J&&(0,O.jsx)(De,{"aria-label":`${i.name} in the Manual`,onClick:()=>o(i.id),type:`button`,children:`ⓘ`})]}),m&&(0,O.jsx)(N,{full:c,kind:`requirement`,label:`${i.name} requirement`,children:m}),h&&(0,O.jsx)(N,{earned:a,full:c||x,kind:`reward`,label:`${i.name} reward ${a?`earned`:`pending`}`,children:p})]}),n?.wide&&n.render((0,O.jsx)(He,{def:i,groupName:e.name,manualOpen:J,onOpenManual:o,state:C}))]})};return s||u?(0,O.jsx)(D.Fragment,{children:p()},i.id):(0,O.jsx)(c,{id:i.id,onOpenChange:G(i.id,a),open:!!M[i.id],title:i.name,children:p},i.id)})]},e.id)})})]});if(x)return(0,O.jsx)(ee,{theme:a,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(v[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,O.jsxs)(h,{defaultId:Xe??null,enabled:S,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(We,{onChange:e=>{W.current=e,e&&Xe&&T[$]!==!1&&(Object.entries(M).some(([e,t])=>t&&!v[e])||(E(e=>$ in e?e:{...e,[$]:!0}),P(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{re as DARK_WEB_ADDRESS,q as default};