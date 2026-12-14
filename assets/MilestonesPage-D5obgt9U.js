import{E as e,Et as t,Ot as n,Tt as r,Zn as i,c as a,fi as o,mi as s,or as c,s as l,sr as u,y as d,zt as f}from"./index-C_p5OtTe.js";var p=(e,t)=>{let{milestone:a,milestoneTrigger:o,trigger:s}=r[t];return{id:t,label:a,reached:i(e,o??s)||!o&&n(e,t)}},m=e=>{let a=p(e,`factory`),o=p(e,`byteFoundry`),s=[{...o,reached:o.reached||a.reached},a,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:i(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:i(e,r.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:u(e)},p(e,`reboot`)],c=s.findIndex(({reached:e})=>!e),l=s.filter(({reached:e},t)=>e||t===c);return n(e,`openingPrelude`)||n(e,`lastBit`)&&n(e,`byteFoundry`)?[{id:t,label:`The Last Bit`,reached:!0},...l]:l},h=f(),g=o.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=o(d)`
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
`,S=({game:t,onNavigate:n})=>{let{state:r}=t,i=s(),o=r.era?.count??0,u=r.eons?.balance??0,d=c(r),f=m(r).filter(e=>e.reached),p=l(r),S=o>0||d;return(0,h.jsxs)(g,{children:[(0,h.jsx)(e,{title:`Milestones`}),(0,h.jsx)(a,{mission:p,onShown:t.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:n&&p?()=>n(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!f.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),f.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:f.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${o} reboots`,children:[(0,h.jsx)(`strong`,{children:o}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${u} kernels held`,children:[(0,h.jsx)(`strong`,{children:u}),` Kernels`]}),d&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:i.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};