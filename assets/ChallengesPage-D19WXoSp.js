import{is as e,n as t,oc as n,uc as r}from"./PageHeader-CtRvyoUd.js";import{i,t as a}from"./react-sySUN5R7.js";import{o,s}from"./index-rO_UNGfs.js";var c=i(a(),1),l=n(),u=r.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:n})=>{let{state:r,actions:i}=n,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(t,{title:`Factory Challenges`}),(0,l.jsx)(s,{onExit:i.exitChallenge,onStart:d,state:r}),(0,l.jsx)(o,{def:a?e.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{i.enterChallenge(a),d(null)},state:r})]})};export{u as RootDiv,d as default};