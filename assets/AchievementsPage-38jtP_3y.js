import{At as e,Bo as t,Dt as n,Et as r,Mt as i,Ns as a,Ot as o,Ro as s,Zt as c,c as l,di as u,fi as d,js as f,jt as p,kt as m,n as h,o as g,t as _,ui as v,zo as y}from"./StatCard-BYtlV3bp.js";var b=a(f(),1),x=h(),S=g.main`
  width: min(880px, calc(100% - 2rem));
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
`,D=g(_)`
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
`,F=(e,t,n)=>{let r=o(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let n=[],r={};return e.forEach(e=>{let i=t[e.id];i?(r[i.id]||(r[i.id]={key:i.id,name:i.name,levels:[]},n.push(r[i.id])),r[i.id].levels.push(e)):n.push({key:e.id,def:e})}),n},L=({game:t})=>{let{state:a}=t,[o,f]=(0,b.useState)({}),[h,g]=(0,b.useState)({}),_=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=l(),R=new Set(c(a)),z=y.map(e=>({...e,members:s.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||v(a,e.reveal)||e.members.some(e=>d(a,e))),B=i(a),V=z.reduce((e,t)=>e+r(a,t.id).bonus,0),H=z.reduce((e,t)=>e+r(a,t.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((n(a)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(t=>{let n=t.members.filter(e=>u(a,e.id)).length,i=R.has(t.id),s=r(a,t.id);return(0,x.jsxs)(D,{"aria-label":`${t.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!o[t.id],"aria-label":`${t.name} group toggle`,onClick:()=>_(f,t.id),type:`button`,children:[o[t.id]?`▾`:`▸`,` `,t.name]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,"aria-label":`${t.name} ${n} of ${t.members.length} earned${i?`, group complete`:``}`,children:[i?`✅ `:``,n,`/`,t.members.length,i&&s.bonus>0?` · ⭐ +${s.bonus}`:``]})]}),o[t.id]&&I(t.members).map(t=>{if(t.levels){let n=t.levels.filter(e=>u(a,e.id)).length,r=t.levels.length,i=n===r,o=t.levels.find(e=>!u(a,e.id)),s=d(a,o),c=t.levels.filter(e=>d(a,e)),l=c.length>0&&t.levels.every(e=>e.bonus===t.levels[0].bonus)?t.levels[0].bonus:null,f=t.levels.length>4,v=[...new Map(c.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${t.name} achievement level ${n} of ${r}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:n>0,children:[(0,x.jsx)(k,{"aria-expanded":!!h[t.key],"aria-label":`${t.name} details`,onClick:()=>_(g,t.key),type:`button`,children:(0,x.jsx)(`strong`,{children:t.name})}),!h[t.key]&&o&&!s&&(0,x.jsxs)(M,{children:[`Next: `,o.name]}),!h[t.key]&&o&&s&&(0,x.jsxs)(M,{children:[`Next: `,e(o),F(a,o,!1)?` (${F(a,o,!1)})`:``]}),!h[t.key]&&o&&s&&p(o)&&(0,x.jsxs)(M,{"aria-label":`${t.name} next reward`,children:[`Reward: `,p(o)]}),h[t.key]&&l&&(0,x.jsxs)(M,{children:[`Reward each level: `,l]}),h[t.key]&&f&&!l&&v.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),h[t.key]&&t.levels.map((n,r)=>{let i=u(a,n.id);if(!d(a,n))return(0,x.jsxs)(M,{"aria-label":`${t.name} level ${r+1} not yet revealed`,children:[`🔒 `,r+1,`. `,n.name]},n.id);let o=F(a,n,i);if(f){let a=l?null:p(n);return(0,x.jsxs)(M,{"aria-label":`${t.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,e(n),o&&!i?` (${o})`:``,a?` · ${a}`:``]},n.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${t.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,e(n),o&&!i?` (${o})`:``]}),!l&&m(n)&&(0,x.jsxs)(M,{"aria-label":`${t.name} level ${r+1} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,m(n)]})]},n.id)})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[i?`✅ `:n===0?`🔒 `:``,`Lv `,n,`/`,r]})]},t.key)}let{def:n}=t,r=u(a,n.id),i=n.secret&&!r,o=!i&&!d(a,n),s=i||o?null:F(a,n,r),c=i?`???`:n.name;return(0,x.jsxs)(A,{"aria-label":`${c} achievement ${r?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:r,children:[i||o?(0,x.jsx)(`strong`,{children:c}):(0,x.jsx)(k,{"aria-expanded":!!h[n.id],"aria-label":`${n.name} details`,onClick:()=>_(g,n.id),type:`button`,children:(0,x.jsx)(`strong`,{children:c})}),!i&&!o&&!h[n.id]&&(r?p(n):!n.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${n.name} summary`,children:r?`Reward earned: ${p(n)}`:`${e(n)}${n.progressLabel&&s?` · ${n.progressLabel}: ${s}`:``}`}),!i&&!o&&h[n.id]&&(0,x.jsxs)(M,{children:[n.trigger,n.progressLabel&&s&&!r?` · ${n.progressLabel}: ${s}`:``]}),!i&&!o&&h[n.id]&&m(n)&&(0,x.jsxs)(M,{"aria-label":`${n.name} reward ${r?`earned`:`pending`}`,children:[r?`Reward earned`:`Reward`,`: `,m(n)]})]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,children:[s&&!r&&!n.progressLabel?`${s} `:``,r?`✅`:`🔒`]})]},n.id)})]},t.id)})})]})};export{L as default};