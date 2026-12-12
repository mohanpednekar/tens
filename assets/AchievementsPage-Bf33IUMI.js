import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./react-DlmbjZJV.js";import{t as n}from"./StatCard-DVlBo_wc.js";import{Di as r,Ei as i,Ft as a,It as o,Lt as s,Mt as c,Nt as l,Pt as u,Rt as d,Ti as f,as as p,g as m,hc as h,in as g,is as _,jt as v,mc as y,n as b,os as x,pc as S,s as C}from"./PageHeader-IVTngqyB.js";import{t as ee}from"./manualReveals-Aes3RlA8.js";import{h as te,n as ne,o as w,p as T,t as re}from"./SidePanel-BUSACMPN.js";var E=e(t(),1),D=m(),ie=`tens2dkwebq7ylr3x.onion`,ae=S.div`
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
`,oe=S.button`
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
`,se=S.span`
  color: ${T.text};
  font-size: 0.75rem;
`,ce=S.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=S.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=S.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=S(n)`
  gap: 0.4rem;
`,pe=S(n)`
  gap: 0.35rem;
`,me=S.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=S.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=S.span`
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
`,_e=S.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=S.button`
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
`,ve=S(O)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,ye=S.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=S.div`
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
`,k=S.span`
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
`,xe=S.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=S.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,A=S.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=S(A)`
  margin-left: 0.5em;
`,j={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},M=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,D.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(A,{"aria-label":j[e].label,role:`img`,children:j[e].glyph}),a]}),N={earned:`✓`,open:`○`,hidden:`🔒`},P=S(A)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,D.jsx)(P,{$earned:e===`earned`,"aria-hidden":`true`,children:N[e]}),Te=S.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=S.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=S(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=S.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=S.span`
  color: ${e=>e.theme.color.good};
