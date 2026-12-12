import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{Gc as t,Gs as n,n as r,st as i}from"./PageHeader-CgVLdqbS.js";import{t as a}from"./react-DlmbjZJV.js";import{n as o,t as s}from"./FactoryTab-BKn-ECCX.js";var c=e(a(),1),l=i(),u=t.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:t,actions:i}=e,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(r,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:i.exitChallenge,onStart:d,state:t}),(0,l.jsx)(s,{def:a?n.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{i.enterChallenge(a),d(null)},state:t})]})};export{u as RootDiv,d as default};