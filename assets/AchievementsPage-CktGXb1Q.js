import{Cr as e,Dr as t,Gn as n,Gt as r,Jt as i,Kn as a,Kt as o,Or as s,Qt as c,S as l,Tt as u,Xt as d,Yt as f,Zt as p,_ as m,b as h,fn as g,g as ee,gi as _,h as v,hi as y,kr as b,mi as x,qn as S,qt as te,vi as C,vr as w,x as ne,y as T,yi as E}from"./index-ZuFRzkA6.js";var D=E(C(),1),O=e(),re=`tens2dkwebq7ylr3x.onion`,ie=x.div`
  background: linear-gradient(145deg, #1c122b, ${h.surface});
  border: 2px dotted ${h.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${h.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ae=x.button`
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
  &:focus-visible { outline: 2px solid ${h.accent}; }
  color: ${h.textFaint};
  font-size: 0.75rem;
`,oe=x.span`
  color: ${h.text};
  font-size: 0.75rem;
`,se=x.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ce=x.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,le=x.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ue=x.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,de=x(v)`
  gap: 0.4rem;
`,fe=x(v)`
  gap: 0.35rem;
`,pe=x.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=x.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=x.span`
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
`,ge=x.span`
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
  min-height: 1.5rem;
  min-width: 1.5rem;
  padding: 0;
  text-align: left;
  text-transform: inherit;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,_e=x(k)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ve=x.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ye=x.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=x.div`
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
`,xe=x.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=x.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=x.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=x(j)`
  margin-left: 0.5em;
`,M={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},N=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,O.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(j,{"aria-label":M[e].label,role:`img`,children:M[e].glyph}),a]}),P={earned:`✓`,open:`○`,hidden:`🔒`},F=x(j)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,O.jsx)(F,{$earned:e===`earned`,"aria-hidden":`true`,children:P[e]}),Te=x.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=x.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=x(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=x.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=x.span`
  color: ${e=>e.theme.color.good};
`,Ae=x.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&a(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,L=x.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=x.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=x.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=x.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=x(k)`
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
`,Re=x.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=x.span`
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
`,z=x.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=i(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=b[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!a(e,t.id)&&S(e,t)).map(t=>({def:t,progress:i(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!a(t,e.id)),i=e.levels.filter(e=>a(t,e.id)).length;return(0,O.jsx)(L,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:a(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=x.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=x.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=x.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,G=x.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(w,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let s=a(t,e.id),c=s?null:B(t,e,!1),l=f(e);return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:s,children:[s?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(o(e),c,e.progressLabel)}),l&&(0,O.jsx)(N,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:l}),e.details&&r&&(0,O.jsx)(K,{def:e,onOpenManual:i})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:s})=>{let c=e.levels.filter(e=>a(t,e.id)).length;return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,O.jsx)(V,{entry:e,state:t}),e.levels.map((r,c)=>{let l=a(t,r.id),u=S(t,r),d=l?null:B(t,r,!1),p=!n&&f(r);return(0,O.jsxs)(W,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(G,{children:[(0,O.jsx)(we,{state:u?l?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[c+1,`. `,r.name]})]}),u&&(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:I(o(r),d,r.progressLabel)}),u&&p&&(0,O.jsx)(N,{earned:l,full:!0,kind:`reward`,label:`${r.name} reward ${l?`earned`:`pending`}`,children:p}),u&&r.details&&i&&(0,O.jsx)(K,{def:r,onOpenManual:s})]},r.id)}),n&&(0,O.jsxs)(N,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},We=({onChange:e})=>{let t=T(),n=(0,D.useRef)(e);return n.current=e,(0,D.useLayoutEffect)(()=>{n.current(t)},[t]),null},q=({game:e,onOpenManual:i,onOpenLeak:h,darkWeb:v=!1,tabletSinglePage:x=!1})=>{let{state:C,actions:w}=e,[T,E]=(0,D.useState)({}),j=(0,D.useRef)({}),[M,P]=(0,D.useState)({}),[F,Ne]=(0,D.useState)(null),L=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!F)return;let e=b[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Fe=e=>{let t=b[e.id];E(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,H]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!M[e]&&(w?.recordTitleDescriptionOpened?.(),v&&t&&h?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>b[e])),[e]:!0})},K=(e,t=!1)=>{M[e]||(w?.recordTitleDescriptionOpened?.(),v&&t&&h?.(e)),U(P,e)},q=_(),J=!!i&&n(C,u[`achievements section`]),Ge=new Set(g(C)),Y=s.map(e=>({...e,members:t.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===v).filter(e=>!e.reveal||n(C,e.reveal)||e.members.some(e=>S(C,e))),X=v?Y.reduce((e,t)=>e+t.members.length,0):0,Ke=v?Y.reduce((e,t)=>e+t.members.filter(e=>a(C,e.id)).length,0):0,Z=Ve(C,Y.flatMap(e=>e.members)),qe=c(C),Je=Y.reduce((e,t)=>e+r(C,t.id).bonus,0),Q=Y.reduce((e,t)=>e+r(C,t.id).total,0),Ye=(0,O.jsxs)(se,{ref:L,children:[v?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(l,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{w?.recordEasterEgg?.(`darkWebAddressTapped`),H(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${Ke} of ${X}`,children:[Ke,`/`,X,` leaks`]})]}),(0,O.jsx)(R,{$percent:X>0?Math.round(Ke/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(l,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((te(C)-1)*100),`%`]})]})}),(0,O.jsx)(R,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(z,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(R,{$percent:Math.round(t/n*100)}),(0,O.jsx)(N,{kind:`requirement`,label:`${e.name} up next details`,children:d(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:Y.map(e=>{let t=e.members.filter(e=>a(C,e.id)).length,n=Ge.has(e.id),s=r(C,e.id),c=ze(e.members),l=c.length===1&&c[0].levels?c[0]:null;j.current[e.id]??=t>0&&!n;let u=v||(T[e.id]??j.current[e.id]),m=n&&!u?null:[...e.members].reverse().find(e=>a(C,e.id)),h=`${t}/${e.members.length}${n&&s.bonus>0?` · +${s.bonus} star${s.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${e.name} achievement group`,children:[!v&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":u,"aria-label":`${e.name}${m?` · ${m.name}`:``} · ${h} group`,onClick:()=>E(t=>({...t,[e.id]:!u})),type:`button`,children:[(0,O.jsx)(ve,{children:e.name}),(0,O.jsxs)(he,{children:[m&&(0,O.jsx)(ge,{"aria-label":`${e.name} latest ${m.name}`,children:m.name}),m&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(z,{$color:n?q.color.good:q.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${n?`, group complete`:``}`,style:{fontSize:`inherit`},children:h}),(0,O.jsx)(ye,{$open:u,"aria-hidden":`true`,children:`›`})]})]})}),!u&&t>0&&(0,O.jsx)(R,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),u&&c.map(t=>{if(t.levels){let n=t.levels.filter(e=>a(C,e.id)).length,r=t.levels.length,s=n===r,c=t.levels.find(e=>!a(C,e.id)),u=S(C,c),m=[...t.levels].reverse().find(e=>a(C,e.id))??t.levels[0],h=l?c?`Next: ${c.name}`:`All ${r} levels`:m.name,g=!l&&c&&c!==m?`Next: ${c.name}`:!l&&c?`Next`:``,_=c&&u?I(d(c),B(C,c,!1)):``,v=c&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,y=p(t.levels[0])&&t.levels.every(e=>p(e)===p(t.levels[0]))?t.levels[0]:null,b=y&&(t.levels.every(e=>f(e)===f(y))?f(y):p(y)),x=s?y?[`Each level: ${p(y)}`]:Me(t.levels.filter((e,n)=>!je(C,t.levels,n)).map(p).filter(Boolean)):[];return(0,O.jsx)(ee,{id:t.key,onOpenChange:G(t.key),open:!!M[t.key],title:l?e.name:t.name,children:e=>{let c=!e.wide&&e.open;return(0,O.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${n} of ${r}`,children:[(0,O.jsx)(A,{$earned:s,"aria-hidden":`true`,children:s?`✓`:l?n:`○`}),(0,O.jsxs)(xe,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${h}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:h})})}),(0,O.jsxs)(Pe,{children:[!c&&(0,O.jsx)(V,{compact:!0,entry:t,state:C}),!l&&!s&&(0,O.jsxs)(z,{$color:q.color.textMuted,children:[n,`/`,r]})]})]}),c&&(0,O.jsx)(V,{entry:t,state:C}),!c&&v&&(0,O.jsx)(N,{kind:`requirement`,label:`${t.name} next requirement`,children:v}),!c&&x.length>0&&(0,O.jsx)(N,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:x.join(`, `)}),c&&t.levels.map((e,n)=>{let r=a(C,e.id),s=S(C,e),c=!!M[e.id],l=s?r?`earned`:`open`:`hidden`,u=r?null:B(C,e,!1),m=!y&&(c||!je(C,t.levels,n));return(0,O.jsxs)(Te,{"aria-label":`${t.name} level ${n+1} ${s?r?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(Se,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:l}),s?(0,O.jsxs)(k,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>K(e.id),type:`button`,children:[n+1,`. `,e.name]}):`${n+1}. ${e.name}`,s&&e.details&&J&&(0,O.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>i(e.id),type:`button`,children:`ⓘ`}),s&&!c&&(!r||!p(e))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(d(e),u,e.progressLabel)]}),s&&!c&&r&&m&&p(e)&&(0,O.jsxs)(ke,{children:[(0,O.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),p(e)]})]})}),s&&c&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(o(e),u,e.progressLabel)}),f(e)&&(0,O.jsx)(N,{earned:r,full:!0,kind:`reward`,label:`${e.name} reward ${r?`earned`:`pending`}`,children:f(e)})]})]},e.id)}),c&&y&&(0,O.jsxs)(N,{earned:n>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,b]})]}),e.wide&&e.render((0,O.jsx)(Ue,{entry:t,manualOpen:J,onOpenManual:i,sharedBonus:y,sharedText:b,state:C}))]})}},t.key)}let{def:n}=t,r=a(C,n.id),s=n.secret&&!r,c=!s&&!S(C,n),u=(t=null)=>{let a=!t?.wide&&!!t?.open,l=s||c||r?null:B(C,n,!1),u=s?`???`:n.name,m=s||c?null:a?f(n):p(n),h=s||c||r&&!a&&m?``:I(a?o(n):d(n),l,n.progressLabel),g=m&&(r||a);return(0,O.jsxs)(be,{$selected:!!(t?.wide&&t.open),"aria-label":`${u} achievement ${r?`earned`:`not yet earned`}`,children:[r?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):c?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:s?`?`:`○`}),(0,O.jsxs)(xe,{$earned:r,style:{flex:1,minWidth:0},children:[s||c?(0,O.jsx)(`strong`,{children:u}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":n.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${n.name} details`,onClick:t.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:u})}),n.details&&J&&(0,O.jsx)(De,{"aria-label":`${n.name} in the Manual`,onClick:()=>i(n.id),type:`button`,children:`ⓘ`})]}),h&&(0,O.jsx)(N,{full:a,kind:`requirement`,label:`${n.name} requirement`,children:h}),g&&(0,O.jsx)(N,{earned:r,full:a||v,kind:`reward`,label:`${n.name} reward ${r?`earned`:`pending`}`,children:m})]}),t?.wide&&t.render((0,O.jsx)(He,{def:n,groupName:e.name,manualOpen:J,onOpenManual:i,state:C}))]})};return s||c?(0,O.jsx)(D.Fragment,{children:u()},n.id):(0,O.jsx)(ee,{id:n.id,onOpenChange:G(n.id,r),open:!!M[n.id],title:n.name,children:u},n.id)})]},e.id)})})]});if(v)return(0,O.jsx)(y,{theme:ne,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(b[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,O.jsxs)(m,{defaultId:Xe??null,enabled:x,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(We,{onChange:e=>{W.current=e,e&&Xe&&T[$]!==!1&&(Object.entries(M).some(([e,t])=>t&&!b[e])||(E(e=>$ in e?e:{...e,[$]:!0}),P(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{re as DARK_WEB_ADDRESS,q as default};