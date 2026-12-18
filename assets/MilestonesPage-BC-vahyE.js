import{B as e,Br as t,D as n,E as r,Hr as i,Jt as a,Yt as o,Zt as s,aa as c,jr as l,pi as u,q as d,sa as f}from"./index-Bi0Pl5Jm.js";var p=(e,t)=>{let{milestone:n,milestoneTrigger:r,trigger:i}=a[t];return{id:t,label:n,reached:l(e,r??i)||!r&&s(e,t)}},m=e=>{let t=p(e,`factory`),n=p(e,`byteFoundry`),r=[{...n,reached:n.reached||t.reached},t,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:l(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:l(e,a.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:i(e)},p(e,`reboot`)],c=r.findIndex(({reached:e})=>!e),u=r.filter(({reached:e},t)=>e||t===c);return s(e,`openingPrelude`)||s(e,`lastBit`)&&s(e,`byteFoundry`)?[{id:o,label:`The Last Bit`,reached:!0},...u]:u},h=u(),g=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=c(e)`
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
`,S=({game:e,onNavigate:i})=>{let{state:a}=e,o=f(),s=a.era?.count??0,c=a.eons?.balance??0,l=t(a),u=m(a).filter(e=>e.reached),p=r(a),S=s>0||l;return(0,h.jsxs)(g,{children:[(0,h.jsx)(d,{title:`Milestones`}),(0,h.jsx)(n,{mission:p,onShown:e.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:i&&p?()=>i(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!u.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),u.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:u.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${s} reboots`,children:[(0,h.jsx)(`strong`,{children:s}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${c} kernels held`,children:[(0,h.jsx)(`strong`,{children:c}),` Kernels`]}),l&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:o.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};