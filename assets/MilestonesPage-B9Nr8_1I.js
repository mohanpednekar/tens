import{$n as e,E as t,Ft as n,St as r,Wn as i,c as a,er as o,ii as s,ni as c,s as l,wt as u,xt as d,y as f}from"./index-B2YjfRmW.js";var p=(e,t)=>{let{milestone:n,milestoneTrigger:r,trigger:a}=d[t];return{id:t,label:n,reached:i(e,r??a)||!r&&u(e,t)}},m=e=>{let t=p(e,`factory`),n=p(e,`byteFoundry`),a=[{...n,reached:n.reached||t.reached},t,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:i(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:i(e,d.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:o(e)},p(e,`reboot`)],s=a.findIndex(({reached:e})=>!e),c=a.filter(({reached:e},t)=>e||t===s);return u(e,`openingPrelude`)||u(e,`lastBit`)&&u(e,`byteFoundry`)?[{id:r,label:`The Last Bit`,reached:!0},...c]:c},h=n(),g=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=c(f)`
  gap: 0.4rem;
`,v=c.ol`
  list-style: none;
  margin: 0;
  padding: 0 0 0 1.4rem;
  position: relative;

  &::before {
    border-left: 2px solid ${e=>e.theme.color.borderStrong};
    bottom: 0.55rem;
    content: '';
    left: 0.45rem;
    position: absolute;
    top: 0.55rem;
  }
`,y=c.li`
  color: ${e=>e.theme.color.text};
  font-weight: 600;
  padding: 0.3rem 0;
  position: relative;

  &::before {
    background: ${e=>e.theme.color.good};
    border: 2px solid ${e=>e.theme.color.good};
    border-radius: 50%;
    content: '';
    height: 0.65rem;
    left: -1.35rem;
    position: absolute;
    top: 0.55rem;
    width: 0.65rem;
  }
`,b=c.p`
  align-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-wrap: wrap;
  font-size: 0.9rem;
  gap: 0.35rem;
  margin: 0.3rem 0 0;
  padding-top: 0.55rem;

  strong {
    color: ${e=>e.theme.color.text};
  }
`,x=c.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
  opacity: ${e=>e.$dimmed?.75:1};
`,S=({game:n,onNavigate:r})=>{let{state:i}=n,c=s(),u=i.era?.count??0,d=i.eons?.balance??0,f=e(i),p=m(i).filter(e=>e.reached),S=l(i),C=u>0||f||o(i);return(0,h.jsxs)(g,{children:[(0,h.jsx)(t,{title:`Milestones`}),(0,h.jsx)(a,{mission:S,onShown:n.actions?.recordMissionShown,continueLabel:S?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:r&&S?()=>r(S.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!p.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),(0,h.jsx)(v,{"aria-label":`milestones category`,children:p.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),C&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${u} reboots`,children:[(0,h.jsx)(`strong`,{children:u}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${d} kernels held`,children:[(0,h.jsx)(`strong`,{children:d}),` Kernels`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),f?(0,h.jsx)(x,{$color:c.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`}):(0,h.jsx)(x,{$color:c.color.disabled,$dimmed:!0,"aria-label":`reboot locked — requires ${1e100.toExponential(0).replace(`+`,``)} unspent Purge Points`,children:`🔒 1 Googol PP`})]})]})]})};export{S as default};