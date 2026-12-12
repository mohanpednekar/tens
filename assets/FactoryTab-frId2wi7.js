import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{Bo as t,Mi as n,Us as r,ac as i,dc as a,en as o,fc as s,fs as c,g as l,qo as u,s as d,ts as f}from"./PageHeader-yQY6gMhl.js";import{a as p,b as m,i as h,n as g,o as _,r as v}from"./index-kRd-_ZFf.js";import{t as y}from"./StatCard-Ch4c3f7O.js";import{t as b}from"./react-DlmbjZJV.js";var x=e(b(),1),S=l(),C=s.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=s.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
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
  justify-content: center;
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
`,M=Object.fromEntries(i.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,n)=>t(e)?.id===n.id?`active`:u(e,n.id)?`completed`:`available`,L=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let i=u(t,e.id),a=f.enabled&&i&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(m,{confirmLabel:i?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${h(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,g(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,i?` Repeats award no PP.`:``]}),a&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:e,onStart:i,onExit:a})=>{let s=t(e),l=c.filter(e=>r.has(e.id)).map(t=>{let r=n(e,t.id);return{def:t,unlocked:r,status:r?I(e,t):`locked`}}),[u,f]=(0,x.useState)(null),m=l.find(e=>e.status===`active`)??l.find(e=>e.status===`available`),g=l.find(e=>e.def.id===u)??m,b=l.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:t,unlocked:n,status:r})=>{if(!n)return`🔒 P${o(t)}`;if(r===`active`)return`active`;let i=e.challenges?.bestSeconds?.[t.id];return r===`completed`?i===void 0?`✓`:`✓${v(i).replace(` `,``)}`:P(t)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(y,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,b.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(b.available??0)+(b.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,b.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:l.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,S.jsxs)(D,{$selected:g?.def.id===t.id,$status:r,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[r]}`,"aria-pressed":g?.def.id===t.id,onClick:()=>f(t.id),title:n?h(t):`${t.id} · ${t.target} · ${p(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:r,children:t.id}),(0,S.jsx)(k,{$status:r,children:T(e)})]},t.id)})}),g&&(0,S.jsxs)(A,{"aria-label":`challenge ${g.def.id}`,children:[(0,S.jsxs)(`span`,{children:[g.unlocked?(0,S.jsx)(`strong`,{children:h(g.def)}):(0,S.jsxs)(`strong`,{children:[g.def.id,` · `,g.def.target]}),g.unlocked?(0,S.jsx)(j,{children:g.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,p(g.def)]})]}),g.unlocked&&g.status===`active`&&a&&(0,S.jsx)(_,{challenge:g.def,onExit:a}),g.unlocked&&g.status!==`active`&&(0,S.jsx)(d,{"aria-label":`${g.status===`completed`?`Repeat`:`Start`} challenge ${h(g.def)}${s?` (disabled: another challenge is active)`:``}`,disabled:!!s,onClick:()=>i(g.def.id),title:s?`Finish or exit ${s.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:g.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};