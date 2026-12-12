import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./react-DlmbjZJV.js";import{t as n}from"./StatCard-C3FBESF7.js";import{Cn as r,Dn as i,En as a,Gc as o,Is as s,Kc as c,Ls as l,On as u,Q as d,Rs as f,Sn as p,Tn as m,Yn as h,da as g,fa as _,kn as v,n as y,qc as b,st as x,ua as S,wn as C}from"./PageHeader-CgVLdqbS.js";import{t as ee}from"./manualReveals-Aes3RlA8.js";import{h as te,n as ne,o as w,p as T,t as re}from"./SidePanel-BfcXm-TI.js";var E=e(t(),1),D=x(),ie=`tens2dkwebq7ylr3x.onion`,ae=o.div`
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
`,oe=o.button`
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
`,se=o.span`
  color: ${T.text};
  font-size: 0.75rem;
`,ce=o.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=o.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=o.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=o.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=o(n)`
  gap: 0.4rem;
`,pe=o(n)`
  gap: 0.35rem;
`,me=o.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=o.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=o.span`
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
`,_e=o.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=o.button`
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
`,ve=o(O)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,ye=o.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=o.div`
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
`,k=o.span`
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
`,xe=o.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=o.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,A=o.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=o(A)`
  margin-left: 0.5em;
`,j={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},M=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,D.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(A,{"aria-label":j[e].label,role:`img`,children:j[e].glyph}),a]}),N={earned:`✓`,open:`○`,hidden:`🔒`},P=o(A)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,D.jsx)(P,{$earned:e===`earned`,"aria-hidden":`true`,children:N[e]}),Te=o.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=o.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=o(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=o.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=o.span`
  color: ${e=>e.theme.color.good};
