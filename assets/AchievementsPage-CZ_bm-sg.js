import{An as e,Ar as t,B as n,Dn as r,En as i,G as a,K as o,Kn as s,Mr as c,On as l,Tn as u,U as d,V as f,W as p,Zt as m,_i as h,aa as g,ca as _,fi as v,gi as y,ia as b,jn as x,jr as S,kn as C,oa as w,sa as T,si as E,vi as D,wn as O,z as k}from"./index-JFZtIshA.js";var A=_(T(),1),j=v(),ee=`tens2dkwebq7ylr3x.onion`,te=b.div`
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
`,ne=b.button`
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
`,re=b.span`
  color: ${p.text};
  font-size: 0.75rem;
`,ie=b.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ae=b.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,oe=b.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,se=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,ce=b(k)`
  gap: 0.4rem;
`,le=b(k)`
  gap: 0.35rem;
`,ue=b.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,de=b.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,fe=b.span`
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
`,pe=b.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,M=b.button`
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
`,me=b(M)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,he=b.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ge=b.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,_e=b.div`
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
`,N=b.span`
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
`,ve=b.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,P=b.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,F=b(P)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,I=b.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,ye=b(I)`
  margin-left: 0.5em;
`,L={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},R=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,j.jsxs)(o?F:P,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,j.jsx)(I,{"aria-hidden":o||void 0,"aria-label":o?void 0:L[e].label,role:o?void 0:`img`,children:L[e].glyph}),a]})},z={earned:`✓`,open:`○`,hidden:`🔒`},be=b(I)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,xe=({state:e})=>(0,j.jsx)(be,{$earned:e===`earned`,"aria-hidden":`true`,children:z[e]}),Se=b.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ce=b.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,we=b(M)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Te=b.span`
  color: ${e=>e.theme.color.textMuted};
`,Ee=b.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,De=b.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Oe=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&S(e,r.id)),ke=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),B=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},V=e=>e>5?10:14,Ae=b.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${V(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,je=b.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Me=b.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ne=b.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Pe=b(M)`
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
`,Fe=b.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,H=b.span`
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
`,U=b.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,W=(e,t,n)=>{let i=r(e,t.condition);return i?`${n?i.target:Math.min(Math.floor(i.current),i.target)}/${i.target}`:null},Ie=e=>{let t=[],n={};return e.forEach(e=>{let r=D[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Le=3,Re=(e,t)=>t.filter(t=>!t.secret&&!S(e,t.id)&&c(e,t)).map(t=>({def:t,progress:r(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Le),G=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!S(t,e.id)),i=e.levels.filter(e=>S(t,e.id)).length;return(0,j.jsx)(Ae,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,j.jsx)(Me,{$state:S(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},ze=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,K=b.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,Be=b.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,Ve=b.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,q=({def:e,onOpenManual:t})=>(0,j.jsx)(E,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=S(t,e.id),o=a?null:W(t,e,!1),s=l(e);return(0,j.jsxs)(ze,{"aria-label":`${e.name} details`,children:[(0,j.jsxs)(K,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,j.jsx)(R,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:B(u(e),o,e.progressLabel)}),s&&(0,j.jsx)(R,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s}),e.details&&r&&(0,j.jsx)(q,{def:e,onOpenManual:i})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>S(t,e.id)).length;return(0,j.jsxs)(ze,{"aria-label":`${e.name} details`,children:[(0,j.jsxs)(K,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,j.jsx)(G,{entry:e,state:t}),e.levels.map((r,o)=>{let s=S(t,r.id),d=c(t,r),f=s?null:W(t,r,!1),p=!n&&l(r);return(0,j.jsxs)(Be,{"aria-label":`${e.name} level ${o+1} ${d?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,j.jsxs)(Ve,{children:[(0,j.jsx)(xe,{state:d?s?`earned`:`open`:`hidden`}),(0,j.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),d&&(0,j.jsx)(R,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:B(u(r),f,r.progressLabel)}),d&&p&&(0,j.jsx)(R,{earned:s,full:!0,kind:`reward`,label:`${r.name} reward ${s?`earned`:`pending`}`,children:p}),d&&r.details&&i&&(0,j.jsx)(q,{def:r,onOpenManual:a})]},r.id)}),n&&(0,j.jsxs)(R,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},We=({onChange:e})=>{let t=d(),n=(0,A.useRef)(e);return n.current=e,(0,A.useLayoutEffect)(()=>{n.current(t)},[t]),null},J=({game:r,onOpenManual:d,onOpenLeak:p,darkWeb:_=!1,tabletSinglePage:v=!1})=>{let{state:b,actions:T}=r,[E,k]=(0,A.useState)({}),F=(0,A.useRef)({}),[I,L]=(0,A.useState)({}),[z,be]=(0,A.useState)(null),V=(0,A.useRef)(null);(0,A.useLayoutEffect)(()=>{if(!z)return;let e=D[z.id],t=V.current?.querySelector(`[data-achievement-target="${z.id}"]`)??(e&&V.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[z]);let Ae=e=>{let t=D[e.id];k(t=>({...t,[e.group]:!0})),L(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),be({id:e.id})},[Me,Le]=(0,A.useState)(!1),ze=(e,t)=>e(e=>({...e,[t]:!e[t]})),K=(0,A.useRef)(!1),Be=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!I[e]&&(T?.recordTitleDescriptionOpened?.(),_&&t&&p?.(e)),L(t=>!n||!K.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>D[e])),[e]:!0})},Ve=(e,t=!1)=>{I[e]||(T?.recordTitleDescriptionOpened?.(),_&&t&&p?.(e)),ze(L,e)},q=w(),J=!!d&&t(b,m[`achievements section`]),Ge=new Set(s(b)),Y=h.map(e=>({...e,members:y.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===_).filter(e=>!e.reveal||t(b,e.reveal)||e.members.some(e=>c(b,e))),X=_?Y.reduce((e,t)=>e+t.members.length,0):0,Ke=_?Y.reduce((e,t)=>e+t.members.filter(e=>S(b,e.id)).length,0):0,Z=Re(b,Y.flatMap(e=>e.members)),qe=x(b),Je=Y.reduce((e,t)=>e+O(b,t.id).bonus,0),Q=Y.reduce((e,t)=>e+O(b,t.id).total,0),Ye=(0,j.jsxs)(ie,{ref:V,children:[_?(0,j.jsxs)(ae,{children:[(0,j.jsxs)(o,{title:`Dark web`,children:[(0,j.jsx)(ne,{type:`button`,onClick:()=>{T?.recordEasterEgg?.(`darkWebAddressTapped`),Le(!0)},children:ee}),(0,j.jsx)(re,{role:`status`,children:Me?`404 · Address not found.`:``}),(0,j.jsxs)(oe,{"aria-label":`secrets ${Ke} of ${X}`,children:[Ke,`/`,X,` leaks`]})]}),(0,j.jsx)(H,{$percent:X>0?Math.round(Ke/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,j.jsxs)(ae,{children:[(0,j.jsx)(o,{title:`Achievements`,children:(0,j.jsxs)(oe,{children:[(0,j.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,j.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((i(b)-1)*100),`%`]})]})}),(0,j.jsx)(H,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,j.jsxs)(ce,{"aria-label":`up next`,children:[(0,j.jsx)(de,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,j.jsxs)(Pe,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ae(e),type:`button`,children:[(0,j.jsxs)(Fe,{children:[(0,j.jsx)(`strong`,{children:e.name}),(0,j.jsxs)(U,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,j.jsx)(ge,{"aria-hidden":`true`,children:`›`})]})]}),(0,j.jsx)(H,{$percent:Math.round(t/n*100)}),(0,j.jsx)(R,{kind:`requirement`,label:`${e.name} up next details`,children:C(e)})]},e.id))]}),(0,j.jsx)(se,{"aria-label":`achievements page`,children:Y.map(t=>{let r=t.members.filter(e=>S(b,e.id)).length,i=Ge.has(t.id),a=O(b,t.id),o=Ie(t.members),s=o.length===1&&o[0].levels?o[0]:null;F.current[t.id]??=r>0&&!i;let f=_||(E[t.id]??F.current[t.id]),p=i&&!f?null:[...t.members].reverse().find(e=>S(b,e.id)),m=`${r}/${t.members.length}${i&&a.bonus>0?` · +${a.bonus} star${a.bonus===1?``:`s`}`:``}`;return(0,j.jsxs)(le,{"aria-label":`${t.name} achievement group`,children:[!_&&(0,j.jsx)(ue,{children:(0,j.jsxs)(me,{"aria-expanded":f,"aria-label":`${t.name}${p?` · ${p.name}`:``} · ${m} group`,onClick:()=>k(e=>({...e,[t.id]:!f})),type:`button`,children:[(0,j.jsx)(he,{children:t.name}),(0,j.jsxs)(fe,{children:[p&&(0,j.jsx)(pe,{"aria-label":`${t.name} latest ${p.name}`,children:p.name}),p&&(0,j.jsx)(`span`,{children:`\xA0·\xA0`}),(0,j.jsx)(U,{$color:i?q.color.good:q.color.textMuted,"aria-label":`${t.name} ${r} of ${t.members.length} earned${i?`, group complete`:``}`,style:{fontSize:`inherit`},children:m}),(0,j.jsx)(ge,{$open:f,"aria-hidden":`true`,children:`›`})]})]})}),!f&&r>0&&(0,j.jsx)(H,{$percent:Math.round(r/t.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),f&&o.map(r=>{if(r.levels){let i=r.levels.filter(e=>S(b,e.id)).length,a=r.levels.length,o=i===a,f=r.levels.find(e=>!S(b,e.id)),p=c(b,f),m=[...r.levels].reverse().find(e=>S(b,e.id))??r.levels[0],h=s?f?`Next: ${f.name}`:`All ${a} levels`:m.name,g=!s&&f&&f!==m?`Next: ${f.name}`:!s&&f?`Next`:``,_=f&&p?B(C(f),W(b,f,!1)):``,v=f&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,y=e(r.levels[0])&&r.levels.every(t=>e(t)===e(r.levels[0]))?r.levels[0]:null,x=y&&(r.levels.every(e=>l(e)===l(y))?l(y):e(y)),w=o?y?[`Each level: ${e(y)}`]:ke(r.levels.filter((e,t)=>!Oe(b,r.levels,t)).map(e).filter(Boolean)):[];return(0,j.jsx)(n,{id:r.key,onOpenChange:Be(r.key),open:!!I[r.key],title:s?t.name:r.name,children:t=>{let n=!t.wide&&t.open;return(0,j.jsxs)(_e,{$selected:t.wide&&t.open,"aria-label":`${r.name} achievement level ${i} of ${a}`,children:[(0,j.jsx)(N,{$earned:o,"aria-hidden":`true`,children:o?`✓`:s?i:`○`}),(0,j.jsxs)(ve,{$earned:i>0,style:{flex:1,minWidth:0},children:[(0,j.jsxs)(Ne,{children:[(0,j.jsx)(`span`,{style:{minWidth:0},children:(0,j.jsx)(M,{"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${h}, ${r.name} details`,"data-achievement-series":r.key,onClick:t.toggle,type:`button`,children:(0,j.jsx)(`strong`,{children:h})})}),(0,j.jsxs)(je,{children:[!n&&(0,j.jsx)(G,{compact:!0,entry:r,state:b}),!s&&!o&&(0,j.jsxs)(U,{$color:q.color.textMuted,children:[i,`/`,a]})]})]}),n&&(0,j.jsx)(G,{entry:r,state:b}),!n&&v&&(0,j.jsx)(R,{kind:`requirement`,label:`${r.name} next requirement`,children:v}),!n&&w.length>0&&(0,j.jsx)(R,{earned:!0,kind:`reward`,label:`${r.name} reward`,children:w.join(`, `)}),n&&r.levels.map((t,n)=>{let i=S(b,t.id),a=c(b,t),o=!!I[t.id],s=a?i?`earned`:`open`:`hidden`,f=i?null:W(b,t,!1),p=!y&&(o||!Oe(b,r.levels,n));return(0,j.jsxs)(Se,{"aria-label":`${r.name} level ${n+1} ${a?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,j.jsx)(Ce,{children:(0,j.jsxs)(P,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,j.jsx)(xe,{state:s}),a?(0,j.jsxs)(M,{"data-achievement-target":t.id,"aria-expanded":o,"aria-label":`${t.name} details`,onClick:()=>Ve(t.id),type:`button`,children:[n+1,`. `,t.name]}):`${n+1}. ${t.name}`,a&&t.details&&J&&(0,j.jsx)(we,{"aria-label":`${t.name} in the Manual`,onClick:()=>d(t.id),type:`button`,children:`ⓘ`}),a&&!o&&(!i||!e(t))&&(0,j.jsxs)(Te,{children:[(0,j.jsx)(ye,{"aria-label":`requirement`,role:`img`,children:`◎`}),B(C(t),f,t.progressLabel)]}),a&&!o&&i&&p&&e(t)&&(0,j.jsxs)(Ee,{role:`group`,"aria-label":`${t.name} reward earned`,children:[(0,j.jsx)(ye,{"aria-hidden":`true`,children:`🎁`}),e(t)]})]})}),a&&o&&(0,j.jsxs)(De,{children:[(0,j.jsx)(R,{full:!0,kind:`requirement`,label:`${t.name} requirement`,children:B(u(t),f,t.progressLabel)}),l(t)&&(0,j.jsx)(R,{earned:i,full:!0,kind:`reward`,label:`${t.name} reward ${i?`earned`:`pending`}`,children:l(t)})]})]},t.id)}),n&&y&&(0,j.jsxs)(R,{earned:i>0,full:!0,kind:`reward`,label:`${r.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,x]})]}),t.wide&&t.render((0,j.jsx)(Ue,{entry:r,manualOpen:J,onOpenManual:d,sharedBonus:y,sharedText:x,state:b}))]})}},r.key)}let{def:i}=r,a=S(b,i.id),o=i.secret&&!a,f=!o&&!c(b,i),p=(n=null)=>{let r=!n?.wide&&!!n?.open,s=o||f||a?null:W(b,i,!1),c=o?`???`:i.name,p=o||f?null:r?l(i):e(i),m=o||f||a&&!r&&p?``:B(r?u(i):C(i),s,i.progressLabel),h=p&&(a||r);return(0,j.jsxs)(_e,{$selected:!!(n?.wide&&n.open),"aria-label":`${c} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,j.jsx)(N,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):f?(0,j.jsx)(N,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,j.jsx)(N,{"aria-hidden":`true`,children:o?`?`:`○`}),(0,j.jsxs)(ve,{$earned:a,style:{flex:1,minWidth:0},children:[o||f?(0,j.jsx)(`strong`,{children:c}):(0,j.jsxs)(`span`,{children:[(0,j.jsx)(M,{"data-achievement-target":i.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${i.name} details`,onClick:n.toggle,type:`button`,children:(0,j.jsx)(`strong`,{children:c})}),i.details&&J&&(0,j.jsx)(we,{"aria-label":`${i.name} in the Manual`,onClick:()=>d(i.id),type:`button`,children:`ⓘ`})]}),m&&(0,j.jsx)(R,{full:r,kind:`requirement`,label:`${i.name} requirement`,children:m}),h&&(0,j.jsx)(R,{earned:a,full:r||_,kind:`reward`,label:`${i.name} reward ${a?`earned`:`pending`}`,children:p})]}),n?.wide&&n.render((0,j.jsx)(He,{def:i,groupName:t.name,manualOpen:J,onOpenManual:d,state:b}))]})};return o||f?(0,j.jsx)(A.Fragment,{children:p()},i.id):(0,j.jsx)(n,{id:i.id,onOpenChange:Be(i.id,a),open:!!I[i.id],title:i.name,children:p},i.id)})]},t.id)})})]});if(_)return(0,j.jsx)(g,{theme:a,children:(0,j.jsx)(te,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(D[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,j.jsxs)(f,{defaultId:Xe??null,enabled:v,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,j.jsx)(We,{onChange:e=>{K.current=e,e&&Xe&&E[$]!==!1&&(Object.entries(I).some(([e,t])=>t&&!D[e])||(k(e=>$ in e?e:{...e,[$]:!0}),L(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{ee as DARK_WEB_ADDRESS,J as default};