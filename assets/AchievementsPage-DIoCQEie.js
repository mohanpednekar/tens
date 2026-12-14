import{$n as e,$t as t,C as n,Cr as r,E as i,Mt as a,Qn as o,Qt as s,Sr as c,T as l,Zn as u,Zt as d,_i as f,b as p,di as m,en as h,fi as g,in as ee,kt as _,nn as v,pi as y,rn as b,tn as x,vi as S,vn as C,w,wr as T,x as te,y as E,zt as D}from"./index-D6emHeF7.js";var O=S(f(),1),k=D(),ne=`tens2dkwebq7ylr3x.onion`,re=m.div`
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
`,ie=m.button`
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
`,ae=m.span`
  color: ${w.text};
  font-size: 0.75rem;
`,oe=m.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,se=m.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ce=m.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,le=m.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,ue=m(E)`
  gap: 0.4rem;
`,de=m(E)`
  gap: 0.35rem;
`,fe=m.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,pe=m.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=m.span`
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
`,he=m.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,A=m.button`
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
`,ge=m(A)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,_e=m.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ve=m.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,ye=m.div`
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
`,j=m.span`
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
`,be=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,xe=m.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=m.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Se=m(M)`
  margin-left: 0.5em;
`,N={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},P=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,k.jsxs)(xe,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,k.jsx)(M,{"aria-label":N[e].label,role:`img`,children:N[e].glyph}),a]}),F={earned:`✓`,open:`○`,hidden:`🔒`},I=m(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Ce=({state:e})=>(0,k.jsx)(I,{$earned:e===`earned`,"aria-hidden":`true`,children:F[e]}),we=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Te=m.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ee=m(A)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,De=m.span`
  color: ${e=>e.theme.color.textMuted};
`,Oe=m.span`
  color: ${e=>e.theme.color.good};
`,ke=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Ae=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&o(e,r.id)),je=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),L=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Me=e=>e>5?10:14,R=m.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Me(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Ne=m.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Pe=m.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Fe=m.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ie=m(A)`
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
`,Le=m.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,z=m.span`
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
`,B=m.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,V=(e,t,n)=>{let r=h(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Re=e=>{let t=[],n={};return e.forEach(e=>{let r=T[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},ze=3,Be=(t,n)=>n.filter(n=>!n.secret&&!o(t,n.id)&&e(t,n)).map(e=>({def:e,progress:h(t,e.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,ze),H=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!o(t,e.id)),i=e.levels.filter(e=>o(t,e.id)).length;return(0,k.jsx)(R,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,k.jsx)(Pe,{$state:o(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},U=m.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,W=m.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,G=m.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,K=m.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,Ve=({def:e,onOpenManual:t})=>(0,k.jsx)(a,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=o(t,e.id),c=a?null:V(t,e,!1),l=x(e);return(0,k.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,k.jsxs)(W,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,k.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(s(e),c,e.progressLabel)}),l&&(0,k.jsx)(P,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:l}),e.details&&r&&(0,k.jsx)(Ve,{def:e,onOpenManual:i})]})},Ue=({entry:t,state:n,sharedBonus:r,sharedText:i,manualOpen:a,onOpenManual:c})=>{let l=t.levels.filter(e=>o(n,e.id)).length;return(0,k.jsxs)(U,{"aria-label":`${t.name} details`,children:[(0,k.jsxs)(W,{$earned:l===t.levels.length,children:[l,`/`,t.levels.length,` levels`]}),(0,k.jsx)(H,{entry:t,state:n}),t.levels.map((i,l)=>{let u=o(n,i.id),d=e(n,i),f=u?null:V(n,i,!1),p=!r&&x(i);return(0,k.jsxs)(G,{"aria-label":`${t.name} level ${l+1} ${d?u?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsxs)(K,{children:[(0,k.jsx)(Ce,{state:d?u?`earned`:`open`:`hidden`}),(0,k.jsxs)(`strong`,{children:[l+1,`. `,i.name]})]}),d&&(0,k.jsx)(P,{full:!0,kind:`requirement`,label:`${i.name} requirement`,children:L(s(i),f,i.progressLabel)}),d&&p&&(0,k.jsx)(P,{earned:u,full:!0,kind:`reward`,label:`${i.name} reward ${u?`earned`:`pending`}`,children:p}),d&&i.details&&a&&(0,k.jsx)(Ve,{def:i,onOpenManual:c})]},i.id)}),r&&(0,k.jsxs)(P,{earned:l>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,children:[`Each level: `,i]})]})},We=({onChange:e})=>{let t=n(),r=(0,O.useRef)(e);return r.current=e,(0,O.useLayoutEffect)(()=>{r.current(t)},[t]),null},q=({game:n,onOpenManual:a,onOpenLeak:f,darkWeb:m=!1,tabletSinglePage:h=!1})=>{let{state:S,actions:w}=n,[E,D]=(0,O.useState)({}),M=(0,O.useRef)({}),[N,F]=(0,O.useState)({}),[I,Me]=(0,O.useState)(null),R=(0,O.useRef)(null);(0,O.useLayoutEffect)(()=>{if(!I)return;let e=T[I.id],t=R.current?.querySelector(`[data-achievement-target="${I.id}"]`)??(e&&R.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[I]);let Pe=e=>{let t=T[e.id];D(t=>({...t,[e.group]:!0})),F(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Me({id:e.id})},[ze,U]=(0,O.useState)(!1),W=(e,t)=>e(e=>({...e,[t]:!e[t]})),G=(0,O.useRef)(!1),K=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!N[e]&&(w?.recordTitleDescriptionOpened?.(),m&&t&&f?.(e)),F(t=>!n||!G.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>T[e])),[e]:!0})},Ve=(e,t=!1)=>{N[e]||(w?.recordTitleDescriptionOpened?.(),m&&t&&f?.(e)),W(F,e)},q=y(),J=!!a&&u(S,_[`achievements section`]),Ge=new Set(C(S)),Y=r.map(e=>({...e,members:c.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===m).filter(t=>!t.reveal||u(S,t.reveal)||t.members.some(t=>e(S,t))),X=m?Y.reduce((e,t)=>e+t.members.length,0):0,Ke=m?Y.reduce((e,t)=>e+t.members.filter(e=>o(S,e.id)).length,0):0,Z=Be(S,Y.flatMap(e=>e.members)),qe=ee(S),Je=Y.reduce((e,t)=>e+d(S,t.id).bonus,0),Q=Y.reduce((e,t)=>e+d(S,t.id).total,0),Ye=(0,k.jsxs)(oe,{ref:R,children:[m?(0,k.jsxs)(se,{children:[(0,k.jsxs)(i,{title:`Dark web`,children:[(0,k.jsx)(ie,{type:`button`,onClick:()=>{w?.recordEasterEgg?.(`darkWebAddressTapped`),U(!0)},children:ne}),(0,k.jsx)(ae,{role:`status`,children:ze?`404 · Address not found.`:``}),(0,k.jsxs)(ce,{"aria-label":`secrets ${Ke} of ${X}`,children:[Ke,`/`,X,` leaks`]})]}),(0,k.jsx)(z,{$percent:X>0?Math.round(Ke/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,k.jsxs)(se,{children:[(0,k.jsx)(i,{title:`Achievements`,children:(0,k.jsxs)(ce,{children:[(0,k.jsxs)(`span`,{"aria-label":`total stars ${qe} of ${Q}${Je>0?`, including ${Je} bonus`:``}`,children:[qe,`/`,Q,` stars`]}),` · `,(0,k.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((t(S)-1)*100),`%`]})]})}),(0,k.jsx)(z,{$percent:Q>0?Math.round(qe/Q*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Z.length>0&&(0,k.jsxs)(ue,{"aria-label":`up next`,children:[(0,k.jsx)(pe,{children:`Up next`}),Z.map(({def:e,current:t,target:n})=>(0,k.jsxs)(Ie,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Pe(e),type:`button`,children:[(0,k.jsxs)(Le,{children:[(0,k.jsx)(`strong`,{children:e.name}),(0,k.jsxs)(B,{$color:q.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,k.jsx)(ve,{"aria-hidden":`true`,children:`›`})]})]}),(0,k.jsx)(z,{$percent:Math.round(t/n*100)}),(0,k.jsx)(P,{kind:`requirement`,label:`${e.name} up next details`,children:v(e)})]},e.id))]}),(0,k.jsx)(le,{"aria-label":`achievements page`,children:Y.map(t=>{let n=t.members.filter(e=>o(S,e.id)).length,r=Ge.has(t.id),i=d(S,t.id),c=Re(t.members),l=c.length===1&&c[0].levels?c[0]:null;M.current[t.id]??=n>0&&!r;let u=m||(E[t.id]??M.current[t.id]),f=r&&!u?null:[...t.members].reverse().find(e=>o(S,e.id)),h=`${n}/${t.members.length}${r&&i.bonus>0?` · +${i.bonus} star${i.bonus===1?``:`s`}`:``}`;return(0,k.jsxs)(de,{"aria-label":`${t.name} achievement group`,children:[!m&&(0,k.jsx)(fe,{children:(0,k.jsxs)(ge,{"aria-expanded":u,"aria-label":`${t.name}${f?` · ${f.name}`:``} · ${h} group`,onClick:()=>D(e=>({...e,[t.id]:!u})),type:`button`,children:[(0,k.jsx)(_e,{children:t.name}),(0,k.jsxs)(me,{children:[f&&(0,k.jsx)(he,{"aria-label":`${t.name} latest ${f.name}`,children:f.name}),f&&(0,k.jsx)(`span`,{children:`\xA0·\xA0`}),(0,k.jsx)(B,{$color:r?q.color.good:q.color.textMuted,"aria-label":`${t.name} ${n} of ${t.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:h}),(0,k.jsx)(ve,{$open:u,"aria-hidden":`true`,children:`›`})]})]})}),!u&&n>0&&(0,k.jsx)(z,{$percent:Math.round(n/t.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),u&&c.map(n=>{if(n.levels){let r=n.levels.filter(e=>o(S,e.id)).length,i=n.levels.length,c=r===i,u=n.levels.find(e=>!o(S,e.id)),d=e(S,u),f=[...n.levels].reverse().find(e=>o(S,e.id))??n.levels[0],m=l?u?`Next: ${u.name}`:`All ${i} levels`:f.name,h=!l&&u&&u!==f?`Next: ${u.name}`:!l&&u?`Next`:``,g=u&&d?L(v(u),V(S,u,!1)):``,ee=u&&(g||h!==`Next`)?[h,g].filter(Boolean).join(h===`Next`?`: `:` · `):null,_=b(n.levels[0])&&n.levels.every(e=>b(e)===b(n.levels[0]))?n.levels[0]:null,y=_&&(n.levels.every(e=>x(e)===x(_))?x(_):b(_)),C=c?_?[`Each level: ${b(_)}`]:je(n.levels.filter((e,t)=>!Ae(S,n.levels,t)).map(b).filter(Boolean)):[];return(0,k.jsx)(p,{id:n.key,onOpenChange:K(n.key),open:!!N[n.key],title:l?t.name:n.name,children:t=>{let u=!t.wide&&t.open;return(0,k.jsxs)(ye,{$selected:t.wide&&t.open,"aria-label":`${n.name} achievement level ${r} of ${i}`,children:[(0,k.jsx)(j,{$earned:c,"aria-hidden":`true`,children:c?`✓`:l?r:`○`}),(0,k.jsxs)(be,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,k.jsxs)(Fe,{children:[(0,k.jsx)(`span`,{style:{minWidth:0},children:(0,k.jsx)(A,{"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${m}, ${n.name} details`,"data-achievement-series":n.key,onClick:t.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:m})})}),(0,k.jsxs)(Ne,{children:[!u&&(0,k.jsx)(H,{compact:!0,entry:n,state:S}),!l&&!c&&(0,k.jsxs)(B,{$color:q.color.textMuted,children:[r,`/`,i]})]})]}),u&&(0,k.jsx)(H,{entry:n,state:S}),!u&&ee&&(0,k.jsx)(P,{kind:`requirement`,label:`${n.name} next requirement`,children:ee}),!u&&C.length>0&&(0,k.jsx)(P,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:C.join(`, `)}),u&&n.levels.map((t,r)=>{let i=o(S,t.id),c=e(S,t),l=!!N[t.id],u=c?i?`earned`:`open`:`hidden`,d=i?null:V(S,t,!1),f=!_&&(l||!Ae(S,n.levels,r));return(0,k.jsxs)(we,{"aria-label":`${n.name} level ${r+1} ${c?i?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsx)(Te,{children:(0,k.jsxs)(xe,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,k.jsx)(Ce,{state:u}),c?(0,k.jsxs)(A,{"data-achievement-target":t.id,"aria-expanded":l,"aria-label":`${t.name} details`,onClick:()=>Ve(t.id),type:`button`,children:[r+1,`. `,t.name]}):`${r+1}. ${t.name}`,c&&t.details&&J&&(0,k.jsx)(Ee,{"aria-label":`${t.name} in the Manual`,onClick:()=>a(t.id),type:`button`,children:`ⓘ`}),c&&!l&&(!i||!b(t))&&(0,k.jsxs)(De,{children:[(0,k.jsx)(Se,{"aria-label":`requirement`,role:`img`,children:`◎`}),L(v(t),d,t.progressLabel)]}),c&&!l&&i&&f&&b(t)&&(0,k.jsxs)(Oe,{children:[(0,k.jsx)(Se,{"aria-label":`reward`,role:`img`,children:`🎁`}),b(t)]})]})}),c&&l&&(0,k.jsxs)(ke,{children:[(0,k.jsx)(P,{full:!0,kind:`requirement`,label:`${t.name} requirement`,children:L(s(t),d,t.progressLabel)}),x(t)&&(0,k.jsx)(P,{earned:i,full:!0,kind:`reward`,label:`${t.name} reward ${i?`earned`:`pending`}`,children:x(t)})]})]},t.id)}),u&&_&&(0,k.jsxs)(P,{earned:r>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,y]})]}),t.wide&&t.render((0,k.jsx)(Ue,{entry:n,manualOpen:J,onOpenManual:a,sharedBonus:_,sharedText:y,state:S}))]})}},n.key)}let{def:r}=n,i=o(S,r.id),c=r.secret&&!i,u=!c&&!e(S,r),d=(e=null)=>{let n=!e?.wide&&!!e?.open,o=c||u||i?null:V(S,r,!1),l=c?`???`:r.name,d=c||u?null:n?x(r):b(r),f=c||u||i&&!n&&d?``:L(n?s(r):v(r),o,r.progressLabel),p=d&&(i||n);return(0,k.jsxs)(ye,{$selected:!!(e?.wide&&e.open),"aria-label":`${l} achievement ${i?`earned`:`not yet earned`}`,children:[i?(0,k.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):u?(0,k.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,k.jsx)(j,{"aria-hidden":`true`,children:c?`?`:`○`}),(0,k.jsxs)(be,{$earned:i,style:{flex:1,minWidth:0},children:[c||u?(0,k.jsx)(`strong`,{children:l}):(0,k.jsxs)(`span`,{children:[(0,k.jsx)(A,{"data-achievement-target":r.id,"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${r.name} details`,onClick:e.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:l})}),r.details&&J&&(0,k.jsx)(Ee,{"aria-label":`${r.name} in the Manual`,onClick:()=>a(r.id),type:`button`,children:`ⓘ`})]}),f&&(0,k.jsx)(P,{full:n,kind:`requirement`,label:`${r.name} requirement`,children:f}),p&&(0,k.jsx)(P,{earned:i,full:n||m,kind:`reward`,label:`${r.name} reward ${i?`earned`:`pending`}`,children:d})]}),e?.wide&&e.render((0,k.jsx)(He,{def:r,groupName:t.name,manualOpen:J,onOpenManual:a,state:S}))]})};return c||u?(0,k.jsx)(O.Fragment,{children:d()},r.id):(0,k.jsx)(p,{id:r.id,onOpenChange:K(r.id,i),open:!!N[r.id],title:r.name,children:d},r.id)})]},t.id)})})]});if(m)return(0,k.jsx)(g,{theme:l,children:(0,k.jsx)(re,{"data-dark-web-frame":!0,children:Ye})});let Xe=Z[0]&&(T[Z[0].def.id]?.id??Z[0].def.id),$=Z[0]?.def.group;return(0,k.jsxs)(te,{defaultId:Xe??null,enabled:h,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,k.jsx)(We,{onChange:e=>{G.current=e,e&&Xe&&E[$]!==!1&&(Object.entries(N).some(([e,t])=>t&&!T[e])||(D(e=>$ in e?e:{...e,[$]:!0}),F(e=>({...e,[Xe]:!0}))))}}),Ye]})};export{ne as DARK_WEB_ADDRESS,q as default};