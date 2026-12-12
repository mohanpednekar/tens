import{t as e}from"./StatCard-CJOA6qG5.js";import{$a as t,Ga as n,Qc as r,Xc as i,fa as a,n as o,st as s}from"./PageHeader-ZezXIx08.js";import{I as c,L as l,c as u,s as d,z as f}from"./index-DbeXs0xL.js";var p=(e,t)=>{let{milestone:n,milestoneTrigger:r,trigger:i}=c[t];return{id:t,label:n,reached:a(e,r??i)||!r&&f(e,t)}},m=e=>{let n=p(e,`factory`),r=p(e,`byteFoundry`),i=[{...r,reached:r.reached||n.reached},n,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:a(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:a(e,c.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:t(e)},p(e,`reboot`)],o=i.findIndex(({reached:e})=>!e),s=i.filter(({reached:e},t)=>e||t===o);return f(e,`openingPrelude`)||f(e,`lastBit`)&&f(e,`byteFoundry`)?[{id:l,label:`The Last Bit`,reached:!0},...s]:s},h=s(),g=i.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=i(e)`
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
  opacity: ${e=>e.$dimmed?.75:1};
`,S=({game:e,onNavigate:i})=>{let{state:a}=e,s=r(),c=a.era?.count??0,l=a.eons?.balance??0,f=n(a),p=m(a).filter(e=>e.reached),S=d(a),C=c>0||f||t(a);return(0,h.jsxs)(g,{children:[(0,h.jsx)(o,{title:`Milestones`}),(0,h.jsx)(u,{mission:S,onShown:e.actions?.recordMissionShown,continueLabel:S?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:i&&S?()=>i(S.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!p.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),(0,h.jsx)(v,{"aria-label":`milestones category`,children:p.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),C&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${c} reboots`,children:[(0,h.jsx)(`strong`,{children:c}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${l} kernels held`,children:[(0,h.jsx)(`strong`,{children:l}),` Kernels`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),f?(0,h.jsx)(x,{$color:s.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`}):(0,h.jsx)(x,{$color:s.color.disabled,$dimmed:!0,"aria-label":`reboot locked — requires ${1e100.toExponential(0).replace(`+`,``)} unspent Purge Points`,children:`🔒 1 Googol PP`})]})]})]})};export{S as default};