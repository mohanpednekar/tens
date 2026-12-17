import{An as e,B as t,Dn as n,En as r,G as i,H as a,K as o,Mn as s,Mr as c,Nr as l,On as u,Qt as d,Tn as f,V as p,W as m,_i as h,aa as g,ca as _,ci as v,jn as y,jr as b,kn as x,la as S,oa as C,pi as w,q as ee,qn as te,sa as ne,vi as re,yi as T}from"./index-DiJObWSj.js";var E=S(_(),1),D=w(),ie=`tens2dkwebq7ylr3x.onion`,ae=g.div`
  background: linear-gradient(145deg, #1c122b, ${i.surface});
  border: 2px dotted ${i.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${i.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,oe=g.button`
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
  &:focus-visible { outline: 2px solid ${i.accent}; }
  color: ${i.textFaint};
  font-size: 0.75rem;
`,se=g.span`
  color: ${i.text};
  font-size: 0.75rem;
`,ce=g.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,le=g.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ue=g.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,de=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,fe=g(t)`
  gap: 0.4rem;
`,pe=g(t)`
  gap: 0.35rem;
`,me=g.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=g.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,ge=g.span`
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
`,_e=g.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,O=g.button`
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
`,ve=g(O)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ye=g.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,be=g.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,xe=g.div`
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
`,k=g.span`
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
`,Se=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,A=g.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=g(A)`
  border-top: 1px solid currentColor;
  margin-top: 0.15rem;
  padding-top: 0.2rem;
  font-weight: 600;
`,M=g.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=g(M)`
  margin-left: 0.5em;
`,N={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},P=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>{let o=e===`reward`;return(0,D.jsxs)(o?j:A,{$oneLine:!t,$tone:o?n?`good`:`text`:void 0,role:o?`group`:void 0,"aria-label":r,style:i,children:[(0,D.jsx)(M,{"aria-hidden":o||void 0,"aria-label":o?void 0:N[e].label,role:o?void 0:`img`,children:N[e].glyph}),a]})},F={earned:`✓`,open:`○`,hidden:`🔒`},we=g(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Te=({state:e})=>(0,D.jsx)(we,{$earned:e===`earned`,"aria-hidden":`true`,children:F[e]}),Ee=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,De=g.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Oe=g(O)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,ke=g.span`
  color: ${e=>e.theme.color.textMuted};
`,Ae=g.span`
  color: ${e=>e.theme.color.good};
  font-weight: 600;
