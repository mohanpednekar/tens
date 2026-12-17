import{E as e,Gt as t,Jt as n,Kt as r,L as i,Lr as a,Or as o,T as s,W as c,ia as l,na as u,ui as d,zr as f}from"./index-DFog-QgK.js";var p=(e,r)=>{let{milestone:i,milestoneTrigger:a,trigger:s}=t[r];return{id:r,label:i,reached:o(e,a??s)||!a&&n(e,r)}},m=e=>{let i=p(e,`factory`),a=p(e,`byteFoundry`),s=[{...a,reached:a.reached||i.reached},i,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:o(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:o(e,t.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:f(e)},p(e,`reboot`)],c=s.findIndex(({reached:e})=>!e),l=s.filter(({reached:e},t)=>e||t===c);return n(e,`openingPrelude`)||n(e,`lastBit`)&&n(e,`byteFoundry`)?[{id:r,label:`The Last Bit`,reached:!0},...l]:l},h=d(),g=u.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=u(i)`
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
`,S=({game:t,onNavigate:n})=>{let{state:r}=t,i=l(),o=r.era?.count??0,u=r.eons?.balance??0,d=a(r),f=m(r).filter(e=>e.reached),p=s(r),S=o>0||d;return(0,h.jsxs)(g,{children:[(0,h.jsx)(c,{title:`Milestones`}),(0,h.jsx)(e,{mission:p,onShown:t.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:n&&p?()=>n(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!f.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),f.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:f.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${o} reboots`,children:[(0,h.jsx)(`strong`,{children:o}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${u} kernels held`,children:[(0,h.jsx)(`strong`,{children:u}),` Kernels`]}),d&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:i.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};