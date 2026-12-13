import{Ft as e,Hr as t,Ot as n,Qr as r,Sr as i,Yn as a,a as o,ci as s,dn as c,i as l,li as u,mr as d,n as f,ni as p,o as m,or as h,r as g,rr as _,ti as v,v as y,y as b}from"./index-B2YjfRmW.js";var x=u(s(),1),S=e(),C=p.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=p.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,T={completed:v`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:v`
    border-color: ${e=>e.theme.color.warn};
  `,active:v`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:v``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=p.button`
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
  ${e=>e.$selected&&v`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,O=p.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,k=p.span`
  color: ${e=>E(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=p.div`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin-top: ${e=>e.theme.space.sm};
  padding-top: ${e=>e.theme.space.sm};
  row-gap: 2px;
`,j=p.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,M=Object.fromEntries(r.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,t)=>_(e)?.id===t.id?`active`:h(e,t.id)?`completed`:`available`,L=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let i=h(t,e.id),a=d.enabled&&i&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(y,{confirmLabel:i?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${l(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,f(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,i?` Repeats award no PP.`:``]}),a&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:e,onStart:r,onExit:s})=>{let u=_(e),d=i.filter(e=>t.has(e.id)).map(t=>{let n=a(e,t.id);return{def:t,unlocked:n,status:n?I(e,t):`locked`}}),[f,p]=(0,x.useState)(null),h=d.find(e=>e.status===`active`)??d.find(e=>e.status===`available`),v=d.find(e=>e.def.id===f)??h,y=d.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:t,unlocked:n,status:r})=>{if(!n)return`🔒 P${c(t)}`;if(r===`active`)return`active`;let i=e.challenges?.bestSeconds?.[t.id];return r===`completed`?i===void 0?`✓`:`✓${g(i).replace(` `,``)}`:P(t)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(b,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,y.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(y.available??0)+(y.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,y.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:d.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,S.jsxs)(D,{$selected:v?.def.id===t.id,$status:r,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[r]}`,"aria-pressed":v?.def.id===t.id,onClick:()=>p(t.id),title:n?l(t):`${t.id} · ${t.target} · ${o(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:r,children:t.id}),(0,S.jsx)(k,{$status:r,children:T(e)})]},t.id)})}),v&&(0,S.jsxs)(A,{"aria-label":`challenge ${v.def.id}`,children:[(0,S.jsxs)(`span`,{children:[v.unlocked?(0,S.jsx)(`strong`,{children:l(v.def)}):(0,S.jsxs)(`strong`,{children:[v.def.id,` · `,v.def.target]}),v.unlocked?(0,S.jsx)(j,{children:v.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,o(v.def)]})]}),v.unlocked&&v.status===`active`&&s&&(0,S.jsx)(m,{challenge:v.def,onExit:s}),v.unlocked&&v.status!==`active`&&(0,S.jsx)(n,{"aria-label":`${v.status===`completed`?`Repeat`:`Start`} challenge ${l(v.def)}${u?` (disabled: another challenge is active)`:``}`,disabled:!!u,onClick:()=>r(v.def.id),title:u?`Finish or exit ${u.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:v.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};