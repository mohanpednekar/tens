import{t as e}from"./StatCard-lm9QbMfO.js";import{ca as t,f as n,fc as r,n as i,uc as a,vi as o,ya as s}from"./PageHeader-DJKMUNEg.js";import{M as c,N as l,j as u}from"./index-CkHBjaKc.js";var d=(e,t)=>{let{milestone:n,milestoneTrigger:r,trigger:i}=u[t];return{id:t,label:n,reached:o(e,r??i)||!r&&l(e,t)}},f=e=>{let t=d(e,`factory`),n=d(e,`byteFoundry`),r=[{...n,reached:n.reached||t.reached},t,d(e,`power`),d(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:o(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:o(e,u.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:s(e)},d(e,`reboot`)],i=r.findIndex(({reached:e})=>!e),a=r.filter(({reached:e},t)=>e||t===i);return l(e,`lastBit`)?[{id:c,label:`The Last Bit`,reached:!0},...a]:a},p=n(),m=a.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,h=a(e)`
  gap: 0.4rem;
`,g=a.ol`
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
`,_=a.li`
  color: ${e=>e.$reached?e.theme.color.text:e.theme.color.textFaint};
  font-weight: ${e=>e.$reached?600:400};
  padding: 0.3rem 0;
  position: relative;

  &::before {
    background: ${e=>e.$reached?e.theme.color.good:e.theme.color.surfaceSunken};
    border: 2px solid ${e=>e.$reached?e.theme.color.good:e.theme.color.borderStrong};
    border-radius: 50%;
    content: '';
    height: 0.65rem;
    left: -1.35rem;
    position: absolute;
    top: 0.55rem;
    width: 0.65rem;
  }
`,v=a.p`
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
`,y=a.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
  opacity: ${e=>e.$dimmed?.75:1};
`,b=({game:e})=>{let{state:n}=e,a=r(),o=n.era?.count??0,c=n.eons?.balance??0,l=t(n),u=f(n),d=o>0||l||s(n);return(0,p.jsxs)(m,{children:[(0,p.jsx)(i,{title:`Milestones`}),(0,p.jsxs)(h,{"aria-label":`milestones page`,children:[(0,p.jsx)(g,{"aria-label":`milestones category`,children:u.map(e=>(0,p.jsx)(_,{$reached:e.reached,"aria-label":`${e.label} milestone ${e.reached?`reached`:`not yet reached`}`,children:e.label},e.id))}),d&&(0,p.jsxs)(v,{"aria-label":`reboot status`,children:[(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,p.jsxs)(`span`,{"aria-label":`${o} reboots`,children:[(0,p.jsx)(`strong`,{children:o}),` Reboots`]}),(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,p.jsxs)(`span`,{"aria-label":`${c} kernels held`,children:[(0,p.jsx)(`strong`,{children:c}),` Kernels`]}),(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),l?(0,p.jsx)(y,{$color:a.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`}):(0,p.jsx)(y,{$color:a.color.disabled,$dimmed:!0,"aria-label":`reboot locked — requires ${1e100.toExponential(0).replace(`+`,``)} unspent Purge Points`,children:`🔒 1 Googol PP`})]})]})]})};export{b as default};