import{$n as e,Ct as t,E as n,Pt as r,Qn as i,Un as a,bt as o,c as s,ri as c,s as l,ti as u,xt as d,y as f}from"./index-BhvnvNQw.js";var p=(e,n)=>{let{milestone:r,milestoneTrigger:i,trigger:s}=o[n];return{id:n,label:r,reached:a(e,i??s)||!i&&t(e,n)}},m=n=>{let r=p(n,`factory`),i=p(n,`byteFoundry`),s=[{...i,reached:i.reached||r.reached},r,p(n,`power`),p(n,`purge`),{id:`firstPurge`,label:`First Purge`,reached:a(n,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:a(n,o.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:e(n)},p(n,`reboot`)],c=s.findIndex(({reached:e})=>!e),l=s.filter(({reached:e},t)=>e||t===c);return t(n,`openingPrelude`)||t(n,`lastBit`)&&t(n,`byteFoundry`)?[{id:d,label:`The Last Bit`,reached:!0},...l]:l},h=r(),g=u.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=u(f)`
  gap: 0.4rem;
`,v=u.ol`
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
`,y=u.li`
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
`,b=u.p`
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
`,x=u.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
  opacity: ${e=>e.$dimmed?.75:1};
`,S=({game:t,onNavigate:r})=>{let{state:a}=t,o=c(),u=a.era?.count??0,d=a.eons?.balance??0,f=i(a),p=m(a).filter(e=>e.reached),S=l(a),C=u>0||f||e(a);return(0,h.jsxs)(g,{children:[(0,h.jsx)(n,{title:`Milestones`}),(0,h.jsx)(s,{mission:S,onShown:t.actions?.recordMissionShown,continueLabel:S?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:r&&S?()=>r(S.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!p.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),p.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:p.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),C&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${u} reboots`,children:[(0,h.jsx)(`strong`,{children:u}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${d} kernels held`,children:[(0,h.jsx)(`strong`,{children:d}),` Kernels`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),f?(0,h.jsx)(x,{$color:o.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`}):(0,h.jsx)(x,{$color:o.color.disabled,$dimmed:!0,"aria-label":`reboot locked — requires ${1e100.toExponential(0).replace(`+`,``)} unspent Purge Points`,children:`🔒 1 Googol PP`})]})]})]})};export{S as default};