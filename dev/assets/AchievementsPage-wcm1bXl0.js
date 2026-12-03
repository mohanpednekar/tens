import{r as e,t}from"./react-DvXU6kJ2.js";import{As as n,Ct as r,Mo as i,No as a,Os as o,Po as s,St as c,Wt as l,ai as u,bt as d,ii as f,ri as p,t as m,vt as h,ws as g,wt as _,xt as v,yt as y}from"./StatCard-ByyGXyjR.js";var b=e(t(),1),x=g(),S=o.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,C=o.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,w=o.div`
  color: ${e=>e.theme.color.text};
  font-size: 1.1rem;
  margin-top: 0.25rem;
`,T=o.div`
  color: ${e=>e.theme.color.textMuted??e.theme.color.text};
  font-size: 0.9rem;
  margin-top: 0.15rem;
`,E=o.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,D=o(m)`
  gap: 0.4rem;
`,O=o.h2`
  align-items: center;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,k=o.button`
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
`,A=o.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.4rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=o.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,M=o.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
`,N=o.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,P=o.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,F=(e,t,n)=>{let r=d(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let r=s[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:e})=>{let{state:t}=e,[o,s]=(0,b.useState)({}),[d,m]=(0,b.useState)({}),g=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=n(),R=new Set(l(t)),z=a.map(e=>({...e,members:i.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||p(t,e.reveal)||e.members.some(e=>u(t,e))),B=_(t),V=z.reduce((e,n)=>e+h(t,n.id).bonus,0),H=z.reduce((e,n)=>e+h(t,n.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((y(t)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(e=>{let n=e.members.filter(e=>f(t,e.id)).length,i=R.has(e.id),a=h(t,e.id);return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!o[e.id],"aria-label":`${e.name} group toggle`,onClick:()=>g(s,e.id),type:`button`,children:[o[e.id]?`▾`:`▸`,` `,e.name]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${i?`, group complete`:``}`,children:[i?`✅ `:``,n,`/`,e.members.length,i&&a.bonus>0?` · ⭐ +${a.bonus}`:``]})]}),o[e.id]&&I(e.members).map(e=>{if(e.levels){let n=e.levels.filter(e=>f(t,e.id)).length,i=e.levels.length,a=n===i,o=e.levels.find(e=>!f(t,e.id)),s=u(t,o),l=e.levels.filter(e=>u(t,e)),p=l.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,h=e.levels.length>4,_=[...new Map(l.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${i}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:n>0,children:[(0,x.jsx)(k,{"aria-expanded":!!d[e.key],"aria-label":`${e.name} details`,onClick:()=>g(m,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:e.name})}),!d[e.key]&&o&&!s&&(0,x.jsxs)(M,{children:[`Next: `,o.name]}),!d[e.key]&&o&&s&&(0,x.jsxs)(M,{children:[`Next: `,c(o),F(t,o,!1)?` (${F(t,o,!1)})`:``]}),!d[e.key]&&o&&s&&r(o)&&(0,x.jsxs)(M,{"aria-label":`${e.name} next reward`,children:[`Reward: `,r(o)]}),d[e.key]&&p&&(0,x.jsxs)(M,{children:[`Reward each level: `,p]}),d[e.key]&&h&&!p&&_.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),d[e.key]&&e.levels.map((n,i)=>{let a=f(t,n.id);if(!u(t,n))return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} not yet revealed`,children:[`🔒 `,i+1,`. `,n.name]},n.id);let o=F(t,n,a);if(h){let t=p?null:r(n);return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,c(n),o&&!a?` (${o})`:``,t?` · ${t}`:``]},n.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,c(n),o&&!a?` (${o})`:``]}),!p&&v(n)&&(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} reward ${a?`earned`:`pending`}`,children:[a?`Reward earned`:`Reward`,`: `,v(n)]})]},n.id)})]}),(0,x.jsxs)(P,{$color:a?L.color.good:L.color.textMuted,children:[a?`✅ `:n===0?`🔒 `:``,`Lv `,n,`/`,i]})]},e.key)}let{def:n}=e,i=f(t,n.id),a=n.secret&&!i,o=!a&&!u(t,n),s=a||o?null:F(t,n,i),l=a?`???`:n.name;return(0,x.jsxs)(A,{"aria-label":`${l} achievement ${i?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:i,children:[a||o?(0,x.jsx)(`strong`,{children:l}):(0,x.jsx)(k,{"aria-expanded":!!d[n.id],"aria-label":`${n.name} details`,onClick:()=>g(m,n.id),type:`button`,children:(0,x.jsx)(`strong`,{children:l})}),!a&&!o&&!d[n.id]&&(i?r(n):!n.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${n.name} summary`,children:i?`Reward earned: ${r(n)}`:`${c(n)}${n.progressLabel&&s?` · ${n.progressLabel}: ${s}`:``}`}),!a&&!o&&d[n.id]&&(0,x.jsxs)(M,{children:[n.trigger,n.progressLabel&&s&&!i?` · ${n.progressLabel}: ${s}`:``]}),!a&&!o&&d[n.id]&&v(n)&&(0,x.jsxs)(M,{"aria-label":`${n.name} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,v(n)]})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[s&&!i&&!n.progressLabel?`${s} `:``,i?`✅`:`🔒`]})]},n.id)})]},e.id)})})]})};export{L as default};