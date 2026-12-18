import{Ar as e,B as t,Cn as n,Dn as r,En as i,G as a,H as o,Jt as s,On as c,Or as l,R as u,Sn as d,Tn as f,U as p,W as m,Wn as h,aa as g,ai as _,gi as v,hi as y,ia as b,kn as x,kr as S,mi as C,na as w,oa as T,ra as ee,ui as E,wn as te,z as ne}from"./index-Bt8zHFuY.js";var D=T(g(),1),O=E(),re=`tens2dkwebq7ylr3x.onion`,ie=w.div`
  background: linear-gradient(145deg, #1c122b, ${p.surface});
  border: 2px dotted ${p.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${p.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ae=w.button`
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
  &:focus-visible { outline: 2px solid ${p.accent}; }
  color: ${p.textFaint};
  font-size: 0.75rem;
`,oe=w.span`
  color: ${p.text};
  font-size: 0.75rem;
`,se=w.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ce=w.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,le=w.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ue=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,de=w(u)`
  gap: 0.4rem;
`,fe=w(u)`
  gap: 0.35rem;
`,pe=w.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=w.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=w.span`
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
`,ge=w.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=w.button`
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
`,_e=w(k)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ve=w.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ye=w.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=w.div`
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
`,A=w.span`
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
`,xe=w.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=w.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=w(j)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,N=w.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Se=w(N)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,O.jsxs)(o?M:j,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(N,{"aria-hidden":o||void 0,"aria-label":o?void 0:P[e].label,role:o?void 0:`img`,children:P[e].glyph}),a]})},I={earned:`✓`,open:`○`,hidden:`🔒`},Ce=w(N)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,O.jsx)(Ce,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),Te=w.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=w.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=w(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=w.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=w.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,Ae=w.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&S(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),L=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},R=e=>e>5?10:14,Ne=w.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${R(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=w.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=w.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=w.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=w(k)`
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
`,Re=w.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,z=w.span`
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
`,B=w.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,V=(e,t,n)=>{let r=f(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=v[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(t,n)=>n.filter(n=>!n.secret&&!S(t,n.id)&&e(t,n)).map(e=>({def:e,progress:f(t,e.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),H=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!S(t,e.id)),i=e.levels.filter(e=>S(t,e.id)).length;return(0,O.jsx)(Ne,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:S(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},U=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,W=w.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,G=w.div`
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
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(_,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ue=({def:e,state:t,groupName:r,manualOpen:a,onOpenManual:o})=>{let s=S(t,e.id),c=s?null:V(t,e,!1),l=i(e);return(0,O.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(W,{$earned:s,children:[s?`✓ Earned`:`○ Not yet earned`,` · `,r]}),(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(n(e),c,e.progressLabel)}),l&&(0,O.jsx)(F,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:l}),e.details&&a&&(0,O.jsx)(K,{def:e,onOpenManual:o})]})},We=({entry:t,state:r,sharedBonus:a,sharedText:o,manualOpen:s,onOpenManual:c})=>{let l=t.levels.filter(e=>S(r,e.id)).length;return(0,O.jsxs)(U,{"aria-label":`${t.name} details`,children:[(0,O.jsxs)(W,{$earned:l===t.levels.length,children:[l,`/`,t.levels.length,` levels`]}),(0,O.jsx)(H,{entry:t,state:r}),t.levels.map((o,l)=>{let u=S(r,o.id),d=e(r,o),f=u?null:V(r,o,!1),p=!a&&i(o);return(0,O.jsxs)(G,{"aria-label":`${t.name} level ${l+1} ${d?u?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(He,{children:[(0,O.jsx)(we,{state:d?u?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[l+1,`. `,o.name]})]}),d&&(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${o.name} requirement`,children:L(n(o),f,o.progressLabel)}),d&&p&&(0,O.jsx)(F,{earned:u,full:!0,kind:`reward`,label:`${o.name} reward ${u?`earned`:`pending`}`,children:p}),d&&o.details&&s&&(0,O.jsx)(K,{def:o,onOpenManual:c})]},o.id)}),a&&(0,O.jsxs)(F,{earned:l>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,children:[`Each level: `,o]})]})},Ge=({onChange:e})=>{let t=o(),n=(0,D.useRef)(e);return n.current=e,(0,D.useLayoutEffect)(()=>{n.current(t)},[t]),null},q=({game:o,onOpenManual:u,onOpenLeak:f,darkWeb:p=!1,tabletSinglePage:g=!1})=>{let{state:_,actions:w}=o,[T,E]=(0,D.useState)({}),M=(0,D.useRef)({}),[N,P]=(0,D.useState)({}),[I,Ce]=(0,D.useState)(null),R=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!I)return;let e=v[I.id],t=R.current?.querySelector(`[data-achievement-target="${I.id}"]`)??(e&&R.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[I]);let Ne=e=>{let t=v[e.id];E(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ce({id:e.id})},[Fe,Be]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!N[e]&&(w?.recordTitleDescriptionOpened?.(),p&&t&&f?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>v[e])),[e]:!0})},He=(e,t=!1)=>{N[e]||(w?.recordTitleDescriptionOpened?.(),p&&t&&f?.(e)),U(P,e)},K=b(),q=!!u&&l(_,s[`achievements section`]),Ke=new Set(h(_)),J=y.map(e=>({...e,members:C.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===p).filter(t=>!t.reveal||l(_,t.reveal)||t.members.some(t=>e(_,t))),Y=p?J.reduce((e,t)=>e+t.members.length,0):0,X=p?J.reduce((e,t)=>e+t.members.filter(e=>S(_,e.id)).length,0):0,Z=Ve(_,J.flatMap(e=>e.members)),qe=x(_),Je=J.reduce((e,t)=>e+d(_,t.id).bonus,0),Q=J.reduce((e,t)=>e+d(_,t.id).total,0),Ye=(0,O.jsxs)(se,{ref:R,children:[p?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(a,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{w?.recordEasterEgg?.(`darkWebAddressTapped`),Be(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Fe?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,O.jsx)(z,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(a,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((te(_)-1)*100),`%`]})]})}),(0,O.jsx)(z,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ne(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(B,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(z,{$percent:Math.round(t/n*100)}),(0,O.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:r(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:J.map(t=>{let a=t.members.filter(e=>S(_,e.id)).length,o=Ke.has(t.id),s=d(_,t.id),l=ze(t.members),f=l.length===1&&l[0].levels?l[0]:null;M.current[t.id]??=a>0&&!o;let m=p||(T[t.id]??M.current[t.id]),h=o&&!m?null:[...t.members].reverse().find(e=>S(_,e.id)),g=`${a}/${t.members.length}${o&&s.bonus>0?` · +${s.bonus} star${s.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${t.name} achievement group`,children:[!p&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":m,"aria-label":`${t.name}${h?` · ${h.name}`:``} · ${g} group`,onClick:()=>E(e=>({...e,[t.id]:!m})),type:`button`,children:[(0,O.jsx)(ve,{children:t.name}),(0,O.jsxs)(he,{children:[h&&(0,O.jsx)(ge,{"aria-label":`${t.name} latest ${h.name}`,children:h.name}),h&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(B,{$color:o?K.color.good:K.color.textMuted,"aria-label":`${t.name} ${a} of ${t.members.length} earned${o?`, group complete`:``}`,style:{fontSize:`inherit`},children:g}),(0,O.jsx)(ye,{$open:m,"aria-hidden":`true`,children:`›`})]})]})}),!m&&a>0&&(0,O.jsx)(z,{$percent:Math.round(a/t.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),m&&l.map(a=>{if(a.levels){let o=a.levels.filter(e=>S(_,e.id)).length,s=a.levels.length,l=o===s,d=a.levels.find(e=>!S(_,e.id)),p=e(_,d),m=[...a.levels].reverse().find(e=>S(_,e.id))??a.levels[0],h=f?d?`Next: ${d.name}`:`All ${s} levels`:m.name,g=!f&&d&&d!==m?`Next: ${d.name}`:!f&&d?`Next`:``,v=d&&p?L(r(d),V(_,d,!1)):``,y=d&&(v||g!==`Next`)?[g,v].filter(Boolean).join(g===`Next`?`: `:` · `):null,b=c(a.levels[0])&&a.levels.every(e=>c(e)===c(a.levels[0]))?a.levels[0]:null,x=b&&(a.levels.every(e=>i(e)===i(b))?i(b):c(b)),C=l?b?[`Each level: ${c(b)}`]:Me(a.levels.filter((e,t)=>!je(_,a.levels,t)).map(c).filter(Boolean)):[];return(0,O.jsx)(ne,{id:a.key,onOpenChange:G(a.key),open:!!N[a.key],title:f?t.name:a.name,children:t=>{let d=!t.wide&&t.open;return(0,O.jsxs)(be,{$selected:t.wide&&t.open,"aria-label":`${a.name} achievement level ${o} of ${s}`,children:[(0,O.jsx)(A,{$earned:l,"aria-hidden":`true`,children:l?`✓`:f?o:`○`}),(0,O.jsxs)(xe,{$earned:o>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${h}, ${a.name} details`,"data-achievement-series":a.key,onClick:t.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:h})})}),(0,O.jsxs)(Pe,{children:[!d&&(0,O.jsx)(H,{compact:!0,entry:a,state:_}),!f&&!l&&(0,O.jsxs)(B,{$color:K.color.textMuted,children:[o,`/`,s]})]})]}),d&&(0,O.jsx)(H,{entry:a,state:_}),!d&&y&&(0,O.jsx)(F,{kind:`requirement`,label:`${a.name} next requirement`,children:y}),!d&&C.length>0&&(0,O.jsx)(F,{earned:!0,kind:`reward`,label:`${a.name} reward`,children:C.join(`, `)}),d&&a.levels.map((t,o)=>{let s=S(_,t.id),l=e(_,t),d=!!N[t.id],f=l?s?`earned`:`open`:`hidden`,p=s?null:V(_,t,!1),m=!b&&(d||!je(_,a.levels,o));return(0,O.jsxs)(Te,{"aria-label":`${a.name} level ${o+1} ${l?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(j,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:f}),l?(0,O.jsxs)(k,{"data-achievement-target":t.id,"aria-expanded":d,"aria-label":`${t.name} details`,onClick:()=>He(t.id),type:`button`,children:[o+1,`. `,t.name]}):`${o+1}. ${t.name}`,l&&t.details&&q&&(0,O.jsx)(De,{"aria-label":`${t.name} in the Manual`,onClick:()=>u(t.id),type:`button`,children:`ⓘ`}),l&&!d&&(!s||!c(t))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Se,{"aria-label":`requirement`,role:`img`,children:`◎`}),L(r(t),p,t.progressLabel)]}),l&&!d&&s&&m&&c(t)&&(0,O.jsxs)(ke,{role:`group`,"aria-label":`${t.name} reward earned`,children:[(0,O.jsx)(Se,{"aria-hidden":`true`,children:`🎁`}),c(t)]})]})}),l&&d&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${t.name} requirement`,children:L(n(t),p,t.progressLabel)}),i(t)&&(0,O.jsx)(F,{earned:s,full:!0,kind:`reward`,label:`${t.name} reward ${s?`earned`:`pending`}`,children:i(t)})]})]},t.id)}),d&&b&&(0,O.jsxs)(F,{earned:o>0,full:!0,kind:`reward`,label:`${a.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,x]})]}),t.wide&&t.render((0,O.jsx)(We,{entry:a,manualOpen:q,onOpenManual:u,sharedBonus:b,sharedText:x,state:_}))]})}},a.key)}let{def:o}=a,s=S(_,o.id),l=o.secret&&!s,d=!l&&!e(_,o),m=(e=null)=>{let a=!e?.wide&&!!e?.open,f=l||d||s?null:V(_,o,!1),m=l?`???`:o.name,h=l||d?null:a?i(o):c(o),g=l||d||s&&!a&&h?``:L(a?n(o):r(o),f,o.progressLabel),v=h&&(s||a);return(0,O.jsxs)(be,{$selected:!!(e?.wide&&e.open),"aria-label":`${m} achievement ${s?`earned`:`not yet earned`}`,children:[s?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):d?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:l?`?`:`○`}),(0,O.jsxs)(xe,{$earned:s,style:{flex:1,minWidth:0},children:[l||d?(0,O.jsx)(`strong`,{children:m}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":o.id,"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${o.name} details`,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:m})}),o.details&&q&&(0,O.jsx)(De,{"aria-label":`${o.name} in the Manual`,onClick:()=>u(o.id),type:`button`,children:`ⓘ`})]}),g&&(0,O.jsx)(F,{full:a,kind:`requirement`,label:`${o.name} requirement`,children:g}),v&&(0,O.jsx)(F,{earned:s,full:a||p,kind:`reward`,label:`${o.name} reward ${s?`earned`:`pending`}`,children:h})]}),e?.wide&&e.render((0,O.jsx)(Ue,{def:o,groupName:t.name,manualOpen:q,onOpenManual:u,state:_}))]})};return l||d?(0,O.jsx)(D.Fragment,{children:m()},o.id):(0,O.jsx)(ne,{id:o.id,onOpenChange:G(o.id,s),open:!!N[o.id],title:o.name,children:m},o.id)})]},t.id)})})]});if(p)return(0,O.jsx)(ee,{theme:m,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(v[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,O.jsxs)(t,{defaultId:Xe??null,enabled:g,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(Ge,{onChange:e=>{W.current=e,e&&Xe&&T[$]!==!1&&(Object.entries(N).some(([e,t])=>t&&!v[e])||(E(e=>$ in e?e:{...e,[$]:!0}),P(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{re as DARK_WEB_ADDRESS,q as default};