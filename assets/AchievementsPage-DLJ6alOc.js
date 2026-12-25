import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$t as t,An as n,Ci as r,Cn as i,Cr as a,Dn as o,En as s,G as c,Gn as l,J as u,K as d,On as f,Ti as p,Tn as m,Tr as h,W as g,X as ee,Y as _,Z as v,da as y,kn as b,ma as x,mi as S,pa as te,ua as C,wi as ne,wn as w,wr as T,yi as E}from"./index-D1IpA4Hu.js";var D=e(x(),1),O=E(),re=`tens2dkwebq7ylr3x.onion`,ie=C.div`
  background: linear-gradient(145deg, #1c122b, ${_.surface});
  border: 2px dotted ${_.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${_.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-dark-page-gap, var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ae=C.button`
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
`,oe=C.span`
  color: ${_.text};
  font-size: 0.75rem;
`,se=C.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ce=C.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,le=C.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ue=C.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,de=C(g)`
  gap: 0.4rem;
`,fe=C(g)`
  gap: 0.35rem;
`,pe=C.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=C.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=C.span`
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
`,ge=C.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=C.button`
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
`,_e=C(k)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ve=C.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ye=C.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=C.div`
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
`,A=C.span`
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
`,xe=C.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,j=C.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=C(j)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,N=C.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Se=C(N)`
  margin-left: 0.5em;
