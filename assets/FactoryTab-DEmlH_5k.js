import{$n as e,Ft as t,Ir as n,Kn as r,Kr as i,Ot as a,Qr as o,Zr as s,a as c,ai as l,cr as u,gr as d,i as f,ii as p,n as m,nr as h,o as g,r as _,un as v,v as y,y as b}from"./index-CMVcGt_6.js";var x=l(p(),1),S=t(),C=o.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=o.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,T={completed:s`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:s`
    border-color: ${e=>e.theme.color.warn};
  `,active:s`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:s``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=o.button`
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
  justify-content: center;
  min-width: 0;
  padding: 2px;
  ${e=>T[e.$status]}
  ${e=>e.$selected&&s`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,O=o.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,k=o.span`
  color: ${e=>E(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=o.div`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin-top: ${e=>e.theme.space.sm};
  padding-top: ${e=>e.theme.space.sm};
  row-gap: 2px;
`,j=o.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,M=Object.fromEntries(i.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(t,n)=>e(t)?.id===n.id?`active`:h(t,n.id)?`completed`:`available`,L=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let i=h(t,e.id),a=u.enabled&&i&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(y,{confirmLabel:i?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${f(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,m(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,i?` Repeats award no PP.`:``]}),a&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:t,onStart:i,onExit:o})=>{let s=e(t),l=d.filter(e=>n.has(e.id)).map(e=>{let n=r(t,e.id);return{def:e,unlocked:n,status:n?I(t,e):`locked`}}),[u,p]=(0,x.useState)(null),m=l.find(e=>e.status===`active`)??l.find(e=>e.status===`available`),h=l.find(e=>e.def.id===u)??m,y=l.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:e,unlocked:n,status:r})=>{if(!n)return`🔒 P${v(e)}`;if(r===`active`)return`active`;let i=t.challenges?.bestSeconds?.[e.id];return r===`completed`?i===void 0?`✓`:`✓${_(i).replace(` `,``)}`:P(e)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(b,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,y.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(y.available??0)+(y.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,y.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:l.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,S.jsxs)(D,{$selected:h?.def.id===t.id,$status:r,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[r]}`,"aria-pressed":h?.def.id===t.id,onClick:()=>p(t.id),title:n?f(t):`${t.id} · ${t.target} · ${c(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:r,children:t.id}),(0,S.jsx)(k,{$status:r,children:T(e)})]},t.id)})}),h&&(0,S.jsxs)(A,{"aria-label":`challenge ${h.def.id}`,children:[(0,S.jsxs)(`span`,{children:[h.unlocked?(0,S.jsx)(`strong`,{children:f(h.def)}):(0,S.jsxs)(`strong`,{children:[h.def.id,` · `,h.def.target]}),h.unlocked?(0,S.jsx)(j,{children:h.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,c(h.def)]})]}),h.unlocked&&h.status===`active`&&o&&(0,S.jsx)(g,{challenge:h.def,onExit:o}),h.unlocked&&h.status!==`active`&&(0,S.jsx)(a,{"aria-label":`${h.status===`completed`?`Repeat`:`Start`} challenge ${f(h.def)}${s?` (disabled: another challenge is active)`:``}`,disabled:!!s,onClick:()=>i(h.def.id),title:s?`Finish or exit ${s.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:h.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};