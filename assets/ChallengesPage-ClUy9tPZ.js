import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{G as n,bi as r,ia as i,li as a,ta as o}from"./index-lxeX-Kt2.js";import{n as s,t as c}from"./FactoryTab-COJu9x9g.js";var l=e({RootDiv:()=>f,default:()=>p}),u=t(i(),1),d=a(),f=o.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,p=({game:e})=>{let{state:t,actions:i}=e,[a,o]=(0,u.useState)(null);return(0,d.jsxs)(f,{children:[(0,d.jsx)(n,{title:`Factory Challenges`}),(0,d.jsx)(s,{onExit:i.exitChallenge,onStart:o,state:t}),(0,d.jsx)(c,{def:a?r.find(e=>e.id===a):null,onCancel:()=>o(null),onConfirm:()=>{i.enterChallenge(a),o(null)},state:t})]})};export{f as n,l as t};