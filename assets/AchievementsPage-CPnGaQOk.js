import{B as e,Cn as t,Dn as n,Dr as r,En as i,G as a,H as o,Jt as s,On as c,Or as l,R as u,Sn as d,Tn as f,U as p,Un as m,W as h,aa as g,hi as _,ia as v,ii as y,kr as b,li as x,mi as S,na as C,pi as ee,ra as te,ta as w,wn as T,xn as E,z as ne}from"./index-D6tViMmT.js";var D=g(v(),1),O=x(),re=`tens2dkwebq7ylr3x.onion`,ie=w.div`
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
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&l(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),L=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},R=e=>e>5?10:14,Ne=w.span`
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
`,V=(e,t,n)=>{let r=T(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=_[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!l(e,t.id)&&b(e,t)).map(t=>({def:t,progress:T(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),H=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!l(t,e.id)),i=e.levels.filter(e=>l(t,e.id)).length;return(0,O.jsx)(Ne,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:l(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},U=w.div`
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
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(y,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ue=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=l(t,e.id),o=a?null:V(t,e,!1),s=f(e);return(0,O.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(W,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(d(e),o,e.progressLabel)}),s&&(0,O.jsx)(F,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s}),e.details&&r&&(0,O.jsx)(K,{def:e,onOpenManual:i})]})},We=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>l(t,e.id)).length;return(0,O.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(W,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,O.jsx)(H,{entry:e,state:t}),e.levels.map((r,o)=>{let s=l(t,r.id),c=b(t,r),u=s?null:V(t,r,!1),p=!n&&f(r);return(0,O.jsxs)(G,{"aria-label":`${e.name} level ${o+1} ${c?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(He,{children:[(0,O.jsx)(we,{state:c?s?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),c&&(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:L(d(r),u,r.progressLabel)}),c&&p&&(0,O.jsx)(F,{earned:s,full:!0,kind:`reward`,label:`${r.name} reward ${s?`earned`:`pending`}`,children:p}),c&&r.details&&i&&(0,O.jsx)(K,{def:r,onOpenManual:a})]},r.id)}),n&&(0,O.jsxs)(F,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Ge=({onChange:e})=>{let t=o(),n=(0,D.useRef)(e);return n.current=e,(0,D.useLayoutEffect)(()=>{n.current(t)},[t]),null},q=({game:o,onOpenManual:u,onOpenLeak:p,darkWeb:g=!1,tabletSinglePage:v=!1})=>{let{state:y,actions:x}=o,[w,T]=(0,D.useState)({}),M=(0,D.useRef)({}),[N,P]=(0,D.useState)({}),[I,Ce]=(0,D.useState)(null),R=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!I)return;let e=_[I.id],t=R.current?.querySelector(`[data-achievement-target="${I.id}"]`)??(e&&R.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[I]);let Ne=e=>{let t=_[e.id];T(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ce({id:e.id})},[Fe,Be]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!N[e]&&(x?.recordTitleDescriptionOpened?.(),g&&t&&p?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>_[e])),[e]:!0})},He=(e,t=!1)=>{N[e]||(x?.recordTitleDescriptionOpened?.(),g&&t&&p?.(e)),U(P,e)},K=te(),q=!!u&&r(y,s[`achievements section`]),Ke=new Set(m(y)),J=S.map(e=>({...e,members:ee.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===g).filter(e=>!e.reveal||r(y,e.reveal)||e.members.some(e=>b(y,e))),Y=g?J.reduce((e,t)=>e+t.members.length,0):0,X=g?J.reduce((e,t)=>e+t.members.filter(e=>l(y,e.id)).length,0):0,Z=Ve(y,J.flatMap(e=>e.members)),Q=c(y),qe=J.reduce((e,t)=>e+E(y,t.id).bonus,0),$=J.reduce((e,t)=>e+E(y,t.id).total,0),Je=(0,O.jsxs)(se,{ref:R,children:[g?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(a,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{x?.recordEasterEgg?.(`darkWebAddressTapped`),Be(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Fe?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,O.jsx)(z,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(a,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${qe>0?`, including ${qe} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((t(y)-1)*100),`%`]})]})}),(0,O.jsx)(z,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ne(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(B,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(z,{$percent:Math.round(t/n*100)}),(0,O.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:i(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:J.map(e=>{let t=e.members.filter(e=>l(y,e.id)).length,r=Ke.has(e.id),a=E(y,e.id),o=ze(e.members),s=o.length===1&&o[0].levels?o[0]:null;M.current[e.id]??=t>0&&!r;let c=g||(w[e.id]??M.current[e.id]),p=r&&!c?null:[...e.members].reverse().find(e=>l(y,e.id)),m=`${t}/${e.members.length}${r&&a.bonus>0?` · +${a.bonus} star${a.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${e.name} achievement group`,children:[!g&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":c,"aria-label":`${e.name}${p?` · ${p.name}`:``} · ${m} group`,onClick:()=>T(t=>({...t,[e.id]:!c})),type:`button`,children:[(0,O.jsx)(ve,{children:e.name}),(0,O.jsxs)(he,{children:[p&&(0,O.jsx)(ge,{"aria-label":`${e.name} latest ${p.name}`,children:p.name}),p&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(B,{$color:r?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:m}),(0,O.jsx)(ye,{$open:c,"aria-hidden":`true`,children:`›`})]})]})}),!c&&t>0&&(0,O.jsx)(z,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),c&&o.map(t=>{if(t.levels){let r=t.levels.filter(e=>l(y,e.id)).length,a=t.levels.length,o=r===a,c=t.levels.find(e=>!l(y,e.id)),p=b(y,c),m=[...t.levels].reverse().find(e=>l(y,e.id))??t.levels[0],h=s?c?`Next: ${c.name}`:`All ${a} levels`:m.name,g=!s&&c&&c!==m?`Next: ${c.name}`:!s&&c?`Next`:``,_=c&&p?L(i(c),V(y,c,!1)):``,v=c&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,x=n(t.levels[0])&&t.levels.every(e=>n(e)===n(t.levels[0]))?t.levels[0]:null,S=x&&(t.levels.every(e=>f(e)===f(x))?f(x):n(x)),C=o?x?[`Each level: ${n(x)}`]:Me(t.levels.filter((e,n)=>!je(y,t.levels,n)).map(n).filter(Boolean)):[];return(0,O.jsx)(ne,{id:t.key,onOpenChange:G(t.key),open:!!N[t.key],title:s?e.name:t.name,children:e=>{let c=!e.wide&&e.open;return(0,O.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${r} of ${a}`,children:[(0,O.jsx)(A,{$earned:o,"aria-hidden":`true`,children:o?`✓`:s?r:`○`}),(0,O.jsxs)(xe,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${h}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:h})})}),(0,O.jsxs)(Pe,{children:[!c&&(0,O.jsx)(H,{compact:!0,entry:t,state:y}),!s&&!o&&(0,O.jsxs)(B,{$color:K.color.textMuted,children:[r,`/`,a]})]})]}),c&&(0,O.jsx)(H,{entry:t,state:y}),!c&&v&&(0,O.jsx)(F,{kind:`requirement`,label:`${t.name} next requirement`,children:v}),!c&&C.length>0&&(0,O.jsx)(F,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:C.join(`, `)}),c&&t.levels.map((e,r)=>{let a=l(y,e.id),o=b(y,e),s=!!N[e.id],c=o?a?`earned`:`open`:`hidden`,p=a?null:V(y,e,!1),m=!x&&(s||!je(y,t.levels,r));return(0,O.jsxs)(Te,{"aria-label":`${t.name} level ${r+1} ${o?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(j,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:c}),o?(0,O.jsxs)(k,{"data-achievement-target":e.id,"aria-expanded":s,"aria-label":`${e.name} details`,onClick:()=>He(e.id),type:`button`,children:[r+1,`. `,e.name]}):`${r+1}. ${e.name}`,o&&e.details&&q&&(0,O.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>u(e.id),type:`button`,children:`ⓘ`}),o&&!s&&(!a||!n(e))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Se,{"aria-label":`requirement`,role:`img`,children:`◎`}),L(i(e),p,e.progressLabel)]}),o&&!s&&a&&m&&n(e)&&(0,O.jsxs)(ke,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,O.jsx)(Se,{"aria-hidden":`true`,children:`🎁`}),n(e)]})]})}),o&&s&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(d(e),p,e.progressLabel)}),f(e)&&(0,O.jsx)(F,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:f(e)})]})]},e.id)}),c&&x&&(0,O.jsxs)(F,{earned:r>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,O.jsx)(We,{entry:t,manualOpen:q,onOpenManual:u,sharedBonus:x,sharedText:S,state:y}))]})}},t.key)}let{def:r}=t,a=l(y,r.id),o=r.secret&&!a,c=!o&&!b(y,r),p=(t=null)=>{let s=!t?.wide&&!!t?.open,l=o||c||a?null:V(y,r,!1),p=o?`???`:r.name,m=o||c?null:s?f(r):n(r),h=o||c||a&&!s&&m?``:L(s?d(r):i(r),l,r.progressLabel),_=m&&(a||s);return(0,O.jsxs)(be,{$selected:!!(t?.wide&&t.open),"aria-label":`${p} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):c?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:o?`?`:`○`}),(0,O.jsxs)(xe,{$earned:a,style:{flex:1,minWidth:0},children:[o||c?(0,O.jsx)(`strong`,{children:p}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":r.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${r.name} details`,onClick:t.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:p})}),r.details&&q&&(0,O.jsx)(De,{"aria-label":`${r.name} in the Manual`,onClick:()=>u(r.id),type:`button`,children:`ⓘ`})]}),h&&(0,O.jsx)(F,{full:s,kind:`requirement`,label:`${r.name} requirement`,children:h}),_&&(0,O.jsx)(F,{earned:a,full:s||g,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:m})]}),t?.wide&&t.render((0,O.jsx)(Ue,{def:r,groupName:e.name,manualOpen:q,onOpenManual:u,state:y}))]})};return o||c?(0,O.jsx)(D.Fragment,{children:p()},r.id):(0,O.jsx)(ne,{id:r.id,onOpenChange:G(r.id,a),open:!!N[r.id],title:r.name,children:p},r.id)})]},e.id)})})]});if(g)return(0,O.jsx)(C,{theme:h,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Je})});let Ye=Z[0]&&(_[Z[0].def.id]?.id??Z[0].def.id),Xe=Z[0]?.def.group;return(0,O.jsxs)(e,{defaultId:Ye??null,enabled:v,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(Ge,{onChange:e=>{W.current=e,e&&Ye&&w[Xe]!==!1&&(Object.entries(N).some(([e,t])=>t&&!_[e])||(T(e=>Xe in e?e:{...e,[Xe]:!0}),P(e=>({...e,[Ye]:!0}))))}}),Je]})};export{re as DARK_WEB_ADDRESS,q as default};