import{Gr as e,Hn as t,I as n,L as r,Nr as i,Vi as a,Yr as o,Zi as s,aa as c,ai as l,an as u,in as d,na as f,nn as p,oa as m,on as h,pi as g,rn as _,ta as v,ui as y,w as b,xi as x}from"./index-DFog-QgK.js";var S=m(c(),1),C=y(),w=f.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,T=f.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,E={completed:v`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:v`
    border-color: ${e=>e.theme.color.warn};
  `,active:v`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:v``},D=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,O=f.button`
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
  ${e=>e.$selected&&v`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,k=f.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,A=f.span`
  color: ${e=>D(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,j=f.section`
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
`,M=f.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
  h2 { font-size: 1.18em; line-height: 1.18; margin: 0; }
`,N=f.span`
  display: grid;
  place-items: center;
  inline-size: 2.4em;
  block-size: 2.4em;
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.accent};
`,P=f.span`
  display: block;
  color: ${e=>e.$status===`locked`?e.theme.color.textMuted:D(e.theme,e.$status)};
  font-size: 0.74em;
  font-weight: 650;
`,F=f.p`
  margin: 0;
  color: ${e=>e.theme.color.text};
  font-size: 0.9em;
  line-height: 1.4;
`,I=f.div`
  display: grid;
  row-gap: 0.28rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  padding-top: 0.45rem;
`,L=f.div`
  color: ${e=>e.theme.color.textMuted};
  display: grid;
  grid-template-columns: 1.25em minmax(0, 1fr);
  align-items: start;
  gap: 0.35rem;
  font-size: 0.85em;
`,R=Object.fromEntries(s.map(e=>[e.name,e.symbol])),z={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},B=e=>{if(e.automation?.kind===`global`)return z[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${R[n]??n}`},V={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},H=(t,n)=>e(t)?.id===n.id?`active`:o(t,n.id)?`completed`:`available`,U=({def:e,state:t,onCancel:r,onConfirm:i})=>{if(!e)return null;let a=o(t,e.id),s=g.enabled&&a&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,C.jsxs)(n,{confirmLabel:a?`Start repeat`:`Start challenge`,onCancel:r,onConfirm:i,open:!0,title:`Start ${u(e)}?`,children:[(0,C.jsx)(`p`,{children:e.rule}),(0,C.jsxs)(`p`,{children:[`Goal: `,p(e.goal),`, then Purge.`]}),(0,C.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,a?` Repeats award no PP.`:``]}),s&&(0,C.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},W=({state:n,onStart:o,onExit:s})=>{let c=e(n),f=x.filter(e=>a.has(e.id)).map(e=>{let t=i(n,e.id);return{def:e,unlocked:t,status:t?H(n,e):`locked`}}),[m,g]=(0,S.useState)(null),v=f.find(e=>e.status===`active`)??f.find(e=>e.status===`available`),y=f.find(e=>e.def.id===m)??v,E=f.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),D=({def:e,unlocked:r,status:i})=>{if(!r)return`🔒 P${t(e)}`;if(i===`active`)return`active`;let a=n.challenges?.bestSeconds?.[e.id];return i===`completed`?a===void 0?`✓`:`✓${_(a).replace(` `,``)}`:B(e)};return(0,C.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,C.jsxs)(r,{children:[(0,C.jsxs)(w,{"aria-label":`challenge counts`,children:[(0,C.jsxs)(A,{$status:`completed`,children:[`● done `,E.completed??0]}),(0,C.jsxs)(A,{$status:`available`,children:[`● ready `,(E.available??0)+(E.active??0)]}),(0,C.jsxs)(A,{$status:`locked`,children:[`● locked `,E.locked??0]})]}),(0,C.jsx)(T,{role:`group`,"aria-label":`factory challenge tiles`,children:f.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,C.jsxs)(O,{$selected:y?.def.id===t.id,$status:r,"aria-label":`${t.id} ${t.codename}, ${V[r]}`,"aria-pressed":y?.def.id===t.id,onClick:()=>g(t.id),title:n?u(t):`${u(t)} · ${h(t)}`,type:`button`,children:[(0,C.jsx)(k,{$status:r,children:t.id}),(0,C.jsx)(A,{$status:r,children:D(e)})]},t.id)})}),y&&(0,C.jsxs)(j,{"aria-label":`challenge ${y.def.id}`,children:[(0,C.jsxs)(M,{children:[(0,C.jsx)(N,{"aria-hidden":`true`,children:y.unlocked?`🏁`:`🔒`}),(0,C.jsxs)(`div`,{children:[(0,C.jsx)(P,{$status:y.status,children:y.unlocked?{active:`In progress`,available:`Ready to play`,completed:`Cleared`}[y.status]:h(y.def)}),(0,C.jsx)(`h2`,{children:u(y.def)})]})]}),y.unlocked&&(0,C.jsx)(F,{children:y.def.rule}),(0,C.jsxs)(I,{children:[(0,C.jsxs)(L,{role:`group`,"aria-label":`Reward`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`🎁`}),(0,C.jsxs)(`span`,{children:[d(y.def),` speed upgrades`]})]}),y.unlocked&&(0,C.jsxs)(L,{role:`group`,"aria-label":`Goal`,children:[(0,C.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,C.jsxs)(`span`,{children:[p(y.def.goal),`, then Purge`]})]})]}),y.unlocked&&y.status===`active`&&s&&(0,C.jsx)(b,{challenge:y.def,hasPausedPurge:!!n.challenges?.pausedFactory,onExit:s}),y.unlocked&&y.status!==`active`&&(0,C.jsx)(l,{"aria-label":`${y.status===`completed`?`Repeat`:`Start`} challenge ${u(y.def)}${c?` (disabled: another challenge is active)`:``}`,disabled:!!c,onClick:()=>o(y.def.id),title:c?`Finish or exit ${c.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:y.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{W as n,U as t};