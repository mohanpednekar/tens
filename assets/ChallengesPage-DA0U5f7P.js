import{E as e,Ft as t,Qr as n,ai as r,gr as i,ii as a}from"./index-CMVcGt_6.js";import{n as o,t as s}from"./FactoryTab-DEmlH_5k.js";var c=r(a(),1),l=t(),u=n.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,d=({game:t})=>{let{state:n,actions:r}=t,[a,d]=(0,c.useState)(null);return(0,l.jsxs)(u,{children:[(0,l.jsx)(e,{title:`Factory Challenges`}),(0,l.jsx)(o,{onExit:r.exitChallenge,onStart:d,state:n}),(0,l.jsx)(s,{def:a?i.find(e=>e.id===a):null,onCancel:()=>d(null),onConfirm:()=>{r.enterChallenge(a),d(null)},state:n})]})};export{u as RootDiv,d as default};