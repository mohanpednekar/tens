import{Ao as e,At as t,Cs as n,Dt as r,Et as i,Mo as a,Mt as o,Ot as s,Ts as c,c as l,di as u,en as d,fi as f,jo as p,jt as m,kt as h,n as g,o as _,pi as v,t as y}from"./StatCard-BLMLsDh5.js";var b=c(n(),1),x=g(),S=_.main`
  width: min(880px, calc(100vw - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,C=_.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,w=_.div`
  color: ${e=>e.theme.color.text};
  font-size: 1.1rem;
  margin-top: 0.25rem;
`,T=_.div`
  color: ${e=>e.theme.color.textMuted??e.theme.color.text};
  font-size: 0.9rem;
  margin-top: 0.15rem;
`,E=_.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,D=_(y)`
  gap: 0.4rem;
`,O=_.h2`
  align-items: center;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,k=_.button`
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
`,A=_.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.4rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=_.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,M=_.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
`,N=_.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,P=_.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,F=(e,t,n)=>{let r=s(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let r=a[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:n})=>{let{state:a}=n,[s,c]=(0,b.useState)({}),[g,_]=(0,b.useState)({}),y=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=l(),R=new Set(d(a)),z=p.map(t=>({...t,members:e.filter(e=>e.group===t.id&&!e.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||u(a,e.reveal)||e.members.some(e=>v(a,e))),B=o(a),V=z.reduce((e,t)=>e+i(a,t.id).bonus,0),H=z.reduce((e,t)=>e+i(a,t.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((r(a)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(e=>{let n=e.members.filter(e=>f(a,e.id)).length,r=R.has(e.id),o=i(a,e.id);return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!s[e.id],"aria-label":`${e.name} group toggle`,onClick:()=>y(c,e.id),type:`button`,children:[s[e.id]?`▾`:`▸`,` `,e.name]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${n} of ${e.members.length} earned${r?`, group complete`:``}`,children:[r?`✅ `:``,n,`/`,e.members.length,r&&o.bonus>0?` · ⭐ +${o.bonus}`:``]})]}),s[e.id]&&I(e.members).map(e=>{if(e.levels){let n=e.levels.filter(e=>f(a,e.id)).length,r=e.levels.length,i=n===r,o=e.levels.find(e=>!f(a,e.id)),s=v(a,o),c=e.levels.filter(e=>v(a,e)),l=c.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,u=e.levels.length>4,d=[...new Map(c.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${e.name} achievement level ${n} of ${r}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:n>0,children:[(0,x.jsx)(k,{"aria-expanded":!!g[e.key],"aria-label":`${e.name} details`,onClick:()=>y(_,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:e.name})}),!g[e.key]&&o&&!s&&(0,x.jsxs)(M,{children:[`Next: `,o.name]}),!g[e.key]&&o&&s&&(0,x.jsxs)(M,{children:[`Next: `,t(o),F(a,o,!1)?` (${F(a,o,!1)})`:``]}),!g[e.key]&&o&&s&&m(o)&&(0,x.jsxs)(M,{"aria-label":`${e.name} next reward`,children:[`Reward: `,m(o)]}),g[e.key]&&l&&(0,x.jsxs)(M,{children:[`Reward each level: `,l]}),g[e.key]&&u&&!l&&d.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),g[e.key]&&e.levels.map((n,r)=>{let i=f(a,n.id);if(!v(a,n))return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} not yet revealed`,children:[`🔒 `,r+1,`. `,n.name]},n.id);let o=F(a,n,i);if(u){let a=l?null:m(n);return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,t(n),o&&!i?` (${o})`:``,a?` · ${a}`:``]},n.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,t(n),o&&!i?` (${o})`:``]}),!l&&h(n)&&(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,h(n)]})]},n.id)})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[i?`✅ `:n===0?`🔒 `:``,`Lv `,n,`/`,r]})]},e.key)}let{def:n}=e,r=f(a,n.id),i=n.secret&&!r,o=!i&&!v(a,n),s=i||o?null:F(a,n,r),c=i?`???`:n.name;return(0,x.jsxs)(A,{"aria-label":`${c} achievement ${r?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:r,children:[i||o?(0,x.jsx)(`strong`,{children:c}):(0,x.jsx)(k,{"aria-expanded":!!g[n.id],"aria-label":`${n.name} details`,onClick:()=>y(_,n.id),type:`button`,children:(0,x.jsx)(`strong`,{children:c})}),!i&&!o&&!g[n.id]&&(r?m(n):!n.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${n.name} summary`,children:r?`Reward earned: ${m(n)}`:`${t(n)}${n.progressLabel&&s?` · ${n.progressLabel}: ${s}`:``}`}),!i&&!o&&g[n.id]&&(0,x.jsxs)(M,{children:[n.trigger,n.progressLabel&&s&&!r?` · ${n.progressLabel}: ${s}`:``]}),!i&&!o&&g[n.id]&&h(n)&&(0,x.jsxs)(M,{"aria-label":`${n.name} reward ${r?`earned`:`pending`}`,children:[r?`Reward earned`:`Reward`,`: `,h(n)]})]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,children:[s&&!r&&!n.progressLabel?`${s} `:``,r?`✅`:`🔒`]})]},n.id)})]},e.id)})})]})};export{L as default};