import{h as e,is as t,n,rc as r}from"./PageHeader-3XM0EYdl.js";import{i,t as a}from"./react-sySUN5R7.js";import{a as o,o as s}from"./index-B5gp3iKL.js";var c=i(a(),1),l=e(),u=r.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:r,actions:i}=e,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(n,{title:`Factory Challenges`}),(0,l.jsx)(s,{onExit:i.exitChallenge,onStart:d,state:r}),(0,l.jsx)(o,{def:a?t.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{i.enterChallenge(a),d(null)},state:r})]})};export{u as RootDiv,d as default};