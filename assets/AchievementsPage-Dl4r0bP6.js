import{$t as e,Ar as t,Dt as n,Jn as r,Jt as i,Qt as a,S as o,Tr as s,Xt as c,Yn as l,Yt as u,Zt as d,_ as f,_i as p,b as m,bi as h,br as g,en as _,g as ee,gi as v,h as y,jr as b,kr as x,mn as S,qn as C,qt as w,vi as te,x as ne,xi as T,y as E}from"./index-DJpAa2lV.js";var D=T(h(),1),O=s(),re=`tens2dkwebq7ylr3x.onion`,ie=v.div`
  background: linear-gradient(145deg, #1c122b, ${m.surface});
  border: 2px dotted ${m.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${m.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ae=v.button`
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
  &:focus-visible { outline: 2px solid ${m.accent}; }
  color: ${m.textFaint};
  font-size: 0.75rem;
`,oe=v.span`
  color: ${m.text};
  font-size: 0.75rem;
`,se=v.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ce=v.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,le=v.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ue=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,de=v(y)`
  gap: 0.4rem;
`,fe=v(y)`
  gap: 0.35rem;
`,pe=v.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=v.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=v.span`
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
`,ge=v.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=v.button`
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
`,_e=v(k)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ve=v.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ye=v.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=v.div`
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
`,A=v.span`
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
`,xe=v.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=v.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=v.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=v(j)`
  margin-left: 0.5em;
`,M={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},N=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,O.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(j,{"aria-label":M[e].label,role:`img`,children:M[e].glyph}),a]}),P={earned:`✓`,open:`○`,hidden:`🔒`},F=v(j)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,O.jsx)(F,{$earned:e===`earned`,"aria-hidden":`true`,children:P[e]}),Te=v.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=v.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=v(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=v.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=v.span`
  color: ${e=>e.theme.color.good};
