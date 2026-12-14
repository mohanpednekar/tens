import{Mt as e,Yr as t,_i as n,a as r,ai as i,di as a,gn as o,i as s,kr as c,n as l,nr as u,o as d,pr as f,r as p,ui as m,ur as h,v as g,vi as _,xr as v,y,zt as b}from"./index-CZHxv2O-.js";var x=_(n(),1),S=b(),C=a.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=a.div`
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
  `,locked:m``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=a.button`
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
`,O=a.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,k=a.span`
  color: ${e=>E(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=a.div`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin-top: ${e=>e.theme.space.sm};
  padding-top: ${e=>e.theme.space.sm};
  row-gap: 2px;
`,j=a.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,M=Object.fromEntries(i.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,t)=>h(e)?.id===t.id?`active`:f(e,t.id)?`completed`:`available`,L=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let i=f(t,e.id),a=v.enabled&&i&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(g,{confirmLabel:i?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${s(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,l(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,i?` Repeats award no PP.`:``]}),a&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:n,onStart:i,onExit:a})=>{let l=h(n),f=c.filter(e=>t.has(e.id)).map(e=>{let t=u(n,e.id);return{def:e,unlocked:t,status:t?I(n,e):`locked`}}),[m,g]=(0,x.useState)(null),_=f.find(e=>e.status===`active`)??f.find(e=>e.status===`available`),v=f.find(e=>e.def.id===m)??_,b=f.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:e,unlocked:t,status:r})=>{if(!t)return`🔒 P${o(e)}`;if(r===`active`)return`active`;let i=n.challenges?.bestSeconds?.[e.id];return r===`completed`?i===void 0?`✓`:`✓${p(i).replace(` `,``)}`:P(e)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(y,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,b.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(b.available??0)+(b.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,b.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:f.map(e=>{let{def:t,unlocked:n,status:i}=e;return(0,S.jsxs)(D,{$selected:v?.def.id===t.id,$status:i,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[i]}`,"aria-pressed":v?.def.id===t.id,onClick:()=>g(t.id),title:n?s(t):`${t.id} · ${t.target} · ${r(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:i,children:t.id}),(0,S.jsx)(k,{$status:i,children:T(e)})]},t.id)})}),v&&(0,S.jsxs)(A,{"aria-label":`challenge ${v.def.id}`,children:[(0,S.jsxs)(`span`,{children:[v.unlocked?(0,S.jsx)(`strong`,{children:s(v.def)}):(0,S.jsxs)(`strong`,{children:[v.def.id,` · `,v.def.target]}),v.unlocked?(0,S.jsx)(j,{children:v.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,r(v.def)]})]}),v.unlocked&&v.status===`active`&&a&&(0,S.jsx)(d,{challenge:v.def,onExit:a}),v.unlocked&&v.status!==`active`&&(0,S.jsx)(e,{"aria-label":`${v.status===`completed`?`Repeat`:`Start`} challenge ${s(v.def)}${l?` (disabled: another challenge is active)`:``}`,disabled:!!l,onClick:()=>i(v.def.id),title:l?`Finish or exit ${l.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:v.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};