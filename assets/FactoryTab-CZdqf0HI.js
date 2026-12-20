import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Jr as t,L as n,Ln as r,R as i,T as a,Vi as o,Wr as s,Zi as c,aa as l,ai as u,en as d,in as f,nn as p,pi as m,ra as h,rn as g,ta as _,tn as v,ui as y,xi as b,xr as x}from"./index-DaqgQGLU.js";var S=e(l(),1),C=y(),w=_.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,T=_.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,E={completed:h`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:h`
    border-color: ${e=>e.theme.color.warn};
  `,active:h`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:h``},D=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,O=_.button`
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
  ${e=>E[e.$status]}
  ${e=>e.$selected&&h`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,k=_.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,A=_.span`
  color: ${e=>D(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,j=_.section`
  background: color-mix(in srgb, ${e=>e.theme.color.accent} 7%, ${e=>e.theme.color.surface});
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: grid;
  gap: 0.55rem;
  margin-top: ${e=>e.theme.space.lg};
  padding: clamp(0.65rem, 3vw, 1rem);
  min-width: 0;
  overflow-wrap: anywhere;
  & > :is(button, div:last-child button) { min-height: 44px; }
`,M=_.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
  h2 { font-size: 1.18em; line-height: 1.18; margin: 0; }
`,N=_.span`
  display: grid;
  place-items: center;
  inline-size: 2.4em;
  block-size: 2.4em;
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.accent};
`,P=_.span`
  display: block;
  color: ${e=>e.$status===`locked`?e.theme.color.textMuted:D(e.theme,e.$status)};
  font-size: 0.74em;
  font-weight: 650;
`,F=_.p`
  margin: 0;
  color: ${e=>e.theme.color.text};
  font-size: 0.9em;
  line-height: 1.4;
`,I=_.div`
  display: grid;
  row-gap: 0.28rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  padding-top: 0.45rem;
`,L=_.div`
  color: ${e=>e.theme.color.textMuted};
  display: grid;
  grid-template-columns: 1.25em minmax(0, 1fr);
  align-items: start;
  gap: 0.35rem;
  font-size: 0.85em;
`,R=Object.fromEntries(c.map(e=>[e.name,e.symbol])),z={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},B=e=>{if(e.automation?.kind===`global`)return z[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${R[n]??n}`},V={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},H=(e,n)=>s(e)?.id===n.id?`active`:t(e,n.id)?`completed`:`available`,U=({def:e,state:r,onCancel:i,onConfirm:a})=>{if(!e)return null;let o=t(r,e.id),s=m.enabled&&o&&Number.isFinite(r.challenges.bestSeconds?.[e.id])&&!r.achievements?.earned?.brokenPencil;return(0,C.jsxs)(n,{confirmLabel:o?`Start repeat`:`Start challenge`,onCancel:i,onConfirm:a,open:!0,title:`Start ${g(e)}?`,children:[(0,C.jsx)(`p`,{children:e.rule}),(0,C.jsxs)(`p`,{children:[`Goal: `,d(e.goal),`, then Purge.`]}),(0,C.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,o?` Repeats award no PP.`:``]}),s&&(0,C.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},W=({state:e,onStart:t,onExit:n})=>{let c=s(e),l=b.filter(e=>o.has(e.id)).map(t=>{let n=x(e,t.id);return{def:t,unlocked:n,status:n?H(e,t):`locked`}}),[m,h]=(0,S.useState)(null),_=l.find(e=>e.status===`active`)??l.find(e=>e.status===`available`),y=l.find(e=>e.def.id===m)??_,E=l.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),D=({def:t,unlocked:n,status:i})=>{if(!n)return`🔒 P${r(t)}`;if(i===`active`)return`active`;let a=e.challenges?.bestSeconds?.[t.id];return i===`completed`?a===void 0?`✓`:`✓${v(a).replace(` `,``)}`:B(t)};return(0,C.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,C.jsxs)(i,{children:[(0,C.jsxs)(w,{"aria-label":`challenge counts`,children:[(0,C.jsxs)(A,{$status:`completed`,children:[`● done `,E.completed??0]}),(0,C.jsxs)(A,{$status:`available`,children:[`● ready `,(E.available??0)+(E.active??0)]}),(0,C.jsxs)(A,{$status:`locked`,children:[`● locked `,E.locked??0]})]}),(0,C.jsx)(T,{role:`group`,"aria-label":`factory challenge tiles`,children:l.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,C.jsxs)(O,{$selected:y?.def.id===t.id,$status:r,"aria-label":`${t.id} ${t.codename}, ${V[r]}`,"aria-pressed":y?.def.id===t.id,onClick:()=>h(t.id),title:n?g(t):`${g(t)} · ${f(t)}`,type:`button`,children:[(0,C.jsx)(k,{$status:r,children:t.id}),(0,C.jsx)(A,{$status:r,children:D(e)})]},t.id)})}),y&&(0,C.jsxs)(j,{"aria-label":`challenge ${y.def.id}`,children:[(0,C.jsxs)(M,{children:[(0,C.jsx)(N,{"aria-hidden":`true`,children:y.unlocked?`🏁`:`🔒`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(P,{$status:y.status,children:y.unlocked?{active:`In progress`,available:`Ready to play`,completed:`Cleared`}[y.status]:f(y.def)}),(0,C.jsx)(`h2`,{children:g(y.def)})]})]}),y.unlocked&&(0,C.jsx)(F,{children:y.def.rule}),(0,C.jsxs)(I,{children:[(0,C.jsxs)(L,{role:`group`,"aria-label":`Reward`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`🎁`}),(0,C.jsxs)(`span`,{children:[p(y.def),` speed upgrades`]})]}),y.unlocked&&(0,C.jsxs)(L,{role:`group`,"aria-label":`Goal`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,C.jsxs)(`span`,{children:[d(y.def.goal),`, then Purge`]})]})]}),y.unlocked&&y.status===`active`&&n&&(0,C.jsx)(a,{challenge:y.def,hasPausedPurge:!!e.challenges?.pausedFactory,onExit:n}),y.unlocked&&y.status!==`active`&&(0,C.jsx)(u,{"aria-label":`${y.status===`completed`?`Repeat`:`Start`} challenge ${g(y.def)}${c?` (disabled: another challenge is active)`:``}`,disabled:!!c,onClick:()=>t(y.def.id),title:c?`Finish or exit ${c.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:y.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{W as n,U as t};