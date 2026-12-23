import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{B as t,Cn as n,G as r,H as i,R as a,Sn as o,U as s,W as c,_i as l,_n as u,_r as d,aa as f,bn as p,ca as m,ci as h,ia as g,pi as _,qt as v,sa as y,vi as ee,vn as b,vr as x,wn as te,xn as S,yi as C,yn as ne,yr as w,z as re,zn as ie}from"./index-DPMVPhwz.js";var T=e(m(),1),E=_(),ae=`tens2dkwebq7ylr3x.onion`,oe=g.div`
  background: linear-gradient(145deg, #1c122b, ${s.surface});
  border: 2px dotted ${s.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${s.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,se=g.button`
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
  &:focus-visible { outline: 2px solid ${s.accent}; }
  color: ${s.textFaint};
  font-size: 0.75rem;
`,ce=g.span`
  color: ${s.text};
  font-size: 0.75rem;
`,le=g.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ue=g.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,de=g.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,fe=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,pe=g(a)`
  gap: 0.4rem;
`,me=g(a)`
  gap: 0.35rem;
`,he=g.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=g.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,_e=g.span`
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
`,ve=g.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,D=g.button`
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
`,ye=g(D)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,be=g.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,xe=g.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,Se=g.div`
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
`,O=g.span`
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
`,Ce=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,k=g.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,A=g(k)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,j=g.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,we=g(j)`
  margin-left: 0.5em;
`,M={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},N=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,E.jsxs)(o?A:k,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,E.jsx)(j,{"aria-hidden":o||void 0,"aria-label":o?void 0:M[e].label,role:o?void 0:`img`,children:M[e].glyph}),a]})},P={earned:`✓`,open:`○`,hidden:`🔒`},Te=g(j)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Ee=({state:e})=>(0,E.jsx)(Te,{$earned:e===`earned`,"aria-hidden":`true`,children:P[e]}),De=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Oe=g.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,ke=g(D)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Ae=g.span`
  color: ${e=>e.theme.color.textMuted};
