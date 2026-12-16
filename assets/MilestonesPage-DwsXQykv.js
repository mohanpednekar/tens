import{Br as e,Hr as t,I as n,Jt as r,T as i,U as a,Yt as o,Zt as s,aa as c,jr as l,pi as u,sa as d,w as f}from"./index-CrQSiGF4.js";var p=(e,t)=>{let{milestone:n,milestoneTrigger:i,trigger:a}=r[t];return{id:t,label:n,reached:l(e,i??a)||!i&&s(e,t)}},m=e=>{let n=p(e,`factory`),i=p(e,`byteFoundry`),a=[{...i,reached:i.reached||n.reached},n,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:l(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:l(e,r.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:t(e)},p(e,`reboot`)],c=a.findIndex(({reached:e})=>!e),u=a.filter(({reached:e},t)=>e||t===c);return s(e,`openingPrelude`)||s(e,`lastBit`)&&s(e,`byteFoundry`)?[{id:o,label:`The Last Bit`,reached:!0},...u]:u},h=u(),g=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=c(n)`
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
`,S=({game:t,onNavigate:n})=>{let{state:r}=t,o=d(),s=r.era?.count??0,c=r.eons?.balance??0,l=e(r),u=m(r).filter(e=>e.reached),p=f(r),S=s>0||l;return(0,h.jsxs)(g,{children:[(0,h.jsx)(a,{title:`Milestones`}),(0,h.jsx)(i,{mission:p,onShown:t.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:n&&p?()=>n(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!u.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),u.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:u.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${s} reboots`,children:[(0,h.jsx)(`strong`,{children:s}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${c} kernels held`,children:[(0,h.jsx)(`strong`,{children:c}),` Kernels`]}),l&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:o.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};