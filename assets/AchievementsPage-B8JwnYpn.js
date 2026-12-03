import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Ds as r,Fo as i,Io as a,Lo as o,Ns as s,St as c,Wt as l,ai as u,bt as d,js as f,oi as p,si as m,t as h,vt as g,wt as _,xt as v,yt as y}from"./StatCard-BXuEteUG.js";var b=e(t(),1),x=r(),S=f.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,C=f.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,w=f.div`
  color: ${e=>e.theme.color.text};
  font-size: 1.1rem;
  margin-top: 0.25rem;
`,T=f.div`
  color: ${e=>e.theme.color.textMuted??e.theme.color.text};
  font-size: 0.9rem;
  margin-top: 0.15rem;
`,E=f.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,D=f(h)`
  gap: 0.4rem;
`,O=f.h2`
  align-items: center;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,k=f.button`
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
`,A=f.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.4rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=f.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,M=f.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
`,N=f.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,P=f.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,F=(e,t,n)=>{let r=d(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let r=o[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:e})=>{let{state:t}=e,[r,o]=(0,b.useState)({}),[d,f]=(0,b.useState)({}),h=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=s(),R=new Set(l(t)),z=a.map(e=>({...e,members:i.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||u(t,e.reveal)||e.members.some(e=>m(t,e))),B=_(t),V=z.reduce((e,n)=>e+g(t,n.id).bonus,0),H=z.reduce((e,n)=>e+g(t,n.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((y(t)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(e=>{let i=e.members.filter(e=>p(t,e.id)).length,a=R.has(e.id),s=g(t,e.id);return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!r[e.id],"aria-label":`${e.name} group toggle`,onClick:()=>h(o,e.id),type:`button`,children:[r[e.id]?`▾`:`▸`,` `,e.name]}),(0,x.jsxs)(P,{$color:a?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${i} of ${e.members.length} earned${a?`, group complete`:``}`,children:[a?`✅ `:``,i,`/`,e.members.length,a&&s.bonus>0?` · ⭐ +${s.bonus}`:``]})]}),r[e.id]&&I(e.members).map(e=>{if(e.levels){let r=e.levels.filter(e=>p(t,e.id)).length,i=e.levels.length,a=r===i,o=e.levels.find(e=>!p(t,e.id)),s=m(t,o),l=e.levels.filter(e=>m(t,e)),u=l.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,g=e.levels.length>4,_=[...new Map(l.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${e.name} achievement level ${r} of ${i}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:r>0,children:[(0,x.jsx)(k,{"aria-expanded":!!d[e.key],"aria-label":`${e.name} details`,onClick:()=>h(f,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:e.name})}),!d[e.key]&&o&&!s&&(0,x.jsxs)(M,{children:[`Next: `,o.name]}),!d[e.key]&&o&&s&&(0,x.jsxs)(M,{children:[`Next: `,c(o),F(t,o,!1)?` (${F(t,o,!1)})`:``]}),!d[e.key]&&o&&s&&n(o)&&(0,x.jsxs)(M,{"aria-label":`${e.name} next reward`,children:[`Reward: `,n(o)]}),d[e.key]&&u&&(0,x.jsxs)(M,{children:[`Reward each level: `,u]}),d[e.key]&&g&&!u&&_.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),d[e.key]&&e.levels.map((r,i)=>{let a=p(t,r.id);if(!m(t,r))return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} not yet revealed`,children:[`🔒 `,i+1,`. `,r.name]},r.id);let o=F(t,r,a);if(g){let t=u?null:n(r);return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,c(r),o&&!a?` (${o})`:``,t?` · ${t}`:``]},r.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,c(r),o&&!a?` (${o})`:``]}),!u&&v(r)&&(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} reward ${a?`earned`:`pending`}`,children:[a?`Reward earned`:`Reward`,`: `,v(r)]})]},r.id)})]}),(0,x.jsxs)(P,{$color:a?L.color.good:L.color.textMuted,children:[a?`✅ `:r===0?`🔒 `:``,`Lv `,r,`/`,i]})]},e.key)}let{def:r}=e,i=p(t,r.id),a=r.secret&&!i,o=!a&&!m(t,r),s=a||o?null:F(t,r,i),l=a?`???`:r.name;return(0,x.jsxs)(A,{"aria-label":`${l} achievement ${i?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:i,children:[a||o?(0,x.jsx)(`strong`,{children:l}):(0,x.jsx)(k,{"aria-expanded":!!d[r.id],"aria-label":`${r.name} details`,onClick:()=>h(f,r.id),type:`button`,children:(0,x.jsx)(`strong`,{children:l})}),!a&&!o&&!d[r.id]&&(i?n(r):!r.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${r.name} summary`,children:i?`Reward earned: ${n(r)}`:`${c(r)}${r.progressLabel&&s?` · ${r.progressLabel}: ${s}`:``}`}),!a&&!o&&d[r.id]&&(0,x.jsxs)(M,{children:[r.trigger,r.progressLabel&&s&&!i?` · ${r.progressLabel}: ${s}`:``]}),!a&&!o&&d[r.id]&&v(r)&&(0,x.jsxs)(M,{"aria-label":`${r.name} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,v(r)]})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[s&&!i&&!r.progressLabel?`${s} `:``,i?`✅`:`🔒`]})]},r.id)})]},e.id)})})]})};export{L as default};