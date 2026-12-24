import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{Ai as n,Z as r,ma as i,ua as a,yi as o}from"./index-Cxax2b4m.js";import{n as s,t as c}from"./FactoryTab-BLO2xkfc.js";var l=e({RootDiv:()=>f,default:()=>p}),u=t(i(),1),d=o(),f=a.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,p=({game:e})=>{let{state:t,actions:i}=e,[a,o]=(0,u.useState)(null);return(0,d.jsxs)(f,{children:[(0,d.jsx)(r,{title:`Factory Challenges`}),(0,d.jsx)(s,{onExit:i.exitChallenge,onStart:o,state:t}),(0,d.jsx)(c,{def:a?n.find(e=>e.id===a):null,onCancel:()=>o(null),onConfirm:()=>{i.enterChallenge(a),o(null)},state:t})]})};export{f as n,l as t};