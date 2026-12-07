import{t as e}from"./StatCard-CGS8pkcb.js";import{di as t,fa as n,fc as r,n as i,oc as a,ta as o,uc as s}from"./PageHeader-CtRvyoUd.js";import{M as c,N as l,j as u}from"./index-rO_UNGfs.js";var d=(e,n)=>{let{milestone:r,milestoneTrigger:i,trigger:a}=u[n];return{id:n,label:r,reached:t(e,i??a)||!i&&l(e,n)}},f=e=>{let r=d(e,`factory`),i=d(e,`byteFoundry`),a=[{...i,reached:i.reached||r.reached},r,d(e,`power`),d(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:t(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:t(e,u.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:n(e)},d(e,`reboot`)],o=a.findIndex(({reached:e})=>!e),s=a.filter(({reached:e},t)=>e||t===o);return l(e,`lastBit`)?[{id:c,label:`The Last Bit`,reached:!0},...s]:s},p=a(),m=s.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,h=s(e)`
  gap: 0.4rem;
`,g=s.ol`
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
`,_=s.li`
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
`,v=s.p`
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
`,y=s.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
  opacity: ${e=>e.$dimmed?.75:1};
`,b=({game:e})=>{let{state:t}=e,a=r(),s=t.era?.count??0,c=t.eons?.balance??0,l=o(t),u=f(t),d=s>0||l||n(t);return(0,p.jsxs)(m,{children:[(0,p.jsx)(i,{title:`Milestones`}),(0,p.jsxs)(h,{"aria-label":`milestones page`,children:[(0,p.jsx)(g,{"aria-label":`milestones category`,children:u.map(e=>(0,p.jsx)(_,{$reached:e.reached,"aria-label":`${e.label} milestone ${e.reached?`reached`:`not yet reached`}`,children:e.label},e.id))}),d&&(0,p.jsxs)(v,{"aria-label":`reboot status`,children:[(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,p.jsxs)(`span`,{"aria-label":`${s} reboots`,children:[(0,p.jsx)(`strong`,{children:s}),` Reboots`]}),(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,p.jsxs)(`span`,{"aria-label":`${c} kernels held`,children:[(0,p.jsx)(`strong`,{children:c}),` Kernels`]}),(0,p.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),l?(0,p.jsx)(y,{$color:a.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`}):(0,p.jsx)(y,{$color:a.color.disabled,$dimmed:!0,"aria-label":`reboot locked — requires ${1e100.toExponential(0).replace(`+`,``)} unspent Purge Points`,children:`🔒 1 Googol PP`})]})]})]})};export{b as default};