import{$t as e,C as t,Dt as n,E as r,Jn as i,Jt as a,Kn as o,Kt as s,Pt as c,Qt as l,T as u,Xt as d,Yt as f,Zt as p,_r as m,b as h,ci as g,fi as _,oi as v,pi as y,pn as b,qn as x,qt as S,si as C,vr as w,w as T,wt as ee,x as te,y as E,yr as D}from"./index-BjG7vN6L.js";var O=y(_(),1),k=c(),ne=`tens2dkwebq7ylr3x.onion`,re=v.div`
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
`,ie=v.button`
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
`,ae=v.span`
  color: ${T.text};
  font-size: 0.75rem;
`,oe=v.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,se=v.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,ce=v.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,le=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,ue=v(E)`
  gap: 0.4rem;
`,de=v(E)`
  gap: 0.35rem;
`,fe=v.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,pe=v.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=v.span`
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
`,he=v.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,A=v.button`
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
`,ge=v(A)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,_e=v.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ve=v.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,ye=v.div`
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
`,j=v.span`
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
`,be=v.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,xe=v.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,M=v.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Se=v(M)`
  margin-left: 0.5em;
`,N={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},P=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,k.jsxs)(xe,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,k.jsx)(M,{"aria-label":N[e].label,role:`img`,children:N[e].glyph}),a]}),F={earned:`✓`,open:`○`,hidden:`🔒`},I=v(M)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,Ce=({state:e})=>(0,k.jsx)(I,{$earned:e===`earned`,"aria-hidden":`true`,children:F[e]}),we=v.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Te=v.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ee=v(A)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,De=v.span`
  color: ${e=>e.theme.color.textMuted};
`,Oe=v.span`
  color: ${e=>e.theme.color.good};
`,ke=v.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,Ae=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&x(e,r.id)),je=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),L=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Me=e=>e>5?10:14,R=v.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Me(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Ne=v.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Pe=v.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Fe=v.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Ie=v(A)`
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
`,Le=v.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,z=v.span`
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
`,B=v.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,V=(e,t,n)=>{let r=f(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},Re=e=>{let t=[],n={};return e.forEach(e=>{let r=D[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},ze=3,Be=(e,t)=>t.filter(t=>!t.secret&&!x(e,t.id)&&i(e,t)).map(t=>({def:t,progress:f(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,ze),H=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!x(t,e.id)),i=e.levels.filter(e=>x(t,e.id)).length;return(0,k.jsx)(R,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,k.jsx)(Pe,{$state:x(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},U=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,W=v.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,G=v.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,K=v.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,q=({def:e,onOpenManual:t})=>(0,k.jsx)(n,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),Ve=({def:e,state:t,groupName:n,manualOpen:r,onOpenManual:i})=>{let a=x(t,e.id),o=a?null:V(t,e,!1),s=d(e);return(0,k.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,k.jsxs)(W,{$earned:a,children:[a?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,k.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(S(e),o,e.progressLabel)}),s&&(0,k.jsx)(P,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:s}),e.details&&r&&(0,k.jsx)(q,{def:e,onOpenManual:i})]})},He=({entry:e,state:t,sharedBonus:n,sharedText:r,manualOpen:a,onOpenManual:o})=>{let s=e.levels.filter(e=>x(t,e.id)).length;return(0,k.jsxs)(U,{"aria-label":`${e.name} details`,children:[(0,k.jsxs)(W,{$earned:s===e.levels.length,children:[s,`/`,e.levels.length,` levels`]}),(0,k.jsx)(H,{entry:e,state:t}),e.levels.map((r,s)=>{let c=x(t,r.id),l=i(t,r),u=c?null:V(t,r,!1),f=!n&&d(r);return(0,k.jsxs)(G,{"aria-label":`${e.name} level ${s+1} ${l?c?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsxs)(K,{children:[(0,k.jsx)(Ce,{state:l?c?`earned`:`open`:`hidden`}),(0,k.jsxs)(`strong`,{children:[s+1,`. `,r.name]})]}),l&&(0,k.jsx)(P,{full:!0,kind:`requirement`,label:`${r.name} requirement`,children:L(S(r),u,r.progressLabel)}),l&&f&&(0,k.jsx)(P,{earned:c,full:!0,kind:`reward`,label:`${r.name} reward ${c?`earned`:`pending`}`,children:f}),l&&r.details&&a&&(0,k.jsx)(q,{def:r,onOpenManual:o})]},r.id)}),n&&(0,k.jsxs)(P,{earned:s>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,r]})]})},Ue=({onChange:e})=>{let n=t(),r=(0,O.useRef)(e);return r.current=e,(0,O.useLayoutEffect)(()=>{r.current(n)},[n]),null},J=({game:t,onOpenManual:n,onOpenLeak:c,darkWeb:f=!1,tabletSinglePage:_=!1})=>{let{state:v,actions:y}=t,[T,E]=(0,O.useState)({}),M=(0,O.useRef)({}),[N,F]=(0,O.useState)({}),[I,Me]=(0,O.useState)(null),R=(0,O.useRef)(null);(0,O.useLayoutEffect)(()=>{if(!I)return;let e=D[I.id],t=R.current?.querySelector(`[data-achievement-target="${I.id}"]`)??(e&&R.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[I]);let Pe=e=>{let t=D[e.id];E(t=>({...t,[e.group]:!0})),F(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Me({id:e.id})},[ze,U]=(0,O.useState)(!1),W=(e,t)=>e(e=>({...e,[t]:!e[t]})),G=(0,O.useRef)(!1),K=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!N[e]&&(y?.recordTitleDescriptionOpened?.(),f&&t&&c?.(e)),F(t=>!n||!G.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>D[e])),[e]:!0})},q=(e,t=!1)=>{N[e]||(y?.recordTitleDescriptionOpened?.(),f&&t&&c?.(e)),W(F,e)},J=g(),Y=!!n&&o(v,ee[`achievements section`]),We=new Set(b(v)),X=w.map(e=>({...e,members:m.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===f).filter(e=>!e.reveal||o(v,e.reveal)||e.members.some(e=>i(v,e))),Z=f?X.reduce((e,t)=>e+t.members.length,0):0,Ge=f?X.reduce((e,t)=>e+t.members.filter(e=>x(v,e.id)).length,0):0,Q=Be(v,X.flatMap(e=>e.members)),Ke=e(v),qe=X.reduce((e,t)=>e+s(v,t.id).bonus,0),$=X.reduce((e,t)=>e+s(v,t.id).total,0),Je=(0,k.jsxs)(oe,{ref:R,children:[f?(0,k.jsxs)(se,{children:[(0,k.jsxs)(r,{title:`Dark web`,children:[(0,k.jsx)(ie,{type:`button`,onClick:()=>{y?.recordEasterEgg?.(`darkWebAddressTapped`),U(!0)},children:ne}),(0,k.jsx)(ae,{role:`status`,children:ze?`404 · Address not found.`:``}),(0,k.jsxs)(ce,{"aria-label":`secrets ${Ge} of ${Z}`,children:[Ge,`/`,Z,` leaks`]})]}),(0,k.jsx)(z,{$percent:Z>0?Math.round(Ge/Z*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,k.jsxs)(se,{children:[(0,k.jsx)(r,{title:`Achievements`,children:(0,k.jsxs)(ce,{children:[(0,k.jsxs)(`span`,{"aria-label":`total stars ${Ke} of ${$}${qe>0?`, including ${qe} bonus`:``}`,children:[Ke,`/`,$,` stars`]}),` · `,(0,k.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((a(v)-1)*100),`%`]})]})}),(0,k.jsx)(z,{$percent:$>0?Math.round(Ke/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Q.length>0&&(0,k.jsxs)(ue,{"aria-label":`up next`,children:[(0,k.jsx)(pe,{children:`Up next`}),Q.map(({def:e,current:t,target:n})=>(0,k.jsxs)(Ie,{"aria-label":`${e.name} up next ${t} of ${n}`,onClick:()=>Pe(e),type:`button`,children:[(0,k.jsxs)(Le,{children:[(0,k.jsx)(`strong`,{children:e.name}),(0,k.jsxs)(B,{$color:J.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,n,(0,k.jsx)(ve,{"aria-hidden":`true`,children:`›`})]})]}),(0,k.jsx)(z,{$percent:Math.round(t/n*100)}),(0,k.jsx)(P,{kind:`requirement`,label:`${e.name} up next details`,children:p(e)})]},e.id))]}),(0,k.jsx)(le,{"aria-label":`achievements page`,children:X.map(e=>{let t=e.members.filter(e=>x(v,e.id)).length,r=We.has(e.id),a=s(v,e.id),o=Re(e.members),c=o.length===1&&o[0].levels?o[0]:null;M.current[e.id]??=t>0&&!r;let u=f||(T[e.id]??M.current[e.id]),m=r&&!u?null:[...e.members].reverse().find(e=>x(v,e.id)),g=`${t}/${e.members.length}${r&&a.bonus>0?` · +${a.bonus} star${a.bonus===1?``:`s`}`:``}`;return(0,k.jsxs)(de,{"aria-label":`${e.name} achievement group`,children:[!f&&(0,k.jsx)(fe,{children:(0,k.jsxs)(ge,{"aria-expanded":u,"aria-label":`${e.name}${m?` · ${m.name}`:``} · ${g} group`,onClick:()=>E(t=>({...t,[e.id]:!u})),type:`button`,children:[(0,k.jsx)(_e,{children:e.name}),(0,k.jsxs)(me,{children:[m&&(0,k.jsx)(he,{"aria-label":`${e.name} latest ${m.name}`,children:m.name}),m&&(0,k.jsx)(`span`,{children:`\xA0·\xA0`}),(0,k.jsx)(B,{$color:r?J.color.good:J.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${r?`, group complete`:``}`,style:{fontSize:`inherit`},children:g}),(0,k.jsx)(ve,{$open:u,"aria-hidden":`true`,children:`›`})]})]})}),!u&&t>0&&(0,k.jsx)(z,{$percent:Math.round(t/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),u&&o.map(t=>{if(t.levels){let r=t.levels.filter(e=>x(v,e.id)).length,a=t.levels.length,o=r===a,s=t.levels.find(e=>!x(v,e.id)),u=i(v,s),f=[...t.levels].reverse().find(e=>x(v,e.id))??t.levels[0],m=c?s?`Next: ${s.name}`:`All ${a} levels`:f.name,g=!c&&s&&s!==f?`Next: ${s.name}`:!c&&s?`Next`:``,_=s&&u?L(p(s),V(v,s,!1)):``,y=s&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,b=l(t.levels[0])&&t.levels.every(e=>l(e)===l(t.levels[0]))?t.levels[0]:null,C=b&&(t.levels.every(e=>d(e)===d(b))?d(b):l(b)),w=o?b?[`Each level: ${l(b)}`]:je(t.levels.filter((e,n)=>!Ae(v,t.levels,n)).map(l).filter(Boolean)):[];return(0,k.jsx)(h,{id:t.key,onOpenChange:K(t.key),open:!!N[t.key],title:c?e.name:t.name,children:e=>{let s=!e.wide&&e.open;return(0,k.jsxs)(ye,{$selected:e.wide&&e.open,"aria-label":`${t.name} achievement level ${r} of ${a}`,children:[(0,k.jsx)(j,{$earned:o,"aria-hidden":`true`,children:o?`✓`:c?r:`○`}),(0,k.jsxs)(be,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,k.jsxs)(Fe,{children:[(0,k.jsx)(`span`,{style:{minWidth:0},children:(0,k.jsx)(A,{"aria-controls":e.controls,"aria-expanded":e.open,"aria-label":`${m}, ${t.name} details`,"data-achievement-series":t.key,onClick:e.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:m})})}),(0,k.jsxs)(Ne,{children:[!s&&(0,k.jsx)(H,{compact:!0,entry:t,state:v}),!c&&!o&&(0,k.jsxs)(B,{$color:J.color.textMuted,children:[r,`/`,a]})]})]}),s&&(0,k.jsx)(H,{entry:t,state:v}),!s&&y&&(0,k.jsx)(P,{kind:`requirement`,label:`${t.name} next requirement`,children:y}),!s&&w.length>0&&(0,k.jsx)(P,{earned:!0,kind:`reward`,label:`${t.name} reward`,children:w.join(`, `)}),s&&t.levels.map((e,r)=>{let a=x(v,e.id),o=i(v,e),s=!!N[e.id],c=o?a?`earned`:`open`:`hidden`,u=a?null:V(v,e,!1),f=!b&&(s||!Ae(v,t.levels,r));return(0,k.jsxs)(we,{"aria-label":`${t.name} level ${r+1} ${o?a?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,k.jsx)(Te,{children:(0,k.jsxs)(xe,{$oneLine:!0,style:{color:J.color.text,minWidth:0},children:[(0,k.jsx)(Ce,{state:c}),o?(0,k.jsxs)(A,{"data-achievement-target":e.id,"aria-expanded":s,"aria-label":`${e.name} details`,onClick:()=>q(e.id),type:`button`,children:[r+1,`. `,e.name]}):`${r+1}. ${e.name}`,o&&e.details&&Y&&(0,k.jsx)(Ee,{"aria-label":`${e.name} in the Manual`,onClick:()=>n(e.id),type:`button`,children:`ⓘ`}),o&&!s&&(!a||!l(e))&&(0,k.jsxs)(De,{children:[(0,k.jsx)(Se,{"aria-label":`requirement`,role:`img`,children:`◎`}),L(p(e),u,e.progressLabel)]}),o&&!s&&a&&f&&l(e)&&(0,k.jsxs)(Oe,{children:[(0,k.jsx)(Se,{"aria-label":`reward`,role:`img`,children:`🎁`}),l(e)]})]})}),o&&s&&(0,k.jsxs)(ke,{children:[(0,k.jsx)(P,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:L(S(e),u,e.progressLabel)}),d(e)&&(0,k.jsx)(P,{earned:a,full:!0,kind:`reward`,label:`${e.name} reward ${a?`earned`:`pending`}`,children:d(e)})]})]},e.id)}),s&&b&&(0,k.jsxs)(P,{earned:r>0,full:!0,kind:`reward`,label:`${t.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,C]})]}),e.wide&&e.render((0,k.jsx)(He,{entry:t,manualOpen:Y,onOpenManual:n,sharedBonus:b,sharedText:C,state:v}))]})}},t.key)}let{def:r}=t,a=x(v,r.id),o=r.secret&&!a,s=!o&&!i(v,r),u=(t=null)=>{let i=!t?.wide&&!!t?.open,c=o||s||a?null:V(v,r,!1),u=o?`???`:r.name,m=o||s?null:i?d(r):l(r),h=o||s||a&&!i&&m?``:L(i?S(r):p(r),c,r.progressLabel),g=m&&(a||i);return(0,k.jsxs)(ye,{$selected:!!(t?.wide&&t.open),"aria-label":`${u} achievement ${a?`earned`:`not yet earned`}`,children:[a?(0,k.jsx)(j,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):s?(0,k.jsx)(j,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,k.jsx)(j,{"aria-hidden":`true`,children:o?`?`:`○`}),(0,k.jsxs)(be,{$earned:a,style:{flex:1,minWidth:0},children:[o||s?(0,k.jsx)(`strong`,{children:u}):(0,k.jsxs)(`span`,{children:[(0,k.jsx)(A,{"data-achievement-target":r.id,"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${r.name} details`,onClick:t.toggle,type:`button`,children:(0,k.jsx)(`strong`,{children:u})}),r.details&&Y&&(0,k.jsx)(Ee,{"aria-label":`${r.name} in the Manual`,onClick:()=>n(r.id),type:`button`,children:`ⓘ`})]}),h&&(0,k.jsx)(P,{full:i,kind:`requirement`,label:`${r.name} requirement`,children:h}),g&&(0,k.jsx)(P,{earned:a,full:i||f,kind:`reward`,label:`${r.name} reward ${a?`earned`:`pending`}`,children:m})]}),t?.wide&&t.render((0,k.jsx)(Ve,{def:r,groupName:e.name,manualOpen:Y,onOpenManual:n,state:v}))]})};return o||s?(0,k.jsx)(O.Fragment,{children:u()},r.id):(0,k.jsx)(h,{id:r.id,onOpenChange:K(r.id,a),open:!!N[r.id],title:r.name,children:u},r.id)})]},e.id)})})]});if(f)return(0,k.jsx)(C,{theme:u,children:(0,k.jsx)(re,{"data-dark-web-frame":!0,children:Je})});let Ye=Q[0]&&(D[Q[0].def.id]?.id??Q[0].def.id),Xe=Q[0]?.def.group;return(0,k.jsxs)(te,{defaultId:Ye??null,enabled:_,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,k.jsx)(Ue,{onChange:e=>{G.current=e,e&&Ye&&T[Xe]!==!1&&(Object.entries(N).some(([e,t])=>t&&!D[e])||(E(e=>Xe in e?e:{...e,[Xe]:!0}),F(e=>({...e,[Ye]:!0}))))}}),Je]})};export{ne as DARK_WEB_ADDRESS,J as default};