import{Ct as e,Er as t,Et as n,Jn as r,S as i,_i as a,h as o,i as s,ir as c,r as l,rr as u,wt as d,yi as f}from"./index-CWx9iXz9.js";var p=(t,i)=>{let{milestone:a,milestoneTrigger:o,trigger:s}=e[i];return{id:i,label:a,reached:r(t,o??s)||!o&&n(t,i)}},m=t=>{let i=p(t,`factory`),a=p(t,`byteFoundry`),o=[{...a,reached:a.reached||i.reached},i,p(t,`power`),p(t,`purge`),{id:`firstPurge`,label:`First Purge`,reached:r(t,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:r(t,e.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:c(t)},p(t,`reboot`)],s=o.findIndex(({reached:e})=>!e),l=o.filter(({reached:e},t)=>e||t===s);return n(t,`openingPrelude`)||n(t,`lastBit`)&&n(t,`byteFoundry`)?[{id:d,label:`The Last Bit`,reached:!0},...l]:l},h=t(),g=a.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=a(o)`
  gap: 0.4rem;
`,v=a.ol`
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
`,y=a.li`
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
`,b=a.p`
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
`,x=a.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
`,S=({game:e,onNavigate:t})=>{let{state:n}=e,r=f(),a=n.era?.count??0,o=n.eons?.balance??0,c=u(n),d=m(n).filter(e=>e.reached),p=l(n),S=a>0||c;return(0,h.jsxs)(g,{children:[(0,h.jsx)(i,{title:`Milestones`}),(0,h.jsx)(s,{mission:p,onShown:e.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:t&&p?()=>t(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!d.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),d.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:d.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${a} reboots`,children:[(0,h.jsx)(`strong`,{children:a}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${o} kernels held`,children:[(0,h.jsx)(`strong`,{children:o}),` Kernels`]}),c&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:r.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};