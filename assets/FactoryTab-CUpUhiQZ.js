import{$r as e,Ft as t,Kn as n,Ot as r,Qr as i,Yr as a,a as o,ai as s,dr as c,er as l,i as u,n as d,o as f,oi as p,r as m,rr as h,un as g,v as _,y as v,yr as y,zr as b}from"./index-7h3RIz91.js";var x=p(s(),1),S=t(),C=e.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=e.div`
  display: grid;
  gap: 6px;
  grid-template-columns: repeat(5, minmax(0, 1fr));
`,T={completed:i`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:i`
    border-color: ${e=>e.theme.color.warn};
  `,active:i`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:i``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=e.button`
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
  ${e=>e.$selected&&i`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,O=e.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,k=e.span`
  color: ${e=>E(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,A=e.div`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  margin-top: ${e=>e.theme.space.sm};
  padding-top: ${e=>e.theme.space.sm};
  row-gap: 2px;
`,j=e.span`
  color: ${e=>e.theme.color.textMuted};
  display: block;
  font-size: 0.85rem;
`,M=Object.fromEntries(a.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,t)=>l(e)?.id===t.id?`active`:h(e,t.id)?`completed`:`available`,L=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let i=h(t,e.id),a=c.enabled&&i&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,S.jsxs)(_,{confirmLabel:i?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${u(e)}?`,children:[(0,S.jsx)(`p`,{children:e.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,d(e.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Factory cycle is lost and awards no PP.`,i?` Repeats award no PP.`:``]}),a&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:e,onStart:t,onExit:i})=>{let a=l(e),s=y.filter(e=>b.has(e.id)).map(t=>{let r=n(e,t.id);return{def:t,unlocked:r,status:r?I(e,t):`locked`}}),[c,d]=(0,x.useState)(null),p=s.find(e=>e.status===`active`)??s.find(e=>e.status===`available`),h=s.find(e=>e.def.id===c)??p,_=s.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:t,unlocked:n,status:r})=>{if(!n)return`🔒 P${g(t)}`;if(r===`active`)return`active`;let i=e.challenges?.bestSeconds?.[t.id];return r===`completed`?i===void 0?`✓`:`✓${m(i).replace(` `,``)}`:P(t)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(v,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,_.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(_.available??0)+(_.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,_.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:s.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,S.jsxs)(D,{$selected:h?.def.id===t.id,$status:r,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[r]}`,"aria-pressed":h?.def.id===t.id,onClick:()=>d(t.id),title:n?u(t):`${t.id} · ${t.target} · ${o(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:r,children:t.id}),(0,S.jsx)(k,{$status:r,children:T(e)})]},t.id)})}),h&&(0,S.jsxs)(A,{"aria-label":`challenge ${h.def.id}`,children:[(0,S.jsxs)(`span`,{children:[h.unlocked?(0,S.jsx)(`strong`,{children:u(h.def)}):(0,S.jsxs)(`strong`,{children:[h.def.id,` · `,h.def.target]}),h.unlocked?(0,S.jsx)(j,{children:h.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,o(h.def)]})]}),h.unlocked&&h.status===`active`&&i&&(0,S.jsx)(f,{challenge:h.def,onExit:i}),h.unlocked&&h.status!==`active`&&(0,S.jsx)(r,{"aria-label":`${h.status===`completed`?`Repeat`:`Start`} challenge ${u(h.def)}${a?` (disabled: another challenge is active)`:``}`,disabled:!!a,onClick:()=>t(h.def.id),title:a?`Finish or exit ${a.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:h.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};