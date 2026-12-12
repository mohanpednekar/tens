import{t as e}from"./StatCard-C3FBESF7.js";import{Gc as t,Ua as n,Za as r,n as i,qc as a,st as o,ua as s}from"./PageHeader-CgVLdqbS.js";import{F as c,L as l,P as u,c as d,s as f}from"./index-We8JF_dv.js";var p=(e,t)=>{let{milestone:n,milestoneTrigger:r,trigger:i}=u[t];return{id:t,label:n,reached:s(e,r??i)||!r&&l(e,t)}},m=e=>{let t=p(e,`factory`),n=p(e,`byteFoundry`),i=[{...n,reached:n.reached||t.reached},t,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:s(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:s(e,u.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:r(e)},p(e,`reboot`)],a=i.findIndex(({reached:e})=>!e),o=i.filter(({reached:e},t)=>e||t===a);return l(e,`openingPrelude`)||l(e,`lastBit`)&&l(e,`byteFoundry`)?[{id:c,label:`The Last Bit`,reached:!0},...o]:o},h=o(),g=t.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=t(e)`
  gap: 0.4rem;
`,v=t.ol`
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
`,y=t.li`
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
`,b=t.p`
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
`,x=t.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
  opacity: ${e=>e.$dimmed?.75:1};
`,S=({game:e,onNavigate:t})=>{let{state:o}=e,s=a(),c=o.era?.count??0,l=o.eons?.balance??0,u=n(o),p=m(o).filter(e=>e.reached),S=f(o),C=c>0||u||r(o);return(0,h.jsxs)(g,{children:[(0,h.jsx)(i,{title:`Milestones`}),(0,h.jsx)(d,{mission:S,onShown:e.actions?.recordMissionShown,continueLabel:S?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:t&&S?()=>t(S.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!p.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),(0,h.jsx)(v,{"aria-label":`milestones category`,children:p.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),C&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${c} reboots`,children:[(0,h.jsx)(`strong`,{children:c}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${l} kernels held`,children:[(0,h.jsx)(`strong`,{children:l}),` Kernels`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),u?(0,h.jsx)(x,{$color:s.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`}):(0,h.jsx)(x,{$color:s.color.disabled,$dimmed:!0,"aria-label":`reboot locked — requires ${1e100.toExponential(0).replace(`+`,``)} unspent Purge Points`,children:`🔒 1 Googol PP`})]})]})]})};export{S as default};