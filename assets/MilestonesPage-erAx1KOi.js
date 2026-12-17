import{Ar as e,E as t,Jt as n,K as r,T as i,Vr as a,Xt as o,fi as s,ia as c,oa as l,qt as u,z as d,zr as f}from"./index-JFZtIshA.js";var p=(t,n)=>{let{milestone:r,milestoneTrigger:i,trigger:a}=u[n];return{id:n,label:r,reached:e(t,i??a)||!i&&o(t,n)}},m=t=>{let r=p(t,`factory`),i=p(t,`byteFoundry`),s=[{...i,reached:i.reached||r.reached},r,p(t,`power`),p(t,`purge`),{id:`firstPurge`,label:`First Purge`,reached:e(t,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:e(t,u.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:a(t)},p(t,`reboot`)],c=s.findIndex(({reached:e})=>!e),l=s.filter(({reached:e},t)=>e||t===c);return o(t,`openingPrelude`)||o(t,`lastBit`)&&o(t,`byteFoundry`)?[{id:n,label:`The Last Bit`,reached:!0},...l]:l},h=s(),g=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=c(d)`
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
`,S=({game:e,onNavigate:n})=>{let{state:a}=e,o=l(),s=a.era?.count??0,c=a.eons?.balance??0,u=f(a),d=m(a).filter(e=>e.reached),p=i(a),S=s>0||u;return(0,h.jsxs)(g,{children:[(0,h.jsx)(r,{title:`Milestones`}),(0,h.jsx)(t,{mission:p,onShown:e.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:n&&p?()=>n(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!d.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),d.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:d.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${s} reboots`,children:[(0,h.jsx)(`strong`,{children:s}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${c} kernels held`,children:[(0,h.jsx)(`strong`,{children:c}),` Kernels`]}),u&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:o.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};