import{Ar as e,Mt as t,Sr as n,Xr as r,a as i,di as a,dr as o,fi as s,gn as c,i as l,mr as u,n as d,nr as f,o as p,oi as m,r as h,v as g,vi as _,y as v,yi as y,zt as b}from"./index-BMRSREjs.js";var x=y(_(),1),S=b(),C=s.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=s.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,T={completed:a`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:a`
    border-color: ${e=>e.theme.color.warn};
  `,active:a`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:a``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=s.button`
  align-items: center;
  aspect-ratio: 1.25;
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  display: flex;
  flex-direction: column;
  font: inherit;
  gap: 1px;
  inline-size: 100%;
  justify-content: center;
  min-block-size: 2.75rem;
  min-width: 0;
  padding: 2px;
  ${e=>T[e.$status]}
  ${e=>e.$selected&&a`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,O=s.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,k=s.span`
  color: ${e=>E(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=s.div`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin-top: ${e=>e.theme.space.sm};
  padding-top: ${e=>e.theme.space.sm};
  row-gap: 2px;
`,j=s.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,M=Object.fromEntries(m.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,t)=>o(e)?.id===t.id?`active`:u(e,t.id)?`completed`:`available`,L=({def:e,state:t,onCancel:r,onConfirm:i})=>{if(!e)return null;let a=u(t,e.id),o=n.enabled&&a&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(g,{confirmLabel:a?`Start repeat`:`Start challenge`,onCancel:r,onConfirm:i,open:!0,title:`Start ${l(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,d(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,a?` Repeats award no PP.`:``]}),o&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:n,onStart:a,onExit:s})=>{let u=o(n),d=e.filter(e=>r.has(e.id)).map(e=>{let t=f(n,e.id);return{def:e,unlocked:t,status:t?I(n,e):`locked`}}),[m,g]=(0,x.useState)(null),_=d.find(e=>e.status===`active`)??d.find(e=>e.status===`available`),y=d.find(e=>e.def.id===m)??_,b=d.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:e,unlocked:t,status:r})=>{if(!t)return`🔒 P${c(e)}`;if(r===`active`)return`active`;let i=n.challenges?.bestSeconds?.[e.id];return r===`completed`?i===void 0?`✓`:`✓${h(i).replace(` `,``)}`:P(e)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(v,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,b.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(b.available??0)+(b.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,b.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:d.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,S.jsxs)(D,{$selected:y?.def.id===t.id,$status:r,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[r]}`,"aria-pressed":y?.def.id===t.id,onClick:()=>g(t.id),title:n?l(t):`${t.id} · ${t.target} · ${i(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:r,children:t.id}),(0,S.jsx)(k,{$status:r,children:T(e)})]},t.id)})}),y&&(0,S.jsxs)(A,{"aria-label":`challenge ${y.def.id}`,children:[(0,S.jsxs)(`span`,{children:[y.unlocked?(0,S.jsx)(`strong`,{children:l(y.def)}):(0,S.jsxs)(`strong`,{children:[y.def.id,` · `,y.def.target]}),y.unlocked?(0,S.jsx)(j,{children:y.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,i(y.def)]})]}),y.unlocked&&y.status===`active`&&s&&(0,S.jsx)(p,{challenge:y.def,onExit:s}),y.unlocked&&y.status!==`active`&&(0,S.jsx)(t,{"aria-label":`${y.status===`completed`?`Repeat`:`Start`} challenge ${l(y.def)}${u?` (disabled: another challenge is active)`:``}`,disabled:!!u,onClick:()=>a(y.def.id),title:u?`Finish or exit ${u.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:y.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};