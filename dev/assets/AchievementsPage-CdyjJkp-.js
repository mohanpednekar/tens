import{Ao as e,At as t,Dt as n,Es as r,Et as i,Mo as a,Mt as o,Ot as s,c,di as l,en as u,fi as d,jo as f,jt as p,kt as m,n as h,o as g,pi as _,t as v,ws as y}from"./StatCard-Dr7-7aRZ.js";var b=r(y(),1),x=h(),S=g.main`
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
`,D=g(v)`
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
`,F=(e,t,n)=>{let r=s(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let r=a[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:r})=>{let{state:a}=r,[s,h]=(0,b.useState)({}),[g,v]=(0,b.useState)({}),y=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=c(),R=new Set(u(a)),z=f.map(t=>({...t,members:e.filter(e=>e.group===t.id&&!e.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||l(a,e.reveal)||e.members.some(e=>_(a,e))),B=o(a),V=z.reduce((e,t)=>e+i(a,t.id).bonus,0),H=z.reduce((e,t)=>e+i(a,t.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((n(a)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(e=>{let n=e.members.filter(e=>d(a,e.id)).length,r=R.has(e.id),o=i(a,e.id);return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!s[e.id],"aria-label":`${e.name} group toggle`,onClick:()=>y(h,e.id),type:`button`,children:[s[e.id]?`▾`:`▸`,` `,e.name]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${r?`, group complete`:``}`,children:[r?`✅ `:``,n,`/`,e.members.length,r&&o.bonus>0?` · ⭐ +${o.bonus}`:``]})]}),s[e.id]&&I(e.members).map(e=>{if(e.levels){let n=e.levels.filter(e=>d(a,e.id)).length,r=e.levels.length,i=n===r,o=e.levels.find(e=>!d(a,e.id)),s=_(a,o),c=e.levels.filter(e=>_(a,e)),l=c.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,u=e.levels.length>4,f=[...new Map(c.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${r}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:n>0,children:[(0,x.jsx)(k,{"aria-expanded":!!g[e.key],"aria-label":`${e.name} details`,onClick:()=>y(v,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:e.name})}),!g[e.key]&&o&&!s&&(0,x.jsxs)(M,{children:[`Next: `,o.name]}),!g[e.key]&&o&&s&&(0,x.jsxs)(M,{children:[`Next: `,t(o),F(a,o,!1)?` (${F(a,o,!1)})`:``]}),!g[e.key]&&o&&s&&p(o)&&(0,x.jsxs)(M,{"aria-label":`${e.name} next reward`,children:[`Reward: `,p(o)]}),g[e.key]&&l&&(0,x.jsxs)(M,{children:[`Reward each level: `,l]}),g[e.key]&&u&&!l&&f.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),g[e.key]&&e.levels.map((n,r)=>{let i=d(a,n.id);if(!_(a,n))return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} not yet revealed`,children:[`🔒 `,r+1,`. `,n.name]},n.id);let o=F(a,n,i);if(u){let a=l?null:p(n);return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,t(n),o&&!i?` (${o})`:``,a?` · ${a}`:``]},n.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,t(n),o&&!i?` (${o})`:``]}),!l&&m(n)&&(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,m(n)]})]},n.id)})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[i?`✅ `:n===0?`🔒 `:``,`Lv `,n,`/`,r]})]},e.key)}let{def:n}=e,r=d(a,n.id),i=n.secret&&!r,o=!i&&!_(a,n),s=i||o?null:F(a,n,r),c=i?`???`:n.name;return(0,x.jsxs)(A,{"aria-label":`${c} achievement ${r?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:r,children:[i||o?(0,x.jsx)(`strong`,{children:c}):(0,x.jsx)(k,{"aria-expanded":!!g[n.id],"aria-label":`${n.name} details`,onClick:()=>y(v,n.id),type:`button`,children:(0,x.jsx)(`strong`,{children:c})}),!i&&!o&&!g[n.id]&&(r?p(n):!n.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${n.name} summary`,children:r?`Reward earned: ${p(n)}`:`${t(n)}${n.progressLabel&&s?` · ${n.progressLabel}: ${s}`:``}`}),!i&&!o&&g[n.id]&&(0,x.jsxs)(M,{children:[n.trigger,n.progressLabel&&s&&!r?` · ${n.progressLabel}: ${s}`:``]}),!i&&!o&&g[n.id]&&m(n)&&(0,x.jsxs)(M,{"aria-label":`${n.name} reward ${r?`earned`:`pending`}`,children:[r?`Reward earned`:`Reward`,`: `,m(n)]})]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,children:[s&&!r&&!n.progressLabel?`${s} `:``,r?`✅`:`🔒`]})]},n.id)})]},e.id)})})]})};export{L as default};