`,Ae=v.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(i=>i.rewardReplaces===t[n].rewardReplaces&&r(e,i.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,L=v.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=v.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=v.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=v.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=v(k)`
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
`,Re=v.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=v.span`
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
`,z=v.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=c(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=b[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!r(e,t.id)&&l(e,t)).map(t=>({def:t,progress:c(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),V=({entry:e,state:t,compact:n})=>{let i=e.levels.find(e=>!r(t,e.id)),a=e.levels.filter(e=>r(t,e.id)).length;return(0,O.jsx)(L,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${a} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:r(t,e.id)?`earned`:e===i?`next`:`later`},e.id))})},H=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=v.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,G=v.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(g,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:a,onOpenManual:o})=>{let s=r(t,e.id),c=s?null:B(t,e,!1),l=d(e);return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:s,children:[s?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(i(e),c,e.progressLabel)}),l&&(0,O.jsx)(N,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:l}),e.details&&a&&(0,O.jsx)(K,{def:e,onOpenManual:o})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:a,manualOpen:o,onOpenManual:s})=>{let c=e.levels.filter(e=>r(t,e.id)).length;return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,O.jsx)(V,{entry:e,state:t}),e.levels.map((a,c)=>{let u=r(t,a.id),f=l(t,a),p=u?null:B(t,a,!1),m=!n&&d(a);return(0,O.jsxs)(W,{"aria-label":`${e.name} level ${c+1} ${f?u?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(G,{children:[(0,O.jsx)(we,{state:f?u?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[c+1,`. `,a.name]})]}),f&&(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${a.name} requirement`,children:I(i(a),p,a.progressLabel)}),f&&m&&(0,O.jsx)(N,{earned:u,full:!0,kind:`reward`,label:`${a.name} reward ${u?`earned`:`pending`}`,children:m}),f&&a.details&&o&&(0,O.jsx)(K,{def:a,onOpenManual:s})]},a.id)}),n&&(0,O.jsxs)(N,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,a]})]})},We=({onChange:e})=>{let t=E(),n=(0,D.useRef)(e);return n.current=e,(0,D.useLayoutEffect)(()=>{n.current(t)},[t]),null},q=({game:s,onOpenManual:c,onOpenLeak:m,darkWeb:h=!1,tabletSinglePage:g=!1})=>{let{state:v,actions:y}=s,[T,E]=(0,D.useState)({}),j=(0,D.useRef)({}),[M,P]=(0,D.useState)({}),[F,Ne]=(0,D.useState)(null),L=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!F)return;let e=b[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Fe=e=>{let t=b[e.id];E(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,H]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!M[e]&&(y?.recordTitleDescriptionOpened?.(),h&&t&&m?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>b[e])),[e]:!0})},K=(e,t=!1)=>{M[e]||(y?.recordTitleDescriptionOpened?.(),h&&t&&m?.(e)),U(P,e)},q=te(),J=!!c&&C(v,n[`achievements section`]),Ge=new Set(S(v)),Y=t.map(e=>({...e,members:x.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===h).filter(e=>!e.reveal||C(v,e.reveal)||e.members.some(e=>l(v,e))),X=h?Y.reduce((e,t)=>e+t.members.length,0):0,Ke=h?Y.reduce((e,t)=>e+t.members.filter(e=>r(v,e.id)).length,0):0,Z=Ve(v,Y.flatMap(e=>e.members)),qe=_(v),Je=Y.reduce((e,t)=>e+w(v,t.id).bonus,0),Q=Y.reduce((e,t)=>e+w(v,t.id).total,0),Ye=(0,O.jsxs)(se,{ref:L,children:[h?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(o,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{y?.recordEasterEgg?.(`darkWebAddressTapped`),H(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${Ke} of ${X}`,children:[Ke,`/`,X,` leaks`]})]}),(0,O.jsx)(R,{$percent:X>0?Math.round(Ke/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(o,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((u(v)-1)*100),`%`]})]})}),(0,O.jsx)(R,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(z,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(R,{$percent:Math.round(t/n*100)}),(0,O.jsx)(N,{kind:`requirement`,label:`${e.name} up next details`,children:a(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:Y.map(t=>{let n=t.members.filter(e=>r(v,e.id)).length,o=Ge.has(t.id),s=w(v,t.id),u=ze(t.members),f=u.length===1&&u[0].levels?u[0]:null;j.current[t.id]??=n>0&&!o;let p=h||(T[t.id]??j.current[t.id]),m=o&&!p?null:[...t.members].reverse().find(e=>r(v,e.id)),g=`${n}/${t.members.length}${o&&s.bonus>0?` · +${s.bonus} star${s.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${t.name} achievement group`,children:[!h&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":p,"aria-label":`${t.name}${m?` · ${m.name}`:``} · ${g} group`,onClick:()=>E(e=>({...e,[t.id]:!p})),type:`button`,children:[(0,O.jsx)(ve,{children:t.name}),(0,O.jsxs)(he,{children:[m&&(0,O.jsx)(ge,{"aria-label":`${t.name} latest ${m.name}`,children:m.name}),m&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(z,{$color:o?q.color.good:q.color.textMuted,"aria-label":`${t.name} ${n} of ${t.members.length} earned${o?`, group complete`:``}`,style:{fontSize:`inherit`},children:g}),(0,O.jsx)(ye,{$open:p,"aria-hidden":`true`,children:`›`})]})]})}),!p&&n>0&&(0,O.jsx)(R,{$percent:Math.round(n/t.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),p&&u.map(n=>{if(n.levels){let o=n.levels.filter(e=>r(v,e.id)).length,s=n.levels.length,u=o===s,p=n.levels.find(e=>!r(v,e.id)),m=l(v,p),h=[...n.levels].reverse().find(e=>r(v,e.id))??n.levels[0],g=f?p?`Next: ${p.name}`:`All ${s} levels`:h.name,_=!f&&p&&p!==h?`Next: ${p.name}`:!f&&p?`Next`:``,y=p&&m?I(a(p),B(v,p,!1)):``,b=p&&(y||_!==`Next`)?[_,y].filter(Boolean).join(_===`Next`?`: `:` · `):null,x=e(n.levels[0])&&n.levels.every(t=>e(t)===e(n.levels[0]))?n.levels[0]:null,S=x&&(n.levels.every(e=>d(e)===d(x))?d(x):e(x)),C=u?x?[`Each level: ${e(x)}`]:Me(n.levels.filter((e,t)=>!je(v,n.levels,t)).map(e).filter(Boolean)):[];return(0,O.jsx)(ee,{id:n.key,onOpenChange:G(n.key),open:!!M[n.key],title:f?t.name:n.name,children:t=>{let p=!t.wide&&t.open;return(0,O.jsxs)(be,{$selected:t.wide&&t.open,"aria-label":`${n.name} achievement level ${o} of ${s}`,children:[(0,O.jsx)(A,{$earned:u,"aria-hidden":`true`,children:u?`✓`:f?o:`○`}),(0,O.jsxs)(xe,{$earned:o>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${g}, ${n.name} details`,"data-achievement-series":n.key,onClick:t.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:g})})}),(0,O.jsxs)(Pe,{children:[!p&&(0,O.jsx)(V,{compact:!0,entry:n,state:v}),!f&&!u&&(0,O.jsxs)(z,{$color:q.color.textMuted,children:[o,`/`,s]})]})]}),p&&(0,O.jsx)(V,{entry:n,state:v}),!p&&b&&(0,O.jsx)(N,{kind:`requirement`,label:`${n.name} next requirement`,children:b}),!p&&C.length>0&&(0,O.jsx)(N,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:C.join(`, `)}),p&&n.levels.map((t,o)=>{let s=r(v,t.id),u=l(v,t),f=!!M[t.id],p=u?s?`earned`:`open`:`hidden`,m=s?null:B(v,t,!1),h=!x&&(f||!je(v,n.levels,o));return(0,O.jsxs)(Te,{"aria-label":`${n.name} level ${o+1} ${u?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(Se,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:p}),u?(0,O.jsxs)(k,{"data-achievement-target":t.id,"aria-expanded":f,"aria-label":`${t.name} details`,onClick:()=>K(t.id),type:`button`,children:[o+1,`. `,t.name]}):`${o+1}. ${t.name}`,u&&t.details&&J&&(0,O.jsx)(De,{"aria-label":`${t.name} in the Manual`,onClick:()=>c(t.id),type:`button`,children:`ⓘ`}),u&&!f&&(!s||!e(t))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(a(t),m,t.progressLabel)]}),u&&!f&&s&&h&&e(t)&&(0,O.jsxs)(ke,{children:[(0,O.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),e(t)]})]})}),u&&f&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${t.name} requirement`,children:I(i(t),m,t.progressLabel)}),d(t)&&(0,O.jsx)(N,{earned:s,full:!0,kind:`reward`,label:`${t.name} reward ${s?`earned`:`pending`}`,children:d(t)})]})]},t.id)}),p&&x&&(0,O.jsxs)(N,{earned:o>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),t.wide&&t.render((0,O.jsx)(Ue,{entry:n,manualOpen:J,onOpenManual:c,sharedBonus:x,sharedText:S,state:v}))]})}},n.key)}let{def:o}=n,s=r(v,o.id),u=o.secret&&!s,p=!u&&!l(v,o),m=(n=null)=>{let r=!n?.wide&&!!n?.open,l=u||p||s?null:B(v,o,!1),f=u?`???`:o.name,m=u||p?null:r?d(o):e(o),g=u||p||s&&!r&&m?``:I(r?i(o):a(o),l,o.progressLabel),_=m&&(s||r);return(0,O.jsxs)(be,{$selected:!!(n?.wide&&n.open),"aria-label":`${f} achievement ${s?`earned`:`not yet earned`}`,children:[s?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):p?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:u?`?`:`○`}),(0,O.jsxs)(xe,{$earned:s,style:{flex:1,minWidth:0},children:[u||p?(0,O.jsx)(`strong`,{children:f}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":o.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${o.name} details`,onClick:n.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:f})}),o.details&&J&&(0,O.jsx)(De,{"aria-label":`${o.name} in the Manual`,onClick:()=>c(o.id),type:`button`,children:`ⓘ`})]}),g&&(0,O.jsx)(N,{full:r,kind:`requirement`,label:`${o.name} requirement`,children:g}),_&&(0,O.jsx)(N,{earned:s,full:r||h,kind:`reward`,label:`${o.name} reward ${s?`earned`:`pending`}`,children:m})]}),n?.wide&&n.render((0,O.jsx)(He,{def:o,groupName:t.name,manualOpen:J,onOpenManual:c,state:v}))]})};return u||p?(0,O.jsx)(D.Fragment,{children:m()},o.id):(0,O.jsx)(ee,{id:o.id,onOpenChange:G(o.id,s),open:!!M[o.id],title:o.name,children:m},o.id)})]},t.id)})})]});if(h)return(0,O.jsx)(p,{theme:ne,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(b[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,O.jsxs)(f,{defaultId:Xe??null,enabled:g,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(We,{onChange:e=>{W.current=e,e&&Xe&&T[$]!==!1&&(Object.entries(M).some(([e,t])=>t&&!b[e])||(E(e=>$ in e?e:{...e,[$]:!0}),P(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{re as DARK_WEB_ADDRESS,q as default};