import{r as e}from"./rolldown-runtime-BLXQ4ufn.js";import{$i as t,$r as n,A as r,Dr as i,H as a,Hn as o,Ni as s,Si as c,Ti as l,U as u,_a as d,_i as f,an as p,cn as m,ha as h,in as g,la as _,ln as v,on as y,pa as b,ri as x,sn as S}from"./index-IxVL_Eg1.js";var C=e(d(),1),w=c(),T=b.p`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: ${e=>e.theme.type.scale.xs.size};
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  margin: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
`,E=b.details`
  margin-block: 0 .48rem;
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surfaceRaised};
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};

  summary {
    display: flex;
    align-items: center;
    gap: .48rem;
    min-height: 44px;
    padding-inline: .62rem;
    cursor: pointer;
    list-style: none;
    font-weight: 700;
    border-radius: inherit;
    &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }
    &::-webkit-details-marker { display: none; }
  }
  .guide-symbol { color: ${e=>e.theme.color.accent}; flex: none; }
  .guide-arrow { margin-inline-start: auto; color: ${e=>e.theme.color.textMuted}; }
  &[open] .guide-arrow { transform: rotate(180deg); }
  dl {
    margin: 0 .62rem;
    padding-block: .48rem .62rem;
    border-top: 1px solid ${e=>e.theme.color.border};
    display: grid;
    gap: .42rem;
  }
  dt { font-weight: 700; }
  dd { margin: .1rem 0 0; color: ${e=>e.theme.color.textMuted}; line-height: 1.4; }
`,D=()=>(0,w.jsxs)(E,{children:[(0,w.jsxs)(`summary`,{children:[(0,w.jsx)(`span`,{className:`guide-symbol`,"aria-hidden":`true`,children:`ⓘ`}),`How challenges work`,(0,w.jsx)(`span`,{className:`guide-arrow`,"aria-hidden":`true`,children:`⌄`})]}),(0,w.jsxs)(`dl`,{children:[(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`dt`,{children:`Different rules`}),(0,w.jsx)(`dd`,{children:`Play a separate Factory run with a twist, such as half-speed Kilobytes.`})]}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`dt`,{children:`Keep your run`}),(0,w.jsx)(`dd`,{children:`Your main Factory pauses and picks up where you left off when you finish or exit.`})]}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(`dt`,{children:`Unlock faster automation`}),(0,w.jsx)(`dd`,{children:`Reach the target, then Purge. Your first clear unlocks speed upgrades for the automation shown under Reward.`})]})]})]}),O=b.div`
  display: grid;
  gap: 6px;
  /* Five at ordinary sizes; fewer only when larger type needs a wider tile. */
  grid-template-columns: repeat(auto-fit,
    minmax(min(100%, max(44px, 2.35rem, calc((100% - 24px) / 5))), 1fr));
`,k={completed:h`
    background: color-mix(in srgb, ${e=>e.theme.color.good} 14%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.good};
  `,available:h`
    border-color: ${e=>e.theme.color.warn};
  `,active:h`
    background: color-mix(in srgb, ${e=>e.theme.color.warn} 18%, ${e=>e.theme.color.surface});
    border-color: ${e=>e.theme.color.warn};
    border-width: 2px;
  `,locked:h``},A=(e,t)=>t===`completed`?e.color.good:t===`locked`?e.color.textFaint:e.color.warn,j=b.button`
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
  ${e=>k[e.$status]}
  ${e=>e.$selected&&h`
    outline: 2px solid ${e.theme.color.text};
    outline-offset: 1px;
  `}

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,M=b.span`
  color: ${e=>e.$status===`locked`?e.theme.color.textFaint:e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: 1.1;
`,N=b.span`
  color: ${e=>A(e.theme,e.$status)};
  font-size: 0.68rem;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,P=b.section`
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
`,F=b.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
  h2 { font-size: 1.18em; line-height: 1.18; margin: 0; }
`,I=b.span`
  display: grid;
  place-items: center;
  inline-size: 2.4em;
  block-size: 2.4em;
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.accent};
`,L=b.span`
  display: block;
  color: ${e=>e.$status===`locked`?e.theme.color.textMuted:A(e.theme,e.$status)};
  font-size: 0.74em;
  font-weight: 650;
`,R=b.p`
  margin: 0;
  color: ${e=>e.theme.color.text};
  font-size: 0.9em;
  line-height: 1.4;
`,z=b.div`
  display: grid;
  row-gap: 0.28rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  padding-top: 0.45rem;
`,B=b.div`
  color: ${e=>e.theme.color.textMuted};
  display: grid;
  grid-template-columns: 1.25em minmax(0, 1fr);
  align-items: start;
  gap: 0.35rem;
  font-size: 0.85em;
