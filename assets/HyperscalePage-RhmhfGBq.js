import{Dt as e,E as t,Pt as n,Qn as r,_n as i,ci as a,or as o,si as s,ti as c,v as l,x as u,y as d}from"./index-CI_6KtzF.js";import{KernelUpgrades as f}from"./PerksPage-BGvZxA6F.js";var p=a(s(),1),m=n(),h=c.main`
  width: min(680px, calc(100% - 2rem));
  margin-inline: auto;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 1.25rem;
  display: grid;
  gap: .85rem;
`,g=c(d)`
  display: grid;
  justify-items: start;
  gap: .65rem;
  padding: 1rem;
  h2, p { margin: 0; }
  h2 { color: ${e=>e.theme.color.text}; font-size: 1.15rem; }
  p { color: ${e=>e.theme.color.textMuted}; line-height: 1.45; }
`,_=e=>`${o(e)} ${e===1?`Kernel`:`Kernels`}`;function v({game:n,rebootIntroPending:a=!1,tabletSinglePage:s=!1}){let[c,d]=(0,p.useState)(!1),{state:v,actions:y}=n,b=v.eons?.balance??0,x=v.era?.count??0,S=r(v),C=S&&!a,w=x>0||b>0,T=_(i(v));return(0,m.jsx)(u,{enabled:s&&w,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,m.jsxs)(h,{children:[(0,m.jsx)(t,{title:`Hyperscale`,icon:`☁`,children:(0,m.jsxs)(`p`,{"aria-label":`Hyperscale balances`,children:[`Era `,o(x+1),` · `,_(b),` held`]})}),(0,m.jsxs)(g,{"aria-label":`Reboot`,children:[(0,m.jsx)(`h2`,{children:`Reboot`}),(0,m.jsx)(`p`,{children:S?`Ready. Next Reboot awards ${T}.`:`${o(v.purge?.points??0)} PP held of 1 Googol PP required.`}),(0,m.jsx)(e,{type:`button`,variant:`prestige`,disabled:!C,"aria-label":C?`Reboot — open confirmation`:a?`Reboot — introduction pending`:`Reboot — requires 1 Googol unspent Purge Points`,onClick:()=>d(!0),children:`⏻ Reboot…`})]}),w?(0,m.jsx)(f,{game:n}):(0,m.jsxs)(g,{children:[(0,m.jsx)(`h2`,{children:`Hyperscalers`}),(0,m.jsx)(`p`,{children:`Spend Kernels from your first Reboot to buy Hyperscalers. They build your Factory’s Flops boost over time.`})]}),(0,m.jsxs)(l,{open:c,title:`Reboot?`,confirmLabel:`Reboot`,confirmVariant:`prestige`,cancelLabel:`Cancel`,onCancel:()=>d(!1),onConfirm:()=>{C&&y.eraAscend(),d(!1)},children:[(0,m.jsxs)(`p`,{children:[`Start a new era and gain `,T,`.`]}),(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`strong`,{children:`Resets:`}),` Live Foundry balances and disks, Factory tiers and resources, unspent PP and Purge count, Compression, and owned Flops units.`]}),(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`strong`,{children:`Keeps:`}),` Foundry upgrades that rebuild automatically, Kernels, Hyperscalers and Kernel upgrades, achievements, automation unlocks and preferences, Overflow, System log, and access to Factory and Compute.`]})]})]})})}export{v as default};