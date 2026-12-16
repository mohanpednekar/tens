import{$r as e,C as t,F as n,Gi as r,I as i,Kn as a,Lr as o,Ti as s,Yr as c,_i as l,aa as u,cn as d,la as f,li as p,ln as m,mi as h,oa as g,on as _,sn as v,ta as y,ua as b,un as x}from"./index-yDIT9J-q.js";var S=b(f(),1),C=h(),w=g.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,T=g.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,E={completed:u`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:u`
    border-color: ${e=>e.theme.color.warn};
  `,active:u`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:u``},D=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,O=g.button`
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
  ${e=>e.$selected&&u`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,k=g.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,A=g.span`
  color: ${e=>D(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,j=g.section`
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
`,M=g.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
  h2 { font-size: 1.18em; line-height: 1.18; margin: 0; }
`,N=g.span`
  display: grid;
  place-items: center;
  inline-size: 2.4em;
  block-size: 2.4em;
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.accent};
`,P=g.span`
  display: block;
  color: ${e=>e.$status===`locked`?e.theme.color.textMuted:D(e.theme,e.$status)};
  font-size: 0.74em;
  font-weight: 650;
`,F=g.p`
  margin: 0;
  color: ${e=>e.theme.color.text};
  font-size: 0.9em;
  line-height: 1.4;
`,I=g.div`
  display: grid;
  row-gap: 0.28rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  padding-top: 0.45rem;
`,L=g.div`
  color: ${e=>e.theme.color.textMuted};
  display: grid;
  grid-template-columns: 1.25em minmax(0, 1fr);
  align-items: start;
  gap: 0.35rem;
  font-size: 0.85em;
`,R=Object.fromEntries(y.map(e=>[e.name,e.symbol])),z={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},B=e=>{if(e.automation?.kind===`global`)return z[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${R[n]??n}`},V={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},H=(t,n)=>c(t)?.id===n.id?`active`:e(t,n.id)?`completed`:`available`,U=({def:t,state:r,onCancel:i,onConfirm:a})=>{if(!t)return null;let o=e(r,t.id),s=l.enabled&&o&&Number.isFinite(r.challenges.bestSeconds?.[t.id])&&!r.achievements?.earned?.brokenPencil;return(0,C.jsxs)(n,{confirmLabel:o?`Start repeat`:`Start challenge`,onCancel:i,onConfirm:a,open:!0,title:`Start ${m(t)}?`,children:[(0,C.jsx)(`p`,{children:t.rule}),(0,C.jsxs)(`p`,{children:[`Goal: `,_(t.goal),`, then Purge.`]}),(0,C.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,o?` Repeats award no PP.`:``]}),s&&(0,C.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},W=({state:e,onStart:n,onExit:l})=>{let u=c(e),f=s.filter(e=>r.has(e.id)).map(t=>{let n=o(e,t.id);return{def:t,unlocked:n,status:n?H(e,t):`locked`}}),[h,g]=(0,S.useState)(null),y=f.find(e=>e.status===`active`)??f.find(e=>e.status===`available`),b=f.find(e=>e.def.id===h)??y,E=f.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),D=({def:t,unlocked:n,status:r})=>{if(!n)return`🔒 P${a(t)}`;if(r===`active`)return`active`;let i=e.challenges?.bestSeconds?.[t.id];return r===`completed`?i===void 0?`✓`:`✓${v(i).replace(` `,``)}`:B(t)};return(0,C.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,C.jsxs)(i,{children:[(0,C.jsxs)(w,{"aria-label":`challenge counts`,children:[(0,C.jsxs)(A,{$status:`completed`,children:[`● done `,E.completed??0]}),(0,C.jsxs)(A,{$status:`available`,children:[`● ready `,(E.available??0)+(E.active??0)]}),(0,C.jsxs)(A,{$status:`locked`,children:[`● locked `,E.locked??0]})]}),(0,C.jsx)(T,{role:`group`,"aria-label":`factory challenge tiles`,children:f.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,C.jsxs)(O,{$selected:b?.def.id===t.id,$status:r,"aria-label":`${t.id} ${t.codename}, ${V[r]}`,"aria-pressed":b?.def.id===t.id,onClick:()=>g(t.id),title:n?m(t):`${m(t)} · ${x(t)}`,type:`button`,children:[(0,C.jsx)(k,{$status:r,children:t.id}),(0,C.jsx)(A,{$status:r,children:D(e)})]},t.id)})}),b&&(0,C.jsxs)(j,{"aria-label":`challenge ${b.def.id}`,children:[(0,C.jsxs)(M,{children:[(0,C.jsx)(N,{"aria-hidden":`true`,children:b.unlocked?`🏁`:`🔒`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(P,{$status:b.status,children:b.unlocked?{active:`In progress`,available:`Ready to play`,completed:`Cleared`}[b.status]:x(b.def)}),(0,C.jsx)(`h2`,{children:m(b.def)})]})]}),b.unlocked&&(0,C.jsx)(F,{children:b.def.rule}),(0,C.jsxs)(I,{children:[(0,C.jsxs)(L,{role:`group`,"aria-label":`Reward`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`🎁`}),(0,C.jsxs)(`span`,{children:[d(b.def),` speed upgrades`]})]}),b.unlocked&&(0,C.jsxs)(L,{role:`group`,"aria-label":`Goal`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,C.jsxs)(`span`,{children:[_(b.def.goal),`, then Purge`]})]})]}),b.unlocked&&b.status===`active`&&l&&(0,C.jsx)(t,{challenge:b.def,hasPausedPurge:!!e.challenges?.pausedFactory,onExit:l}),b.unlocked&&b.status!==`active`&&(0,C.jsx)(p,{"aria-label":`${b.status===`completed`?`Repeat`:`Start`} challenge ${m(b.def)}${u?` (disabled: another challenge is active)`:``}`,disabled:!!u,onClick:()=>n(b.def.id),title:u?`Finish or exit ${u.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:b.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{W as n,U as t};