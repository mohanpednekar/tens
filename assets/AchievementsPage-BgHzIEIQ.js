import{An as e,B as t,Dn as n,En as r,H as i,I as a,L as o,Mn as s,Mr as c,Nr as l,On as u,Qt as d,R as f,Tn as p,U as m,V as h,_i as g,aa as _,ci as v,jn as y,jr as b,kn as x,la as S,oa as C,pi as w,qn as ee,sa as te,ua as T,vi as ne,yi as E}from"./index-CrQSiGF4.js";var D=T(S(),1),O=w(),re=`tens2dkwebq7ylr3x.onion`,ie=_.div`
  background: linear-gradient(145deg, #1c122b, ${h.surface});
  border: 2px dotted ${h.accent};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.12);
  color: ${h.text};
  font-family: ${e=>e.theme.font.mono};
  margin: var(--tens-grouped-page-gap, calc(1.25rem + env(safe-area-inset-top))) auto calc(1.25rem + env(safe-area-inset-bottom));
  width: min(880px, calc(100% - 2rem));

  & > main {
    padding: 1rem 0.85rem;
    width: 100%;
  }
`,ae=_.button`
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
  &:focus-visible { outline: 2px solid ${h.accent}; }
  color: ${h.textFaint};
  font-size: 0.75rem;
`,oe=_.span`
  color: ${h.text};
  font-size: 0.75rem;
`,se=_.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,ce=_.div`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  text-align: center;
`,le=_.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,ue=_.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,de=_(a)`
  gap: 0.4rem;
`,fe=_(a)`
  gap: 0.35rem;
`,pe=_.h2`
  align-items: baseline;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,me=_.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,he=_.span`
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
`,ge=_.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,k=_.button`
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
`,_e=_(k)`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  min-height: 2.75rem;
  width: 100%;
`,ve=_.span`
  min-width: 0;
  overflow-wrap: anywhere;
`,ye=_.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,be=_.div`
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
`,A=_.span`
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
`,xe=_.span`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  opacity: ${e=>e.$earned?1:.85};
`,Se=_.span`
  color: ${e=>e.$tone?e.theme.color[e.$tone]:e.theme.color.textMuted};
  display: block;
  font-size: 0.82em;
  overflow-wrap: anywhere;
  /* Full text wraps with a hanging indent, so continuation lines stay clear of the symbol column. */
  ${e=>e.$oneLine?`overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`:`padding-left: 1.5em; text-indent: -1.5em;`}
`,j=_.span`
  display: inline-block;
  margin-right: 0.25em;
  text-align: center;
  text-indent: 0;
  width: 1.25em;
`,Ce=_(j)`
  margin-left: 0.5em;
`,M={requirement:{glyph:`◎`,label:`requirement`},reward:{glyph:`🎁`,label:`reward`}},N=({kind:e,full:t=!1,earned:n=!1,label:r,style:i,children:a})=>(0,O.jsxs)(Se,{$oneLine:!t,$tone:e===`reward`&&n?`good`:void 0,"aria-label":r,style:i,children:[(0,O.jsx)(j,{"aria-label":M[e].label,role:`img`,children:M[e].glyph}),a]}),P={earned:`✓`,open:`○`,hidden:`🔒`},F=_(j)`
  color: ${e=>e.$earned?e.theme.color.good:`inherit`};
  font-weight: ${e=>e.$earned?700:400};
`,we=({state:e})=>(0,O.jsx)(F,{$earned:e===`earned`,"aria-hidden":`true`,children:P[e]}),Te=_.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin-top: 0.3rem;
`,Ee=_.span`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,De=_(k)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85em;
  font-weight: 400;
  margin-left: 0.35em;
`,Oe=_.span`
  color: ${e=>e.theme.color.textMuted};
`,ke=_.span`
  color: ${e=>e.theme.color.good};
`,Ae=_.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding-left: 1.5em;
`,je=(e,t,n)=>!!t[n].rewardReplaces&&t.slice(n+1).some(r=>r.rewardReplaces===t[n].rewardReplaces&&c(e,r.id)),Me=e=>[...e.reduce((e,t)=>e.set(t,(e.get(t)??0)+1),new Map)].map(([e,t])=>t>1?`${e} ×${t}`:e),I=(e,t,n)=>{if(!t)return e;let r=`${n?`${n}: `:``}${t}`;return e?`${e} · ${r}`:r},Ne=e=>e>5?10:14,L=_.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${Ne(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,Pe=_.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,Fe=_.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,Ie=_.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,Le=_(k)`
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
`,Re=_.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,R=_.span`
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
`,z=_.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,B=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ze=e=>{let t=[],n={};return e.forEach(e=>{let r=E[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},Be=3,Ve=(e,t)=>t.filter(t=>!t.secret&&!c(e,t.id)&&l(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,Be),V=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!c(t,e.id)),i=e.levels.filter(e=>c(t,e.id)).length;return(0,O.jsx)(L,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,O.jsx)(Fe,{$state:c(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},H=_.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem;
`,U=_.span`
  color: ${e=>e.$earned?e.theme.color.good:e.theme.color.textMuted};
  font-size: 0.85rem;
  font-weight: ${e=>e.$earned?700:500};
`,W=_.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: 0.6rem;
  }
