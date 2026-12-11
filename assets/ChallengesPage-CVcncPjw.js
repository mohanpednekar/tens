import{h as e,n as t,oc as n,os as r}from"./PageHeader-CrjFJyss.js";import{i,t as a}from"./react-sySUN5R7.js";import{a as o,o as s}from"./index-DLuFZ0vl.js";var c=i(a(),1),l=e(),u=n.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:e})=>{let{state:n,actions:i}=e,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(t,{title:`Factory Challenges`}),(0,l.jsx)(s,{onExit:i.exitChallenge,onStart:d,state:n}),(0,l.jsx)(o,{def:a?r.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{i.enterChallenge(a),d(null)},state:n})]})};export{u as RootDiv,d as default};