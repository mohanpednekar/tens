import{$r as e,C as t,E as n,Ft as r,Gt as i,Hn as a,Jt as o,Kt as s,Ot as c,Qr as l,Qt as u,T as d,Tt as f,Un as p,Vn as m,Xt as h,Yt as g,Zt as _,ai as v,b as ee,dr as y,ei as b,fn as x,ii as S,lr as C,qt as te,ur as ne,w,x as re,y as T}from"./index-CMVcGt_6.js";var E=v(S(),1),D=r(),ie=`tens2dkwebq7ylr3x.onion`,ae=l.div`
  background: linear-gradient(145deg, #1c122b, ${w.surface});
  border: 2px dotted ${w.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${w.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,oe=l.button`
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
  &:focus-visible { outline: 2px solid ${w.accent}; }
  color: ${w.textFaint};
  font-size: 0.75rem;
`,se=l.span`
  color: ${w.text};
  font-size: 0.75rem;
`,ce=l.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=l.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=l.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=l.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=l(T)`
  gap: 0.4rem;
`,pe=l(T)`
  gap: 0.35rem;
`,me=l.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=l.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=l.span`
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
`,_e=l.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=l.button`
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
`,ve=l(O)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,ye=l.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=l.div`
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
`,k=l.span`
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
`,xe=l.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=l.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,A=l.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=l(A)`
  margin-left: 0.5em;
`,j={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},M=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,D.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(A,{"aria-label":j[e].label,role:`img`,children:j[e].glyph}),a]}),N={earned:`✓`,open:`○`,hidden:`🔒`},P=l(A)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,D.jsx)(P,{$earned:e===`earned`,"aria-hidden":`true`,children:N[e]}),Te=l.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=l.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=l(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=l.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=l.span`
  color: ${e=>e.theme.color.good};
