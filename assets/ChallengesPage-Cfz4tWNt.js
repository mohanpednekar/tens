import{Br as e,C as t,Fi as n,Ii as r,Zr as i,ji as a}from"./index-C4VWZEK6.js";import{n as o,t as s}from"./FactoryTab-Do0vCrBP.js";var c=r(n(),1),l=e(),u=a.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:n,actions:r}=e,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(t,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:r.exitChallenge,onStart:d,state:n}),(0,l.jsx)(s,{def:a?i.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{r.enterChallenge(a),d(null)},state:n})]})};export{u as RootDiv,d as default};