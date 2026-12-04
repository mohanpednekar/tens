import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Fs as r,Ho as i,St as a,Uo as o,Vo as s,Vs as c,Wt as l,bt as u,di as d,li as f,t as p,ui as m,vt as h,wt as g,xt as _,yt as v,zs as y}from"./StatCard-CfKnq2v9.js";var b=e(t(),1),x=r(),S=y.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,C=y.header`
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.45rem;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,w=y.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  justify-content: space-between;
`,ee=y.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
`,te=y.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`,ne=y(p)`
  gap: 0.4rem;
`,T=y.section`
  display: flex;
  flex-direction: column;
`,E=y.h2`
  align-items: baseline;
  border-bottom: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.text};
  display: flex;
  font-family: ${e=>e.theme.font.display};
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.06em;
  margin: 0 0 0.15rem;
  padding-bottom: 0.3rem;
  text-transform: uppercase;
`,D=y.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,O=y.span`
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
`,k=y.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,A=y.button`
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
`,j=y(A)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,M=y.span`
  color: ${e=>e.theme.color.textFaint};
  display: inline-block;
  margin-left: 0.35rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,N=y.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.35rem 0;
`,P=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,F=y.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  ${e=>e.$oneLine&&`display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`}
`,I=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,L=e=>e>5?10:14,R=y.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${L(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,z=y.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,B=y.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,V=y.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,H=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,U=y.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,W=y.span`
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
`,G=y.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,K=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},re=e=>{let t=[],n={};return e.forEach(e=>{let r=o[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},q=3,ie=(e,t)=>t.filter(t=>!t.secret&&!m(e,t.id)&&d(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,q),J=(e,t)=>!t.levels&&m(e,t.def.id)&&!_(t.def),Y=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!m(t,e.id)),i=e.levels.filter(e=>m(t,e.id)).length;return(0,x.jsx)(R,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,x.jsx)(B,{$state:m(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},X=({game:e})=>{let{state:t}=e,[r,o]=(0,b.useState)({}),u=(0,b.useRef)({}),[p,y]=(0,b.useState)({}),L=(e,t)=>e(e=>({...e,[t]:!e[t]})),R=c(),B=new Set(l(t)),q=i.map(e=>({...e,members:s.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||f(t,e.reveal)||e.members.some(e=>d(t,e))),X=ie(t,q.flatMap(e=>e.members)),Z=g(t),Q=q.reduce((e,n)=>e+h(t,n.id).bonus,0),$=q.reduce((e,n)=>e+h(t,n.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsxs)(w,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(ee,{children:[(0,x.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${$}${Q>0?`, including ${Q} bonus`:``}`,children:[Z,`/`,$,` stars`]}),` · `,(0,x.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((v(t)-1)*100),`%`]})]})]}),(0,x.jsx)(W,{$percent:$>0?Math.round(Z/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,x.jsxs)(ne,{"aria-label":`up next`,children:[(0,x.jsx)(D,{children:`Up next`}),X.map(({def:e,current:t,target:r})=>(0,x.jsxs)(H,{"aria-label":`${e.name} up next ${t} of ${r}`,children:[(0,x.jsxs)(U,{children:[(0,x.jsx)(`strong`,{children:e.name}),(0,x.jsxs)(G,{$color:R.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,r]})]}),(0,x.jsx)(W,{$percent:Math.round(t/r*100)}),(0,x.jsxs)(F,{children:[a(e),n(e)?` · ${n(e)}`:``]})]},e.id))]}),(0,x.jsx)(te,{"aria-label":`achievements page`,children:q.map(e=>{let i=e.members.filter(e=>m(t,e.id)).length,s=B.has(e.id),c=h(t,e.id),l=re(e.members),f=l.length===1&&l[0].levels?l[0]:null,g=[...e.members].reverse().find(e=>m(t,e.id));u.current[e.id]??=i>0&&!s;let v=r[e.id]??u.current[e.id],b=`${i}/${e.members.length}${s&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,x.jsxs)(T,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsx)(E,{children:(0,x.jsxs)(j,{"aria-expanded":v,"aria-label":`${e.name}${g?` · ${g.name}`:``} · ${b} group`,onClick:()=>o(t=>({...t,[e.id]:!v})),type:`button`,children:[(0,x.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,x.jsxs)(O,{children:[g&&(0,x.jsx)(k,{"aria-label":`${e.name} latest ${g.name}`,children:g.name}),g&&(0,x.jsx)(`span`,{children:`\xA0·\xA0`}),(0,x.jsx)(G,{$color:s?R.color.good:R.color.textMuted,"aria-label":`${e.name} ${i} of ${e.members.length} earned${s?`, group complete`:``}`,style:{fontSize:`inherit`},children:b}),(0,x.jsx)(M,{$open:v,"aria-hidden":`true`,children:`›`})]})]})}),v&&[...l.filter(e=>!J(t,e)),...l.some(e=>J(t,e))?[{key:`condensed`,condensed:l.filter(e=>J(t,e)).map(e=>e.def)}]:[]].map(r=>{if(r.condensed)return(0,x.jsxs)(N,{"aria-label":`${e.name} finished achievements`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(P,{$earned:!0,style:{flex:1},children:[(0,x.jsx)(`span`,{children:r.condensed.map((e,t)=>(0,x.jsxs)(`span`,{children:[t>0&&(0,x.jsx)(F,{children:` · `}),(0,x.jsx)(A,{"aria-expanded":!!p[e.id],"aria-label":`${e.name} details`,onClick:()=>L(y,e.id),type:`button`,children:(0,x.jsx)(F,{as:`span`,style:{fontSize:`inherit`},children:e.name})})]},e.id))}),r.condensed.filter(e=>p[e.id]).map(e=>(0,x.jsxs)(F,{children:[e.name,`: `,e.trigger]},e.id))]}),(0,x.jsx)(G,{$color:R.color.good,"aria-label":`done`,role:`img`,style:{fontSize:`1rem`,fontWeight:700},children:`✓`})]},r.key);if(r.levels){let e=r.levels.filter(e=>m(t,e.id)).length,i=r.levels.length,o=e===i,s=r.levels.find(e=>!m(t,e.id)),c=d(t,s),l=[...r.levels].reverse().find(e=>m(t,e.id))??r.levels[0],u=s&&s!==l?`${s.name} · `:``,h=s&&c?`${a(s)}${K(t,s,!1)?` (${K(t,s,!1)})`:``}`:null,g=!!p[r.key],v=f?s?`Next: ${s.name}`:`All ${i} levels`:l.name,b=r.levels.filter(e=>d(t,e)),S=b.length>0&&r.levels.every(e=>e.bonus===r.levels[0].bonus)?r.levels[0].bonus:null,C=r.levels.length>4,w=[...new Map(b.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsx)(N,{"aria-label":`${r.name} achievement level ${e} of ${i}`,style:{alignItems:`flex-start`},children:(0,x.jsxs)(P,{$earned:e>0,style:{flex:1,minWidth:0},children:[(0,x.jsxs)(V,{children:[(0,x.jsx)(`span`,{style:{minWidth:0},children:(0,x.jsx)(A,{"aria-expanded":g,"aria-label":`${v}, ${r.name} details`,onClick:()=>L(y,r.key),type:`button`,children:(0,x.jsx)(`strong`,{children:v})})}),(0,x.jsxs)(z,{children:[!g&&(0,x.jsx)(Y,{compact:!0,entry:r,state:t}),!f&&!o&&(0,x.jsxs)(G,{$color:R.color.textMuted,children:[e,`/`,i]})]})]}),g&&(0,x.jsx)(Y,{entry:r,state:t}),f&&!g&&h&&(0,x.jsx)(F,{$oneLine:!0,children:h}),!f&&!g&&s&&!c&&s!==l&&(0,x.jsxs)(F,{$oneLine:!0,children:[`Next: `,s.name]}),!f&&!g&&h&&(0,x.jsxs)(F,{$oneLine:!0,children:[`Next: `,u,h]}),!g&&h&&n(s)&&(0,x.jsxs)(F,{$oneLine:!0,"aria-label":`${r.name} next reward`,children:[`Reward: `,n(s)]}),g&&S&&(0,x.jsxs)(F,{children:[`Reward each level: `,S]}),g&&C&&!S&&w.map(([e,t])=>(0,x.jsxs)(F,{children:[e,`: `,t]},e)),g&&r.levels.map((e,i)=>{let o=m(t,e.id);if(!d(t,e))return(0,x.jsxs)(F,{"aria-label":`${r.name} level ${i+1} not yet revealed`,children:[`🔒 `,i+1,`. `,e.name]},e.id);let s=K(t,e,o);if(C){let t=S?null:n(e);return(0,x.jsxs)(F,{"aria-label":`${r.name} level ${i+1} ${o?`earned`:`not yet earned`}`,children:[o?`✅`:`🔒`,` `,i+1,`. `,e.name,` · `,a(e),s&&!o?` (${s})`:``,t?` · ${t}`:``]},e.id)}return(0,x.jsxs)(I,{children:[(0,x.jsxs)(F,{"aria-label":`${r.name} level ${i+1} ${o?`earned`:`not yet earned`}`,children:[o?`✅`:`🔒`,` `,i+1,`. `,e.name,` · `,a(e),s&&!o?` (${s})`:``]}),!S&&_(e)&&(0,x.jsxs)(F,{"aria-label":`${r.name} level ${i+1} reward ${o?`earned`:`pending`}`,children:[o?`Reward earned`:`Reward`,`: `,_(e)]})]},e.id)})]})},r.key)}let{def:i}=r,o=m(t,i.id),s=i.secret&&!o,c=!s&&!d(t,i),l=s||c?null:K(t,i,o),u=s?`???`:i.name,h=!o&&!s&&!c&&!p[i.id]&&(!i.selfExplanatory||l)?i.selfExplanatory?l:`${a(i)}${l?i.progressLabel?` · ${i.progressLabel}: ${l}`:` (${l})`:``}`:null;return(0,x.jsxs)(N,{"aria-label":`${u} achievement ${o?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(P,{$earned:o,style:{flex:1,minWidth:0},children:[s||c?(0,x.jsx)(`strong`,{children:u}):(0,x.jsx)(A,{"aria-expanded":!!p[i.id],"aria-label":`${i.name} details`,onClick:()=>L(y,i.id),type:`button`,children:(0,x.jsx)(`strong`,{children:u})}),!s&&!c&&!p[i.id]&&o&&n(i)&&(0,x.jsxs)(F,{$oneLine:!0,"aria-label":`${i.name} summary`,children:[`Reward earned: `,n(i)]}),h&&(0,x.jsx)(F,{$oneLine:!0,"aria-label":`${i.name} summary`,children:h}),!s&&!c&&p[i.id]&&(0,x.jsxs)(F,{children:[i.trigger,i.progressLabel&&l&&!o?` · ${i.progressLabel}: ${l}`:``]}),!s&&!c&&p[i.id]&&_(i)&&(0,x.jsxs)(F,{"aria-label":`${i.name} reward ${o?`earned`:`pending`}`,children:[o?`Reward earned`:`Reward`,`: `,_(i)]})]}),o&&(0,x.jsx)(G,{$color:R.color.good,"aria-label":`done`,role:`img`,style:{fontSize:`1rem`,fontWeight:700},children:`✓`})]},i.id)})]},e.id)})})]})};export{X as default};