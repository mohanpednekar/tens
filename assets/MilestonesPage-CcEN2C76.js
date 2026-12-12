import{c as e,dt as t,pt as n,s as r,ut as i,x as a}from"./index-CIEH-n70.js";import{fc as o,g as s,ma as c,mc as l,n as u,oa as d,wi as f}from"./PageHeader-yQY6gMhl.js";var p=(e,t)=>{let{milestone:r,milestoneTrigger:a,trigger:o}=i[t];return{id:t,label:r,reached:f(e,a??o)||!a&&n(e,t)}},m=e=>{let r=p(e,`factory`),a=p(e,`byteFoundry`),o=[{...a,reached:a.reached||r.reached},r,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:f(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:f(e,i.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:c(e)},p(e,`reboot`)],s=o.findIndex(({reached:e})=>!e),l=o.filter(({reached:e},t)=>e||t===s);return n(e,`openingPrelude`)||n(e,`lastBit`)&&n(e,`byteFoundry`)?[{id:t,label:`The Last Bit`,reached:!0},...l]:l},h=s(),g=o.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=o(a)`
  gap: 0.4rem;
`,v=o.ol`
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
`,y=o.li`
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
`,b=o.p`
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
`,x=o.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
  opacity: ${e=>e.$dimmed?.75:1};
`,S=({game:t,onNavigate:n})=>{let{state:i}=t,a=l(),o=i.era?.count??0,s=i.eons?.balance??0,f=d(i),p=m(i).filter(e=>e.reached),S=r(i),C=o>0||f||c(i);return(0,h.jsxs)(g,{children:[(0,h.jsx)(u,{title:`Milestones`}),(0,h.jsx)(e,{mission:S,onShown:t.actions?.recordMissionShown,continueLabel:S?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:n&&S?()=>n(S.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!p.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),(0,h.jsx)(v,{"aria-label":`milestones category`,children:p.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),C&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${o} reboots`,children:[(0,h.jsx)(`strong`,{children:o}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${s} kernels held`,children:[(0,h.jsx)(`strong`,{children:s}),` Kernels`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),f?(0,h.jsx)(x,{$color:a.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`}):(0,h.jsx)(x,{$color:a.color.disabled,$dimmed:!0,"aria-label":`reboot locked — requires ${1e100.toExponential(0).replace(`+`,``)} unspent Purge Points`,children:`🔒 1 Googol PP`})]})]})]})};export{S as default};