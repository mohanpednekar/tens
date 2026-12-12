import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{As as t,Dc as n,Jn as r,Q as i,Uc as a,Xc as o,Xs as s,Yc as c,ba as l,st as u,ws as d,zs as f}from"./PageHeader-ZezXIx08.js";import{a as p,i as m,n as h,o as g,r as _,v}from"./index-Df_w2Cmi.js";import{t as y}from"./StatCard-CJOA6qG5.js";import{t as b}from"./react-DlmbjZJV.js";var x=e(b(),1),S=u(),C=o.p`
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
`,T={completed:c`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:c`
    border-color: ${e=>e.theme.color.warn};
  `,active:c`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:c``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=o.button`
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
  ${e=>e.$selected&&c`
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
`,M=Object.fromEntries(a.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,n)=>d(e)?.id===n.id?`active`:t(e,n.id)?`completed`:`available`,L=({def:e,state:n,onCancel:r,onConfirm:i})=>{if(!e)return null;let a=t(n,e.id),o=f.enabled&&a&&Number.isFinite(n.challenges.bestSeconds?.[e.id])&&!n.achievements?.earned?.brokenPencil;return(0,S.jsxs)(v,{confirmLabel:a?`Start repeat`:`Start challenge`,onCancel:r,onConfirm:i,open:!0,title:`Start ${m(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,h(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,a?` Repeats award no PP.`:``]}),o&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:e,onStart:t,onExit:a})=>{let o=d(e),c=s.filter(e=>n.has(e.id)).map(t=>{let n=l(e,t.id);return{def:t,unlocked:n,status:n?I(e,t):`locked`}}),[u,f]=(0,x.useState)(null),h=c.find(e=>e.status===`active`)??c.find(e=>e.status===`available`),v=c.find(e=>e.def.id===u)??h,b=c.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:t,unlocked:n,status:i})=>{if(!n)return`🔒 P${r(t)}`;if(i===`active`)return`active`;let a=e.challenges?.bestSeconds?.[t.id];return i===`completed`?a===void 0?`✓`:`✓${_(a).replace(` `,``)}`:P(t)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(y,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,b.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(b.available??0)+(b.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,b.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:c.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,S.jsxs)(D,{$selected:v?.def.id===t.id,$status:r,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[r]}`,"aria-pressed":v?.def.id===t.id,onClick:()=>f(t.id),title:n?m(t):`${t.id} · ${t.target} · ${p(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:r,children:t.id}),(0,S.jsx)(k,{$status:r,children:T(e)})]},t.id)})}),v&&(0,S.jsxs)(A,{"aria-label":`challenge ${v.def.id}`,children:[(0,S.jsxs)(`span`,{children:[v.unlocked?(0,S.jsx)(`strong`,{children:m(v.def)}):(0,S.jsxs)(`strong`,{children:[v.def.id,` · `,v.def.target]}),v.unlocked?(0,S.jsx)(j,{children:v.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,p(v.def)]})]}),v.unlocked&&v.status===`active`&&a&&(0,S.jsx)(g,{challenge:v.def,onExit:a}),v.unlocked&&v.status!==`active`&&(0,S.jsx)(i,{"aria-label":`${v.status===`completed`?`Repeat`:`Start`} challenge ${m(v.def)}${o?` (disabled: another challenge is active)`:``}`,disabled:!!o,onClick:()=>t(v.def.id),title:o?`Finish or exit ${o.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:v.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};