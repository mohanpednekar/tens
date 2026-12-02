import{Ct as e,Fo as t,Gt as n,Ms as r,No as i,Po as a,Ps as o,St as s,Ts as c,Tt as l,ai as u,bt as d,ii as f,js as p,ks as m,oi as h,t as g,wt as _,xt as v,yt as y}from"./StatCard-Bq8lhmnm.js";var b=o(r(),1),x=c(),S=m.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,C=m.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,w=m.div`
  color: ${e=>e.theme.color.text};
  font-size: 1.1rem;
  margin-top: 0.25rem;
`,T=m.div`
  color: ${e=>e.theme.color.textMuted??e.theme.color.text};
  font-size: 0.9rem;
  margin-top: 0.15rem;
`,E=m.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,D=m(g)`
  gap: 0.4rem;
`,O=m.h2`
  align-items: center;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,k=m.button`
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
`,A=m.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.4rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,M=m.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
`,N=m.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,P=m.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,F=(e,t,n)=>{let r=v(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let n=[],r={};return e.forEach(e=>{let i=t[e.id];i?(r[i.id]||(r[i.id]={key:i.id,name:i.name,levels:[]},n.push(r[i.id])),r[i.id].levels.push(e)):n.push({key:e.id,def:e})}),n},L=({game:t})=>{let{state:r}=t,[o,c]=(0,b.useState)({}),[m,g]=(0,b.useState)({}),v=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=p(),R=new Set(n(r)),z=a.map(e=>({...e,members:i.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||f(r,e.reveal)||e.members.some(e=>h(r,e))),B=l(r),V=z.reduce((e,t)=>e+y(r,t.id).bonus,0),H=z.reduce((e,t)=>e+y(r,t.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((d(r)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(t=>{let n=t.members.filter(e=>u(r,e.id)).length,i=R.has(t.id),a=y(r,t.id);return(0,x.jsxs)(D,{"aria-label":`${t.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!o[t.id],"aria-label":`${t.name} group toggle`,onClick:()=>v(c,t.id),type:`button`,children:[o[t.id]?`▾`:`▸`,` `,t.name]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,"aria-label":`${t.name} ${n} of ${t.members.length} earned${i?`, group complete`:``}`,children:[i?`✅ `:``,n,`/`,t.members.length,i&&a.bonus>0?` · ⭐ +${a.bonus}`:``]})]}),o[t.id]&&I(t.members).map(t=>{if(t.levels){let n=t.levels.filter(e=>u(r,e.id)).length,i=t.levels.length,a=n===i,o=t.levels.find(e=>!u(r,e.id)),c=h(r,o),l=t.levels.filter(e=>h(r,e)),d=l.length>0&&t.levels.every(e=>e.bonus===t.levels[0].bonus)?t.levels[0].bonus:null,f=t.levels.length>4,p=[...new Map(l.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${t.name} achievement level ${n} of ${i}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:n>0,children:[(0,x.jsx)(k,{"aria-expanded":!!m[t.key],"aria-label":`${t.name} details`,onClick:()=>v(g,t.key),type:`button`,children:(0,x.jsx)(`strong`,{children:t.name})}),!m[t.key]&&o&&!c&&(0,x.jsxs)(M,{children:[`Next: `,o.name]}),!m[t.key]&&o&&c&&(0,x.jsxs)(M,{children:[`Next: `,e(o),F(r,o,!1)?` (${F(r,o,!1)})`:``]}),!m[t.key]&&o&&c&&_(o)&&(0,x.jsxs)(M,{"aria-label":`${t.name} next reward`,children:[`Reward: `,_(o)]}),m[t.key]&&d&&(0,x.jsxs)(M,{children:[`Reward each level: `,d]}),m[t.key]&&f&&!d&&p.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),m[t.key]&&t.levels.map((n,i)=>{let a=u(r,n.id);if(!h(r,n))return(0,x.jsxs)(M,{"aria-label":`${t.name} level ${i+1} not yet revealed`,children:[`🔒 `,i+1,`. `,n.name]},n.id);let o=F(r,n,a);if(f){let r=d?null:_(n);return(0,x.jsxs)(M,{"aria-label":`${t.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,e(n),o&&!a?` (${o})`:``,r?` · ${r}`:``]},n.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${t.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,e(n),o&&!a?` (${o})`:``]}),!d&&s(n)&&(0,x.jsxs)(M,{"aria-label":`${t.name} level ${i+1} reward ${a?`earned`:`pending`}`,children:[a?`Reward earned`:`Reward`,`: `,s(n)]})]},n.id)})]}),(0,x.jsxs)(P,{$color:a?L.color.good:L.color.textMuted,children:[a?`✅ `:n===0?`🔒 `:``,`Lv `,n,`/`,i]})]},t.key)}let{def:n}=t,i=u(r,n.id),a=n.secret&&!i,o=!a&&!h(r,n),c=a||o?null:F(r,n,i),l=a?`???`:n.name;return(0,x.jsxs)(A,{"aria-label":`${l} achievement ${i?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:i,children:[a||o?(0,x.jsx)(`strong`,{children:l}):(0,x.jsx)(k,{"aria-expanded":!!m[n.id],"aria-label":`${n.name} details`,onClick:()=>v(g,n.id),type:`button`,children:(0,x.jsx)(`strong`,{children:l})}),!a&&!o&&!m[n.id]&&(i?_(n):!n.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${n.name} summary`,children:i?`Reward earned: ${_(n)}`:`${e(n)}${n.progressLabel&&c?` · ${n.progressLabel}: ${c}`:``}`}),!a&&!o&&m[n.id]&&(0,x.jsxs)(M,{children:[n.trigger,n.progressLabel&&c&&!i?` · ${n.progressLabel}: ${c}`:``]}),!a&&!o&&m[n.id]&&s(n)&&(0,x.jsxs)(M,{"aria-label":`${n.name} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,s(n)]})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[c&&!i&&!n.progressLabel?`${c} `:``,i?`✅`:`🔒`]})]},n.id)})]},t.id)})})]})};export{L as default};