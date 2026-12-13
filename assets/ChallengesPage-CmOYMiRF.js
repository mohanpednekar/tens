import{E as e,Ft as t,Sr as n,ci as r,li as i,ni as a}from"./index-B2YjfRmW.js";import{n as o,t as s}from"./FactoryTab-Bk8rDtFS.js";var c=i(r(),1),l=t(),u=a.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:t})=>{let{state:r,actions:i}=t,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(e,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:i.exitChallenge,onStart:d,state:r}),(0,l.jsx)(s,{def:a?n.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{i.enterChallenge(a),d(null)},state:r})]})};export{u as RootDiv,d as default};