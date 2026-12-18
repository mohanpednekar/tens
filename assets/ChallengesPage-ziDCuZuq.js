import{aa as e,ca as t,la as n,pi as r,q as i,wi as a}from"./index-C4qTSvHu.js";import{n as o,t as s}from"./FactoryTab-Bxooqxxp.js";var c=n(t(),1),l=r(),u=e.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:t,actions:n}=e,[r,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(i,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:n.exitChallenge,onStart:d,state:t}),(0,l.jsx)(s,{def:r?a.find(e=>e.id===r):null,onCancel:()=>d(null),onConfirm:()=>{n.enterChallenge(r),d(null)},state:t})]})};export{u as RootDiv,d as default};