`,V=Object.fromEntries(_.map(e=>[e.name,e.symbol])),H={speedUp:`🌐`,scaleUp:`⏩`,restage:`🧬`,overclock:`🚀`,purge:`✦`},U=e=>{if(e.automation?.kind===`global`)return H[e.automation.key]??e.target;let t=e.target.startsWith(`⚙ `),n=t?e.target.slice(2):e.target;return`${t?`⚙`:``}${V[n]??n}`},W={active:`active`,completed:`completed`,available:`ready`,locked:`locked`},G=(e,t)=>n(e)?.id===t.id?`active`:x(e,t.id)?`completed`:`available`,K=({def:e,state:t,onCancel:n,onConfirm:r})=>{if(!e)return null;let i=x(t,e.id),o=l.enabled&&i&&Number.isFinite(t.challenges.bestSeconds?.[e.id])&&!t.achievements?.earned?.brokenPencil;return(0,w.jsxs)(a,{confirmLabel:i?`Start repeat`:`Start challenge`,onCancel:n,onConfirm:r,open:!0,title:`Start ${S(e)}?`,children:[(0,w.jsx)(`p`,{children:e.rule}),(0,w.jsxs)(`p`,{children:[`Goal: `,g(e.goal),`, then Purge.`]}),(0,w.jsxs)(`p`,{children:[`Your current Purge pauses while you play and resumes when the challenge ends.`,i?` Repeats award no PP.`:``]}),o&&(0,w.jsx)(`p`,{children:`Win the repeat to earn Broken Pencil.`})]})},q=({state:e,onStart:a,onExit:c})=>{let l=n(e),d=s.filter(e=>t.has(e.id)).map(t=>{let n=i(e,t.id);return{def:t,unlocked:n,status:n?G(e,t):`locked`}}),[h,_]=(0,C.useState)(null),b=d.find(e=>e.status===`active`)??d.find(e=>e.status===`available`),x=d.find(e=>e.def.id===h)??b,E=d.reduce((e,t)=>({...e,[t.status]:(e[t.status]??0)+1}),{}),k=({def:t,unlocked:n,status:r})=>{if(!n)return`🔒 P${o(t)}`;if(r===`active`)return`active`;let i=e.challenges?.bestSeconds?.[t.id];return r===`completed`?i===void 0?`✓`:`✓${p(i).replace(` `,``)}`:U(t)};return(0,w.jsx)(`div`,{"aria-label":`challenges firmware page`,children:(0,w.jsxs)(u,{children:[(0,w.jsx)(D,{}),(0,w.jsxs)(T,{"aria-label":`challenge counts`,children:[(0,w.jsxs)(N,{$status:`completed`,children:[`● done `,E.completed??0]}),(0,w.jsxs)(N,{$status:`available`,children:[`● ready `,(E.available??0)+(E.active??0)]}),(0,w.jsxs)(N,{$status:`locked`,children:[`● locked `,E.locked??0]})]}),(0,w.jsx)(O,{role:`group`,"aria-label":`factory challenge tiles`,children:d.map(e=>{let{def:t,unlocked:n,status:r}=e;return(0,w.jsxs)(j,{$selected:x?.def.id===t.id,$status:r,"aria-label":`${t.id} ${t.codename}, ${W[r]}`,"aria-pressed":x?.def.id===t.id,onClick:()=>_(t.id),title:n?S(t):`${S(t)} · ${m(t)}`,type:`button`,children:[(0,w.jsx)(M,{$status:r,children:t.id}),(0,w.jsx)(N,{$status:r,children:k(e)})]},t.id)})}),x&&(0,w.jsxs)(P,{"aria-label":`challenge ${x.def.id}`,children:[(0,w.jsxs)(F,{children:[(0,w.jsx)(I,{"aria-hidden":`true`,children:x.unlocked?`🏁`:`🔒`}),(0,w.jsxs)(`div`,{children:[(0,w.jsx)(L,{$status:x.status,children:x.unlocked?{active:`In progress`,available:`Ready to play`,completed:`Cleared`}[x.status]:m(x.def)}),(0,w.jsx)(`h2`,{children:S(x.def)}),x.unlocked&&v(e,x.def.id)&&(0,w.jsx)(L,{children:`Guided challenge`})]})]}),x.unlocked&&(0,w.jsx)(R,{children:x.def.rule}),(0,w.jsxs)(z,{children:[(0,w.jsxs)(B,{role:`group`,"aria-label":`Reward`,children:[(0,w.jsx)(`span`,{"aria-hidden":`true`,children:`🎁`}),(0,w.jsxs)(`span`,{children:[y(x.def),` speed upgrades`]})]}),x.unlocked&&(0,w.jsxs)(B,{role:`group`,"aria-label":`Goal`,children:[(0,w.jsx)(`span`,{"aria-hidden":`true`,children:`◎`}),(0,w.jsxs)(`span`,{children:[g(x.def.goal),`, then Purge`]})]})]}),x.unlocked&&x.status===`active`&&c&&(0,w.jsx)(r,{challenge:x.def,hasPausedPurge:!!e.challenges?.pausedFactory,onExit:c}),x.unlocked&&x.status!==`active`&&(0,w.jsx)(f,{"aria-label":`${x.status===`completed`?`Repeat`:`Start`} challenge ${S(x.def)}${l?` (disabled: another challenge is active)`:``}`,disabled:!!l,onClick:()=>a(x.def.id),title:l?`Finish or exit ${l.id} first`:`Start this challenge`,type:`button`,variant:`prestige`,children:x.status===`completed`?`↻ Repeat`:`🏁 Start`})]})]})})};export{q as n,K as t};