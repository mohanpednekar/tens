import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Fs as r,Ho as i,St as a,Uo as o,Vo as s,Vs as c,Wt as l,bt as u,di as d,li as f,t as p,ui as m,vt as h,wt as g,xt as _,yt as v,zs as y}from"./StatCard-BCrcrpGj.js";var b=e(t(),1),x=r(),S=y.main`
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
`,T=y.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`,E=y(p)`
  gap: 0.4rem;
`,D=y.section`
  display: flex;
  flex-direction: column;
`,O=y.h2`
  align-items: baseline;
  border-bottom: ${e=>e.$rule?`1px solid ${e.theme.color.border}`:`0`};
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
`,k=y.h2`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,A=y.span`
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
`,j=y.span`
  && {
    flex-shrink: 1;
  }
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,M=y.button`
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
`,N=y(M)`
  align-items: baseline;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  width: 100%;
`,P=y.span`
  color: ${e=>e.theme.color.textMuted};
  display: inline-block;
  font-size: 1rem;
  line-height: 1;
  margin-left: 0.4rem;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
`,F=y.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.35rem 0;
`,I=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,L=y.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
  ${e=>e.$oneLine&&`display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;`}
`,R=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,z=e=>e>5?10:14,B=y.span`
  align-self: ${e=>e.$compact?`center`:`stretch`};
  display: ${e=>e.$compact?`inline-grid`:`grid`};
  flex-shrink: 0;
  gap: 3px;
  grid-template-columns: repeat(${e=>e.$count}, ${e=>e.$compact?`${z(e.$count)}px`:`minmax(0, 1fr)`});
  margin: ${e=>e.$compact?`0`:`0.3rem 0 0.15rem`};
`,V=y.span`
  flex-shrink: 0;
  align-items: center;
  display: flex;
  gap: 0.5rem;
`,H=y.span`
  background: ${e=>e.$state===`earned`?e.theme.color.good:e.$state===`next`?e.theme.color.accent:e.theme.color.surfaceSunken};
  border-radius: 3px;
  height: 6px;
`,U=y.span`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,W=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  & + & {
    margin-top: 0.45rem;
  }
