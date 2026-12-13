import{C as e,Dt as t,E as n,Gn as r,Gt as i,Jt as a,Kt as o,Pt as s,Qt as c,T as l,Un as u,Wn as d,Xt as f,Yt as p,Zt as m,b as h,ci as g,fn as _,gr as v,hr as y,mr as b,ni as x,qt as S,ri as C,si as w,ti as T,w as E,wt as ee,x as te,y as D}from"./index-DpDfo65Y.js";var O=g(w(),1),k=s(),ne=`tens2dkwebq7ylr3x.onion`,re=T.div`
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
`,ie=T.button`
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
`,ae=T.span`
  color: ${E.text};
  font-size: 0.75rem;
`,oe=T.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,se=T.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ce=T.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,le=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,ue=T(D)`
  gap: 0.4rem;
`,de=T(D)`
  gap: 0.35rem;
`,fe=T.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,pe=T.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=T.span`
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
`,he=T.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,A=T.button`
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
`,ge=T(A)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,_e=T.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,ve=T.div`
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
`,j=T.span`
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
`,ye=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,be=T.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=T.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,xe=T(M)`
  margin-left: 0.5em;
`,N={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},P=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,k.jsxs)(be,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,k.jsx)(M,{"aria-label":N[e].label,role:`img`,children:N[e].glyph}),a]}),F={earned:`✓`,open:`○`,hidden:`🔒`},I=T(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Se=({state:e})=>(0,k.jsx)(I,{$earned:e===`earned`,"aria-hidden":`true`,children:F[e]}),Ce=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,we=T.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Te=T(A)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Ee=T.span`
  color: ${e=>e.theme.color.textMuted};
`,De=T.span`
  color: ${e=>e.theme.color.good};
`,Oe=T.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,ke=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&d(e,r.id)),Ae=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),L=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},je=e=>e>5?10:14,R=T.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${je(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Me=T.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ne=T.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Pe=T.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Fe=T(A)`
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
`,Ie=T.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,z=T.span`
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
`,B=T.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,V=(e,t,n)=>{let r=a(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Le=e=>{let t=[],n={};return e.forEach(e=>{let r=v[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Re=3,ze=(e,t)=>t.filter(t=>!t.secret&&!d(e,t.id)&&r(e,t)).map(t=>({def:t,progress:a(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Re),H=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!d(t,e.id)),i=e.levels.filter(e=>d(t,e.id)).length;return(0,k.jsx)(R,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,k.jsx)(Ne,{$state:d(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},U=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,W=T.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,G=T.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,K=T.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,q=({def:e,onOpenManual:n})=>(0,k.jsx)(t,{"aria-label":`${e.name} in the Manual`,onClick:()=>n(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Be=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=d(t,e.id),s=a?null:V(t,e,!1),c=p(e);return(0,k.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,k.jsxs)(W,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,k.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(o(e),s,e.progressLabel)}),c&&(0,k.jsx)(P,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:c}),e.details&&r&&(0,k.jsx)(q,{def:e,onOpenManual:i})]})},Ve=({entry:e,state:t,sharedBonus:n,sharedText:i,manualOpen:a,onOpenManual:s})=>{let c=e.levels.filter(e=>d(t,e.id)).length;return(0,k.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,k.jsxs)(W,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,k.jsx)(H,{entry:e,state:t}),e.levels.map((i,c)=>{let l=d(t,i.id),u=r(t,i),f=l?null:V(t,i,!1),m=!n&&p(i);return(0,k.jsxs)(G,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsxs)(K,{children:[(0,k.jsx)(Se,{state:u?l?`earned`:`open`:`hidden`}),(0,k.jsxs)(`strong`,{children:[c+1,`. `,i.name]})]}),u&&(0,k.jsx)(P,{full:!0,kind:`requirement`,label:`${i.name} requirement`,children:L(o(i),f,i.progressLabel)}),u&&m&&(0,k.jsx)(P,{earned:l,full:!0,kind:`reward`,label:`${i.name} reward ${l?`earned`:`pending`}`,children:m}),u&&i.details&&a&&(0,k.jsx)(q,{def:i,onOpenManual:s})]},i.id)}),n&&(0,k.jsxs)(P,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,i]})]})},He=({onChange:t})=>{let n=e(),r=(0,O.useRef)(t);return r.current=t,(0,O.useLayoutEffect)(()=>{r.current(n)},[n]),null},J=({game:e,onOpenManual:t,onOpenLeak:a,darkWeb:s=!1,tabletSinglePage:g=!1})=>{let{state:w,actions:T}=e,[E,D]=(0,O.useState)({}),M=(0,O.useRef)({}),[N,F]=(0,O.useState)({}),[I,je]=(0,O.useState)(null),R=(0,O.useRef)(null);(0,O.useLayoutEffect)(()=>{if(!I)return;let e=v[I.id],t=R.current?.querySelector(`[data-achievement-target="${I.id}"]`)??(e&&R.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[I]);let Ne=e=>{let t=v[e.id];D(t=>({...t,[e.group]:!0})),F(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),je({id:e.id})},[Re,U]=(0,O.useState)(!1),W=(e,t)=>e(e=>({...e,[t]:!e[t]})),G=(0,O.useRef)(!1),K=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!N[e]&&(T?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),F(t=>!n||!G.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>v[e])),[e]:!0})},q=(e,t=!1)=>{N[e]||(T?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),W(F,e)},J=C(),Y=!!t&&u(w,ee[`achievements section`]),Ue=new Set(_(w)),X=y.map(e=>({...e,members:b.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===s).filter(e=>!e.reveal||u(w,e.reveal)||e.members.some(e=>r(w,e))),Z=s?X.reduce((e,t)=>e+t.members.length,0):0,We=s?X.reduce((e,t)=>e+t.members.filter(e=>d(w,e.id)).length,0):0,Q=ze(w,X.flatMap(e=>e.members)),Ge=c(w),Ke=X.reduce((e,t)=>e+i(w,t.id).bonus,0),$=X.reduce((e,t)=>e+i(w,t.id).total,0),qe=(0,k.jsxs)(oe,{ref:R,children:[s?(0,k.jsxs)(se,{children:[(0,k.jsxs)(n,{title:`Dark web`,children:[(0,k.jsx)(ie,{type:`button`,onClick:()=>{T?.recordEasterEgg?.(`darkWebAddressTapped`),U(!0)},children:ne}),(0,k.jsx)(ae,{role:`status`,children:Re?`404 · Address not found.`:``}),(0,k.jsxs)(ce,{"aria-label":`secrets ${We} of ${Z}`,children:[We,`/`,Z,` leaks`]})]}),(0,k.jsx)(z,{$percent:Z>0?Math.round(We/Z*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,k.jsxs)(se,{children:[(0,k.jsx)(n,{title:`Achievements`,children:(0,k.jsxs)(ce,{children:[(0,k.jsxs)(`span`,{"aria-label":`total stars ${Ge} of ${$}${Ke>0?`, including ${Ke} bonus`:``}`,children:[Ge,`/`,$,` stars`]}),` · `,(0,k.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((S(w)-1)*100),`%`]})]})}),(0,k.jsx)(z,{$percent:$>0?Math.round(Ge/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Q.length>0&&(0,k.jsxs)(ue,{"aria-label":`up next`,children:[(0,k.jsx)(pe,{children:`Up next`}),Q.map(({def:e,current:t,target:n})=>(0,k.jsxs)(Fe,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ne(e),type:`button`,children:[(0,k.jsxs)(Ie,{children:[(0,k.jsx)(`strong`,{children:e.name}),(0,k.jsxs)(B,{$color:J.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,k.jsx)(_e,{"aria-hidden":`true`,children:`›`})]})]}),(0,k.jsx)(z,{$percent:Math.round(t/n*100)}),(0,k.jsx)(P,{kind:`requirement`,label:`${e.name} up next details`,children:f(e)})]},e.id))]}),(0,k.jsx)(le,{"aria-label":`achievements page`,children:X.map(e=>{let n=e.members.filter(e=>d(w,e.id)).length,a=Ue.has(e.id),c=i(w,e.id),l=Le(e.members),u=l.length===1&&l[0].levels?l[0]:null;M.current[e.id]??=n>0&&!a;let g=s||(E[e.id]??M.current[e.id]),_=a&&!g?null:[...e.members].reverse().find(e=>d(w,e.id)),v=`${n}/${e.members.length}${a&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,k.jsxs)(de,{"aria-label":`${e.name} achievement group`,children:[!s&&(0,k.jsx)(fe,{children:(0,k.jsxs)(ge,{"aria-expanded":g,"aria-label":`${e.name}${_?` · ${_.name}`:``} · ${v} group`,onClick:()=>D(t=>({...t,[e.id]:!g})),type:`button`,children:[(0,k.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,k.jsxs)(me,{children:[_&&(0,k.jsx)(he,{"aria-label":`${e.name} latest ${_.name}`,children:_.name}),_&&(0,k.jsx)(`span`,{children:`\xA0·\xA0`}),(0,k.jsx)(B,{$color:a?J.color.good:J.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:v}),(0,k.jsx)(_e,{$open:g,"aria-hidden":`true`,children:`›`})]})]})}),!g&&n>0&&(0,k.jsx)(z,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),g&&l.map(n=>{if(n.levels){let i=n.levels.filter(e=>d(w,e.id)).length,a=n.levels.length,s=i===a,c=n.levels.find(e=>!d(w,e.id)),l=r(w,c),g=[...n.levels].reverse().find(e=>d(w,e.id))??n.levels[0],_=u?c?`Next: ${c.name}`:`All ${a} levels`:g.name,v=!u&&c&&c!==g?`Next: ${c.name}`:!u&&c?`Next`:``,y=c&&l?L(f(c),V(w,c,!1)):``,b=c&&(y||v!==`Next`)?[v,y].filter(Boolean).join(v===`Next`?`: `:` · `):null,x=m(n.levels[0])&&n.levels.every(e=>m(e)===m(n.levels[0]))?n.levels[0]:null,S=x&&(n.levels.every(e=>p(e)===p(x))?p(x):m(x)),C=s?x?[`Each level: ${m(x)}`]:Ae(n.levels.filter((e,t)=>!ke(w,n.levels,t)).map(m).filter(Boolean)):[];return(0,k.jsx)(h,{id:n.key,onOpenChange:K(n.key),open:!!N[n.key],title:u?e.name:n.name,children:e=>{let c=!e.wide&&e.open;return(0,k.jsxs)(ve,{$selected:e.wide&&e.open,"aria-label":`${n.name} achievement level ${i} of ${a}`,children:[(0,k.jsx)(j,{$earned:s,"aria-hidden":`true`,children:s?`✓`:u?i:`○`}),(0,k.jsxs)(ye,{$earned:i>0,style:{flex:1,minWidth:0},children:[(0,k.jsxs)(Pe,{children:[(0,k.jsx)(`span`,{style:{minWidth:0},children:(0,k.jsx)(A,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${_}, ${n.name} details`,"data-achievement-series":n.key,onClick:e.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:_})})}),(0,k.jsxs)(Me,{children:[!c&&(0,k.jsx)(H,{compact:!0,entry:n,state:w}),!u&&!s&&(0,k.jsxs)(B,{$color:J.color.textMuted,children:[i,`/`,a]})]})]}),c&&(0,k.jsx)(H,{entry:n,state:w}),!c&&b&&(0,k.jsx)(P,{kind:`requirement`,label:`${n.name} next requirement`,children:b}),!c&&C.length>0&&(0,k.jsx)(P,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:C.join(`, `)}),c&&n.levels.map((e,i)=>{let a=d(w,e.id),s=r(w,e),c=!!N[e.id],l=s?a?`earned`:`open`:`hidden`,u=a?null:V(w,e,!1),h=!x&&(c||!ke(w,n.levels,i));return(0,k.jsxs)(Ce,{"aria-label":`${n.name} level ${i+1} ${s?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsx)(we,{children:(0,k.jsxs)(be,{$oneLine:!0,style:{color:J.color.text,minWidth:0},children:[(0,k.jsx)(Se,{state:l}),s?(0,k.jsxs)(A,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>q(e.id),type:`button`,children:[i+1,`. `,e.name]}):`${i+1}. ${e.name}`,s&&e.details&&Y&&(0,k.jsx)(Te,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,children:`ⓘ`}),s&&!c&&(!a||!m(e))&&(0,k.jsxs)(Ee,{children:[(0,k.jsx)(xe,{"aria-label":`requirement`,role:`img`,children:`◎`}),L(f(e),u,e.progressLabel)]}),s&&!c&&a&&h&&m(e)&&(0,k.jsxs)(De,{children:[(0,k.jsx)(xe,{"aria-label":`reward`,role:`img`,children:`🎁`}),m(e)]})]})}),s&&c&&(0,k.jsxs)(Oe,{children:[(0,k.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(o(e),u,e.progressLabel)}),p(e)&&(0,k.jsx)(P,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:p(e)})]})]},e.id)}),c&&x&&(0,k.jsxs)(P,{earned:i>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,k.jsx)(Ve,{entry:n,manualOpen:Y,onOpenManual:t,sharedBonus:x,sharedText:S,state:w}))]})}},n.key)}let{def:i}=n,a=d(w,i.id),c=i.secret&&!a,l=!c&&!r(w,i),g=(n=null)=>{let r=!n?.wide&&!!n?.open,u=c||l||a?null:V(w,i,!1),d=c?`???`:i.name,h=c||l?null:r?p(i):m(i),g=c||l||a&&!r&&h?``:L(r?o(i):f(i),u,i.progressLabel),_=h&&(a||r);return(0,k.jsxs)(ve,{$selected:!!(n?.wide&&n.open),"aria-label":`${d} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,k.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,k.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,k.jsx)(j,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,k.jsxs)(ye,{$earned:a,style:{flex:1,minWidth:0},children:[c||l?(0,k.jsx)(`strong`,{children:d}):(0,k.jsxs)(`span`,{children:[(0,k.jsx)(A,{"data-achievement-target":i.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${i.name} details`,onClick:n.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:d})}),i.details&&Y&&(0,k.jsx)(Te,{"aria-label":`${i.name} in the Manual`,onClick:()=>t(i.id),type:`button`,children:`ⓘ`})]}),g&&(0,k.jsx)(P,{full:r,kind:`requirement`,label:`${i.name} requirement`,children:g}),_&&(0,k.jsx)(P,{earned:a,full:r||s,kind:`reward`,label:`${i.name} reward ${a?`earned`:`pending`}`,children:h})]}),n?.wide&&n.render((0,k.jsx)(Be,{def:i,groupName:e.name,manualOpen:Y,onOpenManual:t,state:w}))]})};return c||l?(0,k.jsx)(O.Fragment,{children:g()},i.id):(0,k.jsx)(h,{id:i.id,onOpenChange:K(i.id,a),open:!!N[i.id],title:i.name,children:g},i.id)})]},e.id)})})]});if(s)return(0,k.jsx)(x,{theme:l,children:(0,k.jsx)(re,{"data-dark-web-frame":!0,children:qe})});let Je=Q[0]&&(v[Q[0].def.id]?.id??Q[0].def.id),Ye=Q[0]?.def.group;return(0,k.jsxs)(te,{defaultId:Je??null,enabled:g,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,k.jsx)(He,{onChange:e=>{G.current=e,e&&Je&&E[Ye]!==!1&&(Object.entries(N).some(([e,t])=>t&&!v[e])||(D(e=>Ye in e?e:{...e,[Ye]:!0}),F(e=>({...e,[Je]:!0}))))}}),qe]})};export{ne as DARK_WEB_ADDRESS,J as default};