import{Ct as e,Et as t,S as n,Tr as r,gi as i,h as a,i as o,nr as s,qn as c,r as l,rr as u,vi as d,wt as f}from"./index-DJpAa2lV.js";var p=(n,r)=>{let{milestone:i,milestoneTrigger:a,trigger:o}=e[r];return{id:r,label:i,reached:c(n,a??o)||!a&&t(n,r)}},m=n=>{let r=p(n,`factory`),i=p(n,`byteFoundry`),a=[{...i,reached:i.reached||r.reached},r,p(n,`power`),p(n,`purge`),{id:`firstPurge`,label:`First Purge`,reached:c(n,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:c(n,e.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:u(n)},p(n,`reboot`)],o=a.findIndex(({reached:e})=>!e),s=a.filter(({reached:e},t)=>e||t===o);return t(n,`openingPrelude`)||t(n,`lastBit`)&&t(n,`byteFoundry`)?[{id:f,label:`The Last Bit`,reached:!0},...s]:s},h=r(),g=i.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=i(a)`
  gap: 0.4rem;
`,v=i.ol`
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
`,y=i.li`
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
`,b=i.p`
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
`,x=i.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
`,S=({game:e,onNavigate:t})=>{let{state:r}=e,i=d(),a=r.era?.count??0,c=r.eons?.balance??0,u=s(r),f=m(r).filter(e=>e.reached),p=l(r),S=a>0||u;return(0,h.jsxs)(g,{children:[(0,h.jsx)(n,{title:`Milestones`}),(0,h.jsx)(o,{mission:p,onShown:e.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:t&&p?()=>t(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!f.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),f.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:f.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${a} reboots`,children:[(0,h.jsx)(`strong`,{children:a}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${c} kernels held`,children:[(0,h.jsx)(`strong`,{children:c}),` Kernels`]}),u&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:i.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};