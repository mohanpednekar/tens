import{Ci as e,K as t,ca as n,fi as r,ia as i,sa as a}from"./index-C9AhKAhF.js";import{n as o,t as s}from"./FactoryTab-gscnh638.js";var c=n(a(),1),l=r(),u=i.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:n})=>{let{state:r,actions:i}=n,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(t,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:i.exitChallenge,onStart:d,state:r}),(0,l.jsx)(s,{def:a?e.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{i.enterChallenge(a),d(null)},state:r})]})};export{u as RootDiv,d as default};