`,te=y.span`
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
`,G=y.span`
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
`,K=y.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,q=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},ne=e=>{let t=[],n={};return e.forEach(e=>{let r=o[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},J=3,re=(e,t)=>t.filter(t=>!t.secret&&!m(e,t.id)&&d(e,t)).map(t=>({def:t,progress:u(e,t.condition)})).filter(({progress:e})=>e&&e.target>1&&Math.floor(e.current)>0).map(({def:e,progress:t})=>({def:e,current:Math.min(Math.floor(t.current),t.target),target:t.target})).sort((e,t)=>t.current/t.target-e.current/e.target).slice(0,J),Y=({entry:e,state:t,compact:n})=>{let r=e.levels.find(e=>!m(t,e.id)),i=e.levels.filter(e=>m(t,e.id)).length;return(0,x.jsx)(B,{$compact:n,$count:e.levels.length,"aria-label":`${e.name} levels ${i} of ${e.levels.length}`,role:`img`,children:e.levels.map(e=>(0,x.jsx)(H,{$state:m(t,e.id)?`earned`:e===r?`next`:`later`},e.id))})},X=({game:e})=>{let{state:t}=e,[r,o]=(0,b.useState)({}),u=(0,b.useRef)({}),[p,y]=(0,b.useState)({}),z=(e,t)=>e(e=>({...e,[t]:!e[t]})),B=c(),H=new Set(l(t)),J=i.map(e=>({...e,members:s.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||f(t,e.reveal)||e.members.some(e=>d(t,e))),X=re(t,J.flatMap(e=>e.members)),Z=g(t),Q=J.reduce((e,n)=>e+h(t,n.id).bonus,0),$=J.reduce((e,n)=>e+h(t,n.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsxs)(w,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(ee,{children:[(0,x.jsxs)(`span`,{"aria-label":`total stars ${Z} of ${$}${Q>0?`, including ${Q} bonus`:``}`,children:[Z,`/`,$,` stars`]}),` · `,(0,x.jsxs)(`span`,{"aria-label":`star production bonus`,children:[`+`,Math.round((v(t)-1)*100),`%`]})]})]}),(0,x.jsx)(G,{$percent:$>0?Math.round(Z/$*100):0,$tone:`warn`,"aria-hidden":`true`})]}),X.length>0&&(0,x.jsxs)(E,{"aria-label":`up next`,children:[(0,x.jsx)(k,{children:`Up next`}),X.map(({def:e,current:t,target:r})=>(0,x.jsxs)(W,{"aria-label":`${e.name} up next ${t} of ${r}`,children:[(0,x.jsxs)(te,{children:[(0,x.jsx)(`strong`,{children:e.name}),(0,x.jsxs)(K,{$color:B.color.textMuted,children:[e.progressLabel?`${e.progressLabel}: `:``,t,`/`,r]})]}),(0,x.jsx)(G,{$percent:Math.round(t/r*100)}),(0,x.jsxs)(L,{children:[a(e),n(e)?` · ${n(e)}`:``]})]},e.id))]}),(0,x.jsx)(T,{"aria-label":`achievements page`,children:J.map(e=>{let i=e.members.filter(e=>m(t,e.id)).length,s=H.has(e.id),c=h(t,e.id),l=ne(e.members),f=l.length===1&&l[0].levels?l[0]:null,g=[...e.members].reverse().find(e=>m(t,e.id));u.current[e.id]??=i>0&&!s;let v=r[e.id]??u.current[e.id],b=`${i}/${e.members.length}${s&&c.bonus>0?` · +${c.bonus} star${c.bonus===1?``:`s`}`:``}`;return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsx)(O,{$rule:v||i===0,children:(0,x.jsxs)(N,{"aria-expanded":v,"aria-label":`${e.name}${g?` · ${g.name}`:``} · ${b} group`,onClick:()=>o(t=>({...t,[e.id]:!v})),type:`button`,children:[(0,x.jsx)(`span`,{style:{flexShrink:0,whiteSpace:`nowrap`},children:e.name}),(0,x.jsxs)(A,{children:[g&&(0,x.jsx)(j,{"aria-label":`${e.name} latest ${g.name}`,children:g.name}),g&&(0,x.jsx)(`span`,{children:`\xA0·\xA0`}),(0,x.jsx)(K,{$color:s?B.color.good:B.color.textMuted,"aria-label":`${e.name} ${i} of ${e.members.length} earned${s?`, group complete`:``}`,style:{fontSize:`inherit`},children:b}),(0,x.jsx)(P,{$open:v,"aria-hidden":`true`,children:`›`})]})]})}),!v&&i>0&&(0,x.jsx)(G,{$percent:Math.round(i/e.members.length*100),$tone:`good`,"aria-hidden":`true`,style:{height:4}}),v&&l.map(e=>{if(e.levels){let r=e.levels.filter(e=>m(t,e.id)).length,i=e.levels.length,o=r===i,s=e.levels.find(e=>!m(t,e.id)),c=d(t,s),l=[...e.levels].reverse().find(e=>m(t,e.id))??e.levels[0],u=s&&s!==l?`${s.name} · `:``,h=s&&c?`${a(s)}${q(t,s,!1)?` (${q(t,s,!1)})`:``}`:null,g=!!p[e.key],v=f?s?`Next: ${s.name}`:`All ${i} levels`:l.name,b=e.levels.filter(e=>d(t,e)),S=b.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,C=e.levels.length>4,w=[...new Map(b.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsx)(F,{"aria-label":`${e.name} achievement level ${r} of ${i}`,style:{alignItems:`flex-start`},children:(0,x.jsxs)(I,{$earned:r>0,style:{flex:1,minWidth:0},children:[(0,x.jsxs)(U,{children:[(0,x.jsx)(`span`,{style:{minWidth:0},children:(0,x.jsx)(M,{"aria-expanded":g,"aria-label":`${v}, ${e.name} details`,onClick:()=>z(y,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:v})})}),(0,x.jsxs)(V,{children:[!g&&(0,x.jsx)(Y,{compact:!0,entry:e,state:t}),!f&&!o&&(0,x.jsxs)(K,{$color:B.color.textMuted,children:[r,`/`,i]})]})]}),g&&(0,x.jsx)(Y,{entry:e,state:t}),f&&!g&&h&&(0,x.jsx)(L,{$oneLine:!0,children:h}),!f&&!g&&s&&!c&&s!==l&&(0,x.jsxs)(L,{$oneLine:!0,children:[`Next: `,s.name]}),!f&&!g&&h&&(0,x.jsxs)(L,{$oneLine:!0,children:[`Next: `,u,h]}),!g&&h&&n(s)&&(0,x.jsxs)(L,{$oneLine:!0,"aria-label":`${e.name} next reward`,children:[`Reward: `,n(s)]}),g&&S&&(0,x.jsxs)(L,{children:[`Reward each level: `,S]}),g&&C&&!S&&w.map(([e,t])=>(0,x.jsxs)(L,{children:[e,`: `,t]},e)),g&&e.levels.map((r,i)=>{let o=m(t,r.id);if(!d(t,r))return(0,x.jsxs)(L,{"aria-label":`${e.name} level ${i+1} not yet revealed`,children:[`🔒 `,i+1,`. `,r.name]},r.id);let s=q(t,r,o);if(C){let t=S?null:n(r);return(0,x.jsxs)(L,{"aria-label":`${e.name} level ${i+1} ${o?`earned`:`not yet earned`}`,children:[o?`✅`:`🔒`,` `,i+1,`. `,r.name,` · `,a(r),s&&!o?` (${s})`:``,t?` · ${t}`:``]},r.id)}return(0,x.jsxs)(R,{children:[(0,x.jsxs)(L,{"aria-label":`${e.name} level ${i+1} ${o?`earned`:`not yet earned`}`,children:[o?`✅`:`🔒`,` `,i+1,`. `,r.name,` · `,a(r),s&&!o?` (${s})`:``]}),!S&&_(r)&&(0,x.jsxs)(L,{"aria-label":`${e.name} level ${i+1} reward ${o?`earned`:`pending`}`,children:[o?`Reward earned`:`Reward`,`: `,_(r)]})]},r.id)})]})},e.key)}let{def:r}=e,i=m(t,r.id),o=r.secret&&!i,s=!o&&!d(t,r),c=o||s?null:q(t,r,i),l=o?`???`:r.name,u=!i&&!o&&!s&&!p[r.id]&&(!r.selfExplanatory||c)?r.selfExplanatory?c:`${a(r)}${c?r.progressLabel?` · ${r.progressLabel}: ${c}`:` (${c})`:``}`:null;return(0,x.jsxs)(F,{"aria-label":`${l} achievement ${i?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(I,{$earned:i,style:{flex:1,minWidth:0},children:[o||s?(0,x.jsx)(`strong`,{children:l}):(0,x.jsx)(M,{"aria-expanded":!!p[r.id],"aria-label":`${r.name} details`,onClick:()=>z(y,r.id),type:`button`,children:(0,x.jsx)(`strong`,{children:l})}),!o&&!s&&!p[r.id]&&i&&n(r)&&(0,x.jsxs)(L,{$oneLine:!0,"aria-label":`${r.name} summary`,children:[`Reward earned: `,n(r)]}),u&&(0,x.jsx)(L,{$oneLine:!0,"aria-label":`${r.name} summary`,children:u}),!o&&!s&&p[r.id]&&(0,x.jsxs)(L,{children:[r.trigger,r.progressLabel&&c&&!i?` · ${r.progressLabel}: ${c}`:``]}),!o&&!s&&p[r.id]&&_(r)&&(0,x.jsxs)(L,{"aria-label":`${r.name} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,_(r)]})]}),i&&(0,x.jsx)(K,{$color:B.color.good,"aria-label":`done`,role:`img`,style:{fontSize:`1rem`,fontWeight:700},children:`✓`})]},r.id)})]},e.id)})})]})};export{X as default};