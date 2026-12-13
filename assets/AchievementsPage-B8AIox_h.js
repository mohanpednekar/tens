import{C as e,Dt as t,E as n,Gn as r,Gt as i,Jt as a,Kt as o,Pt as s,Qt as c,T as l,Un as u,Wn as d,Xt as f,Yt as p,Zt as m,b as h,ci as g,fn as _,gr as v,hr as ee,mr as y,ni as b,qt as x,ri as S,si as C,ti as w,w as T,wt as te,x as ne,y as E}from"./index-BhvnvNQw.js";var D=g(C(),1),O=s(),re=`tens2dkwebq7ylr3x.onion`,ie=w.div`
  background: linear-gradient(145deg, #1c122b, ${T.surface});
  border: 2px dotted ${T.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${T.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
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
  &:focus-visible { outline: 2px solid ${T.accent}; }
  color: ${T.textFaint};
  font-size: 0.75rem;
`,oe=w.span`
  color: ${T.text};
  font-size: 0.75rem;
`,se=w.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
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
`,de=w(E)`
  gap: 0.4rem;
`,fe=w(E)`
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
`,Se=w.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=w.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=w(j)`
  margin-left: 0.5em;
`,M={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},N=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,O.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(j,{"aria-label":M[e].label,role:`img`,children:M[e].glyph}),a]}),P={earned:`✓`,open:`○`,hidden:`🔒`},F=w(j)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,O.jsx)(F,{$earned:e===`earned`,"aria-hidden":`true`,children:P[e]}),Te=w.span`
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
`,Ae=w.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&d(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,L=w.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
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
`,R=w.span`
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
`,z=w.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=a(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=v[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!d(e,t.id)&&r(e,t)).map(t=>({def:t,progress:a(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!d(t,e.id)),i=e.levels.filter(e=>d(t,e.id)).length;return(0,O.jsx)(L,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:d(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=w.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=w.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,G=w.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,He=({def:e,onOpenManual:n})=>(0,O.jsx)(t,{"aria-label":`${e.name} in the Manual`,onClick:()=>n(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ue=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=d(t,e.id),s=a?null:B(t,e,!1),c=p(e);return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(o(e),s,e.progressLabel)}),c&&(0,O.jsx)(N,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:c}),e.details&&r&&(0,O.jsx)(He,{def:e,onOpenManual:i})]})},We=({entry:e,state:t,sharedBonus:n,sharedText:i,manualOpen:a,onOpenManual:s})=>{let c=e.levels.filter(e=>d(t,e.id)).length;return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,O.jsx)(V,{entry:e,state:t}),e.levels.map((i,c)=>{let l=d(t,i.id),u=r(t,i),f=l?null:B(t,i,!1),m=!n&&p(i);return(0,O.jsxs)(W,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(G,{children:[(0,O.jsx)(we,{state:u?l?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[c+1,`. `,i.name]})]}),u&&(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${i.name} requirement`,children:I(o(i),f,i.progressLabel)}),u&&m&&(0,O.jsx)(N,{earned:l,full:!0,kind:`reward`,label:`${i.name} reward ${l?`earned`:`pending`}`,children:m}),u&&i.details&&a&&(0,O.jsx)(He,{def:i,onOpenManual:s})]},i.id)}),n&&(0,O.jsxs)(N,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,i]})]})},Ge=({onChange:t})=>{let n=e(),r=(0,D.useRef)(t);return r.current=t,(0,D.useLayoutEffect)(()=>{r.current(n)},[n]),null},K=({game:e,onOpenManual:t,onOpenLeak:a,darkWeb:s=!1,tabletSinglePage:g=!1})=>{let{state:C,actions:w}=e,[T,E]=(0,D.useState)({}),j=(0,D.useRef)({}),[M,P]=(0,D.useState)({}),[F,Ne]=(0,D.useState)(null),L=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!F)return;let e=v[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Fe=e=>{let t=v[e.id];E(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,H]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!M[e]&&(w?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>v[e])),[e]:!0})},He=(e,t=!1)=>{M[e]||(w?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),U(P,e)},K=S(),q=!!t&&u(C,te[`achievements section`]),Ke=new Set(_(C)),J=ee.map(e=>({...e,members:y.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===s).filter(e=>!e.reveal||u(C,e.reveal)||e.members.some(e=>r(C,e))),Y=s?J.reduce((e,t)=>e+t.members.length,0):0,qe=s?J.reduce((e,t)=>e+t.members.filter(e=>d(C,e.id)).length,0):0,X=Ve(C,J.flatMap(e=>e.members)),Z=c(C),Je=J.reduce((e,t)=>e+i(C,t.id).bonus,0),Q=J.reduce((e,t)=>e+i(C,t.id).total,0),Ye=(0,O.jsxs)(se,{ref:L,children:[s?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(n,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{w?.recordEasterEgg?.(`darkWebAddressTapped`),H(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${qe} of ${Y}`,children:[qe,`/`,Y,` leaks`]})]}),(0,O.jsx)(R,{$percent:Y>0?Math.round(qe/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(n,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[Z,`/`,Q,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((x(C)-1)*100),`%`]})]})}),(0,O.jsx)(R,{$percent:Q>0?Math.round(Z/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),X.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(z,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(R,{$percent:Math.round(t/n*100)}),(0,O.jsx)(N,{kind:`requirement`,label:`${e.name} up next details`,children:f(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:J.map(e=>{let n=e.members.filter(e=>d(C,e.id)).length,a=Ke.has(e.id),c=i(C,e.id),l=ze(e.members),u=l.length===1&&l[0].levels?l[0]:null;j.current[e.id]??=n>0&&!a;let g=s||(T[e.id]??j.current[e.id]),_=a&&!g?null:[...e.members].reverse().find(e=>d(C,e.id)),v=`${n}/${e.members.length}${a&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${e.name} achievement group`,children:[!s&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":g,"aria-label":`${e.name}${_?` · ${_.name}`:``} · ${v} group`,onClick:()=>E(t=>({...t,[e.id]:!g})),type:`button`,children:[(0,O.jsx)(ve,{children:e.name}),(0,O.jsxs)(he,{children:[_&&(0,O.jsx)(ge,{"aria-label":`${e.name} latest ${_.name}`,children:_.name}),_&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(z,{$color:a?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:v}),(0,O.jsx)(ye,{$open:g,"aria-hidden":`true`,children:`›`})]})]})}),!g&&n>0&&(0,O.jsx)(R,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),g&&l.map(n=>{if(n.levels){let i=n.levels.filter(e=>d(C,e.id)).length,a=n.levels.length,s=i===a,c=n.levels.find(e=>!d(C,e.id)),l=r(C,c),g=[...n.levels].reverse().find(e=>d(C,e.id))??n.levels[0],_=u?c?`Next: ${c.name}`:`All ${a} levels`:g.name,v=!u&&c&&c!==g?`Next: ${c.name}`:!u&&c?`Next`:``,ee=c&&l?I(f(c),B(C,c,!1)):``,y=c&&(ee||v!==`Next`)?[v,ee].filter(Boolean).join(v===`Next`?`: `:` · `):null,b=m(n.levels[0])&&n.levels.every(e=>m(e)===m(n.levels[0]))?n.levels[0]:null,x=b&&(n.levels.every(e=>p(e)===p(b))?p(b):m(b)),S=s?b?[`Each level: ${m(b)}`]:Me(n.levels.filter((e,t)=>!je(C,n.levels,t)).map(m).filter(Boolean)):[];return(0,O.jsx)(h,{id:n.key,onOpenChange:G(n.key),open:!!M[n.key],title:u?e.name:n.name,children:e=>{let c=!e.wide&&e.open;return(0,O.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${n.name} achievement level ${i} of ${a}`,children:[(0,O.jsx)(A,{$earned:s,"aria-hidden":`true`,children:s?`✓`:u?i:`○`}),(0,O.jsxs)(xe,{$earned:i>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${_}, ${n.name} details`,"data-achievement-series":n.key,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:_})})}),(0,O.jsxs)(Pe,{children:[!c&&(0,O.jsx)(V,{compact:!0,entry:n,state:C}),!u&&!s&&(0,O.jsxs)(z,{$color:K.color.textMuted,children:[i,`/`,a]})]})]}),c&&(0,O.jsx)(V,{entry:n,state:C}),!c&&y&&(0,O.jsx)(N,{kind:`requirement`,label:`${n.name} next requirement`,children:y}),!c&&S.length>0&&(0,O.jsx)(N,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:S.join(`, `)}),c&&n.levels.map((e,i)=>{let a=d(C,e.id),s=r(C,e),c=!!M[e.id],l=s?a?`earned`:`open`:`hidden`,u=a?null:B(C,e,!1),h=!b&&(c||!je(C,n.levels,i));return(0,O.jsxs)(Te,{"aria-label":`${n.name} level ${i+1} ${s?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(Se,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:l}),s?(0,O.jsxs)(k,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>He(e.id),type:`button`,children:[i+1,`. `,e.name]}):`${i+1}. ${e.name}`,s&&e.details&&q&&(0,O.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,children:`ⓘ`}),s&&!c&&(!a||!m(e))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(f(e),u,e.progressLabel)]}),s&&!c&&a&&h&&m(e)&&(0,O.jsxs)(ke,{children:[(0,O.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),m(e)]})]})}),s&&c&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(o(e),u,e.progressLabel)}),p(e)&&(0,O.jsx)(N,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:p(e)})]})]},e.id)}),c&&b&&(0,O.jsxs)(N,{earned:i>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,x]})]}),e.wide&&e.render((0,O.jsx)(We,{entry:n,manualOpen:q,onOpenManual:t,sharedBonus:b,sharedText:x,state:C}))]})}},n.key)}let{def:i}=n,a=d(C,i.id),c=i.secret&&!a,l=!c&&!r(C,i),g=(n=null)=>{let r=!n?.wide&&!!n?.open,u=c||l||a?null:B(C,i,!1),d=c?`???`:i.name,h=c||l?null:r?p(i):m(i),g=c||l||a&&!r&&h?``:I(r?o(i):f(i),u,i.progressLabel),_=h&&(a||r);return(0,O.jsxs)(be,{$selected:!!(n?.wide&&n.open),"aria-label":`${d} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,O.jsxs)(xe,{$earned:a,style:{flex:1,minWidth:0},children:[c||l?(0,O.jsx)(`strong`,{children:d}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":i.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${i.name} details`,onClick:n.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:d})}),i.details&&q&&(0,O.jsx)(De,{"aria-label":`${i.name} in the Manual`,onClick:()=>t(i.id),type:`button`,children:`ⓘ`})]}),g&&(0,O.jsx)(N,{full:r,kind:`requirement`,label:`${i.name} requirement`,children:g}),_&&(0,O.jsx)(N,{earned:a,full:r||s,kind:`reward`,label:`${i.name} reward ${a?`earned`:`pending`}`,children:h})]}),n?.wide&&n.render((0,O.jsx)(Ue,{def:i,groupName:e.name,manualOpen:q,onOpenManual:t,state:C}))]})};return c||l?(0,O.jsx)(D.Fragment,{children:g()},i.id):(0,O.jsx)(h,{id:i.id,onOpenChange:G(i.id,a),open:!!M[i.id],title:i.name,children:g},i.id)})]},e.id)})})]});if(s)return(0,O.jsx)(b,{theme:l,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Ye})});let Xe=X[0]&&(v[X[0].def.id]?.id??X[0].def.id),$=X[0]?.def.group;return(0,O.jsxs)(ne,{defaultId:Xe??null,enabled:g,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(Ge,{onChange:e=>{W.current=e,e&&Xe&&T[$]!==!1&&(Object.entries(M).some(([e,t])=>t&&!v[e])||(E(e=>$ in e?e:{...e,[$]:!0}),P(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{re as DARK_WEB_ADDRESS,K as default};