`,Ae=o.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&g(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),F=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,I=o.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=o.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=o.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=o.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=o(O)`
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
`,Re=o.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,L=o.span`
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
`,R=o.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,z=(e,t,n)=>{let r=m(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=f[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!g(e,t.id)&&_(e,t)).map(t=>({def:t,progress:m(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),B=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!g(t,e.id)),i=e.levels.filter(e=>g(t,e.id)).length;return(0,D.jsx)(I,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Fe,{$state:g(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},V=o.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,H=o.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,U=o.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,W=o.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(d,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:i,onOpenManual:o})=>{let s=g(t,e.id),c=s?null:z(t,e,!1),l=a(e);return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:s,children:[s?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(r(e),c,e.progressLabel)}),l&&(0,D.jsx)(M,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:l}),e.details&&i&&(0,D.jsx)(G,{def:e,onOpenManual:o})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:i,manualOpen:o,onOpenManual:s})=>{let c=e.levels.filter(e=>g(t,e.id)).length;return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,D.jsx)(B,{entry:e,state:t}),e.levels.map((i,c)=>{let l=g(t,i.id),u=_(t,i),d=l?null:z(t,i,!1),f=!n&&a(i);return(0,D.jsxs)(U,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(W,{children:[(0,D.jsx)(we,{state:u?l?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[c+1,`. `,i.name]})]}),u&&(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${i.name} requirement`,children:F(r(i),d,i.progressLabel)}),u&&f&&(0,D.jsx)(M,{earned:l,full:!0,kind:`reward`,label:`${i.name} reward ${l?`earned`:`pending`}`,children:f}),u&&i.details&&o&&(0,D.jsx)(G,{def:i,onOpenManual:s})]},i.id)}),n&&(0,D.jsxs)(M,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,i]})]})},We=({onChange:e})=>{let t=w(),n=(0,E.useRef)(e);return n.current=e,(0,E.useLayoutEffect)(()=>{n.current(t)},[t]),null},K=({game:e,onOpenManual:t,onOpenLeak:n,darkWeb:o=!1,tabletSinglePage:d=!1})=>{let{state:m,actions:x}=e,[w,T]=(0,E.useState)({}),A=(0,E.useRef)({}),[j,N]=(0,E.useState)({}),[P,Ne]=(0,E.useState)(null),I=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!P)return;let e=f[P.id],t=I.current?.querySelector(`[data-achievement-target="${P.id}"]`)??(e&&I.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[P]);let Fe=e=>{let t=f[e.id];T(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,V]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(r,{byPlayer:i})=>{r&&i&&!j[e]&&(x?.recordTitleDescriptionOpened?.(),o&&t&&n?.(e)),N(t=>!r||!U.current?{...t,[e]:r}:{...Object.fromEntries(Object.entries(t).filter(([e])=>f[e])),[e]:!0})},G=(e,t=!1)=>{j[e]||(x?.recordTitleDescriptionOpened?.(),o&&t&&n?.(e)),H(N,e)},K=b(),q=!!t&&S(m,ee[`achievements section`]),Ge=new Set(h(m)),J=l.map(e=>({...e,members:s.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===o).filter(e=>!e.reveal||S(m,e.reveal)||e.members.some(e=>_(m,e))),Y=o?J.reduce((e,t)=>e+t.members.length,0):0,X=o?J.reduce((e,t)=>e+t.members.filter(e=>g(m,e.id)).length,0):0,Z=Ve(m,J.flatMap(e=>e.members)),Ke=v(m),qe=J.reduce((e,t)=>e+p(m,t.id).bonus,0),Q=J.reduce((e,t)=>e+p(m,t.id).total,0),Je=(0,D.jsxs)(ce,{ref:I,children:[o?(0,D.jsxs)(le,{children:[(0,D.jsxs)(y,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{x?.recordEasterEgg?.(`darkWebAddressTapped`),V(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,D.jsx)(L,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(y,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Ke} of ${Q}${qe>0?`, including ${qe} bonus`:``}`,children:[Ke,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((C(m)-1)*100),`%`]})]})}),(0,D.jsx)(L,{$percent:Q>0?Math.round(Ke/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,D.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,D.jsxs)(Re,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsxs)(R,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,D.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(L,{$percent:Math.round(t/n*100)}),(0,D.jsx)(M,{kind:`requirement`,label:`${e.name} up next details`,children:i(e)})]},e.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:J.map(e=>{let n=e.members.filter(e=>g(m,e.id)).length,s=Ge.has(e.id),c=p(m,e.id),l=ze(e.members),d=l.length===1&&l[0].levels?l[0]:null;A.current[e.id]??=n>0&&!s;let f=o||(w[e.id]??A.current[e.id]),h=s&&!f?null:[...e.members].reverse().find(e=>g(m,e.id)),v=`${n}/${e.members.length}${s&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${e.name} achievement group`,children:[!o&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":f,"aria-label":`${e.name}${h?` · ${h.name}`:``} · ${v} group`,onClick:()=>T(t=>({...t,[e.id]:!f})),type:`button`,children:[(0,D.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,D.jsxs)(ge,{children:[h&&(0,D.jsx)(_e,{"aria-label":`${e.name} latest ${h.name}`,children:h.name}),h&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(R,{$color:s?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${s?`, group complete`:``}`,style:{fontSize:`inherit`},children:v}),(0,D.jsx)(ye,{$open:f,"aria-hidden":`true`,children:`›`})]})]})}),!f&&n>0&&(0,D.jsx)(L,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),f&&l.map(n=>{if(n.levels){let o=n.levels.filter(e=>g(m,e.id)).length,s=n.levels.length,c=o===s,l=n.levels.find(e=>!g(m,e.id)),f=_(m,l),p=[...n.levels].reverse().find(e=>g(m,e.id))??n.levels[0],h=d?l?`Next: ${l.name}`:`All ${s} levels`:p.name,v=!d&&l&&l!==p?`Next: ${l.name}`:!d&&l?`Next`:``,y=l&&f?F(i(l),z(m,l,!1)):``,b=l&&(y||v!==`Next`)?[v,y].filter(Boolean).join(v===`Next`?`: `:` · `):null,x=u(n.levels[0])&&n.levels.every(e=>u(e)===u(n.levels[0]))?n.levels[0]:null,S=x&&(n.levels.every(e=>a(e)===a(x))?a(x):u(x)),C=c?x?[`Each level: ${u(x)}`]:Me(n.levels.filter((e,t)=>!je(m,n.levels,t)).map(u).filter(Boolean)):[];return(0,D.jsx)(re,{id:n.key,onOpenChange:W(n.key),open:!!j[n.key],title:d?e.name:n.name,children:e=>{let l=!e.wide&&e.open;return(0,D.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${n.name} achievement level ${o} of ${s}`,children:[(0,D.jsx)(k,{$earned:c,"aria-hidden":`true`,children:c?`✓`:d?o:`○`}),(0,D.jsxs)(xe,{$earned:o>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Ie,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${h}, ${n.name} details`,"data-achievement-series":n.key,onClick:e.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:h})})}),(0,D.jsxs)(Pe,{children:[!l&&(0,D.jsx)(B,{compact:!0,entry:n,state:m}),!d&&!c&&(0,D.jsxs)(R,{$color:K.color.textMuted,children:[o,`/`,s]})]})]}),l&&(0,D.jsx)(B,{entry:n,state:m}),!l&&b&&(0,D.jsx)(M,{kind:`requirement`,label:`${n.name} next requirement`,children:b}),!l&&C.length>0&&(0,D.jsx)(M,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:C.join(`, `)}),l&&n.levels.map((e,o)=>{let s=g(m,e.id),c=_(m,e),l=!!j[e.id],d=c?s?`earned`:`open`:`hidden`,f=s?null:z(m,e,!1),p=!x&&(l||!je(m,n.levels,o));return(0,D.jsxs)(Te,{"aria-label":`${n.name} level ${o+1} ${c?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(Ee,{children:(0,D.jsxs)(Se,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,D.jsx)(we,{state:d}),c?(0,D.jsxs)(O,{"data-achievement-target":e.id,"aria-expanded":l,"aria-label":`${e.name} details`,onClick:()=>G(e.id),type:`button`,children:[o+1,`. `,e.name]}):`${o+1}. ${e.name}`,c&&e.details&&q&&(0,D.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,children:`ⓘ`}),c&&!l&&(!s||!u(e))&&(0,D.jsxs)(Oe,{children:[(0,D.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),F(i(e),f,e.progressLabel)]}),c&&!l&&s&&p&&u(e)&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),u(e)]})]})}),c&&l&&(0,D.jsxs)(Ae,{children:[(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(r(e),f,e.progressLabel)}),a(e)&&(0,D.jsx)(M,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:a(e)})]})]},e.id)}),l&&x&&(0,D.jsxs)(M,{earned:o>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,D.jsx)(Ue,{entry:n,manualOpen:q,onOpenManual:t,sharedBonus:x,sharedText:S,state:m}))]})}},n.key)}let{def:s}=n,c=g(m,s.id),l=s.secret&&!c,f=!l&&!_(m,s),p=(n=null)=>{let d=!n?.wide&&!!n?.open,p=l||f||c?null:z(m,s,!1),h=l?`???`:s.name,g=l||f?null:d?a(s):u(s),_=l||f||c&&!d&&g?``:F(d?r(s):i(s),p,s.progressLabel),v=g&&(c||d);return(0,D.jsxs)(be,{$selected:!!(n?.wide&&n.open),"aria-label":`${h} achievement ${c?`earned`:`not yet earned`}`,children:[c?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):f?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:l?`?`:`○`}),(0,D.jsxs)(xe,{$earned:c,style:{flex:1,minWidth:0},children:[l||f?(0,D.jsx)(`strong`,{children:h}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":s.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${s.name} details`,onClick:n.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:h})}),s.details&&q&&(0,D.jsx)(De,{"aria-label":`${s.name} in the Manual`,onClick:()=>t(s.id),type:`button`,children:`ⓘ`})]}),_&&(0,D.jsx)(M,{full:d,kind:`requirement`,label:`${s.name} requirement`,children:_}),v&&(0,D.jsx)(M,{earned:c,full:d||o,kind:`reward`,label:`${s.name} reward ${c?`earned`:`pending`}`,children:g})]}),n?.wide&&n.render((0,D.jsx)(He,{def:s,groupName:e.name,manualOpen:q,onOpenManual:t,state:m}))]})};return l||f?(0,D.jsx)(E.Fragment,{children:p()},s.id):(0,D.jsx)(re,{id:s.id,onOpenChange:W(s.id,c),open:!!j[s.id],title:s.name,children:p},s.id)})]},e.id)})})]});if(o)return(0,D.jsx)(c,{theme:te,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Je})});let Ye=Z[0]&&(f[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,D.jsxs)(ne,{defaultId:Ye??null,enabled:d,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(We,{onChange:e=>{U.current=e,e&&Ye&&w[$]!==!1&&(Object.entries(j).some(([e,t])=>t&&!f[e])||(T(e=>$ in e?e:{...e,[$]:!0}),N(e=>({...e,[Ye]:!0}))))}}),Je]})};export{ie as DARK_WEB_ADDRESS,K as default};