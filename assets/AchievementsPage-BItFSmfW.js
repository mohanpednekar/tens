import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{B as t,Cn as n,G as r,H as i,R as a,Sn as o,U as s,W as c,_n as l,_r as u,aa as d,ai as f,bn as p,gi as m,hi as h,ia as g,mi as _,na as v,qt as y,ta as b,ui as x,vn as S,vr as C,wn as ee,xn as w,yn as te,yr as T,z as ne,zn as re}from"./index-BuUUtBJk.js";var E=e(d(),1),D=x(),ie=`tens2dkwebq7ylr3x.onion`,ae=b.div`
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
`,oe=b.button`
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
`,se=b.span`
  color: ${s.text};
  font-size: 0.75rem;
`,ce=b.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=b.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=b.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=b(a)`
  gap: 0.4rem;
`,pe=b(a)`
  gap: 0.35rem;
`,me=b.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=b.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=b.span`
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
`,_e=b.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=b.button`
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
`,ve=b(O)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ye=b.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,be=b.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,xe=b.div`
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
`,k=b.span`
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
`,Se=b.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,A=b.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=b(A)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,M=b.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=b(M)`
  margin-left: 0.5em;
`,N={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},P=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,D.jsxs)(o?j:A,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(M,{"aria-hidden":o||void 0,"aria-label":o?void 0:N[e].label,role:o?void 0:`img`,children:N[e].glyph}),a]})},F={earned:`✓`,open:`○`,hidden:`🔒`},we=b(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Te=({state:e})=>(0,D.jsx)(we,{$earned:e===`earned`,"aria-hidden":`true`,children:F[e]}),Ee=b.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,De=b.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Oe=b(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,ke=b.span`
  color: ${e=>e.theme.color.textMuted};
`,Ae=b.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,je=b.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Me=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&C(e,r.id)),Ne=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},L=e=>e>5?10:14,Pe=b.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${L(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Fe=b.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ie=b.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Le=b.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Re=b(O)`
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
`,ze=b.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=b.span`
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
`,z=b.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=p(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Be=e=>{let t=[],n={};return e.forEach(e=>{let r=m[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Ve=3,He=(e,t)=>t.filter(t=>!t.secret&&!C(e,t.id)&&T(e,t)).map(t=>({def:t,progress:p(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Ve),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!C(t,e.id)),i=e.levels.filter(e=>C(t,e.id)).length;return(0,D.jsx)(Pe,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Ie,{$state:C(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=b.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,Ue=b.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(f,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),We=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=C(t,e.id),o=a?null:B(t,e,!1),s=w(e);return(0,D.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(U,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(S(e),o,e.progressLabel)}),s&&(0,D.jsx)(P,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s}),e.details&&r&&(0,D.jsx)(G,{def:e,onOpenManual:i})]})},Ge=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>C(t,e.id)).length;return(0,D.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(U,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,D.jsx)(V,{entry:e,state:t}),e.levels.map((r,o)=>{let s=C(t,r.id),c=T(t,r),l=s?null:B(t,r,!1),u=!n&&w(r);return(0,D.jsxs)(W,{"aria-label":`${e.name} level ${o+1} ${c?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(Ue,{children:[(0,D.jsx)(Te,{state:c?s?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),c&&(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:I(S(r),l,r.progressLabel)}),c&&u&&(0,D.jsx)(P,{earned:s,full:!0,kind:`reward`,label:`${r.name} reward ${s?`earned`:`pending`}`,children:u}),c&&r.details&&i&&(0,D.jsx)(G,{def:r,onOpenManual:a})]},r.id)}),n&&(0,D.jsxs)(P,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Ke=({onChange:e})=>{let t=i(),n=(0,E.useRef)(e);return n.current=e,(0,E.useLayoutEffect)(()=>{n.current(t)},[t]),null},K=({game:e,onOpenManual:i,onOpenLeak:a,darkWeb:s=!1,tabletSinglePage:d=!1})=>{let{state:f,actions:p}=e,[b,x]=(0,E.useState)({}),j=(0,E.useRef)({}),[M,N]=(0,E.useState)({}),[F,we]=(0,E.useState)(null),L=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!F)return;let e=m[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Pe=e=>{let t=m[e.id];x(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),we({id:e.id})},[Ie,Ve]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!M[e]&&(p?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),N(t=>!n||!U.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>m[e])),[e]:!0})},Ue=(e,t=!1)=>{M[e]||(p?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),H(N,e)},G=g(),K=!!i&&u(f,y[`achievements section`]),qe=new Set(re(f)),q=h.map(e=>({...e,members:_.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===s).filter(e=>!e.reveal||u(f,e.reveal)||e.members.some(e=>T(f,e))),J=s?q.reduce((e,t)=>e+t.members.length,0):0,Y=s?q.reduce((e,t)=>e+t.members.filter(e=>C(f,e.id)).length,0):0,X=He(f,q.flatMap(e=>e.members)),Z=ee(f),Je=q.reduce((e,t)=>e+l(f,t.id).bonus,0),Q=q.reduce((e,t)=>e+l(f,t.id).total,0),Ye=(0,D.jsxs)(ce,{ref:L,children:[s?(0,D.jsxs)(le,{children:[(0,D.jsxs)(r,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{p?.recordEasterEgg?.(`darkWebAddressTapped`),Ve(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Ie?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${Y} of ${J}`,children:[Y,`/`,J,` leaks`]})]}),(0,D.jsx)(R,{$percent:J>0?Math.round(Y/J*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(r,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[Z,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((te(f)-1)*100),`%`]})]})}),(0,D.jsx)(R,{$percent:Q>0?Math.round(Z/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),X.map(({def:e,current:t,target:n})=>(0,D.jsxs)(Re,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Pe(e),type:`button`,children:[(0,D.jsxs)(ze,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsxs)(z,{$color:G.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,D.jsx)(be,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(R,{$percent:Math.round(t/n*100)}),(0,D.jsx)(P,{kind:`requirement`,label:`${e.name} up next details`,children:o(e)})]},e.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:q.map(e=>{let t=e.members.filter(e=>C(f,e.id)).length,r=qe.has(e.id),a=l(f,e.id),c=Be(e.members),u=c.length===1&&c[0].levels?c[0]:null;j.current[e.id]??=t>0&&!r;let d=s||(b[e.id]??j.current[e.id]),p=r&&!d?null:[...e.members].reverse().find(e=>C(f,e.id)),m=`${t}/${e.members.length}${r&&a.bonus>0?` · +${a.bonus} star${a.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${e.name} achievement group`,children:[!s&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":d,"aria-label":`${e.name}${p?` · ${p.name}`:``} · ${m} group`,onClick:()=>x(t=>({...t,[e.id]:!d})),type:`button`,children:[(0,D.jsx)(ye,{children:e.name}),(0,D.jsxs)(ge,{children:[p&&(0,D.jsx)(_e,{"aria-label":`${e.name} latest ${p.name}`,children:p.name}),p&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(z,{$color:r?G.color.good:G.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:m}),(0,D.jsx)(be,{$open:d,"aria-hidden":`true`,children:`›`})]})]})}),!d&&t>0&&(0,D.jsx)(R,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),d&&c.map(t=>{if(t.levels){let r=t.levels.filter(e=>C(f,e.id)).length,a=t.levels.length,s=r===a,c=t.levels.find(e=>!C(f,e.id)),l=T(f,c),d=[...t.levels].reverse().find(e=>C(f,e.id))??t.levels[0],p=u?c?`Next: ${c.name}`:`All ${a} levels`:d.name,m=!u&&c&&c!==d?`Next: ${c.name}`:!u&&c?`Next`:``,h=c&&l?I(o(c),B(f,c,!1)):``,g=c&&(h||m!==`Next`)?[m,h].filter(Boolean).join(m===`Next`?`: `:` · `):null,_=n(t.levels[0])&&t.levels.every(e=>n(e)===n(t.levels[0]))?t.levels[0]:null,v=_&&(t.levels.every(e=>w(e)===w(_))?w(_):n(_)),y=s?_?[`Each level: ${n(_)}`]:Ne(t.levels.filter((e,n)=>!Me(f,t.levels,n)).map(n).filter(Boolean)):[];return(0,D.jsx)(ne,{id:t.key,onOpenChange:W(t.key),open:!!M[t.key],title:u?e.name:t.name,children:e=>{let c=!e.wide&&e.open;return(0,D.jsxs)(xe,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${r} of ${a}`,children:[(0,D.jsx)(k,{$earned:s,"aria-hidden":`true`,children:s?`✓`:u?r:`○`}),(0,D.jsxs)(Se,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Le,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${p}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:p})})}),(0,D.jsxs)(Fe,{children:[!c&&(0,D.jsx)(V,{compact:!0,entry:t,state:f}),!u&&!s&&(0,D.jsxs)(z,{$color:G.color.textMuted,children:[r,`/`,a]})]})]}),c&&(0,D.jsx)(V,{entry:t,state:f}),!c&&g&&(0,D.jsx)(P,{kind:`requirement`,label:`${t.name} next requirement`,children:g}),!c&&y.length>0&&(0,D.jsx)(P,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:y.join(`, `)}),c&&t.levels.map((e,r)=>{let a=C(f,e.id),s=T(f,e),c=!!M[e.id],l=s?a?`earned`:`open`:`hidden`,u=a?null:B(f,e,!1),d=!_&&(c||!Me(f,t.levels,r));return(0,D.jsxs)(Ee,{"aria-label":`${t.name} level ${r+1} ${s?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(De,{children:(0,D.jsxs)(A,{$oneLine:!0,style:{color:G.color.text,minWidth:0},children:[(0,D.jsx)(Te,{state:l}),s?(0,D.jsxs)(O,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>Ue(e.id),type:`button`,children:[r+1,`. `,e.name]}):`${r+1}. ${e.name}`,s&&e.details&&K&&(0,D.jsx)(Oe,{"aria-label":`${e.name} in the Manual`,onClick:()=>i(e.id),type:`button`,children:`ⓘ`}),s&&!c&&(!a||!n(e))&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(o(e),u,e.progressLabel)]}),s&&!c&&a&&d&&n(e)&&(0,D.jsxs)(Ae,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,D.jsx)(Ce,{"aria-hidden":`true`,children:`🎁`}),n(e)]})]})}),s&&c&&(0,D.jsxs)(je,{children:[(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(S(e),u,e.progressLabel)}),w(e)&&(0,D.jsx)(P,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:w(e)})]})]},e.id)}),c&&_&&(0,D.jsxs)(P,{earned:r>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,v]})]}),e.wide&&e.render((0,D.jsx)(Ge,{entry:t,manualOpen:K,onOpenManual:i,sharedBonus:_,sharedText:v,state:f}))]})}},t.key)}let{def:r}=t,a=C(f,r.id),c=r.secret&&!a,l=!c&&!T(f,r),d=(t=null)=>{let u=!t?.wide&&!!t?.open,d=c||l||a?null:B(f,r,!1),p=c?`???`:r.name,m=c||l?null:u?w(r):n(r),h=c||l||a&&!u&&m?``:I(u?S(r):o(r),d,r.progressLabel),g=m&&(a||u);return(0,D.jsxs)(xe,{$selected:!!(t?.wide&&t.open),"aria-label":`${p} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,D.jsxs)(Se,{$earned:a,style:{flex:1,minWidth:0},children:[c||l?(0,D.jsx)(`strong`,{children:p}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":r.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${r.name} details`,onClick:t.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:p})}),r.details&&K&&(0,D.jsx)(Oe,{"aria-label":`${r.name} in the Manual`,onClick:()=>i(r.id),type:`button`,children:`ⓘ`})]}),h&&(0,D.jsx)(P,{full:u,kind:`requirement`,label:`${r.name} requirement`,children:h}),g&&(0,D.jsx)(P,{earned:a,full:u||s,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:m})]}),t?.wide&&t.render((0,D.jsx)(We,{def:r,groupName:e.name,manualOpen:K,onOpenManual:i,state:f}))]})};return c||l?(0,D.jsx)(E.Fragment,{children:d()},r.id):(0,D.jsx)(ne,{id:r.id,onOpenChange:W(r.id,a),open:!!M[r.id],title:r.name,children:d},r.id)})]},e.id)})})]});if(s)return(0,D.jsx)(v,{theme:c,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Ye})});let Xe=X[0]&&(m[X[0].def.id]?.id??X[0].def.id),$=X[0]?.def.group;return(0,D.jsxs)(t,{defaultId:Xe??null,enabled:d,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(Ke,{onChange:e=>{U.current=e,e&&Xe&&b[$]!==!1&&(Object.entries(M).some(([e,t])=>t&&!m[e])||(x(e=>$ in e?e:{...e,[$]:!0}),N(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{ie as DARK_WEB_ADDRESS,K as default};