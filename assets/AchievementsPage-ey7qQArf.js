import{$r as e,C as t,E as n,Ft as r,Gt as i,Hn as a,Jt as o,Kt as s,Ot as c,Qt as l,T as u,Tt as d,Un as f,Vn as p,Xt as m,Yt as h,Zt as g,ai as _,b as v,ei as y,fn as b,fr as x,mr as S,oi as C,pr as w,qt as ee,ti as te,w as T,x as ne,y as E}from"./index-DL0Mat2k.js";var D=C(_(),1),O=r(),re=`tens2dkwebq7ylr3x.onion`,ie=e.div`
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
`,ae=e.button`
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
`,oe=e.span`
  color: ${T.text};
  font-size: 0.75rem;
`,se=e.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ce=e.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,le=e.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ue=e.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,de=e(E)`
  gap: 0.4rem;
`,fe=e(E)`
  gap: 0.35rem;
`,pe=e.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=e.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=e.span`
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
`,ge=e.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=e.button`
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
`,_e=e(k)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,ve=e.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,ye=e.div`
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
`,A=e.span`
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
`,be=e.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,xe=e.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=e.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Se=e(j)`
  margin-left: 0.5em;
`,M={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},N=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,O.jsxs)(xe,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(j,{"aria-label":M[e].label,role:`img`,children:M[e].glyph}),a]}),P={earned:`✓`,open:`○`,hidden:`🔒`},F=e(j)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Ce=({state:e})=>(0,O.jsx)(F,{$earned:e===`earned`,"aria-hidden":`true`,children:P[e]}),we=e.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Te=e.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ee=e(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,De=e.span`
  color: ${e=>e.theme.color.textMuted};
`,Oe=e.span`
  color: ${e=>e.theme.color.good};
`,ke=e.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Ae=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&a(e,r.id)),je=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Me=e=>e>5?10:14,L=e.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Me(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Ne=e.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Pe=e.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Fe=e.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ie=e(k)`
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
`,Le=e.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=e.span`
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
`,z=e.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=o(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Re=e=>{let t=[],n={};return e.forEach(e=>{let r=S[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},ze=3,Be=(e,t)=>t.filter(t=>!t.secret&&!a(e,t.id)&&f(e,t)).map(t=>({def:t,progress:o(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,ze),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!a(t,e.id)),i=e.levels.filter(e=>a(t,e.id)).length;return(0,O.jsx)(L,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Pe,{$state:a(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=e.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=e.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=e.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,G=e.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(c,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ve=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let o=a(t,e.id),c=o?null:B(t,e,!1),l=h(e);return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:o,children:[o?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(s(e),c,e.progressLabel)}),l&&(0,O.jsx)(N,{earned:o,full:!0,kind:`reward`,label:`${e.name} reward ${o?`earned`:`pending`}`,children:l}),e.details&&r&&(0,O.jsx)(K,{def:e,onOpenManual:i})]})},He=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:i,onOpenManual:o})=>{let c=e.levels.filter(e=>a(t,e.id)).length;return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:c===e.levels.length,children:[c,`/`,e.levels.length,` levels`]}),(0,O.jsx)(V,{entry:e,state:t}),e.levels.map((r,c)=>{let l=a(t,r.id),u=f(t,r),d=l?null:B(t,r,!1),p=!n&&h(r);return(0,O.jsxs)(W,{"aria-label":`${e.name} level ${c+1} ${u?l?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(G,{children:[(0,O.jsx)(Ce,{state:u?l?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[c+1,`. `,r.name]})]}),u&&(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:I(s(r),d,r.progressLabel)}),u&&p&&(0,O.jsx)(N,{earned:l,full:!0,kind:`reward`,label:`${r.name} reward ${l?`earned`:`pending`}`,children:p}),u&&r.details&&i&&(0,O.jsx)(K,{def:r,onOpenManual:o})]},r.id)}),n&&(0,O.jsxs)(N,{earned:c>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Ue=({onChange:e})=>{let n=t(),r=(0,D.useRef)(e);return r.current=e,(0,D.useLayoutEffect)(()=>{r.current(n)},[n]),null},q=({game:e,onOpenManual:t,onOpenLeak:r,darkWeb:o=!1,tabletSinglePage:c=!1})=>{let{state:_,actions:C}=e,[T,E]=(0,D.useState)({}),j=(0,D.useRef)({}),[M,P]=(0,D.useState)({}),[F,Me]=(0,D.useState)(null),L=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!F)return;let e=S[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Pe=e=>{let t=S[e.id];E(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Me({id:e.id})},[ze,H]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:i})=>{n&&i&&!M[e]&&(C?.recordTitleDescriptionOpened?.(),o&&t&&r?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>S[e])),[e]:!0})},K=(e,t=!1)=>{M[e]||(C?.recordTitleDescriptionOpened?.(),o&&t&&r?.(e)),U(P,e)},q=te(),J=!!t&&p(_,d[`achievements section`]),We=new Set(b(_)),Y=w.map(e=>({...e,members:x.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===o).filter(e=>!e.reveal||p(_,e.reveal)||e.members.some(e=>f(_,e))),X=o?Y.reduce((e,t)=>e+t.members.length,0):0,Ge=o?Y.reduce((e,t)=>e+t.members.filter(e=>a(_,e.id)).length,0):0,Z=Be(_,Y.flatMap(e=>e.members)),Ke=l(_),qe=Y.reduce((e,t)=>e+i(_,t.id).bonus,0),Q=Y.reduce((e,t)=>e+i(_,t.id).total,0),Je=(0,O.jsxs)(se,{ref:L,children:[o?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(n,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{C?.recordEasterEgg?.(`darkWebAddressTapped`),H(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:ze?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${Ge} of ${X}`,children:[Ge,`/`,X,` leaks`]})]}),(0,O.jsx)(R,{$percent:X>0?Math.round(Ge/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(n,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${Ke} of ${Q}${qe>0?`, including ${qe} bonus`:``}`,children:[Ke,`/`,Q,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((ee(_)-1)*100),`%`]})]})}),(0,O.jsx)(R,{$percent:Q>0?Math.round(Ke/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,O.jsxs)(Ie,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Pe(e),type:`button`,children:[(0,O.jsxs)(Le,{children:[(0,O.jsx)(`strong`,{children:e.name}),(0,O.jsxs)(z,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,O.jsx)(ve,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(R,{$percent:Math.round(t/n*100)}),(0,O.jsx)(N,{kind:`requirement`,label:`${e.name} up next details`,children:m(e)})]},e.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:Y.map(e=>{let n=e.members.filter(e=>a(_,e.id)).length,r=We.has(e.id),c=i(_,e.id),l=Re(e.members),u=l.length===1&&l[0].levels?l[0]:null;j.current[e.id]??=n>0&&!r;let d=o||(T[e.id]??j.current[e.id]),p=r&&!d?null:[...e.members].reverse().find(e=>a(_,e.id)),y=`${n}/${e.members.length}${r&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${e.name} achievement group`,children:[!o&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":d,"aria-label":`${e.name}${p?` · ${p.name}`:``} · ${y} group`,onClick:()=>E(t=>({...t,[e.id]:!d})),type:`button`,children:[(0,O.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,O.jsxs)(he,{children:[p&&(0,O.jsx)(ge,{"aria-label":`${e.name} latest ${p.name}`,children:p.name}),p&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(z,{$color:r?q.color.good:q.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:y}),(0,O.jsx)(ve,{$open:d,"aria-hidden":`true`,children:`›`})]})]})}),!d&&n>0&&(0,O.jsx)(R,{$percent:Math.round(n/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),d&&l.map(n=>{if(n.levels){let r=n.levels.filter(e=>a(_,e.id)).length,i=n.levels.length,o=r===i,c=n.levels.find(e=>!a(_,e.id)),l=f(_,c),d=[...n.levels].reverse().find(e=>a(_,e.id))??n.levels[0],p=u?c?`Next: ${c.name}`:`All ${i} levels`:d.name,y=!u&&c&&c!==d?`Next: ${c.name}`:!u&&c?`Next`:``,b=c&&l?I(m(c),B(_,c,!1)):``,x=c&&(b||y!==`Next`)?[y,b].filter(Boolean).join(y===`Next`?`: `:` · `):null,S=g(n.levels[0])&&n.levels.every(e=>g(e)===g(n.levels[0]))?n.levels[0]:null,C=S&&(n.levels.every(e=>h(e)===h(S))?h(S):g(S)),w=o?S?[`Each level: ${g(S)}`]:je(n.levels.filter((e,t)=>!Ae(_,n.levels,t)).map(g).filter(Boolean)):[];return(0,O.jsx)(v,{id:n.key,onOpenChange:G(n.key),open:!!M[n.key],title:u?e.name:n.name,children:e=>{let c=!e.wide&&e.open;return(0,O.jsxs)(ye,{$selected:e.wide&&e.open,"aria-label":`${n.name} achievement level ${r} of ${i}`,children:[(0,O.jsx)(A,{$earned:o,"aria-hidden":`true`,children:o?`✓`:u?r:`○`}),(0,O.jsxs)(be,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Fe,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${p}, ${n.name} details`,"data-achievement-series":n.key,onClick:e.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:p})})}),(0,O.jsxs)(Ne,{children:[!c&&(0,O.jsx)(V,{compact:!0,entry:n,state:_}),!u&&!o&&(0,O.jsxs)(z,{$color:q.color.textMuted,children:[r,`/`,i]})]})]}),c&&(0,O.jsx)(V,{entry:n,state:_}),!c&&x&&(0,O.jsx)(N,{kind:`requirement`,label:`${n.name} next requirement`,children:x}),!c&&w.length>0&&(0,O.jsx)(N,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:w.join(`, `)}),c&&n.levels.map((e,r)=>{let i=a(_,e.id),o=f(_,e),c=!!M[e.id],l=o?i?`earned`:`open`:`hidden`,u=i?null:B(_,e,!1),d=!S&&(c||!Ae(_,n.levels,r));return(0,O.jsxs)(we,{"aria-label":`${n.name} level ${r+1} ${o?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Te,{children:(0,O.jsxs)(xe,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,O.jsx)(Ce,{state:l}),o?(0,O.jsxs)(k,{"data-achievement-target":e.id,"aria-expanded":c,"aria-label":`${e.name} details`,onClick:()=>K(e.id),type:`button`,children:[r+1,`. `,e.name]}):`${r+1}. ${e.name}`,o&&e.details&&J&&(0,O.jsx)(Ee,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,children:`ⓘ`}),o&&!c&&(!i||!g(e))&&(0,O.jsxs)(De,{children:[(0,O.jsx)(Se,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(m(e),u,e.progressLabel)]}),o&&!c&&i&&d&&g(e)&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Se,{"aria-label":`reward`,role:`img`,children:`🎁`}),g(e)]})]})}),o&&c&&(0,O.jsxs)(ke,{children:[(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(s(e),u,e.progressLabel)}),h(e)&&(0,O.jsx)(N,{earned:i,full:!0,kind:`reward`,label:`${e.name} reward ${i?`earned`:`pending`}`,children:h(e)})]})]},e.id)}),c&&S&&(0,O.jsxs)(N,{earned:r>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,C]})]}),e.wide&&e.render((0,O.jsx)(He,{entry:n,manualOpen:J,onOpenManual:t,sharedBonus:S,sharedText:C,state:_}))]})}},n.key)}let{def:r}=n,i=a(_,r.id),c=r.secret&&!i,l=!c&&!f(_,r),d=(n=null)=>{let a=!n?.wide&&!!n?.open,u=c||l||i?null:B(_,r,!1),d=c?`???`:r.name,f=c||l?null:a?h(r):g(r),p=c||l||i&&!a&&f?``:I(a?s(r):m(r),u,r.progressLabel),v=f&&(i||a);return(0,O.jsxs)(ye,{$selected:!!(n?.wide&&n.open),"aria-label":`${d} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):l?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,O.jsxs)(be,{$earned:i,style:{flex:1,minWidth:0},children:[c||l?(0,O.jsx)(`strong`,{children:d}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":r.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${r.name} details`,onClick:n.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:d})}),r.details&&J&&(0,O.jsx)(Ee,{"aria-label":`${r.name} in the Manual`,onClick:()=>t(r.id),type:`button`,children:`ⓘ`})]}),p&&(0,O.jsx)(N,{full:a,kind:`requirement`,label:`${r.name} requirement`,children:p}),v&&(0,O.jsx)(N,{earned:i,full:a||o,kind:`reward`,label:`${r.name} reward ${i?`earned`:`pending`}`,children:f})]}),n?.wide&&n.render((0,O.jsx)(Ve,{def:r,groupName:e.name,manualOpen:J,onOpenManual:t,state:_}))]})};return c||l?(0,O.jsx)(D.Fragment,{children:d()},r.id):(0,O.jsx)(v,{id:r.id,onOpenChange:G(r.id,i),open:!!M[r.id],title:r.name,children:d},r.id)})]},e.id)})})]});if(o)return(0,O.jsx)(y,{theme:u,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Je})});let Ye=Z[0]&&(S[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,O.jsxs)(ne,{defaultId:Ye??null,enabled:c,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(Ue,{onChange:e=>{W.current=e,e&&Ye&&T[$]!==!1&&(Object.entries(M).some(([e,t])=>t&&!S[e])||(E(e=>$ in e?e:{...e,[$]:!0}),P(e=>({...e,[Ye]:!0}))))}}),Je]})};export{re as DARK_WEB_ADDRESS,q as default};