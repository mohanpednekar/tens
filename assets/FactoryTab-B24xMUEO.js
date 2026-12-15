import{$r as e,Bt as t,Cr as n,Dr as r,Gr as i,Hr as a,It as o,Li as s,Lr as c,Lt as l,Mi as u,Ni as d,Ri as f,Rt as p,dr as m,g as h,h as g,ki as _,r as v,xn as y,yi as b,zt as x}from"./index-D2rNaWAk.js";var S=f(s(),1),C=a(),w=d.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,T=d.div`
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
  `,locked:u``},D=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,O=d.button`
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
`,k=d.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,A=d.span`
  color: ${e=>D(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,j=d.section`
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
`,M=d.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
  h2 { font-size: 1.18em; line-height: 1.18; margin: 0; }
`,N=d.span`
  display: grid;
  place-items: center;
  inline-size: 2.4em;
  block-size: 2.4em;
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.accent};
`,P=d.span`
  display: block;
  color: ${e=>e.$status===`locked`?e.theme.color.textMuted:D(e.theme,e.$status)};
  font-size: 0.74em;
  font-weight: 650;
`,F=d.p`
  margin: 0;
  color: ${e=>e.theme.color.text};
  font-size: 0.9em;
  line-height: 1.4;
`,I=d.div`
  display: grid;
  row-gap: 0.28rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  padding-top: 0.45rem;
`,L=d.div`
  color: ${e=>e.theme.color.textMuted};
  display: grid;
  grid-template-columns: 1.25em minmax(0, 1fr);
  align-items: start;
  gap: 0.35rem;
  font-size: 0.85em;
`,R=Object.fromEntries(_.map(e=>[e.name,e.symbol])),z={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},B=e=>{if(e.automation?.kind===`global`)return z[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${R[n]??n}`},V={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},H=(e,t)=>n(e)?.id===t.id?`active`:r(e,t.id)?`completed`:`available`,U=({def:e,state:t,onCancel:n,onConfirm:a})=>{if(!e)return null;let s=r(t,e.id),c=i.enabled&&s&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,C.jsxs)(g,{confirmLabel:s?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:a,open:!0,title:`Start ${x(e)}?`,children:[(0,C.jsx)(`p`,{children:e.rule}),(0,C.jsxs)(`p`,{children:[`Goal: `,o(e.goal),`, then Purge.`]}),(0,C.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,s?` Repeats award no PP.`:``]}),c&&(0,C.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},W=({state:r,onStart:i,onExit:a})=>{let s=n(r),u=e.filter(e=>b.has(e.id)).map(e=>{let t=m(r,e.id);return{def:e,unlocked:t,status:t?H(r,e):`locked`}}),[d,f]=(0,S.useState)(null),g=u.find(e=>e.status===`active`)??u.find(e=>e.status===`available`),_=u.find(e=>e.def.id===d)??g,E=u.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),D=({def:e,unlocked:t,status:n})=>{if(!t)return`🔒 P${y(e)}`;if(n===`active`)return`active`;let i=r.challenges?.bestSeconds?.[e.id];return n===`completed`?i===void 0?`✓`:`✓${l(i).replace(` `,``)}`:B(e)};return(0,C.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,C.jsxs)(h,{children:[(0,C.jsxs)(w,{"aria-label":`challenge counts`,children:[(0,C.jsxs)(A,{$status:`completed`,children:[`● done `,E.completed??0]}),(0,C.jsxs)(A,{$status:`available`,children:[`● ready `,(E.available??0)+(E.active??0)]}),(0,C.jsxs)(A,{$status:`locked`,children:[`● locked `,E.locked??0]})]}),(0,C.jsx)(T,{role:`group`,"aria-label":`factory challenge tiles`,children:u.map(e=>{let{def:n,unlocked:r,status:i}=e;return(0,C.jsxs)(O,{$selected:_?.def.id===n.id,$status:i,"aria-label":`${n.id} ${n.codename}, ${V[i]}`,"aria-pressed":_?.def.id===n.id,onClick:()=>f(n.id),title:r?x(n):`${x(n)} · ${t(n)}`,type:`button`,children:[(0,C.jsx)(k,{$status:i,children:n.id}),(0,C.jsx)(A,{$status:i,children:D(e)})]},n.id)})}),_&&(0,C.jsxs)(j,{"aria-label":`challenge ${_.def.id}`,children:[(0,C.jsxs)(M,{children:[(0,C.jsx)(N,{"aria-hidden":`true`,children:_.unlocked?`🏁`:`🔒`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(P,{$status:_.status,children:_.unlocked?{active:`In progress`,available:`Ready to play`,completed:`Cleared`}[_.status]:t(_.def)}),(0,C.jsx)(`h2`,{children:x(_.def)})]})]}),_.unlocked&&(0,C.jsx)(F,{children:_.def.rule}),(0,C.jsxs)(I,{children:[(0,C.jsxs)(L,{role:`group`,"aria-label":`Reward`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`🎁`}),(0,C.jsxs)(`span`,{children:[p(_.def),` speed upgrades`]})]}),_.unlocked&&(0,C.jsxs)(L,{role:`group`,"aria-label":`Goal`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,C.jsxs)(`span`,{children:[o(_.def.goal),`, then Purge`]})]})]}),_.unlocked&&_.status===`active`&&a&&(0,C.jsx)(v,{challenge:_.def,hasPausedPurge:!!r.challenges?.pausedFactory,onExit:a}),_.unlocked&&_.status!==`active`&&(0,C.jsx)(c,{"aria-label":`${_.status===`completed`?`Repeat`:`Start`} challenge ${x(_.def)}${s?` (disabled: another challenge is active)`:``}`,disabled:!!s,onClick:()=>i(_.def.id),title:s?`Finish or exit ${s.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:_.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{W as n,U as t};