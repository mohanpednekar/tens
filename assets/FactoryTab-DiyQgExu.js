import{$n as e,Er as t,Ft as n,It as r,Lr as i,Mt as a,Nt as o,Pt as s,Si as c,_i as l,cr as u,dr as d,gi as f,h as p,kr as m,m as h,n as g,pi as _,pn as v,ri as y,xi as b,xr as x}from"./index-DtsNsKOv.js";var S=c(b(),1),C=t(),w=l.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,T=l.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,E={completed:f`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:f`
    border-color: ${e=>e.theme.color.warn};
  `,active:f`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:f``},D=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,O=l.button`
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
  ${e=>e.$selected&&f`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,k=l.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,A=l.span`
  color: ${e=>D(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,j=l.section`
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
`,M=l.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
  h2 { font-size: 1.18em; line-height: 1.18; margin: 0; }
`,N=l.span`
  display: grid;
  place-items: center;
  inline-size: 2.4em;
  block-size: 2.4em;
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.accent};
`,P=l.span`
  display: block;
  color: ${e=>e.$status===`locked`?e.theme.color.textMuted:D(e.theme,e.$status)};
  font-size: 0.74em;
  font-weight: 650;
`,F=l.p`
  margin: 0;
  color: ${e=>e.theme.color.text};
  font-size: 0.9em;
  line-height: 1.4;
`,I=l.div`
  display: grid;
  row-gap: 0.28rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  padding-top: 0.45rem;
`,L=l.div`
  color: ${e=>e.theme.color.textMuted};
  display: grid;
  grid-template-columns: 1.25em minmax(0, 1fr);
  align-items: start;
  gap: 0.35rem;
  font-size: 0.85em;
`,R=Object.fromEntries(_.map(e=>[e.name,e.symbol])),z={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},B=e=>{if(e.automation?.kind===`global`)return z[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${R[n]??n}`},V={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},H=(e,t)=>u(e)?.id===t.id?`active`:d(e,t.id)?`completed`:`available`,U=({def:e,state:t,onCancel:r,onConfirm:i})=>{if(!e)return null;let o=d(t,e.id),s=m.enabled&&o&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,C.jsxs)(h,{confirmLabel:o?`Start repeat`:`Start challenge`,onCancel:r,onConfirm:i,open:!0,title:`Start ${n(e)}?`,children:[(0,C.jsx)(`p`,{children:e.rule}),(0,C.jsxs)(`p`,{children:[`Goal: `,a(e.goal),`, then Purge.`]}),(0,C.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,o?` Repeats award no PP.`:``]}),s&&(0,C.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},W=({state:t,onStart:c,onExit:l})=>{let d=u(t),f=i.filter(e=>y.has(e.id)).map(n=>{let r=e(t,n.id);return{def:n,unlocked:r,status:r?H(t,n):`locked`}}),[m,h]=(0,S.useState)(null),_=f.find(e=>e.status===`active`)??f.find(e=>e.status===`available`),b=f.find(e=>e.def.id===m)??_,E=f.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),D=({def:e,unlocked:n,status:r})=>{if(!n)return`🔒 P${v(e)}`;if(r===`active`)return`active`;let i=t.challenges?.bestSeconds?.[e.id];return r===`completed`?i===void 0?`✓`:`✓${o(i).replace(` `,``)}`:B(e)};return(0,C.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,C.jsxs)(p,{children:[(0,C.jsxs)(w,{"aria-label":`challenge counts`,children:[(0,C.jsxs)(A,{$status:`completed`,children:[`● done `,E.completed??0]}),(0,C.jsxs)(A,{$status:`available`,children:[`● ready `,(E.available??0)+(E.active??0)]}),(0,C.jsxs)(A,{$status:`locked`,children:[`● locked `,E.locked??0]})]}),(0,C.jsx)(T,{role:`group`,"aria-label":`factory challenge tiles`,children:f.map(e=>{let{def:t,unlocked:i,status:a}=e;return(0,C.jsxs)(O,{$selected:b?.def.id===t.id,$status:a,"aria-label":`${t.id} ${t.codename}, ${V[a]}`,"aria-pressed":b?.def.id===t.id,onClick:()=>h(t.id),title:i?n(t):`${n(t)} · ${r(t)}`,type:`button`,children:[(0,C.jsx)(k,{$status:a,children:t.id}),(0,C.jsx)(A,{$status:a,children:D(e)})]},t.id)})}),b&&(0,C.jsxs)(j,{"aria-label":`challenge ${b.def.id}`,children:[(0,C.jsxs)(M,{children:[(0,C.jsx)(N,{"aria-hidden":`true`,children:b.unlocked?`🏁`:`🔒`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(P,{$status:b.status,children:b.unlocked?{active:`In progress`,available:`Ready to play`,completed:`Cleared`}[b.status]:r(b.def)}),(0,C.jsx)(`h2`,{children:n(b.def)})]})]}),b.unlocked&&(0,C.jsx)(F,{children:b.def.rule}),(0,C.jsxs)(I,{children:[(0,C.jsxs)(L,{role:`group`,"aria-label":`Reward`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`🎁`}),(0,C.jsxs)(`span`,{children:[s(b.def),` speed upgrades`]})]}),b.unlocked&&(0,C.jsxs)(L,{role:`group`,"aria-label":`Goal`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,C.jsxs)(`span`,{children:[a(b.def.goal),`, then Purge`]})]})]}),b.unlocked&&b.status===`active`&&l&&(0,C.jsx)(g,{challenge:b.def,hasPausedPurge:!!t.challenges?.pausedFactory,onExit:l}),b.unlocked&&b.status!==`active`&&(0,C.jsx)(x,{"aria-label":`${b.status===`completed`?`Repeat`:`Start`} challenge ${n(b.def)}${d?` (disabled: another challenge is active)`:``}`,disabled:!!d,onClick:()=>c(b.def.id),title:d?`Finish or exit ${d.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:b.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{W as n,U as t};