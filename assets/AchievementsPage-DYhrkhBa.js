import{r as e,t}from"./react-DvXU6kJ2.js";import{Ct as n,Fs as r,Ho as i,St as a,Uo as o,Vo as s,Vs as c,Wt as l,bt as u,di as d,li as f,t as p,ui as m,vt as h,wt as g,xt as _,yt as v,zs as y}from"./StatCard-CfKnq2v9.js";var b=e(t(),1),x=r(),S=y.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,C=y.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
  }
`,w=y.div`
  color: ${e=>e.theme.color.text};
  font-size: 1.1rem;
  margin-top: 0.25rem;
`,T=y.div`
  color: ${e=>e.theme.color.textMuted??e.theme.color.text};
  font-size: 0.9rem;
  margin-top: 0.15rem;
`,E=y.div`
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
`,D=y(p)`
  gap: 0.4rem;
`,O=y.h2`
  align-items: center;
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.85rem;
  gap: 0.5rem;
  justify-content: space-between;
  letter-spacing: 0.04em;
  margin: 0;
  text-transform: uppercase;
`,k=y.button`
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
`,A=y.div`
  align-items: center;
  display: flex;
  gap: 0.5rem;
  justify-content: space-between;
  padding: 0.4rem 0;

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,j=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  opacity: ${e=>e.$earned?1:.8};
`,M=y.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.82em;
`,N=y.span`
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
`,P=y.span`
  color: ${e=>e.$color};
  font-size: 0.82em;
  white-space: nowrap;
`,F=(e,t,n)=>{let r=u(e,t.condition);return r?`${n?r.target:Math.min(Math.floor(r.current),r.target)}/${r.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let r=o[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:e})=>{let{state:t}=e,[r,o]=(0,b.useState)({}),[u,p]=(0,b.useState)({}),y=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=c(),R=new Set(l(t)),z=i.map(e=>({...e,members:s.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||f(t,e.reveal)||e.members.some(e=>d(t,e))),B=g(t),V=z.reduce((e,n)=>e+h(t,n.id).bonus,0),H=z.reduce((e,n)=>e+h(t,n.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((v(t)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(e=>{let i=e.members.filter(e=>m(t,e.id)).length,s=R.has(e.id),c=h(t,e.id);return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!r[e.id],"aria-label":`${e.name} group toggle`,onClick:()=>y(o,e.id),type:`button`,children:[r[e.id]?`▾`:`▸`,` `,e.name]}),(0,x.jsxs)(P,{$color:s?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${i} of ${e.members.length} earned${s?`, group complete`:``}`,children:[s?`✅ `:``,i,`/`,e.members.length,s&&c.bonus>0?` · ⭐ +${c.bonus}`:``]})]}),r[e.id]&&I(e.members).map(e=>{if(e.levels){let r=e.levels.filter(e=>m(t,e.id)).length,i=e.levels.length,o=r===i,s=e.levels.find(e=>!m(t,e.id)),c=d(t,s),l=e.levels.filter(e=>d(t,e)),f=l.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,h=e.levels.length>4,g=[...new Map(l.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${e.name} achievement level ${r} of ${i}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:r>0,children:[(0,x.jsx)(k,{"aria-expanded":!!u[e.key],"aria-label":`${e.name} details`,onClick:()=>y(p,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:e.name})}),!u[e.key]&&s&&!c&&(0,x.jsxs)(M,{children:[`Next: `,s.name]}),!u[e.key]&&s&&c&&(0,x.jsxs)(M,{children:[`Next: `,a(s),F(t,s,!1)?` (${F(t,s,!1)})`:``]}),!u[e.key]&&s&&c&&n(s)&&(0,x.jsxs)(M,{"aria-label":`${e.name} next reward`,children:[`Reward: `,n(s)]}),u[e.key]&&f&&(0,x.jsxs)(M,{children:[`Reward each level: `,f]}),u[e.key]&&h&&!f&&g.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),u[e.key]&&e.levels.map((r,i)=>{let o=m(t,r.id);if(!d(t,r))return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} not yet revealed`,children:[`🔒 `,i+1,`. `,r.name]},r.id);let s=F(t,r,o);if(h){let t=f?null:n(r);return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${o?`earned`:`not yet earned`}`,children:[o?`✅`:`🔒`,` `,i+1,`. `,a(r),s&&!o?` (${s})`:``,t?` · ${t}`:``]},r.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} ${o?`earned`:`not yet earned`}`,children:[o?`✅`:`🔒`,` `,i+1,`. `,a(r),s&&!o?` (${s})`:``]}),!f&&_(r)&&(0,x.jsxs)(M,{"aria-label":`${e.name} level ${i+1} reward ${o?`earned`:`pending`}`,children:[o?`Reward earned`:`Reward`,`: `,_(r)]})]},r.id)})]}),(0,x.jsxs)(P,{$color:o?L.color.good:L.color.textMuted,children:[o?`✅ `:r===0?`🔒 `:``,`Lv `,r,`/`,i]})]},e.key)}let{def:r}=e,i=m(t,r.id),o=r.secret&&!i,s=!o&&!d(t,r),c=o||s?null:F(t,r,i),l=o?`???`:r.name;return(0,x.jsxs)(A,{"aria-label":`${l} achievement ${i?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:i,children:[o||s?(0,x.jsx)(`strong`,{children:l}):(0,x.jsx)(k,{"aria-expanded":!!u[r.id],"aria-label":`${r.name} details`,onClick:()=>y(p,r.id),type:`button`,children:(0,x.jsx)(`strong`,{children:l})}),!o&&!s&&!u[r.id]&&(i?n(r):!r.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${r.name} summary`,children:i?`Reward earned: ${n(r)}`:`${a(r)}${r.progressLabel&&c?` · ${r.progressLabel}: ${c}`:``}`}),!o&&!s&&u[r.id]&&(0,x.jsxs)(M,{children:[r.trigger,r.progressLabel&&c&&!i?` · ${r.progressLabel}: ${c}`:``]}),!o&&!s&&u[r.id]&&_(r)&&(0,x.jsxs)(M,{"aria-label":`${r.name} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,_(r)]})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[c&&!i&&!r.progressLabel?`${c} `:``,i?`✅`:`🔒`]})]},r.id)})]},e.id)})})]})};export{L as default};