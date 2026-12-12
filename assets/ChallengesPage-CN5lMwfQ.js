import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{g as t,n,pc as r,ps as i}from"./PageHeader-B4FE_XgN.js";import{t as a}from"./react-DlmbjZJV.js";import{n as o,t as s}from"./FactoryTab-CU3TcEYI.js";var c=e(a(),1),l=t(),u=r.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:t,actions:r}=e,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(n,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:r.exitChallenge,onStart:d,state:t}),(0,l.jsx)(s,{def:a?i.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{r.enterChallenge(a),d(null)},state:t})]})};export{u as RootDiv,d as default};