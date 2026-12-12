import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{Gc as t,Gs as n,Kn as r,Os as i,Ps as a,Q as o,Rc as s,Sc as c,Ss as l,Wc as u,st as d,va as f}from"./PageHeader-CgVLdqbS.js";import{a as p,i as m,n as h,o as g,r as _,v}from"./index-We8JF_dv.js";import{t as y}from"./StatCard-C3FBESF7.js";import{t as b}from"./react-DlmbjZJV.js";var x=e(b(),1),S=d(),C=t.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=t.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,T={completed:u`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:u`
    border-color: ${e=>e.theme.color.warn};
  `,active:u`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:u``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=t.button`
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
  ${e=>e.$selected&&u`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,O=t.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,k=t.span`
  color: ${e=>E(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=t.div`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin-top: ${e=>e.theme.space.sm};
  padding-top: ${e=>e.theme.space.sm};
  row-gap: 2px;
`,j=t.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,M=Object.fromEntries(s.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,t)=>l(e)?.id===t.id?`active`:i(e,t.id)?`completed`:`available`,L=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let o=i(t,e.id),s=a.enabled&&o&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(v,{confirmLabel:o?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${m(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,h(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,o?` Repeats award no PP.`:``]}),s&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:e,onStart:t,onExit:i})=>{let a=l(e),s=n.filter(e=>c.has(e.id)).map(t=>{let n=f(e,t.id);return{def:t,unlocked:n,status:n?I(e,t):`locked`}}),[u,d]=(0,x.useState)(null),h=s.find(e=>e.status===`active`)??s.find(e=>e.status===`available`),v=s.find(e=>e.def.id===u)??h,b=s.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:t,unlocked:n,status:i})=>{if(!n)return`🔒 P${r(t)}`;if(i===`active`)return`active`;let a=e.challenges?.bestSeconds?.[t.id];return i===`completed`?a===void 0?`✓`:`✓${_(a).replace(` `,``)}`:P(t)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(y,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,b.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(b.available??0)+(b.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,b.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:s.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,S.jsxs)(D,{$selected:v?.def.id===t.id,$status:r,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[r]}`,"aria-pressed":v?.def.id===t.id,onClick:()=>d(t.id),title:n?m(t):`${t.id} · ${t.target} · ${p(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:r,children:t.id}),(0,S.jsx)(k,{$status:r,children:T(e)})]},t.id)})}),v&&(0,S.jsxs)(A,{"aria-label":`challenge ${v.def.id}`,children:[(0,S.jsxs)(`span`,{children:[v.unlocked?(0,S.jsx)(`strong`,{children:m(v.def)}):(0,S.jsxs)(`strong`,{children:[v.def.id,` · `,v.def.target]}),v.unlocked?(0,S.jsx)(j,{children:v.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,p(v.def)]})]}),v.unlocked&&v.status===`active`&&i&&(0,S.jsx)(g,{challenge:v.def,onExit:i}),v.unlocked&&v.status!==`active`&&(0,S.jsx)(o,{"aria-label":`${v.status===`completed`?`Repeat`:`Start`} challenge ${m(v.def)}${a?` (disabled: another challenge is active)`:``}`,disabled:!!a,onClick:()=>t(v.def.id),title:a?`Finish or exit ${a.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:v.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};