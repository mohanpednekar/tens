import{U as e,aa as t,la as n,pi as r,ua as i,wi as a}from"./index-Od74Pksv.js";import{n as o,t as s}from"./FactoryTab-CPM0Jxxv.js";var c=i(n(),1),l=r(),u=t.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:t})=>{let{state:n,actions:r}=t,[i,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(e,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:r.exitChallenge,onStart:d,state:n}),(0,l.jsx)(s,{def:i?a.find(e=>e.id===i):null,onCancel:()=>d(null),onConfirm:()=>{r.enterChallenge(i),d(null)},state:n})]})};export{u as RootDiv,d as default};