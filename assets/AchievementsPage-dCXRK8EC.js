import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Cn as t,Cr as n,Di as r,Dn as i,Ei as a,En as o,G as s,J as c,Oi as l,On as u,Qt as d,Si as f,Sn as p,Sr as m,Tn as h,U as g,W as _,Wn as v,X as y,Y as b,_a as x,_i as S,ga as C,kn as ee,ma as te,pa as w,q as T,wn as ne,wr as E}from"./index-IxVL_Eg1.js";var D=e(x(),1),O=f(),re=`tens2dkwebq7ylr3x.onion`,ie=w.div`
  background: linear-gradient(145deg, #1c122b, ${c.surface});
  border: 2px dotted ${c.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${c.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-dark-page-gap, var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))) auto calc(1.25rem + env(safe-area-inset-bottom));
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
  &:focus-visible { outline: 2px solid ${c.accent}; }
  color: ${c.textFaint};
  font-size: 0.75rem;
`,oe=w.span`
  color: ${c.text};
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
`,de=w(g)`
  gap: 0.4rem;
`,fe=w(g)`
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
`,je=(e,t,r)=>!!t[r].rewardReplaces&&t.slice(r+1).some(i=>i.rewardReplaces===t[r].rewardReplaces&&n(e,i.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),L=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},R=e=>e>5?10:14,Ne=w.span`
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
`,V=(e,t,n)=>{let r=h(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=l[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!n(e,t.id)&&E(e,t)).map(t=>({def:t,progress:h(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),H=({entry:e,state:t,compact:r})=>{let i=e.levels.find(e=>!n(t,e.id)),a=e.levels.filter(e=>n(t,e.id)).length;return(0,O.jsx)(Ne,{$compact:r,$count:e.levels.length,"aria-label":`${e.name} levels ${a} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:n(t,e.id)?`earned`:e===i?`next`:`later`},e.id))})},U=w.div`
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
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(S,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ue=({def:e,state:r,groupName:i,manualOpen:a,onOpenManual:s})=>{let c=n(r,e.id),l=c?null:V(r,e,!1),u=o(e);return(0,O.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(W,{$earned:c,children:[c?`✓ Earned`:`○ Not yet earned`,` · `,i]}),(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(t(e),l,e.progressLabel)}),u&&(0,O.jsx)(F,{earned:c,full:!0,kind:`reward`,label:`${e.name} reward ${c?`earned`:`pending`}`,children:u}),e.details&&a&&(0,O.jsx)(K,{def:e,onOpenManual:s})]})},We=({entry:e,state:r,sharedBonus:i,sharedText:a,manualOpen:s,onOpenManual:c})=>{let l=e.levels.filter(e=>n(r,e.id)).length;return(0,O.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(W,{$earned:l===e.levels.length,children:[l,`/`,e.levels.length,` levels`]}),(0,O.jsx)(H,{entry:e,state:r}),e.levels.map((a,l)=>{let u=n(r,a.id),d=E(r,a),f=u?null:V(r,a,!1),p=!i&&o(a);return(0,O.jsxs)(G,{"aria-label":`${e.name} level ${l+1} ${d?u?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(He,{children:[(0,O.jsx)(we,{state:d?u?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[l+1,`. `,a.name]})]}),d&&(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${a.name} requirement`,children:L(t(a),f,a.progressLabel)}),d&&p&&(0,O.jsx)(F,{earned:u,full:!0,kind:`reward`,label:`${a.name} reward ${u?`earned`:`pending`}`,children:p}),d&&a.details&&s&&(0,O.jsx)(K,{def:a,onOpenManual:c})]},a.id)}),i&&(0,O.jsxs)(F,{earned:l>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,a]})]})},Ge=({onChange:e})=>{let t=T(),n=(0,D.useRef)(e);return n.current=e,(0,D.useLayoutEffect)(()=>{n.current(t)},[t]),null},q=({game:e,onOpenManual:c,onOpenLeak:f,darkWeb:h=!1,tabletSinglePage:g=!1})=>{let{state:x,actions:S}=e,[w,T]=(0,D.useState)({}),M=(0,D.useRef)({}),[N,P]=(0,D.useState)({}),[I,Ce]=(0,D.useState)(null),R=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!I)return;let e=l[I.id],t=R.current?.querySelector(`[data-achievement-target="${I.id}"]`)??(e&&R.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[I]);let Ne=e=>{let t=l[e.id];T(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ce({id:e.id})},[Fe,Be]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!N[e]&&(S?.recordTitleDescriptionOpened?.(),h&&t&&f?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>l[e])),[e]:!0})},He=(e,t=!1)=>{N[e]||(S?.recordTitleDescriptionOpened?.(),h&&t&&f?.(e)),U(P,e)},K=C(),q=!!c&&m(x,d[`achievements section`]),Ke=new Set(v(x)),J=r.map(e=>({...e,members:a.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===h).filter(e=>!e.reveal||m(x,e.reveal)||e.members.some(e=>E(x,e))),Y=h?J.reduce((e,t)=>e+t.members.length,0):0,X=h?J.reduce((e,t)=>e+t.members.filter(e=>n(x,e.id)).length,0):0,Z=Ve(x,J.flatMap(e=>e.members)),qe=ee(x),Je=J.reduce((e,t)=>e+p(x,t.id).bonus,0),Q=J.reduce((e,t)=>e+p(x,t.id).total,0),Ye=(0,O.jsxs)(se,{ref:R,children:[h?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(y,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{S?.recordEasterEgg?.(`darkWebAddressTapped`),Be(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Fe?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,O.jsx)(z,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(y,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((ne(x)-1)*100),`%`]})]})}),(0,O.jsx)(z,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ne(e),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(B,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(z,{$percent:Math.round(t/n*100)}),(0,O.jsx)(F,{kind:`requirement`,label:`${e.name} up next details`,children:i(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:J.map(e=>{let r=e.members.filter(e=>n(x,e.id)).length,a=Ke.has(e.id),s=p(x,e.id),l=ze(e.members),d=l.length===1&&l[0].levels?l[0]:null;M.current[e.id]??=r>0&&!a;let f=h||(w[e.id]??M.current[e.id]),m=a&&!f?null:[...e.members].reverse().find(e=>n(x,e.id)),g=`${r}/${e.members.length}${a&&s.bonus>0?` · +${s.bonus} star${s.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${e.name} achievement group`,children:[!h&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":f,"aria-label":`${e.name}${m?` · ${m.name}`:``} · ${g} group`,onClick:()=>T(t=>({...t,[e.id]:!f})),type:`button`,children:[(0,O.jsx)(ve,{children:e.name}),(0,O.jsxs)(he,{children:[m&&(0,O.jsx)(ge,{"aria-label":`${e.name} latest ${m.name}`,children:m.name}),m&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(B,{$color:a?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${r} of ${e.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:g}),(0,O.jsx)(ye,{$open:f,"aria-hidden":`true`,children:`›`})]})]})}),!f&&r>0&&(0,O.jsx)(z,{$percent:Math.round(r/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),f&&l.map(r=>{if(r.levels){let a=r.levels.filter(e=>n(x,e.id)).length,s=r.levels.length,l=a===s,f=r.levels.find(e=>!n(x,e.id)),p=E(x,f),m=[...r.levels].reverse().find(e=>n(x,e.id))??r.levels[0],h=d?f?`Next: ${f.name}`:`All ${s} levels`:m.name,g=!d&&f&&f!==m?`Next: ${f.name}`:!d&&f?`Next`:``,v=f&&p?L(i(f),V(x,f,!1)):``,y=f&&(v||g!==`Next`)?[g,v].filter(Boolean).join(g===`Next`?`: `:` · `):null,b=u(r.levels[0])&&r.levels.every(e=>u(e)===u(r.levels[0]))?r.levels[0]:null,S=b&&(r.levels.every(e=>o(e)===o(b))?o(b):u(b)),C=l?b?[`Each level: ${u(b)}`]:Me(r.levels.filter((e,t)=>!je(x,r.levels,t)).map(u).filter(Boolean)):[];return(0,O.jsx)(_,{id:r.key,onOpenChange:G(r.key),open:!!N[r.key],title:d?e.name:r.name,children:e=>{let f=!e.wide&&e.open;return(0,O.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${r.name} achievement level ${a} of ${s}`,children:[(0,O.jsx)(A,{$earned:l,"aria-hidden":`true`,children:l?`✓`:d?a:`○`}),(0,O.jsxs)(xe,{$earned:a>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${h}, ${r.name} details`,"data-achievement-series":r.key,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:h})})}),(0,O.jsxs)(Pe,{children:[!f&&(0,O.jsx)(H,{compact:!0,entry:r,state:x}),!d&&!l&&(0,O.jsxs)(B,{$color:K.color.textMuted,children:[a,`/`,s]})]})]}),f&&(0,O.jsx)(H,{entry:r,state:x}),!f&&y&&(0,O.jsx)(F,{kind:`requirement`,label:`${r.name} next requirement`,children:y}),!f&&C.length>0&&(0,O.jsx)(F,{earned:!0,kind:`reward`,label:`${r.name} reward`,children:C.join(`, `)}),f&&r.levels.map((e,a)=>{let s=n(x,e.id),l=E(x,e),d=!!N[e.id],f=l?s?`earned`:`open`:`hidden`,p=s?null:V(x,e,!1),m=!b&&(d||!je(x,r.levels,a));return(0,O.jsxs)(Te,{"aria-label":`${r.name} level ${a+1} ${l?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(j,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:f}),l?(0,O.jsxs)(k,{"data-achievement-target":e.id,"aria-expanded":d,"aria-label":`${e.name} details`,onClick:()=>He(e.id),type:`button`,children:[a+1,`. `,e.name]}):`${a+1}. ${e.name}`,l&&e.details&&q&&(0,O.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>c(e.id),type:`button`,children:`ⓘ`}),l&&!d&&(!s||!u(e))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Se,{"aria-label":`requirement`,role:`img`,children:`◎`}),L(i(e),p,e.progressLabel)]}),l&&!d&&s&&m&&u(e)&&(0,O.jsxs)(ke,{role:`group`,"aria-label":`${e.name} reward earned`,children:[(0,O.jsx)(Se,{"aria-hidden":`true`,children:`🎁`}),u(e)]})]})}),l&&d&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(F,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(t(e),p,e.progressLabel)}),o(e)&&(0,O.jsx)(F,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:o(e)})]})]},e.id)}),f&&b&&(0,O.jsxs)(F,{earned:a>0,full:!0,kind:`reward`,label:`${r.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,O.jsx)(We,{entry:r,manualOpen:q,onOpenManual:c,sharedBonus:b,sharedText:S,state:x}))]})}},r.key)}let{def:a}=r,s=n(x,a.id),l=a.secret&&!s,f=!l&&!E(x,a),p=(n=null)=>{let r=!n?.wide&&!!n?.open,d=l||f||s?null:V(x,a,!1),p=l?`???`:a.name,m=l||f?null:r?o(a):u(a),g=l||f||s&&!r&&m?``:L(r?t(a):i(a),d,a.progressLabel),_=m&&(s||r);return(0,O.jsxs)(be,{$selected:!!(n?.wide&&n.open),"aria-label":`${p} achievement ${s?`earned`:`not yet earned`}`,children:[s?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):f?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:l?`?`:`○`}),(0,O.jsxs)(xe,{$earned:s,style:{flex:1,minWidth:0},children:[l||f?(0,O.jsx)(`strong`,{children:p}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":a.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${a.name} details`,onClick:n.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:p})}),a.details&&q&&(0,O.jsx)(De,{"aria-label":`${a.name} in the Manual`,onClick:()=>c(a.id),type:`button`,children:`ⓘ`})]}),g&&(0,O.jsx)(F,{full:r,kind:`requirement`,label:`${a.name} requirement`,children:g}),_&&(0,O.jsx)(F,{earned:s,full:r||h,kind:`reward`,label:`${a.name} reward ${s?`earned`:`pending`}`,children:m})]}),n?.wide&&n.render((0,O.jsx)(Ue,{def:a,groupName:e.name,manualOpen:q,onOpenManual:c,state:x}))]})};return l||f?(0,O.jsx)(D.Fragment,{children:p()},a.id):(0,O.jsx)(_,{id:a.id,onOpenChange:G(a.id,s),open:!!N[a.id],title:a.name,children:p},a.id)})]},e.id)})})]});if(h)return(0,O.jsx)(te,{theme:b,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(l[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,O.jsxs)(s,{defaultId:Xe??null,enabled:g,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(Ge,{onChange:e=>{W.current=e,e&&Xe&&w[$]!==!1&&(Object.entries(N).some(([e,t])=>t&&!l[e])||(T(e=>$ in e?e:{...e,[$]:!0}),P(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{re as DARK_WEB_ADDRESS,q as default};