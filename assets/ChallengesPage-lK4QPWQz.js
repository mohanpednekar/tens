import{$r as e,E as t,Ft as n,ai as r,oi as i,yr as a}from"./index-DL0Mat2k.js";import{n as o,t as s}from"./FactoryTab-DfK7lfOP.js";var c=i(r(),1),l=n(),u=e.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:n,actions:r}=e,[i,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(t,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:r.exitChallenge,onStart:d,state:n}),(0,l.jsx)(s,{def:i?a.find(e=>e.id===i):null,onCancel:()=>d(null),onConfirm:()=>{r.enterChallenge(i),d(null)},state:n})]})};export{u as RootDiv,d as default};