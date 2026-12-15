import{C as e,Cn as t,Fi as n,Hr as r,Jr as i,Kr as a,Li as o,Lr as s,Ni as c,Pi as l,Ri as u,S as d,_ as f,an as p,b as m,cn as h,cr as g,g as _,in as v,jt as y,ln as ee,nn as b,on as x,or as te,qr as ne,rn as S,sn as C,sr as w,v as re,x as T}from"./index-D2rNaWAk.js";var E=u(o(),1),D=r(),ie=`tens2dkwebq7ylr3x.onion`,ae=c.div`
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
`,oe=c.button`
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
`,se=c.span`
  color: ${T.text};
  font-size: 0.75rem;
`,ce=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=c.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=c.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=c(_)`
  gap: 0.4rem;
`,pe=c(_)`
  gap: 0.35rem;
`,me=c.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=c.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=c.span`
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
`,_e=c.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=c.button`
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
`,ve=c(O)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ye=c.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,be=c.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,xe=c.div`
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
`,k=c.span`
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
`,Se=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Ce=c.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,A=c.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,we=c(A)`
  margin-left: 0.5em;
`,j={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},M=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,D.jsxs)(Ce,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(A,{"aria-label":j[e].label,role:`img`,children:j[e].glyph}),a]}),N={earned:`✓`,open:`○`,hidden:`🔒`},P=c(A)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Te=({state:e})=>(0,D.jsx)(P,{$earned:e===`earned`,"aria-hidden":`true`,children:N[e]}),Ee=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,De=c.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Oe=c(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,ke=c.span`
  color: ${e=>e.theme.color.textMuted};
`,Ae=c.span`
  color: ${e=>e.theme.color.good};
`,je=c.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Me=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&w(e,r.id)),Ne=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),F=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Pe=e=>e>5?10:14,I=c.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Pe(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Fe=c.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ie=c.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Le=c.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Re=c(O)`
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
`,ze=c.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,L=c.span`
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
`,R=c.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,z=(e,t,n)=>{let r=p(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Be=e=>{let t=[],n={};return e.forEach(e=>{let r=i[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Ve=3,He=(e,t)=>t.filter(t=>!t.secret&&!w(e,t.id)&&g(e,t)).map(t=>({def:t,progress:p(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Ve),B=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!w(t,e.id)),i=e.levels.filter(e=>w(t,e.id)).length;return(0,D.jsx)(I,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Ie,{$state:w(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},V=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,H=c.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,U=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,W=c.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(s,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ue=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=w(t,e.id),o=a?null:z(t,e,!1),s=x(e);return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(S(e),o,e.progressLabel)}),s&&(0,D.jsx)(M,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s}),e.details&&r&&(0,D.jsx)(G,{def:e,onOpenManual:i})]})},We=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:a})=>{let o=e.levels.filter(e=>w(t,e.id)).length;return(0,D.jsxs)(V,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(H,{$earned:o===e.levels.length,children:[o,`/`,e.levels.length,` levels`]}),(0,D.jsx)(B,{entry:e,state:t}),e.levels.map((r,o)=>{let s=w(t,r.id),c=g(t,r),l=s?null:z(t,r,!1),u=!n&&x(r);return(0,D.jsxs)(U,{"aria-label":`${e.name} level ${o+1} ${c?s?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(W,{children:[(0,D.jsx)(Te,{state:c?s?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[o+1,`. `,r.name]})]}),c&&(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:F(S(r),l,r.progressLabel)}),c&&u&&(0,D.jsx)(M,{earned:s,full:!0,kind:`reward`,label:`${r.name} reward ${s?`earned`:`pending`}`,children:u}),c&&r.details&&i&&(0,D.jsx)(G,{def:r,onOpenManual:a})]},r.id)}),n&&(0,D.jsxs)(M,{earned:o>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Ge=({onChange:e})=>{let t=m(),n=(0,E.useRef)(e);return n.current=e,(0,E.useLayoutEffect)(()=>{n.current(t)},[t]),null},K=({game:r,onOpenManual:o,onOpenLeak:s,darkWeb:c=!1,tabletSinglePage:u=!1})=>{let{state:p,actions:m}=r,[_,T]=(0,E.useState)({}),A=(0,E.useRef)({}),[j,N]=(0,E.useState)({}),[P,Pe]=(0,E.useState)(null),I=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!P)return;let e=i[P.id],t=I.current?.querySelector(`[data-achievement-target="${P.id}"]`)??(e&&I.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[P]);let Ie=e=>{let t=i[e.id];T(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Pe({id:e.id})},[Ve,V]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!j[e]&&(m?.recordTitleDescriptionOpened?.(),c&&t&&s?.(e)),N(t=>!n||!U.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>i[e])),[e]:!0})},G=(e,t=!1)=>{j[e]||(m?.recordTitleDescriptionOpened?.(),c&&t&&s?.(e)),H(N,e)},K=n(),q=!!o&&te(p,y[`achievements section`]),Ke=new Set(t(p)),J=ne.map(e=>({...e,members:a.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===c).filter(e=>!e.reveal||te(p,e.reveal)||e.members.some(e=>g(p,e))),Y=c?J.reduce((e,t)=>e+t.members.length,0):0,X=c?J.reduce((e,t)=>e+t.members.filter(e=>w(p,e.id)).length,0):0,Z=He(p,J.flatMap(e=>e.members)),Q=ee(p),qe=J.reduce((e,t)=>e+b(p,t.id).bonus,0),$=J.reduce((e,t)=>e+b(p,t.id).total,0),Je=(0,D.jsxs)(ce,{ref:I,children:[c?(0,D.jsxs)(le,{children:[(0,D.jsxs)(e,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{m?.recordEasterEgg?.(`darkWebAddressTapped`),V(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Ve?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${X} of ${Y}`,children:[X,`/`,Y,` leaks`]})]}),(0,D.jsx)(L,{$percent:Y>0?Math.round(X/Y*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(e,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Q} of ${$}${qe>0?`, including ${qe} bonus`:``}`,children:[Q,`/`,$,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((v(p)-1)*100),`%`]})]})}),(0,D.jsx)(L,{$percent:$>0?Math.round(Q/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,D.jsxs)(Re,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Ie(e),type:`button`,children:[(0,D.jsxs)(ze,{children:[(0,D.jsx)(`strong`,{children:e.name}),(0,D.jsxs)(R,{$color:K.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,D.jsx)(be,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(L,{$percent:Math.round(t/n*100)}),(0,D.jsx)(M,{kind:`requirement`,label:`${e.name} up next details`,children:C(e)})]},e.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:J.map(e=>{let t=e.members.filter(e=>w(p,e.id)).length,n=Ke.has(e.id),r=b(p,e.id),i=Be(e.members),a=i.length===1&&i[0].levels?i[0]:null;A.current[e.id]??=t>0&&!n;let s=c||(_[e.id]??A.current[e.id]),l=n&&!s?null:[...e.members].reverse().find(e=>w(p,e.id)),u=`${t}/${e.members.length}${n&&r.bonus>0?` · +${r.bonus} star${r.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${e.name} achievement group`,children:[!c&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":s,"aria-label":`${e.name}${l?` · ${l.name}`:``} · ${u} group`,onClick:()=>T(t=>({...t,[e.id]:!s})),type:`button`,children:[(0,D.jsx)(ye,{children:e.name}),(0,D.jsxs)(ge,{children:[l&&(0,D.jsx)(_e,{"aria-label":`${e.name} latest ${l.name}`,children:l.name}),l&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(R,{$color:n?K.color.good:K.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${n?`, group complete`:``}`,style:{fontSize:`inherit`},children:u}),(0,D.jsx)(be,{$open:s,"aria-hidden":`true`,children:`›`})]})]})}),!s&&t>0&&(0,D.jsx)(L,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),s&&i.map(t=>{if(t.levels){let n=t.levels.filter(e=>w(p,e.id)).length,r=t.levels.length,i=n===r,s=t.levels.find(e=>!w(p,e.id)),c=g(p,s),l=[...t.levels].reverse().find(e=>w(p,e.id))??t.levels[0],u=a?s?`Next: ${s.name}`:`All ${r} levels`:l.name,d=!a&&s&&s!==l?`Next: ${s.name}`:!a&&s?`Next`:``,m=s&&c?F(C(s),z(p,s,!1)):``,_=s&&(m||d!==`Next`)?[d,m].filter(Boolean).join(d===`Next`?`: `:` · `):null,v=h(t.levels[0])&&t.levels.every(e=>h(e)===h(t.levels[0]))?t.levels[0]:null,y=v&&(t.levels.every(e=>x(e)===x(v))?x(v):h(v)),ee=i?v?[`Each level: ${h(v)}`]:Ne(t.levels.filter((e,n)=>!Me(p,t.levels,n)).map(h).filter(Boolean)):[];return(0,D.jsx)(f,{id:t.key,onOpenChange:W(t.key),open:!!j[t.key],title:a?e.name:t.name,children:e=>{let s=!e.wide&&e.open;return(0,D.jsxs)(xe,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${n} of ${r}`,children:[(0,D.jsx)(k,{$earned:i,"aria-hidden":`true`,children:i?`✓`:a?n:`○`}),(0,D.jsxs)(Se,{$earned:n>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Le,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${u}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:u})})}),(0,D.jsxs)(Fe,{children:[!s&&(0,D.jsx)(B,{compact:!0,entry:t,state:p}),!a&&!i&&(0,D.jsxs)(R,{$color:K.color.textMuted,children:[n,`/`,r]})]})]}),s&&(0,D.jsx)(B,{entry:t,state:p}),!s&&_&&(0,D.jsx)(M,{kind:`requirement`,label:`${t.name} next requirement`,children:_}),!s&&ee.length>0&&(0,D.jsx)(M,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:ee.join(`, `)}),s&&t.levels.map((e,n)=>{let r=w(p,e.id),i=g(p,e),a=!!j[e.id],s=i?r?`earned`:`open`:`hidden`,c=r?null:z(p,e,!1),l=!v&&(a||!Me(p,t.levels,n));return(0,D.jsxs)(Ee,{"aria-label":`${t.name} level ${n+1} ${i?r?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(De,{children:(0,D.jsxs)(Ce,{$oneLine:!0,style:{color:K.color.text,minWidth:0},children:[(0,D.jsx)(Te,{state:s}),i?(0,D.jsxs)(O,{"data-achievement-target":e.id,"aria-expanded":a,"aria-label":`${e.name} details`,onClick:()=>G(e.id),type:`button`,children:[n+1,`. `,e.name]}):`${n+1}. ${e.name}`,i&&e.details&&q&&(0,D.jsx)(Oe,{"aria-label":`${e.name} in the Manual`,onClick:()=>o(e.id),type:`button`,children:`ⓘ`}),i&&!a&&(!r||!h(e))&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(we,{"aria-label":`requirement`,role:`img`,children:`◎`}),F(C(e),c,e.progressLabel)]}),i&&!a&&r&&l&&h(e)&&(0,D.jsxs)(Ae,{children:[(0,D.jsx)(we,{"aria-label":`reward`,role:`img`,children:`🎁`}),h(e)]})]})}),i&&a&&(0,D.jsxs)(je,{children:[(0,D.jsx)(M,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:F(S(e),c,e.progressLabel)}),x(e)&&(0,D.jsx)(M,{earned:r,full:!0,kind:`reward`,label:`${e.name} reward ${r?`earned`:`pending`}`,children:x(e)})]})]},e.id)}),s&&v&&(0,D.jsxs)(M,{earned:n>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,y]})]}),e.wide&&e.render((0,D.jsx)(We,{entry:t,manualOpen:q,onOpenManual:o,sharedBonus:v,sharedText:y,state:p}))]})}},t.key)}let{def:n}=t,r=w(p,n.id),i=n.secret&&!r,s=!i&&!g(p,n),l=(t=null)=>{let a=!t?.wide&&!!t?.open,l=i||s||r?null:z(p,n,!1),u=i?`???`:n.name,d=i||s?null:a?x(n):h(n),f=i||s||r&&!a&&d?``:F(a?S(n):C(n),l,n.progressLabel),m=d&&(r||a);return(0,D.jsxs)(xe,{$selected:!!(t?.wide&&t.open),"aria-label":`${u} achievement ${r?`earned`:`not yet earned`}`,children:[r?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):s?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:i?`?`:`○`}),(0,D.jsxs)(Se,{$earned:r,style:{flex:1,minWidth:0},children:[i||s?(0,D.jsx)(`strong`,{children:u}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":n.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${n.name} details`,onClick:t.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:u})}),n.details&&q&&(0,D.jsx)(Oe,{"aria-label":`${n.name} in the Manual`,onClick:()=>o(n.id),type:`button`,children:`ⓘ`})]}),f&&(0,D.jsx)(M,{full:a,kind:`requirement`,label:`${n.name} requirement`,children:f}),m&&(0,D.jsx)(M,{earned:r,full:a||c,kind:`reward`,label:`${n.name} reward ${r?`earned`:`pending`}`,children:d})]}),t?.wide&&t.render((0,D.jsx)(Ue,{def:n,groupName:e.name,manualOpen:q,onOpenManual:o,state:p}))]})};return i||s?(0,D.jsx)(E.Fragment,{children:l()},n.id):(0,D.jsx)(f,{id:n.id,onOpenChange:W(n.id,r),open:!!j[n.id],title:n.name,children:l},n.id)})]},e.id)})})]});if(c)return(0,D.jsx)(l,{theme:d,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Je})});let Ye=Z[0]&&(i[Z[0].def.id]?.id??Z[0].def.id),Xe=Z[0]?.def.group;return(0,D.jsxs)(re,{defaultId:Ye??null,enabled:u,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(Ge,{onChange:e=>{U.current=e,e&&Ye&&_[Xe]!==!1&&(Object.entries(j).some(([e,t])=>t&&!i[e])||(T(e=>Xe in e?e:{...e,[Xe]:!0}),N(e=>({...e,[Ye]:!0}))))}}),Je]})};export{ie as DARK_WEB_ADDRESS,K as default};