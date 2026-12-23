import{n as e,r as t}from"./rolldown-runtime-BLXQ4ufn.js";import{G as n,ca as r,ia as i,pi as a,wi as o}from"./index-CFtF6X-3.js";import{n as s,t as c}from"./FactoryTab-BH3p1HRD.js";var l=e({RootDiv:()=>f,default:()=>p}),u=t(r(),1),d=a(),f=i.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,p=({game:e})=>{let{state:t,actions:r}=e,[i,a]=(0,u.useState)(null);return(0,d.jsxs)(f,{children:[(0,d.jsx)(n,{title:`Factory Challenges`}),(0,d.jsx)(s,{onExit:r.exitChallenge,onStart:a,state:t}),(0,d.jsx)(c,{def:i?o.find(e=>e.id===i):null,onCancel:()=>a(null),onConfirm:()=>{r.enterChallenge(i),a(null)},state:t})]})};export{f as n,l as t};