`,je=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Me=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&c(e,r.id)),Ne=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},L=e=>e>5?10:14,Pe=g.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${L(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Fe=g.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Ie=g.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Le=g.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Re=g(O)`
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
`,ze=g.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=g.span`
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
`,z=g.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Be=e=>{let t=[],n={};return e.forEach(e=>{let r=T[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Ve=3,He=(e,t)=>t.filter(t=>!t.secret&&!c(e,t.id)&&l(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Ve),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!c(t,e.id)),i=e.levels.filter(e=>c(t,e.id)).length;return(0,D.jsx)(Pe,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,D.jsx)(Ie,{$state:c(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=g.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,Ue=g.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,G=({def:e,onOpenManual:t})=>(0,D.jsx)(v,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),We=({def:e,state:t,groupName:n,manualOpen:i,onOpenManual:a})=>{let o=c(t,e.id),s=o?null:B(t,e,!1),l=x(e);return(0,D.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(U,{$earned:o,children:[o?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(r(e),s,e.progressLabel)}),l&&(0,D.jsx)(P,{earned:o,full:!0,kind:`reward`,label:`${e.name} reward ${o?`earned`:`pending`}`,children:l}),e.details&&i&&(0,D.jsx)(G,{def:e,onOpenManual:a})]})},Ge=({entry:e,state:t,sharedBonus:n,sharedText:i,manualOpen:a,onOpenManual:o})=>{let s=e.levels.filter(e=>c(t,e.id)).length;return(0,D.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,D.jsxs)(U,{$earned:s===e.levels.length,children:[s,`/`,e.levels.length,` levels`]}),(0,D.jsx)(V,{entry:e,state:t}),e.levels.map((i,s)=>{let u=c(t,i.id),d=l(t,i),f=u?null:B(t,i,!1),p=!n&&x(i);return(0,D.jsxs)(W,{"aria-label":`${e.name} level ${s+1} ${d?u?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsxs)(Ue,{children:[(0,D.jsx)(Te,{state:d?u?`earned`:`open`:`hidden`}),(0,D.jsxs)(`strong`,{children:[s+1,`. `,i.name]})]}),d&&(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${i.name} requirement`,children:I(r(i),f,i.progressLabel)}),d&&p&&(0,D.jsx)(P,{earned:u,full:!0,kind:`reward`,label:`${i.name} reward ${u?`earned`:`pending`}`,children:p}),d&&i.details&&a&&(0,D.jsx)(G,{def:i,onOpenManual:o})]},i.id)}),n&&(0,D.jsxs)(P,{earned:s>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,i]})]})},Ke=({onChange:e})=>{let t=m(),n=(0,E.useRef)(e);return n.current=e,(0,E.useLayoutEffect)(()=>{n.current(t)},[t]),null},K=({game:t,onOpenManual:i,onOpenLeak:u,darkWeb:m=!1,tabletSinglePage:g=!1})=>{let{state:_,actions:v}=t,[S,w]=(0,E.useState)({}),j=(0,E.useRef)({}),[M,N]=(0,E.useState)({}),[F,we]=(0,E.useState)(null),L=(0,E.useRef)(null);(0,E.useLayoutEffect)(()=>{if(!F)return;let e=T[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Pe=e=>{let t=T[e.id];w(t=>({...t,[e.group]:!0})),N(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),we({id:e.id})},[Ie,Ve]=(0,E.useState)(!1),H=(e,t)=>e(e=>({...e,[t]:!e[t]})),U=(0,E.useRef)(!1),W=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!M[e]&&(v?.recordTitleDescriptionOpened?.(),m&&t&&u?.(e)),N(t=>!n||!U.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>T[e])),[e]:!0})},Ue=(e,t=!1)=>{M[e]||(v?.recordTitleDescriptionOpened?.(),m&&t&&u?.(e)),H(N,e)},G=ne(),K=!!i&&b(_,d[`achievements section`]),qe=new Set(te(_)),q=re.map(e=>({...e,members:h.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===m).filter(e=>!e.reveal||b(_,e.reveal)||e.members.some(e=>l(_,e))),J=m?q.reduce((e,t)=>e+t.members.length,0):0,Y=m?q.reduce((e,t)=>e+t.members.filter(e=>c(_,e.id)).length,0):0,X=He(_,q.flatMap(e=>e.members)),Z=s(_),Je=q.reduce((e,t)=>e+f(_,t.id).bonus,0),Q=q.reduce((e,t)=>e+f(_,t.id).total,0),Ye=(0,D.jsxs)(ce,{ref:L,children:[m?(0,D.jsxs)(le,{children:[(0,D.jsxs)(ee,{title:`Dark web`,children:[(0,D.jsx)(oe,{type:`button`,onClick:()=>{v?.recordEasterEgg?.(`darkWebAddressTapped`),Ve(!0)},children:ie}),(0,D.jsx)(se,{role:`status`,children:Ie?`404 · Address not found.`:``}),(0,D.jsxs)(ue,{"aria-label":`secrets ${Y} of ${J}`,children:[Y,`/`,J,` leaks`]})]}),(0,D.jsx)(R,{$percent:J>0?Math.round(Y/J*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,D.jsxs)(le,{children:[(0,D.jsx)(ee,{title:`Achievements`,children:(0,D.jsxs)(ue,{children:[(0,D.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[Z,`/`,Q,` stars`]}),` · `,(0,D.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((n(_)-1)*100),`%`]})]})}),(0,D.jsx)(R,{$percent:Q>0?Math.round(Z/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,D.jsxs)(fe,{"aria-label":`up next`,children:[(0,D.jsx)(he,{children:`Up next`}),X.map(({def:t,current:n,target:r})=>(0,D.jsxs)(Re,{"aria-label":`${t.name} up next ${n} of ${r}`,onClick:()=>Pe(t),type:`button`,children:[(0,D.jsxs)(ze,{children:[(0,D.jsx)(`strong`,{children:t.name}),(0,D.jsxs)(z,{$color:G.color.textMuted,children:[t.progressLabel?`${t.progressLabel}: `:``,n,`/`,r,(0,D.jsx)(be,{"aria-hidden":`true`,children:`›`})]})]}),(0,D.jsx)(R,{$percent:Math.round(n/r*100)}),(0,D.jsx)(P,{kind:`requirement`,label:`${t.name} up next details`,children:e(t)})]},t.id))]}),(0,D.jsx)(de,{"aria-label":`achievements page`,children:q.map(t=>{let n=t.members.filter(e=>c(_,e.id)).length,a=qe.has(t.id),o=f(_,t.id),s=Be(t.members),u=s.length===1&&s[0].levels?s[0]:null;j.current[t.id]??=n>0&&!a;let d=m||(S[t.id]??j.current[t.id]),h=a&&!d?null:[...t.members].reverse().find(e=>c(_,e.id)),g=`${n}/${t.members.length}${a&&o.bonus>0?` · +${o.bonus} star${o.bonus===1?``:`s`}`:``}`;return(0,D.jsxs)(pe,{"aria-label":`${t.name} achievement group`,children:[!m&&(0,D.jsx)(me,{children:(0,D.jsxs)(ve,{"aria-expanded":d,"aria-label":`${t.name}${h?` · ${h.name}`:``} · ${g} group`,onClick:()=>w(e=>({...e,[t.id]:!d})),type:`button`,children:[(0,D.jsx)(ye,{children:t.name}),(0,D.jsxs)(ge,{children:[h&&(0,D.jsx)(_e,{"aria-label":`${t.name} latest ${h.name}`,children:h.name}),h&&(0,D.jsx)(`span`,{children:`\xA0·\xA0`}),(0,D.jsx)(z,{$color:a?G.color.good:G.color.textMuted,"aria-label":`${t.name} ${n} of ${t.members.length} earned${a?`, group complete`:``}`,style:{fontSize:`inherit`},children:g}),(0,D.jsx)(be,{$open:d,"aria-hidden":`true`,children:`›`})]})]})}),!d&&n>0&&(0,D.jsx)(R,{$percent:Math.round(n/t.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),d&&s.map(n=>{if(n.levels){let a=n.levels.filter(e=>c(_,e.id)).length,o=n.levels.length,s=a===o,d=n.levels.find(e=>!c(_,e.id)),f=l(_,d),m=[...n.levels].reverse().find(e=>c(_,e.id))??n.levels[0],h=u?d?`Next: ${d.name}`:`All ${o} levels`:m.name,g=!u&&d&&d!==m?`Next: ${d.name}`:!u&&d?`Next`:``,v=d&&f?I(e(d),B(_,d,!1)):``,b=d&&(v||g!==`Next`)?[g,v].filter(Boolean).join(g===`Next`?`: `:` · `):null,S=y(n.levels[0])&&n.levels.every(e=>y(e)===y(n.levels[0]))?n.levels[0]:null,C=S&&(n.levels.every(e=>x(e)===x(S))?x(S):y(S)),w=s?S?[`Each level: ${y(S)}`]:Ne(n.levels.filter((e,t)=>!Me(_,n.levels,t)).map(y).filter(Boolean)):[];return(0,D.jsx)(p,{id:n.key,onOpenChange:W(n.key),open:!!M[n.key],title:u?t.name:n.name,children:t=>{let d=!t.wide&&t.open;return(0,D.jsxs)(xe,{$selected:t.wide&&t.open,"aria-label":`${n.name} achievement level ${a} of ${o}`,children:[(0,D.jsx)(k,{$earned:s,"aria-hidden":`true`,children:s?`✓`:u?a:`○`}),(0,D.jsxs)(Se,{$earned:a>0,style:{flex:1,minWidth:0},children:[(0,D.jsxs)(Le,{children:[(0,D.jsx)(`span`,{style:{minWidth:0},children:(0,D.jsx)(O,{"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${h}, ${n.name} details`,"data-achievement-series":n.key,onClick:t.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:h})})}),(0,D.jsxs)(Fe,{children:[!d&&(0,D.jsx)(V,{compact:!0,entry:n,state:_}),!u&&!s&&(0,D.jsxs)(z,{$color:G.color.textMuted,children:[a,`/`,o]})]})]}),d&&(0,D.jsx)(V,{entry:n,state:_}),!d&&b&&(0,D.jsx)(P,{kind:`requirement`,label:`${n.name} next requirement`,children:b}),!d&&w.length>0&&(0,D.jsx)(P,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:w.join(`, `)}),d&&n.levels.map((t,a)=>{let o=c(_,t.id),s=l(_,t),u=!!M[t.id],d=s?o?`earned`:`open`:`hidden`,f=o?null:B(_,t,!1),p=!S&&(u||!Me(_,n.levels,a));return(0,D.jsxs)(Ee,{"aria-label":`${n.name} level ${a+1} ${s?o?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,D.jsx)(De,{children:(0,D.jsxs)(A,{$oneLine:!0,style:{color:G.color.text,minWidth:0},children:[(0,D.jsx)(Te,{state:d}),s?(0,D.jsxs)(O,{"data-achievement-target":t.id,"aria-expanded":u,"aria-label":`${t.name} details`,onClick:()=>Ue(t.id),type:`button`,children:[a+1,`. `,t.name]}):`${a+1}. ${t.name}`,s&&t.details&&K&&(0,D.jsx)(Oe,{"aria-label":`${t.name} in the Manual`,onClick:()=>i(t.id),type:`button`,children:`ⓘ`}),s&&!u&&(!o||!y(t))&&(0,D.jsxs)(ke,{children:[(0,D.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(e(t),f,t.progressLabel)]}),s&&!u&&o&&p&&y(t)&&(0,D.jsxs)(Ae,{role:`group`,"aria-label":`${t.name} reward earned`,children:[(0,D.jsx)(Ce,{"aria-hidden":`true`,children:`🎁`}),y(t)]})]})}),s&&u&&(0,D.jsxs)(je,{children:[(0,D.jsx)(P,{full:!0,kind:`requirement`,label:`${t.name} requirement`,children:I(r(t),f,t.progressLabel)}),x(t)&&(0,D.jsx)(P,{earned:o,full:!0,kind:`reward`,label:`${t.name} reward ${o?`earned`:`pending`}`,children:x(t)})]})]},t.id)}),d&&S&&(0,D.jsxs)(P,{earned:a>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,C]})]}),t.wide&&t.render((0,D.jsx)(Ge,{entry:n,manualOpen:K,onOpenManual:i,sharedBonus:S,sharedText:C,state:_}))]})}},n.key)}let{def:a}=n,o=c(_,a.id),s=a.secret&&!o,d=!s&&!l(_,a),f=(n=null)=>{let c=!n?.wide&&!!n?.open,l=s||d||o?null:B(_,a,!1),u=s?`???`:a.name,f=s||d?null:c?x(a):y(a),p=s||d||o&&!c&&f?``:I(c?r(a):e(a),l,a.progressLabel),h=f&&(o||c);return(0,D.jsxs)(xe,{$selected:!!(n?.wide&&n.open),"aria-label":`${u} achievement ${o?`earned`:`not yet earned`}`,children:[o?(0,D.jsx)(k,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):d?(0,D.jsx)(k,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,D.jsx)(k,{"aria-hidden":`true`,children:s?`?`:`○`}),(0,D.jsxs)(Se,{$earned:o,style:{flex:1,minWidth:0},children:[s||d?(0,D.jsx)(`strong`,{children:u}):(0,D.jsxs)(`span`,{children:[(0,D.jsx)(O,{"data-achievement-target":a.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${a.name} details`,onClick:n.toggle,type:`button`,children:(0,D.jsx)(`strong`,{children:u})}),a.details&&K&&(0,D.jsx)(Oe,{"aria-label":`${a.name} in the Manual`,onClick:()=>i(a.id),type:`button`,children:`ⓘ`})]}),p&&(0,D.jsx)(P,{full:c,kind:`requirement`,label:`${a.name} requirement`,children:p}),h&&(0,D.jsx)(P,{earned:o,full:c||m,kind:`reward`,label:`${a.name} reward ${o?`earned`:`pending`}`,children:f})]}),n?.wide&&n.render((0,D.jsx)(We,{def:a,groupName:t.name,manualOpen:K,onOpenManual:i,state:_}))]})};return s||d?(0,D.jsx)(E.Fragment,{children:f()},a.id):(0,D.jsx)(p,{id:a.id,onOpenChange:W(a.id,o),open:!!M[a.id],title:a.name,children:f},a.id)})]},t.id)})})]});if(m)return(0,D.jsx)(C,{theme:o,children:(0,D.jsx)(ae,{"data-dark-web-frame":!0,children:Ye})});let Xe=X[0]&&(T[X[0].def.id]?.id??X[0].def.id),$=X[0]?.def.group;return(0,D.jsxs)(a,{defaultId:Xe??null,enabled:g,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,D.jsx)(Ke,{onChange:e=>{U.current=e,e&&Xe&&S[$]!==!1&&(Object.entries(M).some(([e,t])=>t&&!T[e])||(w(e=>$ in e?e:{...e,[$]:!0}),N(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{ie as DARK_WEB_ADDRESS,K as default};