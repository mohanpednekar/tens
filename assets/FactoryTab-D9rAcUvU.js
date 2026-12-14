import{Ft as e,Ir as t,Mt as n,Nt as r,Or as i,Pt as a,Qn as o,Tr as s,bi as c,br as l,fi as u,fn as d,gi as f,h as p,hi as m,m as h,n as g,ni as _,sr as v,ur as y,xi as b}from"./index-DJpAa2lV.js";var x=b(c(),1),S=s(),C=f.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=f.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,T={completed:m`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:m`
    border-color: ${e=>e.theme.color.warn};
  `,active:m`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:m``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=f.button`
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
  ${e=>e.$selected&&m`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,O=f.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,k=f.span`
  color: ${e=>E(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=f.div`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin-top: ${e=>e.theme.space.sm};
  padding-top: ${e=>e.theme.space.sm};
  row-gap: 2px;
`,j=f.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,M=Object.fromEntries(u.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,t)=>v(e)?.id===t.id?`active`:y(e,t.id)?`completed`:`available`,L=({def:e,state:t,onCancel:r,onConfirm:o})=>{if(!e)return null;let s=y(t,e.id),c=i.enabled&&s&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(h,{confirmLabel:s?`Start repeat`:`Start challenge`,onCancel:r,onConfirm:o,open:!0,title:`Start ${a(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,n(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,s?` Repeats award no PP.`:``]}),c&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:n,onStart:i,onExit:s})=>{let c=v(n),u=t.filter(e=>_.has(e.id)).map(e=>{let t=o(n,e.id);return{def:e,unlocked:t,status:t?I(n,e):`locked`}}),[f,m]=(0,x.useState)(null),h=u.find(e=>e.status===`active`)??u.find(e=>e.status===`available`),y=u.find(e=>e.def.id===f)??h,b=u.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:e,unlocked:t,status:i})=>{if(!t)return`🔒 P${d(e)}`;if(i===`active`)return`active`;let a=n.challenges?.bestSeconds?.[e.id];return i===`completed`?a===void 0?`✓`:`✓${r(a).replace(` `,``)}`:P(e)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(p,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,b.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(b.available??0)+(b.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,b.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:u.map(t=>{let{def:n,unlocked:r,status:i}=t;return(0,S.jsxs)(D,{$selected:y?.def.id===n.id,$status:i,"aria-label":`${n.id}${r?` ${n.codename}`:``}, ${F[i]}`,"aria-pressed":y?.def.id===n.id,onClick:()=>m(n.id),title:r?a(n):`${n.id} · ${n.target} · ${e(n)}`,type:`button`,children:[(0,S.jsx)(O,{$status:i,children:n.id}),(0,S.jsx)(k,{$status:i,children:T(t)})]},n.id)})}),y&&(0,S.jsxs)(A,{"aria-label":`challenge ${y.def.id}`,children:[(0,S.jsxs)(`span`,{children:[y.unlocked?(0,S.jsx)(`strong`,{children:a(y.def)}):(0,S.jsxs)(`strong`,{children:[y.def.id,` · `,y.def.target]}),y.unlocked?(0,S.jsx)(j,{children:y.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,e(y.def)]})]}),y.unlocked&&y.status===`active`&&s&&(0,S.jsx)(g,{challenge:y.def,hasPausedPurge:!!n.challenges?.pausedFactory,onExit:s}),y.unlocked&&y.status!==`active`&&(0,S.jsx)(l,{"aria-label":`${y.status===`completed`?`Repeat`:`Start`} challenge ${a(y.def)}${c?` (disabled: another challenge is active)`:``}`,disabled:!!c,onClick:()=>i(y.def.id),title:c?`Finish or exit ${c.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:y.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};