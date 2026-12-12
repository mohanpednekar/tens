import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{t}from"./react-DlmbjZJV.js";import{t as n}from"./StatCard-BsUHJF_l.js";import{An as r,Dn as i,En as a,Hs as o,On as s,Q as c,Qc as l,Tn as u,Us as d,Vs as f,Xc as p,Zc as m,Zn as h,fa as g,jn as _,kn as v,ma as y,n as b,pa as x,st as S,wn as C}from"./PageHeader-CNKgabRt.js";import{t as ee}from"./manualReveals-Aes3RlA8.js";import{h as te,n as ne,o as w,p as T,t as re}from"./SidePanel-DOnF76nz.js";var E=e(t(),1),D=S(),ie=`tens2dkwebq7ylr3x.onion`,ae=p.div`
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
`,oe=p.button`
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
`,se=p.span`
  color: ${T.text};
  font-size: 0.75rem;
`,ce=p.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=p.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=p.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=p(n)`
  gap: 0.4rem;
`,pe=p(n)`
  gap: 0.35rem;
`,me=p.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=p.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=p.span`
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
`,_e=p.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=p.button`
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
`,ve=p(O)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,ye=p.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=p.div`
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
`,k=p.span`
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
`,xe=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=p.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,A=p.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=p(A)`
  margin-left: 0.5em;
`,j={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},M=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,D.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(A,{"aria-label":j[e].label,role:`img`,children:j[e].glyph}),a]}),N={earned:`✓`,open:`○`,hidden:`🔒`},P=p(A)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,D.jsx)(P,{$earned:e===`earned`,"aria-hidden":`true`,children:N[e]}),Te=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=p.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=p(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=p.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=p.span`
  color: ${e=>e.theme.color.good};
`,Ae=p.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&x(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),F=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,I=p.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=p.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=p.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=p.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=p(O)`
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
`,Re=p.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,L=p.span`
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
`,R=p.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,z=(e,t,n)=>{let r=i(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=d[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!x(e,t.id)&&y(e,t)).map(t=>({def:t,progress:i(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),B=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!x(t,e.id)),i=e.levels.filter(e=>x(t,e.id)).length;return(0,D.jsx)(I,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Fe,{$state:x(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},V=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,H=p.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,U=p.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,W=p.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(c,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=x(t,e.id),o=a?null:z(t,e,!1),c=s(e);return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(u(e),o,e.progressLabel)}),c&&(0,D.jsx)(M,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:c}),e.details&&r&&(0,D.jsx)(G,{def:e,onOpenManual:i})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>x(t,e.id)).length;return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,D.jsx)(B,{entry:e,state:t}),e.levels.map((r,o)=>{let c=x(t,r.id),l=y(t,r),d=c?null:z(t,r,!1),f=!n&&s(r);return(0,D.jsxs)(U,{"aria-label":`${e.name} level ${o+1} ${l?c?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(W,{children:[(0,D.jsx)(we,{state:l?c?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),l&&(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:F(u(r),d,r.progressLabel)}),l&&f&&(0,D.jsx)(M,{earned:c,full:!0,kind:`reward`,label:`${r.name} reward ${c?`earned`:`pending`}`,children:f}),l&&r.details&&i&&(0,D.jsx)(G,{def:r,onOpenManual:a})]},r.id)}),n&&(0,D.jsxs)(M,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},We=({onChange:e})=>{let t=w(),n=(0,E.useRef)(e);return n.current=e,(0,E.useLayoutEffect)(()=>{n.current(t)},[t]),null},K=({game:e,onOpenManual:t,onOpenLeak:n,darkWeb:i=!1,tabletSinglePage:c=!1})=>{let{state:p,actions:S}=e,[w,T]=(0,E.useState)({}),A=(0,E.useRef)({}),[j,N]=(0,E.useState)({}),[P,Ne]=(0,E.useState)(null),I=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!P)return;let e=d[P.id],t=I.current?.querySelector(`[data-achievement-target="${P.id}"]`)??(e&&I.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[P]);let Fe=e=>{let t=d[e.id];T(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,V]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(r,{byPlayer:a})=>{r&&a&&!j[e]&&(S?.recordTitleDescriptionOpened?.(),i&&t&&n?.(e)),N(t=>!r||!U.current?{...t,[e]:r}:{...Object.fromEntries(Object.entries(t).filter(([e])=>d[e])),[e]:!0})},G=(e,t=!1)=>{j[e]||(S?.recordTitleDescriptionOpened?.(),i&&t&&n?.(e)),H(N,e)},K=l(),q=!!t&&g(p,ee[`achievements section`]),Ge=new Set(h(p)),J=o.map(e=>({...e,members:f.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===i).filter(e=>!e.reveal||g(p,e.reveal)||e.members.some(e=>y(p,e))),Y=i?J.reduce((e,t)=>e+t.members.length,0):0,X=i?J.reduce((e,t)=>e+t.members.filter(e=>x(p,e.id)).length,0):0,Z=Ve(p,J.flatMap(e=>e.members)),Ke=_(p),qe=J.reduce((e,t)=>e+C(p,t.id).bonus,0),Q=J.reduce((e,t)=>e+C(p,t.id).total,0),Je=(0,D.jsxs)(ce,{ref:I,children:[i?(0,D.jsxs)(le,{children:[(0,D.jsxs)(b,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{S?.recordEasterEgg?.(`darkWebAddressTapped`),V(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,D.jsx)(L,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(b,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Ke} of ${Q}${qe>0?`, including ${qe} bonus`:``}`,children:[Ke,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((a(p)-1)*100),`%`]})]})}),(0,D.jsx)(L,{$percent:Q>0?Math.round(Ke/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,D.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,D.jsxs)(Re,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsxs)(R,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,D.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(L,{$percent:Math.round(t/n*100)}),(0,D.jsx)(M,{kind:`requirement`,label:`${e.name} up next details`,children:v(e)})]},e.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:J.map(e=>{let n=e.members.filter(e=>x(p,e.id)).length,a=Ge.has(e.id),o=C(p,e.id),c=ze(e.members),l=c.length===1&&c[0].levels?c[0]:null;A.current[e.id]??=n>0&&!a;let d=i||(w[e.id]??A.current[e.id]),f=a&&!d?null:[...e.members].reverse().find(e=>x(p,e.id)),m=`${n}/${e.members.length}${a&&o.bonus>0?` · +${o.bonus} star${o.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${e.name} achievement group`,children:[!i&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":d,"aria-label":`${e.name}${f?` · ${f.name}`:``} · ${m} group`,onClick:()=>T(t=>({...t,[e.id]:!d})),type:`button`,children:[(0,D.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,D.jsxs)(ge,{children:[f&&(0,D.jsx)(_e,{"aria-label":`${e.name} latest ${f.name}`,children:f.name}),f&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(R,{$color:a?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:m}),(0,D.jsx)(ye,{$open:d,"aria-hidden":`true`,children:`›`})]})]})}),!d&&n>0&&(0,D.jsx)(L,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),d&&c.map(n=>{if(n.levels){let i=n.levels.filter(e=>x(p,e.id)).length,a=n.levels.length,o=i===a,c=n.levels.find(e=>!x(p,e.id)),d=y(p,c),f=[...n.levels].reverse().find(e=>x(p,e.id))??n.levels[0],m=l?c?`Next: ${c.name}`:`All ${a} levels`:f.name,h=!l&&c&&c!==f?`Next: ${c.name}`:!l&&c?`Next`:``,g=c&&d?F(v(c),z(p,c,!1)):``,_=c&&(g||h!==`Next`)?[h,g].filter(Boolean).join(h===`Next`?`: `:` · `):null,b=r(n.levels[0])&&n.levels.every(e=>r(e)===r(n.levels[0]))?n.levels[0]:null,S=b&&(n.levels.every(e=>s(e)===s(b))?s(b):r(b)),C=o?b?[`Each level: ${r(b)}`]:Me(n.levels.filter((e,t)=>!je(p,n.levels,t)).map(r).filter(Boolean)):[];return(0,D.jsx)(re,{id:n.key,onOpenChange:W(n.key),open:!!j[n.key],title:l?e.name:n.name,children:e=>{let c=!e.wide&&e.open;return(0,D.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${n.name} achievement level ${i} of ${a}`,children:[(0,D.jsx)(k,{$earned:o,"aria-hidden":`true`,children:o?`✓`:l?i:`○`}),(0,D.jsxs)(xe,{$earned:i>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Ie,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${m}, ${n.name} details`,"data-achievement-series":n.key,onClick:e.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:m})})}),(0,D.jsxs)(Pe,{children:[!c&&(0,D.jsx)(B,{compact:!0,entry:n,state:p}),!l&&!o&&(0,D.jsxs)(R,{$color:K.color.textMuted,children:[i,`/`,a]})]})]}),c&&(0,D.jsx)(B,{entry:n,state:p}),!c&&_&&(0,D.jsx)(M,{kind:`requirement`,label:`${n.name} next requirement`,children:_}),!c&&C.length>0&&(0,D.jsx)(M,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:C.join(`, `)}),c&&n.levels.map((e,i)=>{let a=x(p,e.id),o=y(p,e),c=!!j[e.id],l=o?a?`earned`:`open`:`hidden`,d=a?null:z(p,e,!1),f=!b&&(c||!je(p,n.levels,i));return(0,D.jsxs)(Te,{"aria-label":`${n.name} level ${i+1} ${o?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(Ee,{children:(0,D.jsxs)(Se,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,D.jsx)(we,{state:l}),o?(0,D.jsxs)(O,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>G(e.id),type:`button`,children:[i+1,`. `,e.name]}):`${i+1}. ${e.name}`,o&&e.details&&q&&(0,D.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,children:`ⓘ`}),o&&!c&&(!a||!r(e))&&(0,D.jsxs)(Oe,{children:[(0,D.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),F(v(e),d,e.progressLabel)]}),o&&!c&&a&&f&&r(e)&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),r(e)]})]})}),o&&c&&(0,D.jsxs)(Ae,{children:[(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(u(e),d,e.progressLabel)}),s(e)&&(0,D.jsx)(M,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s(e)})]})]},e.id)}),c&&b&&(0,D.jsxs)(M,{earned:i>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,D.jsx)(Ue,{entry:n,manualOpen:q,onOpenManual:t,sharedBonus:b,sharedText:S,state:p}))]})}},n.key)}let{def:a}=n,o=x(p,a.id),c=a.secret&&!o,d=!c&&!y(p,a),f=(n=null)=>{let l=!n?.wide&&!!n?.open,f=c||d||o?null:z(p,a,!1),m=c?`???`:a.name,h=c||d?null:l?s(a):r(a),g=c||d||o&&!l&&h?``:F(l?u(a):v(a),f,a.progressLabel),_=h&&(o||l);return(0,D.jsxs)(be,{$selected:!!(n?.wide&&n.open),"aria-label":`${m} achievement ${o?`earned`:`not yet earned`}`,children:[o?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):d?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,D.jsxs)(xe,{$earned:o,style:{flex:1,minWidth:0},children:[c||d?(0,D.jsx)(`strong`,{children:m}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":a.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${a.name} details`,onClick:n.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:m})}),a.details&&q&&(0,D.jsx)(De,{"aria-label":`${a.name} in the Manual`,onClick:()=>t(a.id),type:`button`,children:`ⓘ`})]}),g&&(0,D.jsx)(M,{full:l,kind:`requirement`,label:`${a.name} requirement`,children:g}),_&&(0,D.jsx)(M,{earned:o,full:l||i,kind:`reward`,label:`${a.name} reward ${o?`earned`:`pending`}`,children:h})]}),n?.wide&&n.render((0,D.jsx)(He,{def:a,groupName:e.name,manualOpen:q,onOpenManual:t,state:p}))]})};return c||d?(0,D.jsx)(E.Fragment,{children:f()},a.id):(0,D.jsx)(re,{id:a.id,onOpenChange:W(a.id,o),open:!!j[a.id],title:a.name,children:f},a.id)})]},e.id)})})]});if(i)return(0,D.jsx)(m,{theme:te,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Je})});let Ye=Z[0]&&(d[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,D.jsxs)(ne,{defaultId:Ye??null,enabled:c,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(We,{onChange:e=>{U.current=e,e&&Ye&&w[$]!==!1&&(Object.entries(j).some(([e,t])=>t&&!d[e])||(T(e=>$ in e?e:{...e,[$]:!0}),N(e=>({...e,[Ye]:!0}))))}}),Je]})};export{ie as DARK_WEB_ADDRESS,K as default};