`,P={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},F=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,O.jsxs)(o?M:j,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(N,{"aria-hidden":o||void 0,"aria-label":o?void 0:P[e].label,role:o?void 0:`img`,children:P[e].glyph}),a]})},I={earned:`✓`,open:`○`,hidden:`🔒`},Ce=C(N)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,O.jsx)(Ce,{$earned:e===`earned`,"aria-hidden":`true`,children:I[e]}),Te=C.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=C.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=C(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=C.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=C.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,Ae=C.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&T(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),L=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},R=e=>e>5?10:14,Ne=C.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${R(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=C.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=C.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=C.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=C(k)`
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
`,Re=C.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,z=C.span`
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
`,B=C.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,V=(e,t,n)=>{let r=s(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=p[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!T(e,t.id)&&h(e,t)).map(t=>({def:t,progress:s(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),H=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!T(t,e.id)),i=e.levels.filter(e=>T(t,e.id)).length;return(0,O.jsx)(Ne,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:T(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},U=C.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,W=C.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,G=C.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,He=C.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(S,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ue=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=T(t,e.id),s=a?null:V(t,e,!1),c=o(e);return(0,O.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(W,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(w(e),s,e.progressLabel)}),c&&(0,O.jsx)(F,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:c}),e.details&&r&&(0,O.jsx)(K,{def:e,onOpenManual:i})]})},We=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let s=e.levels.filter(e=>T(t,e.id)).length;return(0,O.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(W,{$earned:s===e.levels.length,children:[s,`/`,e.levels.length,` levels`]}),(0,O.jsx)(H,{entry:e,state:t}),e.levels.map((r,s)=>{let c=T(t,r.id),l=h(t,r),u=c?null:V(t,r,!1),d=!n&&o(r);return(0,O.jsxs)(G,{"aria-label":`${e.name} level ${s+1} ${l?c?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(He,{children:[(0,O.jsx)(we,{state:l?c?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[s+1,`. `,r.name]})]}),l&&(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:L(w(r),u,r.progressLabel)}),l&&d&&(0,O.jsx)(F,{earned:c,full:!0,kind:`reward`,label:`${r.name} reward ${c?`earned`:`pending`}`,children:d}),l&&r.details&&i&&(0,O.jsx)(K,{def:r,onOpenManual:a})]},r.id)}),n&&(0,O.jsxs)(F,{earned:s>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Ge=({onChange:e})=>{let t=u(),n=(0,D.useRef)(e);return n.current=e,(0,D.useLayoutEffect)(()=>{n.current(t)},[t]),null},q=({game:e,onOpenManual:s,onOpenLeak:u,darkWeb:g=!1,tabletSinglePage:_=!1})=>{let{state:x,actions:S}=e,[C,E]=(0,D.useState)({}),M=(0,D.useRef)({}),[N,P]=(0,D.useState)({}),[I,Ce]=(0,D.useState)(null),R=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!I)return;let e=p[I.id],t=R.current?.querySelector(`[data-achievement-target="${I.id}"]`)??(e&&R.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[I]);let Ne=e=>{let t=p[e.id];E(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ce({id:e.id})},[Fe,Be]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!N[e]&&(S?.recordTitleDescriptionOpened?.(),g&&t&&u?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>p[e])),[e]:!0})},He=(e,t=!1)=>{N[e]||(S?.recordTitleDescriptionOpened?.(),g&&t&&u?.(e)),U(P,e)},K=te(),q=!!s&&a(x,t[`achievements section`]),Ke=new Set(l(x)),J=ne.map(e=>({...e,members:r.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===g).filter(e=>!e.reveal||a(x,e.reveal)||e.members.some(e=>h(x,e))),Y=g?J.reduce((e,t)=>e+t.members.length,0):0,X=g?J.reduce((e,t)=>e+t.members.filter(e=>T(x,e.id)).length,0):0,Z=Ve(x,J.flatMap(e=>e.members)),qe=n(x),Je=J.reduce((e,t)=>e+i(x,t.id).bonus,0),Q=J.reduce((e,t)=>e+i(x,t.id).total,0),Ye=(0,O.jsxs)(se,{ref:R,children:[g?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(v,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{S?.recordEasterEgg?.(`darkWebAddressTapped`),Be(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Fe?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,O.jsx)(z,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(v,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((m(x)-1)*100),`%`]})]})}),(0,O.jsx)(z,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ne(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(B,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(z,{$percent:Math.round(t/n*100)}),(0,O.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:f(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:J.map(e=>{let t=e.members.filter(e=>T(x,e.id)).length,n=Ke.has(e.id),r=i(x,e.id),a=ze(e.members),l=a.length===1&&a[0].levels?a[0]:null;M.current[e.id]??=t>0&&!n;let u=g||(C[e.id]??M.current[e.id]),d=n&&!u?null:[...e.members].reverse().find(e=>T(x,e.id)),p=`${t}/${e.members.length}${n&&r.bonus>0?` · +${r.bonus} star${r.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${e.name} achievement group`,children:[!g&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":u,"aria-label":`${e.name}${d?` · ${d.name}`:``} · ${p} group`,onClick:()=>E(t=>({...t,[e.id]:!u})),type:`button`,children:[(0,O.jsx)(ve,{children:e.name}),(0,O.jsxs)(he,{children:[d&&(0,O.jsx)(ge,{"aria-label":`${e.name} latest ${d.name}`,children:d.name}),d&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(B,{$color:n?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${n?`, group complete`:``}`,style:{fontSize:`inherit`},children:p}),(0,O.jsx)(ye,{$open:u,"aria-hidden":`true`,children:`›`})]})]})}),!u&&t>0&&(0,O.jsx)(z,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),u&&a.map(t=>{if(t.levels){let n=t.levels.filter(e=>T(x,e.id)).length,r=t.levels.length,i=n===r,a=t.levels.find(e=>!T(x,e.id)),u=h(x,a),d=[...t.levels].reverse().find(e=>T(x,e.id))??t.levels[0],p=l?a?`Next: ${a.name}`:`All ${r} levels`:d.name,m=!l&&a&&a!==d?`Next: ${a.name}`:!l&&a?`Next`:``,g=a&&u?L(f(a),V(x,a,!1)):``,ee=a&&(g||m!==`Next`)?[m,g].filter(Boolean).join(m===`Next`?`: `:` · `):null,_=b(t.levels[0])&&t.levels.every(e=>b(e)===b(t.levels[0]))?t.levels[0]:null,v=_&&(t.levels.every(e=>o(e)===o(_))?o(_):b(_)),y=i?_?[`Each level: ${b(_)}`]:Me(t.levels.filter((e,n)=>!je(x,t.levels,n)).map(b).filter(Boolean)):[];return(0,O.jsx)(c,{id:t.key,onOpenChange:G(t.key),open:!!N[t.key],title:l?e.name:t.name,children:e=>{let a=!e.wide&&e.open;return(0,O.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${n} of ${r}`,children:[(0,O.jsx)(A,{$earned:i,"aria-hidden":`true`,children:i?`✓`:l?n:`○`}),(0,O.jsxs)(xe,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${p}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:p})})}),(0,O.jsxs)(Pe,{children:[!a&&(0,O.jsx)(H,{compact:!0,entry:t,state:x}),!l&&!i&&(0,O.jsxs)(B,{$color:K.color.textMuted,children:[n,`/`,r]})]})]}),a&&(0,O.jsx)(H,{entry:t,state:x}),!a&&ee&&(0,O.jsx)(F,{kind:`requirement`,label:`${t.name} next requirement`,children:ee}),!a&&y.length>0&&(0,O.jsx)(F,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:y.join(`, `)}),a&&t.levels.map((e,n)=>{let r=T(x,e.id),i=h(x,e),a=!!N[e.id],c=i?r?`earned`:`open`:`hidden`,l=r?null:V(x,e,!1),u=!_&&(a||!je(x,t.levels,n));return(0,O.jsxs)(Te,{"aria-label":`${t.name} level ${n+1} ${i?r?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(j,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:c}),i?(0,O.jsxs)(k,{"data-achievement-target":e.id,"aria-expanded":a,"aria-label":`${e.name} details`,onClick:()=>He(e.id),type:`button`,children:[n+1,`. `,e.name]}):`${n+1}. ${e.name}`,i&&e.details&&q&&(0,O.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>s(e.id),type:`button`,children:`ⓘ`}),i&&!a&&(!r||!b(e))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Se,{"aria-label":`requirement`,role:`img`,children:`◎`}),L(f(e),l,e.progressLabel)]}),i&&!a&&r&&u&&b(e)&&(0,O.jsxs)(ke,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,O.jsx)(Se,{"aria-hidden":`true`,children:`🎁`}),b(e)]})]})}),i&&a&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(w(e),l,e.progressLabel)}),o(e)&&(0,O.jsx)(F,{earned:r,full:!0,kind:`reward`,label:`${e.name} reward ${r?`earned`:`pending`}`,children:o(e)})]})]},e.id)}),a&&_&&(0,O.jsxs)(F,{earned:n>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,v]})]}),e.wide&&e.render((0,O.jsx)(We,{entry:t,manualOpen:q,onOpenManual:s,sharedBonus:_,sharedText:v,state:x}))]})}},t.key)}let{def:n}=t,r=T(x,n.id),i=n.secret&&!r,a=!i&&!h(x,n),u=(t=null)=>{let c=!t?.wide&&!!t?.open,l=i||a||r?null:V(x,n,!1),u=i?`???`:n.name,d=i||a?null:c?o(n):b(n),p=i||a||r&&!c&&d?``:L(c?w(n):f(n),l,n.progressLabel),m=d&&(r||c);return(0,O.jsxs)(be,{$selected:!!(t?.wide&&t.open),"aria-label":`${u} achievement ${r?`earned`:`not yet earned`}`,children:[r?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):a?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:i?`?`:`○`}),(0,O.jsxs)(xe,{$earned:r,style:{flex:1,minWidth:0},children:[i||a?(0,O.jsx)(`strong`,{children:u}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":n.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${n.name} details`,onClick:t.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:u})}),n.details&&q&&(0,O.jsx)(De,{"aria-label":`${n.name} in the Manual`,onClick:()=>s(n.id),type:`button`,children:`ⓘ`})]}),p&&(0,O.jsx)(F,{full:c,kind:`requirement`,label:`${n.name} requirement`,children:p}),m&&(0,O.jsx)(F,{earned:r,full:c||g,kind:`reward`,label:`${n.name} reward ${r?`earned`:`pending`}`,children:d})]}),t?.wide&&t.render((0,O.jsx)(Ue,{def:n,groupName:e.name,manualOpen:q,onOpenManual:s,state:x}))]})};return i||a?(0,O.jsx)(D.Fragment,{children:u()},n.id):(0,O.jsx)(c,{id:n.id,onOpenChange:G(n.id,r),open:!!N[n.id],title:n.name,children:u},n.id)})]},e.id)})})]});if(g)return(0,O.jsx)(y,{theme:ee,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(p[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,O.jsxs)(d,{defaultId:Xe??null,enabled:_,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(Ge,{onChange:e=>{W.current=e,e&&Xe&&C[$]!==!1&&(Object.entries(N).some(([e,t])=>t&&!p[e])||(E(e=>$ in e?e:{...e,[$]:!0}),P(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{re as DARK_WEB_ADDRESS,q as default};