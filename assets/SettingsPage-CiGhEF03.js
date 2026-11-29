import{Cs as e,Ts as t,Yn as n,a as r,bt as i,di as a,ht as o,n as s,o as c,pa as l,t as u,ta as d,ut as ee}from"./StatCard-BLMLsDh5.js";import{a as f,c as p,i as m,n as h,o as g,r as _,s as v}from"./index-DrFCRrwp.js";var y=t(e(),1),b=`https://mohanpednekar.github.io/tens/`,x=`${b}privacy.html`,S=`${b}terms.html`,C;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(C||={});var w=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},te=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,ne=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?te(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,ee=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),f=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new w(`"${e}" plugin is not implemented on ${c}`,C.Unimplemented)},p=t=>{let n,r=(...r)=>{let i=ee().then(i=>{let a=f(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new w(`"${e}.${t}()" is not implemented on ${c}`,C.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},m=p(`addListener`),h=p(`removeListener`),g=(e,t)=>{let n=m({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await h({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},_=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?g:m;case`removeListener`:return h;default:return p(t)}}});return r[e]=_,l.set(e,{name:e,proxy:_,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),_},n.Exception=w,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},T=(e=>e.Capacitor=ne(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),E=T.registerPlugin,D=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new T.Exception(e,C.Unimplemented)}unavailable(e=`not available`){return new T.Exception(e,C.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},O=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),k=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),A=class extends D{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=k(n).trim(),r=k(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=O(e.key),n=O(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};E(`CapacitorCookies`,{web:()=>new A});var j=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),M=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},N=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,re=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=M(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},P=class extends D{async request(e){let t=re(e,e.webFetchExtra),n=N(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await j(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};E(`CapacitorHttp`,{web:()=>new P});var F;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(F||={});var I;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(I||={});var L=class extends D{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};E(`SystemBars`,{web:()=>new L});var R=c(u)`
  gap: 0.5rem;

  h2 {
    font-size: ${e=>e.theme.type.scale.md.size};
    margin: 0;
  }

  p {
    color: ${e=>e.theme.color.textMuted};
    margin: 0;
  }
`,z=c.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
`,ie=c.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  width: 100%;
`,ae=c.input`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  flex: 1;
  font-family: ${e=>e.theme.font.body};
  font-size: 0.9rem;
  min-width: 10rem;
  padding: 0.5rem 0.65rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,B=c.p`
  color: ${e=>e.$error?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin: 0;
`,V=s(),H=c.textarea`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  font-family: monospace;
  font-size: 0.75rem;
  min-height: 6rem;
  padding: 0.5rem 0.65rem;
  resize: vertical;
  width: 100%;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,U={invalid_json:`That is not valid save JSON.`,incompatible_save:`That save is from an incompatible version.`,invalid_state:`That save could not be loaded.`},oe=({game:e})=>{let[t,n]=(0,y.useState)(``),[r,i]=(0,y.useState)(null),a=(0,y.useRef)(null),o=async()=>{let t=e.exportSaveJson();n(t);try{await navigator.clipboard.writeText(t),i({text:`Save copied to clipboard (also shown below).`})}catch{i({text:`Save shown below — copy it manually.`})}},s=()=>{let t=URL.createObjectURL(new Blob([e.exportSaveJson()],{type:`application/json`})),n=document.createElement(`a`);n.href=t,n.download=`tens-save.json`,n.click(),setTimeout(()=>URL.revokeObjectURL(t),1e3)},c=t=>{if(!t.trim())return i({error:!0,text:`Paste a save or choose a file first.`});if(!window.confirm(`Replace the active save slot with this save? Current progress in the slot is lost.`))return;let r=e.applyCloudSave(t);i(r.ok?{text:`Save imported.`}:{error:!0,text:U[r.reason]??`Import failed.`}),r.ok&&n(``)};return(0,V.jsxs)(R,{"aria-label":`manual save section`,children:[(0,V.jsx)(`h2`,{children:`Backup / Restore`}),(0,V.jsx)(H,{"aria-label":`save JSON`,onChange:e=>n(e.target.value),placeholder:`Paste save JSON here to import`,value:t}),(0,V.jsxs)(z,{children:[(0,V.jsx)(g,{onClick:o,type:`button`,children:(0,V.jsx)(v,{children:`Copy save`})}),(0,V.jsx)(g,{onClick:s,type:`button`,children:(0,V.jsx)(v,{children:`Download file`})}),(0,V.jsx)(g,{onClick:()=>a.current?.click(),type:`button`,children:(0,V.jsx)(v,{children:`Choose file…`})}),(0,V.jsx)(g,{onClick:()=>c(t),type:`button`,children:(0,V.jsx)(v,{children:`Import`})}),(0,V.jsx)(`input`,{accept:`application/json,.json`,"aria-label":`save file`,hidden:!0,onChange:async e=>{let t=e.target.files?.[0];e.target.value=``,t&&n(await t.text())},ref:a,type:`file`})]}),r&&(0,V.jsx)(B,{$error:r.error,children:r.text})]})},W=c.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  a {
    color: ${e=>e.theme.color.accent};
    border-radius: ${e=>e.theme.radius.sm};

    &:focus-visible {
      outline: 2px solid ${e=>e.theme.color.accent};
      outline-offset: 2px;
    }
  }
`,se=()=>(0,V.jsxs)(R,{"aria-label":`legal section`,children:[(0,V.jsx)(`h2`,{children:`Legal`}),(0,V.jsxs)(W,{children:[(0,V.jsx)(`a`,{href:x,rel:`noopener noreferrer`,target:`_blank`,children:`Privacy Policy`}),(0,V.jsx)(`a`,{href:S,rel:`noopener noreferrer`,target:`_blank`,children:`Terms of Use`})]})]}),G={removeAds:`Ads removed — rewards are now granted instantly. Thank you!`,supportTip:`Thank you for supporting Tens!`},ce=({service:e=m()})=>{let[t,n]=(0,y.useState)({removeAds:!1}),[r,i]=(0,y.useState)(!1),[a,o]=(0,y.useState)(null);if((0,y.useEffect)(()=>{if(!e.iapAvailable)return;let t=!0;return e.getEntitlements().then(e=>{t&&n(e)}),()=>{t=!1}},[e]),!e.iapAvailable)return null;let s=async(e,t)=>{i(!0),o(null);let r=await e();i(!1),r.entitlements&&n(r.entitlements),r.ok?o({error:!1,text:t}):r.cancelled||o({error:!0,text:`The store could not complete that. Please try again.`})};return(0,V.jsxs)(R,{"aria-label":`store section`,children:[(0,V.jsx)(`h2`,{children:`Store`}),(0,V.jsx)(`p`,{children:`Optional extras. Every part of the game stays free to play.`}),(0,V.jsxs)(z,{children:[(0,V.jsx)(g,{"aria-label":`buy remove ads`,disabled:r||t.removeAds,onClick:()=>s(()=>e.purchase(`removeAds`),G.removeAds),type:`button`,variant:`primary`,children:(0,V.jsx)(v,{children:t.removeAds?`Ads removed`:`Remove ads`})}),(0,V.jsx)(g,{"aria-label":`buy support tip`,disabled:r,onClick:()=>s(()=>e.purchase(`supportTip`),G.supportTip),type:`button`,variant:`neutral`,children:(0,V.jsx)(v,{children:`Leave a tip`})}),(0,V.jsx)(g,{"aria-label":`restore purchases`,disabled:r,onClick:()=>s(()=>e.restore(),`Purchases restored.`),type:`button`,variant:`ghost`,children:(0,V.jsx)(v,{children:`Restore purchases`})})]}),a&&(0,V.jsx)(B,{$error:a.error,children:a.text})]})},le=c.main`
  width: min(520px, calc(100vw - 2rem));
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: calc(1.25rem + env(safe-area-inset-top)) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,ue=c.header`
  color: ${e=>e.theme.color.text};
  text-align: center;

  h1 {
    margin: 0 0 0.25rem;
    font-family: ${e=>e.theme.font.display};
    font-size: 1.5rem;
    font-weight: 700;
  }
`,de=c(z)`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  padding: 0.55rem 0.65rem;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
`,fe=c.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
  flex: 1;

  strong {
    color: ${e=>e.theme.color.text};
    font-size: 0.95rem;
  }

  span {
    color: ${e=>e.theme.color.textMuted};
    font-size: 0.75rem;
  }
`,K=c.ul`
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
`,q=c.li`
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
  padding: 0.5rem 0.6rem;

  strong {
    color: ${e=>e.theme.color.text};
  }

  span {
    color: ${e=>e.theme.color.textMuted};
    font-size: 0.8rem;
  }
`,pe=c.svg`
  display: block;
  height: 64px;
  width: 100%;
`,J=c.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  margin: 0;
`,me=c.div`
  display: flex;
  flex-shrink: 0;
  gap: 0.25rem;

  & > button {
    font-size: 0.78rem;
    min-height: 1.9rem;
    padding: 0.2em 0.6em;
  }
`,he=(e,t)=>{if(!e.length)return``;let n=e.map(e=>Math.max(0,Number(e[t])||0)),r=Math.max(...n,1),i=Math.min(...n,0),a=Math.max(r-i,1);return n.map((e,t)=>{let r=n.length===1?0:t/(n.length-1)*100,o=40-(e-i)/a*40;return`${t===0?`M`:`L`}${r.toFixed(2)} ${o.toFixed(2)}`}).join(` `)},ge=c.h2`
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.textMuted};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  margin: 0.9rem 0.2rem 0.35rem;
  text-transform: uppercase;
`,_e=c.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,Y=({label:e,danger:t=!1,children:n})=>(0,V.jsxs)(`div`,{children:[(0,V.jsx)(ge,{$danger:t,children:e}),(0,V.jsx)(_e,{children:n})]}),X=c.div`
  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
  }
`,Z=r`
  align-items: center;
  background: none;
  border: 0;
  color: ${e=>e.$danger?e.theme.color.danger:e.theme.color.text};
  display: flex;
  font: inherit;
  gap: 0.65rem;
  min-height: 2.9rem;
  padding: 0.45rem 0.75rem;
  text-align: left;
  width: 100%;
`,ve=c.button`
  ${Z}
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }
`,ye=c.div`
  ${Z}
`,be=c.span`
  align-items: center;
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.sm};
  display: inline-flex;
  flex-shrink: 0;
  font-size: 0.9rem;
  height: 1.65rem;
  justify-content: center;
  width: 1.65rem;
`,Q=c.span`
  flex: 1 1 auto;
  font-weight: 500;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,xe=c.span`
  color: ${e=>e.theme.color.textMuted};
  flex-shrink: 0;
  font-size: 0.85rem;
  max-width: 45%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Se=c.span`
  color: ${e=>e.theme.color.textFaint};
  flex-shrink: 0;
  transform: rotate(${e=>e.$open?`90deg`:`0deg`});
  transition: transform 120ms ease;
`,Ce=c.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  padding: 0.6rem 0.75rem 0.75rem;

  & > section {
    background: transparent;
    border: 0;
    box-shadow: none;
    padding: 0;
  }

  & > section > h2 {
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    height: 1px;
    overflow: hidden;
    position: absolute;
    white-space: nowrap;
    width: 1px;
  }
`,$=({icon:e,label:t,value:n,danger:r=!1,inline:i,children:a})=>{let[o,s]=(0,y.useState)(!1);return i?(0,V.jsx)(X,{children:(0,V.jsxs)(ye,{$danger:r,children:[(0,V.jsx)(be,{"aria-hidden":`true`,children:e}),(0,V.jsx)(Q,{children:t}),i]})}):(0,V.jsxs)(X,{children:[(0,V.jsxs)(ve,{$danger:r,"aria-expanded":o,"aria-label":`${t} settings`,onClick:()=>s(e=>!e),type:`button`,children:[(0,V.jsx)(be,{"aria-hidden":`true`,children:e}),(0,V.jsx)(Q,{children:t}),n!=null&&n!==``&&(0,V.jsx)(xe,{children:n}),(0,V.jsx)(Se,{$open:o,"aria-hidden":`true`,children:`›`})]}),o&&(0,V.jsx)(Ce,{children:a})]})},we=({game:e,onReset:t,onResetByteFoundry:r,themePreference:s=`system`,onThemePreferenceChange:c})=>{let u=l(e.state),b=e.supporterUnlocked,[x,S]=(0,y.useState)(``),[C,w]=(0,y.useState)(null),[te,ne]=(0,y.useState)(!1),[T,E]=(0,y.useState)(!1),D=e.state.era?.count??0,O=e.state.eons?.balance??0,k=d(e.state),A=n(e.state),j=e.state.purge?.points??0,M=e=>e===1?`Kernel`:`Kernels`,N=a(e.state,{kind:`rebootReached`}),re=a(e.state,{kind:`googolReached`}),P=a(e.state,{kind:`storageUnlocked`}),F=e.state.prestigeMuseum??{history:[],pinnedIds:[]},I=new Set(F.pinnedIds??[]),L=F.history??[],H=L.filter(e=>I.has(e.id)),U=b?L:L.slice(0,1),W=t=>{t.preventDefault();let n=e.redeemUnlockCode(x);n.ok?(S(``),w({error:!1,text:n.already?`Supporter pack already unlocked.`:`Supporter pack unlocked.`})):w({error:!0,text:`That code is not valid.`})},G=t=>{let n=window.prompt(`Rename save slot`,t.name);n!=null&&e.renameSaveSlot(t.id,n)},ge=t=>{u&&t.isActive||window.confirm(h(t))&&e.clearSlot(t.id)},_e=()=>{u||window.confirm(_())&&e.eraseAllSaveProgress()},X=()=>{d(e.state)&&(e.actions.eraAscend(),E(!1))},Z=!!m().iapAvailable,ve=he(e.opsSamples??[],`money`),ye=he(e.opsSamples??[],`prestigePoints`);return(0,V.jsxs)(le,{children:[(0,V.jsx)(ue,{children:(0,V.jsx)(`h1`,{children:`Settings`})}),(0,V.jsxs)(Y,{label:`Game`,children:[!1,(0,V.jsx)($,{icon:`💛`,label:`Supporter`,value:b?`Unlocked`:`Free`,children:(0,V.jsxs)(R,{"aria-label":`supporter pack section`,children:[(0,V.jsx)(`h2`,{children:`Supporter pack`}),(0,V.jsx)(`p`,{children:`Optional extras for save slots, the System log, and Task Manager.`}),b?(0,V.jsxs)(B,{children:[`Unlocked. `,3,` save slots · System log · Task Manager.`]}):(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(J,{children:[`Free: `,1,` save slot. Unlock code (placeholder): `,(0,V.jsx)(`code`,{children:`TENS-SUPPORT`})]}),(0,V.jsxs)(ie,{onSubmit:W,children:[(0,V.jsx)(ae,{"aria-label":`supporter unlock code`,autoComplete:`off`,onChange:e=>S(e.target.value),placeholder:`Enter unlock code`,value:x}),(0,V.jsx)(g,{"aria-label":`redeem supporter unlock code`,type:`submit`,variant:`primary`,children:(0,V.jsx)(v,{children:`Redeem code`})})]})]}),C&&(0,V.jsx)(B,{$error:C.error,children:C.text})]})}),(0,V.jsx)($,{icon:`💾`,label:`Save slots`,value:e.saveSlots?.find(e=>e.isActive)?.name,children:(0,V.jsxs)(R,{"aria-label":`save slots section`,children:[(0,V.jsx)(`h2`,{children:`Save slots`}),(0,V.jsx)(`p`,{children:`Independent runs on this device. Switching saves the current slot first. Reset / Clear wipe progress only — your Supporter unlock is never removed here.`}),!1,(e.saveSlots??[]).map(t=>(0,V.jsxs)(de,{$active:t.isActive,children:[(0,V.jsxs)(fe,{children:[(0,V.jsxs)(`strong`,{children:[t.name,t.isActive?` · active`:``]}),(0,V.jsx)(`span`,{children:t.unlocked?t.isEmpty?`Empty (starts at Byte Foundry)`:`Has saved progress`:`Locked — unlock Supporter pack`})]}),t.unlocked&&(0,V.jsxs)(z,{children:[!t.isActive&&(0,V.jsx)(g,{"aria-label":`switch to ${t.name}`,disabled:!1,onClick:()=>e.switchSaveSlot(t.id),title:void 0,type:`button`,variant:`primary`,children:(0,V.jsx)(v,{children:`Play`})}),(0,V.jsx)(g,{"aria-label":`rename ${t.name}`,onClick:()=>G(t),type:`button`,variant:`neutral`,children:(0,V.jsx)(v,{children:`Rename`})}),(0,V.jsx)(g,{"aria-label":`clear ${t.name}`,disabled:u&&t.isActive,onClick:()=>ge(t),title:u&&t.isActive?`Purge first — production is frozen at 1 Googol Bytes`:`Erase this slot only (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,V.jsx)(v,{children:`Clear…`})})]})]},t.id))]})}),N&&(0,V.jsx)($,{icon:`⏻`,label:`Reboot`,value:`${O} ${M(O)}`,children:(0,V.jsxs)(R,{"aria-label":`reboot section`,children:[(0,V.jsx)(`h2`,{children:`Reboot`}),(0,V.jsx)(`p`,{children:`Voluntary meta-prestige when you hold enough unspent Purge Points — no production freeze. Awards Kernels for future upgrades.`}),(0,V.jsxs)(z,{children:[(0,V.jsx)(`span`,{children:`Reboots`}),(0,V.jsx)(`strong`,{children:D})]}),(0,V.jsxs)(z,{children:[(0,V.jsx)(`span`,{children:`Kernels`}),(0,V.jsxs)(`strong`,{children:[O,` `,M(O)]})]}),(0,V.jsx)(`p`,{children:k?`Ready — next Reboot awards ${A} ${M(A)}.`:`Requires 1 Googol PP unspent (you have ${ee(j)} PP).`}),(0,V.jsx)(g,{"aria-label":k?`Reboot — open confirmation`:`Reboot — requires 1 Googol unspent Purge Points`,disabled:!k,onClick:()=>E(!0),type:`button`,variant:`prestige`,children:(0,V.jsx)(v,{children:`⏻ Reboot…`})})]})}),re&&(0,V.jsx)($,{icon:`📜`,label:`System log`,value:b?`${L.length}`:`🔒`,children:(0,V.jsxs)(R,{"aria-label":`system log section`,children:[(0,V.jsx)(`h2`,{children:`System log`}),b?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(`p`,{children:[`Pin standout runs — display only, no bonuses. Cap `,10,` pins.`]}),H.length>0&&(0,V.jsxs)(V.Fragment,{children:[(0,V.jsx)(J,{children:`Pinned`}),(0,V.jsx)(K,{"aria-label":`pinned purge entries`,children:H.map(t=>(0,V.jsxs)(q,{children:[(0,V.jsxs)(`div`,{children:[(0,V.jsxs)(`strong`,{children:[`Purge #`,t.purgeNumber]}),(0,V.jsx)(`div`,{children:(0,V.jsxs)(`span`,{children:[`+`,t.pointsAwarded,` PP · `,i(t.moneyBits)]})})]}),(0,V.jsx)(g,{"aria-label":`unpin purge ${t.purgeNumber}`,onClick:()=>e.actions.unpinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,V.jsx)(v,{children:`Unpin`})})]},`pin-${t.id}`))})]}),(0,V.jsx)(J,{children:`Recent history`}),U.length===0?(0,V.jsx)(J,{children:`No purges recorded yet.`}):(0,V.jsx)(K,{"aria-label":`system log history`,children:U.map(t=>(0,V.jsxs)(q,{children:[(0,V.jsxs)(`div`,{children:[(0,V.jsxs)(`strong`,{children:[`Purge #`,t.purgeNumber]}),(0,V.jsx)(`div`,{children:(0,V.jsxs)(`span`,{children:[`+`,t.pointsAwarded,` PP · `,o(t.moneyBits)]})})]}),I.has(t.id)?(0,V.jsx)(g,{"aria-label":`unpin purge ${t.purgeNumber}`,onClick:()=>e.actions.unpinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,V.jsx)(v,{children:`Unpin`})}):(0,V.jsx)(g,{"aria-label":`pin purge ${t.purgeNumber}`,disabled:I.size>=10,onClick:()=>e.actions.pinMuseumEntry(t.id),type:`button`,variant:`neutral`,children:(0,V.jsx)(v,{children:`Pin`})})]},t.id))})]}):(0,V.jsxs)(J,{children:[`History still records in the background.`,` Unlock Supporter to browse past purges and pin up to 10.`,L.length>0&&` Latest: Purge #${L[0].purgeNumber} (+${L[0].pointsAwarded} PP).`]})]})}),P&&(0,V.jsx)($,{icon:`📈`,label:`Task Manager`,value:b?null:`🔒`,children:(0,V.jsxs)(R,{"aria-label":`task manager section`,children:[(0,V.jsx)(`h2`,{children:`Task Manager`}),b?(0,V.jsxs)(V.Fragment,{children:[(0,V.jsxs)(`p`,{children:[`Live session samples (not persisted). Balance: `,i(e.state.resources?.base??0),` · PP: `,e.state.purge?.points??0]}),(0,V.jsx)(J,{children:`Bits`}),(0,V.jsx)(pe,{"aria-label":`bits sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,V.jsx)(`path`,{d:ve||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})}),(0,V.jsx)(J,{children:`Purge Points`}),(0,V.jsx)(pe,{"aria-label":`purge points sparkline`,role:`img`,viewBox:`0 0 100 40`,children:(0,V.jsx)(`path`,{d:ye||`M0 40`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`})})]}):(0,V.jsx)(J,{children:`Unlock Supporter for live Bits and Purge Point sparklines.`})]})})]}),(0,V.jsxs)(Y,{label:`Data`,children:[!1,(0,V.jsx)($,{icon:`🗄`,label:`Backup / Restore`,children:(0,V.jsx)(oe,{game:e})}),Z&&(0,V.jsx)($,{icon:`🛒`,label:`Store`,children:(0,V.jsx)(ce,{})}),(0,V.jsx)($,{icon:`ℹ`,label:`About`,children:(0,V.jsxs)(R,{"aria-label":`about section`,children:[(0,V.jsx)(`h2`,{children:`About`}),(0,V.jsx)(`p`,{children:`Tens — an incremental game themed around powers of ten.`})]})}),(0,V.jsx)($,{icon:`⚖`,label:`Legal`,children:(0,V.jsx)(se,{})})]}),(0,V.jsx)(Y,{label:`Display`,children:(0,V.jsx)($,{icon:`🎨`,inline:(0,V.jsx)(me,{role:`group`,"aria-label":`theme preference`,children:[{id:`system`,label:`System`},{id:`light`,label:`Light`},{id:`dark`,label:`Dark`}].map(({id:e,label:t})=>(0,V.jsx)(g,{"aria-label":`use ${e} theme`,"aria-pressed":s===e,onClick:()=>c?.(e),type:`button`,variant:s===e?`primary`:`neutral`,children:(0,V.jsx)(v,{children:t})},e))}),label:`Theme`})}),(0,V.jsx)(Y,{danger:!0,label:`Danger zone`,children:(0,V.jsx)($,{danger:!0,icon:`⚠`,label:`Reset, Reformat, Erase…`,children:(0,V.jsxs)(R,{"aria-label":`danger zone`,children:[(0,V.jsx)(`h2`,{children:`Danger zone`}),(0,V.jsxs)(`p`,{children:[`Erase the `,(0,V.jsx)(`strong`,{children:`active`}),` save (“`,e.saveSlots?.find(e=>e.isActive)?.name??`Save 1`,`”) and start from the Byte Foundry. Other slots and your Supporter unlock stay.`]}),(0,V.jsxs)(g,{"aria-describedby":`settings-reset-description`,"aria-label":`Reset game`,disabled:u,onClick:t,title:u?`Purge first — production is frozen at 1 Googol Bytes`:`Erases the active save slot and starts over (asks for confirmation)`,type:`button`,variant:`danger`,children:[(0,V.jsx)(v,{children:`↺ Reset active save…`}),(0,V.jsx)(p,{id:`settings-reset-description`,children:`Erases the active save slot and starts over; other slots and Supporter unlock stay`})]}),(0,V.jsx)(`p`,{children:`Restart the Byte Foundry on the active save — Data Stream Capacity, Disks, Data Lakes and Compute entities. Compile, Upgrade Capacity, Upgrade Bitrate, Provision Disk and Data Lake upgrades/Cells then replay automatically up to your pre-reset highs. Byte Factory and Purge progress stay.`}),(0,V.jsxs)(g,{"aria-describedby":`settings-reset-foundry-description`,"aria-label":`Reformat Byte Foundry`,disabled:u,onClick:r,title:u?`Purge first — production is frozen at 1 Googol Bytes`:`Restarts the Foundry; Compile, Data Stream upgrades, Disks and Data Lakes replay automatically up to prior highs`,type:`button`,variant:`danger`,children:[(0,V.jsx)(v,{children:`↺ Reformat Byte Foundry…`}),(0,V.jsx)(p,{id:`settings-reset-foundry-description`,children:`Restarts Capacity, Storage, Data Lakes and Compute from scratch, then replays upgrades, Disks and Data Lakes automatically up to pre-reset highs; Byte Factory and Purge progress stay`})]}),(0,V.jsx)(`p`,{children:`Wipe every slot’s progress on this device. Does not remove the Supporter unlock.`}),(0,V.jsx)(g,{"aria-label":`Erase all save progress`,disabled:u||!1,onClick:_e,title:u?`Purge first — production is frozen at 1 Googol Bytes`:`Erases all slots but keeps Supporter unlock (asks for confirmation)`,type:`button`,variant:`danger`,children:(0,V.jsx)(v,{children:`Erase all save progress…`})})]})})}),(0,V.jsxs)(f,{cancelLabel:`Cancel`,confirmLabel:`Reboot`,confirmVariant:`prestige`,onCancel:()=>E(!1),onConfirm:X,open:T,title:`Reboot?`,children:[(0,V.jsxs)(`p`,{children:[`Awards `,A,` `,M(A),` and resets the Byte Foundry for a deep reset — Factory itself stays permanently reachable, no gate to tap back through.`]}),(0,V.jsxs)(`p`,{children:[(0,V.jsx)(`strong`,{children:`Resets:`}),` Foundry generator upgrades, Data Stream Capacity, Disks, Compute entities, Byte Factory tiers and resources, unspent PP and Purge count, Compression level, and Compute owned units.`]}),(0,V.jsxs)(`p`,{children:[(0,V.jsx)(`strong`,{children:`Keeps:`}),` automation unlocks and pause flags, Overflow mode latch, System log, Compute page reveal, Flops autobuyer unlocks, Kernels (+ award), and hyperscalers.`]})]})]})};export{we as default};