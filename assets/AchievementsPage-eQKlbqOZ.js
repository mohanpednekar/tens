import{C as e,E as t,Ft as n,Gt as r,Hn as i,Jt as a,Kt as o,Ot as s,Qr as c,Qt as l,T as u,Tt as d,Un as f,Vn as p,Xr as m,Xt as h,Yt as g,Zr as _,Zt as v,b as ee,dr as y,fn as b,lr as x,ni as S,qt as te,ri as C,ur as ne,w,x as re,y as T}from"./index-TWzGVyO2.js";var E=C(S(),1),D=n(),ie=`tens2dkwebq7ylr3x.onion`,ae=m.div`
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
`,oe=m.button`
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
`,se=m.span`
  color: ${w.text};
  font-size: 0.75rem;
`,ce=m.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=m.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=m.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=m.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=m(T)`
  gap: 0.4rem;
`,pe=m(T)`
  gap: 0.35rem;
`,me=m.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=m.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=m.span`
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
`,_e=m.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=m.button`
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
`,ve=m(O)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,ye=m.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=m.div`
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
`,k=m.span`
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
`,xe=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=m.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,A=m.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=m(A)`
  margin-left: 0.5em;
`,j={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},M=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,D.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(A,{"aria-label":j[e].label,role:`img`,children:j[e].glyph}),a]}),N={earned:`✓`,open:`○`,hidden:`🔒`},P=m(A)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,D.jsx)(P,{$earned:e===`earned`,"aria-hidden":`true`,children:N[e]}),Te=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=m.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=m(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=m.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=m.span`
  color: ${e=>e.theme.color.good};
`,Ae=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&i(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),F=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,I=m.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=m.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=m.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=m.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=m(O)`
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
`,Re=m.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,L=m.span`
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
`,R=m.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,z=(e,t,n)=>{let r=a(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=y[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!i(e,t.id)&&f(e,t)).map(t=>({def:t,progress:a(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),B=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!i(t,e.id)),a=e.levels.filter(e=>i(t,e.id)).length;return(0,D.jsx)(I,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${a} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Fe,{$state:i(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},V=m.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,H=m.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,U=m.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,W=m.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(s,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:a})=>{let s=i(t,e.id),c=s?null:z(t,e,!1),l=g(e);return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:s,children:[s?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(o(e),c,e.progressLabel)}),l&&(0,D.jsx)(M,{earned:s,full:!0,kind:`reward`,label:`${e.name} reward ${s?`earned`:`pending`}`,children:l}),e.details&&r&&(0,D.jsx)(G,{def:e,onOpenManual:a})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:a,onOpenManual:s})=>{let c=e.levels.filter(e=>i(t,e.id)).length;return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,D.jsx)(B,{entry:e,state:t}),e.levels.map((r,c)=>{let l=i(t,r.id),u=f(t,r),d=l?null:z(t,r,!1),p=!n&&g(r);return(0,D.jsxs)(U,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(W,{children:[(0,D.jsx)(we,{state:u?l?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[c+1,`. `,r.name]})]}),u&&(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:F(o(r),d,r.progressLabel)}),u&&p&&(0,D.jsx)(M,{earned:l,full:!0,kind:`reward`,label:`${r.name} reward ${l?`earned`:`pending`}`,children:p}),u&&r.details&&a&&(0,D.jsx)(G,{def:r,onOpenManual:s})]},r.id)}),n&&(0,D.jsxs)(M,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},We=({onChange:t})=>{let n=e(),r=(0,E.useRef)(t);return r.current=t,(0,E.useLayoutEffect)(()=>{r.current(n)},[n]),null},K=({game:e,onOpenManual:n,onOpenLeak:a,darkWeb:s=!1,tabletSinglePage:m=!1})=>{let{state:S,actions:C}=e,[w,T]=(0,E.useState)({}),A=(0,E.useRef)({}),[j,N]=(0,E.useState)({}),[P,Ne]=(0,E.useState)(null),I=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!P)return;let e=y[P.id],t=I.current?.querySelector(`[data-achievement-target="${P.id}"]`)??(e&&I.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[P]);let Fe=e=>{let t=y[e.id];T(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,V]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!j[e]&&(C?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),N(t=>!n||!U.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>y[e])),[e]:!0})},G=(e,t=!1)=>{j[e]||(C?.recordTitleDescriptionOpened?.(),s&&t&&a?.(e)),H(N,e)},K=c(),q=!!n&&p(S,d[`achievements section`]),Ge=new Set(b(S)),J=ne.map(e=>({...e,members:x.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===s).filter(e=>!e.reveal||p(S,e.reveal)||e.members.some(e=>f(S,e))),Y=s?J.reduce((e,t)=>e+t.members.length,0):0,X=s?J.reduce((e,t)=>e+t.members.filter(e=>i(S,e.id)).length,0):0,Z=Ve(S,J.flatMap(e=>e.members)),Ke=l(S),qe=J.reduce((e,t)=>e+r(S,t.id).bonus,0),Q=J.reduce((e,t)=>e+r(S,t.id).total,0),Je=(0,D.jsxs)(ce,{ref:I,children:[s?(0,D.jsxs)(le,{children:[(0,D.jsxs)(t,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{C?.recordEasterEgg?.(`darkWebAddressTapped`),V(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,D.jsx)(L,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(t,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Ke} of ${Q}${qe>0?`, including ${qe} bonus`:``}`,children:[Ke,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((te(S)-1)*100),`%`]})]})}),(0,D.jsx)(L,{$percent:Q>0?Math.round(Ke/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,D.jsxs)(Le,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Fe(e),type:`button`,children:[(0,D.jsxs)(Re,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsxs)(R,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,D.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(L,{$percent:Math.round(t/n*100)}),(0,D.jsx)(M,{kind:`requirement`,label:`${e.name} up next details`,children:h(e)})]},e.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:J.map(e=>{let t=e.members.filter(e=>i(S,e.id)).length,a=Ge.has(e.id),c=r(S,e.id),l=ze(e.members),u=l.length===1&&l[0].levels?l[0]:null;A.current[e.id]??=t>0&&!a;let d=s||(w[e.id]??A.current[e.id]),p=a&&!d?null:[...e.members].reverse().find(e=>i(S,e.id)),m=`${t}/${e.members.length}${a&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${e.name} achievement group`,children:[!s&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":d,"aria-label":`${e.name}${p?` · ${p.name}`:``} · ${m} group`,onClick:()=>T(t=>({...t,[e.id]:!d})),type:`button`,children:[(0,D.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,D.jsxs)(ge,{children:[p&&(0,D.jsx)(_e,{"aria-label":`${e.name} latest ${p.name}`,children:p.name}),p&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(R,{$color:a?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:m}),(0,D.jsx)(ye,{$open:d,"aria-hidden":`true`,children:`›`})]})]})}),!d&&t>0&&(0,D.jsx)(L,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),d&&l.map(t=>{if(t.levels){let r=t.levels.filter(e=>i(S,e.id)).length,a=t.levels.length,s=r===a,c=t.levels.find(e=>!i(S,e.id)),l=f(S,c),d=[...t.levels].reverse().find(e=>i(S,e.id))??t.levels[0],p=u?c?`Next: ${c.name}`:`All ${a} levels`:d.name,m=!u&&c&&c!==d?`Next: ${c.name}`:!u&&c?`Next`:``,_=c&&l?F(h(c),z(S,c,!1)):``,y=c&&(_||m!==`Next`)?[m,_].filter(Boolean).join(m===`Next`?`: `:` · `):null,b=v(t.levels[0])&&t.levels.every(e=>v(e)===v(t.levels[0]))?t.levels[0]:null,x=b&&(t.levels.every(e=>g(e)===g(b))?g(b):v(b)),te=s?b?[`Each level: ${v(b)}`]:Me(t.levels.filter((e,n)=>!je(S,t.levels,n)).map(v).filter(Boolean)):[];return(0,D.jsx)(ee,{id:t.key,onOpenChange:W(t.key),open:!!j[t.key],title:u?e.name:t.name,children:e=>{let c=!e.wide&&e.open;return(0,D.jsxs)(be,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${r} of ${a}`,children:[(0,D.jsx)(k,{$earned:s,"aria-hidden":`true`,children:s?`✓`:u?r:`○`}),(0,D.jsxs)(xe,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Ie,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${p}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:p})})}),(0,D.jsxs)(Pe,{children:[!c&&(0,D.jsx)(B,{compact:!0,entry:t,state:S}),!u&&!s&&(0,D.jsxs)(R,{$color:K.color.textMuted,children:[r,`/`,a]})]})]}),c&&(0,D.jsx)(B,{entry:t,state:S}),!c&&y&&(0,D.jsx)(M,{kind:`requirement`,label:`${t.name} next requirement`,children:y}),!c&&te.length>0&&(0,D.jsx)(M,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:te.join(`, `)}),c&&t.levels.map((e,r)=>{let a=i(S,e.id),s=f(S,e),c=!!j[e.id],l=s?a?`earned`:`open`:`hidden`,u=a?null:z(S,e,!1),d=!b&&(c||!je(S,t.levels,r));return(0,D.jsxs)(Te,{"aria-label":`${t.name} level ${r+1} ${s?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(Ee,{children:(0,D.jsxs)(Se,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,D.jsx)(we,{state:l}),s?(0,D.jsxs)(O,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>G(e.id),type:`button`,children:[r+1,`. `,e.name]}):`${r+1}. ${e.name}`,s&&e.details&&q&&(0,D.jsx)(De,{"aria-label":`${e.name} in the Manual`,onClick:()=>n(e.id),type:`button`,children:`ⓘ`}),s&&!c&&(!a||!v(e))&&(0,D.jsxs)(Oe,{children:[(0,D.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),F(h(e),u,e.progressLabel)]}),s&&!c&&a&&d&&v(e)&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),v(e)]})]})}),s&&c&&(0,D.jsxs)(Ae,{children:[(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(o(e),u,e.progressLabel)}),g(e)&&(0,D.jsx)(M,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:g(e)})]})]},e.id)}),c&&b&&(0,D.jsxs)(M,{earned:r>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,x]})]}),e.wide&&e.render((0,D.jsx)(Ue,{entry:t,manualOpen:q,onOpenManual:n,sharedBonus:b,sharedText:x,state:S}))]})}},t.key)}let{def:r}=t,a=i(S,r.id),c=r.secret&&!a,l=!c&&!f(S,r),d=(t=null)=>{let i=!t?.wide&&!!t?.open,u=c||l||a?null:z(S,r,!1),d=c?`???`:r.name,f=c||l?null:i?g(r):v(r),p=c||l||a&&!i&&f?``:F(i?o(r):h(r),u,r.progressLabel),m=f&&(a||i);return(0,D.jsxs)(be,{$selected:!!(t?.wide&&t.open),"aria-label":`${d} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,D.jsxs)(xe,{$earned:a,style:{flex:1,minWidth:0},children:[c||l?(0,D.jsx)(`strong`,{children:d}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":r.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${r.name} details`,onClick:t.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:d})}),r.details&&q&&(0,D.jsx)(De,{"aria-label":`${r.name} in the Manual`,onClick:()=>n(r.id),type:`button`,children:`ⓘ`})]}),p&&(0,D.jsx)(M,{full:i,kind:`requirement`,label:`${r.name} requirement`,children:p}),m&&(0,D.jsx)(M,{earned:a,full:i||s,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:f})]}),t?.wide&&t.render((0,D.jsx)(He,{def:r,groupName:e.name,manualOpen:q,onOpenManual:n,state:S}))]})};return c||l?(0,D.jsx)(E.Fragment,{children:d()},r.id):(0,D.jsx)(ee,{id:r.id,onOpenChange:W(r.id,a),open:!!j[r.id],title:r.name,children:d},r.id)})]},e.id)})})]});if(s)return(0,D.jsx)(_,{theme:u,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Je})});let Ye=Z[0]&&(y[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,D.jsxs)(re,{defaultId:Ye??null,enabled:m,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(We,{onChange:e=>{U.current=e,e&&Ye&&w[$]!==!1&&(Object.entries(j).some(([e,t])=>t&&!y[e])||(T(e=>$ in e?e:{...e,[$]:!0}),N(e=>({...e,[Ye]:!0}))))}}),Je]})};export{ie as DARK_WEB_ADDRESS,K as default};