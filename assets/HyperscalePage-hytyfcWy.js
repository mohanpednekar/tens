import{Cn as e,E as t,Mt as n,fi as r,hr as i,or as a,v as o,vi as s,x as c,y as l,yi as u,zt as d}from"./index-BMRSREjs.js";import{KernelUpgrades as f}from"./PerksPage-B_IvlJps.js";var p=u(s(),1),m=d(),h=r.main`
  width: min(680px, calc(100% - 2rem));
  margin-inline: auto;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 1.25rem;
  display: grid;
  gap: .85rem;
`,g=r(l)`
  display: grid;
  justify-items: start;
  gap: .65rem;
  padding: 1rem;
  h2, p { margin: 0; }
  h2 { color: ${e=>e.theme.color.text}; font-size: 1.15rem; }
  p { color: ${e=>e.theme.color.textMuted}; line-height: 1.45; }
`,_=r(n)`
  min-block-size: 44px;
  min-inline-size: 44px;
`,v=e=>`${i(e)} ${e===1?`Kernel`:`Kernels`}`;function y({game:n,rebootIntroPending:r=!1,tabletSinglePage:s=!1}){let[l,u]=(0,p.useState)(!1),d=(0,p.useId)(),{state:y,actions:b}=n,x=y.eons?.balance??0,S=y.era?.count??0,C=a(y),w=C&&!r,T=S>0||x>0,E=v(e(y));return(0,m.jsx)(c,{enabled:s&&T,label:`Upgrade details`,placeholder:`Pick an upgrade to see its details.`,children:(0,m.jsxs)(h,{children:[(0,m.jsx)(t,{title:`Hyperscale`,icon:`☁`,children:(0,m.jsxs)(`p`,{"aria-label":`Hyperscale balances`,children:[`Era `,i(S+1),` · `,v(x),` held`]})}),C&&(0,m.jsxs)(g,{"aria-label":`Reboot`,children:[(0,m.jsx)(`h2`,{children:`Reboot`}),(0,m.jsxs)(`p`,{id:d,children:[`Ready. Next Reboot awards `,E,`.`]}),(0,m.jsx)(_,{type:`button`,variant:`prestige`,disabled:!w,"aria-describedby":d,"aria-label":w?`Reboot — open confirmation`:`Reboot — introduction pending`,onClick:()=>u(!0),children:`⏻ Reboot…`})]}),T?(0,m.jsx)(f,{game:n}):(0,m.jsxs)(g,{children:[(0,m.jsx)(`h2`,{children:`Hyperscalers`}),(0,m.jsx)(`p`,{children:`Spend Kernels from your first Reboot to buy Hyperscalers. They build your Factory’s Flops boost over time.`})]}),(0,m.jsxs)(o,{open:l&&w,title:`Reboot?`,confirmLabel:`Reboot`,confirmVariant:`prestige`,cancelLabel:`Cancel`,onCancel:()=>u(!1),onConfirm:()=>{w&&b.eraAscend(),u(!1)},children:[(0,m.jsxs)(`p`,{children:[`Start a new era and gain `,E,`.`]}),(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`strong`,{children:`Resets:`}),` Live Foundry balances and disks, Factory tiers and resources, unspent PP and Purge count, Compression, and owned Flops units.`]}),(0,m.jsxs)(`p`,{children:[(0,m.jsx)(`strong`,{children:`Keeps:`}),` Foundry upgrades that rebuild automatically, Kernels, Hyperscalers and Kernel upgrades, achievements, automation unlocks and preferences, Overflow, System log, and access to Factory and Compute.`]})]})]})})}export{y as default};