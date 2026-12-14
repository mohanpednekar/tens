import{Cr as e,Gn as t,S as n,St as r,er as i,gi as a,h as o,i as s,mi as c,r as l,tr as u,wt as d,xt as f}from"./index-ZuFRzkA6.js";var p=(e,n)=>{let{milestone:r,milestoneTrigger:i,trigger:a}=f[n];return{id:n,label:r,reached:t(e,i??a)||!i&&d(e,n)}},m=e=>{let n=p(e,`factory`),i=p(e,`byteFoundry`),a=[{...i,reached:i.reached||n.reached},n,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:t(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:t(e,f.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:u(e)},p(e,`reboot`)],o=a.findIndex(({reached:e})=>!e),s=a.filter(({reached:e},t)=>e||t===o);return d(e,`openingPrelude`)||d(e,`lastBit`)&&d(e,`byteFoundry`)?[{id:r,label:`The Last Bit`,reached:!0},...s]:s},h=e(),g=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=c(o)`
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
`,S=({game:e,onNavigate:t})=>{let{state:r}=e,o=a(),c=r.era?.count??0,u=r.eons?.balance??0,d=i(r),f=m(r).filter(e=>e.reached),p=l(r),S=c>0||d;return(0,h.jsxs)(g,{children:[(0,h.jsx)(n,{title:`Milestones`}),(0,h.jsx)(s,{mission:p,onShown:e.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:t&&p?()=>t(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!f.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),f.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:f.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${c} reboots`,children:[(0,h.jsx)(`strong`,{children:c}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${u} kernels held`,children:[(0,h.jsx)(`strong`,{children:u}),` Kernels`]}),d&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:o.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};