`,je=g.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,Me=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Ne=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&x(e,r.id)),Pe=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),F=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},I=e=>e>5?10:14,Fe=g.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${I(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Ie=g.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Le=g.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Re=g.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,ze=g(D)`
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
`,Be=g.span`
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
`,z=(e,t,n)=>{let r=p(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Ve=e=>{let t=[],n={};return e.forEach(e=>{let r=C[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},He=3,Ue=(e,t)=>t.filter(t=>!t.secret&&!x(e,t.id)&&w(e,t)).map(t=>({def:t,progress:p(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,He),B=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!x(t,e.id)),i=e.levels.filter(e=>x(t,e.id)).length;return(0,E.jsx)(Fe,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,E.jsx)(Le,{$state:x(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},V=g.div`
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
`,We=g.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,W=({def:e,onOpenManual:t})=>(0,E.jsx)(h,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ge=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=x(t,e.id),o=a?null:z(t,e,!1),s=S(e);return(0,E.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,E.jsxs)(H,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,E.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(b(e),o,e.progressLabel)}),s&&(0,E.jsx)(N,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s}),e.details&&r&&(0,E.jsx)(W,{def:e,onOpenManual:i})]})},Ke=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>x(t,e.id)).length;return(0,E.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,E.jsxs)(H,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,E.jsx)(B,{entry:e,state:t}),e.levels.map((r,o)=>{let s=x(t,r.id),c=w(t,r),l=s?null:z(t,r,!1),u=!n&&S(r);return(0,E.jsxs)(U,{"aria-label":`${e.name} level ${o+1} ${c?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,E.jsxs)(We,{children:[(0,E.jsx)(Ee,{state:c?s?`earned`:`open`:`hidden`}),(0,E.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),c&&(0,E.jsx)(N,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:F(b(r),l,r.progressLabel)}),c&&u&&(0,E.jsx)(N,{earned:s,full:!0,kind:`reward`,label:`${r.name} reward ${s?`earned`:`pending`}`,children:u}),c&&r.details&&i&&(0,E.jsx)(W,{def:r,onOpenManual:a})]},r.id)}),n&&(0,E.jsxs)(N,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},qe=({onChange:e})=>{let t=i(),n=(0,T.useRef)(e);return n.current=e,(0,T.useLayoutEffect)(()=>{n.current(t)},[t]),null},G=({game:e,onOpenManual:i,onOpenLeak:a,darkWeb:s=!1,tabletSinglePage:p=!1})=>{let{state:m,actions:h}=e,[g,_]=(0,T.useState)({}),A=(0,T.useRef)({}),[j,M]=(0,T.useState)({}),[P,Te]=(0,T.useState)(null),I=(0,T.useRef)(null);(0,T.useLayoutEffect)(()=>{if(!P)return;let e=C[P.id],t=I.current?.querySelector(`[data-achievement-target="${P.id}"]`)??(e&&I.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[P]);let Fe=e=>{let t=C[e.id];_(t=>({...t,[e.group]:!0})),M(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Te({id:e.id})},[Le,He]=(0,T.useState)(!1),V=(e,t)=>e(e=>({...e,[t]:!e[t]})),H=(0,T.useRef)(!1),U=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!j[e]&&(h?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),M(t=>!n||!H.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>C[e])),[e]:!0})},We=(e,t=!1)=>{j[e]||(h?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),V(M,e)},W=y(),G=!!i&&d(m,v[`achievements section`]),Je=new Set(ie(m)),K=ee.map(e=>({...e,members:l.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===s).filter(e=>!e.reveal||d(m,e.reveal)||e.members.some(e=>w(m,e))),q=s?K.reduce((e,t)=>e+t.members.length,0):0,J=s?K.reduce((e,t)=>e+t.members.filter(e=>x(m,e.id)).length,0):0,Y=Ue(m,K.flatMap(e=>e.members)),X=te(m),Ye=K.reduce((e,t)=>e+u(m,t.id).bonus,0),Z=K.reduce((e,t)=>e+u(m,t.id).total,0),Xe=(0,E.jsxs)(le,{ref:I,children:[s?(0,E.jsxs)(ue,{children:[(0,E.jsxs)(r,{title:`Dark web`,children:[(0,E.jsx)(se,{type:`button`,onClick:()=>{h?.recordEasterEgg?.(`darkWebAddressTapped`),He(!0)},children:ae}),(0,E.jsx)(ce,{role:`status`,children:Le?`404 · Address not found.`:``}),(0,E.jsxs)(de,{"aria-label":`secrets ${J} of ${q}`,children:[J,`/`,q,` leaks`]})]}),(0,E.jsx)(L,{$percent:q>0?Math.round(J/q*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,E.jsxs)(ue,{children:[(0,E.jsx)(r,{title:`Achievements`,children:(0,E.jsxs)(de,{children:[(0,E.jsxs)(`span`,{"aria-label":`total stars ${X} of ${Z}${Ye>0?`, including ${Ye} bonus`:``}`,children:[X,`/`,Z,` stars`]}),` · `,(0,E.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((ne(m)-1)*100),`%`]})]})}),(0,E.jsx)(L,{$percent:Z>0?Math.round(X/Z*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Y.length>0&&(0,E.jsxs)(pe,{"aria-label":`up next`,children:[(0,E.jsx)(ge,{children:`Up next`}),Y.map(({def:e,current:t,target:n})=>(0,E.jsxs)(ze,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,E.jsxs)(Be,{children:[(0,E.jsx)(`strong`,{children:e.name}),(0,E.jsxs)(R,{$color:W.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,E.jsx)(xe,{"aria-hidden":`true`,children:`›`})]})]}),(0,E.jsx)(L,{$percent:Math.round(t/n*100)}),(0,E.jsx)(N,{kind:`requirement`,label:`${e.name} up next details`,children:o(e)})]},e.id))]}),(0,E.jsx)(fe,{"aria-label":`achievements page`,children:K.map(e=>{let t=e.members.filter(e=>x(m,e.id)).length,r=Je.has(e.id),a=u(m,e.id),c=Ve(e.members),l=c.length===1&&c[0].levels?c[0]:null;A.current[e.id]??=t>0&&!r;let d=s||(g[e.id]??A.current[e.id]),f=r&&!d?null:[...e.members].reverse().find(e=>x(m,e.id)),p=`${t}/${e.members.length}${r&&a.bonus>0?` · +${a.bonus} star${a.bonus===1?``:`s`}`:``}`;return(0,E.jsxs)(me,{"aria-label":`${e.name} achievement group`,children:[!s&&(0,E.jsx)(he,{children:(0,E.jsxs)(ye,{"aria-expanded":d,"aria-label":`${e.name}${f?` · ${f.name}`:``} · ${p} group`,onClick:()=>_(t=>({...t,[e.id]:!d})),type:`button`,children:[(0,E.jsx)(be,{children:e.name}),(0,E.jsxs)(_e,{children:[f&&(0,E.jsx)(ve,{"aria-label":`${e.name} latest ${f.name}`,children:f.name}),f&&(0,E.jsx)(`span`,{children:`\xA0·\xA0`}),(0,E.jsx)(R,{$color:r?W.color.good:W.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:p}),(0,E.jsx)(xe,{$open:d,"aria-hidden":`true`,children:`›`})]})]})}),!d&&t>0&&(0,E.jsx)(L,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),d&&c.map(t=>{if(t.levels){let r=t.levels.filter(e=>x(m,e.id)).length,a=t.levels.length,s=r===a,c=t.levels.find(e=>!x(m,e.id)),u=w(m,c),d=[...t.levels].reverse().find(e=>x(m,e.id))??t.levels[0],f=l?c?`Next: ${c.name}`:`All ${a} levels`:d.name,p=!l&&c&&c!==d?`Next: ${c.name}`:!l&&c?`Next`:``,h=c&&u?F(o(c),z(m,c,!1)):``,g=c&&(h||p!==`Next`)?[p,h].filter(Boolean).join(p===`Next`?`: `:` · `):null,_=n(t.levels[0])&&t.levels.every(e=>n(e)===n(t.levels[0]))?t.levels[0]:null,v=_&&(t.levels.every(e=>S(e)===S(_))?S(_):n(_)),y=s?_?[`Each level: ${n(_)}`]:Pe(t.levels.filter((e,n)=>!Ne(m,t.levels,n)).map(n).filter(Boolean)):[];return(0,E.jsx)(re,{id:t.key,onOpenChange:U(t.key),open:!!j[t.key],title:l?e.name:t.name,children:e=>{let c=!e.wide&&e.open;return(0,E.jsxs)(Se,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${r} of ${a}`,children:[(0,E.jsx)(O,{$earned:s,"aria-hidden":`true`,children:s?`✓`:l?r:`○`}),(0,E.jsxs)(Ce,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,E.jsxs)(Re,{children:[(0,E.jsx)(`span`,{style:{minWidth:0},children:(0,E.jsx)(D,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${f}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,E.jsx)(`strong`,{children:f})})}),(0,E.jsxs)(Ie,{children:[!c&&(0,E.jsx)(B,{compact:!0,entry:t,state:m}),!l&&!s&&(0,E.jsxs)(R,{$color:W.color.textMuted,children:[r,`/`,a]})]})]}),c&&(0,E.jsx)(B,{entry:t,state:m}),!c&&g&&(0,E.jsx)(N,{kind:`requirement`,label:`${t.name} next requirement`,children:g}),!c&&y.length>0&&(0,E.jsx)(N,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:y.join(`, `)}),c&&t.levels.map((e,r)=>{let a=x(m,e.id),s=w(m,e),c=!!j[e.id],l=s?a?`earned`:`open`:`hidden`,u=a?null:z(m,e,!1),d=!_&&(c||!Ne(m,t.levels,r));return(0,E.jsxs)(De,{"aria-label":`${t.name} level ${r+1} ${s?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,E.jsx)(Oe,{children:(0,E.jsxs)(k,{$oneLine:!0,style:{color:W.color.text,minWidth:0},children:[(0,E.jsx)(Ee,{state:l}),s?(0,E.jsxs)(D,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>We(e.id),type:`button`,children:[r+1,`. `,e.name]}):`${r+1}. ${e.name}`,s&&e.details&&G&&(0,E.jsx)(ke,{"aria-label":`${e.name} in the Manual`,onClick:()=>i(e.id),type:`button`,children:`ⓘ`}),s&&!c&&(!a||!n(e))&&(0,E.jsxs)(Ae,{children:[(0,E.jsx)(we,{"aria-label":`requirement`,role:`img`,children:`◎`}),F(o(e),u,e.progressLabel)]}),s&&!c&&a&&d&&n(e)&&(0,E.jsxs)(je,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,E.jsx)(we,{"aria-hidden":`true`,children:`🎁`}),n(e)]})]})}),s&&c&&(0,E.jsxs)(Me,{children:[(0,E.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(b(e),u,e.progressLabel)}),S(e)&&(0,E.jsx)(N,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:S(e)})]})]},e.id)}),c&&_&&(0,E.jsxs)(N,{earned:r>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,v]})]}),e.wide&&e.render((0,E.jsx)(Ke,{entry:t,manualOpen:G,onOpenManual:i,sharedBonus:_,sharedText:v,state:m}))]})}},t.key)}let{def:r}=t,a=x(m,r.id),c=r.secret&&!a,u=!c&&!w(m,r),d=(t=null)=>{let l=!t?.wide&&!!t?.open,d=c||u||a?null:z(m,r,!1),f=c?`???`:r.name,p=c||u?null:l?S(r):n(r),h=c||u||a&&!l&&p?``:F(l?b(r):o(r),d,r.progressLabel),g=p&&(a||l);return(0,E.jsxs)(Se,{$selected:!!(t?.wide&&t.open),"aria-label":`${f} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,E.jsx)(O,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):u?(0,E.jsx)(O,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,E.jsx)(O,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,E.jsxs)(Ce,{$earned:a,style:{flex:1,minWidth:0},children:[c||u?(0,E.jsx)(`strong`,{children:f}):(0,E.jsxs)(`span`,{children:[(0,E.jsx)(D,{"data-achievement-target":r.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${r.name} details`,onClick:t.toggle,type:`button`,children:(0,E.jsx)(`strong`,{children:f})}),r.details&&G&&(0,E.jsx)(ke,{"aria-label":`${r.name} in the Manual`,onClick:()=>i(r.id),type:`button`,children:`ⓘ`})]}),h&&(0,E.jsx)(N,{full:l,kind:`requirement`,label:`${r.name} requirement`,children:h}),g&&(0,E.jsx)(N,{earned:a,full:l||s,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:p})]}),t?.wide&&t.render((0,E.jsx)(Ge,{def:r,groupName:e.name,manualOpen:G,onOpenManual:i,state:m}))]})};return c||u?(0,E.jsx)(T.Fragment,{children:d()},r.id):(0,E.jsx)(re,{id:r.id,onOpenChange:U(r.id,a),open:!!j[r.id],title:r.name,children:d},r.id)})]},e.id)})})]});if(s)return(0,E.jsx)(f,{theme:c,children:(0,E.jsx)(oe,{"data-dark-web-frame":!0,children:Xe})});let Q=Y[0]&&(C[Y[0].def.id]?.id??Y[0].def.id),$=Y[0]?.def.group;return(0,E.jsxs)(t,{defaultId:Q??null,enabled:p,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,E.jsx)(qe,{onChange:e=>{H.current=e,e&&Q&&g[$]!==!1&&(Object.entries(j).some(([e,t])=>t&&!C[e])||(_(e=>$ in e?e:{...e,[$]:!0}),M(e=>({...e,[Q]:!0}))))}}),Xe]})};export{ae as DARK_WEB_ADDRESS,G as default};