`,Ae=l.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&a(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),F=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,I=l.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=l.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=l.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=l.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=l(O)`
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
`,Re=l.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,L=l.span`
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
`,R=l.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,z=(e,t,n)=>{let r=o(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=y[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!a(e,t.id)&&p(e,t)).map(t=>({def:t,progress:o(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),B=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!a(t,e.id)),i=e.levels.filter(e=>a(t,e.id)).length;return(0,D.jsx)(I,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Fe,{$state:a(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},V=l.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,H=l.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,U=l.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,W=l.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(c,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let o=a(t,e.id),c=o?null:z(t,e,!1),l=g(e);return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:o,children:[o?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(s(e),c,e.progressLabel)}),l&&(0,D.jsx)(M,{earned:o,full:!0,kind:`reward`,label:`${e.name} reward ${o?`earned`:`pending`}`,children:l}),e.details&&r&&(0,D.jsx)(G,{def:e,onOpenManual:i})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:o})=>{let c=e.levels.filter(e=>a(t,e.id)).length;return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,D.jsx)(B,{entry:e,state:t}),e.levels.map((r,c)=>{let l=a(t,r.id),u=p(t,r),d=l?null:z(t,r,!1),f=!n&&g(r);return(0,D.jsxs)(U,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(W,{children:[(0,D.jsx)(we,{state:u?l?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[c+1,`. `,r.name]})]}),u&&(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:F(s(r),d,r.progressLabel)}),u&&f&&(0,D.jsx)(M,{earned:l,full:!0,kind:`reward`,label:`${r.name} reward ${l?`earned`:`pending`}`,children:f}),u&&r.details&&i&&(0,D.jsx)(G,{def:r,onOpenManual:o})]},r.id)}),n&&(0,D.jsxs)(M,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},We=({onChange:e})=>{let n=t(),r=(0,E.useRef)(e);return r.current=e,(0,E.useLayoutEffect)(()=>{r.current(n)},[n]),null},K=({game:t,onOpenManual:r,onOpenLeak:o,darkWeb:c=!1,tabletSinglePage:l=!1})=>{let{state:v,actions:S}=t,[w,T]=(0,E.useState)({}),A=(0,E.useRef)({}),[j,N]=(0,E.useState)({}),[P,Ne]=(0,E.useState)(null),I=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!P)return;let e=y[P.id],t=I.current?.querySelector(`[data-achievement-target="${P.id}"]`)??(e&&I.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[P]);let Fe=e=>{let t=y[e.id];T(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,V]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!j[e]&&(S?.recordTitleDescriptionOpened?.(),c&&t&&o?.(e)),N(t=>!n||!U.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>y[e])),[e]:!0})},G=(e,t=!1)=>{j[e]||(S?.recordTitleDescriptionOpened?.(),c&&t&&o?.(e)),H(N,e)},K=b(),q=!!r&&m(v,f[`achievements section`]),Ge=new Set(x(v)),J=ne.map(e=>({...e,members:C.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===c).filter(e=>!e.reveal||m(v,e.reveal)||e.members.some(e=>p(v,e))),Y=c?J.reduce((e,t)=>e+t.members.length,0):0,X=c?J.reduce((e,t)=>e+t.members.filter(e=>a(v,e.id)).length,0):0,Z=Ve(v,J.flatMap(e=>e.members)),Ke=u(v),qe=J.reduce((e,t)=>e+i(v,t.id).bonus,0),Q=J.reduce((e,t)=>e+i(v,t.id).total,0),Je=(0,D.jsxs)(ce,{ref:I,children:[c?(0,D.jsxs)(le,{children:[(0,D.jsxs)(n,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{S?.recordEasterEgg?.(`darkWebAddressTapped`),V(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,D.jsx)(L,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(n,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Ke} of ${Q}${qe>0?`, including ${qe} bonus`:``}`,children:[Ke,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((te(v)-1)*100),`%`]})]})}),(0,D.jsx)(L,{$percent:Q>0?Math.round(Ke/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,D.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,D.jsxs)(Re,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsxs)(R,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,D.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(L,{$percent:Math.round(t/n*100)}),(0,D.jsx)(M,{kind:`requirement`,label:`${e.name} up next details`,children:h(e)})]},e.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:J.map(e=>{let t=e.members.filter(e=>a(v,e.id)).length,n=Ge.has(e.id),o=i(v,e.id),l=ze(e.members),u=l.length===1&&l[0].levels?l[0]:null;A.current[e.id]??=t>0&&!n;let d=c||(w[e.id]??A.current[e.id]),f=n&&!d?null:[...e.members].reverse().find(e=>a(v,e.id)),m=`${t}/${e.members.length}${n&&o.bonus>0?` · +${o.bonus} star${o.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${e.name} achievement group`,children:[!c&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":d,"aria-label":`${e.name}${f?` · ${f.name}`:``} · ${m} group`,onClick:()=>T(t=>({...t,[e.id]:!d})),type:`button`,children:[(0,D.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,D.jsxs)(ge,{children:[f&&(0,D.jsx)(_e,{"aria-label":`${e.name} latest ${f.name}`,children:f.name}),f&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(R,{$color:n?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${n?`, group complete`:``}`,style:{fontSize:`inherit`},children:m}),(0,D.jsx)(ye,{$open:d,"aria-hidden":`true`,children:`›`})]})]})}),!d&&t>0&&(0,D.jsx)(L,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),d&&l.map(t=>{if(t.levels){let n=t.levels.filter(e=>a(v,e.id)).length,i=t.levels.length,o=n===i,c=t.levels.find(e=>!a(v,e.id)),l=p(v,c),d=[...t.levels].reverse().find(e=>a(v,e.id))??t.levels[0],f=u?c?`Next: ${c.name}`:`All ${i} levels`:d.name,m=!u&&c&&c!==d?`Next: ${c.name}`:!u&&c?`Next`:``,y=c&&l?F(h(c),z(v,c,!1)):``,b=c&&(y||m!==`Next`)?[m,y].filter(Boolean).join(m===`Next`?`: `:` · `):null,x=_(t.levels[0])&&t.levels.every(e=>_(e)===_(t.levels[0]))?t.levels[0]:null,S=x&&(t.levels.every(e=>g(e)===g(x))?g(x):_(x)),C=o?x?[`Each level: ${_(x)}`]:Me(t.levels.filter((e,n)=>!je(v,t.levels,n)).map(_).filter(Boolean)):[];return(0,D.jsx)(ee,{id:t.key,onOpenChange:W(t.key),open:!!j[t.key],title:u?e.name:t.name,children:e=>{let c=!e.wide&&e.open;return(0,D.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${n} of ${i}`,children:[(0,D.jsx)(k,{$earned:o,"aria-hidden":`true`,children:o?`✓`:u?n:`○`}),(0,D.jsxs)(xe,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Ie,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${f}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:f})})}),(0,D.jsxs)(Pe,{children:[!c&&(0,D.jsx)(B,{compact:!0,entry:t,state:v}),!u&&!o&&(0,D.jsxs)(R,{$color:K.color.textMuted,children:[n,`/`,i]})]})]}),c&&(0,D.jsx)(B,{entry:t,state:v}),!c&&b&&(0,D.jsx)(M,{kind:`requirement`,label:`${t.name} next requirement`,children:b}),!c&&C.length>0&&(0,D.jsx)(M,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:C.join(`, `)}),c&&t.levels.map((e,n)=>{let i=a(v,e.id),o=p(v,e),c=!!j[e.id],l=o?i?`earned`:`open`:`hidden`,u=i?null:z(v,e,!1),d=!x&&(c||!je(v,t.levels,n));return(0,D.jsxs)(Te,{"aria-label":`${t.name} level ${n+1} ${o?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(Ee,{children:(0,D.jsxs)(Se,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,D.jsx)(we,{state:l}),o?(0,D.jsxs)(O,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>G(e.id),type:`button`,children:[n+1,`. `,e.name]}):`${n+1}. ${e.name}`,o&&e.details&&q&&(0,D.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>r(e.id),type:`button`,children:`ⓘ`}),o&&!c&&(!i||!_(e))&&(0,D.jsxs)(Oe,{children:[(0,D.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),F(h(e),u,e.progressLabel)]}),o&&!c&&i&&d&&_(e)&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),_(e)]})]})}),o&&c&&(0,D.jsxs)(Ae,{children:[(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(s(e),u,e.progressLabel)}),g(e)&&(0,D.jsx)(M,{earned:i,full:!0,kind:`reward`,label:`${e.name} reward ${i?`earned`:`pending`}`,children:g(e)})]})]},e.id)}),c&&x&&(0,D.jsxs)(M,{earned:n>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,S]})]}),e.wide&&e.render((0,D.jsx)(Ue,{entry:t,manualOpen:q,onOpenManual:r,sharedBonus:x,sharedText:S,state:v}))]})}},t.key)}let{def:n}=t,i=a(v,n.id),o=n.secret&&!i,l=!o&&!p(v,n),d=(t=null)=>{let a=!t?.wide&&!!t?.open,u=o||l||i?null:z(v,n,!1),d=o?`???`:n.name,f=o||l?null:a?g(n):_(n),p=o||l||i&&!a&&f?``:F(a?s(n):h(n),u,n.progressLabel),m=f&&(i||a);return(0,D.jsxs)(be,{$selected:!!(t?.wide&&t.open),"aria-label":`${d} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:o?`?`:`○`}),(0,D.jsxs)(xe,{$earned:i,style:{flex:1,minWidth:0},children:[o||l?(0,D.jsx)(`strong`,{children:d}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":n.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${n.name} details`,onClick:t.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:d})}),n.details&&q&&(0,D.jsx)(De,{"aria-label":`${n.name} in the Manual`,onClick:()=>r(n.id),type:`button`,children:`ⓘ`})]}),p&&(0,D.jsx)(M,{full:a,kind:`requirement`,label:`${n.name} requirement`,children:p}),m&&(0,D.jsx)(M,{earned:i,full:a||c,kind:`reward`,label:`${n.name} reward ${i?`earned`:`pending`}`,children:f})]}),t?.wide&&t.render((0,D.jsx)(He,{def:n,groupName:e.name,manualOpen:q,onOpenManual:r,state:v}))]})};return o||l?(0,D.jsx)(E.Fragment,{children:d()},n.id):(0,D.jsx)(ee,{id:n.id,onOpenChange:W(n.id,i),open:!!j[n.id],title:n.name,children:d},n.id)})]},e.id)})})]});if(c)return(0,D.jsx)(e,{theme:d,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Je})});let Ye=Z[0]&&(y[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,D.jsxs)(re,{defaultId:Ye??null,enabled:l,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(We,{onChange:e=>{U.current=e,e&&Ye&&w[$]!==!1&&(Object.entries(j).some(([e,t])=>t&&!y[e])||(T(e=>$ in e?e:{...e,[$]:!0}),N(e=>({...e,[Ye]:!0}))))}}),Je]})};export{ie as DARK_WEB_ADDRESS,K as default};