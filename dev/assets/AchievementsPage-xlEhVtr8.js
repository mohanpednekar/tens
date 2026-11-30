import{At as e,Dt as t,Es as n,Et as r,Mo as i,Mt as a,No as o,Os as s,Ot as c,Po as l,Zt as u,c as d,ci as f,jt as p,kt as m,n as h,o as g,oi as _,si as v,t as y}from"./StatCard-DYpn6Hyv.js";var b=s(n(),1),x=h(),S=g.main`
  width: min(880px, calc(100vw - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,C=g.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,w=g.div`
  color: ${e=>e.theme.color.text};
  font-size: 1.1rem;
  margin-top: 0.25rem;
`,T=g.div`
  color: ${e=>e.theme.color.textMuted??e.theme.color.text};
  font-size: 0.9rem;
  margin-top: 0.15rem;
`,E=g.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,D=g(y)`
  gap: 0.4rem;
`,O=g.h2`
  align-items: center;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,k=g.button`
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
`,A=g.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.4rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,M=g.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
`,N=g.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,P=g.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,F=(e,t,n)=>{let r=c(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let r=l[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:n})=>{let{state:s}=n,[c,l]=(0,b.useState)({}),[h,g]=(0,b.useState)({}),y=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=d(),R=new Set(u(s)),z=o.map(e=>({...e,members:i.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||_(s,e.reveal)||e.members.some(e=>f(s,e))),B=a(s),V=z.reduce((e,t)=>e+r(s,t.id).bonus,0),H=z.reduce((e,t)=>e+r(s,t.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((t(s)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(t=>{let n=t.members.filter(e=>v(s,e.id)).length,i=R.has(t.id),a=r(s,t.id);return(0,x.jsxs)(D,{"aria-label":`${t.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!c[t.id],"aria-label":`${t.name} group toggle`,onClick:()=>y(l,t.id),type:`button`,children:[c[t.id]?`▾`:`▸`,` `,t.name]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,"aria-label":`${t.name} ${n} of ${t.members.length} earned${i?`, group complete`:``}`,children:[i?`✅ `:``,n,`/`,t.members.length,i&&a.bonus>0?` · ⭐ +${a.bonus}`:``]})]}),c[t.id]&&I(t.members).map(t=>{if(t.levels){let n=t.levels.filter(e=>v(s,e.id)).length,r=t.levels.length,i=n===r,a=t.levels.find(e=>!v(s,e.id)),o=f(s,a),c=t.levels.filter(e=>f(s,e)),l=c.length>0&&t.levels.every(e=>e.bonus===t.levels[0].bonus)?t.levels[0].bonus:null,u=t.levels.length>4,d=[...new Map(c.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${t.name} achievement level ${n} of ${r}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:n>0,children:[(0,x.jsx)(k,{"aria-expanded":!!h[t.key],"aria-label":`${t.name} details`,onClick:()=>y(g,t.key),type:`button`,children:(0,x.jsx)(`strong`,{children:t.name})}),!h[t.key]&&a&&!o&&(0,x.jsxs)(M,{children:[`Next: `,a.name]}),!h[t.key]&&a&&o&&(0,x.jsxs)(M,{children:[`Next: `,e(a),F(s,a,!1)?` (${F(s,a,!1)})`:``]}),!h[t.key]&&a&&o&&p(a)&&(0,x.jsxs)(M,{"aria-label":`${t.name} next reward`,children:[`Reward: `,p(a)]}),h[t.key]&&l&&(0,x.jsxs)(M,{children:[`Reward each level: `,l]}),h[t.key]&&u&&!l&&d.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),h[t.key]&&t.levels.map((n,r)=>{let i=v(s,n.id);if(!f(s,n))return(0,x.jsxs)(M,{"aria-label":`${t.name} level ${r+1} not yet revealed`,children:[`🔒 `,r+1,`. `,n.name]},n.id);let a=F(s,n,i);if(u){let o=l?null:p(n);return(0,x.jsxs)(M,{"aria-label":`${t.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,e(n),a&&!i?` (${a})`:``,o?` · ${o}`:``]},n.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${t.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,e(n),a&&!i?` (${a})`:``]}),!l&&m(n)&&(0,x.jsxs)(M,{"aria-label":`${t.name} level ${r+1} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,m(n)]})]},n.id)})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[i?`✅ `:n===0?`🔒 `:``,`Lv `,n,`/`,r]})]},t.key)}let{def:n}=t,r=v(s,n.id),i=n.secret&&!r,a=!i&&!f(s,n),o=i||a?null:F(s,n,r),c=i?`???`:n.name;return(0,x.jsxs)(A,{"aria-label":`${c} achievement ${r?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:r,children:[i||a?(0,x.jsx)(`strong`,{children:c}):(0,x.jsx)(k,{"aria-expanded":!!h[n.id],"aria-label":`${n.name} details`,onClick:()=>y(g,n.id),type:`button`,children:(0,x.jsx)(`strong`,{children:c})}),!i&&!a&&!h[n.id]&&(r?p(n):!n.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${n.name} summary`,children:r?`Reward earned: ${p(n)}`:`${e(n)}${n.progressLabel&&o?` · ${n.progressLabel}: ${o}`:``}`}),!i&&!a&&h[n.id]&&(0,x.jsxs)(M,{children:[n.trigger,n.progressLabel&&o&&!r?` · ${n.progressLabel}: ${o}`:``]}),!i&&!a&&h[n.id]&&m(n)&&(0,x.jsxs)(M,{"aria-label":`${n.name} reward ${r?`earned`:`pending`}`,children:[r?`Reward earned`:`Reward`,`: `,m(n)]})]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,children:[o&&!r&&!n.progressLabel?`${o} `:``,r?`✅`:`🔒`]})]},n.id)})]},t.id)})})]})};export{L as default};