`,Ae=S.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&i(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),F=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,I=S.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=S.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=S.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=S.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=S(O)`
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
`,Re=S.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,L=S.span`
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
`,R=S.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,z=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=x[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!i(e,t.id)&&r(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),B=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!i(t,e.id)),a=e.levels.filter(e=>i(t,e.id)).length;return(0,D.jsx)(I,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${a} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Fe,{$state:i(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},V=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,H=S.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,U=S.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,W=S.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(C,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:o})=>{let s=i(t,e.id),l=s?null:z(t,e,!1),u=a(e);return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:s,children:[s?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(c(e),l,e.progressLabel)}),u&&(0,D.jsx)(M,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:u}),e.details&&r&&(0,D.jsx)(G,{def:e,onOpenManual:o})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:o,manualOpen:s,onOpenManual:l})=>{let u=e.levels.filter(e=>i(t,e.id)).length;return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:u===e.levels.length,children:[u,`/`,e.levels.length,` levels`]}),(0,D.jsx)(B,{entry:e,state:t}),e.levels.map((o,u)=>{let d=i(t,o.id),f=r(t,o),p=d?null:z(t,o,!1),m=!n&&a(o);return(0,D.jsxs)(U,{"aria-label":`${e.name} level ${u+1} ${f?d?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(W,{children:[(0,D.jsx)(we,{state:f?d?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[u+1,`. `,o.name]})]}),f&&(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${o.name} requirement`,children:F(c(o),p,o.progressLabel)}),f&&m&&(0,D.jsx)(M,{earned:d,full:!0,kind:`reward`,label:`${o.name} reward ${d?`earned`:`pending`}`,children:m}),f&&o.details&&s&&(0,D.jsx)(G,{def:o,onOpenManual:l})]},o.id)}),n&&(0,D.jsxs)(M,{earned:u>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,o]})]})},We=({onChange:e})=>{let t=w(),n=(0,E.useRef)(e);return n.current=e,(0,E.useLayoutEffect)(()=>{n.current(t)},[t]),null},K=({game:e,onOpenManual:t,onOpenLeak:n,darkWeb:u=!1,tabletSinglePage:m=!1})=>{let{state:S,actions:C}=e,[w,T]=(0,E.useState)({}),A=(0,E.useRef)({}),[j,N]=(0,E.useState)({}),[P,Ne]=(0,E.useState)(null),I=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!P)return;let e=x[P.id],t=I.current?.querySelector(`[data-achievement-target="${P.id}"]`)??(e&&I.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[P]);let Fe=e=>{let t=x[e.id];T(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,V]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(r,{byPlayer:i})=>{r&&i&&!j[e]&&(C?.recordTitleDescriptionOpened?.(),u&&t&&n?.(e)),N(t=>!r||!U.current?{...t,[e]:r}:{...Object.fromEntries(Object.entries(t).filter(([e])=>x[e])),[e]:!0})},G=(e,t=!1)=>{j[e]||(C?.recordTitleDescriptionOpened?.(),u&&t&&n?.(e)),H(N,e)},K=h(),q=!!t&&f(S,ee[`achievements section`]),Ge=new Set(g(S)),J=p.map(e=>({...e,members:_.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===u).filter(e=>!e.reveal||f(S,e.reveal)||e.members.some(e=>r(S,e))),Y=u?J.reduce((e,t)=>e+t.members.length,0):0,X=u?J.reduce((e,t)=>e+t.members.filter(e=>i(S,e.id)).length,0):0,Z=Ve(S,J.flatMap(e=>e.members)),Ke=d(S),qe=J.reduce((e,t)=>e+v(S,t.id).bonus,0),Q=J.reduce((e,t)=>e+v(S,t.id).total,0),Je=(0,D.jsxs)(ce,{ref:I,children:[u?(0,D.jsxs)(le,{children:[(0,D.jsxs)(b,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{C?.recordEasterEgg?.(`darkWebAddressTapped`),V(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,D.jsx)(L,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(b,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Ke} of ${Q}${qe>0?`, including ${qe} bonus`:``}`,children:[Ke,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((l(S)-1)*100),`%`]})]})}),(0,D.jsx)(L,{$percent:Q>0?Math.round(Ke/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,D.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,D.jsxs)(Re,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsxs)(R,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,D.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(L,{$percent:Math.round(t/n*100)}),(0,D.jsx)(M,{kind:`requirement`,label:`${e.name} up next details`,children:o(e)})]},e.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:J.map(e=>{let n=e.members.filter(e=>i(S,e.id)).length,l=Ge.has(e.id),d=v(S,e.id),f=ze(e.members),p=f.length===1&&f[0].levels?f[0]:null;A.current[e.id]??=n>0&&!l;let m=u||(w[e.id]??A.current[e.id]),h=l&&!m?null:[...e.members].reverse().find(e=>i(S,e.id)),g=`${n}/${e.members.length}${l&&d.bonus>0?` · +${d.bonus} star${d.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${e.name} achievement group`,children:[!u&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":m,"aria-label":`${e.name}${h?` · ${h.name}`:``} · ${g} group`,onClick:()=>T(t=>({...t,[e.id]:!m})),type:`button`,children:[(0,D.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,D.jsxs)(ge,{children:[h&&(0,D.jsx)(_e,{"aria-label":`${e.name} latest ${h.name}`,children:h.name}),h&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(R,{$color:l?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${l?`, group complete`:``}`,style:{fontSize:`inherit`},children:g}),(0,D.jsx)(ye,{$open:m,"aria-hidden":`true`,children:`›`})]})]})}),!m&&n>0&&(0,D.jsx)(L,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),m&&f.map(n=>{if(n.levels){let l=n.levels.filter(e=>i(S,e.id)).length,u=n.levels.length,d=l===u,f=n.levels.find(e=>!i(S,e.id)),m=r(S,f),h=[...n.levels].reverse().find(e=>i(S,e.id))??n.levels[0],g=p?f?`Next: ${f.name}`:`All ${u} levels`:h.name,_=!p&&f&&f!==h?`Next: ${f.name}`:!p&&f?`Next`:``,v=f&&m?F(o(f),z(S,f,!1)):``,y=f&&(v||_!==`Next`)?[_,v].filter(Boolean).join(_===`Next`?`: `:` · `):null,b=s(n.levels[0])&&n.levels.every(e=>s(e)===s(n.levels[0]))?n.levels[0]:null,x=b&&(n.levels.every(e=>a(e)===a(b))?a(b):s(b)),C=d?b?[`Each level: ${s(b)}`]:Me(n.levels.filter((e,t)=>!je(S,n.levels,t)).map(s).filter(Boolean)):[];return(0,D.jsx)(re,{id:n.key,onOpenChange:W(n.key),open:!!j[n.key],title:p?e.name:n.name,children:e=>{let f=!e.wide&&e.open;return(0,D.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${n.name} achievement level ${l} of ${u}`,children:[(0,D.jsx)(k,{$earned:d,"aria-hidden":`true`,children:d?`✓`:p?l:`○`}),(0,D.jsxs)(xe,{$earned:l>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Ie,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${g}, ${n.name} details`,"data-achievement-series":n.key,onClick:e.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:g})})}),(0,D.jsxs)(Pe,{children:[!f&&(0,D.jsx)(B,{compact:!0,entry:n,state:S}),!p&&!d&&(0,D.jsxs)(R,{$color:K.color.textMuted,children:[l,`/`,u]})]})]}),f&&(0,D.jsx)(B,{entry:n,state:S}),!f&&y&&(0,D.jsx)(M,{kind:`requirement`,label:`${n.name} next requirement`,children:y}),!f&&C.length>0&&(0,D.jsx)(M,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:C.join(`, `)}),f&&n.levels.map((e,l)=>{let u=i(S,e.id),d=r(S,e),f=!!j[e.id],p=d?u?`earned`:`open`:`hidden`,m=u?null:z(S,e,!1),h=!b&&(f||!je(S,n.levels,l));return(0,D.jsxs)(Te,{"aria-label":`${n.name} level ${l+1} ${d?u?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(Ee,{children:(0,D.jsxs)(Se,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,D.jsx)(we,{state:p}),d?(0,D.jsxs)(O,{"data-achievement-target":e.id,"aria-expanded":f,"aria-label":`${e.name} details`,onClick:()=>G(e.id),type:`button`,children:[l+1,`. `,e.name]}):`${l+1}. ${e.name}`,d&&e.details&&q&&(0,D.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,children:`ⓘ`}),d&&!f&&(!u||!s(e))&&(0,D.jsxs)(Oe,{children:[(0,D.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),F(o(e),m,e.progressLabel)]}),d&&!f&&u&&h&&s(e)&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),s(e)]})]})}),d&&f&&(0,D.jsxs)(Ae,{children:[(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(c(e),m,e.progressLabel)}),a(e)&&(0,D.jsx)(M,{earned:u,full:!0,kind:`reward`,label:`${e.name} reward ${u?`earned`:`pending`}`,children:a(e)})]})]},e.id)}),f&&b&&(0,D.jsxs)(M,{earned:l>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,x]})]}),e.wide&&e.render((0,D.jsx)(Ue,{entry:n,manualOpen:q,onOpenManual:t,sharedBonus:b,sharedText:x,state:S}))]})}},n.key)}let{def:l}=n,d=i(S,l.id),f=l.secret&&!d,m=!f&&!r(S,l),h=(n=null)=>{let r=!n?.wide&&!!n?.open,i=f||m||d?null:z(S,l,!1),p=f?`???`:l.name,h=f||m?null:r?a(l):s(l),g=f||m||d&&!r&&h?``:F(r?c(l):o(l),i,l.progressLabel),_=h&&(d||r);return(0,D.jsxs)(be,{$selected:!!(n?.wide&&n.open),"aria-label":`${p} achievement ${d?`earned`:`not yet earned`}`,children:[d?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):m?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:f?`?`:`○`}),(0,D.jsxs)(xe,{$earned:d,style:{flex:1,minWidth:0},children:[f||m?(0,D.jsx)(`strong`,{children:p}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":l.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${l.name} details`,onClick:n.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:p})}),l.details&&q&&(0,D.jsx)(De,{"aria-label":`${l.name} in the Manual`,onClick:()=>t(l.id),type:`button`,children:`ⓘ`})]}),g&&(0,D.jsx)(M,{full:r,kind:`requirement`,label:`${l.name} requirement`,children:g}),_&&(0,D.jsx)(M,{earned:d,full:r||u,kind:`reward`,label:`${l.name} reward ${d?`earned`:`pending`}`,children:h})]}),n?.wide&&n.render((0,D.jsx)(He,{def:l,groupName:e.name,manualOpen:q,onOpenManual:t,state:S}))]})};return f||m?(0,D.jsx)(E.Fragment,{children:h()},l.id):(0,D.jsx)(re,{id:l.id,onOpenChange:W(l.id,d),open:!!j[l.id],title:l.name,children:h},l.id)})]},e.id)})})]});if(u)return(0,D.jsx)(y,{theme:te,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Je})});let Ye=Z[0]&&(x[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,D.jsxs)(ne,{defaultId:Ye??null,enabled:m,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(We,{onChange:e=>{U.current=e,e&&Ye&&w[$]!==!1&&(Object.entries(j).some(([e,t])=>t&&!x[e])||(T(e=>$ in e?e:{...e,[$]:!0}),N(e=>({...e,[Ye]:!0}))))}}),Je]})};export{ie as DARK_WEB_ADDRESS,K as default};