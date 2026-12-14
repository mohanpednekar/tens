import{Cr as e,Pr as t,S as n,mi as r,vi as i,yi as a}from"./index-ZuFRzkA6.js";import{n as o,t as s}from"./FactoryTab-Dv3_WRdA.js";var c=a(i(),1),l=e(),u=r.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:r,actions:i}=e,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(n,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:i.exitChallenge,onStart:d,state:r}),(0,l.jsx)(s,{def:a?t.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{i.enterChallenge(a),d(null)},state:r})]})};export{u as RootDiv,d as default};