import{G as e,Hr as t,Kt as n,R as r,Tr as i,gr as a,li as o,qt as s,ra as c,ta as l}from"./index-CIajh_ce.js";var u=(e,t)=>{let{milestoneTrigger:r,trigger:i}=n[t];return a(e,r??i)||!r&&s(e,t)},d=e=>{let t=u(e,`factory`),n=u(e,`reboot`),r=[{id:`byteFoundry`,label:`Compile`,reached:t||u(e,`byteFoundry`)},{id:`storage`,label:`Storage Pools`,reached:t||u(e,`storage`)},{id:`factory`,label:`Factory`,reached:t},{id:`dataLakes`,label:`Data Lake`,reached:t||u(e,`dataLakes`)},{id:`power`,label:`Power`,reached:u(e,`power`)},{id:`firstPurge`,label:`Purge`,reached:n||a(e,{kind:`lifetimePurges`,min:1}),revealed:u(e,`purge`)||u(e,`googol`)},{id:`compute`,label:`Compute`,reached:u(e,`compute`)},{id:`overflow`,label:`DeGoogoled`,reached:i(e)},{id:`reboot`,label:`Reboot`,reached:n}];return{visible:r.filter(({reached:e,revealed:t})=>e||t),hasMore:r.some(({reached:e,revealed:t})=>!e&&!t)}},f=o(),p=l.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,m=l(r)`
  gap: 0.4rem;
`,h=l.ol`
  list-style: none;
  margin: 0;
  padding: 0 0 0 1.4rem;
  position: relative;
`,g=l.li`
  color: ${e=>e.$reached?e.theme.color.text:e.theme.color.textMuted};
  font-weight: 600;
  padding: 0.3rem 0;
  position: relative;

  li + &::after {
    border-left: 2px solid ${e=>e.theme.color.borderStrong};
    bottom: calc(100% - 0.55rem);
    content: '';
    height: 100%;
    left: -0.95rem;
    position: absolute;
  }

  &::before {
    background: ${e=>e.$reached?e.theme.color.good:`transparent`};
    border: 2px solid ${e=>e.$reached?e.theme.color.good:e.theme.color.textMuted};
    border-radius: 50%;
    content: '';
    height: 0.65rem;
    box-sizing: border-box;
    left: calc(-0.95rem + 1px - 0.325rem);
    position: absolute;
    top: 0.55rem;
    width: 0.65rem;
    z-index: 1;
  }
`,_=l.li`
  height: 1.65rem;
  position: relative;

  &::before {
    border-left: 2px dotted ${e=>e.theme.color.textMuted};
    content: '';
    height: 100%;
    left: -0.95rem;
    mask-image: linear-gradient(black, transparent);
    position: absolute;
  }
`,v=l.p`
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
`,y=l.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
`,b=({game:n})=>{let{state:r}=n,i=c(),a=r.era?.count??0,o=r.eons?.balance??0,s=t(r),{visible:l,hasMore:u}=d(r);return(0,f.jsxs)(p,{children:[(0,f.jsx)(e,{title:`Milestones`}),(0,f.jsxs)(m,{"aria-label":`milestones page`,children:[(0,f.jsxs)(h,{"aria-label":`milestones category`,role:`list`,children:[l.map(e=>(0,f.jsx)(g,{"aria-label":`${e.label} milestone ${e.reached?`reached`:`not yet reached`}`,$reached:e.reached,children:e.label},e.id)),u&&(0,f.jsx)(_,{role:`listitem`,"aria-label":`More milestones to discover`})]}),a>0&&(0,f.jsxs)(v,{"aria-label":`reboot status`,children:[(0,f.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,f.jsxs)(`span`,{"aria-label":`${a} reboots`,children:[(0,f.jsx)(`strong`,{children:a}),` Reboots`]}),(0,f.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,f.jsxs)(`span`,{"aria-label":`${o} kernels held`,children:[(0,f.jsx)(`strong`,{children:o}),` Kernels`]}),s&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,f.jsx)(y,{$color:i.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{b as default};