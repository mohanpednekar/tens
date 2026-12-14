import{Dt as e,Pt as t,Wr as n,Zn as r,a as i,ai as a,ar as o,cr as s,dn as c,ei as l,fi as u,gr as d,i as f,n as p,o as m,oi as h,pi as g,r as _,v,wr as y,y as b}from"./index-q4n-lOSs.js";var x=g(u(),1),S=t(),C=h.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=h.div`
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
  `,locked:a``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=h.button`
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
`,O=h.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,k=h.span`
  color: ${e=>E(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=h.div`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin-top: ${e=>e.theme.space.sm};
  padding-top: ${e=>e.theme.space.sm};
  row-gap: 2px;
`,j=h.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,M=Object.fromEntries(l.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,t)=>o(e)?.id===t.id?`active`:s(e,t.id)?`completed`:`available`,L=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let i=s(t,e.id),a=d.enabled&&i&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(v,{confirmLabel:i?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${f(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,p(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,i?` Repeats award no PP.`:``]}),a&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:t,onStart:a,onExit:s})=>{let l=o(t),u=y.filter(e=>n.has(e.id)).map(e=>{let n=r(t,e.id);return{def:e,unlocked:n,status:n?I(t,e):`locked`}}),[d,p]=(0,x.useState)(null),h=u.find(e=>e.status===`active`)??u.find(e=>e.status===`available`),g=u.find(e=>e.def.id===d)??h,v=u.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:e,unlocked:n,status:r})=>{if(!n)return`🔒 P${c(e)}`;if(r===`active`)return`active`;let i=t.challenges?.bestSeconds?.[e.id];return r===`completed`?i===void 0?`✓`:`✓${_(i).replace(` `,``)}`:P(e)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(b,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,v.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(v.available??0)+(v.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,v.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:u.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,S.jsxs)(D,{$selected:g?.def.id===t.id,$status:r,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[r]}`,"aria-pressed":g?.def.id===t.id,onClick:()=>p(t.id),title:n?f(t):`${t.id} · ${t.target} · ${i(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:r,children:t.id}),(0,S.jsx)(k,{$status:r,children:T(e)})]},t.id)})}),g&&(0,S.jsxs)(A,{"aria-label":`challenge ${g.def.id}`,children:[(0,S.jsxs)(`span`,{children:[g.unlocked?(0,S.jsx)(`strong`,{children:f(g.def)}):(0,S.jsxs)(`strong`,{children:[g.def.id,` · `,g.def.target]}),g.unlocked?(0,S.jsx)(j,{children:g.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,i(g.def)]})]}),g.unlocked&&g.status===`active`&&s&&(0,S.jsx)(m,{challenge:g.def,onExit:s}),g.unlocked&&g.status!==`active`&&(0,S.jsx)(e,{"aria-label":`${g.status===`completed`?`Repeat`:`Start`} challenge ${f(g.def)}${l?` (disabled: another challenge is active)`:``}`,disabled:!!l,onClick:()=>a(g.def.id),title:l?`Finish or exit ${l.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:g.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};