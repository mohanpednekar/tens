import{r as e,t}from"./react-DvXU6kJ2.js";import{Bo as n,Ct as r,Ho as i,Ls as a,Ns as o,St as s,Vo as c,Wt as l,bt as u,di as d,li as f,t as p,ui as m,vt as h,wt as g,xt as _,yt as v,zs as y}from"./StatCard-3ZDrd-mr.js";var b=e(t(),1),x=o(),S=a.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,C=a.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,w=a.div`
  color: ${e=>e.theme.color.text};
  font-size: 1.1rem;
  margin-top: 0.25rem;
`,T=a.div`
  color: ${e=>e.theme.color.textMuted??e.theme.color.text};
  font-size: 0.9rem;
  margin-top: 0.15rem;
`,E=a.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,D=a(p)`
  gap: 0.4rem;
`,O=a.h2`
  align-items: center;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,k=a.button`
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
`,A=a.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.4rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=a.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,M=a.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
`,N=a.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,P=a.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,F=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let r=i[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:e})=>{let{state:t}=e,[i,a]=(0,b.useState)({}),[o,u]=(0,b.useState)({}),p=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=y(),R=new Set(l(t)),z=c.map(e=>({...e,members:n.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||f(t,e.reveal)||e.members.some(e=>d(t,e))),B=g(t),V=z.reduce((e,n)=>e+h(t,n.id).bonus,0),H=z.reduce((e,n)=>e+h(t,n.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((v(t)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(e=>{let n=e.members.filter(e=>m(t,e.id)).length,c=R.has(e.id),l=h(t,e.id);return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!i[e.id],"aria-label":`${e.name} group toggle`,onClick:()=>p(a,e.id),type:`button`,children:[i[e.id]?`▾`:`▸`,` `,e.name]}),(0,x.jsxs)(P,{$color:c?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${c?`, group complete`:``}`,children:[c?`✅ `:``,n,`/`,e.members.length,c&&l.bonus>0?` · ⭐ +${l.bonus}`:``]})]}),i[e.id]&&I(e.members).map(e=>{if(e.levels){let n=e.levels.filter(e=>m(t,e.id)).length,i=e.levels.length,a=n===i,c=e.levels.find(e=>!m(t,e.id)),l=d(t,c),f=e.levels.filter(e=>d(t,e)),h=f.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,g=e.levels.length>4,v=[...new Map(f.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${i}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:n>0,children:[(0,x.jsx)(k,{"aria-expanded":!!o[e.key],"aria-label":`${e.name} details`,onClick:()=>p(u,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:e.name})}),!o[e.key]&&c&&!l&&(0,x.jsxs)(M,{children:[`Next: `,c.name]}),!o[e.key]&&c&&l&&(0,x.jsxs)(M,{children:[`Next: `,s(c),F(t,c,!1)?` (${F(t,c,!1)})`:``]}),!o[e.key]&&c&&l&&r(c)&&(0,x.jsxs)(M,{"aria-label":`${e.name} next reward`,children:[`Reward: `,r(c)]}),o[e.key]&&h&&(0,x.jsxs)(M,{children:[`Reward each level: `,h]}),o[e.key]&&g&&!h&&v.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),o[e.key]&&e.levels.map((n,i)=>{let a=m(t,n.id);if(!d(t,n))return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} not yet revealed`,children:[`🔒 `,i+1,`. `,n.name]},n.id);let o=F(t,n,a);if(g){let t=h?null:r(n);return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,s(n),o&&!a?` (${o})`:``,t?` · ${t}`:``]},n.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,s(n),o&&!a?` (${o})`:``]}),!h&&_(n)&&(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} reward ${a?`earned`:`pending`}`,children:[a?`Reward earned`:`Reward`,`: `,_(n)]})]},n.id)})]}),(0,x.jsxs)(P,{$color:a?L.color.good:L.color.textMuted,children:[a?`✅ `:n===0?`🔒 `:``,`Lv `,n,`/`,i]})]},e.key)}let{def:n}=e,i=m(t,n.id),a=n.secret&&!i,c=!a&&!d(t,n),l=a||c?null:F(t,n,i),f=a?`???`:n.name;return(0,x.jsxs)(A,{"aria-label":`${f} achievement ${i?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:i,children:[a||c?(0,x.jsx)(`strong`,{children:f}):(0,x.jsx)(k,{"aria-expanded":!!o[n.id],"aria-label":`${n.name} details`,onClick:()=>p(u,n.id),type:`button`,children:(0,x.jsx)(`strong`,{children:f})}),!a&&!c&&!o[n.id]&&(i?r(n):!n.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${n.name} summary`,children:i?`Reward earned: ${r(n)}`:`${s(n)}${n.progressLabel&&l?` · ${n.progressLabel}: ${l}`:``}`}),!a&&!c&&o[n.id]&&(0,x.jsxs)(M,{children:[n.trigger,n.progressLabel&&l&&!i?` · ${n.progressLabel}: ${l}`:``]}),!a&&!c&&o[n.id]&&_(n)&&(0,x.jsxs)(M,{"aria-label":`${n.name} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,_(n)]})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[l&&!i&&!n.progressLabel?`${l} `:``,i?`✅`:`🔒`]})]},n.id)})]},e.id)})})]})};export{L as default};