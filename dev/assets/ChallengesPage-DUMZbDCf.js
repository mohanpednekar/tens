import{ec as e,ic as t,is as n,r}from"./StatCard-BH8m9eSS.js";import{r as i,t as a}from"./react-DvXU6kJ2.js";import{o,s}from"./index-De7Q4uiK.js";var c=i(a(),1),l=e(),u=t.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:t,actions:i}=e,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(r,{title:`Challenges`}),(0,l.jsx)(s,{onExit:i.exitChallenge,onStart:d,state:t}),(0,l.jsx)(o,{def:a?n.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{i.enterChallenge(a),d(null)},state:t})]})};export{u as RootDiv,d as default};