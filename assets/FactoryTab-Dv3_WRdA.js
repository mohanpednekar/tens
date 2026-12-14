import{At as e,Cr as t,Er as n,Mt as r,Nt as i,Pr as a,Xn as o,ar as s,cr as c,ei as l,h as u,jt as d,m as f,mi as p,n as m,pi as h,ui as g,un as _,vi as v,vr as y,yi as b}from"./index-ZuFRzkA6.js";var x=b(v(),1),S=t(),C=p.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,w=p.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,T={completed:h`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:h`
    border-color: ${e=>e.theme.color.warn};
  `,active:h`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:h``},E=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,D=p.button`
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
  ${e=>e.$selected&&h`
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
`,M=Object.fromEntries(g.map(e=>[e.name,e.symbol])),N={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},P=e=>{if(e.automation?.kind===`global`)return N[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${M[n]??n}`},F={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},I=(e,t)=>s(e)?.id===t.id?`active`:c(e,t.id)?`completed`:`available`,L=({def:t,state:i,onCancel:a,onConfirm:o})=>{if(!t)return null;let s=c(i,t.id),l=n.enabled&&s&&Number.isFinite(i.challenges.bestSeconds?.[t.id])&&!i.achievements?.earned?.brokenPencil;return(0,S.jsxs)(f,{confirmLabel:s?`Start repeat`:`Start challenge`,onCancel:a,onConfirm:o,open:!0,title:`Start ${r(t)}?`,children:[(0,S.jsx)(`p`,{children:t.rule}),(0,S.jsxs)(`p`,{children:[`Goal: `,e(t.goal),`, then Purge.`]}),(0,S.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,s?` Repeats award no PP.`:``]}),l&&(0,S.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},R=({state:e,onStart:t,onExit:n})=>{let c=s(e),f=a.filter(e=>l.has(e.id)).map(t=>{let n=o(e,t.id);return{def:t,unlocked:n,status:n?I(e,t):`locked`}}),[p,h]=(0,x.useState)(null),g=f.find(e=>e.status===`active`)??f.find(e=>e.status===`available`),v=f.find(e=>e.def.id===p)??g,b=f.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),T=({def:t,unlocked:n,status:r})=>{if(!n)return`🔒 P${_(t)}`;if(r===`active`)return`active`;let i=e.challenges?.bestSeconds?.[t.id];return r===`completed`?i===void 0?`✓`:`✓${d(i).replace(` `,``)}`:P(t)};return(0,S.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,S.jsxs)(u,{children:[(0,S.jsxs)(C,{"aria-label":`challenge counts`,children:[(0,S.jsxs)(k,{$status:`completed`,children:[`● done `,b.completed??0]}),(0,S.jsxs)(k,{$status:`available`,children:[`● ready `,(b.available??0)+(b.active??0)]}),(0,S.jsxs)(k,{$status:`locked`,children:[`● locked `,b.locked??0]})]}),(0,S.jsx)(w,{role:`group`,"aria-label":`factory challenge tiles`,children:f.map(e=>{let{def:t,unlocked:n,status:a}=e;return(0,S.jsxs)(D,{$selected:v?.def.id===t.id,$status:a,"aria-label":`${t.id}${n?` ${t.codename}`:``}, ${F[a]}`,"aria-pressed":v?.def.id===t.id,onClick:()=>h(t.id),title:n?r(t):`${t.id} · ${t.target} · ${i(t)}`,type:`button`,children:[(0,S.jsx)(O,{$status:a,children:t.id}),(0,S.jsx)(k,{$status:a,children:T(e)})]},t.id)})}),v&&(0,S.jsxs)(A,{"aria-label":`challenge ${v.def.id}`,children:[(0,S.jsxs)(`span`,{children:[v.unlocked?(0,S.jsx)(`strong`,{children:r(v.def)}):(0,S.jsxs)(`strong`,{children:[v.def.id,` · `,v.def.target]}),v.unlocked?(0,S.jsx)(j,{children:v.def.rule}):(0,S.jsxs)(j,{children:[`🔒 `,i(v.def)]})]}),v.unlocked&&v.status===`active`&&n&&(0,S.jsx)(m,{challenge:v.def,hasPausedPurge:!!e.challenges?.pausedFactory,onExit:n}),v.unlocked&&v.status!==`active`&&(0,S.jsx)(y,{"aria-label":`${v.status===`completed`?`Repeat`:`Start`} challenge ${r(v.def)}${c?` (disabled: another challenge is active)`:``}`,disabled:!!c,onClick:()=>t(v.def.id),title:c?`Finish or exit ${c.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:v.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{R as n,L as t};