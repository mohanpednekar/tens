import{Cr as e,Jr as t,Qt as n,W as r,Z as i,Zt as a,jr as o,pa as s,ua as c,yi as l}from"./index-D1IpA4Hu.js";var u=(t,r)=>{let{milestoneTrigger:i,trigger:o}=a[r];return e(t,i??o)||!i&&n(t,r)},d=t=>{let n=u(t,`factory`),r=u(t,`reboot`),i=[{id:`byteFoundry`,label:`Compile`,reached:n||u(t,`byteFoundry`)},{id:`storage`,label:`Storage Pools`,reached:n||u(t,`storage`)},{id:`factory`,label:`Factory`,reached:n},{id:`dataLakes`,label:`Data Lake`,reached:n||u(t,`dataLakes`)},{id:`power`,label:`Power`,reached:u(t,`power`)},{id:`firstPurge`,label:`Purge`,reached:r||e(t,{kind:`lifetimePurges`,min:1}),revealed:u(t,`purge`)||u(t,`googol`)},{id:`compute`,label:`Compute`,reached:u(t,`compute`)},{id:`overflow`,label:`DeGoogoled`,reached:o(t)},{id:`reboot`,label:`Reboot`,reached:r}];return{visible:i.filter(({reached:e,revealed:t})=>e||t),hasMore:i.some(({reached:e,revealed:t})=>!e&&!t)}},f=l(),p=c.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,m=c(r)`
  gap: 0.4rem;
`,h=c.ol`
  list-style: none;
  margin: 0;
  padding: 0 0 0 1.4rem;
  position: relative;
`,g=c.li`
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
`,_=c.li`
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
`,v=c.p`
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
`,y=c.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
`,b=({game:e})=>{let{state:n}=e,r=s(),a=n.era?.count??0,o=n.eons?.balance??0,c=t(n),{visible:l,hasMore:u}=d(n);return(0,f.jsxs)(p,{children:[(0,f.jsx)(i,{title:`Milestones`}),(0,f.jsxs)(m,{"aria-label":`milestones page`,children:[(0,f.jsxs)(h,{"aria-label":`milestones category`,role:`list`,children:[l.map(e=>(0,f.jsx)(g,{"aria-label":`${e.label} milestone ${e.reached?`reached`:`not yet reached`}`,$reached:e.reached,children:e.label},e.id)),u&&(0,f.jsx)(_,{role:`listitem`,"aria-label":`More milestones to discover`})]}),a>0&&(0,f.jsxs)(v,{"aria-label":`reboot status`,children:[(0,f.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,f.jsxs)(`span`,{"aria-label":`${a} reboots`,children:[(0,f.jsx)(`strong`,{children:a}),` Reboots`]}),(0,f.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,f.jsxs)(`span`,{"aria-label":`${o} kernels held`,children:[(0,f.jsx)(`strong`,{children:o}),` Kernels`]}),c&&(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,f.jsx)(y,{$color:r.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{b as default};