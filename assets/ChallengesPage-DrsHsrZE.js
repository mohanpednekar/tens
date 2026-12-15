import{Er as e,Lr as t,S as n,Si as r,_i as i,xi as a}from"./index-Bq1ImZ_g.js";import{n as o,t as s}from"./FactoryTab-DUHJXIEW.js";var c=r(a(),1),l=e(),u=i.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:r,actions:i}=e,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(n,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:i.exitChallenge,onStart:d,state:r}),(0,l.jsx)(s,{def:a?t.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{i.enterChallenge(a),d(null)},state:r})]})};export{u as RootDiv,d as default};