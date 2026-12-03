import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Fo as r,Gt as i,No as a,Po as o,St as s,Ts as c,Tt as l,ai as u,bt as d,ii as f,js as p,ks as m,oi as h,t as g,wt as _,xt as v,yt as y}from"./StatCard-Bnpgva32.js";var b=e(t(),1),x=c(),S=m.main`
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
`,F=(e,t,n)=>{let r=v(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let i=r[e.id];i?(n[i.id]||(n[i.id]={key:i.id,name:i.name,levels:[]},t.push(n[i.id])),n[i.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:e})=>{let{state:t}=e,[r,c]=(0,b.useState)({}),[m,g]=(0,b.useState)({}),v=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=p(),R=new Set(i(t)),z=o.map(e=>({...e,members:a.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||f(t,e.reveal)||e.members.some(e=>h(t,e))),B=l(t),V=z.reduce((e,n)=>e+y(t,n.id).bonus,0),H=z.reduce((e,n)=>e+y(t,n.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((d(t)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(e=>{let i=e.members.filter(e=>u(t,e.id)).length,a=R.has(e.id),o=y(t,e.id);return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!r[e.id],"aria-label":`${e.name} group toggle`,onClick:()=>v(c,e.id),type:`button`,children:[r[e.id]?`▾`:`▸`,` `,e.name]}),(0,x.jsxs)(P,{$color:a?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${i} of ${e.members.length} earned${a?`, group complete`:``}`,children:[a?`✅ `:``,i,`/`,e.members.length,a&&o.bonus>0?` · ⭐ +${o.bonus}`:``]})]}),r[e.id]&&I(e.members).map(e=>{if(e.levels){let r=e.levels.filter(e=>u(t,e.id)).length,i=e.levels.length,a=r===i,o=e.levels.find(e=>!u(t,e.id)),c=h(t,o),l=e.levels.filter(e=>h(t,e)),d=l.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,f=e.levels.length>4,p=[...new Map(l.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${e.name} achievement level ${r} of ${i}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:r>0,children:[(0,x.jsx)(k,{"aria-expanded":!!m[e.key],"aria-label":`${e.name} details`,onClick:()=>v(g,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:e.name})}),!m[e.key]&&o&&!c&&(0,x.jsxs)(M,{children:[`Next: `,o.name]}),!m[e.key]&&o&&c&&(0,x.jsxs)(M,{children:[`Next: `,n(o),F(t,o,!1)?` (${F(t,o,!1)})`:``]}),!m[e.key]&&o&&c&&_(o)&&(0,x.jsxs)(M,{"aria-label":`${e.name} next reward`,children:[`Reward: `,_(o)]}),m[e.key]&&d&&(0,x.jsxs)(M,{children:[`Reward each level: `,d]}),m[e.key]&&f&&!d&&p.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),m[e.key]&&e.levels.map((r,i)=>{let a=u(t,r.id);if(!h(t,r))return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} not yet revealed`,children:[`🔒 `,i+1,`. `,r.name]},r.id);let o=F(t,r,a);if(f){let t=d?null:_(r);return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,n(r),o&&!a?` (${o})`:``,t?` · ${t}`:``]},r.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${a?`earned`:`not yet earned`}`,children:[a?`✅`:`🔒`,` `,i+1,`. `,n(r),o&&!a?` (${o})`:``]}),!d&&s(r)&&(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} reward ${a?`earned`:`pending`}`,children:[a?`Reward earned`:`Reward`,`: `,s(r)]})]},r.id)})]}),(0,x.jsxs)(P,{$color:a?L.color.good:L.color.textMuted,children:[a?`✅ `:r===0?`🔒 `:``,`Lv `,r,`/`,i]})]},e.key)}let{def:r}=e,i=u(t,r.id),a=r.secret&&!i,o=!a&&!h(t,r),c=a||o?null:F(t,r,i),l=a?`???`:r.name;return(0,x.jsxs)(A,{"aria-label":`${l} achievement ${i?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:i,children:[a||o?(0,x.jsx)(`strong`,{children:l}):(0,x.jsx)(k,{"aria-expanded":!!m[r.id],"aria-label":`${r.name} details`,onClick:()=>v(g,r.id),type:`button`,children:(0,x.jsx)(`strong`,{children:l})}),!a&&!o&&!m[r.id]&&(i?_(r):!r.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${r.name} summary`,children:i?`Reward earned: ${_(r)}`:`${n(r)}${r.progressLabel&&c?` · ${r.progressLabel}: ${c}`:``}`}),!a&&!o&&m[r.id]&&(0,x.jsxs)(M,{children:[r.trigger,r.progressLabel&&c&&!i?` · ${r.progressLabel}: ${c}`:``]}),!a&&!o&&m[r.id]&&s(r)&&(0,x.jsxs)(M,{"aria-label":`${r.name} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,s(r)]})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[c&&!i&&!r.progressLabel?`${c} `:``,i?`✅`:`🔒`]})]},r.id)})]},e.id)})})]})};export{L as default};