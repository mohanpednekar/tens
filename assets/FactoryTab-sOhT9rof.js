import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{Bi as t,Jr as n,L as r,Mr as i,R as a,T as o,Vn as s,Wr as c,Xi as l,bi as u,ea as d,en as f,fi as p,ia as m,ii as h,in as g,li as _,nn as v,rn as y,ta as b,tn as x}from"./index--OD1ZZgv.js";var S=e(m(),1),C=_(),w=b.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,T=b.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,E={completed:d`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:d`
    border-color: ${e=>e.theme.color.warn};
  `,active:d`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:d``},D=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,O=b.button`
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
  ${e=>e.$selected&&d`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,k=b.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,A=b.span`
  color: ${e=>D(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,j=b.section`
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
`,M=b.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
  h2 { font-size: 1.18em; line-height: 1.18; margin: 0; }
`,N=b.span`
  display: grid;
  place-items: center;
  inline-size: 2.4em;
  block-size: 2.4em;
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.accent};
`,P=b.span`
  display: block;
  color: ${e=>e.$status===`locked`?e.theme.color.textMuted:D(e.theme,e.$status)};
  font-size: 0.74em;
  font-weight: 650;
`,F=b.p`
  margin: 0;
  color: ${e=>e.theme.color.text};
  font-size: 0.9em;
  line-height: 1.4;
`,I=b.div`
  display: grid;
  row-gap: 0.28rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  padding-top: 0.45rem;
`,L=b.div`
  color: ${e=>e.theme.color.textMuted};
  display: grid;
  grid-template-columns: 1.25em minmax(0, 1fr);
  align-items: start;
  gap: 0.35rem;
  font-size: 0.85em;
`,R=Object.fromEntries(l.map(e=>[e.name,e.symbol])),z={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},B=e=>{if(e.automation?.kind===`global`)return z[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${R[n]??n}`},V={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},H=(e,t)=>c(e)?.id===t.id?`active`:n(e,t.id)?`completed`:`available`,U=({def:e,state:t,onCancel:i,onConfirm:a})=>{if(!e)return null;let o=n(t,e.id),s=p.enabled&&o&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,C.jsxs)(r,{confirmLabel:o?`Start repeat`:`Start challenge`,onCancel:i,onConfirm:a,open:!0,title:`Start ${y(e)}?`,children:[(0,C.jsx)(`p`,{children:e.rule}),(0,C.jsxs)(`p`,{children:[`Goal: `,f(e.goal),`, then Purge.`]}),(0,C.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,o?` Repeats award no PP.`:``]}),s&&(0,C.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},W=({state:e,onStart:n,onExit:r})=>{let l=c(e),d=u.filter(e=>t.has(e.id)).map(t=>{let n=i(e,t.id);return{def:t,unlocked:n,status:n?H(e,t):`locked`}}),[p,m]=(0,S.useState)(null),_=d.find(e=>e.status===`active`)??d.find(e=>e.status===`available`),b=d.find(e=>e.def.id===p)??_,E=d.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),D=({def:t,unlocked:n,status:r})=>{if(!n)return`🔒 P${s(t)}`;if(r===`active`)return`active`;let i=e.challenges?.bestSeconds?.[t.id];return r===`completed`?i===void 0?`✓`:`✓${x(i).replace(` `,``)}`:B(t)};return(0,C.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,C.jsxs)(a,{children:[(0,C.jsxs)(w,{"aria-label":`challenge counts`,children:[(0,C.jsxs)(A,{$status:`completed`,children:[`● done `,E.completed??0]}),(0,C.jsxs)(A,{$status:`available`,children:[`● ready `,(E.available??0)+(E.active??0)]}),(0,C.jsxs)(A,{$status:`locked`,children:[`● locked `,E.locked??0]})]}),(0,C.jsx)(T,{role:`group`,"aria-label":`factory challenge tiles`,children:d.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,C.jsxs)(O,{$selected:b?.def.id===t.id,$status:r,"aria-label":`${t.id} ${t.codename}, ${V[r]}`,"aria-pressed":b?.def.id===t.id,onClick:()=>m(t.id),title:n?y(t):`${y(t)} · ${g(t)}`,type:`button`,children:[(0,C.jsx)(k,{$status:r,children:t.id}),(0,C.jsx)(A,{$status:r,children:D(e)})]},t.id)})}),b&&(0,C.jsxs)(j,{"aria-label":`challenge ${b.def.id}`,children:[(0,C.jsxs)(M,{children:[(0,C.jsx)(N,{"aria-hidden":`true`,children:b.unlocked?`🏁`:`🔒`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(P,{$status:b.status,children:b.unlocked?{active:`In progress`,available:`Ready to play`,completed:`Cleared`}[b.status]:g(b.def)}),(0,C.jsx)(`h2`,{children:y(b.def)})]})]}),b.unlocked&&(0,C.jsx)(F,{children:b.def.rule}),(0,C.jsxs)(I,{children:[(0,C.jsxs)(L,{role:`group`,"aria-label":`Reward`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`🎁`}),(0,C.jsxs)(`span`,{children:[v(b.def),` speed upgrades`]})]}),b.unlocked&&(0,C.jsxs)(L,{role:`group`,"aria-label":`Goal`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,C.jsxs)(`span`,{children:[f(b.def.goal),`, then Purge`]})]})]}),b.unlocked&&b.status===`active`&&r&&(0,C.jsx)(o,{challenge:b.def,hasPausedPurge:!!e.challenges?.pausedFactory,onExit:r}),b.unlocked&&b.status!==`active`&&(0,C.jsx)(h,{"aria-label":`${b.status===`completed`?`Repeat`:`Start`} challenge ${y(b.def)}${l?` (disabled: another challenge is active)`:``}`,disabled:!!l,onClick:()=>n(b.def.id),title:l?`Finish or exit ${l.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:b.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{W as n,U as t};