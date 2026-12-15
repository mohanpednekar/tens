import{At as e,C as t,Dt as n,Fi as r,Hr as i,Ni as a,Ot as o,_r as s,a as c,g as l,hr as u,i as d,or as f}from"./index-D2rNaWAk.js";var p=(t,r)=>{let{milestone:i,milestoneTrigger:a,trigger:o}=n[r];return{id:r,label:i,reached:f(t,a??o)||!a&&e(t,r)}},m=t=>{let r=p(t,`factory`),i=p(t,`byteFoundry`),a=[{...i,reached:i.reached||r.reached},r,p(t,`power`),p(t,`purge`),{id:`firstPurge`,label:`First Purge`,reached:f(t,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:f(t,n.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:s(t)},p(t,`reboot`)],c=a.findIndex(({reached:e})=>!e),l=a.filter(({reached:e},t)=>e||t===c);return e(t,`openingPrelude`)||e(t,`lastBit`)&&e(t,`byteFoundry`)?[{id:o,label:`The Last Bit`,reached:!0},...l]:l},h=i(),g=a.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=a(l)`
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
`,S=({game:e,onNavigate:n})=>{let{state:i}=e,a=r(),o=i.era?.count??0,s=i.eons?.balance??0,l=u(i),f=m(i).filter(e=>e.reached),p=d(i),S=o>0||l;return(0,h.jsxs)(g,{children:[(0,h.jsx)(t,{title:`Milestones`}),(0,h.jsx)(c,{mission:p,onShown:e.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:n&&p?()=>n(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!f.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),f.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:f.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${o} reboots`,children:[(0,h.jsx)(`strong`,{children:o}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${s} kernels held`,children:[(0,h.jsx)(`strong`,{children:s}),` Kernels`]}),l&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:a.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};