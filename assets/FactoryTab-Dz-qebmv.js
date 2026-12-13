import{Dt as e,Jn as t,Pt as n,Vr as r,Zr as i,a,ar as o,ci as s,ei as c,i as l,n as u,nr as d,o as f,pr as p,r as m,si as h,ti as g,un as _,v,xr as y,y as b}from"./index-BynDUeBN.js";var x=s(h(),1),S=n(),C=g.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=g.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,T={completed:c`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:c`
    border-color: ${e=>e.theme.color.warn};
  `,active:c`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:c``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=g.button`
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
  ${e=>e.$selected&&c`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,O=g.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,k=g.span`
  color: ${e=>E(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=g.div`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin-top: ${e=>e.theme.space.sm};
  padding-top: ${e=>e.theme.space.sm};
  row-gap: 2px;
`,j=g.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,M=Object.fromEntries(i.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,t)=>d(e)?.id===t.id?`active`:o(e,t.id)?`completed`:`available`,L=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let i=o(t,e.id),a=p.enabled&&i&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(v,{confirmLabel:i?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${l(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,u(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,i?` Repeats award no PP.`:``]}),a&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:n,onStart:i,onExit:o})=>{let s=d(n),c=y.filter(e=>r.has(e.id)).map(e=>{let r=t(n,e.id);return{def:e,unlocked:r,status:r?I(n,e):`locked`}}),[u,p]=(0,x.useState)(null),h=c.find(e=>e.status===`active`)??c.find(e=>e.status===`available`),g=c.find(e=>e.def.id===u)??h,v=c.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:e,unlocked:t,status:r})=>{if(!t)return`🔒 P${_(e)}`;if(r===`active`)return`active`;let i=n.challenges?.bestSeconds?.[e.id];return r===`completed`?i===void 0?`✓`:`✓${m(i).replace(` `,``)}`:P(e)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(b,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,v.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(v.available??0)+(v.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,v.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:c.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,S.jsxs)(D,{$selected:g?.def.id===t.id,$status:r,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[r]}`,"aria-pressed":g?.def.id===t.id,onClick:()=>p(t.id),title:n?l(t):`${t.id} · ${t.target} · ${a(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:r,children:t.id}),(0,S.jsx)(k,{$status:r,children:T(e)})]},t.id)})}),g&&(0,S.jsxs)(A,{"aria-label":`challenge ${g.def.id}`,children:[(0,S.jsxs)(`span`,{children:[g.unlocked?(0,S.jsx)(`strong`,{children:l(g.def)}):(0,S.jsxs)(`strong`,{children:[g.def.id,` · `,g.def.target]}),g.unlocked?(0,S.jsx)(j,{children:g.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,a(g.def)]})]}),g.unlocked&&g.status===`active`&&o&&(0,S.jsx)(f,{challenge:g.def,onExit:o}),g.unlocked&&g.status!==`active`&&(0,S.jsx)(e,{"aria-label":`${g.status===`completed`?`Repeat`:`Start`} challenge ${l(g.def)}${s?` (disabled: another challenge is active)`:``}`,disabled:!!s,onClick:()=>i(g.def.id),title:s?`Finish or exit ${s.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:g.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};