`,G=_.span`
  color: ${e=>e.theme.color.text};
  overflow-wrap: anywhere;
`,K=({def:e,onOpenManual:t})=>(0,O.jsx)(v,{"aria-label":`${e.name} in the Manual`,onClick:()=>t(e.id),type:`button`,variant:`plain`,children:`ⓘ Read more in the Manual`}),He=({def:e,state:t,groupName:n,manualOpen:i,onOpenManual:a})=>{let o=c(t,e.id),s=o?null:B(t,e,!1),l=x(e);return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:o,children:[o?`✓ Earned`:`○ Not yet earned`,` · `,n]}),(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${e.name} requirement`,children:I(r(e),s,e.progressLabel)}),l&&(0,O.jsx)(N,{earned:o,full:!0,kind:`reward`,label:`${e.name} reward ${o?`earned`:`pending`}`,children:l}),e.details&&i&&(0,O.jsx)(K,{def:e,onOpenManual:a})]})},Ue=({entry:e,state:t,sharedBonus:n,sharedText:i,manualOpen:a,onOpenManual:o})=>{let s=e.levels.filter(e=>c(t,e.id)).length;return(0,O.jsxs)(H,{"aria-label":`${e.name} details`,children:[(0,O.jsxs)(U,{$earned:s===e.levels.length,children:[s,`/`,e.levels.length,` levels`]}),(0,O.jsx)(V,{entry:e,state:t}),e.levels.map((i,s)=>{let u=c(t,i.id),d=l(t,i),f=u?null:B(t,i,!1),p=!n&&x(i);return(0,O.jsxs)(W,{"aria-label":`${e.name} level ${s+1} ${d?u?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsxs)(G,{children:[(0,O.jsx)(we,{state:d?u?`earned`:`open`:`hidden`}),(0,O.jsxs)(`strong`,{children:[s+1,`. `,i.name]})]}),d&&(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${i.name} requirement`,children:I(r(i),f,i.progressLabel)}),d&&p&&(0,O.jsx)(N,{earned:u,full:!0,kind:`reward`,label:`${i.name} reward ${u?`earned`:`pending`}`,children:p}),d&&i.details&&a&&(0,O.jsx)(K,{def:i,onOpenManual:o})]},i.id)}),n&&(0,O.jsxs)(N,{earned:s>0,full:!0,kind:`reward`,label:`${e.name} reward each level`,children:[`Each level: `,i]})]})},We=({onChange:e})=>{let n=t(),r=(0,D.useRef)(e);return r.current=e,(0,D.useLayoutEffect)(()=>{r.current(n)},[n]),null},q=({game:t,onOpenManual:a,onOpenLeak:u,darkWeb:h=!1,tabletSinglePage:_=!1})=>{let{state:v,actions:S}=t,[w,T]=(0,D.useState)({}),j=(0,D.useRef)({}),[M,P]=(0,D.useState)({}),[F,Ne]=(0,D.useState)(null),L=(0,D.useRef)(null);(0,D.useLayoutEffect)(()=>{if(!F)return;let e=E[F.id],t=L.current?.querySelector(`[data-achievement-target="${F.id}"]`)??(e&&L.current?.querySelector(`[data-achievement-series="${e.id}"]`));t?.focus({preventScroll:!0}),t?.scrollIntoView?.({block:`center`,behavior:`instant`})},[F]);let Fe=e=>{let t=E[e.id];T(t=>({...t,[e.group]:!0})),P(n=>({...n,...t&&{[t.id]:!0},[e.id]:!0})),Ne({id:e.id})},[Be,H]=(0,D.useState)(!1),U=(e,t)=>e(e=>({...e,[t]:!e[t]})),W=(0,D.useRef)(!1),G=(e,t=!1)=>(n,{byPlayer:r})=>{n&&r&&!M[e]&&(S?.recordTitleDescriptionOpened?.(),h&&t&&u?.(e)),P(t=>!n||!W.current?{...t,[e]:n}:{...Object.fromEntries(Object.entries(t).filter(([e])=>E[e])),[e]:!0})},K=(e,t=!1)=>{M[e]||(S?.recordTitleDescriptionOpened?.(),h&&t&&u?.(e)),U(P,e)},q=te(),J=!!a&&b(v,d[`achievements section`]),Ge=new Set(ee(v)),Y=ne.map(e=>({...e,members:g.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0&&e.id===`secrets`===h).filter(e=>!e.reveal||b(v,e.reveal)||e.members.some(e=>l(v,e))),X=h?Y.reduce((e,t)=>e+t.members.length,0):0,Z=h?Y.reduce((e,t)=>e+t.members.filter(e=>c(v,e.id)).length,0):0,Q=Ve(v,Y.flatMap(e=>e.members)),Ke=s(v),qe=Y.reduce((e,t)=>e+p(v,t.id).bonus,0),$=Y.reduce((e,t)=>e+p(v,t.id).total,0),Je=(0,O.jsxs)(se,{ref:L,children:[h?(0,O.jsxs)(ce,{children:[(0,O.jsxs)(m,{title:`Dark web`,children:[(0,O.jsx)(ae,{type:`button`,onClick:()=>{S?.recordEasterEgg?.(`darkWebAddressTapped`),H(!0)},children:re}),(0,O.jsx)(oe,{role:`status`,children:Be?`404 · Address not found.`:``}),(0,O.jsxs)(le,{"aria-label":`secrets ${Z} of ${X}`,children:[Z,`/`,X,` leaks`]})]}),(0,O.jsx)(R,{$percent:X>0?Math.round(Z/X*100):0,$tone:`warn`,"aria-hidden":`true`})]}):(0,O.jsxs)(ce,{children:[(0,O.jsx)(m,{title:`Achievements`,children:(0,O.jsxs)(le,{children:[(0,O.jsxs)(`span`,{"aria-label":`total stars ${Ke} of ${$}${qe>0?`, including ${qe} bonus`:``}`,children:[Ke,`/`,$,` stars`]}),` · `,(0,O.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((n(v)-1)*100),`%`]})]})}),(0,O.jsx)(R,{$percent:$>0?Math.round(Ke/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),Q.length>0&&(0,O.jsxs)(de,{"aria-label":`up next`,children:[(0,O.jsx)(me,{children:`Up next`}),Q.map(({def:t,current:n,target:r})=>(0,O.jsxs)(Le,{"aria-label":`${t.name} up next ${n} of ${r}`,onClick:()=>Fe(t),type:`button`,children:[(0,O.jsxs)(Re,{children:[(0,O.jsx)(`strong`,{children:t.name}),(0,O.jsxs)(z,{$color:q.color.textMuted,children:[t.progressLabel?`${t.progressLabel}: `:``,n,`/`,r,(0,O.jsx)(ye,{"aria-hidden":`true`,children:`›`})]})]}),(0,O.jsx)(R,{$percent:Math.round(n/r*100)}),(0,O.jsx)(N,{kind:`requirement`,label:`${t.name} up next details`,children:e(t)})]},t.id))]}),(0,O.jsx)(ue,{"aria-label":`achievements page`,children:Y.map(t=>{let n=t.members.filter(e=>c(v,e.id)).length,i=Ge.has(t.id),s=p(v,t.id),u=ze(t.members),d=u.length===1&&u[0].levels?u[0]:null;j.current[t.id]??=n>0&&!i;let f=h||(w[t.id]??j.current[t.id]),m=i&&!f?null:[...t.members].reverse().find(e=>c(v,e.id)),g=`${n}/${t.members.length}${i&&s.bonus>0?` · +${s.bonus} star${s.bonus===1?``:`s`}`:``}`;return(0,O.jsxs)(fe,{"aria-label":`${t.name} achievement group`,children:[!h&&(0,O.jsx)(pe,{children:(0,O.jsxs)(_e,{"aria-expanded":f,"aria-label":`${t.name}${m?` · ${m.name}`:``} · ${g} group`,onClick:()=>T(e=>({...e,[t.id]:!f})),type:`button`,children:[(0,O.jsx)(ve,{children:t.name}),(0,O.jsxs)(he,{children:[m&&(0,O.jsx)(ge,{"aria-label":`${t.name} latest ${m.name}`,children:m.name}),m&&(0,O.jsx)(`span`,{children:`\xA0·\xA0`}),(0,O.jsx)(z,{$color:i?q.color.good:q.color.textMuted,"aria-label":`${t.name} ${n} of ${t.members.length} earned${i?`, group complete`:``}`,style:{fontSize:`inherit`},children:g}),(0,O.jsx)(ye,{$open:f,"aria-hidden":`true`,children:`›`})]})]})}),!f&&n>0&&(0,O.jsx)(R,{$percent:Math.round(n/t.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),f&&u.map(n=>{if(n.levels){let i=n.levels.filter(e=>c(v,e.id)).length,s=n.levels.length,u=i===s,f=n.levels.find(e=>!c(v,e.id)),p=l(v,f),m=[...n.levels].reverse().find(e=>c(v,e.id))??n.levels[0],h=d?f?`Next: ${f.name}`:`All ${s} levels`:m.name,g=!d&&f&&f!==m?`Next: ${f.name}`:!d&&f?`Next`:``,_=f&&p?I(e(f),B(v,f,!1)):``,b=f&&(_||g!==`Next`)?[g,_].filter(Boolean).join(g===`Next`?`: `:` · `):null,S=y(n.levels[0])&&n.levels.every(e=>y(e)===y(n.levels[0]))?n.levels[0]:null,C=S&&(n.levels.every(e=>x(e)===x(S))?x(S):y(S)),w=u?S?[`Each level: ${y(S)}`]:Me(n.levels.filter((e,t)=>!je(v,n.levels,t)).map(y).filter(Boolean)):[];return(0,O.jsx)(o,{id:n.key,onOpenChange:G(n.key),open:!!M[n.key],title:d?t.name:n.name,children:t=>{let o=!t.wide&&t.open;return(0,O.jsxs)(be,{$selected:t.wide&&t.open,"aria-label":`${n.name} achievement level ${i} of ${s}`,children:[(0,O.jsx)(A,{$earned:u,"aria-hidden":`true`,children:u?`✓`:d?i:`○`}),(0,O.jsxs)(xe,{$earned:i>0,style:{flex:1,minWidth:0},children:[(0,O.jsxs)(Ie,{children:[(0,O.jsx)(`span`,{style:{minWidth:0},children:(0,O.jsx)(k,{"aria-controls":t.controls,"aria-expanded":t.open,"aria-label":`${h}, ${n.name} details`,"data-achievement-series":n.key,onClick:t.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:h})})}),(0,O.jsxs)(Pe,{children:[!o&&(0,O.jsx)(V,{compact:!0,entry:n,state:v}),!d&&!u&&(0,O.jsxs)(z,{$color:q.color.textMuted,children:[i,`/`,s]})]})]}),o&&(0,O.jsx)(V,{entry:n,state:v}),!o&&b&&(0,O.jsx)(N,{kind:`requirement`,label:`${n.name} next requirement`,children:b}),!o&&w.length>0&&(0,O.jsx)(N,{earned:!0,kind:`reward`,label:`${n.name} reward`,children:w.join(`, `)}),o&&n.levels.map((t,i)=>{let o=c(v,t.id),s=l(v,t),u=!!M[t.id],d=s?o?`earned`:`open`:`hidden`,f=o?null:B(v,t,!1),p=!S&&(u||!je(v,n.levels,i));return(0,O.jsxs)(Te,{"aria-label":`${n.name} level ${i+1} ${s?o?`earned`:`not yet earned`:`not yet revealed`}`,children:[(0,O.jsx)(Ee,{children:(0,O.jsxs)(Se,{$oneLine:!0,style:{color:q.color.text,minWidth:0},children:[(0,O.jsx)(we,{state:d}),s?(0,O.jsxs)(k,{"data-achievement-target":t.id,"aria-expanded":u,"aria-label":`${t.name} details`,onClick:()=>K(t.id),type:`button`,children:[i+1,`. `,t.name]}):`${i+1}. ${t.name}`,s&&t.details&&J&&(0,O.jsx)(De,{"aria-label":`${t.name} in the Manual`,onClick:()=>a(t.id),type:`button`,children:`ⓘ`}),s&&!u&&(!o||!y(t))&&(0,O.jsxs)(Oe,{children:[(0,O.jsx)(Ce,{"aria-label":`requirement`,role:`img`,children:`◎`}),I(e(t),f,t.progressLabel)]}),s&&!u&&o&&p&&y(t)&&(0,O.jsxs)(ke,{children:[(0,O.jsx)(Ce,{"aria-label":`reward`,role:`img`,children:`🎁`}),y(t)]})]})}),s&&u&&(0,O.jsxs)(Ae,{children:[(0,O.jsx)(N,{full:!0,kind:`requirement`,label:`${t.name} requirement`,children:I(r(t),f,t.progressLabel)}),x(t)&&(0,O.jsx)(N,{earned:o,full:!0,kind:`reward`,label:`${t.name} reward ${o?`earned`:`pending`}`,children:x(t)})]})]},t.id)}),o&&S&&(0,O.jsxs)(N,{earned:i>0,full:!0,kind:`reward`,label:`${n.name} reward each level`,style:{marginTop:`0.3rem`},children:[`Each level: `,C]})]}),t.wide&&t.render((0,O.jsx)(Ue,{entry:n,manualOpen:J,onOpenManual:a,sharedBonus:S,sharedText:C,state:v}))]})}},n.key)}let{def:i}=n,s=c(v,i.id),u=i.secret&&!s,f=!u&&!l(v,i),p=(n=null)=>{let o=!n?.wide&&!!n?.open,c=u||f||s?null:B(v,i,!1),l=u?`???`:i.name,d=u||f?null:o?x(i):y(i),p=u||f||s&&!o&&d?``:I(o?r(i):e(i),c,i.progressLabel),m=d&&(s||o);return(0,O.jsxs)(be,{$selected:!!(n?.wide&&n.open),"aria-label":`${l} achievement ${s?`earned`:`not yet earned`}`,children:[s?(0,O.jsx)(A,{$earned:!0,"aria-label":`done`,role:`img`,children:`✓`}):f?(0,O.jsx)(A,{"aria-label":`not yet revealed`,role:`img`,children:`🔒`}):(0,O.jsx)(A,{"aria-hidden":`true`,children:u?`?`:`○`}),(0,O.jsxs)(xe,{$earned:s,style:{flex:1,minWidth:0},children:[u||f?(0,O.jsx)(`strong`,{children:l}):(0,O.jsxs)(`span`,{children:[(0,O.jsx)(k,{"data-achievement-target":i.id,"aria-controls":n.controls,"aria-expanded":n.open,"aria-label":`${i.name} details`,onClick:n.toggle,type:`button`,children:(0,O.jsx)(`strong`,{children:l})}),i.details&&J&&(0,O.jsx)(De,{"aria-label":`${i.name} in the Manual`,onClick:()=>a(i.id),type:`button`,children:`ⓘ`})]}),p&&(0,O.jsx)(N,{full:o,kind:`requirement`,label:`${i.name} requirement`,children:p}),m&&(0,O.jsx)(N,{earned:s,full:o||h,kind:`reward`,label:`${i.name} reward ${s?`earned`:`pending`}`,children:d})]}),n?.wide&&n.render((0,O.jsx)(He,{def:i,groupName:t.name,manualOpen:J,onOpenManual:a,state:v}))]})};return u||f?(0,O.jsx)(D.Fragment,{children:p()},i.id):(0,O.jsx)(o,{id:i.id,onOpenChange:G(i.id,s),open:!!M[i.id],title:i.name,children:p},i.id)})]},t.id)})})]});if(h)return(0,O.jsx)(C,{theme:i,children:(0,O.jsx)(ie,{"data-dark-web-frame":!0,children:Je})});let Ye=Q[0]&&(E[Q[0].def.id]?.id??Q[0].def.id),Xe=Q[0]?.def.group;return(0,O.jsxs)(f,{defaultId:Ye??null,enabled:_,label:`Achievement details`,mainWidth:`32rem`,placeholder:`Pick an achievement to see its details.`,children:[(0,O.jsx)(We,{onChange:e=>{W.current=e,e&&Ye&&w[Xe]!==!1&&(Object.entries(M).some(([e,t])=>t&&!E[e])||(T(e=>Xe in e?e:{...e,[Xe]:!0}),P(e=>({...e,[Ye]:!0}))))}}),Je]})};export{re as DARK_WEB_ADDRESS,q as default};