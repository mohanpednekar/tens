import{$t as e,Ao as t,At as n,Dt as r,Et as i,Ot as a,Ss as o,Tt as s,c,di as l,fi as u,jo as d,jt as f,ko as p,kt as m,n as h,o as g,t as _,ui as v,ws as y}from"./StatCard-DUzsvM60.js";var b=y(o(),1),x=h(),S=g.main`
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
`,F=(e,t,n)=>{let i=r(e,t.condition);return i?`${n?i.target:Math.min(Math.floor(i.current),i.target)}/${i.target}`:null},I=e=>{let t=[],n={};return e.forEach(e=>{let r=d[e.id];r?(n[r.id]||(n[r.id]={key:r.id,name:r.name,levels:[]},t.push(n[r.id])),n[r.id].levels.push(e)):t.push({key:e.id,def:e})}),t},L=({game:r})=>{let{state:o}=r,[d,h]=(0,b.useState)({}),[g,_]=(0,b.useState)({}),y=(e,t)=>e(e=>({...e,[t]:!e[t]})),L=c(),R=new Set(e(o)),z=t.map(e=>({...e,members:p.filter(t=>t.group===e.id&&!t.platformDependent)})).filter(e=>e.members.length>0).filter(e=>!e.reveal||v(o,e.reveal)||e.members.some(e=>u(o,e))),B=f(o),V=z.reduce((e,t)=>e+s(o,t.id).bonus,0),H=z.reduce((e,t)=>e+s(o,t.id).total,0);return(0,x.jsxs)(S,{children:[(0,x.jsxs)(C,{children:[(0,x.jsx)(`h1`,{children:`Achievements`}),(0,x.jsxs)(w,{"aria-label":`total stars ${B} of ${H}`,children:[`⭐ `,B,`/`,H,V>0?` (incl. ${V} bonus)`:``]}),(0,x.jsxs)(T,{"aria-label":`star production bonus`,children:[`+`,Math.round((i(o)-1)*100),`% production`]})]}),(0,x.jsx)(E,{"aria-label":`achievements page`,children:z.map(e=>{let t=e.members.filter(e=>l(o,e.id)).length,r=R.has(e.id),i=s(o,e.id);return(0,x.jsxs)(D,{"aria-label":`${e.name} achievement group`,children:[(0,x.jsxs)(O,{children:[(0,x.jsxs)(k,{"aria-expanded":!!d[e.id],"aria-label":`${e.name} group toggle`,onClick:()=>y(h,e.id),type:`button`,children:[d[e.id]?`▾`:`▸`,` `,e.name]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,"aria-label":`${e.name} ${t} of ${e.members.length} earned${r?`, group complete`:``}`,children:[r?`✅ `:``,t,`/`,e.members.length,r&&i.bonus>0?` · ⭐ +${i.bonus}`:``]})]}),d[e.id]&&I(e.members).map(e=>{if(e.levels){let t=e.levels.filter(e=>l(o,e.id)).length,r=e.levels.length,i=t===r,s=e.levels.find(e=>!l(o,e.id)),c=u(o,s),d=e.levels.filter(e=>u(o,e)),f=d.length>0&&e.levels.every(t=>t.bonus===e.levels[0].bonus)?e.levels[0].bonus:null,p=e.levels.length>4,h=[...new Map(d.filter(e=>e.shortBonus&&e.bonus).map(e=>[e.shortBonus,e.bonus]))];return(0,x.jsxs)(A,{"aria-label":`${e.name} achievement level ${t} of ${r}`,style:{alignItems:`flex-start`},children:[(0,x.jsxs)(j,{$earned:t>0,children:[(0,x.jsx)(k,{"aria-expanded":!!g[e.key],"aria-label":`${e.name} details`,onClick:()=>y(_,e.key),type:`button`,children:(0,x.jsx)(`strong`,{children:e.name})}),!g[e.key]&&s&&!c&&(0,x.jsxs)(M,{children:[`Next: `,s.name]}),!g[e.key]&&s&&c&&(0,x.jsxs)(M,{children:[`Next: `,m(s),F(o,s,!1)?` (${F(o,s,!1)})`:``]}),!g[e.key]&&s&&c&&n(s)&&(0,x.jsxs)(M,{"aria-label":`${e.name} next reward`,children:[`Reward: `,n(s)]}),g[e.key]&&f&&(0,x.jsxs)(M,{children:[`Reward each level: `,f]}),g[e.key]&&p&&!f&&h.map(([e,t])=>(0,x.jsxs)(M,{children:[e,`: `,t]},e)),g[e.key]&&e.levels.map((t,r)=>{let i=l(o,t.id);if(!u(o,t))return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} not yet revealed`,children:[`🔒 `,r+1,`. `,t.name]},t.id);let s=F(o,t,i);if(p){let a=f?null:n(t);return(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,m(t),s&&!i?` (${s})`:``,a?` · ${a}`:``]},t.id)}return(0,x.jsxs)(N,{children:[(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} ${i?`earned`:`not yet earned`}`,children:[i?`✅`:`🔒`,` `,r+1,`. `,m(t),s&&!i?` (${s})`:``]}),!f&&a(t)&&(0,x.jsxs)(M,{"aria-label":`${e.name} level ${r+1} reward ${i?`earned`:`pending`}`,children:[i?`Reward earned`:`Reward`,`: `,a(t)]})]},t.id)})]}),(0,x.jsxs)(P,{$color:i?L.color.good:L.color.textMuted,children:[i?`✅ `:t===0?`🔒 `:``,`Lv `,t,`/`,r]})]},e.key)}let{def:t}=e,r=l(o,t.id),i=t.secret&&!r,s=!i&&!u(o,t),c=i||s?null:F(o,t,r),d=i?`???`:t.name;return(0,x.jsxs)(A,{"aria-label":`${d} achievement ${r?`earned`:`not yet earned`}`,children:[(0,x.jsxs)(j,{$earned:r,children:[i||s?(0,x.jsx)(`strong`,{children:d}):(0,x.jsx)(k,{"aria-expanded":!!g[t.id],"aria-label":`${t.name} details`,onClick:()=>y(_,t.id),type:`button`,children:(0,x.jsx)(`strong`,{children:d})}),!i&&!s&&!g[t.id]&&(r?n(t):!t.selfExplanatory)&&(0,x.jsx)(M,{"aria-label":`${t.name} summary`,children:r?`Reward earned: ${n(t)}`:`${m(t)}${t.progressLabel&&c?` · ${t.progressLabel}: ${c}`:``}`}),!i&&!s&&g[t.id]&&(0,x.jsxs)(M,{children:[t.trigger,t.progressLabel&&c&&!r?` · ${t.progressLabel}: ${c}`:``]}),!i&&!s&&g[t.id]&&a(t)&&(0,x.jsxs)(M,{"aria-label":`${t.name} reward ${r?`earned`:`pending`}`,children:[r?`Reward earned`:`Reward`,`: `,a(t)]})]}),(0,x.jsxs)(P,{$color:r?L.color.good:L.color.textMuted,children:[c&&!r&&!t.progressLabel?`${c} `:``,r?`✅`:`🔒`]})]},t.id)})]},e.id)})})]})};export{L as default};