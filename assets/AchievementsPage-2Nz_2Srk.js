import{r as e,t}from"./react-DvXU6kJ2.js";import{Bo as n,Bs as r,Ct as i,Ho as a,Ps as o,Rs as s,St as c,Vo as l,Wt as u,bt as d,di as f,li as p,t as m,ui as h,vt as g,wt as _,xt as v,yt as y}from"./StatCard-CVDyezfo.js";var b=e(t(),1),x=o(),S=s.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,C=s.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,w=s.div`
  color: ${e=>e.theme.color.text};
  font-size: 1.1rem;
  margin-top: 0.25rem;
`,T=s.div`
  color: ${e=>e.theme.color.textMuted??e.theme.color.text};
  font-size: 0.9rem;
  margin-top: 0.15rem;
`,E=s.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,D=s(m)`
  gap: 0.4rem;
`,O=s.h2`
  align-items: center;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,k=s.button`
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
`,A=s.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.4rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=s.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,M=s.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
`,N=s.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,P=s.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,F=(e,t,n)=>{let r=d(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let r=a[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:e})=>{let{state:t}=e,[a,o]=(0,b.useState)({}),[s,d]=(0,b.useState)({}),m=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=r(),R=new Set(u(t)),z=l.map(e=>({...e,members:n.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||p(t,e.reveal)||e.members.some(e=>f(t,e))),B=_(t),V=z.reduce((e,n)=>e+g(t,n.id).bonus,0),H=z.reduce((e,n)=>e+g(t,n.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((y(t)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(e=>{let n=e.members.filter(e=>h(t,e.id)).length,r=R.has(e.id),l=g(t,e.id);return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!a[e.id],"aria-label":`${e.name} group toggle`,onClick:()=>m(o,e.id),type:`button`,children:[a[e.id]?`▾`:`▸`,` `,e.name]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${r?`, group complete`:``}`,children:[r?`✅ `:``,n,`/`,e.members.length,r&&l.bonus>0?` · ⭐ +${l.bonus}`:``]})]}),a[e.id]&&I(e.members).map(e=>{if(e.levels){let n=e.levels.filter(e=>h(t,e.id)).length,r=e.levels.length,a=n===r,o=e.levels.find(e=>!h(t,e.id)),l=f(t,o),u=e.levels.filter(e=>f(t,e)),p=u.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,g=e.levels.length>4,_=[...new Map(u.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${r}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:n>0,children:[(0,x.jsx)(k,{"aria-expanded":!!s[e.key],"aria-label":`${e.name} details`,onClick:()=>m(d,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:e.name})}),!s[e.key]&&o&&!l&&(0,x.jsxs)(M,{children:[`Next: `,o.name]}),!s[e.key]&&o&&l&&(0,x.jsxs)(M,{children:[`Next: `,c(o),F(t,o,!1)?` (${F(t,o,!1)})`:``]}),!s[e.key]&&o&&l&&i(o)&&(0,x.jsxs)(M,{"aria-label":`${e.name} next reward`,children:[`Reward: `,i(o)]}),s[e.key]&&p&&(0,x.jsxs)(M,{children:[`Reward each level: `,p]}),s[e.key]&&g&&!p&&_.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),s[e.key]&&e.levels.map((n,r)=>{let a=h(t,n.id);if(!f(t,n))return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} not yet revealed`,children:[`🔒 `,r+1,`. `,n.name]},n.id);let o=F(t,n,a);if(g){let t=p?null:i(n);return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,r+1,`. `,c(n),o&&!a?` (${o})`:``,t?` · ${t}`:``]},n.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,r+1,`. `,c(n),o&&!a?` (${o})`:``]}),!p&&v(n)&&(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} reward ${a?`earned`:`pending`}`,children:[a?`Reward earned`:`Reward`,`: `,v(n)]})]},n.id)})]}),(0,x.jsxs)(P,{$color:a?L.color.good:L.color.textMuted,children:[a?`✅ `:n===0?`🔒 `:``,`Lv `,n,`/`,r]})]},e.key)}let{def:n}=e,r=h(t,n.id),a=n.secret&&!r,o=!a&&!f(t,n),l=a||o?null:F(t,n,r),u=a?`???`:n.name;return(0,x.jsxs)(A,{"aria-label":`${u} achievement ${r?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:r,children:[a||o?(0,x.jsx)(`strong`,{children:u}):(0,x.jsx)(k,{"aria-expanded":!!s[n.id],"aria-label":`${n.name} details`,onClick:()=>m(d,n.id),type:`button`,children:(0,x.jsx)(`strong`,{children:u})}),!a&&!o&&!s[n.id]&&(r?i(n):!n.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${n.name} summary`,children:r?`Reward earned: ${i(n)}`:`${c(n)}${n.progressLabel&&l?` · ${n.progressLabel}: ${l}`:``}`}),!a&&!o&&s[n.id]&&(0,x.jsxs)(M,{children:[n.trigger,n.progressLabel&&l&&!r?` · ${n.progressLabel}: ${l}`:``]}),!a&&!o&&s[n.id]&&v(n)&&(0,x.jsxs)(M,{"aria-label":`${n.name} reward ${r?`earned`:`pending`}`,children:[r?`Reward earned`:`Reward`,`: `,v(n)]})]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,children:[l&&!r&&!n.progressLabel?`${l} `:``,r?`✅`:`🔒`]})]},n.id)})]},e.id)})})]})};export{L as default};