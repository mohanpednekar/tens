import{Ct as e,E as t,Kn as n,Pt as r,bt as i,c as a,ci as o,nr as s,oi as c,s as l,tr as u,xt as d,y as f}from"./index-DEcDmiTe.js";var p=(t,r)=>{let{milestone:a,milestoneTrigger:o,trigger:s}=i[r];return{id:r,label:a,reached:n(t,o??s)||!o&&e(t,r)}},m=t=>{let r=p(t,`factory`),a=p(t,`byteFoundry`),o=[{...a,reached:a.reached||r.reached},r,p(t,`power`),p(t,`purge`),{id:`firstPurge`,label:`First Purge`,reached:n(t,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:n(t,i.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:s(t)},p(t,`reboot`)],c=o.findIndex(({reached:e})=>!e),l=o.filter(({reached:e},t)=>e||t===c);return e(t,`openingPrelude`)||e(t,`lastBit`)&&e(t,`byteFoundry`)?[{id:d,label:`The Last Bit`,reached:!0},...l]:l},h=r(),g=c.main`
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
`,S=({game:e,onNavigate:n})=>{let{state:r}=e,i=o(),c=r.era?.count??0,d=r.eons?.balance??0,f=u(r),p=m(r).filter(e=>e.reached),S=l(r),C=c>0||f||s(r);return(0,h.jsxs)(g,{children:[(0,h.jsx)(t,{title:`Milestones`}),(0,h.jsx)(a,{mission:S,onShown:e.actions?.recordMissionShown,continueLabel:S?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:n&&S?()=>n(S.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!p.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),p.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:p.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),C&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${c} reboots`,children:[(0,h.jsx)(`strong`,{children:c}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${d} kernels held`,children:[(0,h.jsx)(`strong`,{children:d}),` Kernels`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),f?(0,h.jsx)(x,{$color:i.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`}):(0,h.jsx)(x,{$color:i.color.disabled,$dimmed:!0,"aria-label":`reboot locked — requires ${1e100.toExponential(0).replace(`+`,``)} unspent Purge Points`,children:`🔒 1 Googol PP`})]})]})]})};export{S as default};