import{I as e,Mr as t,Qt as n,T as r,U as i,Ur as a,Vr as o,Xt as s,Yt as c,ca as l,mi as u,oa as d,w as f}from"./index-BiYa6_wA.js";var p=(e,r)=>{let{milestone:i,milestoneTrigger:a,trigger:o}=c[r];return{id:r,label:i,reached:t(e,a??o)||!a&&n(e,r)}},m=e=>{let r=p(e,`factory`),i=p(e,`byteFoundry`),o=[{...i,reached:i.reached||r.reached},r,p(e,`power`),p(e,`purge`),{id:`firstPurge`,label:`First Purge`,reached:t(e,{kind:`lifetimePurges`,min:1})},{id:`compute`,label:`Open Compute`,reached:t(e,c.compute.trigger)},{id:`overflow`,label:`DeGoogoled`,reached:a(e)},p(e,`reboot`)],l=o.findIndex(({reached:e})=>!e),u=o.filter(({reached:e},t)=>e||t===l);return n(e,`openingPrelude`)||n(e,`lastBit`)&&n(e,`byteFoundry`)?[{id:s,label:`The Last Bit`,reached:!0},...u]:u},h=u(),g=d.main`
  width: min(880px, calc(100% - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
  font-variant-numeric: tabular-nums;
`,_=d(e)`
  gap: 0.4rem;
`,v=d.ol`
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
`,y=d.li`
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
`,b=d.p`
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
`,x=d.span`
  color: ${e=>e.$color??e.theme.color.textMuted};
`,S=({game:e,onNavigate:t})=>{let{state:n}=e,a=l(),s=n.era?.count??0,c=n.eons?.balance??0,u=o(n),d=m(n).filter(e=>e.reached),p=f(n),S=s>0||u;return(0,h.jsxs)(g,{children:[(0,h.jsx)(i,{title:`Milestones`}),(0,h.jsx)(r,{mission:p,onShown:e.actions?.recordMissionShown,continueLabel:p?.page===`foundry`?`Go to Foundry`:`Go to Factory`,onContinue:t&&p?()=>t(p.page):void 0}),(0,h.jsxs)(_,{"aria-label":`milestones page`,children:[!d.length&&(0,h.jsx)(`span`,{children:`No completed milestones yet.`}),d.length>0&&(0,h.jsx)(v,{"aria-label":`milestones category`,role:`list`,children:d.map(e=>(0,h.jsx)(y,{"aria-label":`${e.label} milestone reached`,children:e.label},e.id))}),S&&(0,h.jsxs)(b,{"aria-label":`reboot status`,children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`⏻`}),(0,h.jsxs)(`span`,{"aria-label":`${s} reboots`,children:[(0,h.jsx)(`strong`,{children:s}),` Reboots`]}),(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsxs)(`span`,{"aria-label":`${c} kernels held`,children:[(0,h.jsx)(`strong`,{children:c}),` Kernels`]}),u&&(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,h.jsx)(x,{$color:a.color.good,"aria-label":`reboot eligible now`,children:`✅ Eligible`})]})]})]})]})};export{S as default};