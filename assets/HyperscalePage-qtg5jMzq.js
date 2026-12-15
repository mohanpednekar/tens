import{Br as e,C as t,En as n,Er as r,Fi as i,Fr as a,Ii as o,g as s,h as c,ji as l,pr as u,v as d}from"./index-DIPqV8KF.js";import{KernelUpgrades as f}from"./PerksPage-CFTFo44u.js";var p=o(i(),1),m=e(),h=l.main`
  width: min(680px, calc(100% - 2rem));
  margin-inline: auto;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 1.25rem;
  display: grid;
  gap: .85rem;
`,g=l(s)`
  display: grid;
  justify-items: start;
  gap: .65rem;
  padding: 1rem;
  h2, p { margin: 0; }
  h2 { color: ${e=>e.theme.color.text}; font-size: 1.15rem; }
  p { color: ${e=>e.theme.color.textMuted}; line-height: 1.45; }
`,_=l(a)`
  min-block-size: 44px;
  min-inline-size: 44px;
`,v=e=>`${r(e)} ${e===1?`Kernel`:`Kernels`}`;function y({game:e,rebootIntroPending:i=!1,tabletSinglePage:a=!1}){let[o,s]=(0,p.useState)(!1),l=(0,p.useId)(),{state:y,actions:b}=e,x=y.eons?.balance??0,S=y.era?.count??0,C=u(y),w=C&&!i,T=S>0||x>0,E=v(n(y));return(0,m.jsx)(d,{enabled:a&&T,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,m.jsxs)(h,{children:[(0,m.jsx)(t,{title:`Hyperscale`,icon:`☁`,children:(0,m.jsxs)(`p`,{"aria-label":`Hyperscale balances`,children:[`Era `,r(S+1),` · `,v(x),` held`]})}),C&&(0,m.jsxs)(g,{"aria-label":`Reboot`,children:[(0,m.jsx)(`h2`,{children:`Reboot`}),(0,m.jsxs)(`p`,{id:l,children:[`Ready. Next Reboot awards `,E,`.`]}),(0,m.jsx)(_,{type:`button`,variant:`prestige`,disabled:!w,"aria-describedby":l,"aria-label":w?`Reboot — open confirmation`:`Reboot — introduction pending`,onClick:()=>s(!0),children:`⏻ Reboot…`})]}),T?(0,m.jsx)(f,{game:e}):(0,m.jsxs)(g,{children:[(0,m.jsx)(`h2`,{children:`Hyperscalers`}),(0,m.jsx)(`p`,{children:`Spend Kernels from your first Reboot to buy Hyperscalers. They build your Factory’s Flops boost over time.`})]}),(0,m.jsxs)(c,{open:o&&w,title:`Reboot?`,confirmLabel:`Reboot`,confirmVariant:`prestige`,cancelLabel:`Cancel`,onCancel:()=>s(!1),onConfirm:()=>{w&&b.eraAscend(),s(!1)},children:[(0,m.jsxs)(`p`,{children:[`Start a new era and gain `,E,`.`]}),(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`strong`,{children:`Resets:`}),` Live Foundry balances and disks, Factory tiers and resources, unspent PP and Purge count, Compression, and owned Flops units.`]}),(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`strong`,{children:`Keeps:`}),` Foundry upgrades that rebuild automatically, Kernels, Hyperscalers and Kernel upgrades, achievements, automation unlocks and preferences, Overflow, System log, and access to Factory and Compute.`]})]})]})})}export{y as default};