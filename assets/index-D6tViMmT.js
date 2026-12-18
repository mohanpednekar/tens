const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ChallengesPage-DaQid6Zt.js","assets/FactoryTab-BEJU5bI0.js","assets/PerksPage-DwpWdyw6.js","assets/Switch-BCcUPx40.js","assets/HyperscalePage-Cd4ob-ze.js","assets/ArenaPage-D9AaGlY6.js","assets/MinutePage-D4EB_rMq.js","assets/SettingsPage-BO_ngzQj.js"])))=>i.map(i=>d[i]);
var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function N(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function P(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,P(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),P(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=P(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=P(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return P(N(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function F(e,t,n){if(e==null)return e;var r=[],i=0;return P(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function I(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var L=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ee(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,L)}catch(e){L(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function R(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ee(R.bind(null,e))}var te={map:F,forEach:function(e,t,n){F(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return F(e,function(){t++}),t},toArray:function(e){return F(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=te,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=R,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:I}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ee,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),k=Symbol.for(`react.transitional.element`),A=Symbol.for(`react.portal`),j=Symbol.for(`react.fragment`),M=Symbol.for(`react.strict_mode`),N=Symbol.for(`react.profiler`),P=Symbol.for(`react.consumer`),F=Symbol.for(`react.context`),I=Symbol.for(`react.forward_ref`),L=Symbol.for(`react.suspense`),ee=Symbol.for(`react.suspense_list`),R=Symbol.for(`react.memo`),te=Symbol.for(`react.lazy`),ne=Symbol.for(`react.activity`),re=Symbol.for(`react.legacy_hidden`),ie=Symbol.for(`react.memo_cache_sentinel`),ae=Symbol.for(`react.view_transition`),oe=Symbol.for(`react.recoverable`),z=Symbol.iterator;function B(e){return typeof e!=`object`||!e?null:(e=z&&e[z]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case j:return`Fragment`;case N:return`Profiler`;case M:return`StrictMode`;case L:return`Suspense`;case ee:return`SuspenseList`;case ne:return`Activity`;case ae:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case A:return`Portal`;case F:return e.displayName||`Context`;case P:return(e._context.displayName||`Context`)+`.Consumer`;case I:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case R:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case te:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,V=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function U(e){return{current:e}}function pe(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function me(e,t){fe++,de[fe]=e.current,e.current=t}var he=U(null),ge=U(null),_e=U(null),ve=U(null);function ye(e,t){switch(me(_e,t),me(ge,e),me(he,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dp(t),e=fp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}pe(he),me(he,e)}function be(){pe(he),pe(ge),pe(_e)}function xe(e){var t=e.memoizedState;t!==null&&(ch._currentValue=t.memoizedState,me(ve,e)),t=he.current;var n=fp(t,e.type);t!==n&&(me(ge,e),me(he,n))}function Se(e){ge.current===e&&(pe(he),pe(ge)),ve.current===e&&(pe(ve),ch._currentValue=ue)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function De(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function Oe(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return De(e.type,!1);case 11:return De(e.type.render,!1);case 1:return De(e.type,!0);case 31:return Te(`Activity`);case 30:return Te(`ViewTransition`);default:return``}}function ke(e){try{var t=``,n=null;do t+=Oe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ae=Object.prototype.hasOwnProperty,je=t.unstable_scheduleCallback,Me=t.unstable_cancelCallback,Ne=t.unstable_shouldYield,W=t.unstable_requestPaint,Pe=t.unstable_now,Fe=t.unstable_getCurrentPriorityLevel,Ie=t.unstable_ImmediatePriority,Le=t.unstable_UserBlockingPriority,Re=t.unstable_NormalPriority,ze=t.unstable_LowPriority,Be=t.unstable_IdlePriority,Ve=t.log,He=t.unstable_setDisableYieldValue,Ue=null,We=null;function Ge(e){if(typeof Ve==`function`&&He(e),We&&typeof We.setStrictMode==`function`)try{We.setStrictMode(Ue,e)}catch{}}var Ke=Math.clz32?Math.clz32:Ye,qe=Math.log,Je=Math.LN2;function Ye(e){return e>>>=0,e===0?32:31-(qe(e)/Je|0)|0}var Xe=256,Ze=262144,Qe=4194304;function $e(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function et(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=$e(n))):i=$e(o):i=$e(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=$e(n))):i=$e(o)):i=$e(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function tt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function nt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Ke(n),i=1<<r;t|=e[r],n&=~i}return t}function rt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function it(){var e=Qe;return Qe<<=1,!(Qe&62914560)&&(Qe=4194304),e}function at(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ot(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function st(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ke(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ke(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function lt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ke(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ut(e,t){var n=t&-t;return n=n&42?1:dt(n),(n&(e.suspendedLanes|t))===0?n:0}function dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function ft(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function pt(){var e=H.p;return e===0?(e=window.event,e===void 0?32:wh(e.type)):e}function mt(e,t){var n=H.p;try{return H.p=e,t()}finally{H.p=n}}var ht=Math.random().toString(36).slice(2),gt=`__reactFiber$`+ht,_t=`__reactProps$`+ht,vt=`__reactContainer$`+ht,yt=`__reactEvents$`+ht,bt=`__reactListeners$`+ht,xt=`__reactHandles$`+ht,St=`__reactResources$`+ht,Ct=`__reactMarker$`+ht,wt=`__reactLoad$`+ht;function Tt(e){delete e[gt],delete e[_t],delete e[bt],delete e[xt]}function Et(e){var t;if(t=e[gt])return t;for(var n=e.parentNode;n;){if(t=n[vt]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pm(e);e!==null;){if(n=e[gt])return n;e=pm(e)}return t}e=n,n=e.parentNode}return null}function Dt(e){if(e=e[gt]||e[vt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ot(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function kt(e){var t=e[St];return t||=e[St]={hoistableStyles:new Map,hoistableScripts:new Map}}function At(e){e[Ct]=!0}function jt(e){e[wt]=void 0}var Mt=new Set,Nt={};function Pt(e,t){Ft(e,t),Ft(e+`Capture`,t)}function Ft(e,t){for(Nt[e]=t,e=0;e<t.length;e++)Mt.add(t[e])}var It=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Lt={},Rt={};function zt(e){return Ae.call(Rt,e)?!0:Ae.call(Lt,e)?!1:It.test(e)?Rt[e]=!0:(Lt[e]=!0,!1)}var Bt=!1;function Vt(){var e=Bt;return Bt=!1,e}function Ht(e,t,n){if(zt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Ut(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Wt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Gt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Kt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function qt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Jt(e){if(!e._valueTracker){var t=Kt(e)?`checked`:`value`;e._valueTracker=qt(e,t,``+e[t])}}function Yt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Kt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var Xt=/[\n"\\]/g;function Zt(e){return e.replace(Xt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Qt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Gt(t)):e.value!==``+Gt(t)&&(e.value=``+Gt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):en(e,Gt(n)):o===`number`&&e.value==t?en(e,Gt(e.value)):en(e,Gt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Gt(s):e.removeAttribute(`name`)}function $t(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Jt(e);return}n=n==null?``:``+Gt(n),t=t==null?n:``+Gt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Jt(e)}function en(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function tn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Gt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function nn(e,t,n){t!=null&&(t=``+Gt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Gt(n)}function rn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(le(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Gt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Jt(e)}function an(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var on=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function sn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||on.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function cn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,Bt=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(sn(e,a,r),Bt=!0)}else for(var o in t)t.hasOwnProperty(o)&&sn(e,o,t[o])}function ln(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var un=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fn(e){return dn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function pn(){}var mn=null;function hn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gn=null,_n=null;function vn(e){var t=Dt(e);if(t&&(e=t.stateNode)){var n=e[_t]||null;switch(e=t.stateNode,t.type){case`input`:if(Qt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Zt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[_t]||null;if(!a)throw Error(i(90));Qt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Yt(r)}break;case`textarea`:nn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&tn(e,!!n.multiple,t,!1)}}}var yn=!1;function bn(e,t,n){if(yn)return e(t,n);yn=!0;try{return e(t)}finally{if(yn=!1,(gn!==null||_n!==null)&&(Ld(),gn&&(t=gn,e=_n,_n=gn=null,vn(t),e)))for(t=0;t<e.length;t++)vn(e[t])}}function xn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[_t]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Sn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Cn=!1;if(Sn)try{var wn={};Object.defineProperty(wn,"passive",{get:function(){Cn=!0}}),window.addEventListener(`test`,wn,wn),window.removeEventListener(`test`,wn,wn)}catch{Cn=!1}var Tn=null,En=null,Dn=null;function On(){if(Dn)return Dn;var e,t=En,n=t.length,r,i=`value`in Tn?Tn.value:Tn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Dn=i.slice(e,1<r?1-r:void 0)}function kn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function An(){return!0}function G(){return!1}function jn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?An:G,this.isPropagationStopped=G,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=An)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=An)},persist:function(){},isPersistent:An}),t}var Mn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},K=jn(Mn),Nn=D({},Mn,{view:0,detail:0}),Pn=jn(Nn),Fn,In,Ln,q=D({},Nn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Ln&&(Ln&&e.type===`mousemove`?(Fn=e.screenX-Ln.screenX,In=e.screenY-Ln.screenY):In=Fn=0,Ln=e),Fn)},movementY:function(e){return`movementY`in e?e.movementY:In}}),Rn=jn(q),zn=jn(D({},q,{dataTransfer:0})),Bn=jn(D({},Nn,{relatedTarget:0})),Vn=jn(D({},Mn,{animationName:0,elapsedTime:0,pseudoElement:0})),Hn=jn(D({},Mn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Un=jn(D({},Mn,{data:0})),Wn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Gn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Kn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kn[e])?!!t[e]:!1}function Jn(){return qn}var Yn=jn(D({},Nn,{key:function(e){if(e.key){var t=Wn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=kn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Gn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jn,charCode:function(e){return e.type===`keypress`?kn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?kn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Xn=jn(D({},q,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Zn=jn(D({},Mn,{submitter:0})),Qn=jn(D({},Nn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jn})),$n=jn(D({},Mn,{propertyName:0,elapsedTime:0,pseudoElement:0})),er=jn(D({},q,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),tr=jn(D({},Mn,{newState:0,oldState:0,source:0})),nr=[9,13,27,32],rr=Sn&&`CompositionEvent`in window,ir=null;Sn&&`documentMode`in document&&(ir=document.documentMode);var ar=Sn&&`TextEvent`in window&&!ir,or=Sn&&(!rr||ir&&8<ir&&11>=ir),sr=` `,cr=!1;function lr(e,t){switch(e){case`keyup`:return nr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ur(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var dr=!1;function fr(e,t){switch(e){case`compositionend`:return ur(t);case`keypress`:return t.which===32?(cr=!0,sr):null;case`textInput`:return e=t.data,e===sr&&cr?null:e;default:return null}}function pr(e,t){if(dr)return e===`compositionend`||!rr&&lr(e,t)?(e=On(),Dn=En=Tn=null,dr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return or&&t.locale!==`ko`?null:t.data;default:return null}}var mr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!mr[e.type]:t===`textarea`}function gr(e,t,n,r){gn?_n?_n.push(r):_n=[r]:gn=r,t=Jf(t,`onChange`),0<t.length&&(n=new K(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var _r=null,vr=null;function yr(e){Bf(e,0)}function br(e){if(Yt(Ot(e)))return e}function xr(e,t){if(e===`change`)return t}var Sr=!1;if(Sn){var Cr;if(Sn){var wr=`oninput`in document;if(!wr){var Tr=document.createElement(`div`);Tr.setAttribute(`oninput`,`return;`),wr=typeof Tr.oninput==`function`}Cr=wr}else Cr=!1;Sr=Cr&&(!document.documentMode||9<document.documentMode)}function Er(){_r&&(_r.detachEvent(`onpropertychange`,Dr),vr=_r=null)}function Dr(e){if(e.propertyName===`value`&&br(vr)){var t=[];gr(t,vr,e,hn(e)),bn(yr,t)}}function Or(e,t,n){e===`focusin`?(Er(),_r=t,vr=n,_r.attachEvent(`onpropertychange`,Dr)):e===`focusout`&&Er()}function kr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return br(vr)}function Ar(e,t){if(e===`click`)return br(t)}function jr(e,t){if(e===`input`||e===`change`)return br(t)}function Mr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Nr=typeof Object.is==`function`?Object.is:Mr;function Pr(e,t){if(Nr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ae.call(t,i)||!Nr(e[i],t[i]))return!1}return!0}function Fr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Ir(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Lr(e,t){var n=Ir(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ir(n)}}function Rr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Rr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function zr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Fr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Fr(e.document)}return t}function Br(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Vr=Sn&&`documentMode`in document&&11>=document.documentMode,Hr=null,Ur=null,Wr=null,Gr=!1;function Kr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gr||Hr==null||Hr!==Fr(r)||(r=Hr,`selectionStart`in r&&Br(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Wr&&Pr(Wr,r)||(Wr=r,r=Jf(Ur,`onSelect`),0<r.length&&(t=new K(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Hr)))}function qr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Jr={animationend:qr(`Animation`,`AnimationEnd`),animationiteration:qr(`Animation`,`AnimationIteration`),animationstart:qr(`Animation`,`AnimationStart`),transitionrun:qr(`Transition`,`TransitionRun`),transitionstart:qr(`Transition`,`TransitionStart`),transitioncancel:qr(`Transition`,`TransitionCancel`),transitionend:qr(`Transition`,`TransitionEnd`)},Yr={},Xr={};Sn&&(Xr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Jr.animationend.animation,delete Jr.animationiteration.animation,delete Jr.animationstart.animation),`TransitionEvent`in window||delete Jr.transitionend.transition);function Zr(e){if(Yr[e])return Yr[e];if(!Jr[e])return e;var t=Jr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Xr)return Yr[e]=t[n];return e}var Qr=Zr(`animationend`),$r=Zr(`animationiteration`),ei=Zr(`animationstart`),ti=Zr(`transitionrun`),ni=Zr(`transitionstart`),ri=Zr(`transitioncancel`),ii=Zr(`transitionend`),ai=new Map,oi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);oi.push(`scrollEnd`);function si(e,t){ai.set(e,t),Pt(t,[e])}var ci=0;function li(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=vd.identifierPrefix;var n=ci++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function ui(e){if(e==null||typeof e==`string`)return e;var t=null,n=Ed;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function di(e,t){return e=ui(e),t=ui(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var fi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},pi=[],mi=0,hi=0;function gi(){for(var e=mi,t=hi=mi=0;t<e;){var n=pi[t];pi[t++]=null;var r=pi[t];pi[t++]=null;var i=pi[t];pi[t++]=null;var a=pi[t];if(pi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&bi(n,i,a)}}function _i(e,t,n,r){pi[mi++]=e,pi[mi++]=t,pi[mi++]=n,pi[mi++]=r,hi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function vi(e,t,n,r){return _i(e,t,n,r),xi(e)}function yi(e,t){return _i(e,null,null,t),xi(e)}function bi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ke(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function xi(e){if(50<Dd)throw Dd=0,Od=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Si={};function Ci(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wi(e,t,n,r){return new Ci(e,t,n,r)}function Ti(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ei(e,t){var n=e.alternate;return n===null?(n=wi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Di(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Oi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Ti(r)&&(s=1);else if(typeof r==`string`)s=Jm(e,n,he.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ne:return e=wi(31,n,t,a),e.elementType=ne,e.lanes=o,e;case j:return ki(n.children,a,o,t);case M:s=8,a|=24;break;case N:return e=wi(12,n,t,a|2),e.elementType=N,e.lanes=o,e;case L:return e=wi(13,n,t,a),e.elementType=L,e.lanes=o,e;case ee:return e=wi(19,n,t,a),e.elementType=ee,e.lanes=o,e;case re:case ae:return e=a|32,e=wi(30,n,t,e),e.elementType=ae,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case F:s=10;break e;case P:s=9;break e;case I:s=11;break e;case R:s=14;break e;case te:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=wi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function ki(e,t,n,r){return e=wi(7,e,r,t),e.lanes=n,e}function Ai(e,t,n){return e=wi(6,e,null,t),e.lanes=n,e}function ji(e){var t=wi(18,null,null,0);return t.stateNode=e,t}function Mi(e,t,n){return t=wi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ni=new WeakMap;function Pi(e,t){if(typeof e==`object`&&e){var n=Ni.get(e);return n===void 0?(t={value:e,source:t,stack:ke(t)},Ni.set(e,t),t):n}return{value:e,source:t,stack:ke(t)}}var Fi=[],Ii=0,Li=null,Ri=0,zi=[],Bi=0,Vi=null,Hi=1,Ui=``;function Wi(e,t){Fi[Ii++]=Ri,Fi[Ii++]=Li,Li=e,Ri=t}function Gi(e,t,n){zi[Bi++]=Hi,zi[Bi++]=Ui,zi[Bi++]=Vi,Vi=e;var r=Hi;e=Ui;var i=32-Ke(r)-1;r&=~(1<<i),n+=1;var a=32-Ke(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Hi=1<<32-Ke(t)+i|n<<i|r,Ui=a+e}else Hi=1<<a|n<<i|r,Ui=e}function Ki(e){e.return!==null&&(Wi(e,1),Gi(e,1,0))}function qi(e){for(;e===Li;)Li=Fi[--Ii],Fi[Ii]=null,Ri=Fi[--Ii],Fi[Ii]=null;for(;e===Vi;)Vi=zi[--Bi],zi[Bi]=null,Ui=zi[--Bi],zi[Bi]=null,Hi=zi[--Bi],zi[Bi]=null}function Ji(e,t){zi[Bi++]=Hi,zi[Bi++]=Ui,zi[Bi++]=Vi,Hi=t.id,Ui=t.overflow,Vi=e}var Yi=null,Xi=null,Zi=!1,Qi=null,$i=!1,J=Error(i(519));function ea(e){throw oa(Pi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),J}function ta(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[gt]=e,t[_t]=r,n){case`dialog`:Vf(`cancel`,t),Vf(`close`,t);break;case`iframe`:case`object`:case`embed`:Vf(`load`,t);break;case`video`:case`audio`:for(n=0;n<Rf.length;n++)Vf(Rf[n],t);break;case`source`:Vf(`error`,t);break;case`img`:case`image`:case`link`:Vf(`error`,t),Vf(`load`,t);break;case`details`:Vf(`toggle`,t);break;case`input`:Vf(`invalid`,t),$t(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Vf(`invalid`,t);break;case`textarea`:Vf(`invalid`,t),rn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Vf(`beforetoggle`,t),Vf(`toggle`,t)),r.onScroll!=null&&Vf(`scroll`,t),r.onScrollEnd!=null&&Vf(`scrollend`,t),r.onClick!=null&&(t.onclick=pn),t=!0):t=!1,t||ea(e,!0)}function na(e){for(Yi=e.return;Yi;)switch(Yi.tag){case 5:case 31:case 13:$i=!1;return;case 27:case 3:$i=!0;return;default:Yi=Yi.return}}function ra(e){if(e!==Yi)return!1;if(!Zi)return na(e),Zi=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||mp(e.type,e.memoizedProps)),n=!n),n&&Xi&&ea(e),na(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Xi=fm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Xi=fm(e)}else t===27?(t=Xi,Cp(e.type)?(e=dm,dm=null,Xi=e):Xi=t):Xi=Yi?um(e.stateNode.nextSibling):null;return!0}function ia(){Xi=Yi=null,Zi=!1}function aa(){var e=Qi;return e!==null&&(ud===null?ud=e:ud.push.apply(ud,e),Qi=null),e}function oa(e){Qi===null?Qi=[e]:Qi.push(e)}var sa=U(null),ca=null,la=null;function ua(e,t,n){me(sa,t._currentValue),t._currentValue=n}function Y(e){e._currentValue=sa.current,pe(sa)}function da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function fa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),da(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),da(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),da(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function pa(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Nr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ve.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[ch]:e.push(ch))}a=a.return}return e!==null&&fa(t,e,n,r),t.flags|=262144,e!==null}function ma(e){for(e=e.firstContext;e!==null;){if(!Nr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ha(e){ca=e,la=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ga(e){return va(ca,e)}function _a(e,t){return ca===null&&ha(e),va(e,t)}function va(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},la===null){if(e===null)throw Error(i(308));la=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else la=la.next=t;return n}var ya=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ba=t.unstable_scheduleCallback,xa=t.unstable_NormalPriority,Sa={$$typeof:F,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ca(){return{controller:new ya,data:new Map,refCount:0}}function wa(e){e.refCount--,e.refCount===0&&ba(xa,function(){e.controller.abort()})}function Ta(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ea=null;function Da(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Oa=null,ka=0,Aa=0,ja=null;function Ma(e,t){if(Oa===null){var n=Oa=[];ka=0,Aa=Nf(),ja={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ka++,t.then(Na,Na),t}function Na(){if(--ka===0&&(Ea=null,Oa!==null)){ja!==null&&(ja.status=`fulfilled`);var e=Oa;Oa=null,Aa=0,ja=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Pa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Fa=V.S;V.S=function(e,t){if(pd=Pe(),typeof t==`object`&&t&&typeof t.then==`function`&&Ma(e,t),Ea!==null)for(var n=yf;n!==null;)Ta(n,Ea),n=n.next;if(n=e.types,n!==null){for(var r=yf;r!==null;)Ta(r,n),r=r.next;if(Aa!==0){r=Ea,r===null&&(r=Ea=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Fa!==null&&Fa(e,t)};var Ia=U(null);function La(){var e=Ia.current;return e===null?Ju.pooledCache:e}function Ra(e,t){t===null?me(Ia,Ia.current):me(Ia,t.pool)}function za(){var e=La();return e===null?null:{parent:Sa._currentValue,pool:e}}var Ba=Error(i(460)),Va=Error(i(474)),Ha=Error(i(542)),Ua={then:function(){}};function Wa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ga(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(pn,pn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ja(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(pn,pn);else{if(e=Ju,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ja(e),e}throw X=t,Ba}}function Ka(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(X=e,Ba):e}}var X=null;function qa(){if(X===null)throw Error(i(459));var e=X;return X=null,e}function Ja(e){if(e===Ba||e===Ha)throw Error(i(483))}var Ya=null,Xa=0;function Za(e){var t=Xa;return Xa+=1,Ya===null&&(Ya=[]),Ga(Ya,e,t)}function Qa(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Z(e,t){throw t.$$typeof===O?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function $a(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ei(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ai(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===j?(e=d(e,t,n.props.children,r,n.key),Qa(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===te&&Ka(i)===t.type)?(t=a(t,n.props),Qa(t,n),t.return=e,t):(t=Oi(n.type,n.key,n.props,null,e.mode,r),Qa(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Mi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=ki(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ai(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case k:return n=Oi(t.type,t.key,t.props,null,e.mode,n),Qa(n,t),n.return=e,n;case A:return t=Mi(t,e.mode,n),t.return=e,t;case te:return t=Ka(t),f(e,t,n)}if(le(t)||B(t))return t=ki(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Za(t),n);if(t.$$typeof===F)return f(e,_a(e,t),n);Z(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case k:return n.key===i?l(e,t,n,r):null;case A:return n.key===i?u(e,t,n,r):null;case te:return n=Ka(n),p(e,t,n,r)}if(le(n)||B(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Za(n),r);if(n.$$typeof===F)return p(e,t,_a(e,n),r);Z(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case k:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case A:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case te:return r=Ka(r),m(e,t,n,r,i)}if(le(r)||B(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Za(r),i);if(r.$$typeof===F)return m(e,t,n,_a(t,r),i);Z(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),Zi&&Wi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return Zi&&Wi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),Zi&&Wi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),Zi&&Wi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return Zi&&Wi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),Zi&&Wi(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===j&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case k:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===j){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),Qa(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===te&&Ka(l)===r.type){n(e,r.sibling),c=a(r,o.props),Qa(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===j?(c=ki(o.props.children,e.mode,c,o.key),Qa(c,o),c.return=e,e=c):(c=Oi(o.type,o.key,o.props,null,e.mode,c),Qa(c,o),c.return=e,e=c)}return s(e);case A:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Mi(o,e.mode,c),c.return=e,e=c}return s(e);case te:return o=Ka(o),_(e,r,o,c)}if(le(o))return h(e,r,o,c);if(B(o)){if(l=B(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,Za(o),c);if(o.$$typeof===F)return _(e,r,_a(e,o),c);Z(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ai(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Xa=0;var i=_(e,t,n,r);return Ya=null,i}catch(t){if(t===Ba||t===Ha)throw t;var a=wi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var eo=$a(!0),to=$a(!1),no=!1;function ro(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function io(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ao(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Q(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,qu&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=xi(e),bi(e,null,n),t}return _i(e,r,t,n),xi(e)}function oo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}function so(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var co=!1;function lo(){if(co){var e=ja;if(e!==null)throw e}}function uo(e,t,n,r){co=!1;var i=e.updateQueue;no=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Xu&f)===f:(r&f)===f){f!==0&&f===Aa&&(co=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=D({},d,f);break e;case 2:no=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),id|=o,e.lanes=o,e.memoizedState=d}}function fo(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function po(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)fo(n[e],t)}var mo=U(null),ho=U(0);function go(e,t){e=nd,me(ho,e),me(mo,t),nd=e|t.baseLanes}function _o(){me(ho,nd),me(mo,mo.current)}function vo(){nd=ho.current,pe(mo),pe(ho)}var yo=U(null),bo=null;function xo(e){var t=e.alternate;me(Eo,Eo.current&1),me(yo,e),bo===null&&(t===null||mo.current!==null||t.memoizedState!==null)&&(bo=e)}function So(e){me(Eo,Eo.current),me(yo,e),bo===null&&(bo=e)}function Co(e){e.tag===22?(me(Eo,Eo.current),me(yo,e),bo===null&&(bo=e)):wo()}function wo(){me(Eo,Eo.current),me(yo,yo.current)}function To(e){pe(yo),bo===e&&(bo=null),pe(Eo)}var Eo=U(0);function Do(e,t){me(yo,yo.current),me(Eo,t)}function Oo(e){pe(Eo),pe(yo),bo===e&&(bo=null)}function ko(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||sm(n)||cm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ao=0,jo=null,Mo=null,No=null,Po=!1,Fo=!1,Io=!1,Lo=0,Ro=0,zo=null,Bo=0;function Vo(){throw Error(i(321))}function Ho(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Nr(e[n],t[n]))return!1;return!0}function Uo(e,t,n,r,i,a){return Ao=a,jo=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,V.H=e===null||e.memoizedState===null?oc:sc,Io=!1,a=n(r,i),Io=!1,Fo&&(a=Go(t,n,r,i)),Wo(e),a}function Wo(e){V.H=ac;var t=Mo!==null&&Mo.next!==null;if(Ao=0,No=Mo=jo=null,Po=!1,Ro=0,zo=null,t)throw Error(i(300));e===null||wc||(e=e.dependencies,e!==null&&ma(e)&&(wc=!0))}function Go(e,t,n,r){jo=e;var a=0;do{if(Fo&&(zo=null),Ro=0,Fo=!1,25<=a)throw Error(i(301));if(a+=1,No=Mo=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}V.H=cc,o=t(n,r)}while(Fo);return o}function Ko(){var e=V.H,t=e.useState()[0];return t=typeof t.then==`function`?$o(t):t,e=e.useState()[0],(Mo===null?null:Mo.memoizedState)!==e&&(jo.flags|=1024),t}function qo(){var e=Lo!==0;return Lo=0,e}function Jo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Yo(e){if(Po){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Po=!1}Ao=0,No=Mo=jo=null,Fo=!1,Ro=Lo=0,zo=null}function Xo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return No===null?jo.memoizedState=No=e:No=No.next=e,No}function Zo(){if(Mo===null){var e=jo.alternate;e=e===null?null:e.memoizedState}else e=Mo.next;var t=No===null?jo.memoizedState:No.next;if(t!==null)No=t,Mo=e;else{if(e===null)throw jo.alternate===null?Error(i(467)):Error(i(310));Mo=e,e={memoizedState:Mo.memoizedState,baseState:Mo.baseState,baseQueue:Mo.baseQueue,queue:Mo.queue,next:null},No===null?jo.memoizedState=No=e:No=No.next=e}return No}function Qo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $o(e){var t=Ro;return Ro+=1,zo===null&&(zo=[]),e=Ga(zo,e,t),t=jo,(No===null?t.memoizedState:No.next)===null&&(t=t.alternate,V.H=t===null||t.memoizedState===null?oc:sc),e}function es(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return $o(e);if(e.$$typeof===oe)return;if(e.$$typeof===F)return ga(e)}throw Error(i(438,String(e)))}function ts(e){var t=null,n=jo.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=jo.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Qo(),jo.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ie;return t.index++,n}function ns(e,t){return typeof t==`function`?t(e):t}function rs(e){return is(Zo(),Mo,e)}function is(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Ao&f)===f:(Xu&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Aa&&(d=!0);else if((Ao&p)===p){u=u.next,p===Aa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,jo.lanes|=p,id|=p;f=u.action,Io&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,jo.lanes|=f,id|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Nr(o,e.memoizedState)&&(wc=!0,d&&(n=ja,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function as(e){var t=Zo(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Nr(o,t.memoizedState)||(wc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function os(e,t,n){var r=jo,a=Zo(),o=Zi;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Nr((Mo||a).memoizedState,n);if(s&&(a.memoizedState=n,wc=!0),a=a.queue,js(ls.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||No!==null&&!!(No.memoizedState.tag&1),Es(e?9:8,{destroy:void 0},cs.bind(null,r,a,n,t),null),e){if(r.flags|=2048,Ju===null)throw Error(i(349));o||Ao&127||ss(r,t,n)}return n}function ss(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=jo.updateQueue,t===null?(t=Qo(),jo.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function cs(e,t,n,r){t.value=n,t.getSnapshot=r,us(t)&&ds(e)}function ls(e,t,n){return n(function(){us(t)&&ds(e)})}function us(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Nr(e,n)}catch{return!0}}function ds(e){var t=yi(e,2);t!==null&&Md(t,e,2)}function fs(e){var t=Xo();if(typeof e==`function`){var n=e;if(e=n(),Io){Ge(!0);try{n()}finally{Ge(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:e},t}function ps(e,t,n,r){return e.baseState=n,is(e,Mo,typeof r==`function`?r:ns)}function ms(e,t,n,r,a){if(nc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};V.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,hs(t,o)):(o.next=n.next,t.pending=n.next=o)}}function hs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=V.T,o={};o.types=a===null?null:a.types,V.T=o;try{var s=n(i,r),c=V.S;c!==null&&c(o,s),gs(e,t,s)}catch(n){vs(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),V.T=a}}else try{a=n(i,r),gs(e,t,a)}catch(n){vs(e,t,n)}}function gs(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){_s(e,t,n)},function(n){return vs(e,t,n)}):_s(e,t,n)}function _s(e,t,n){t.status=`fulfilled`,t.value=n,ys(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,hs(e,n)))}function vs(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ys(t),t=t.next;while(t!==r)}e.action=null}function ys(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function bs(e,t){return t}function xs(e,t){if(Zi){var n=Ju.formState;if(n!==null){e:{var r=jo;if(Zi){if(Xi){t:{for(var i=Xi,a=$i;i.nodeType!==8;)if(!a||(i=um(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Xi=um(i.nextSibling),r=i.data===`F!`;break e}}ea(r)}r=!1}r&&(t=n[0])}}return n=Xo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bs,lastRenderedState:t},n.queue=r,n=$s.bind(null,jo,r),r.dispatch=n,r=fs(!1),a=tc.bind(null,jo,!1,r.queue),r=Xo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=ms.bind(null,jo,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ss(e){return Cs(Zo(),Mo,e)}function Cs(e,t,n){if(t=is(e,t,bs)[0],e=rs(ns)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=$o(t)}catch(e){throw e===Ba?Ha:e}else r=t;t=Zo();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(jo.flags|=2048,Es(9,{destroy:void 0},ws.bind(null,i,n),null)),[r,a,e]}function ws(e,t){e.action=t}function Ts(e){var t=Zo(),n=Mo;if(n!==null)return Cs(t,n,e);Zo(),t=t.memoizedState,n=Zo();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Es(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=jo.updateQueue,t===null&&(t=Qo(),jo.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Ds(){return Zo().memoizedState}function Os(e,t,n,r){var i=Xo();jo.flags|=e,i.memoizedState=Es(1|t,{destroy:void 0},n,r===void 0?null:r)}function ks(e,t,n,r){var i=Zo();r=r===void 0?null:r;var a=i.memoizedState.inst;Mo!==null&&r!==null&&Ho(r,Mo.memoizedState.deps)?i.memoizedState=Es(t,a,n,r):(jo.flags|=e,i.memoizedState=Es(1|t,a,n,r))}function As(e,t){Os(8390656,8,e,t)}function js(e,t){ks(2048,8,e,t)}function Ms(e){jo.flags|=4;var t=jo.updateQueue;if(t===null)t=Qo(),jo.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ns(e){var t=Zo().memoizedState;return Ms({ref:t,nextImpl:e}),function(){if(qu&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Ps(e,t){return ks(4,2,e,t)}function Fs(e,t){return ks(4,4,e,t)}function Is(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ls(e,t,n){n=n==null?null:n.concat([e]),ks(4,4,Is.bind(null,t,e),n)}function Rs(){}function zs(e,t){var n=Zo();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Ho(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Bs(e,t){var n=Zo();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Ho(t,r[1]))return r[0];if(r=e(),Io){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r}function Vs(e,t,n){return n===void 0||Ao&0x40000000&&!(Xu&261930)?e.memoizedState=t:(e.memoizedState=n,e=Ad(),jo.lanes|=e,id|=e,n)}function Hs(e,t,n,r){return Nr(n,t)?n:mo.current===null?!(Ao&106)||Ao&0x40000000&&!(Xu&261930)?(wc=!0,e.memoizedState=n):(e=Ad(),jo.lanes|=e,id|=e,t):(e=Vs(e,n,r),Nr(e,t)||(wc=!0),e)}function Us(e,t,n,r,i){var a=H.p;H.p=a!==0&&8>a?a:8;var o=V.T,s={};s.types=o===null?null:o.types,V.T=s,tc(e,!1,t,n);try{var c=i(),l=V.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?ec(e,t,Pa(c,r),kd(e)):ec(e,t,r,kd(e))}catch(n){ec(e,t,{then:function(){},status:`rejected`,reason:n},kd())}finally{H.p=a,o!==null&&s.types!==null&&(o.types=s.types),V.T=o}}function Ws(){}function Gs(e,t,n,r){if(e.tag!==5)throw Error(i(476));Us(e,Ks(e).queue,t,ue,n===null?Ws:function(){return qs(e),n(r)})}function Ks(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function qs(e){var t=Ks(e);t.next===null&&(t=e.alternate.memoizedState),ec(e,t.next.queue,{},kd())}function Js(){return ga(ch)}function Ys(){return Zo().memoizedState}function Xs(){return Zo().memoizedState}function Zs(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kd();e=ao(n);var r=Q(t,e,n);r!==null&&(Md(r,t,n),oo(r,t,n)),t={cache:Ca()},e.payload=t;return}t=t.return}}function Qs(e,t,n){var r=kd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},nc(e)?rc(t,n):(n=vi(e,t,n,r),n!==null&&(Md(n,e,r),ic(n,t,r)))}function $s(e,t,n){ec(e,t,n,kd())}function ec(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(nc(e))rc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Nr(s,o))return _i(e,t,i,0),Ju===null&&gi(),!1}catch{}if(n=vi(e,t,i,r),n!==null)return Md(n,e,r),ic(n,t,r),!0}return!1}function tc(e,t,n,r){if(r={lane:2,revertLane:Nf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},nc(e)){if(t)throw Error(i(479))}else t=vi(e,n,r,2),t!==null&&Md(t,e,2)}function nc(e){var t=e.alternate;return e===jo||t!==null&&t===jo}function rc(e,t){Fo=Po=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ic(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}var ac={readContext:ga,use:es,useCallback:Vo,useContext:Vo,useEffect:Vo,useImperativeHandle:Vo,useLayoutEffect:Vo,useInsertionEffect:Vo,useMemo:Vo,useReducer:Vo,useRef:Vo,useState:Vo,useDebugValue:Vo,useDeferredValue:Vo,useTransition:Vo,useSyncExternalStore:Vo,useId:Vo,useHostTransitionStatus:Vo,useFormState:Vo,useActionState:Vo,useOptimistic:Vo,useMemoCache:Vo,useCacheRefresh:Vo,useEffectEvent:Vo},oc={readContext:ga,use:es,useCallback:function(e,t){return Xo().memoizedState=[e,t===void 0?null:t],e},useContext:ga,useEffect:As,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Os(4194308,4,Is.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Os(4194308,4,e,t)},useInsertionEffect:function(e,t){Os(4,2,e,t)},useMemo:function(e,t){var n=Xo();t=t===void 0?null:t;var r=e();if(Io){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Xo();if(n!==void 0){var i=n(t);if(Io){Ge(!0);try{n(t)}finally{Ge(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Qs.bind(null,jo,e),[r.memoizedState,e]},useRef:function(e){var t=Xo();return e={current:e},t.memoizedState=e},useState:function(e){e=fs(e);var t=e.queue,n=$s.bind(null,jo,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Rs,useDeferredValue:function(e,t){return Vs(Xo(),e,t)},useTransition:function(){var e=fs(!1);return e=Us.bind(null,jo,e.queue,!0,!1),Xo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=jo,a=Xo();if(Zi){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Ju===null)throw Error(i(349));Xu&127||ss(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,As(ls.bind(null,r,o,e),[e]),r.flags|=2048,Es(9,{destroy:void 0},cs.bind(null,r,o,n,t),null),n},useId:function(){var e=Xo(),t=Ju.identifierPrefix;if(Zi){var n=Ui,r=Hi;n=(r&~(1<<32-Ke(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Lo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Bo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Js,useFormState:xs,useActionState:xs,useOptimistic:function(e){var t=Xo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=tc.bind(null,jo,!0,n),n.dispatch=t,[e,t]},useMemoCache:ts,useCacheRefresh:function(){return Xo().memoizedState=Zs.bind(null,jo)},useEffectEvent:function(e){var t=Xo(),n={impl:e};return t.memoizedState=n,function(){if(qu&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},sc={readContext:ga,use:es,useCallback:zs,useContext:ga,useEffect:js,useImperativeHandle:Ls,useInsertionEffect:Ps,useLayoutEffect:Fs,useMemo:Bs,useReducer:rs,useRef:Ds,useState:function(){return rs(ns)},useDebugValue:Rs,useDeferredValue:function(e,t){return Hs(Zo(),Mo.memoizedState,e,t)},useTransition:function(){var e=rs(ns)[0],t=Zo().memoizedState;return[typeof e==`boolean`?e:$o(e),t]},useSyncExternalStore:os,useId:Ys,useHostTransitionStatus:Js,useFormState:Ss,useActionState:Ss,useOptimistic:function(e,t){return ps(Zo(),Mo,e,t)},useMemoCache:ts,useCacheRefresh:Xs,useEffectEvent:Ns},cc={readContext:ga,use:es,useCallback:zs,useContext:ga,useEffect:js,useImperativeHandle:Ls,useInsertionEffect:Ps,useLayoutEffect:Fs,useMemo:Bs,useReducer:as,useRef:Ds,useState:function(){return as(ns)},useDebugValue:Rs,useDeferredValue:function(e,t){var n=Zo();return Mo===null?Vs(n,e,t):Hs(n,Mo.memoizedState,e,t)},useTransition:function(){var e=as(ns)[0],t=Zo().memoizedState;return[typeof e==`boolean`?e:$o(e),t]},useSyncExternalStore:os,useId:Ys,useHostTransitionStatus:Js,useFormState:Ts,useActionState:Ts,useOptimistic:function(e,t){var n=Zo();return Mo===null?(n.baseState=e,[e,n.queue.dispatch]):ps(n,Mo,e,t)},useMemoCache:ts,useCacheRefresh:Xs,useEffectEvent:Ns};function lc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var uc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=kd(),i=ao(r);i.payload=t,n!=null&&(i.callback=n),t=Q(e,i,r),t!==null&&(Md(t,e,r),oo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=kd(),i=ao(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Q(e,i,r),t!==null&&(Md(t,e,r),oo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kd(),r=ao(n);r.tag=2,t!=null&&(r.callback=t),t=Q(e,r,n),t!==null&&(Md(t,e,n),oo(t,e,n))}};function dc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Pr(n,r)||!Pr(i,a):!0}function fc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&uc.enqueueReplaceState(t,t.state,null)}function pc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function mc(e){fi(e)}function hc(e){console.error(e)}function gc(e){fi(e)}function _c(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function vc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function yc(e,t,n){return n=ao(n),n.tag=3,n.payload={element:null},n.callback=function(){_c(e,t)},n}function bc(e){return e=ao(e),e.tag=3,e}function xc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){vc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){vc(t,n,r),typeof i!=`function`&&(gd===null?gd=new Set([this]):gd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Sc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&pa(t,n,a,!0),n=yo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return bo===null?Wd():n.alternate===null&&rd===0&&(rd=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Ua?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),pf(e,r,a)),!1;case 22:return n.flags|=65536,r===Ua?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),pf(e,r,a)),!1}throw Error(i(435,n.tag))}return pf(e,r,a),Wd(),!1}if(Zi)return t=yo.current,t===null?(r!==J&&(t=Error(i(423),{cause:r}),oa(Pi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Pi(r,n),a=yc(e.stateNode,r,a),so(e,a),rd!==4&&(rd=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==J&&(e=Error(i(422),{cause:r}),oa(Pi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Pi(o,n),ld===null?ld=[o]:ld.push(o),rd!==4&&(rd=2),t===null)return!0;r=Pi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=yc(n.stateNode,r,e),so(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(gd===null||!gd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=bc(a),xc(a,e,n,r),so(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Cc=Error(i(461)),wc=!1;function Tc(e,t,n,r){t.child=e===null?to(t,null,n,r):eo(t,e.child,n,r)}function Ec(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ha(t),r=Uo(e,t,n,o,a,i),s=qo(),e!==null&&!wc?(Jo(e,t,i),el(e,t,i)):(Zi&&s&&Ki(t),t.flags|=1,Tc(e,t,r,i),t.child)}function Dc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ti(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Oc(e,t,a,r,i)):(e=Oi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!tl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Pr:n,n(o,r)&&e.ref===t.ref)return el(e,t,i)}return t.flags|=1,e=Ei(a,r),e.ref=t.ref,e.return=t,t.child=e}function Oc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Pr(a,r)&&e.ref===t.ref){if(wc=!1,t.pendingProps=r=a,tl(e,i))e.flags&131072&&(wc=!0);else return t.lanes=e.lanes,el(e,t,i)}}return Ic(e,t,n,r,i)}function kc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return jc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ra(t,a===null?null:a.cachePool),a===null?_o():go(t,a),Co(t);else return r=t.lanes=536870912,jc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ra(t,null),_o(),wo()):(Ra(t,a.cachePool),go(t,a),wo(),t.memoizedState=null);return Tc(e,t,i,n),t.child}function Ac(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function jc(e,t,n,r,i){var a=La();return a=a===null?null:{parent:Sa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ra(t,null),_o(),Co(t),e!==null&&pa(e,t,r,!0),t.childLanes=i,null}function Mc(e,t){return t=Gc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Nc(e,t,n){return eo(t,e.child,null,n),e=Mc(t,t.pendingProps),e.flags|=2,To(t),t.memoizedState=null,e}function Pc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(Zi){if(r.mode===`hidden`)return e=Mc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ac(null,e);if(So(t),(e=Xi)?(e=om(e,$i),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Vi===null?null:{id:Hi,overflow:Ui},retryLane:536870912,hydrationErrors:null},n=ji(e),n.return=t,t.child=n,Yi=t,Xi=null)):e=null,e===null)throw ea(t);return t.lanes=536870912,null}return Mc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(So(t),a){if(t.flags&256)t.flags&=-257,t=Nc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(wc||pa(e,t,n,!1),a=(n&e.childLanes)!==0,wc||a){if(mo.current===null){if(r=Ju,r!==null&&(s=ut(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,yi(e,s),Md(r,e,s),Cc;Wd()}t=Nc(e,t,n)}else e=o.treeContext,Xi=um(s.nextSibling),Yi=t,Zi=!0,Qi=null,$i=!1,e!==null&&Ji(t,e),t=Mc(t,r),t.flags|=0x8001000;return t}return e=Ei(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Fc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ic(e,t,n,r,i){return ha(t),n=Uo(e,t,n,r,void 0,i),r=qo(),e!==null&&!wc?(Jo(e,t,i),el(e,t,i)):(Zi&&r&&Ki(t),t.flags|=1,Tc(e,t,n,i),t.child)}function Lc(e,t,n,r,i,a){return ha(t),t.updateQueue=null,n=Go(t,r,n,i),Wo(e),r=qo(),e!==null&&!wc?(Jo(e,t,a),el(e,t,a)):(Zi&&r&&Ki(t),t.flags|=1,Tc(e,t,n,a),t.child)}function Rc(e,t,n,r,i){if(ha(t),t.stateNode===null){var a=Si,o=n.contextType;typeof o==`object`&&o&&(a=ga(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=uc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},ro(t),o=n.contextType,a.context=typeof o==`object`&&o?ga(o):Si,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(lc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&uc.enqueueReplaceState(a,a.state,null),uo(t,r,a,i),lo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=pc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Si,typeof u==`object`&&u&&(o=ga(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&fc(t,a,r,o),no=!1;var f=t.memoizedState;a.state=f,uo(t,r,a,i),lo(),l=t.memoizedState,s||f!==l||no?(typeof d==`function`&&(lc(t,n,d,r),l=t.memoizedState),(c=no||dc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,io(e,t),o=t.memoizedProps,u=pc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Si,typeof l==`object`&&l&&(c=ga(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&fc(t,a,r,c),no=!1,f=t.memoizedState,a.state=f,uo(t,r,a,i),lo();var p=t.memoizedState;o!==d||f!==p||no||e!==null&&e.dependencies!==null&&ma(e.dependencies)?(typeof s==`function`&&(lc(t,n,s,r),p=t.memoizedState),(u=no||dc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ma(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Fc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=eo(t,e.child,null,i),t.child=eo(t,null,n,i)):Tc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=el(e,t,i),e}function zc(e,t,n,r){return ia(),t.flags|=256,Tc(e,t,n,r),t.child}var Bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vc(e){return{baseLanes:e,cachePool:za()}}function Hc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=sd),e}function Uc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Eo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(Zi){if(i?xo(t):wo(),(e=Xi)?(e=om(e,$i),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Vi===null?null:{id:Hi,overflow:Ui},retryLane:536870912,hydrationErrors:null},n=ji(e),n.return=t,t.child=n,Yi=t,Xi=null)):e=null,e===null)throw ea(t);return t.lanes=cm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(wo(),i=t.mode,a=Gc({mode:`hidden`,children:a},i),r=ki(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Vc(n),r.childLanes=Hc(e,o,n),t.memoizedState=Bc,Ac(null,r)):(xo(t),Wc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return qc(e,t,a,o,r,c,s,n)}return i?(wo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ei(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=ki(i,a,n,null),i.flags|=2):i=Ei(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Ac(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Vc(n):(a=i.cachePool,a===null?a=za():(s=Sa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Hc(e,o,n),t.memoizedState=Bc,Ac(e.child,r)):(xo(t),n=e.child,e=n.sibling,n=Ei(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Wc(e,t){return t=Gc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Gc(e,t){return e=wi(22,e,null,t),e.lanes=0,e}function Kc(e,t,n){return eo(t,e.child,null,n),e=Wc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function qc(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(xo(t),t.flags&=-257,Kc(e,t,c)):t.memoizedState===null?(wo(),o=a.fallback,s=t.mode,a=Gc({mode:`visible`,children:a.children},s),o=ki(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,eo(t,e.child,null,c),a=t.child,a.memoizedState=Vc(c),a.childLanes=Hc(e,r,c),t.memoizedState=Bc,Ac(null,a)):(wo(),t.child=e.child,t.flags|=128,null);if(xo(t),cm(o)){if(r=o.nextSibling&&o.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,oa({value:a,source:null,stack:null})),Kc(e,t,c)}if(wc||pa(e,t,c,!1),r=(c&e.childLanes)!==0,wc||r){if(mo.current!==null)return Kc(e,t,c);if(r=Ju,r!==null&&(a=ut(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,yi(e,a),Md(r,e,a),Cc;return sm(o)||Wd(),Kc(e,t,c)}return sm(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Xi=um(o.nextSibling),Yi=t,Zi=!0,Qi=null,$i=!1,e!==null&&Ji(t,e),t=Wc(t,a.children),t.flags|=0x8001000,t)}function Jc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),da(e.return,t,n)}function Yc(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ko(n)===null&&(t=e),e=e.sibling}return t}function Xc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Zc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Qc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Eo.current;if(t.flags&128)return Do(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Do(t,o),i===`backwards`&&e!==null?(Zc(e),Tc(e,t,r,n),Zc(e)):Tc(e,t,r,n),r=Zi?Ri:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Jc(e,n,t);else if(e.tag===19)Jc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=Yc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Zc(t)),Xc(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ko(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Xc(t,!0,n,null,a,r);break;case`together`:Xc(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=Yc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Xc(t,!1,i,n,a,r)}return t.child}function $c(e,t,n){var r=t.pendingProps;return ua(t,t.type,r.value),Tc(e,t,r.children,n),t.child}function el(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),id|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(pa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ei(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ei(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function tl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ma(e)))}function nl(e,t,n){switch(t.tag){case 3:ye(t,t.stateNode.containerInfo),ua(t,Sa,e.memoizedState.cache),ia();break;case 27:case 5:xe(t);break;case 4:ye(t,t.stateNode.containerInfo);break;case 10:ua(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,So(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return xo(t),t.flags|=128,null;r=pa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Uc(e,t,n):(xo(t),e=el(e,t,n),e===null?null:e.sibling)}xo(t);break;case 19:if(t.flags&128)return Qc(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(pa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return Qc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Do(t,Eo.current),r)break;return null;case 22:return t.lanes=0,kc(e,t,n,t.pendingProps);case 24:ua(t,Sa,e.memoizedState.cache)}return el(e,t,n)}function rl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)wc=!0;else{if(!tl(e,n)&&!(t.flags&128))return wc=!1,nl(e,t,n);wc=!!(e.flags&131072)}}else wc=!1,Zi&&t.flags&1048576&&Gi(t,Ri,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=Ka(t.elementType),t.type=e,typeof e==`function`)Ti(e)?(r=pc(e,r),t.tag=1,t=Rc(null,t,e,r,n)):(t.tag=0,t=Ic(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===I){t.tag=11,t=Ec(null,t,e,r,n);break e}if(a===R){t.tag=14,t=Dc(null,t,e,r,n);break e}if(a===F){t.tag=10,t.type=e,t=$c(null,t,n);break e}}throw t=ce(e)||e,Error(i(306,t,``))}}return t;case 0:return Ic(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=pc(r,t.pendingProps),Rc(e,t,r,a,n);case 3:e:{if(ye(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,io(e,t),uo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ua(t,Sa,r),r!==o.cache&&fa(t,[Sa],n,!0),lo(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=zc(e,t,r,n);break e}if(r!==a){a=Pi(Error(i(424)),t),oa(a),t=zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,Xi=um(e.firstChild),Yi=t,Zi=!0,Qi=null,$i=!0,n=to(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ia(),r===a){t=el(e,t,n);break e}Tc(e,t,r,n)}t=t.child}return t;case 26:return Fc(e,t),e===null?(n=Pm(t.type,null,t.pendingProps,null))?t.memoizedState=n:Zi||(t.stateNode=pp(t.type,t.pendingProps,_e.current,t)):t.memoizedState=Pm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&Zi&&(r=t.stateNode=gm(t.type,t.pendingProps,_e.current),Yi=t,$i=!0,a=Xi,Cp(t.type)?(dm=a,Xi=um(r.firstChild)):Xi=a),Tc(e,t,t.pendingProps.children,n),Fc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Zi&&((a=r=Xi)&&(r=im(r,t.type,t.pendingProps,$i),r===null?a=!1:(t.stateNode=r,Yi=t,Xi=um(r.firstChild),$i=!1,a=!0)),a||ea(t)),xe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,mp(a,o)?r=null:s!==null&&mp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Uo(e,t,Ko,null,null,n),ch._currentValue=a),Fc(e,t),Tc(e,t,r,n),t.child;case 6:return e===null&&Zi&&((e=n=Xi)&&(n=am(n,t.pendingProps,$i),n===null?e=!1:(t.stateNode=n,Yi=t,Xi=null,e=!0)),e||ea(t)),null;case 13:return Uc(e,t,n);case 4:return ye(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=eo(t,null,r,n):Tc(e,t,r,n),t.child;case 11:return Ec(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Fc(e,t),Tc(e,t,r,n),t.child;case 8:case 12:return Tc(e,t,t.pendingProps.children,n),t.child;case 10:return $c(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ha(t),a=ga(a),r=r(a),t.flags|=1,Tc(e,t,r,n),t.child;case 14:return Dc(e,t,t.type,t.pendingProps,n);case 15:return Oc(e,t,t.type,t.pendingProps,n);case 19:return Qc(e,t,n);case 31:return Pc(e,t,n);case 22:return kc(e,t,n,t.pendingProps);case 24:return ha(t),r=ga(Sa),e===null?(a=La(),a===null&&(a=Ju,o=Ca(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},ro(t),ua(t,Sa,a)):((e.lanes&n)!==0&&(io(e,t),uo(t,null,null,n),lo()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ua(t,Sa,r),r!==a.cache&&fa(t,[Sa],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ua(t,Sa,r))),Tc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:Zi&&Ki(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Fc(e,t),Tc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function il(e){e.flags|=4}function al(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Ym(t,r):Ym(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Vd())e.flags|=8192;else throw X=Ua,Va}}else e.flags&=-16777217}function ol(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Xm(t)){if(Vd())e.flags|=8192;else throw X=Ua,Va}}function sl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:it(),e.lanes|=t,cd|=t)}function cl(e,t){if(!Zi)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ll(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function ul(e,t,n){var r=t.pendingProps;switch(qi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return ll(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Y(Sa),be(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ra(t)?il(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,aa())),ll(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(il(t),o===null?(ll(t),al(t,a,null,r,n)):(ll(t),ol(t,o))):o?o===e.memoizedState?(ll(t),t.flags&=-16777217):(il(t),ll(t),ol(t,o)):(e=e.memoizedProps,e!==r&&il(t),ll(t),al(t,a,e,r,n)),null;case 27:if(Se(t),n=_e.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&il(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return ll(t),t.subtreeFlags&=-33554433,null}e=he.current,ra(t)?ta(t,e):(e=gm(a,r,n),t.stateNode=e,il(t))}return ll(t),t.subtreeFlags&=-33554433,null;case 5:if(Se(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&il(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return ll(t),t.subtreeFlags&=-33554433,null}if(o=he.current,ra(t))ta(t,o);else{var s=up(_e.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[gt]=t,o[_t]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,rp(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&il(t)}}return ll(t),t.subtreeFlags&=-33554433,al(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&il(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=_e.current,ra(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Yi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ea(t,!0)}else e=up(e).createTextNode(r),e[gt]=t,t.stateNode=e}return ll(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ra(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[gt]=t}else ia(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ll(t),e=!1}else n=aa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(To(t),t):(To(t),null);if(t.flags&128)throw Error(i(558))}return ll(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=ra(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[gt]=t}else ia(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ll(t),a=!1}else a=aa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(To(t),t):(To(t),null)}return To(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),sl(t,t.updateQueue),ll(t),null);case 4:return be(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,ll(t),null;case 10:return Y(t.type),ll(t),null;case 19:if(Oo(t),r=t.memoizedState,r===null)return ll(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)cl(r,!1);else{if(rd!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=ko(e),o!==null){for(t.flags|=128,cl(r,!1),e=o.updateQueue,t.updateQueue=e,sl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Di(n,e),n=n.sibling;return Do(t,Eo.current&1|2),Zi&&Wi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Pe()>md&&(t.flags|=128,a=!0,cl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=ko(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,sl(t,e),cl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!Zi)return ll(t),null}else 2*Pe()-r.renderingStartTime>md&&n!==536870912&&(t.flags|=128,a=!0,cl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Pe(),e.sibling=null,o=Eo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||Zi?Do(t,o):(n=o,me(yo,t),me(Eo,n),bo===null&&(bo=t)),Zi&&Wi(t,r.treeForkCount),e}return ll(t),null;case 22:case 23:return To(t),vo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(ll(t),t.subtreeFlags&6&&(t.flags|=8192)):ll(t),n=t.updateQueue,n!==null&&sl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&pe(Ia),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Y(Sa),ll(t),null;case 25:return null;case 30:return t.flags|=33554432,ll(t),null}throw Error(i(156,t.tag))}function dl(e,t){switch(qi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Y(Sa),be(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(To(t),t.alternate===null)throw Error(i(340));ia()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(To(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ia()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Oo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return be(),null;case 10:return Y(t.type),null;case 22:case 23:return To(t),vo(),e!==null&&pe(Ia),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Y(Sa),null;default:return null}}function fl(e,t){switch(qi(t),t.tag){case 3:Y(Sa),be();break;case 26:case 27:case 5:Se(t);break;case 4:be();break;case 31:t.memoizedState!==null&&To(t);break;case 13:To(t);break;case 19:Oo(t);break;case 10:Y(t.type);break;case 22:case 23:To(t),vo(),e!==null&&pe(Ia);break;case 24:Y(Sa)}}function pl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){ff(t,t.return,e)}}function ml(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){ff(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){ff(t,t.return,e)}}function hl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{po(t,n)}catch(t){ff(e,e.return,t)}}}function gl(e,t,n){n.props=pc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){ff(e,t,n)}}function _l(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=li(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Fp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Ip(e);h(e.child,!1,$p,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){ff(e,t,n)}}function vl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){ff(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){ff(e,t,n)}else n.current=null}}function yl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)tm(e.stateNode,t[n])}function bl(e){for(var t=e.return;t!==null&&(Cl(t)&&tm(e.stateNode,t.stateNode),!Sl(t));)t=t.return}function xl(e){for(var t=e.return;t!==null&&(Cl(t)&&nm(e.stateNode,t.stateNode),!Sl(t));)t=t.return}function Sl(e){return e.tag===5||e.tag===3||e.tag===27}function Cl(e){return e&&e.tag===7&&e.stateNode!==null}function wl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){ff(e,e.return,t)}}function Tl(e,t,n){try{var r=e.stateNode;ap(r,e.type,n,t),r[_t]=t}catch(t){ff(e,e.return,t)}}function El(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Cp(e.type)||e.tag===4}function Dl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||El(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Cp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ol(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=pn)),yl(e,r),Bt=!0;else if(i!==4&&(i===27&&(yl(e,r),r=null,Cp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ol(e,t,n,r),e=e.sibling;e!==null;)Ol(e,t,n,r),e=e.sibling}function kl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),yl(e,r),Bt=!0;else if(i!==4&&(i===27&&(yl(e,r),r=null,Cp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(kl(e,t,n,r),e=e.sibling;e!==null;)kl(e,t,n,r),e=e.sibling}function Al(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);rp(t,r,n),t[gt]=e,t[_t]=n}catch(t){ff(e,e.return,t)}}var jl=!1,Ml=null;function Nl(e){(e.tag===30||e.subtreeFlags&33554432)&&(jl=!0)}var Pl=null;function Fl(){var e=Pl;return Pl=null,e}var Il=0;function Ll(e,t,n,r,i){return Il=0,Rl(e.child,t,n,r,i)}function Rl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=kp(o);r.push(s),s.view&&(a=!0)}else a||kp(o).view&&(a=!0);jl=!0,Ep(o,Il===0?t:t+`_`+Il,n),Il++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Rl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function zl(e,t){for(;e!==null;)e.tag===5?Dp(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||zl(e.child,t),e=e.sibling}function Bl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Bl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=di(t.default,t.share),t!==`none`&&(Ll(e,n,t,null,!1)||zl(e.child,!1))}e=e.sibling}}function Vl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=li(r,n),a=di(r.default,n.paired?r.share:r.enter);a===`none`?Bl(e):Ll(e,i,a,null,!1)?(Bl(e),n.paired||t||jd(e,r.onEnter)):zl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Vl(e,t),e=e.sibling;else Bl(e)}function Hl(e){if(Ml!==null&&Ml.size!==0){var t=Ml;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=di(n.default,n.share);if(a!==`none`&&(Ll(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,jd(e,n.onShare)):zl(e.child,!1)),t.delete(r),t.size===0)break}}}Hl(e)}e=e.sibling}}}function Ul(e){if(e.tag===30){var t=e.memoizedProps,n=li(t,e.stateNode),r=Ml===null?void 0:Ml.get(n),i=di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Ll(e,n,i,null,!1)?r===void 0?jd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ml.delete(n),jd(e,t.onShare)):zl(e.child,!1)),Ml!==null&&Hl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ul(e),e=e.sibling;else Ml!==null&&Hl(e)}function Wl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=li(t,e.stateNode);t=di(t.default,t.update),e.flags&=-5,t!==`none`&&Ll(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Wl(e);e=e.sibling}}function Gl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,zl(e.child,!1))}Gl(e)}e=e.sibling}}function Kl(e){if(e.tag===30)e.stateNode.paired=null,zl(e.child,!1),Gl(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Kl(e),e=e.sibling;else Gl(e)}function ql(e){for(e=e.child;e!==null;)e.tag===30?zl(e.child,!1):e.subtreeFlags&33554432&&ql(e),e=e.sibling}function Jl(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Il<a.length){var l=a[Il],u=kp(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Ep(c,Il===0?n:n+`_`+Il,i),s&&e.flags&4||(Pl===null&&(Pl=[]),Pl.push(c,Il===0?r:r+`_`+Il,t.memoizedProps)),Il++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Jl(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function Yl(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=li(n,r),a=di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Ap)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Il=0,i=Jl(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||jd(e,n.onUpdate))}else e.subtreeFlags&33554432&&Yl(e,t);e=e.sibling}}var Xl=!1,Zl=!1,Ql=!1,$l=!1,eu=typeof WeakSet==`function`?WeakSet:Set,tu=null,nu=!1,ru=!1,iu=!1,au=!1;function ou(e,t,n){if(e=e.containerInfo,cp=_h,e=zr(e),Br(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(lp={focusedElem:e,selectionRange:r},_h=!1,n=(n&335544064)===n,tu=t,t=n?9270:1024;tu!==null;){if(e=tu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Ul(r[a]);if(e.alternate===null&&e.flags&2)n&&Nl(e),su(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Ul(r),su(n);continue}if(r!==null&&r.memoizedState!==null){n&&Nl(e),su(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,tu=r):(n&&Wl(e),su(n))}}Ml=null}function su(e){for(;tu!==null;){var t=tu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=pc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){ff(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)rm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:rm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=li(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=di(a.default,a.update),a!==`none`&&Ll(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,tu=r;break}tu=t.return}}function cu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Ou(e,n),r&4&&pl(5,n);break;case 1:if(Ou(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){ff(n,n.return,e)}else{var i=pc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){ff(n,n.return,e)}}}r&64&&hl(n),r&512&&_l(n,n.return);break;case 3:if(Ou(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{po(e,t)}catch(e){ff(n,n.return,e)}}break;case 27:t===null&&r&4&&Al(n);case 26:case 5:Ou(e,n),t===null&&r&4&&wl(n),r&512&&_l(n,n.return);break;case 12:Ou(e,n);break;case 31:Ou(e,n),r&4&&_u(e,n);break;case 13:Ou(e,n),r&4&&vu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=gf.bind(null,n),lm(e,n))));break;case 22:if(r=n.memoizedState!==null||Xl,!r){var a=t!==null&&t.memoizedState!==null||Zl;t=Xl,i=Zl,Xl=r,(Zl=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Au(e,n,r)):Ou(e,n),Xl=t,Zl=i}break;case 30:Ou(e,n),r&512&&_l(n,n.return);break;case 7:r&512&&_l(n,n.return);default:Ou(e,n)}}function lu(e,t){for(e=e.child;e!==null;)uu(e,t),e=e.sibling}function uu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){ff(e,e.return,t)}du(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,Bt=!0}catch(t){ff(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?Tp(s,!0):Tp(e.stateNode,!1)}catch(t){ff(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&lu(e,t);break;default:lu(e,t)}}function du(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:uu(n,r);break e;case 22:n.memoizedState===null&&du(n,r);break e;default:du(n,r)}}e=e.sibling}}function fu(e){var t=e.alternate;t!==null&&(e.alternate=null,fu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Tt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var pu=null,mu=!1;function hu(e,t,n){for(n=n.child;n!==null;)gu(e,t,n),n=n.sibling}function gu(e,t,n){if(We&&typeof We.onCommitFiberUnmount==`function`)try{We.onCommitFiberUnmount(Ue,n)}catch{}switch(n.tag){case 26:Zl||vl(n,t),hu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Zl&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Zl||vl(n,t),xl(n);var r=pu,i=mu;Cp(n.type)&&(pu=n.stateNode,mu=!1),hu(e,t,n),_m(n.stateNode,n.type,n.memoizedProps),pu=r,mu=i;break;case 5:Zl||vl(n,t),xl(n);case 6:if(n.tag===6&&xl(n),r=pu,i=mu,pu=null,hu(e,t,n),pu=r,mu=i,pu!==null){if(mu)try{(pu.nodeType===9?pu.body:pu.nodeName===`HTML`?pu.ownerDocument.body:pu).removeChild(n.stateNode),Bt=!0}catch(e){ff(n,t,e)}else try{pu.removeChild(n.stateNode),Bt=!0}catch(e){ff(n,t,e)}}break;case 18:pu!==null&&(mu?(e=pu,wp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Uh(e)):wp(pu,n.stateNode));break;case 4:r=pu,i=mu,pu=n.stateNode.containerInfo,mu=!0,hu(e,t,n),pu=r,mu=i;break;case 0:case 11:case 14:case 15:ml(2,n,t),Zl||ml(4,n,t),hu(e,t,n);break;case 1:Zl||(vl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&gl(n,t,r)),hu(e,t,n);break;case 21:hu(e,t,n);break;case 22:Zl=(r=Zl)||n.memoizedState!==null,hu(e,t,n),Zl=r;break;case 30:vl(n,t),hu(e,t,n);break;case 7:Zl||vl(n,t),hu(e,t,n);break;default:hu(e,t,n)}}function _u(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Uh(e)}catch(e){ff(t,t.return,e)}}}function vu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Uh(e)}catch(e){ff(t,t.return,e)}}function yu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new eu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new eu),t;default:throw Error(i(435,e.tag))}}function bu(e,t){var n=yu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=_f.bind(null,e,t);t.then(r,r)}})}function xu(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Cp(l.type)){pu=l.stateNode,mu=!1;break e}break;case 5:pu=l.stateNode,mu=!1;break e;case 3:case 4:pu=l.stateNode.containerInfo,mu=!0;break e}l=l.return}if(pu===null)throw Error(i(160));gu(s,c,o),pu=null,mu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Cu(t,e,n),t=t.sibling}var Su=null;function Cu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}xu(t,e,n),wu(e),a&4&&(ml(3,e,e.return),pl(3,e),ml(5,e,e.return));break;case 1:xu(t,e,n),wu(e),a&512&&(Zl||r===null||vl(r,r.return)),a&64&&Xl&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Su,xu(t,e,n),wu(e),a&512&&(Zl||r===null||vl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(Xl)e.stateNode=pp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Ct]||r[gt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),rp(r,t,n),r[gt]=e,At(r),t=r;break e;case`link`:if(o=Km(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),rp(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Km(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),rp(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[gt]=e,At(r),t=r}e.stateNode=t}}else Xl||qm(o,e.type,e.stateNode)}else e.stateNode=Vm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Tl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||Zl||t.parentNode.removeChild(t)):a.count--,n===null?Xl||qm(o,e.type,e.stateNode):Vm(o,n,e.memoizedProps))}break;case 27:xu(t,e,n),wu(e),a&512&&(Zl||r===null||vl(r,r.return)),r!==null&&a&4&&Tl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=Ql,Ql=!1,xu(t,e,n),Ql=o,wu(e),a&512&&(Zl||r===null||vl(r,r.return)),e.flags&32){t=e.stateNode;try{an(t,``),Bt=!0}catch(t){ff(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Tl(e,t,r===null?t:r.memoizedProps)),a&1024&&($l=!0);break;case 6:if(xu(t,e,n),wu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Bt=!0}catch(t){ff(e,e.return,t)}}break;case 3:if(Bt=!1,Gm=null,o=Su,Su=xm(t.containerInfo),xu(t,e,n),Su=o,wu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Uh(t.containerInfo)}catch(t){ff(e,e.return,t)}$l&&($l=!1,Tu(e)),Bt=!1;break;case 4:a=Ql,Ql=Xl,r=Vt(),o=Su,Su=xm(e.stateNode.containerInfo),xu(t,e,n),wu(e),Su=o,Bt&&ru&&(iu=!0),Bt=r,Ql=a;break;case 12:xu(t,e,n),wu(e);break;case 31:xu(t,e,n),wu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 13:xu(t,e,n),wu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(fd=Pe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=Xl,l=Zl,u=Ql;Xl=c||o,Ql=u||o,Zl=l||s,xu(t,e,n),Zl=l,Ql=u,Xl=c,wu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||Xl||Zl||(t=s||Zl,n=Xl,r=Zl,Xl=o||Xl,Zl=t,ku(e,2),Xl=n,Zl=r),!o&&Ql||lu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,bu(e,n))));break;case 19:xu(t,e,n),wu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 30:a&512&&(Zl||r===null||vl(r,r.return)),a=Vt(),o=ru,s=(n&335544064)===n,c=e.memoizedProps,ru=s&&di(c.default,c.update)!==`none`,xu(t,e,n),wu(e),s&&r!==null&&Bt&&(e.flags|=4),ru=o,Bt=a;break;case 21:break;case 7:a&512&&(Zl||r===null||vl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:xu(t,e,n),wu(e)}}function wu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(El(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Cl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Sl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;kl(e,Dl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(an(l,``),n.flags&=-33),kl(e,Dl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Ol(e,Dl(e),u,s);break;default:throw Error(i(161))}}catch(t){ff(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Tu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Tu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,_h=!0,t.reset(),_h=!1),e=e.sibling}}function Eu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Du(t,e),t=t.sibling;else Yl(t,!1)}function Du(e,t){var n=e.alternate;if(n===null)Vl(e,!1);else switch(e.tag){case 3:if(au=nu=!1,Fl(),Eu(t,e),!nu&&!iu){if(e=Pl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Dp(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),au=!0}Pl=null;break;case 5:Eu(t,e);break;case 4:r=nu,nu=!1,Eu(t,e),nu&&(iu=!0),nu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Eu(t,e):Vl(e,!1));break;case 30:r=nu,i=Fl(),nu=!1,Eu(t,e),nu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=li(a,o),o=li(n.memoizedProps,o);var s=di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Il=0,t=Jl(e,n,t,o,s,a,!0),Il!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(jd(e,e.memoizedProps.onUpdate),Pl=i):i!==null&&(i.push.apply(i,Pl),Pl=i),nu=e.flags&32?!0:r;break;default:Eu(t,e)}}function Ou(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)cu(e,t.alternate,t),t=t.sibling}function ku(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:ml(4,n,n.return),ku(n,r);break;case 1:vl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&gl(n,n.return,i),ku(n,r);break;case 27:r&2&&_m(n.stateNode,n.type,n.memoizedProps);case 5:vl(n,n.return),n.tag!==5&&n.tag!==27||xl(n),ku(n,r);break;case 6:xl(n);break;case 26:vl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Zl||i.parentNode.removeChild(i),ku(n,r);break;case 22:n.memoizedState===null&&ku(n,r);break;case 30:vl(n,n.return),ku(n,r);break;case 7:vl(n,n.return);default:ku(n,r)}e=e.sibling}}function Au(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Au(i,a,n),pl(4,a);break;case 1:if(Au(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){ff(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)fo(l[i],c)}catch(e){ff(r,r.return,e)}}s&&o&64&&hl(a),_l(a,a.return);break;case 27:n&2&&Al(a);case 5:a.tag!==5&&a.tag!==27||bl(a),Au(i,a,n),s&&r===null&&o&4&&wl(a),_l(a,a.return);break;case 6:bl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||Xl||qm(xm(c.ownerDocument),a.type,c),Au(i,a,n),s&&r===null&&o&4&&wl(a),_l(a,a.return);break;case 12:Au(i,a,n);break;case 31:Au(i,a,n),s&&o&4&&_u(i,a);break;case 13:Au(i,a,n),s&&o&4&&vu(i,a);break;case 22:a.memoizedState===null&&Au(i,a,n),_l(a,a.return);break;case 30:Au(i,a,n),_l(a,a.return);break;case 7:_l(a,a.return);default:Au(i,a,n)}t=t.sibling}}function ju(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&wa(n))}function Mu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&wa(e))}function Nu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Pu(e,t,n,r),t=t.sibling;else i&&ql(t)}function Pu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Kl(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Nu(e,t,n,r),a&2048&&pl(9,t);break;case 1:Nu(e,t,n,r);break;case 3:Nu(e,t,n,r),i&&au&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&wa(a)));break;case 12:if(a&2048){Nu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){ff(t,t.return,e)}}else Nu(e,t,n,r);break;case 31:case 13:Nu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&Kl(t),o._visibility&2?Nu(e,t,n,r):(o._visibility|=2,Fu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&Kl(s),o._visibility&2?Nu(e,t,n,r):Iu(e,t)),a&2048&&ju(s,t);break;case 24:Nu(e,t,n,r),a&2048&&Mu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(zl(a.child,!0),zl(t.child,!0))),Nu(e,t,n,r);break;default:Nu(e,t,n,r)}}function Fu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Fu(a,o,s,c,i),pl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Fu(a,o,s,c,i)):u._visibility&2?Fu(a,o,s,c,i):Iu(a,o),i&&l&2048&&ju(o.alternate,o);break;case 24:Fu(a,o,s,c,i),i&&l&2048&&Mu(o.alternate,o);break;default:Fu(a,o,s,c,i)}t=t.sibling}}function Iu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Iu(n,r),i&2048&&ju(r.alternate,r);break;case 24:Iu(n,r),i&2048&&Mu(r.alternate,r);break;default:Iu(n,r)}t=t.sibling}}var Lu=8192;function Ru(e,t,n){if(e.subtreeFlags&Lu)for(e=e.child;e!==null;)zu(e,t,n),e=e.sibling}function zu(e,t,n){switch(e.tag){case 26:Ru(e,t,n),e.flags&Lu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Qm(n,e)):$m(n,Su,e.memoizedState,e.memoizedProps));break;case 5:Ru(e,t,n),e.flags&Lu&&(e=e.stateNode,(t&335544128)===t&&Qm(n,e));break;case 3:case 4:var r=Su;Su=xm(e.stateNode.containerInfo),Ru(e,t,n),Su=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Lu,Lu=16777216,Ru(e,t,n),Lu=r):Ru(e,t,n));break;case 30:if((e.flags&Lu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ml===null&&(Ml=new Map),Ml.set(r,i)}Ru(e,t,n);break;default:Ru(e,t,n)}}function Bu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Vu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];tu=r,Wu(r,e)}Bu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Hu(e),e=e.sibling}function Hu(e){switch(e.tag){case 0:case 11:case 15:Vu(e),e.flags&2048&&ml(9,e,e.return);break;case 3:case 12:Vu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Uu(e)):Vu(e);break;default:Vu(e)}}function Uu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];tu=r,Wu(r,e)}Bu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ml(8,t,t.return),Uu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Uu(t));break;default:Uu(t)}e=e.sibling}}function Wu(e,t){for(;tu!==null;){var n=tu;switch(n.tag){case 0:case 11:case 15:ml(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:wa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,tu=r;else for(n=e;tu!==null;){r=tu;var i=r.sibling,a=r.return;if(fu(r),r===n){tu=null;break}if(i!==null){i.return=a,tu=i;break}tu=a}}}var Gu={getCacheForType:function(e){var t=ga(Sa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ga(Sa).controller.signal}},Ku=typeof WeakMap==`function`?WeakMap:Map,qu=0,Ju=null,Yu=null,Xu=0,Zu=0,Qu=null,$u=!1,ed=!1,td=!1,nd=0,rd=0,id=0,ad=0,od=0,sd=0,cd=0,ld=null,ud=null,dd=!1,fd=0,pd=0,md=1/0,hd=null,gd=null,_d=0,vd=null,yd=null,bd=0,xd=0,Sd=null,Cd=null,wd=null,Td=null,Ed=null,Dd=0,Od=null;function kd(){return qu&2&&Xu!==0?Xu&-Xu:V.T===null?pt():Nf()}function Ad(){if(sd===0){if(!(Xu&536870912)||Zi){var e=Ze;Ze<<=1,!(Ze&3932160)&&(Ze=262144),sd=e}else sd=536870912}return e=yo.current,e!==null&&(e.flags|=32),sd}function jd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Fp(li(e.memoizedProps,n))),Td===null&&(Td=[]),Td.push(t.bind(null,r))}}function Md(e,t,n){(e===Ju&&(Zu===2||Zu===9)||e.cancelPendingCommit!==null)&&(zd(e,0),Id(e,Xu,sd,!1)),ot(e,n),qu&2&&e===Ju||(e===Ju&&(!(qu&2)&&(ad|=n),rd===4&&Id(e,Xu,sd,!1)),Tf(e))}function Nd(e,t,n){if(qu&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||tt(e,t),a=r?qd(e,t):Gd(e,t,!0),o=r;do{if(a===0){ed&&!r&&Id(e,t,0,!1);break}if(n=e.current.alternate,o&&!Fd(n))a=Gd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=ld;var l=c.current.memoizedState.isDehydrated;if(l&&(zd(c,s).flags|=256),s=Gd(c,s,!1),s!==2&&s!==6){if(td&&!l){c.errorRecoveryDisabledLanes|=o,ad|=o,a=4;break e}o=ud,ud=a,o!==null&&(ud===null?ud=o:ud.push.apply(ud,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){zd(e,0),Id(e,t,0,!0);break}e:{switch(r=e,o=a){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Id(r,t,sd,!$u);break e;case 2:ud=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=fd+300-Pe(),10<a)){if(Id(r,t,sd,!$u),et(r,0,!0)!==0)break e;bd=t,r.timeoutHandle=_p(Pd.bind(null,r,n,ud,hd,dd,t,sd,ad,cd,$u,o,`Throttled`,-0,0),a);break e}Pd(r,n,ud,hd,dd,t,sd,ad,cd,$u,o,null,-0,0)}break}}while(1);Tf(e)}function Pd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:pn},Ml=null,zu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=rh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?fd-Pe():(a&4194048)===a?pd-Pe():0,m=th(d,m),m!==null)?(bd=a,e.cancelPendingCommit=m(ef.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Id(e,a,o,!l)):ef(e,t,a,n,r,i,o,s,c,l,u,d)}function Fd(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Nr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Id(e,t,n,r){t=nt(e,t),t&=~od,t&=~ad,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ke(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ct(e,n,t)}function Ld(){return qu&6?!0:(Ef(0,!1),!1)}function Rd(){if(Yu!==null){if(Zu===0)var e=Yu.return;else e=Yu,la=ca=null,Yo(e),Ya=null,Xa=0,e=Yu;for(;e!==null;)fl(e.alternate,e),e=e.return;Yu=null}}function zd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,vp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),bd=0,Rd(),Ju=e,Yu=n=Ei(e.current,null),Xu=t,Zu=0,Qu=null,$u=!1,ed=tt(e,t),td=!1,cd=sd=od=ad=id=rd=0,ud=ld=null,dd=!1,nd=nt(e,t),gi(),n}function Bd(e,t){jo=null,V.H=ac,t===Ba||t===Ha?(t=qa(),Zu=3):t===Va?(t=qa(),Zu=4):Zu=t===Cc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Qu=t,Yu===null&&(rd=1,_c(e,Pi(t,e.current)))}function Vd(){var e=yo.current;return e===null?!0:(Xu&4194048)===Xu?bo===null:(Xu&62914560)===Xu||Xu&536870912?e===bo:!1}function Hd(){var e=V.H;return V.H=ac,e===null?ac:e}function Ud(){var e=V.A;return V.A=Gu,e}function Wd(){rd=4,$u||(Xu&4194048)!==Xu&&yo.current!==null||(ed=!0),!(id&0x7ffffff)&&!(ad&0x7ffffff)||Ju===null||Id(Ju,Xu,sd,!1)}function Gd(e,t,n){var r=qu;qu|=2;var i=Hd(),a=Ud();(Ju!==e||Xu!==t)&&(hd=null,zd(e,t)),t=!1;var o=rd;e:do try{if(Zu!==0&&Yu!==null){var s=Yu,c=Qu;switch(Zu){case 8:Rd(),o=6;break e;case 3:case 2:case 9:case 6:yo.current===null&&(t=!0);var l=Zu;if(Zu=0,Qu=null,Zd(e,s,c,l),n&&ed){o=0;break e}break;default:l=Zu,Zu=0,Qu=null,Zd(e,s,c,l)}}Kd(),o=rd;break}catch(t){Bd(e,t)}while(1);return t&&e.shellSuspendCounter++,la=ca=null,qu=r,V.H=i,V.A=a,Yu===null&&(Ju=null,Xu=0,gi()),o}function Kd(){for(;Yu!==null;)Yd(Yu)}function qd(e,t){var n=qu;qu|=2;var r=Hd(),a=Ud();Ju!==e||Xu!==t?(hd=null,md=Pe()+500,zd(e,t)):ed=tt(e,t);e:do try{if(Zu!==0&&Yu!==null){t=Yu;var o=Qu;t:switch(Zu){case 1:Zu=0,Qu=null,Zd(e,t,o,1);break;case 2:case 9:if(Wa(o)){Zu=0,Qu=null,Xd(t);break}t=function(){Zu!==2&&Zu!==9||Ju!==e||(Zu=7),Tf(e)},o.then(t,t);break e;case 3:Zu=7;break e;case 4:Zu=5;break e;case 7:Wa(o)?(Zu=0,Qu=null,Xd(t)):(Zu=0,Qu=null,Zd(e,t,o,7));break;case 5:var s=null;switch(Yu.tag){case 26:s=Yu.memoizedState;case 5:case 27:var c=Yu;if(s?Xm(s):c.stateNode.complete){Zu=0,Qu=null;var l=c.sibling;if(l!==null)Yu=l;else{var u=c.return;u===null?Yu=null:(Yu=u,Qd(u))}break t}}Zu=0,Qu=null,Zd(e,t,o,5);break;case 6:Zu=0,Qu=null,Zd(e,t,o,6);break;case 8:Rd(),rd=6;break e;default:throw Error(i(462))}}Jd();break}catch(t){Bd(e,t)}while(1);return la=ca=null,V.H=r,V.A=a,qu=n,Yu===null?(Ju=null,Xu=0,gi(),rd):0}function Jd(){for(;Yu!==null&&!Ne();)Yd(Yu)}function Yd(e){var t=rl(e.alternate,e,nd);e.memoizedProps=e.pendingProps,t===null?Qd(e):Yu=t}function Xd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Lc(n,t,t.pendingProps,t.type,void 0,Xu);break;case 11:t=Lc(n,t,t.pendingProps,t.type.render,t.ref,Xu);break;case 5:Yo(t);var r=t;r===Yi&&(Zi?(na(r),r.tag===5&&r.stateNode!=null&&(Xi=r.stateNode)):(na(r),Zi=!0));default:fl(n,t),t=Yu=Di(t,nd),t=rl(n,t,nd)}e.memoizedProps=e.pendingProps,t===null?Qd(e):Yu=t}function Zd(e,t,n,r){la=ca=null,Yo(t),Ya=null,Xa=0;var i=t.return;try{if(Sc(e,i,t,n,Xu)){rd=1,_c(e,Pi(n,e.current)),Yu=null;return}}catch(t){if(i!==null)throw Yu=i,t;rd=1,_c(e,Pi(n,e.current)),Yu=null;return}t.flags&32768?(Zi||r===1?e=!0:ed||Xu&536870912?e=!1:($u=e=!0,(r===2||r===9||r===3||r===6)&&(r=yo.current,r!==null&&r.tag===13&&(r.flags|=16384))),$d(t,e)):Qd(t)}function Qd(e){var t=e;do{if(t.flags&32768){$d(t,$u);return}e=t.return;var n=ul(t.alternate,t,nd);if(n!==null){Yu=n;return}if(t=t.sibling,t!==null){Yu=t;return}Yu=t=e}while(t!==null);rd===0&&(rd=5)}function $d(e,t){do{var n=dl(e.alternate,e);if(n!==null){n.flags&=32767,Yu=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Yu=e;return}Yu=e=n}while(e!==null);rd=6,Yu=null}function ef(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do lf();while(_d!==0);if(qu&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===Ju&&(Yu=Ju=null,Xu=0),yd=t,vd=e,bd=n,Sd=a,Cd=r,tf(e,t,n,s,c,l,f)}}function tf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(xd=s,s|=hi,st(e,n,s,r,i,a),Td=null,(n&335544064)===n?(Ed=Da(e),r=10262):(Ed=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,vf(Re,function(){return uf(),null})):(e.callbackNode=null,e.callbackPriority=0),jl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=V.T,V.T=null,i=H.p,H.p=2,a=qu,qu|=4;try{ou(e,t,n)}finally{qu=a,H.p=i,V.T=r}}_d=1,jl?wd=Np(o,e.containerInfo,Ed,af,of,rf,sf,uf,nf,null,null):(af(),of(),sf())}function nf(e){_d!==0&&(0,vd.onRecoverableError)(e,{componentStack:null})}function rf(){_d===3&&(_d=0,Du(yd,vd),_d=4)}function af(){if(_d===1){_d=0;var e=vd,t=yd,n=bd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=V.T,V.T=null;var i=H.p;H.p=2;var a=qu;qu|=4;try{ru=iu=!1,Cu(t,e,n),n=lp;var o=zr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Rr(s.ownerDocument.documentElement,s)){if(c!==null&&Br(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Lr(s,h),v=Lr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}_h=!!cp,lp=cp=null}finally{qu=a,H.p=i,V.T=r}}e.current=t,_d=2}}function of(){if(_d===2){_d=0;var e=vd,t=yd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=V.T,V.T=null;var r=H.p;H.p=2;var i=qu;qu|=4;try{cu(e,t.alternate,t)}finally{qu=i,H.p=r,V.T=n}}_d=3}}function sf(){if(_d===4||_d===3){_d=0;var e=wd;wd=null,W();var t=vd,n=yd,r=bd,i=Cd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?_d=5:(_d=0,yd=vd=null,cf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(gd=null),ft(r),n=n.stateNode,We&&typeof We.onCommitFiberRoot==`function`)try{We.onCommitFiberRoot(Ue,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=V.T,a=H.p,H.p=2,V.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{V.T=n,H.p=a}}if(i=Td,o=Ed,Ed=null,i!==null&&(Td=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);bd&3&&lf(),Tf(t),a=t.pendingLanes,r&261930&&a&42?t===Od?Dd++:(Dd=0,Od=t):(Dd=0,Od=null),Ef(0,!1)}}function cf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,wa(t)))}function lf(){return wd!==null&&(wd.skipTransition(),wd=null),af(),of(),sf(),uf()}function uf(){if(_d!==5)return!1;var e=vd,t=xd;xd=0;var n=ft(bd),r=V.T,a=H.p;try{H.p=32>n?32:n,V.T=null,n=Sd,Sd=null;var o=vd,s=bd;if(_d=0,yd=vd=null,bd=0,qu&6)throw Error(i(331));var c=qu;if(qu|=4,Hu(o.current),Pu(o,o.current,s,n),qu=c,Ef(0,!1),We&&typeof We.onPostCommitFiberRoot==`function`)try{We.onPostCommitFiberRoot(Ue,o)}catch{}return!0}finally{H.p=a,V.T=r,cf(e,t)}}function df(e,t,n){t=Pi(n,t),t=yc(e.stateNode,t,2),e=Q(e,t,2),e!==null&&(ot(e,2),Tf(e))}function ff(e,t,n){if(e.tag===3)df(e,e,n);else for(;t!==null;){if(t.tag===3){df(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(gd===null||!gd.has(r))){e=Pi(n,e),n=bc(2),r=Q(t,n,2),r!==null&&(xc(n,r,t,e),ot(r,2),Tf(r));break}}t=t.return}}function pf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ku;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(td=!0,i.add(n),e=mf.bind(null,e,t,n),t.then(e,e))}function mf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ju===e&&(Xu&n)===n&&(rd===4||rd===3&&(Xu&62914560)===Xu&&300>Pe()-fd?qu&2?od|=n:zd(e,0):od|=n,cd===Xu&&(cd=0)),Tf(e)}function hf(e,t){t===0&&(t=it()),e=yi(e,t),e!==null&&(ot(e,t),Tf(e))}function gf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hf(e,n)}function _f(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),hf(e,n)}function vf(e,t){return je(e,t)}var yf=null,bf=null,xf=!1,Sf=!1,Cf=!1,wf=0;function Tf(e){e!==bf&&e.next===null&&(bf===null?yf=bf=e:bf=bf.next=e),Sf=!0,xf||(xf=!0,Mf())}function Ef(e,t){if(!Cf&&Sf){Cf=!0;do for(var n=!1,r=yf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ke(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,jf(r,a))}else a=Xu,a=et(r,r===Ju?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||tt(r,a)||(n=!0,jf(r,a))}r=r.next}while(n);Cf=!1}}function Df(){Of()}function Of(){Sf=xf=!1;var e=0;wf!==0&&gp()&&(e=wf);for(var t=Pe(),n=null,r=yf;r!==null;){var i=r.next,a=kf(r,t);a===0?(r.next=null,n===null?yf=i:n.next=i,i===null&&(bf=n)):(n=r,(e!==0||a&3)&&(Sf=!0)),r=i}_d!==0&&_d!==5||Ef(e,!1),wf!==0&&(wf=0)}function kf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ke(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=rt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Ju,n=Xu,n=et(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Zu===2||Zu===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||tt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Me(r),ft(n)){case 2:case 8:n=Le;break;case 32:n=Re;break;case 268435456:n=Be;break;default:n=Re}return r=Af.bind(null,e),n=je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Me(r),e.callbackPriority=2,e.callbackNode=null,2}function Af(e,t){if(_d!==0&&_d!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(lf()&&e.callbackNode!==n)return null;var r=Xu;return r=et(e,e===Ju?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Nd(e,r,t),kf(e,Pe()),e.callbackNode!=null&&e.callbackNode===n?Af.bind(null,e):null)}function jf(e,t){if(lf())return null;Nd(e,t,!0)}function Mf(){xp(function(){qu&6?je(Ie,Df):Of()})}function Nf(){if(wf===0){var e=Aa;e===0&&(e=Xe,Xe<<=1,!(Xe&261888)&&(Xe=256)),wf=e}return wf}function Pf(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:fn(e)}function Ff(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Pf((i[_t]||null).action),o=r.submitter;o&&(t=(t=o[_t]||null)?Pf(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new K(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(wf!==0){var e=new FormData(i,o);Gs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Gs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var If=0;If<oi.length;If++){var Lf=oi[If];si(Lf.toLowerCase(),`on`+(Lf[0].toUpperCase()+Lf.slice(1)))}si(Qr,`onAnimationEnd`),si($r,`onAnimationIteration`),si(ei,`onAnimationStart`),si(`dblclick`,`onDoubleClick`),si(`focusin`,`onFocus`),si(`focusout`,`onBlur`),si(ti,`onTransitionRun`),si(ni,`onTransitionStart`),si(ri,`onTransitionCancel`),si(ii,`onTransitionEnd`),Ft(`onMouseEnter`,[`mouseout`,`mouseover`]),Ft(`onMouseLeave`,[`mouseout`,`mouseover`]),Ft(`onPointerEnter`,[`pointerout`,`pointerover`]),Ft(`onPointerLeave`,[`pointerout`,`pointerover`]),Pt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Pt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Pt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Pt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Pt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Pt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Rf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),zf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Rf));function Bf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){fi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){fi(e)}i.currentTarget=null,a=c}}}}function Vf(e,t){var n=t[yt];n===void 0&&(n=t[yt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Mt.forEach(function(t){t!==`selectionchange`&&(zf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(wh(t)){case 2:var i=vh;break;case 8:i=yh;break;default:i=bh}n=i.bind(null,t,n,e),i=void 0,!Cn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Et(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}bn(function(){var r=a,i=hn(n),s=[];e:{var c=ai.get(e);if(c!==void 0){var l=K,u=e;switch(e){case`keypress`:if(kn(n)===0)break e;case`keydown`:case`keyup`:l=Yn;break;case`focusin`:u=`focus`,l=Bn;break;case`focusout`:u=`blur`,l=Bn;break;case`beforeblur`:case`afterblur`:l=Bn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Rn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Qn;break;case Qr:case $r:case ei:l=Vn;break;case ii:l=$n;break;case`scroll`:case`scrollend`:l=Pn;break;case`wheel`:l=er;break;case`copy`:case`cut`:case`paste`:l=Hn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Xn;break;case`submit`:l=Zn;break;case`toggle`:case`beforetoggle`:l=tr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=xn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==mn&&(u=n.relatedTarget||n.fromElement)&&(Et(u)||u[vt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Et(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Rn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Xn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Ot(c),h=l==null?u:Ot(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Et(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?E(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Ot(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=xr;else if(hr(c)){if(Sr)_=jr;else{_=kr;var v=Or}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&ln(r.elementType)&&(_=xr):_=Ar;if(_&&=_(e,r)){gr(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Ot(r):window,e){case`focusin`:(hr(v)||v.contentEditable===`true`)&&(Hr=v,Ur=r,Wr=null);break;case`focusout`:Wr=Ur=Hr=null;break;case`mousedown`:Gr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Gr=!1,Kr(s,n,i);break;case`selectionchange`:if(Vr)break;case`keydown`:case`keyup`:Kr(s,n,i)}var y;if(rr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else dr?lr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(or&&n.locale!==`ko`&&(dr||b!==`onCompositionStart`?b===`onCompositionEnd`&&dr&&(y=On()):(Tn=i,En=`value`in Tn?Tn.value:Tn.textContent,dr=!0)),v=Jf(r,b),0<v.length&&(b=new Un(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=ur(n),y!==null&&(b.data=y)))),(y=ar?fr(e,n):pr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Un(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),Ff(s,e,r,n,i)}Bf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=xn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=xn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=xn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=xn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function tp(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||an(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&an(e,``+r);else return;break;case`className`:Ut(e,`class`,r);break;case`tabIndex`:Ut(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Ut(e,n,r);break;case`style`:cn(e,r,o);return;case`data`:if(t!==`object`){Ut(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&tp(e,t,`name`,a.name,a,null),tp(e,t,`formEncType`,a.formEncType,a,null),tp(e,t,`formMethod`,a.formMethod,a,null),tp(e,t,`formTarget`,a.formTarget,a,null)):(tp(e,t,`encType`,a.encType,a,null),tp(e,t,`method`,a.method,a,null),tp(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=pn);return;case`onScroll`:r!=null&&Vf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Vf(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=fn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Vf(`beforetoggle`,e),Vf(`toggle`,e),Ht(e,`popover`,r);break;case`xlinkActuate`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Ht(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=un.get(n)||n,Ht(e,n,r);else return}Bt=!0}function np(e,t,n,r,a,o){switch(n){case`style`:cn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)an(e,r);else if(typeof r==`number`||typeof r==`bigint`)an(e,``+r);else return;break;case`onScroll`:r!=null&&Vf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Vf(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=pn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Nt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[_t]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}Bt=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Ht(e,n,r)}return}Bt=!0}function rp(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Vf(`error`,e),Vf(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:tp(e,t,o,s,n,null)}}a&&tp(e,t,`srcSet`,n.srcSet,n,null),r&&tp(e,t,`src`,n.src,n,null);return;case`input`:Vf(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:tp(e,t,r,d,n,null)}}$t(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Vf(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:tp(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&tn(e,!!r,n,!0):tn(e,!!r,t,!1);return;case`textarea`:for(s in Vf(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:tp(e,t,s,c,n,null)}rn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:tp(e,t,l,r,n,null));return;case`dialog`:Vf(`beforetoggle`,e),Vf(`toggle`,e),Vf(`cancel`,e),Vf(`close`,e);break;case`iframe`:case`object`:Vf(`load`,e);break;case`video`:case`audio`:for(r=0;r<Rf.length;r++)Vf(Rf[r],e);break;case`image`:Vf(`error`,e),Vf(`load`,e);break;case`details`:Vf(`toggle`,e);break;case`embed`:case`source`:case`link`:Vf(`error`,e),Vf(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:tp(e,t,u,r,n,null)}return;default:if(ln(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&np(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&tp(e,t,c,r,n,null))}var ip={};function ap(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||tp(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(Bt=!0),o=m;break;case`name`:m!==f&&(Bt=!0),a=m;break;case`checked`:m!==f&&(Bt=!0),u=m;break;case`defaultChecked`:m!==f&&(Bt=!0),d=m;break;case`value`:m!==f&&(Bt=!0),s=m;break;case`defaultValue`:m!==f&&(Bt=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&tp(e,t,p,m,r,f)}}Qt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||tp(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(Bt=!0),p=o;break;case`defaultValue`:o!==l&&(Bt=!0),c=o;break;case`multiple`:o!==l&&(Bt=!0),s=o;default:o!==l&&tp(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?tn(e,!!n,n?[]:``,!1):tn(e,!!n,t,!0)):tn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:tp(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(Bt=!0),p=a;break;case`defaultValue`:a!==o&&(Bt=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&tp(e,t,s,a,r,o)}nn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:tp(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(Bt=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):tp(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&tp(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:tp(e,t,u,p,r,m)}return;default:if(ln(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&np(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||np(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&tp(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||tp(e,t,f,p,r,m)}function op(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function sp(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&op(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&op(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var cp=null,lp=null;function up(e){return e.nodeType===9?e:e.ownerDocument}function dp(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function fp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function pp(e,t,n,r){return n=up(n).createElement(e),n[gt]=r,n[_t]=t,rp(n,e,t),At(n),n}function mp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var hp=null;function gp(){var e=window.event;return e&&e.type===`popstate`?e!==hp&&(hp=e,!0):(hp=null,!1)}var _p=typeof setTimeout==`function`?setTimeout:void 0,vp=typeof clearTimeout==`function`?clearTimeout:void 0,yp=typeof Promise==`function`?Promise:void 0,bp=typeof requestAnimationFrame==`function`?requestAnimationFrame:_p,xp=typeof queueMicrotask==`function`?queueMicrotask:yp===void 0?_p:function(e){return yp.resolve(null).then(e).catch(Sp)};function Sp(e){setTimeout(function(){throw e})}function Cp(e){return e===`head`}function wp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Uh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)vm(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,vm(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ct]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&vm(e.ownerDocument.body)}n=i}while(n);Uh(t)}function Tp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Ep(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Dp(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Op(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function kp(e){return Op(e.getBoundingClientRect(),getComputedStyle(e),e)}function Ap(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Op(t,n,e)}function jp(e){return e.documentElement.clientHeight}function Mp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Np(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(jp(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Zm(f),u>eh){s.length=o;break}f=new Promise(Mp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Pp(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Pp.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Pp.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Pp.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fp(e){return{name:e,group:new Pp(`group`,e),imagePair:new Pp(`image-pair`,e),old:new Pp(`old`,e),new:new Pp(`new`,e)}}function Ip(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ip.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Vp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=zp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Lp,e,s,r)}this._eventListeners=a}};function Lp(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Ip.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Vp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=zp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Rp,e,n,i),r.splice(t,1),a!==null&&a()}};function Rp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function zp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Bp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Vp(e,t,n,r){if(e.length===0)return-1;r=Bp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&Bp(a.optionsOrUseCapture)===r)return i}return-1}Ip.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Ip.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Hp,e,void 0,void 0)};function Hp(e,t){return e.tag!==6&&(e=b(e),mm(e,t))}Ip.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Up,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Hp(t[n],e);n--);};function Up(e,t){return t.push(e),!1}Ip.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=up(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0))};function Wp(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ip.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0)};function Gp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Ip.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Kp,e,void 0,void 0);for(var n=t=0;n<qp.length;n++){var r=qp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):qp[t++]=r}qp.length=t}};function Kp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var qp=[],Jp=!1;function Yp(e,t,n){qp.push({fragmentInstance:e,observer:t,instance:n}),Jp||(Jp=!0,hm(function(){Jp=!1;var e=qp;qp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Ip.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Xp,e,void 0,void 0),e};function Xp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Ip.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Ip.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Up,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zp(e,t,n,r,i){var a=Et(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Qp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ip.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Up,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Qp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Qp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function $p(e,t){return e=b(e),em(e,t),!1}function em(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<qp.length;i++){var a=qp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(qp[r++]=a)}qp.length=r,n.observe(e)}),em(e,t))}function nm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Yp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function rm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:rm(n),Tt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function im(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ct])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=um(e.nextSibling),e===null)break}return null}function am(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=um(e.nextSibling),e===null))return null;return e}function om(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=um(e.nextSibling),e===null))return null;return e}function sm(e){return e.data===`$?`||e.data===`$~`}function cm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function lm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function um(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var dm=null;function fm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return um(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function pm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function mm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function hm(e){bp(function(){bp(function(t){return e(t)})})}function gm(e,t,n){switch(t=up(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function _m(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&tp(e,t,r,null,ip,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===pn&&(e.onclick=null),Tt(e)}function vm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Tt(e)}var ym=new Map,bm=new Set;function xm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Sm=H.d;H.d={f:Cm,r:wm,D:Dm,C:Om,L:km,m:Am,X:Mm,S:jm,M:Nm};function Cm(){var e=Sm.f(),t=Ld();return e||t}function wm(e){var t=Dt(e);t!==null&&t.tag===5&&t.type===`form`?qs(t):Sm.r(e)}var Tm=typeof document>`u`?null:document;function Em(e,t,n){var r=Tm;if(r&&typeof t==`string`&&t){var i=Zt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),bm.has(i)||(bm.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),rp(t,`link`,e),At(t),r.head.appendChild(t)))}}function Dm(e){Sm.D(e),Em(`dns-prefetch`,e,null)}function Om(e,t){Sm.C(e,t),Em(`preconnect`,e,t)}function km(e,t,n){Sm.L(e,t,n);var r=Tm;if(r&&e&&t){var i=`link[rel="preload"][as="`+Zt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Zt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Zt(n.imageSizes)+`"]`)):i+=`[href="`+Zt(e)+`"]`;var a=i;switch(t){case`style`:a=Fm(e);break;case`script`:a=zm(e)}if(!(ym.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ym.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Im(a))||t===`script`&&r.querySelector(Bm(a))))){var o=r.createElement(`link`);rp(o,`link`,e),t===`style`&&(o[wt]=!0,o.onload=o.onerror=function(){jt(o)}),At(o),r.head.appendChild(o)}}}function Am(e,t){Sm.m(e,t);var n=Tm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Zt(r)+`"][href="`+Zt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=zm(e)}if(!ym.has(a)&&(e=D({rel:`modulepreload`,href:e},t),ym.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Bm(a)))return}r=n.createElement(`link`),rp(r,`link`,e),At(r),n.head.appendChild(r)}}}function jm(e,t,n){Sm.S(e,t,n);var r=Tm;if(r&&e){var i=kt(r).hoistableStyles,a=Fm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Im(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ym.get(a))&&Um(e,n);var c=o=r.createElement(`link`);At(c),rp(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Hm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Mm(e,t){Sm.X(e,t);var n=Tm;if(n&&e){var r=kt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=D({src:e,async:!0},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),At(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t){Sm.M(e,t);var n=Tm;if(n&&e){var r=kt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),At(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Pm(e,t,n,r){var a=(a=_e.current)?xm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Fm(n.href),t=kt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Fm(n.href);var o=kt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Im(e)))?o._p||(s.instance=o,s.state.loading=5):(o=ym.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ym.set(e,o)),Rm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=zm(n),t=kt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Fm(e){return`href="`+Zt(e)+`"`}function Im(e){return`link[rel="stylesheet"][`+e+`]`}function Lm(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Rm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[wt]){r.loading=1;return}}else t=e.createElement(`link`),t[wt]=!0,t.onload=t.onerror=jt.bind(null,t),rp(t,`link`,n),At(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function zm(e){return`[src="`+Zt(e)+`"]`}function Bm(e){return`script[async]`+e}function Vm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Zt(n.href)+`"]`);if(r)return t.instance=r,At(r),r;var a=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),At(r),rp(r,`style`,a),Hm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Fm(n.href);var o=e.querySelector(Im(a));if(o)return t.state.loading|=4,t.instance=o,At(o),o;r=Lm(n),(a=ym.get(a))&&Um(r,a),o=(e.ownerDocument||e).createElement(`link`),At(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),rp(o,`link`,r),t.state.loading|=4,Hm(o,n.precedence,e),t.instance=o;case`script`:return o=zm(n.src),(a=e.querySelector(Bm(o)))?(t.instance=a,At(a),a):(r=n,(a=ym.get(o))&&(r=D({},n),Wm(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),At(a),rp(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Hm(r,n.precedence,e));return t.instance}function Hm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Wm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Gm=null;function Km(e,t,n){if(Gm===null){var r=new Map,i=Gm=new Map;i.set(n,r)}else i=Gm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ct]||a[gt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function qm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Jm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Ym(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Xm(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Zm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Qm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Zm(t),e.suspenseyImages.push(t)),e=ih.bind(e),t.decode().then(e,e))}function $m(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Fm(r.href),a=t.querySelector(Im(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=rh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,At(a);return}a=t.ownerDocument||t,r=Lm(r),(i=ym.get(i))&&Um(r,i),a=a.createElement(`link`),At(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),rp(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=rh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var eh=0;function th(e,t){return e.stylesheets&&e.count===0&&oh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&eh===0&&(eh=62500*sp());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>eh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function nh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)oh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function rh(){this.count--,nh(this)}function ih(){this.imgCount--,nh(this)}var ah=null;function oh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ah=new Map,t.forEach(sh,e),ah=null,rh.call(e))}function sh(e,t){if(!(t.state.loading&4)){var n=ah.get(e);if(n)var r=n.get(null);else{n=new Map,ah.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=rh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ch={$$typeof:F,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function lh(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=at(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=at(0),this.hiddenUpdates=at(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function uh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new lh(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=wi(3,null,null,t),e.current=a,a.stateNode=e,t=Ca(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},ro(a),e}function dh(e){return e?e=Si:Si}function fh(e,t,n,r,i,a){i=dh(i),r.context===null?r.context=i:r.pendingContext=i,r=ao(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Q(e,r,t),n!==null&&(Md(n,e,t),oo(n,e,t))}function ph(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mh(e,t){ph(e,t),(e=e.alternate)&&ph(e,t)}function hh(e){if(e.tag===13||e.tag===31){var t=yi(e,67108864);t!==null&&Md(t,e,67108864),mh(e,67108864)}}function gh(e){if(e.tag===13||e.tag===31){var t=kd();t=dt(t);var n=yi(e,t);n!==null&&Md(n,e,t),mh(e,t)}}var _h=!0;function vh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=2,bh(e,t,n,r)}finally{H.p=a,V.T=i}}function yh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=8,bh(e,t,n,r)}finally{H.p=a,V.T=i}}function bh(e,t,n,r){if(_h){var i=xh(r);if(i===null)Kf(e,t,r,Sh,n),Nh(e,r);else if(Fh(i,e,t,n,r))r.stopPropagation();else if(Nh(e,r),t&4&&-1<Mh.indexOf(e)){for(;i!==null;){var a=Dt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=$e(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ke(o);s.entanglements[1]|=c,o&=~c}Tf(a),!(qu&6)&&(md=Pe()+500,Ef(0,!1))}}break;case 31:case 13:s=yi(a,2),s!==null&&Md(s,a,2),Ld(),mh(a,2)}if(a=xh(r),a===null&&Kf(e,t,r,Sh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function xh(e){return e=hn(e),Ch(e)}var Sh=null;function Ch(e){if(Sh=null,e=Et(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Sh=e,null}function wh(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Fe()){case Ie:return 2;case Le:return 8;case Re:case ze:return 32;case Be:return 268435456;default:return 32}default:return 32}}var Th=!1,Eh=null,Dh=null,Oh=null,kh=new Map,Ah=new Map,jh=[],Mh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Nh(e,t){switch(e){case`focusin`:case`focusout`:Eh=null;break;case`dragenter`:case`dragleave`:Dh=null;break;case`mouseover`:case`mouseout`:Oh=null;break;case`pointerover`:case`pointerout`:kh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:Ah.delete(t.pointerId)}}function Ph(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Dt(t),t!==null&&hh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Fh(e,t,n,r,i){switch(t){case`focusin`:return Eh=Ph(Eh,e,t,n,r,i),!0;case`dragenter`:return Dh=Ph(Dh,e,t,n,r,i),!0;case`mouseover`:return Oh=Ph(Oh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return kh.set(a,Ph(kh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,Ah.set(a,Ph(Ah.get(a)||null,e,t,n,r,i)),!0}return!1}function Ih(e){var t=Et(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,mt(e.priority,function(){gh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,mt(e.priority,function(){gh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Lh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=xh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);mn=r,n.target.dispatchEvent(r),mn=null}else return t=Dt(n),t!==null&&hh(t),e.blockedOn=n,!1;t.shift()}return!0}function Rh(e,t,n){Lh(e)&&n.delete(t)}function zh(){Th=!1,Eh!==null&&Lh(Eh)&&(Eh=null),Dh!==null&&Lh(Dh)&&(Dh=null),Oh!==null&&Lh(Oh)&&(Oh=null),kh.forEach(Rh),Ah.forEach(Rh)}function Bh(e,n){e.blockedOn===n&&(e.blockedOn=null,Th||(Th=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,zh)))}var Vh=null;function Hh(e){Vh!==e&&(Vh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Vh===e&&(Vh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Ch(r||n)===null)continue;break}var a=Dt(n);a!==null&&(e.splice(t,3),t-=3,Gs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Uh(e){function t(t){return Bh(t,e)}Eh!==null&&Bh(Eh,e),Dh!==null&&Bh(Dh,e),Oh!==null&&Bh(Oh,e),kh.forEach(t),Ah.forEach(t);for(var n=0;n<jh.length;n++){var r=jh[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<jh.length&&(n=jh[0],n.blockedOn===null);)Ih(n),n.blockedOn===null&&jh.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[_t]||null;if(typeof a==`function`)o||Hh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[_t]||null)s=o.formAction;else if(Ch(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Hh(n)}}}function Wh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Gh(e){this._internalRoot=e}Kh.prototype.render=Gh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));fh(t.current,kd(),e,t,null,null)},Kh.prototype.unmount=Gh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;fh(e.current,2,null,e,null,null),Ld(),t[vt]=null}};function Kh(e){this._internalRoot=e}Kh.prototype.unstable_scheduleHydration=function(e){if(e){var t=pt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<jh.length&&t!==0&&t<jh[n].priority;n++);jh.splice(n,0,e),n===0&&Ih(e)}};var qh=n.version;if(qh!==`19.3.1`)throw Error(i(527,qh,`19.3.1`));H.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode};var Jh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:V,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Yh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yh.isDisabled&&Yh.supportsFiber)try{Ue=Yh.inject(Jh),We=Yh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=mc,s=hc,c=gc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=uh(e,1,!1,null,null,n,r,null,o,s,c,Wh),e[vt]=t.current,Wf(e),new Gh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=`-ms-`,v=`-moz-`,y=`-webkit-`,b=`comm`,x=`rule`,S=`decl`,C=`@import`,w=`@namespace`,T=`@keyframes`,E=`@layer`,D=Math.abs,O=String.fromCharCode,k=Object.assign;function A(e,t){return F(e,0)^45?(((t<<2^F(e,0))<<2^F(e,1))<<2^F(e,2))<<2^F(e,3):0}function j(e){return e.trim()}function M(e,t){return(e=t.exec(e))?e[0]:e}function N(e,t,n){return e.replace(t,n)}function P(e,t,n){return e.indexOf(t,n)}function F(e,t){return e.charCodeAt(t)|0}function I(e,t,n){return e.slice(t,n)}function L(e){return e.length}function ee(e){return e.length}function R(e,t){return t.push(e),e}function te(e,t){return e.map(t).join(``)}function ne(e,t){return e.filter(function(e){return!M(e,t)})}var re=1,ie=1,ae=0,oe=0,z=0,B=``;function se(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:re,column:ie,length:o,return:``,siblings:s}}function ce(e,t){return k(se(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function le(e){for(;e.root;)e=ce(e.root,{children:[e]});R(e,e.siblings)}function V(){return z}function H(){return z=oe>0?F(B,--oe):0,ie--,z===10&&(ie=1,re--),z}function ue(){return z=oe<ae?F(B,oe++):0,ie++,z===10&&(ie=1,re++),z}function de(){return F(B,oe)}function fe(){return oe}function U(e,t){return I(B,e,t)}function pe(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function me(e){return re=ie=1,ae=L(B=e),oe=0,[]}function he(e){return B=``,e}function ge(e){return j(U(oe-1,ye(e===91?e+2:e===40?e+1:e)))}function _e(e){for(;(z=de())&&z<33;)ue();return pe(e)>2||pe(z)>3?``:` `}function ve(e,t){for(;--t&&ue()&&!(z<48||z>102||z>57&&z<65||z>70&&z<97););return U(e,fe()+(t<6&&de()==32&&ue()==32))}function ye(e){for(;ue();)switch(z){case e:return oe;case 34:case 39:e!==34&&e!==39&&ye(z);break;case 40:e===41&&ye(e);break;case 92:ue()}return oe}function be(e,t){for(;ue()&&e+z!==57&&(e+z!==84||de()!==47););return`/*`+U(t,oe-1)+`*`+O(e===47?e:ue())}function xe(e){for(;!pe(de());)ue();return U(e,oe)}function Se(e){return he(Ce(``,null,null,null,[``],e=me(e),0,[0],e))}function Ce(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=ue()){case 40:if(m!=108&&F(C,d-1)==58){P(C+=N(ge(v),`&`,`&\f`),`&\f`,D(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:C+=ge(v);break;case 9:case 10:case 13:case 32:C+=_e(m);break;case 92:C+=ve(fe()-1,7);continue;case 47:switch(de()){case 42:case 47:R(Te(be(ue(),fe()),t,n,c),c),(pe(m||1)==5||pe(de()||1)==5)&&L(C)&&I(C,-1,void 0)!==` `&&(C+=` `);break;default:C+=`/`}break;case 123*h:s[l++]=L(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=N(C,/\f/g,``)),p>0&&(L(C)-d||h===0&&m===47)&&R(p>32?Ee(C+`;`,r,n,d-1,c):Ee(N(C,` `,``)+`;`,r,n,d-2,c),c);break;case 59:C+=`;`;default:if(R(S=we(C,t,n,l,u,i,s,y,b=[],x=[],d,a),a),v===123){if(u===0)Ce(C,t,S,S,b,a,d,s,x);else{switch(f){case 99:if(F(C,3)===110)break;case 108:if(F(C,2)===97)break;default:u=0;case 100:case 109:case 115:}u?Ce(e,S,S,r&&R(we(e,S,S,0,0,i,s,y,i,b=[],d,x),x),i,x,d,s,r?b:x):Ce(C,S,S,S,[``],x,0,s,x)}}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+L(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&H()==125)continue}switch(C+=O(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(L(C)-1)*_,_=1;break;case 64:de()===45&&(C+=ge(ue())),f=de(),u=d=L(y=C+=xe(fe())),v++;break;case 45:m===45&&L(C)==2&&(h=0)}}return a}function we(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=ee(p),h=0,g=0,_=0;h<r;++h)for(var v=0,y=I(e,f+1,f=D(g=o[h])),b=e;v<m;++v)(b=j(g>0?p[v]+` `+y:N(y,/&\f/g,p[v])))&&(c[_++]=b);return se(e,t,n,i===0?x:s,c,l,u,d)}function Te(e,t,n,r){return se(e,t,n,b,O(V()),I(e,2,-2),0,r)}function Ee(e,t,n,r,i){return se(e,t,n,S,I(e,0,r),I(e,r+1,-1),r,i)}function De(e,t,n){switch(A(e,t)){case 5103:return y+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return y+e+e;case 4855:return y+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return v+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return y+e+v+e+_+e+e;case 5936:switch(F(e,t+11)){case 114:return y+e+_+N(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return y+e+_+N(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return y+e+_+N(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return y+e+_+e+e;case 6165:return y+e+_+`flex-`+e+e;case 5187:return y+e+N(e,/(\w+).+(:[^]+)/,y+`box-$1$2`+_+`flex-$1$2`)+e;case 5443:return y+e+_+`flex-item-`+N(e,/flex-|-self/g,``)+(M(e,/flex-|baseline/)?``:_+`grid-row-`+N(e,/flex-|-self/g,``))+e;case 4675:return y+e+_+`flex-line-pack`+N(e,/align-content|flex-|-self/g,``)+e;case 5548:return y+e+_+N(e,`shrink`,`negative`)+e;case 5292:return y+e+_+N(e,`basis`,`preferred-size`)+e;case 6060:return y+`box-`+N(e,`-grow`,``)+y+e+_+N(e,`grow`,`positive`)+e;case 4554:return y+N(e,/([^-])(transform)/g,`$1`+y+`$2`)+e;case 6187:return N(N(N(e,/(zoom-|grab)/,y+`$1`),/(image-set)/,y+`$1`),e,``)+e;case 5495:case 3959:return N(e,/(image-set\([^]*)/,y+"$1$`$1");case 4968:return N(N(e,/(.+:)(flex-)?(.*)/,y+`box-pack:$3`+_+`flex-pack:$3`),/space-between/,`justify`)+y+e+e;case 4200:if(!M(e,/flex-|baseline/))return _+`grid-column-align`+I(e,t)+e;break;case 2592:case 3360:return _+N(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,M(e.props,/grid-\w+-end/)})?~P(e+(n=n[t].value),`span`,0)?e:_+N(e,`-start`,``)+e+_+`grid-row-span:`+(~P(n,`span`,0)?M(n,/\d+/):+M(n,/\d+/)-M(e,/\d+/))+`;`:_+N(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return M(e.props,/grid-\w+-start/)})?e:_+N(N(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return N(e,/(.+)-inline(.+)/,y+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(L(e)-1-t>6)switch(F(e,t+1)){case 109:if(F(e,t+4)!==45)break;case 102:return N(e,/(.+:)(.+)-([^]+)/,`$1`+y+`$2-$3$1`+v+(F(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~P(e,`stretch`,0)?De(N(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return N(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return _+n+`:`+r+s+(i?_+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(F(e,t+6)===121)return N(e,`:`,`:`+y)+e;break;case 6444:switch(F(e,F(e,14)===45?18:11)){case 120:return N(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+y+(F(e,14)===45?`inline-`:``)+`box$3$1`+y+`$2$3$1`+_+`$2box$3`)+e;case 100:return N(e,`:`,`:`+_)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return N(e,`scroll-`,`scroll-snap-`)+e}return e}function Oe(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function ke(e,t,n,r){switch(e.type){case E:if(e.children.length)break;case C:case w:case S:return e.return=e.return||e.value;case b:return``;case T:return e.return=e.value+`{`+Oe(e.children,r)+`}`;case x:if(!L(e.value=e.props.join(`,`)))return``}return L(n=Oe(e.children,r))?e.return=e.value+`{`+n+`}`:``}function Ae(e){var t=ee(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function je(e){return function(t){t.root||(t=t.return)&&e(t)}}function Me(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case S:e.return=De(e.value,e.length,n);return;case T:return Oe([ce(e,{value:N(e.value,`@`,`@`+y)})],r);case x:if(e.length)return te(n=e.props,function(t){switch(M(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:le(ce(e,{props:[N(t,/:(read-\w+)/,`:`+v+`$1`)]})),le(ce(e,{props:[t]})),k(e,{props:ne(n,r)});break;case`::placeholder`:le(ce(e,{props:[N(t,/:(plac\w+)/,`:`+y+`input-$1`)]})),le(ce(e,{props:[N(t,/:(plac\w+)/,`:`+v+`$1`)]})),le(ce(e,{props:[N(t,/:(plac\w+)/,_+`input-$1`)]})),le(ce(e,{props:[t]})),k(e,{props:ne(n,r)})}return``})}}var Ne=g(),W=c(u());function Pe(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var Fe=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,Ie=`active`,Le=`data-styled-version`,Re=`6.6.0`,ze=`/*!sc*/
`,Be=typeof window<`u`&&typeof document<`u`;if(!W.createContext)throw Pe(19);function Ve(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var He=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:Ve(`REACT_APP_SC_DISABLE_SPEEDY`)??Ve(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),Ue=`sc-keyframes-`,We={},Ge=new Map,Ke=new Map,qe=1,Je=e=>{if(Ge.has(e))return Ge.get(e);for(;Ke.has(qe);)qe++;let t=qe++;return Ge.set(e,t),Ke.set(t,e),t},Ye=e=>Ke.get(e),Xe=(e,t)=>{qe=t+1,Ge.set(e,t),Ke.set(t,e)},Ze=Object.freeze([]),Qe=Object.freeze({});function $e(e,t,n=Qe){return e.theme!==n.theme&&e.theme||t||n.theme}var et=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,tt=/(^-|-$)/g;function nt(e){return e.replace(et,`-`).replace(tt,``)}var rt=/(a)(d)/gi,it=e=>String.fromCharCode(e+(e>25?39:97));function at(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=it(t%52)+n;return(it(t%52)+n).replace(rt,`$1-$2`)}var ot=5381,st=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},ct=e=>st(ot,e);function lt(e){return at(ct(e)>>>0)}function ut(e){return e.displayName||e.name||`Component`}function dt(e){return typeof e==`string`&&!0}function ft(e){return dt(e)?`styled.${e}`:`Styled(${ut(e)})`}var pt=Symbol.for(`react.memo`),mt=Symbol.for(`react.forward_ref`),ht={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},gt={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},_t={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},vt={[mt]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[pt]:_t};function yt(e){return(`type`in(t=e)&&t.type.$$typeof)===pt?_t:`$$typeof`in e?vt[e.$$typeof]:ht;var t}var bt=Object.defineProperty,xt=Object.getOwnPropertyNames,St=Object.getOwnPropertySymbols,Ct=Object.getOwnPropertyDescriptor,wt=Object.getPrototypeOf,Tt=Object.prototype;function Et(e,t,n){if(typeof t!=`string`){let r=wt(t);r&&r!==Tt&&Et(e,r,n);let i=xt(t).concat(St(t)),a=yt(e),o=yt(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in gt||n&&n[s]||o&&s in o||a&&s in a)){let n=Ct(t,s);try{bt(e,s,n)}catch{}}}}return e}function Dt(e){return typeof e==`function`}var Ot=Symbol.for(`react.forward_ref`);function kt(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===Ot&&`styledComponentId`in e}function At(e,t){return e&&t?e+` `+t:e||t||``}function jt(e,t){return e.join(t||``)}function Mt(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Nt(e,t,n=!1){if(!n&&!Mt(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Nt(e[n],t[n]);else if(Mt(t))for(let n in t)e[n]=Nt(e[n],t[n]);return e}function Pt(e,t){Object.defineProperty(e,"toString",{value:t})}var Ft=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw Pe(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+ze;return t}},It=`style[${Fe}][${Le}="${Re}"]`,Lt=RegExp(`^${Fe}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Rt=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,zt=e=>{if(!e)return document;if(Rt(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(Rt(t))return t}return document},Bt=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},Vt=(e,t)=>{let n=(t.textContent??``).split(ze),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(Lt);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(Xe(n,t),Bt(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},Ht=e=>{let t=zt(e.options.target).querySelectorAll(It);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(Fe)!==Ie&&(Vt(e,r),r.parentNode&&r.parentNode.removeChild(r))}},Ut=!1;function Wt(){if(!1!==Ut)return Ut;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return Ut=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return Ut=t.getAttribute(`content`)||void 0}return Ut=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var Gt=(e,t)=>{if(typeof document>`u`)throw Pe(20);let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${Fe}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(Fe,Ie),i.setAttribute(Le,Re);let s=t||Wt();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},Kt=class{constructor(e,t){this.element=Gt(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw Pe(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},qt=class{constructor(e,t){this.element=Gt(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},Jt=Be,Yt={isServer:!Be,useCSSOMInjection:!He},Xt=class e{static registerId(e){return Je(e)}constructor(e=Qe,t={},n){this.options=Object.assign(Object.assign({},Yt),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Be&&Jt&&(Jt=!1,Ht(this)),Pt(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=Ye(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=Fe+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&Be&&Ht(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Be&&t.target!==this.options.target&&zt(this.options.target)!==zt(t.target)&&Ht(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new Kt(t,n):new qt(t,n))(this.options),new Ft(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){Je(e),e.startsWith(Ue)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(Je(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(Je(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},Zt=new WeakSet,Qt={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function $t(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||e in Qt||e.startsWith(`--`)?String(t).trim():t+`px`}var en=47;function tn(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var nn=Symbol.for(`sc-keyframes`);function rn(e){return typeof e==`object`&&!!e&&nn in e}function an(e){return Dt(e)&&!(e.prototype&&e.prototype.isReactComponent)}var on=e=>e==null||!1===e||e===``,sn=Symbol.for(`react.client.reference`);function cn(e){return e.$$typeof===sn}function ln(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!on(r)&&(Array.isArray(r)&&Zt.has(r)||Dt(r)?t.push(tn(n)+`:`,r,`;`):Mt(r)?(t.push(n+` {`),ln(r,t),t.push(`}`)):t.push(tn(n)+`: `+$t(n,r)+`;`))}}function un(e,t,n,r,i=[]){if(on(e))return i;let a=typeof e;if(a===`string`)return i.push(e),i;if(a===`function`)return cn(e)?i:an(e)&&t?un(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)un(e[a],t,n,r,i);return i}return kt(e)?(i.push(`.${e.styledComponentId}`),i):rn(e)?(n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i):cn(e)?i:Mt(e)&&e.toString===Object.prototype.toString?(ln(e,i),i):(i.push(e.toString()),i)}var dn=ct(Re),fn=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=st(dn,t),this.baseStyle=n,Xt.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if(an(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=jt(un(r,e,t,n)))}else i+=jt(un(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=at(st(st(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=At(r,a)}}return r}},pn=/&/g;function mn(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function hn(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==en||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===en&&(o=!1,c++);else if(l!==34&&l!==39||mn(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function gn(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&gn(a.children,t)}return e}function _n({options:e=Qe,plugins:t=Ze}=Qe){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(pn,r).replace(i,a))}),e.prefix&&o.push(Me),o.push(ke);let s=[],c=Ae(o.concat(je(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return hn(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||mn(e,o)){if(s===0){if(t===en&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==en);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===en)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===en&&o+1<r&&e.charCodeAt(o+1)===en){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:hn(i)):l===0?e:hn(e)}(t),d=Se(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=gn(d,e.namespace)),s=[],Oe(d,c),s},u=e,d=ot;for(let e=0;e<t.length;e++)t[e].name||Pe(15),d=st(d,t[e].name);return u!=null&&u.namespace&&(d=st(d,u.namespace)),u!=null&&u.prefix&&(d=st(d,`p`)),l.hash=d===ot?``:d.toString(),l}var vn=new Xt,yn=_n(),bn=W.createContext({shouldForwardProp:void 0,styleSheet:vn,stylis:yn,stylisPlugins:void 0});bn.Consumer;function xn(){return W.useContext(bn)}var Sn=W.createContext(void 0);Sn.Consumer;function Cn(){let e=W.useContext(Sn);if(!e)throw Pe(18);return e}function wn(e){let t=W.useContext(Sn),n=W.useMemo(()=>function(e,t){if(!e)throw Pe(14);if(Dt(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw Pe(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?W.createElement(Sn.Provider,{value:n},e.children):null}var Tn={};function En(e,t){let n=typeof e==`string`?nt(e):`sc`;Tn[n]=(Tn[n]||0)+1;let r=n+`-`+lt(Re+n+Tn[n]);return t?t+`-`+r:r}function Dn(e,t,n){let r=kt(e),i=e,a=!dt(e),{attrs:o=Ze,componentId:s=En(t.displayName,t.parentComponentId),displayName:c=ft(e)}=t,l=t.displayName&&t.componentId?nt(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new fn(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=W.useContext(Sn),u=xn(),d=e.shouldForwardProp||u.shouldForwardProp,f=$e(t,l,a)||Qe,[p,m]=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=null,a=e.length>1;for(let t=0;t<e.length;t++){let n=e[t],o=Dt(n)?n(a?Object.assign({},r):r):n;for(let e in o)e===`className`?r.className=At(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):o[e]===void 0?e in r&&(r[e]!==void 0&&(i||=[]).push(e),r[e]=void 0):r[e]=o[e]}return`className`in t&&typeof t.className==`string`&&(r.className=At(r.className,t.className)),[r,i]}(r,t,f),h=i.generateAndInjectStyles(p,u.styleSheet,u.stylis),g=p.as||c,_=dt(g),v=function(e,t,n,r,i,a){let o={};for(let s in e)s[0]===`$`||s===`as`||s===`theme`&&e.theme===n||(s===`forwardedAs`?e.forwardedAs!==void 0&&(o.as=e.forwardedAs):e[s]===void 0?s===`className`||i||a!==null&&a.indexOf(s)!==-1||r&&!r(s,t)||(o[s]=void 0):r&&!r(s,t)||(o[s]=e[s]));return o}(p,g,f,d,_,m),y=At(o,s);return h&&(y+=` `+h),p.className&&(y+=` `+p.className),v[_&&g.includes(`-`)?`class`:`className`]=y,n&&(v.ref=n),(0,W.createElement)(g,v)}(m,e,t)}p.displayName=c;let m=W.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?At(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Nt(e,n,!0);return e}({},i.defaultProps,e):e}}),Pt(m,()=>`.${m.styledComponentId}`),a&&Et(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var On=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function kn(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var An=e=>(Zt.add(e),e);function G(e,...t){if(Dt(e)||Mt(e))return An(un(kn(Ze,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?un(n):An(un(kn(n,t)))}function jn(e,t,n=Qe){if(!t)throw Pe(1,t);let r=(r,...i)=>e(t,n,G(r,...i));return r.attrs=r=>jn(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>jn(e,t,Object.assign(Object.assign({},n),r)),r}var Mn=e=>jn(Dn,e),K=Mn;On.forEach(e=>{K[e]=Mn(e)});var Nn=class{constructor(e,t){this.instanceRules=new Map,this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(Dt(n)&&!kt(n))return!1}return!0}(e),Xt.registerId(this.componentId)}removeStyles(e,t){this.instanceRules.delete(e),this.rebuildGroup(t)}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))this.instanceRules.has(e)||this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.instanceRules.get(e);if(this.computeRules(e,t,n,r),!n.server&&a){let t=a.rules,n=this.instanceRules.get(e).rules;if(t.length===n.length){let e=!0;for(let r=0;r<t.length;r++)if(t[r]!==n[r]){e=!1;break}if(e)return}}this.rebuildGroup(n)}computeRules(e,t,n,r){let i=jt(un(this.rules,t,n,r)),a={name:this.componentId+e,rules:r(i,``)};return this.instanceRules.set(e,a),a}rebuildGroup(e){let t=this.componentId;e.clearRules(t);for(let n of this.instanceRules.values())e.insertRules(t,n.name,n.rules)}};function Pn(e,...t){let n=G(e,...t),r=`sc-global-${lt(JSON.stringify(n))}`,i=new Nn(n,r),a=e=>{let t=xn(),n=W.useContext(Sn),a;{let e=W.useRef(null);e.current===null&&(e.current=t.styleSheet.allocateGSInstance(r)),a=e.current}t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis);{let s=i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i],c=W.useRef(i);W.useLayoutEffect(()=>{t.styleSheet.server||(c.current!==i&&(t.styleSheet.clearRules(r),c.current=i),o(a,e,t.styleSheet,n,t.stylis))},s),W.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i])}return t.styleSheet.server&&i.instanceRules.delete(a),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,We,n,o);else{let s=Object.assign(Object.assign({},t),{theme:$e(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return W.memo(a)}var Fn,In=class{constructor(e,t){this[Fn]=!0,this.inject=(e,t=yn)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=Ue+e,this.rules=t,Je(this.id),Pt(this,()=>{throw Pe(12,String(this.name))})}getName(e=yn){return e.hash?this.name+at(e.hash>>>0):this.name}};function Ln(e,...t){let n=jt(G(e,...t));return new In(lt(n),n)}Fn=nn,`${Fe}`,`${Fe}`,`${Fe}`;var q=[{id:`tier01`,name:`Kilobytes`,symbol:`KB`,baseCost:1e3,costResourceId:`base`,producesResourceId:`bytes`,baseTickSpeedSeconds:1},{id:`tier02`,name:`Megabytes`,symbol:`MB`,baseCost:1e6,costResourceId:`base`,producesResourceId:`tier01`,baseTickSpeedSeconds:2},{id:`tier03`,name:`Gigabytes`,symbol:`GB`,baseCost:1e9,costResourceId:`base`,producesResourceId:`tier02`,baseTickSpeedSeconds:3},{id:`tier04`,name:`Terabytes`,symbol:`TB`,baseCost:1e12,costResourceId:`base`,producesResourceId:`tier03`,baseTickSpeedSeconds:4},{id:`tier05`,name:`Petabytes`,symbol:`PB`,baseCost:1e15,costResourceId:`base`,producesResourceId:`tier04`,baseTickSpeedSeconds:5},{id:`tier06`,name:`Exabytes`,symbol:`EB`,baseCost:1e18,costResourceId:`base`,producesResourceId:`tier05`,baseTickSpeedSeconds:6},{id:`tier07`,name:`Zettabytes`,symbol:`ZB`,baseCost:1e21,costResourceId:`base`,producesResourceId:`tier06`,baseTickSpeedSeconds:7},{id:`tier08`,name:`Yottabytes`,symbol:`YB`,baseCost:1e24,costResourceId:`base`,producesResourceId:`tier07`,baseTickSpeedSeconds:8},{id:`tier09`,name:`Ronnabytes`,symbol:`RB`,baseCost:1e27,costResourceId:`base`,producesResourceId:`tier08`,baseTickSpeedSeconds:9},{id:`tier10`,name:`Quettabytes`,symbol:`QB`,baseCost:1e30,costResourceId:`base`,producesResourceId:`tier09`,baseTickSpeedSeconds:10}],Rn=Object.assign(Object.create(null),Object.fromEntries(q.map(e=>[e.id,e]))),zn=Object.assign(Object.create(null),Object.fromEntries(q.map((e,t)=>[e.id,t]))),Bn=Object.fromEntries(q.map(e=>[e.id,e.symbol])),Vn=Object.fromEntries(q.map(e=>[e.id,e.baseTickSpeedSeconds])),Hn=`bytes`,Un=e=>e===`bytes`?`B`:Bn[e]||`b`,Wn=e=>Vn[e]??1,Gn=`base`,Kn=1e100,qn=Kn*8,Jn=10**120*8,Yn=(e,t,n,r,i,a,o={})=>({id:t,layer:`F`,target:`${n===`tierTickspeed`?`⚙ `:``}${q[e].name}`,codename:r,automation:{kind:n,key:q[e].id},effect:i,rule:a,goal:qn,levers:o}),Xn=[Yn(0,`F1`,`tierAutobuyer`,`Half Duplex`,`halfDuplex`,`Kilobytes produce at half speed.`,{clockSpeedPower:.85}),Yn(1,`F2`,`tierAutobuyer`,`Write Lock`,`writeLock`,`Buying Megabytes pauses production briefly.`,{scaleUpPower:.9}),Yn(2,`F3`,`tierAutobuyer`,`Cascade Delete`,`cascadeDelete`,`Buying Gigabytes resets lower tiers' owned counts.`,{costMultiplier:3}),Yn(3,`F4`,`tierAutobuyer`,`Premium Tier`,`premiumTier`,`Terabytes cost ×1000.`,{clockSpeedPower:.85}),Yn(4,`F5`,`tierAutobuyer`,`Hard Refresh`,`hardRefresh`,`Petabytes owned resets every 5 min.`),Yn(5,`F6`,`tierAutobuyer`,`Address Space`,`addressSpace`,`Exabytes is the top tier.`,{scaleUpPower:2,clockSpeedPower:1.5}),Yn(6,`F7`,`tierAutobuyer`,`Single Instance`,`singleInstance`,`Scale Up never doubles Zettabytes.`,{costMultiplier:3}),Yn(7,`F8`,`tierAutobuyer`,`Memory Leak`,`memoryLeak`,`Yottabytes lose 1% owned per second.`),Yn(8,`F9`,`tierAutobuyer`,`Bit Rot`,`bitRot`,`Corruption grows exponentially; if it passes your Bits, the cycle restarts.`,{scaleUpPower:.85}),Yn(9,`F10`,`tierAutobuyer`,`Flat Rate`,`flatRate`,`Quettabytes get no level multiplier.`),Yn(0,`F11`,`tierTickspeed`,`Clock Gated`,`clockGated`,`Kilobytes tickspeed disabled.`,{clockSpeedPower:.4}),Yn(1,`F12`,`tierTickspeed`,`Half Step`,`halfStep`,`Megabytes tickspeed gives 5% per level, not 10%.`,{scaleUpPower:.75}),Yn(2,`F13`,`tierTickspeed`,`Clock Skew`,`clockSkew`,`Gigabytes delivery period ×2.`,{costMultiplier:10}),Yn(3,`F14`,`tierTickspeed`,`Rate Limit`,`rateLimit`,`Terabytes tickspeed capped at +3 levels.`,{scaleUpPower:.65,costMultiplier:3}),Yn(4,`F15`,`tierTickspeed`,`Clock Drift`,`clockDrift`,`Petabytes tickspeed loses a level every 10 min.`,{clockSpeedPower:.75,costMultiplier:10}),Yn(5,`F16`,`tierTickspeed`,`Egress Fees`,`egressFees`,`Exabytes tickspeed levels cost one level more.`,{costMultiplier:20}),Yn(6,`F17`,`tierTickspeed`,`Noisy Neighbour`,`noisyNeighbour`,`Each Zettabytes tickspeed level slows other tiers 2%.`,{production:.5,clockSpeedPower:.75}),Yn(7,`F18`,`tierTickspeed`,`Daisy Chain`,`daisyChain`,`Yottabytes tickspeed capped at Zettabytes' level.`,{scaleUpPower:.6}),Yn(8,`F19`,`tierTickspeed`,`Duty Cycle`,`dutyCycle`,`Ronnabytes tickspeed alternates 30 s on, 30 s off.`,{clockSpeedPower:.25}),Yn(9,`F20`,`tierTickspeed`,`Burn Rate`,`burnRate`,`Quettabytes tickspeed spends its full requirement.`,{production:.5,scaleUpPower:.75,costMultiplier:3}),{id:`F21`,layer:`F`,target:`Accelerate`,codename:`Base Clock`,automation:{kind:`global`,key:`speedUp`},effect:`clockSpeedDisabled`,rule:`Accelerate is disabled.`,goal:qn,levers:{costMultiplier:30}},{id:`F22`,layer:`F`,target:`Scale Up`,codename:`Scale Out`,automation:{kind:`global`,key:`scaleUp`},effect:`scaleUpNoDoubling`,rule:`Scale Up doubles nothing.`,goal:qn},{id:`F23`,layer:`F`,target:`Restage`,codename:`Code Freeze`,automation:{kind:`global`,key:`restage`},effect:`restageDisabled`,rule:`Restage disabled.`,goal:qn,levers:{costMultiplier:250}},{id:`F24`,layer:`F`,target:`Overclock`,codename:`Stock Cooling`,automation:{kind:`global`,key:`overclock`},effect:`overclockDisabled`,rule:`Overclock is disabled.`,goal:qn,levers:{scaleUpPower:.5,clockSpeedPower:.5,costMultiplier:40}},{id:`F25`,layer:`F`,target:`Purge`,codename:`Scope Creep`,automation:{kind:`global`,key:`purge`},effect:`raisedGoal`,rule:`Higher Purge goal; no freeze at 1 Googol.`,goal:Jn,levers:{clockSpeedPower:.5,costMultiplier:30}}],Zn=({production:e,clockSpeedPower:t,scaleUpPower:n,costMultiplier:r}={})=>[e!=null&&`Production ×${e}.`,t!=null&&`Accelerate ^${t}.`,n!=null&&`Scale Up ^${n}.`,r!=null&&`Costs ×${r}.`].filter(Boolean),Qn=Xn.map(e=>{let t=[e.rule,...Zn(e.levers)];return{...e,rules:t,rule:t.join(` `)}}),$n=.5,er=1e3,tr=.01,nr=1e3,rr=1e6,ir=.05,ar=.02,or=Object.fromEntries(Qn.map(e=>[e.id,e])),sr=new Set(Qn.map(e=>e.id)),cr={enabled:!0},lr={enabled:!0},ur={enabled:!1},dr={enabled:!1},fr=.4,pr=.02,mr=.1,hr=.05,gr=.01,_r=.01,vr=.02,yr=.1,br=3600,xr=e=>Math.max(5,e),Sr=[1,2,3,4,5,6,7,8,9,10],Cr=Math.round((1.1+hr*Sr.length)*1e6)/1e6,wr=`kibiNotKilo`,Tr=[{id:`firstSession`,name:`First session`,boostArea:`foundry`,reveal:null},{id:`foundry`,name:`Foundry`,boostArea:`foundry`,reveal:{kind:`storageUnlocked`}},{id:`foundrySpeed`,name:`Foundry speed`,boostArea:`foundry`,reveal:{kind:`foundrySpeedUnlocked`,min:2}},{id:`power`,name:`Power`,boostArea:`power`,reveal:{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]}},{id:`tierLadder`,name:`Tier ladder`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`earlyFactory`,name:`Early Factory`,boostArea:`factory`,reveal:{kind:`factoryUnlocked`}},{id:`levelPower`,name:`Level power`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`overclockStep`,name:`Overclock step`,boostArea:`factory`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]}},{id:`firstPurge`,name:`First Purge and after`,boostArea:`purgePoints`,reveal:{kind:`googolReached`}},{id:`latePurge`,name:`Late Purge layer`,boostArea:`purgePoints`,reveal:{kind:`lifetimePurges`,min:1}},{id:`factoryChallenges`,name:`Factory Challenges`,boostArea:`factory`,completionBonusRate:0,reveal:{kind:`challengesPageUnlocked`}},{id:`reboot`,name:`Reboot`,boostArea:`kernels`,reveal:{kind:`rebootReached`}},{id:`secrets`,name:`Dark web`,boostArea:null,reveal:{kind:`secretsEarned`,min:1}}],Er=[`Kilo-what?`,`Mega bite`,`Giga-what now`,`Tera-fying`,`Peta-fied`,`Exa-ggerated`,`Zetta slow`,`Yotta be kidding me`,`Ronna-way process`,`Quetta while`],Dr=[1,3,6,8,q.length],Or=[{arrayStepGain:.02},{arrayStepGain:.03},{lakeSpeed:.05},{lakeSpeed:.05},{syncedBitrate:!0}],kr=e=>`${Math.round(e*1e3)/10}%`,Ar=({arrayStepGain:e,lakeSpeed:t,syncedBitrate:n})=>{let r=[],i=[];return e&&(r.push(`Disk step ${kr(e)}`),i.push(`Disk steps close ${kr(e)} of the gap (was 1%)`)),t&&(r.push(`Lake speed +${kr(t)}`),i.push(`Every Data Lake +${kr(t)} of pool Bandwidth`)),n&&(r.push(`One Upgrade does both`),i.push(`Bitrate always matches Capacity`)),{shortBonus:r.join(`, `),bonus:i.join(`. `),rewardReplaces:e?`diskStep`:null,details:[e&&`Disk steps are the size steps inside a pool that have no Flush Pool upgrade yet; each closes part of its gap to 1.0.`,n&&`There is no separate Upgrade Bitrate; every Upgrade raises both.`].filter(Boolean).join(` `)||null}},jr=`buyMaxRush`,Mr=1e3,Nr=[10,100,1e3].map(e=>e*8),Pr=.5,Fr=1024,Ir={pingDecay:{base:1,combine:`min`},pingTap:{base:5,combine:`max`}},Lr=[2,4],Rr=[22,6],zr=3e3,Br=[{id:`helloWorld`,name:`Hello, World`,group:`firstSession`,trigger:`Ping for the first time`,short:`Ping`,shortBonus:`Byte Generator unlocked.`,condition:{kind:`counter`,key:`pings`,min:1}},{id:`itCompiles`,name:`It compiles, ship it`,group:`firstSession`,trigger:`Compile for the first time`,short:`Compile`,shortBonus:`Starts automatic bit production`,condition:{kind:`byteCreated`}},{id:`pingOfDeath`,details:`Counts every Ping you have ever made, across Purges and Reboots.`,name:`Ping of Death`,group:`firstSession`,trigger:`Ping 256 times`,short:`Ping ×256`,shortBonus:`Ping bonus lasts 2× as long`,bonus:`Ping bonus fades ${Pr}%/s (was 1%/s)`,effect:{kind:`pingDecay`,value:Pr},condition:{kind:`counter`,key:`pings`,min:256}},{id:`pressAnyKey`,name:`Press any key`,group:`firstSession`,trigger:`Ping ${Fr} times`,short:`Ping ×${Fr}`,shortBonus:`Each Ping +10%`,bonus:`Each Ping adds 10% bonus (was 5%)`,effect:{kind:`pingTap`,value:10},condition:{kind:`counter`,key:`pings`,min:Fr}},...Nr.map((e,t)=>({id:`bitrateGain${t+1}`,name:[`Baud to the bone`,`Bit by bit`,`Full throttle`][t],group:`firstSession`,trigger:`Reach ${e/8} B Capacity`,short:`${e/8} B Capacity`,shortBonus:`Bitrate ×2`,bonus:t===2?`Bitrate ×2 (full pace)`:`Bitrate ×2`,...t===2?{details:`Full pace: Bitrate = √Capacity in B/s.`}:{},condition:{kind:`introCapacity`,minBits:e}})),{id:wr,name:`Kibi, not Kilo`,group:`firstSession`,trigger:`Reach 1 KiB Data Stream capacity`,short:`1 KiB Capacity`,shortBonus:`Unlocks Storage Pools`,condition:{kind:`storagePoolMilestone`}},...[[`foundrySprint`,`Steady Does It`,`Apply 1× and let a Storage Pool fill`,`Fill Staging at 1×`,`1 hour`,`Apply 1× on a pool or the Data Stream and wait for an affected pool’s Staging to fill. No benchmark needed.`],[`foundrySlowWins`,`Quick Start`,`Apply a faster speed and reach 25% Staging`,`Reach 25% at a faster speed`,`10 minutes`,`After Steady Does It, apply a speed above 1× while Staging is below a quarter. Let an affected pool reach 25%.`],[`foundryHandoff`,`Local Control`,`Try a different speed in a TB+ pool`,`Use a different speed in a TB+ pool`,`1 minute`,`After Quick Start, apply a speed different from the Data Stream in a TB or larger pool. Let it reach full at 1× or 25% at a faster speed.`]].map(([e,t,n,r,i,a])=>({id:e,name:t,trigger:n,short:r,details:a,group:`foundrySpeed`,shortBonus:`Speed cooldown ${i}`,bonus:`Foundry speed cooldown: ${i}`,condition:{kind:`counter`,key:e,min:1},...e===`foundryHandoff`?{reveal:{kind:`foundrySpeedUnlocked`,min:4}}:{}})),...Dr.map((e,t)=>({id:`reclaim${t+1}`,name:[`Flush with success`,`Garbage, collected`,`Marie Kondo'd`,`Swamp drained`,`The Great Flushening`][t],group:`foundry`,trigger:e===1?`Flush a Storage pool for the first time`:t===Dr.length-1?`Flush every Storage pool at least once`:`Flush ${e} different Storage pools`,short:e===1?`Flush a pool`:t===Dr.length-1?`Flush every pool`:`Flush ${e} pools`,...Ar(Or[t]),condition:{kind:`poolsCompacted`,min:e}})),...q.map((e,t)=>({id:`tier${String(t+1).padStart(2,`0`)}Bought`,name:Er[t],group:`tierLadder`,trigger:`Buy your first ${e.name}`,short:`Buy ${e.symbol}`,...t===0&&{shortBonus:`+0.1 per-level multiplier`,bonus:`Per-level multiplier ×${1 .toFixed(1)} → ×${1.1.toFixed(1)}`},condition:{kind:`tierPurchased`,tierId:e.id}})),{id:`quettaSpent`,details:`You must click Restage yourself; Auto Restage does not count. Afterwards Quettabytes arrive 1 every 10 s at 1 completed level, every 5 s at 10, every 3.33 s at 100.`,name:`Quetta broke`,group:`tierLadder`,trigger:`Restage while holding 0 Quettabytes`,short:`Restage at 0 QB`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},shortBonus:`QB credited without balance`,bonus:`Quettabytes credited regardless of balance`,condition:{kind:`counter`,key:`emptyRestages`,min:1}},{id:`tickTock`,name:`Tick tock`,group:`earlyFactory`,trigger:`Buy your first Accelerate level`,short:`Accelerate 1`,condition:{kind:`clockSpeedLevel`,min:1}},{id:`megahertzMyth`,name:`Megahertz myth`,group:`earlyFactory`,trigger:`Reach Accelerate level 10`,short:`Accelerate 10`,shortBonus:`Accelerate starts at 10 B`,bonus:`Accelerate starts at 10 B instead of 1,000 B.`,condition:{kind:`clockSpeedLevel`,min:10}},{id:`warrantyVoid`,name:`Warranty void`,group:`earlyFactory`,trigger:`Overclock for the first time`,short:`Overclock`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},condition:{kind:`overclocked`}},{id:jr,details:`Any button on any screen works, as long as all ten clicks are on the same one. Automation does not count, and clicking a different button in between starts the count over. Buy max makes each purchase buy every affordable level.`,name:`Click fast, buy max`,group:`earlyFactory`,trigger:`Click one button 10× within 1 second`,short:`Click ×10 in 1 s`,shortBonus:`Unlocks Buy max`,bonus:`Unlocks Buy max (Firmware → Prestige)`,progressLabel:`Best`,condition:{kind:`anyOf`,conditions:[{kind:`counter`,key:`maxRapidClicks`,min:10},{kind:`legacyBuyMax`}]}},...Sr.map((e,t)=>({id:`levelPower${t+1}`,name:[`High five`,`Five alive`,`Take five`,`The Fifth Element`,`Jackson 5`,`Six pack`,`Lucky seven`,`Eight is enough`,`Cloud nine`,`Perfect ten`][t],group:`levelPower`,trigger:`Complete ${xr(e)} levels on ${q[e-1].name}`,short:`${q[e-1].symbol} level ${xr(e)}`,shortBonus:`+${hr} per-level multiplier`,bonus:`Per-level multiplier +${hr} (×${Cr} with all ten)`,condition:{kind:`tierLevel`,tierId:q[e-1].id,min:xr(e)+1}})),{id:`overclockStep1`,name:`Patient Overclock`,group:`overclockStep`,short:`First Overclock at 6+`,shortBonus:`Overclock step −1`,trigger:`First Overclock of a Purge at 6+ levels`,bonus:`Overclock step +4 → +3`,details:`Levels are completed last-tier levels. The Overclock step is how many more completed levels each later Overclock needs than the one before.`,condition:{kind:`counter`,key:`maxFirstOverclock`,min:6}},{id:`overclockStep2`,name:`Overclock fast`,group:`overclockStep`,short:`Purge with ≤10 Scale Ups per Overclock`,shortBonus:`Overclock step −1`,trigger:`Purge with ≤10 Scale Ups per Overclock`,bonus:`Overclock step +3 → +2`,details:`After earning Patient Overclock, reach Overclock readiness and Purge. The Scale Up counter must stay at 10 or less in each stretch, including the stretch before Purge. Each Overclock starts a new count. Scale Up Head Start counts; Accelerate is allowed.`,condition:{kind:`counter`,key:`acceleratelessOverclocks`,min:1}},{id:`overclockStep3`,name:`Beyond Googol`,group:`overclockStep`,short:`DeGoogol, Overclock at 12+`,shortBonus:`Overclock step −1`,trigger:`After DeGoogol, Overclock at 12+ levels`,bonus:`Overclock step +2 → +1`,details:`Counts only after Overclock fast. Levels are completed last-tier levels.`,condition:{kind:`counter`,key:`overflowDeepOverclock`,min:1}},{id:`powerUser`,name:`Power user`,group:`power`,trigger:`Unlock the Power page`,short:`Unlock Power`,condition:{kind:`powerPageUnlocked`}},{id:`batteriesIncluded`,name:`Batteries included`,group:`power`,trigger:`Build your first Battery`,short:`First Battery`,condition:{kind:`computeEntityBuilt`,fromIndex:1}},{id:`turboButton`,name:`Turbo button`,group:`power`,trigger:`Activate your first Turbo Boost`,short:`First Turbo`,condition:{kind:`counter`,key:`turboBoosts`,min:1}},{id:`stackOverflow`,name:`Stack Overflow`,group:`power`,trigger:`Stack a Boost to its maximum`,short:`Max Boost stack`,condition:{kind:`counter`,key:`maxBoostStack`,min:1}},{id:`coldFusion`,name:`Cold fusion`,group:`power`,trigger:`Build your first Fusion`,short:`First Fusion`,condition:{kind:`computeEntityBuilt`,fromIndex:9}},{id:`justGoogolIt`,name:`Just Googol it`,group:`firstPurge`,trigger:`Reach 1 Googol Bytes`,short:`1 Googol Bytes`,reveal:{kind:`storageUnlocked`},condition:{kind:`googolReached`}},{id:`remindMeLater`,name:`Remind me later`,group:`secrets`,secret:!0,trigger:`Leave a Purge pending for over 1 hour of play`,short:`Purge pending >1 h`,shortBonus:`A snooze button for your snooze button`,condition:{kind:`purgeWait`}},{id:`hibernate`,name:`Hibernate`,group:`firstPurge`,trigger:`Stay away until your Sleep mode cap is full`,short:`Max out a Sleep mode nap`,condition:{kind:`counter`,key:`fullSleeps`,min:1}},{id:`startAllOver`,name:`Wait, do I start all over?`,group:`firstPurge`,trigger:`Purge for the first time`,short:`Purge`,condition:{kind:`lifetimePurges`,min:1}},{id:`tenTypes`,name:`There are 10 types of people`,group:`firstPurge`,trigger:`Purge at least 2 times`,short:`Purge ×2`,condition:{kind:`lifetimePurges`,min:2}},{id:`scriptKiddie`,name:`Script kiddie`,group:`firstPurge`,trigger:`Unlock your first autobuyer`,short:`First autobuyer`,condition:{kind:`autobuyers`,mode:`any`}},{id:`jumpTheQueue`,name:`Jump the Queue`,group:`firstPurge`,reveal:{kind:`autobuyers`,mode:`any`},short:`Start 3 tiers ahead of autobuyers`,trigger:`Start 3 tiers ahead of a lower autobuyer`,details:`Your chosen tier must have zero owned units and an unlocked autobuyer. A lower tier must own units and have an enabled autobuyer that can afford its next purchase from the same Bits balance before you buy. The current Buy mode decides whether it needs one unit or the rest of a level. Each tier counts once, across resets. Afterwards tier autobuyers prioritize tiers with zero owned units, in KB → QB order within each group.`,shortBonus:`Autobuyers start empty tiers first`,bonus:`Autobuyers fill empty tiers first`,condition:{kind:`queueJumpTiers`,min:3}},{id:`hex10`,name:`0x10`,group:`firstPurge`,trigger:`Purge at least 16 times`,short:`Purge ×16`,shortBonus:`Purge Dividend level 1, free`,bonus:`Unlocks a 10% Purge Dividend`,condition:{kind:`lifetimePurges`,min:16}},{id:`cronJob`,name:`Cron job`,group:`firstPurge`,trigger:`Unlock every tier autobuyer`,short:`All autobuyers`,condition:{kind:`autobuyers`,mode:`all`}},{id:`noHands`,name:`Look ma, no hands`,group:`secrets`,secret:!0,trigger:`Purge with no manual tier purchase`,short:`Hands-free Purge`,shortBonus:`A round of applause. No hands involved.`,condition:{kind:`counter`,key:`handsFreePurges`,min:1}},{id:`stillClicker`,name:`Oh, it's still a clicker game!`,group:`secrets`,secret:!0,trigger:`Ping while every tier autobuyer is unlocked`,short:`Ping, all automated`,shortBonus:`A mouse click, signed by the mouse`,condition:{kind:`counter`,key:`automatedPings`,min:1}},{id:`lossless`,name:`Lossless`,group:`latePurge`,trigger:`Buy your first Compression level`,short:`Compression 1`,condition:{kind:`doublePpLevel`,min:1}},{id:`middleOut`,name:`Middle-out`,group:`latePurge`,trigger:`Reach Compression level 5`,short:`Compression 5`,condition:{kind:`doublePpLevel`,min:5}},{id:`zipBomb`,name:`Zip bomb`,group:`latePurge`,trigger:`Compress until 1 power earns 1 PP`,short:`1 power per PP`,condition:{kind:`onePowerPerPp`}},{id:`howHardCanItBe`,name:`How hard can it be?`,group:`factoryChallenges`,trigger:`Enter your first challenge`,short:`Enter a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`entered`}},{id:`altF4`,name:`Alt+F4`,group:`factoryChallenges`,trigger:`Exit a challenge`,short:`Exit a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`exited`}},{id:`f1ForHelp`,name:`F1 for help`,group:`factoryChallenges`,trigger:`Complete F1`,short:`Complete F1`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F1`}},{id:`f5f5f5`,name:`F5 F5 F5`,group:`factoryChallenges`,trigger:`Survive three refreshes in one F5 run`,short:`3 refreshes in F5`,condition:{kind:`challengeMilestone`,check:`runRefreshes`,min:3}},{id:`outOfMemory`,name:`Out of memory`,group:`factoryChallenges`,trigger:`Complete F8`,short:`Complete F8`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F8`}},{id:`blueScreen`,name:`Blue Screen`,group:`factoryChallenges`,trigger:`Lose a cycle to Bit Rot in F9`,short:`Bit Rot restart`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`bitRotLoss`}},{id:`functionRow`,name:`Function row`,group:`factoryChallenges`,trigger:`Complete F1–F12`,short:`Complete F1–F12`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedRange`,from:1,to:12}},{id:`f13Exists`,name:`F13 exists, apparently`,group:`factoryChallenges`,trigger:`Complete any challenge past F12`,short:`Complete F13+`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedAbove`,number:12}},{id:`brokenPencil`,name:`Broken Pencil`,group:`factoryChallenges`,trigger:`Win a Factory challenge you have already beaten`,short:`Win a repeated Factory challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`counter`,key:`factoryChallengeRepeatWin`,min:1}},{id:`whileTrue`,name:`while (true)`,group:`latePurge`,trigger:`Run Auto-Purge at a 1 second interval`,short:`Auto-Purge 1 s`,condition:{kind:`fastAutoPurge`}},{id:`notABug`,name:`It's not a bug, it's a feature`,group:`latePurge`,trigger:`Pass 1 Googol Bytes in Overflow mode`,short:`Googol in Overflow`,reveal:{kind:`fastAutoPurge`},condition:{kind:`overflowPastGoogol`}},{id:`bit64`,name:`64-bit upgrade`,group:`latePurge`,trigger:`Purge at least 64 times`,short:`Purge ×64`,condition:{kind:`lifetimePurges`,min:64}},{id:`devOps`,name:`DevOps`,group:`latePurge`,trigger:`Unlock every global automation`,short:`Unlock every automation`,condition:{kind:`allGlobalAutomations`}},{id:`someoneElsesComputer`,name:`The cloud is just someone else's computer`,group:`latePurge`,trigger:`Buy your first Supercloud`,short:`First Supercloud`,reveal:{kind:`computeFlopsPageUnlocked`},condition:{kind:`superCloudOwned`}},{id:`offAndOn`,name:`Have you tried turning it off and on again?`,group:`reboot`,trigger:`Reboot for the first time`,short:`Reboot`,condition:{kind:`eraCount`,min:1}},{id:`rmRf`,name:`rm -rf`,group:`reboot`,trigger:`Reformat the Byte Foundry`,short:`Reformat Foundry`,condition:{kind:`counter`,key:`reformats`,min:1}},{id:`broadband`,name:`Broadband`,group:`reboot`,trigger:`Reformat the Byte Foundry 5 times`,short:`Reformat Foundry ×5`,condition:{kind:`counter`,key:`reformats`,min:5}},{id:`kernelPanic`,name:`Kernel panic`,group:`secrets`,secret:!0,trigger:`Reboot twice within an hour of play`,short:`Reboot ×2 in 1 h`,shortBonus:`A rubber duck in crisis counselling`,condition:{kind:`counter`,key:`quickReboots`,min:1}},{id:`blinkOfAnEye`,name:`Blink of an eye`,group:`secrets`,secret:!0,short:`Upgrade any autobuyer to 100 ms or less`,shortBonus:`A photo of your eyelids, from the inside`,condition:{kind:`counter`,key:`fastAutobuyerUpgrade`,min:1}},{id:`selfDestructMessage`,name:`This message will self-destruct in 5 seconds`,group:`secrets`,secret:!0,short:`Set achievement notifications to 5 seconds`,shortBonus:`A receipt that’s already ash`,condition:{kind:`counter`,key:`selfDestructMessage`,min:1}},{id:`titleDeed`,name:`Title Deed`,group:`secrets`,secret:!0,short:`Expand a title to read its description`,shortBonus:`A deed to one square pixel`,condition:{kind:`counter`,key:`titleDescriptionOpened`,min:1}},{id:`feelingWacky`,name:`Im feeling wacky`,group:`secrets`,secret:!0,short:`Jump to the first Manual search result`,shortBonus:`A search engine with no brakes`,condition:{kind:`counter`,key:`manualLuckySearch`,min:1}},{id:`bitsOrBytes`,name:`2B || ~2b?`,group:`secrets`,secret:!0,short:`Select both Buy modes`,shortBonus:`A bit part in Hamlet.`,unlockFlavor:`That’s the question.`,condition:{kind:`counter`,key:`buyModesTried`,min:3}},{id:`loremIpsum`,name:`Lorem Ipsum`,group:`secrets`,secret:!0,short:`Find the filler text in the Manual`,shortBonus:`Placeholder reward goes here`,condition:{kind:`counter`,key:`manualPlaceholderOpened`,min:1}},{id:`writeThatDown`,name:`Write that down!`,group:`secrets`,secret:!0,short:`Make a local backup of your progress`,shortBonus:`A pen with unlimited undo`,condition:{kind:`counter`,key:`manualBackupMade`,min:1}},{id:`rtfm`,name:`RTFM`,group:`secrets`,secret:!0,trigger:`Open the Manual from an achievement`,short:`Tap an achievement ⓘ`,shortBonus:`A bookmark for the page you won’t read`,condition:{kind:`counter`,key:`manualLinks`,min:1}},{id:`darkModeEnjoyer`,name:`Dark mode enjoyer`,group:`secrets`,secret:!0,trigger:`Switch the theme 10 times in one session`,short:`Switch theme 10× in a session`,shortBonus:`Sunglasses for your monitor`,condition:{kind:`counter`,key:`themeSwitches`,min:10}},{id:`notFound`,name:`404 Not Found`,group:`secrets`,secret:!0,short:`Open the onion address on the Dark Web`,shortBonus:`An onion with no forwarding address`,condition:{kind:`counter`,key:`darkWebAddressTapped`,min:1}},{id:`theCodeIsALie`,name:`The Code Is a Lie`,group:`secrets`,secret:!0,short:`Tap Cheat Codes in the Manual`,shortBonus:`A slice of cake that isn’t there`,condition:{kind:`counter`,key:`manualCheatCodesOpened`,min:1}},{id:`ctrlAltDel`,name:`Ctrl+Alt+Del`,group:`secrets`,secret:!0,short:`Open the Task Manager`,shortBonus:`One spare Ctrl key. Still no Esc.`,condition:{kind:`counter`,key:`taskManagerOpened`,min:1}},{id:`agreeToTerms`,name:`I have read and agree to the Terms`,group:`secrets`,secret:!0,trigger:`Open the Terms and return within ${zr/1e3} s`,short:`Skim the Terms in ${zr/1e3} s`,shortBonus:`A diploma in not reading the fine print`,condition:{kind:`counter`,key:`termsSkimmed`,min:1}},{id:`areYouSure`,name:`Are you sure? [y/N]`,group:`secrets`,secret:!0,short:`Cancel a confirmation`,shortBonus:`A trophy for almost doing something`,condition:{kind:`counter`,key:`confirmCancels`,min:1}},{id:`paymentRequired`,name:`402 Payment Required`,group:`secrets`,secret:!0,trigger:`Tap an unaffordable Buy 10 times in a session`,short:`Tap 10× on a Buy you can't afford`,shortBonus:`A coupon for one free declined payment`,condition:{kind:`counter`,key:`unaffordableTaps`,min:10}},{id:`nightOwl`,name:`Night owl`,group:`secrets`,secret:!0,trigger:`Play between ${Lr[0]} and ${Lr[1]} AM`,short:`Play at ${Lr[0]}–${Lr[1]} AM`,shortBonus:`A mug of imaginary coffee`,condition:{kind:`counter`,key:`nightOwl`,min:1}},{id:`flashbang`,name:`Flashbang`,group:`secrets`,secret:!0,trigger:`Switch to the light theme between ${Rr[0]}:00 and ${Rr[1]}:00`,short:`Go light theme at night`,shortBonus:`An apology from the colour white`,condition:{kind:`counter`,key:`flashbang`,min:1}},{id:`webCrawler`,name:`Web crawler`,group:`secrets`,secret:!0,trigger:`Visit every page in the menu in one session`,short:`Visit every page in a session`,shortBonus:`A tiny pair of shoes. You need four.`,condition:{kind:`counter`,key:`webCrawler`,min:1}},{id:`onionRouting`,name:`Onion routing`,group:`secrets`,secret:!0,trigger:`Earn 10 other secret achievements`,short:`Peel 10 secret layers`,shortBonus:`An onion that refuses to identify itself`,condition:{kind:`secretsEarned`,min:10}},{id:`upsideDownMonitor`,name:`Why is my monitor upside down?`,group:`secrets`,secret:!0,short:`Keep the Factory upside down for 10 seconds`,shortBonus:`A gravity-defying warranty.`,unlockFlavor:`Nothing wrong with the hardware. It’s the software that flipped.`,invertToast:!0,condition:{kind:`counter`,key:`factoryUpsideDown`,min:1}},{id:`pandorasBox`,name:`Pandora’s Box`,group:`secrets`,secret:!0,short:`Open your first Dark Web leak`,shortBonus:`A box with no undo button.`,unlockFlavor:`The FBI would like to know your location.`,condition:{kind:`counter`,key:`firstDarkWebLeakOpened`,min:1}},{id:`tearOne`,name:`Tear One`,group:`secrets`,secret:!0,trigger:`Open 3 different leak details in one visit`,short:`Read three discovered leaks in one visit`,shortBonus:`One tissue, end-to-end encrypted.`,unlockFlavor:`Peel back enough layers and even incognito can’t hide the tears.`,condition:{kind:`counter`,key:`darkWebLeaksRead`,min:3}},{id:`popcorn`,name:`Popcorn`,group:`reboot`,trigger:`Earn 100 Kernels in total`,short:`100 Kernels`,condition:{kind:`kernelsEarned`,min:100}}].map(e=>({secret:!1,platformDependent:!1,progressLabel:null,details:null,trigger:null,bonus:null,rewardReplaces:null,effect:null,short:null,shortBonus:null,reveal:void 0,...e})),Vr=[{id:`ping`,name:`Ping`,members:[`helloWorld`,`pingOfDeath`,`pressAnyKey`]},{id:`bitrateGain`,name:`Bitrate gain`,members:Nr.map((e,t)=>`bitrateGain${t+1}`)},{id:`poolReset`,name:`Reclamation`,members:Dr.map((e,t)=>`reclaim${t+1}`)},{id:`tierBought`,name:`First purchase`,members:q.map((e,t)=>`tier${String(t+1).padStart(2,`0`)}Bought`)},{id:`accelerate`,name:`Accelerate`,members:[`tickTock`,`megahertzMyth`]},{id:`levelPower`,name:`Level power`,members:Sr.map((e,t)=>`levelPower${t+1}`)},{id:`overclockStep`,name:`Overclock step`,members:[`overclockStep1`,`overclockStep2`,`overclockStep3`]}],Hr=Object.fromEntries(Vr.flatMap(e=>e.members.map((t,n)=>[t,{...e,level:n+1}]))),Ur=Object.fromEntries(Br.map(e=>[e.id,e])),Wr=3.5,Gr=1024,Kr=1e3,qr=8*Kr**2/10,Jr=(e=1)=>({startBits:8,endBits:.8*Kr**(Math.max(1,Math.floor(Number(e)||1))+1)}),Yr=.5,Xr=.9,Zr=8e3,Qr=8*Gr,$r=8e3,ei=qr/2,ti=[{inputField:`computeCores`,outputField:`computeNodes`,autoFlagField:`autoMergeCoresIntoNode`,timerField:`computeCoresMergeRemainingSeconds`,label:`Cells→Batteries`},{inputField:`computeNodes`,outputField:`computeClusters`,autoFlagField:`autoMergeNodesIntoCluster`,timerField:`computeNodesMergeRemainingSeconds`,label:`Batteries→Packs`},{inputField:`computeClusters`,outputField:`computeNetworks`,autoFlagField:`autoMergeClustersIntoNetwork`,timerField:`computeClustersMergeRemainingSeconds`,label:`Packs→Banks`},{inputField:`computeNetworks`,outputField:`computeGrids`,autoFlagField:`autoMergeNetworksIntoGrid`,timerField:`computeNetworksMergeRemainingSeconds`,label:`Banks→Generators`},{inputField:`computeGrids`,outputField:`computeFabrics`,autoFlagField:`autoMergeGridsIntoFabric`,timerField:`computeGridsMergeRemainingSeconds`,label:`Generators→Turbines`},{inputField:`computeFabrics`,outputField:`computeClouds`,autoFlagField:`autoMergeFabricsIntoCloud`,timerField:`computeFabricsMergeRemainingSeconds`,label:`Turbines→Plants`},{inputField:`computeClouds`,outputField:`computeDatacenters`,autoFlagField:`autoMergeCloudsIntoDatacenter`,timerField:`computeCloudsMergeRemainingSeconds`,label:`Plants→Grids`},{inputField:`computeDatacenters`,outputField:`computeSupercomputers`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,timerField:`computeDatacentersMergeRemainingSeconds`,label:`Grids→Reactors`},{inputField:`computeSupercomputers`,outputField:`computeMegacomputers`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,timerField:`computeSupercomputersMergeRemainingSeconds`,label:`Reactors→Fusions`}],ni={burst:{multiplier:20,durationSeconds:600,poolBonusPercent:200},standard:{multiplier:5,durationSeconds:3600,poolBonusPercent:50},sustain:{multiplier:2,durationSeconds:36e3,poolBonusPercent:10}},ri=`sustain`,ii=[`Cell`,`Battery`,`Pack`,`Bank`,`Generator`,`Turbine`,`Plant`,`Grid`,`Reactor`,`Fusion`],ai=[`Cells`,`Batteries`,`Packs`,`Banks`,`Generators`,`Turbines`,`Plants`,`Grids`,`Reactors`,`Fusions`],oi=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],si=[1,10,100],ci=[9,9,9],li=1e3,ui=[li,1e4,1e5],di=[...si,...ui],fi=[`KB`,`MB`,`GB`,`TB`,`PB`,`EB`,`ZB`,`YB`,`RB`,`QB`],pi=10*si.length,mi=[1,10,100,1e3],hi=.5,gi=86400,_i=14400,vi=14400,yi=[4,40,400,4e3,4e4],bi=2e3,xi=1024,Si=.1,Ci=.01,wi=.1,Ti=Math.floor(Math.log2(xi)),Ei=.9,Di=.01,Oi={speedUp:8,scaleUp:16,restage:32,overclock:64,purge:128},ki={speedUp:{baseCost:8,baseSeconds:1},scaleUp:{baseCost:16,baseSeconds:64},restage:{baseCost:32,baseSeconds:128},overclock:{baseCost:32,baseSeconds:256},purge:{baseCost:64,baseSeconds:1024}},Ai={baseCost:100,baseSeconds:16},ji=.01,Mi=1e3,Ni=.1,Pi=.01,Fi=.01,Ii=.1,Li=1e3,Ri=1e30,zi=1e-4,Bi=[{id:`flop01`,name:`Cores`,outputLabel:`KFlops`,symbol:`KF`,baseCostPP:1e3,boostsTierId:`tier01`},{id:`flop02`,name:`Chips`,outputLabel:`MFlops`,symbol:`MF`,baseCostPP:1e6,boostsTierId:`tier02`},{id:`flop03`,name:`Servers`,outputLabel:`GFlops`,symbol:`GF`,baseCostPP:1e9,boostsTierId:`tier03`},{id:`flop04`,name:`Racks`,outputLabel:`TFlops`,symbol:`TF`,baseCostPP:1e12,boostsTierId:`tier04`},{id:`flop05`,name:`Pods`,outputLabel:`PFlops`,symbol:`PF`,baseCostPP:1e15,boostsTierId:`tier05`},{id:`flop06`,name:`Clusters`,outputLabel:`EFlops`,symbol:`EF`,baseCostPP:1e18,boostsTierId:`tier06`},{id:`flop07`,name:`Datacenters`,outputLabel:`ZFlops`,symbol:`ZF`,baseCostPP:1e21,boostsTierId:`tier07`},{id:`flop08`,name:`Regions`,outputLabel:`YFlops`,symbol:`YF`,baseCostPP:1e24,boostsTierId:`tier08`},{id:`flop09`,name:`Clouds`,outputLabel:`RFlops`,symbol:`RF`,baseCostPP:1e27,boostsTierId:`tier09`},{id:`flop10`,name:`Superclouds`,outputLabel:`QFlops`,symbol:`QF`,baseCostPP:1e30,boostsTierId:`tier10`}],Vi=Object.assign(Object.create(null),Object.fromEntries(Bi.map(e=>[e.id,e]))),Hi=Object.assign(Object.create(null),Object.fromEntries(Bi.map((e,t)=>[e.id,t]))),Ui=Kn,Wi=[0,10,60,600,3600,21600,86400],Gi=[0,1.5,2,5,10,100],Ki=1e-5,qi=[{id:`hyperscalerEfficiency`,levelField:`hyperscalerEfficiencyLevel`,costBase:1,costGrowth:10,maxLevel:10},{id:`eonAmplifier`,levelField:`eonAmplifierLevel`,costBase:10,costGrowth:10,maxLevel:9}],Ji=Object.assign(Object.create(null),Object.fromEntries(qi.map(e=>[e.id,e]))),Yi=(...e)=>t=>t.theme.game?G(...e):null,Xi={light:{frame:14,white:20},dark:{frame:10,white:4}},Zi=Yi`
  border: ${e=>e.theme.game.frameWidth??`1.5px`} solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
  border-radius: ${e=>e.theme.game.corner??e.theme.radius.lg};
  background-image: ${e=>e.theme.game.edge?`${e.theme.game.edge}, `:``}linear-gradient(
    to bottom,
    ${e=>e.theme.game.gloss?`color-mix(in srgb, ${e.theme.game.frame} ${Xi[e.theme.mode].frame}%, color-mix(in srgb, white ${Xi[e.theme.mode].white}%, transparent)), transparent 1.4rem`:`color-mix(in srgb, ${e.theme.game.frame} 9%, transparent), transparent 2.5rem`}
  );
  ${e=>e.theme.game.edge&&`background-size: 100% 2px, auto; background-repeat: no-repeat;`}
  box-shadow:
    inset 0 1px 0 ${e=>e.theme.game.bevelHigh},
    inset 0 -2px 0 ${e=>e.theme.game.bevelLow},
    0 4px 14px ${e=>e.theme.game.depth};
`,Qi=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),$i=o(((e,t)=>{t.exports=Qi()})),J=$i(),ea={primary:`accent`,success:`good`,prestige:`warn`,info:`info`,smart:`violet`,neutral:`textMuted`,ghost:`textMuted`,danger:`danger`,plain:`text`},ta=({variant:e,color:t,theme:n,disabled:r})=>{let i=e&&ea[e];return i?r?n.color.disabled:n.color[i]:t},na={white:`255, 255, 255`,darkgrey:`169, 169, 169`},ra=e=>{let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n,16);return`${r>>16&255}, ${r>>8&255}, ${r&255}`},ia=e=>e?e.startsWith(`#`)?ra(e):na[e]??`255, 255, 255`:`255, 255, 255`,aa=Ln`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: 0 0 8px 2px rgba(var(--glow-rgb), 0.55); }
`,oa=Ln`
  0%, 100% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 10px 2px rgba(var(--glow-rgb), 0.6); }
`,sa=Yi`
  --game-bevel: inset 0 1px 0 ${e=>e.theme.game.bevelHigh};
  --game-ledge: color-mix(in srgb, ${e=>ta(e)??e.theme.color.borderStrong} 45%, ${e=>e.theme.game.depth});
  border-width: 2px;
  border-radius: ${e=>e.theme.game.corner??`9px`};
  background-image: ${e=>e.$progress==null&&e.$secondaryProgress==null?`linear-gradient(to bottom, ${e.theme.game.bevelHigh}, transparent 60%)`:null};
  box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge);
  animation: ${e=>e.$pulse&&!e.disabled?G`${oa} 1.8s ease-in-out infinite`:`none`};
  transition: filter 0.15s ease, transform 0.06s ease, box-shadow 0.06s ease;

  &:disabled {
    box-shadow: var(--game-bevel), 0 2px 0 var(--game-ledge);
  }

  &:active:not(:disabled) {
    transform: translateY(3px);
    box-shadow: var(--game-bevel), 0 0 0 var(--game-ledge);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,ca=e=>Math.min(100,Math.max(0,e??0)),la=({disabled:e,$progress:t,$secondaryProgress:n,$progressColor:r,$secondaryProgressColor:i,theme:a})=>{if(t==null&&n==null)return null;let o=r??a.color.good,s=i??a.color.warn,c=e?`20`:`61`,l=e?`20`:`52`;return G`
    background: linear-gradient(
      to right,
      ${o}${c} 0%,
      ${o}${c} var(--fill-start, 0%),
      ${s}${l} var(--fill-start, 0%),
      ${s}${l} var(--fill-end, 0%),
      transparent var(--fill-end, 0%),
      transparent 100%
    ), ${a.color.surfaceSunken};
  `},ua=({style:e,$progress:t,$secondaryProgress:n})=>{if(t==null&&n==null)return{style:e};let r=ca(t),i=ca(r+(n??0));return{style:{...e,"--fill-start":`${r}%`,"--fill-end":`${i}%`}}},Y=K.button.withConfig({shouldForwardProp:e=>e!==`variant`}).attrs(ua)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95em;
  font-weight: 600;
  margin: 0;
  padding: 0.5em 0.9em;
  border-radius: 6px;
  color: ${ta};
  border: 1.5px solid ${ta};
  background: ${e=>e.theme.color.surfaceSunken};
  ${la}
  cursor: ${e=>e.disabled?`not-allowed`:`pointer`};
  --glow-rgb: ${e=>ia(ta(e))};
  animation: ${e=>e.$pulse&&!e.disabled?G`${aa} 1.8s ease-in-out infinite`:`none`};
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.25);
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid ${ta};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${sa}
`,da=K.span.attrs({"aria-hidden":!0})`
  flex: 0 0 auto;
`,fa=K.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,pa=/^[^\p{L}\p{N}$€£(\[{"'“‘…+\-−×]/u,ma=({children:e})=>{let t=Array.isArray(e)?e:[e];if(!t.every(e=>typeof e==`string`||typeof e==`number`))return(0,J.jsx)(fa,{children:e});let n=t.join(``),r=n.indexOf(` `);return r===-1||!pa.test(n)?(0,J.jsx)(fa,{children:n}):(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(da,{children:n.slice(0,r+1)}),(0,J.jsx)(fa,{children:n.slice(r+1)})]})},ha=K.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,ga=`[aria-modal="true"]:not([data-guide-sheet]), [data-nav-overlay], [data-guide-blocker]`,_a=`[data-achievement-toast]`,va=[`aria-modal`,`data-guide-sheet`,`data-nav-overlay`,`data-guide-blocker`,`data-achievement-toast`],ya=(e=!1)=>!!document.querySelector(e?ga:`${ga}, ${_a}`),ba=(e,{ignoreAchievementToasts:t=!1}={})=>{let[n,r]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{if(!e){r(null);return}let n=()=>{let e=ya(t);r(n=>n?.ignoreAchievementToasts===t&&n.blocked===e?n:{ignoreAchievementToasts:t,blocked:e})},i=new MutationObserver(n);return i.observe(document.body,{childList:!0,subtree:!0,attributeFilter:va}),n(),()=>i.disconnect()},[e,t]),e&&(n?.ignoreAchievementToasts!==t||n.blocked)},xa=12e3,Sa=K.aside`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  inline-size: min(22rem, calc(100% - 2rem));
  inset-block-end: calc(${e=>e.$bottomClearance} + ${e=>e.$reserveMeter?`3.15rem`:`0.65rem`});
  inset-inline-start: 50%;
  padding: 0.65rem 0.75rem 0.35rem;
  position: fixed;
  transform: translateX(-50%);
  z-index: 855;
  p { margin: 0; }
  small { display: block; margin-block-start: 0.15rem; color: ${e=>e.theme.color.textMuted}; }
  .actions { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: 0.5rem; }
  button {
    min-block-size: 44px; min-inline-size: 44px; padding-inline: 0.25rem; border: 0;
    background: none; color: inherit; cursor: pointer; font: inherit;
  }
  button:first-child { color: ${e=>e.theme.color.accent}; font-weight: 650; }
  button:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 1px; }
`,Ca=e=>(document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)),wa=()=>document.visibilityState!==`hidden`,Ta=(e,t,n,r=!0)=>{let i=(0,W.useRef)(null),[a,o]=(0,W.useState)(null),s=n.join(`,`);return(0,W.useEffect)(()=>{if(i.current?.epoch!==e&&(i.current={epoch:e,ids:new Set(t)}),!r)return;let n=s?s.split(`,`).filter(e=>!i.current.ids.has(e)):[];if(n.length){for(let e of n)i.current.ids.add(e);o(t=>({epoch:e,ids:[...t?.epoch===e?t.ids:[],...n]}))}},[e,t,s,r]),{ids:r&&a?.epoch===e?a.ids.filter(e=>n.includes(e)):[],dismiss:()=>o(null)}},Ea=({title:e,summary:t,bottomClearance:n,reserveMeter:r,onOpen:i,onDismiss:a})=>{let[o,s]=(0,W.useState)(!1),[c,l]=(0,W.useState)(!1),u=(0,W.useRef)(a);return(0,W.useEffect)(()=>{u.current=a},[a]),(0,W.useEffect)(()=>{if(o||c)return;let e=setTimeout(()=>u.current(),xa);return()=>clearTimeout(e)},[o,c]),(0,J.jsxs)(Sa,{"data-notice-center":!0,"aria-label":`New Factory Challenges`,$bottomClearance:n,$reserveMeter:r,onPointerEnter:e=>{e.pointerType===`mouse`&&s(!0)},onPointerLeave:()=>s(!1),onFocus:()=>l(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||l(!1)},children:[(0,J.jsxs)(`div`,{children:[(0,J.jsx)(`p`,{children:(0,J.jsx)(`strong`,{children:e})}),(0,J.jsx)(`small`,{children:t})]}),(0,J.jsxs)(`div`,{className:`actions`,children:[(0,J.jsx)(`button`,{type:`button`,onClick:i,children:`View Challenges`}),(0,J.jsx)(`button`,{type:`button`,onClick:a,children:`Dismiss`})]})]})},Da=({ids:e,eligible:t,...n})=>{let r=(0,W.useSyncExternalStore)(Ca,wa,()=>!0),i=!!(t&&e.length&&r),a=ba(i),o=i&&!a,s=o?e.map(e=>or[e]?.codename).filter(Boolean):[],c=e.length===1?`Factory Challenge unlocked`:`${e.length} Factory Challenges unlocked`,l=s.slice(0,2).join(` · `)+(s.length>2?` +${s.length-2} more`:``);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ha,{"aria-live":`polite`,"aria-atomic":`true`,role:`status`,children:o?`${c}. ${l}`:``}),o&&(0,J.jsx)(Ea,{title:c,summary:l,...n},e.join(`,`))]})},Oa={scaleUp:{startCost:10,maxLevel:6},overclock:{startCost:50,maxLevel:10}},ka=(e,t)=>{let n=Object.hasOwn(Oa,e)?Oa[e].maxLevel:0;return Number.isFinite(t)?Math.max(0,Math.min(n,Math.floor(t))):0},Aa=(e,t)=>ka(t,e?.factoryTuning?.[t]),ja=(e,t)=>{if(!Object.hasOwn(Oa,t))return null;let n=Oa[t],r=Aa(e,t);return r<n.maxLevel?n.startCost*10**r:null},Ma=e=>({scaleUp:Aa(e,`scaleUp`),overclock:Aa(e,`overclock`)}),Na=e=>Number.isFinite(e)&&e>=0,Pa=e=>{if(Array.isArray(e.era?.recentPrestiges))return e.era.recentPrestiges.slice(0,10);let t=e.prestigeMuseum?.history;return Array.isArray(t)?t.slice(0,10).map(e=>({kind:`purge`,number:e?.purgeNumber,seconds:null})):[]},Fa=(e,t,n,r)=>[{kind:t,number:n,seconds:Na(r)?r:null},...Pa(e).slice(0,9)],Ia=e=>Number.isFinite(e)&&e>0?e:0,La=e=>Math.min(10,Math.floor(Ia(e))),Ra=(e=0)=>({level:La(e),shortest:0,bestAward:0,bestSeconds:0,cycleSeconds:0,progress:0,pending:0,roundingDebt:0}),za=e=>{if(!e||typeof e!=`object`)return{...Ra(),cycleSeconds:null};let t=Ia(e.shortest),n=Ia(e.bestAward),r=Ia(e.bestSeconds);return{level:La(e.level),cycleSeconds:Number.isFinite(e.cycleSeconds)&&e.cycleSeconds>=0?e.cycleSeconds:null,shortest:t&&n&&r?Math.max(.001,Math.min(t,r)):0,bestAward:t&&r?n:0,bestSeconds:t&&n?Math.max(.001,r):0,progress:La(e.level)>0&&Number.isFinite(e.progress)&&e.progress>=0&&e.progress<1?e.progress:0,pending:La(e.level)?Ia(e.pending):0,roundingDebt:La(e.level)&&Number.isFinite(e.roundingDebt)?e.roundingDebt:0}},Ba=(e,t,n)=>{let r=za(e);if(!Ia(t)||!Ia(n))return r;let i=Math.max(.001,n),a=t/i,o=r.bestSeconds?r.bestAward/r.bestSeconds:0,s=a>o||a===o&&t>r.bestAward;return{...r,shortest:r.shortest?Math.min(r.shortest,i):i,bestAward:s?t:r.bestAward,bestSeconds:s?i:r.bestSeconds}},Va=e=>{let t=La(e?.level);return t===0||t>=10?null:100**t},Ha=(e,t=e?.level)=>{let n=e?.shortest??0,r=e?.bestSeconds??0,i=La(t)/10;return{amount:r>0?(e.bestAward??0)*(n/r)*i:0,interval:n}},Ua=(e,t)=>{if(!Ia(t))return e;let n=e.purge?.dividend??za(null),r=n.cycleSeconds==null?null:n.cycleSeconds+t,{amount:i,interval:a}=Ha(n);if(!n.level||!Ia(i)||!Ia(a))return r===n.cycleSeconds?e:{...e,purge:{...e.purge,dividend:{...n,cycleSeconds:r}}};let o=t/a,s=n.progress+o,c=Math.floor(s+1e-10),l=Math.max(0,s-c),u=n.pending??0,d=c>0?i*l:u+i*o,f=c>0?u+i*Math.max(0,o-l):0;if(!Number.isFinite(f)||!Number.isFinite(d))return e;let p=e.purge.points??0,m=f>0?f-(n.roundingDebt??0):0,h=Math.min(Number.MAX_VALUE,p+Math.max(0,m)),g=f>0?h-p-m:n.roundingDebt??0;return{...e,purge:{...e.purge,points:h,dividend:{...n,cycleSeconds:r,progress:l,pending:d,roundingDebt:g}}}},Wa=(e,t=1)=>100*t**(1-2*Math.min(1,Math.max(0,e))),Ga=(e,t,n,r,i=1)=>{if(!(n>0&&r>0))return null;let a=Math.max(0,e),o=Math.min(n,t);if(o<=a)return null;if(i===1)return(o-a)/r;let s=2*Math.log(i);return n/r*i**(2*a/n-1)*Math.expm1(s*((o-a)/n))/s},Ka=(e,t,n,r,i=1)=>{if(!(t>0&&n>0&&r>0))return 0;let a=Math.max(0,e),o=t-a;if(o<=0)return 0;if(i===1)return Math.min(o,n*r);if(r>=Ga(a,t,t,n,i))return o;let s=2*Math.log(i);return Math.min(o,Math.log1p(n/t*s*i**(1-2*a/t)*r)/s*t)},X=e=>Math.max(0,Number.isFinite(e)?e:0),qa=new Intl.NumberFormat(`en-US`),Ja=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:0}),Ya=1e4,Xa=1e3,Za=1+1e-12,Qa=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t*Za;n>=10&&(n/=10,t+=1),n<1&&(n*=10,--t);let r=Math.floor(n*Xa)/Xa;return`${Number(r.toFixed(3))}e${t}`},Z=e=>{let t=X(e);return t<Ya?qa.format(t):Qa(t)},$a=1e-9,eo=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t;return Math.abs(n-8)>$a?null:`${Qa(10**t)} ${Un(Hn)}`},to=e=>{let t=Math.floor(X(e)),n=Un(Gn);return t<Ya?`${Ja.format(t)} ${n}`:eo(t)??`${Qa(t)} ${n}`},no=e=>{let t=Math.floor(X(e)),n=Un(Hn);return t<Ya?`${Ja.format(t)} ${n}`:`${Qa(t)} ${n}`},ro=8e3,io=e=>{let t=Math.floor(X(e));if(t<ro)return to(t);let n=Math.floor(t/8);return n<Ya?`${Ja.format(n)} B`:`${Qa(n)} B`},ao=e=>!!or[e]&&sr.has(e),Q=e=>{let t=e.challenges?.active;return t&&ao(t)?or[t]:null},oo=(e,t)=>!!e.challenges?.completed?.[t],so=(e,t)=>Q(e)?.effect===t,co=(e,t)=>{let n=Q(e);return n?.effect===t?n.automation.key:null},lo=(e,t)=>({balance:Math.max(e.balance??0,X(t.resources?.[Gn])),clock:Math.max(e.clock??0,t.globalTickspeedMultiplier??0),owned:Object.fromEntries(q.map(n=>[n.id,Math.max(e.owned?.[n.id]??0,t.owned?.[n.id]??0)])),purchaseLevels:Object.fromEntries(q.map(n=>[n.id,Math.max(e.purchaseLevels?.[n.id]??1,t.purchaseLevels?.[n.id]??1)]))}),uo=(e,t,n)=>Q(e)?.levers?.[t]??e.runLevers?.[t]??n,fo=(e,t)=>(co(e,`halfDuplex`)===t?$n:1)*uo(e,`production`,1),po=(e,t)=>{let n=Rn[t];if(!n)return n;let r=(co(e,`premiumTier`)===t?er:1)*uo(e,`costMultiplier`,1);return r===1?n:{...n,baseCost:n.baseCost*r}},mo=e=>so(e,`addressSpace`)?6:q.length,ho=e=>q[mo(e)-1],go=e=>Math.floor(X(e.challenges?.activeSeconds)/30+1e-9)%2==0,_o=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(!Q(e))return n;if(co(e,`clockGated`)===t||co(e,`dutyCycle`)===t&&!go(e))return 1;if(co(e,`daisyChain`)===t){let r=q[(zn[t]??1)-1];return Math.min(n,e.tickspeedLevels?.[r.id]??1)}return n},vo=e=>Q(e)?.goal??8e100,yo=(e,t)=>Qn.find(n=>n.automation.kind===e&&n.automation.key===t&&ao(n.id))??null,bo=(e,t,n)=>{let r=yo(t,n);return!!r&&!oo(e,r.id)},xo=()=>q[q.length-1].id,So=()=>({cycleSeconds:0,refreshes:0,haltSeconds:0,leakRemainder:0}),Co=1e-9,wo=1e-9,To=()=>{let e=new Set([Gn]);return q.forEach(t=>{e.add(t.costResourceId),t.producesResourceId!==`bytes`&&e.add(t.producesResourceId)}),[...e]},Eo=()=>({depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,purchased:0,boostersUnlocked:!1,autoConvertActive:!1,capacityLevel:0,boosterAuto:!1,resetCount:0,rebuilding:!1,bandwidthSteps:0}),Do=()=>{let e={};for(let t=1;t<=10;t+=1)e[t]=Eo();return e},Oo=()=>({resources:To().reduce((e,t)=>({...e,[t]:+(t===`base`)}),{}),owned:q.reduce((e,t)=>({...e,[t.id]:0}),{}),purchased:q.reduce((e,t)=>({...e,[t.id]:0}),{}),purchaseLevels:q.reduce((e,t)=>({...e,[t.id]:1}),{}),purchaseLevelProgress:q.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyers:q.reduce((e,t)=>({...e,[t.id]:null}),{}),autobuyersEnabled:q.reduce((e,t)=>({...e,[t.id]:!0}),{}),tickspeedLevels:q.reduce((e,t)=>({...e,[t.id]:1}),{}),autobuyerAttemptBudgets:q.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyerIntervalLevels:q.reduce((e,t)=>({...e,[t.id]:0}),{}),automationIntervalLevels:{speedUp:0,scaleUp:0,restage:0,overclock:0,purge:0},tierTickspeedIntervalLevels:q.reduce((e,t)=>({...e,[t.id]:0}),{}),automationAttemptBudgets:{speedUp:0,scaleUp:0,restage:0,overclock:0},tierTickspeedAttemptBudgets:q.reduce((e,t)=>({...e,[t.id]:0}),{}),autoOverclock:!1,autoOverclockEnabled:!0,computeAutoChargeEnabled:!0,tierTickspeedAutobuyer:q.reduce((e,t)=>({...e,[t.id]:!1}),{}),tierTickspeedAutobuyerEnabled:q.reduce((e,t)=>({...e,[t.id]:!0}),{}),tierProductionAccumulators:q.reduce((e,t)=>({...e,[t.id]:0}),{}),lastTierLevelCreditTimer:0,accelerateBoughtThisCycle:!1,overclockFastCapExceeded:!1,manualPurchaseThisCycle:!1,autoPurge:null,autoPurgeEnabled:!0,autoPurgeSettings:{targetPpExponent:0,minSeconds:0,bestMultiplier:0},globalTickspeedMultiplier:null,autoPurgeAttemptBudget:0,challenges:{active:null,activeSeconds:0,completed:{},bestSeconds:{},enteredCount:0,exitedCount:0,bitRotLosses:0,run:So(),pausedFactory:null},achievements:{earned:{},counters:{pings:0}},guides:{seen:{},catalog:2},daily:{runs:{},results:{},rewarded:{},rewardTiers:{},repairs:{},checkpointReceipts:{},monthlySpeedWins:0,streak:0,checkpoints:0,streakPaid:0,rewardChoice:`ask`,autoPause:{}},hackathon:{level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}},prestigeDoublePpLevel:0,playtimeBonusUnlocked:!1,buyMaxUnlocked:!1,sleepModeCapLevel:0,cacheWarmUnlocked:!1,scaleUpHeadStartLevel:0,factoryTuning:{scaleUp:0,overclock:0},prestigeSpeedBonusUnlocked:!1,speedBonusGrandfathered:!0,activePlaySeconds:0,scaleUpCount:0,scaleUpTierCounts:Object.fromEntries(q.map(e=>[e.id,0])),scaleUpTargetTierIndex:0,overclockLastClaimCompletedLevels:null,autoScaleUp:!1,autoXpTickspeed:!1,autoXpTickspeedEnabled:!0,computeAutoBoostUnlocked:!1,autoScaleUpEnabled:!0,autoGlobalTickspeed:!1,autoGlobalTickspeedEnabled:!0,lastTierXpConsumed:0,everUnlockedTierIds:q.reduce((e,t,n)=>({...e,[t.id]:n===0}),{}),purge:{xp:0,points:0,count:0,highestMilestone:kl(1),cycleSeconds:0,remindMeLaterWait:null,highestAward:0,dividend:Ra(),unboundedUnlocked:!1},era:{count:0},eons:{balance:0},hyperscalerCount:0,eonsUpgrades:{autoHyperscalerUnlocked:!1,autoHyperscalerEnabled:!0,eonAmplifierLevel:0,hyperscalerEfficiencyLevel:0},computeFlopsAutobuyers:Bi.reduce((e,t)=>({...e,[t.id]:null}),{}),computeFlopsAutobuyersEnabled:Bi.reduce((e,t)=>({...e,[t.id]:!0}),{}),computeFlopsAutobuyerAttemptBudgets:Bi.reduce((e,t)=>({...e,[t.id]:0}),{}),prestigeMuseum:{history:[],pinnedIds:[]},computeFlops:{pageUnlocked:!1,owned:Bi.reduce((e,t)=>({...e,[t.id]:0}),{}),cumulativeBoost:q.reduce((e,t)=>({...e,[t.id]:0}),{})},intro:{bits:0,capacity:8,foundrySpeedSelection:null,poolFoundrySpeedSelections:{},foundrySpeedSavedAtMs:null,foundrySpeedPracticeScope:null,byteCreated:!1,foundryResetCaps:null,lowerRebuild:null,mainGameUnlocked:!1,capacityUpgradeQueued:!1,capacityUpgradeProgress:0,speedUpgradeQueued:!1,speedUpgradeProgress:0,unlockedDiskSteps:1,poolExponentBonuses:{},bitrateGainLevel:0,bitsRemainder:0,byteCreditRemainder:0,disks:{},disksBuiltTotal:{},diskCache:{},diskReadCacheFlush:{},diskWriteCache:{},diskBuild:null,diskProvisionPasses:{},diskBuildQueued:!1,diskBuildQueuedByReplay:!1,poolBuffers:{},dataLakes:Do(),poolResetRebuildingCount:0,poolFlushRecovery:null,poolResetCount:0,computeCores:0,computeCoresEverEarned:0,computeNodes:0,computeClusters:0,computeNetworks:0,computeGrids:0,computeFabrics:0,computeClouds:0,computeDatacenters:0,computeSupercomputers:0,computeMegacomputers:0,computeMergePageUnlocked:!1,chargerUnlockProgress:{},autoMergeCoresIntoNode:!1,autoMergeNodesIntoCluster:!1,autoMergeClustersIntoNetwork:!1,autoMergeNetworksIntoGrid:!1,autoMergeGridsIntoFabric:!1,autoMergeFabricsIntoCloud:!1,autoMergeCloudsIntoDatacenter:!1,autoMergeDatacentersIntoSupercomputer:!1,autoMergeSupercomputersIntoMegacomputer:!1,computeCoresMergeRemainingSeconds:0,computeNodesMergeRemainingSeconds:0,computeClustersMergeRemainingSeconds:0,computeNetworksMergeRemainingSeconds:0,computeGridsMergeRemainingSeconds:0,computeFabricsMergeRemainingSeconds:0,computeCloudsMergeRemainingSeconds:0,computeDatacentersMergeRemainingSeconds:0,computeSupercomputersMergeRemainingSeconds:0,computeChargeSeconds:{},computeAutoBoostType:`standard`,computeAutoBoostEnabled:!0,computeBoosts:{},dataStreamTapBonusPercent:0,poolTapBonusPercents:{}}}),ko=e=>{let t=X(e);return t===0?1:2+(t-1)*t/2},Ao=e=>{let t=e.purchaseLevels?.[xo()]??1,n=Math.max(0,t-1);return 8+1*Math.floor(n/100)},jo=(e,t)=>{let n=zn[e?.id];if(n===void 0)return ko(t);let r=X(t);if(r<=2)return r+1;let i=r-2,a=Math.floor(i/10),o=i-a*10,s=10*(a*(a-1))/2+a*o;return 3+(n+1)*i+s},Mo=(e,t)=>{let n=Math.max(0,t-1);return e.baseCost*10**(jo(e,n)-1)},No=(e,t,n)=>{let r=Math.max(0,X(e)-X(t));return Math.max(0,Math.min(X(n),r))},Po=(e,t,n,r,i)=>Mo(e,t)*No(n,r,i),Fo=(e,t,n,r,i,a)=>{let o=No(n,r,a),s=Mo(e,t);return s<=0?o:Math.min(o,Math.floor(X(i)/s))},Io=e=>10**(10-Math.min(q.length-1,Math.max(0,e))),Lo=(e,t)=>Io(Math.max(0,zn[e]??-1))**Math.max(0,X(t)-1),Ro=(e,t)=>Lo(e,t),zo=e=>1+Math.max(0,zn[e]??-1)*1,Bo=e=>11+Math.max(0,zn[e]??-1)*1,Vo=e=>{let t=X(e.purge?.count??0),n=!1,r={...e.autobuyers},i={...e.tierTickspeedAutobuyer};q.forEach(e=>{(r[e.id]??null)===null&&t>=zo(e.id)&&(r[e.id]=1,n=!0),!i[e.id]&&t>=Bo(e.id)&&(i[e.id]=!0,n=!0)});let a={};return!e.autoGlobalTickspeed&&t>=Oi.speedUp&&(a.autoGlobalTickspeed=!0),!e.autoXpTickspeed&&t>=Oi.restage&&(a.autoXpTickspeed=!0),!e.autoScaleUp&&t>=Oi.scaleUp&&(a.autoScaleUp=!0),!e.autoOverclock&&t>=Oi.overclock&&(a.autoOverclock=!0),(e.autoPurge??null)===null&&t>=Oi.purge&&(a.autoPurge=1),!n&&Object.keys(a).length===0?e:{...e,...a,autobuyers:r,tierTickspeedAutobuyer:i}},Ho=(e,t=wi)=>(1+t)**X((e??1)-1),Uo=e=>!!(e.runLevers||Q(e)),Wo=e=>(Uo(e)||Rc(e,`megahertzMyth`)?10:Mi)*10**X(e.globalTickspeedMultiplier),Go=e=>Wo(e)*8,Ko=e=>(e.resources?.base??0)>=Go(e),qo=e=>(e.resources?.base??0)>=Mi*8,Jo=e=>(e.globalTickspeedMultiplier??null)===null?Uo(e)?(e.purchaseLevels?.tier01??1)>=2:qo(e)||e.guides?.accelerateRevealed===!0||!!e.guides?.seen?.accelerate||Rc(e,`tickTock`)||Rc(e,`megahertzMyth`)||fc(e)>0||(e.era?.count??0)>0:!0,Yo=e=>e.guides?.accelerateRevealed===!0||Uo(e)||!Jo(e)?e:{...e,guides:{...e.guides,accelerateRevealed:!0}},Xo=(e,t=0,n=0)=>{let r=X(e??0);return(1+ji*ll(t,n))**r},Zo=e=>(e.scaleUpTierCounts?.[ho(e).id]??0)>=1,Qo=e=>iu(e,ho(e).id)>0,$o=e=>(1+Fi)**X(e),es=e=>Math.max(1,Math.ceil(Ii*X(e))),ts=(e,t=!0)=>t?1+Si*X(e):1,ns=e=>!!e.prestigeSpeedBonusUnlocked,rs=e=>{if(e.prestigeSpeedBonusUnlocked||X(e.purge.points)<1)return e;let t=Ns(e);return{...t,purge:{...t.purge,points:t.purge.points-1},prestigeSpeedBonusUnlocked:!0}},is=e=>e.playtimeBonusUnlocked?1+Ci*(X(e.activePlaySeconds??0)/3600):1,as=e=>{if(e.playtimeBonusUnlocked||X(e.purge.points)<100)return e;let t=Ns(e);return{...t,purge:{...t.purge,points:t.purge.points-100},playtimeBonusUnlocked:!0}},os=e=>{if(e.cacheWarmUnlocked||X(e.purge.points)<20)return e;let t=Ns(e);return ws({...t,purge:{...t.purge,points:t.purge.points-20},cacheWarmUnlocked:!0})},ss=e=>!!(Q(e)||e.runLevers||e.runPeaks),cs=(e,t)=>ss(e)?0:Aa(e,t),ls=(e,t)=>{let n=ja(e,t);return n!==null&&!ss(e)&&(X(e.purge?.count)>0||X(e.era?.count)>0)&&X(e.purge?.points)>=n},us=e=>t=>{if(!ls(t,e))return t;let n=Ns(t);return{...n,purge:{...n.purge,points:n.purge.points-ja(t,e)},factoryTuning:{...Ma(t),[e]:Aa(t,e)+1}}},ds=e=>2+.5*ka(`scaleUp`,e),fs=e=>(Math.round((1+Ni)*100)+ka(`overclock`,e))/100,ps=e=>Math.min(10,Math.floor(X(e?.scaleUpHeadStartLevel??0))),ms=e=>{let t=ps(e);return t<10?30*10**t:null},hs=e=>{let t=ms(e);return t!==null&&X(e.purge?.points)>=t&&!ss(e)},gs=e=>{if(!hs(e))return e;let t=Ns(e);return{...t,purge:{...t.purge,points:t.purge.points-ms(e)},scaleUpHeadStartLevel:ps(e)+1}},_s=e=>{let t=ps(e);if(!t||ss(e))return e;let n=e;for(let e=0;e<t;e++)n={...n,...G_(n)};return{...n,guides:{...n.guides,scaleUpRevealed:!0}}},vs=(e,t)=>ws(t?.runLevers||t?.runPeaks?e:_s(e)),ys=e=>(e.purge?.dividend?.level??0)>=1||fc(e)>=16,bs=e=>e.runLevers||e.runPeaks||(e.purge?.dividend?.level??0)>=1||fc(e)<16?e:{...e,purge:{...e.purge,dividend:{...za(e.purge?.dividend),level:1}}},xs=e=>{let t=Va(e.purge?.dividend);return t!==null&&(e.purge?.points??0)>=t&&!ss(e)},Ss=e=>{if(!xs(e))return e;let t=Ns(e),n=t.purge.dividend??za(null);return{...t,purge:{...t.purge,points:t.purge.points-Va(n),dividend:{...n,level:n.level+1}}}},Cs=e=>q[Math.min(q.length,Math.max(1,ed(e)))-1],ws=e=>{if(!e.cacheWarmUnlocked||Q(e))return e;let t=Cs(e).id;if((e.purchaseLevels?.[t]??1)>1)return e;let n=Math.max(0,Ao(e)-(e.purchaseLevelProgress?.[t]??0));return _c(e,{...e,resources:{...e.resources,[t]:(e.resources[t]??0)+n},owned:{...e.owned,[t]:(e.owned[t]??0)+n},purchased:{...e.purchased,[t]:iu(e,t)+n},purchaseLevels:{...e.purchaseLevels,[t]:2},purchaseLevelProgress:{...e.purchaseLevelProgress,[t]:0}},t)},Ts=yi.length,Es=e=>Math.min(Ts,Math.floor(X(e?.sleepModeCapLevel??0))),Ds=e=>Math.min(gi,_i+vi*Es(e)),Os=e=>((e?.purge?.count??0)>=1||(e?.era?.count??0)>=1)&&Es(e)<Ts,ks=e=>yi[e]??null,As=e=>{let t=Es(e),n=ks(t);if(n===null||X(e.purge.points)<n)return e;let r=Ns(e);return{...r,purge:{...r.purge,points:r.purge.points-n},sleepModeCapLevel:t+1}},js=e=>t=>({...t,activePlaySeconds:X(t.activePlaySeconds??0)+X(e)}),Ms=e=>!!e.computeFlops?.pageUnlocked||X(e.purge?.points??0)>=100,Ns=e=>e.computeFlops?.pageUnlocked||X(e.purge?.points??0)<100?e:{...e,computeFlops:{...e.computeFlops,pageUnlocked:!0}},Ps=(e,t,n)=>{let r=Vi[t];if(!r)return{affordable:0,totalCost:0};let i=X(e.computeFlops?.owned?.[t]??0),a=X(e.purge?.points??0);if(a===1/0)return{affordable:n,totalCost:0};let o=0,s=0,c=i;for(;o<n;){let e=Is(r,c);if(a<e)break;a-=e,s+=e,o++,c++}return{affordable:o,totalCost:s}},Fs=(e,t,n)=>r=>{if(t<=0)return r;let i=Ns(r),a=X(i.computeFlops?.owned?.[e]??0);return{...i,purge:{...i.purge,points:(i.purge?.points??0)-n},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:a+t}}}},Is=(e,t=0)=>{let n=t+1;return Mo({baseCost:e.baseCostPP},n)},Ls=(e,t)=>{let n=Vi[t];if(!n)return!1;let r=Is(n,X(e.computeFlops?.owned?.[t]??0));return X(e.purge?.points??0)>=r},Rs=(e,t,n,r)=>{if(n===1/0)return{affordable:r,totalCost:0};let i=0,a=n,o=t;for(;i<r;){let t=Is(e,o);if(a>=t)a-=t,i++,o++;else break}return{affordable:i,totalCost:n-a}},zs=(e,t=1)=>n=>{let r=Vi[e];if(!r)return n;let i=Ns(n),a=X(i.computeFlops?.owned?.[e]??0),{affordable:o,totalCost:s}=Rs(r,a,X(i.purge?.points??0),t);return o===0?n:{...i,purge:{...i.purge,points:i.purge.points-s},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:X(a+o)}}}},Bs=e=>10**X(e),Vs=e=>Bi.reduce((t,n,r)=>t+X(e.computeFlops?.cumulativeBoost?.[n.boostsTierId]??0)*Bs(r),0),Hs=e=>{let t=X(e.hyperscalerCount??0);return t<=0?0:t*(zi+X(e.eonsUpgrades?.hyperscalerEfficiencyLevel??0)*Ki)},Us=(e,t)=>1+X(e.computeFlops?.cumulativeBoost?.[t]??0),Ws=e=>{let t=X(e);return t===0?`0 Flops`:`${Z(t)} Flops`},Gs=e=>t=>{if(e<=0)return Ns(t);let n=Ns(t),r=n.computeFlops?.owned??{},i=!1,a={...n.computeFlops.cumulativeBoost},o=Hs(n)*e;return Bi.forEach(t=>{let n=X(r[t.id]??0)*zi*e+o;if(n<=0)return;let s=t.boostsTierId;a[s]=X((a[s]??0)+n),i=!0}),i?{...n,computeFlops:{...n.computeFlops,cumulativeBoost:a}}:n},Ks=e=>X(e.purge?.points??0)>=Ui,qs=e=>10**X(e.eonsUpgrades?.eonAmplifierLevel??0),Js=e=>10**X(e),Ys=e=>X(e.eons?.balance??0)>=Js(e.hyperscalerCount??0),Xs=e=>{if(!Ys(e))return e;let t=Js(e.hyperscalerCount??0);return{...e,eons:{...e.eons,balance:X(e.eons.balance)-t},hyperscalerCount:X(e.hyperscalerCount??0)+1}},Zs=(e,t)=>{let n=Ji[t];return n?X(e.eonsUpgrades?.[n.levelField]??0):0},Qs=(e,t)=>{let n=Ji[e];return n?n.costBase*n.costGrowth**X(t):1/0},$s=(e,t)=>{let n=Ji[t];return!n||n.maxLevel!=null&&Zs(e,t)>=n.maxLevel},ec=(e,t)=>!$s(e,t)&&X(e.eons?.balance??0)>=Qs(t,Zs(e,t)),tc=e=>t=>{if(!ec(t,e))return t;let n=Ji[e],r=Zs(t,e);return{...t,eons:{...t.eons,balance:X(t.eons.balance)-Qs(e,r)},eonsUpgrades:{...t.eonsUpgrades,[n.levelField]:r+1}}},nc=e=>!e.eonsUpgrades?.autoHyperscalerUnlocked&&X(e.eons?.balance??0)>=100,rc=e=>nc(e)?{...e,eons:{...e.eons,balance:X(e.eons.balance)-100},eonsUpgrades:{...e.eonsUpgrades,autoHyperscalerUnlocked:!0}}:e,ic=e=>t=>{let n=!!e;return(t.eonsUpgrades?.autoHyperscalerEnabled??!0)===n?t:{...t,eonsUpgrades:{...t.eonsUpgrades,autoHyperscalerEnabled:n}}},ac=e=>{if(!e.eonsUpgrades?.autoHyperscalerUnlocked||!(e.eonsUpgrades.autoHyperscalerEnabled??!0))return e;let t=e;for(;Ys(t);)t=Xs(t);return t},oc=e=>1+Math.max(0,Hi[e]??-1)*1,sc=e=>{let t=X(e.era?.count??0),n=!1,r={...e.computeFlopsAutobuyers};return Bi.forEach(e=>{(r[e.id]??null)===null&&t>=oc(e.id)&&(r[e.id]=1,n=!0)}),n?{...e,computeFlopsAutobuyers:r}:e},cc=(e,t)=>n=>!Bi.some(t=>t.id===e)||(n.computeFlopsAutobuyers?.[e]??null)===null?n:{...n,computeFlopsAutobuyersEnabled:{...n.computeFlopsAutobuyersEnabled,[e]:t}},lc=e=>t=>{if(e<=0)return t;let n=t;return Bi.forEach(t=>{if((n.computeFlopsAutobuyers?.[t.id]??null)===null||!(n.computeFlopsAutobuyersEnabled?.[t.id]??!0))return;let r=(n.computeFlopsAutobuyerAttemptBudgets?.[t.id]??0)+e,i=Math.floor(r+Co);if(i>=1){let{affordable:e,totalCost:a}=Ps(n,t.id,i);e>0&&(n=Fs(t.id,e,a)(n),r-=e)}n={...n,computeFlopsAutobuyerAttemptBudgets:{...n.computeFlopsAutobuyerAttemptBudgets,[t.id]:r}}}),n},uc=(e,t)=>{let n=e.intro??{},r=!!n.byteCreated;return{...t.intro,byteCreated:r,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:0,mainGameUnlocked:e.intro?.mainGameUnlocked??t.intro.mainGameUnlocked,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?.bitrateGainLevel,unlockedDiskSteps:yu(n),foundryResetCaps:v_(n.foundryResetCaps,__(n)),chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??t.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??t.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??t.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??t.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??t.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??t.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??t.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??t.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??t.intro.autoMergeSupercomputersIntoMegacomputer,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??t.intro.computeMergePageUnlocked,computeAutoBoostType:e.intro?.computeAutoBoostType??t.intro.computeAutoBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??t.intro.computeAutoBoostEnabled}},dc=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],fc=e=>Math.max(e.achievements?.counters?.purges??0,e.purge?.count??0),pc=e=>e===`scaleUp`||e===`overclock`||/^unlock:tier\d{2}$/.test(e)&&(zn[e.slice(7)]??0)>0,mc=(e,t)=>{let n=e.guides?.missionUses?.[t];return Number.isSafeInteger(n)?Math.min(10,Math.max(0,n)):0},hc=(e,t)=>{if(!e.intro?.mainGameUnlocked||Q(e))return e;let n=mc(e,t);return n>=10?e:{...e,guides:{...e.guides,missionUses:{...e.guides?.missionUses,[t]:n+1}}}},gc=(e,t,n)=>{let r=Rn[n];return(zn[n]??0)===0||Ol(e)(r)||!Ol(t)(r)?t:hc(t,`unlock:${n}`)},_c=(e,t,n)=>{let r=zn[n];if(e===t||r===void 0)return t;let i=gc(e,t,n),a=q[r+1];return a&&(e.purchaseLevels?.[n]??1)!==(t.purchaseLevels?.[n]??1)?gc(e,i,a.id):i},vc=e=>e.guides?.scaleUpRevealed===!0||!!e.guides?.seen?.scaleUp||(e.scaleUpCount??0)>0||(e.scaleUpTargetTierIndex??0)>0||fc(e)>0||(e.era?.count??0)>0||(e.purchaseLevels?.tier01??1)>2||q.some((t,n)=>n>0&&e.everUnlockedTierIds?.[t.id]===!0),yc=(e,t)=>t!==`tier01`||e.guides?.scaleUpRevealed===!0||(e.purchaseLevels?.tier01??1)<=2?e:{...e,guides:{...e.guides,scaleUpRevealed:!0}},bc=(e,t,n=1,r=`add`)=>{if(!cr.enabled)return e;let i=e.achievements??Oo().achievements,a=i.counters?.[t]??0,o=r===`max`?Math.max(a,n):r===`set`?n:a+n;return o===a&&i.counters?.[t]!==void 0?e:Bc({...e,achievements:{...i,counters:{...i.counters,[t]:o}}})},xc=e=>e.achievements?.counters?.queueJumpTierMask??0,Sc=e=>{let t=xc(e);return q.filter((e,n)=>t&1<<n).length},Cc=e=>q.every(t=>(e.autobuyers?.[t.id]??null)!==null),wc=e=>Tc(e.intro),Tc=e=>{let t=0;for(let n=1;n<=10;n+=1)Number(e?.poolExponentBonuses?.[n])>=1&&(t+=1);return t},Ec=e=>{let t=Tc(e);return Dr.filter(e=>t>=e).length},Dc=(e,t)=>{let n=Or.slice(0,Ec(e)).filter(e=>e.arrayStepGain);return n.length?n.at(-1).arrayStepGain:t},Oc=e=>lr.enabled&&((e.purge?.count??0)>=1||(e.era?.count??0)>=1),kc=e=>Number(String(e).slice(1)),Ac=(e,t)=>{let n=e.challenges??{},r=Object.keys(n.completed??{}).filter(e=>n.completed[e]);switch(t.check){case`entered`:return(n.enteredCount??0)>=1;case`exited`:return(n.exitedCount??0)>=1;case`completed`:return!!n.completed?.[t.id];case`completedRange`:return Array.from({length:t.to-t.from+1},(e,n)=>`F${t.from+n}`).every(e=>n.completed?.[e]);case`completedAbove`:return r.some(e=>e.startsWith(`F`)&&kc(e)>t.number);case`runRefreshes`:return(n.run?.refreshes??0)>=t.min;case`bitRotLoss`:return(n.bitRotLosses??0)>=1;default:return!1}},jc=(e,t)=>{switch(t.kind){case`purgeWait`:return(e.purge?.remindMeLaterWait?.seconds??0)>br;case`counter`:return(e.achievements?.counters?.[t.key]??0)>=t.min;case`introCapacity`:return(e.intro?.capacity??0)>=t.minBits;case`always`:return!0;case`byteCreated`:return!!e.intro?.byteCreated;case`factoryUnlocked`:return!!e.intro?.mainGameUnlocked;case`accelerateUnlocked`:return Jo(e);case`challengesPageUnlocked`:return cu(e);case`dailyChallengesUnlocked`:return Oc(e);case`buyMaxUnlocked`:return su(e);case`foundrySpeedUnlocked`:return td(e.intro)>=t.min;case`storagePoolMilestone`:return!!e.intro?.mainGameUnlocked||rf(e);case`tapeDrivesUnlocked`:return Object.keys(e.intro?.dataLakes??{}).some(t=>(im(e,Number(t))[1e3]??0)>0);case`storageUnlocked`:return!!e.intro?.mainGameUnlocked||af(e);case`scaleUpRevealed`:return vc(e);case`tierPurchased`:return(e.purchased?.[t.tierId]??0)>0||(e.purchaseLevels?.[t.tierId]??1)>1;case`clockSpeedLevel`:return(e.globalTickspeedMultiplier??0)>=t.min;case`overclocked`:return e.overclockLastClaimCompletedLevels!=null;case`tierLevel`:return(e.purchaseLevels?.[t.tierId]??1)>=t.min;case`poolsCompacted`:return wc(e)>=t.min;case`queueJumpTiers`:return Sc(e)>=t.min;case`lifetimePurges`:return fc(e)>=t.min;case`kernelsEarned`:return Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0)>=t.min;case`eraCount`:return(e.era?.count??0)>=t.min;case`challengeMilestone`:return Ac(e,t);case`doublePpLevel`:return(e.prestigeDoublePpLevel??0)>=t.min;case`onePowerPerPp`:return zl(e.prestigeDoublePpLevel??0)<=1;case`googolReached`:return(e.resources?.base??0)>=8e100||fc(e)>0||(e.era?.count??0)>0;case`fastAutoPurge`:return(e.autoPurge??null)!==null&&r_(e,`purge`)<=1;case`overflowPastGoogol`:return(e.achievements?.counters?.overflowPurges??0)>=1||hl(e)&&(e.resources?.base??0)>=8e100;case`superCloudOwned`:return(e.computeFlops?.owned?.flop10??0)>=1;case`computeFlopsPageUnlocked`:return Ms(e);case`rebootReached`:return(e.era?.count??0)>0||Ks(e);case`achievementEarned`:return Rc(e,t.id);case`allGlobalAutomations`:return!!(e.autoGlobalTickspeed&&e.autoXpTickspeed&&e.autoScaleUp&&e.autoOverclock)&&(e.autoPurge??null)!==null;case`secretsEarned`:return Br.filter(t=>t.secret&&Rc(e,t.id)).length>=t.min;case`legacyBuyMax`:return!!e.buyMaxUnlocked;case`anyOf`:return(t.conditions??[]).some(t=>jc(e,t));case`powerPageUnlocked`:return gh(e)||!!e.intro?.computeMergePageUnlocked||(e.intro?.computeCoresEverEarned??0)>0||dc.some(t=>(e.intro?.[t]??0)>0);case`computeEntityBuilt`:return dc.slice(t.fromIndex).some(t=>(e.intro?.[t]??0)>0);case`autobuyers`:{let n=q.map(t=>(e.autobuyers?.[t.id]??null)!==null);return t.mode===`all`?n.every(Boolean):n.some(Boolean)}default:return!1}},Mc=(e,t)=>{if(t.min<=1)return null;switch(t.kind){case`purgeWait`:return{current:e.purge?.remindMeLaterWait?.seconds??0,target:br};case`counter`:return t.key===`maxFirstOverclock`?null:{current:e.achievements?.counters?.[t.key]??0,target:t.min};case`kernelsEarned`:return{current:Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0),target:t.min};case`lifetimePurges`:return{current:fc(e),target:t.min};case`anyOf`:for(let n of t.conditions??[]){let t=Mc(e,n);if(t)return t}return null;case`clockSpeedLevel`:return{current:e.globalTickspeedMultiplier??0,target:t.min};case`tierLevel`:return{current:Math.max(0,(e.purchaseLevels?.[t.tierId]??1)-1),target:t.min-1};case`poolsCompacted`:return{current:wc(e),target:t.min};case`queueJumpTiers`:return{current:Sc(e),target:t.min};case`storageUnlocked`:case`storagePoolMilestone`:{let t=e=>Math.log2(Math.max(e,8)/8);return{current:Math.floor(t(e.intro?.capacity??0)),target:t(Qr)}}default:return null}},Nc=e=>e.bonus??e.shortBonus??null,Pc=e=>e.short??e.trigger,Fc=e=>e.trigger??e.short,Ic=e=>e.shortBonus??e.bonus??null,Lc=e=>e>=1?Math.max(Pi,10/(1+Math.log10(e))):1/0,Rc=(e,t)=>!!e.achievements?.earned?.[t],zc=(e,t)=>{if(!t||Rc(e,t.id))return!0;let n=Hr[t.id];if(n&&n.level>1&&!Rc(e,n.members[n.level-2]))return!1;let r=t.reveal===void 0?Tr.find(e=>e.id===t.group)?.reveal:t.reveal;return!r||jc(e,r)},Bc=e=>{if(!cr.enabled)return e;let t=Br.filter(t=>!Rc(e,t.id)&&jc(e,t.condition)),n={...e.achievements?.earned};for(let e of t)n[e.id]=!0;let r=Math.max(Number(e.intro?.bitrateGainLevel)||0,Nr.filter((e,t)=>n[`bitrateGain${t+1}`]).length),i=e.intro&&Number.isFinite(e.intro.bitrateGainLevel)&&e.intro.bitrateGainLevel!==r?{...e.intro,bitrateGainLevel:r}:e.intro;return t.length===0?i===e.intro?e:{...e,intro:i}:{...e,intro:i,achievements:{counters:{pings:0},...e.achievements,earned:n}}},Vc=(e,t)=>{let{base:n,combine:r}=Ir[t];if(!cr.enabled||e?.runLevers)return n;let i=n;for(let n of Br)n.effect?.kind===t&&Rc(e,n.id)&&(i=r===`min`?Math.min(i,n.effect.value):Math.max(i,n.effect.value));return i},Hc=e=>Tr.filter(t=>{let n=Br.filter(e=>e.group===t.id);return n.length>0&&n.every(t=>Rc(e,t.id))}).map(e=>e.id),Uc=.1,Wc=(e,t)=>{let n=Br.filter(e=>e.group===t&&!e.platformDependent&&!e.secret),r=n.filter(t=>Rc(e,t.id)).length,i=n.length>0&&r===n.length,a=Tr.find(e=>e.id===t)?.completionBonusRate??Uc,o=Math.ceil(n.length*a);return{earned:r,bonus:i?o:0,total:n.length+o,complete:i}},Gc=e=>Tr.reduce((t,n)=>{let{earned:r,bonus:i}=Wc(e,n.id);return t+r+i},0),Kc=e=>cr.enabled?Math.round((1+gr*Gc(e))*1e6)/1e6:1,qc=e=>Math.round((1+_r*Math.max(0,e.daily?.streak??0)+vr*Math.max(0,e.daily?.checkpoints??0)+yr*Math.max(0,e.daily?.monthlySpeedWins??0))*1e6)/1e6,Jc=e=>{for(let t=oi.length;t>=1;t--)if(km(e,t))return t;return 0},Yc=e=>t=>{let n=oi[e-1];return!n||Mm(t,e)<1?t:{...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}}},Xc=e=>t=>{let n=oi[e-1];if(!n)return t;let r=ni[t.intro?.computeAutoBoostType]?t.intro.computeAutoBoostType:`standard`,i={...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}},a=i1(r,e)(i);return a===i?t:a},Zc=e=>{if(!Ks(e))return e;let t=Oo(),n=qs(e),r=X(e.era?.count??0)+1,i=X(e.activePlaySeconds??0),a=e.era?.startedAtActiveSeconds??e.achievements?.counters?.lastRebootPlaySeconds,o=r===1?0:a,s=Na(o)&&i>=o?i-o:null,c=hl(e);return vs(sc({...t,prestigeMuseum:e.prestigeMuseum??t.prestigeMuseum,intro:uc(e,t),autobuyers:e.autobuyers??t.autobuyers,autobuyersEnabled:e.autobuyersEnabled??t.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??t.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??t.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??t.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??t.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??t.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??t.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??t.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??t.autoPurgeSettings,autoScaleUp:e.autoScaleUp??t.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??t.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??t.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??t.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??t.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??t.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??t.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??t.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??t.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??t.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??t.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??t.cacheWarmUnlocked,scaleUpHeadStartLevel:ps(e),factoryTuning:Ma(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??t.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??t.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??t.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??t.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??t.autoGlobalTickspeedEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:t.computeFlops.owned,cumulativeBoost:t.computeFlops.cumulativeBoost},computeFlopsAutobuyers:e.computeFlopsAutobuyers??t.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??t.computeFlopsAutobuyersEnabled,computeFlopsAutobuyerAttemptBudgets:t.computeFlopsAutobuyerAttemptBudgets,challenges:{...t.challenges,...e.challenges,active:null,activeSeconds:0,run:So(),pausedFactory:null},achievements:e.achievements??t.achievements,guides:Yo(e).guides??t.guides,daily:e.daily??t.daily,hackathon:e.hackathon??t.hackathon,era:{count:r,startedAtActiveSeconds:i,recentPrestiges:Fa(e,`reboot`,r,s)},eons:{balance:X(e.eons?.balance??0)+n},hyperscalerCount:X(e.hyperscalerCount??0),eonsUpgrades:e.eonsUpgrades??t.eonsUpgrades,purge:{...t.purge,unboundedUnlocked:c,points:0,count:0,dividend:Ra(e.purge?.dividend?.level)},prestigeDoublePpLevel:t.prestigeDoublePpLevel}),e)},Qc=e=>{let t=e.prestigeDoublePpLevel??0,n=Vl(t);if(X(e.purge.points)<n)return e;let r=Ns(e);return{...r,purge:{...r.purge,points:r.purge.points-n},prestigeDoublePpLevel:t+1}},$c=e=>{let t=Br.filter(t=>t.group===`levelPower`&&Rc(e,t.id)).length,n=Rc(e,`tier01Bought`)?mr:0;return Math.round((1+n+hr*t)*1e6)/1e6},el=(e,t=1)=>{let n=Math.max(0,X(e)-1),r=Math.floor(n/10);return t**(n-r)*10**r},tl=(e,t=0)=>ds(t)**X(e),nl=(e,t)=>so(e,`scaleUpNoDoubling`)||co(e,`singleInstance`)===t?1:tl(e.scaleUpTierCounts?.[t]??e.scaleUpCount??0,cs(e,`scaleUp`))**uo(e,`scaleUpPower`,1),rl=e=>Math.min(X(e.scaleUpTargetTierIndex??0),mo(e)-1),il=e=>q[rl(e)],al=e=>3*(Math.max(0,X(e.scaleUpCount??0)-(mo(e)-1))+1),ol=e=>{let t=cl(e);return t===null?5:t+sl(e)},sl=e=>{let t=Br.filter(t=>t.group===`overclockStep`&&Rc(e,t.id)).length;return Math.max(1,4-t)},cl=e=>{let t=e.overclockLastClaimCompletedLevels??(X(e.overclockCount??0)>0?e.overclockCount:null);return t==null?null:X(t)},ll=(e,t=0)=>fs(t)**X(e),ul=e=>Oi[e],dl=e=>({...Oo().autoPurgeSettings,...e.autoPurgeSettings??{}}),fl=e=>{let t=dl(e);if(t.minSeconds>0&&X(e.purge?.cycleSeconds??0)<t.minSeconds-Co)return!1;if(!hl(e))return!0;let n=Hl(e.resources[Gn],e.prestigeDoublePpLevel??0,!0);if(t.targetPpExponent>0&&n<10**t.targetPpExponent)return!1;let r=X(e.purge?.highestAward??0);return!(t.bestMultiplier>0&&r>0&&n<t.bestMultiplier*r)},pl=(e,t)=>n=>{if(!(e===`targetPpExponent`?Number.isInteger(t)&&t>=0&&t<=100:e===`minSeconds`?Wi.includes(t):e===`bestMultiplier`&&Gi.includes(t)))return n;let r=dl(n);return r[e]===t?n:{...n,autoPurgeSettings:{...r,[e]:t}}},ml=e=>1/r_(e,`purge`),hl=e=>!!e.purge?.unboundedUnlocked||(e.autoPurge??null)!==null&&r_(e,`purge`)<=1,gl=e=>{if(!so(e,`bitRot`))return 0;let t=X(e.challenges?.run?.cycleSeconds)-120;return t<=0?0:Math.min(rr,nr*2**(t/30))/10**(yu(e.intro)-1)},_l=(e,{kind:t,key:n})=>t===`tierAutobuyer`?e.autobuyerIntervalLevels?.[n]??0:t===`tierTickspeed`?e.tierTickspeedIntervalLevels?.[n]??0:e.automationIntervalLevels?.[n]??0,vl=e=>{let{kind:t,key:n}=e.automation;return 5*(t===`tierAutobuyer`?zo(n):t===`tierTickspeed`?Bo(n):ul(n))},yl=(e,t)=>{let n=or[t];if(!n)return!1;if(e.challenges?.completed?.[t]||e.challenges?.active===t)return!0;let{kind:r,key:i}=n.automation;return(r===`tierAutobuyer`?e.autobuyers?.[i]!=null:r===`tierTickspeed`?!!e.tierTickspeedAutobuyer?.[i]:a_(e,i))&&X(e.purge?.count??0)>=vl(n)},bl=e=>{let t=e.challenges?.completed??{},n=Qn.filter(n=>ao(n.id)&&!t[n.id]&&_l(e,n.automation)>0).map(e=>e.id);return n.length===0?e:{...e,challenges:{...Oo().challenges,...e.challenges,completed:{...t,...Object.fromEntries(n.map(e=>[e,!0]))}}}},xl=e=>t=>{if(!Q(t))return t;let n=t.challenges.run??So();return{...t,challenges:{...t.challenges,activeSeconds:X(t.challenges.activeSeconds)+e,run:{...n,cycleSeconds:X(n.cycleSeconds)+e}}}},Sl=(e,t)=>({...e,challenges:{...e.challenges,run:{...e.challenges.run??So(),...t}}}),Cl=(e,t,n)=>{if(n===t)return n;let r=n;if(co(n,`cascadeDelete`)===e){let t=zn[e],n={...r.owned},i={...r.resources};q.slice(0,t).forEach(e=>{n[e.id]=0,i[e.id]=0}),r={...r,owned:n,resources:i}}return co(n,`writeLock`)===e&&(r=Sl(r,{haltSeconds:10})),r},wl={hardRefresh:{interval:300,apply:(e,t)=>Sl({...e,owned:{...e.owned,[t]:0},resources:{...e.resources,[t]:0}},{refreshes:(e.challenges.run?.refreshes??0)+1})},clockDrift:{interval:600,apply:(e,t)=>({...e,tickspeedLevels:{...e.tickspeedLevels,[t]:Math.max(1,(e.tickspeedLevels?.[t]??1)-1)}})},dutyCycle:{interval:30,apply:e=>e}},Tl=(e,t)=>{let n=t,r=co(n,`memoryLeak`);if(r){let t=n.owned[r]??0,i=t*(1-(1-tr)**e)+(n.challenges.run?.leakRemainder??0),a=Math.min(t,Math.floor(i));n=Sl({...n,owned:{...n.owned,[r]:t-a},resources:{...n.resources,[r]:Math.max(0,(n.resources[r]??0)-a)}},{leakRemainder:i-Math.floor(i)})}if(so(n,`bitRot`)&&gl(n)>X(n.resources.base)){let e=F_(n,!1);n={...e,challenges:{...e.challenges,run:{...So(),refreshes:0},bitRotLosses:(e.challenges.bitRotLosses??0)+1}}}return n},El=(e,t,n,r,i)=>{let a=n,o=e;for(let e=0;o>1e-12&&e<2e4;e++){let e=Q(a);if(!e&&n.challenges.pausedFactory)return a;if(!e)return Jl(o,t,0,r,i)(a);let s=wl[e.effect],c=X(a.challenges.activeSeconds),l=e.effect===`bitRot`?Math.min(o,1):o,u=!1;if(s){let e=(Math.floor(c/s.interval+1e-9)+1)*s.interval-c;e<=l+1e-9&&(l=Math.max(e,1e-9),u=!0)}let d=X(a.challenges.run?.haltSeconds),f=d>0?Sl(a,{haltSeconds:Math.max(0,d-l)}):a,p=(e=>Q(e)?xl(l)(e):e)(Jl(l,t,d,r,i)(f)),m=!Q(p)&&p.challenges.completed?.[e.id]?{...p,challenges:{...p.challenges,bestSeconds:{...p.challenges.bestSeconds,[e.id]:Math.min(a.challenges.bestSeconds?.[e.id]??1/0,c+l)}}}:p;a=Q(m)?Tl(l,m):m,u&&Q(a)&&(a=s.apply(a,e.automation.key)),o-=l}return a},Dl=e=>!hl(e)&&X(e.resources.base)>=vo(e),Ol=e=>t=>{let n=zn[t.id]??-1;if(n>=mo(e))return!1;if(n===0||(e.owned[t.id]??0)>0||(e.purchaseLevels?.[t.id]??1)>1)return!0;if(!e.everUnlockedTierIds?.[t.id])return!1;let r=q[n-1];return(e.purchaseLevels?.[r.id]??1)>=3},kl=e=>Al(X(e)/8),Al=e=>{let t=X(e);return t<1?0:Math.floor(Math.log10(t))},jl=(e,t=qn)=>{let n=t===8e100?Math.floor(Math.log10(Kn)):Math.round(Math.log10(t/8)),r=Al(e)/n*100;return Math.min(100,Math.max(0,Math.round(r)))},Ml=e=>{let t=Ao(e),n=q.filter(Ol(e)).reduce((n,r)=>{let i=po(e,r.id)??r;return Math.min(n,Mo(i,e.purchaseLevels?.[r.id]??1)*t)},1/0);return Number.isFinite(n)?n:0},Nl=(e,t)=>{let n=X(e)/8,r=X(t)/8;if(n<=0||r<=0)return 0;let i=10**Math.ceil(Math.log10(r));return Math.min(1,n/i)},Pl=e=>so(e,`clockSpeedDisabled`)?1:Xo(e.globalTickspeedMultiplier??null,cl(e)??0,cs(e,`overclock`))**uo(e,`clockSpeedPower`,1),Fl=e=>so(e,`clockSpeedDisabled`)?0:(1+ji*ll(cl(e)??0,cs(e,`overclock`)))**uo(e,`clockSpeedPower`,1)-1,Il=e=>so(e,`scaleUpNoDoubling`)?1:ds(cs(e,`scaleUp`))**uo(e,`scaleUpPower`,1),Ll=(e,t)=>{let n=Ho(_o(e,t),co(e,`halfStep`)===t?ir:wi)*(t===ho(e).id?$o(e.lastTierXpConsumed??0):1),r=Pl(e),i=co(e,`noisyNeighbour`),a=(co(e,`clockSkew`)===t?2:1)*(i&&i!==t?(1+ar)**Math.max(0,(e.tickspeedLevels?.[i]??1)-1):1),o=Wn(t)*a/(n*r);return Number.isFinite(o)&&o>0?o:wo},Rl=()=>Math.log2(64),zl=(e=0)=>{let t=X(e);return 64/2**Math.min(t,Rl())},Bl=(e=0)=>{let t=X(e),n=Rl();return t>n?2**(t-n):1},Vl=(e=0)=>10**(X(e)+1),Hl=(e,t=0,n=!1)=>{let r=X(e);if(r<8e100)return 0;let i=Math.floor(Math.log10(Kn)),a=n?Math.max(i,Al(r/8)):i,o=zl(t),s=Bl(t);return Math.floor(a/o)*s},Ul=(e,t)=>{let n=kl(X(e[Gn]));return n<=0||n<=t.highestMilestone?t:{...t,xp:t.xp+(n-t.highestMilestone),highestMilestone:n}},Wl=200,Gl=(e,t,n,r,i)=>{let a=e,o=r+t/n,s=0;for(;o>=.999999999&&s<Wl;){let e=i(a);if(e===a){o=Math.min(o,1);break}a=e,--o,s+=1}return s>=Wl&&(o=Math.min(o,1)),{state:a,budget:o}},Kl=(e,t,n,r)=>{let{state:i,budget:a}=Gl(e,t,r_(e,n),e.automationAttemptBudgets?.[n]??0,r);return{...i,automationAttemptBudgets:{...i.automationAttemptBudgets,[n]:a}}},ql=`unit`,Jl=(e,t,n,r,i,a)=>o=>{let s=kf(o),c=Nd(e)(s),l=a===`compile`?c:Af(e)(c),u=Bd(up(e)(Xd(e)($d(e)(l)))),d=Lp(e)(u),f=jp(e)(d),p=S_(Lp(0)(f)),m=cg.reduce((t,n)=>n(e)(t),p),h=Rm(e)(m),g=Mg(e)(h),_=!g.intro.mainGameUnlocked&&af(g)&&!ss(g),v=a===`factory`||_,y=v?g:jf(g),b=Pd(e)(y),x=$m(uh(e,y)(b)),S=oh(e)(x),C=ac(lc(e)(Gs(e)(S))),w=(C.autoPurge??null)!==null&&(C.autoPurgeEnabled??!0),T=t=>{let n=v?t:Kp(Wp(t)),r=sp(e)(lp(e)(n)),a=kf(r===t?t:Lp(0)(r));return i?Xf(o,l,y,b,a):a};if(v)return T(C);if(Dl(C)){if(!w)return T(C);let t=(C.autoPurgeAttemptBudget??0)+ml(C)*e;if(t>=.999999999&&fl(C)){let t=t1(C,e);return Q(C)&&C.challenges.pausedFactory?t:T(t)}return T({...C,autoPurgeAttemptBudget:t})}let E=C.prestigeSpeedBonusUnlocked?X(C.purge.count):0,D=is(C)*Kc(C)*qc(C),O=(r||cr.enabled&&Rc(C,`jumpTheQueue`)?[...q].sort((e,t)=>Number((C.owned?.[e.id]??0)>0)-Number((C.owned?.[t.id]??0)>0)):q).reduce((n,r)=>{if((n.autobuyers[r.id]??null)===null||!Ol(n)(r)||!(n.autobuyersEnabled?.[r.id]??!0))return n;let i=n,a=(n.autobuyerAttemptBudgets[r.id]??0)+e/Kg(n,r.id);for(;a>=.999999999&&!(Math.floor(a+Co)<=0);){let e=i.purchaseLevelProgress?.[r.id]??0;if(t===`unit`){let e=ou(r.id,1)(i);if(e===i)break;i=e,--a;continue}let n=Jg(i,r.id);if(n>1&&e===0){let e=gu(r.id,n)(i);if(e!==i){i=e,--a;continue}}if(!du(i,r))break;let o=ou(r.id,2**53-1)(i);if(o===i)break;i=o,--a}return{...i,autobuyerAttemptBudgets:{...i.autobuyerAttemptBudgets,[r.id]:a}}},C),k={...O.resources},A={...O.owned},j,M={...O.tierProductionAccumulators},N=Math.max(n,X(O.challenges?.run?.haltSeconds)),P=Math.max(0,e-N),F=N>0&&P<=0;q.forEach(e=>{if(!Ol(O)(e)||F)return;let t=Ll(O,e.id),n=(M[e.id]??0)+P,r=Math.floor((n+Co)/t);if(M[e.id]=n-r*t,r<=0)return;let i=co(O,`flatRate`)===e.id?1:el(O.purchaseLevels?.[e.id]??1,$c(O)),a=fo(O,e.id),o=vg(O.intro,zn[e.id]+1),s=Us(O,e.id),c=nl(O,e.id),l=(O.owned[e.id]??0)*r*D*c*i*a*o*s,u=l*E,d=E===0?0:Number.isFinite(u)?u/(1/Si):E*Si*l,f=Math.floor(l+d);e.producesResourceId===`bytes`?f>0&&(k[Gn]=X((k.base??0)+f*8)):k[e.producesResourceId]=X((k[e.producesResourceId]??0)+f);let p=e.producesResourceId;if(Rn[p]){let e=A[p]??0,t=X(e+f);A[p]=t,e===0&&t>0&&zn[p]>0&&(j??=[]).push(p)}});let I=O.lastTierLevelCreditTimer??0,L=Rn[xo()],ee=Math.max(0,(O.purchaseLevels?.[L.id]??1)-1);if(ee>0&&Rc(O,`quettaSpent`)&&Ol(O)(L)&&!F){let e=Lc(ee);I+=P;let t=Math.floor(I/e+Co);t>0&&(I=Math.max(0,I-t*e),k[L.id]=X((k[L.id]??0)+t),A[L.id]=X((A[L.id]??0)+t))}let R=Yo({...O,lastTierLevelCreditTimer:I,resources:k,owned:A,tierProductionAccumulators:M,purge:Ul(k,O.purge),...w?{autoPurgeAttemptBudget:(O.autoPurgeAttemptBudget??0)+ml(O)*e}:{}});if(j)for(let e of j)R=gc(O,R,e);let te=R.runPeaks?lo(R.runPeaks,R):null,ne=hl(R)&&X(R.resources.base)>=8e100?bc(R,`overflowPurges`,1,`max`):R;if(hl(ne)&&w&&X(ne.resources.base)>=vo(ne)&&(ne.autoPurgeAttemptBudget??0)>=.999999999&&fl(ne)){let t=Q(ne)&&ne.challenges.pausedFactory;if(ne=t1(ne,e),t&&!Q(ne))return ne}let re=ne.autoOverclock&&(ne.autoOverclockEnabled??!0)?Kl(ne,e,`overclock`,W_):ne,ie=re.autoScaleUp&&(re.autoScaleUpEnabled??!0)?Kl(re,e,`scaleUp`,U_):re,ae=ie.autoXpTickspeed&&(ie.autoXpTickspeedEnabled??!0)?Kl(ie,e,`restage`,e=>Q_(e.purge.xp)(e)):ie,oe=te?{...ae,runPeaks:te}:ae,z=q.reduce((t,n)=>{if(!t.tierTickspeedAutobuyer?.[n.id]||!(t.tierTickspeedAutobuyerEnabled?.[n.id]??!0))return t;let{state:r,budget:i}=Gl(t,e,l_(t,n.id),t.tierTickspeedAttemptBudgets?.[n.id]??0,e=>Hg(n.id)(e));return{...r,tierTickspeedAttemptBudgets:{...r.tierTickspeedAttemptBudgets,[n.id]:i}}},oe);return T(z.autoGlobalTickspeed&&(z.autoGlobalTickspeedEnabled??!0)?Kl(z,e,`speedUp`,g_):z)},Yl=e=>e.purge?.remindMeLaterWait?{...e,purge:{...e.purge,remindMeLaterWait:null}}:e,Xl=(e,t,n)=>{if(!cr.enabled||e<=0||Rc(n,`remindMeLater`))return n;let r=X(n.resources?.[Gn]);if(Q(n)||r<8e100)return Yl(n);let i=X(t.resources?.[Gn]),a=hl(n),o=a?Hl(r,n.prestigeDoublePpLevel,!0):null,s=n.purge.remindMeLaterWait,c=n.purge.count===t.purge.count&&i>=8e100&&!Q(t)&&hl(t)===a&&(!t.purge.remindMeLaterWait||s),l=o,u=0;if(c){let n=s&&s.startingPp!==null===a?s.seconds:0;if(a){let e=Hl(i,t.prestigeDoublePpLevel,!0);l=s?.startingPp??e,(e-l)/l>=.1&&(l=e,n=0)}a&&(o-l)/l>=.1?l=o:u=Math.round((n+e)*1e6)/1e6}return{...n,purge:{...n.purge,remindMeLaterWait:{startingPp:l,seconds:u}}}},Zl=(e,t=1,{zeroOwnedAutobuyerPriority:n=!1,isActivePlay:r=!0,observeFoundryBuffers:i=!1,productionPause:a=null}={})=>o=>{let s=r?a:null,c=i?o:Jf(o),l=s===`reboot`||ss(c)?c:Ua(c,e);if(s===`reboot`)return Bc(l);let u=Q(l)&&e>0?El(e,t,l,n,i):Jl(e,t,0,n,i,s)(l);if(l.challenges?.pausedFactory&&Q(l)&&!Q(u))return Bc(u);let d=Bc(r?Xl(e,l,u):Yl(u));return s===`factory`||u===l||e<=0||d.purge?.count!==l.purge?.count?d:{...d,purge:{...d.purge,cycleSeconds:X(d.purge.cycleSeconds??0)+e}}},Ql=(e,t=gi)=>{let n=Math.min(X(e),t,gi);return Math.floor(n*(n>600?hi:1))},$l=(e,t=1)=>n=>{let r=Ql(e,Ds(n)),i=n;for(let e=0;e<r;e++)i=Zl(1,t,{isActivePlay:!1})(i);return e>=Ds(n)?bc(i,`fullSleeps`,1,`max`):i},eu=(e,t=gi)=>Math.floor(Math.min(X(e),t,gi))-Ql(e,t),tu=(e,t=1,n)=>r=>{let i=eu(e,n??Ds(r)),a=r;for(let e=0;e<i;e++)a=Zl(1,t,{isActivePlay:!1})(a);return a},nu=e=>{let t=Math.max(0,Math.floor(X(e))),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},ru=(e,t)=>e.resources[t.costResourceId]??0,iu=(e,t)=>e.purchased?.[t]??0,au=(e,t)=>n=>{if(Dl(n))return n;let r=po(n,e);if(!r||!Ol(n)(r))return n;let i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=Ao(n),s=Fo(r,i,o,a,ru(n,r),t);if(s<=0)return n;let c=Mo(r,i)*s,l=iu(n,e)+s,u=a+s,d=u>=o;return _c(n,yc({...Yo(n),resources:{...n.resources,[r.costResourceId]:X((n.resources[r.costResourceId]??0)-c),[e]:(n.resources[e]??0)+s},owned:{...n.owned,[e]:(n.owned[e]??0)+s},purchased:{...n.purchased,[e]:l},purchaseLevels:{...n.purchaseLevels,[e]:d?i+1:i},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:d?0:u}},e),e)},ou=(e,t)=>n=>Cl(e,n,au(e,t)(n)),su=e=>!!e.buyMaxUnlocked||Rc(e,`buyMaxRush`),cu=e=>X(e.purge?.count??0)>=1||X(e.era?.count??0)>=1||ti.some(t=>!!e.intro?.[t.autoFlagField]),lu=e=>cu(e)||su(e),uu=e=>t=>{let n=t;for(let t=0;t<xi;t++){let t=e(n);if(t===n)break;n=t}return n},du=(e,t)=>{let n=po(e,t.id)??t,r=e.purchaseLevels?.[n.id]??1,i=Ao(e),a=e.purchaseLevelProgress?.[n.id]??0;return Fo(n,r,i,a,ru(e,n),i)>=i-a},fu=(e,t)=>{let n=po(e,t.id)??t;if((e.purchaseLevelProgress?.[n.id]??0)>0)return!1;let r=e.purchaseLevels?.[n.id]??1,i=Ao(e);return Fo(n,r,i,0,ru(e,n),i)>=i},pu=e=>t=>{if(Dl(t))return t;let n=po(t,e);if(!n||!Ol(t)(n))return t;if(!fu(t,n))return ou(e,2**53-1)(t);let r=t;for(let t=0;t<1024&&fu(r,n);t++){let t=ou(e,2**53-1)(r);if(t===r)break;r=t}return r},mu=e=>t=>Cl(e,t,pu(e)(t)),hu=(e,t)=>n=>{if(Dl(n))return n;let r=po(n,e);if(!r||!Ol(n)(r))return n;let i=n;for(let n=0;n<Math.min(t,xi)&&fu(i,r);n++){let t=ou(e,2**53-1)(i);if(t===i)break;i=t}return i},gu=(e,t)=>n=>Cl(e,n,hu(e,t)(n)),_u=(e,t)=>{let n=po(e,t);if(Dl(e)||!n||!Ol(e)(n)||!fu(e,n))return{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0};let r=e,i=0,a=0;for(let e=0;e<1024&&fu(r,n);e++){let e=ou(t,2**53-1)(r);if(e===r)break;let o=r.purchaseLevels?.[t]??1,s=Ao(r);a=Po(n,o,s,0,s),i+=a,r=e}let o=Ao(r),s=r.purchaseLevels?.[t]??1,c=Math.min(o-1,Fo(n,s,o,0,ru(r,n),o));return{levels:(r.purchaseLevels?.[t]??1)-(e.purchaseLevels?.[t]??1),cost:i,lastLevelCost:a,partialQuantity:c,partialCost:c>0?Po(n,s,o,0,c):0}},vu=(e,t)=>n=>{if(!Rn[e]||t<=0)return n;let r=Ao(n),i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=iu(n,e),s=a+t,c=Math.floor(s/r),l=s%r,u=i+c,d=o+t;return _c(n,yc({...n,resources:{...n.resources,[e]:(n.resources[e]??0)+t},owned:{...n.owned,[e]:(n.owned[e]??0)+t},purchased:{...n.purchased,[e]:d},purchaseLevels:{...n.purchaseLevels,[e]:u},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:l}},e),e)},yu=e=>{let t=Math.floor(Number(e?.unlockedDiskSteps));return Math.min(10*si.length,Number.isFinite(t)&&t>=1?t:1)},bu=e=>{let t=yu(e),n=Math.floor((t-1)/si.length),r=t-1-n,i=0;for(let n=1;n<=10;n+=1){let r=Math.min(si.length-1,Math.max(0,t-1-(n-1)*si.length)),a=Number(e?.poolExponentBonuses?.[n]);i+=Math.min(r,Number.isFinite(a)?Math.min(2,Math.max(0,Math.floor(a))):0)}let a=Xr,o=1-Dc(e,(1-a)**2);return 1-(1-Yr)*a**(n+i)*o**(r-i)},xu=(e,t=Yr)=>{let n=e/8;return!Number.isFinite(n)||n<=0?0:n**t},Su=e=>Or.slice(0,Ec(e)).some(e=>e.syncedBitrate),Cu=e=>Su(e)?e.capacity??0:e.speedCapacity??e.capacity??0,wu=e=>{let t=Nr,n=Math.floor(Number(e?.bitrateGainLevel));if(!Number.isFinite(n))return 2**t.length;let r=t.filter(t=>(e?.capacity??0)>=t).length;return 2**Math.min(t.length,Math.max(0,n,r))},Tu=e=>xu(Cu(e),bu(e))*wu(e),Eu=e=>e.capacity>0?Math.min(1,e.bits/e.capacity):0,Du=e=>Wa(Eu(e),nd(e)),Ou=e=>Du(e),ku=e=>1+(e?.dataStreamTapBonusPercent??0)/100,Au=e=>Ou(e)/100,ju=e=>Tu(e)*_g(e)*ku(e),Mu=e=>ju(e)*Au(e),Nu=e=>e?.byteCreated&&!e.mainGameUnlocked&&e.capacity<8192,Pu=e=>{if(!Nu(e))return e.capacity;let t=Math.max(8,e.capacity/2),n=10+Math.log2(t/8)*Wr;return Math.ceil(n*xu(t)*wu(e))},Fu=e=>Nu(e)?Math.ceil(Tu(e)*6):Wd(e),Iu=100,Lu=e=>{let t=!!e?.speedUpgradeQueued;if(!t&&!e?.capacityUpgradeQueued)return null;let n=t?Fu(e):Pu(e),r=t?e.speedUpgradeProgress:e.capacityUpgradeProgress,i=Number.isFinite(r)&&r>0?r:0,a=ku(e),o=Iu*a,s=Tu(e)*a;return{kind:t?`speed`:`capacity`,cost:n,progress:i,multiplierPercent:o,rate:s}},Ru=e=>{if(e.intro.byteCreated&&af(e)){let t=e.intro.dataStreamTapBonusPercent??0;return t>=100?e:{...e,intro:{...e.intro,dataStreamTapBonusPercent:Math.min(100,t+Vc(e,`pingTap`))}}}if(e.intro.bits>=e.intro.capacity)return e;let t=e.intro.byteCreated?Math.max(1,Math.floor(Tu(e.intro))):1,n=Math.min(e.intro.capacity,e.intro.bits+t),r=n<e.intro.capacity?e.intro.bitsRemainder??0:0;return{...e,intro:{...e.intro,bits:n,bitsRemainder:r}}},zu=e=>{if(!cr.enabled)return e;let t=e.achievements??Oo().achievements,n=Bc({...e,achievements:{...t,counters:{...t.counters,pings:(t.counters?.pings??0)+1}}});return Cc(n)?bc(n,`automatedPings`,1,`max`):n},Bu=e=>{let t=Ru(e);return t===e?e:zu(t)},Vu=e=>e.intro.byteCreated||e.intro.bits<8?e:{...e,intro:{...e.intro,bits:e.intro.bits-8,byteCreated:!0,capacityUpgradeQueued:!1}},Hu=()=>10,Uu=e=>{let t=qp(e);return t?Math.ceil(t/si.length):null},Wu=(e,t)=>{if(!Number.isInteger(t)||t<1||t>Hu())return!1;let n=(t-1)*si.length+1;return si.every((t,r)=>{let i=Mf(n+r);return(e.intro?.disksBuiltTotal?.[i]??0)>=9})},Gu=e=>{let t=(e-1)*si.length+1;return si.map((e,n)=>Mf(t+n))},Ku=(e,t)=>Object.fromEntries(t.map(t=>[t,Math.max(e.disks?.[t]??0,(e.disksBuiltTotal?.[t]??0)-1)])),qu=(e,t,n)=>{if(!e)return e;let r=Uu(t),i=e[r];return!i||n<=(i[t]??0)?e:{...e,[r]:{...i,[t]:Math.min(n,9)}}},Ju=(e,t)=>{let n=e.intro,r=n.poolFlushRecovery?.[t];if(!r&&!Xu(e,t))return null;let i=Gu(t),a=r??Ku(n,i),o=i.map(e=>Math.min(9,Math.max(0,Math.floor(Number(a[e])||0)))),s=i.length*9,c=o.reduce((e,t)=>e+t,0);return c===s?null:{total:s,restored:c,readSize:i[0],remainingSizes:i.filter((e,t)=>o[t]<9)}},Yu=(e,t)=>Object.keys(e.intro?.dataLakes??{}).some(n=>{let r=Number(n);return r<t&&!!Zp(e,r)?.rebuilding}),Xu=(e,t)=>!!Zp(e,t)?.rebuilding,Zu=(e,t)=>!Number.isInteger(t)||t<1||t>Hu()?!1:t===1||Wu(e,t-1),Qu=e=>{let t=0;for(let n=1;n<=Hu()&&Zu(e,n);n+=1)t=n;return t},$u=e=>8*Gr**e,ed=e=>td(e.intro),td=e=>{let t=1;for(let n=2;n<=Hu()&&!((e?.capacity??0)<$u(n));n+=1)t=n;return t},nd=(e,t=td(e))=>Number.isFinite(e?.foundrySpeedSelection)?Math.min(t,Math.max(1,e.foundrySpeedSelection)):t,rd=[[`foundryHandoff`,60],[`foundrySlowWins`,600],[`foundrySprint`,3600]],id=e=>rd.find(([t])=>Rc(e,t))?.[1]??36e3,ad=(e,t)=>{let n=e.intro?.foundrySpeedSavedAtMs;if(!Number.isFinite(n))return 0;let r=id(e);return Math.min(r,Math.max(0,r-(t-n)/1e3))},od=(e,t)=>{let n=e?.poolFoundrySpeedSelections?.[t];return Number.isInteger(n)&&n>=1&&n<=Hu()?n:null},sd=(e,t,n=td(e))=>{let r=od(e,t);return r===null?nd(e,n):Math.min(n,r)},cd=(e,t,n)=>n>=2&&Number.isFinite(t)&&ad(e,t)===0,ld=(e,t)=>Number.isInteger(e)&&e>=1&&e<=t,ud=(e,t,n,r=0)=>({...e,intro:{...t,foundrySpeedSavedAtMs:n,foundrySpeedPracticeScope:r}}),dd=(e,t)=>n=>{let r=td(n.intro);return!cd(n,t,r)||!ld(e,r)||e===nd(n.intro,r)?n:ud(n,{...n.intro,foundrySpeedSelection:e===r?null:e},t)},fd=(e,t,n)=>r=>{let i=td(r.intro);if(!cd(r,n,i)||!Number.isInteger(e)||e<1||e>i||t!==null&&!ld(t,i)||t===od(r.intro,e)||t!==null&&t===sd(r.intro,e,i))return r;let a={...r.intro.poolFoundrySpeedSelections};return t===null?delete a[e]:a[e]=t,ud(r,{...r.intro,poolFoundrySpeedSelections:a},n,e)},pd=(e,t,n,r,i,a,o)=>{if(!cr.enabled||o<2||Rc(e,`foundryHandoff`))return e;let s=od(e.intro,t),c=e.intro.foundrySpeedPracticeScope;if(c!==t&&(c!==0||s!==null))return e;let l=a===1?i:i/4;return l>0&&n<l&&r>=l?Rc(e,`foundrySprint`)?Rc(e,`foundrySlowWins`)?t>=4&&c===t&&s!==null&&a!==nd(e.intro,o)?bc(e,`foundryHandoff`,1,`max`):e:a>1?bc(e,`foundrySlowWins`,1,`max`):e:a===1?bc(e,`foundrySprint`,1,`max`):e:e},md=[1,2,4,8,16,32,64,125,250,500],hd=e=>{if(!Number.isFinite(e))return 0;if(e<8)return Math.max(0,e);let t=Math.max(0,Math.round(Math.log2(e/8)));return md[t%10]*1e3**Math.floor(t/10)*8},gd=Math.log10(2),_d=e=>{if(!Number.isFinite(e))return 0;if(e<8)return Math.max(0,e);let t=Math.max(0,Math.round(Math.log2(e/8)));return 10**Math.floor(t*gd)*8},vd=(e,t)=>{if(!Number.isInteger(t)||t<1||t>ed(e))return 0;let n=(bd(e,t)/8)**bu(e.intro),r=Tu(e.intro??{})/8,i=hd(Math.min(r,n)*8),a=Math.max(0,Zp(e,t)?.bandwidthSteps??0);if(a===0)return i;let o=i;for(let e=0;e<a;e+=1)o=hd(o*Math.SQRT2);if(t>=Hu())return o;let s=vd(e,t+1);return Math.max(i,Math.min(o,s/2))},yd=(e,t)=>{let n=_d(e??0),r=t===1?Jr(1).startBits:Jr(t-1).endBits,i=Jr(t).endBits;return Math.min(Math.max(n,r),i)},bd=(e,t)=>!Number.isInteger(t)||t<1||t>ed(e)?0:yd(e.intro?.capacity??0,t),xd=(e,t)=>bd(e,t),Sd=(e,t)=>t<=ed(e)?xd(e,t):yd($u(t),t),Cd=(e,t)=>e.intro?.poolBuffers?.[t]??0,wd=(e,t)=>{let n=xd(e,t);return n>0?Math.min(1,Cd(e,t)/n):0},Td=(e,t)=>Wa(wd(e,t),sd(e.intro,t)),Ed=(e,t)=>e.intro?.poolTapBonusPercents?.[t]??0,Dd=(e,t)=>Td(e,t),Od=(e,t)=>1+Ed(e,t)/100,kd=(e,t)=>bg(e.intro,t)*Od(e,t),Ad=(e,t)=>Dd(e,t)/100*kd(e,t),jd=(e,t)=>{let n=Tu(e.intro??{});for(let r=1;r<t;r+=1)n=Math.max(0,n-vd(e,r));return Math.min(vd(e,t),n)},Md=e=>t=>{if(!Number.isInteger(e)||e<1||e>ed(t))return t;let n=Ed(t,e);return n>=100?t:zu({...t,intro:{...t.intro,poolTapBonusPercents:{...t.intro.poolTapBonusPercents??{},[e]:Math.min(100,n+Vc(t,`pingTap`))}}})},Nd=e=>t=>{let n=Vc(t,`pingDecay`)*e,r=t.intro.dataStreamTapBonusPercent??0,i=n>0?Math.max(0,r-n):r,a=Math.min(i,100),o=t.intro.poolTapBonusPercents??{},s=!1,c={};return Object.keys(o).forEach(e=>{let t=o[e],r=n>0?Math.max(0,t-n):t,i=Math.min(r,100);i!==t&&(s=!0),c[e]=i}),a===r&&!s?t:{...t,intro:{...t.intro,dataStreamTapBonusPercent:a,poolTapBonusPercents:c}}},Pd=e=>t=>{if(!af(t))return t;let n=ed(t);if(n<1)return t;let r=t.intro.bits,i={...t.intro.poolBuffers??{}},a={...t.intro.dataLakes},o=!1,s=t;for(let c=1;c<=n;c+=1){let l=jd(t,c);if(l<=0||r<=0)continue;let u=sd(t.intro,c,n),d=i[c]??0,f=xd(t,c),p=Math.max(0,f-d),m=l*kd(t,c),h=e;if(p>0){let t=Ka(d,f,m,e,u),a=Math.min(t,p,r);if(a>0&&(r-=a,i[c]=d+a,o=!0),a>0&&(s=pd(s,c,d,d+a,f,u,n)),a<p||r<=0)continue;let l=Ga(d,f,f,m,u)??e;h=Math.max(0,e-l)}if(h<=0||!Em(t,c)||!Wu(t,c)||lh(t,c))continue;let{lake:g,remainingBits:_,changed:v}=ih(t,c,l*Od(t,c)*Tm(t,c),h,r);v&&(a[c]=g,r=_,o=!0)}return o?{...s,intro:{...s.intro,bits:r,poolBuffers:i,dataLakes:a}}:t},Fd=e=>{if(!e?.intro)return e;let t=!!e.intro.capacityUpgradeQueued&&(!e.intro.byteCreated||Vd(e)),n=!!e.intro.speedUpgradeQueued&&(!e.intro.byteCreated||e.intro.capacityUpgradeQueued),r=t||n,i={...e.intro};t&&Object.assign(i,{capacityUpgradeQueued:!1,capacityUpgradeProgress:0}),n&&Object.assign(i,{speedUpgradeQueued:!1,speedUpgradeProgress:0});let a=Math.max(0,i.capacity??8);a!==i.capacity&&(r=!0,i.capacity=a);let o=1;for(let[e,t]of Object.entries(i.disksBuiltTotal??{}))t>0&&(o=Math.max(o,qp(Number(e))??1));for(let[e,t]of Object.entries(i.diskProvisionPasses??{}))t>0&&(o=Math.max(o,qp(Number(e))??1));i.diskBuild?.size>0&&(o=Math.max(o,qp(i.diskBuild.size)??1)),o>yu(i)&&(r=!0,i.unlockedDiskSteps=o);let s={...i.poolExponentBonuses??{}};for(let t=1;t<=10;t+=1){let n=Number(i.dataLakes?.[t]?.resetCount),a=e.achievements?.earned??{},o=`pool${String(t).padStart(2,`0`)}Reset`,c=a[`${o}II`]?2:+!!a[`${o}I`],l=Number(s[t]),u=Number.isFinite(l)?Math.min(2,Math.max(0,Math.floor(l))):0,d=Math.max(u,Number.isFinite(n)?Math.min(2,Math.max(0,Math.floor(n))):0,c);d>u&&(s[t]=d,r=!0)}r&&(i.poolExponentBonuses=s);let c={...e,intro:i};if(i.poolBuffers){let e={...i.poolBuffers},t=!1;for(let n of Object.keys(e)){let r=Number(n);if(!Number.isInteger(r)||r<1||r>Hu())continue;let i=e[r]??0,a=Sd(c,r),o=Math.min(Math.max(i,0),a);o!==i&&(e[r]=o,t=!0)}t&&(r=!0,i.poolBuffers=e)}if(i.diskProvisionPasses){let t=i.disksBuiltTotal??{},n={...i.diskProvisionPasses},a={...i.poolBuffers??{}},o=!1,s=!1;for(let r of Object.keys(n)){let c=Number(r),l=n[r]??0;if(!(l>0)||(t[c]??0)<9)continue;let u=Uu(c);if(u){let t=Sd({...e,intro:{...i,poolBuffers:a}},u),n=a[u]??0,r=Math.min(t,n+l*c);r!==n&&(a[u]=r,s=!0)}delete n[r],o=!0}o&&(r=!0,i.diskProvisionPasses=n),s&&(r=!0,i.poolBuffers=a)}if(i.dataLakes){let e={...i.dataLakes},t=!1;for(let n of Object.keys(e)){let r=e[n];if(!r)continue;let i=r.capacityLevel??0,a=Math.min(Math.max(Math.trunc(i)||0,0),3),o=Number(n);if(!(o>=1&&o<=10))continue;let s=nh(o),c=Math.max(0,Math.trunc(Number(r.resetCount))||0),l=mi[a]+c*li,u=Math.max(nm(tm(a,c),l),Math.min(Math.max(Math.trunc(Number(r.depositedUnits))||0,0),l-1)),d=Math.max(Math.trunc(Number(r.depositedUnits))||0,0),f=Math.max(Number(r.fillBits)||0,0);if(d>u&&(f+=(d-u)*s,d=u),f>s){let e=Math.min(Math.floor(f/s+1e-9),u-d);d+=e,f=Math.min(s,f-e*s)}let p=r.lakeTransfer??null;if(p){let e=Number(p.target),t=Number(p.movedBits);p=di.includes(e)&&Number.isFinite(t)?{target:e,movedBits:Math.min(Math.max(t,0),e*s)}:null}let m=JSON.stringify(p)===JSON.stringify(r.lakeTransfer??null);a===i&&d===(r.depositedUnits??0)&&f===(r.fillBits??0)&&m||(e[n]={...r,capacityLevel:a,depositedUnits:d,fillBits:f,lakeTransfer:p},t=!0)}t&&(r=!0,i.dataLakes=e)}if(!i.diskBuild&&!i.diskBuildQueued){let t={...e,intro:i},n=Bf(t),a=Uf(t,n),o=Vf(t,n),s=x_(t,n);a>0&&a<o&&s>0&&(r=!0,i.diskBuildQueued=!0,i.diskBuildQueuedByReplay=Number.isFinite(s))}let l=Math.min(Math.max(i.dataStreamTapBonusPercent??0,0),100);if(l!==i.dataStreamTapBonusPercent&&(r=!0,i.dataStreamTapBonusPercent=l),i.poolTapBonusPercents){let e={...i.poolTapBonusPercents},t=!1;for(let n of Object.keys(e)){let r=e[n],i=Math.min(Math.max(r??0,0),100);i!==r&&(e[n]=i,t=!0)}t&&(r=!0,i.poolTapBonusPercents=e)}return r?{...e,intro:i}:e},Id=(e,t)=>{if((e.intro?.disks?.[t]??0)<=0||e.intro?.diskBuild?.size===t)return!1;let n=zp(e,t);return!n||zn[n.id]>=mo(e)?!1:(e.purchaseLevelProgress?.[n.id]??0)===0},Ld=e=>Object.keys(e.intro?.disks??{}).map(Number).some(t=>Id(e,t)),Rd=(e,t)=>{if(!t||t>ed(e))return 0;let n=nh(t),r=e.intro?.diskCache?.[n]??0;return Math.max(0,n-r)},zd=e=>{if(!af(e)||e.intro.diskBuild||If(e)||zf(e))return!1;let t=Bf(e);if(Uf(e,t)>=Vf(e,t))return!0;let n=Uu(t);return Xu(e,n)||Yu(e,n)?!1:vd(e,n)>0&&xd(e,n)>=t},Bd=e=>{if(!(e.intro?.poolResetRebuildingCount>0))return e;let t=e;for(let e=1;e<=Hu();e+=1){let n=Zp(t,e);if(!n?.rebuilding)continue;let r=Gu(e);if(!t.intro.poolFlushRecovery?.[e]){let{intro:n}=t;t={...t,intro:{...n,poolFlushRecovery:{...n.poolFlushRecovery,[e]:Ku(n,r)}}}}let i=r.find(e=>(t.intro.disksBuiltTotal?.[e]??0)<9);if(!i){t=Km(e,!1)({...t,intro:{...t.intro,poolResetRebuildingCount:Math.max(0,(t.intro.poolResetRebuildingCount??1)-1),dataLakes:{...t.intro.dataLakes,[e]:{...n,rebuilding:!1}}}});continue}if(xd(t,e)<i)continue;let a=t.intro.disksBuiltTotal?.[i]??0,o=t.intro.disks?.[i]??0;a>0&&o<a||(t={...t,intro:{...t.intro,disksBuiltTotal:{...t.intro.disksBuiltTotal,[i]:a+1},poolFlushRecovery:qu(t.intro.poolFlushRecovery,i,a)}})}return t},Vd=e=>{let t=Hu(),{endBits:n}=Jr(t);return bd(e,t)>=n},Hd=e=>{let t=e.intro.capacity,n=t<(e.intro.foundryResetCaps?.capacity??0),r=t>=ei&&!n?nf(e):e,i=r.intro.capacity*2,a=Su(r.intro)?i:r.intro.speedCapacity??r.intro.capacity;return Of({...r,intro:{...r.intro,speedCapacity:a,capacity:i,...t<8192&&i>=8192?{bitsRemainder:0,byteCreditRemainder:0}:{},capacityUpgradeQueued:!1,capacityUpgradeProgress:0}})},Ud=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated?!1:!Vd(e)},Wd=e=>Cu(e),Gd=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated||Su(t)?!1:Wd(t)*2<=t.capacity},Kd=e=>Gd(e)?{...e,intro:{...e.intro,speedUpgradeQueued:!0,speedUpgradeProgress:0}}:e,qd=e=>{if(!e.intro?.speedUpgradeQueued||!Su(e.intro))return e;let t=Math.max(0,Number(e.intro.speedUpgradeProgress)||0);return{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+t),speedUpgradeQueued:!1,speedUpgradeProgress:0}}},Jd=(e,t,n,r)=>{let i=Math.min(t.cost,t.progress+n),a={...e.intro,bits:e.intro.bits-r},o=t.cost-i<=Co;if(t.kind===`speed`)return o?{...e,intro:{...a,speedCapacity:Cu(a)*2,speedUpgradeQueued:!1,speedUpgradeProgress:0}}:{...e,intro:{...a,speedUpgradeProgress:i}};let s={...e,intro:{...a,capacityUpgradeProgress:i}};return o?Hd(s):s},Yd=(e,t,n)=>{let r=Math.max(0,Math.min(e.intro.bits,t.rate*n,t.cost-t.progress));return Jd(e,t,r,r)},Xd=e=>t=>t.intro?.speedUpgradeQueued?Su(t.intro)?qd(t):Yd(t,Lu(t.intro),e):t,Zd=e=>Qd(e),Qd=e=>Ud(e)?{...e,intro:{...e.intro,capacityUpgradeQueued:!0,capacityUpgradeProgress:0}}:e,$d=e=>t=>t.intro?.capacityUpgradeQueued?Vd(t)?ef(t):Yd(t,Lu(t.intro),e):t,ef=e=>e.intro?.capacityUpgradeQueued??!1?{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+(e.intro.capacityUpgradeProgress??0)),capacityUpgradeQueued:!1,capacityUpgradeProgress:0}}:e,tf=[`computeCoresMergeRemainingSeconds`,`computeNodesMergeRemainingSeconds`,`computeClustersMergeRemainingSeconds`,`computeNetworksMergeRemainingSeconds`,`computeGridsMergeRemainingSeconds`,`computeFabricsMergeRemainingSeconds`,`computeCloudsMergeRemainingSeconds`,`computeDatacentersMergeRemainingSeconds`,`computeSupercomputersMergeRemainingSeconds`],nf=e=>{let t=e.intro??{},n=!1,r={...t};for(let e of oi)(r[e]??0)!==0&&(r[e]=0,n=!0);for(let e of tf)(r[e]??0)!==0&&(r[e]=0,n=!0);Object.keys(r.computeChargeSeconds??{}).length>0&&(r.computeChargeSeconds={},n=!0);let i=(r.computeBoostType??null)!==null||(r.computeBoostStacks??0)!==0||(r.computeBoostRemainingSeconds??0)!==0||r.computeBoostTierIndex!=null;return(Object.keys(r.computeBoosts??{}).length>0||i)&&(r.computeBoosts={},delete r.computeBoostType,delete r.computeBoostTierIndex,delete r.computeBoostStacks,delete r.computeBoostRemainingSeconds,n=!0),n?{...e,intro:r}:e},rf=e=>(e.intro?.capacity??0)>=Qr,af=e=>rf(e)&&(!cr.enabled||Rc(e,`kibiNotKilo`)||jc(e,Ur.kibiNotKilo.condition)),of=[`B`,...q.map(e=>e.symbol)],sf=1e3,cf=[`b`,...of.slice(1).map(e=>e.replace(/B$/,`b`))],lf=e=>{let t=1,n=0;for(;e/t>=sf&&n<cf.length-1;)t*=sf,n+=1;return{symbol:cf[n],divisor:t}},uf=e=>{let t=8,n=0;for(;e/t>=sf&&n<of.length-1;)t*=sf,n+=1;return{symbol:of[n],divisor:t}},df=[`B`,...q.map(e=>e.symbol.replace(/B$/,`iB`))],ff=(e,t)=>{if(!t)return null;let n=8,r=0;for(;e/n>=1024&&r<df.length-1;)n*=Gr,r+=1;return{symbol:df[r],divisor:n}},pf=(e,t)=>Math.floor(e*10**t)/10**t,mf=e=>{let t=Math.floor(e);return`${Z(t)} bit${t===1?``:`s`}`},hf=3,gf=5,_f=e=>e>=4?gf:4,vf=e=>{let t=e>=1?Math.floor(Math.log10(e))+1:1;return Math.min(hf,Math.max(0,_f(t)-t))},yf=(e,t)=>{if(t){let n=e/t.divisor,r=pf(n,vf(n));return r>0&&r<1?mf(e):`${Z(r)} ${t.symbol}`}return mf(e)},bf=Array.from({length:4},(e,t)=>new Intl.NumberFormat(`en-US`,{minimumFractionDigits:t,maximumFractionDigits:t})),xf=(e,t)=>{if(!t)return mf(e);let n=e/t.divisor,r=vf(n),i=pf(n,r);return i>0&&i<1?mf(e):i===0?`${Z(i)} ${t.symbol}`:`${bf[r].format(i)} ${t.symbol}`},Sf=e=>{if(!(e>0))return`0`;let t=Math.min(1,10**(Math.floor(Math.log10(e))-2));return Number((Math.floor(e/t+1e-9)*t).toPrecision(12)).toLocaleString(`en-US`,{maximumFractionDigits:2})},Cf=e=>e.replace(/^[\d,]*\.?\d+/,e=>Sf(Number(e.replace(/,/g,``)))),wf=e=>yf(e,ff(e,!0)),Tf=e=>yf(e,uf(e)),Ef=e=>Mo(q[0],e.purchaseLevels?.[q[0].id]??1)*8,Df=e=>{let t=Ef(e);return e.intro.bits<t?e:vu(q[0].id,1)({...e,intro:{...e.intro,bits:e.intro.bits-t}})},Of=e=>{if(!rf(e)||!cr.enabled||Rc(e,`kibiNotKilo`))return e;let t=e.achievements??{counters:{pings:0}};return{...e,achievements:{...t,earned:{...t.earned,[wr]:!0}}}},kf=e=>{if(e.intro?.mainGameUnlocked||!af(e))return e;let{disksBuiltTotal:t,disks:n}=e.intro;return[t,n].some(e=>Object.values(e??{}).some(e=>e>0))?{...e,intro:{...e.intro,mainGameUnlocked:!0}}:e},Af=e=>t=>{let n=t.intro;if(!n.byteCreated||e<=0)return t;let{bits:r,capacity:i}=n,a=i>=8192?8:1,o=a===1?`bitsRemainder`:`byteCreditRemainder`,s=n[o]??0;if(r>=i)return s===0?t:{...t,intro:{...n,[o]:0}};let c=ju(n);if(!(c>0))return t;let l=nd(n),u=Math.min(i,r+s),d=i-u,f=Ka(u,i,c,e,l);if(f>=d&&(s+d)%a>Co){let t=d>0?Ga(u,i,i,c,l):0;f+=Math.max(0,e-t)*c/l}let p=s+f,m=Math.floor((p+Co)/a)*a,h=Math.min(i,r+m),g=h<i?Math.max(0,p-m):0;return h===r&&g===s?t:{...t,intro:{...n,bits:h,[o]:g}}},jf=e=>{let t=q[0].id,n=e.purchaseLevelProgress?.[t]??0,r=No(Ao(e),n,2**53-1),i=Ef(e),a=i>0?Math.floor(e.intro.bits/i):r,o=Math.min(r,a);if(o>0){let n=o*i;return vu(t,o)({...e,intro:{...e.intro,bits:e.intro.bits-n}})}return e},Mf=e=>$r*10**(Math.max(1,Number.isFinite(e)?Math.floor(e):1)-1),Nf=e=>Qu(e)*si.length,Pf=e=>Math.min(Nf(e),yu(e.intro)),Ff=e=>Mf(yu(e.intro)),If=e=>{let t=Bf(e);return t<Ff(e)&&!Xu(e,Uu(t))},Lf=e=>e.intro?.diskBuild||!zf(e)?!1:yu(e.intro)<Nf(e),Rf=e=>{if(!Lf(e))return e;let t=yu(e.intro)+1,n=r1(e);return{...n,intro:{...n.intro,unlockedDiskSteps:t}}},zf=e=>((e.intro?.disksBuiltTotal??{})[Mf(Pf(e))]??0)>=9,Bf=e=>{let t=e.intro?.disksBuiltTotal??{},n=Pf(e),r=1,i=Mf(r);for(;r<n&&(t[i]??0)>=9;)r+=1,i=Mf(r);return i},Vf=(e,t)=>Math.min(10,(e.intro?.disksBuiltTotal?.[t]??0)+1),Hf=(e,t)=>t*Vf(e,t),Uf=(e,t)=>e.intro?.diskProvisionPasses?.[t]??0,Wf=Tf,Gf=e=>({symbol:of[e]??of[of.length-1],divisor:8*sf**e}),Kf=(e,t)=>yf(e,Gf(t)),qf=Symbol(`foundry buffer observation`),Jf=e=>{if(!(qf in e))return e;let{[qf]:t,...n}=e;return n},Yf=(e,t)=>t?{bits:Cd(e,t),capacity:xd(e,t)}:{bits:e.intro.bits,capacity:e.intro.capacity},Xf=(e,t,n,r,i)=>{let a={},o=af(i)?ed(i):0;for(let s=0;s<=o;s+=1){let o=Yf(e,s),c=Yf(i,s),{bits:l,capacity:u}=c,d=u-l;if(o.capacity!==u||!(d>0))continue;let f=s?Yf(r,s).bits-Yf(n,s).bits:t.intro.bits-o.bits,p=o.bits-l+f;if(!(f>0&&p>0)||!(Math.abs(l-o.bits)<=Math.max(1,u*2**-52))&&d>Math.min(f,p))continue;let m=s?Gf(s):ff(u,i.intro.byteCreated);d<=(m?m.divisor/10**vf(u/m.divisor*(1-2**-52)):1)&&(a[s]=c)}return Object.keys(a).length===0?Jf(i):{...i,[qf]:a}},Zf=(e,t=0)=>{let n=e[qf]?.[t];if(!n)return!1;let{bits:r,capacity:i}=Yf(e,t);return r===n.bits&&i===n.capacity},Qf=(e,t)=>{let n=Gf(t);return e>0&&e<n.divisor?uf(e):n},$f=(e,t)=>yf(e,Qf(e,t)),ep=(e,t)=>xf(e,Qf(e,t)),tp=e=>yf(e,lf(e)),np=e=>{let t=e.intro?.disksBuiltTotal??{},n=e.intro?.disks??{},r=Bf(e),i=[];for(let t=1;t<=ed(e);t+=1)i.push(nh(t));return[...new Set([...Object.keys(t).map(Number),...Object.keys(n).map(Number),r,...i])].filter(e=>(t[e]??0)>0||(n[e]??0)>0||e===r||i.includes(e)).sort((e,t)=>e-t)},rp=e=>zd(e)&&!Ld(e),ip=e=>!rp(e)||e.intro.diskBuildQueued?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},ap=e=>!af(e)||e.intro?.diskBuildQueued||If(e)||e.intro.diskBuild||zf(e)?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},op=e=>e.intro?.diskBuildQueued??!1?{...e,intro:{...e.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}:e,sp=(e=0)=>t=>{if(!(t.intro?.diskBuildQueued??!1)||!rp(t))return t;let n=Bf(t),r=Uu(n),i=Uf(t,n),a=Vf(t,n),o=!!t.intro?.diskBuildQueuedByReplay,s=o?x_(t,n):1/0;if(s<=0)return{...t,intro:{...t.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}};let c=i>=a,l=Cd(t,r),u=Math.max(0,l-Rd(t,r)),d=vd(t,r)*Od(t,r),f=Math.max(0,Math.min(a-i,s)),p=c?0:Math.min(Math.max(0,e)*d,u,f*n);if(!c&&!(p>0))return t;let m=i+p/n,h={...t.intro.poolBuffers,[r]:l-p};if(c||m>=a-Co){let{[n]:e,...r}=t.intro.diskProvisionPasses??{};return{...t,intro:{...t.intro,poolBuffers:c?t.intro.poolBuffers:h,diskProvisionPasses:r,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n]:(t.intro.disksBuiltTotal?.[n]??0)+1},diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}}let g=o&&Number.isFinite(s)&&m-i>=s-Co;return{...t,intro:{...t.intro,poolBuffers:h,diskProvisionPasses:{...t.intro.diskProvisionPasses,[n]:m},...g?{diskBuildQueued:!1,diskBuildQueuedByReplay:!1}:null}}},cp=200,lp=(e=0)=>t=>{if(!t.intro?.byteCreated)return t;if(!If(t))return t.intro.lowerRebuild?{...t,intro:{...t.intro,lowerRebuild:null}}:t;let n=t.intro,r=Math.max(0,e),i=!1;for(let e=0;e<cp;e+=1){let e={...t,intro:n};if(!If(e))break;let a=Bf(e),o=Uu(a);if(Xu(e,o)||Yu(e,o)||xd(e,o)<a||n.diskBuild)break;let s=n.disksBuiltTotal?.[a]??0,c=n.disks?.[a]??0;if(s>=9&&c>=s)break;let l=vd(e,o)*Od(e,o);if(!(l>0)||!Number.isFinite(l))break;let u=n.lowerRebuild?.size===a?n.lowerRebuild.progress:0,d=n.poolBuffers?.[o]??0,f=Math.max(0,d-Rd(e,o)),p=Math.min(r*l,f,Math.max(0,1-u)*a);if(!(p>0))break;let m=u+p/a,h={...n.poolBuffers,[o]:d-p};if(r=Math.max(0,r-p/l),m<.999999999){n={...n,poolBuffers:h,lowerRebuild:{size:a,progress:m}},i=!0;break}n={...n,poolBuffers:h,disks:{...n.disks,[a]:c+1},disksBuiltTotal:{...n.disksBuiltTotal,[a]:Math.max(s,c+1)},lowerRebuild:null},i=!0}return i?{...t,intro:n}:t},up=e=>t=>{let n=t.intro.diskBuild;if(!n)return t;let r=n.remainingSeconds-e;return r>Co?{...t,intro:{...t.intro,diskBuild:{...n,remainingSeconds:r}}}:{...t,intro:{...t.intro,diskBuild:null,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n.size]:(t.intro.disksBuiltTotal?.[n.size]??0)+1}}}},dp=e=>{let t=qp(e);return t?Mf(t+1):e*10},fp=e=>{let t=Uu(e);return!!t&&Uu(dp(e))===t},pp=(e,t)=>e.intro?.diskWriteCache?.[t]??null,mp=e=>e?Number.isFinite(e.collectedBits)?Math.max(0,e.collectedBits):Math.max(0,e.segmentsCollected??0)*(e.sourceSize??0):0,hp=e=>e?Array.isArray(e.transfers)?e.transfers:e.transferSize?[{size:e.transferSize,remainingSeconds:e.segmentRemainingSeconds??0,totalSeconds:e.segmentTotalSeconds??0}]:[]:[],gp=e=>e.totalSeconds>0?e.size*(1-e.remainingSeconds/e.totalSeconds):0,_p=e=>{if(!e||e.segmentsCollected>=10)return 0;let t=e.sourceSize??0;if(!(t>0))return 0;let n=Math.max(0,mp(e)-(e.segmentsCollected??0)*t),r=hp(e).reduce((e,t)=>e+gp(t),0);return Math.min(1,Math.max(0,(n+r)/t))},vp=e=>!e||e.segmentsCollected<10||e.flushTotalSeconds<=0?0:1-e.flushRemainingSeconds/e.flushTotalSeconds,yp=(e,t)=>{let n=pp(e,t);if(!n||n.segmentsCollected>=10)return!1;let r=hp(n);return r.length>0&&r.every(t=>Bp(e,t.size))},bp=e=>{let t=qp(e);if(!t||t<=1)return null;let n=Mf(t-1),r=Uu(e);return r&&Uu(n)===r?n:null},xp=(e,t)=>!bp(t)||e.intro.diskBuild?.size===t||e.intro.diskWriteCache?.[t]?!1:(e.intro.disksBuiltTotal?.[t]??0)>(e.intro.disks?.[t]??0),Sp=(e,t,n=!1)=>({sourceSize:bp(t),segmentsCollected:0,collectedBits:0,transfers:[],flushRemainingSeconds:0,flushTotalSeconds:0,expedite:n}),Cp=(e,t)=>{if(!bp(t)||e.intro?.diskBuild?.size===t||(e.intro?.disksBuiltTotal?.[t]??0)<=(e.intro?.disks?.[t]??0))return!1;let n=pp(e,t);return!n||!n.expedite&&n.segmentsCollected<10},wp=(e,t)=>!!pp(e,t)?.expedite,Tp=e=>t=>{if(!Cp(t,e))return t;let n=pp(t,e);return{...t,intro:{...t.intro,diskWriteCache:{...t.intro.diskWriteCache??{},[e]:n?{...n,expedite:!0}:Sp(t,e,!0)}}}},Ep=(e,t)=>{let n=e[t]??0;if(n<=1){let{[t]:n,...r}=e;return r}return{...e,[t]:n-1}},Dp=(e,t)=>{let n=vd(e,Uu(t))*5;return t/Math.max(n,Number.MIN_VALUE)},Op=(e,t,n,r)=>{let i=Uu(t),a={};for(let[n,r]of Object.entries(e.intro.diskWriteCache??{}))if(Number(n)!==t)for(let e of hp(r))a[e.size]=(a[e.size]??0)+1;for(let e of r)a[e.size]=(a[e.size]??0)+1;let o=[],s=n,c=Gu(i).filter(e=>e<t).sort((e,t)=>t-e);for(let t of c){if(e.intro.diskBuild?.size===t||Bp(e,t))continue;let n=(e.intro.disks?.[t]??0)-(a[t]??0);for(;n>0&&t<=s*1.000000001;)o.push(t),s-=t,--n}return o},kp=1-1e-9,Ap=(e,t)=>e.length===t.length&&e.every((e,n)=>e.size===t[n].size&&e.remainingSeconds===t[n].remainingSeconds),jp=e=>t=>{let n=t.intro,r=n.disks??{},i=n.poolFlushRecovery,a={...n.diskWriteCache??{}},o=!1,s=null;for(let e of Object.keys(a).map(Number)){let i=a[e];if(!i)continue;let c=Uu(i.sourceSize);if(c===Uu(e)||(i.segmentsCollected??0)>=10)continue;let l=Math.max(0,i.segmentsCollected??0),u=r[i.sourceSize]??0,d=Math.max(0,(n.disksBuiltTotal?.[i.sourceSize]??0)-u),f=Math.min(d,l);f>0&&(r={...r,[i.sourceSize]:u+f});let p=(l-f)*i.sourceSize;p>0&&c&&(s??={...n.poolBuffers??{}},s[c]=Math.min((s[c]??0)+p,Sd(t,c)));let{[e]:m,...h}=a;a=h,o=!0}let c={...t,intro:{...n}};Object.defineProperties(c.intro,{disks:{get:()=>r,enumerable:!0},diskWriteCache:{get:()=>a,enumerable:!0},poolBuffers:{get:()=>s??n.poolBuffers,enumerable:!0}});let l=Object.keys(n.disksBuiltTotal??{}).map(Number).sort((e,t)=>e-t);for(let e of l){let t=c;xp(t,e)&&(a[e]=Sp(t,e),o=!0)}let u=Object.keys(a).map(Number).sort((e,t)=>+!!a[t]?.expedite-!!a[e]?.expedite||e-t);for(let l of u){let u=a[l];if(!u)continue;let d=Uu(l),f=Od(t,d),p=(n.disksBuiltTotal?.[l]??0)>(r[l]??0);if((u.segmentsCollected??0)>=10){if(!p)continue;let t=u.flushRemainingSeconds-e*f;if(t>Co){t!==u.flushRemainingSeconds&&(a[l]={...u,flushRemainingSeconds:t},o=!0);continue}r={...r,[l]:(r[l]??0)+1},i=qu(i,l,r[l]);let{[l]:n,...s}=a;a=s,o=!0;continue}if(!p)continue;let m=u.sourceSize??bp(l);if(!(m>0))continue;let h=hp(u),g=mp(u),_=[];for(let t of h){if(Bp(c,t.size)){_.push(t);continue}let n=t.remainingSeconds-e*f;n>Co?_.push({...t,remainingSeconds:n}):(r[t.size]??0)>0&&(r=Ep(r,t.size),g+=t.size)}if(d){let e=(s??n.poolBuffers??{})[d]??0,t=Math.max(0,e-Rd(c,d)),r=Math.max(0,l-g);_.length>0&&t>=r&&(_=[]);let i=_.reduce((e,t)=>e+t.size,0),a=Math.min(t,Math.max(0,r-i));a>0&&(s??={...n.poolBuffers??{}},s[d]=e-a,g+=a)}if(u.expedite&&g<l*kp){let e=_.reduce((e,t)=>e+t.size,0);for(let n of Op(c,l,l-g-e,_)){let e=Dp(t,n);_.push({size:n,remainingSeconds:e,totalSeconds:e})}}let{transferSize:v,segmentRemainingSeconds:y,segmentTotalSeconds:b,...x}=u,S={...x,sourceSize:m,transfers:_};if(g>=l*kp){r={...r,[l]:(r[l]??0)+1},i=qu(i,l,r[l]);let{[l]:e,...t}=a;a=t,o=!0}else S.collectedBits=g,S.segmentsCollected=Math.min(9,Math.floor(g/m+1e-9)),S.collectedBits===u.collectedBits&&S.segmentsCollected===u.segmentsCollected&&Array.isArray(u.transfers)&&Ap(S.transfers,u.transfers)&&S.flushRemainingSeconds===u.flushRemainingSeconds&&S.sourceSize===u.sourceSize||(a[l]=S,o=!0)}return o?{...t,intro:{...n,disks:r,diskWriteCache:a,poolFlushRecovery:i,...s?{poolBuffers:s}:null}}:t},Mp=(e,t)=>e.intro?.diskReadCacheFlush?.[t]??null,Np=(e,t)=>{let n=t/8,r=vd(e,Uu(t))*2;return n/Math.max(r,Number.MIN_VALUE)},Pp=e=>!e||e.totalSeconds<=0?0:1-e.remainingSeconds/e.totalSeconds,Fp=(e,t)=>Mp(e,t)?Bp(e,t):!1,Ip=e=>Yp(e)===si[0],Lp=(e=0)=>t=>{let n=t.intro?.disksBuiltTotal??{},r=t.intro.diskBuild?.size,i={...t.intro.poolBuffers??{}},a=e=>i[e]??0,o={...t.intro.disks??{}},s={...t.intro.diskCache??{}},c={...t.intro.diskReadCacheFlush??{}},l=t.intro.poolFlushRecovery,u=!1,d=ed(t),f=e=>{if(!Ip(e))return!1;let t=Uu(e);return!!t&&t<=d};for(let e in s){let n=Number(e);if(f(n))continue;let r=Uu(n);r&&(i[r]=Math.min(a(r)+s[n],Sd(t,r))),delete s[n],u=!0}for(let e in c){let t=Number(e);f(t)||(delete c[t],u=!0)}let p=[];for(let e=1;e<=d;e+=1)p.push(nh(e));let m=p.filter(e=>e!==r).sort((e,t)=>e-t);for(let e in c){let t=Number(e);(t===r||(n[t]??0)<=(o[t]??0))&&(delete c[t],u=!0)}for(let n of m){if(c[n])continue;let r=Uu(n),o=s[n]??0,l=a(r);if(o<n&&l>0&&e>0){let a=e*vd(t,r)*5*Od(t,r),c=Math.min(n-o,l,a);if(c>0){i[r]=l-c;let e=o+c;s[n]=n-e<=n*Co?n:e,u=!0}}}for(let e of m){if(c[e]||pp(t,e))continue;let r=(n[e]??0)>(o[e]??0),i=s[e]??0;if(!r||i<e||Bp(t,e))continue;let a=Np(t,e);c[e]={remainingSeconds:a,totalSeconds:a},u=!0}let h=[];for(let e in c)h.push(Number(e));h.sort((e,t)=>e-t);let g={...t,intro:{...t.intro}};Object.defineProperties(g.intro,{poolBuffers:{get:()=>i,enumerable:!0},disks:{get:()=>o,enumerable:!0},diskCache:{get:()=>s,enumerable:!0},diskReadCacheFlush:{get:()=>c,enumerable:!0}});for(let r of h){let i=c[r];if(!i||Bp(g,r))continue;let a=i.remainingSeconds-e*Od(t,Uu(r));if(a>Co){a!==i.remainingSeconds&&(c[r]={...i,remainingSeconds:a},u=!0);continue}let d=(n[r]??0)>(o[r]??0),f=s[r]??0;d&&f>=r&&(s[r]=f-r,o[r]=(o[r]??0)+1,l=qu(l,r,o[r])),delete c[r],u=!0}return u?{...t,intro:{...t.intro,poolBuffers:i,disks:o,diskCache:s,diskReadCacheFlush:c,poolFlushRecovery:l}}:t},Rp=e=>{let t=Yp(e);return t?si.indexOf(t)+1:null},zp=(e,t)=>{let n=Jp(t),r=Rp(t);if(!n||!r)return;let i=q[n-1];if(i)return(e.purchaseLevels?.[i.id]??1)===r?i:void 0},Bp=(e,t)=>zp(e,t)!==void 0,Vp=(e,t)=>{let n=Jp(t),r=Rp(t);if(!n||!r)return!1;let i=q[n-1];return i?(e.purchaseLevels?.[i.id]??1)>r:!1},Hp=(e,t)=>zp(e,t)?.name??null,Up=e=>t=>{if(!Id(t,e))return t;let n=zp(t,e),r=t.intro.disks[e],{[e]:i,...a}=t.intro.disks,o=r>1?{...t.intro.disks,[e]:r-1}:a;return vu(n.id,Ao(t))({...t,intro:{...t.intro,disks:o}})},Wp=e=>{let t=Object.keys(e.intro.disks??{}).map(Number).filter(t=>Id(e,t)).sort((e,t)=>e-t)[0];return t===void 0?e:Up(t)(e)},Gp=(e,t)=>{if(e<1||e>10)return null;let n=si[t-1];return n===void 0?null:Mf(th(e,n))},Kp=e=>{let t=e,n=!1;for(let e of q){if(zn[e.id]>=mo(t))continue;let r=t.purchaseLevels?.[e.id]??1;if(r!==1)continue;let i=Gp(zn[e.id]+1,1);if(i===null||Id(t,i)||t.intro.diskBuild?.size===i)continue;let a=t.intro.diskCache?.[i]??0,o=Mo(e,r);if(!(o>0)||a<o)continue;let s=t.purchaseLevelProgress?.[e.id]??0,c=Ao(t)-s,l=Math.min(c,Math.floor(a/o));if(l<=0)continue;let u=l*o,{[i]:d,...f}=t.intro.diskReadCacheFlush??{};t=vu(e.id,l)({...t,intro:{...t.intro,diskCache:{...t.intro.diskCache,[i]:a-u},diskReadCacheFlush:f}}),n=!0}return n?t:e},qp=e=>{if(!(e>0)||!Number.isFinite(e))return null;let t=e/$r;if(t<1)return null;let n=Math.round(Math.log10(t))+1;return n<1||Mf(n)!==e?null:n},Jp=e=>{let t=qp(e);return!t||t>pi?null:Math.floor((t-1)/si.length)+1},Yp=e=>{let t=qp(e);return!t||t>pi?null:si[(t-1)%si.length]},Xp=e=>fi[e-1]??null,Zp=(e,t)=>t<1||t>10?null:e.intro?.dataLakes?.[t]??Eo(),Qp=(e,t)=>Zp(e,t)?.capacityLevel??0,$p=(e,t)=>Qp(e,t)>=3,em=(e,t)=>mi[Math.min(Qp(e,t),3)]+Math.max(0,Zp(e,t)?.resetCount??0)*li,tm=(e,t)=>{let n={};si.forEach((t,r)=>{n[t]=r<e?ci[r]:0});let r=e>=3?Math.max(0,Math.trunc(Number(t))||0):0;return ui.forEach((e,t)=>{let i=Math.floor(r/(e/li));n[e]=t===ui.length-1?i:Math.min(9,i)}),n},nm=(e,t)=>Math.min(t-1,di.reduce((t,n)=>t+n*(e[n]??0),0)),rm=e=>{let t=Math.max(0,Math.trunc(e)||0);return Object.fromEntries(di.map((e,n)=>{let r=Math.floor(t/e);return[e,n===di.length-1?r:r%10]}))},im=(e,t)=>tm(Qp(e,t),Zp(e,t)?.resetCount??0),am=(e,t)=>nm(im(e,t),em(e,t)),om=(e,t)=>Math.min(em(e,t),am(e,t)+1),sm=(e,t)=>rm(Zp(e,t)?.depositedUnits??0),cm=(e,t)=>Zp(e,t)?.fillBits??0,lm=(e,t)=>{let n=nh(t);return n>0&&cm(e,t)>=n},um=(e,t)=>{let n=nh(t);return n>0?Math.min(1,Math.max(0,cm(e,t)/n)):0},dm=(e,t)=>Zp(e,t)?.lakeTransfer??null,fm=(e,t)=>{let n=dm(e,t);if(!n)return 0;let r=n.target*nh(t);return r>0?Math.min(1,Math.max(0,n.movedBits/r)):0},pm=(e,t)=>(Zp(e,t)?.depositedUnits??0)+ +!!lm(e,t),mm=(e,t)=>{let n=Zp(e,t),r=nh(t);return!n||!(r>0)?0:(n.depositedUnits??0)+(n.fillBits??0)/r+(n.lakeTransfer?.target??0)},hm=(e,t)=>{let n=Om(t)(e);if(!(n>0)||!Number.isFinite(n))return 100;let r=mm(e,t);return r>=n*(1-1e-9)&&zm(e,t,n)!==null?100:Math.max(0,Math.min(99,Math.floor(r/n*100)))},gm=(e,t)=>Om(t)(e)<=om(e,t),_m=(e,t)=>!lm(e,t),vm=(e,t)=>{let n=Zp(e,t);if(!n||n.lakeTransfer||!lm(e,t))return null;let r=im(e,t),i=n.depositedUnits??0;if(i+1>=em(e,t))return null;let a=rm(i);for(let e=di.length-1;e>=0;--e){let t=di[e];if(!((r[t]??0)<=(a[t]??0))&&i%t===t-1)return t}return null},ym=(e,t,n)=>vd(e,t)*Od(e,t)*(n===1?2:5),bm=(e,t)=>{let n=cm(e,t);return n>0&&n<nh(t)},xm=(e,t)=>{let n=xd(e,t);return n>0&&Cd(e,t)>=n},Sm=(e,t)=>!!Zp(e,t)?.acquiring,Cm=(e,t)=>bm(e,t)?!0:Sm(e,t)?sh(e,t)&&!ch(e,t,!0)&&Cd(e,t)>Rd(e,t):xm(e,t),wm=e=>Or.slice(0,Ec(e.intro)).reduce((e,t)=>e+(t.lakeSpeed??0),0),Tm=(e,t)=>Math.round((.1+.1*Math.max(0,Zp(e,t)?.resetCount??0)+wm(e))*1e6)/1e6,Em=(e,t)=>(e.intro?.disksBuiltTotal?.[nh(t)]??0)>0,Dm=(e,t)=>(Zp(e,t)?.boostersUnlocked??!1)||Em(e,t),Om=e=>t=>{let n=Zp(t,e);return n?(n.purchased??0)+1:0},km=(e,t)=>{let n=ti[t-1];return!!n&&(e.intro?.[n.autoFlagField]??!1)},Am=(e,t)=>km(e,t)?18:10,jm=(e,t)=>Am(e,oi.indexOf(t)+1),Mm=(e,t)=>{let n=oi[t-1];return n?Math.max(0,Am(e,t)-(e.intro?.[n]??0)):0},Nm=(e,t)=>{if(!km(e,t))return 0;let n=ti[t-1];if((e.intro?.[n.timerField]??0)>0)return 8;let r=oi[t-1],i=e.intro?.[r]??0;return Math.min(8,Math.max(0,i-10)+Im(e,t-1))},Pm=(e,t)=>{let n=e.intro?.computeChargeSeconds?.[t];return Number.isFinite(n)&&n>=0?n:null},Fm=(e,t)=>Pm(e,t)!==null,Im=(e,t)=>{let n=Pm(e,t);return n===null?0:Math.floor(+n+Co)},Lm=()=>e=>e,Rm=e=>t=>{let n=t.intro?.computeChargeSeconds,r=n?Object.keys(n):[];if(r.length===0)return t;let i={...n},a={...t.intro};for(let n of r){let r=Number(n),o=ti[r],s=Pm(t,r),c=o?a[o.inputField]??0:0;if(!o||s===null||c<8||(a[o.outputField]??0)>=jm({...t,intro:a},o.outputField)){delete i[n];continue}let l=s+e;if(Math.max(0,c-10)+Math.floor(+l+Co)<8){i[n]=l;continue}delete i[n];let u=a[o.outputField]??0,d=jm({...t,intro:a},o.outputField);u>=d||(a={...a,[o.inputField]:c-8,[o.outputField]:Math.max(u,Math.min(u+1,d))})}return{...t,intro:{...a,computeChargeSeconds:i}}},zm=(e,t,n)=>{let r=Zp(e,t);if(!r||!(n>0))return null;let i=sm(e,t),a=di.map(e=>i[e]??0);lm(e,t)&&(a[0]+=1);let o=(e,t)=>{if(t===0)return!0;if(e===a.length-1)return t<=a[e];for(let n=t%10;n<=Math.min(a[e],t);n+=10)if(o(e+1,(t-n)/10))return!0;return!1};if((im(e,t)[1e3]??0)>0){let i=(r.depositedUnits??0)%li,a=i+ +!!lm(e,t),s=n%li,c=Math.min(a,n);for(let e=c-(c-s+li)%li;e>=s;e-=li){let t=(n-e)/li;if(o(si.length,t)){let t=Math.max(0,e-i);return{depositedUnits:n-t,bufferUnits:t}}}return null}for(let e=n%10;e<=Math.min(a[0],n);e+=10)if(o(1,(n-e)/10)){let t=Math.max(0,e-(i[1]??0));return{depositedUnits:n-t,bufferUnits:t}}return null},Bm=(e,t)=>Dm(e,t)&&Mm(e,t)>0&&zm(e,t,Om(t)(e))!==null,Vm=(e,t)=>Mm(e,t)<=0,Hm=(e,t=1)=>n=>{let r=Zp(n,e);if(!r||!Dm(n,e))return n;let i=oi[e-1];if(!i)return n;let a=Mm(n,e);if(a<=0)return n;let o=r,s=0,c=n,l=Math.min(t,a);for(;s<l;){let t=(o.purchased??0)+1,n=zm(c,e,t);if(n===null)break;o={...o,depositedUnits:(o.depositedUnits??0)-n.depositedUnits,fillBits:n.bufferUnits>0?0:o.fillBits??0,acquiring:!1,purchased:(o.purchased??0)+1},c={...c,intro:{...c.intro,dataLakes:{...c.intro.dataLakes,[e]:o}}},s+=1}if(s<=0)return n;let u=eh(n.intro,e,i,s),d=o;return{...n,intro:{...n.intro,...u,dataLakes:{...n.intro.dataLakes,[e]:d}}}},Um=(e,t)=>{let n=Om(t)(e);if(zm(e,t,n)!==null)return 0;let r=nh(t);return Math.max(r,(n-mm(e,t))*r)},Wm=(e,t)=>{if(Wu(e,t)||!Em(e,t))return!1;let n=nh(t);return Um(e,t)<=n*1e-9||Om(t)(e)>om(e,t)||!_m(e,t)?!1:Cd(e,t)>0&&Cm(e,t)},Gm=e=>t=>{if(!Wm(t,e))return t;let n=Um(t,e),r=Cd(t,e),i=nh(e)-cm(t,e),a=Sm(t,e)&&!bm(t,e)?Math.max(0,r-Rd(t,e)):r,o=Math.min(n,a,i);if(!(o>0))return t;let{unconsumedBits:s,...c}=rh(t,t.intro.dataLakes,e,o),l=o-s;return{...t,intro:{...t.intro,poolBuffers:{...t.intro.poolBuffers,[e]:r-l},dataLakes:{...t.intro.dataLakes,[e]:c}}}},Km=(e,t)=>n=>{let r=Zp(n,e);return r?{...n,intro:{...n.intro,dataLakes:{...n.intro.dataLakes,[e]:{...r,autoConvertActive:t}}}}:n},qm=(e,t)=>Zp(e,t)?.autoConvertActive??!1,Jm=(e,t)=>!!Zp(e,t)?.boosterAuto||Wu(e,t),Ym=(e,t)=>{let n=Zp(e,t);return!n||(n.autoConvertActive??!1)||n.boosterAuto||!Dm(e,t)||!Em(e,t)?!1:Mm(e,t)>0},Xm=(e,t)=>{let n=Zp(e,t);return!n||n.rebuilding||!Wu(e,t)?!1:!n.lakeTransfer&&pm(e,t)>=em(e,t)&&Om(t)(e)>em(e,t)},Zm=e=>t=>{if(!Xm(t,e))return t;let n=Zp(t,e),r=Gu(e),i=e=>Object.fromEntries(Object.entries(e??{}).filter(([e])=>!r.includes(Number(e)))),a=(n.resetCount??0)+1,o=Math.min(2,Math.max(0,Number(t.intro.poolExponentBonuses?.[e])||0)),s=Math.min(2,Math.max(o+1,a)),c=Uu(t.intro.diskBuild?.size)===e,l=Object.fromEntries(Object.entries(t.intro.diskWriteCache??{}).filter(([e,t])=>!r.includes(Number(e))&&!r.includes(Number(t?.sourceSize))));return Bc({...t,intro:{...t.intro,poolExponentBonuses:{...t.intro.poolExponentBonuses,[e]:s},disks:i(t.intro.disks),disksBuiltTotal:i(t.intro.disksBuiltTotal),diskCache:i(t.intro.diskCache),diskReadCacheFlush:i(t.intro.diskReadCacheFlush),diskWriteCache:l,diskProvisionPasses:i(t.intro.diskProvisionPasses),diskBuild:c?null:t.intro.diskBuild,diskBuildQueued:!c&&t.intro.diskBuildQueued,diskBuildQueuedByReplay:!c&&t.intro.diskBuildQueuedByReplay,poolBuffers:{...t.intro.poolBuffers,[e]:0},dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,autoConvertActive:!1,resetCount:a,rebuilding:!0}},poolFlushRecovery:{...t.intro.poolFlushRecovery,[e]:{}},poolResetRebuildingCount:(t.intro.poolResetRebuildingCount??0)+1,poolResetCount:(t.intro.poolResetCount??0)+1}})},Qm=e=>t=>{let n=Zp(t,e);return n&&!n.autoConvertActive&&!n.boosterAuto&&Bm(t,e)?Hm(e,1)(t):Ym(t,e)?Km(e,!0)(t):t},$m=e=>{let t=e;for(let e=1;e<=10;e+=1){if(Wu(t,e)&&!Zp(t,e)?.boosterAuto){let n=Zp(t,e);t={...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,boosterAuto:!0}}}}}Zp(t,e)?.boosterAuto&&Om(e)(t)<=em(t,e)&&Bm(t,e)&&(t=Hm(e,1)(t)),qm(t,e)&&(Mm(t,e)<=0?t=Km(e,!1)(t):Em(t,e)?Bm(t,e)?(t=Hm(e,1)(t),t=Km(e,!1)(t)):t=Gm(e)(t):t=Km(e,!1)(t))}return t},eh=(e,t,n,r=1)=>{let i=(e[n]??0)+r,a={[n]:i};return t===1&&(a.computeCoresEverEarned=(e.computeCoresEverEarned??0)+r,a.computeMergePageUnlocked=(e.computeMergePageUnlocked??!1)||a.computeCoresEverEarned>=8),a},th=(e,t)=>(e-1)*si.length+si.indexOf(t)+1,nh=e=>Mf(th(e,si[0])),rh=(e,t,n,r)=>{let i=t[n]??Zp(e,n),a=nh(n),o=Math.min(a,Math.max(0,i.fillBits??0)),s=Math.max(0,a-o),c=Math.min(s,Math.max(0,r)),l=o+c,u=l>=a*(1-1e-12)?a:l;return{...i,fillBits:u,boostersUnlocked:(i.boostersUnlocked??!1)||u>=a,acquiring:(i.acquiring??!1)||c>0,unconsumedBits:Math.max(0,r-c)}},ih=(e,t,n,r,i)=>{let a=Zp(e,t),o=Math.max(0,nh(t)-(a.fillBits??0)),s=Math.min(i,Math.max(0,n*r),o);if(!(s>0))return{lake:a,remainingBits:i,changed:!1};let{unconsumedBits:c,...l}=rh(e,{[t]:a},t,s);return{lake:l,remainingBits:i-(s-c),changed:!0}},ah=(e,t,n)=>{let r=Zp(e,t);if(!r||!Em(e,t))return r;let i=nh(t),a=r,o=Math.max(0,n);for(let n=0;n<8;n+=1){let n={...e,intro:{...e.intro,dataLakes:{...e.intro.dataLakes,[t]:a}}};if(!a.lakeTransfer){let e=vm(n,t);if(e===null)break;a={...a,depositedUnits:(a.depositedUnits??0)-(e-1),fillBits:0,lakeTransfer:{target:e,movedBits:0}};continue}let{target:r,movedBits:s}=a.lakeTransfer,c=ym(n,t,r);if(!(c>0))break;let l=Math.max(0,r*i-s)/c;if(l<=o*1.000000001)o=Math.max(0,o-l),a={...a,depositedUnits:(a.depositedUnits??0)+r,lakeTransfer:null,boostersUnlocked:!0};else{a={...a,lakeTransfer:{target:r,movedBits:s+c*o}};break}}return a},oh=e=>t=>{let n=null;for(let r=1;r<=10;r+=1){let i=Zp(t,r),a=ah(t,r,e);a!==i&&t.intro?.dataLakes?.[r]&&(n??={...t.intro.dataLakes},n[r]=a)}return n?{...t,intro:{...t.intro,dataLakes:n}}:t},sh=(e,t)=>Gu(t).every(t=>(e.intro?.disks?.[t]??0)>=(e.intro?.disksBuiltTotal?.[t]??0)),ch=(e,t,n=!1)=>{let r=e.intro??{};if(Xu(e,t))return!0;if(If(e)){let n=Bf(e);if(Uu(n)===t&&xd(e,t)>=n)return!0}if(r.diskBuild&&Uu(r.diskBuild.size)===t)return!0;let i=Gu(t);return!n&&i.some(t=>Uf(e,t)>0)?!0:!!r.diskBuildQueued&&i.includes(Bf(e))},lh=(e,t)=>!Em(e,t)||!_m(e,t)?!1:bm(e,t)?Cd(e,t)>0:(Sm(e,t)||xm(e,t))&&sh(e,t)&&!ch(e,t,Sm(e,t))&&Cd(e,t)>Rd(e,t),uh=(e,t=null)=>n=>{if(!(e>0))return n;let r=ed(n),i=null,a=null;for(let o=1;o<=r;o+=1){if(t&&t.intro?.dataLakes?.[o]!==n.intro?.dataLakes?.[o]||!lh(n,o))continue;let r=Cd(n,o),s=bm(n,o)?r:Math.max(0,r-Rd(n,o));if(s<=0)continue;let c=vd(n,o)*Od(n,o)*Tm(n,o),{lake:l,remainingBits:u,changed:d}=ih(n,o,c,e,s);d&&(i??={...n.intro.poolBuffers??{}},a??={...n.intro.dataLakes},i[o]=r-(s-u),a[o]=l)}return i?{...n,intro:{...n.intro,poolBuffers:i,dataLakes:a}}:n},dh=(e,t)=>mm(e,t)*nh(t),fh=(e,t)=>Mf(th(e,si[t])),ph=(e,t)=>{if(t<1||t>10||$p(e,t))return!1;let n=fh(t,Qp(e,t));return(e.intro?.disksBuiltTotal?.[n]??0)>=9},mh=(e,t)=>ph(e,t),hh=e=>t=>{if(!mh(t,e))return t;let n=Zp(t,e);return{...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,capacityLevel:Qp(t,e)+1}}}}},gh=e=>Math.max(e.intro?.capacity??0,e.intro?.foundryResetCaps?.capacity??0)>=ei,_h=(e,t)=>{let n=Number(e.intro?.chargerUnlockProgress?.[t]??0);return Number.isFinite(n)?Math.max(0,Math.min(10,Math.floor(n))):0},vh=(e,t,n)=>r=>{if(r.intro?.[n])return r;let i=r.intro?.[e]??0,a=_h(r,n),o=Math.min(10-a,Math.floor(i/8));if(o>0){let t=a+o;return{...r,intro:{...r.intro,[e]:i-o*8,chargerUnlockProgress:{...r.intro?.chargerUnlockProgress??{},[n]:t},...t>=10?{[n]:!0}:{}}}}let s=r.intro?.[t]??0,c=Math.max(0,jm(r,t)-s),l=Math.min(c,Math.floor(i/8));return l<=0?r:{...r,intro:{...r.intro,[e]:i-l*8,[t]:s+l}}},yh=vh(`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`),bh=vh(`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`),xh=vh(`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`),Sh=vh(`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`),Ch=vh(`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`),wh=vh(`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`),Th=vh(`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),Eh=vh(`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),Dh=vh(`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),Oh=(e,t,n,r,i,a)=>o=>!(o.intro?.[n]??!1)||(o.intro?.[r]??0)>0||(o.intro?.[e]??0)<a||(o.intro?.[t]??0)>=jm(o,t)||!(i>0)?o:{...o,intro:{...o.intro,[e]:(o.intro?.[e]??0)-8,[r]:i}},kh=(e,t,n)=>r=>{let i=r.intro?.[t]??0;if(i<=0)return r;let a=i-e;return a>0?{...r,intro:{...r.intro,[t]:a}}:{...r,intro:{...r.intro,[t]:0,[n]:Math.max(r.intro?.[n]??0,Math.min(jm(r,n),(r.intro?.[n]??0)+1))}}},Ah=(e,t,n,r,i,a)=>o=>{let s=o.intro?.[i]??0,c=!!o.intro?.[r]&&(o.computeAutoChargeEnabled??!0)&&!Fm(o,a)&&(o.intro?.[t]??0)>=18;if(!(s>0)&&!c)return o;let l=jh(o,a),u=l>0&&s>l?{...o,intro:{...o.intro,[i]:l}}:o,d=c?Oh(t,n,r,i,l,18)(u):u;return kh(e,i,n)(d)},jh=(e,t)=>{if(!Number.isInteger(t)||t<0||t>=ti.length)return 0;let n=t+1,r=vd(e,n);return!(r>0)||!Number.isFinite(r)?0:8*Np(e,Mf((n-1)*si.length+1))},Mh=(e,t,n)=>!(e.intro?.[n]??!1)&&(e.intro?.[t]??0)>=10,Nh=(e,t)=>n=>Mh(n,e,t)?{...n,intro:{...n.intro,[e]:(n.intro?.[e]??0)-10,[t]:!0}}:n,Ph=e=>e,Fh=e=>Ah(e,`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`,`computeCoresMergeRemainingSeconds`,0),Ih=Nh(`computeNodes`,`autoMergeCoresIntoNode`),Lh=Ph,Rh=e=>Ah(e,`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`,`computeNodesMergeRemainingSeconds`,1),zh=Nh(`computeClusters`,`autoMergeNodesIntoCluster`),Bh=Ph,Vh=e=>Ah(e,`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`,`computeClustersMergeRemainingSeconds`,2),Hh=Nh(`computeNetworks`,`autoMergeClustersIntoNetwork`),Uh=Ph,Wh=e=>Ah(e,`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`,`computeNetworksMergeRemainingSeconds`,3),Gh=Nh(`computeGrids`,`autoMergeNetworksIntoGrid`),Kh=Ph,qh=e=>Ah(e,`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`,`computeGridsMergeRemainingSeconds`,4),Jh=Nh(`computeFabrics`,`autoMergeGridsIntoFabric`),Yh=Ph,Xh=e=>Ah(e,`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`,`computeFabricsMergeRemainingSeconds`,5),Zh=Nh(`computeClouds`,`autoMergeFabricsIntoCloud`),Qh=Ph,$h=e=>Ah(e,`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`,`computeCloudsMergeRemainingSeconds`,6),eg=Nh(`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),tg=Ph,ng=e=>Ah(e,`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`,`computeDatacentersMergeRemainingSeconds`,7),rg=Nh(`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),ig=Ph,ag=e=>Ah(e,`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`,`computeSupercomputersMergeRemainingSeconds`,8),og=Nh(`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),sg=Ph,cg=[Fh,Rh,Vh,Wh,qh,Xh,$h,ng,ag],lg=e=>Number.isInteger(e)&&e>=1&&e<=oi.length,ug=e=>lg(e)?oi[e-1]:null,dg=(e,t)=>{let n=ni[e];return!n||!lg(t)?0:n.multiplier},fg=(e,t)=>{let n=ni[e];return!n||!lg(t)?0:n.durationSeconds},pg=e=>{let t=e?.computeBoostType??null;if(!t||!ni[t])return null;let n=e.computeBoostTierIndex??1,r=lg(n)?n:1,i=ni[t].durationSeconds,a=e.computeBoostRemainingSeconds??0,o=Math.max(1,Math.min(e.computeBoostStacks??1,Math.ceil(a/i)));return{type:t,queue:Array(o).fill(r),remainingSeconds:a-(o-1)*i}},mg=e=>{let t=e?.computeBoosts??{},n=pg(e),r=[];for(let e of Object.keys(ni)){let i=t[e];Array.isArray(i?.queue)&&i.queue.length>0?r.push({type:e,queue:i.queue,remainingSeconds:i.remainingSeconds??0}):n?.type===e&&r.push(n)}return r},hg=(e,t)=>mg(e).find(e=>e.type===t)??null,gg=(e,t)=>{let n={};for(let e of t)e.queue.length>0&&(n[e.type]={queue:e.queue,remainingSeconds:e.remainingSeconds});let{computeBoostType:r,computeBoostTierIndex:i,computeBoostStacks:a,computeBoostRemainingSeconds:o,...s}=e.intro;return{...e,intro:{...s,computeBoosts:n}}},_g=e=>mg(e).reduce((e,t)=>e+ni[t.type].multiplier,0)||1,vg=(e,t)=>mg(e).reduce((e,n)=>e+(n.queue[0]>=t?ni[n.type].multiplier:0),0)||1,yg=e=>mg(e).reduce((e,t)=>Math.max(e,t.queue[0]),0),bg=(e,t)=>1+mg(e).reduce((e,n)=>e+(n.queue[0]>=t?ni[n.type].poolBonusPercent??0:0),0)/100,xg=(e,t,n)=>{if(!ni[t])return!1;let r=ug(n);return!r||(hg(e.intro,t)?.queue.length??0)>=10?!1:(e.intro[r]??0)>=1},Sg=(e,t,n)=>xg(e,t,n),Cg=(e,t)=>{let n=hg(e.intro,t);return!!n&&xg(e,t,n.queue[0])},wg=(e,t)=>Cg(e,t),Tg=(e,t)=>Math.max(0,(hg(e.intro,t)?.queue.length??0)-1),Eg=(e,t)=>Tg(e,t)>0,Dg=e=>t=>{if(!Eg(t,e))return t;let n=mg(t.intro),r=n.find(t=>t.type===e),i=ug(r.queue[r.queue.length-1]),a=gg(t,n.map(e=>e===r?{...e,queue:e.queue.slice(0,-1)}:e));return{...a,intro:{...a.intro,[i]:(t.intro[i]??0)+1}}},Og=(e,t)=>{let n=hg(e.intro,t);return!!n&&n.queue.length===1},kg=e=>t=>Og(t,e)?gg(t,mg(t.intro).filter(t=>t.type!==e)):t,Ag=(e,t)=>n=>{if(!Sg(n,e,t))return n;let r=ug(t),i=mg(n.intro),a=i.find(t=>t.type===e),o;if(a){let e=a.queue.slice(),n=e.length;for(;n>1&&e[n-1]<t;)--n;e.splice(n,0,t),o={...a,queue:e}}else o={type:e,queue:[t],remainingSeconds:fg(e,t)};let s=gg(n,[...i.filter(e=>e!==a),o]);return{...s,intro:{...s.intro,[r]:(n.intro[r]??0)-1}}},jg=e=>t=>wg(t,e)?i1(e,hg(t.intro,e).queue[0])(t):t,Mg=e=>t=>{let n=mg(t.intro);if(n.length===0)return t;let r=[];for(let t of n){let n=t.queue,i=t.remainingSeconds-e;for(;i<=0&&n.length>0&&(n=n.slice(1),n.length!==0);)i+=fg(t.type,n[0]);n.length>0&&r.push({type:t.type,queue:n,remainingSeconds:i})}return gg(t,r)},Ng=e=>t=>(t.intro?.computeAutoBoostEnabled??!0)===!!e?t:{...t,intro:{...t.intro,computeAutoBoostEnabled:!!e}},Pg=e=>t=>!ni[e]||(t.intro?.computeAutoBoostType??`standard`)===e?t:{...t,intro:{...t.intro,computeAutoBoostType:e}},Fg=e=>{for(let t=Jc(e);t>=1;t--)if(km(e,t)&&Sg(e,`sustain`,t))return t;return 0},Ig=e=>{if(!(e.intro?.computeAutoBoostEnabled??!0)||mg(e.intro).length>0)return e;let t=Fg(e);return t?i1(ri,t)(e):e},Lg=(e,t)=>n=>(n.autobuyers[e]??null)===null?n:{...n,autobuyersEnabled:{...n.autobuyersEnabled,[e]:!!t}},Rg=(e,t,n)=>n+ +(co(e,`egressFees`)===t),zg=(e,t,n)=>{let r=Rg(e,t,n);return co(e,`burnRate`)===t?Lo(t,r):Ro(t,r)},Bg=(e,t,n)=>Math.max(Lo(t,Rg(e,t,n)),zg(e,t,n)+(t===xo()?0:1)),Vg=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(co(e,`clockGated`)===t||co(e,`rateLimit`)===t&&n+1>4)return!0;if(co(e,`daisyChain`)===t){let r=q[(zn[t]??1)-1];if(n+1>(e.tickspeedLevels?.[r.id]??1))return!0}return!1},Hg=e=>t=>{if(Dl(t))return t;let n=Rn[e];if(!n||!Ol(t)(n))return t;let r=t.tickspeedLevels?.[e]??1;if(Vg(t,e))return t;let i=zg(t,e,r+1),a=t.resources[n.id]??0;return a<Bg(t,e,r+1)?t:Bc({...t,resources:{...t.resources,[n.id]:X(a-i)},owned:{...t.owned,[n.id]:X(a-i)},tickspeedLevels:{...t.tickspeedLevels,[e]:r+1}})},Ug=e=>1*((zn[e]??0)+1),Wg=e=>Math.max(0,Math.ceil(Math.log(Di/Ug(e))/Math.log(Ei))),Gg=(e,t)=>Math.max(Di,Ug(e)*Ei**t),Kg=(e,t)=>Gg(t,e.autobuyerIntervalLevels?.[t]??0),qg=(e,t)=>Math.min(Ti,Math.max(0,(e.autobuyerIntervalLevels?.[t]??0)-Wg(t))),Jg=(e,t)=>2**qg(e,t),Yg=e=>Wg(e)+Ti,Xg=e=>md[e%10]*1e3**Math.floor(e/10),Zg=(e,t)=>{let n=1,r=md.indexOf(e);for(;r===-1&&n<e;)n*=10,r=md.indexOf(e/n);if(r===-1)throw Error(`siCleanSeriesCost: base ${e} is not a series rung × 10^k`);return n*Xg(r+t)},Qg=(e,t=q[0].id)=>((zn[t]??0)+1)*Zg(10,e),$g=(e,t,n)=>n<=.1&&n<t?bc(e,`fastAutobuyerUpgrade`,1,`max`):e,e_=e=>t=>{if(Dl(t)||bo(t,`tierAutobuyer`,e)||!Rn[e]||t.autobuyers[e]==null)return t;let n=t.autobuyerIntervalLevels?.[e]??0;if(n>=Yg(e))return t;let r=Qg(n,e);if(X(t.purge.points)<r)return t;let i=Ns(t),a={...i,purge:{...i.purge,points:i.purge.points-r},autobuyerIntervalLevels:{...i.autobuyerIntervalLevels,[e]:n+1}};return $g(a,Kg(t,e),Kg(a,e))},t_=e=>Math.max(0,Math.ceil(Math.log(Di/e)/Math.log(Ei))),n_=e=>t_(ki[e].baseSeconds),r_=(e,t)=>Math.max(Di,ki[t].baseSeconds*Ei**(e.automationIntervalLevels?.[t]??0)),i_=(e,t)=>Zg(ki[e].baseCost,t),a_=(e,t)=>t===`speedUp`?!!e.autoGlobalTickspeed:t===`scaleUp`?!!e.autoScaleUp:t===`restage`?!!e.autoXpTickspeed:t===`overclock`?!!e.autoOverclock:t===`purge`&&(e.autoPurge??null)!==null,o_=a_,s_=e=>t=>{if(!ki[e]||Dl(t)||bo(t,`global`,e)||!a_(t,e))return t;let n=t.automationIntervalLevels?.[e]??0;if(n>=n_(e))return t;let r=i_(e,n);if(X(t.purge.points)<r)return t;let i=Ns(t),a={...i,purge:{...i.purge,points:i.purge.points-r},automationIntervalLevels:{...i.automationIntervalLevels,[e]:n+1}};return e===`speedUp`?$g(a,r_(t,e),r_(a,e)):a},c_=()=>t_(Ai.baseSeconds),l_=(e,t)=>Math.max(Di,Ai.baseSeconds*Ei**(e.tierTickspeedIntervalLevels?.[t]??0)),u_=(e,t=q[0].id)=>((zn[t]??0)+1)*Zg(Ai.baseCost,e),d_=e=>t=>{if(Dl(t)||bo(t,`tierTickspeed`,e)||!Rn[e]||!t.tierTickspeedAutobuyer?.[e])return t;let n=t.tierTickspeedIntervalLevels?.[e]??0;if(n>=c_())return t;let r=u_(n,e);if(X(t.purge.points)<r)return t;let i=Ns(t),a={...i,purge:{...i.purge,points:i.purge.points-r},tierTickspeedIntervalLevels:{...i.tierTickspeedIntervalLevels,[e]:n+1}};return $g(a,l_(t,e),l_(a,e))},f_=e=>t=>({...t,computeAutoChargeEnabled:!!e}),p_=e=>t=>t.autoOverclock?{...t,autoOverclockEnabled:!!e}:t,m_=(e,t)=>n=>n.tierTickspeedAutobuyer?.[e]?{...n,tierTickspeedAutobuyerEnabled:{...n.tierTickspeedAutobuyerEnabled,[e]:!!t}}:n,h_=e=>t=>(t.autoPurge??null)===null?t:{...t,autoPurgeEnabled:!!e},g_=e=>{if(Dl(e)||so(e,`clockSpeedDisabled`)||!Jo(e))return e;let t=Go(e),n=e.resources.base??0;if(n<t)return e;let r=(e.globalTickspeedMultiplier??0)+1,i={...Yo(e),resources:{...e.resources,[Gn]:n-t},globalTickspeedMultiplier:r,accelerateBoughtThisCycle:!0};return r===10&&!Uo(e)?Bc(i):i},__=e=>{let t=e?.disksBuiltTotal??{},n={};for(let[e,r]of Object.entries(t)){let t=Math.max(0,Math.floor(X(r)));t>0&&(n[e]=t)}let r=e?.diskBuild?.size;if(r!=null){let e=String(r);n[e]=(n[e]??0)+1}let i=e?.diskProvisionPasses??{},a={};for(let[e,t]of Object.entries(i)){let n=Math.max(0,Math.floor(X(t)));n>0&&(a[e]=n)}let o={};for(let[t,n]of Object.entries(e?.dataLakes??{})){let e=Math.max(0,Math.floor(X(n?.capacityLevel??0))),r=Math.max(0,Math.floor(X(n?.purchased??0)));(e>0||r>0)&&(o[t]={capacityLevel:e,purchased:r})}return{lakes:o,byteCreated:e?.byteCreated===!0,disksBuiltTotal:n,diskProvisionPasses:a,capacity:Math.max(8,X(e?.capacity??8)),speedCapacity:Math.max(8,X(e?.speedCapacity??e?.capacity??8))}},v_=(e,t)=>{let n=e??__(null),r=t??__(null),i={},a={},o=new Set([...Object.keys(n.disksBuiltTotal??{}),...Object.keys(r.disksBuiltTotal??{}),...Object.keys(n.diskProvisionPasses??{}),...Object.keys(r.diskProvisionPasses??{})]);for(let e of o){let t=n.disksBuiltTotal?.[e]??0,o=r.disksBuiltTotal?.[e]??0,s=n.diskProvisionPasses?.[e]??0,c=r.diskProvisionPasses?.[e]??0,l=t>o||t===o&&s>=c,u=l?t:o,d=l?s:c;u>0&&(i[e]=u),d>0&&(a[e]=d)}let s={};for(let e of new Set([...Object.keys(n.lakes??{}),...Object.keys(r.lakes??{})]))s[e]={capacityLevel:Math.max(n.lakes?.[e]?.capacityLevel??0,r.lakes?.[e]?.capacityLevel??0),purchased:Math.max(n.lakes?.[e]?.purchased??0,r.lakes?.[e]?.purchased??0)};return{lakes:s,byteCreated:n.byteCreated||r.byteCreated,disksBuiltTotal:i,diskProvisionPasses:a,capacity:Math.max(n.capacity??8,r.capacity??8),speedCapacity:Math.max(n.speedCapacity??n.capacity??8,r.speedCapacity??r.capacity??8)}},y_=(e,t)=>{let n=Bf(e),r=e.intro?.disksBuiltTotal?.[n]??0,i=t.disksBuiltTotal?.[String(n)]??t.disksBuiltTotal?.[n]??0;return r<i?!0:r>i?!1:Uf(e,n)<(t.diskProvisionPasses?.[String(n)]??t.diskProvisionPasses?.[n]??0)},b_=e=>{let t=e.intro,n=t?.foundryResetCaps;return n?{compile:!(!n.byteCreated||t.byteCreated),capacity:(n.capacity??0)>(t.capacity??0),bitrate:!Su(t)&&(n.speedCapacity??n.capacity??0)>(t.speedCapacity??t.capacity??0),provision:!If(e)&&y_(e,n)}:{compile:!1,capacity:!1,bitrate:!1,provision:!1}},x_=(e,t)=>{let n=e.intro?.foundryResetCaps;if(!n||(e.intro?.disksBuiltTotal?.[t]??0)!==(n.disksBuiltTotal?.[String(t)]??n.disksBuiltTotal?.[t]??0))return 1/0;let r=Uf(e,t),i=n.diskProvisionPasses?.[String(t)]??n.diskProvisionPasses?.[t]??0;return Math.max(0,i-r)},S_=e=>{let t=e.intro?.foundryResetCaps;if(!t)return e;let n=e,r=!1;if(t.byteCreated&&!n.intro.byteCreated){let e=Vu(n);e!==n&&(n=e,r=!0)}if(!If(n)&&y_(n,t)){let e=ip(n);e!==n&&(n=e.intro?.diskBuildQueued?{...e,intro:{...e.intro,diskBuildQueuedByReplay:!0}}:e,r=!0)}if(!n.intro?.capacityUpgradeQueued&&!n.intro?.speedUpgradeQueued){let e=!Su(n.intro)&&(t.speedCapacity??t.capacity??0)>(n.intro?.speedCapacity??n.intro?.capacity??0),i=(t.capacity??0)>(n.intro?.capacity??0),a=n;e&&(a=Kd(n)),a===n&&i&&(a=Qd(n)),a!==n&&(n=a,r=!0)}for(let[e,i]of Object.entries(t.lakes??{})){let t=Number(e);if((Zp(n,t)?.purchased??0)<(i.purchased??0)&&Bm(n,t)){let e=Hm(t,(i.purchased??0)-(Zp(n,t)?.purchased??0))(n);e!==n&&(n=e,r=!0)}if(((Zp(n,t)?.purchased??0)>=(i.purchased??0)||Vm(n,t)||Om(t)(n)>em(n,t))&&Qp(n,t)<(i.capacityLevel??0)){let e=hh(t)(n);e!==n&&(n=e,r=!0)}}return r?n:e},C_=e=>{let t=Oo().intro,n=e.intro??{},r=v_(n.foundryResetCaps,__(n)),i={...t.dataLakes},a=t=>km(e,t);for(let[e,t]of Object.entries(i)){let o=n.dataLakes?.[e],s=a(Number(e)),c=s?0:o?.purchased??0;i[e]={...t,boosterAuto:o?.boosterAuto??!1,purchased:c},!s&&r.lakes[e]&&(r.lakes[e].purchased=c)}let o=[...oi.filter((e,t)=>!a(t+1)),...ti.map(({autoFlagField:e})=>e),`computeCoresEverEarned`,`computeMergePageUnlocked`,`chargerUnlockProgress`,`computeAutoBoostType`,`computeAutoBoostEnabled`],s=Object.fromEntries(o.map(e=>[e,n[e]??t[e]])),c=Object.fromEntries(mg(n).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]));return{...e,intro:{...t,...s,computeBoosts:c,dataLakes:i,mainGameUnlocked:n.mainGameUnlocked===!0,foundryResetCaps:r,foundrySpeedSelection:n.foundrySpeedSelection??null,poolFoundrySpeedSelections:n.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:n.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:n.foundrySpeedPracticeScope??null,unlockedDiskSteps:yu(n),poolExponentBonuses:{...n.poolExponentBonuses??{}},bitrateGainLevel:n.bitrateGainLevel}}},w_=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`tickspeedLevels`,`tierProductionAccumulators`,`autobuyerAttemptBudgets`,`automationAttemptBudgets`,`tierTickspeedAttemptBudgets`,`autoPurgeAttemptBudget`,`computeFlopsAutobuyerAttemptBudgets`,`lastTierLevelCreditTimer`,`accelerateBoughtThisCycle`,`overclockFastCapExceeded`,`manualPurchaseThisCycle`,`globalTickspeedMultiplier`,`scaleUpCount`,`scaleUpTierCounts`,`scaleUpTargetTierIndex`,`overclockLastClaimCompletedLevels`,`lastTierXpConsumed`,`everUnlockedTierIds`],T_=[`xp`,`highestMilestone`,`cycleSeconds`,`remindMeLaterWait`],E_=(e,t)=>Object.fromEntries(t.filter(t=>Object.hasOwn(e??{},t)).map(t=>[t,e[t]])),D_=e=>Object.fromEntries(mg(e).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}])),O_=(e,t)=>({challengeId:t,factory:E_(e,w_),purge:E_(e.purge,T_),dividendCycleSeconds:e.purge.dividend?.cycleSeconds??null,cumulativeBoost:e.computeFlops?.cumulativeBoost??{},computeBoosts:D_(e.intro)}),k_=(e,t)=>{let n=e=>e&&typeof e==`object`&&!Array.isArray(e),r=e=>Number.isFinite(e)&&e>=0;if(!ao(t)||e?.challengeId!==t||!n(e.factory?.resources)||!r(e.factory.resources.base)||!n(e.factory.owned)||!n(e.purge))return null;let i=Oo();i.overclockFastCapExceeded=V_(e.factory);let a=(e,t)=>typeof t==`boolean`?typeof e==`boolean`?e:t:t===null?r(e)?e:null:typeof t==`number`?r(e)?e:t:Object.fromEntries(Object.entries(t).map(([t,n])=>[t,a(e?.[t],n)]));return{challengeId:t,factory:Object.fromEntries(w_.map(t=>[t,a(e.factory[t],i[t])])),purge:{xp:a(e.purge.xp,i.purge.xp),highestMilestone:a(e.purge.highestMilestone,i.purge.highestMilestone),cycleSeconds:a(e.purge.cycleSeconds,i.purge.cycleSeconds),remindMeLaterWait:null},dividendCycleSeconds:a(e.dividendCycleSeconds,null),cumulativeBoost:a(e.cumulativeBoost,i.computeFlops.cumulativeBoost),computeBoosts:Object.fromEntries(mg({computeBoosts:e.computeBoosts}).filter(({queue:e,remainingSeconds:t})=>e.length<=10&&e.every(lg)&&r(t)).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]))}},A_=(e,t)=>{let n=e.challenges.pausedFactory;return n?{...t,...n.factory,purge:{...t.purge,...n.purge,dividend:{...t.purge.dividend,cycleSeconds:n.dividendCycleSeconds}},computeFlops:{...t.computeFlops,cumulativeBoost:n.cumulativeBoost},intro:{...t.intro,computeBoosts:n.computeBoosts}}:vs(t,e)},j_=e=>{if(X(e.resources.base)<vo(e))return e;let t=Q(e);if(!t)return vs(F_(e,!0),e);let n=oo(e,t.id),r=X(e.challenges.activeSeconds),i=e.challenges.bestSeconds?.[t.id];return A_(e,{...F_(e,!n),challenges:{...e.challenges,active:null,pausedFactory:null,activeSeconds:0,run:So(),completed:{...e.challenges.completed,[t.id]:!0},bestSeconds:{...e.challenges.bestSeconds,[t.id]:i===void 0?r:Math.min(i,r)}}})},M_=e=>t=>{if(!ao(e)||Q(t)||!yl(t,e))return t;let n={...Oo().challenges,...t.challenges};return Bc({...F_(t,!1),challenges:{...n,active:e,activeSeconds:0,enteredCount:n.enteredCount+1,run:So(),pausedFactory:O_(t,e)}})},N_=e=>Q(e)?Bc(A_(e,{...F_(e,!1),challenges:{...e.challenges,active:null,activeSeconds:0,exitedCount:e.challenges.exitedCount+1,run:So(),pausedFactory:null}})):e,P_=e=>{if(!e.intro?.mainGameUnlocked||Dl(e))return e;let t=Yl(vs(F_(e,!1),e));return Q(e)?{...t,challenges:{...e.challenges,activeSeconds:0,run:So()}}:t},F_=(e,t)=>{let n=e.prestigeDoublePpLevel??0,r=hl(e),i=t?Hl(e.resources[Gn],n,r):0,a=Oo(),o=e.purge.count+ +!!t,s={id:`p${o}-${Date.now()}`,at:Date.now(),purgeNumber:o,pointsAwarded:i,moneyBits:X(e.resources[Gn])},c=e.prestigeMuseum??a.prestigeMuseum,l=(t?[s,...c.history??[]]:c.history??[]).slice(0,20),u=new Set(l.map(e=>e.id)),d=(c.pinnedIds??[]).filter(e=>u.has(e));return Vo({...a,challenges:e.challenges??a.challenges,achievements:e.achievements??a.achievements,guides:vc(e)?{...Yo(e).guides??a.guides,scaleUpRevealed:!0}:Yo(e).guides??a.guides,daily:e.daily??a.daily,hackathon:e.hackathon??a.hackathon,prestigeMuseum:{history:l,pinnedIds:d},intro:{...a.intro,mainGameUnlocked:e.intro?.mainGameUnlocked??a.intro.mainGameUnlocked,capacity:e.intro?.capacity??a.intro.capacity,byteCreated:e.intro?.byteCreated??a.intro.byteCreated,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:e.intro?.bits??a.intro.bits,bitsRemainder:e.intro?.bitsRemainder??0,byteCreditRemainder:e.intro?.byteCreditRemainder??0,foundryResetCaps:e.intro?.foundryResetCaps??a.intro.foundryResetCaps,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?e.intro.bitrateGainLevel:a.intro.bitrateGainLevel,disks:e.intro?.disks??a.intro.disks,disksBuiltTotal:e.intro?.disksBuiltTotal??a.intro.disksBuiltTotal,diskCache:e.intro?.diskCache??a.intro.diskCache,diskBuild:e.intro?.diskBuild??a.intro.diskBuild,diskProvisionPasses:e.intro?.diskProvisionPasses??a.intro.diskProvisionPasses,diskBuildQueued:e.intro?.diskBuildQueued??a.intro.diskBuildQueued,diskBuildQueuedByReplay:e.intro?.diskBuildQueuedByReplay??a.intro.diskBuildQueuedByReplay,capacityUpgradeQueued:e.intro?.capacityUpgradeQueued??a.intro.capacityUpgradeQueued,capacityUpgradeProgress:e.intro?.capacityUpgradeProgress??a.intro.capacityUpgradeProgress,speedCapacity:e.intro?.speedCapacity,unlockedDiskSteps:yu(e.intro),speedUpgradeQueued:e.intro?.speedUpgradeQueued??a.intro.speedUpgradeQueued,speedUpgradeProgress:e.intro?.speedUpgradeProgress??a.intro.speedUpgradeProgress,poolBuffers:e.intro?.poolBuffers??a.intro.poolBuffers,lowerRebuild:e.intro?.lowerRebuild??a.intro.lowerRebuild,diskReadCacheFlush:e.intro?.diskReadCacheFlush??a.intro.diskReadCacheFlush,diskWriteCache:e.intro?.diskWriteCache??a.intro.diskWriteCache,dataLakes:e.intro?.dataLakes??a.intro.dataLakes,poolResetCount:e.intro?.poolResetCount??a.intro.poolResetCount,poolResetRebuildingCount:e.intro?.poolResetRebuildingCount??a.intro.poolResetRebuildingCount,poolFlushRecovery:e.intro?.poolFlushRecovery??a.intro.poolFlushRecovery,computeCores:e.intro?.computeCores??a.intro.computeCores,computeCoresEverEarned:e.intro?.computeCoresEverEarned??a.intro.computeCoresEverEarned,computeNodes:e.intro?.computeNodes??a.intro.computeNodes,computeClusters:e.intro?.computeClusters??a.intro.computeClusters,computeNetworks:e.intro?.computeNetworks??a.intro.computeNetworks,computeGrids:e.intro?.computeGrids??a.intro.computeGrids,computeFabrics:e.intro?.computeFabrics??a.intro.computeFabrics,computeClouds:e.intro?.computeClouds??a.intro.computeClouds,computeDatacenters:e.intro?.computeDatacenters??a.intro.computeDatacenters,computeSupercomputers:e.intro?.computeSupercomputers??a.intro.computeSupercomputers,computeMegacomputers:e.intro?.computeMegacomputers??a.intro.computeMegacomputers,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??a.intro.computeMergePageUnlocked,chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??a.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??a.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??a.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??a.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??a.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??a.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??a.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??a.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??a.intro.autoMergeSupercomputersIntoMegacomputer,computeAutoBoostType:e.intro?.computeAutoBoostType??a.intro.computeAutoBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??a.intro.computeAutoBoostEnabled,computeCoresMergeRemainingSeconds:e.intro?.computeCoresMergeRemainingSeconds??a.intro.computeCoresMergeRemainingSeconds,computeNodesMergeRemainingSeconds:e.intro?.computeNodesMergeRemainingSeconds??a.intro.computeNodesMergeRemainingSeconds,computeClustersMergeRemainingSeconds:e.intro?.computeClustersMergeRemainingSeconds??a.intro.computeClustersMergeRemainingSeconds,computeNetworksMergeRemainingSeconds:e.intro?.computeNetworksMergeRemainingSeconds??a.intro.computeNetworksMergeRemainingSeconds,computeGridsMergeRemainingSeconds:e.intro?.computeGridsMergeRemainingSeconds??a.intro.computeGridsMergeRemainingSeconds,computeFabricsMergeRemainingSeconds:e.intro?.computeFabricsMergeRemainingSeconds??a.intro.computeFabricsMergeRemainingSeconds,computeCloudsMergeRemainingSeconds:e.intro?.computeCloudsMergeRemainingSeconds??a.intro.computeCloudsMergeRemainingSeconds,computeDatacentersMergeRemainingSeconds:e.intro?.computeDatacentersMergeRemainingSeconds??a.intro.computeDatacentersMergeRemainingSeconds,computeSupercomputersMergeRemainingSeconds:e.intro?.computeSupercomputersMergeRemainingSeconds??a.intro.computeSupercomputersMergeRemainingSeconds,computeBoosts:t&&!ss(e)?D_(e.intro):{}},autobuyers:e.autobuyers??a.autobuyers,autobuyersEnabled:e.autobuyersEnabled??a.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??a.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??a.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??a.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??a.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??a.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??a.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??a.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??a.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??a.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??a.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??a.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??a.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??a.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??a.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??a.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??a.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??a.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??a.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??a.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??a.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??a.cacheWarmUnlocked,scaleUpHeadStartLevel:ps(e),factoryTuning:Ma(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??a.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??a.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??a.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??a.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??a.autoGlobalTickspeedEnabled,era:e.era??a.era,eons:e.eons??a.eons,hyperscalerCount:e.hyperscalerCount??a.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??a.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??a.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??a.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked||X(e.purge.points)+i>=100,owned:e.computeFlops?.owned??a.computeFlops.owned,cumulativeBoost:a.computeFlops.cumulativeBoost},purge:{...a.purge,points:X(e.purge.points)+i,count:o,unboundedUnlocked:r,highestAward:Math.max(X(e.purge.highestAward??0),i),dividend:{...e.purge.dividend??a.purge.dividend,cycleSeconds:0}}})},I_=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return!(n.history??[]).some(t=>t.id===e)||(n.pinnedIds??[]).includes(e)||(n.pinnedIds??[]).length>=10?t:{...t,prestigeMuseum:{history:n.history??[],pinnedIds:[...n.pinnedIds??[],e]}}},L_=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return(n.pinnedIds??[]).includes(e)?{...t,prestigeMuseum:{history:n.history??[],pinnedIds:(n.pinnedIds??[]).filter(t=>t!==e)}}:t},R_=(e,t)=>t!==e&&so(t,`bitRot`)?Sl(t,{cycleSeconds:0}):t,z_=(e,t)=>t===e?t:ws(t),B_=e=>!so(e,`overclockDisabled`)&&(cl(e)!==null||(e.purchaseLevels?.[ho(e).id]??1)-1>=ol(e)),V_=e=>typeof e.overclockFastCapExceeded==`boolean`?e.overclockFastCapExceeded:cl(e)!==null,H_=e=>!V_(e)&&(e.scaleUpCount??0)<=10,U_=e=>{let t=R_(e,z_(e,K_(e)));return t===e?e:hc(t,`scaleUp`)},W_=e=>{let t=J_(e);return t===e?R_(e,z_(e,t)):Bc(q_(e,hc({...R_(e,vs(t,e)),overclockFastCapExceeded:!H_(e)},`overclock`)))},G_=e=>{let t=rl(e),n=q[t],r=q[t+1];return{scaleUpCount:(e.scaleUpCount??0)+1,scaleUpTargetTierIndex:X(e.scaleUpTargetTierIndex??0)+1,scaleUpTierCounts:Object.fromEntries(q.map((n,r)=>[n.id,(e.scaleUpTierCounts?.[n.id]??0)+ +(r<=t)])),everUnlockedTierIds:{[q[0].id]:!0,...e.everUnlockedTierIds,[n.id]:!0,...r&&t+1<mo(e)?{[r.id]:!0}:{}}}},K_=e=>{if(Dl(e))return e;let t=il(e);if(Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)<al(e))return e;let n=Oo();return{...n,intro:e.intro??n.intro,autobuyers:e.autobuyers??n.autobuyers,autobuyersEnabled:e.autobuyersEnabled??n.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??n.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??n.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??n.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??n.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??n.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??n.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??n.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??n.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??n.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??n.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??n.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??n.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??n.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??n.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??n.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??n.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??n.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??n.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??n.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??n.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??n.cacheWarmUnlocked,scaleUpHeadStartLevel:ps(e),factoryTuning:Ma(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??n.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??n.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??n.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??n.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??n.autoGlobalTickspeedEnabled,...G_(e),overclockFastCapExceeded:V_(e),prestigeMuseum:e.prestigeMuseum??n.prestigeMuseum,era:e.era??n.era,eons:e.eons??n.eons,hyperscalerCount:e.hyperscalerCount??n.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??n.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??n.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??n.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??n.computeFlops.owned,cumulativeBoost:n.computeFlops.cumulativeBoost},challenges:e.challenges??n.challenges,achievements:e.achievements??n.achievements,guides:Yo(e).guides??n.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??n.daily,hackathon:e.hackathon??n.hackathon,purge:{...e.purge,xp:n.purge.xp,highestMilestone:n.purge.highestMilestone,remindMeLaterWait:null},overclockLastClaimCompletedLevels:cl(e)??n.overclockLastClaimCompletedLevels}},q_=(e,t)=>{let n=Math.max(0,(e.purchaseLevels?.[ho(e).id]??1)-1),r={pings:0,...t.achievements?.counters},i=cl(e)===null,a={...r};return i&&(a.maxFirstOverclock=Math.max(r.maxFirstOverclock??0,n)),hl(e)&&n>=12&&Rc(e,`overclockStep2`)&&(a.overflowDeepOverclock=1),{...t,achievements:{earned:{},...t.achievements,counters:a}}},J_=e=>{if(Dl(e)||so(e,`overclockDisabled`))return e;let t=ho(e),n=Math.max(0,(e.purchaseLevels?.[t.id]??1)-1);if(n<ol(e))return e;let r=Oo();return{...r,intro:e.intro??r.intro,autobuyers:e.autobuyers??r.autobuyers,autobuyersEnabled:e.autobuyersEnabled??r.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??r.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??r.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??r.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??r.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??r.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??r.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??r.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??r.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??r.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??r.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??r.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??r.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??r.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??r.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??r.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??r.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??r.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??r.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??r.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??r.cacheWarmUnlocked,scaleUpHeadStartLevel:ps(e),factoryTuning:Ma(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??r.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??r.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??r.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??r.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??r.autoGlobalTickspeedEnabled,prestigeMuseum:e.prestigeMuseum??r.prestigeMuseum,era:e.era??r.era,eons:e.eons??r.eons,hyperscalerCount:e.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??r.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??r.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??r.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??r.computeFlops.owned,cumulativeBoost:r.computeFlops.cumulativeBoost},challenges:e.challenges??r.challenges,achievements:e.achievements??r.achievements,guides:Yo(e).guides??r.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??r.daily,hackathon:e.hackathon??r.hackathon,purge:{...e.purge,xp:r.purge.xp,highestMilestone:r.purge.highestMilestone,remindMeLaterWait:null},scaleUpCount:r.scaleUpCount,overclockLastClaimCompletedLevels:n}},Y_=e=>t=>t.autoXpTickspeed?{...t,autoXpTickspeedEnabled:!!e}:t,X_=e=>t=>t.autoScaleUp?{...t,autoScaleUpEnabled:!!e}:t,Z_=e=>t=>t.autoGlobalTickspeed?{...t,autoGlobalTickspeedEnabled:!!e}:t,Q_=e=>t=>e1(e,!1)(t),$_=e=>t=>{if(!Qo(t))return t;let n=X(t.owned?.[ho(t).id])<=0,r=e1(e,!0)(t);if(!n||r===t||!cr.enabled)return r;let i=r.achievements??Oo().achievements;return Bc({...r,achievements:{...i,counters:{...i.counters,emptyRestages:(i.counters?.emptyRestages??0)+1}}})},e1=(e,t)=>n=>{if(Dl(n)||so(n,`restageDisabled`)||!Zo(n))return n;let r=ho(n).id;if(!t&&X(n.owned?.[r])<=0)return n;let i=Math.floor(X(e));if(i<=0)return n;let a=n.lastTierXpConsumed??0;if(i<es(a))return n;let o=X(n.purge.xp);if(i>o)return n;let s=q.filter(e=>e.id!==r).map(e=>e.id);return{...n,purge:{...n.purge,xp:o-i,remindMeLaterWait:null},lastTierXpConsumed:a+i,owned:{...n.owned,...s.reduce((e,t)=>({...e,[t]:0}),{})},resources:{...n.resources,[Gn]:0,...s.reduce((e,t)=>({...e,[t]:0}),{})}}},t1=(e,t=0)=>{let n=j_(e);if(n!==e&&n.purge.count>e.purge.count){let r=Q(e)?e.challenges.activeSeconds:e.purge?.cycleSeconds;n={...n,era:{...n.era,recentPrestiges:Fa(e,`purge`,fc(e)+1,Na(r)?r+t:null)}}}if(n!==e&&n.purge.count>e.purge.count&&!ss(e)){let t=e.purge.dividend?.cycleSeconds,r=Hl(e.resources[Gn],e.prestigeDoublePpLevel,hl(e));n={...n,purge:{...n.purge,dividend:Ba(n.purge.dividend,r,t)}}}if(n===e||!cr.enabled)return n;let r=hl(e)&&X(e.resources?.base)>=8e100?bc(n,`overflowPurges`,1,`max`):n;if(n.purge.count<=e.purge.count){let t=Q(e);return t?.layer===`F`&&Number.isFinite(e.challenges.bestSeconds?.[t.id])?bc(r,`factoryChallengeRepeatWin`,1,`max`):r}let i=bc(r,`purges`,fc(e)+1,`max`);Rc(e,`overclockStep1`)&&B_(e)&&H_(e)&&(i=bc(i,`acceleratelessOverclocks`,1,`max`));let a=e.runLevers||e.runPeaks?i:bs(i);return e.manualPurchaseThisCycle?a:bc(a,`handsFreePurges`,1,`max`)},n1=e=>{let t=Zc(e);if(t===e||!cr.enabled)return t;let n=qs(e),r=X(t.activePlaySeconds??0),i=t.achievements?.counters?.lastRebootPlaySeconds,a=bc(t,`purges`,fc(e),`max`);return a=bc(a,`kernelsEarned`,Math.max(a.achievements.counters.kernelsEarned??0,X(e.eons?.balance??0))+n,`max`),i!=null&&r-i<=3600&&(a=bc(a,`quickReboots`,1,`max`)),bs(bc(a,`lastRebootPlaySeconds`,r,`set`))},r1=e=>{let t=C_(e);return t===e?t:bc(t,`reformats`,1)},i1=(e,t)=>n=>{let r=Ag(e,t)(n);if(r===n||!cr.enabled)return r;let i=e===`burst`?bc(r,`turboBoosts`,1,`max`):r;return(hg(i.intro,e)?.queue.length??0)>=10?bc(i,`maxBoostStack`,1,`max`):i},a1=(e,t,n)=>{let r=[...e?.key===t?e.times:[],n].filter(e=>n-e<=Mr),i=r.length>=10;return{rush:{key:t,times:i?[]:r},hit:i,count:r.length}},o1=()=>({key:null,times:[]}),s1=e=>t=>bc(t,`maxRapidClicks`,e,`max`),c1=e=>bc(e,`manualLinks`,1,`max`),l1=(e,t=1)=>n=>bc(n,e,t,`max`),u1=(e,t,n)=>r=>{let i=e(r);if(i===r)return r;let a=i.manualPurchaseThisCycle?i:{...i,manualPurchaseThisCycle:!0};if(!cr.enabled||Rc(r,`jumpTheQueue`))return a;let o=zn[t];if(!(o>0)||(r.autobuyers?.[t]??null)===null||(r.owned[t]??0)!==0||(i.owned[t]??0)<=0)return a;let s=xc(r),c=1<<o;return s&c?a:q.slice(0,o).some(e=>{if((r.owned[e.id]??0)<=0||(r.autobuyers?.[e.id]??null)===null||!(r.autobuyersEnabled?.[e.id]??!0)||!Ol(r)(e))return!1;if(n!==`unit`)return du(r,e);let t=po(r,e.id);return ru(r,t)>=Mo(t,r.purchaseLevels?.[e.id]??1)})?bc(a,`queueJumpTierMask`,s|c,`set`):a},d1=e=>e?.intro?.mainGameUnlocked?Qn.filter(t=>sr.has(t.id)&&yl(e,t.id)).map(e=>e.id):[],f1=e=>{let t=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),n=Math.floor(t/86400),r=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);return n>0?`${n}d ${r}h`:r>0?`${r}h ${i}m`:i>0?`${i}m ${t%60}s`:`${t}s`},p1=e=>e===8e100?`1 Googol Bytes`:`10^${Math.round(Math.log10(e/8))} Bytes`,m1=e=>`Unlocks at Purge ${vl(e)}`,h1=e=>`${e.id} · ${e.codename}`,g1=e=>e.automation?.kind===`tierAutobuyer`?`${e.target} autobuyer`:e.automation?.kind===`tierTickspeed`?`${e.target.replace(/^⚙ /,``)} tickspeed`:e.target,_1=(e,t)=>t-e%t,v1=e=>{let t=Q(e);if(!t)return[];let n=e.challenges.activeSeconds??0,r=e.challenges.run??{};switch(t.effect){case`writeLock`:return[(r.haltSeconds??0)>0?`Production halted: ${f1(Math.ceil(r.haltSeconds))} left`:`Production running`];case`hardRefresh`:return[`Next refresh in ${f1(_1(n,300))} · ${r.refreshes??0} survived`];case`clockDrift`:return[`Next tickspeed loss in ${f1(_1(n,600))}`];case`dutyCycle`:return[`Tickspeed bonus ${Math.floor(n/30)%2==0?`ON`:`OFF`} for ${f1(Math.ceil(_1(n,30)))}`];case`bitRot`:return[`Corruption ${to(gl(e))} vs ${to(e.resources.base??0)} · ${e.challenges.bitRotLosses??0} cycles lost`];default:return[]}},y1;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(y1||={});var b1=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},x1=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,S1=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?x1(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new b1(`"${e}" plugin is not implemented on ${c}`,y1.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new b1(`"${e}.${t}()" is not implemented on ${c}`,y1.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=b1,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},C1=(e=>e.Capacitor=S1(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),w1=C1.registerPlugin,T1=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new C1.Exception(e,y1.Unimplemented)}unavailable(e=`not available`){return new C1.Exception(e,y1.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},E1=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),D1=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),O1=class extends T1{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=D1(n).trim(),r=D1(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=E1(e.key),n=E1(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};w1(`CapacitorCookies`,{web:()=>new O1});var k1=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),A1=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},j1=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,M1=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=A1(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},N1=class extends T1{async request(e){let t=M1(e,e.webFetchExtra),n=j1(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await k1(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};w1(`CapacitorHttp`,{web:()=>new N1});var P1;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(P1||={});var F1;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(F1||={});var I1=class extends T1{async setStyle(){this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};w1(`SystemBars`,{web:()=>new I1});var L1=m(),R1=w1(`GameHaptics`),z1=`tens_game_haptics`,B1={taps:`tens_game_haptics_taps`,events:`tens_game_haptics_events`},V1=`button, a[href], summary, input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], [role="button"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="menuitem"]`,H1,U1=()=>C1.getPlatform()===`ios`&&C1.isPluginAvailable(`GameHaptics`),W1=e=>{try{let t=window.localStorage,n=t.getItem(B1[e]);return n===`on`||n===`off`?n===`on`:t.getItem(z1)!==`off`}catch{return!0}},G1=()=>{document.visibilityState===`visible`&&Z1(`tap`)},K1=e=>{if(!e.isTrusted||e.button!==0)return null;let t=e.target?.closest?.(V1);return t&&!t.matches(`:disabled`)&&!t.closest(`[aria-disabled="true"], [inert]`)?t:null},q1=()=>!(!H1||H1.handled),J1=()=>{H1&&(H1.handled=!0)},Y1=(e,t=G1)=>{if(!K1(e))return;let n={handled:!1};H1=n,window.setTimeout(()=>{H1===n&&(H1=void 0),!n.handled&&!e.defaultPrevented&&t()},0)},X1=e=>{let[t,n]=(0,W.useState)(!1),[r,i]=(0,W.useState)(()=>W1(`taps`)),[a,o]=(0,W.useState)(()=>W1(`events`));(0,W.useEffect)(()=>{if(!U1())return;let e=!0;return R1.supports().then(t=>{e&&n(t?.supported===!0)}).catch(()=>{}),()=>{e=!1}},[]),(0,W.useEffect)(()=>{if(!t||!r)return;let e=!0,n=t=>Y1(t,()=>{e&&G1()});return window.addEventListener(`click`,n,!0),()=>{e=!1,window.removeEventListener(`click`,n,!0)}},[t,r]);let s=(0,W.useRef)(e);return(0,W.useEffect)(()=>{s.current!==e&&(s.current=e,e&&t&&a&&document.visibilityState===`visible`&&(performance.now()-e.at>150||e.sharesTap&&r||Z1(`tap`)))},[e,t,a,r]),{supported:t,taps:r,events:a,change:(e,t)=>{e===`taps`?i(!!t):o(!!t);try{window.localStorage.setItem(B1[e],t?`on`:`off`)}catch{}}}},Z1=e=>{e&&U1()&&R1.play({pulse:e}).catch(()=>{})},Q1=e=>!Number.isInteger(e)||e<1||e>60?null:e>10?`tap`:e%2==0?`light`:`medium`,$1=e=>e===`compile`||e===`scaleUp`,e0=Ln`
  from { opacity: 0.6; transform: translateY(5px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,t0=Ln`
  from { transform: scaleX(0.12); opacity: 0.7; }
  to { transform: scaleX(1); opacity: 1; }
`,n0=K.div`
  bottom: calc(var(--app-main-nav-height, 4.4rem) + env(safe-area-inset-bottom) + 0.8rem);
  display: grid;
  inset-inline: 0;
  justify-items: center;
  padding-inline: 0.75rem;
  pointer-events: none;
  position: fixed;
  z-index: 55;

  ${({$first:e})=>e&&G`
    align-content: center;
    inset-block: 0;
  `}

  ${({$first:e,$kind:t,$phase:n})=>e&&t===`reboot`&&n===0&&G`
    &::before {
      background: rgb(10 9 24 / 24%);
      content: '';
      inset: 0;
      position: fixed;
      z-index: -1;
    }
  `}
`,r0=K.div`
  align-items: center;
  animation: ${e0} ${({$first:e})=>e?`170ms`:`110ms`} ease-out;
  background: ${({theme:e})=>e.color.surfaceRaised};
  border: 1px solid ${({$kind:e,theme:t})=>$1(e)?t.color.good:t.color.accent};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: 0 4px 18px #0003;
  color: ${({theme:e})=>e.color.text};
  display: flex;
  font-size: 0.84rem;
  font-weight: 700;
  gap: 0.45rem;
  line-height: 1.35;
  max-width: min(25rem, 100%);
  padding: 0.55rem 0.85rem;

  ${({$first:e,theme:t})=>e&&G`
    display: grid;
    font-family: ${t.font.display};
    font-size: clamp(1rem, 4.6vw, 1.25rem);
    gap: 0.45rem;
    justify-items: center;
    min-width: min(15rem, 100%);
    padding: 0.95rem 1.25rem;
    text-align: center;
  `}

  @media (prefers-reduced-motion: reduce) { animation: none; }
`,i0=K.span`
  color: ${({$kind:e,theme:t})=>$1(e)?t.color.good:t.color.accent};
  ${({$first:e})=>e&&G`font-size: 1.5rem; line-height: 1; margin-bottom: 0.2rem;`}
`,a0=K.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin-top: 0.4rem;
  overflow: hidden;
  width: 7.5rem;

  &::before {
    animation: ${t0} ${({$ms:e})=>e}ms ease-out both;
    background: ${({$kind:e,theme:t})=>$1(e)?t.color.good:t.color.accent};
    content: '';
    display: block;
    height: 100%;
    transform-origin: left;
  }
  @media (prefers-reduced-motion: reduce) { &::before { animation: none; } }
`,o0={compile:`◈`,scaleUp:`↗`,overclock:`⚡`,purge:`▣`,reformat:`◫`,reboot:`⏻`},s0=e=>{let[t,n]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{if(!e)return;let t=()=>{let e=Array.from(document.querySelectorAll(`dialog[open]`)).at(-1);if(!e){n(null);return}let t=e.getBoundingClientRect();if(!t.width||!t.height){n(null);return}let r=Math.max(0,t.left),i=Math.max(0,window.innerWidth-t.right),a=Math.max(0,t.top),o=Math.max(0,window.innerHeight-t.bottom);n(t=>t?.node===e&&t.left===r&&t.right===i&&t.top===a&&t.bottom===o?t:{node:e,left:r,right:i,top:a,bottom:o})},r=new MutationObserver(t);return r.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`]}),window.addEventListener(`resize`,t),t(),()=>{r.disconnect(),window.removeEventListener(`resize`,t)}},[e]),t},c0=({event:e,haptics:t})=>{let[n,r]=(0,W.useState)(null),i=s0(e),a=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{if(!e)return;let t,n=()=>{let i=performance.now();if(document.visibilityState!==`visible`||i>=e.until){r(null);return}let a=Math.max(0,e.beats.findLastIndex(t=>i>=e.at+t.at));r({event:e,phase:a});let o=e.beats[a+1]?.at;t=window.setTimeout(n,Math.max(1,Math.ceil((o==null?e.until:e.at+o)-i)))},i=()=>{window.clearTimeout(t),r(null)},a=()=>{document.visibilityState!==`visible`&&i()};return n(),window.addEventListener(`pagehide`,i),document.addEventListener(`visibilitychange`,a),()=>{window.clearTimeout(t),window.removeEventListener(`pagehide`,i),document.removeEventListener(`visibilitychange`,a)}},[e]);let o=e&&n?.event===e?n.phase:-1,s=o>=0?e.beats[o]:null;if((0,W.useEffect)(()=>{!s||document.visibilityState!==`visible`||performance.now()>=e.until||(a.current?.event!==e||a.current.phase!==o)&&(a.current={event:e,phase:o},t&&performance.now()-(e.at+s.at)<=130&&Z1(s.pulse))},[s,e,o,t]),!s)return null;let c=o===e.beats.length-1&&e.delta>0?` · +${Z(e.delta)} ${e.id===`purge`?`PP`:`Kernels`}`:``,l=i&&{left:i.left,right:i.right,top:e.scope?i.top:`auto`,bottom:i.bottom+(e.scope?0:12)},u=(0,J.jsx)(n0,{style:l??void 0,$first:!!e.scope,$kind:e.id,$phase:o,"data-manual-feedback":e.id,"data-first-manual-feedback":e.scope?`true`:void 0,children:(0,J.jsxs)(r0,{$first:!!e.scope,$kind:e.id,role:`status`,children:[(0,J.jsx)(i0,{$kind:e.id,$first:!!e.scope,"aria-hidden":`true`,children:o0[e.id]}),(0,J.jsxs)(`span`,{children:[s.text,c]}),e.scope&&(0,J.jsx)(a0,{$kind:e.id,$ms:(e.beats[o+1]?.at??e.until-e.at)-s.at,"aria-hidden":`true`})]},o)});return i?(0,L1.createPortal)(u,i.node):u},l0=Symbol(`tier balance feedback`),u0=e=>{if(!e[l0])return e;let{[l0]:t,...n}=e;return n},d0=3e3,f0=(e,t,n,r=!1,i=e,a=t,o=`factory`)=>{if(!i||!a||i.resources===a.resources)return t;let s=q.filter(({id:e})=>(i.resources?.[e]??0)===0&&(a.resources?.[e]??0)>0);if(!s.length)return t;let c=e[l0]?.scope===o?e[l0]:void 0,l={...c?.lastRefill},u=!1;for(let{id:e}of s)n-(l[e]??-1/0)>=d0&&(u=!0),l[e]=n;return{...t,[l0]:{scope:o,lastRefill:l,cue:u?{at:n,sharesTap:r}:c?.cue}}},p0=Symbol(`manual game feedback`),m0=e=>{if(!e[p0])return e;let{[p0]:t,...n}=e;return n},h0={compile:[{at:0,text:`Data Stream online`,pulse:`light`}],scaleUp:[{at:0,text:`Scale Up complete`,pulse:`medium`}],overclock:[{at:0,text:`Overclock engaged`,pulse:`medium`},{at:100,text:`Production resumed`,pulse:`light`}],purge:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:170,text:`Purge Points awarded`,pulse:`light`}],reformat:[{at:0,text:`Foundry reformatted`,pulse:`heavy`}],reboot:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:200,text:`New era online`,pulse:`light`}]},g0={compile:{duration:780,scope:`compile`,beats:[{at:0,text:`Data Stream starting`,pulse:`light`},{at:285,text:`Data Stream online`}]},purge:{duration:900,scope:`factory`,beats:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:410,text:`Purge Points awarded`,pulse:`light`}]},reboot:{duration:1450,scope:`reboot`,beats:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:750,text:`New era online`,pulse:`light`}]}},_0=e=>Math.max(e.purge?.count??0,e.achievements?.counters?.purges??0),v0=(e,t)=>{switch(e){case`compile`:return!t.intro?.mainGameUnlocked&&!t.achievements?.earned?.itCompiles&&!(t.achievements?.counters?.reformats>0);case`purge`:return _0(t)===0&&(t.era?.count??0)===0;case`reboot`:return(t.era?.count??0)===0;default:return!1}},y0=(e,t)=>{switch(e){case`purge`:return t.autoPurge!=null&&t.autoPurgeEnabled!==!1;case`overclock`:return!!t.autoOverclock&&t.autoOverclockEnabled!==!1;case`scaleUp`:return!!t.autoScaleUp&&t.autoScaleUpEnabled!==!1;default:return!1}},b0=(e,t,{at:n,visible:r,reducedMotion:i})=>a=>{let o=t(a);if(o===a||!r||!h0[e]||y0(e,a)||e===`purge`&&a.challenges?.active)return o;let s=a[p0];if(s&&n<s.until&&s.scope)return{...o,[p0]:s};let c=(!i&&v0(e,a)?g0[e]:void 0)??{duration:i?500:450,beats:i?[{...h0[e].at(-1),at:0,pulse:h0[e][0].pulse}]:h0[e]},l=n+c.duration;return{...o,[p0]:{id:e,at:n,until:l,beats:c.beats,scope:c.scope,reducedMotion:i,delta:e===`purge`?Math.max(0,(o.purge?.points??0)-(a.purge?.points??0)):e===`reboot`?Math.max(0,(o.eons?.balance??0)-(a.eons?.balance??0)):null}}},x0=(e,t,n)=>{let r=e[p0];return!n||!r||t>=r.until?null:r.scope??null},S0=5350,C0=800,w0={leave:1300,arrive:2030},T0=[{leave:w0.arrive+1020,arrive:w0.arrive+1450},{leave:w0.arrive+1590,arrive:w0.arrive+2020},{leave:w0.arrive+2160,arrive:w0.arrive+2590}],E0=e=>`${(e/S0*100).toFixed(6)}%`,D0=(e,t)=>`${E0(e)} { ${t} }`,O0=(e,t,n=!1)=>D0(e,`transform: scaleX(${t});${n?` animation-timing-function: linear;`:``}`),k0=e=>Ln`
  0%, 100% { inset-inline-start: 0; opacity: 0; }
  ${e.map(({leave:e,arrive:t})=>[D0(e-1,`inset-inline-start: 0; opacity: 0;`),D0(e,`inset-inline-start: 0; opacity: 1;`),D0(t,`inset-inline-start: calc(100% - 0.5625rem); opacity: 1;`),D0(t+1,`inset-inline-start: calc(100% - 0.5625rem); opacity: 0;`)].join(`
`)).join(`
`)}
`,A0=k0([w0]),j0=k0(T0),M0=Ln`
  ${O0(0,0,!0)}
  ${O0(C0,1)}
  ${O0(w0.leave,0)}
  ${O0(w0.arrive+250,0,!0)}
  ${O0(w0.arrive+800,1)}
  ${O0(S0,1)}
`,N0=Ln`
  ${O0(0,0)}
  ${O0(w0.arrive,1)}
  ${O0(S0,1)}
`,P0=Ln`
  0% { opacity: 0; }
  ${D0(w0.arrive,`opacity: 1;`)}
  100% { opacity: 1; }
`,F0=[.75,.57,.4,.23],I0=[0,.18,.35,.52],L0=(e,t)=>Ln`
  ${O0(0,t[0])}
  ${T0.map((n,r)=>O0(n[e],t[r+1])).join(`
`)}
  ${O0(S0,t.at(-1))}
`,R0=L0(`leave`,F0),z0=L0(`arrive`,I0),B0=K.figure`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  color: ${e=>e.theme.color.text};
  margin: 0;
  padding: 0.75rem;
`,V0=K.figcaption`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  justify-content: space-between;
  margin-bottom: 0.1875rem;

  > span {
    font: 700 0.9375rem/1.15 ${e=>e.theme.font.display};
  }
`,H0=K.button`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  font: inherit;
  font-size: 0.75rem;
  min-height: 2.75rem;
  padding-inline: 0.625rem;
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }

  @media (prefers-reduced-motion: reduce) { display: none; }
`,U0=K.div`
  --flow-color: ${e=>e.$cache?e.theme.color.accent:e.theme.color.good};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    margin-top: 0.625rem;
    padding-top: 0.625rem;
  }
`,W0=K.div`
  align-items: center;
  display: grid;
  gap: 0.4375rem;
  grid-template-columns: minmax(0, 1fr) minmax(1.5rem, 0.45fr) minmax(0, 1fr);
`,G0=K.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: grid;
  gap: 0.375rem;
  min-width: 0;
  padding: 0.4375rem;

  strong {
    font-size: 0.75rem;
    line-height: 1.18;
  }
`,K0=K.span`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.pill};
  display: block;
  height: 0.5rem;
  overflow: hidden;
  position: relative;

  &::before {
    background: var(--flow-color);
    border-radius: inherit;
    content: '';
    inset: 0;
    position: absolute;
    transform: scaleX(var(--level-fill));
    transform-origin: left;
    [dir='rtl'] & { transform-origin: right; }
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before {
      animation: ${e=>e.$cache?e.$source?R0:z0:e.$source?M0:N0}
        ${S0}ms steps(1, end) both;
    }
  }
`,q0=K.span`
  align-items: center;
  color: var(--flow-color);
  display: flex;
  height: 1rem;
  margin-inline: -0.4375rem;
  position: relative;

  &::before { border-top: 1px dashed currentColor; content: ''; flex: 1; }
  &::after {
    background: currentColor;
    border-radius: 0.125rem;
    content: '';
    height: 0.4375rem;
    inset-inline-start: 0;
    opacity: 0;
    position: absolute;
    width: 0.5625rem;
  }

  @media (prefers-reduced-motion: no-preference) {
    &::after {
      animation: ${e=>e.$cache?j0:A0} ${S0}ms linear both;
    }
  }
`,J0=K.span`
  border-bottom: 1px solid currentColor;
  border-inline-end: 1px solid currentColor;
  height: 0.375rem;
  transform: rotate(-45deg);
  width: 0.375rem;

  [dir='rtl'] & { transform: rotate(45deg); }
`,Y0=K.span`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${P0} ${S0}ms steps(1, end) both;
  }
`,X0=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.4;
  && { margin: 0.375rem 0 0; }
`,Z0=({from:e,to:t,rule:n,fromIcon:r,cacheRoute:i=!1})=>(0,J.jsxs)(U0,{$cache:i,"data-funding-route":i?`cache`:`disk`,children:[(0,J.jsxs)(W0,{children:[(0,J.jsxs)(G0,{children:[(0,J.jsxs)(`strong`,{children:[(0,J.jsxs)(`span`,{"aria-hidden":`true`,children:[r,` `]}),e]}),(0,J.jsx)(K0,{"aria-hidden":`true`,"data-funding-source":!0,$source:!0,$cache:i,style:{"--level-fill":i?F0.at(-1):1}})]}),(0,J.jsx)(q0,{"aria-hidden":`true`,"data-funding-track":!0,$cache:i,children:(0,J.jsx)(J0,{})}),(0,J.jsxs)(G0,{children:[(0,J.jsxs)(`strong`,{children:[i?(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`+ `}):(0,J.jsx)(Y0,{"aria-hidden":`true`,children:`✓ `}),t]}),(0,J.jsx)(K0,{"aria-hidden":`true`,"data-funding-destination":!0,$cache:i,style:{"--level-fill":i?I0.at(-1):1}})]})]}),(0,J.jsx)(X0,{children:n})]});function Q0(){let e=(0,W.useId)(),[t,n]=(0,W.useState)(0);return(0,J.jsxs)(B0,{"aria-labelledby":e,children:[(0,J.jsxs)(V0,{children:[(0,J.jsx)(`span`,{id:e,children:`Storage → Factory`}),(0,J.jsxs)(H0,{"aria-label":`Replay Factory funding animation`,onClick:()=>n(e=>e+1),type:`button`,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})]}),(0,J.jsxs)(`div`,{children:[(0,J.jsx)(Z0,{from:`Disk`,fromIcon:`💾`,to:`Matching level`,rule:`Fills, completes the matching untouched level, then refills.`}),(0,J.jsx)(Z0,{cacheRoute:!0,from:`Read Cache`,fromIcon:`▤`,to:`Level 1 units`,rule:`No disk ready? Cache adds units to Level 1 as it can afford them.`})]},t)]})}var $0=K.div`
  display: flex;
  flex-direction: column;
  font-variant-numeric: tabular-nums;
  margin-inline: auto;
  max-width: 29rem;
  min-height: 100%;
  padding: calc(1.5rem + env(safe-area-inset-top))
    calc(1.1875rem + env(safe-area-inset-right))
    calc(1.25rem + env(safe-area-inset-bottom))
    calc(1.1875rem + env(safe-area-inset-left));
  width: 100%;
`,ev=K.span`
  align-items: center;
  align-self: flex-start;
  background: color-mix(in srgb, ${({theme:e})=>e.color.good} 10%, ${({theme:e})=>e.color.surface});
  border: 1px solid color-mix(in srgb, ${({theme:e})=>e.color.good} 30%, ${({theme:e})=>e.color.border});
  border-radius: ${({theme:e})=>e.radius.pill};
  color: ${({theme:e})=>e.color.good};
  display: inline-flex;
  font-size: 0.625rem;
  font-weight: 700;
  gap: 0.4375rem;
  letter-spacing: 0.12em;
  padding: 0.3125rem 0.6875rem;
  text-transform: uppercase;

  &::before {
    background: currentColor;
    border-radius: 50%;
    content: '';
    flex: 0 0 0.375rem;
    height: 0.375rem;
  }
`,tv=K.header`
  margin-block: 1.75rem 1.375rem;
`,nv=K.h2`
  font: 700 clamp(1.875rem, 9.75vw, 2.375rem)/1.04 ${({theme:e})=>e.font.display};
  letter-spacing: -0.036em;
  margin: 0 0 0.75rem;
  outline: none;
`,rv=K.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
`,iv=K.article`
  background: ${({theme:e})=>e.color.surface};
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 0.8125rem 0.75rem;
`,av=K.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: grid;
  font-size: 1.1875rem;
  height: 2.375rem;
  place-items: center;
  width: 2.375rem;
`,ov=K.footer`
  margin-top: auto;
  padding-top: 1.1875rem;

  button { min-height: 2.9375rem; width: 100%; }
  small {
    color: ${({theme:e})=>e.color.textMuted};
    display: block;
    font-size: 0.625rem;
    margin-top: 0.4375rem;
    text-align: center;
  }
`,sv=K(tv)`
  margin-block: 1rem 0.75rem;
`,cv=K(iv)`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8125rem;
  line-height: 1.45;
  margin-block-end: 0.625rem;

  strong { color: ${e=>e.theme.color.text}; }
`,lv=K.aside`
  background: ${({theme:e})=>e.color.surface};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  border-radius: 0 ${({theme:e})=>e.radius.md} ${({theme:e})=>e.radius.md} 0;
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.5;
  margin-top: 1.0625rem;
  padding: 0.6875rem 0.75rem;

  strong { color: ${({theme:e})=>e.color.text}; }
`,uv=(e=>e.toLocaleString(`en-US`))(Zr),dv=({copyId:e,heading:t,onAcknowledge:n,title:r,titleId:i})=>(0,J.jsxs)($0,{children:[(0,J.jsx)(ev,{children:`Byte Factory unlocked`}),(0,J.jsxs)(sv,{children:[(0,J.jsx)(nv,{id:i,ref:t,tabIndex:-1,children:r}),(0,J.jsx)(rv,{id:e,children:`Your first disk brought the Factory back online.`})]}),(0,J.jsxs)(cv,{children:[`🔥 `,(0,J.jsx)(`strong`,{children:`Data Stream → first KB unit:`}),` `,uv,` bits, transferred automatically. Tap Buy to spend the Factory balance instantly.`]}),(0,J.jsx)(Q0,{}),(0,J.jsxs)(lv,{children:[(0,J.jsx)(`strong`,{children:`Factory units earn bits.`}),` Those bits go into the Factory balance, separate from the Data Stream.`]}),(0,J.jsxs)(ov,{children:[(0,J.jsxs)(Y,{onClick:n,type:`button`,variant:`primary`,children:[`Open Byte Factory `,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]}),(0,J.jsx)(`small`,{children:`You’ll see this intro only once.`})]})]}),fv=K(ev)`
  background: color-mix(in srgb, ${({theme:e})=>e.color.accent} 8%, ${({theme:e})=>e.color.surface});
  border-color: color-mix(in srgb, ${({theme:e})=>e.color.accent} 25%, ${({theme:e})=>e.color.border});
  color: ${({theme:e})=>e.color.accent};
`,pv=K(nv)`
  margin-top: 0.75rem;
  overflow-wrap: anywhere;
`,mv=K.div`
  display: grid;
  gap: 0.5625rem;
`,hv=K.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.8rem/1.5 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
`,gv=K(iv)`
  background: ${({theme:e})=>e.color.surfaceSunken};

  p { padding-inline-start: 0.625rem; }
`,_v=({body:e,copyId:t,finishLabel:n,heading:r,icon:i,index:a,onAction:o,openingFinale:s,title:c,titleId:l,total:u})=>{let d=s?`Continue`:a===u-1?n:`Next`;return(0,J.jsxs)($0,{children:[(0,J.jsx)(fv,{children:`The Last Bit`}),(0,J.jsxs)(tv,{children:[(0,J.jsx)(av,{"aria-hidden":`true`,children:i}),(0,J.jsx)(pv,{id:l,ref:r,tabIndex:-1,children:c})]}),(0,J.jsx)(mv,{id:t,children:e.split(`

`).map((e,t)=>e.includes(`
`)?(0,J.jsx)(gv,{children:(0,J.jsx)(hv,{children:e})},t):(0,J.jsx)(iv,{children:(0,J.jsx)(rv,{children:e})},t))}),(0,J.jsxs)(ov,{children:[(0,J.jsxs)(Y,{onClick:o,"aria-label":d,type:`button`,variant:`primary`,children:[d,` `,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]}),(s||u>1)&&(0,J.jsx)(`small`,{children:s?`Final scene`:`Scene ${a+1} of ${u}`})]})]})},vv=Ln`
  0% { inset-inline-start: 0; opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { inset-inline-start: calc(100% - 0.375rem); opacity: 0; }
`,yv=Ln`
  0%, 100% { box-shadow: none; }
  25% { box-shadow: inset 0 0 0 1px var(--guide-signal); }
`,bv=Ln`
  from { transform: scaleX(0); }
  to { transform: scaleX(var(--guide-fill)); }
`,xv=K.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  margin-top: 0.75rem;
  overflow: hidden;
  padding: 0.5rem;
  --guide-signal: ${e=>e.theme.color.accent};
`,Sv=K.div`
  display: flex;
  justify-content: flex-end;
`,Cv=K.button`
  background: none;
  border: 0;
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.75rem;
  min-height: 2.75rem;
  padding-inline: 0.625rem;
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; }
  @media (prefers-reduced-motion: reduce) { display: none; }
`,wv=K.div`
  display: grid;
  gap: 0.5rem;
`,Tv=K.div`
  display: grid;
  gap: ${e=>e.$choices?`0.375rem`:0};
  grid-template-columns: ${e=>e.$choices?`repeat(${e.$count}, minmax(0, 1fr))`:Array.from({length:e.$count*2-1},(e,t)=>t%2?`clamp(0.75rem, 5vw, 2rem)`:`minmax(0, 1fr)`).join(` `)};
`,Ev=K.div`
  align-content: start;
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: grid;
  gap: 0.25rem;
  min-width: 0;
  overflow-wrap: anywhere;
  padding: 0.4375rem 0.375rem;
  text-align: center;

  > span:first-child { font-size: 1.125rem; line-height: 1.2; }
  strong { font-size: 0.75rem; line-height: 1.15; }
  small { color: ${e=>e.theme.color.textMuted}; font-size: 0.6875rem; line-height: 1.25; }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${yv} 0.55s ease-out var(--guide-beat) both;
  }
`,Dv=K.span`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.pill};
  display: block;
  height: 0.375rem;
  margin-top: 0.1875rem;
  overflow: hidden;

  &::before {
    background: var(--guide-signal);
    content: '';
    display: block;
    height: 100%;
    transform: scaleX(var(--guide-fill));
    transform-origin: left;
    [dir='rtl'] & { transform-origin: right; }
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before { animation: ${bv} 0.35s ease-out var(--guide-beat) both; }
  }
`,Ov=K.span`
  align-self: center;
  color: var(--guide-signal);
  position: relative;
  text-align: center;

  &::after {
    background: currentColor;
    border-radius: 0.0625rem;
    content: '';
    height: 0.375rem;
    inset-block-start: 35%;
    opacity: 0;
    position: absolute;
    width: 0.375rem;
  }
  @media (prefers-reduced-motion: no-preference) {
    &::after { animation: ${vv} 0.5s linear var(--guide-beat) both; }
  }
`,kv=630,Av=500;function jv({rows:e}){let[t,n]=(0,W.useState)(0);return(0,J.jsxs)(xv,{"data-mechanic-visual":!0,children:[(0,J.jsx)(Sv,{children:(0,J.jsxs)(Cv,{type:`button`,"aria-label":`Replay mechanic animation`,onClick:()=>n(e=>e+1),children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})}),(0,J.jsx)(wv,{"aria-hidden":`true`,children:e.map(({nodes:e,choices:t},n)=>(0,J.jsx)(Tv,{$choices:t,$count:e.length,children:e.flatMap(({icon:e,title:r,detail:i,fill:a},o)=>{let s=250+n*300+(t?0:o*kv),c=(0,J.jsxs)(Ev,{style:{"--guide-beat":`${s}ms`},children:[(0,J.jsx)(`span`,{children:e}),(0,J.jsx)(`strong`,{children:r}),i&&(0,J.jsx)(`small`,{children:i}),a!=null&&(0,J.jsx)(Dv,{style:{"--guide-fill":a}})]},r);return o&&!t?[(0,J.jsx)(Ov,{style:{"--guide-beat":`${s-Av}ms`},children:`→`},`link-${r}`),c]:[c]})},n))},t)]})}var Mv=`🏷️`,Nv=Object.freeze([`⬡`,`🔋`,`🧩`,`🕸️`,`▦`,`🧵`,`☁️`,`🏢`,`🖥️`,`👑`]),Pv={burst:{icon:`💥`,label:`Turbo`},standard:{icon:`⏱️`,label:`Balanced`},sustain:{icon:`🍃`,label:`Eco`}},Fv=e=>nu(e).replace(/ 0[ms]$/,``),Iv=(e,t=`symbol`)=>e<=1?q[0][t]:`${q[0][t]}–${q[Math.min(e,q.length)-1][t]}`,Lv=K(Y)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
`,Rv=K.div`
  display: flex;
  align-items: stretch;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,zv=`2.8em`,Bv=K(Lv)`
  flex: 0 0 ${zv};
  width: ${zv};
  min-width: 0;
  padding-left: 0;
  padding-right: 0;
`,Vv=K.span`
  font-size: 0.78em; /* same em as CompactButton, so the widths match */
  flex: 0 0 ${zv};
  width: ${zv};
`,Hv=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Uv=K.div`
  flex: 1 1 auto;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr);
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  padding: 0.45em 0.75em;
  border-radius: ${e=>e.theme.radius.sm};
  border: 1px solid ${e=>e.theme.color.warn};
  background: linear-gradient(
    to right,
    color-mix(in srgb, ${e=>e.theme.color.warn} 28%, transparent) ${e=>e.$fill}%,
    ${e=>e.theme.color.surfaceRaised} ${e=>e.$fill}%
  );
  color: ${e=>e.theme.color.text};
  font-size: 0.85em;
  font-variant-numeric: tabular-nums;
  opacity: ${e=>e.$waiting?.7:1};
`,Wv=K.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: left;
  white-space: nowrap;
`,Gv=K.span`
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Kv=K.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: right;
  white-space: nowrap;
`,qv=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Jv=e=>{let t=[];for(let n of e){let e=t[t.length-1];e&&e.tierIndex===n?e.count+=1:t.push({tierIndex:n,count:1})}return t},Yv=({lane:e,state:t,actions:n})=>{let{type:r,queue:i,remainingSeconds:a}=e,o=Pv[r]??{icon:`⚡`,label:r},s=fg(r,i[0]),c=dg(r,i[0]),l=Jv(i),u=l.length-1;return(0,J.jsx)(Hv,{role:`group`,"aria-label":`${o.label} boost controls`,children:l.map((e,i)=>{let l=i>0,d=e.count*s,f=l?d:a+(e.count-1)*s,p=d>0?Math.min(100,f/d*100):0,m=Iv(e.tierIndex);return(0,J.jsxs)(Rv,{children:[i===u?Eg(t,r)?(0,J.jsx)(Bv,{"aria-label":`pop one queued ${o.label} compute boost`,onClick:()=>n.reclaimComputeBoost(r),title:`Pop: refund the last queued boost`,type:`button`,variant:`neutral`,children:(0,J.jsx)(ma,{children:`↩`})}):(0,J.jsx)(Bv,{"aria-label":`forfeit the ${o.label} compute boost with no refund`,disabled:!Og(t,r),onClick:()=>{window.confirm(`Forfeit the ${o.label} boost with no refund?`)&&n.forfeitComputeBoost(r)},title:`Forfeit: end the boost now with no refund — asks for confirmation`,type:`button`,variant:`danger`,children:(0,J.jsx)(ma,{children:`✕`})}):(0,J.jsx)(Vv,{"aria-hidden":`true`}),(0,J.jsxs)(Uv,{"aria-label":l?`queued ${o.label} compute boost ${m}`:`active ${o.label} compute boost`,$fill:p,$waiting:l,title:`${o.label} boost ${l?`queued`:`active`}: ×${c} production on ${Iv(e.tierIndex,`name`)}, ${nu(f)}${l?` once it starts`:` left`}`,children:[(0,J.jsx)(Wv,{children:`${e.count}x`}),(0,J.jsx)(Gv,{children:`${m} ${o.icon} ×${c}`}),(0,J.jsx)(Kv,{children:nu(f)})]}),i===0?(0,J.jsx)(Bv,{"aria-label":`stack the ${o.label} compute boost`,disabled:!wg(t,r),onClick:()=>n.stackComputeBoost(r),title:`Queue another ${Fv(s)} ${o.label} boost — up to 10x`,type:`button`,variant:`prestige`,children:(0,J.jsx)(ma,{children:`+`})}):(0,J.jsx)(Vv,{"aria-hidden":`true`})]},`${e.tierIndex}-${i}`)})})},Xv=({state:e,actions:t,tierIndex:n})=>{let r=mg(e.intro??{}).filter(e=>n==null||e.queue[0]===n);return r.length===0?null:(0,J.jsx)(qv,{role:`group`,"aria-label":`active boost controls`,children:r.map(n=>(0,J.jsx)(Yv,{lane:n,state:e,actions:t},n.type))})},$=(e,t,n,r)=>({icon:e,title:t,detail:n,fill:r}),Zv=(...e)=>({nodes:e}),Qv=(...e)=>({choices:!0,nodes:e}),$v=(...e)=>e,ey=e=>{let{icon:t,label:n}=Pv[e],{multiplier:r,durationSeconds:i}=ni[e];return $(t,n,`×${r} · ${Fv(i)}`)},ty={byteFoundry:[$v(Zv($(`01`,`8 bits`),$(`🔥`,`Compile`),$(`▤`,`Data Stream`,`Fills on its own`,.85))),$v(Zv($(`▤`,`Data Stream`,`Bits drawn as it runs`,.65),$(`⚙`,`Upgrade`,`No up-front cost`,1)),Qv($(`▣`,`Capacity`,`Stores more`),$(`⚡`,`Bitrate`,`Fills faster`)))],storage:[$v(Zv($(`▤`,`Staging`,`Pool data`,.65),$(`⚙`,`Provision Disk`,`Builds over time`,1),$(`💾`,`First disk`,`Fills on its own`,1))),$v(Qv($(`👆`,`Ping pool`,`Faster transfers`,.85),$(`💾`,`Tap empty disk`,`Fill this one first`,1)))],poolSpeed:[$v(Qv($(`🔗`,`Follow Data Stream`),$(`🎚`,`Set pool speed`)),Zv($(`⚡`,`At higher speed`,`Fast start`,.72),$(`🐢`,`Near full`,`Slower finish`,1)))],accelerate:[$v(Zv($(`01`,`Factory Bytes`),$(`⚡`,`Accelerate`),$(`▥`,`All Factory tiers`,`Produce faster`,.9)))],scaleUp:[$v(Zv($(`✓`,`Required levels`,`See the Scale Up card`,1),$(`↻`,`Scale Up`,`Factory restarts`),$(`📈`,`×2 production`,`Next tier, if available`,.85)))],overclock:[$v(Zv($(`✓`,`Final tier levels`,`Complete the target`,1),$(`↻`,`Overclock`,`Factory restarts`),$(`⚡`,`Accelerate`,`Stronger future buys`,.92)))],power:[$v(Zv($(`💧`,`Data Lake`,`Stored data`,.8),$(Nv[0],`Cells`,`First Power unit`),$(`⚡`,`Boost or charge`,`Spend or tier up`))),$v(Zv($(Nv[0],`8 matching units`),$(`🔌`,`Charge up`),$(Nv[1],`Next tier`)),Zv($(`⚙`,`Build Charger`),$(`🤖`,`Auto-charge`,`Firmware → Automation`)))],boosts:[$v(Qv(ey(`burst`),ey(`standard`),ey(`sustain`)),Zv($(`🔋`,`Higher Power tiers`),$(`▥`,`Wider coverage`,`Factory and Foundry`)))],dataLakes:[$v(Zv($(`💾`,`First pool disk`),$(`💧`,`Data Lake`,`Small disks combine`,.75),$(Mv,`Tap price`,`Stored data → Power`,1)))],tapeDrives:[$v(Zv($(`▥`,`350 staged`,`1,000-unit bar`,.35),$(Mv,`Booster costs 345`),$(`▥`,`5 stays staged`)),Zv($(`📼`,`Tape Drives`),$(`✓`,`Still whole`,`Separate from staging`)))],googol:[$v(Zv($(`10¹⁰⁰`,`Googol`,`Reach the target`,1),$(`💿`,`Purge opens`),$(`🏁`,`Milestones`,`See the next goal`)))],prestigeLadder:[$v(Qv($(`📈`,`Scale Up`,`Production + tier`),$(`⚡`,`Overclock`,`Stronger Accelerate`),$(`💿`,`Purge`,`Points for upgrades`)))],purge:[$v(Zv($(`▥`,`Factory`,`Restarts`),$(`💿`,`Purge`,`You choose when`),$(`✦`,`Purge Points`,`Lasting Firmware upgrades`)),Zv($(`🔥`,`Foundry`),$(`✓`,`Keeps producing`,void 0,.8)))],firmware:[$v(Zv($(`✦`,`1 PP`),$(`🔧`,`Firmware → Prestige`),$(`⚡`,`Speed bonus`,`Grows with Purges`,.85)))],scaleUpHeadStart:[$v(Zv($(`✦`,`30 PP`,`First upgrade`),$(`↻`,`Next Factory run`,`Current run unchanged`),$(`⏩`,`1 Scale Up done`,`Production bonus included`)))],purgeDividend:[$v(Zv($(`💿`,`Best Purge rate`,`PP per second`),$(`🔧`,`Purge Dividend`,`16 Purges → free 10%`),$(`✦`,`Earn PP`,`Every shortest-Purge interval`)),Zv($(`◷`,`Shorter interval`),$(`✦`,`Smaller payouts`,`Same PP per second`)))],tierAutobuyers:[$v(Zv($(`💿`,`Purge milestones`),$(`🤖`,`Autobuyers`,`Firmware → Automation`)),Zv($(`🏁`,`Factory challenges`),$(`⚡`,`Autobuyer upgrades`,`Faster buys`,.9)))],buyMax:[$v(Zv($(`🔧`,`Firmware → Prestige`),$(`🛒`,`Purchasing → Buy max`,`All affordable levels`,1)),Zv($(`01`,`Bits mode`),$(`＋`,`One unit per Buy`)))],factoryChallenges:[$v(Zv($(`↻`,`Restart Factory`,`A special rule`),$(`🏁`,`Beat the goal`,void 0,1),$(`⚡`,`Autobuyer speed upgrade`)))],trials:[$v(Qv($(`◷`,`Daily`),$(`◴`,`Weekly`),$(`◉`,`Monthly`)),Zv($(`🏁`,`Play alongside main game`),$(`🏆`,`Win rewards`),$(`🔥`,`Daily streak`,`Speed bonus`)))],compute:[$v(Zv($(`✦`,`100 PP opens Compute`),$(`▤`,`Compute tiers`,`Make Flops`,.8),$(`📈`,`Factory boost`)))],sleep:[$v(Zv($(`💤`,`Away`),$(`◷`,`Catch up on return`,`${hi*100}% for longer absences`,hi),$(`🔧`,`Sleep mode cap`,`Firmware → More time`)))],achievements:[$v(Zv($(`◎`,`Reach a goal`,void 0,.85),$(`⭐`,`Earn stars`),$(`🎁`,`Some give bonuses`,`More groups unlock`)))],reboot:[$v(Zv($(`◈`,`Current era`),$(`⏻`,`Start a new era`,`Only when you confirm`),$(`✦`,`Kernels`,`Upgrades survive Reboots`)))],rewardedAds:[$v(Qv($(`▶`,`Watch if offered`,`100% Sleep progress`,1),$(`☑`,`Ad-free: tap`,`100% Sleep progress`,1),$(`→`,`Leave as-is`,`${hi*100}% Sleep progress`,hi)))],store:[$v(Qv($(`🧪`,`Sandbox`),$(`💤`,`Sleep mode`),$(`♡`,`About → Support TENS`)),Zv($(`☑`,`Already purchased?`),$(`↻`,`Settings → Restore purchases`)))],cloudSave:[$v(Zv($(`☁`,`Cloud backup`,`Sign in & upload`),$(`📱`,`Another device`,`Sign in & restore`),$(`✓`,`Continue your progress`)))]},ny=K.dialog`
  background: ${({theme:e})=>e.color.surfaceRaised};
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: ${({theme:e})=>e.radius.lg};
  color: ${({theme:e})=>e.color.text};
  inset: auto 0 calc(${({theme:e})=>e.space.md} + env(safe-area-inset-bottom));
  margin: 0 auto;
  max-height: min(34rem, calc(100dvh - 2rem - env(safe-area-inset-bottom) - env(safe-area-inset-top)));
  max-width: calc(100% - 2rem - env(safe-area-inset-left) - env(safe-area-inset-right));
  overflow: auto;
  overscroll-behavior: contain;
  padding: ${({theme:e})=>e.space.lg};
  width: 27rem;

  ${({$full:e,$chapter:t,theme:n})=>e&&G`
    background: ${t?n.color.page:`radial-gradient(ellipse at 50% 0%, ${n.color.surfaceRaised}, ${n.color.page} 72%)`};
    border: 0;
    border-radius: 0;
    box-sizing: border-box;
    height: 100dvh;
    inset: 0;
    margin: 0;
    max-height: none;
    max-width: none;
    padding: 0;
    width: 100%;

    &[open] { display: flex; }
  `}

  &::backdrop {
    background: color-mix(in srgb, ${({theme:e})=>e.color.page} 68%, transparent);
  }
`,ry=K.div`
  margin: auto;
  max-width: 36rem;
  padding: calc(clamp(1.5rem, 6vh, 4rem) + env(safe-area-inset-top))
    calc(1.25rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom))
    calc(1.25rem + env(safe-area-inset-left));
  width: 100%;
`,iy=K.div`
  color: ${({theme:e})=>e.color.textMuted};
  font-family: ${({theme:e})=>e.font.mono};
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  margin-bottom: 1rem;
  text-transform: uppercase;
`,ay=K.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.85rem/1.6 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  padding: 0.55rem 0.8rem;
  white-space: pre-line;
`,oy=K.div`
  display: grid;
  gap: 0.75rem;
`,sy=K.span`
  align-items: center;
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: inline-flex;
  font-size: ${({theme:e})=>e.type.scale.lg.size};
  height: 2.5rem;
  justify-content: center;
  width: 2.5rem;
`,cy=K.h2`
  font-family: ${({theme:e})=>e.font.display};
  font-size: ${({$full:e,theme:t})=>e?`clamp(1.65rem, 6vw, 2.7rem)`:t.type.scale.lg.size};
  margin: ${({theme:e})=>e.space.md} 0 ${({theme:e})=>e.space.xs};
  outline: none;
`,ly=K.p`
  color: ${({theme:e})=>e.color.textMuted};
  line-height: 1.5;
  margin: 0;
`,uy=K.p`
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,dy=K.div`
  display: flex;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};
`,fy=K.span`
  background: ${({theme:e,$current:t})=>t?e.color.accent:e.color.border};
  border-radius: ${({theme:e})=>e.radius.pill};
  height: 0.375rem;
  width: ${({$current:e})=>e?`1rem`:`0.375rem`};
`,py=K.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};

  > button:last-child {
    margin-inline-start: auto;
  }
`,my=({guide:e,initialIndex:t=0,onAcknowledge:n,onAdvance:r})=>{let i=(0,W.useRef)(null),a=(0,W.useRef)(null),o=(0,W.useId)(),s=(0,W.useId)(),[c,l]=(0,W.useState)(t),{title:u,body:d,icon:f,openingFinale:p}=e.steps[c],m=!!(e.firstRunOnly||p),h=e.layout===`factoryChain`,g=e.presentation===`full`,_=c===e.steps.length-1,v=ty[e.id]?.[c];(0,W.useLayoutEffect)(()=>{let e=i.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,W.useLayoutEffect)(()=>{i.current.scrollTop=0,a.current.focus()},[c]);let y=e=>{if(e.key===`Escape`&&(e.preventDefault(),e.stopPropagation()),e.key!==`Tab`)return;let t=Array.from(i.current.querySelectorAll(`button:not(:disabled)`)).filter(e=>e.getClientRects().length>0),n=t[0],r=t.at(-1);e.shiftKey&&(document.activeElement===n||document.activeElement===a.current)?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())},b=()=>{let e=c+1;l(e),r?.(e)},x=!h&&!m&&(0,J.jsxs)(J.Fragment,{children:[g&&(0,J.jsx)(iy,{children:`TENS / Field guide`}),(0,J.jsx)(sy,{"aria-hidden":`true`,children:f}),(0,J.jsx)(cy,{$full:g,id:o,ref:a,tabIndex:-1,children:u}),v?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(uy,{id:s,children:d}),(0,J.jsx)(jv,{rows:v},c)]}):g?(0,J.jsx)(oy,{id:s,children:d.split(`

`).map((e,t)=>e.includes(`
`)?(0,J.jsx)(ay,{children:e},t):(0,J.jsx)(ly,{children:e},t))}):(0,J.jsx)(ly,{id:s,children:d}),e.steps.length>1&&(0,J.jsx)(dy,{"aria-label":`Step ${c+1} of ${e.steps.length}`,role:`img`,children:e.steps.map((e,t)=>(0,J.jsx)(fy,{$current:c===t},e.title))}),(0,J.jsx)(py,{children:(0,J.jsx)(Y,{onClick:_?n:b,type:`button`,variant:`primary`,children:_?e.finishLabel??`Got it`:`Next`})})]});return(0,J.jsx)(ny,{$chapter:h||m,$full:g,"aria-describedby":s,"aria-labelledby":o,"aria-modal":`true`,"data-guide-sheet":!0,"data-guide-presentation":g?`full`:`sheet`,onCancel:e=>e.preventDefault(),onKeyDown:y,ref:i,role:`dialog`,children:h?(0,J.jsx)(dv,{copyId:s,heading:a,onAcknowledge:n,title:u,titleId:o}):m?(0,J.jsx)(_v,{body:d,copyId:s,heading:a,icon:f,index:c,openingFinale:p,title:u,titleId:o,finishLabel:e.finishLabel,onAction:_?n:b,total:e.steps.length}):g?(0,J.jsx)(ry,{children:x}):x})},hy={"overview section":null,"byte foundry section":null,"sleep mode section":null,"milestones section":{kind:`googolReached`},"storage section":{kind:`storageUnlocked`},"scale up section":{kind:`scaleUpRevealed`},"accelerate section":{kind:`accelerateUnlocked`},"overclock section":{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},"power section":{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]},"prestige section":{kind:`googolReached`},"prestige ladder section":{kind:`googolReached`},"factory challenges section":{kind:`challengesPageUnlocked`},"tier autobuyers section":{kind:`lifetimePurges`,min:1},"compute flops section":{kind:`computeFlopsPageUnlocked`},"reboot section":{kind:`rebootReached`},"achievements section":{kind:`storageUnlocked`}},gy=`0.47.0`,_y={kind:`always`},vy={kind:`byteCreated`},yy={kind:`lifetimePurges`,min:1};hy[`power section`];var by=(e,t,n)=>({title:e,body:t,icon:n}),xy={id:`lastBit`,introducedIn:`0.51.0`,updatedIn:`0.51.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:_y,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Take the shift`,steps:[by(`No response`,`The machine had been silent for so long that the night shift stopped logging it as a fault. Then, at 03:17, a light came on behind the glass.

ARCHIVE UNREADABLE
SURVIVORS: 1 BIT

The incident report called this “better than zero.” It was the only part of the report anyone agreed on.`,`📟`),by(`The smallest possible reply`,`A bit couldn’t tell you who built the machine, what it had been counting, or why someone had left in such a hurry. But the bit was a 1.

Someone, somewhere, had answered yes. The machine had lost the question.`,`01`),by(`A very small Foundry`,`Under the console sat a workbench labelled BYTE FOUNDRY. Its manual had been stripped for parts. Somebody had pencilled a note on the cover:

If the big machine won’t start, build a smaller machine that will.

Beside it was a single button. The label had worn down to four letters: PING.`,`🔥`),by(`A note from the night shift`,`Beyond the workbench were ten dark inspection windows. You could just make out a production line behind the first. The others were too far away to see.

A note was stuck to the glass: If a machine further down the line starts up before you’ve built it, don’t panic. It did that to me too.

There was no signature. On the back, someone had written your shift number.`,`▤`),by(`Awaiting operator`,`The console flickered again.

ESTIMATED REPAIR TIME: OUT OF RANGE
OPERATOR PRESENT. THAT HELPS.

For the first time all night, the machine was waiting for something it couldn’t do by itself.`,`⏻`)]},Sy=2,Cy={...xy,steps:[by(`An answer`,`The night shift had stopped logging the silence. Now the console had answered, and nobody was here to hear it but you.

Then the screen went dark again. The workbench beside it stayed lit.`,`📟`),by(`The workbench`,`Someone had left a note on the workbench: If the big machine won’t start, build a smaller one that will.

There was no signature. On the back, someone had written your shift number.`,`🔥`)]},wy={...by(`Company at last`,`You took your hand off the button. The counter kept moving.

You turned over the note and wrote beneath your shift number: “It’s still running.”

For the first time all night, you weren’t the only one on shift.`,`◈`),openingFinale:!0},Ty=e=>e===Sy?Cy:xy,Ey=(e,t)=>Number.isInteger(e)&&e>=0&&e<Ty(t).steps.length,Dy=e=>!e?.seen?.lastBit&&(!Ey(e?.openingScene,e?.openingVersion)||e.openingScene===0&&e.openingVersion===Sy),Oy=(e,t)=>{if(t?.id===`lastBit`&&Ey(e.guides?.openingScene,e.guides?.openingVersion))return Ty(e.guides.openingVersion);if(t?.id===`byteFoundry`&&Ly(e,`lastBit`)){let e=by(`Upgrade the Data Stream`,`Upgrade Capacity stores more bits. Upgrade Bitrate makes them arrive faster. Either upgrade draws bits from the Data Stream until its bar fills; there’s no up-front payment.`,`⚡`);return{...t,steps:[wy,e]}}return t},ky=`openingPrelude`,Ay=[Cy,{id:ky,introducedIn:`0.57.0`,updatedIn:`0.57.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:_y,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Start`,steps:[by(`One bit left`,`The Factory has gone quiet, but the Foundry console still responds.

Send a Ping. See what still answers.`,`📟`)]},{id:`byteFoundry`,milestone:`First Compile`,previewOnly:!0,presentation:`full`,introducedIn:`0.9.0`,updatedIn:`0.47.0`,page:`foundry`,manualSection:`byte foundry section`,priority:100,trigger:vy,steps:[by(`Byte Foundry`,`Compile turns your first 8 Bits into a generator. It fills the Data Stream on its own.`,`🔥`),by(`Upgrade the Data Stream`,`Tap Upgrade Capacity to store more, or Upgrade Bitrate to fill faster. You don’t pay up front: the upgrade draws bits from the Data Stream until the bar fills. After Compile, the generator fills the stream automatically.`,`⚡`)]},{id:`storage`,introducedIn:`0.11.0`,updatedIn:`0.45.0`,page:`foundry`,manualSection:`storage section`,priority:90,steps:[by(`Storage & Disks`,`Your Data Stream can now feed a Storage Pool. Tap Provision Disk to build your first 1 KB disk.`,`💾`),by(`Move data sooner`,`Ping a pool to boost its transfers. Tap an empty disk to prioritize filling it with available data.`,`⚡`)]},{id:`poolSpeed`,introducedIn:`0.49.0`,updatedIn:`0.49.0`,page:`foundry`,manualSection:`storage section`,priority:65,trigger:{kind:`foundrySpeedUnlocked`,min:2},steps:[by(`Pool speed`,`Open a pool to set its own speed or let it follow the Data Stream. Higher speeds fill the first part faster and the last part slower.`,`⚡`)]},{id:`factory`,milestone:`Byte Factory unlocked`,presentation:`full`,layout:`factoryChain`,introducedIn:`0.1.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overview section`,priority:100,trigger:{kind:`factoryUnlocked`},steps:[by(`Foundry feeds the Factory`,`Your first disk brought the Factory back online. The Foundry supplies data; the Factory puts it to work.`,`🏭`)]},{id:`accelerate`,introducedIn:`0.6.0`,updatedIn:`0.57.0`,whatsNew:{"0.57.0":`Accelerate opens at 1,000 B. Its first level costs 1,000 B until Megahertz myth lowers the starting price to 10 B.`},page:`game`,manualSection:`accelerate section`,priority:85,trigger:{kind:`anyOf`,conditions:[{kind:`accelerateUnlocked`},yy]},steps:[by(`Accelerate`,`Spend Bytes on Accelerate to make every Factory tier deliver more often.`,`⚡`)]},{id:`scaleUp`,introducedIn:`0.5.1`,updatedIn:`0.41.0`,page:`game`,manualSection:`scale up section`,priority:80,steps:[by(`Scale Up`,`Complete the levels shown on the card to Scale Up. It restarts Factory production, multiplies it by 2, and opens the next tier when one remains.`,`📈`)]},{id:`overclock`,introducedIn:`0.10.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overclock section`,priority:75,steps:[by(`Overclock`,`Complete levels of the final tier to Overclock. It restarts the Factory and strengthens future Accelerate purchases.`,`🌐`)]},{id:`power`,milestone:`Power unlocked`,presentation:`full`,introducedIn:`0.10.0`,updatedIn:`0.51.0`,whatsNew:{"0.51.0":`Reformat only resets Power tiers that have unlocked Auto-charge.`},page:`boosters`,manualSection:`power section`,priority:100,steps:[by(`Power`,`The console shows a new reading. Storage wasn’t only keeping a record; it was charging the machine. Data Lakes turn stored data into Power units, starting with Cells. Spend them on Boosts or charge them into the next tier.`,`⚡`),by(`Charge up`,`Charge ups use 8 units of the same tier. Build its Charger to unlock Auto-charge, then manage it in Firmware → Automation.`,`🔌`)]},{id:`boosts`,introducedIn:`0.11.0`,updatedIn:`0.59.0`,whatsNew:{"0.59.0":`Auto Boost now runs when you log in: with no Boost running, it starts a 10-hour Eco Boost from your highest automated Power tier.`},page:`boosters`,manualSection:`power section`,priority:80,trigger:{kind:`anyOf`,conditions:[{kind:`computeEntityBuilt`,fromIndex:0},{kind:`achievementEarned`,id:`powerUser`}]},steps:[by(`Boosts`,`Choose Turbo for a short, strong Boost, Eco for a longer one, or Balanced in between. Higher Power tiers can boost more of the Factory and Foundry.`,`🌟`)]},{id:`dataLakes`,introducedIn:`0.15.1`,updatedIn:`0.36.0`,page:`foundry`,manualSection:`storage section`,priority:70,trigger:{kind:`factoryUnlocked`},steps:[by(`Data Lakes`,`After building the pool’s first disk, use the lake’s price button to turn stored data into Power units. Smaller lake disks consolidate into larger ones.`,`💧`)]},{id:`tapeDrives`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`foundry`,manualSection:`storage section`,priority:71,trigger:{kind:`tapeDrivesUnlocked`},steps:[by(`Tape Drives`,`After your first Flush, the smaller disks share a 1,000-unit staging bar. A Booster can spend from that bar before it’s full; a cost of 345 leaves 5 if you have 350. Tape Drives consolidate automatically and spend whole. Larger sizes unlock after 10 and 100 Flushes of the same pool.`,`📼`)]},{id:`googol`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`milestones section`,priority:90,steps:[by(`Go Googol`,`Reaching Googol opens the path to a Purge and permanent upgrades. Check Milestones for the next major goal.`,`🏁`)]},{id:`prestigeLadder`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`prestige ladder section`,priority:80,steps:[by(`Prestige ladder`,`Scale Up, Overclock, and Purge restart different parts of a run. Each trades progress for a lasting boost or new unlock.`,`📈`)]},{id:`purge`,milestone:`Go Googol`,presentation:`full`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`game`,manualSection:`prestige section`,priority:95,steps:[by(`Purge`,`The console offers to clear the production floor. It doesn’t offer to make the decision for you. A Purge restarts the Factory in exchange for Purge Points, which buy lasting upgrades in Firmware. The Foundry keeps producing. Reading this doesn’t start a Purge.`,`💿`)]},{id:`firmware`,introducedIn:`0.2.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`prestige section`,priority:100,trigger:yy,steps:[by(`Firmware & Purge Points`,`Spend Purge Points on lasting upgrades in Firmware → Prestige. The Speed bonus costs 1 PP and grows with your Purge count.`,`🔧`)]},{id:`scaleUpHeadStart`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`perks`,manualSection:`prestige section`,priority:96,trigger:yy,eligible:e=>!e.challenges?.active&&((e.purge?.points??0)>=30||(e.scaleUpHeadStartLevel??0)>0),steps:[by(`Scale Up Head Start`,`Start your next normal Factory run with Scale Ups already done and their production bonuses active. The first costs 30 PP; each further level costs ten times as much. Challenges and Sprints start as usual.`,`⏩`)]},{id:`purgeDividend`,introducedIn:`0.59.0`,updatedIn:`0.61.2`,whatsNew:{"0.61.2":`Your 16th Purge now unlocks level 1 for free. Level 2 costs 100 PP, and later levels cost 100 times more each.`},page:`perks`,manualSection:`prestige section`,priority:95,trigger:yy,eligible:ys,steps:[by(`Purge Dividend`,`Your 16th Purge unlocks 10% of your best Purge PP per second for free. Upgrade it in Firmware → Prestige. It pays a portion every time your shortest Purge duration elapses. A shorter interval means smaller, more frequent payouts, not a higher rate.`,`✦`)]},{id:`tierAutobuyers`,introducedIn:`0.3.0`,updatedIn:`0.45.0`,page:`perks`,manualSection:`tier autobuyers section`,priority:85,steps:[by(`Tier Autobuyers`,`Purge milestones unlock tier autobuyers. Pause or resume them in Firmware → Automation and clear Factory challenges to unlock speed upgrades.`,`🤖`)]},{id:`buyMax`,introducedIn:`0.25.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`overview section`,priority:80,trigger:{kind:`buyMaxUnlocked`},steps:[by(`Buy max`,`Turn on Buy max in Firmware → Prestige → Purchasing to buy all affordable levels at once. In Bits mode, Buy still buys one unit.`,`🛒`)]},{id:`factoryChallenges`,introducedIn:`0.35.0`,updatedIn:`0.62.0`,whatsNew:{"0.62.0":`Factory Challenges now pause your current Purge. Exit or finish to pick up where you left off.`},page:`challenges`,manualSection:`factory challenges section`,priority:85,steps:[by(`Factory challenges`,`Factory Challenges run under special rules while your current Purge waits. Beat the goal to unlock speed upgrades for that automation, or exit any time to resume your Purge.`,`🏁`)]},{id:`trials`,introducedIn:`0.35.0`,updatedIn:`0.50.0`,whatsNew:{"0.49.0":`Trial wins now pay rewards and build a streak that speeds up your Factory.`,"0.50.0":`Trials are now Sprints, in the new Arena. Auto-pause is now set per Sprint, in its details.`},page:`arena`,manualSection:`milestones section`,priority:90,trigger:{kind:`dailyChallengesUnlocked`},steps:[by(`Sprints`,`The Daily, Weekly, and Monthly Sprints run alongside your main game. Win them for rewards, and keep a Daily streak for a speed bonus.`,`🏆`)]},{id:`compute`,introducedIn:`0.14.0`,updatedIn:`0.41.0`,page:`compute`,manualSection:`compute flops section`,priority:90,steps:[by(`Compute (Flops)`,`Compute opens at 100 PP. Spend PP on Compute tiers to generate Flops and boost Factory production.`,`🖥️`)]},{id:`sleep`,introducedIn:`0.9.1`,updatedIn:`0.37.0`,page:`perks`,manualSection:`sleep mode section`,priority:65,trigger:yy,steps:[by(`Sleep mode`,`While you’re away, the game catches up at ${hi*100}% speed for longer absences. Upgrade the Sleep mode cap in Firmware to catch up for longer.`,`💤`)]},{id:`achievements`,introducedIn:`0.36.0`,updatedIn:`0.59.0`,whatsNew:{"0.59.0":`Kilo-what? now raises every tier’s per-level multiplier from ×1 to ×1.1, and all ten Level power achievements take it to ×1.6.`,"0.49.0":`Each achievement shows ◎ what it takes until you earn it, then 🎁 what it gave. Tap ⓘ for the fine print in the Manual. Ping achievements now reward you: longer-lasting, stronger Pings. A few joke achievements moved to the secret Dark web.`},page:`achievements`,manualSection:`achievements section`,priority:90,availability:`achievements`,steps:[by(`Achievements`,`Earn stars for reaching goals and pick up bonuses from some achievements. New groups appear as you progress.`,`⭐`)]},{id:`reboot`,milestone:`First Reboot`,milestoneTrigger:{kind:`eraCount`,min:1},presentation:`full`,introducedIn:`0.14.0`,updatedIn:`0.43.0`,page:`hyperscale`,manualSection:`reboot section`,priority:90,steps:[by(`Reboot & Kernels`,`The machine is ready to start a new era. This time, it knows what to carry forward. A Reboot awards Kernels for upgrades that last across Reboots. You decide when to begin; the guide does not start a Reboot.`,`⏻`)]},{id:`rewardedAds`,introducedIn:`0.29.0`,updatedIn:`0.56.0`,whatsNew:{"0.56.0":`Ad-free players can claim full-speed Sleep mode with one tap and no video. If you don’t tap, you keep 50%.`},page:`settings`,manualSection:`sleep mode section`,priority:40,trigger:vy,legacyDeviceScoped:!0,availability:`rewardedAds`,steps:[by(`Rewarded video`,`When offered on the Sleep mode notice, a video (or one tap, if you’re ad-free) raises that return’s offline progress to full speed. Leave it and you keep 50%.`,`▶`)]},{id:`store`,introducedIn:`0.29.0`,updatedIn:`0.46.0`,page:`settings`,manualSection:`overview section`,priority:45,trigger:_y,legacyDeviceScoped:!0,availability:`store`,steps:[by(`Store`,`Find optional purchases where you use them, such as Sandbox, Sleep mode, and About. Use Restore purchases in Settings to recover supported purchases from your store account.`,`🛒`)]},{id:`cloudSave`,introducedIn:`0.29.0`,updatedIn:`0.29.0`,page:`settings`,manualSection:`overview section`,priority:50,trigger:_y,legacyDeviceScoped:!0,availability:`cloudSave`,steps:[by(`Cloud backup`,`Sign in under Settings → Cloud backup to back up your progress. Sign in on another device to restore it.`,`☁`)]}].map(e=>({...e,trigger:e.trigger??hy[e.manualSection]??_y})),jy=Object.assign(Object.create(null),Object.fromEntries(Ay.map(e=>[e.id,e]))),My=()=>({seen:{},catalog:2}),Ny=(e,t)=>{if(e===t)return 0;if(e===`next`)return 1;if(t===`next`)return-1;let n=String(e??``).split(`.`).map(e=>Number.parseInt(e,10)||0),r=String(t??``).split(`.`).map(e=>Number.parseInt(e,10)||0);for(let e=0;e<Math.max(n.length,r.length,3);e+=1){let t=(n[e]??0)-(r[e]??0);if(t!==0)return t<0?-1:1}return 0},Py=e=>{let t=JSON.stringify([e.steps,Object.values(e.whatsNew??{})]),n=0;for(let e=0;e<t.length;e+=1)n=Math.imul(n,31)+t.charCodeAt(e)|0;return`next:${n.toString(36)}`},Fy=e=>e.updatedIn===`next`?Py(e):e.updatedIn,Iy=e=>typeof e==`string`&&/^(?:\d+\.\d+\.\d+|next:-?[a-z0-9]+)$/.test(e),Ly=(e,t)=>Object.hasOwn(jy,t)&&Iy(e.guides?.seen?.[t]),Ry=(e,t)=>e.availability===`achievements`?cr.enabled:!e.availability||!!t[e.availability],zy=(e,t={})=>Ay.filter(n=>(!n.firstRunOnly||Ey(e.guides?.openingScene,e.guides?.openingVersion)&&!e.intro?.byteCreated&&!e.intro?.mainGameUnlocked)&&Ry(n,t)&&jc(e,n.trigger)&&(!n.eligible||n.eligible(e))),By=(e,{capabilities:t}={})=>zy(e,t).filter(t=>!t.previewOnly&&!Ly(e,t.id)).sort((e,t)=>t.priority-e.priority),Vy=e=>t=>{let n=jy[e];if(!n||Ly(t,e))return t;let r={...t.guides??My()};return e===`lastBit`&&(delete r.openingScene,delete r.openingVersion),{...t,guides:{...r,seen:{...r.seen,[e]:Fy(n)}}}},Hy=e=>{let t=Object.fromEntries(Object.entries(e?.done??{}).filter(([,e])=>e===!0)),n=typeof e?.active==`string`?e.active:void 0;return n||Object.keys(t).length?{...n?{active:n}:{},done:t}:void 0},Uy=(e,t,n={})=>{let{seen:r,catalog:i}=t??{},a=Object.fromEntries(Object.entries(r??{}).filter(([e,t])=>Object.hasOwn(jy,e)&&Iy(t)));if(!i)for(let t of zy(e))t.legacyDeviceScoped||a[t.id]||Ny(t.introducedIn,gy)>0||(a[t.id]=gy);if(i!==2)for(let e of Ay){let t=n[e.id];e.legacyDeviceScoped&&!a[e.id]&&Iy(t)&&(a[e.id]=t)}let{openingScene:o,openingVersion:s}=t??{},c=Ey(o,s)&&!a.lastBit?{openingScene:o,...s===Sy?{openingVersion:s}:{}}:{},l=t?.scaleUpRevealed===!0?{scaleUpRevealed:!0}:{},u=Hy(t?.missions),d=Object.fromEntries(Object.entries(t?.missionUses??{}).filter(([e,t])=>pc(e)&&Number.isSafeInteger(t)&&t>0).map(([e,t])=>[e,Math.min(t,10)]));return Yo({...e,guides:{...My(),seen:a,...c,...l,...t?.accelerateRevealed===!0?{accelerateRevealed:!0}:{},...u?{missions:u}:{},...Object.keys(d).length?{missionUses:d}:{}}})},Wy=`modulepreload`,Gy=function(e){return`/tens/`+e},Ky={},qy={},Jy=function(e){return e.pathname.endsWith(`.css`)},Yy=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Xy=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Gy(t,n);let r=s(t),i=Jy(r);return Yy(Ky,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?qy[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Wy,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete qy[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(qy[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Zy=()=>Xy(()=>import(`./sentryAdapter-4ts6eITm.js`),[]),Qy={dark:{page:`#0c0d11`,surface:`#16181f`,surfaceRaised:`#1e212a`,surfaceSunken:`#262a34`,border:`#2a2e39`,borderStrong:`#3a3f4d`,text:`#eef1f7`,textMuted:`#98a1b2`,textFaint:`#6b7280`,accent:`#7c9bff`,good:`#57d98a`,warn:`#f0c260`,info:`#56b6f0`,violet:`#b39bff`,danger:`#f87171`,disabled:`#7d8595`},light:{page:`#e8ecf2`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dfe4ec`,border:`#d4dae4`,borderStrong:`#bec7d4`,text:`#171a21`,textMuted:`#5c6675`,textFaint:`#808a99`,accent:`#3b5bdb`,good:`#0a6b30`,warn:`#875600`,info:`#1f7ac0`,violet:`#7048c4`,danger:`#d64545`,disabled:`#9aa0ab`}},$y={dark:{sm:`0 1px 2px rgba(0, 0, 0, 0.45)`,md:`0 6px 18px rgba(0, 0, 0, 0.55)`},light:{sm:`0 1px 3px rgba(20, 30, 60, 0.08)`,md:`0 8px 24px rgba(20, 30, 60, 0.12)`}},e2={dark:[`#60a5fa`,`#f472b6`,`#a78bfa`,`#fb923c`,`#22d3ee`,`#38bdf8`,`#f87171`,`#818cf8`],light:[`#2563eb`,`#db2777`,`#7c3aed`,`#ea580c`,`#0891b2`,`#0284c7`,`#dc2626`,`#4f46e5`]},t2={xs:`0.25rem`,sm:`0.4rem`,md:`0.6rem`,lg:`0.85rem`,xl:`1.25rem`,"2xl":`2rem`},n2={sm:`6px`,md:`10px`,lg:`12px`,pill:`999px`},r2={minHeight:500,medium:600,expanded:900,wide:1360},i2={duration:{fast:`0.05s`,base:`0.15s`,slow:`0.4s`},easing:{standard:`ease`,out:`ease-out`,inOut:`ease-in-out`}},a2={display:`"Space Grotesk", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,body:`"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,mono:`ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`},o2={scale:{xs:{size:`0.72rem`,lineHeight:`1rem`},sm:{size:`0.82rem`,lineHeight:`1.15rem`},md:{size:`0.95rem`,lineHeight:`1.35rem`},lg:{size:`1.1rem`,lineHeight:`1.5rem`},xl:{size:`1.75rem`,lineHeight:`2.1rem`},hero:{size:`2.4rem`,lineHeight:`2.7rem`}},numeric:`tabular-nums`},s2={dark:{bevelHigh:`rgba(255, 255, 255, 0.09)`,bevelLow:`rgba(0, 0, 0, 0.45)`,depth:`rgba(0, 0, 0, 0.55)`},light:{bevelHigh:`rgba(255, 255, 255, 0.85)`,bevelLow:`rgba(20, 20, 50, 0.10)`,depth:`rgba(20, 20, 60, 0.22)`}},c2={tens:{label:`Tens`,description:`Game chrome in the original colours`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#1c2340`,`#0c0d11`]},light:{frame:`#7088e2`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e8ecf2`]}}},tenspop:{label:`Tens Pop`,description:`Tens colours with round, glossy candy panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#6f88ff`,glow:`#8fb0ff`,heading:`#ffffff`,backdrop:[`#25306a`,`#0c0d11`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#6f8bff`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e4eaff`],corner:`16px`,pattern:`dots`,gloss:!0}}},tensneon:{label:`Tens Neon`,description:`Tens colours with a neon edge and bright glow`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#7c9bff`,glow:`#a9bdff`,heading:`#ffffff`,backdrop:[`#1a2260`,`#05060a`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #2ee6ff, #7c9bff, #b39bff)`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e6eaff`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #1f7ac0, #3451c7, #7048c4)`}}},tensretro:{label:`Tens Retro`,description:`Tens colours on square, scanlined panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#141a33`,`#0c0d11`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#f4f6fb`,`#e8ecf2`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`}}},highcontrast:{label:`High Contrast`,description:`Black and white with bold outlines, for easy reading`,palette:{dark:{page:`#000000`,surface:`#000000`,surfaceRaised:`#0a0a0a`,surfaceSunken:`#121212`,border:`#ffffff`,borderStrong:`#ffffff`,text:`#ffffff`,textMuted:`#a6a6a6`,textFaint:`#8f8f8f`,accent:`#ffe14d`,good:`#4dff88`,warn:`#ffc233`,info:`#66ccff`,violet:`#d4b8ff`,danger:`#ff8080`,disabled:`#8c8c8c`},light:{page:`#ffffff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ececec`,border:`#000000`,borderStrong:`#000000`,text:`#000000`,textMuted:`#4a4a4a`,textFaint:`#5c5c5c`,accent:`#0033b3`,good:`#005a1f`,warn:`#6b3d00`,info:`#00467f`,violet:`#4b1fa6`,danger:`#990000`,disabled:`#6e6e6e`}},game:{dark:{frame:`#ffffff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#000000`,`#000000`],corner:`6px`,frameWidth:`2px`,pattern:`none`},light:{frame:`#000000`,glow:`#0033b3`,heading:`#000000`,backdrop:[`#ffffff`,`#ffffff`],corner:`6px`,frameWidth:`2px`,pattern:`none`}}},classic:{label:`Classic`,description:`The original clean look`,palette:{dark:{},light:{}},game:null},arcade:{label:`Arcade`,description:`Neon cabinet glow`,palette:{dark:{page:`#0a0820`,surface:`#141036`,surfaceRaised:`#1b1645`,surfaceSunken:`#241d55`,border:`#382d78`,borderStrong:`#5a4bb0`,accent:`#2ee6ff`,textMuted:`#a7a2cf`,textFaint:`#7d77a8`},light:{page:`#ebe8ff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6e2fb`,border:`#cfc7f5`,borderStrong:`#a99ce8`,accent:`#5124d6`,textMuted:`#57527a`}},game:{dark:{frame:`#7b5cff`,glow:`#2ee6ff`,heading:`#ffffff`,backdrop:[`#2a1a6b`,`#0a0820`]},light:{frame:`#8c72ff`,glow:`#5124d6`,heading:`#2c1580`,backdrop:[`#ffffff`,`#ebe8ff`]}}},forge:{label:`Forge`,description:`Brass, embers and iron`,palette:{dark:{page:`#130c07`,surface:`#1f150d`,surfaceRaised:`#291c11`,surfaceSunken:`#332315`,border:`#4d341f`,borderStrong:`#77532f`,accent:`#ff9b42`,textMuted:`#b3a08c`,textFaint:`#86735f`},light:{page:`#f1e6d6`,surface:`#fffaf2`,surfaceRaised:`#fffaf2`,surfaceSunken:`#f3e8d8`,border:`#dcc6a6`,borderStrong:`#c2a37c`,accent:`#a8470a`,textMuted:`#655645`}},game:{dark:{frame:`#c98d42`,glow:`#ffb35c`,heading:`#ffe2b8`,backdrop:[`#3a220f`,`#130c07`]},light:{frame:`#b8843a`,glow:`#a8470a`,heading:`#5b2c08`,backdrop:[`#fffaf2`,`#f1e6d6`]}}},circuit:{label:`Circuit`,description:`Phosphor-green terminal`,palette:{dark:{page:`#05110b`,surface:`#0c1d15`,surfaceRaised:`#11271c`,surfaceSunken:`#163024`,border:`#214b37`,borderStrong:`#2e6e50`,accent:`#45e6c8`,textMuted:`#95b3a5`,textFaint:`#6c8c7d`},light:{page:`#e2f0e7`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e1efe6`,border:`#bcdcc7`,borderStrong:`#8fc1a0`,accent:`#0a6e5a`,textMuted:`#4d6358`}},game:{dark:{frame:`#2fa36b`,glow:`#45e6c8`,heading:`#d8ffe9`,backdrop:[`#0f3322`,`#05110b`]},light:{frame:`#3a9a68`,glow:`#0a6e5a`,heading:`#0c3d2a`,backdrop:[`#ffffff`,`#e2f0e7`]}}},beige:{label:`Beige`,description:`A 90s desktop PC`,palette:{dark:{page:`#1d1b17`,surface:`#2a2722`,surfaceRaised:`#333029`,surfaceSunken:`#3b3730`,border:`#4f4a40`,borderStrong:`#6d6658`,accent:`#8fb0ff`,textMuted:`#bdb6a6`,textFaint:`#8f8877`},light:{page:`#d6d1c4`,surface:`#f0ece2`,surfaceRaised:`#f5f2ea`,surfaceSunken:`#e2ddd0`,border:`#b4ad9c`,borderStrong:`#8f8877`,accent:`#1f3a8a`,textMuted:`#4f4a40`,good:`#08632c`}},game:{dark:{frame:`#a39b88`,glow:`#5fc4bc`,heading:`#f1ead8`,backdrop:[`#1f4a47`,`#1d1b17`],corner:`3px`},light:{frame:`#8f8877`,glow:`#1f3a8a`,heading:`#1c2b5e`,backdrop:[`#7fb9b3`,`#d6d1c4`],corner:`3px`}}},bios:{label:`BIOS`,description:`A blue setup screen`,palette:{dark:{page:`#000a4f`,surface:`#00106b`,surfaceRaised:`#001478`,surfaceSunken:`#001a85`,border:`#2a3aa8`,borderStrong:`#5566cc`,accent:`#ffe14d`,textMuted:`#b8c4ff`,textFaint:`#8090dd`},light:{page:`#d9def5`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e3e7f8`,border:`#aab3e0`,borderStrong:`#7d88c9`,accent:`#0018a8`,textMuted:`#3d4580`}},game:{dark:{frame:`#c0c8ff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#001a99`,`#000a4f`],corner:`0`,pattern:`none`},light:{frame:`#3344b8`,glow:`#0018a8`,heading:`#000f73`,backdrop:[`#ffffff`,`#d9def5`],corner:`0`,pattern:`none`}}},amber:{label:`Amber`,description:`A monochrome amber monitor`,palette:{dark:{page:`#0d0800`,surface:`#1a1100`,surfaceRaised:`#221700`,surfaceSunken:`#2a1c02`,border:`#4a3208`,borderStrong:`#6e4b0e`,accent:`#ffb000`,textMuted:`#d1a35a`,textFaint:`#9a7638`},light:{page:`#f5ead2`,surface:`#fffaf0`,surfaceRaised:`#fffaf0`,surfaceSunken:`#f2e6cc`,border:`#e0c896`,borderStrong:`#c9a560`,accent:`#8a5200`,textMuted:`#6b5330`}},game:{dark:{frame:`#b87a00`,glow:`#ffb000`,heading:`#ffcc66`,backdrop:[`#2e1d00`,`#0d0800`],pattern:`scanlines`},light:{frame:`#c18a2a`,glow:`#8a5200`,heading:`#5c3600`,backdrop:[`#fffaf0`,`#f5ead2`],pattern:`scanlines`}}},blueprint:{label:`Blueprint`,description:`A chip schematic`,palette:{dark:{page:`#0b2a4a`,surface:`#0d3057`,surfaceRaised:`#10365f`,surfaceSunken:`#133c68`,border:`#3d6a9a`,borderStrong:`#6d97c4`,accent:`#7cc2ff`,textMuted:`#b9d0e8`,textFaint:`#86a6c8`},light:{page:`#e4eef8`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dde9f5`,border:`#a9c4e0`,borderStrong:`#6f97c2`,accent:`#0b4f94`,textMuted:`#3b5675`}},game:{dark:{frame:`#d8ecff`,glow:`#9fd3ff`,heading:`#ffffff`,backdrop:[`#14457a`,`#0b2a4a`],corner:`4px`,pattern:`dots`},light:{frame:`#2f6db0`,glow:`#0b4f94`,heading:`#0b2a4a`,backdrop:[`#ffffff`,`#e4eef8`],corner:`4px`,pattern:`dots`}}},silicon:{label:`Silicon`,description:`A polished wafer`,palette:{dark:{page:`#101215`,surface:`#1a1d22`,surfaceRaised:`#22262c`,surfaceSunken:`#2a2f36`,border:`#3a4049`,borderStrong:`#59616d`,accent:`#9ad8ff`,textMuted:`#aab3c0`,textFaint:`#7a8391`},light:{page:`#e6e9ee`,surface:`#fbfcfd`,surfaceRaised:`#fbfcfd`,surfaceSunken:`#e2e6ec`,border:`#c4cad3`,borderStrong:`#9aa3b0`,accent:`#3a4fb8`,textMuted:`#4d5562`}},game:{dark:{frame:`#9aa4b2`,glow:`#d29bff`,heading:`#eef2f7`,backdrop:[`#2a2140`,`#101215`],edge:`linear-gradient(90deg, #ff7eb3, #ffd36e, #7dffb0, #6ec8ff, #c98bff)`},light:{frame:`#8d97a6`,glow:`#7a3fd6`,heading:`#262c36`,backdrop:[`#ffffff`,`#e6e9ee`],edge:`linear-gradient(90deg, #e0457f, #d99a00, #1fae63, #1f8fd6, #8a4fe0)`}}},rpg:{label:`RPG Menu`,description:`Classic adventure menu windows`,palette:{dark:{page:`#05082a`,surface:`#0e1a5c`,surfaceRaised:`#12206b`,surfaceSunken:`#16277a`,border:`#3a4fa8`,borderStrong:`#8091d6`,accent:`#f5d77a`,textMuted:`#c3ccf2`,textFaint:`#8f9ad0`},light:{page:`#dfe4fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6eafb`,border:`#a7b2e6`,borderStrong:`#6c7bcc`,accent:`#1a2a8c`,textMuted:`#3f4a85`}},game:{dark:{frame:`#f2f4ff`,glow:`#ffffff`,heading:`#ffffff`,backdrop:[`#1b2a8a`,`#05082a`],corner:`6px`,pattern:`none`,frameWidth:`2px`},light:{frame:`#2b3ba3`,glow:`#1a2a8c`,heading:`#0e1a5c`,backdrop:[`#ffffff`,`#dfe4fb`],corner:`6px`,pattern:`none`,frameWidth:`2px`}}},scifi:{label:`Sci-fi HUD`,description:`A starship cockpit display`,palette:{dark:{page:`#03090f`,surface:`#07141f`,surfaceRaised:`#0a1a28`,surfaceSunken:`#0d2131`,border:`#164a63`,borderStrong:`#2a7899`,accent:`#3ff0ff`,textMuted:`#8fb8c8`,textFaint:`#5f8a9a`},light:{page:`#e3f2f6`,surface:`#fafeff`,surfaceRaised:`#fafeff`,surfaceSunken:`#ddeef3`,border:`#a3d0dc`,borderStrong:`#5fa8bd`,accent:`#006b80`,textMuted:`#3c5a64`}},game:{dark:{frame:`#2bd4e6`,glow:`#3ff0ff`,heading:`#e6fdff`,backdrop:[`#06324a`,`#03090f`],corner:`2px`},light:{frame:`#1497ad`,glow:`#006b80`,heading:`#03323d`,backdrop:[`#ffffff`,`#e3f2f6`],corner:`2px`}}},fantasy:{label:`Fantasy`,description:`Parchment, wood and gold`,palette:{dark:{page:`#1a120a`,surface:`#2a1e12`,surfaceRaised:`#322416`,surfaceSunken:`#3a2a19`,border:`#5c4326`,borderStrong:`#8a6a3a`,accent:`#e8c36a`,textMuted:`#cbb796`,textFaint:`#957f5e`},light:{page:`#e9dcbc`,surface:`#f7eed6`,surfaceRaised:`#faf3e0`,surfaceSunken:`#efe2c2`,border:`#cdb486`,borderStrong:`#a88a55`,accent:`#7a4a10`,textMuted:`#5c4a2e`,good:`#08632c`}},game:{dark:{frame:`#c9a24a`,glow:`#f0cf73`,heading:`#f6e3b4`,backdrop:[`#3d2a14`,`#1a120a`],pattern:`none`,frameWidth:`2px`},light:{frame:`#9a7a3a`,glow:`#7a4a10`,heading:`#4a2c08`,backdrop:[`#fbf4e2`,`#e9dcbc`],pattern:`none`,frameWidth:`2px`}}},voxel:{label:`Voxel`,description:`Blocks of grass and dirt`,palette:{dark:{page:`#141a10`,surface:`#222b1a`,surfaceRaised:`#283320`,surfaceSunken:`#2f3b25`,border:`#4a5a38`,borderStrong:`#6f8552`,accent:`#8fdc5a`,textMuted:`#b5c2a2`,textFaint:`#7f8f6c`},light:{page:`#d9e4c8`,surface:`#f6f9ef`,surfaceRaised:`#f6f9ef`,surfaceSunken:`#e3ebd4`,border:`#b4c69a`,borderStrong:`#86a064`,accent:`#2f6b12`,textMuted:`#4a5a38`}},game:{dark:{frame:`#8a7450`,glow:`#8fdc5a`,heading:`#eef5e2`,backdrop:[`#2a3a1c`,`#141a10`],corner:`0`,frameWidth:`3px`},light:{frame:`#8a7048`,glow:`#2f6b12`,heading:`#24400c`,backdrop:[`#f6f9ef`,`#d9e4c8`],corner:`0`,frameWidth:`3px`}}},candy:{label:`Candy`,description:`Bright, glossy and sweet`,palette:{dark:{page:`#1d0f22`,surface:`#2b1533`,surfaceRaised:`#331a3d`,surfaceSunken:`#3b1f47`,border:`#5e3570`,borderStrong:`#8d55a6`,accent:`#ff8fd0`,textMuted:`#d6b5e0`,textFaint:`#a07cab`},light:{page:`#ffe6f3`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ffeaf5`,border:`#f5bcdc`,borderStrong:`#e88bc0`,accent:`#b0186e`,textMuted:`#6e3a5c`}},game:{dark:{frame:`#ff7ac4`,glow:`#ffb3e1`,heading:`#fff0fa`,backdrop:[`#4a1a52`,`#1d0f22`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f06aae`,glow:`#b0186e`,heading:`#7a0c4a`,backdrop:[`#ffffff`,`#ffe6f3`],corner:`16px`,pattern:`dots`,gloss:!0}}},sherbet:{label:`Sherbet`,description:`Peach, orange and raspberry stripes`,palette:{dark:{page:`#22120d`,surface:`#311a13`,surfaceRaised:`#3a2018`,surfaceSunken:`#43251c`,border:`#69402f`,borderStrong:`#9a6048`,accent:`#ff9cb5`,textMuted:`#e0bfae`,textFaint:`#a8836f`},light:{page:`#ffe9dc`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fff0e6`,border:`#f7c9ad`,borderStrong:`#eb9f78`,accent:`#b3264f`,textMuted:`#6e4232`}},game:{dark:{frame:`#ff9a6b`,glow:`#ffc09e`,heading:`#fff1e8`,backdrop:[`#5a2a1a`,`#22120d`],corner:`16px`,pattern:`stripes`,gloss:!0},light:{frame:`#f08a5d`,glow:`#b3264f`,heading:`#7a1834`,backdrop:[`#ffffff`,`#ffe9dc`],corner:`16px`,pattern:`stripes`,gloss:!0}}},mintchip:{label:`Mint Chip`,description:`Mint green, flecked with chips`,palette:{dark:{page:`#0f1a15`,surface:`#16261f`,surfaceRaised:`#1b2e25`,surfaceSunken:`#20362c`,border:`#2f5242`,borderStrong:`#4a7a63`,accent:`#5fc596`,textMuted:`#bcd6c8`,textFaint:`#86a597`},light:{page:`#e3f7ee`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#eafaf3`,border:`#b5e5d0`,borderStrong:`#7fc9aa`,accent:`#5a3418`,textMuted:`#4f4034`}},game:{dark:{frame:`#7fdcb2`,glow:`#a8f0cf`,heading:`#eafff5`,backdrop:[`#1d4a38`,`#0f1a15`],corner:`16px`,pattern:`chips`,gloss:!0},light:{frame:`#6cc79e`,glow:`#5a3418`,heading:`#3b200c`,backdrop:[`#ffffff`,`#e3f7ee`],corner:`16px`,pattern:`chips`,gloss:!0}}},jelly:{label:`Jelly`,description:`Shiny teal and lime gummies`,palette:{dark:{page:`#06191a`,surface:`#0c2426`,surfaceRaised:`#102c2e`,surfaceSunken:`#143437`,border:`#1f5458`,borderStrong:`#2f8a8a`,accent:`#94d140`,textMuted:`#a9d4cf`,textFaint:`#77a39e`},light:{page:`#e2faf6`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e8fbf7`,border:`#a9e8dc`,borderStrong:`#5fcdb9`,accent:`#00706a`,textMuted:`#2f5752`}},game:{dark:{frame:`#3fe0c8`,glow:`#c4ff6b`,heading:`#effff9`,backdrop:[`#0d4a46`,`#06191a`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0},light:{frame:`#2cc4ad`,glow:`#00706a`,heading:`#00403c`,backdrop:[`#ffffff`,`#e2faf6`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0}}},lagoon:{label:`Lagoon`,description:`Aqua and coral with bubbles`,palette:{dark:{page:`#071722`,surface:`#0d2230`,surfaceRaised:`#112a3a`,surfaceSunken:`#153244`,border:`#225066`,borderStrong:`#36809e`,accent:`#ff9a85`,textMuted:`#a9cfdd`,textFaint:`#76a0b0`},light:{page:`#e0f6fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e9f8fc`,border:`#a8dfec`,borderStrong:`#62bfd6`,accent:`#b33a26`,textMuted:`#2f5361`}},game:{dark:{frame:`#4fd2ee`,glow:`#ffb4a3`,heading:`#ecfbff`,backdrop:[`#0d4660`,`#071722`],corner:`16px`,pattern:`bubbles`,gloss:!0},light:{frame:`#35b9d8`,glow:`#b33a26`,heading:`#0b3f52`,backdrop:[`#ffffff`,`#e0f6fb`],corner:`16px`,pattern:`bubbles`,gloss:!0}}},lemonade:{label:`Lemonade`,description:`Lemon yellow and sky blue`,palette:{dark:{page:`#181606`,surface:`#24210c`,surfaceRaised:`#2b2810`,surfaceSunken:`#332f13`,border:`#58501f`,borderStrong:`#8a7d30`,accent:`#8fd0ff`,textMuted:`#ddd3a6`,textFaint:`#a69d70`},light:{page:`#fff8cf`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fffbe3`,border:`#f2e08a`,borderStrong:`#e0c547`,accent:`#1d5fa8`,textMuted:`#5a5130`}},game:{dark:{frame:`#ffe04d`,glow:`#9fd8ff`,heading:`#fffbe6`,backdrop:[`#4a4210`,`#181606`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f5c900`,glow:`#1d5fa8`,heading:`#0f3d73`,backdrop:[`#ffffff`,`#fff8cf`],corner:`16px`,pattern:`dots`,gloss:!0}}}},l2=Object.keys(c2),u2=[{id:`tens`,label:`Tens`,styles:[`tens`,`classic`,`highcontrast`,`tenspop`,`tensneon`,`tensretro`]},{id:`computers`,label:`Computers`,styles:[`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`]},{id:`worlds`,label:`Game worlds`,styles:[`arcade`,`forge`,`rpg`,`scifi`,`fantasy`,`voxel`]},{id:`playful`,label:`Bright & playful`,styles:[`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`]}],d2=`tens`,f2={dark:{danger:`#ff8f8f`},light:{danger:`#b42323`,info:`#165f99`}},p2=[`dark`,`light`],m2=`dark`,h2=(e,t=d2)=>{let n=p2.includes(e)?e:m2,r=c2[t]?t:d2,i=c2[r],a=i.game?{...s2[n],...i.game[n]}:null;return{mode:n,style:r,color:{...Qy[n],...i.game?f2[n]:{},...i.palette[n]},shadow:$y[n],tierAccents:e2[n],game:a,space:t2,radius:n2,motion:i2,breakpoints:r2,font:a2,type:o2}},g2={dark:h2(`dark`),light:h2(`light`)},_2=Object.fromEntries(l2.flatMap(e=>p2.map(t=>[`${e}:${t}`,h2(t,e)]))),v2=Object.freeze({ios:`game-center`,android:`play-games`}),y2=null,b2=y2!==null,x2=Object.freeze([`tens`,`classic`,`highcontrast`]),S2=Object.freeze(l2.filter(e=>!x2.includes(e))),C2=e=>`theme:${e}`;({...Object.fromEntries(S2.map(e=>[C2(e),{id:`tens_theme_${e}`,type:`non_consumable`}]))});var w2=`https://tens.mohanpednekar.com/`,T2=`${w2}ios/`,E2=`${w2}android/`,D2=`${w2}privacy`,O2=`${w2}terms`,k2={hackathonWeek:{ios:void 0,android:void 0},hackathonLevel:{ios:void 0,android:void 0}},A2={duel:void 0,group:void 0},j2=!!(y2===`ios`&&A2.duel&&A2.group&&null),M2=Promise.resolve(),N2=()=>{let e=!1,t=[];return{connect:async({kind:e,partyCode:t,onRoster:n,onPacket:r,onFailure:i})=>{throw await M2,Error(`Min It is unavailable`)},send:e=>void 0,seal:()=>void 0,leave:()=>{if(e)return M2;e=!0;let n=t.splice(0);return M2=M2.catch(()=>{}).then(async()=>{await Promise.allSettled(n.map(e=>e.remove())),await void 0})}}},P2=()=>{let e={localPlayerId:`bot-match-local`,localName:`You`,players:[],expectedPlayerCount:0};return{connect:async()=>e,seal:async()=>e,send:async()=>{},leave:async()=>{}}},F2=`0.67.0`,I2=`tens@${F2}`,L2=({native:e=!1,devBuild:t=!1,dev:n=!1}={})=>t?`dev-build`:n?`development`:e?`native`:`production`,R2=`tens_error_reporting_player_id`,z2=/^[0-9a-f]{32}$/,B2=e=>{let t=new Uint8Array(16);return e.getRandomValues(t),Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)},V2=()=>{try{return globalThis.localStorage}catch{return null}},H2=e=>{try{return e?.getItem(`tens_error_reporting_player_id`)??null}catch{return null}},U2=({storage:e=V2(),cryptoApi:t=globalThis.crypto}={})=>{let n=H2(e);if(typeof n==`string`&&z2.test(n))return n;let r;try{r=B2(t)}catch{return null}try{e?.setItem(R2,r)}catch{}return r},W2=10,G2=({load:e=Zy,dsn:t=`https://b9b259a339c567daf3f47888934d5b6c@o4512532522336256.ingest.us.sentry.io/4512532900675584`,environment:n,getPlayerId:r=U2}={})=>{let i=typeof t==`string`?t.trim():``,a=!!(e&&i),o=null,s=[],c=new Map,l=(e,t,n)=>{if(a)try{o?o.captureReactError(e,t,{handled:n}):s&&s.length<W2&&s.push([e,t,n])}catch{}},u=()=>a?e().then(e=>{let t=null;try{t=r()}catch{}e.init({dsn:i,release:I2,environment:n??L2(),...t?{playerId:t}:{}}),o=e,c.forEach((e,t)=>o.setTag?.(t,e));let a=s;return s=null,a.forEach(([e,t,n])=>l(e,t,n)),!0}).catch(()=>(s=null,!1)):Promise.resolve(!1),d=e=>(t,n)=>{l(t,n,e),console.error(t)};return{enabled:a,init:u,rootOptions:a?{onUncaughtError:d(!1),onCaughtError:d(!0),onRecoverableError:d(!0)}:{},setTag:(e,t)=>{if(a){c.set(e,t);try{o?.setTag?.(e,t)}catch{}}}}},K2=null,q2=()=>K2??=G2(),J2=Object.freeze({removeAds:!1,sandbox:!1,fullStack:!1,adFree:!1,themeBundle:!1,themes:Object.freeze([])}),Y2=()=>({adsAvailable:!1,iapAvailable:!1,removeAdsAvailable:!1,init:async()=>{},showRewarded:async()=>({shown:!1,rewarded:!1,reason:`ads_disabled`}),adPrivacyOptionsRequired:async()=>!1,adsBlockedByConsent:async()=>!1,showAdPrivacyOptions:async()=>({ok:!1,reason:`ads_disabled`}),purchase:async()=>({ok:!1,reason:`iap_disabled`}),restore:async()=>({ok:!1,reason:`iap_disabled`}),getSupportOffers:async()=>[],subscribeEntitlements:()=>()=>{},getRemoveAdsOffer:async()=>`unavailable`,getPrices:async()=>({}),getEntitlements:async()=>J2}),X2=[`supportTip`,`sponsorTip`],Z2=({loadAds:e=null,loadIap:t=null,demoAds:n=!1}={})=>{if(!e&&!t)return Y2();let r=null,i=null,a=null,o=!1,s=J2,c=new Set,l=()=>r??=(async()=>{let[n,r]=await Promise.all([e?e().catch(()=>null):null,t?t().catch(()=>null):null]);if(r)try{await r.init(),a=r,u(await a.getEntitlements()),a.listen?.(u)}catch{a=null}if(n)try{await n.init(),i=n}catch{i=null}})(),u=e=>{s=e,c.forEach(e=>e(s))},d=e=>(e?.entitlements&&u(e.entitlements),e);return{adsAvailable:!!e,iapAvailable:!!t,removeAdsAvailable:!!e&&!n,init:l,showRewarded:async e=>(await l(),s.adFree||s.removeAds?{shown:!1,rewarded:!0,reason:`ad_free`}:i?i.showRewarded(e):{shown:!1,rewarded:!1,reason:`ads_unavailable`}),adPrivacyOptionsRequired:async()=>(await l(),i?.privacyOptionsRequired?.()===!0),adsBlockedByConsent:async()=>(await l(),i?.consentBlocksAds?.()===!0),showAdPrivacyOptions:async()=>(await l(),i?.showPrivacyOptions?.()??{ok:!1,reason:`ads_unavailable`}),purchase:async t=>{if(t===`removeAds`&&(!e||n))return{ok:!1,reason:`ads_unavailable`};if(await l(),!a)return{ok:!1,reason:`iap_unavailable`};if(t===`removeAds`&&s.removeAds)return{ok:!0,entitlements:s};if(X2.includes(t)&&!s.fullStack)return{ok:!1,reason:`full_stack_required`};if(o)return{ok:!1,cancelled:!0,reason:`checkout_in_progress`};o=!0;try{return d(await a.purchase(t))}finally{o=!1}},restore:async()=>(await l(),a?d(await a.restore()):{ok:!1,reason:`iap_unavailable`}),subscribeEntitlements:e=>(c.add(e),()=>{c.delete(e)}),getSupportOffers:async()=>{if(await l(),!a||!s.fullStack)return[];let e=await Promise.all(X2.map(async e=>({key:e,price:await a.getProductPrice(e)})));return s.fullStack?e.filter(e=>e.price):[]},getRemoveAdsOffer:async()=>(await l(),s.removeAds||s.themeBundle||s.adFree?`owned`:!a||i?.isDemo!==!1?`unavailable`:await a.hasProduct(`removeAds`)?`available`:`unavailable`),getPrices:async e=>(await l(),a?.getPrices?a.getPrices(e):{}),getEntitlements:async()=>(await l(),s)}},Q2=null,$2=()=>Q2??=Z2({demoAds:!1,loadAds:null,loadIap:null}),e4=e=>`tens_icloud_sync_v1_${e}`,t4=e=>{try{let t=localStorage.getItem(e4(e));if(!t)return null;let n=JSON.parse(t);return typeof n?.accountToken!=`string`||!n.accountToken||typeof n?.version!=`string`||!n.version||!/^[0-9a-f]{64}$/.test(n?.localHash)?null:{raw:t,base:n}}catch{return null}},n4=e=>{try{let t=e4(e);return localStorage.getItem(t)===null||(localStorage.removeItem(t),localStorage.getItem(t)===null)}catch{return!1}},r4=e=>`tens_icloud_device_backup_v2_${e}`;function i4(e){try{let t=localStorage.getItem(r4(e));if(t!==null){let e=JSON.parse(t);return typeof e?.accountToken==`string`&&e.accountToken&&typeof e.enabled==`boolean`&&(e.version===null||typeof e.version==`string`)?e:null}}catch{return null}let t=t4(e)?.base;return t&&!t.paused?{enabled:!0,accountToken:t.accountToken,version:null}:null}function a4(e,t){try{let n=JSON.stringify(t);return localStorage.setItem(r4(e),n),localStorage.getItem(r4(e))===n}catch{return!1}}function o4(e){let t=i4(e);return t&&!a4(e,{...t,enabled:!1,version:null})?!1:n4(e)}var s4=`tens_guides_device_seen`,c4=()=>{try{let e=JSON.parse(localStorage.getItem(s4)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},l4=1e80,u4=30,d4=20,f4=2**53-1,p4=[{id:`10m`,cadence:`daily`,cadenceLabel:`Daily`,label:`10 minutes`,seconds:600,stepSeconds:1,botCeilingSeconds:540,style:`Hands-on: every second counts`,warmupSeconds:[14400,21600],startExponent:[3,9],modifierCount:[1,2],automations:`mix`,checkInSeconds:null},{id:`1h`,cadence:`weekly`,cadenceLabel:`Weekly`,label:`1 hour`,seconds:3600,stepSeconds:5,botCeilingSeconds:3e3,style:`Steady: check in now and then`,warmupSeconds:[7200,14400],startExponent:[3,9],modifierCount:[1,2],automations:`buying`,checkInSeconds:null},{id:`10h`,cadence:`monthly`,cadenceLabel:`Monthly`,label:`10 hours`,seconds:36e3,stepSeconds:120,botCeilingSeconds:28800,style:`Passive: a few well-timed decisions`,warmupSeconds:[0,3600],startExponent:[3,8],modifierCount:[1,2],automations:`all`,startPaused:[`scaleUp`,`restage`,`overclock`],checkInSeconds:12600}],m4=[1,2,5],h4=Object.fromEntries(p4.map(e=>[e.id,e])),g4=[{lever:`production`,values:[.25,.5,2,4],describe:e=>`Production ×${e}`},{lever:`clockSpeedPower`,values:[.5,.75,1.5,2],describe:e=>`Accelerate ^${e}`},{lever:`scaleUpPower`,values:[.5,.75,1.5,2],describe:e=>`Scale Up ^${e}`},{lever:`costMultiplier`,values:[.1,.5,5,25],describe:e=>`Costs ×${e}`}],_4=[...q.map(e=>({key:`buy:${e.id}`,group:`buy`,label:e.symbol,unlock:t=>({...t,autobuyers:{...t.autobuyers,[e.id]:1}}),set:t=>Lg(e.id,t),isOn:t=>t.autobuyersEnabled?.[e.id]??!0})),...q.map(e=>({key:`tickspeed:${e.id}`,group:`tickspeed`,label:e.symbol,unlock:t=>({...t,tierTickspeedAutobuyer:{...t.tierTickspeedAutobuyer,[e.id]:!0}}),set:t=>m_(e.id,t),isOn:t=>t.tierTickspeedAutobuyerEnabled?.[e.id]??!0})),{key:`speedUp`,group:`global`,label:`Accelerate`,unlock:e=>({...e,autoGlobalTickspeed:!0}),set:Z_,isOn:e=>e.autoGlobalTickspeedEnabled??!0},{key:`scaleUp`,group:`global`,label:`Scale Up`,unlock:e=>({...e,autoScaleUp:!0}),set:X_,isOn:e=>e.autoScaleUpEnabled??!0},{key:`restage`,group:`global`,label:`Restage`,unlock:e=>({...e,autoXpTickspeed:!0}),set:Y_,isOn:e=>e.autoXpTickspeedEnabled??!0},{key:`overclock`,group:`global`,label:`Overclock`,unlock:e=>({...e,autoOverclock:!0}),set:p_,isOn:e=>e.autoOverclockEnabled??!0}],v4=Object.fromEntries(_4.map(e=>[e.key,e])),y4=(e,t)=>!!v4[t]?.isOn(e),b4=e=>new Date(e).toISOString().slice(0,10),x4=(e,t)=>{let n=h4[e]?.cadence??`daily`;if(n===`monthly`)return new Date(t).toISOString().slice(0,7);if(n===`weekly`){let e=new Date(t),n=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()));n.setUTCDate(n.getUTCDate()+4-(n.getUTCDay()||7));let r=Math.ceil(((n-Date.UTC(n.getUTCFullYear(),0,1))/864e5+1)/7);return`${n.getUTCFullYear()}-W${String(r).padStart(2,`0`)}`}return b4(t)},S4=(e,t)=>{let n=h4[e]?.cadence??`daily`,r=new Date(t),i=r.getUTCFullYear(),a=r.getUTCMonth(),o=r.getUTCDate();return n===`monthly`?Date.UTC(i,a+1,1)-t:n===`weekly`?Date.UTC(i,a,o+(8-(r.getUTCDay()||7)))-t:Date.UTC(i,a,o+1)-t},C4=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},w4=e=>{let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},T4=(e,[t,n])=>t+Math.floor(e()*(n-t+1)),E4=(e,t)=>{let n=_4.map(e=>e.key);if(t===`all`)return n;if(t===`buying`)return n.filter(e=>e.startsWith(`buy:`)||e===`speedUp`);let r=e()<.5,i=n.filter(t=>t===`buy:${q[0].id}`?!0:t.startsWith(`buy:`)?e()<.65:t.startsWith(`tickspeed:`)?r:e()<.5);return i.length===n.length?i.filter(e=>e!==`scaleUp`):i},D4=(e,t)=>e.runLevers===t?e:{...e,runLevers:t},O4=e=>e.startBytes*8,k4=e=>`${e.scaleUpCount??0}|${e.overclockLastClaimCompletedLevels??``}|${e.lastTierXpConsumed??0}`,A4=(e,t,n)=>{let r=D4(t,n.levers);return k4(e)===k4(r)?r:{...r,resources:{...r.resources,[Gn]:O4(n)}}},j4={buyTier:{make:e=>ou(e,f4)},tierTickspeed:{make:e=>Hg(e)},clockSpeed:{make:()=>g_},scaleUp:{make:()=>U_},overclock:{make:()=>W_},restage:{make:e=>$_(e)},automation:{make:e=>Object.hasOwn(v4,e?.key??``)?v4[e.key].set(!!e.enabled):e=>e}},M4=q[q.length-1],N4=Object.entries({balance:{weight:2,amount:!0,describe:e=>`Reach a balance of ${Z(e)} B`},own:{weight:1,amount:!0,wholeUnits:!0,perTier:!0,describe:(e,t)=>`Own ${Z(e)} ${t.name}`},levels:{weight:1,perTier:!0,describe:(e,t)=>`Complete ${e} level${e===1?``:`s`} of ${t.name}`},clock:{weight:2,describe:e=>`Reach Accelerate level ${e}`},overclock:{weight:3,describe:e=>`Overclock at ${e} ${M4.symbol} levels`}}).flatMap(([e,t])=>t.perTier?q.map(n=>({key:`${e}:${n.id}`,kind:e,tier:n,...t})):[{key:e,kind:e,...t}]),P4=Object.fromEntries(N4.map(e=>[e.key,e])),F4=Object.fromEntries(N4.map(e=>[e.key,0])),I4={balance:0,clock:0,owned:{},purchaseLevels:{}},L4=(e,t=e)=>({...e,runPeaks:lo(e.runPeaks??I4,t)}),R4=(e,t,n)=>{let r=t.runPeaks,i={...n,balance:Math.max(n.balance,r.balance/8),clock:Math.max(n.clock,r.clock)};for(let e of q)i[`own:${e.id}`]=Math.max(n[`own:${e.id}`],r.owned[e.id]??0),i[`levels:${e.id}`]=Math.max(n[`levels:${e.id}`],(r.purchaseLevels[e.id]??1)-1);let a=cl(t)??0;return a!==(cl(e)??0)&&(i.overclock=Math.max(n.overclock,a)),i},z4=(e,t,n,r)=>{let i=e.game,a=A4(i,L4(Zl(n,f4,{zeroOwnedAutobuyerPriority:!0})(i)),t);return r&&k4(i)!==k4(a)&&r(a),{game:a,metrics:R4(i,a,e.metrics)}},B4=(e,t,n,r,i)=>{let a=e.game,o=j4[n].make(r)(a);if(o===a)return e;let s=A4(a,L4({...o,runPeaks:a.runPeaks},o),t);return i&&k4(a)!==k4(s)&&i(s),{game:s,metrics:R4(a,s,e.metrics)}},V4=[[`clockSpeed`],...q.map(e=>e.id).reverse().map(e=>[`buyTier`,e]),[`scaleUp`],[`overclock`]],H4=(e,t,n)=>{let r=e;for(let e=0;e<d4;e++){let e=r;for(let[r,i]of V4)e=B4(e,t,r,i,n);if(e===r)break;r=e}return r},U4=e=>({...e,runPeaks:lo(I4,e)}),W4=e=>({game:e,metrics:R4(e,e,F4)}),G4=(e,t,n,r,i)=>{let a=H4(W4(e),t,i),o=[a.metrics];for(let e=0;e<r;e++)a=H4(z4(a,t,n,i),t,i),o.push(a.metrics);return o},K4=(e,t=0)=>e.map(e=>[t,e,!0]),q4=[K4([`scaleUp`,`restage`,`overclock`]),K4([`scaleUp`,`restage`]),[...K4([`scaleUp`,`restage`]),...K4([`overclock`],1)],[...K4([`scaleUp`,`restage`]),...K4([`overclock`],2)],[...K4([`scaleUp`,`restage`,`overclock`]),[1,`overclock`,!1]],[...K4([`scaleUp`,`restage`,`overclock`]),[2,`scaleUp`,!1],[2,`overclock`,!1]],K4([`overclock`,`restage`])],J4=(e,t)=>{let n=new Map;for(let[r,i,a]of e){let e=r*t;n.set(e,[...n.get(e)??[],[`automation`,{key:i,enabled:a}]])}return[...n].map(([e,t])=>({step:e,actions:t})).sort((e,t)=>e.step-t.step)},Y4=(e,t,n,r,i)=>{let a=W4(e),o=[];for(let e=0;e<=r;e++){e>0&&(a=z4(a,t,n));let r=i.find(t=>t.step===e);if(r)for(let[e,n]of r.actions)a=B4(a,t,e,n);o.push(a.metrics)}return o},X4=(e,t)=>{if(!(e>0))return 0;let n=10**(Math.floor(Math.log10(e))-t+1),r=Math.floor(e/n)*n;for(;r>e;)r-=n;return r},Z4=e=>({scaleUps:Math.max(0,...Object.values(e.scaleUpTierCounts??{})),overclock:cl(e)??0}),Q4=(e,t,n,r)=>{let i=Math.max(t,r);if(!e.amount)return n>i?n:null;for(let e=1;e<=4;e++){let t=X4(n,e);if(t>i)return t}return null},$4=(e,t)=>{let n=[...t],r=[];for(;n.length>0;){let t=e()*n.reduce((e,t)=>e+t.weight,0),i=n.findIndex(e=>(t-=e.weight)<0);i<0&&(i=n.length-1),r.push(...n.splice(i,1))}return r},e3=(e,t,n,r=``)=>{let i=h4[t],a=n===`fallback`,o=C4(`${r?`${r}|`:``}${e}|${t}|v12|${n}`),s=w4(o),c=a?1e6:m4[Math.floor(s()*m4.length)]*10**T4(s,i.startExponent),l=[];if(!a){let e=[...g4],t=T4(s,i.modifierCount);for(let n=0;n<t;n++){let[t]=e.splice(Math.floor(s()*e.length),1);l.push({lever:t.lever,value:t.values[Math.floor(s()*t.values.length)]})}}let u=Object.fromEntries(l.map(e=>[e.lever,e.value])),d=a?[]:E4(s,i.automations),f=!!i.checkInSeconds&&!a,p=a?0:T4(s,i.warmupSeconds.map(e=>e/u4))*u4,m=i.seconds/i.stepSeconds,h=m/2,g=i.botCeilingSeconds/i.stepSeconds,_=a?g:h+1+Math.floor(s()*(g-h)),v={dateId:e,formatId:t,seed:o,generatorVersion:12,limitSeconds:i.seconds,stepSeconds:i.stepSeconds,startBytes:c,levers:u,conditions:l.map(e=>g4.find(t=>t.lever===e.lever).describe(e.value)),automations:d},y=Oo();y.resources={...y.resources,[Gn]:O4(v)};for(let e of d)y=v4[e].unlock(y);y=U4(D4(y,u));let b=y;G4(y,v,u4,p/u4,e=>{b=e});for(let e of a?[]:i.startPaused??[])b=A4(b,v4[e].set(!1)(b),v);b=U4(b);let x=[W4(b).metrics];for(let e=W4(b),t=0;t<m;t++)e=z4(e,v,i.stepSeconds),x.push(e.metrics);if(x[m].balance>1e80)return null;let S=x[m],C=a?N4:$4(s,N4),w=(e,t)=>{let n=Q4(e,t[h][e.key],t[_][e.key],S[e.key]);if(n===null)return null;let r=t.findIndex(t=>t[e.key]>=n)*i.stepSeconds;return r>=i.seconds/2&&r<=i.botCeilingSeconds?{objective:e,target:n,botSeconds:r}:null},T=null;if(f){let e=q4.map(e=>J4(e,i.checkInSeconds/i.stepSeconds)).map(e=>({plan:e,series:Y4(b,v,i.stepSeconds,_,e)})).filter(e=>e.series[_].balance<=l4);for(let t of C){let n=e.reduce((e,n)=>!e||n.series[_][t.key]>e.series[_][t.key]?n:e,null),r=n&&w(t,n.series);if(r){T={...r,plan:n.plan};break}}}else{let e=G4(b,v,i.stepSeconds,_);if(e[_].balance>1e80)return null;for(let t of C)if(T=w(t,e)){T={...T,plan:null};break}}if(!T)return null;let{objective:E,target:D,botSeconds:O,plan:k}=T;return{def:{...v,objective:{key:E.key,kind:E.kind,target:D,label:E.describe(D,E.tier)},headStart:Z4(b)},startGame:b,validation:{attempt:n,warmupSeconds:p,botSeconds:O,plan:k}}},t3=new Map,n3=(e,t,n=``)=>{let r=`${n}|${e}|${t}`,i=t3.get(r);if(!i){for(let r=0;r<8&&!i;r++)i=e3(e,t,r,n);i??=e3(e,t,`fallback`),t3.size>64&&t3.clear(),t3.set(r,i)}return i},r3=(e,t)=>n3(e,t).def,i3=(e,t)=>{let{def:n,startGame:r}=n3(e,t);return Object.fromEntries(n.automations.map(e=>[e,y4(r,e)]))},a3={balance:[`Byte Me`,`An eye on the balance. A finger off the Buy button.`],own:[`Tier Pressure`,`One tier takes the spotlight. How many can you put to work?`],levels:[`Going Up`,`The units are only the beginning. Take one tier to the next level.`],clock:[`Local Motion`,`Make the clock work for you.`],overclock:[`Second Wind`,`Starting over is the plan. The trick is when.`]},o3=e=>{let t=e?.objective?.kind,[n,r]=(e?.formatId===`1h`?{own:[`Unit Economics`,`The whole Factory can work toward one tier. Where will you invest?`]}:e?.formatId===`10h`?{own:[`Stock Option`,`Build up one tier without losing sight of the rest of the Factory.`],levels:[`Release Management`,`One tier has a long runway. How far can you level it up?`]}:{})[t]??a3[t]??[`Factory Sprint`,`See what this run has in store.`];return{title:n,hook:r}};typeof DedicatedWorkerGlobalScope<`u`&&globalThis instanceof DedicatedWorkerGlobalScope&&globalThis.addEventListener(`message`,({data:e})=>{for(let{period:t,id:n}of e)globalThis.postMessage([t,n,o3(r3(t,n))])});var s3=(e,t,n)=>n3(e,t,n),c3=e=>e.metrics?.[e.def.objective?.key]??0,l3=e=>c3(e)>=e.def.objective?.target,u3=(e,t=null)=>{let n=e.def.objective;if(!n)return 0;let r=c3(e);if(r>=n.target)return 1;let i=P4[n.key]?.amount?e=>Math.log10(Math.max(1,e)):e=>e,a=i(Number.isFinite(t)?t:0),o=i(n.target)-a;return o>0?Math.min(1,Math.max(0,(i(r)-a)/o)):0},d3=/^\d{4}-\d{2}-\d{2}$/,f3=(e,t,n)=>({...e,daily:{...e.daily,runs:{...e.daily.runs,[t]:n}}}),p3=(e,t,n)=>{let r=e.daily.runs[t];if(!r)return e;let i=l3(r),a=r.simSeconds>=r.def.limitSeconds;if(!i&&!a)return e;let o=d3.test(r.def.dateId)&&h4[t].cadence!==`daily`?x4(t,r.startedAt):r.def.dateId,s=e.daily.results[o]?.[t]??{won:!1,bestSeconds:null,attempts:0},c=i?s.bestSeconds===null?r.simSeconds:Math.min(s.bestSeconds,r.simSeconds):s.bestSeconds,l={won:s.won||i,bestSeconds:c,attempts:s.attempts+1,lastOutcome:i?`won`:`expired`,lastFinishedAt:n},u=f3(e,t,null);return{...u,daily:{...u.daily,results:{...u.daily.results,[o]:{...u.daily.results[o],[t]:l}}}}},m3=(e,t,n)=>({def:e,game:t,startedAt:n,lastTickAt:n,simSeconds:0,metrics:W4(t).metrics}),h3=(e,t)=>{let{stepSeconds:n,limitSeconds:r}=e.def,i=Math.max(0,Math.round((r-e.simSeconds)/n)),a=Math.min(i,Math.max(0,Math.floor((t-e.lastTickAt)/1e3/n))),o=t<e.lastTickAt?t:e.lastTickAt+a*n*1e3;if(a===0&&o===e.lastTickAt)return e;let s={game:e.game,metrics:e.metrics},c=0;for(;c<a&&(s=z4(s,e.def,n),c++,!(s.metrics[e.def.objective.key]>=e.def.objective.target)););return{...e,...s,lastTickAt:o,simSeconds:e.simSeconds+c*n}},g3=e=>l3(e)||e.simSeconds>=e.def.limitSeconds,_3=(e,t,n)=>{if(!Object.hasOwn(j4,t))return e;let r={game:e.game,metrics:e.metrics},i=B4(r,e.def,t,n);return i===r?e:{...e,...i}},v3=(e,t,n)=>r=>{if(!Oc(r)||!h4[e]||r.daily.runs[e])return r;let i=x4(e,t);if(n&&n.period!==i)return r;let{def:a,startGame:o}=n3(i,e),s=o;for(let e of a.automations??[]){let t=n?.automations?.[e];typeof t==`boolean`&&(s=v4[e].set(t)(s))}return f3(r,e,m3(a,s,t))},y3=e=>t=>t.daily.runs[e]?f3(t,e,null):t,b3=(e,t)=>Number.isFinite(e.startedAt)?e.startedAt+S4(t,e.startedAt):1/0,x3=(e,t)=>e.daily?.autoPause?.[t]===!0,S3=e=>p4.some(({id:t})=>x3(e,t)),C3=(e,t,n)=>!!e&&Number.isFinite(e.pausedAt)&&!e.pauseLocked&&n<b3(e,t),w3=(e,t)=>({...e,lastTickAt:e.lastTickAt+Math.max(0,t-e.pausedAt),pausedAt:null}),T3=(e,t,n)=>{let r=e.daily.runs[t];return!!r&&!r.pauseLocked&&r.def.dateId===x4(t,n)},E3=(e,t)=>n=>{if(!T3(n,e,t))return n;let r=x3(n,e)&&C3(n.daily.runs[e],e,t),i=v3(e,t)(y3(e)(n)),a=i.daily.runs[e];return r&&a?f3(i,e,{...a,pausedAt:t}):i},D3=e=>t=>K3(e)(O3(e)(t)),O3=e=>t=>{let n=t;for(let t of p4){let r=n.daily?.runs?.[t.id];if(!r)continue;let i=r;if(i.def.generatorVersion!==12){n=f3(n,t.id,null);continue}let a=b3(i,t.id);if(Number.isFinite(i.pausedAt)){if(x3(n,t.id)&&C3(i,t.id,e))continue;i=w3(i,Math.min(e,a))}e>=a&&!i.pauseLocked&&(i={...i,pauseLocked:!0});let o=h3(i,e);o===i&&i.simSeconds<i.def.limitSeconds?i!==r&&(n=f3(n,t.id,i)):n=p3(f3(n,t.id,o),t.id,e)}return n},k3=(e,t,{fromLastTick:n=!1}={})=>r=>{if(!S3(r))return D3(t)(r);let i=n?r:D3(t)(r);for(let{id:r}of p4){let a=i.daily.runs[r];if(!a)continue;let o=b3(a,r);if(r===e&&Number.isFinite(a.pausedAt))i=f3(i,r,w3(a,Math.min(t,o)));else if(r!==e&&x3(i,r)&&!a.pauseLocked&&!Number.isFinite(a.pausedAt)){let e=n?Math.min(a.lastTickAt,t):t;e<o&&(i=f3(i,r,{...a,pausedAt:e}))}}return D3(t)(i)},A3=(e,t,n,r)=>i=>{if(!p4.some(({id:t})=>t===e)||x3(i,e)===t)return i;let a=D3(r)(i),o={...a.daily.autoPause??{}};return t?o[e]=!0:delete o[e],k3(n,r)({...a,daily:{...a.daily,autoPause:o}})},j3=(e,t,n,r)=>i=>{if(!Object.hasOwn(j4,t))return i;let a=D3(r)(i),o=a.daily.runs[e];if(!o)return a;if(C3(o,e,r)){let r=n?.key;if(t!==`automation`||!Object.hasOwn(v4,r)||!o.def.automations?.includes(r)||typeof n.enabled!=`boolean`)return a;let i=v4[r].set(n.enabled)(o.game);return i===o.game?a:f3(a,e,{...o,game:i})}let s=_3(o,t,n);return s===o?a:K3(r)(p3(f3(a,e,s),e,r))},M3={"10m":`booster`,"1h":`nextBooster`,"10h":`monthlySpeed`},N3=864e5,P3=e=>Date.parse(`${e}T00:00:00Z`),F3=e=>new Date(e).toISOString().slice(0,10),I3=(e,t)=>{let n=Math.max(1,Jc(e));return t===`1h`?Math.min(oi.length,n+1):n},L3=(e,t)=>`${e}|${t}`,R3=(e,t)=>{let n=e.daily?.results??{},r=e.daily?.repairs??{},i=Object.keys(n).filter(e=>d3.test(e)&&n[e]?.[`10m`]?.won).sort();if(i.length===0)return{streak:0,repair:null,forfeited:!1,run:0,milestones:0,milestoneDates:[]};let a=x4(`10m`,t),o=e.daily?.runs?.[`10m`]?.def?.dateId,s=P3(i[0]),c=P3(a),l=0,u=0,d=[],f=[],p=!1;for(let e=s;e<=c;e+=N3){let t=F3(e);if(n[t]?.[`10m`]?.won)l+=1,u+=1,f=[],p=!1,u>=10&&(d.push(t),u=0);else if(t===a||t===o){t!==a&&(u=0);continue}else{if(u=0,r[t]){f=[];continue}if(p)continue;f.push(t),l=Math.max(0,l-10),f.length>=10&&(p=!0,l=0,f=[])}}let m=F3(c-10*N3),h=f.filter(e=>e>=m),g=h.length>0?{dates:h,cost:h.length*(h.length+1)/2}:null;return{streak:l,repair:g,forfeited:p,run:u,milestones:d.length,milestoneDates:d}},z3=(e,t,n=R3(e,t))=>{let r=b4(t),i=P3(r),a=e.daily??{},o=a.results??{},s=a.runs?.[`10m`]?.def?.dateId,c=new Set(n.repair?.dates??[]),l=a.checkpointReceipts??{},u=o[r]?.[`10m`]?.won?i:i-N3,d=F3(u-9*N3),f=Object.keys(o).some(e=>d3.test(e)&&e<d&&o[e]?.[`10m`]?.won);return Array.from({length:10},(e,t)=>{let n=F3(u-(10-t-1)*N3),r;return o[n]?.[`10m`]?.won?(r=`won`,f=!0):r=a.repairs?.[n]?`repaired`:n===s?`pending`:c.has(n)?`repairable`:f?`missed`:`empty`,{date:n,status:r,checkpoints:l[n]??0}})},B3=e=>{let t=Object.entries(e.daily?.rewarded??{}).filter(([e,t])=>e.endsWith(`|10h`)&&t===!0).length,n=Object.values(e.daily?.repairs??{}).reduce((e,t)=>e+(Number.isFinite(t)?t:1),0);return Math.max(0,t+(e.daily?.streakPaid??0)-n)},V3=[`ask`,`save`,`spend`],H3=e=>V3.includes(e.daily?.rewardChoice)?e.daily.rewardChoice:`ask`,U3=e=>t=>!V3.includes(e)||!t.daily||H3(t)===e?t:{...t,daily:{...t.daily,rewardChoice:e}},W3=e=>{let t=[];for(let[n,r]of Object.entries(e.daily?.results??{}))for(let i of p4){let a=L3(n,i.id);if(M3[i.id]===`monthlySpeed`||!r?.[i.id]?.won||e.daily?.rewarded?.[a])continue;let o=e.daily?.rewardTiers?.[a]??I3(e,i.id);t.push({key:a,periodId:n,formatId:i.id,tier:o,full:Mm(e,o)<1})}return t},G3=(e,t,n)=>n===`spend`?Xc(t)(e):Yc(t)(e),K3=e=>t=>{if(!t.daily)return t;let n=H3(t),r=t,i=t.daily.rewarded??{},a=t.daily.rewardTiers??{},o=a,s=0;for(let[e,a]of Object.entries(t.daily.results??{}))for(let t of p4){let c=L3(e,t.id);if(a?.[t.id]?.won&&!i[c]){if(M3[t.id]===`monthlySpeed`)s+=1,i={...i,[c]:`monthlySpeed`};else{{let e=o[c]??I3(r,t.id);o[c]===void 0&&(o={...o,[c]:e});let i=Mm(r,e)<1?`spend`:n===`ask`?null:n;if(!i)continue;let a=G3(r,e,i);if(a===r)continue;r=a}i={...i,[c]:!0}}}}let c=i===t.daily.rewarded&&o===a?r:{...r,daily:{...r.daily,rewarded:i,rewardTiers:o}},{streak:l,milestones:u,milestoneDates:d}=R3(c,e),f=c.daily.streakPaid??0,p=Math.max(f,u),m=B3({daily:{...c.daily,streakPaid:p}}),h=(c.daily.monthlySpeedWins??0)+s;if(c===t&&l===t.daily.streak&&m===t.daily.checkpoints&&p===f)return t;let g=c.daily.checkpointReceipts??{};if(p>f){let t=F3(P3(b4(e))-10*N3);g=Object.fromEntries(Object.entries(g).filter(([e])=>e>=t));for(let e of d.slice(f))e>=t&&(g[e]=(g[e]??0)+1)}return{...c,daily:{...c.daily,streak:l,checkpoints:m,streakPaid:p,checkpointReceipts:g,monthlySpeedWins:h}}},q3=(e,t,n)=>r=>{let i=W3(r).find(t=>t.key===e);if(!i||![`save`,`spend`].includes(t))return r;let a=G3(r,i.tier,t);return a===r?r:K3(n)({...a,daily:{...a.daily,rewarded:{...a.daily.rewarded??{},[e]:!0}}})},J3=e=>t=>{let{repair:n}=R3(t,e);if(!n||B3(t)<n.cost)return t;let r={...t.daily.repairs??{}};return n.dates.forEach((e,t)=>{r[e]=t+1}),K3(e)({...t,daily:{...t.daily,repairs:r}})},Y3=(e,t)=>{if(!Oc(e))return 0;let n=p4.filter(({id:n})=>!e.daily?.runs?.[n]&&!e.daily?.results?.[x4(n,t)]?.[n]).length;return!gh(e)||H3(e)!==`ask`?n:n+W3(e).filter(e=>!e.full).length},X3=6048e5,Z3=Date.UTC(2020,0,1),Q3=Date.UTC(2100,0,1),$3=20,e6=/^\d{4}-W\d{2}$/,t6=/^\d{4}-\d{2}-\d{2}$/,n6=e=>ur.enabled&&Oc(e),r6=e=>Math.min(10,Math.max(0,Math.floor(Number.isFinite(e)?e:0))),i6=e=>Math.max(1,r6(e)),a6=e=>{let t=i6(e),n=t<10?(10-t)*10:0,r=(t-1)*10;return{up:n,stay:100-n-r,down:r}},o6=(e,t)=>{let n=i6(e),{up:r,stay:i}=a6(n);return t<=r?r6(n+1):t<=r+i?n:r6(n-1)},s6=(e,t)=>{let n=1;for(let r=1;r<=t;r++)n=n*(e-t+r)/r;return n},c6=e=>s6(9,i6(e)-1)/512,l6=e=>{let t=i6(e),n=0;for(let e=1;e<t;e++)n+=c6(e);return[n,n+c6(t)]},u6=e=>10**(fr*(.5-e)),d6=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},f6=e=>{let t=e||1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},p6=e=>11-r6(e),m6=({won:e,seconds:t,limitSeconds:n,progress:r})=>e&&Number.isFinite(t)&&t>0?t:r>0&&Number.isFinite(n)&&n>0?n/Math.min(r,1):1/0,h6=(e,t)=>{if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>0))return 0;let n=100*t/e;return Number.isFinite(n)?n:0},g6=(e,t)=>{let n=i6(t),[r,i]=l6(n),a=f6(d6(`hackathon|${e}|L${n}`)),o=[];for(let e=0;e<99;e++){let t=u6(r+(e+.5)/99*(i-r)),n=0;for(let e=0;e<7;e++)n+=100/(t*10**(pr*(2*a()-1)));o.push(n)}return o.sort((e,t)=>t-e)},_6=(e,t)=>1+t.filter(t=>t>e).length,v6=e=>{let t=new Date(e);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())-(t.getUTCDay()+6)%7*864e5},y6=e=>{let t=new Date(v6(e)),n=new Date(t.getTime()+2592e5),r=n.getUTCFullYear(),i=Math.ceil(((n-Date.UTC(r,0,1))/864e5+1)/7);return`${r}-W${String(i).padStart(2,`0`)}`},b6=()=>({level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}}),x6=e=>Number.isFinite(e)&&e>=Z3&&e<Q3?v6(e):null,S6=e=>typeof e==`object`&&!!e&&!Array.isArray(e),C6=e=>Number.isFinite(e)&&e>0?e:0,w6=e=>{let t=b6();if(!S6(e))return t;let n=(e,t,n)=>Object.fromEntries(Object.entries(S6(e)?e:{}).filter(([e,n])=>t.test(e)&&S6(n)).map(([e,t])=>[e,n(t)]));return{level:x6(e.joinedAt)===null?0:r6(e.level),joinedWeek:typeof e.joinedWeek==`string`&&e6.test(e.joinedWeek)?e.joinedWeek:null,joinedAt:x6(e.joinedAt),settledAt:x6(e.joinedAt)===null?null:x6(e.settledAt)??x6(e.joinedAt),problems:n(e.problems,t6,e=>({attempts:Math.min(11,Math.floor(C6(e.attempts))),bestPoints:C6(e.bestPoints)})),practice:S6(e.practice)&&typeof e.practice.weekId==`string`&&e6.test(e.practice.weekId)?{weekId:e.practice.weekId,used:Math.min(5,Math.floor(C6(e.practice.used)))}:t.practice,results:n(e.results,e6,e=>({level:r6(e.level),rank:e.rank===null?null:Math.min(100,Math.max(1,Math.floor(e.rank)||100)),outcome:[`up`,`stay`,`down`].includes(e.outcome)?e.outcome:`stay`,points:C6(e.points)})),run:E6(e.run),lastRun:D6(e.lastRun),clock:{offsetMs:T6(e.clock?.offsetMs)&&Math.abs(e.clock.offsetMs)<316224e5?e.clock.offsetMs:0,syncedAt:null},seenDay:typeof e.seenDay==`string`&&t6.test(e.seenDay)&&x6(Date.parse(`${e.seenDay}T00:00:00Z`))!==null?e.seenDay:null}},T6=e=>Number.isFinite(e),E6=e=>S6(e)&&typeof e.problemId==`string`&&t6.test(e.problemId)&&S6(e.def)&&S6(e.def.objective)&&S6(e.game)&&S6(e.metrics)&&[e.startedAt,e.lastTickAt,e.simSeconds,e.referenceSeconds,e.def.objective.target].every(T6)&&e.def.stepSeconds>0&&e.def.limitSeconds>0?{...e,practice:e.practice===!0,startValue:C6(e.startValue)}:null,D6=e=>S6(e)&&typeof e.problemId==`string`&&t6.test(e.problemId)?{problemId:e.problemId,practice:e.practice===!0,won:e.won===!0,seconds:T6(e.seconds)?e.seconds:null,points:C6(e.points)}:null,O6=e=>e.hackathon??b6(),k6=e=>new Date(e).toISOString().slice(0,10),A6=e=>y6(Date.parse(`${e}T00:00:00Z`)),j6=e=>t=>{let n=O6(t);if(!n6(t)||n.joinedAt!==null)return t;let r=v6(e);return{...t,hackathon:{...n,joinedWeek:y6(e),joinedAt:r,settledAt:r}}},M6=e=>k6(e),N6=(e,t)=>Math.max(0,p6(O6(e).level)-(O6(e).problems[t]?.attempts??0)),P6=(e,t)=>e.seenDay!==null&&e.seenDay!==void 0&&t<e.seenDay,F6=e=>t=>{let n=O6(t),r=M6(e);return n.joinedAt===null||n.seenDay&&n.seenDay>=r?t:{...t,hackathon:{...n,seenDay:r}}},I6=(e,t)=>n=>{let r=O6(n);if(!n6(n)||r.joinedAt===null||r.settledAt!==v6(t)||e!==M6(t)||P6(r,e)||N6(n,e)<=0)return n;let i=r.problems[e]??{attempts:0,bestPoints:0};return{...n,hackathon:{...r,problems:{...r.problems,[e]:{...i,attempts:i.attempts+1}}}}},L6=(e,t,n)=>r=>{let i=O6(r),a=i.problems[e];return!n6(r)||!a||a.attempts<=0||e!==M6(n)||!Number.isFinite(t)||!(t>a.bestPoints)?r:{...r,hackathon:{...i,problems:{...i.problems,[e]:{...a,bestPoints:t}}}}},R6=(e,t)=>{let n=O6(e);if(n.level<8)return 0;let r=n.practice?.weekId===y6(t)?n.practice.used:0;return Math.max(0,5-r)},z6=e=>t=>{let n=O6(t);if(!n6(t)||n.joinedAt===null||n.settledAt!==v6(e)||R6(t,e)<=0||P6(n,M6(e)))return t;let r=y6(e),i=n.practice?.weekId===r?n.practice.used:0;return{...t,hackathon:{...n,practice:{weekId:r,used:i+1}}}},B6=(e,t)=>Object.entries(O6(e).problems).filter(([e])=>A6(e)===t).reduce((e,[,t])=>e+t.bestPoints,0),V6=e=>Object.fromEntries(Object.entries(e).sort(([e],[t])=>e<t?1:-1).slice(0,10)),H6=Array(99).fill(0),U6=(e,t,n)=>{let r=r6(e);if(!(t>0))return{rank:null,next:0};if(r===0)return{rank:null,next:1};let i=_6(t,dr.enabled?g6(n,r):H6);return{rank:i,next:Math.max(1,o6(r,i))}},W6=e=>t=>{let n=O6(t);if(n.joinedAt===null)return t;let r=v6(e),i=n.settledAt??n.joinedAt;if(i>=r)return t;let{level:a}=n;i<r-$3*X3&&(i=r-$3*X3,a=0);let o={...n.results};for(;i<r;i+=X3){let e=y6(i);if(o[e])continue;let n=B6(t,e),{rank:r,next:s}=U6(a,n,e);o[e]={level:a,rank:r,outcome:s>a?`up`:s<a?`down`:`stay`,points:n},a=s}let s=Object.fromEntries(Object.entries(n.problems).filter(([e])=>Date.parse(`${e}T00:00:00Z`)>=r));return{...t,hackathon:{...n,level:a,settledAt:r,problems:s,results:V6(o)}}},G6=864e5,K6=e=>Date.parse(`${e}T00:00:00Z`)+G6,q6=e=>{let{def:t,startGame:n,validation:r}=s3(e,`10m`,`hackathon`);return{def:t,startGame:n,referenceSeconds:r.botSeconds}},J6=e=>u3(e,e.startValue),Y6=e=>h6(m6({won:l3(e),seconds:e.simSeconds,limitSeconds:e.def.limitSeconds,progress:J6(e)}),e.referenceSeconds),X6=(e,t)=>({...e,hackathon:{...O6(e),...t}}),Z6=(e,t)=>{let{run:n}=O6(e);if(!n)return e;let r=l3(n),i=Y6(n),a=K6(n.problemId),o=Math.max(a-G6,Math.min(t,a-1));return X6(n.practice?e:L6(n.problemId,i,o)(e),{run:null,lastRun:{problemId:n.problemId,practice:n.practice,won:r,seconds:r?n.simSeconds:null,points:i}})},Q6=e=>t=>{let{run:n}=O6(t);if(!n)return t;if(n.def.generatorVersion!==12)return X6(t,{run:null});let r=K6(n.problemId),i=h3(n,Math.min(e,r)),a=i===n?t:X6(t,{run:i});return g3(i)||e>=r?Z6(a,e):a},$6=e=>n6(e)||O6(e).joinedAt!==null,eb=e=>t=>$6(t)?W6(e)(Q6(e)(F6(e)(j6(e)(t)))):t,tb=(e,t)=>n=>!Number.isFinite(e)||!Number.isFinite(t)?n:X6(n,{clock:{offsetMs:e,syncedAt:t}}),nb=(e,t)=>{let n=O6(e).clock?.syncedAt;return Number.isFinite(n)&&t>=n&&t-n<=6e4},rb=(e,{practice:t=!1}={})=>n=>{if(!nb(n,e))return n;let r=eb(e)(n),i=e=>X6(e,{clock:{...O6(e).clock,syncedAt:null}});if(O6(r).run)return i(r);let a=M6(e),o=t?z6(e)(r):I6(a,e)(r);if(o===r)return i(r);let{def:s,startGame:c,referenceSeconds:l}=q6(a),u=m3(s,c,e),{clock:d}=O6(o);return X6(o,{run:{...u,problemId:a,practice:t,startValue:c3(u),referenceSeconds:l},clock:{...d,syncedAt:null}})},ib=(e,t,n)=>r=>{let i=eb(n)(r),{run:a}=O6(i);if(!a)return i;let o=_3(a,e,t);if(o===a)return i;let s=X6(i,{run:o});return g3(o)?Z6(s,n):s},ab=e=>t=>Z6(eb(e)(t),e),ob=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),sb=new Set([`Tens`,`Thousands`,`Millions`,`Billions`,`Trillions`,`Quadrillions`,`Pentillions`,`Hexillions`,`Septillions`,`Octillions`,`Nonillions`,`Decillions`]),cb=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`autobuyers`,`autobuyersEnabled`,`tickspeedLevels`,`autobuyerAttemptBudgets`,`tierProductionAccumulators`,`smartAutobuyer`,`tierTickspeedAutobuyer`,`tierTickspeedAutobuyerEnabled`,`everUnlockedTierIds`],lb=e=>e&&ob(e)&&Object.keys(e).some(e=>sb.has(e)),ub=e=>{if(!e||!ob(e)||e.saveSchemaVersion===3)return null;if(e.resources?.Ones!==void 0)return`legacy_money_id`;let t=e.intro;if(t===void 0){if(cb.some(t=>{let n=e[t];return n&&ob(n)&&Object.keys(n).length>0}))return`missing_intro`}else{if(t.completed!==void 0&&t.mainGameUnlocked===void 0)return`legacy_intro_gate`;if(t.storageBanks!==void 0||t.storageBanksBuiltTotal!==void 0||t.storageAutoRedeemedSizes!==void 0)return`legacy_storage_fields`}return e.prestige?.pp!==void 0&&e.prestige?.xp===void 0?`legacy_prestige_xp`:e.prestige?.level!==void 0&&e.prestige?.count===void 0?`legacy_prestige_count`:e.autobuyers&&Object.values(e.autobuyers).some(e=>e===!0||e===!1)?`legacy_boolean_autobuyers`:e.autoPrestige===!0||e.autoPrestige===!1?`legacy_boolean_auto_prestige`:cb.some(t=>lb(e[t]))?`legacy_tier_ids`:null},db=[[`reboot`,`purge`],[`prestige`,`purge`],[`autoReboot`,`autoPurge`],[`autoPrestige`,`autoPurge`],[`autoRebootEnabled`,`autoPurgeEnabled`],[`autoPrestigeEnabled`,`autoPurgeEnabled`],[`autoRebootAttemptBudget`,`autoPurgeAttemptBudget`],[`autoPrestigeAttemptBudget`,`autoPurgeAttemptBudget`]],fb=[[`latency`,`speedUp`],[`reboot`,`purge`],[`prestige`,`purge`]],pb=[[`rebootNumber`,`purgeNumber`],[`prestigeNumber`,`purgeNumber`]],mb=(e,t)=>{if(!e||typeof e!=`object`)return e;let n={...e};for(let[e,r]of t)e in n&&(r in n||(n[r]=n[e]),delete n[e]);return n},hb=e=>{let t=mb(e,db);return t.automationIntervalLevels&&=mb(t.automationIntervalLevels,fb),t.automationAttemptBudgets&&=mb(t.automationAttemptBudgets,fb),Array.isArray(t.prestigeMuseum?.history)&&(t.prestigeMuseum={...t.prestigeMuseum,history:t.prestigeMuseum.history.map(e=>mb(e,pb))}),t},gb=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),_b=e=>{let{saveSchemaVersion:t,...n}=e;return n},vb=e=>{if(!gb(e))return{ok:!1,reason:`invalid_payload`};if(e.saveSchemaVersion===3)return{ok:!0,payload:_b(e)};if(e.saveSchemaVersion===1||e.saveSchemaVersion===2)return{ok:!0,payload:hb(_b(e))};let t=ub(e);return t?{ok:!1,reason:t}:{ok:!0,payload:hb(e)}},yb=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),bb=e=>JSON.parse(e,(e,t)=>{if(e!==`__proto__`&&e!==`constructor`&&e!==`prototype`)return t}),xb=()=>Vb(),Sb=(e,t=xb())=>{if(!t)return vb(e);if(!e||typeof e!=`object`||Array.isArray(e))return{ok:!1,reason:`invalid_payload`};let{saveSchemaVersion:n,...r}=e;return{ok:!0,payload:hb(r)}},Cb=`tens_game_state`,wb=`tens_last_save_timestamp`,Tb=`tens_saves_meta`,Eb=`dev`,Db=`tens_dev_state`,Ob=`tens_dev_timestamp`,kb=`TENS-SUPPORT`,Ab=e=>`tens_icloud_before_copy_${e}`,jb=e=>e===Eb?Db:e===`0`?Cb:`tens_slot_${e}_state`,Mb=e=>e===Eb?Ob:e===`0`?wb:`tens_slot_${e}_timestamp`,Nb=e=>`Game ${e+1}`,Pb=()=>({activeSlotId:`0`,unlockedSlotCount:1,supporterUnlocked:!1,supporterSource:null,slots:[{id:`0`,name:Nb(0)}]}),Fb=e=>String(e??``).trim().toUpperCase().replace(/[\s_]+/g,`-`).replace(/-+/g,`-`),Ib=()=>{try{let e=localStorage.getItem(Tb);return e?bb(e):null}catch{return null}},Lb=e=>{try{localStorage.setItem(Tb,JSON.stringify(e))}catch{}},Rb=e=>{let t=e.supporterUnlocked?3:1,n=[],r=new Map;if(e.slots)for(let t of e.slots)r.set(t.id,t);for(let e=0;e<t;e+=1){let t=String(e);n.push(r.get(t)??{id:t,name:Nb(e)})}let i=n.some(t=>t.id===e.activeSlotId)?e.activeSlotId:`0`;return{...e,unlockedSlotCount:t,activeSlotId:i,slots:n,supporterUnlocked:!!e.supporterUnlocked,supporterSource:e.supporterSource??null}},zb=e=>{let t=Pb();if(!yb(e))return t;let n=!!e.supporterUnlocked,r=new Map;if(Array.isArray(e.slots))for(let t of e.slots){if(!yb(t))continue;let e=String(t.id??``);if(!/^\d+$/.test(e))continue;let n=Number(e);n<0||n>=3||r.set(e,{id:e,name:typeof t.name==`string`&&t.name.trim()&&t.name.trim()!==`Save ${n+1}`?t.name.trim():Nb(n)})}return Rb({...t,supporterUnlocked:n,supporterSource:e.supporterSource===`code`||e.supporterSource===`dummy_purchase`?e.supporterSource:n?`code`:null,activeSlotId:String(e.activeSlotId??`0`),slots:Array.from(r.values())})},Bb=()=>{let e=zb(Ib());return Lb(e),e},Vb=()=>!1,Hb=()=>Vb()?Eb:Bb().activeSlotId,Ub=()=>{let e=Bb();if(e.supporterUnlocked)return{ok:!0,already:!0,meta:e};let t=Rb({...e,supporterUnlocked:!0,supporterSource:`code`});return Lb(t),{ok:!0,meta:t}},Wb=e=>{try{return localStorage.getItem(jb(e))!=null}catch{return!1}},Gb=()=>{let e=Bb(),t=[],n=new Map;for(let t of e.slots)n.set(t.id,t);for(let r=0;r<3;r+=1){let i=String(r),a=r<e.unlockedSlotCount,o=n.get(i);t.push({id:i,name:o?.name??Nb(r),unlocked:a,isActive:e.activeSlotId===i,isEmpty:!a||!Wb(i)})}return t},Kb=e=>{if(Vb())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=Bb(),r=Number(t);if(!Number.isInteger(r)||r<0||r>=n.unlockedSlotCount)return{ok:!1,reason:`locked`};if(n.activeSlotId===t)return{ok:!0,already:!0,meta:n};let i={...n,activeSlotId:t};return Lb(i),{ok:!0,meta:i}},qb=(e,t)=>{let n=String(e),r=Bb(),i=String(t??``).trim();if(!i)return{ok:!1,reason:`empty`};let a=r.slots.findIndex(e=>e.id===n);if(a<0)return{ok:!1,reason:`missing`};let o=r.slots.map((e,t)=>t===a?{...e,name:i.slice(0,40)}:e),s={...r,slots:o};return Lb(s),{ok:!0,meta:s}},Jb=e=>Fb(e)===`TENS-SUPPORT`?Ub():{ok:!1,reason:`invalid`},Yb=()=>!1,Xb=()=>({ok:!1,reason:`unavailable`}),Zb=()=>{let e=Bb();return e.slots.find(t=>t.id===e.activeSlotId)?.name??Nb(0)},Qb=(e=!1)=>{if(e)return`Reset Sandbox progress and start from the Byte Foundry? This cannot be undone.`;let t=Bb(),n=Zb(),r=[];return t.unlockedSlotCount>1&&r.push(`other game slots`),t.supporterUnlocked&&r.push(`your Supporter unlock`),`Erase "${n}" (current game) and start over from the Byte Foundry?${r.length?`\n\nKept: ${r.join(` and `)}.`:``}\n\nThis cannot be undone.`},$b=e=>`Clear "${e?.name??`this game`}"${e?.isActive?` (currently active — you will restart at the Byte Foundry)`:``}?\n\nOther slots and your Supporter unlock (if any) stay.\n\nThis cannot be undone.`,e8=()=>`Erase ALL game progress on this device?\n\n${Bb().supporterUnlocked?`Your Supporter unlock and slot names stay.`:`Slot names stay.`}\n\nThis cannot be undone.`,t8=e=>{try{localStorage.removeItem(jb(e)),localStorage.removeItem(Mb(e)),localStorage.removeItem(Ab(e))}catch{}},n8=e=>{if(Vb())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=Bb(),r=Number(t);return!Number.isInteger(r)||r<0||r>=n.unlockedSlotCount?{ok:!1,reason:`locked`}:o4(t)?(t8(t),{ok:!0,clearedActive:n.activeSlotId===t,meta:n}):{ok:!1,reason:`storage_error`}},r8=()=>{if(Vb())return{ok:!1,reason:`dev_mode_active`};let e=Array.from({length:3},(e,t)=>String(t));for(let t of e)if(!o4(t))return{ok:!1,reason:`storage_error`};for(let t of e)t8(t);return{ok:!0,meta:Bb()}},i8=e=>{try{let t=Hb(),n=(e??localStorage).getItem(jb(t));return n?bb(n):null}catch{return null}},a8=()=>{let e=Hb(),t=i8();if(!t)return null;let n=Sb(t);return n.ok?null:(o4(e)&&t8(e),xb()?null:n.reason)},o8=(e,t)=>({...e,...t??{}}),s8=e=>yb(e)&&!(`depositedUnits`in e)&&(`deposits`in e||`transfers`in e),c8=e=>s8(e)&&Array.isArray(e.transfers)?e.transfers.length:0,l8=e=>{let t=e.deposits??{},n=si.reduce((e,n)=>e+(Number(t[n])||0)*n,0),r=Math.max(0,Number(e.purchased)||0)+c8(e);return{depositedUnits:n,fillBits:0,purchased:r,boostersUnlocked:n>0||r>0,autoConvertActive:!1,capacityLevel:Math.max(0,Number(e.capacityLevel)||0)}},u8=(e,t)=>{let n=Do(),r={};for(let e of Object.keys(n)){let i=t?.[e];if(s8(i)){n[e]={...n[e],...l8(i)};let t=c8(i);t>0&&(r[e]=t)}else n[e]={...n[e],...i??{}}}return{dataLakes:n,pendingComputeGrants:r}},d8=(e,t)=>{let n=Object.keys(t);if(n.length===0)return e;let r={...e};for(let e of n){let n=Number(e),i=oi[n-1];if(!i)continue;let a=t[e];r[i]=(r[i]??0)+a,n===1&&(r.computeCoresEverEarned=(r.computeCoresEverEarned??0)+a,r.computeMergePageUnlocked=(r.computeMergePageUnlocked??!1)||r.computeCoresEverEarned>=8)}return r},f8=(e,t)=>{let n={...e,...t??{}};return qi.forEach(e=>{let t=Number(n[e.levelField]),r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;n[e.levelField]=e.maxLevel==null?r:Math.min(r,e.maxLevel)}),n},p8=e=>Object.fromEntries(p4.filter(({id:t})=>e===!0||e&&typeof e==`object`&&e[t]===!0).map(({id:e})=>[e,!0])),m8=e=>{let t=e,n=(e,t)=>Number.isFinite(e)&&e>=0&&e<t?e:0,r=Oo(),{lastTierTickspeedXpUnlocked:i,lastTierLevelCreditAccumulator:a,autobuyerBulkLevels:o,autoPrestigeAutobuyer:s,autoPrestigeAutobuyerEnabled:c,speedUpCount:l,autoSpeedUp:u,autoSpeedUpEnabled:d,scaledAfterOverclockAvailable:f,...p}=t,{dataLakes:m,pendingComputeGrants:h}=u8(r.intro.dataLakes,t.intro?.dataLakes),{introPingRechargeRemaining:g,tickSpeedSeconds:_,productionMultiplier:v,productionAccumulator:y,productionMilestoneTier:b,productionMilestoneTierClaims:x,computeFundedBandwidthClaims:S,computeBandwidthSacrificeIndex:C,computeMergeDurationUpgrades:w,foundrySpeedTrial:T,foundrySpeedBenchmark:E,foundrySpeedFills:D,foundrySpeedFillTimes:O,...k}=t.intro??{};return Uy(bs(bl(Vo(Fd(sc({...r,...p,accelerateBoughtThisCycle:typeof t.accelerateBoughtThisCycle==`boolean`?t.accelerateBoughtThisCycle:t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??0)>0,overclockFastCapExceeded:V_(t),manualPurchaseThisCycle:typeof t.manualPurchaseThisCycle==`boolean`?t.manualPurchaseThisCycle:Object.values(t.purchased??{}).some(e=>e>0)||t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??l??0)>0,scaleUpCount:t.scaleUpCount??l??r.scaleUpCount,scaleUpTierCounts:o8(r.scaleUpTierCounts,t.scaleUpTierCounts??Object.fromEntries(Object.keys(r.scaleUpTierCounts).map(e=>[e,t.scaleUpCount??l??0]))),prestigeSpeedBonusUnlocked:t.prestigeSpeedBonusUnlocked===!0,scaleUpHeadStartLevel:ps(t),factoryTuning:Ma(t),buyMaxUnlocked:t.buyMaxUnlocked===!0,autoScaleUp:t.autoScaleUp??u??r.autoScaleUp,autoScaleUpEnabled:t.autoScaleUpEnabled??d??r.autoScaleUpEnabled,resources:o8(r.resources,(({bytes:e,...t})=>t)(t.resources??{})),owned:o8(r.owned,t.owned),purchased:o8(r.purchased,t.purchased),purchaseLevels:o8(r.purchaseLevels,t.purchaseLevels),purchaseLevelProgress:o8(r.purchaseLevelProgress,t.purchaseLevelProgress),autobuyers:o8(r.autobuyers,t.autobuyers),autobuyersEnabled:o8(r.autobuyersEnabled,t.autobuyersEnabled),tickspeedLevels:o8(r.tickspeedLevels,t.tickspeedLevels),autobuyerAttemptBudgets:o8(r.autobuyerAttemptBudgets,t.autobuyerAttemptBudgets),tierProductionAccumulators:o8(r.tierProductionAccumulators,t.tierProductionAccumulators),autobuyerIntervalLevels:o8(r.autobuyerIntervalLevels,t.autobuyerIntervalLevels),automationIntervalLevels:{...r.automationIntervalLevels,...t.automationIntervalLevels??{}},tierTickspeedIntervalLevels:o8(r.tierTickspeedIntervalLevels,t.tierTickspeedIntervalLevels),automationAttemptBudgets:{...r.automationAttemptBudgets,...t.automationAttemptBudgets??{}},tierTickspeedAttemptBudgets:o8(r.tierTickspeedAttemptBudgets,t.tierTickspeedAttemptBudgets),autoOverclock:t.autoOverclock??r.autoOverclock,autoOverclockEnabled:t.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:t.computeAutoChargeEnabled??r.computeAutoChargeEnabled,tierTickspeedAutobuyer:o8(r.tierTickspeedAutobuyer,t.tierTickspeedAutobuyer),tierTickspeedAutobuyerEnabled:o8(r.tierTickspeedAutobuyerEnabled,t.tierTickspeedAutobuyerEnabled),everUnlockedTierIds:o8(r.everUnlockedTierIds,t.everUnlockedTierIds),purge:{...r.purge,...t.purge??{},unboundedUnlocked:!!t.purge?.unboundedUnlocked,dividend:za(t.purge?.dividend),remindMeLaterWait:null},challenges:{...r.challenges,...t.challenges??{},completed:{...t.challenges?.completed??{}},run:{...r.challenges.run,...t.challenges?.run??{}},bestSeconds:{...t.challenges?.bestSeconds??{}},pausedFactory:k_(t.challenges?.pausedFactory,t.challenges?.active)},achievements:{earned:{...t.achievements?.earned??{}},counters:{...r.achievements.counters,...t.achievements?.counters??{},...t.eons?.balance>(t.achievements?.counters?.kernelsEarned??0)?{kernelsEarned:t.eons.balance}:{}}},daily:{runs:{...t.daily?.runs??{}},results:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).map(([e,t])=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!t?.[`10h`])return[e,t];let{"10h":n,...r}=t;return[e,r]})):{...t.daily?.results??{}},rewarded:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).flatMap(([e,t])=>[`10m`,`1h`].filter(e=>t?.[e]?.won).map(t=>[`${e}|${t}`,!0]))):{...t.daily?.rewarded??{}},rewardTiers:{...t.daily?.rewardTiers??{}},repairs:{...t.daily?.repairs??{}},checkpointReceipts:{...t.daily?.checkpointReceipts??{}},streak:t.daily?.streak??0,checkpoints:t.daily?.checkpoints??0,streakPaid:t.daily?.streakPaid??0,monthlySpeedWins:t.daily?.monthlySpeedWins??0,rewardChoice:t.daily?.rewardChoice??`ask`,autoPause:p8(t.daily?.autoPause)},hackathon:w6(t.hackathon),era:{...r.era,...t.era??{}},eons:{...r.eons,...t.eons??{}},hyperscalerCount:t.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:f8(r.eonsUpgrades,t.eonsUpgrades),autoPurgeSettings:{...r.autoPurgeSettings,...t.autoPurgeSettings??{}},computeFlopsAutobuyers:o8(r.computeFlopsAutobuyers,t.computeFlopsAutobuyers),computeFlopsAutobuyersEnabled:o8(r.computeFlopsAutobuyersEnabled,t.computeFlopsAutobuyersEnabled),computeFlopsAutobuyerAttemptBudgets:o8(r.computeFlopsAutobuyerAttemptBudgets,t.computeFlopsAutobuyerAttemptBudgets),prestigeMuseum:{history:Array.isArray(t.prestigeMuseum?.history)?t.prestigeMuseum.history:r.prestigeMuseum.history,pinnedIds:Array.isArray(t.prestigeMuseum?.pinnedIds)?t.prestigeMuseum.pinnedIds:r.prestigeMuseum.pinnedIds},intro:d8({...r.intro,...k,bitsRemainder:(k.capacity??r.intro.capacity)<8192?n(k.bitsRemainder,1):0,byteCreditRemainder:(k.capacity??r.intro.capacity)>=8192?n(k.byteCreditRemainder,8):0,bitrateGainLevel:k.bitrateGainLevel??Nr.length,foundrySpeedPracticeScope:Number.isInteger(k.foundrySpeedPracticeScope)&&k.foundrySpeedPracticeScope>=0&&k.foundrySpeedPracticeScope<=10?k.foundrySpeedPracticeScope:null,dataLakes:m},h),computeFlops:{pageUnlocked:!!t.computeFlops?.pageUnlocked||Math.max(0,Number(t.purge?.points)||0)>=100,owned:{...r.computeFlops.owned,...t.computeFlops?.owned??{}},cumulativeBoost:{...r.computeFlops.cumulativeBoost,...t.computeFlops?.cumulativeBoost??{}}}}))))),t.guides,t.guides?.catalog===2?void 0:c4())},h8=(e,t=Hb())=>{try{localStorage.setItem(jb(t),JSON.stringify({saveSchemaVersion:3,...e})),localStorage.setItem(Mb(t),String(Date.now()))}catch{}},g8=e=>{let{sandboxId:t,...n}=bb(e),r=Sb(n);return r.ok?m8(r.payload):null},_8=e=>{try{let t=i8(e);if(!t)return null;let n=Sb(t);return n.ok?m8(n.payload):null}catch{return null}},v8=()=>{let e=Hb();try{let t=localStorage.getItem(Mb(e));if(!t)return null;let n=Number(t);return Number.isFinite(n)?n:null}catch{return null}},y8=()=>{if(Vb())b8();else return n8(Hb())},b8=()=>Vb()?(t8(Eb),{ok:!0}):{ok:!1,reason:`dev_mode_inactive`},x8=(e,t)=>Object.keys(t).reduce((n,r)=>{if(r===`__proto__`||r===`constructor`||r===`prototype`)return n;let i=t[r],a=e[r];return n[r]=yb(i)&&yb(a)?x8(a,i):i,n},{...e}),S8=(e,t)=>{if(!Vb())return{ok:!1,reason:`dev_mode_inactive`};let n;try{n=bb(e)}catch{return{ok:!1,reason:`invalid_json`}}if(!yb(n))return{ok:!1,reason:`invalid_json`};let r={saveSchemaVersion:3,...yb(t)?x8(t,n):n};try{localStorage.setItem(Db,JSON.stringify(r))}catch{return{ok:!1,reason:`storage_error`}}let i=_8();return i?{ok:!0,state:i}:{ok:!1,reason:`invalid_state`}},C8=e=>JSON.stringify({saveSchemaVersion:3,...e}),w8=e=>{if(!Object.keys(e).some(e=>Object.hasOwn(Oo(),e))||e.resources!==void 0&&!yb(e.resources))return!1;let t=e.resources?.base;return t===void 0||Number.isFinite(t)},T8=e=>{let t;try{t=bb(e)}catch{return{ok:!1,reason:`invalid_json`}}if(!yb(t)||Object.hasOwn(t,`sandboxId`))return{ok:!1,reason:`invalid_json`};let n=Sb(t);return n.ok?!xb()&&!w8(n.payload)?{ok:!1,reason:`invalid_state`}:{ok:!0,state:m8(n.payload)}:{ok:!1,reason:`incompatible_save`}},E8=e=>{let t=T8(e);if(t.ok){let e=Hb();if(e!==Eb&&!o4(e))return{ok:!1,reason:`storage_error`};h8(t.state)}return t},D8=e=>{try{let t=JSON.parse(localStorage.getItem(Ab(e)));return typeof t?.payload==`string`&&typeof t?.savedAt==`string`?t:null}catch{return null}},O8=(e,t,n=null,r=null)=>{if(t===Eb||Hb()!==t)return{ok:!1,reason:`save_changed`};let i=T8(e);if(!i.ok)return i;let a=[];try{let e=Date.now(),o=Number.isFinite(n)&&n>0?Math.min(n,e):e,s=[...r===null?[]:[[Ab(t),JSON.stringify({payload:r,savedAt:new Date(e).toISOString()})]],[Mb(t),String(o)],[jb(t),C8(i.state)]].map(([e,t])=>[e,t,localStorage.getItem(e)]);for(let[e,t,n]of s)if(localStorage.setItem(e,t),a.push([e,n]),localStorage.getItem(e)!==t)throw Error(`iCloud restore write did not persist`);return i}catch{for(let[e,t]of a.reverse())try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}return{ok:!1,reason:`storage_error`}}},k8=`tens_buy_max_mode`,A8=()=>{try{return localStorage.getItem(k8)===`true`}catch{return!1}},j8=e=>{try{localStorage.setItem(k8,e?`true`:`false`)}catch{}},M8=`tens_buy_unit_mode`,N8=()=>{try{return localStorage.getItem(M8)===`true`}catch{return!1}},P8=e=>{try{localStorage.setItem(M8,e?`true`:`false`)}catch{}},F8=`tens_theme_preference`,I8=()=>{try{let e=localStorage.getItem(F8);return e===`dark`||e===`light`||e===`system`?e:`system`}catch{return`system`}},L8=`tens_theme_style`,R8=[`tens`,`tenspop`,`tensneon`,`tensretro`,`highcontrast`,`classic`,`arcade`,`forge`,`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`,`rpg`,`scifi`,`fantasy`,`voxel`,`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`],z8=()=>{try{let e=localStorage.getItem(L8);return R8.includes(e)?e:`tens`}catch{return`tens`}},B8=e=>{try{R8.includes(e)&&localStorage.setItem(L8,e)}catch{}},V8=e=>{try{(e===`dark`||e===`light`||e===`system`)&&localStorage.setItem(F8,e)}catch{}},H8,U8=({native:e=!1,platform:t=C1.getPlatform()}={})=>e&&t===`ios`,W8=async()=>{if(!U8())return null;try{let e=H8??=w1(`ICloudBackup`),t=await e.status();return t.configured?{...t.deviceSaves?{deviceAccount:()=>e.deviceAccount(),deviceRename:t=>e.deviceRename(t),deviceList:t=>e.deviceList(t),deviceBackup:t=>e.deviceBackup(t),deviceHistory:t=>e.deviceHistory(t),deviceRead:t=>e.deviceRead(t)}:{},inspect:t=>e.inspect(t),backup:t=>e.backup(t),...t.forceReconciliation?{forceReconcile:t=>e.forceReconcile(t)}:{},restore:t=>e.restore(t),fingerprint:t=>e.fingerprint(t),recoveryList:t=>e.recoveryList(t),recoveryRead:t=>e.recoveryRead(t),protectConflict:t=>e.protectConflict(t),foreground:t=>e.foreground(t),acknowledgeSnapshot:t=>e.acknowledgeSnapshot(t)}:null}catch{return null}},G8=e=>({not_configured:`iCloud backup is not configured in this build.`,no_account:`Sign in to iCloud in your device settings, then try again.`,account_changed:`The iCloud account changed. Refresh the backup and review it again.`,backup_changed:`The iCloud backup changed. Refresh and review the latest version before trying again.`,invalid_backup:`This iCloud backup could not be read.`,incompatible_backup:`This backup needs a newer version of TENS. Update the app before replacing or restoring it.`,reconciliation_pending:`The shared progress needs to be checked again. Reopen TENS before reviewing snapshots.`,reconciliation_applied:`iCloud was replaced, but this device could not finish switching. Reopen TENS to load the shared progress.`,another_device_active:`This save is being played on another device. Try again when it’s available.`,save_changed:`The active progress changed while you were reviewing this backup. Nothing was replaced.`,storage_error:`Could not save the backup on this device. Current progress was not switched. Check available storage and try again.`,too_large:`There isn’t enough iCloud space or this backup is too large. You can still use Back up progress.`})[e]??`Could not finish the iCloud request. Check your connection and try again.`,K8=`tens_icloud_device_name`,q8=()=>{try{let e=JSON.parse(localStorage.getItem(K8));if(typeof e?.name==`string`&&Number.isSafeInteger(e.revision))return e}catch{}return{name:``,revision:0}},J8=12e4,Y8=e=>e.savesMeta?.activeSlotId??`0`,X8=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Z8=e=>({idle:`Backs up this device only. Other devices keep their own progress.`,uploaded:`This device is backed up.`,offline:`You can keep playing offline. Backup will retry when connected.`,backup_changed:`This device already has a different backup. Review it under Snapshots before backing up again.`,account_changed:`The Apple Account changed. Turn backup off and back on to choose the current account.`})[e]??G8(e);function Q8(e){let[t,n]=(0,W.useState)(()=>U8()?void 0:null),[r,i]=(0,W.useState)(null),[a,o]=(0,W.useState)(()=>q8().name),[s,c]=(0,W.useState)(!1),l=(0,W.useRef)(!1),u=(0,W.useRef)(!1),d=(0,W.useRef)(!1),f=(0,W.useRef)(new Map),p=(0,W.useRef)(null),m=Y8(e),h=!(!t||e.sandboxActive||e.devModeActive),g=(0,W.useRef)(null);g.current={game:e,eligible:h},(0,W.useEffect)(()=>(l.current=!0,W8().then(e=>{l.current&&n(e?.deviceBackup?e:null)}),()=>{l.current=!1}),[]);let _=e=>l.current&&g.current.eligible&&Y8(g.current.game)===e&&Hb()===e,v=(e,t,n)=>{_(e)&&i({id:e,status:t,savedAt:n})},y=async e=>{if(!_(e)||g.current.game.incompatibleSaveReason)return;if(u.current){d.current=!0;return}let n=i4(e);if(!n?.enabled||f.current.has(e))return;if(navigator.onLine===!1){v(e,`offline`);return}let r=g.current.game.prepareCloudUpload()?.();if(r&&(p.current?.id!==e||p.current.account!==n.accountToken||p.current.version!==n.version||p.current.payload!==r)){u.current=!0;try{let i=q8(),a=await t.deviceBackup({slotId:e,accountToken:n.accountToken,schemaVersion:3,payload:r,deviceName:i.name,deviceNameRevision:i.revision,...n.version?{version:n.version}:{}});if(!a?.version)throw{code:`invalid_backup`};let o=i4(e);if(X8(o,n)){if(!a4(e,{...o,version:a.version,savedAt:a.savedAt})){f.current.set(e,`storage_error`),v(e,`storage_error`);return}p.current={id:e,account:n.accountToken,version:a.version,payload:r},v(e,`uploaded`,a.savedAt)}}catch(t){if(!X8(i4(e),n))return;let r=t?.code??`server_error`;[`account_changed`,`backup_changed`,`incompatible_backup`].includes(r)&&f.current.set(e,r),v(e,r)}finally{u.current=!1,d.current&&(d.current=!1,y(Y8(g.current.game)))}}};(0,W.useEffect)(()=>{if(!h)return;i(null);let e=()=>void y(m);e();let t=window.setInterval(()=>{document.visibilityState!==`hidden`&&e()},J8);return window.addEventListener(`online`,e),document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(t),window.removeEventListener(`online`,e),document.removeEventListener(`visibilitychange`,e)}},[m,h,t]);let b=async e=>{if(!_(m))return!1;let n=i4(m);if(!e)return n?a4(m,{...n,enabled:!1})?(f.current.delete(m),v(m,`idle`),!0):(v(m,`storage_error`),!1):!0;c(!0);try{let{accountToken:e}=await t.deviceAccount();if(!_(m)||!X8(i4(m),n))return!1;if(typeof e!=`string`||!e)throw{code:`no_account`};let r=n?.accountToken===e;return a4(m,{enabled:!0,accountToken:e,version:r?n.version:null,savedAt:r?n.savedAt:null})?(f.current.delete(m),v(m,`idle`),y(m),!0):(v(m,`storage_error`),!1)}catch(e){return v(m,e?.code??`server_error`),!1}finally{l.current&&c(!1)}},x=async e=>{if(!_(m))return!1;let n=typeof e==`string`?e.trim().slice(0,40):``,r=Math.max(Date.now(),q8().revision+1);try{if(localStorage.setItem(K8,JSON.stringify({name:n,revision:r})),q8().revision!==r)return!1}catch{return!1}o(n);let i=i4(m);if(i?.enabled&&t.deviceRename)try{await t.deviceRename({slotId:m,accountToken:i.accountToken,deviceName:n,deviceNameRevision:r})}catch(e){v(m,e?.code??`server_error`)}return!0},S=e=>{if(!_(m))return;let t=i4(m);if(e&&t?.accountToken===e.accountToken){if(!a4(m,{...t,version:e.version})){f.current.set(m,`storage_error`),v(m,`storage_error`);return}f.current.delete(m)}t?.enabled&&y(m)},C=h?i4(m):null;return{backend:t,eligible:h,linked:!!C?.enabled,busy:s,setEnabled:b,afterCopy:S,deviceName:a,renameDevice:x,status:r?.id===m?r.status:`idle`,savedAt:r?.id===m&&r.savedAt?r.savedAt:C?.savedAt}}var $8=(e=$2())=>{let[t,n]=(0,W.useState)(null);return(0,W.useEffect)(()=>{let t=!0,r=e.subscribeEntitlements(e=>{t&&n(e)});return e.getEntitlements().then(e=>{t&&n(e)}).catch(()=>{}),()=>{t=!1,r()}},[e]),t},ex=!1,tx=(e,t=!1)=>!t||x2.includes(e),nx=(e,t,n=ex)=>!n||x2.includes(e)||t===null||!!t?.themeBundle||!!t?.themes?.includes(e),rx=({saved:e,preview:t=null,entitlements:n,forSale:r=ex,hidePaid:i=!1})=>t&&tx(t,i)?t:tx(e,i)&&nx(e,n,r)?e:d2,ix=`tens_achievement_notification_seconds`,ax=e=>Number.isInteger(e)&&e>=3&&e<=15,ox=()=>{try{let e=Number(localStorage.getItem(ix));if(ax(e))return e}catch{}return 10},sx=e=>{if(!ax(e))return!1;try{localStorage.setItem(ix,String(e))}catch{}return!0},cx={swipeDismiss:`tens_achievement_swipe_dismiss`,tapExpand:`tens_achievement_tap_expand`},lx={swipeDismiss:!0,tapExpand:!0},ux=()=>{try{return Object.fromEntries(Object.entries(cx).map(([e,t])=>[e,localStorage.getItem(t)!==`off`]))}catch{return lx}},dx=(e,t)=>{try{localStorage.setItem(cx[e],t?`on`:`off`)}catch{}},fx=K.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  left: 0;
  padding: calc(3.5rem + env(safe-area-inset-top)) 1rem 0;
  pointer-events: none;
  position: fixed;
  right: 0;
  top: 0;
  z-index: 940;
`,px=K.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.warn};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  max-width: 26rem;
  pointer-events: ${e=>e.$interactive?`auto`:`none`};
  position: relative;
  touch-action: ${e=>e.$swipe?`pan-y pinch-zoom`:`auto`};
  ${e=>e.$inverted&&G`transform: rotate(180deg);`}
  padding: ${e=>e.theme.space.sm} ${e=>e.theme.space.lg};
  text-align: center;
  width: 100%;
  ${e=>e.$secret&&gx}
`,mx={background:`linear-gradient(135deg, #120e1c 0%, #1e1631 100%)`,edge:`#b39bff`,text:`#ece8ff`,muted:`#a89fc4`},hx=Ln`
  from { filter: blur(6px); letter-spacing: 0.3em; opacity: 0.2; }
  to { filter: blur(0); letter-spacing: 0.02em; opacity: 1; }
`,gx=G`
  background: ${mx.background};
  border: 1px dashed ${mx.edge};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.18), 0 10px 28px rgba(0, 0, 0, 0.55);
  color: ${mx.text};
  font-family: ${e=>e.theme.font.mono};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
`,_x=K.div`
  animation: ${hx} 0.9s ease-out both;
  font-size: 1.05rem;
  font-weight: 600;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`,vx=K.div`
  color: ${e=>e.$secret?mx.edge:e.theme.color.warn};
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,yx=K.div`
  color: ${e=>e.$secret?mx.muted:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin-top: ${e=>e.theme.space.xs};
`,bx=K(yx)`
  border-top: 1px solid currentColor;
  color: ${e=>e.$secret?mx.edge:e.theme.color.good};
  font-weight: 600;
  margin-top: 0.35rem;
  padding-top: 0.3rem;
  text-align: center;
  overflow-wrap: anywhere;
`,xx=({children:e,...t})=>(0,J.jsxs)(bx,{role:`group`,"aria-label":`Reward`,...t,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`🎁\xA0`}),(0,J.jsx)(`span`,{children:e})]}),Sx=K.button`
  position: absolute;
  inset: 0;
  background: none;
  border: 0;
  border-radius: inherit;
  cursor: pointer;
  color: inherit;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`,Cx=K.button`
  position: absolute;
  top: 0;
  right: 0;
  min-height: 2.75rem;
  min-width: 2.75rem;
  background: none;
  border: 0;
  border-radius: inherit;
  color: inherit;
  cursor: pointer;
  font-size: 1rem;
  &::before { content: '×'; }
`,wx=({def:e,gestures:t,expanded:n,toggleDetails:r,dismiss:i})=>{let a=(0,W.useId)(),o=(0,W.useRef)(null),s=(0,W.useRef)(!1),c=Ic(e),l=t.tapExpand&&n;return(0,J.jsxs)(px,{$secret:e.secret,$inverted:e.invertToast,$interactive:t.tapExpand||t.swipeDismiss,$swipe:t.swipeDismiss,"data-achievement-toast":!0,"data-secret":e.secret?`true`:void 0,onPointerDown:e=>{(t.swipeDismiss||t.tapExpand)&&e.isPrimary&&e.button===0&&(s.current=!1,o.current={id:e.pointerId,x:e.clientX,y:e.clientY})},onPointerUp:e=>{let n=o.current;if(!n||n.id!==e.pointerId)return;o.current=null;let r=Math.abs(e.clientX-n.x),a=Math.abs(e.clientY-n.y);s.current=Math.hypot(r,a)>12,t.swipeDismiss&&r>=50&&r>a*1.4&&(e.preventDefault(),i())},onPointerCancel:()=>{o.current=null},children:[(0,J.jsx)(vx,{$secret:e.secret,children:e.secret?`🕵️ Secret unlocked`:`Achievement unlocked`}),e.secret?(0,J.jsx)(_x,{children:e.name}):e.name,e.unlockFlavor&&(0,J.jsx)(yx,{$secret:e.secret,children:e.unlockFlavor}),c&&!e.toastRewardInDetails&&(0,J.jsx)(xx,{$secret:e.secret,children:c}),t.tapExpand&&(0,J.jsx)(Sx,{type:`button`,"aria-label":`Details for ${e.name}`,"aria-expanded":l,"aria-controls":a,onClick:e=>{e.detail!==0&&s.current?e.preventDefault():r()}}),t.swipeDismiss&&(0,J.jsx)(Cx,{type:`button`,"aria-label":`Dismiss ${e.name}`,onClick:i}),t.tapExpand&&(0,J.jsxs)(`div`,{id:a,hidden:!l,children:[l&&e.trigger&&(0,J.jsx)(yx,{$secret:e.secret,children:e.trigger}),l&&(e.toastRewardInDetails?e.bonus??c:e.bonus!==c&&e.bonus)&&(0,J.jsx)(xx,{$secret:e.secret,children:e.bonus??c})]})]})},Tx=e=>Object.keys(e.achievements?.earned??{}).filter(t=>e.achievements.earned[t]),Ex=()=>typeof document<`u`&&document.visibilityState===`hidden`,Dx=e=>{let t=1e4,n=[],r=[],i=null,a=0,o=0,s=null,c=null,l=!1,u=new Map,d=()=>e(r.map(e=>({...e,expanded:e.key===i}))),f=e=>{let t=setTimeout(()=>h(e.key),Math.max(0,e.hideAt-Date.now()));u.set(e.key,t)},p=()=>{u.forEach(clearTimeout),u.clear()},m=e=>{if(!(e===i||e!==null&&!r.some(t=>t.key===e))){if(i=e,p(),e===null){let e=c??Date.now();r=r.map((n,r)=>({...n,hideAt:e+t+r*250})),r.length&&(a=e+(r.length-1)*250),l&&c===null&&r.forEach(f)}d(),g()}},h=e=>{r.some(t=>t.key===e)&&(clearTimeout(u.get(e)),u.delete(e),r=r.filter(t=>t.key!==e),e===i?m(null):(d(),g()))};function g(){if(!l||(clearTimeout(s),s=null,c!==null||i!==null||n.length===0||Ex()||r.length>=5))return;let e=a+250-Date.now();if(e>0){s=setTimeout(g,e);return}let u=n.shift(),p=Date.now();o+=1;let m={key:`${u}-${o}`,id:u,hideAt:p+t};r=[...r,m],a=p,d(),f(m),g()}let _=()=>{Ex()||g()};return{mount(){l=!0,i===null&&c===null&&r.forEach(f),document.addEventListener(`visibilitychange`,_),g()},unmount(){l=!1,p(),clearTimeout(s),s=null,document.removeEventListener(`visibilitychange`,_)},setDuration(e){t=e*1e3},pause(e,t){if(t&&(e||c!==null)&&(n=[],p(),r=[],i=null,a=0,d()),e===(c!==null))return;if(e){c=Date.now(),p(),g();return}let o=Math.max(0,Date.now()-c);c=null,r=r.map(e=>({...e,hideAt:e.hideAt+o})),l&&i===null&&r.forEach(f),d(),g()},enqueue(e){n.push(...e),g()},dismiss:h,setExpanded:m,clearQueue(){n=[],m(null)}}},Ox=[`dialog[open]`,`[role="dialog"][aria-modal="true"]`,`[role="alertdialog"][aria-modal="true"]`].map(e=>`${e}:not([data-guide-sheet])`).join(`, `),kx=()=>{let[e,t]=(0,W.useState)(!1);return(0,W.useLayoutEffect)(()=>{let e=()=>t(Array.from(document.querySelectorAll(Ox)).some(e=>!e.closest(`[hidden], [inert]`)&&getComputedStyle(e).display!==`none`&&getComputedStyle(e).visibility!==`hidden`));if(e(),typeof MutationObserver>`u`)return;let n=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(Ox)||e.querySelector(Ox))))&&e()});return n.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`,`role`,`aria-modal`,`hidden`,`inert`,`data-guide-sheet`]}),()=>n.disconnect()},[]),e};function Ax({state:e,baseline:t,paused:n=!1,durationSeconds:r=10,gestures:i=lx}){let[a,o]=(0,W.useState)([]),s=kx(),c=n||s,l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null);d.current===null&&(d.current=Dx(o)),(0,W.useLayoutEffect)(()=>{d.current.pause(c,u.current!==null&&u.current!==t.epoch)},[c,t.epoch]),(0,W.useEffect)(()=>{d.current.setDuration(r)},[r]),(0,W.useEffect)(()=>{i.tapExpand||d.current.setExpanded(null)},[i.tapExpand]),(0,W.useEffect)(()=>(d.current.mount(),()=>d.current.unmount()),[]);let f=cr.enabled?Tx(e):[],p=f.join(`,`);return(0,W.useEffect)(()=>{let e=new Set(f);(l.current===null||u.current!==t.epoch)&&(l.current!==null&&d.current.clearQueue(),u.current=t.epoch,l.current=new Set(Object.keys(t.earned??{}).filter(e=>t.earned[e])));let n=f.filter(e=>!l.current.has(e)&&Ur[e]);l.current=e,d.current.enqueue(n)},[p,t.epoch]),(0,J.jsx)(fx,{"data-toast-viewport":!0,"aria-atomic":`false`,"aria-label":`achievement notifications`,"aria-live":`polite`,"aria-relevant":`additions`,role:`status`,children:!c&&a.map(({key:e,id:t,expanded:n})=>(0,J.jsx)(wx,{def:Ur[t],gestures:i,expanded:n,toggleDetails:()=>d.current.setExpanded(n?null:e),dismiss:()=>d.current.dismiss(e)},e))})}var jx=`high`,Mx=`normal`,Nx=(e=[])=>({level:e.includes(`high`)?jx:e.length?Mx:!1,weight:Math.min(4,e.length)}),Px=e=>Array(Math.min(e,4)).fill(Mx),Fx=e=>e??!0,Ix={speedUp:[`autoGlobalTickspeed`,`autoGlobalTickspeedEnabled`],scaleUp:[`autoScaleUp`,`autoScaleUpEnabled`],overclock:[`autoOverclock`,`autoOverclockEnabled`],purge:[`autoPurge`,`autoPurgeEnabled`]},Lx=(e,t)=>{let[n,r]=Ix[t];return Fx(e[r])&&(t===`purge`?e[n]!=null:!!e[n])},Rx=(e,t,n)=>e?.[n]!=null&&Fx(t?.[n]),zx=e=>{if(Dl(e))return[];let t=Ao(e),n=Ol(e);return q.filter(r=>{let i=po(e,r.id)??r;if(!n(i)||Rx(e.autobuyers,e.autobuyersEnabled,i.id))return!1;let a=e.purchaseLevelProgress?.[i.id]??0,o=Math.max(0,t-a);return o>0&&Fo(i,e.purchaseLevels?.[i.id]??1,t,a,ru(e,i),o)>=o})},Bx=e=>!Dl(e)&&!Lx(e,`speedUp`)&&!so(e,`clockSpeedDisabled`)&&Jo(e)&&Ko(e),Vx=e=>{if(Dl(e)||Lx(e,`scaleUp`))return!1;let t=il(e);return Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=al(e)},Hx=e=>{if(Dl(e)||Lx(e,`overclock`)||so(e,`overclockDisabled`))return!1;let t=ho(e);return Ol(e)(t)?Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=ol(e):!1},Ux=e=>!Lx(e,`purge`)&&(e.resources?.base??0)>=vo(e),Wx=e=>[...Px(zx(e).length),Ux(e)&&(Dl(e)?`high`:`normal`),Bx(e)&&`normal`,Vx(e)&&`normal`,Hx(e)&&`normal`].filter(Boolean),Gx=e=>{let t=e.intro??{},n=t.bits??0,r=b_(e);if(!t.byteCreated)return!r.compile&&n>=8?[jx]:[];let i=[],a=!r.capacity&&Ud(e)&&n>=t.capacity,o=!r.bitrate&&Gd(e)&&n>=Wd(t),s=n>=t.capacity&&!Zf(e);return a&&i.push(s?jx:Mx),o&&i.push(s&&!a?jx:Mx),!r.provision&&!t.diskBuildQueued&&!If(e)&&rp(e)&&i.push(Mx),Lf(e)&&i.push(Mx),i},Kx=e=>{if(!gh(e)||!e.intro?.computeMergePageUnlocked)return[];let t=e.intro??{},n=[];return ti.forEach(({inputField:r,outputField:i,autoFlagField:a})=>{if(t[a])return;let o=t[r]??0,s=t[i]??0;o>=8&&(_h(e,a)<10||s<jm(e,i))&&n.push(Mx),s>=10&&n.push(Mx)}),n},qx=e=>Ms(e)?Bi.filter(t=>!Rx(e.computeFlopsAutobuyers,e.computeFlopsAutobuyersEnabled,t.id)&&Ls(e,t.id)):[],Jx=[`speedUp`,`scaleUp`,`restage`,`overclock`,`purge`],Yx=e=>{if((e.purge?.count??0)<1||Dl(e))return 0;let t=e.purge?.points??0,n=Jx.filter(n=>{if(!o_(e,n)||bo(e,`global`,n))return!1;let r=e.automationIntervalLevels?.[n]??0;return r<n_(n)&&t>=i_(n,r)}).length;for(let{id:r}of q){let i=e.autobuyerIntervalLevels?.[r]??0;e.autobuyers?.[r]!=null&&!bo(e,`tierAutobuyer`,r)&&i<Yg(r)&&t>=Qg(i,r)&&n++;let a=e.tierTickspeedIntervalLevels?.[r]??0;e.tierTickspeedAutobuyer?.[r]&&!bo(e,`tierTickspeed`,r)&&a<c_()&&t>=u_(a,r)&&n++}return n},Xx=e=>{if((e.purge?.count??0)<1)return 0;let t=e.purge?.points??0,n=ks(Es(e));return[t>=Vl(e.prestigeDoublePpLevel??0),!e.prestigeSpeedBonusUnlocked&&t>=1,!e.cacheWarmUnlocked&&t>=20,xs(e),hs(e),n!==null&&t>=n,!e.playtimeBonusUnlocked&&t>=100].filter(Boolean).length},Zx=e=>e.era?.count>0||e.eons?.balance>0?[!(e.eonsUpgrades?.autoHyperscalerUnlocked&&Fx(e.eonsUpgrades.autoHyperscalerEnabled))&&Ys(e),nc(e),...Object.keys(Ji).map(t=>ec(e,t))].filter(Boolean).length:0,Qx=e=>Yx(e)>0,$x=e=>Xx(e)>0,e5=(e,t)=>Nx([e,t].filter(Boolean)).level,t5=(e,t)=>{let n=!1,r=0;for(let i of new Set(t)){let t=e[i];t?.level&&(n=e5(n,t.level),r+=t.weight)}return{level:n,weight:Math.min(4,r)}},n5=(e,t)=>Xm(e,t)?{kind:`flush`,level:jx}:Bm(e,t)?{kind:`buy`,level:Mx}:ph(e,t)&&!qm(e,t)&&!Vm(e,t)?{kind:`scale`,level:Mx}:null,r5=e=>Nx(Array.from({length:ed(e)},(t,n)=>n5(e,n+1)?.level).filter(Boolean)),i5=e=>({automation:Nx(Px(Yx(e))),prestige:Nx(Px(Xx(e)))}),a5=(e,t=Date.now())=>({game:Nx(Wx(e)),foundry:Nx(Gx(e)),boosters:Nx(Kx(e)),compute:Nx(Px(qx(e).length)),hyperscale:Nx([...Px(Zx(e)),...Ks(e)?[Mx]:[]]),perks:Nx(Px(Yx(e)+Xx(e))),arena:Nx(Px(Y3(e,t))),settings:Nx([])}),o5=Ln`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.86); opacity: 0.85; }
`,s5=(e,t)=>(e===`high`?[0,10,11,12,12]:[0,4,6,8,10])[t],c5=K.span`
  background: ${e=>e.$emphasis===`high`?e.$dark?`#ff8b42`:`#bf4b00`:e.theme.color.good};
  border-radius: 50%;
  display: block;
  position: absolute;
  right: ${e=>e.$header?`0`:`0.22rem`};
  top: ${e=>e.$header?`0`:`0.18rem`};
  pointer-events: none;
  height: ${e=>s5(e.$emphasis,e.$weight)}px;
  width: ${e=>s5(e.$emphasis,e.$weight)}px;

  ${e=>e.$emphasis===`high`&&G`
    box-shadow: 0 0 0 2px ${e.theme.color.surfaceRaised};
    animation: ${o5} 1.4s ease-in-out infinite;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `}
`,l5=K.header`
  align-items: center;
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  text-align: center;
  width: 100%;
`,u5=Yi`
  color: ${e=>e.theme.game.heading};
  letter-spacing: 0.08em;
  text-shadow: 0 2px 0 ${e=>e.theme.game.depth}, 0 0 14px color-mix(in srgb, ${e=>e.theme.game.glow} 55%, transparent);
  text-transform: uppercase;

  &::after {
    background: linear-gradient(90deg, transparent, ${e=>e.theme.game.frame}, ${e=>e.theme.game.glow}, ${e=>e.theme.game.frame}, transparent);
    border-radius: 2px;
    content: '';
    display: block;
    height: 3px;
    margin: 0.35rem auto 0.15rem;
    width: min(14rem, 70%);
  }
`,d5=K.h1`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  ${u5}
`,f5=K.div`
  align-items: center;
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 44px;
  width: 100%;

  > h1 { grid-column: 2; grid-row: 1; }
`,p5=K.button`
  appearance: none;
  position: relative;
  background: transparent;
  border: 0;
  border-radius: 0.7rem;
  color: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font: inherit;
  grid-column: ${e=>e.$previous?1:3};
  grid-row: 1;
  height: 44px;
  padding: 0;
  width: 44px;

  [data-page-neighbor-icon] { opacity: 0.75; }
  &:hover [data-page-neighbor-icon], &:focus-visible [data-page-neighbor-icon] { opacity: 1; }
  [data-swipe-icon-hidden] { visibility: hidden; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,m5=K.span`
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  flex: 0 0 6px;
  height: 6px;
  opacity: 0.55;
  transform: rotate(${e=>e.$previous?`135deg`:`-45deg`});
`,h5=K.span`
  font-size: 0.82em;
  margin-inline-end: 0.36em;
  vertical-align: 0.04em;
  &[data-swipe-icon-hidden] { visibility: hidden; }
`,g5=K.span`
  display: inline-block;
  position: relative;
  & > [data-nav-attention] { right: .1em; top: -.15em; }
`,_5=K(c5)`
  &[data-swipe-attention-hidden] { visibility: hidden; }
`,v5=({signal:e})=>{let t=Cn();return e?.level?(0,J.jsx)(_5,{$header:!0,$dark:t.mode===`dark`,$emphasis:e.level,$weight:e.weight,"data-nav-attention":!0,"aria-hidden":`true`}):null},y5=K.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 0.25rem;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
  &:focus-visible { outline: 2px solid currentColor; }
`,b5=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
  margin: 0;
`,x5=(0,W.createContext)(!1),S5=(0,W.createContext)(void 0),C5=(0,W.createContext)(null),w5=({page:e,previous:t=!1,onNavigate:n,attention:r})=>{if(!e?.icon)return null;let i=e.title??e.label;return(0,J.jsxs)(p5,{$previous:t,"aria-label":`${t?`Previous`:`Next`} screen: ${i}`,"data-page-neighbor":t?`previous`:`next`,"aria-description":r?.level?`Action available on a screen to the ${t?`left`:`right`}`:void 0,onClick:n?e=>n(t?-1:1,e.detail===0?e.currentTarget:null):void 0,title:i,type:`button`,children:[t&&(0,J.jsx)(m5,{$previous:!0,"aria-hidden":`true`,"data-page-neighbor-chevron":``}),(0,J.jsx)(`span`,{"aria-hidden":`true`,"data-page-neighbor-icon":``,children:e.icon}),(0,J.jsx)(v5,{signal:r}),!t&&(0,J.jsx)(m5,{"aria-hidden":`true`,"data-page-neighbor-chevron":``})]})},T5=({title:e,icon:t,hidden:n=!1,children:r,iconAction:i})=>{let a=(0,W.useContext)(x5),o=(0,W.useContext)(S5),s=(0,W.useContext)(C5),c=(0,W.useRef)(null),l=s?.focusSource,u=s?.clearFocus;(0,W.useLayoutEffect)(()=>{l&&c.current&&((document.activeElement===document.body||document.activeElement===l)&&c.current.focus({preventScroll:!0}),u?.())},[l,u]);let d=t??o;if(a)return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ha,{as:`h2`,children:e}),r&&(0,J.jsx)(l5,{children:r})]});if(n&&!o)return(0,J.jsx)(ha,{as:`h1`,children:e});let f=d&&(0,J.jsxs)(g5,{"aria-hidden":`true`,"data-page-title-glyph":``,children:[(0,J.jsx)(h5,{"data-page-title-icon":``,children:d}),(0,J.jsx)(v5,{signal:s?.currentAttention})]}),p=(0,J.jsxs)(d5,{ref:c,"aria-description":s?.currentAttention?.level?`Action available on this screen`:void 0,"aria-label":i?e:void 0,tabIndex:s?-1:void 0,children:[f&&(i?(0,J.jsx)(y5,{type:`button`,"aria-label":i.label,onClick:i.activate,children:f}):f),e]});return(0,J.jsxs)(l5,{children:[s?.previous?.icon||s?.next?.icon?(0,J.jsxs)(f5,{children:[(0,J.jsx)(w5,{page:s.previous,previous:!0,onNavigate:s.onNavigate,attention:s.previousAttention}),p,(0,J.jsx)(w5,{page:s.next,onNavigate:s.onNavigate,attention:s.nextAttention})]}):p,r]})},E5=`1.5rem`,D5=K.div`
  box-sizing: border-box;
  display: flex;
  gap: 0.5rem;
  margin: -4px;
  padding: 4px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  position: relative;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  width: calc(100% + 8px);
  ${({$fadeStart:e,$fadeEnd:t})=>{if(!e&&!t)return null;let n=`linear-gradient(to right, ${e?`transparent, #000 ${E5}`:`#000`}, ${t?`#000 calc(100% - ${E5}), transparent`:`#000`})`;return G`
    mask-image: ${n};
    -webkit-mask-image: ${n};
  `}}

  &::-webkit-scrollbar {
    display: none;
  }
`,O5=K(Y)`
  flex: 1 0 auto;
  font-size: 0.95rem;
  gap: 0.4rem;
  padding-inline: 0.9rem;
  position: relative;
  scroll-snap-align: center;
  white-space: nowrap;
`,k5=()=>typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,A5=({label:e,tabs:t,value:n,onChange:r,panelId:i})=>{let a=(0,W.useRef)([]),o=(0,W.useRef)(null),[s,c]=(0,W.useState)({start:!1,end:!1}),l=t.findIndex(e=>e.id===n);(0,W.useLayoutEffect)(()=>{let e=o.current;if(!e)return;let t=()=>{let t=e.scrollWidth-e.clientWidth,n=t>1&&e.scrollLeft>1,r=t>1&&e.scrollLeft<t-1;c(e=>e.start===n&&e.end===r?e:{start:n,end:r})};t(),e.addEventListener(`scroll`,t,{passive:!0});let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let e of a.current)e&&n?.observe(e);return()=>{e.removeEventListener(`scroll`,t),n?.disconnect()}},[t.length]);let u=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>{let e=o.current,t=a.current[l];if(!e||!t||e.scrollWidth<=e.clientWidth)return;let n=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,r=u.current&&!k5()?`smooth`:`auto`;u.current=!0,typeof e.scrollTo==`function`?e.scrollTo({left:n,behavior:r}):e.scrollLeft=n},[l,t.length]);let d=(e,n)=>{let i=t.length-1,o={ArrowLeft:n===0?i:n-1,ArrowRight:n===i?0:n+1,Home:0,End:i}[e.key];Number.isInteger(o)&&(e.preventDefault(),a.current[o]?.focus(),r(t[o].id))};return(0,J.jsx)(D5,{ref:o,$fadeEnd:s.end,$fadeStart:s.start,role:`tablist`,"aria-label":e,children:t.map((e,t)=>{let o=e.id===n;return(0,J.jsxs)(O5,{ref:e=>{a.current[t]=e},"aria-controls":i,"aria-describedby":e.describedBy,"aria-label":e.ariaLabel,"aria-selected":o,id:e.tabId,onClick:()=>r(e.id),onKeyDown:e=>d(e,t),role:`tab`,tabIndex:o?0:-1,title:e.title,type:`button`,variant:o?`plain`:`neutral`,children:[e.icon&&(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.label,e.adornment]},e.id)})})},j5=K.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-inline: auto;
  padding-top: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)));
  width: min(880px, calc(100% - 2rem));
`,M5=K.div`
  ${e=>e.$grouped&&G`
    /* The shared title already owns the top safe-area inset. Custom page
       wrappers can consume the same content gap without adding it again. */
    --tens-grouped-page-gap: ${e.$compact?`0.65rem`:`0.85rem`};
    /* A page inside a SidePanelLayout keeps its <main> two wrappers down. */
    > main,
    > [data-side-panel] > [data-side-panel-main] > main { padding-top: var(--tens-grouped-page-gap); }
  `}
`,N5=[{id:`achievements`,icon:`⭐`,label:`Achievements`},{id:`milestones`,icon:`🚩`,label:`Milestones`},{id:`darkweb`,icon:`🧅`,label:`Dark web`}],P5=e=>N5.filter(t=>t.id!==`darkweb`||e),F5=e=>N5.some(t=>t.id===e),I5=({group:e,currentPage:t,onNavigate:n,wideProgress:r,showDarkWeb:i,titleIconAction:a,titleOverride:o,children:s})=>{let c=(0,W.useId)(),l=(0,W.useContext)(C5),u=`${c}-panel`,d=r&&cr.enabled,f=e?.pages.length>1,p=f||d,m=e?.pages.find(e=>e.id===t),h=o??m?.title??m?.label??`Progress`,g=d?P5(i).map(e=>({...e,tabId:`${c}-${e.id}`,ariaLabel:`open ${e.id}`})):[],_=m?.icon??(l?g.find(e=>e.id===t)?.icon:void 0);return(0,J.jsxs)(J.Fragment,{children:[p&&(0,J.jsxs)(j5,{children:[(0,J.jsx)(T5,{icon:_,iconAction:a,title:h}),d&&(0,J.jsx)(A5,{label:`progress views`,onChange:n,panelId:u,tabs:g,value:t})]}),(0,J.jsx)(M5,{$compact:f,$grouped:p,role:d?`tabpanel`:void 0,id:d?u:void 0,"aria-labelledby":d?`${c}-${t}`:void 0,tabIndex:d?0:void 0,children:(0,J.jsx)(x5.Provider,{value:p,children:(0,J.jsx)(S5.Provider,{value:m?.icon,children:s})})})]})},L5={page:`#241539`,surface:`#201631`,surfaceRaised:`#2d1e46`,surfaceSunken:`#32224e`,border:`#50386e`,borderStrong:`#715391`,text:`#ece8ff`,textMuted:`#c3b4dd`,textFaint:`#a99ac4`,accent:`#c9aaff`,warn:`#c9aaff`,good:`#7ee0a3`},R5=`linear-gradient(145deg, #372052 0, ${L5.page} 28rem)`,z5=e=>({...e,game:null,color:{...e.color,...L5}}),B5=e=>({...z5(e),font:{...e.font,display:e.font.mono,body:e.font.mono}}),V5=({frame:e,heading:t,pattern:n=`grid`})=>{let r=`color-mix(in srgb, ${e} 7%, transparent)`;if(n===`none`)return``;if(n===`scanlines`)return`repeating-linear-gradient(transparent 0 2px, color-mix(in srgb, ${e} 9%, transparent) 2px 3px) fixed,`;if(n===`dots`)return`radial-gradient(circle, color-mix(in srgb, ${e} 16%, transparent) 1px, transparent 1.5px) 0 0 / 24px 24px fixed,`;if(n===`stripes`)return`repeating-linear-gradient(135deg, color-mix(in srgb, ${e} 8%, transparent) 0 12px, transparent 12px 24px) fixed,`;if(n===`bubbles`){let t=`color-mix(in srgb, ${e} 18%, transparent)`;return`radial-gradient(circle, transparent 5px, ${t} 5.5px 6.5px, transparent 7px) 0 0 / 56px 56px fixed,
        radial-gradient(circle, transparent 2.5px, ${t} 3px 3.8px, transparent 4.3px) 28px 30px / 56px 56px fixed,`}if(n===`chips`){let e=`color-mix(in srgb, ${t} 16%, transparent)`;return`radial-gradient(3px 2px, ${e} 90%, transparent) 0 0 / 40px 40px fixed,
        radial-gradient(2px 3px, ${e} 90%, transparent) 20px 26px / 40px 40px fixed,`}return`linear-gradient(transparent 31px, ${r} 32px) 0 0 / 100% 32px fixed,
        linear-gradient(90deg, transparent 31px, ${r} 32px) 0 0 / 32px 100% fixed,`},H5=Pn`
  * {
    box-sizing: border-box;
  }

  body {
    /* iPhone titles leave 6px of breathing room below the full system inset. */
    ${e=>e.$iPhone&&`--tens-phone-page-top: calc(env(safe-area-inset-top, 0px) + .375rem);`}
    margin: 0;
    font-family: ${e=>e.theme.font.body};
    font-variant-numeric: ${e=>e.theme.type.numeric};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${e=>e.$darkWeb?L5.page:e.theme.color.page};
    color: ${e=>e.theme.color.text};
  }

  ${e=>!e.$darkWeb&&e.theme.game&&`
    body {
      background:
        radial-gradient(120% 60% at 50% 0%, ${e.theme.game.backdrop[0]} 0%, transparent 70%) fixed,
        ${V5(e.theme.game)}
        ${e.theme.game.backdrop[1]};
    }
  `}

  ${e=>e.$foldSingle&&`
    html { background: ${e.$darkWeb?L5.page:e.theme.color.page}; }
    body {
      /*
       * The physical left panel is the one with navigation. Give the shell
       * and body portals the same containing block so fixed HUD and overlays
       * stay on that panel, even with compact/bottom navigation.
       */
      --tens-fixed-width: var(--tens-primary-segment-width);
      width: var(--tens-fixed-width);
      height: 100dvh;
      overflow: hidden;
      contain: layout paint;
    }

  `}

  ${e=>e.$maskedHinge&&`
    body { --tens-primary-segment-width: env(viewport-segment-right 0 0, 100vw); }

    /* Keep the full input-blocking scrim; shift only its content area. The
       percentage uses the fixed containing block, already segment-width in
       the unpaired layout. Anchored, non-modal dialog popovers never opt in. */
    body :is([data-modal-viewport], [data-toast-viewport]) {
      padding-right: calc(var(--tens-modal-inline-padding, 1rem) + max(0px, calc(100% - var(--tens-primary-segment-width))));
    }

    body [data-notice-center] {
      inset-inline: auto;
      left: min(50%, calc(var(--tens-primary-segment-width) / 2));
      max-width: calc(var(--tens-primary-segment-width) - 2rem);
    }

    /* Keep viewport-centered top-layer dialogs on the primary side even when both panes remain visible. */
    body dialog:modal {
      right: calc(100vw - var(--tens-primary-segment-width));
      max-width: calc(var(--tens-primary-segment-width) - 2rem);
      margin-left: auto;
      margin-right: auto;
    }
  `}

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
`,U5=({width:e,height:t})=>!(t>=r2.minHeight)||!(e>=r2.medium)?`compact`:e<r2.expanded?`medium`:e<r2.wide?`expanded`:`wide`;r2.medium,r2.expanded,r2.wide;var W5={layoutClass:`compact`,width:0,height:0},G5=()=>{if(typeof window>`u`)return null;let e=window.visualViewport,t=Math.round(window.innerWidth||e?.width||0),n=Math.round(window.innerHeight||e?.height||0);return t>0&&n>0?{width:t,height:n}:null},K5=()=>{let e=G5();return e?{...e,layoutClass:U5(e)}:W5},q5=()=>{let[e,t]=(0,W.useState)(K5);return(0,W.useEffect)(()=>{if(typeof window>`u`)return;let e=null,n=window.requestAnimationFrame??(e=>setTimeout(e,16)),r=window.cancelAnimationFrame??clearTimeout,i=()=>{e=null;let n=K5();t(e=>e.width===n.width&&e.height===n.height&&e.layoutClass===n.layoutClass?e:n)},a=()=>{e===null&&(e=n(i))};window.addEventListener(`resize`,a),window.addEventListener(`orientationchange`,a);let o=window.visualViewport;return o?.addEventListener(`resize`,a),a(),()=>{window.removeEventListener(`resize`,a),window.removeEventListener(`orientationchange`,a),o?.removeEventListener(`resize`,a),e!==null&&r(e)}},[]),e};(0,W.createContext)(W5);var J5=()=>typeof window>`u`||typeof window.matchMedia!=`function`?m2:window.matchMedia(`(prefers-color-scheme: light)`).matches?`light`:`dark`,Y5=e=>e===`light`||e===`dark`?e:J5(),X5=({mode:e=m2,themeStyle:t=d2,children:n})=>(0,J.jsx)(wn,{theme:_2[`${t}:${e}`]??g2[e]??g2.dark,children:n}),Z5=`dialog, [role="dialog"], [role="alertdialog"]`,Q5=`dialog[open], [role="dialog"][aria-modal="true"], [role="alertdialog"]`,$5=({enabled:e,width:t,viewport:n})=>!!e&&n.width>n.height&&t>=832,e7=(0,W.createContext)(null),t7=(e,t)=>{let[n,r]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let n=e.current?.parentElement;if(!t||!n){r(0);return}let i=()=>r(Math.round(n.getBoundingClientRect().width));if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},n7=(e,t)=>{let[n,r]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let n=e.current?.parentElement;for(;n&&n!==document.body&&!/(auto|scroll)/.test(getComputedStyle(n).overflowY);)n=n.parentElement;if(!t||!n||n===document.body){r(0);return}let i=()=>r(n.clientHeight);if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},r7=K.div`
  ${e=>!e.$wide&&G`display: contents;`}
  ${e=>e.$wide&&G`
    display: grid;
    grid-template-columns: minmax(18rem, ${e.$mainWidth}) minmax(0, 40rem);
    justify-content: center;
    align-items: start;
    column-gap: 1.5rem;
    padding-inline: 1.5rem;

    > [data-side-panel-main] > * {
      width: 100%;
    }
  `}
`,i7=K.div`
  grid-column: 1 / -1;
  display: grid;
  /* Same columns as the page and the panel below, so a pair lines up over them. */
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-columns: subgrid;
  align-items: start;
  row-gap: 0.8rem;
  /* The Frame's gap: subgrid inherits it, the fallback columns need it. */
  column-gap: 1.5rem;
  padding-top: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))));

  &:empty {
    display: none;
  }

  > * > * {
    grid-column: 1 / -1;
    min-width: 0;
  }

  > * > [data-side-panel-top-pair] {
    grid-column: auto;
  }

  /* The row above already clears the top of the screen. (The sticky panel keeps its own inset.) */
  &:not(:empty) ~ [data-side-panel-main] > * {
    padding-top: 0.8rem;
  }
`,a7=K.div`
  ${e=>!e.$wide&&G`display: contents;`}
`,o7=K.aside`
  position: sticky;
  top: 0;
  max-height: 100dvh;
  overflow: auto;
  overscroll-behavior: contain;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,s7=K.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,c7=K.div`
  align-items: center;
  border-bottom: 1px solid ${e=>e.theme.color.border};
  display: flex;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.35rem 0.4rem 0.35rem 0.85rem;

  h2 {
    flex: 1;
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
    min-width: 0;
    outline: none;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,l7=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  padding: 1.25rem 0.85rem;
  text-align: center;
`,u7=({enabled:e,label:t,placeholder:n,closable:r=!0,defaultId:i=null,preferDefault:a=!1,requestedId:o=null,mainWidth:s=`27rem`,bare:c=!1,children:l})=>{let u=(0,W.useRef)(null),d=q5(),f=$5({enabled:e,width:t7(u,e),viewport:d}),p=n7(u,f),m=(0,W.useId)(),h=(0,W.useId)(),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),[b,x]=(0,W.useState)(null),[S,C]=(0,W.useState)(!1),w=(0,W.useRef)([]),[T,E]=(0,W.useState)(0),D=(0,W.useRef)([]),O=(0,W.useRef)(null),k=(0,W.useRef)(null),A=(0,W.useRef)(null),j=(0,W.useRef)(!1),M=(0,W.useCallback)((e,t)=>{let n=w.current.find(t=>t.id===e);return n?Object.assign(n,t):(w.current=[...w.current,{id:e,...t}],E(e=>e+1)),()=>{w.current=w.current.filter(t=>t.id!==e),D.current=D.current.filter(t=>t!==e),E(e=>e+1)}},[]),N=(0,W.useCallback)((e,t)=>{D.current=D.current.filter(t=>t!==e),t&&D.current.push(e)},[]),P=()=>{let e=w.current.map(e=>e.id);return(e.includes(i)?i:e[0])??null},[F,I]=(0,W.useState)(f);if(f!==F&&(I(f),f)){let e=w.current.map(e=>e.id),t=a&&e.includes(i)?i:[...D.current].reverse().find(t=>e.includes(t));O.current=null,x(t??P()),C(!1)}(0,W.useLayoutEffect)(()=>{if(!f)return;let e=w.current.map(e=>e.id),t=P();b!=null&&e.includes(b)||b==null&&S&&r||t!==b&&(O.current=null,x(t))},[f,b,S,r,i,T]),(0,W.useEffect)(()=>{j.current&&(j.current=!1,k.current?.focus({preventScroll:!0}))},[b]);let L=(0,W.useCallback)((e,t)=>{if(e==null){if(!r)return;x(null),C(!0)}else O.current=t??null,j.current=!!t,x(e),C(!1)},[r]);(0,W.useLayoutEffect)(()=>{f&&o&&w.current.some(e=>e.id===o)&&L(o)},[f,o,L]);let ee=(0,W.useCallback)(()=>{let e=[...u.current?.querySelectorAll(`[aria-expanded="true"]`)??[]].find(e=>e.getAttribute(`aria-controls`)===m),t=O.current?.isConnected?O.current:e;L(null),t?.focus({preventScroll:!0})},[L,m]),R=f&&r&&b!=null;(0,W.useEffect)(()=>{let e=A.current;if(!e||!R)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||e.target?.closest?.(Z5)||document.querySelector(Q5)||(e.preventDefault(),ee())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[R,ee]);let te=!!e,ne=(0,W.useMemo)(()=>({enabled:te,wide:f,selectedId:b,select:L,register:M,noteOpen:N,panelNode:g,topNode:v,panelId:m,closable:r}),[te,f,b,L,M,N,g,v,m,r]),re=w.current.find(e=>e.id===b);return(0,J.jsx)(e7.Provider,{value:ne,children:(0,J.jsxs)(r7,{$mainWidth:s,$wide:f,"data-side-panel":e?f?`wide`:`inline`:`off`,ref:u,children:[f&&(0,J.jsx)(i7,{"data-side-panel-top":!0,ref:y}),(0,J.jsx)(a7,{$wide:f,"data-side-panel-main":!0,children:l}),f&&(0,J.jsx)(o7,{"aria-labelledby":h,"data-no-view-swipe":!0,id:m,ref:A,style:p>0?{maxHeight:p}:void 0,children:(0,J.jsxs)(s7,{style:c?{display:`contents`}:void 0,children:[(0,J.jsxs)(c7,{style:c?{position:`absolute`,clipPath:`inset(50%)`,width:1,height:1,minHeight:0,padding:0,overflow:`hidden`}:void 0,children:[(0,J.jsx)(`h2`,{id:h,ref:k,tabIndex:-1,children:re?.title??t}),r&&re&&(0,J.jsx)(Y,{"aria-label":`Close ${re.title}`,onClick:ee,type:`button`,variant:`ghost`,children:`×`})]}),!re&&n&&(0,J.jsx)(l7,{children:n}),(0,J.jsx)(`div`,{"aria-label":t,ref:_,role:`group`})]})})]})})},d7=({show:e=!0,children:t})=>{let n=(0,W.useContext)(e7),r=(0,W.useRef)(null),[i]=(0,W.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),a=(0,W.useCallback)(e=>{r.current=e,e&&i&&!i.parentNode&&e.appendChild(i)},[i]);return(0,W.useEffect)(()=>()=>i?.remove(),[i]),(0,W.useLayoutEffect)(()=>{let t=n?.wide&&e&&n.topNode?n.topNode:r.current;if(!i||!t||i.parentNode===t)return;let a=i.contains(document.activeElement)?document.activeElement:null;t.appendChild(i),a&&document.activeElement!==a&&a.focus({preventScroll:!0})}),(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`div`,{"data-side-panel-top-slot":!0,ref:a,style:{display:`contents`}}),i&&(0,L1.createPortal)(t,i)]})},f7=()=>!!(0,W.useContext)(e7)?.wide,p7=()=>!!(0,W.useContext)(e7)?.enabled,m7=(e,{title:t,defaultOpen:n=!1,open:r,onOpenChange:i}={})=>{let a=(0,W.useContext)(e7),o=r!==void 0,[s,c]=(0,W.useState)(n),[l,u]=(0,W.useState)(null),d=l??(o?!!r:s),f=!!a?.wide,p=f&&a.selectedId===e,m=(0,W.useRef)(i);m.current=i;let h=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>a?.register(e,{title:t}),[a?.register,e,t]),(0,W.useLayoutEffect)(()=>{a?.noteOpen(e,d)},[a?.noteOpen,e,d]);let[g,_]=(0,W.useState)(f);if(f!==g&&(_(f),!f)){let t=!!a&&a.selectedId===e;o?u(t):c(t)}(0,W.useEffect)(()=>{l!=null&&(l===!!r?u(null):m.current?.(l,{byPlayer:!1}))},[l,r]);let v=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>{let t=r&&!v.current;v.current=r;let n=h.current;h.current=!1,o&&f&&(t&&!p?a.select(e):!!r!==p&&(v.current=p,m.current?.(p,{byPlayer:n})))});let[y]=(0,W.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),b=(0,W.useRef)(null),x=f?p:d,S=(0,W.useRef)(null);S.current=y?.contains(document.activeElement)?document.activeElement:null,(0,W.useEffect)(()=>()=>y?.remove(),[y]),(0,W.useLayoutEffect)(()=>{let e=f?a?.panelNode:b.current;if(!x||!y||!e||y.parentNode===e)return;let t=S.current;e.appendChild(y),t?.isConnected&&document.activeElement!==t&&t.focus({preventScroll:!0})});let C=t=>{h.current=!0,f?p?a.closable?a.select(null):(h.current=!1,o&&m.current?.(!0,{byPlayer:!0})):a.select(e,t?.currentTarget):o?m.current?.(!d,{byPlayer:!0}):c(e=>!e)};return{open:x,wide:f,toggle:C,show:e=>{x||C(e)},render:e=>(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`div`,{ref:b,style:{display:`contents`}}),x&&y&&(0,L1.createPortal)(e,y)]}),controls:f?a.panelId:void 0}},h7=({id:e,title:t,defaultOpen:n,open:r,onOpenChange:i,children:a})=>a(m7(e,{title:t,defaultOpen:n,open:r,onOpenChange:i})),g7=K.section`
  background: ${e=>e.$raised?e.theme.color.surfaceRaised:e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem 1rem;
  ${Zi}
`,_7=[],v7=e=>Array.from(e.querySelectorAll(`a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]`)).filter(e=>e.tabIndex>=0&&!e.matches(`:disabled`)&&!e.closest(`[hidden], [inert]`)&&e.getClientRects().length>0&&getComputedStyle(e).visibility!==`hidden`);function y7({active:e,modalRef:t,initialFocusRef:n,onEscape:r,remountKey:i}){let a=(0,W.useRef)(r);a.current=r,(0,W.useLayoutEffect)(()=>{let r=t.current;if(!e||!r)return;let i=r.ownerDocument,o=i.defaultView,s=i.activeElement,c=o?.CSS?.supports?.(`selector(:modal)`),l=()=>{if(_7.at(-1)!==r)return!1;let e=c&&i.activeElement?.closest(`dialog:modal`);return!e||e.contains(r)},u=()=>{let e=n?.current;(e&&r.contains(e)&&!e.matches(`:disabled`)?e:v7(r)[0]??r).focus()};_7.push(r),u();let d=e=>{l()&&!r.contains(e.target)&&u()},f=e=>{if(!l()||e.defaultPrevented)return;if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),a.current?.(e);return}if(e.key!==`Tab`)return;let t=v7(r),n=t[0],o=t.at(-1),s=i.activeElement;if(!n||!t.includes(s)||s===(e.shiftKey?n:o)){e.preventDefault();let t=e.shiftKey?o:n;t?t.focus():u()}};return i.addEventListener(`focusin`,d),o?.addEventListener(`keydown`,f,!0),()=>{let e=_7.at(-1)===r,t=_7.indexOf(r);t>=0&&_7.splice(t,1),i.removeEventListener(`focusin`,d),o?.removeEventListener(`keydown`,f,!0);let n=i.activeElement;e&&(n===i.body||r.contains(n))&&s?.isConnected&&!s.matches(`:disabled`)&&!s.closest(`[hidden], [inert]`)&&s.focus({preventScroll:!0})}},[e,n,t,i])}var b7=`tens:confirm-cancelled`,x7=()=>window.dispatchEvent(new Event(b7)),S7=(e,t)=>{t&&x7(),e?.()},C7=()=>{if(typeof window>`u`||window.confirm.tensTracked)return;let e=window.confirm.bind(window),t=t=>{let n=e(t);return n||x7(),n};t.tensTracked=!0,window.confirm=t},w7=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 950;
  ${e=>e.$prestige&&G`
    backdrop-filter: blur(6px);
    background: rgba(0, 0, 0, 0.78);
    z-index: 1000;
  `}
`,T7=K(g7)`
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.md};
  max-height: 100%;
  max-width: 26rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
  ${e=>e.$compactReset&&G`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.border};
    box-shadow: none;
    gap: ${e=>e.theme.space.sm};
    max-width: 22rem;
    padding: ${e=>e.theme.space.lg};
  `}
  ${e=>e.$prestige&&G`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.borderStrong};
    border-top: 4px solid ${e=>e.theme.color.warn};
    border-radius: ${e=>e.theme.radius.lg};
    box-shadow: ${e=>e.theme.shadow.md};
    gap: ${e=>e.theme.space.md};
    max-width: 24rem;
    padding: ${e=>e.theme.space.xl} ${e=>e.theme.space.lg} ${e=>e.theme.space.lg};
    ${Yi`
      box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 0 3px color-mix(in srgb, ${e=>e.theme.color.warn} 25%, transparent), 0 12px 32px ${e=>e.theme.game.depth};
    `}
  `}
`,E7=K.header`
  display: flex;
  flex-direction: column;
  flex: 0 0 auto;
  gap: ${e=>e.theme.space.xs};
  color: ${e=>e.theme.color.textMuted};

  .icon {
    font-size: ${e=>e.theme.type.scale.hero.size};
    line-height: 1;
  }

  p { margin: 0; }
`,D7=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  flex: 0 0 auto;
  margin: 0;
  overflow-wrap: anywhere;
  ${e=>e.$compactReset&&G`
    text-align: start;
    font-family: inherit;
  `}
  ${e=>e.$prestige&&G`
    color: ${e=>e.theme.color.warn};
    font-size: ${e=>e.theme.type.scale.xl.size};
    font-weight: 700;
    line-height: ${e=>e.theme.type.scale.xl.lineHeight};
  `}
`,O7=K.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  margin: 0;
  min-height: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: left;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -2px;
  }

  p {
    margin: 0;
  }
`,k7=K.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: center;
  width: 100%;

  > button {
    flex: 1 1 8rem;
    min-width: 44px;
    min-height: 44px;
    white-space: normal;
  }

  ${e=>e.$compactReset&&G`
    > button { flex-basis: 6.5rem; }
  `}

  ${e=>e.$prestige&&G`
    flex-direction: column;
    > button { flex: 0 0 auto; width: 100%; }
  `}
`,A7=({open:e,title:t,children:n,confirmLabel:r=`Confirm`,cancelLabel:i=`Cancel`,confirmVariant:a=`prestige`,onConfirm:o,confirmDisabled:s=!1,cancelDisabled:c=!1,dismissible:l=!0,trackCancellation:u=!0,onCancel:d,ariaLabel:f,prestige:p=!1,compactReset:m=!1,titleIcon:h,subtitle:g})=>{let _=()=>{l&&!c&&S7(d,u)},v=(0,W.useRef)(null),y=(0,W.useRef)(null),b=(0,W.useRef)(null),x=(0,W.useRef)(null),S=(0,W.useId)(),C=p7(),w=(0,W.useRef)(!1),T=e&&(w.current||C);if(w.current=T,(0,W.useLayoutEffect)(()=>{if(!e||!x.current)return;let t=x.current,n=()=>{t.tabIndex=t.scrollHeight>t.clientHeight?0:-1};n();let r=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return r?.observe(t),()=>r?.disconnect()},[e,T]),y7({active:e,modalRef:b,initialFocusRef:l?v:y,remountKey:T,onEscape:_}),!e)return null;let E=(0,J.jsx)(Y,{type:`button`,variant:a,"aria-label":r,disabled:s,onClick:o,children:r}),D=(0,J.jsx)(Y,{ref:v,type:`button`,variant:`neutral`,"aria-label":i,disabled:c,onClick:_,children:i}),O=(0,J.jsx)(w7,{ref:b,"data-modal-viewport":!0,$prestige:p,tabIndex:-1,role:`dialog`,"aria-modal":`true`,"aria-labelledby":p&&f?void 0:S,"aria-label":f??t,onClick:e=>{e.target===e.currentTarget&&_()},children:(0,J.jsxs)(T7,{$raised:!0,$prestige:p,$compactReset:m,children:[p?(0,J.jsxs)(E7,{children:[h&&(0,J.jsx)(`div`,{className:`icon`,"aria-hidden":`true`,children:h}),(0,J.jsx)(D7,{id:S,ref:y,tabIndex:-1,$prestige:!0,children:t}),g&&(0,J.jsx)(`p`,{children:g})]}):(0,J.jsx)(D7,{id:S,ref:y,tabIndex:-1,$compactReset:m,children:t}),(0,J.jsx)(O7,{ref:x,tabIndex:-1,"aria-label":l?`Confirmation details`:`Reset details`,children:n}),(0,J.jsx)(k7,{$prestige:p,$compactReset:m,children:l?p?(0,J.jsxs)(J.Fragment,{children:[E,D]}):(0,J.jsxs)(J.Fragment,{children:[D,E]}):E})]})});return T?(0,L1.createPortal)(O,document.body):O},j7=`tens_reset_confirmations_v1`,M7=Object.freeze(Object.fromEntries([...[`purge`,`overclock`,`restage`,`reboot`,`restart`,`reformat`,`compactPool`,`scaleOut`].map(e=>[e,10]),...q.map(({id:e,symbol:t})=>[`scaleUp:${e}`,t===`QB`?20:10])])),N7=new Map,P7=e=>{let t={},n;try{n=e??globalThis.localStorage;let r=JSON.parse(n?.getItem(`tens_reset_confirmations_v1`)??`{}`);r&&typeof r==`object`&&!Array.isArray(r)&&(t=r)}catch{}return{store:n,counts:t}},F7=(e,t,n,r)=>{let i=Object.hasOwn(e,t)?e[t]:0;return Math.max(Number.isInteger(i)&&i>=0?Math.min(i,n):0,r?0:N7.get(t)??0)};function I7(e){let t=Object.hasOwn(M7,e)?M7[e]:0;return t?t-F7(P7().counts,e,t):0}function L7(e,t,n,{deferLast:r=!1}={}){if(t||!Object.hasOwn(M7,e))return null;let i=M7[e],{store:a,counts:o}=P7(n),s=F7(o,e,i,n);if(s>=i)return null;if(r&&s===i-1)return 0;try{if(!a)throw Error(`No local storage`);a.setItem(j7,JSON.stringify({...o,[e]:s+1})),n||N7.delete(e)}catch{n||N7.set(e,s+1)}return i-s-1}var R7=K.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  margin: 0;
  text-align: start;

  > .gain { grid-column: 1 / -1; }
  dt { font-weight: 700; }
  .symbol { margin-inline-end: 0.35em; }
  .gain dt, .keep dt { color: ${({theme:e})=>e.color.good}; }
  .lose dt { color: ${({theme:e})=>e.color.warn}; }
  dd { margin: 0.25rem 0 0; overflow-wrap: anywhere; }
  ul { display: grid; gap: 0.28rem; margin: 0; padding: 0; list-style: none; }
  .note { grid-column: 1 / -1; color: ${({theme:e})=>e.color.textMuted}; }
  > .disclosure {
    grid-column: 1 / -1;
    padding: 0;
    border: 0;
    background: none;
    text-align: center;
  }
  .disclosure dt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

  ${e=>!e.$prestige&&G`
    row-gap: ${e=>e.theme.space.sm};
    column-gap: ${e=>e.theme.space.md};
    font-size: ${e=>e.theme.type.scale.sm.size};

    .gain {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.2em 0.55em;
      padding: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
      border-bottom: 1px solid ${e=>e.theme.color.border};
    }
    .gain dd { margin: 0; flex: 1 1 10em; }
    dd { color: ${e=>e.theme.color.text}; }
    .note dd { color: inherit; }
  `}

  ${e=>e.$prestige&&G`
    border-top: 1px solid ${e=>e.theme.color.border};
    column-gap: ${e=>e.theme.space.sm};
    padding-top: ${e=>e.theme.space.sm};

    > div {
      padding: 0.2rem 0.45rem;
      border: 0;
      background: none;
      border-radius: 0;
    }
    dt {
      color: ${e=>e.theme.color.textMuted};
      font-size: ${e=>e.theme.type.scale.xs.size};
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    dd { color: ${e=>e.theme.color.text}; font-size: ${e=>e.theme.type.scale.sm.size}; }
  `}
`,z7=K.button`
  grid-column: 1 / -1;
  justify-self: center;
  min-height: 44px;
  padding: 0 0.7rem;
  border: 0;
  border-radius: 0.4rem;
  background: transparent;
  color: ${e=>e.theme.color.text};
  font: inherit;
  font-size: ${e=>e.theme.type.scale.sm.size};
  text-decoration: underline;
  cursor: pointer;
`,B7=K.div`
  padding: 0.15rem 0;
  color: ${e=>e.theme.color.warn};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-variant-numeric: ${e=>e.theme.type.numeric};
  font-weight: 700;
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  text-align: center;
  overflow-wrap: anywhere;

  ul { display: grid; gap: 0.2rem; margin: 0; padding: 0; list-style: none; }
  li + li { font-size: ${e=>e.theme.type.scale.sm.size}; line-height: 1.3; }
  .label { color: ${e=>e.theme.color.textMuted}; font-size: 0.78rem; letter-spacing: 0.06em; text-transform: uppercase; }
`,V7=Ln`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.68; }
`,H7=K.div`
  color: ${({theme:e,$final:t})=>t?e.color.warn:e.color.textMuted};
  margin: 0.65rem 0 0;
  font-size: 0.8rem;
  text-align: ${e=>e.$prestige?`center`:`start`};
  p { margin: 0; }
  p + p { margin-top: 0.16rem; }
  ${e=>e.$final&&G`
    font-weight: 700;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${V7} 560ms ease-in-out 1;
    }
  `}
`;function U7({items:e}){return(0,J.jsx)(`ul`,{role:`list`,"aria-label":`Gain`,children:[e].flat().map(e=>(0,J.jsx)(`li`,{children:e},e))})}function W7({label:e,symbol:t,items:n,listId:r}){return(0,J.jsxs)(`div`,{className:e.toLowerCase(),children:[(0,J.jsxs)(`dt`,{children:[(0,J.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:t}),(0,J.jsx)(`span`,{children:e})]}),(0,J.jsx)(`dd`,{children:(0,J.jsx)(`ul`,{id:r,role:`list`,"aria-label":e,children:n.map(e=>(0,J.jsx)(`li`,{children:e},e))})})]})}function G7({prestige:e,gain:t,keep:n,lose:r,keepExtra:i=[],loseExtra:a=[],note:o}){let[s,c]=(0,W.useState)(!1),l=(0,W.useId)(),u=`${l}-keep`,d=`${l}-lose`,f=i.length>0||a.length>0;return(0,J.jsxs)(R7,{$prestige:e,children:[!e&&(0,J.jsxs)(`div`,{className:`gain`,children:[(0,J.jsxs)(`dt`,{children:[(0,J.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:`+`}),(0,J.jsx)(`span`,{children:`Gain`})]}),(0,J.jsx)(`dd`,{children:(0,J.jsx)(U7,{items:t})})]}),(0,J.jsx)(W7,{label:`Keep`,symbol:`✓`,listId:u,items:s?[...n,...i]:n}),(0,J.jsx)(W7,{label:`Lose`,symbol:`−`,listId:d,items:s?[...r,...a]:r}),o&&(0,J.jsxs)(`div`,{className:`note`,children:[(0,J.jsx)(`dt`,{children:`Note`}),(0,J.jsx)(`dd`,{children:o})]}),f&&(0,J.jsxs)(`div`,{className:`disclosure`,children:[(0,J.jsx)(`dt`,{className:`sr-only`,children:`Additional tradeoffs`}),(0,J.jsx)(`dd`,{children:(0,J.jsx)(z7,{type:`button`,"aria-expanded":s,"aria-controls":`${u} ${d}`,onClick:()=>c(e=>!e),children:s?`Fewer details`:`More details`})})]})]})}function K7(e){let[t,n]=(0,W.useState)(null),r=(0,W.useRef)(null),i=t?.scope===e?t:null,a=()=>{r.current=null,n(null)};(0,W.useEffect)(()=>{r.current&&r.current.scope!==e&&(r.current=null,n(null))},[e]);let o=({key:t,automated:i=!1,showOnly:a=!1,summaryOnly:o=!1,run:s,...c})=>{if(r.current?.scope===e)return;let l=o?null:L7(t,i,void 0,{deferLast:!0});if(l===null&&(!o||i)){a||s();return}let u={scope:e,resetKey:t,run:s,remaining:l,summaryOnly:o,...c};r.current=u,n(u)},s=i?.remaining===0,c=s&&i.confirmingLast;return{requestReset:o,dialog:i&&(0,J.jsx)(A7,{open:!0,title:i.title,ariaLabel:i.ariaLabel,confirmLabel:s&&!c?`Continue`:i.confirmLabel,onCancel:a,dismissible:!i.summaryOnly,prestige:i.prestige,compactReset:!i.prestige,titleIcon:i.icon,subtitle:i.status,onConfirm:()=>{if(r.current===i){if(s&&!c){let e={...i,confirmingLast:!0};r.current=e,n(e)}else s&&L7(i.resetKey,!1),a(),i.run()}},children:c?(0,J.jsx)(H7,{$prestige:i.prestige,$final:!0,children:(0,J.jsx)(`p`,{children:`You will never see this confirmation again.`})}):(0,J.jsxs)(J.Fragment,{children:[i.prestige&&(0,J.jsxs)(B7,{children:[(0,J.jsx)(`span`,{className:`label`,children:`Gain`}),(0,J.jsx)(`div`,{role:`group`,"aria-label":i.rewardLabel??`${i.confirmLabel} reward`,children:(0,J.jsx)(U7,{items:i.gain})})]}),(0,J.jsx)(G7,{...i}),!i.summaryOnly&&(0,J.jsxs)(H7,{$prestige:i.prestige,$final:s,children:[(0,J.jsx)(`p`,{children:i.remaining===0?`This is the last time you will see this confirmation.`:`You will see this confirmation only ${i.remaining} more ${i.remaining===1?`time`:`times`}.`}),(0,J.jsx)(`p`,{children:`Please read carefully`})]})]})},c?`confirm-last`:`review`)}}var q7=w1(`NativeAppNav`),J7=`4.25rem`,Y7=e=>G`
  background: ${e=>e.theme.color.surfaceRaised};
  ${e?`border-left`:`border-right`}: 1px solid ${e=>e.theme.color.border};

  ${Yi`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    ${e?`border-left`:`border-right`}: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: ${e?`-6px`:`6px`} 0 18px ${e=>e.theme.game.depth};
  `}
`,X7=K.nav`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: 0;
  left: 0;
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  position: fixed;
  right: 0;
  z-index: 40;
  visibility: ${e=>e.$nativeVisible?`hidden`:`visible`};
  ${Yi`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: 0 -6px 18px ${e=>e.theme.game.depth};

  `}

  &[data-rail] {
    ${Y7(!1)}
    border-top: 0;
    padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom) env(safe-area-inset-left);
    right: auto;
    top: 0;
    width: var(--app-rail-edge);
  }
  &[data-rail-side='right'] {
    ${Y7(!0)}
    border-right: 0;
    left: auto;
    right: 0;
    padding-left: 0;
    padding-right: env(safe-area-inset-right);
  }

  &[data-platform='ios']:not([data-rail]) {
    background: transparent;
    border: 0;
    bottom: calc(0.3rem + env(safe-area-inset-bottom));
    left: calc(0.4rem + env(safe-area-inset-left));
    right: calc(0.4rem + env(safe-area-inset-right));
    padding: 0;
  }
`,Z7=K.div`
  display: flex;
  gap: 0.15rem;
  justify-content: safe center;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  padding: 0.35rem 0.4rem;
  scrollbar-width: none;

  [data-rail] & {
    flex-direction: column;
    height: 100%;
    justify-content: flex-start;
    overflow: auto;
    overscroll-behavior: contain;
  }

  [data-platform='ios']:not([data-rail]) & {
    background: color-mix(in srgb, ${e=>e.theme.color.surfaceRaised} 86%, transparent);
    backdrop-filter: blur(24px) saturate(150%);
    border: 1px solid ${e=>e.theme.color.border};
    border-radius: 2rem;
    box-shadow: 0 3px 16px #0003;
  }

  @media (prefers-reduced-transparency: reduce) {
    [data-platform='ios']:not([data-rail]) & {
      background: ${e=>e.theme.color.surfaceRaised};
      backdrop-filter: none;
    }
  }
`,Q7=K.button`
  align-items: center;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
  border: 1px solid ${e=>e.$active?e.theme.color.borderStrong:`transparent`};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.$active?e.theme.color.accent:e.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  flex: 1 0 4.1rem;
  flex-direction: column;
  font-family: ${e=>e.theme.font.body};
  font-size: 0.65rem;
  font-weight: ${e=>e.$active?600:500};
  gap: 0.15rem;
  justify-content: center;
  letter-spacing: 0.01em;
  max-width: 5.5rem;
  min-width: max-content;
  padding: 0.35rem 0.25rem;

  [data-grouped] & {
    flex: 1 1 0;
    min-width: max(44px, 3.45rem);
    padding-inline: 0.125rem;

    ${e=>e.$longLabel&&G`
      @media (max-width: 360px) {
        flex-grow: 1.6;
        padding-inline: 1px;
      }
    `}
  }
  min-height: max(44px, 2.75rem);
  position: relative;
  transition:
    color ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard},
    background ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard},
    border-color ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};

  [data-rail] & {
    flex: 0 0 auto;
    max-width: none;
    min-width: 0;
  }

  ${e=>e.$active&&Yi`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 18%, ${e=>e.theme.color.surfaceSunken}), ${e=>e.theme.color.surfaceSunken} 35%);
    border-color: color-mix(in srgb, ${e=>e.theme.game.glow} 60%, ${e=>e.theme.color.borderStrong});
    box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 10px color-mix(in srgb, ${e=>e.theme.game.glow} 35%, transparent);
    text-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 60%, transparent);
  `}

  [data-platform='ios']:not([data-rail]) & {
    border-color: transparent;
    border-radius: 999px;
  }

  [data-platform='android'] & {
    background: transparent;
    border-color: transparent;
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,$7=K.span`
  font-size: 1.05rem;
  line-height: 1;

  [data-platform='android'] & {
    background: ${e=>e.$active?`color-mix(in srgb, ${e.theme.color.accent} 22%, ${e.theme.color.surfaceRaised})`:`transparent`};
    border-radius: 999px;
    padding: 0.15rem 0.65rem;
  }
`,e9=K.span`
  font-size: ${e=>e.$long?`clamp(0.59rem, 2.6vw, 0.68rem)`:`inherit`};
  line-height: 1.1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;

  [data-grouped] & {
    overflow: visible;
    overflow-wrap: anywhere;
    white-space: normal;
  }

  [data-rail='icons'] & {
    display: none;
  }
`,t9=`tensNativeNavSelect`,n9=`tensNativeNavLayout`,r9=e=>Number.isFinite(e)&&e>0&&e<window.innerHeight,i9=`[role="dialog"], [role="alertdialog"], dialog[open], [data-nav-overlay]`,a9=(e,t,n)=>{let[r,i]=(0,W.useState)(!1),[a,o]=(0,W.useState)(null),s=(0,W.useEffectEvent)(({id:e})=>t(e)),c=n&&C1.getPlatform()===`ios`&&C1.isPluginAvailable(`NativeAppNav`),l=c?JSON.stringify(e):null;return(0,W.useEffect)(()=>{if(!c)return;let e=e=>{document.querySelector(i9)||s(e)},t=e=>{!document.querySelector(i9)&&r9(e.bottomClearance)&&o(e.bottomClearance)};return window.addEventListener(t9,e),window.addEventListener(n9,t),()=>{window.removeEventListener(t9,e),window.removeEventListener(n9,t),q7.hide().catch(()=>{})}},[c]),(0,W.useEffect)(()=>{if(l===null)return;let e=!1,t,n=()=>{let n=!!document.querySelector(i9);n!==t&&(t=n,n&&(i(!1),o(null)),(n?q7.hide():q7.render({snapshot:l})).then(r=>{!e&&t===n&&(!n&&r9(r?.bottomClearance)&&o(r.bottomClearance),i(!n))}).catch(()=>{e||i(!1)}))};n();let r=new MutationObserver(e=>{e.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(i9)||e.querySelector(i9))))&&n()});return r.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`role`,`open`,`data-nav-overlay`]}),()=>{e=!0,r.disconnect()}},[l]),{visible:c&&r,clearance:a}},o9=({currentPage:e,groups:t=null,onNavigate:n,rail:r=!1,railSide:i=`left`,railLabels:a=!0,showTiers:o=!0,showBoosters:s=!1,showComputeFlops:c=!1,showHyperscale:l=!1,showPerks:u=!1,showChallenges:d=!1,showArena:f=!1,showMinute:p=!1,showDev:m=!1,attention:h={},themeMode:g,darkWeb:_=!1,onClearanceChange:v})=>{let y=t??[{id:`foundry`,ariaLabel:`open byte foundry`,icon:`🔥`,label:`Foundry`,title:`Byte Foundry — Data Stream and Storage`},s&&{id:`boosters`,ariaLabel:`open power`,icon:`⚡`,label:`Power`,title:`Power — Cells, charge chain, Boost`},c&&{id:`compute`,ariaLabel:`open compute`,icon:`🖥`,label:`Compute`,title:`Compute — PP Flops tiers boost Factory production`},o&&{id:`game`,ariaLabel:`open byte factory`,icon:`🏭`,label:`Factory`,title:`Byte Factory — buy and produce`},l&&{id:`hyperscale`,ariaLabel:`open hyperscale`,icon:`☁`,label:`Hyperscale`},u&&{id:`perks`,ariaLabel:`open upgrades`,icon:`🔧`,label:`Upgrades`,title:`Firmware Upgrades — automation and prestige upgrades`},d&&{id:`challenges`,ariaLabel:`open challenges`,icon:`🏁`,label:`Challenges`,title:`Challenges — Factory challenges`},f&&{id:`arena`,ariaLabel:`open arena`,icon:`🏆`,label:`Sprints`,title:`Daily, Weekly and Monthly Sprints`},p&&{id:`minute`,ariaLabel:`open Min It`,icon:`⏱`,label:`Min It`,title:`Min It`},{id:`progress`,ariaLabel:`open progress`,icon:`🏅`,label:`Progress`,title:`Achievements and milestones`},{id:`stats`,ariaLabel:`open stats`,icon:`📊`,label:`Stats`,title:`Game statistics`},{id:`info`,ariaLabel:`open manual`,icon:`📖`,label:`Manual`,title:`Tens manual`},{id:`settings`,ariaLabel:`open settings`,icon:`⚙️`,label:`Settings`,title:`Game settings`},m&&{id:`dev`,ariaLabel:`open dev mode`,icon:`🧪`,label:`Dev Mode`,title:`Dev Mode`}].filter(Boolean),b=t=>t.id===e&&(t.pages?.length??0)>1,x=e=>t5(h,e.pages?.map(e=>e.id)??[e.id]),S=(0,W.useRef)(null),C=(0,W.useRef)(null),w=(0,W.useRef)(null),{visible:T,clearance:E}=a9({accent:Cn().color.accent,dark:_||g===`dark`,darkWeb:_,items:y.map(t=>{let{level:n,weight:r}=x(t);return{id:t.id,label:t.label,accessibilityLabel:t.ariaLabel,canCycle:b(t),active:e===t.id,attention:n||``,attentionWeight:r}})},e=>{Array.from(C.current?.querySelectorAll(`[data-nav-id]`)??[]).find(t=>t.dataset.navId===e)?.click()},!r);return(0,W.useLayoutEffect)(()=>{if(r||!v)return;if(T){v(E==null?`calc(74px + env(safe-area-inset-bottom))`:`${E}px`);return}let e=w.current,t=()=>v(`${e.getBoundingClientRect().height+(parseFloat(getComputedStyle(e).bottom)||0)}px`);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e,{box:`border-box`}),()=>n.disconnect()},[r,T,E,v]),(0,W.useEffect)(()=>{let e=C.current,t=S.current;if(!e||!t)return;let n=()=>{let n=e.getBoundingClientRect(),i=t.getBoundingClientRect();r?i.top<n.top?e.scrollTop+=i.top-n.top:i.bottom>n.bottom&&(e.scrollTop+=i.bottom-n.bottom):i.left<n.left?e.scrollLeft+=i.left-n.left:i.right>n.right&&(e.scrollLeft+=i.right-n.right)};if(n(),typeof ResizeObserver>`u`)return;let i=new ResizeObserver(n);return i.observe(e),()=>i.disconnect()},[e,s,c,l,o,u,d,f,m,r]),(0,J.jsx)(X7,{ref:w,"data-grouped":t?``:void 0,$nativeVisible:!r&&T,"aria-label":`main navigation`,"data-platform":C1.getPlatform(),"data-rail":r?a?`labels`:`icons`:void 0,"data-rail-side":r?i:void 0,children:(0,J.jsx)(Z7,{ref:C,children:y.map(t=>{let r=e===t.id,i=t.label.length>10,{level:a,weight:o}=x(t),s=o?o===1?a===`high`?`Important action available`:`Action available`:a===`high`?`Multiple actions, including an important action`:`Multiple actions available`:``,c=[b(t)&&`Activate again to switch views`,s].filter(Boolean).join(`. `);return(0,J.jsxs)(Q7,{"data-nav-id":t.id,ref:r?S:void 0,"aria-current":r?`page`:void 0,"aria-label":t.ariaLabel,"aria-description":c||void 0,$active:r,$longLabel:i,onClick:()=>{r&&!b(t)&&J1(),n(t.id)},title:t.title,type:`button`,children:[a&&(0,J.jsx)(c5,{"data-attention-level":a,"data-attention-weight":o,$dark:_||g===`dark`,$emphasis:a,$weight:o,"aria-label":a===`high`?`important action available`:`action available`}),(0,J.jsx)($7,{$active:r,"aria-hidden":`true`,children:t.icon}),(0,J.jsx)(e9,{$long:i,children:t.label})]},t.id)})})})},s9=`var(--app-main-nav-height, calc(${J7} + env(safe-area-inset-bottom)))`,c9=K.div`
  align-items: center;
  background: transparent;
  color: ${({theme:e})=>e.color.text};
  display: grid;
  grid-template-columns: minmax(0, 1fr) ${({$gap:e})=>e}px minmax(0, 1fr);
  height: ${({$height:e})=>e}px;
  inset: 0 0 auto;
  pointer-events: none;
  position: fixed;
  z-index: 925;
`,l9=K.div`
  color: ${({$points:e,theme:t})=>e?t.color.warn:t.color.text};
  font: 700 0.75rem/1.15 ${({theme:e})=>e.font.mono};
  grid-column: ${({$right:e})=>e?3:1};
  min-width: 0;
  padding-inline: 2px;
  text-align: center;
  /* Keep scrolled content behind the HUD, but outline the glyphs for contrast. */
  text-shadow: 0 0 2px ${({theme:e})=>e.color.page}, 0 0 4px ${({theme:e})=>e.color.page};

  .compact {
    display: none;
  }

  /* A 320px screen with a 215px notch has roughly 50px per shoulder. Preserve the unit
     and the order of magnitude there, with extra precision in the accessible label. */
  @media (max-width: ${({$gap:e})=>e+176}px) {
    .full { display: none; }
    .compact { display: block; }
    font-size: 0.6875rem;
  }
`,u9=e=>{let t=e.eons?.balance??0,n=(e.era?.count??0)>=1||t>0,r=e.purge?.points??0,i=n||(e.purge?.count??0)>=1||r>0,a={id:`pp`,label:`Purge Points`,unit:`PP`,amount:r};return n?[a,{id:`kernels`,label:`Kernels`,unit:`⏻`,amount:t}]:[{id:`bytes`,label:`Factory Bytes`,unit:`B`,amount:Math.floor((e.resources?.base??0)/8)},...i?[a]:[]]};function d9({state:e,shoulders:t}){return t?(0,J.jsx)(c9,{"aria-label":`Currency balances`,role:`group`,$gap:t.gap,$height:t.height,children:u9(e).map(({id:e,label:n,unit:r,amount:i},a)=>{let o=Z(i),s=o.replace(/\.\d+e/,`e`);return(0,J.jsxs)(l9,{"aria-label":`${n}: ${o}`,role:`group`,$right:a===1,$points:e===`pp`,$gap:t.gap,children:[(0,J.jsxs)(`span`,{"aria-hidden":`true`,className:`full`,children:[o,` `,r]}),(0,J.jsxs)(`span`,{"aria-hidden":`true`,className:`compact`,children:[s,(0,J.jsx)(`br`,{}),r]})]},e)})}):null}var f9=({native:e,insetTop:t,width:n=0,height:r=1,screenShortSide:i=0})=>!e||!(t>=20)||i>500||n>=r?null:{height:t,gap:t>=51?140:215},p9=e=>{if(!e?.body)return null;let t=e.createElement(`div`);return t.setAttribute(`aria-hidden`,`true`),t.style.cssText=`position:fixed;top:0;left:0;width:0;visibility:hidden;pointer-events:none;height:env(safe-area-inset-top, 0px)`,e.body.appendChild(t),t},m9=e=>{let t=e?.getBoundingClientRect().height;return Number.isFinite(t)?t:0},h9=(e=globalThis.document)=>{let t=p9(e),n=m9(t);return t?.remove(),n},g9=(e,t)=>f9({native:e,insetTop:e?t():0,width:window.innerWidth,height:window.innerHeight,screenShortSide:Math.min(window.screen?.width??0,window.screen?.height??0)}),_9=({native:e=C1.isNativePlatform(),measure:t=h9}={})=>{let[n,r]=(0,W.useState)(()=>g9(e,t));return(0,W.useEffect)(()=>{if(!e)return;let n=t===h9?p9(document):null,i=n?()=>m9(n):t,a=()=>{let t=g9(e,i);r(e=>e?.height===t?.height&&e?.gap===t?.gap?e:t)},o=0,s=()=>{a(),cancelAnimationFrame(o),o=requestAnimationFrame(a)},c=n&&typeof ResizeObserver<`u`?new ResizeObserver(a):null;return c?.observe(n),a(),window.addEventListener(`resize`,s),window.addEventListener(`orientationchange`,s),document.addEventListener(`visibilitychange`,s),()=>{c?.disconnect(),n?.remove(),document.removeEventListener(`visibilitychange`,s),cancelAnimationFrame(o),window.removeEventListener(`resize`,s),window.removeEventListener(`orientationchange`,s)}},[e,t]),n},v9=e=>{for(let t=e.parentElement;t&&t!==document.body;t=t.parentElement){let{overflowY:e}=getComputedStyle(t);if((e===`auto`||e===`scroll`)&&t.scrollHeight>t.clientHeight)return t}return null},y9=(e,t,n=0)=>{let r=v9(e),i=r?r.getBoundingClientRect().top:0,a=r?r.scrollTop:window.scrollY,o=e.getBoundingClientRect().bottom+1,s=t?t.getBoundingClientRect().top-n:o,c=Math.max(0,Math.ceil(a+Math.max(o,s)-i));(r??window).scrollTo({top:c,behavior:`instant`})},b9=e=>{e&&(v9(e)??window).scrollTo({top:0,behavior:`instant`})},x9=[{id:`foundry`,label:`Data`,ariaLabel:`open data`,icon:`🔥`,pages:[{id:`foundry`,label:`Foundry`,title:`Byte Foundry`,icon:`🔥`},{id:`boosters`,label:`Power`,icon:`⚡`}]},{id:`game`,label:`Systems`,ariaLabel:`open systems`,icon:`🏭`,pages:[{id:`game`,label:`Factory`,title:`Byte Factory`,icon:`🏭`},{id:`compute`,label:`Compute`,icon:`🖥️`},{id:`hyperscale`,label:`Hyperscale`,icon:`☁`},{id:`perks`,label:`Upgrades`,title:`Firmware Upgrades`,icon:`🔧`}]},{id:`arena`,label:`Arena`,initialPage:`arena`,ariaLabel:`open arena`,icon:`🏟️`,pages:[{id:`challenges`,label:`Challenges`,title:`Factory Challenges`,icon:`🏁`},{id:`arena`,label:`Sprints`,icon:`🏆`},{id:`minute`,label:`Min It`,title:`Min It`,icon:`⏱`}]},{id:`progress`,label:`Progress`,ariaLabel:`open progress`,icon:`🏅`,pages:[{id:`achievements`,label:`Achievements`,icon:`⭐`},{id:`milestones`,label:`Milestones`,icon:`🚩`},{id:`stats`,label:`Stats`,title:`Game Statistics`,icon:`📊`},{id:`darkweb`,label:`Dark web`,icon:`🧅`}]},{id:`settings`,label:`Tools`,ariaLabel:`open tools`,icon:`⚙️`,pages:[{id:`settings`,label:`Settings`,icon:`⚙️`},{id:`info`,label:`Manual`,icon:`📖`},{id:`dev`,label:`Dev Mode`,icon:`🧪`}]}],[S9,C9,w9,T9,E9]=x9,D9=[{...C9,initialPage:`foundry`,pages:[S9.pages[0],...C9.pages.filter(e=>e.id!==`perks`)]},{id:`perks`,label:`Firmware`,ariaLabel:`open firmware`,icon:`🔧`,pages:[C9.pages.find(e=>e.id===`perks`)]},w9,T9,E9],O9=(e,t=x9)=>t.find(t=>t.pages.some(t=>t.id===e)),k9=(e,t=x9)=>t.map(t=>({...t,pages:t.pages.filter(t=>e.has(t.id))})).filter(e=>e.pages.length>0),A9=(e,t,n)=>{let r=e.pages.findIndex(e=>e.id===t);return r===-1?e.pages.find(e=>e.id===n)?.id??e.pages.find(t=>t.id===e.initialPage)?.id??e.pages[0]?.id:e.pages[(r+1)%e.pages.length]?.id},j9=K.div`
  display: flow-root;
  min-width: 0;
  position: relative;

  &[data-sliding] {
    clip-path: inset(0);
  }
`,M9=K.div`
  display: flow-root;
  min-width: 0;
`,N9=K.div`
  background: ${e=>e.$darkWeb?R5:e.theme.color.page};
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  position: absolute;
  visibility: hidden;

  [data-sliding] > & {
    visibility: visible;
  }
`,P9=K.span`
  display: block;
  left: 0;
  pointer-events: none;
  position: absolute;
  text-align: center;
  top: 0;
  z-index: 1;

  &[hidden] { display: none; }
`,F9=K(P9)`
  border-radius: 50%;
`,I9=({swipe:e,renderPreview:t,children:n})=>{let[r]=(0,W.useState)(()=>typeof document>`u`?null:document.createElement(`div`)),i=(0,W.useEffectEvent)(()=>e.previewReady?.());return(0,W.useLayoutEffect)(()=>{let t=e.incoming.current;if(!r||!t||!e.preview)return;let n=()=>{let e=r.firstElementChild;if(!e?.querySelector(`[data-swipe-preview-ready]`))return!1;let n=e.cloneNode(!0);return n.style.removeProperty(`display`),n.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`)),n.querySelectorAll(`dialog, [role="dialog"], [role="alertdialog"]`).forEach(e=>e.remove()),n.querySelectorAll(`[autofocus]`).forEach(e=>e.removeAttribute(`autofocus`)),t.replaceChildren(n),i(),!0},a=new MutationObserver(()=>{n()&&a.disconnect()});return n()||a.observe(r,{subtree:!0,childList:!0}),()=>{a.disconnect(),t.replaceChildren()}},[r,e.preview,e.incoming]),(0,J.jsxs)(j9,{ref:e.stage,"data-swipe-stage":``,children:[(0,J.jsx)(M9,{ref:e.outgoing,children:n}),(0,J.jsx)(N9,{$darkWeb:e.preview===`darkweb`,ref:e.incoming,"aria-hidden":`true`,inert:!0,"data-swipe-preview":``}),(0,J.jsx)(P9,{ref:e.flyingIcon,"aria-hidden":`true`,"data-swipe-icon-flight":``,hidden:!0}),(0,J.jsx)(F9,{ref:e.flyingAttention,"aria-hidden":`true`,"data-swipe-attention-flight":``,hidden:!0}),e.preview&&r&&(0,L1.createPortal)((0,J.jsx)(W.Activity,{mode:`hidden`,children:(0,J.jsx)(M9,{children:t(e.preview)},e.preview)}),r)]})},L9=K.div`
  align-items: center;
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: 999px;
  bottom: ${e=>e.$inset};
  display: flex;
  gap: 5px;
  opacity: 0;
  padding: 5px 8px;
  pointer-events: none;
  position: fixed;
  transform: translateX(-50%);
  transition: opacity 160ms ease-out;
  width: max-content;
  z-index: 39;

  &[data-visible] {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,R9=K.span`
  background: ${e=>e.$current?e.theme.color.text:e.theme.color.textMuted};
  border-radius: 50%;
  height: 5px;
  opacity: ${e=>e.$current?1:.5};
  width: 5px;
`,z9=({swipe:e,inset:t})=>e.enabled&&(0,J.jsx)(L9,{ref:e.indicator,"aria-hidden":`true`,"data-page-indicator":``,$inset:t,children:e.views.map(t=>(0,J.jsx)(R9,{$current:t.id===e.active,"data-current":t.id===e.active?``:void 0},t.id))}),B9=(e,t,n)=>e+(t-e)*n,V9=({stage:e,outgoing:t,incoming:n,element:r,attentionElement:i,x:a,width:o,direction:s})=>{let c=s>0?`next`:`previous`,l=t.querySelector(`[data-page-neighbor="${c}"]`),u=l?.querySelector(`[data-page-neighbor-icon]`),d=n.querySelector(`[data-page-title-icon]`);if(!u||!d||u.textContent!==d.textContent||!r)return null;let f=e.getBoundingClientRect(),p=u.getBoundingClientRect(),m=d.getBoundingClientRect(),h=window.visualViewport,g=h?.offsetTop??0,_=g+(h?.height??window.innerHeight);if(!p.width||!m.width||p.bottom<=g||p.top>=_||m.bottom<=g||m.top>=_)return null;let v=getComputedStyle(u),y=getComputedStyle(d),b={x:p.left-f.left+p.width/2-a,y:p.top-f.top+p.height/2},x={x:m.left-f.left+m.width/2-a-o*s,y:m.top-f.top+m.height/2},S=-a*s/o,C=parseFloat(y.fontSize)/parseFloat(v.fontSize);if(!Number.isFinite(C)||C<=0)return null;let w=Number(v.opacity),T=Number(y.opacity),E=e=>{let t=-e*s/o;return t>=S?S===1?1:(t-S)/(1-S):0},D=e=>{let t=E(e),n=-e*s/o>=S?B9(b.x+a,x.x,t):b.x+e,r=B9(b.y,x.y,t);return{transform:`translate3d(${n-p.width/2}px, ${r-p.height/2}px, 0) scale(${B9(1,C,t)})`,opacity:B9(w,T,t)}},O=H9({source:l.querySelector(`[data-nav-attention]`),target:d.closest(`[data-page-title-glyph]`)?.querySelector(`[data-nav-attention]`),element:i,room:f,x:a,width:o,direction:s,progressAt:E});return r.textContent=u.textContent,Object.assign(r.style,{fontFamily:v.fontFamily,fontSize:v.fontSize,fontWeight:v.fontWeight,lineHeight:v.lineHeight,color:v.color,width:`${p.width}px`,height:`${p.height}px`,...D(a)}),r.hidden=!1,u.setAttribute(`data-swipe-icon-hidden`,``),d.setAttribute(`data-swipe-icon-hidden`,``),{track:e=>{Object.assign(r.style,D(e)),O?.track(e)},settle:(e,t,n)=>[r.animate([D(e),D(t)],n),...O?[O.settle(e,t,n)]:[]],clear:()=>{O?.clear(),r.hidden=!0,r.textContent=``,r.removeAttribute(`style`),u.removeAttribute(`data-swipe-icon-hidden`),d.removeAttribute(`data-swipe-icon-hidden`)}}};function H9({source:e,target:t,element:n,room:r,x:i,width:a,direction:o,progressAt:s}){if(!e||!t||!n)return null;let c=e.getBoundingClientRect(),l=t.getBoundingClientRect();if(!c.width||!l.width)return null;let u=getComputedStyle(e),d=getComputedStyle(t),f=c.left-r.left+c.width/2,p=c.top-r.top+c.height/2,m=l.left-r.left+l.width/2-i-a*o,h=l.top-r.top+l.height/2,g=u.backgroundColor,_=d.backgroundColor,v=u.boxShadow,y=d.boxShadow,b=Number(u.opacity),x=Number(d.opacity),S=e=>{let t=s(e),n=-e*o/a<-i*o/a?f+e-i:B9(f,m,t),r=B9(p,h,t);return{transform:`translate3d(${n-c.width/2}px, ${r-c.height/2}px, 0) scale(${B9(1,l.width/c.width,t)})`,backgroundColor:t<=0?g:t>=1?_:`color-mix(in srgb, ${g} ${100*(1-t)}%, ${_})`,boxShadow:t<.5?v:y,opacity:B9(b,x,t)}};return Object.assign(n.style,{width:`${c.width}px`,height:`${c.height}px`,...S(i)}),n.hidden=!1,e.setAttribute(`data-swipe-attention-hidden`,``),t.setAttribute(`data-swipe-attention-hidden`,``),{track:e=>Object.assign(n.style,S(e)),settle:(e,t,r)=>n.animate([S(e),S(t)],r),clear:()=>{n.hidden=!0,n.removeAttribute(`style`),e.removeAttribute(`data-swipe-attention-hidden`),t.removeAttribute(`data-swipe-attention-hidden`)}}}var U9=1e3,W9=1450,G9,K9,q9=e=>{clearTimeout(e?.webTimer),clearTimeout(e?.nativeTimer)},J9=e=>{if(!G9||e&&e!==G9.owner)return;let t=G9;G9=null,K9?.disconnect(),q9(t),t.element.removeAttribute(`data-visible`),t.native&&q7.hidePageIndicator().catch(()=>{})},Y9=(e,t,n,{pageCount:r,pageIndex:i,tracking:a,rail:o,dark:s})=>{if(!t||r<2||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;G9?.owner!==e&&J9(),q9(G9);let{left:c,width:l}=n.getBoundingClientRect(),u=c+l/2;t.style.left=`${u}px`;let d=C1.getPlatform()===`ios`&&C1.isPluginAvailable(`NativeAppNav`),f={owner:e,element:t,native:d};G9=f;let p=performance.now(),m=()=>{if(G9!==f)return;f.native=!1,clearTimeout(f.nativeTimer);let n=U9-(performance.now()-p);(a||n>0)&&t.setAttribute(`data-visible`,``),a||(f.webTimer=setTimeout(()=>J9(e),Math.max(0,n)))};d?(q7.showPageIndicator({pageCount:r,pageIndex:i,tracking:a,centerX:u,dark:s,...o||n.closest(`[data-pane]`)?{bottomInset:12}:{}}).then(()=>{G9===f&&t.removeAttribute(`data-visible`)},m),a||(f.nativeTimer=setTimeout(()=>{f.native=!1,J9(e)},W9))):m(),K9?.disconnect(),K9=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes].some(e=>e instanceof Element&&(e.matches(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||e.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))))&&document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)&&J9(e)}),K9.observe(document.body,{childList:!0,subtree:!0,attributeFilter:[`open`,`aria-modal`,`data-nav-overlay`]})},X9=`[data-swipe-views]`,Z9=`[data-view-scrollport]`,Q9=`a,button,input,select,textarea,label,summary,[contenteditable]:not([contenteditable="false"]),[draggable="true"],[role="button"],[role="link"],[role="slider"],[role="switch"],[role="separator"],[role="tablist"],[role="dialog"],[role="alertdialog"],dialog,[data-no-view-swipe]`,$9=12,eS=52,tS=1.4,nS=700,rS=24,iS=180,aS=()=>window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,oS=e=>`translate3d(${e}px, 0, 0)`,sS=(e,t,n)=>{let r=e?.findIndex(e=>e.id===t)??-1;return r===-1?void 0:e[r+n]},cS=(e,t)=>{for(let n=e;n&&n!==t;n=n.parentElement){if(n.scrollWidth-n.clientWidth<2)continue;let e=window.getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`||e===`overlay`)return!0}return!1},lS=(e,t,n,{blocked:r,inner:i,rail:a,dark:o}={})=>{let s=(0,W.useRef)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null),f=(0,W.useRef)(null),p=(0,W.useRef)(null),m=(0,W.useRef)(null),h=(0,W.useRef)(null),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),b=(0,W.useRef)(null),x=!!(n&&e?.length>1&&e.some(e=>e.id===t)),S=x&&!r,C=(0,W.useEffectEvent)(()=>({views:e,active:t})),w=n=>{let r=s.current;r&&S&&Y9(s,d.current,r,{pageCount:e.length,pageIndex:e.findIndex(e=>e.id===t),tracking:n,rail:a,dark:o})},T=(0,W.useEffectEvent)(w),E=()=>{let e=b.current;b.current=null,e?.stopWaiting?.(),e?.animations?.forEach(e=>e.cancel()),e?.iconFlight?.clear(),c.current?.removeAttribute(`data-sliding`),l.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`top`),_(null)},D=(0,W.useEffectEvent)(E),O=(0,W.useEffectEvent)(()=>{v&&v.id!==t&&y(null)}),k=S?e.map(e=>e.id).join(`|`):``;(0,W.useLayoutEffect)(()=>{if(D(),O(),!S){J9(s);return}if(h.current===t){let e=s.current?.closest(Z9),t=i?Math.max(0,(c.current?.getBoundingClientRect().top??0)-(e?.getBoundingClientRect().top??0)+(e?.scrollTop??window.scrollY)):0;(e?.scrollTop??window.scrollY)>t&&(e??window).scrollTo({top:t,behavior:`instant`})}h.current=null;let e=m.current,n=e===null;m.current={active:t,viewOrder:k},e?.active===t&&e.viewOrder===k||n&&i&&s.current?.parentElement?.closest(X9)||T(!1)},[t,S,k,i]),(0,W.useLayoutEffect)(()=>()=>{b.current?.stopWaiting?.(),b.current?.animations?.forEach(e=>e.cancel()),b.current?.iconFlight?.clear(),b.current=null,J9(s)},[]);let A=(e,t)=>{let n=c.current,r=n?.getBoundingClientRect().width;if(!r||!u.current||aS()||typeof l.current?.animate!=`function`)return null;let i=s.current?.closest(Z9)?.getBoundingClientRect().top??0,a={next:e,width:r,x:0,direction:t};return b.current=a,u.current.style.top=`${Math.max(0,i-n.getBoundingClientRect().top)}px`,u.current.style.transform=oS(r*t),n.setAttribute(`data-sliding`,``),_(e),a},j=()=>{let e=b.current;!e||e.animations||e.iconFlight||(e.iconFlight=V9({stage:c.current,outgoing:l.current,incoming:u.current,element:f.current,attentionElement:p.current,x:e.x,width:e.width,direction:e.direction}))};function M(e,t,r=null){let i=b.current,a=()=>{e?(0,L1.flushSync)(()=>{h.current=t,y(r&&document.activeElement===r?{id:t,source:r}:null),E(),n(t)}):(E(),w(!1))};if(!i||aS()||!u.current?.firstElementChild){a();return}let{width:o,x:c,direction:d}=i,f=e?-o*d:0;if(c===f){a();return}let p={duration:Math.min(190,105+85*Math.abs(f-c)/o),easing:`cubic-bezier(.22,.75,.28,1)`,fill:`forwards`};i.animations=[l.current.animate([{transform:oS(c)},{transform:oS(f)}],p),u.current.animate([{transform:oS(c+o*d)},{transform:oS(f+o*d)}],p)],i.iconFlight&&i.animations.push(...i.iconFlight.settle(c,f,p)),i.animations[0].finished.then(()=>{b.current===i&&(document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),J9(s)):a())}).catch(()=>{})}let N=(0,W.useEffectEvent)(A),P=(0,W.useEffectEvent)((e,t)=>M(e,t));return(0,W.useEffect)(()=>{let e=s.current;if(!S||!e)return;let t=null;function n(n){if(t&&a(),t=null,b.current||n.touches.length!==1||n.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let r=n.target;if(!(r instanceof Element)||r.closest(X9)!==e||r.closest(Q9)||cS(r,e))return;let i=n.touches[0],o=window.visualViewport;if((o?.scale??1)>1.01)return;let s=o?.offsetLeft??0,c=s+(o?.width??window.innerWidth);i.clientX-s<rS||c-i.clientX<rS||window.getSelection()?.isCollapsed!==!1&&(t={x:i.clientX,y:i.clientY,id:i.identifier,at:n.timeStamp,active:C().active,direction:0})}function r(e){if(!t)return;let n=e.touches[0],r=C();if(e.touches.length!==1||n.identifier!==t.id||!t.direction&&e.timeStamp-t.at>nS||r.active!==t.active||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)){a();return}let i=n.clientX-t.x,o=n.clientY-t.y;if(!t.direction){if(Math.max(Math.abs(i),Math.abs(o))<$9)return;if(Math.abs(i)<Math.abs(o)*tS){t=null;return}let e=i<0?1:-1,n=sS(r.views,r.active,e)?.id;if(!n){t=null;return}t.direction=e,N(n,e),T(!0)}if(b.current){let{width:e,direction:t}=b.current,n=Math.min(e,Math.max(0,-i*t))*-t;b.current.x=n,b.current.iconFlight?.track(n),l.current.style.transform=oS(n),u.current.style.transform=oS(n+e*t)}e.cancelable&&e.preventDefault()}function i(e){let n=t;if(t=null,!n?.direction)return;let r=Array.from(e.changedTouches).find(e=>e.identifier===n.id),i=C();if(!r||i.active!==n.active||e.touches.length!==0||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||window.getSelection()?.isCollapsed===!1){P(!1);return}let a=(n.x-r.clientX)*n.direction,o=Math.abs(r.clientY-n.y),s=sS(i.views,i.active,n.direction)?.id;a<eS||a<o*tS||!s?P(!1):(e.cancelable&&e.preventDefault(),P(!0,s))}function a(){t?.direction&&P(!1),t=null}function o(){t=null,D(),J9(s)}return e.addEventListener(`touchstart`,n,{passive:!0}),e.addEventListener(`touchmove`,r,{passive:!1}),e.addEventListener(`touchend`,i,{passive:!1}),e.addEventListener(`touchcancel`,a,{passive:!0}),window.addEventListener(`resize`,o),window.addEventListener(`blur`,o),document.addEventListener(`visibilitychange`,o),()=>{window.removeEventListener(`resize`,o),window.removeEventListener(`blur`,o),document.removeEventListener(`visibilitychange`,o),e.removeEventListener(`touchstart`,n),e.removeEventListener(`touchmove`,r),e.removeEventListener(`touchend`,i),e.removeEventListener(`touchcancel`,a)}},[S,t,k]),{ref:s,enabled:S,stage:c,outgoing:l,incoming:u,preview:g,indicator:d,views:e,active:t,eligible:x,navigateAdjacent:(n,r)=>{let i=sS(e,t,n)?.id;if(!S||!i||b.current||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let a=A(i,n);if(!a){M(!0,i,r);return}w(!0);let o=()=>{b.current===a&&(a.stopWaiting(),document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),J9(s)):M(!0,i,r))},c=new MutationObserver(()=>{u.current?.firstElementChild&&o()});c.observe(u.current,{childList:!0});let l=setTimeout(o,iS);a.stopWaiting=()=>{c.disconnect(),clearTimeout(l)}},flyingIcon:f,flyingAttention:p,previewReady:j,keyboardLanding:v,clearKeyboardLanding:()=>y(null)}},uS={foundry:`Foundry`,boosters:`Power`,compute:`Compute`,hyperscale:`Hyperscale`,game:`Factory`,perks:`Upgrades`,challenges:`Challenges`,arena:`Sprints`,minute:`Min It`,milestones:`Milestones`,achievements:`Achievements`,darkweb:`Dark web`,stats:`Stats`,info:`Manual`,settings:`Settings`,dev:`Dev Mode`},dS={foundry:[`boosters`,`game`],boosters:[`foundry`],game:[`compute`,`boosters`,`foundry`],compute:[`perks`],perks:[`compute`,`game`],challenges:[`game`],arena:[`game`],milestones:[`achievements`],achievements:[`milestones`],darkweb:[`achievements`]},fS=(e,{available:t,gated:n,challengeActive:r})=>{let i=e=>t.has(e)&&(!n||e===`boosters`);return e===`game`&&r&&i(`challenges`)?`challenges`:dS[e]?.find(i)??null},pS=`(horizontal-viewport-segments: 2)`,mS=(e=globalThis.navigator)=>/\biPad\b/i.test(e?.userAgent??``)||(e?.maxTouchPoints??0)>1&&(/^Mac/i.test(e?.platform??``)||/\bMacintosh\b/i.test(e?.userAgent??``)),hS=new Set([`game`,`foundry`,`settings`,`info`,`arena`,`compute`,`hyperscale`,`achievements`,`perks`,`dev`]),gS=(e,t)=>t&&hS.has(e),_S=`tens_nav_side`,vS=[`left`,`right`],yS=()=>{try{return window.localStorage.getItem(_S)===`right`?`right`:`left`}catch{return`left`}},bS=e=>{if(vS.includes(e))try{window.localStorage.setItem(_S,e)}catch{}},xS=(e,t)=>`calc(${e?`5rem`:`56px`} + ${t?`max(env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))`:`env(safe-area-inset-left, 0px)`})`,SS=K.div`
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&G`
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  `}
  ${e=>e.$foldSingle&&G`
    display: flex;
    flex-direction: column;
    height: 100dvh;
  `}
  ${e=>e.$rail&&G`
    --app-rail-edge: ${e.$railInset};
    --pane-left: ${e.$mirrored||e.$railSide===`left`?`var(--app-rail-edge)`:`env(safe-area-inset-left, 0px)`};
    --pane-right: ${e.$mirrored||e.$railSide===`right`?`var(--app-rail-edge)`:`env(safe-area-inset-right, 0px)`};
    height: 100dvh;
    padding-left: var(--pane-left);
    padding-right: var(--pane-right);

  `}
`,CS=K.div`
  position: fixed;
  top: 0;
  bottom: 0;
  ${e=>e.$right?`right: 0;`:`left: 0;`}
  width: var(--app-rail-edge);
  pointer-events: none;
  ${e=>Y7(e.$right)}
`,wS=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  ${e=>e.$fold&&G`
    /* Physical viewport segments, not the center of the content minus the rail. */
    --fold-left: env(viewport-segment-right 0 0, 50vw);
    --fold-right: env(viewport-segment-left 1 0, 50vw);
    grid-template-columns: minmax(0, calc(var(--fold-left) - var(--pane-left)))
      max(0px, calc(var(--fold-right) - var(--fold-left))) minmax(0, 1fr);
    > [data-pane="side"] { grid-column: 3; grid-row: 1; }
  `}
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&G`
    flex: 1;
    min-height: 0;
  `}
`,TS=K.section`
  ${e=>e.$darkWeb&&G`
    background: ${R5};
    min-height: ${e.$rail?`0`:`100dvh`};
  `}
  ${e=>e.$ordinaryCompanion&&G`
    background: ${e.theme.color.page};
  `}
  min-width: 0;
  --tens-page-indicator-bottom: ${e=>e.$rail?`calc(12px + env(safe-area-inset-bottom))`:`calc(${s9} + 8px)`};
  padding-bottom: ${e=>e.$rail?`0`:s9};
  ${e=>(e.$rail||e.$foldSingle)&&G`
    overflow: auto;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  `}

  ${e=>e.$swipe&&!e.$center&&G`
    display: flex;
    flex-direction: column;

    > [data-swipe-stage] { flex: 1 0 auto; }
  `}

  ${e=>e.$center&&G`
    display: grid;
    align-content: safe center;
  `}

  ${e=>e.$factoryFlipped&&G`
    height: ${e.$rail?`100%`:`calc(100dvh - var(--app-main-nav-height, calc(4.25rem + env(safe-area-inset-bottom))))`};
    overflow: auto;
    overscroll-behavior: contain;
    transform: rotate(180deg);
  `}

  /* Keep viewport-fixed game dialogs global. Use container queries for page density only. */
  container: game-pane / inline-size;

`,ES=({rail:e,foldSingle:t,railSide:n=`left`,railInset:r,mirrored:i,primary:a,centerPrimary:o,secondary:s,renderPage:c,factoryFlipped:l,navigation:u,banner:d,navClearance:f,swipeViews:p,onSwipeView:m,swipeBlocked:h,attention:g={}})=>{let _=Cn(),v=lS(p,a,m,{blocked:h,rail:e,dark:a===`darkweb`||_.mode===`dark`}),{ref:y,enabled:b}=v,x=(0,W.useRef)(0),S=e||t,C=(0,W.useRef)(S);(0,W.useLayoutEffect)(()=>{let e=y.current;C.current!==S&&(S?e.scrollTop=x.current:window.scrollTo(0,x.current),C.current=S);let t=S?e:window,n=()=>{x.current=S?e.scrollTop:window.scrollY};return t.addEventListener(`scroll`,n,{passive:!0}),()=>t.removeEventListener(`scroll`,n)},[S]);let w=!!s,T=w?{"--pane-right":`calc(100vw - var(--fold-left))`}:void 0,E=w?{"--pane-left":`var(--fold-right)`}:void 0,D=(e,t=!1)=>{let n=p?.findIndex(t=>t.id===e)??-1,r=g[e],i=b&&!w&&n>=0?{currentAttention:r,previousAttention:t5(g,p.slice(0,n).map(e=>e.id)),nextAttention:t5(g,p.slice(n+1).map(e=>e.id)),previous:sS(p,e,-1),next:sS(p,e,1),onNavigate:t?void 0:v.navigateAdjacent,focusSource:!t&&v.keyboardLanding?.id===e?v.keyboardLanding.source:null,clearFocus:v.clearKeyboardLanding}:r?.level?{currentAttention:r}:null;return(0,J.jsx)(C5.Provider,{value:i,children:c(e,!0,t)})};return(0,J.jsxs)(SS,{$rail:e,$foldSingle:t,$railSide:n,$railInset:r,$mirrored:i,$centerPrimary:o,$swipe:v.eligible,style:!e&&f?{"--app-main-nav-height":f}:void 0,children:[d,(0,J.jsxs)(wS,{$rail:e,$foldSingle:t,$centerPrimary:o,$swipe:v.eligible,$fold:w,children:[(0,J.jsxs)(TS,{"data-factory-inverted":l&&a===`game`?``:void 0,$factoryFlipped:l&&a===`game`,ref:y,$foldSingle:t,"data-swipe-views":b?!0:void 0,$darkWeb:a===`darkweb`,$rail:e,$swipe:v.eligible,$center:o,"aria-label":e?`Primary: ${uS[a]}`:void 0,"data-pane":e?`primary`:void 0,"data-view-scrollport":S?``:void 0,style:T,children:[(0,J.jsx)(I9,{swipe:v,renderPreview:e=>D(e,!0),children:D(a)}),(0,J.jsx)(z9,{swipe:v,inset:`var(--tens-page-indicator-bottom)`})]}),w&&(0,J.jsx)(TS,{"data-factory-inverted":l&&s===`game`?``:void 0,$factoryFlipped:l&&s===`game`,$rail:!0,$darkWeb:s===`darkweb`,$ordinaryCompanion:a===`darkweb`&&s!==`darkweb`,"aria-label":`Side: ${uS[s]}`,"data-pane":`side`,"data-view-scrollport":!0,style:E,children:c(s,!1)})]}),e&&i&&(0,J.jsx)(CS,{"aria-hidden":`true`,$right:n===`left`,theme:a===`darkweb`?z5(_):_}),u]})};function DS({strictDisplay:e,displayUpsideDown:t,deviceUpsideDown:n}){return t||!e&&n}function OS({screen:e,orientation:t}=window){let n=e?.orientation?.type;return n?n===`portrait-secondary`:Math.abs(t)===180}function kS({beta:e,gamma:t}){return!Number.isFinite(e)||!Number.isFinite(t)?null:Math.sin(e*Math.PI/180)<=-Math.sqrt(3)/2}function AS({userAgent:e=``,platform:t=``,maxTouchPoints:n=0}){return/iPad/i.test(e)||t===`MacIntel`&&n>1}var jS=C1.getPlatform()===`ios`?w1(`FactoryOrientation`):null;function MS({visible:e,epoch:t,earned:n,onEarn:r}){let[i,a]=(0,W.useState)(!1),[o,s]=(0,W.useState)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(!1),u=(0,W.useRef)({earned:n,onEarn:r});return(0,W.useLayoutEffect)(()=>{u.current={earned:n,onEarn:r}},[n,r]),(0,W.useLayoutEffect)(()=>{if(a(!1),s(null),!e)return;let t=!1,n=!1,r=null,i=null,o=!1,d=!1,f=!1,p=!1,m=l.current||AS(navigator),h,g,_=!1,v,y=navigator.maxTouchPoints>0&&/Android|iPhone|iPod|Mobile/i.test(navigator.userAgent),b=()=>document.visibilityState!==`hidden`,x=()=>{r=null,i=null},S=e=>{x(),o=e,a(e),C()},C=()=>{if(n||u.current.earned||!b())return x();let e=performance.now(),t=!jS&&OS();t&&(l.current=m=!0);let a=h&&e-g<=750,s=DS(jS?{strictDisplay:h?.strictDisplay??!0,displayUpsideDown:a&&h.displayUpsideDown,deviceUpsideDown:a&&h.deviceUpsideDown}:{strictDisplay:m,displayUpsideDown:t,deviceUpsideDown:_})?`real`:o?`simulated`:null;if(!s)return x();i!==s&&(i=s,r=e),e-r>=1e4&&(n=!0,u.current.onEarn())},w=()=>{s(jS?h&&!h.strictDisplay&&!h.motionAvailable?`flip`:null:m?null:!y||f?`flip`:d?null:`check`)},T=()=>{let e=m;C(),!e&&m&&(o&&S(!1),w())},E=e=>{if(!b())return;let t=kS(e);t!==null&&(d||(d=!0,f=!1,p=!1,clearTimeout(v),y&&o&&S(!1),w()),_=t,C())};c.current=async()=>{if(!(t||!b()||(jS?!h||h.strictDisplay||h.motionAvailable:m))){if(jS||!y||f)return S(!o);if(!(d||p)){p=!0;try{let e=window.DeviceOrientationEvent,n=typeof e==`function`&&(typeof e.requestPermission!=`function`||await e.requestPermission()===`granted`);if(t||!b()){p=!1;return}if(n&&!d){v=setTimeout(()=>{p=!1,!d&&b()&&(f=!0,S(!0)),w()},1200);return}n||(f=!0,S(!0))}catch{!t&&b()&&(f=!0,S(!0))}p=!1,t||w()}}};let D=e=>{e.key===`Escape`&&o&&!e.defaultPrevented&&(e.preventDefault(),S(!1))},O=()=>{x(),g=void 0,_=!1,!b()&&o&&S(!1)},k=()=>{x(),g=void 0,_=!1,o&&S(!1)};document.addEventListener(`visibilitychange`,O),window.addEventListener(`pagehide`,k),window.addEventListener(`keydown`,D),window.addEventListener(`deviceorientation`,E),window.addEventListener(`orientationchange`,T);let A=window.screen?.orientation;A?.addEventListener?.(`change`,T);let j=!1,M=async()=>{if(!b())return x();if(!jS)return T();if(!(h&&(n||u.current.earned))){if(j)return C();j=!0;try{let e=await jS.read();if(t||!b())return;let n=performance.now();(g===void 0||n-g>750)&&x();let r=!h||e.strictDisplay!==h.strictDisplay||e.motionAvailable!==h.motionAvailable;h=e,g=n,r&&(o&&(e.strictDisplay||e.motionAvailable)&&S(!1),w()),C()}catch{x()}finally{j=!1}}};w(),M();let N=setInterval(M,200);return()=>{t=!0,c.current=null,clearInterval(N),clearTimeout(v),document.removeEventListener(`visibilitychange`,O),window.removeEventListener(`pagehide`,k),window.removeEventListener(`keydown`,D),window.removeEventListener(`deviceorientation`,E),window.removeEventListener(`orientationchange`,T),A?.removeEventListener?.(`change`,T),jS&&jS.stop().catch(()=>{})}},[e,t]),{flipped:e&&i,control:e?o:null,toggle:()=>c.current?.()}}var NS=`tens_daily_thought`,PS=[`I tried to tell a joke about compression. Long story short.`,`The cloud leaked. Now it’s called rain.`,`Binary jokes have two outcomes: you get them, or you don’t.`,`I asked the server for a joke. It said it was all out of requests.`,`I told the disk a secret. It promised to keep it under wraps and over writes.`,`A bit walked into a bar. It ordered a byte to eat.`,`I told my computer it needed a break. It opened another tab.`,`I bought a used keyboard. The previous owner left no space.`,`The calculator broke up with its partner. Things just didn’t add up.`,`I would make a DNS joke, but it might take a while to resolve.`,`The programmer went camping to get away from all the bugs.`,`My clock has been putting in extra hours. It’s about time.`,`The router tried stand-up. It lost the room when the connection dropped.`,`My backup has my back. It’s the only file I trust behind me.`,`My monitor and I see things differently. It has a better resolution.`,`The easiest way to talk to a computer is bit by bit.`],FS=e=>Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5,IS=e=>{try{return JSON.parse(e.getItem(NS))}catch{return null}},LS=(e,t=null)=>{try{let n=IS(t??window.localStorage);return n?.day===e&&typeof n.thought==`string`?n.thought:null}catch{return null}},RS=(e,t=null)=>{try{t??=window.localStorage;let n=IS(t);if(Number.isInteger(n?.day)&&n.day>=e)return null;let r=((Number.isInteger(n?.index)&&n.index>=0?n.index:-1)+1)%PS.length,i=PS[r];return t.setItem(NS,JSON.stringify({day:e,index:r,thought:i})),i}catch{return null}},zS=({claim:e,skip:t,signal:n,native:r=!1,getLocks:i=()=>navigator.locks})=>{let a=()=>{n.aborted||(r?e():t())};if(!n.aborted){try{let t=i();if(typeof t?.request==`function`)return t.request(NS,{signal:n},()=>{n.aborted||e()}).catch(a)}catch{}a()}},BS=750,VS=1e4,HS=K.aside`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  display: flex;
  gap: ${e=>e.theme.space.sm};
  inline-size: min(21rem, calc(100% - 2rem));
  /* Keep the title, first balance, and the fixed Purge meter and navigation readable. */
  inset-block-end: calc(${e=>e.$bottomClearance??`var(--app-main-nav-height, calc(4.25rem + env(safe-area-inset-bottom)))`} + ${e=>e.$reserveMeter?`3.15rem`:`0.65rem`});
  inset-inline-start: ${e=>e.$rail?`auto`:`50%`};
  inset-inline-end: ${e=>e.$rail?`calc(1rem + ${e.$rightInset??`env(safe-area-inset-right, 0px)`})`:`auto`};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.sm} ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
  pointer-events: none;
  position: fixed;
  transform: ${e=>e.$rail?`none`:`translateX(-50%)`};
  z-index: 850;
`,US=K.div`
  flex: 1;
  min-inline-size: 0;
  padding-block: 0.15rem;
`,WS=K.p`
  color: ${e=>e.theme.color.accent};
  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  margin: 0 0 ${e=>e.theme.space.xs};
  text-transform: uppercase;
`,GS=K.p`
  font-size: 0.925rem;
  line-height: 1.35;
  margin: 0;
`,KS=K.button`
  align-self: flex-start;
  background: transparent;
  border: 0;
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  flex: none;
  font: inherit;
  min-block-size: max(44px, 2.75rem);
  min-inline-size: max(44px, 2.75rem);
  pointer-events: auto;

  &:hover { background: ${e=>e.theme.color.surfaceSunken}; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; }
`,qS=()=>document.visibilityState===`visible`?FS(new Date):null,JS=({eligible:e,bottomClearance:t,rail:n,rightInset:r,reserveMeter:i})=>{let[a,o]=(0,W.useState)(qS),[s,c]=(0,W.useState)(null),[l,u]=(0,W.useState)(null),[d,f]=(0,W.useState)(!1),p=e&&a!==null&&l!==a&&s===null,m=ba(p||!!s);(0,W.useEffect)(()=>{let e=()=>{o(qS()),document.visibilityState!==`visible`&&(c(null),f(!1))};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pageshow`,e)}},[]);let h=(0,W.useEffectEvent)(t=>{e&&qS()===t&&!ya()&&(u(t),c(RS(t)))});(0,W.useEffect)(()=>{if(!p||m)return;let e=new AbortController,t=window.setTimeout(()=>{qS()!==a||ya()||zS({claim:()=>h(a),skip:()=>u(a),signal:e.signal,native:!1})},BS);return()=>{window.clearTimeout(t),e.abort()}},[p,m,a]),(0,W.useEffect)(()=>{if(!s)return;if(!e||m){c(null),f(!1);return}if(d)return;let t=window.setTimeout(()=>c(null),VS);return()=>window.clearTimeout(t)},[s,e,m,d]);let g=!!(s&&e&&!m);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ha,{"aria-live":`polite`,"aria-atomic":`true`,children:g?`Thought for the day: ${s}`:``}),g&&(0,J.jsxs)(HS,{$bottomClearance:t,$rail:n,$rightInset:r,$reserveMeter:i,"aria-label":`Thought for the day`,"data-daily-thought":!0,children:[(0,J.jsxs)(US,{children:[(0,J.jsx)(WS,{children:`Thought for the day`}),(0,J.jsx)(GS,{children:s})]}),(0,J.jsx)(KS,{"aria-label":`Dismiss thought for the day`,onFocus:()=>f(!0),onBlur:()=>f(!1),onClick:()=>{f(!1),c(null)},type:`button`,children:`×`})]})]})},YS=`tens_thought_first_session_started`;function XS(e){let[t]=(0,W.useState)(e),[n,r]=(0,W.useState)(!1),i=(0,W.useRef)(!1);return(0,W.useEffect)(()=>{let e=()=>{let e=document.visibilityState===`visible`;if(e!==i.current&&(i.current=e,e))try{let e=window.localStorage,n=e.getItem(YS)===`1`;n||e.setItem(YS,`1`),(t||n)&&r(!0)}catch{}},n=()=>{i.current=!1};return e(),document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,e)}},[t]),n}var ZS=1e4,QS=400,$S=100,eC=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.6);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  opacity: ${e=>+!e.$fading};
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  transition: opacity ${QS}ms ease;
  z-index: 900;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,tC=K(g7).attrs({$raised:!0})`
  align-items: stretch;
  gap: ${e=>e.theme.space.md};
  max-block-size: 100%;
  max-inline-size: 24rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
`,nC=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  margin: 0;
`,rC=K.dl`
  display: grid;
  gap: ${e=>e.theme.space.sm};
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
`,iC=K.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.55rem 0.5rem;

  dt {
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    font-weight: 600;
  }

  dd {
    color: ${e=>e.theme.color.text};
    font-family: ${e=>e.theme.font.display};
    font-size: ${e=>e.theme.type.scale.xl.size};
    font-variant-numeric: ${e=>e.theme.type.numeric};
    font-weight: 700;
    line-height: ${e=>e.theme.type.scale.xl.lineHeight};
    margin: 0;
  }
`,aC=K.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`,oC=K.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 999px;
  height: 0.5rem;
  overflow: hidden;
`,sC=K.div`
  background: ${e=>e.$full?e.theme.color.good:e.theme.color.accent};
  border-radius: inherit;
  height: 100%;
  width: ${e=>e.$percent}%;
`,cC=K.p`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.md.size};
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  margin: 0;
`,lC=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,uC=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,dC=K(Y)`
  flex-direction: column;
  font-size: 1.05em;
  gap: 0.1rem;
  padding: 0.7em 0.9em;
  width: 100%;
`,fC=K.span`
  font-size: 0.8em;
  font-weight: 500;
`,pC=K(Y)`
  width: 100%;
`,mC={busy:`A video is already loading. Try again in a moment.`,load_failed:`No video is available right now. Try again later.`,failed_to_show:`The video couldn’t play. Try again later.`,ads_unavailable:`No video is available right now. Try again later.`},hC=new Set(Object.keys(mC)),gC=Math.round(hi*100),_C=e=>!!(e?.adFree||e?.removeAds),vC=({offlineProgress:e,dismissOfflineProgress:t,claimOfflineAdReward:n,capRaisable:r=!1,monetization:i=$2()})=>{let a=Cn(),[o,s]=(0,W.useState)(null),[c,l]=(0,W.useState)(!1),[u,d]=(0,W.useState)(`unavailable`),[f,p]=(0,W.useState)(!1),[m,h]=(0,W.useState)(null),[g,_]=(0,W.useState)(!1),[v,y]=(0,W.useState)(100),[b,x]=(0,W.useState)(!1),[S,C]=(0,W.useState)(null),w=o!==null,T=(0,W.useRef)(null),E=(0,W.useRef)(null);y7({active:!!e,modalRef:T,initialFocusRef:E,onEscape:()=>{w||t()}});let D=e?eu(e.elapsedRealSeconds,e.capSeconds):0,O=!!n&&!!e&&!e.rewardClaimed&&D>0,k=O&&(i.adsAvailable&&!b||c);if((0,W.useEffect)(()=>{if(!e||!i.adsAvailable||!i.adsBlockedByConsent)return;let t=!0;return i.adsBlockedByConsent().then(e=>{t&&x(e)}).catch(()=>{}),()=>{t=!1}},[e,i]),(0,W.useEffect)(()=>{if(!O)return;let e=!0,t=0,n=n=>{let r=++t;n&&l(_C(n)),_C(n)?d(`owned`):(i.getEntitlements?.().then(n=>{e&&r===t&&l(_C(n))}).catch(()=>{}),i.adsAvailable&&i.getRemoveAdsOffer&&i.getRemoveAdsOffer().then(n=>{e&&r===t&&d(n)}).catch(()=>{}))},r=i.subscribeEntitlements?.(t=>{e&&n(t)});return n(),()=>{e=!1,r?.()}},[O,i]),(0,W.useEffect)(()=>{if(!e)return;let t=Date.now();h({start:t,end:t+ZS}),_(!1),y(100),p(!1),C(null)},[e]),(0,W.useEffect)(()=>{if(w||!e)return;let t=Date.now();h(e=>e&&{start:t,end:t+ZS})},[w,e]),(0,W.useEffect)(()=>{if(!e||!m||g||w)return;let{start:t,end:n}=m,r=n-t,i=()=>{let e=n-Date.now();e<=0?(y(0),_(!0)):y(Math.round(e/r*100))};i();let a=setInterval(i,$S);return()=>clearInterval(a)},[e,m,g,w]),(0,W.useEffect)(()=>{if(!g||w)return;let e=setTimeout(t,QS);return()=>clearTimeout(e)},[g,w,t]),!e)return null;let{elapsedRealSeconds:A,effectiveSeconds:j,capSeconds:M,rewardClaimed:N}=e,P=Number.isFinite(M)&&A>M,F=P?M:A,I=N||F<=0?100:Math.min(100,Math.round(j/F*100)),L=async()=>{let t=e;_(!1),C(null),s(`video`);try{let e=await i.showRewarded(`offline_full_speed`);e.rewarded?n(t):e.reason===`consent_unavailable`?!i.adsBlockedByConsent||await i.adsBlockedByConsent().catch(()=>!1)?x(!0):C(mC.load_failed):hC.has(e.reason)&&C(mC[e.reason]??mC.load_failed)}catch{C(mC.load_failed)}finally{s(null)}},ee=async()=>{_(!1),p(!1),s(`purchase`);try{let e=await i.purchase(`removeAds`);e.ok&&e.entitlements?.removeAds?(l(!0),d(`owned`)):e.cancelled||p(!0)}catch{p(!0)}finally{s(null)}},R=e=>{e.target===e.currentTarget&&!w&&t()},te=(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`Time until this notice auto-dismisses`,"aria-valuenow":v,"aria-valuemin":0,"aria-valuemax":100});return(0,J.jsx)(eC,{"data-modal-viewport":!0,"data-nav-overlay":!0,$fading:g,onClick:R,children:(0,J.jsxs)(tC,{ref:T,role:`dialog`,"aria-modal":`true`,"aria-label":`offline progress notice`,tabIndex:-1,children:[(0,J.jsx)(nC,{ref:E,tabIndex:-1,children:`💤 Resumed from sleep`}),(0,J.jsxs)(rC,{children:[(0,J.jsxs)(iC,{children:[(0,J.jsx)(`dt`,{children:`Away`}),(0,J.jsx)(`dd`,{children:nu(A)})]}),(0,J.jsxs)(iC,{children:[(0,J.jsx)(`dt`,{children:`Progress made`}),(0,J.jsx)(`dd`,{children:nu(j)})]})]}),(0,J.jsxs)(aC,{children:[(0,J.jsx)(oC,{"aria-label":`Offline progress speed`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":I,role:`meter`,children:(0,J.jsx)(sC,{$full:I>=100,$percent:I})}),(0,J.jsx)(cC,{children:N?`Caught up at 100% speed with the bonus.`:`Caught up at ${I}% speed.`})]}),P&&(0,J.jsxs)(lC,{children:[`Sleep mode covers up to `,nu(M),` away.`,r?` Raise the cap in Upgrades → Prestige.`:``]}),(0,J.jsxs)(uC,{children:[k?(0,J.jsxs)(dC,{"aria-label":c?`Claim 100% speed for your time away, without a video`:`Watch a video for 100% speed on your time away`,disabled:w,onClick:L,title:c?`Claim the bonus without a video. If you leave it, you keep ${gC}%.`:`Watch a short video for 100% speed. If you leave it, you keep ${gC}%.`,type:`button`,variant:`primary`,$progress:v,$progressColor:a.color.borderStrong,children:[o===`video`?c?`Claiming…`:`Loading video…`:c?`⚡ Claim 100% speed`:`▶ Watch a video for 100% speed`,!w&&(0,J.jsxs)(fC,{children:[`+`,nu(D),` more progress · or keep `,gC,`%`]}),te]}):(0,J.jsxs)(pC,{"aria-label":`Continue: dismiss offline progress notice`,disabled:w,variant:`neutral`,onClick:t,title:`Close this notice`,type:`button`,$progress:v,$progressColor:a.color.textFaint,children:[`Continue`,te]}),k&&u===`available`&&(0,J.jsx)(Y,{disabled:w,onClick:ee,type:`button`,variant:`ghost`,children:o===`purchase`?`Opening Store…`:`Remove ads`})]}),S&&(0,J.jsx)(lC,{role:`status`,children:S}),f&&(0,J.jsx)(lC,{role:`alert`,children:`Couldn’t complete the purchase. Please try again.`})]})})},yC=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.82);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 960;
`,bC=K(g7)`
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.md};
  max-block-size: 100%;
  max-inline-size: 26rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
`,xC=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,SC=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  text-align: left;
`,CC=({onDismiss:e})=>{let t=(0,W.useRef)(null),n=(0,W.useRef)(null),r=(0,W.useId)(),i=(0,W.useId)();return y7({active:!0,modalRef:t,initialFocusRef:n}),(0,J.jsx)(yC,{ref:t,"data-modal-viewport":!0,role:`dialog`,"aria-modal":`true`,"aria-labelledby":r,"aria-describedby":i,tabIndex:-1,children:(0,J.jsxs)(bC,{$raised:!0,children:[(0,J.jsx)(xC,{id:r,ref:n,tabIndex:-1,children:`Progress not compatible`}),(0,J.jsx)(SC,{id:i,children:`This progress is from an older version of TENS and can no longer be loaded. It has been cleared so you can start fresh from the Byte Foundry.`}),(0,J.jsx)(Y,{type:`button`,variant:`prestige`,"aria-label":`Start fresh`,onClick:e,children:`Start fresh`})]})})},wC=`tens_whats_new_seen`,TC=/^\d+\.\d+\.\d+$/,EC=(e=null)=>{try{let t=(e??window.localStorage).getItem(wC);return TC.test(t??``)?t:null}catch{return null}},DC=(e,t=null)=>{try{(t??window.localStorage).setItem(wC,e)}catch{}},OC=(e,t)=>e!=null&&Ny(e,t)>=0,kC=(e,{seen:t,current:n,hasPlayed:r})=>OC(t,n)||t==null&&!r?[]:e.filter(e=>Ny(e.version,n)<=0&&(t==null?e.version===n:Ny(e.version,t)>0)),AC=(e,{itemLimit:t=6,versionLimit:n=3}={})=>{let r=t,i=0,a=[];e.forEach((e,t)=>{let o=[];for(let a of e.sections){if(i+=a.items.length,t>=n||r<=0)continue;let e=a.items.slice(0,r);r-=e.length,e.length&&o.push({...a,items:e})}o.length&&a.push({...e,sections:o})});let o=a.reduce((e,t)=>e+t.sections.reduce((e,t)=>e+t.items.length,0),0);return{entries:a,more:i-o}},jC=()=>Xy(()=>import(`./_virtual_tens-changelog-Nat_Z8qj.js`).then(e=>e.default),[]),MC=12,NC=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  inset: 0;
  display: flex;
  justify-content: center;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  z-index: 950;
`,PC=K(g7)`
  gap: ${e=>e.theme.space.lg};
  max-block-size: 100%;
  max-inline-size: 28rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  width: 100%;
`,FC=K.header`
  display: grid;
  flex: none;
  gap: ${e=>e.theme.space.xs};
  text-align: center;
`,IC=K.p`
  color: ${e=>e.theme.color.accent};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.06em;
  margin: 0;
  text-transform: uppercase;
`,LC=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,RC=K.div`
  display: grid;
  gap: ${e=>e.theme.space.lg};
  min-block-size: min(4.5rem, 25dvh);
  overflow-y: auto;
  overscroll-behavior: contain;

  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,zC=K.section`
  display: grid;
  gap: ${e=>e.theme.space.sm};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: ${e=>e.theme.space.lg};
  }
`,BC=K.h3`
  align-items: baseline;
  display: flex;
  font-size: ${e=>e.theme.type.scale.md.size};
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
  margin: 0;

  small {
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    font-weight: 400;
  }
`,VC=K.div`
  display: grid;
  gap: ${e=>e.theme.space.xs};
`,HC=K.h4`
  color: ${e=>e.theme.color[e.$tone]??e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.05em;
  margin: 0;
  text-transform: uppercase;
`,UC=K.ul`
  color: ${e=>e.theme.color.text};
  display: grid;
  font-size: ${e=>e.theme.type.scale.md.size};
  gap: ${e=>e.theme.space.sm};
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  margin: 0;
  padding-inline-start: 1.1rem;

  ul {
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    gap: ${e=>e.theme.space.xs};
    line-height: ${e=>e.theme.type.scale.sm.lineHeight};
    margin-top: ${e=>e.theme.space.xs};
  }
`,WC=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin: 0;
  text-align: center;
`,GC=K.div`
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};

  > button {
    flex: 1 1 8rem;
    min-width: 0;
  }
`,KC={Added:`accent`,Changed:`info`,Fixed:`good`,Removed:`warn`},qC=e=>{if(!e)return null;let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t.toLocaleDateString(void 0,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})},JC=({entry:e,showHeading:t=!0})=>(0,J.jsxs)(zC,{"aria-label":`Version ${e.version}`,children:[t&&(0,J.jsxs)(BC,{children:[(0,J.jsxs)(`span`,{children:[`Version `,e.version]}),e.date&&(0,J.jsx)(`small`,{children:qC(e.date)})]}),e.sections.map(e=>(0,J.jsxs)(VC,{children:[(0,J.jsx)(HC,{$tone:KC[e.kind],children:e.label}),(0,J.jsx)(UC,{children:e.items.map(e=>(0,J.jsxs)(`li`,{children:[e.text,e.details?.length>0&&(0,J.jsx)(UC,{as:`ul`,children:e.details.map(e=>(0,J.jsx)(`li`,{children:e},e))})]},e.text))})]},e.kind))]}),YC=({loader:e})=>{let[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(!1),[a,o]=(0,W.useState)(MC);return(0,W.useEffect)(()=>{let t=!0;return e().then(e=>{t&&n(e)},()=>{t&&i(!0)}),()=>{t=!1}},[e]),r?(0,J.jsx)(WC,{role:`status`,children:`Couldn’t load the changelog. Try again later.`}):t?(0,J.jsxs)(J.Fragment,{children:[t.slice(0,a).map(e=>(0,J.jsx)(JC,{entry:e},e.version)),a<t.length&&(0,J.jsx)(Y,{type:`button`,variant:`neutral`,onClick:()=>o(e=>e+MC),children:`Show older updates`})]}):(0,J.jsx)(WC,{role:`status`,children:`Loading…`})},XC=({version:e,entries:t=[],more:n=0,initialView:r=`recent`,onClose:i,loader:a=jC})=>{let[o,s]=(0,W.useState)(r),c=(0,W.useId)(),l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null);y7({active:!0,modalRef:l,initialFocusRef:u,onEscape:i}),(0,W.useEffect)(()=>{u.current?.focus({preventScroll:!0}),d.current?.scrollTo?.(0,0)},[o]);let f=o===`full`,p=t.length===1;return(0,L1.createPortal)((0,J.jsx)(NC,{ref:l,role:`dialog`,tabIndex:-1,"aria-modal":`true`,"aria-labelledby":c,"data-whats-new":!0,"data-modal-viewport":!0,onClick:e=>{e.target===e.currentTarget&&i?.()},children:(0,J.jsxs)(PC,{$raised:!0,children:[(0,J.jsxs)(FC,{children:[(0,J.jsx)(IC,{children:f?`Changelog`:`What’s new`}),(0,J.jsx)(LC,{id:c,ref:u,tabIndex:-1,children:f?`Every update to Tens`:`Version ${e}`})]}),(0,J.jsxs)(RC,{ref:d,role:`region`,"aria-label":`Release notes`,tabIndex:0,children:[f?(0,J.jsx)(YC,{loader:a}):t.map(t=>(0,J.jsx)(JC,{entry:t,showHeading:!p||t.version!==e},t.version)),!f&&n>0&&(0,J.jsxs)(WC,{children:[`And `,n,` more `,n===1?`change`:`changes`,` in the full changelog.`]})]}),(0,J.jsx)(GC,{children:f?(0,J.jsxs)(J.Fragment,{children:[r!==`full`&&(0,J.jsx)(Y,{type:`button`,variant:`neutral`,onClick:()=>s(`recent`),children:`Back`}),(0,J.jsx)(Y,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Close`})]}):(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Y,{type:`button`,variant:`neutral`,onClick:()=>s(`full`),children:`See full changelog`}),(0,J.jsx)(Y,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Got it`})]})})]})}),document.body)},ZC=1200,QC=({eligible:e,hasPlayed:t,isolated:n=!1,version:r=F2,loader:i=jC})=>{let[a,o]=(0,W.useState)(()=>OC(EC(),r)),[s,c]=(0,W.useState)(null);(0,W.useEffect)(()=>{!n&&!t&&EC()==null&&(DC(r),o(!0))},[n,t,r]);let l=e&&!n&&!a&&!s,u=ba(l);return(0,W.useEffect)(()=>{if(!l||u)return;let e=!0,n=window.setTimeout(()=>{i().then(n=>{if(!e||ya())return;let i=kC(n,{seen:EC(),current:r,hasPlayed:t});i.length===0?(DC(r),o(!0)):c(AC(i))},()=>{e&&o(!0)})},ZC);return()=>{e=!1,window.clearTimeout(n)}},[l,u,i,r,t]),s?(0,J.jsx)(XC,{version:r,entries:s.entries,more:s.more,loader:i,onClose:()=>{DC(r),o(!0),c(null)}}):null},$C=K.section`
  display: grid;
  gap: ${e=>e.theme.space.xs};
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  padding: 0.6rem 0.75rem;
  font-size: ${e=>e.theme.type.scale.sm.size};

  &[hidden] { display: none; }

  label { color: ${e=>e.theme.color.text}; font-weight: 600; }
  input { width: 100%; margin: 0; accent-color: ${e=>e.theme.color.accent}; }
  button {
    background-color: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 45%, ${e=>e.theme.color.surface});
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`,ew=K.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  font-variant-numeric: tabular-nums;
`,tw=[`ArrowLeft`,`ArrowRight`,`ArrowDown`,`ArrowUp`,`Home`,`End`,`PageDown`,`PageUp`],nw=e=>`${e}× / ${Number((1/e).toFixed(3))}×`;function rw({state:e,speed:t,maximum:n,id:r,hidden:i,label:a=`Foundry speed`,followsDataStream:o,onSave:s,onFollowDataStream:c}){let[l,u]=(0,W.useState)(null),[d,f]=(0,W.useState)(Date.now),p=ad(e,d),m=`${r}-slider`,h=`${r}-cooldown`,g=`${r}-speed-hint`,_=l??Math.round(t),v=l!=null&&l!==t,y=p>0,b=e=>{l==null&&_!==t&&u(e.currentTarget.valueAsNumber)};return(0,W.useEffect)(()=>{if(!y)return;let e=window.setInterval(()=>f(Date.now()),1e3);return()=>window.clearInterval(e)},[y]),(0,J.jsxs)($C,{id:r,hidden:i,"aria-label":a,children:[(0,J.jsxs)(ew,{children:[(0,J.jsx)(`label`,{htmlFor:m,children:a}),(0,J.jsxs)(`span`,{children:[o?`Data Stream ·`:`Active`,` `,nw(t)]})]}),(0,J.jsx)(`input`,{id:m,type:`range`,min:1,max:n,step:1,value:_,"aria-valuetext":nw(_),"aria-describedby":y?`${g} ${h}`:g,disabled:y,onClick:b,onKeyUp:e=>{tw.includes(e.key)&&b(e)},onChange:e=>u(Number(e.target.value))}),(0,J.jsx)(`span`,{id:g,children:(l??t)===1?`Fills steadily and reaches full sooner.`:`Fills faster when empty, slower near full.`}),v&&(0,J.jsxs)(ew,{children:[(0,J.jsxs)(`span`,{children:[`Pending `,nw(l)]}),(0,J.jsx)(Y,{variant:`primary`,disabled:y,onClick:()=>s(l),children:`Apply`})]}),!v&&!y&&c&&(0,J.jsx)(ew,{children:(0,J.jsx)(Y,{onClick:c,children:`Use Data Stream speed`})}),y&&(0,J.jsxs)(`span`,{id:h,children:[`Cooldown `,nu(Math.ceil(p))]})]})}var iw={burst:`Turbo`,standard:`Balanced`,sustain:`Eco`},aw=e=>yg(e)>0,ow=e=>aw(e),sw=(e,t)=>t<yg(e),cw=(e,t)=>t<=yg(e),lw=(e,t=0)=>{let n=mg(e).filter(e=>e.queue[0]>t);if(n.length===0)return null;let r=n.map(e=>{let t=e.queue.length-1,n=e.remainingSeconds+t*ni[e.type].durationSeconds;return`${iw[e.type]??e.type} ×${ni[e.type].multiplier} (${nu(n)} left${t>0?`, ${t} queued`:``})`});return`Boosted ×${vg(e,t+1)} production by Compute Boosts — ${r.join(` + `)}`},uw=G`
  --boost-glow: ${e=>e.theme.color.warn};
  box-shadow: 0 0 0 1px var(--boost-glow), 0 0 10px 1px var(--boost-glow);
  animation: ${Ln`
  0%, 100% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 6px 0 var(--boost-glow); }
  50% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 14px 2px var(--boost-glow); }
`} 2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,dw=K.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  width: 100%;
`,fw=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: 3.4rem minmax(0, 1fr);
  width: 100%;
`,pw=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,mw=K.p`
  margin: 0;
  width: 100%;
  text-align: center;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.accent};
`,hw=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,gw=Ln`
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.25); }
`,_w=e=>e.$activeKind===`rebuild`?e.theme.color.warn:e.theme.color.violet,vw=Ln`
  0%, 100% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 6px 1px var(--disk-glow); }
  50% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 14px 4px var(--disk-glow); }
`,yw=K.div.attrs(e=>({style:e.$activeKind?{background:`conic-gradient(from 0deg, color-mix(in srgb, ${_w(e)} 70%, transparent) ${Math.round((e.$progress??0)*360)}deg, ${e.theme.color.surfaceSunken} 0deg)`}:void 0}))`
  flex: 1 1 1.2rem;
  min-width: 0;
  max-width: 2rem;
  aspect-ratio: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: 50%;
  position: relative;
  border: 1.5px solid ${e=>e.$activeKind?_w(e):e.$full?e.theme.color.accent:e.$empty?e.theme.color.textMuted:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?e.$pullEligible?e.theme.color.good:`color-mix(in srgb, ${e.theme.color.accent} 40%, transparent)`:e.$empty?e.theme.color.surfaceSunken:`transparent`};
  ${e=>e.$activeKind?`--disk-glow: ${_w(e)}; box-shadow: 0 0 0 1px var(--disk-glow), 0 0 10px 2px var(--disk-glow);`:``}
  ${e=>e.$queued?`border-style: dashed; border-color: ${e.theme.color.info};`:``}
  animation: ${e=>e.$activeKind&&!e.$paused?vw:e.$pullEligible?gw:`none`} 1.4s ease-in-out infinite;
  font: inherit;
  color: inherit;
  cursor: ${e=>e.$clickable?`pointer`:`default`};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,bw=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,xw=K.div`
  flex: 1 1 1.2rem;
  min-width: 0;
  height: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: ${e=>e.theme.radius.sm};
  border: 1.5px solid ${e=>e.$flushing?e.theme.color.info:e.$full?e.theme.color.accent:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?e.$flushing?e.theme.color.info:`color-mix(in srgb, ${e.theme.color.accent} 30%, transparent)`:`transparent`};
  overflow: hidden;
  position: relative;
`,Sw=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.$flushing?e.theme.color.info:e.theme.color.accent};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
  opacity: 0.85;
  pointer-events: none;
`,Cw=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,ww=K.div`
  flex: 1 1 1.2rem;
  min-width: 0;
  /* The single full-width flush bar ($flushBar) spans roughly DISK_LADDER_SIZE_MULTIPLIER
     collecting segments' combined width; every segment and the flush bar share one thin height. */
  height: 0.75rem;
  border-radius: ${e=>e.theme.radius.sm};
  border: 1.5px solid ${e=>e.$active?e.theme.color.accent:e.theme.color.surfaceSunken};
  background: ${e=>e.$filled?`color-mix(in srgb, ${e.theme.color.accent} 30%, transparent)`:`transparent`};
  overflow: hidden;
  position: relative;
`,Tw=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.info};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,Ew=({actions:e,size:t,state:n})=>{let{intro:r}=n,i=r.disks?.[t]??0,a=r.disksBuiltTotal??{},o=Math.max(a[t]??0,i),s=Math.max(0,o-i),c=Hp(n,t),l=c!==null,u=Id(n,t),d=Vp(n,t),f=r.diskBuild?.size===t,p=r.diskCache?.[t]??0,m=t/8,h=Wf(t),g=tp(m),_=f?(r.disksBuiltTotal?.[t]??0)+1:null,v=f?Math.ceil(r.diskBuild.remainingSeconds):null,y=Bf(n),b=If(n),x=t===y?Uf(n,t):0,S=t===y&&!b&&o<9&&(!!r.diskBuildQueued||x>0),C=t===y&&b&&i<9&&o<9,w=S?`provision`:C?`rebuild`:null,T=S?o:C?i:-1,E=S?Math.min(1,x/Vf(n,t)):C&&r.lowerRebuild?.size===t?Math.min(1,r.lowerRebuild.progress??0):0,D=S&&(!r.diskBuildQueued||!rp(n)||Math.max(0,(Cd(n,Uu(t))??0)-Rd(n,Uu(t)))<=0),O=Math.round(E*100),k=pp(n,t),A=k?yp(n,t):!1,j=k?_p(k):0,M=k?vp(k):0,N=k&&k.segmentsCollected<10,P=k&&k.segmentsCollected>=10,F=Cp(n,t)&&typeof e?.expediteDiskFill==`function`,I=wp(n,t),L=hp(k).length>0,ee=Mp(n,t),R=!!ee,te=R&&Fp(n,t),ne=R?Math.max(0,1-Pp(ee)):1,re=R?t*ne:p,ie=Ip(t);return(0,J.jsxs)(dw,{children:[f?(0,J.jsx)(mw,{children:`Rebuilding ${h} x ${_} array - Ready in ${v}s`}):ie?(0,J.jsxs)(fw,{children:[(0,J.jsx)(pw,{"aria-hidden":`true`,title:`${g} read-cache blocks`,children:g}),(0,J.jsx)(bw,{role:`group`,"aria-label":R?`${h} read cache flushing to disk${te?` paused for tier match`:``}`:`${h} read cache`,children:Array.from({length:8},(e,r)=>{let i=Math.min(m,Math.max(0,re-r*m)),a=i>=m,o=!a&&i>0?i/m:0;return(0,J.jsx)(xw,{role:`img`,"aria-label":R?`${h} cache block ${r+1} flushing to disk`:`${h} cache block ${r+1}`,title:R?te?`Flush paused — matching tier claims this size first`:`Flushing read cache to disk (${Math.ceil(ee.remainingSeconds/Od(n,Uu(t)))}s)`:a?`${g} banked toward ${c??`the matching tier`}`:o>0?`Filling from Staging (${Math.round(o*100)}%)`:`Filling from Staging`,$full:a,$flushing:R&&(a||o>0),children:o>0?(0,J.jsx)(Sw,{$fill:o,$flushing:R}):null},r)})})]}):null,k&&!f?(0,J.jsxs)(fw,{children:[(0,J.jsxs)(pw,{"aria-hidden":`true`,title:`${h} write cache`,children:[`→ `,h]}),(0,J.jsx)(Cw,{role:`progressbar`,"aria-label":P?`${h} write cache flushing to disk`:`${h} write cache collecting${A?` paused for tier match`:``}`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round((P?M:j)*100),children:N?Array.from({length:10},(e,t)=>{let n=k.segmentsCollected,r=_p(k),i=t<n,a=t===n&&r>0;return(0,J.jsx)(ww,{$filled:i||a,$active:a||t===n&&!A,title:A?`Collect paused — matching tier claims those smaller disks first`:i?`Collected`:a?L?`Collecting from smaller disks and Staging`:`Filling from Staging`:I?`Filling from smaller disks and Staging`:`Waiting for Staging`},t)}):(0,J.jsx)(ww,{$filled:!0,$active:!0,$flushBar:!0,style:{flex:`1 1 100%`},children:(0,J.jsx)(Tw,{$fill:M})})})]}):null,(0,J.jsxs)(fw,{children:[(0,J.jsx)(pw,{"aria-hidden":`true`,title:`${h} disks`,children:h}),(0,J.jsx)(hw,{role:`group`,"aria-label":`${h} disks`,children:Array.from({length:9},(n,r)=>{let a=r<i,o=!a&&r<i+s,p=w!==null&&r===T,m=o&&!p&&F,g=o&&!p&&I&&r===i;return(0,J.jsx)(yw,{...p?{role:`progressbar`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":O}:m?null:{role:`img`},...m?{as:`button`,type:`button`,onClick:()=>e.expediteDiskFill(t)}:null,"aria-label":p?`${w===`provision`?`provisioning`:`rebuilding`} ${h} disk`:a?u?`${h} disk pulling into ${c}`:`full ${h} disk`:o?g?`empty ${h} disk queued for filling`:m?`empty ${h} disk — fill sooner from smaller disks`:`empty ${h} disk`:`not yet built ${h} disk`,title:p?`${w===`provision`?`Provisioning`:`Rebuilding`} this disk — ${O}%${D?` (paused)`:``}`:f?`This array is offline while it rebuilds`:a?u?`Pulling into 1 free ${c} — empties it, ready to fill again from Staging`:d?`${c??`Its matching tier`} has already moved past this size — can't fund that tier again until the next Purge${fp(t)?`, but can still fill a queued larger disk`:``}`:l?`Waiting its turn — the matching tier already has progress toward this level`:`Pulls automatically once ${h}'s own fixed corresponding tier reaches its matching level`:o?ie?`Built, waiting to fill from read cache`:g?`Queued — filling from smaller disks and Staging at once`:m?`Filling from Staging — click to also fill it from smaller disks`:`Built, filling from Staging`:`Not yet built`,$full:a,$empty:o,$pullEligible:a&&u,$activeKind:p?w:null,$progress:p?E:0,$paused:p&&D,$clickable:m,$queued:g},r)})})]})]})},Dw=K.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  width: 1rem;
  margin-right: 0.25rem;
  font-size: 0.75rem;
  line-height: 1;
  text-align: center;
  font-weight: 400;
`,Ow=K.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.lg};
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(${e=>e.theme.space.xl} + env(safe-area-inset-top))))
    ${e=>e.theme.space.lg} ${e=>e.theme.space.xl};
  color: ${e=>e.theme.color.text};
`,kw=K.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,Aw=K.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
`,jw=K.div`
  align-items: center;
  display: flex;
  justify-content: center;
  min-height: 1.9rem;
  position: relative;
  width: 100%;

  &::before {
    border-left: 2px dashed ${e=>e.theme.color.borderStrong};
    bottom: 0;
    content: '';
    left: 50%;
    position: absolute;
    top: 0;
  }

  > * {
    position: relative;
  }
`,Mw=K.div`
  height: 0.6rem;
`,Nw=K.div`
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  margin-left: auto;
  gap: 4px;
  ${e=>e.$inline?`flex-direction: column; align-items:stretch; width:calc((100% - 2 * var(--power-gap, 6px)) / 3);`:``}
`,Pw=K.span`
  color: ${e=>e.theme.color.textMuted};
  flex: 0 0 auto;
  font-size: 0.78em;
  font-weight: 400;
  white-space: nowrap;
`,Fw=K.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding: 0.45rem 0.6rem;
  border-radius: ${e=>e.theme.radius.lg};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.$selected?e.theme.color.warn:e.theme.color.border};
  ${e=>e.$inline?`border:0; padding:0; background:transparent; border-radius:0; gap:2px;`:``}
`,Iw=K.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.md};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
`,Lw=K.div`
  display: flex;
  align-items: center;
  flex-wrap: ${e=>e.$inline?`nowrap`:`wrap`};
  gap: 4px ${e=>e.theme.space.xs};
  width: 100%;
`,Rw=K.button`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 0.5rem;
  min-width: fit-content;
  border: none;
  border-radius: ${e=>e.theme.radius.sm};
  background: none;
  padding: 4px;
  cursor: pointer;
  color: inherit;
  font: inherit;
  text-align: left;
  ${e=>e.$inline?`--tier-icon-width:1.15rem; --tier-label-gap:4px; min-width:0; gap:var(--tier-label-gap); min-height:44px; padding:0; align-items:flex-start;`:``}
  ${e=>e.$inline?`[data-inline-tier-title] {flex-wrap:wrap;gap:2px 4px;} [data-inline-tier-title][data-inline-merge-shown] {flex-wrap:nowrap;} [data-inline-tier-body] {gap:4px;min-width:0;} [data-inline-tier-symbol] {line-height:1.15;} [data-inline-tier-symbol] {width:var(--tier-icon-width);} [role=group] {gap:2px;} [role=group] > span {width:.54rem;height:.54rem;}`:``}

  &:hover {
    filter: brightness(1.15);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,zw=K.span`
  flex: 0 0 auto;
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
`,Bw=K.span`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 5px;
`,Vw=K.span`
  align-items: baseline;
  display: flex;
  gap: 0.35rem;
  min-width: 0;
`,Hw=K(Pw)`
  flex-shrink: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,Uw=K.span`
  display: inline-flex;
  align-items: baseline;
  gap: 0.32em;
  margin-inline-start: auto;
  flex: 0 0 auto;
  color: ${e=>e.$phase===`running`?e.theme.color.warn:e.$phase===`ready`?e.theme.color.good:e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  white-space: nowrap;
`,Ww=K.span`
  display: inline-grid;
  grid-template-columns: repeat(${8}, 1em);
  align-items: center;
  font-size: 0.58rem;
  text-align: center;
  color: ${e=>e.theme.color.text};
  & > :not([data-full]) {
    filter: grayscale(1);
    opacity: 0.34;
  }
`,Gw=K.span`
  flex: 0 0 auto;
  width: 1.6rem;
  font-size: 1.15rem;
  text-align: center;
`,Kw=K.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: nowrap;
  justify-content: flex-start;
  gap: 3px;
`,qw=K.span`
  width: ${e=>e.$alignHeader?`calc(100% + var(--tier-icon-width) + var(--tier-label-gap))`:e.$fullWidth?`100%`:`min(100%, 10rem)`};
  margin-inline-start: ${e=>e.$alignHeader?`calc(-1 * (var(--tier-icon-width) + var(--tier-label-gap)))`:`0`};
  margin-block-start: ${e=>e.$alignHeader?`.55rem`:`0`};
  display:grid;
  grid-template-columns:repeat(10,minmax(0,1fr));
  gap:2px;
  height:.38rem;
  & > i {
    border-radius:2px;
    background:${e=>e.theme.color.borderStrong};
  }
  & > i[data-full] {background:${e=>e.theme.color.good};}
`,Jw=K.span`
  flex: 0 0 auto;
  width: 0.62rem;
  height: 0.62rem;
  border-radius: 50%;
  border: 1.2px solid ${e=>e.$filled?e.theme.color.good:e.theme.color.borderStrong};
  background: ${e=>e.$filled?e.theme.color.good:`transparent`};
`,Yw=K(Y)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
  ${e=>e.$largeTarget?`min-height:44px; min-width:44px;`:``}
`,Xw=K(Yw)`
  border-radius: 999px;
  font-size: 0.72rem;
  min-height: 1.45rem;
  min-width: 4.5rem;
  padding: 0.1em 0.75em;
  ${e=>e.$largeTarget?`border-radius:.55rem; min-height:44px; min-width:44px; width:100%; padding-inline:.15rem;`:``}
`,Zw=K(Yw)`
  min-height: 1.9rem;
  min-width: 3.9rem;
`,Qw=K.span`
  align-items: center;
  background: ${e=>{let t=e.$running?e.theme.color.warn:e.theme.color.accent,n=e.$running?100:Math.round(e.$fill*100);return`linear-gradient(90deg, color-mix(in srgb, ${t} 28%, ${e.theme.color.surfaceSunken}) ${n}%, ${e.theme.color.surfaceSunken} ${n}%)`}};
  border: 1px solid ${e=>e.$running?e.theme.color.warn:e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.$running?e.theme.color.warn:e.theme.color.text};
  display: inline-flex;
  font-size: 0.78em;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  justify-content: center;
  min-height: 1.9rem;
  min-width: 3.9rem;
  padding: 0 0.6em;
  white-space: nowrap;
`,$w=K.p`
  margin: 0;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,eT=K(Yw)`
  &&, &&:disabled {
    min-height: 44px;
    padding: 0;
    border: 0;
    box-shadow: none;
    background: transparent;
  }
  &&:active:not(:disabled) { transform: none; }
  &&:active:not(:disabled) > span { transform: translateY(1px); }
`,tT=K.span`
  width: 100%;
  height: 27px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  white-space: nowrap;
  line-height: 1;
  font-size: .76rem;
  font-weight: 700;
  border: 1.5px solid currentColor;
  border-radius: 6px;
  background: ${e=>e.theme.color.surfaceSunken};
  ${e=>e.theme.game&&`
    border-width: 2px;
    border-radius: ${e.theme.game.corner??`9px`};
    background-image: linear-gradient(to bottom, ${e.theme.game.bevelHigh}, transparent 60%);
    box-shadow: inset 0 1px 0 ${e.theme.game.bevelHigh},
      0 2px 0 color-mix(in srgb, currentColor 45%, ${e.theme.game.depth});
  `}
`,nT=K.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;

  ${e=>e.$inCard?`display:grid; grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--power-gap, 6px);margin-top:2px;`:``}
  > button {
    flex: 1 1 0;
    min-width: 0;
    ${e=>e.$inCard?`padding-inline: .15em;`:``}
    @media (max-width: 374px) {
      padding-inline: 0.15em;
    }
  }
`,rT=[{key:`core`,label:`Cells`,symbol:Nv[0],countField:`computeCores`,mergeOutputLabel:`Battery`,mergeOutputField:`computeNodes`,mergeAction:`mergeComputeCoresIntoNode`,autoFlagField:`autoMergeCoresIntoNode`,autoCostLabel:`Batteries`,autoCostField:`computeNodes`,enableAutoAction:`enableAutoMergeCoresIntoNode`,autoAriaLabel:`unlock the Charger for Cells into Batteries`,startAction:`startComputeCoresMerge`,timerField:`computeCoresMergeRemainingSeconds`},{key:`nodesIntoCluster`,label:`Batteries`,symbol:Nv[1],countField:`computeNodes`,mergeOutputLabel:`Pack`,mergeOutputField:`computeClusters`,mergeAction:`mergeComputeNodesIntoCluster`,autoFlagField:`autoMergeNodesIntoCluster`,autoCostLabel:`Packs`,autoCostField:`computeClusters`,enableAutoAction:`enableAutoMergeNodesIntoCluster`,autoAriaLabel:`unlock the Charger for Batteries into Packs`,startAction:`startComputeNodesMerge`,timerField:`computeNodesMergeRemainingSeconds`},{key:`clustersIntoNetwork`,label:`Packs`,symbol:Nv[2],countField:`computeClusters`,mergeOutputLabel:`Bank`,mergeOutputField:`computeNetworks`,mergeAction:`mergeComputeClustersIntoNetwork`,autoFlagField:`autoMergeClustersIntoNetwork`,autoCostLabel:`Banks`,autoCostField:`computeNetworks`,enableAutoAction:`enableAutoMergeClustersIntoNetwork`,autoAriaLabel:`unlock the Charger for Packs into Banks`,startAction:`startComputeClustersMerge`,timerField:`computeClustersMergeRemainingSeconds`},{key:`networksIntoGrid`,label:`Banks`,symbol:Nv[3],countField:`computeNetworks`,mergeOutputLabel:`Generator`,mergeOutputField:`computeGrids`,mergeAction:`mergeComputeNetworksIntoGrid`,autoFlagField:`autoMergeNetworksIntoGrid`,autoCostLabel:`Generators`,autoCostField:`computeGrids`,enableAutoAction:`enableAutoMergeNetworksIntoGrid`,autoAriaLabel:`unlock the Charger for Banks into Generators`,startAction:`startComputeNetworksMerge`,timerField:`computeNetworksMergeRemainingSeconds`},{key:`gridsIntoFabric`,label:`Generators`,symbol:Nv[4],countField:`computeGrids`,mergeOutputLabel:`Turbine`,mergeOutputField:`computeFabrics`,mergeAction:`mergeComputeGridsIntoFabric`,autoFlagField:`autoMergeGridsIntoFabric`,autoCostLabel:`Turbines`,autoCostField:`computeFabrics`,enableAutoAction:`enableAutoMergeGridsIntoFabric`,autoAriaLabel:`unlock the Charger for Generators into Turbines`,startAction:`startComputeGridsMerge`,timerField:`computeGridsMergeRemainingSeconds`},{key:`fabricsIntoCloud`,label:`Turbines`,symbol:Nv[5],countField:`computeFabrics`,mergeOutputLabel:`Plant`,mergeOutputField:`computeClouds`,mergeAction:`mergeComputeFabricsIntoCloud`,autoFlagField:`autoMergeFabricsIntoCloud`,autoCostLabel:`Plants`,autoCostField:`computeClouds`,enableAutoAction:`enableAutoMergeFabricsIntoCloud`,autoAriaLabel:`unlock the Charger for Turbines into Plants`,startAction:`startComputeFabricsMerge`,timerField:`computeFabricsMergeRemainingSeconds`},{key:`cloudsIntoDatacenter`,label:`Plants`,symbol:Nv[6],countField:`computeClouds`,mergeOutputLabel:`Grid`,mergeOutputField:`computeDatacenters`,mergeAction:`mergeComputeCloudsIntoDatacenter`,autoFlagField:`autoMergeCloudsIntoDatacenter`,autoCostLabel:`Grids`,autoCostField:`computeDatacenters`,enableAutoAction:`enableAutoMergeCloudsIntoDatacenter`,autoAriaLabel:`unlock the Charger for Plants into Grids`,startAction:`startComputeCloudsMerge`,timerField:`computeCloudsMergeRemainingSeconds`},{key:`datacentersIntoSupercomputer`,label:`Grids`,symbol:Nv[7],countField:`computeDatacenters`,mergeOutputLabel:`Reactor`,mergeOutputField:`computeSupercomputers`,mergeAction:`mergeComputeDatacentersIntoSupercomputer`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,autoCostLabel:`Reactors`,autoCostField:`computeSupercomputers`,enableAutoAction:`enableAutoMergeDatacentersIntoSupercomputer`,autoAriaLabel:`unlock the Charger for Grids into Reactors`,startAction:`startComputeDatacentersMerge`,timerField:`computeDatacentersMergeRemainingSeconds`},{key:`supercomputersIntoMegacomputer`,label:`Reactors`,symbol:Nv[8],countField:`computeSupercomputers`,mergeOutputLabel:`Fusion`,mergeOutputField:`computeMegacomputers`,mergeAction:`mergeComputeSupercomputersIntoMegacomputer`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,autoCostLabel:`Fusions`,autoCostField:`computeMegacomputers`,enableAutoAction:`enableAutoMergeSupercomputersIntoMegacomputer`,autoAriaLabel:`unlock the Charger for Reactors into Fusions`,startAction:`startComputeSupercomputersMerge`,timerField:`computeSupercomputersMergeRemainingSeconds`},{key:`megacomputer`,label:`Fusions`,symbol:Nv[9],countField:`computeMegacomputers`}],iT=(e,t,n)=>e>=8&&t<n,aT=({game:e,requestedBoostTierIndex:t,embedded:n=!1,collapsed:r=!1,onOpen:i,phoneToggle:a=!1,boostStatus:o,tierLabel:s})=>{let c=(0,W.useId)(),l=(0,W.useRef)(null),u=(0,W.useRef)(!1),d=e=>{a&&(u.current=e.currentTarget===document.activeElement),i?.(e)};(0,W.useLayoutEffect)(()=>{u.current&&(u.current=!1,l.current?.focus({preventScroll:!0}))},[r]);let{actions:f,state:p}=e,{intro:m}=p,h=mg(m),g=h.length>0,_=n&&h.some(e=>e.queue[0]===t),v=h.map(e=>e.queue[0]),y=rT.reduce((e,t,n)=>(m[t.countField]??0)>0?n:t.autoFlagField&&(m[t.autoFlagField]||_h(p,t.autoFlagField)>0)?Math.max(e,n+1):e,0),b=Math.min(rT.length,y+2),x=e=>{let t=rT[e],n=rT[e-1];return e===0||rT.some((t,n)=>n>=e&&(m[t.countField]??0)>0)||t.autoFlagField&&m[t.autoFlagField]||(m[t.timerField]??0)>0||v.includes(e+1)||n&&((m[n.countField]??0)>=8||m[n.autoFlagField])},[S,C]=(0,W.useState)(()=>{if(n||m.computeMergePageUnlocked&&t>=1&&t<=b&&x(t-1))return t;let e=rT.reduce((e,t,n)=>t.autoFlagField&&m[t.autoFlagField]?n+1:e,0);return e>0?e:mg(m)[0]?.queue[0]??1}),w=m.computeMergePageUnlocked||n?S:1,T=w?rT[w-1]:null,E=n?rT[t-1]:null;if(n&&r&&E){let e=p.intro[E.countField]??0,{autoFlagField:n,mergeOutputField:r,mergeOutputLabel:i,mergeAction:a,label:c,symbol:u}=E,h=n&&_h(p,n)<10,g=m.computeMergePageUnlocked&&n&&!m[n]&&(h?e>=8:iT(e,m[r]??0,jm(p,r))),_=h?`this tier’s Charger`:`1 ${i?.toLowerCase()}`,v=h?`🔌`:rT[t]?.symbol;return(0,J.jsxs)(Fw,{$inline:!0,children:[(0,J.jsxs)(Rw,{ref:l,type:`button`,"aria-label":`${s} Power`,"aria-description":`${e} ready${o?`, ${o}`:``}`,"aria-expanded":!1,onClick:d,style:{minHeight:44,display:`grid`,alignContent:`center`,gap:5,width:`100%`,paddingInline:0},children:[(0,J.jsxs)(`span`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`baseline`,gap:6,width:`100%`},children:[(0,J.jsxs)(`span`,{style:{display:`flex`,alignItems:`baseline`,gap:6},children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:E.symbol}),(0,J.jsx)(zw,{children:E.label}),(0,J.jsxs)(Pw,{children:[`→ `,Iv(t)]})]}),(0,J.jsx)(Pw,{children:o??`${Z(e)} ready`})]}),(0,J.jsx)(qw,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(t,n)=>(0,J.jsx)(`i`,{"data-full":n<e?``:void 0},n))})]}),g&&(0,J.jsx)(Xw,{$largeTarget:!0,type:`button`,variant:`success`,"aria-label":`Charge up 8 ${c.toLowerCase()} into ${_}`,onClick:e=>{e.currentTarget===document.activeElement&&l.current?.focus({preventScroll:!0}),f[a]()},children:(0,J.jsxs)(ma,{children:[`Charge up `,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`8 ${u} → ${v}`})]})})]})}let D=`Costs 1 ${ii[w-1]} per Boost`,O=T&&(0,J.jsxs)(J.Fragment,{children:[!m.computeMergePageUnlocked&&!n&&(0,J.jsx)($w,{title:`Boosts ${Iv(w,`name`)}`,children:`Boosts ${Iv(w)}`}),!n&&(0,J.jsx)($w,{title:D,children:`🏷️ 1 ${T.symbol}`}),(0,J.jsx)(nT,{$inCard:n,role:`group`,"aria-label":`compute boost`,children:Object.keys(ni).map(e=>{let t=dg(e,w),r=fg(e,w),i=Pv[e].label,a=!!hg(m,e),o=`×${t} production, ${Fv(r)}`;return(0,J.jsx)(n?eT:Yw,{"aria-label":a?`queue ${i.toLowerCase()} compute boost`:`activate ${i.toLowerCase()} compute boost`,"aria-description":n?`${D}; ${o}`:void 0,disabled:!Sg(p,e,w),onClick:()=>f.activateComputeBoost(e,w),title:a?`Queue ${i}: runs after the current one, ${o}. ${D} — up to 10x`:`${i}: ${o}. ${D} — runs alongside other boosts and adds up`,type:`button`,variant:`prestige`,children:n?(0,J.jsxs)(tT,{"aria-hidden":`true`,"data-boost-face":!0,children:[(0,J.jsxs)(`span`,{children:[Pv[e].icon,a?`+`:``]}),(0,J.jsxs)(`span`,{children:[`×`,t,` · `,Fv(r)]})]}):(0,J.jsx)(ma,{children:`${Pv[e].icon} ×${t} · ${Fv(r)}`})},e)})})]});return(0,J.jsxs)(Ow,{style:n?{padding:`0`,gap:0,maxWidth:`100%`,width:`100%`}:void 0,children:[!n&&(0,J.jsx)(T5,{hidden:g,title:`Power`}),g&&!n&&(0,J.jsx)(Xv,{actions:f,state:p}),!g&&!n&&(0,J.jsx)($w,{children:`No boost running`}),!m.computeMergePageUnlocked&&!n&&(0,J.jsx)(Iw,{"aria-label":`boost`,children:O}),m.computeMergePageUnlocked||n?(0,J.jsx)(Aw,{"aria-label":`compute entities`,children:rT.slice(0,n?t:b).map((e,r)=>{let a=r+1;if(n&&t!==a)return null;let u=m[e.countField]??0,h=!!e.autoFlagField&&(!n||m.computeMergePageUnlocked),g=h?!!m[e.autoFlagField]:!1,v=e.autoCostField?m[e.autoCostField]??0:0,y=h&&!g&&v>=10,b=h?_h(p,e.autoFlagField):0,S=h&&!g&&b<10,T=Math.min(100,v/10*100),E=e.timerField?m[e.timerField]??0:0,D=E>0,k=h?jm(p,e.mergeOutputField):10,A=h?Nm(p,a):0,j=Math.min(u,10),M=!n||!g?null:D?`running`:p.computeAutoChargeEnabled??!0?(m[e.mergeOutputField]??0)>=k?`capped`:A>=8?jh(p,r)>0?`ready`:`waiting`:`collecting`:`paused`,N=`${A}/8`,P=M?`${N} merge slots filled · ${{running:`Auto-charge running, ${nu(Math.ceil(E))} left`,paused:`Auto-charge paused`,capped:`${e.mergeOutputLabel} storage full`,ready:`Ready to auto-charge`,waiting:`Waiting for pool bandwidth`,collecting:`Collecting for auto-charge`}[M]}`:void 0,F=M===`running`?`⏳ ${Fv(Math.ceil(E))}`:{paused:`⏸`,capped:`⊘`,waiting:`…`}[M],I=h&&(!g||w===a||D||A>0);if(w!==a&&!x(r))return null;let L=rT[r+1]?.symbol??`⬆`,ee=h&&!g&&(0,J.jsx)(Xw,{$largeTarget:n,"aria-label":`charge up 8 ${e.label.toLowerCase()} into 1 ${e.mergeOutputLabel.toLowerCase()}`,disabled:S?u<8:!iT(u,m[e.mergeOutputField]??0,k),onClick:()=>f[e.mergeAction](),title:S?`Charge up: spend 8 ${e.label} into this tier's Charger (${b}/10) — the first 10 charges unlock Auto-charge, then it charges automatically`:(m[e.mergeOutputField]??0)>=k?`${e.mergeOutputLabel} is already at the max of ${k}`:`Charge up: spend 8 ${e.label} for 1 ${e.mergeOutputLabel}`,type:`button`,variant:`success`,children:n?(0,J.jsx)(ma,{children:`8 ${e.symbol} · ${S?`${b}/10 🔌`:`→1 ${L}`}`}):(0,J.jsx)(ma,{children:`${e.symbol} 8→1 ${S?`🔌`:L}`})}),R=h&&(g?(0,J.jsx)(Qw,{$fill:A/8,$running:D,"aria-label":D?`${e.label} charger, auto-charge in progress, ${nu(E)} left`:`${e.label} charger, ${A}/8 filled`,role:`img`,title:D?`Auto-charging: ${nu(E)} left`:`Charger: ${A}/8 — fills past 10 held and charges on its own when full`,children:D?`⏳ ${nu(E)}`:`🔌 ${A}/8`}):y?(0,J.jsx)(Zw,{"aria-label":e.autoAriaLabel,onClick:()=>f[e.enableAutoAction](),title:`Unlock this tier's Charger now: sacrifice 10 of your ${Z(v)} ${e.autoCostLabel}`,type:`button`,variant:`info`,$progress:T,children:(0,J.jsx)(ma,{children:`🔓 10/10`})}):(0,J.jsx)(Qw,{$fill:b/10,"aria-label":`${e.label} charger unlock, ${b}/10 charges`,role:`img`,title:`Charger: ${b}/10 — this tier's first 10 charges build it, then it charges on its own whenever ${e.label} is completely full`,children:`🔓 ${b}/10`})),te=h&&!g&&I;return(0,J.jsxs)(W.Fragment,{children:[(0,J.jsxs)(Fw,{$inline:n,"data-boost-tier":!0,"aria-label":`${e.label} tier`,$selected:w===a,children:[(0,J.jsxs)(Lw,{$inline:n,children:[(0,J.jsxs)(Rw,{$inline:n,ref:n&&i?l:void 0,style:n&&g?{position:`relative`,paddingBottom:`.55rem`}:void 0,as:n&&!i?`div`:`button`,type:n&&!i?void 0:`button`,onClick:n?i?d:void 0:()=>C(a),"aria-pressed":n?void 0:w===a,"aria-expanded":n&&i?!0:void 0,"aria-label":n?`${s} Power`:`select ${e.label} to fund a compute boost`,"aria-description":n&&!M?`${e.label}, ${Z(j)} ready`:void 0,"aria-describedby":M?c:void 0,title:`Select ${e.label} to show its Boost presets — they'll boost ${Iv(a,`name`)}`,$selected:w===a,children:[(0,J.jsx)(Gw,{"data-inline-tier-symbol":!0,"aria-hidden":`true`,children:e.symbol}),(0,J.jsxs)(Bw,{"data-inline-tier-body":!0,children:[(0,J.jsxs)(Vw,{"data-inline-tier-title":!0,"data-inline-merge-shown":M?``:void 0,children:[(0,J.jsxs)(zw,{children:[e.label,(0,J.jsx)(ha,{children:` ${Z(j)}/10`})]}),(0,J.jsxs)(Hw,{"aria-hidden":`true`,children:[`→ `,Iv(a)]}),M&&(0,J.jsxs)(Uw,{title:P,$phase:M,"data-inline-merge-status":!0,children:[(0,J.jsx)(Ww,{"aria-hidden":`true`,"data-inline-merge-inputs":!0,children:Array.from({length:8},(t,n)=>(0,J.jsx)(`span`,{"data-full":n<A?``:void 0,children:e.symbol},n))}),(0,J.jsxs)(`span`,{"aria-hidden":`true`,"data-inline-merge-output":!0,children:[`→ `,L]}),F&&(0,J.jsx)(`span`,{"aria-hidden":`true`,children:F}),(0,J.jsxs)(ha,{id:c,children:[e.label,`, `,Z(j),` ready; `,e.label,` into `,e.mergeOutputLabel,`; `,P]})]})]}),n?!g&&(0,J.jsx)(qw,{$alignHeader:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(e,t)=>(0,J.jsx)(`i`,{"data-full":t<j?``:void 0},t))}):(0,J.jsx)(Kw,{role:`group`,"aria-label":`${e.label} slots`,children:Array.from({length:10},(e,t)=>(0,J.jsx)(Jw,{$filled:t<j,"aria-hidden":`true`},t))}),n&&o&&!_&&(0,J.jsx)(Pw,{children:o})]}),n&&g&&(0,J.jsx)(J.Fragment,{children:(0,J.jsx)(qw,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,style:{position:`absolute`,bottom:0,left:0},children:Array.from({length:10},(e,t)=>(0,J.jsx)(`i`,{"data-full":t<j?``:void 0},t))})})]}),!(n&&g)&&R&&(0,J.jsx)(Nw,{$inline:n,children:n&&te?(0,J.jsxs)(J.Fragment,{children:[ee,y&&R]}):R})]}),w===a&&O]}),!n&&(te?(0,J.jsx)(jw,{children:ee}):(0,J.jsx)(Mw,{}))]},e.key)})}):(0,J.jsx)(kw,{children:`${Nv[0]} ${Z(m.computeCores??0)}/10 · ${Nv[1]} ${Z(m.computeNodes??0)}/10`}),_&&(0,J.jsx)(Xv,{actions:f,state:p,tierIndex:t})]})},oT=K.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${e=>e.theme.space.md};
  width: 100%;
`,sT=K.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,cT=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,lT=K.h4`
  display: flex;
  align-items: baseline;
  gap: ${e=>e.theme.space.xs};
  margin: 0;
  min-width: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  color: ${e=>e.theme.color.text};
`,uT=K.button`
  display: inline-flex;
  align-items: baseline;
  gap: inherit;
  padding: 0;
  border: 0;
  border-radius: 0.25rem;
  min-block-size: 24px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`,dT=K.span`
  flex-shrink: 0;
`,fT=K.div`
  position: relative;
  width: 100%;
  /* Insets the text to the same left/right edges as the pool tile above; a header-only render's
     container (a collapsed pool card's lake row) supplies its own padding instead. */
  padding: ${e=>e.$flush?`0`:`0 0.25rem`};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`,pT=K.span`
  display:inline-block;
  flex:none;
  width:.42rem;
  height:.42rem;
  margin-inline-start:.35rem;
  border-radius:50%;
  background:${e=>e.$important?e.theme.color.warn:e.theme.color.good};
`,mT=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
  font-variant-numeric: tabular-nums;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;

  & > p {
    text-align: left;
  }
`,hT=K.span`
  position: absolute;
  left: 50%;
  /* With the collapsed header's bar below, center on the title + sub rows only (bar = 4px + 0.3rem margin). */
  top: ${e=>e.$withBar?`calc(50% - 2px - 0.15rem)`:`50%`};
  transform: translate(-50%, -50%);
  pointer-events: none;
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-shadow: 0 0 2px ${e=>e.theme.color.surface};
`,gT=K.div`
  position: relative;
  width: 100%;
  height: 4px;
  margin-top: 0.3rem;
  border-radius: 2px;
  overflow: hidden;
  background: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 70%, ${e=>e.theme.color.surface});

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: ${e=>e.theme.color.accent};
    transform-origin: left center;
    transform: scaleX(${e=>e.$fill??0});
  }
`,_T=K.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,vT=K.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,yT=e=>{let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:nu(t)},bT=K.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
  font-variant-numeric: tabular-nums;
`,xT=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,ST=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: ${e=>e.$tapeDrive?`minmax(3.4rem, max-content)`:`3.4rem`} minmax(0, 1fr);
  width: 100%;
`,CT=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,wT=K(CT)`
  line-height: 1.15;
  white-space: normal;

  > span {
    display: block;
    white-space: nowrap;
  }
`,TT=K.div`
  position: relative;
  width: 100%;
  min-height: 1.8rem;
  border-radius: ${e=>e.theme.radius.md};
  overflow: hidden;
  background: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 45%, ${e=>e.theme.color.surface});
  display: flex;
  align-items: center;
  justify-content: center;
`,ET=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.35;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,DT=K.span`
  position: relative;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,OT=K.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  justify-content: space-between;
  margin-top: 0.15rem;
`,kT=K.div`
  position: relative;
  flex: 1 1 1.2rem;
  min-width: 0;
  max-width: 2rem;
  aspect-ratio: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 50%;
  border: 1.5px solid ${e=>e.$full?e.theme.color.accent:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?`color-mix(in srgb, ${e.theme.color.accent} 40%, transparent)`:`transparent`};
`,AT=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.8;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,jT=K(Y)`
  /* Left padding gives back the 1px border so the pill's text lines up with the title above. */
  padding: 0 0.5rem 0 calc(0.5rem - 1px);
  min-height: 0;
  border-width: 1px;
  font-size: ${e=>e.theme.type.scale.xs.size};
  /* 12px line + 1px borders = the 14px of the pool tile's own second line. */
  line-height: 12px;

  &::before {
    content: '';
    position: absolute;
    inset: -6px -1px;
  }
  /* The pill's own padding must not shift its label off the lake's left/right text edges. */
  margin: 0 -0.5rem;
`,MT=K.hr`
  width: 100%;
  border: none;
  border-top: 1px solid ${e=>e.theme.color.border};
  margin: 0;
`,NT=(e,t)=>`${e.toLocaleString(`en-US`)} ${t}`,PT=e=>{let t=[];for(let n=1;n<=10;n+=1){let r=getDataLakeDepositedUnits(n)(e),i=Zp(e,n),a=Qp(e,n)>0;(r>0||(i?.purchased??0)>0||(i?.boostersUnlocked??!1)||a)&&t.push(n)}return t},FT=({actions:e,state:t,bare:n=!1,tierIndex:r,section:i,onOpenPower:a,onToggle:o,expanded:s})=>{let c=i!==`body`,l=i!==`header`,u=i===`header`,{requestReset:d,dialog:f}=K7([r,t.era?.count,t.purge?.count,JSON.stringify(t.intro?.poolResetCount??{})].join(`:`)),p=r==null?PT(t):[r];if(p.length===0)return null;let m=(0,J.jsx)(oT,{children:p.map(n=>{let r=Xp(n),i=Om(n)(t),f=ai[n-1]??`Cells`,p=ii[n-1]??`Cell`,m=nh(n),h=em(t,n),g=!$p(t,n)&&mi[Qp(t,n)+1],_=Kf(h*m,n),v=Kf(i*m,n),y=im(t,n),b=sm(t,n),x=cm(t,n),S=dm(t,n),C=(y[1e3]??0)>0,w=ui.includes(S?.target),T=C?Math.min(li,si.reduce((e,t)=>e+(b[t]??0)*t,0)+um(t,n)):0,E=hm(t,n),D=gm(t,n),O=ph(t,n),k=dh(t,n),A=Em(t,n),j=Wu(t,n),M=Jm(t,n),N=Bm(t,n),P=!N&&Vm(t,n),F=qm(t,n),I=Xm(t,n),L=mm(t,n)*m,ee=_m(t,n),R=ee&&lh(t,n),te=R||ee&&j&&Cd(t,n)>=xd(t,n)?vd(t,n)*(R?Od(t,n):1)*Tm(t,n):0,ne=I||O&&!F&&!P&&!N,re=o&&u?n5(t,n):null,ie={flush:`Flush Pool`,scale:`Scale Out`,buy:`Buy ${p}`}[re?.kind],ae=i*m,oe=!ne&&A&&!P&&te>0&&i<=h&&L<ae?yT((ae-L)/te):null,z=A?E/100:0,B=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Dw,{children:Mv}),v,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:` → ${Nv[n-1]}`})]}),se=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(dT,{children:[(0,J.jsx)(Dw,{children:`🏞️`}),r]}),(0,J.jsx)(`span`,{children:`Lake`})]}),ce=`${A?E:0}%`;return(0,J.jsxs)(sT,{"aria-label":c?`${r} lake`:void 0,children:[c&&(0,J.jsxs)(fT,{$flush:u,children:[(0,J.jsxs)(cT,{children:[(0,J.jsx)(lT,{title:`${r} Data Lake — funds ${f}`,children:o?(0,J.jsxs)(uT,{type:`button`,"aria-label":`${r} Lake`,"aria-description":u&&ie?`${ie} available`:void 0,"aria-expanded":s,onClick:o,children:[se,u&&ie&&(0,J.jsx)(pT,{"data-lake-attention":ie,"aria-hidden":`true`,$important:re?.level===`high`})]}):a?(0,J.jsx)(uT,{type:`button`,"aria-label":`${r} Lake: Go to Power`,onClick:()=>a(n),children:se}):se}),(0,J.jsxs)(_T,{title:`Current fill speed`,children:[`⚡ `,Wf(te),`/s`]})]}),(!o||!u)&&(0,J.jsxs)(mT,{children:[F?(0,J.jsx)(bT,{title:`Auto-converting toward the next ${p} — drawing from this pool's own staging until ${v} is banked, then buys 1 and stops`,children:B}):P?(0,J.jsx)(bT,{title:`${f} are already at the max — spend or charge it up first`,children:B}):M?(0,J.jsx)(bT,{title:`Automatically buys the next ${p} for ${v} whenever this lake has enough stored`,children:B}):N?(0,J.jsx)(jT,{"aria-label":`buy 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Buy 1 ${p} for ${v}`,type:`button`,variant:`success`,children:(0,J.jsx)(ma,{children:B})}):A?(0,J.jsx)(jT,{"aria-label":`start converting toward 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Draws from this pool's own staging automatically until ${v} is banked, then buys 1 ${p} and stops — automatic overflow fill takes over once this entire pool is built`,type:`button`,variant:`success`,children:(0,J.jsx)(ma,{children:B})}):(0,J.jsx)(bT,{title:`Build a ${Wf(m)} disk in Storage to unlock ${f} here`,children:B}),I?(0,J.jsx)(jT,{"aria-label":`flush the ${r} Storage Pool`,onClick:()=>d({key:`compactPool`,title:`Flush ${r} Storage Pool?`,confirmLabel:`Flush Pool`,gain:[`+${NT(1e3,r)} permanent Tape Drive capacity`,`Free rebuild`],lose:[`This pool’s live storage`,`This pool’s lake contents`],keep:[`Other pools`,`Power`,`Earlier pool bonuses`,`Factory progress`],run:()=>e.flushStoragePool(n)}),title:`Empty this pool and lake, add ${NT(1e3,r)} of permanent Tape Drive capacity, and begin free automatic disk rebuilding`,type:`button`,variant:`prestige`,children:(0,J.jsx)(ma,{children:`🗜 Flush Pool`})}):O&&!F&&!P&&!N?(0,J.jsx)(jT,{"aria-label":`increase the ${r} Data Lake's capacity ×10`,onClick:()=>d({key:`scaleOut`,title:`Scale Out ${r}?`,confirmLabel:`Scale Out`,gain:`Capacity: ${_} → ${Kf(g*m,n)}`,lose:[`Deposits in this lake`],keep:[`Storage Pool disks`,`Power`,`Other lakes`],run:()=>e.doubleDataLakeCapacity(n)}),title:`Empties the lake (${Wf(k)} banked) to grow its capacity from ${_} to ${Kf(g*m,n)} — unlocked by completing that array in Storage`,type:`button`,variant:`prestige`,children:(0,J.jsx)(ma,{children:`⚡ Scale Out`})}):oe?(0,J.jsxs)(vT,{title:`Time until the next Cell's cost is banked at the current fill speed`,children:[`⏳ `,oe]}):null]}),u?(0,J.jsx)(hT,{$withBar:!0,title:D?`Banked toward the next ${p} (${v})`:`The next ${p} costs more than this lake can hold (${v}) — Scale Out or Flush Pool`,children:ce}):(0,J.jsx)(hT,{$withBar:!0,title:`Currently filled`,children:Cf($f(L,n))}),(0,J.jsx)(gT,{role:`progressbar`,"aria-label":`${r} lake fill progress`,"aria-valuenow":A?E:0,"aria-valuemin":0,"aria-valuemax":100,$fill:z})]}),l&&C&&(0,J.jsxs)(TT,{role:`progressbar`,"aria-label":`${r} storage ready for Tape Drives`,"aria-valuenow":Math.floor(T*100)/100,"aria-valuemin":0,"aria-valuemax":1e3,"aria-valuetext":`${Kf(Math.floor(T*100)/100*m,n)} of ${NT(1e3,r)}`,title:`Spend the data already stored on Boosters, or let it fill before consolidating into a Tape Drive`,children:[(0,J.jsx)(ET,{$fill:T/1e3}),(0,J.jsxs)(DT,{children:[Kf(Math.floor(T*100)/100*m,n),` / `,NT(1e3,r)]})]}),l&&!C&&(()=>{let e=A?um(t,n):0,i=Wf(m);return(0,J.jsxs)(TT,{role:`progressbar`,"aria-label":`${r} lake pool — fills its ${i} buffer`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,title:A?`${r} Lake buffer — pool input fills this permanent ${i} buffer first; each full buffer is then moved into a ${i} disk (or consolidated with 9 disks of every smaller size into a larger one)`:`${r} Lake pool — waiting on a ${i} disk to be built in Storage before this can start filling`,children:[(0,J.jsx)(ET,{$fill:e}),(0,J.jsx)(DT,{children:A?`${Wf(x)} / ${i} buffer`:`Locked · 0 / ${i}`})]})})(),l&&S&&(!C||w)&&(()=>{let e=fm(t,n),i=w,a=i?`${NT(S.target,r)} Tape Drive`:`${Kf(m*S.target,n)} disk`;return(0,J.jsxs)(`div`,{title:`Moving the full buffer${S.target>1?` and all smaller storage`:``} into one ${a}`,children:[(0,J.jsxs)(OT,{children:[(0,J.jsxs)(`span`,{children:[`→ `,a]}),(0,J.jsxs)(`span`,{children:[Math.round(e*100),`%`]})]}),(0,J.jsx)(gT,{role:`progressbar`,"aria-label":i?`Building a ${a}`:`${r} lake transfer — building a ${a}`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,$fill:e,style:{marginTop:`0.2rem`}})]})})(),l&&di.filter(e=>(y[e]??0)>0&&(!C||ui.includes(e))).map(e=>{let i=b[e]??0,a=y[e],o=A&&S?.target===e,s=m*e,c=o?fm(t,n):0,l=ui.includes(e),u=l?NT(e,r):Kf(s,n),d=l?`${u} Tape Drive`:`${u} lake disk`;return(0,J.jsxs)(ST,{$tapeDrive:l,children:[l?(0,J.jsxs)(wT,{"aria-hidden":`true`,children:[(0,J.jsx)(`span`,{children:`Tape Drive`}),(0,J.jsx)(`span`,{children:u})]}):(0,J.jsx)(CT,{"aria-hidden":`true`,children:u}),(0,J.jsx)(xT,{role:`group`,"aria-label":l?`${d}s`:`${r} lake ${u} disks`,children:Array.from({length:a},(e,t)=>{let n=t<i,r=!n&&t===i&&o;return(0,J.jsx)(kT,{$full:n,"aria-label":n?`full ${d}`:r?`filling ${d}, ${Math.round(c*100)}%`:`empty ${d}`,children:r&&(0,J.jsx)(AT,{$fill:c})},t)})})]},e)}),l&&(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`${r} lake deposits`,"aria-valuenow":Math.round((h>0?Math.min(1,mm(t,n)/h):0)*100),"aria-valuemin":0,"aria-valuemax":100})]},n)})});return n?(0,J.jsxs)(J.Fragment,{children:[c&&!u&&(0,J.jsx)(MT,{}),m,f]}):(0,J.jsxs)(g7,{"aria-label":`Data Lakes`,children:[m,f]})},IT=K.div`
  position: fixed;
  z-index: 60;
  width: 17rem;
  max-width: calc(var(--tens-fixed-width, 100vw) - 16px);
  box-sizing: border-box;
  max-height: 60vh;
  overflow-wrap: anywhere;
  overflow-y: auto;
  padding: ${e=>e.theme.space.sm} ${e=>e.theme.space.md};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  text-align: left;

  &:focus {
    outline: none;
  }
`,LT=K.h4`
  margin: 0 0 ${e=>e.theme.space.xs};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,RT=K.dl`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px ${e=>e.theme.space.sm};
  margin: 0;

  dt {
    color: ${e=>e.theme.color.textMuted};
  }

  dd {
    margin: 0;
    text-align: right;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }
`,zT=K.p`
  margin: ${e=>e.theme.space.xs} 0 0;
  color: ${e=>e.theme.color.textMuted};
`,BT=8,VT=6,HT=({anchorRef:e,id:t,onClose:n,title:r,rows:i,note:a})=>{let o=(0,W.useRef)(null),[s,c]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{let t=e.current?.getBoundingClientRect();if(!t)return;let n=o.current?.offsetHeight??0,r=o.current?.offsetWidth??0,i=window.innerHeight-BT-n,a=t.bottom+VT,s=t.top-VT-n,l=a<=i||s<BT?Math.max(BT,Math.min(a,i)):s,u=document.body.clientWidth||window.innerWidth,d=u-t.right,f=Math.max(BT,u-r-BT),p=Math.max(BT,Math.min(d,f));c(e=>e?.top===l&&e?.right===p?e:{top:l,right:p})}),(0,W.useLayoutEffect)(()=>{let t=o.current,n=e.current;return t?.focus({preventScroll:!0}),()=>{t?.contains(document.activeElement)&&n?.focus({preventScroll:!0})}},[e]),(0,W.useEffect)(()=>{let t=e=>o.current?.contains(e),r=r=>{!t(r.target)&&!e.current?.contains(r.target)&&n()},i=e=>{t(e.target)||n()},a=e=>{e.key===`Escape`&&n()};return document.addEventListener(`pointerdown`,r,!0),document.addEventListener(`wheel`,i,{capture:!0,passive:!0}),document.addEventListener(`touchmove`,i,{capture:!0,passive:!0}),document.addEventListener(`scroll`,i,!0),document.addEventListener(`keydown`,a),window.addEventListener(`resize`,n),()=>{document.removeEventListener(`pointerdown`,r,!0),document.removeEventListener(`wheel`,i,{capture:!0}),document.removeEventListener(`touchmove`,i,{capture:!0}),document.removeEventListener(`scroll`,i,!0),document.removeEventListener(`keydown`,a),window.removeEventListener(`resize`,n)}},[e,n]),(0,L1.createPortal)((0,J.jsxs)(IT,{ref:o,id:t,role:`dialog`,"aria-label":r,tabIndex:-1,style:s??{top:0,right:BT,opacity:0},onClick:e=>e.stopPropagation(),children:[(0,J.jsx)(LT,{children:r}),(0,J.jsx)(RT,{children:i.map(({label:e,value:t})=>(0,J.jsxs)(`div`,{style:{display:`contents`},children:[(0,J.jsx)(`dt`,{children:e}),(0,J.jsx)(`dd`,{children:t})]},e))}),a&&(0,J.jsx)(zT,{children:a})]}),document.body)},UT=K.section`
  --mission-accent: ${e=>e.theme.color.accent};
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  display: grid;
  gap: 0.3rem;
  padding: 0.48rem 0.65rem;
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: 0.65rem;
  background: ${e=>e.theme.color.surface};
  background:
    linear-gradient(112deg, color-mix(in srgb, var(--mission-accent) 13%, transparent), transparent 65%),
    ${e=>e.theme.color.surface};
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;

  p { margin: 0; }
`,WT=K.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 0.42rem;

  h2 { margin: 0; font: 700 0.93rem/1.2 ${e=>e.theme.font.display}; }
`,GT=K.span`
  display: grid;
  place-items: center;
  width: 1.25em;
  height: 1.25em;
  align-self: center;
  color: var(--mission-accent);

`,KT=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.81rem;
  line-height: 1.33;
`,qT=K.span`
  white-space: nowrap;
  font: 600 0.72rem/1.2 ${e=>e.theme.font.mono};
`,JT=K.div`
  height: 0.34rem;
  border-radius: 0.12rem;
  background: ${e=>e.theme.color.borderStrong};
  overflow: hidden;
  /* Ten visible segments; the actual fill stays continuous and exact. */
  mask-image: repeating-linear-gradient(to right, #000 0 calc(10% - 2px), transparent calc(10% - 2px) 10%);

  &::before {
    content: '';
    display: block;
    width: var(--mission-progress);
    height: 100%;
    background: var(--mission-accent);
  }
`,YT=K(KT)`
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
`,XT=K.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem 0.8rem;
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.25;

  > div { display: flex; gap: 0.3rem; align-items: baseline; min-width: 0; }
  dd { margin: 0; min-width: 0; }
  dt {
    flex: none;
    font: 700 0.66rem/1.2 ${e=>e.theme.font.mono};
    text-transform: uppercase;
  }
`,ZT=({label:e,step:t})=>t&&(0,J.jsxs)(`div`,{children:[(0,J.jsx)(`dt`,{children:e}),(0,J.jsxs)(`dd`,{children:[t.title,t.value&&` · ${t.value}`]})]}),QT=({mission:e,onContinue:t,continueLabel:n,onShown:r})=>{let i=(0,W.useId)(),a=e?.id;if((0,W.useEffect)(()=>{a&&r?.(a)},[a,r]),!e)return null;let{now:o,next:s,later:c}=e,l=o.progress,u=l?Math.max(0,Math.min(l.current,l.target)):0,d=l&&`${Z(u)} / ${Z(l.target)}`,f=l&&`${d} ${l.unit}`,p=e=>e&&e.title!==o.title&&e.title!==o.action,m=p(s),h=p(c)&&(!m||s.title!==c.title||s.value!==c.value);return(0,J.jsxs)(UT,{"aria-label":`Current mission`,children:[(0,J.jsxs)(WT,{children:[(0,J.jsx)(GT,{"aria-hidden":`true`,children:(0,J.jsx)(`svg`,{width:`100%`,height:`100%`,viewBox:`0 0 20 20`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:(0,J.jsx)(`path`,{d:`M10 2 18 10 10 18 2 10Z M10 6.5 13.5 10 10 13.5 6.5 10Z`})})}),(0,J.jsx)(`h2`,{id:i,children:o.title}),l&&(0,J.jsx)(qT,{"aria-hidden":`true`,children:d})]}),l&&(0,J.jsx)(JT,{role:`progressbar`,"aria-label":l.label,"aria-labelledby":l.label?void 0:i,"aria-valuemin":0,"aria-valuemax":l.target,"aria-valuenow":u,"aria-valuetext":f,style:{"--mission-progress":`${l.target>0?100*u/l.target:0}%`}}),o.hint&&o.hint!==o.title&&(0,J.jsx)(KT,{children:o.hint}),o.tip&&(0,J.jsxs)(YT,{children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`⚡`}),(0,J.jsx)(`span`,{children:o.tip})]}),(m||h)&&(0,J.jsxs)(XT,{children:[m&&(0,J.jsx)(ZT,{label:`Next`,step:s}),h&&(0,J.jsx)(ZT,{label:`Later`,step:c})]}),t&&(0,J.jsx)(Y,{type:`button`,variant:`primary`,onClick:t,children:o.action??n})]})},$T=e=>e>=8192?`1 KiB`:`${Z(e/8)} B`,eE=`game`,tE=`foundry`,nE=(e,t)=>Math.max(0,(e.purchaseLevels?.[t.id]??1)-1),rE=(e,t,n)=>({current:Math.min(e,t),target:t,unit:n}),iE=(e,t,n,r,i)=>({id:e,page:t,now:n,next:r,later:i}),aE=e=>Math.max(0,Math.ceil(Math.log2(Qr/Math.max(e,8))/Math.log2(2))),oE=aE(8),sE=e=>rE(oE-aE(e),oE,`steps to 1 KiB`),cE=()=>iE(`openFactory`,eE,{title:`First disk ready`,action:`Open the Factory`}),lE=e=>{let{intro:t}=e,n=t.capacity;if(n>=8192)return iE(`buildFirstDisk`,tE,{title:`Build your first disk`,hint:t.diskBuildQueued||t.diskBuild?`Your Storage Pool is funding the first disk.`:`Tap Provision Disk to build a 1 KB disk.`});let r=Math.min(n*2,Qr),i=t.capacityUpgradeQueued?`Capacity upgrade running.`:t.speedUpgradeQueued?`Finish the Bitrate upgrade, then upgrade Capacity.`:`Tap ${Su(t)?`Upgrade`:`Upgrade Capacity`}.`;return iE(`growStream`,tE,{title:`Grow the Data Stream to ${$T(r)}`,hint:i,tip:Gd(e)?`Upgrade Bitrate to finish Capacity upgrades faster.`:void 0,progress:sE(n)},r===8192?{title:`Build your first disk`}:{title:`Reach 1 KiB to unlock Storage Pools`,value:`${$T(n)} / 1 KiB`})},uE=`reboot`,dE=`firstPurge`,fE=`purge`,pE=new Set([uE,dE,fE]),mE=95,hE=e=>`Unlock the ${e.symbol} tier`,gE=e=>{let t=e.intro;if(!t||Q(e))return null;if(!t.mainGameUnlocked){if(!t.byteCreated){if(!(t.bits>0||e.achievements?.counters?.pings>0))return null;let n=t.bits>=8;return iE(n?`compileByte`:`collectBits`,tE,{title:n?`Compile your first Byte`:`Collect 8 bits`,hint:n?`Compile starts a generator that makes bits automatically.`:`Each Ping adds 1 bit. Fill the Byte Generator, then Compile.`,progress:rE(t.bits,8,`bits`)})}return lE(e)}if(Ks(e)&&!vE(e,uE))return iE(uE,`hyperscale`,{title:(e.era?.count??0)>0?`Reboot again`:`Make your first Reboot`,hint:`Open Hyperscale to review what carries over before you Reboot.`,action:`Go to Hyperscale`});if(!Dl(e)&&!Ly(e,`factory`)&&!fc(e)&&!(e.era?.count>0))return cE();let n=fc(e)>0||(e.era?.count??0)>0,r=kl(e.resources?.base??0),i=n&&!Ms(e)&&(e.purge?.points??0)>=10?{title:`Unlock Compute`,value:`${Z(e.purge?.points??0)} / 100 PP`}:void 0;if(Dl(e))return n?iE(fE,eE,{title:`Purge`,hint:`Use Purge to earn Purge Points and restart the Factory.`},void 0,i):iE(dE,eE,{title:`Make your first Purge`,hint:`Use Purge to restart Factory production and earn Purge Points.`},void 0,i);if(!hl(e)&&r>=mE)return iE(n?fE:`googol`,eE,{title:n?`Reach a googol to Purge`:`Reach a googol`,hint:`Build more levels and upgrade Accelerate to push the balance higher.`,progress:rE(r,100,`powers of ten`)},n?{title:`Purge`}:void 0,i);let a=Ol(e),o=q.filter(a),s=q[0],c=il(e),l=al(e),u=nE(e,c),d=ho(e),f={...rE(o.length,q.indexOf(d)+1,`tiers open now`),label:`Factory tier roadmap`},p=a(d),m=c===d?void 0:q[q.indexOf(c)+1],h=m&&!a(m)?m:void 0,g=cl(e),_=ol(e),v=nE(e,d),y=!vE(e,`scaleUp`),b=!vE(e,`overclock`),x=y?{title:`Scale Up`}:void 0,S=b?{title:`Overclock`,value:`${Z(Math.min(v,_))} / ${Z(_)} ${d.symbol} levels`}:void 0,C=!n&&p&&g!==null&&r>=90?{title:`Reach a googol`,value:`10^${r} / 10^100 Bytes`}:void 0,w=!Ly(e,`power`)&&!jc(e,{kind:`powerPageUnlocked`})&&t.capacity>=ei/2&&t.capacity<ei,T=C??i??(w?{title:`Unlock Power with one more Capacity upgrade in Foundry`}:void 0);if(!vc(e))return iE(`growFactory`,eE,{title:`Grow the Factory`,hint:nE(e,s)===0?`Tap Buy on KB to build your first level.`:`Build up the KB tier.`,progress:f},{title:`Complete 2 KB levels`},T);if(b&&p&&v>=_)return iE(`overclock`,eE,{title:`Overclock`,hint:`Use Overclock to strengthen Accelerate for the next climb.`,progress:f},void 0,T);let E=h?`unlock:${h.id}`:`scaleUp`;if(a(c)&&u>=l&&!vE(e,E)){let e=h?`Scale Up restarts the Factory. Rebuild ${c.symbol} to open ${h.symbol}.`:`Use Scale Up to boost Factory production.`;return iE(E,eE,{title:h?hE(h):`Scale Up`,hint:e,progress:f},p?S:void 0,T)}if(!a(c)&&!(p&&g===null)){let t=o.at(-1),r=q[q.indexOf(t)+1]??c,i=`unlock:${r.id}`;if(!vE(e,i)){let a=!n&&g===null&&e.scaleUpCount===1&&t===s;return iE(i,eE,{title:hE(r),hint:a?`Rebuild 2 KB levels to open MB.`:`Rebuild ${t.symbol} to open ${r.symbol}.`,progress:f},void 0,T)}}return b&&p&&(g===null||!y)?iE(`prepareOverclock`,eE,{title:`Prepare for Overclock`,hint:`Build ${d.symbol} levels.`,progress:f},S,T):iE(h?`unlock:${h.id}`:`prepareScaleUp`,eE,{title:h?hE(h):`Grow the Factory`,hint:`Build ${c.symbol} levels.`,progress:f},x,T)},_E=e=>e===`prepareScaleUp`?`scaleUp`:e===`prepareOverclock`?`overclock`:e,vE=(e,t)=>{if(t===uE)return(e.era?.count??0)>=10;if(t===fE||t===dE||t===`googol`)return fc(e)>=10;let n=_E(t);return pc(n)?mc(e,n)>=10:e.guides?.missions?.done?.[t]===!0},yE=e=>{let t=gE(e);return t&&!vE(e,t.id)?t:null},bE=e=>t=>{let n=t.guides??{},{active:r,done:i={}}=n.missions??{};if(!e||pE.has(e)||r===e||i[e]===!0)return t;let a=pc(_E(e)),o=r&&!pc(_E(r));return a&&!o?t:{...t,guides:{...n,missions:{...a?{}:{active:e},done:o?{...i,[r]:!0}:i}}}},xE=K.div`
  overflow: hidden;
  margin: 0.3rem 0;
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  font-size: 0.75rem;
`,SE=K.div.attrs(ua)`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  min-height: 3rem;
  gap: 0.35rem;
  padding: 0.3rem 0.55rem;
  ${la}
`,CE=K.span`
  justify-self: end;
  color: ${e=>e.theme.color.text};
  text-align: right;
  line-height: 1.2;
`,wE=K.div.attrs(ua).attrs(e=>({$progressColor:e.theme.color.accent}))`
  position: relative;
  box-sizing: border-box;
  min-height: 3rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  ${la}
`,TE=K.div`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(${e=>e.$total}, minmax(0, 1fr));

  > span:not(:last-child) {
    box-shadow: inset -1px 0 ${e=>e.theme.color.border};
  }
`,EE=K.strong`
  justify-self: center;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-variant-numeric: tabular-nums;
`,DE=K(EE)`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
`,OE=(e,t,n,r)=>{let{intro:i}=e;if((i.disksBuiltTotal?.[n]??0)<=(i.disks?.[n]??0))return xd(e,t)<n?{label:`Waiting for pool capacity`,fill:0,priority:0}:{label:`Preparing next disk`,fill:0,priority:0};let a=pp(e,n);if(a){if(a.segmentsCollected>=10)return{label:`Filling from write cache`,fill:vp(a),priority:3};let n=hp(a),r=Cd(e,t)>Rd(e,t),i=n.some(t=>!Bp(e,t.size));return{label:r||i?`Filling from write cache`:n.length?`Waiting for Factory demand to clear`:`Waiting for staging`,fill:((a.segmentsCollected??0)+_p(a))/10,priority:r||i?3:2}}if(n!==r)return{label:`Preparing next disk`,fill:0,priority:0};let o=Mp(e,n),s=i.diskCache?.[n]??0;if(o){let t=Fp(e,n);return{label:t?`Waiting for Factory demand to clear`:`Filling from read cache`,fill:Pp(o),priority:t?2:3}}if(s>=n&&Bp(e,n))return{label:`Waiting for Factory demand to clear`,fill:1,priority:2};let c=Cd(e,t)>0;return{label:c?`Filling read cache`:`Waiting for staging`,fill:s/n,priority:c?3:2}},kE=({poolIndex:e,state:t})=>{let n=Ju(t,e);if(!n)return null;let{readSize:r,remainingSizes:i,restored:a,total:o}=n,s=i.map(n=>({size:n,...OE(t,e,n,r)})).reduce((e,t)=>!e||t.priority>e.priority?t:e,null),c=Math.min(100,Math.max(0,Math.floor(s.fill*100)||0)),l=`${Kf(s.size,e)} disk`;return(0,J.jsxs)(xE,{"aria-label":`Pool Flush recovery`,role:`region`,children:[(0,J.jsxs)(SE,{role:`progressbar`,"aria-label":s.label,"aria-valuenow":c,"aria-valuetext":`${c}% for ${l}`,"aria-valuemin":0,"aria-valuemax":100,$progress:c,children:[(0,J.jsx)(`strong`,{children:l}),(0,J.jsxs)(EE,{"aria-hidden":`true`,children:[c,`%`]}),(0,J.jsx)(CE,{children:s.label})]}),(0,J.jsxs)(wE,{role:`progressbar`,"aria-label":`Disks restored`,"aria-valuemax":o,"aria-valuemin":0,"aria-valuenow":a,"aria-valuetext":`${a} of ${o} disks restored`,$progress:a/o*100,children:[(0,J.jsx)(TE,{$total:o,"aria-hidden":`true`,children:Array.from({length:o},(e,t)=>(0,J.jsx)(`span`,{},t))}),(0,J.jsxs)(DE,{"aria-hidden":`true`,children:[a,`/`,o]})]})]})},AE=K.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.md};
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))
    ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
  color: ${e=>e.theme.color.text};

  ${e=>e.$tabletSinglePage&&G`
    /* Keep portrait comfortable to read and leave narrow or split panes on the
       compact layout. Width is measured inside the rail/safe-area, not at the screen. */
    @container game-pane (min-width: 640px) {
      max-width: 620px;
    }

    @media (orientation: landscape) {
      @container game-pane (min-width: 900px) {
        align-items: start;
        box-sizing: border-box;
        display: grid;
        grid-template-columns: repeat(${e.$multiplePools?2:1}, minmax(0, 1fr));
        gap: 0.8rem;
        max-width: min(970px, calc(100% - 3rem));
        padding-inline: 0;

        > * {
          grid-column: 1 / -1;
          min-width: 0;
        }

        /* The cards SidePanelTop keeps in the page's column span it, as before. */
        > [data-side-panel-top-slot] > * > * {
          grid-column: 1 / -1;
          min-width: 0;
        }

        ${e.$multiplePools&&G`
          > [data-foundry-pool] {
            grid-column: auto;
          }
        `}
      }
    }
  `}
`,jE=K.p`
  grid-area: 1 / 2 / ${e=>e.$bonusActive?2:-1} / 3;
  min-width: 0;
  margin: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.$bonusActive?e.theme.type.scale.md.size:e.theme.type.scale.xl.size};
  line-height: 1;
  font-weight: 700;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: 0 0 2px ${e=>e.theme.color.surface};

  @container game-pane (max-width: 360px) {
    ${e=>e.$bonusActive&&G`font-size: ${e.theme.type.scale.sm.size};`}
  }
`,ME=K.button`
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 2;
  border: 1.5px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.lg};
  background: ${e=>e.theme.color.surfaceSunken};
  color: ${e=>e.disabled?e.theme.color.disabled:e.theme.color.accent};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.xl.size};
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled):not([aria-disabled='true']) {
    filter: brightness(1.2);
  }

  &:active:not(:disabled):not([aria-disabled='true']) {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
  }
`,NE=({theme:e})=>G`
  border: 1.5px solid color-mix(in srgb, ${e.color.borderStrong} 65%, ${e.color.text});
  box-shadow: ${e.shadow.md};
`,PE=({theme:e})=>`color-mix(in srgb, ${e.color.surfaceSunken} 45%, ${e.color.surface})`,FE=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;

  ${e=>G`
  button {
    background-color: ${PE(e)};
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`}
`,IE=K(g7)`
  width: 100%;
  padding: 0;
  overflow: hidden;
  ${NE}
  ${e=>e.$showDiskPasses&&G`gap: 0;`}

  button {
    background-color: ${PE};
    border: 0;
    border-radius: 0;
    min-block-size: ${e=>e.$showDiskPasses?`3rem`:`auto`};
  }
`,LE=K.p`
  margin: 0;
  padding: 0.42rem 0.68rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  line-height: 1.35;
  border-top: 1px solid ${e=>e.theme.color.border};
`,RE=e=>{if(!Number.isFinite(e))return`—`;let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:nu(t)},zE=(e,t,n,r)=>Ga(e,t,t,n,r),BE=(e,t,n,r)=>{if(!(n>0))return 1/0;let i=Math.max(0,e-t);return i===0?e/n:r>0?Math.max(e/n,i/r):1/0},VE=(e,t,n,r)=>{let i=zE(e,t,n,r);return i===null?null:RE(i)},HE=K.div`
  display: flex;
  gap: ${e=>e.theme.space.sm};
  width: 100%;

  > button {
    flex: 1;
    min-width: 0;
  }
`,UE=K.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 0;
`,WE=Ln`
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
`,GE=K.span`
  display: inline-block;
  animation: ${WE} 1.2s steps(4, jump-none) infinite;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,KE=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  grid-template-rows: auto auto;
  column-gap: ${e=>e.theme.space.md};
  width: 100%;
  min-width: 0;
  text-align: left;
`,qE=K.span`
  grid-column: 1;
  grid-row: 1;
  align-self: start;
  justify-self: start;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,JE=K.span`
  grid-column: 1;
  grid-row: 2;
  align-self: end;
  justify-self: start;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  @container game-pane (max-width: 360px) {
    font-size: 0.62rem;
  }
`,YE=K.span`
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  justify-self: center;
  font-family: ${e=>e.theme.font.display};
  /* Same size as the Data Lake's filled balance (LakeFilledText). */
  font-size: ${e=>e.theme.type.scale.lg.size};
  /* Like the pool/stream balance, the figure must not make the tile taller than its two text rows. */
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  @container game-pane (max-width: 360px) {
    font-size: ${e=>e.theme.type.scale.md.size};
  }
`,XE=K.span`
  grid-column: 3;
  grid-row: 2;
  align-self: end;
  justify-self: end;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,ZE=K.span`
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,QE=K(gT)`
  margin-top: 0;
`,$E=K.span`
  font-size: 0.75em;
  font-weight: 500;
  opacity: 0.85;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,eD=K(g7)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${NE}
  ${e=>e.$boosted&&uw}
`,tD=K(g7)`
  width: 100%;
  display: grid;
  align-items: stretch;
  padding:0;
  gap:0;
  overflow:hidden;
  ${NE}
  ${e=>e.$boosted&&uw}
  & > * {min-width:0}
  & > :first-child {border:0;border-radius:0;box-shadow:none;background:none}
  & > :not(:first-child) {border-top:1px solid ${e=>e.theme.color.border}}
  ${e=>e.$selected&&G`border-color:${e=>e.theme.color.accent};`}
`,nD=K.section`
  display:flex;
  flex-direction:column;
  padding:${e=>e.$power?`.35rem .75rem .5rem`:`.55rem .75rem`};
  gap:.4rem;
  min-width:0;
`,rD=K.div`
  padding: calc(0.6rem - 1px) 0.75rem 0.6rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  &:empty {
    display: none;
  }
`,iD=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;
`,aD=K.div`
  ${e=>e.$panel?G`padding-top: ${e.theme.space.xs};`:G`display: contents;`}
`,oD=K(g7)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${NE}
  ${e=>e.$boosted&&uw}

  > :first-child {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
`,sD=K.button`
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: transparent;
  cursor: pointer;

  transition: background 0.15s ease;

  &:hover:not(:disabled) {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }

  &:active:not(:disabled) {
    background: color-mix(in srgb, currentColor 18%, transparent);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
  }
`,cD=K.div`
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  pointer-events: none;
`,lD=K.button`
  display: flex;
  align-items: baseline;
  gap: ${e=>e.theme.space.xs};
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  pointer-events: auto;
  border-radius: ${e=>e.theme.radius.sm};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,uD=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) fit-content(42%) minmax(0, 1fr);
  grid-template-rows: minmax(1.25rem, auto) auto;
  align-items: center;
  column-gap: ${e=>e.theme.space.xs};
  row-gap: 0.15rem;
  width: 100%;

  > h3 {
    grid-area: 1 / 1;
    min-width: 0;

    > button, > span {
      min-width: 0;
      max-width: 100%;
    }
  }

  > button {
    grid-area: 1 / 3;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container game-pane (max-width: 360px) {
    column-gap: 0.125rem;
  }
`,dD=K.h3`
  display: flex;
  align-items: baseline;
  gap: ${e=>e.theme.space.xs};
  margin: 0;
  min-width: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  color: ${e=>e.theme.color.text};
`,fD=K.span`
  flex-shrink: 0;
`,pD=K(K.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${e=>e.$color??e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`).attrs({as:`button`,type:`button`})`
  margin: 0 0 0 auto;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  line-height: inherit;
  cursor: pointer;
  pointer-events: auto;
  border-radius: ${e=>e.theme.radius.sm};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,mD=K.div.attrs(ua)`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 0.75rem;
  border: 0;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  ${la}
  background-color: ${PE};
`,hD=K(mD)`
  position: relative;
`,gD=K(mD)`
  align-items: stretch;
  padding-top: calc(0.6rem - 1px);
  border-top: 1px solid ${e=>e.theme.color.border};
  border-radius: 0;
`,_D=K.div`
  position: absolute;
  inset: 0;
  display: flex;
  pointer-events: none;

  > span {
    flex: 1 1 0;
    box-shadow: inset -2px 0 ${e=>e.theme.color.surfaceSunken};
  }

  > span:last-child {
    box-shadow: none;
  }
`,vD=K(mD).attrs(e=>({$progressColor:e.theme.color.accent}))`
  position: relative;
  min-block-size: 3rem;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  border-radius: 0;
  padding-block: 0.35rem;

  > strong {
    position: relative;
    font-family: ${e=>e.theme.font.display};
    font-size: ${e=>e.theme.type.scale.lg.size};
    line-height: 1;
    font-variant-numeric: tabular-nums;

    @container game-pane (max-width: 360px) {
      font-size: ${e=>e.theme.type.scale.md.size};
    }
  }
`,yD=K(mD)`
  position: relative;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
`,bD=(e,t,n,r=!0)=>{let i=ff(t,n),a=i&&e>0&&e<i.divisor?ff(e,n):i;return r?xf(e,a):yf(e,a)},xD=(e,t,n=``)=>{let r=ff(e,!0);return`${Sf(e/r.divisor)} → ${Sf(t/r.divisor)} ${r.symbol}${n}`},SD=(e,t)=>yf(e,ff(e,t)),CD=5e3,wD=e=>/^[\d,]+(\.0+)?(\s|$)/.test(e),TD=e=>{let[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(0);return(0,W.useEffect)(()=>{let e=()=>i(e=>e+1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[]),(0,W.useEffect)(()=>{if(n(null),!wD(e))return;let t=setTimeout(()=>n(e),CD);return()=>clearTimeout(t)},[e,r]),t===e},ED=({bits:e,capacity:t,poolIndex:n,bonusActive:r,fullForDisplay:i})=>{let a=i?Kf(t,n):ep(e,n),o=TD(a)&&!i?$f(e,n):a;return(0,J.jsx)(jE,{$bonusActive:r,children:o})},DD=e=>Math.min(100,Math.max(0,e)),OD=8,kD=K.div`
  display: grid;
  grid-area: 2 / 1 / 3 / -1;
  grid-template-columns: 1fr 40% 1fr;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  font-size: 0.7rem;
  font-variant-numeric: tabular-nums;

  ${e=>!e.$hasBonus&&G`
    display: contents;

    > span {
      grid-row: 2;
      min-width: 0;
      white-space: normal;
      overflow-wrap: anywhere;
      line-height: 1.1;
    }

    > :first-child {
      grid-column: 1;
    }
  `}
`,AD=K.span`
  justify-self: start;
  text-align: left;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,jD=K.span`
  justify-self: end;
  font-weight: 600;
  color: ${e=>e.theme.color.warn};
  white-space: nowrap;
`,MD=K.span`
  grid-column: 3;
  justify-self: end;
  text-align: right;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,ND=K.div`
  position: relative;
  min-width: 0;
  height: ${OD}px;
  border-radius: ${e=>e.theme.radius.pill};
  background: transparent;
  overflow: hidden;
`,PD=K(K.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: ${e=>e.$widthPercent}%;
  border-radius: inherit;
  background: ${e=>e.theme.color.accent};
`)`
  background: ${e=>e.theme.color.warn};
`,FD=K.span`
  filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.85));
`,ID=({capacityText:e,bonusPercent:t=0,ariaLabel:n,timeLeftText:r=null,bufferNoun:i=`buffer`})=>{let a=Math.min(100,Math.max(0,t)),o=a>0;return(0,J.jsxs)(kD,{$hasBonus:o,children:[(0,J.jsxs)(AD,{children:[(0,J.jsx)(Dw,{children:`📦`}),e]}),o&&(0,J.jsx)(ND,{role:`progressbar`,"aria-label":`${n} ping bonus`,"aria-valuenow":Math.round(a),"aria-valuetext":`+${Math.round(a)}%`,"aria-valuemin":0,"aria-valuemax":100,children:(0,J.jsx)(PD,{$widthPercent:a/100*100})}),o&&(0,J.jsxs)(jD,{children:[`+`,Math.round(a),`% `,(0,J.jsx)(FD,{children:`👆`})]}),!o&&r&&(0,J.jsxs)(MD,{title:`Estimated time until this ${i} is full, following the fill multiplier and assuming nothing else draws from it`,children:[`⏳ `,r]})]})},LD=[[10,[229,72,77]],[100,[59,130,246]],[1e3,[48,164,108]]],RD=e=>{let t=LD.length-1;if(e<=LD[0][0])return`rgb(${LD[0][1].join(`,`)})`;if(e>=LD[t][0])return`rgb(${LD[t][1].join(`,`)})`;let n=LD.findIndex(([t])=>e<=t),[r,i]=LD[n-1],[a,o]=LD[n],s=Math.log(e/r)/Math.log(a/r);return`rgb(${i.map((e,t)=>Math.round(e+(o[t]-e)*s)).join(`,`)})`},zD=e=>{let{intro:t}=e,n=zf(e),r=If(e);return r&&!t.diskBuild&&!Lf(e)&&!n?Uu(Bf(e)):t.diskBuild?Uu(t.diskBuild.size):t.diskBuildQueued&&!n&&!r?Uu(Ff(e)):null},BD=e=>{let t=e.intro;return Math.max(0,...oi.map((e,n)=>(t[e]??0)>0?n+1:0),...ti.map(({autoFlagField:n},r)=>t[n]||_h(e,n)>0?r+2:0),...mg(t).flatMap(e=>e.queue))},VD=(e,t)=>{let n=e.filter(e=>e.queue[0]>=t),r=e.some(e=>e.queue[0]!==t&&e.queue.includes(t));return[n.length>1?`${n.length} boosts active`:n[0]?`${Pv[n[0].type].label} · ${Fv(n[0].remainingSeconds)}`:null,r?`Boost queued`:null].filter(Boolean).join(` · `)},HD=e=>{let{state:t}=e.game,n=ed(t),r=e.inlinePower&&e.showPower?BD(t):0,i=Math.max(n,r),[a,o]=(0,W.useState)(null),[s,c]=(0,W.useState)(null),[l,u]=(0,W.useState)({tier:0}),d=e.powerEntry&&e.inlinePower&&n>0?Math.max(1,Math.min(i,e.powerEntry.tierIndex??1)):null;(0,W.useEffect)(()=>{d!=null&&(u({tier:d,power:!0}),c(d))},[e.powerEntry,d]),(0,W.useEffect)(()=>{o(null),c(e=>e>i?null:e)},[n,i]);let f=zD(t),p=s>=1&&s<=i?s:f>=1&&f<=n?f:n,m=!!(e.tabletSinglePage&&t.intro.mainGameUnlocked&&(af(t)||r>0)&&i>0);return(0,J.jsx)(u7,{bare:e.inlinePower,closable:!1,defaultId:`pool-${p}`,requestedId:d==null?null:`pool-${d}`,enabled:m,label:e.inlinePower?`Tier details`:`Pool details`,mainWidth:e.inlinePower?`25rem`:`30rem`,preferDefault:!0,children:(0,J.jsx)(UD,{...e,highestPowerTier:r,openCards:l,setOpenCards:u,expandedPoolIndex:a,panelPool:p,setExpandedPoolIndex:o,setPickedPoolIndex:c})})},UD=({game:e,focusNonce:t=0,showOfflineProgress:n=!0,tabletSinglePage:r=!1,showMission:i=!0,onIntroPingMount:a,onOpenFactory:o,onOpenPower:s,expandedPoolIndex:c,panelPool:l,setExpandedPoolIndex:u,setPickedPoolIndex:d,openCards:f,setOpenCards:p,showPower:m,iPadLayout:h,inlinePower:g=!1,highestPowerTier:_=0})=>{let{actions:v,claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x,state:S}=e,{intro:C}=S,w=f7(),T=zD(S)!=null,E=i?yE(S):null,D=E?.page===`foundry`||E?.now.action===`Open the Factory`?E:null,O=C.bits>=C.capacity,k=TD(bD(C.bits,C.capacity,C.byteCreated,!0)),A=!C.byteCreated&&C.bits>=8,j=af(S),M=j&&![C.disksBuiltTotal,C.disks,C.poolExponentBonuses].some(e=>Object.values(e??{}).some(e=>e>0)),N=ed(S),P=nd(C,N),F=N>=2&&C.byteCreated,[I,L]=(0,W.useState)(!1),ee=(0,W.useId)(),R=w?l:c===0?null:c??N,[te,ne]=(0,W.useState)(null),re=(0,W.useRef)(null),ie=(0,W.useCallback)(()=>ne(null),[]),ae=e=>ne(t=>t===e?null:e),oe=e=>`${Cf(wf(e))}/s`,z=Tu(C),B=_g(C),se=C.byteCreated?oe(Mu(C)):null,ce=Ou(C),le=C.dataStreamTapBonusPercent??0,V=VE(C.bits,C.capacity,z*B*ku(C),P),H=If(S),ue=Bf(S),de=Ff(S),fe=Hf(S,de),U=Vf(S,de),pe=Uu(de),me=Math.max(0,Cd(S,pe)-Rd(S,pe)),he=zf(S),ge=Lf(S),_e=bu(C).toFixed(3),ve=bu({...C,unlockedDiskSteps:yu(C)+1}).toFixed(3),ye=Wf(Mf(yu(C)+1)),{requestReset:be,dialog:xe}=K7([e.savesMeta?.activeSlotId,e.sandboxActive,S.era?.count,yu(C),ge].join(`:`)),Se=()=>{ge&&be({key:`reformat`,prestige:!0,icon:`💿`,title:`Unlock ${ye} disks?`,confirmLabel:`Reformat`,gain:[`${ye} disks`,`Bitrate exponent ${_e} → ${ve}`],lose:[`Live Foundry balances`,`Pool compactions`,`Power units in automated tiers`],keep:[`Factory`,`Manual Power units`,`Previous upgrade levels for Data Stream, disks and lakes`],run:v.unlockNextDiskSize})},Ce=j?np(S):[],we=!H&&rp(S),Te=C.diskBuild,Ee=!H&&!he&&zd(S)&&!we&&!Te,De=Math.min(U,Uf(S,de)),Oe=Math.min(U,Math.floor(De+1e-9)),ke=Oe===U?100:DD((De-Oe)*100),Ae=ke===100?100:Math.min(99,Math.floor(ke+1e-9)),je=De>0||C.diskBuildQueued,Me=Te?DD(100-Te.remainingSeconds/Te.totalSeconds*100):he?100:je?DD(De/U*100):0,Ne=Hp(S,de),Pe=Ud(S),Fe=Gd(S),Ie=!!C.capacityUpgradeQueued,Le=!!C.speedUpgradeQueued,Re=Ie||Le,ze=Pu(C),Be=Fu(C),Ve=C.capacity*2,He=SD(Ve,!0),Ue=Su(C),We=Tu(Ue?{...C,capacity:Ve}:{...C,speedCapacity:Cu(C)*2}),Ge=`${wf(We)}/s`,Ke=z>0?`×${Number((We/z).toFixed(2))}`:``,qe=DD(C.bits/8*100),Je=DD((C.capacityUpgradeProgress??0)/ze*100),Ye=DD((C.speedUpgradeProgress??0)/Be*100),Xe=Le?Ye:Je,Ze=Lu(C),Qe=Ze?.cost??0,$e=Ze?.progress??0,et=Ze?.multiplierPercent??100,tt=oe(Ze?.rate??0),nt=Ze?.rate??0,rt=RE(nt>0&&Qe>0?Math.max(0,Qe-$e)/nt:1/0),it=DD(C.bits/C.capacity*100),at=()=>{we?v.provisionDisk():v.queueDiskBuild()},ot=C.diskBuildQueued,st=`${Oe}/${U}`,ct=!je&&U>1?` · ${st}`:``,lt=`Provision ${Wf(de)} Disk`,ut=!!ot&&!Te&&!he&&!H,dt=je&&!Te&&!he&&!H&&!ge,ft=we?me>0?`building`:`waiting for staging`:Ee?`after disk fill`:`waiting for pool`,pt=H&&!Te&&!ge&&!he,mt=Uu(ue),ht=pt?vd(S,mt)*Od(S,mt):0,gt=pt?Math.max(0,Cd(S,mt)-Rd(S,mt)):0,_t=H?C.diskBuild?`waiting for build`:Yu(S,mt)?`waiting for earlier pool`:Xu(S,mt)?`waiting for pool`:xd(S,mt)<ue||!(ht>0)?`waiting for pool capacity`:gt<=0?`waiting for staging`:null:null,vt=C.lowerRebuild?.size===ue?DD(C.lowerRebuild.progress*100):0,yt=pt?Mf(yu(C)-1):ue,bt=yt>ue?`${Wf(ue)} → ${Wf(yt)}`:`${Wf(ue)} disks`,xt=Math.min(99,Math.floor(vt)),St=Math.min(9,C.disksBuiltTotal?.[ue]??0),Ct=Math.max(0,(1-vt/100)*ue),wt=Math.min(Ct,gt),Tt=pt&&!_t?jd(S,mt)*Ad(S,mt):0,Et=Ct>wt,Dt=_t?1/0:BE(Ct,wt,ht,Tt),Ot=Te?{icon:`🏗`,label:`Provisioning ${Wf(Te.size)} Disk`,status:`${Math.ceil(Te.remainingSeconds)}s left`}:he?{icon:`✅`,label:`All Pools Complete (${Wf(de)})`,status:null}:H?{icon:`🔁`,label:lt,status:`Rebuilding ${Wf(ue)} first · ${_t??`automatic`}`}:ot?{icon:`⏳`,label:`Provisioning ${Wf(de)} Disk`,status:`Queued · ${ft}`}:we?{icon:`🏦`,label:lt,status:`Ready · ${Mv} ${Wf(fe)}${ct}`}:{icon:`🏦`,label:lt,status:`${Mv} ${Wf(fe)}${ct} · tap to queue`,reason:Ee?`disk fill comes first`:`pool not ready (offline, rebuilding or too small)`},kt=Od(S,H?mt:pe),At=100*kt,jt=H?ht:vd(S,pe)*kt,Mt=`${Cf(Wf(jt))}/s`,Nt=pt?vt:Me,Pt=Math.max(0,(U-De)*de),Ft=jd(S,pe)*Ad(S,pe),It=Math.min(Pt,me),Lt=jt>0?It/jt+(Pt-It)/Math.max(Math.min(jt,Ft),Number.MIN_VALUE):1/0,Rt=H?RE(Dt):Ee?`—`:RE(Lt),zt=pt||j&&!he&&!Te&&jt>0&&ot,Bt=(0,J.jsx)(Y,{"aria-label":`reformat to unlock disk size`,onClick:Se,title:`Reformat the Byte Foundry to unlock ${ye} disks. The Foundry rebuilds automatically up to its previous upgrade levels. Power tiers with Auto-charge and pool compactions restart. The bitrate exponent rises ${_e} → ${ve}.`,type:`button`,variant:`prestige`,children:(0,J.jsxs)(UE,{children:[(0,J.jsxs)(`span`,{children:[`🔁 Reformat: unlock `,ye,` Disks`]}),(0,J.jsx)($E,{children:`Bitrate exponent ${_e} → ${ve} · auto-rebuilds to your highs`})]})}),Vt=ge?Bt:(0,J.jsxs)(Y,{"aria-label":Te?`disk array rebuilding`:he?`disk ladder complete`:`provision disk`,"aria-description":Ot.reason?`${Ot.status} (${Ot.reason})`:Ot.status??void 0,disabled:!!Te||he||H,onClick:at,title:Te?`Provisioning ${Wf(Te.size)} — ${Math.ceil(Te.remainingSeconds)}s (array offline)`:he?`All ${Hu()} storage pools are complete through ${Wf(de)}`:H?`Smaller sizes are rebuilt first (one staging fill per disk, no provisioning cost) (${Wf(ue)} now); ${Wf(de)} unlocks for provisioning once they are done`:ot?`Armed — draws from the pool staging at the pool's fixed bandwidth${Ee?` once Disk Fill is done`:``} (${Oe}/${U} passes so far)`:we?C.mainGameUnlocked?Ne?`Costs ${Wf(fe)}, paid in ${U} pass${U===1?``:`es`} of ${Wf(de)} each (${Oe}/${U} collected) — creates an empty ${Wf(de)} container; its cache fills it automatically, and once full it is pulled right away to complete a ${Ne} level`:`Costs ${Wf(fe)}, paid in ${U} pass${U===1?``:`es`} of ${Wf(de)} each (${Oe}/${U} collected) — creates an empty ${Wf(de)} container; its cache fills it automatically; it is pulled once its matching tier reaches the matching level`:`Uses ${Wf(fe)} from this Storage Pool. The disk starts empty and fills on its own.`:Ee?`Disk Fill comes first — click to arm this build so it starts the instant it is your turn`:`The pool isn't ready yet (offline, rebuilding or too small) — click to arm this build so it starts as soon as it is (${Oe}/${U} passes so far)`,type:`button`,variant:he||H?`neutral`:ot?`smart`:we?`info`:`neutral`,$progress:dt?ke:Nt,$pulse:ut,children:[zt?(0,J.jsxs)(KE,{children:[(0,J.jsxs)(qE,{children:[Ot.icon,` `,pt?bt:`${Wf(de)} Disk…`]}),(0,J.jsx)(JE,{children:pt?_t?_t[0].toUpperCase()+_t.slice(1):`Reprovisioning`:ft[0].toUpperCase()+ft.slice(1)}),(0,J.jsxs)(YE,{children:[pt?xt:dt?Ae:Math.floor(Nt),`%`]}),(!pt||!_t)&&(0,J.jsxs)(ZE,{style:{color:RD(At)},title:`Pool fill bandwidth funding this disk`,children:[`⚡ `,Mt]}),Rt!==`—`&&(0,J.jsxs)(XE,{title:pt?`Estimated time to fill the current disk at the present rate`:void 0,children:[`⏳ `,pt&&Et?`~`:``,Rt]})]}):(0,J.jsxs)(UE,{children:[(0,J.jsxs)(`span`,{children:[Ot.icon,` `,Ot.label,ut?`…`:``]}),(Ot.status||dt)&&(0,J.jsx)($E,{children:[Ot.status,dt?`${Ae}% this pass`:null].filter(Boolean).join(` · `)})]}),!dt&&!pt&&(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`byte foundry disk build progress`,"aria-valuenow":Math.round(Nt),"aria-valuemin":0,"aria-valuemax":100})]}),Ht=te===null||te===`stream`&&!!se||te===`upgrade`&&C.byteCreated&&Re&&!!Ze||j&&Array.from({length:N},(e,t)=>`pool-${t+1}`).some(e=>te===e||te?.startsWith(`${e}-`));(0,W.useEffect)(()=>{Ht||ne(null)},[Ht]);let Ut=te===`stream`,Wt=null;if(Ut){let e=Du(C),t=0;for(let e=1;e<=N;e+=1)t+=vd(S,e);Wt=[{label:`Bitrate now`,value:se},{label:`Base Bitrate`,value:oe(z)},...B===1?[]:[{label:`Compute Boost`,value:`×${B}`}],{label:`Fill multiplier`,value:`${Math.round(e)}%`},...le>0?[{label:`Remaining Ping bonus`,value:`+${Math.round(le)}%`}]:[],{label:`Bitrate exponent`,value:_e},...j&&N>0?[{label:`Reserved by pools`,value:oe(Math.min(z,t))}]:[],...Ze?[{label:`Upgrade bar drawing`,value:tt}]:[],{label:`Buffer`,value:`${Math.floor(it*10)/10}% full`},{label:`Time to full`,value:V??(O?`Full`:`—`)},...Fe&&!Re?[{label:`After Upgrade Bitrate`,value:`${Ge} (${Ke})`}]:[]]}let Gt=te===`upgrade`&&!!Ze,Kt=Gt?[{label:`Draw now`,value:tt},{label:`Base Bitrate`,value:oe(z)},{label:`Data Stream delivers`,value:se},{label:`Progress`,value:`${wf($e)} / ${wf(Qe)}`},{label:`Time left`,value:rt},...Ze.kind===`speed`?[{label:`Bitrate after`,value:xD(z,We,`/s`)}]:[{label:`Capacity after`,value:xD(C.capacity,Ve)},...Ue?[{label:`Bitrate after`,value:xD(z,We,`/s`)}]:[]]]:null,qt=C.byteCreated&&j?(0,J.jsxs)(IE,{"aria-label":`Provision Disk`,$showDiskPasses:dt||pt,"data-side-panel-top-pair":!0,children:[Vt,dt&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`Current disk provisioning pass`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Ae}),(0,J.jsxs)(vD,{role:`progressbar`,"aria-label":`Disk provisioning passes completed`,"aria-valuemin":0,"aria-valuemax":U,"aria-valuenow":Oe,"aria-valuetext":`${Oe} of ${U} passes`,$progress:Oe/U*100,children:[(0,J.jsx)(_D,{"aria-hidden":`true`,"data-provision-pass-segments":!0,children:Array.from({length:U},(e,t)=>(0,J.jsx)(`span`,{},t))}),(0,J.jsx)(`strong`,{"aria-hidden":`true`,children:st})]})]}),pt&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`Current disk refill during reprovisioning`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":xt}),(0,J.jsxs)(vD,{role:`progressbar`,"aria-label":`${Wf(ue)} disks restored`,"aria-valuemin":0,"aria-valuemax":9,"aria-valuenow":St,"aria-valuetext":`${St} of 9 disks restored`,$progress:St/9*100,children:[(0,J.jsx)(_D,{"aria-hidden":`true`,"data-reprovision-disk-segments":!0,children:Array.from({length:9},(e,t)=>(0,J.jsx)(`span`,{},t))}),(0,J.jsxs)(`strong`,{"aria-hidden":`true`,children:[St,`/`,9]})]})]}),M&&(0,J.jsx)(LE,{children:C.mainGameUnlocked?`Disks fill with Foundry data and automatically complete matching Factory levels. Then they refill.`:`Provisioning uses data from this Storage Pool. A completed disk can fill and refill.`})]}):null;return(0,J.jsxs)(AE,{$tabletSinglePage:r&&C.mainGameUnlocked&&!w,$multiplePools:N>1,children:[(0,J.jsxs)(d7,{show:!g&&T,children:[n&&(0,J.jsx)(vC,{capRaisable:Os(S),claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x}),(0,J.jsx)(T5,{title:`Byte Foundry`}),(0,J.jsx)(QT,{mission:D,onShown:e.actions?.recordMissionShown,onContinue:C.mainGameUnlocked&&D?.now.action?o:void 0}),(0,J.jsxs)(oD,{"aria-label":`Data Stream`,$boosted:ow(C),"data-side-panel-top-pair":!0,children:[(0,J.jsx)(hD,{as:C.mainGameUnlocked?`div`:`section`,"aria-label":C.mainGameUnlocked?void 0:`data stream balance`,$progress:it,children:(0,J.jsxs)(cD,{children:[(0,J.jsxs)(uD,{children:[(0,J.jsx)(dD,{children:F?(0,J.jsx)(lD,{type:`button`,"aria-expanded":I,"aria-controls":ee,onClick:()=>L(e=>!e),children:(0,J.jsxs)(`span`,{children:[(0,J.jsx)(Dw,{children:`🌊`}),`Data Stream`]})}):(0,J.jsxs)(`span`,{children:[(0,J.jsx)(Dw,{children:`🌊`}),`Data Stream`]})}),(0,J.jsx)(jE,{$bonusActive:le>0,children:Zf(S)?SD(C.capacity,C.byteCreated):bD(C.bits,C.capacity,C.byteCreated,!k)}),se&&(0,J.jsxs)(pD,{ref:Ut?re:void 0,$color:RD(ce),title:`Delivered bitrate at ${Math.round(ce)}% fill multiplier`,"aria-label":`data stream bitrate ${se}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":Ut,"aria-controls":Ut?`data-stream-speed-details`:void 0,onClick:()=>ae(`stream`),children:[`⚡ `,se]}),Ut&&(0,J.jsx)(HT,{anchorRef:re,id:`data-stream-speed-details`,onClose:ie,title:`Data Stream bitrate`,rows:Wt}),(0,J.jsx)(ID,{capacityText:SD(C.capacity,C.byteCreated),bonusPercent:le,timeLeftText:V,ariaLabel:`data stream fill-based bitrate multiplier`})]}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`data stream bit balance`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":C.capacity})]})}),C.byteCreated&&Re&&(0,J.jsxs)(gD,{"aria-label":Le?`upgrade bitrate`:`upgrade capacity`,as:`section`,title:Le?`Upgrading Bitrate — pulling the Data Stream's Bitrate into the bar`:`Upgrading to ${He} — pulling the Data Stream's base Bitrate into the bar`,children:[(0,J.jsxs)(KE,{children:[(0,J.jsxs)(qE,{children:[(0,J.jsx)(Dw,{children:`⏫`}),`Upgrading`,(0,J.jsx)(GE,{children:`…`})]}),(0,J.jsxs)(JE,{children:[(0,J.jsx)(Dw,{children:Le?`⚡`:`📦`}),Le?xD(z,We,`/s`):xD(C.capacity,Ve)]}),(0,J.jsxs)(YE,{children:[Math.floor(Xe),`%`]}),(0,J.jsxs)(pD,{ref:Gt?re:void 0,$color:RD(et),style:{gridColumn:3,gridRow:1,alignSelf:`start`,justifySelf:`end`},title:`Upgrade draw at a constant 1x Bitrate`,"aria-label":`upgrade draw bitrate ${tt}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":Gt,"aria-controls":Gt?`upgrade-speed-details`:void 0,onClick:()=>ae(`upgrade`),children:[`⚡ `,tt]}),Gt&&(0,J.jsx)(HT,{anchorRef:re,id:`upgrade-speed-details`,onClose:ie,title:Ze.kind===`speed`?`Upgrade Bitrate draw`:`Upgrade Capacity draw`,rows:Kt}),(0,J.jsxs)(XE,{children:[`⏳ `,rt]})]}),(0,J.jsx)(QE,{$fill:Math.min(1,Math.max(0,Xe/100)),"aria-hidden":`true`}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`data stream upgrade progress`,"aria-valuenow":Math.round(Xe),"aria-valuemin":0,"aria-valuemax":100})]}),(A||C.byteCreated&&!Re)&&(0,J.jsxs)(FE,{children:[A&&(0,J.jsxs)(Y,{"aria-label":`compile 8 bits into a Byte`,onClick:v.combineIntroByte,type:`button`,variant:`primary`,$progress:qe,children:[(0,J.jsx)(ma,{children:`🔗 Compile into a Byte`}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`byte foundry compile progress`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":8})]}),C.byteCreated&&!Re&&(0,J.jsx)(HE,{children:!Re&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Y,{"aria-label":`upgrade data stream capacity`,disabled:!Pe,onClick:v.pickIntroCapacityMilestone,title:Pe?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling doubles Capacity${Ue?` and raises Bitrate with it`:``}`:`Capacity is already at its maximum`,"aria-description":Pe?`Costs ${wf(ze)}; capacity ${He}${Ue?` and bitrate ${Ge}`:``} after upgrading`:void 0,type:`button`,variant:Pe?`prestige`:`neutral`,children:(0,J.jsxs)(UE,{children:[(0,J.jsx)(`span`,{children:Ue?`Upgrade`:`Upgrade Capacity`}),(0,J.jsx)($E,{children:Pe?`🏷️ ${wf(ze)} · 📦 ×2${Ue?` · ⚡ ${Ke}`:``}`:`📦 Max capacity`})]})}),!Ue&&(0,J.jsx)(Y,{"aria-label":`upgrade data stream bitrate`,disabled:!Fe,onClick:v.queueIntroSpeedUpgrade,title:Fe?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling raises Bitrate`:`Base Bitrate cannot exceed Capacity^${_e} — upgrade Capacity first`,"aria-description":Fe?`Costs ${wf(Be)}; bitrate ${Ge} after upgrading`:void 0,type:`button`,variant:Fe?`prestige`:`neutral`,children:(0,J.jsxs)(UE,{children:[(0,J.jsx)(`span`,{children:`Upgrade Bitrate`}),(0,J.jsx)($E,{children:Fe?`🏷️ ${wf(Be)} · ⚡ ${Ke}`:`⚡ Needs Capacity`})]})})]})})]}),F&&(0,J.jsx)(rw,{state:S,speed:P,maximum:N,id:ee,hidden:!I,onSave:v.saveFoundrySpeed},`${N}:${P}`)]}),!C.byteCreated&&(0,J.jsx)(ME,{ref:a,"aria-label":`ping to generate a bit`,disabled:O,onClick:v.tapIntroBit,type:`button`,children:`👆 Ping`}),(!g||!w)&&qt]}),Array.from({length:Math.max(j?N:0,_)},(t,n)=>{let r=n+1;if(!j||r>N){let t=q[n].symbol;return(0,J.jsx)(h7,{id:`pool-${r}`,title:`${t} Power`,onOpenChange:(e,{byPlayer:t}={})=>{e&&t&&d(r)},children:n=>{let i=e=>{n.wide?n.show(e):p(e=>e.tier===r?{...e,power:h||!e.power}:{tier:r,power:!0})},a=(a=!1)=>(0,J.jsx)(tD,{$selected:n.wide&&!a&&n.open,"data-tier-stack":r,"data-tier-detail":a||void 0,children:(0,J.jsx)(nD,{$power:!0,"aria-label":`${t} Power card`,children:(0,J.jsx)(aT,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!a&&(n.wide||!(h||f.tier===r&&f.power)),onOpen:a?void 0:i,phoneToggle:!n.wide&&!h,boostStatus:VD(mg(C),r),tierLabel:t})})});return(0,J.jsxs)(J.Fragment,{children:[a(),n.wide&&n.render((0,J.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[qt,a(!0)]}))]})}},r)}let i=jd(S,r),a=Cd(S,r),o=xd(S,r),c=o>0?DD(a/o*100):0,l=a>=o,y=Dd(S,r),b=Ed(S,r),x=sd(C,r,N),w=od(C,r),T=`${ee}-pool-${r}`,E=VE(a,o,i*bg(C,r)*Od(S,r),x),D=lh(S,r),O=Ce.filter(e=>Uu(e)===r),k=R===r,A=(e,{byPlayer:t}={})=>{u(t=>e?r:(t??N)===r?0:t),t&&d(t=>e?r:t===r?null:t)},M=q[r-1]?.symbol??`#${r}`,P=e=>`${Cf(Wf(e))}/s`,I=P(i*Ad(S,r)),L=te===`pool-${r}`||te?.startsWith(`pool-${r}-`),ne=null,oe=vd(S,r);if(L){let e=0;for(let t=1;t<r;t+=1)e+=vd(S,t);let t=Td(S,r);ne=[{label:`Fill bandwidth now`,value:I},{label:`Available (before multiplier)`,value:P(i)},{label:`Bandwidth (theoretical)`,value:P(oe)},{label:`Data Stream bitrate`,value:P(z)},...r>1?[{label:`Taken by earlier pools`,value:P(Math.min(z,e))}]:[],{label:`Fill multiplier`,value:`${Math.round(t)}%`},{label:`Ping bonus (refill and transfers)`,value:`+${Math.round(b)}%`},{label:`Staging`,value:`${Math.floor(c*10)/10}% full`},{label:`Time to full`,value:E??(l?`Full`:`—`)},...D?[{label:`Draining to Data Lake`,value:P(oe*Od(S,r))}]:[]]}return(0,J.jsx)(h7,{id:`pool-${r}`,onOpenChange:A,open:k,title:`${M} Pool`,children:t=>{let n=(n=!1)=>{let u=g&&t.wide?`pool-${r}-${n?`detail`:`list`}`:`pool-${r}`,d=te===u,D=e=>n||!t.wide&&(h||f.tier===r&&!!f[e]),k=mg(C),A=g&&m&&(Em(S,r)||_>=r),j=(e,i)=>{t.wide?n||t.show(i):p(t=>t.tier===r?{...t,[e]:h||!t[e]}:{tier:r,[e]:!0})},P=g?D(`pool`):t.open,L=D(`lake`),ee=D(`power`),R=VD(k,r),z=(0,J.jsxs)(aD,{$panel:!g&&t.wide,children:[F&&(0,J.jsx)(rw,{id:T,label:`Pool speed`,state:S,speed:x,maximum:N,followsDataStream:w===null,onSave:e=>v.savePoolFoundrySpeed(r,e),onFollowDataStream:w===null?void 0:()=>v.savePoolFoundrySpeed(r,null)},`${N}:${x}:${w}`),(0,J.jsxs)(iD,{children:[O.map(e=>(0,J.jsx)(Ew,{actions:v,size:e,state:S},e)),!g&&(0,J.jsx)(FT,{actions:v,onOpenPower:s,state:S,bare:!0,tierIndex:r})]})]}),B=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(eD,{"data-foundry-pool":r,"aria-label":`pool ${r}`,$boosted:!g&&cw(C,r),children:[(0,J.jsxs)(yD,{$progress:c,children:[(0,J.jsx)(sD,{type:`button`,onClick:()=>{b>=100&&J1(),v.tapPoolBuffer(r)},"aria-label":`ping pool ${r} staging`}),(0,J.jsxs)(cD,{children:[(0,J.jsxs)(uD,{children:[(0,J.jsx)(dD,{children:(0,J.jsxs)(lD,{type:`button`,"aria-expanded":P,"aria-controls":t.wide?t.controls:P&&F?T:void 0,"aria-label":g?`${M} Pool`:t.wide?`pool ${r} details`:`${P?`collapse`:`expand`} pool ${r}`,onClick:g?e=>j(`pool`,e):t.toggle,children:[(0,J.jsxs)(fD,{"aria-hidden":`true`,children:[(0,J.jsx)(Dw,{children:`💧`}),M]}),(0,J.jsx)(`span`,{children:`Pool`})]})}),(0,J.jsx)(ED,{bits:a,capacity:o,poolIndex:r,bonusActive:b>0,fullForDisplay:l||Zf(S,r)}),(0,J.jsxs)(pD,{ref:d?re:void 0,$color:RD(y),title:`Available fill bandwidth at ${Math.round(y)}% fill multiplier`,"aria-label":`pool ${r} bandwidth ${I}, show bandwidth details`,"aria-haspopup":`dialog`,"aria-expanded":d,"aria-controls":d?`pool-${r}-speed-details`:void 0,onClick:()=>ae(u),children:[`⚡ `,I]}),d&&(0,J.jsx)(HT,{anchorRef:re,id:`pool-${r}-speed-details`,onClose:ie,title:`${M} Pool bandwidth`,rows:ne,note:i>=oe?void 0:r>1?`Limited by the Data Stream: earlier pools take their Bandwidth first.`:`Limited by the Data Stream's own bitrate.`}),(0,J.jsx)(ID,{capacityText:Kf(o,r),bonusPercent:b,timeLeftText:E,bufferNoun:`staging`,ariaLabel:`pool ${r} fill-based bandwidth multiplier`})]}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`pool ${r} staging`,"aria-valuenow":Math.round(c),"aria-valuemin":0,"aria-valuemax":100})]})]}),(0,J.jsx)(kE,{poolIndex:r,state:S}),!g&&!P&&(0,J.jsx)(rD,{children:(0,J.jsx)(FT,{actions:v,onOpenPower:s,state:S,bare:!0,section:`header`,tierIndex:r})}),g?P&&z:t.render(z)]}),g&&(0,J.jsx)(nD,{"aria-label":`${M} Lake card`,children:(0,J.jsx)(FT,{actions:v,state:S,bare:!0,section:L?void 0:`header`,tierIndex:r,expanded:L,onToggle:e=>j(`lake`,e)})}),A&&(0,J.jsx)(nD,{$power:!0,"aria-label":`${M} Power card`,children:(0,J.jsx)(aT,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!ee,onOpen:n?void 0:e=>j(`power`,e),phoneToggle:!t.wide&&!h,boostStatus:R,tierLabel:M})})]});return g?(0,J.jsx)(tD,{$selected:t.wide&&!n&&t.open,$boosted:cw(C,r),"data-tier-stack":r,"data-tier-detail":n||void 0,children:B}):B};return(0,J.jsxs)(J.Fragment,{children:[n(),g&&t.wide&&t.render((0,J.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[qt,n(!0)]}))]})}},r)}),xe]})},WD=K.b`
  color: ${e=>e.theme.color.text};
  font-size: 1.25em;
  padding: 0.25em 0;
  font-variant-numeric: tabular-nums;
`,GD=K.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  max-width: 520px;
  margin: 0 auto;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 1rem calc(1.25rem + env(safe-area-inset-bottom));
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,KD=K.p`
  color: ${e=>e.theme.color.accent};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.35rem;
  font-weight: 600;
  margin: 0;
`,qD=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  line-height: 1.4;
  margin: 0;
  text-align: center;
`,JD=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,YD=K(g7)`
  align-items: center;
  border-left: 3px solid ${e=>e.$accent};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-areas:
    'name boost buy'
    'details details details';
  grid-template-columns: minmax(0, 1fr) auto 9rem;
  padding: 3px ${e=>e.theme.space.xs} 3px ${e=>e.theme.space.md};
  row-gap: 0;
  ${e=>e.$selected&&G`
    box-shadow: ${e.theme.shadow.sm}, inset 0 0 0 2px ${e.theme.color.accent};
  `}

  @container game-pane (max-width: 40rem) {
    column-gap: 6px;
    grid-template-columns: minmax(0, 1fr) auto 7.9rem;
    padding: 3px 3px 3px ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) auto 7.3rem;
  }
`,XD=G`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ZD=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.xs};
  display: flex;
  grid-area: name;
  min-width: 0;
`,QD=K.button`
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  flex-shrink: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 700;
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  min-height: 44px;
  min-width: 44px;
  padding: 0;
  text-align: left;

  &:focus-visible {
    border-radius: ${e=>e.theme.radius.sm};
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,$D=K.span`
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 500;
  ${XD}
`,eO=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: boost;
  text-align: right;
  ${XD}
`,tO=K(Y)`
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  grid-area: buy;
  min-height: 44px;
  padding: 0.2em 0.6em;
  width: 100%;
  white-space: normal;
  overflow-wrap: anywhere;

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.5em;
  }
`,nO=K.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: details;
  margin-top: ${e=>e.theme.space.xs};
  padding: ${e=>e.theme.space.xs} 0 2px;
`,rO=K.dl`
  display: grid;
  font-size: ${e=>e.theme.type.scale.sm.size};
  gap: 0.45rem 1rem;
  grid-template-columns: max-content minmax(0, 1fr);
  margin: 0;
  padding: 0.85rem;

  dt {
    color: ${e=>e.theme.color.textMuted};
  }

  dd {
    margin: 0;
    min-width: 0;
    overflow-wrap: anywhere;
  }
`,iO=Object.fromEntries(q.map(e=>[e.id,e])),aO=({game:e,tabletSinglePage:t=!1})=>{let{actions:n,state:r}=e,i=r.purge?.points??0,a=Vs(r),o=Ms(r),s=Cn(),c=(e,t)=>{e.open||n?.recordTitleDescriptionOpened?.(),e.toggle(t)},l=Bi.reduce((e,t,n)=>(r.computeFlops?.owned?.[t.id]??0)>0||Ls(r,t.id)?n:e,-1),u=Bi.slice(0,Math.max(1,l+2));return(0,J.jsx)(u7,{enabled:t,label:`Tier details`,placeholder:`Pick a tier to see its details.`,children:(0,J.jsxs)(GD,{"aria-label":`compute flops screen`,children:[(0,J.jsx)(T5,{title:`Compute`,children:(0,J.jsx)(KD,{"aria-label":`cumulative flops boost`,children:Ws(a)})}),!o&&(0,J.jsxs)(qD,{children:[`Unlocks at `,100,` PP — you have `,Z(i),` PP.`]}),(0,J.jsx)(JD,{"aria-label":`compute flops tiers`,children:u.map((e,t)=>{let a=r.computeFlops?.owned?.[e.id]??0,l=Us(r,e.boostsTierId),u=Is(e,a),d=Ls(r,e.id),f=iO[e.boostsTierId],p=f?.name??e.boostsTierId,m=(zi*100).toFixed(2);return(0,J.jsx)(h7,{id:e.id,title:`${e.name} · ${e.outputLabel}`,children:r=>(0,J.jsxs)(YD,{$accent:s.tierAccents[t%s.tierAccents.length],$selected:r.wide&&r.open,"aria-label":`${e.name} · ${e.outputLabel} compute tier`,children:[(0,J.jsxs)(ZD,{children:[(0,J.jsx)(QD,{"aria-controls":r.controls,"aria-expanded":r.open,"aria-label":`${e.symbol}: ${e.name} (${e.outputLabel}) details`,onClick:e=>c(r,e),type:`button`,title:`${e.name} · ${e.outputLabel}`,children:e.symbol}),(0,J.jsxs)($D,{title:`Owned`,children:[(0,J.jsx)(ha,{children:`Owned: `}),Z(a)]})]}),(0,J.jsxs)(eO,{title:`${p} production multiplier`,children:[f?.symbol??p,` ×`,l.toFixed(2)]}),(0,J.jsx)(tO,{"aria-label":`buy ${e.name} (${e.outputLabel}) for ${Z(u)} Purge Points`,disabled:!o||!d,onClick:()=>n.buyComputeFlopsTier(e.id),title:o?d?`Spend ${Z(u)} PP for +${m}%/s on ${p}`:`Costs ${Z(u)} PP — you have ${Z(i)} PP`:`Reach 100 PP to reveal Compute`,type:`button`,variant:`success`,children:(0,J.jsxs)(ma,{children:[Z(u),` PP`]})}),r.render(r.wide?(0,J.jsxs)(rO,{"aria-label":`${e.name} details`,children:[(0,J.jsx)(`dt`,{children:`Output`}),(0,J.jsx)(`dd`,{children:e.outputLabel}),(0,J.jsx)(`dt`,{children:`Owned`}),(0,J.jsx)(`dd`,{children:Z(a)}),(0,J.jsx)(`dt`,{children:`Boosts`}),(0,J.jsxs)(`dd`,{children:[p,` production`]}),(0,J.jsx)(`dt`,{children:`Each adds`}),(0,J.jsxs)(`dd`,{children:[`+`,m,`%/s`]}),(0,J.jsxs)(`dt`,{children:[p,` now`]}),(0,J.jsxs)(`dd`,{children:[`×`,l.toFixed(4)]}),(0,J.jsx)(`dt`,{children:`Next costs`}),(0,J.jsxs)(`dd`,{children:[Z(u),` PP`]})]}):(0,J.jsxs)(nO,{children:[e.name,` · `,e.outputLabel,` · +`,m,`%/s `,p,` production each ·`,` `,p,` ×`,l.toFixed(4)]}))]})},e.id)})})]})})},oO=({challenge:e,onExit:t,hasPausedPurge:n=!1})=>{let[r,i]=(0,W.useState)(!1);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Y,{"aria-label":`Exit challenge ${e.id} ${e.codename}`,onClick:()=>i(!0),title:`Abandon this challenge with no reward`,type:`button`,variant:`prestige`,children:`Exit`}),(0,J.jsx)(A7,{confirmLabel:`Exit challenge`,onCancel:()=>i(!1),onConfirm:()=>{i(!1),t()},open:r,title:`Exit ${e.id}?`,children:(0,J.jsxs)(`p`,{children:[`You’ll lose this challenge’s progress and earn no reward.`,n?` Your previous Purge resumes where you left off.`:` This challenge was started before Purge pausing was available, so the Factory will start a fresh cycle.`]})})]})},sO=K.section`
  min-width: 0;
  --challenge-accent: ${e=>e.theme.color.accent};
  padding: .12rem .72rem;
  background:
    linear-gradient(105deg, color-mix(in srgb, var(--challenge-accent) 11%, transparent), transparent 72%),
    ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
`,cO=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: .6rem;
`,lO=K.button`
  display: flex;
  align-items: center;
  gap: .5rem;
  width: 100%;
  min-height: 44px;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
  font: inherit;
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 750;
  padding: 0;
  text-align: start;
  overflow-wrap: anywhere;
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }
`,uO=K.span`
  display: grid;
  place-items: center;
  flex: none;
  min-width: 2.3rem;
  min-height: 1.9rem;
  padding-inline: .22rem;
  border: 1px solid color-mix(in srgb, var(--challenge-accent) 44%, transparent);
  border-radius: .34rem;
  color: ${e=>e.theme.color.text};
  background:
    repeating-linear-gradient(90deg, transparent 0 4px, color-mix(in srgb, var(--challenge-accent) 42%, transparent) 4px 5px) bottom 3px center / 70% 2px no-repeat,
    color-mix(in srgb, var(--challenge-accent) 15%, transparent);
  font-family: ${e=>e.theme.font.mono};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,dO=K.span`
  color: ${e=>e.theme.color.textMuted};
  flex: none;
`,fO=K.span`
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  white-space: nowrap;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-variant-numeric: tabular-nums;
  svg { width: .9rem; height: .9rem; color: var(--challenge-accent); flex: none; }
`,pO=K.p`
  margin: .15rem 0 .4rem;
  color: ${e=>e.$warning?e.theme.color.warn:e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,mO=K.div`
  &:not([hidden]) { display: grid; }
  gap: .42rem;
  margin-top: .55rem;
  padding: .55rem 0;
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
  .challenge-exit { justify-self: end; }
  .challenge-exit > button { min-width: 44px; min-height: 44px; }
`,hO=K.ul`
  display: grid;
  gap: .38rem;
  margin: 0;
  padding: 0;
  list-style: none;
  li {
    border-inline-start: 2px solid color-mix(in srgb, var(--challenge-accent) 45%, transparent);
    padding-inline-start: .5rem;
    line-height: 1.4;
  }
`,gO=()=>(0,J.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,children:[(0,J.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.75`}),(0,J.jsx)(`path`,{d:`M8 4.7V8l2 1.4`})]}),_O=({state:e,onExit:t,children:n})=>{let[r,i]=(0,W.useState)(!1),a=(0,W.useId)(),o=Q(e);if(!o)return null;let s=f1(e.challenges.activeSeconds),c=o.goal===8e100?null:p1(o.goal),l=o.effect===`writeLock`&&(e.challenges.run?.haltSeconds??0)>0,u=o.effect===`writeLock`&&!l?[]:v1(e);return(0,J.jsxs)(sO,{"aria-label":`active challenge banner`,children:[(0,J.jsxs)(cO,{children:[(0,J.jsxs)(lO,{"aria-expanded":r,"aria-controls":a,"aria-label":`${o.id} ${o.codename} details`,onClick:()=>i(e=>!e),type:`button`,children:[(0,J.jsx)(uO,{children:o.id}),o.codename,(0,J.jsx)(dO,{"aria-hidden":`true`,children:r?`▴`:`▾`})]}),(0,J.jsxs)(fO,{role:`timer`,"aria-label":`Elapsed time`,children:[(0,J.jsx)(gO,{}),` `,s]})]}),c&&(0,J.jsxs)(pO,{children:[`Purge target: `,(0,J.jsx)(`strong`,{children:c})]}),u.map(e=>(0,J.jsx)(pO,{$warning:l,"aria-label":`challenge status: ${e}`,children:e},e)),n,(0,J.jsx)(mO,{id:a,hidden:!r,children:r&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(hO,{role:`list`,"aria-label":`Challenge rules`,children:o.rules.map(e=>(0,J.jsx)(`li`,{children:e},e))}),(0,J.jsx)(`div`,{className:`challenge-exit`,children:(0,J.jsx)(oO,{challenge:o,hasPausedPurge:!!e.challenges.pausedFactory,onExit:t})})]})})]})},vO=K.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
  gap: 0.35rem;
  margin: 0;
  min-width: 0;
`,yO=K.div`
  display: grid;
  align-content: start;
  gap: 0.12rem;
  min-width: 0;
  padding: 0.37rem 0.48rem;
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: 0.55rem;
  background: ${({theme:e})=>e.color.surfaceSunken};
  overflow-wrap: anywhere;

  dt { color: ${({theme:e})=>e.color.textMuted}; font-size: 0.78rem; }
  dd { color: ${({theme:e})=>e.color.text}; font-size: 0.875rem; line-height: 1.25; font-weight: 700; font-variant-numeric: tabular-nums; margin: 0; }
  small { display: block; color: ${({theme:e})=>e.color.textMuted}; font-size: 0.78rem; font-weight: 400; }
`,bO=K.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.8rem;
  line-height: 1.4;
  margin: 0.3rem 0 0;
  overflow-wrap: anywhere;
`;function xO({stats:e,note:t}){return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(vO,{children:e.map(([e,t,n])=>(0,J.jsxs)(yO,{children:[(0,J.jsx)(`dt`,{children:e}),(0,J.jsxs)(`dd`,{children:[t,n&&(0,J.jsx)(`small`,{children:n})]})]},e))}),t&&(0,J.jsx)(bO,{children:t})]})}var SO=`2.5rem`,CO=e=>G`
  @media (orientation: landscape) {
    @container game-pane (min-width: 52rem) { ${e} }
  }
`,wO=K.main`
  width: ${e=>e.$sprint?`100%`:`min(880px, calc(100% - 2rem))`};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: ${e=>e.$sprint?e.theme.space.xs:`var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))`} 0 calc(1.25rem + env(safe-area-inset-bottom) + ${e=>e.$hasProgressBar?SO:`0px`});
  font-variant-numeric: tabular-nums;

  ${e=>e.$tabletSinglePage&&G`
    width: min(620px, calc(100% - 2rem));
    ${CO(G`
      width: min(970px, calc(100% - 3rem));
      padding-top: calc(1rem + env(safe-area-inset-top));
      gap: .75rem;
    `)}
  `}
`,TO=G`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,EO=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};

  ${e=>e.$tabletSinglePage&&CO(G`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
      gap: .55rem .8rem;
    }

    > [data-tier-id] {
      min-height: 52px;
      border-radius: 12px;
    }

    > [data-tier-id]:has([aria-expanded="true"]) {
      grid-column: 1 / -1;
    }
  `)}
`,DO=Ln`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,OO=K(g7)`
  display: grid;
  grid-template-areas:
    'name upgrade buy'
    'details details details';
  grid-template-columns: minmax(0, 1fr) 6.5rem 9rem;
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  row-gap: 0;
  padding: 3px ${e=>e.theme.space.xs} 3px ${e=>e.theme.space.md};
  border-left: 3px solid ${e=>e.$accent};
  transition: border-color ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
  animation: ${e=>e.$animateReveal?G`${DO} 0.4s ease-out`:`none`};
  ${e=>e.$boosted&&uw}

  &:hover {
    border-color: ${e=>e.theme.color.borderStrong};
    border-left-color: ${e=>e.$accent};
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.$accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  /* Layout-class breakpoints (theme/layout.js, #1152) are 600/900/1360px; these 40rem/24.5rem/21rem
     phone-density literals don't map to them, so they stay as-is (no visual change). */
  @container game-pane (max-width: 40rem) {
    /* Same areas as desktop; narrower fixed button tracks for phone widths. */
    grid-template-columns: minmax(0, 1fr) 5.7rem 7.9rem;
    column-gap: 6px;
    padding: 3px 3px 3px ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 7.3rem;

    /* Symbol stacks over the owned count so the count gets the full name track (both lines
       together are still shorter than the 2rem buttons, so the row height is unchanged). */
    & > div:first-child {
      flex-direction: column;
      align-items: flex-start;
    }

    & h3 {
      font-size: ${e=>e.theme.type.scale.sm.size};
      line-height: 1.1;
    }

    & h3 > span {
      min-width: 0;
    }
  }

  @container game-pane (max-width: 21rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 6.9rem;
    column-gap: 4px;

    & button > span:first-child {
      padding-right: 0.25em;
    }

    & button {
      font-size: 0.7rem;
      padding: 0 0.35em;
    }
  }
`,kO=e=>G`
  --feature-button-width: 9rem;
  align-items: center;
  border-left: 3px solid ${e};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--feature-button-width);
  padding: 0.3rem ${e=>e.theme.space.xs} 0.3rem ${e=>e.theme.space.md};
  row-gap: 0.4rem;

  > details {
    min-width: 0;
  }

  > button {
    width: var(--feature-button-width);
  }

  &:has(> details[open]) {
    grid-template-columns: minmax(0, 1fr);

    > button {
      justify-self: end;
    }
  }

  h2 {
    font-family: ${e=>e.theme.font.display};
    font-size: 1rem;
    line-height: 1.2;
    margin: 0;
  }

  @container game-pane (max-width: 40rem) {
    --feature-button-width: 7.9rem;
    column-gap: 6px;
    padding: 0.3rem 3px 0.3rem ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    --feature-button-width: 7.3rem;
  }

  @container game-pane (max-width: 21rem) {
    --feature-button-width: 6.9rem;
    column-gap: 4px;
  }
`,AO=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8rem;
  font-weight: 400;
  margin-left: auto;
  white-space: nowrap;
`,jO=K.div`
  align-items: baseline;
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
  max-width: 100%;
  min-width: 0;

  h2 {
    white-space: nowrap;
  }
`,MO=K(g7)`
  ${kO(`#0e7490`)}
`,NO=K(g7)`
  ${kO(`#1d4ed8`)}
`,PO=K(g7)`
  ${kO(`#8b5cf6`)}
`,FO=K(g7)`
  ${kO(`#c2410c`)}
`,IO=K.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  > * {
    min-width: 0;
  }

  ${e=>e.$tabletSinglePage&&CO(G`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: .8rem;
    }
  `)}
`,LO=K(g7)`
  align-items: center;
  text-align: center;

  ${e=>e.$actionable&&G`
    cursor: pointer;

    &:hover {
      filter: brightness(1.15);
    }
  `}

  ${e=>e.$actionable&&G`
    &:focus-visible {
      outline: 2px solid ${e.theme.color.warn};
      outline-offset: 2px;
    }
  `}

`,RO=K.button.attrs({type:`button`})`
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  display: block;
  font: inherit;
  padding: 0;
  width: 100%;
  border-radius: ${e=>e.theme.radius.sm};

  &:hover {
    filter: brightness(1.15);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,zO=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,BO=K.b`
  color: ${e=>e.theme.color.warn};
  font-size: 1.25em;
  ${Yi`text-shadow: 0 0 10px color-mix(in srgb, ${e=>e.theme.color.warn} 55%, transparent);`}
`,VO=K(WD)`
  font-family: ${e=>e.theme.font.body};
  font-size: ${e=>e.theme.type.scale.hero.size};
  line-height: ${e=>e.theme.type.scale.hero.lineHeight};
  padding: 0;
  ${Yi`
    font-family: ${e=>e.theme.font.display};
    letter-spacing: 0.02em;
    text-shadow: 0 2px 0 ${e=>e.theme.game.depth}, 0 0 18px color-mix(in srgb, ${e=>e.theme.game.glow} 45%, transparent);
  `}
`,HO=K(zO)`
  text-align: center;
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1;
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  margin-top: 0.1rem;
  pointer-events: none;
`,UO=K.div`
  position: relative;
`,WO=K.div`
  display: flex;
  gap: 3px;
  margin-top: 0.5rem;
  width: 100%;
`,GO=K.span`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 2px;
  flex: 1;
  height: 0.4rem;
  ${Yi`
    border-radius: 3px;
    box-shadow: inset 0 1px 2px ${e=>e.theme.game.bevelLow};
    height: 0.55rem;
  `}
  min-width: 0;
  overflow: hidden;
`,KO=K.span`
  background: ${e=>e.theme.color.accent};
  display: block;
  height: 100%;
  transition: width ${e=>e.theme.motion.duration.slow} ${e=>e.theme.motion.easing.out};
  width: ${e=>e.$fraction*100}%;
  ${Yi`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 70%, #fff), ${e=>e.theme.game.glow});
    box-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 70%, transparent);
  `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,qO=K.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: ${s9};
  left: 0;
  padding: ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-left)) ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-right));
  position: fixed;
  right: 0;
  z-index: 39;
  ${Yi`
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 60%, ${e=>e.theme.color.border});
    box-shadow: 0 -4px 14px ${e=>e.theme.game.depth};
  `}

  [data-pane] & {
    bottom: env(safe-area-inset-bottom);
    left: var(--pane-left);
    right: var(--pane-right);
  }

  /* The flipped scrollport's top is visually at the bottom. Stick to that
     edge in pane coordinates instead of using viewport insets. */
  [data-factory-inverted] & {
    position: sticky;
    inset: 0 auto auto;
    align-self: center;
    width: 100cqw;
  }
`,JO=K.div.attrs(e=>ua({style:e.style,$progress:e.$percent}))`
  ${e=>la({$progress:e.$percent,$progressColor:e.theme.color.accent,theme:e.theme})}
  align-items: center;
  border-radius: ${e=>e.theme.radius.pill};
  display: flex;
  height: 1.5rem;
  justify-content: center;
  margin: 0 auto;
  max-width: min(880px, calc(100vw - 2rem));
  width: 100%;
  ${Yi`
    border: 1.5px solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
    box-shadow: inset 0 2px 3px ${e=>e.theme.game.bevelLow};
  `}
`,YO=K(JO).attrs({as:`button`})`
  appearance: none;
  // Game styles keep PurgeProgressTrack's frame; only Classic gets the plain border.
  ${e=>e.theme.game?``:`border: 1px solid ${e.theme.color.border};`}
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  font: inherit;
  gap: 0.45rem;
  height: 2rem;
  padding: 0 0.65rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 1px;
  }

  > span:first-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  > span + span {
    flex: none;
    font-size: ${e=>e.theme.type.scale.xs.size};
    white-space: nowrap;
  }
`,XO=K.span`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
`,ZO=K(LO)`
  box-shadow: none;
  padding: 0.5rem 1rem;
`,QO=K.ul`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8em;
  margin: 0.5rem 0 0;
  padding-left: 1.1rem;
  text-align: left;

  li {
    margin: 0.15rem 0;
  }
`,$O=K.div`
  background: ${e=>e.theme.color.page};
  display: flex;
  flex-direction: ${e=>e.$compressed?`row`:`column`};
  gap: ${e=>e.$compressed?`0.5rem`:`0.6rem`};
  ${e=>e.$sticky&&G`
    position: sticky;
    top: ${e.$belowBar?`${e.$belowBarHeight}px`:`env(safe-area-inset-top)`};
    z-index: 100;
    /* Keep the sticky background from flickering while scrolling in Chromium. */
    will-change: transform;
  `}
  ${Yi`
    background: ${e=>e.$compressed?e.theme.color.page:`transparent`};
  `}

  ${e=>e.$compressed&&G`
    box-shadow: ${e.theme.shadow.md};
    padding: 0.25rem 0;

    ${LO} {
      flex: 1;
      gap: 0.2rem;
      justify-content: center;
      min-width: 0;
      padding: 0.3rem 0.6rem;
    }

    /* CenteredCard's align-items: center (needed to center these cards' content when expanded)
       otherwise lets a flex-column child shrink-wrap to its own full content width instead of the
       card's allotted share — silently defeating the overflow/ellipsis rules below and letting a
       long balance or PP status string visually spill into the neighboring card. An explicit
       width pins each child to the card's actual width so truncation has something to truncate
       against. */
    ${WD} {
      font-size: 1em;
      overflow: hidden;
      padding: 0;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }

    p {
      font-size: 0.85em;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }
  `}
`,ek=K.div`
  height: 16px;
  margin-top: calc(-0.85rem - 16px);
`,tk=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: flex;
  grid-area: name;
  min-width: 0;
  width: 100%;
`,nk=K.div`
  grid-area: details;
  font-size: ${e=>e.theme.type.scale.xs.size};
  line-height: ${e=>e.theme.type.scale.xs.lineHeight};
  margin-top: ${e=>e.theme.space.xs};
  padding-top: ${e=>e.theme.space.xs};
  border-top: 1px solid ${e=>e.theme.color.border};
`,rk=K.div`
  align-items: center;
  background: ${e=>e.theme.color.surfaceRaised};
  border-bottom: 2px solid ${e=>e.theme.color.warn};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  left: 0;
  padding: calc(${e=>e.theme.space.sm} + env(safe-area-inset-top))
    calc(${e=>e.theme.space.lg} + env(safe-area-inset-right))
    ${e=>e.theme.space.sm}
    calc(${e=>e.theme.space.lg} + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 900;

  [data-pane] & {
    position: sticky;
  }
`,ik=K.div`
  height: ${e=>e.$height}px;

  [data-pane] & {
    display: none;
  }
`,ak=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,ok=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,sk=K.h3`
  align-items: baseline;
  column-gap: ${e=>e.theme.space.sm};
  display: flex;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  font-weight: 700;
  flex-shrink: 0;
  margin: 0;

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.md.size};
    line-height: ${e=>e.theme.type.scale.md.lineHeight};
  }
`,ck=K.span`
  cursor: pointer;
  flex-shrink: 0;
  min-width: 2.2rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
    border-radius: ${e=>e.theme.radius.sm};
  }
`,lk=K.details`
  summary {
    cursor: pointer;
    list-style: none;
    user-select: none;
    width: fit-content;
    max-width: 100%;
    border-radius: ${e=>e.theme.radius.sm};
  }

  summary:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary h2 {
    display: inline;
    margin: 0;
  }

  /* A summary holding a CardTitleGroup spans the card so its effect can sit at the right edge; only
     the name itself stays clickable (the empty gap must not toggle the disclosure). */
  summary:has(${jO}) {
    pointer-events: none;
    width: 100%;
  }

  summary:has(${jO}) h2 {
    pointer-events: auto;
  }

  p {
    margin-top: 0.3rem;
  }
`,uk=K.span`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  margin: 0;
  ${TO}

  @container game-pane (max-width: 24.5rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    line-height: 1.15;
  }
`,dk=K(Y)`
  grid-area: buy;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  min-height: 2rem;
  padding: 0 0.6em;
  ${TO}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.5em;
  }
`,fk=K(da)`
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding-right: 0.5em;
  font-variant-numeric: tabular-nums;
`,pk=K.span`
  font-weight: 800;
`,mk=K(fa)`
  flex: 1 0 auto;
  text-align: right;
`,hk=K(Y)`
  grid-area: upgrade;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  min-height: 2rem;
  padding: 0 0.5em;
  ${TO}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.4em;
  }
`,gk=(e,t)=>t===`base`?to(e):t===`bytes`?no(e):`${Z(e)} ${Un(t)}`,_k=(e,t)=>Math.min(100,Math.round(e/t*100)),vk=e=>(Math.round(e*100)/100).toFixed(2).replace(/\.?0+$/,``),yk=e=>Math.round((e-1)*100),bk=e=>(Math.round((e-1)*100*100)/100).toFixed(2).replace(/\.?0+$/,``),xk=(e,{precise:t=!1}={})=>e>=2?`${vk(e)}x`:`+${t?bk(e):yk(e)}%`,Sk=({game:e,showOfflineProgress:t=!0,tabletSinglePage:n=!1,showMission:r=!0,factoryTitleAction:i,onOpenHyperscale:a,hasNotchBalances:o=!1,resetPreview:s=!1})=>{let c=(0,W.useId)(),{actions:l,claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f,state:p}=e,m=Cn(),{purge:h}=p,g=e.goal?null:yE(p),_=r?g:null,v=fc(p)===0&&(p.era?.count??0)===0&&!Q(p),y=v&&g?.id===`googol`,b=e.goal||!v||y,x=p.resources[Gn]>=vo(p),S=hl(p),C=p.prestigeDoublePpLevel??0,w=ns(p),T=ts(h.count,w),E=Kc(p),D=Hl(p.resources[Gn],C,hl(p)),O=y?_k(g.now.progress.current,g.now.progress.target):jl(p.resources[Gn],vo(p)),k=Nl(p.resources[Gn],Ml(p)),A=Math.round(k*100),j=p.resources[Gn],M=io(j),N=to(j),P=!!Q(p)&&oo(p,Q(p).id),F=p1(vo(p)),I=P?0:Math.max(1,D),L=S&&x?`Purge (optional — claim accumulated PP)`:`Purge (requires ${F})`,ee=P?`${L} — completes the challenge repeat, awards no Purge Points`:`${L} — awards +${Z(I)} Purge Point${I===1?``:`s`}`,[R]=(0,W.useState)(()=>new Set(q.filter(e=>Ol(p)(e)).map(e=>e.id))),[te,ne]=(0,W.useState)(()=>new Set),re=e=>{te.has(e)||l?.recordTitleDescriptionOpened?.(),ne(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},ie=e=>{!e.defaultPrevented&&!e.currentTarget.parentElement.open&&l?.recordTitleDescriptionOpened?.()},ae=(0,W.useRef)(null),oe=(0,W.useRef)(new Map),z=(0,W.useRef)(new Map);(0,W.useEffect)(()=>{if(typeof IntersectionObserver>`u`)return;let e=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting)return;let t=e.target.dataset.tierId;ne(e=>{if(!e.has(t))return e;let n=new Set(e);return n.delete(t),n})})});return ae.current=e,()=>e.disconnect()},[]);let B=e=>(z.current.has(e)||z.current.set(e,t=>{let n=ae.current,r=oe.current.get(e);n&&r&&r!==t&&n.unobserve(r),t?(oe.current.set(e,t),n&&n.observe(t)):oe.current.delete(e)}),z.current.get(e)),[se,ce]=(0,W.useState)(!1),le=`${c}-global-multipliers`,V=()=>{xt?(b9(vt.current),ce(!0)):ce(e=>!e)},H=Dl(p),ue=Q(p),de=e=>ue?.effect===e,fe=ue?` — disabled by challenge ${ue.id} ${ue.codename}`:``,U=h.count===0,pe=!!e.buyUnitMode,me=!!e.buyMaxMode&&su(p)&&!pe,he=Ao(p),ge=H&&U&&!ue,_e=H,ve=!!ue||_e||!!e.goal||mg(p.intro??{}).length>0,ye=ho(p),be=p.purchaseLevels?.[ye.id]??1,xe=Ol(p)(ye),Se=il(p),Ce=p.purchaseLevels?.[Se.id]??1,we=p.scaleUpCount??0,Te=!!(ue||e.goal)||vc(p),Ee=al(p),De=Math.max(0,be-1),Oe=Math.max(0,Ce-1),ke=Ee,Ae=_k(Oe,ke),je=!H&&Oe>=Ee,Me=Se.id===ye.id?null:q[q.indexOf(Se)+1],Ne=we>=q.length?null:Me?{symbol:Me.symbol,name:Me.name}:Se.symbol===`QB`&&!de(`overclockDisabled`)?{symbol:`⚡`,name:`Overclock`}:null,Pe=Il(p),Fe=Number.isInteger(Pe)?String(Pe):Pe.toFixed(2),Ie=Pe===2?`doubles`:`multiplies by ${Fe}`,[Le,Re]=(0,W.useState)(xe);(0,W.useEffect)(()=>{xe&&Re(!0)},[xe]);let ze=cl(p)??0,Be=ol(p),Ve=Be,He=1+Fl(p),Ue=1+Fl({...p,overclockLastClaimCompletedLevels:null,overclockCount:0}),We=1+Ni,Ge=_k(De,Ve),Ke=!H&&!de(`overclockDisabled`)&&De>=Be,qe=(p.globalTickspeedMultiplier??null)!==null,Je=Pl(p),Ye=Wo(p),Xe=Jo(p),Ze=!H&&!de(`clockSpeedDisabled`)&&Xe&&Ko(p),Qe=Zo(p),$e=Qo(p),et=p.owned[ye.id]??0,tt=p.lastTierXpConsumed??0,nt=Math.floor(p.purge.xp??0),rt=es(tt),it=_k(nt,rt),at=Qe&&$e&&!H&&!de(`restageDisabled`)&&nt>=rt,ot=xk($o(nt)),st=[e.savesMeta?.activeSlotId,e.sandboxActive,ue?.id,p.era?.count,h.count,H,p.scaleUpCount,Se.id,ze,tt].join(`:`),{requestReset:ct,dialog:lt}=K7(st),ut=()=>{at&&ct({key:`restage`,prestige:!0,icon:`🧬`,automated:!!(p.autoXpTickspeed&&(p.autoXpTickspeedEnabled??!0)),title:`Restage?`,confirmLabel:`Restage`,gain:`${ot} faster ${ye.symbol} ticks`,lose:[`${Z(nt)} XP`,`Your bits`,`Other tiers’ owned units`],note:et>0?null:`You have no ${ye.name} units, so nothing will be left producing.`,keep:[`${ye.name} units`,`Completed tier levels`,`Foundry`,`Purge Points`],run:()=>l.consumeXpForLastTierTickspeed(nt)})},dt=(e=!1)=>{if(!x)return;let t=!!ue;ct({key:`purge`,showOnly:e===!0,prestige:!0,summaryOnly:H,automated:(p.autoPurge??null)!==null&&(p.autoPurgeEnabled??!0),title:ge?`Disk full`:t?H?`Challenge goal reached`:`Complete challenge?`:H?`Purge ready`:`Purge?`,ariaLabel:ge?`Purge required`:void 0,status:H?`Production stopped`:void 0,icon:H?`💾`:`✦`,rewardLabel:t?`Challenge reward`:`Purge reward`,confirmLabel:ge?`Purge now`:t?`Complete challenge`:`Purge`,gain:P?[`Challenge clear`,`No additional PP`]:t?`Unlock ${g1(ue)} speed upgrades`:`+${Z(I)} Purge Point${I===1?``:`s`}`,lose:t?[`Progress in this challenge run`]:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock progress`],keep:t?[`Your main run`,`Foundry`,`Permanent progress`]:[`Foundry`,`Existing Purge Points`,`Upgrades`,`Active Power Boosts`],run:l.purge})},ft=()=>{je&&ct({key:`scaleUp:${Se.id}`,prestige:!0,icon:`⏩`,automated:!!(p.autoScaleUp&&(p.autoScaleUpEnabled??!0)),title:`Scale Up · ${Se.symbol}?`,confirmLabel:`Scale Up`,gain:[`×${Fe} production`,...Ne?[`Unlock ${Ne.name}`]:[]],lose:[`Factory balance`,`Tier levels`,`Accelerate progress`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`,`Prior Scale Up bonuses`],run:l.scaleUp})},pt=()=>{Ke&&ct({key:`overclock`,prestige:!0,icon:`⚡`,automated:!!(p.autoOverclock&&(p.autoOverclockEnabled??!0)),title:`Overclock?`,confirmLabel:`Overclock`,gain:`Accelerate bonus ×${We} per completed ${ye.symbol} level`,lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up bonuses`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`],run:l.overclock})},mt=(0,W.useRef)(null);(0,W.useEffect)(()=>{!s&&H&&x&&mt.current!==st&&(mt.current=st,dt(!0))});let ht=_k(p.resources.base??0,Go(p)),[gt,_t]=(0,W.useState)(Xe);(0,W.useEffect)(()=>{Xe&&_t(!0)},[Xe]);let vt=(0,W.useRef)(null),[yt,bt]=(0,W.useState)(!1),xt=yt&&!o,St=se&&!xt;(0,W.useEffect)(()=>{let e=vt.current;if(o||!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(e=>{let t=e.at(-1);t?.rootBounds&&(t.boundingClientRect.bottom<=t.rootBounds.top?bt(!0):t.intersectionRatio>=1&&bt(!1))},{threshold:[0,1]});return t.observe(e),()=>t.disconnect()},[o]);let Ct=(0,W.useRef)(null),[wt,Tt]=(0,W.useState)(60);(0,W.useEffect)(()=>{let e=Ct.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>Tt(e.offsetHeight));return t.observe(e),()=>t.disconnect()},[_e]);let Et=(0,W.useRef)(!o&&h.count>=10),Dt=(0,W.useRef)(null),Ot=(0,W.useRef)(0);return Ot.current=_e?wt:null,(0,W.useEffect)(()=>{let e=vt.current;if(!Et.current||!e||typeof IntersectionObserver>`u`)return;let t=requestAnimationFrame(()=>{(0,L1.flushSync)(()=>bt(!0)),y9(e,Dt.current,Ot.current??h9())});return()=>cancelAnimationFrame(t)},[]),(0,J.jsxs)(wO,{$hasProgressBar:!!b,$tabletSinglePage:n,"data-tablet-factory":n?``:void 0,$sprint:!!e.goal?.onToggle,children:[(0,J.jsx)(_O,{onExit:l.exitChallenge,state:p}),_e&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(rk,{ref:Ct,"aria-label":`purge available banner`,children:[(0,J.jsxs)(ak,{children:[F,` reached — production has stopped.`]}),(0,J.jsxs)(Y,{"aria-label":ee,variant:`prestige`,onClick:dt,title:`Awards Purge Points and resets your resources`,type:`button`,$pulse:!0,children:[(0,J.jsx)(da,{children:`✦ `}),(0,J.jsx)(fa,{children:P?`Complete challenge`:`Purge +${Z(I)} PP`})]})]}),(0,J.jsx)(ik,{$height:wt})]}),b&&(0,J.jsxs)(qO,{$interactive:!!e.goal?.onToggle,"aria-label":e.goal?`goal progress`:y?`googol progress`:`purge progress`,children:[(0,J.jsx)(ha,{role:`progressbar`,"aria-label":e.goal?e.goal.ariaLabel:y?`progress toward a googol`:`progress toward ${F}, when Purge becomes available`,"aria-valuenow":e.goal?e.goal.percent:O,"aria-valuemin":0,"aria-valuemax":100}),e.goal?.onToggle?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(YO,{$percent:e.goal.percent,"aria-controls":e.goal.panelId,"aria-expanded":e.goal.open,"aria-haspopup":`dialog`,"aria-label":`Sprint progress and controls`,onClick:e.goal.onToggle,ref:e.goal.triggerRef,type:`button`,children:[(0,J.jsx)(XO,{children:e.goal.label}),(0,J.jsx)(`span`,{children:e.goal.timeLeft}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.goal.open?`▾`:`▴`})]}),e.goal.panel]}):(0,J.jsx)(JO,{$percent:e.goal?e.goal.percent:O,children:(0,J.jsx)(XO,{children:e.goal?e.goal.label:`${O}% to ${y?`Googol`:`Purge`}`})})]}),(0,J.jsx)(T5,{hidden:ve,title:`Byte Factory`,icon:i?`🏭`:void 0,iconAction:i}),a&&!ue&&!e.goal&&(0,J.jsx)(Y,{type:`button`,variant:`prestige`,onClick:a,children:`⏻ Reboot`}),(0,J.jsx)(Xv,{actions:l,state:p}),t&&(0,J.jsx)(vC,{capRaisable:Os(p),claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f}),(0,J.jsx)(ek,{ref:vt,"aria-hidden":`true`}),(0,J.jsxs)($O,{ref:Dt,"data-layout":xt?`cards`:`full`,$sticky:!o,$compressed:xt,$belowBar:_e,$belowBarHeight:wt,children:[(0,J.jsxs)(LO,{$raised:!0,children:[(0,J.jsxs)(UO,{children:[(0,J.jsx)(RO,{"aria-controls":St?le:void 0,"aria-expanded":St,"aria-label":`Money display: ${M}`,onClick:V,title:`Show or hide the global production multipliers currently in effect`,children:(0,J.jsx)(VO,{children:M})}),!xt&&M!==N&&(0,J.jsx)(HO,{"aria-label":`balance in bits: ${N}`,children:N})]}),!xt&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(WO,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>{let n=t/8,r=Math.min(1,Math.max(0,(k-n)/.125));return(0,J.jsx)(GO,{children:(0,J.jsx)(KO,{$fraction:r})},t)})}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`progress toward the next power of ten Bytes`,"aria-valuenow":A,"aria-valuemin":0,"aria-valuemax":100})]}),St&&(0,J.jsxs)(QO,{id:le,"aria-label":`global production multipliers`,children:[!U&&(0,J.jsxs)(`li`,{children:[`Playtime bonus: `,p.playtimeBonusUnlocked?`${xk(is(p))} production speed from ${Z(Math.floor((p.activePlaySeconds??0)/3600))}h active play`:`not yet unlocked (${Z(100)} PP on Firmware → Prestige)`]}),!U&&(0,J.jsxs)(`li`,{children:[`Prestige speed bonus: `,w?`${xk(T)} production speed from ${Z(h.count)} Purge${h.count===1?``:`s`}`:`not yet unlocked (${Z(1)} PP on Firmware → Prestige)`]}),E>1&&(0,J.jsxs)(`li`,{children:[`Achievement stars: `,xk(E),` production speed`]}),Te&&(0,J.jsxs)(`li`,{children:[`Scale Up: `,we>0?`${we} activation${we===1?``:`s`}; multiplier varies by tier`:`not yet activated (reach ${Z(ke)} completed levels on ${Se.name})`]}),gt&&(0,J.jsxs)(`li`,{children:[`Accelerate: `,qe?`${xk(Je,{precise:!0})} faster ticks on every tier`:`not yet active`]}),Le&&(0,J.jsxs)(`li`,{children:[`Overclock: `,ze>0?`The per-level speed bonus is now ${bk(He)}% (was ${bk(Ue)}%)`:`not yet claimed (reach ${Z(Ve)} completed levels on ${ye.name})`]})]})]}),!U&&(0,J.jsx)(ZO,{"aria-label":`purge points display`,$actionable:x,onClick:x?dt:void 0,onKeyDown:e=>{!x||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),dt())},role:x?`button`:void 0,tabIndex:x?0:void 0,title:x?`Awards Purge Points and resets your resources`:void 0,children:(0,J.jsxs)(zO,{children:[(0,J.jsxs)(BO,{children:[Z(h.points),` PP`]}),w&&` · ${xk(T)} production speed`]})})]}),_?.page===`game`&&!_.now.action&&(0,J.jsx)(QT,{mission:_,onShown:e.actions?.recordMissionShown}),(gt||Qe)&&(0,J.jsxs)(IO,{$tabletSinglePage:n,children:[gt&&(0,J.jsxs)(NO,{"aria-label":`global accelerate panel`,children:[(0,J.jsxs)(lk,{children:[(0,J.jsx)(`summary`,{onClick:ie,children:(0,J.jsxs)(jO,{children:[(0,J.jsx)(`h2`,{children:`Accelerate`}),(0,J.jsxs)(AO,{title:`Each Accelerate level makes every tier's production ticks faster by this factor (this is the live rate: Overclock raises it and some challenges weaken it)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 +`,bk(He),`%/lvl`]})]})}),(0,J.jsx)(ok,{children:qe?`${xk(Je,{precise:!0})} faster ticks on every tier.`:`Not active yet — spend Bytes to make every tier's production ticks faster, one level at a time.`})]}),(0,J.jsxs)(Y,{"aria-label":qe?`Upgrade Accelerate for ${no(Ye)} (currently ${xk(Je,{precise:!0})} faster ticks on every tier)`:`Enable Accelerate for ${no(Ye)}`,color:Ze?`#3b82f6`:`darkgrey`,disabled:!Ze,onClick:l.buyGlobalTickspeedMultiplier,title:`Spend Bytes to make every tier's production ticks faster (more frequent deliveries, not bigger ones) — each level costs the next power of ten${de(`clockSpeedDisabled`)?fe:``}`,type:`button`,$progress:ht,$progressColor:`#3b82f6`,$pulse:Ze,children:[(0,J.jsx)(da,{children:`🌐 `}),(0,J.jsx)(fa,{children:no(Ye)}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`Accelerate progress`,"aria-valuenow":ht,"aria-valuemin":0,"aria-valuemax":100})]})]}),Qe&&(0,J.jsxs)(PO,{"aria-label":`restage panel`,children:[(0,J.jsxs)(lk,{children:[(0,J.jsx)(`summary`,{onClick:ie,children:(0,J.jsxs)(jO,{children:[(0,J.jsx)(`h2`,{children:`Restage`}),(0,J.jsxs)(AO,{title:`Each XP consumed makes ${ye.name} ticks faster by this factor (compounding)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[ye.symbol,` +`,yk($o(1)),`%/XP`]})]})}),(0,J.jsxs)(ok,{children:[xk($o(tt),{precise:!0}),` faster `,ye.name,` ticks`,` `,`from `,Z(tt),` XP consumed. Next consumption needs at least `,Z(rt),` XP.`]})]}),(0,J.jsxs)(Y,{"aria-label":`Restage: consume ${Z(nt)} XP for ${ot} ${ye.name} tickspeed (resets every other tier's owned quantity and Bits to 0)${de(`restageDisabled`)?fe:``}`,variant:`smart`,disabled:!at,onClick:ut,title:$e?et>0?`Consume XP for a compounding +1% ${ye.name} tickspeed per XP (min ${Z(rt)} XP right now) — resets every other tier's owned quantity and Bits to 0`:`No ${ye.name} owned right now — Restaging now resets everything with nothing left producing`:void 0,type:`button`,$progress:it,$pulse:at,children:[(0,J.jsx)(da,{children:`🧬 `}),(0,J.jsxs)(fa,{children:[Z(nt),` XP`]}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`${ye.name} Restage progress`,"aria-valuenow":it,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),(0,J.jsx)(EO,{$tabletSinglePage:n,children:q.map((e,t)=>{if(!Ol(p)(e))return null;let n=p.resources[e.id]??0,r=p.owned[e.id]??0,i=iu(p,e.id),a=ru(p,e),o=p.purchaseLevels?.[e.id]??1,s=Math.max(0,o-1),u=p.purchaseLevelProgress?.[e.id]??0,d=po(p,e.id)??e,f=Fo(d,o,he,u,a,2**53-1),h=pe?Math.min(1,f):f,g=Po(d,o,he,u,1),_=h>0?Po(d,o,he,u,h):g,v=f>0&&!H,y=u/he*100,b=h/he*100,x=p.tickspeedLevels?.[e.id]??1,S=Ho(x)*(e.id===ye.id?$o(p.lastTierXpConsumed??0):1),C=xk(S),w=el(o,$c(p)),D=nl(p,e.id),O=Math.floor(r*T*E*D*w*fo(p,e.id)),k=e.producesResourceId===`base`?to(O):e.producesResourceId===`bytes`?no(O):`${Z(O)} ${Un(e.producesResourceId)}`,A=Wn(e.id),j=Ll(p,e.id),M=zg(p,e.id,x+1),N=Bg(p,e.id,x+1),P=n>=N&&!H&&!Vg(p,e.id),F=me?_u(p,e.id):{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0},I=F.levels>0?`Buy ${Z(F.levels)} full level${F.levels===1?``:`s`} for ${to(F.cost)} total; highest level costs ${to(F.partialQuantity>0?F.partialCost:F.lastLevelCost)}${F.partialQuantity>0?` (${F.partialQuantity} of ${he} purchases toward the next level)`:``} (${Z(s)} completed levels)`:`Buy${h>1?` ×${h}`:``} for ${to(_)} (${Z(s)} completed levels, ${Z(u)} of ${he} purchased toward the next)`,L=`Tickspeed multiplier (+10% faster ticks) for ${gk(M,e.id)}${N>M+1?` (requires ${gk(N,e.id)} owned)`:``}`,ee=F.levels>0?`+${Z(F.levels)}`:``,ne=`⚙ ${gk(M,e.id)}`,ie=_k(n,N),ae=m.tierAccents[t%m.tierAccents.length],oe=te.has(e.id),z=`${c}-${e.id}-details`,se=sw(p.intro,t);return(0,J.jsxs)(OO,{ref:B(e.id),"data-tier-id":e.id,"aria-label":`${e.name} layer`,$accent:ae,$animateReveal:!R.has(e.id),$boosted:se,children:[(0,J.jsxs)(tk,{children:[(0,J.jsx)(sk,{children:(0,J.jsxs)(ck,{title:e.name,role:`button`,tabIndex:0,"aria-expanded":oe,"aria-controls":z,onClick:()=>re(e.id),onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),re(e.id))},children:[(0,J.jsx)(ha,{children:e.name}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]})}),(0,J.jsxs)(uk,{title:`Owned`,children:[(0,J.jsx)(ha,{children:`Owned: `}),Z(r)]})]}),oe&&(0,J.jsx)(nk,{id:z,children:(0,J.jsx)(xO,{stats:[[`Output`,`+${k.replace(/ (B|b)$/,(e,t)=>t===`B`?` Bytes`:` bits`)}`,`Every ${vk(j)}s`],[`Next level`,`${Z(u)} / ${he}`,`Buys spend bits`],...w>1?[[`Purchase bonus`,`×${vk(w)}`,`${Z(i)} lifetime buys`]]:[],...D>1?[[`Scale Up bonus`,`×${vk(D)}`]]:[]],note:[...vk(A)===vk(j)?[]:[`Base ${vk(A)}s`],...S>1?[`Tier speed ×${vk(S)}`]:[],...Je>1?[`Global speed ×${vk(Je)}`]:[],...se?[lw(p.intro,t)]:[]].join(` · `)})}),(0,J.jsxs)(hk,{"aria-label":L,variant:`success`,disabled:!P,onClick:()=>l.buyTickspeedMultiplier(e.id),title:`Tickspeed multiplier level ${x} (${C} faster ticks) — the next level makes it 10% more`,$progress:ie,$pulse:P,children:[(0,J.jsx)(ma,{children:ne}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`${e.name} tickspeed multiplier progress`,"aria-valuenow":ie,"aria-valuemin":0,"aria-valuemax":100})]}),(0,J.jsxs)(dk,{"aria-label":I,variant:`plain`,disabled:!v,onClick:()=>l.buyTierQuantity(e.id),title:`Buy ${e.name} to increase your ${Un(e.producesResourceId)} production — completing every level (${he} purchases) also multiplies it by ×${$c(p)}`,$progress:y,$secondaryProgress:b,$pulse:v,children:[(0,J.jsxs)(fk,{children:[`🛒 `,Z(s),ee&&(0,J.jsx)(pk,{children:ee})]}),(0,J.jsx)(mk,{children:to(F.levels>0?F.partialQuantity>0?F.partialCost:F.lastLevelCost:_)}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`${e.name} cost-block progress`,"aria-valuenow":u,"aria-valuemin":0,"aria-valuemax":he})]})]},e.id)})}),(Te||Le)&&(0,J.jsxs)(IO,{$tabletSinglePage:n,children:[Te&&(0,J.jsxs)(MO,{"aria-label":`scale up panel`,children:[(0,J.jsxs)(lk,{children:[(0,J.jsx)(`summary`,{onClick:ie,children:(0,J.jsxs)(jO,{children:[(0,J.jsx)(`h2`,{children:`Scale Up`}),(0,J.jsxs)(AO,{title:`${Pe===2?`Doubles`:`Multiplies`} production for tiers unlocked so far`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 ×`,Fe,Ne&&(0,J.jsxs)(J.Fragment,{children:[` · `,(0,J.jsxs)(`span`,{role:`img`,"aria-label":`Next unlock: ${Ne.name}`,children:[`🔓 `,Ne.symbol]})]})]})]})}),(0,J.jsxs)(ok,{children:[`Resets tiers and `,Ie,` production of every tier unlocked so far`,Ne?`, and leads to ${Ne.name}`:``,`. Needs `,Z(ke),` completed `,Se.name,` levels.`]})]}),(0,J.jsxs)(Y,{"aria-label":`Scale Up (requires ${ke} completed ${Se.name} levels) — ${Ie} production for tiers unlocked so far${Ne?` and unlocks ${Ne.symbol===`⚡`?Ne.name:Ne.symbol}`:``}`,color:je?`#22d3ee`:`darkgrey`,disabled:!je,onClick:ft,title:`Resets tiers, ${Ie} production for tiers unlocked so far${Ne?`, and leads to ${Ne.name}`:``} — requires ${ke} completed ${Se.name} levels`,type:`button`,$progress:Ae,$progressColor:`#22d3ee`,$pulse:je,children:[(0,J.jsx)(da,{children:`⏩ `}),(0,J.jsxs)(fa,{children:[Se.symbol,` `,Z(Oe),`/`,Z(ke)]}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`Scale Up progress`,"aria-valuenow":Ae,"aria-valuemin":0,"aria-valuemax":100})]})]}),Le&&(0,J.jsxs)(FO,{"aria-label":`overclock panel`,children:[(0,J.jsxs)(lk,{children:[(0,J.jsx)(`summary`,{onClick:ie,children:(0,J.jsxs)(jO,{children:[(0,J.jsx)(`h2`,{children:`Overclock`}),(0,J.jsxs)(AO,{title:`Each completed level multiplies the per-level speed bonus`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🌐 +`,vk(10),`%/lvl`]})]})}),(0,J.jsx)(ok,{children:ze>0?`The per-level speed bonus is now ${bk(He)}% (was ${bk(Ue)}%).`:`Not claimed yet — reach ${Z(Ve)} completed ${ye.name} levels. Each completed level then multiplies the per-level speed bonus by ×${We}.`})]}),(0,J.jsxs)(Y,{"aria-label":`Overclock (requires ${Ve} completed ${ye.name} levels) — resets Scale Up's bonus; each completed ${ye.name} level (${Z(De)} now) multiplies the per-level speed bonus by ×${We}`,color:Ke?`#fb923c`:`darkgrey`,disabled:!Ke,onClick:pt,title:`Resets tiers (and Scale Up's bonus); each completed ${ye.name} level multiplies the per-level speed bonus by ×${We} — requires ${Ve} completed levels${de(`overclockDisabled`)?fe:``}`,type:`button`,$progress:Ge,$progressColor:`#fb923c`,$pulse:Ke,children:[(0,J.jsx)(da,{children:`⚡ `}),(0,J.jsxs)(fa,{children:[ye.symbol,` `,Z(De),`/`,Z(Ve)]}),(0,J.jsx)(ha,{role:`progressbar`,"aria-label":`Overclock progress`,"aria-valuenow":Ge,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),lt]})},Ck=5e3,wk=Date.UTC(2020,0,1),Tk=Date.UTC(2100,0,1),Ek=(e,t)=>{if(!e)return null;if(typeof e.get==`function`)return e.get(t);let n=Object.keys(e).find(e=>e.toLowerCase()===t);return n?e[n]:null},Dk=async e=>Ek((await fetch(`/tens/?time-sync=${e}`,{method:`HEAD`,cache:`no-store`})).headers,`date`),Ok=async({request:e=Dk,now:t=Date.now,timeoutMs:n=Ck}={})=>{let r=t(),i,a;try{i=await Promise.race([e(r),new Promise((e,t)=>{a=setTimeout(()=>t(Error(`timeout`)),n)})])}catch(e){return{ok:!1,reason:e?.message===`timeout`?`timeout`:`offline`}}finally{clearTimeout(a)}let o=t(),s=typeof i==`string`?Date.parse(i):NaN;if(!Number.isFinite(s)||s<wk||s>=Tk)return{ok:!1,reason:`invalid`};let c=s+500+(o-r)/2;return{ok:!0,offsetMs:Math.round(c-o),serverNowMs:Math.round(c)}},kk=e=>Number.isFinite(e)&&e>0?Math.round(e*100):0,Ak=12e4,{reportHackathon:jk,ensureArenaAccount:Mk,showHackathonLeaderboard:Nk}=(({platform:e=y2,load:t=null,leaderboards:n=k2,signInTimeoutMs:r=Ak}={})=>{let i=null,a=null,o=new Map,s=()=>!t||!e||!Object.hasOwn(v2,e)?Promise.resolve(null):i??=t().then(t=>t?.platform===e&&t.provider===v2[e]?t:null,()=>null),c=async e=>{let t=a??Promise.race([e.signIn().then(e=>!!e?.signedIn,()=>!1),new Promise(e=>{setTimeout(()=>e(!1),r)})]);a=t;let n=await t;return!n&&a===t&&(a=null),n},l=async(e,t,r)=>{let i=await s(),a=i&&n[e]?.[i.platform];if(!a||o.get(e)===t)return`skipped`;if(!await c(i))return`failed`;try{return await i.submitScore(a,r),o.set(e,t),`sent`}catch{return`failed`}};return{reportHackathon:async({weekId:e,weekPoints:t,level:n})=>{let r=kk(t),i=r>0?l(`hackathonWeek`,`${e}:${r}`,r):Promise.resolve(`skipped`),a=l(`hackathonLevel`,String(n),n);return{week:await i,level:await a}},ensureArenaAccount:async()=>{let e=await s();return!!e&&c(e)},showHackathonLeaderboard:async()=>{let e=await s(),t=e&&n.hackathonWeek[e.platform];if(!t||!await c(e))return!1;try{return await e.showLeaderboard(t),!0}catch{return!1}}}})(),Pk=2**53-1,Fk=e=>e?ql:Pk,Ik=(e,t=null)=>n=>{let r=k3(null,e,{fromLastTick:!0})(n);return t&&S3(n)?k3(t,e)(r):r},Lk=e=>S3(e)?Ik(Date.now())(e):e,Rk=(e,t,n=Pk)=>{let r=e>0?Ql(e,Ds(t)):0;return r<=0?null:{state:$l(e,n)(Ik(Date.now())(t)),offlineProgress:e>600?{elapsedRealSeconds:e,effectiveSeconds:r,capSeconds:Ds(t)}:null}},zk=()=>{Bb();let e=a8(),t=_8();if(!t)return{state:Oo(),offlineProgress:null,incompatibleSaveReason:e,baselineEarned:{},baselineChallengeIds:[]};let n=v8(),r=Rk(n?(Date.now()-n)/1e3:0,t,Fk(N8()))??{state:Lk(t),offlineProgress:null};return{...r,state:Ig(Ns(r.state)),incompatibleSaveReason:null,baselineEarned:t.achievements?.earned??{},baselineChallengeIds:d1(t)}},Bk=e=>{let t=Rk(Number.isFinite(e.timestamp)?(Date.now()-e.timestamp)/1e3:0,e.state,Fk(e.buyUnitMode));return{state:t?.state??Lk(e.state),offlineProgress:t?.offlineProgress,baselineEarned:e.state.achievements?.earned,baselineChallengeIds:d1(e.state),buyMaxMode:e.buyMaxMode,buyUnitMode:e.buyUnitMode}},Vk=e=>`tens_player_sandbox_${e}`;w1(`SandboxFile`),Promise.resolve();var Hk=async e=>localStorage.getItem(Vk(e)),Uk=async e=>{let t=await Hk(e);if(t===null)return null;try{let{sandboxId:e,timestamp:n,state:r,buyMaxMode:i,buyUnitMode:a}=JSON.parse(t),o=typeof e==`string`&&g8(JSON.stringify(r));return o?{sandboxId:e,timestamp:n,state:o,buyMaxMode:!!i,buyUnitMode:!!a}:{incompatible:!0}}catch{return{incompatible:!0}}},Wk=(e,t,{buyMaxMode:n,buyUnitMode:r})=>JSON.stringify({sandboxId:e,timestamp:Date.now(),buyMaxMode:n,buyUnitMode:r,state:{saveSchemaVersion:3,...t,sandboxId:e}}),Gk=()=>Object.assign(Error(`Sandbox already exists`),{code:`sandbox_exists`}),Kk=()=>Object.assign(Error(`Sandbox was replaced`),{code:`sandbox_replaced`}),qk=async(e,t,n,r,i=`update`)=>{let a=Wk(t,n,r),o=Vk(e),s=localStorage.getItem(o);if(i===`fork`&&s!==null)throw Gk();if((i===`update`||i===`restore`)&&JSON.parse(s)?.sandboxId!==t)throw Kk();localStorage.setItem(o,a)},Jk=`tens_sandbox_session`,Yk=()=>{try{let e=JSON.parse(localStorage.getItem(Jk));return e&&typeof e.sandboxId==`string`&&typeof e.slotId==`string`&&Number.isFinite(e.lastSeenAt)?e:null}catch{return null}},Xk=e=>{try{localStorage.setItem(Jk,JSON.stringify(e))}catch{}},Zk=e=>{try{Yk()?.sandboxId===e&&localStorage.removeItem(Jk)}catch{}},Qk=6e4,$k=5e3,eA=6e4,tA=10,nA=()=>{let[e]=(0,W.useState)(zk),[t,n]=(0,W.useState)(e.state),r=(0,W.useRef)(null),i=(0,W.useRef)(!1),a=(0,W.useCallback)(()=>!i.current&&document.visibilityState===`visible`?r.current:null,[]),o=(0,W.useCallback)((e,t)=>{(t||r.current===e)&&(r.current=t?e:null,n(k3(a(),Date.now())))},[a]),[s,c]=(0,W.useState)(e.offlineProgress),[l,u]=(0,W.useState)(e.incompatibleSaveReason),[d,f]=(0,W.useState)(()=>Bb()),[p,m]=(0,W.useState)(()=>Gb()),[h,g]=(0,W.useState)(()=>Vb()),[_,v]=(0,W.useState)(Yb),[y,b]=(0,W.useState)(null),[x]=(0,W.useState)(()=>{let e=Yk();return e&&!Vb()&&Date.now()-e.lastSeenAt<=6e5?e:null}),[S,C]=(0,W.useState)(!!x),[w,T]=(0,W.useState)(!1),E=(0,W.useRef)(0),D=(0,W.useRef)(null),O=(0,W.useRef)(!1),k=(0,W.useRef)(null),A=(0,W.useRef)(0),j=y!==null,M=(0,W.useRef)(null),[N,P]=(0,W.useState)(!1),F=(0,W.useRef)(!1),I=(0,W.useRef)(-1/0),L=(0,W.useRef)(null),ee=(0,W.useRef)(0),R=e=>{ee.current+=1,n(u0(m0(e)))},te=()=>`${Hb()}|${D.current??``}|${O.current}|${ee.current}`,ne=d.supporterUnlocked,[re,ie]=(0,W.useState)([]),[ae,oe]=(0,W.useState)(()=>({epoch:0,earned:e.baselineEarned,challengeIds:e.baselineChallengeIds})),z=(0,W.useCallback)((e,t=null)=>{oe(n=>({epoch:n.epoch+1,earned:t?.baselineEarned??e?.achievements?.earned??{},challengeIds:t?.baselineChallengeIds??d1(e)}))},[]),B=(0,W.useRef)(t);(0,W.useEffect)(()=>{B.current=t},[t]);let se=(0,W.useCallback)(()=>{f(Bb()),m(Gb())},[]),ce=(0,W.useCallback)((e,t)=>{J1();let r=performance.now(),i=document.visibilityState===`visible`,a=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches===!0;n(b0(e,t,{at:r,visible:i,reducedMotion:a}))},[]),[le,V]=(0,W.useState)(A8),H=(0,W.useRef)(le),ue=(0,W.useCallback)(e=>{H.current=!!e,D.current||j8(!!e),V(!!e)},[]),[de,fe]=(0,W.useState)(N8),U=(0,W.useRef)(de),pe=(0,W.useCallback)(e=>{U.current=!!e,D.current||P8(!!e),fe(!!e);let t=e?2:1;n(e=>l1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e))},[]),me=(0,W.useCallback)(()=>({buyMaxMode:H.current,buyUnitMode:U.current}),[]),he=(0,W.useCallback)((e,t=!1)=>{e.sandboxId?(t||!O.current)&&(e.lastWriteAt=Date.now(),qk(e.slotId,e.sandboxId,e.state,e).catch(()=>{})):h8(e.state,e.slotId)},[]),ge=(0,W.useCallback)((e,t)=>{let n=k.current;if(!n)return;let r=e(n.state);r!==n.state&&(n.state=r,he(n)),t&&(n.offlineProgress=t)},[he]);(0,W.useEffect)(()=>{let e=Date.now(),t=()=>{let t=Date.now(),r=(t-e)/1e3;if(D.current&&document.visibilityState===`visible`&&t-e>6e5&&T(!0),r>2){let i=Fk(U.current),o=k.current;if(o){let e=Rk(r,o.state,Fk(o.buyUnitMode));e&&ge(()=>e.state,e.offlineProgress)}let s=Ds(B.current),l=Ql(r,s);if(l>0){let o=a(),u=document.visibilityState===`visible`;n(e=>{let n=$l(r,i)(Ik(t,o)(e));return u?Ig(n):n}),r>600&&c({elapsedRealSeconds:r,effectiveSeconds:l,capSeconds:s}),e=Date.now();return}}let i=.1,o=document.visibilityState===`visible`&&!S;if(r<=2&&k.current){let e=Fk(k.current.buyUnitMode);ge(Zl(i,e,{isActivePlay:!1}))}let s=performance.now(),l=o&&!a()&&!O.current;n(e=>{let t=x0(e,s,o),n=e[p0]?.until<=s?m0(e):e,r=Zl(i,Fk(U.current),{isActivePlay:o,observeFoundryBuffers:!0,productionPause:t})(n),a=o?js(i)(r):r;return l&&!t?f0(e,a,s):a}),e=Date.now()},r=window.setInterval(t,100),o=()=>{i.current=!0;let e=k3(null,Date.now());n(t=>e(u0(m0(t))))},s=()=>{document.visibilityState===`visible`?(i.current=!1,t(),n(Ig),n(k3(a(),Date.now()))):(o(),n(Yl),k.current?.sandboxId&&!O.current&&he(k.current,!0))},l=e=>{e.persisted&&document.visibilityState===`visible`&&s()};return document.addEventListener(`visibilitychange`,s),window.addEventListener(`pagehide`,o),window.addEventListener(`pageshow`,l),()=>{window.clearInterval(r),document.removeEventListener(`visibilitychange`,s),window.removeEventListener(`pagehide`,o),window.removeEventListener(`pageshow`,l)}},[a,he,S,ge]),(0,W.useEffect)(()=>{let e=window.setInterval(()=>{let e=Date.now(),t=performance.now(),r=L.current;L.current={now:e,mono:t},r&&Math.abs(e-r.now-(t-r.mono))>$k&&(M.current=null,I.current=-1/0,P(!1));let i=M.current,o=!b2||!ur.enabled||i===null?e=>e:eb(e+i);ge(t=>o(k3(null,e,{fromLastTick:!0})(t)));let s=a();n(n=>{let r=o(k3(s,e,{fromLastTick:!0})(n)),i=s&&n.daily?.runs?.[s],a=s&&r.daily?.runs?.[s];return i&&a&&i.startedAt===a.startedAt&&e-i.lastTickAt<2e3?f0(n,r,t,!1,i.game,a.game,`sprint:${s}:${i.startedAt}`):r}),b2&&ur.enabled&&i===null&&!F.current&&e-I.current>=Qk&&($6(B.current)||k.current&&$6(k.current.state))&&(F.current=!0,I.current=e,Ok().then(e=>{F.current=!1,e.ok&&(M.current=e.offsetMs,P(!0))}))},1e3);return()=>window.clearInterval(e)},[a,ge]);let _e=t.hackathon?.problems,ve=t.hackathon?.level,ye=t.hackathon?.joinedAt!=null,[be,xe]=(0,W.useState)(0),Se=(0,W.useRef)(0);(0,W.useEffect)(()=>{if(!b2||!ur.enabled||!N||!ye||y||h||M.current===null)return;let e=y6(Date.now()+M.current),t=!1,n=null;return jk({weekId:e,weekPoints:B6(B.current,e),level:ve}).then(e=>{t||(Object.values(e??{}).includes(`failed`)?(Se.current+=1,Se.current<=tA&&(n=window.setTimeout(()=>xe(e=>e+1),eA))):Se.current=0)}),()=>{t=!0,n!==null&&window.clearTimeout(n)}},[h,ye,ve,_e,N,be,y]),(0,W.useEffect)(()=>{y===D.current&&(y?O.current||(A.current=Date.now(),qk(k.current.slotId,y,t,me()).catch(()=>{})):h8(t,h?void 0:d.activeSlotId))},[le,de,me,h,y,d.activeSlotId,t]),(0,W.useEffect)(()=>{if(!y)return;let e=()=>{if(D.current!==y)return;let e=Date.now();E.current=e,Xk({slotId:k.current.slotId,sandboxId:y,lastSeenAt:e})},t=document.visibilityState===`hidden`,n=()=>{t||D.current!==y||O.current||(t=!0,e())},r=()=>{document.visibilityState===`hidden`?n():Date.now()-E.current>6e5?T(!0):(t=!1,e())},i=window.setInterval(()=>{!t&&document.visibilityState===`visible`&&!O.current&&e()},1e3),a=e=>{e.persisted&&document.visibilityState===`visible`&&r()};return document.addEventListener(`visibilitychange`,r),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,a),()=>{window.clearInterval(i),document.removeEventListener(`visibilitychange`,r),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,a)}},[me,y]),(0,W.useEffect)(()=>{if(!ne){ie([]);return}let e=()=>{let e=B.current;ie(t=>{let n=[...t,{t:Date.now(),money:e.resources?.base??0,prestigePoints:e.purge?.points??0}];return n.length>60?n.slice(n.length-60):n})};e();let t=window.setInterval(e,bi);return()=>window.clearInterval(t)},[ne,d.activeSlotId,h,y]);let Ce=(0,W.useRef)(o1()),we=(0,W.useCallback)(e=>{if(!B.current.intro?.mainGameUnlocked)return;let{rush:t,count:r}=a1(Ce.current,e,Date.now());Ce.current=t,r>(B.current.achievements?.counters?.maxRapidClicks??0)&&n(s1(r))},[]),Te=(0,W.useMemo)(()=>{let e=(e,t)=>n(n=>(H.current&&su(n)?t:e)(n));return{recordButtonClick:we,openManualLink:()=>n(c1),recordEasterEgg:(e,t=1)=>n(l1(e,t)),recordTitleDescriptionOpened:()=>n(l1(`titleDescriptionOpened`)),markGuideSeen:e=>n(Vy(e)),recordMissionShown:e=>n(bE(e)),buyTierQuantity:e=>{let t=performance.now(),r=document.visibilityState===`visible`,i=q1();n(n=>{let a=U.current?u1(ou(e,1),e,ql)(n):u1(H.current&&su(n)?mu(e):ou(e,Pk),e)(n);return r?f0(n,a,t,i):a})},buyTickspeedMultiplier:t=>e(Hg(t),uu(Hg(t))),buyAutobuyerIntervalUpgrade:e=>n(e_(e)),buyAutomationIntervalUpgrade:e=>n(s_(e)),buyTierTickspeedIntervalUpgrade:e=>n(d_(e)),setAutoOverclockEnabled:e=>n(p_(e)),startComputeCharge:e=>n(Lm(e)),setComputeAutoChargeEnabled:e=>n(f_(e)),buyGlobalTickspeedMultiplier:()=>e(g_,uu(g_)),buyPlaytimeBonus:()=>n(as),buyCacheWarm:()=>n(os),buyScaleUpHeadStart:()=>e(gs,uu(gs)),buyFactoryTuning:t=>{let n=us(t);e(n,uu(n))},buyPurgeDividend:()=>e(Ss,uu(Ss)),buySleepModeCapUpgrade:()=>e(As,uu(As)),buyPrestigeSpeedBonus:()=>n(rs),buyPrestigeDoublePp:()=>e(Qc,uu(Qc)),buyComputeFlopsTier:t=>e(zs(t),uu(zs(t))),buyHyperscaler:()=>n(Xs),setAutoPurgeSetting:(e,t)=>n(pl(e,t)),buyEonUpgrade:e=>n(tc(e)),buyAutoHyperscaler:()=>n(rc),setAutoHyperscalerEnabled:e=>n(ic(e)),eraAscend:()=>ce(`reboot`,n1),enterChallenge:e=>n(M_(e)),exitChallenge:()=>n(N_),purge:()=>ce(`purge`,t1),dailyStart:(e,t)=>n(v3(e,Date.now(),t)),setTrialViewing:o,setTrialAutoPause:(e,t)=>n(A3(e,t,a(),Date.now())),dailyForfeit:e=>n(y3(e)),dailyRestart:e=>n(E3(e,Date.now())),dailyPlay:(e,t,r)=>{let i=Date.now(),o=performance.now(),s=a()===e&&t===`buyTier`,c=q1();n(n=>{let a=j3(e,t,r,i)(n),l=n.daily?.runs?.[e],u=a.daily?.runs?.[e];return s&&l&&u&&l.startedAt===u.startedAt&&i-l.lastTickAt<2e3?f0(n,a,o,c,l.game,u.game,`sprint:${e}:${l.startedAt}`):a})},dailyRepair:()=>n(J3(Date.now())),hackathonStart:async({practice:e=!1}={})=>{if(!b2)return{ok:!1,reason:`platform_unavailable`};if(!ur.enabled)return{ok:!1,reason:`feature_unavailable`};let t=te();if(!await Mk())return{ok:!1,reason:`account_required`};if(te()!==t)return{ok:!1,reason:`save_changed`};let r=await Ok();return r.ok?(M.current=r.offsetMs,P(!0),te()===t?(n(t=>{let n=Date.now()+r.offsetMs;return rb(n,{practice:e})(tb(r.offsetMs,n)(t))}),r):{ok:!1,reason:`save_changed`}):r},hackathonPlay:(e,t)=>{b2&&ur.enabled&&M.current!==null&&n(ib(e,t,Date.now()+M.current))},hackathonFinish:()=>{b2&&ur.enabled&&M.current!==null&&n(ab(Date.now()+M.current))},dailyClaimReward:(e,t)=>n(q3(e,t,Date.now())),setTrialRewardChoice:e=>n(U3(e)),scaleUp:()=>ce(`scaleUp`,U_),overclock:()=>ce(`overclock`,W_),setComputeAutoBoostEnabled:e=>n(Ng(e)),setComputeAutoBoostType:e=>n(Pg(e)),consumeXpForLastTierTickspeed:e=>n($_(e)),setAutoScaleUpEnabled:e=>n(X_(e)),setAutoXpTickspeedEnabled:e=>n(Y_(e)),setAutoGlobalTickspeedEnabled:e=>n(Z_(e)),setAutoPurgeEnabled:e=>n(h_(e)),setAutobuyerEnabled:(e,t)=>n(Lg(e,t)),setTierTickspeedAutobuyerEnabled:(e,t)=>n(m_(e,t)),setComputeFlopsAutobuyerEnabled:(e,t)=>n(cc(e,t)),tapIntroBit:()=>n(Bu),saveFoundrySpeed:e=>n(dd(e,Date.now())),savePoolFoundrySpeed:(e,t)=>n(fd(e,t,Date.now())),tapPoolBuffer:e=>n(Md(e)),combineIntroByte:()=>ce(`compile`,Vu),pickIntroCapacityMilestone:()=>n(Zd),queueIntroSpeedUpgrade:()=>n(Kd),unlockNextDiskSize:()=>ce(`reformat`,Rf),clearIntroCapacityUpgradeQueue:()=>n(ef),convertIntroBitsToKilobytes:()=>n(Df),provisionDisk:()=>n(ip),queueDiskBuild:()=>n(ap),clearDiskBuildQueue:()=>n(op),expediteDiskFill:e=>n(Tp(e)),doubleDataLakeCapacity:e=>n(hh(e)),activateComputeBoost:(e,t)=>n(i1(e,t)),stackComputeBoost:e=>n(jg(e)),reclaimComputeBoost:e=>n(Dg(e)),forfeitComputeBoost:e=>n(kg(e)),mergeComputeCoresIntoNode:()=>n(yh),mergeComputeNodesIntoCluster:()=>n(bh),mergeComputeClustersIntoNetwork:()=>n(xh),mergeComputeNetworksIntoGrid:()=>n(Sh),mergeComputeGridsIntoFabric:()=>n(Ch),mergeComputeFabricsIntoCloud:()=>n(wh),mergeComputeCloudsIntoDatacenter:()=>n(Th),mergeComputeDatacentersIntoSupercomputer:()=>n(Eh),mergeComputeSupercomputersIntoMegacomputer:()=>n(Dh),enableAutoMergeCoresIntoNode:()=>n(Ih),enableAutoMergeNodesIntoCluster:()=>n(zh),enableAutoMergeClustersIntoNetwork:()=>n(Hh),enableAutoMergeNetworksIntoGrid:()=>n(Gh),enableAutoMergeGridsIntoFabric:()=>n(Jh),enableAutoMergeFabricsIntoCloud:()=>n(Zh),enableAutoMergeCloudsIntoDatacenter:()=>n(eg),enableAutoMergeDatacentersIntoSupercomputer:()=>n(rg),enableAutoMergeSupercomputersIntoMegacomputer:()=>n(og),startComputeCoresMerge:()=>n(Lh),startComputeNodesMerge:()=>n(Bh),startComputeClustersMerge:()=>n(Uh),startComputeNetworksMerge:()=>n(Kh),startComputeGridsMerge:()=>n(Yh),startComputeFabricsMerge:()=>n(Qh),startComputeCloudsMerge:()=>n(tg),startComputeDatacentersMerge:()=>n(ig),startComputeSupercomputersMerge:()=>n(sg),startDataLakeAutoConvert:e=>n(Qm(e)),flushStoragePool:e=>n(Zm(e)),pinMuseumEntry:e=>n(I_(e)),unpinMuseumEntry:e=>n(L_(e))}},[a,ce,o]),Ee=(0,W.useCallback)(()=>{if(!D.current){let e=y8();if(e?.ok===!1)return e}z(null),R(Oo()),c(null),u(null),ie([]),se()},[se]),De=(0,W.useCallback)(()=>{ce(`reformat`,r1)},[ce]),Oe=(0,W.useCallback)(()=>{n(P_)},[]),ke=(0,W.useCallback)(e=>{if(D.current)return{ok:!1,reason:`sandbox_active`};let t=n8(e);return t.ok&&(t.clearedActive&&(z(null),R(Oo()),c(null),u(null),ie([])),se()),t},[se]),Ae=(0,W.useCallback)(()=>{if(D.current)return{ok:!1,reason:`sandbox_active`};let e=r8();return e.ok&&(z(null),R(Oo()),c(null),u(null),ie([]),se()),e},[se]),je=(0,W.useCallback)(()=>c(null),[]),Me=(0,W.useRef)(new WeakSet),[Ne,Pe]=(0,W.useState)(0),Fe=(0,W.useRef)(0),Ie=(0,W.useCallback)(e=>Fe.current!==Ne||!e||e.rewardClaimed||Me.current.has(e)?!1:(Me.current.add(e),n(t=>tu(e.elapsedRealSeconds,Fk(U.current),e.capSeconds)(t)),c(t=>t===e?{...e,effectiveSeconds:e.effectiveSeconds+eu(e.elapsedRealSeconds,e.capSeconds),rewardClaimed:!0}:t),!0),[Ne]),Le=(0,W.useCallback)(()=>{let e=Hb();(Vb()||o4(e))&&u(null)},[]),Re=(0,W.useCallback)(e=>{if(D.current||O.current)return{ok:!1,reason:`sandbox_active`};h8(B.current);let t=Kb(e);if(!t.ok)return t;if(t.already)return se(),t;k.current&&he(k.current,!0),k.current=null;let n=a8(),r=_8()??Oo(),i=v8(),a=Rk(i?(Date.now()-i)/1e3:0,r,Fk(U.current));return z(r),R(Ig(a?.state??Lk(r))),c(a?.offlineProgress??null),u(n),ie([]),se(),t},[he,se]),ze=(0,W.useCallback)(()=>{},[he,se]),Be=(0,W.useCallback)(()=>{Vb()&&(b8(),z(null),R(Oo()),c(null),u(null),ie([]))},[]),Ve=(0,W.useCallback)(e=>{let t=S8(e,B.current);return t.ok&&(z(t.state),R(t.state),c(null),u(null)),t},[]),He=(0,W.useCallback)(e=>{Vb()&&n(t=>Fd(e(t)))},[]),Ue=(0,W.useCallback)(e=>{if(!Vb()||D.current||!(e>0))return{ok:!1};let t=B.current,r=Rk(e,t,Fk(U.current));return r?(B.current=r.state,n(r.state),r.offlineProgress&&c(r.offlineProgress),{ok:!0,effectiveSeconds:Ql(e,Ds(t))}):{ok:!1}},[]),We=()=>!Vb()&&!D.current&&!O.current,Ge=()=>We()?C8(B.current):null,Ke=()=>{if(D.current||O.current)return null;let e=C8(B.current),t=te(),r=!Vb()&&!O.current;return{json:e,complete:()=>{r&&!Vb()&&te()===t&&n(l1(`manualBackupMade`))}}},qe=(e,t,n)=>{if(!We()||te()!==t)return{ok:!1,reason:`save_changed`};let r=n(e);return r.ok&&(B.current=r.state,z(r.state),R(r.state),c(null),u(null)),r},Je=(e,t=te())=>qe(e,t,E8),Ye=()=>{if(!We())return null;let e=te();return()=>te()===e?Ge():null},Xe=()=>{if(!We())return null;let e=te();return t=>Je(t,e)},Ze=()=>{if(!We())return null;let e=Hb(),t=te();return(n,r=!1)=>qe(n,t,t=>O8(t,e,null,r?C8(B.current):null))},Qe=(0,W.useCallback)(async e=>{let t=D.current,n=k.current?.slotId;if(!t||n==null||O.current||Vb())return{ok:!1,reason:`sandbox_inactive`};O.current=!0;try{if(!Bb().supporterUnlocked)return{ok:!1,reason:`purchase_required`};let r=T8(e);if(!r.ok)return r;let i=Lk(r.state);await qk(n,t,i,me(),`restore`);let a=Date.now();return A.current=a,E.current=a,Xk({slotId:n,sandboxId:t,lastSeenAt:a}),Fe.current+=1,Pe(Fe.current),B.current=i,Ce.current=o1(),z(i),R(i),c(null),u(null),ie([]),{ok:!0}}catch{return{ok:!1,reason:`storage_error`}}finally{O.current=!1}},[me,z]),$e=(0,W.useCallback)((e,t)=>{if(D.current)return{ok:!1,reason:`sandbox_active`};let n=qb(e,t);return n.ok&&se(),n},[se]),et=(0,W.useCallback)(e=>{if(D.current)return{ok:!1,reason:`sandbox_active`};let t=Jb(e);return t.ok&&se(),t},[se]),tt=(0,W.useCallback)(()=>{let e=Xb();return e.ok&&v(!0),e},[]),nt=(0,W.useCallback)(async(e,t=null)=>{if(O.current||Vb())return{ok:!1,reason:`unavailable`};let n=e===`exit`||e===`exit_without_saving`,r=D.current;if(n!==!!r)return{ok:!1,reason:`unavailable`};O.current=!0;try{let i,a=null;if(n){let t=!1;if(e===`exit`)try{await qk(k.current.slotId,r,B.current,me()),t=!0}catch(e){if(e.code!==`sandbox_replaced`)throw e}i=k.current;let n=Yl(B.current);k.current=t?{slotId:i.slotId,sandboxId:r,state:n,offlineProgress:s,baselineEarned:n.achievements?.earned,baselineChallengeIds:d1(n),lastWriteAt:Date.now(),...me()}:null,Zk(r)}else{if(e===`resume`){let e=k.current,n=e?.sandboxId&&e.slotId===d.activeSlotId?e:await Uk(d.activeSlotId);if(!n?.state||t&&(t.slotId!==d.activeSlotId||t.sandboxId!==n.sandboxId))return{ok:!1,reason:`missing_sandbox`};a=n.sandboxId,i=n===e?e:Bk(n)}else if(e===`fork`||e===`replace`)a=crypto.randomUUID(),i={state:B.current,...me()},await qk(d.activeSlotId,a,i.state,i,e);else return{ok:!1,reason:`unavailable`};let n=Yl(B.current);k.current={slotId:d.activeSlotId,state:n,offlineProgress:s,baselineEarned:n.achievements?.earned,baselineChallengeIds:d1(n),...me()},h8(n,d.activeSlotId);let r=Date.now();E.current=r,Xk({slotId:d.activeSlotId,sandboxId:a,lastSeenAt:r})}return Fe.current+=1,Pe(Fe.current),D.current=a,B.current=i.state,H.current=i.buyMaxMode,U.current=i.buyUnitMode,V(i.buyMaxMode),fe(i.buyUnitMode),Ce.current=o1(),b(a),z(i.state,i),R(i.state),c(i.offlineProgress??null),u(i.incompatibleSaveReason??null),ie([]),{ok:!0}}catch(e){return{ok:!1,reason:e.code===`sandbox_exists`?e.code:`storage_error`}}finally{O.current=!1}},[me,s,z,d.activeSlotId]);(0,W.useEffect)(()=>{if(j||S||h)return;let e=d.activeSlotId;if(k.current?.slotId===e)return;let t=!0;return(async()=>{let n=await Uk(e);if(!n?.state||!t||!t||D.current||O.current||k.current)return;let r={...Bk(n),slotId:e,sandboxId:n.sandboxId,lastWriteAt:0};k.current=r,he(r,!0)})().catch(()=>{}),()=>{t=!1}},[h,he,S,j,d.activeSlotId]);let rt=(0,W.useRef)(!1);return(0,W.useEffect)(()=>{if(x)rt.current||(rt.current=!0,nt(`resume`,x).then(e=>{e.ok||Zk(x.sandboxId),C(!1)}));else{let e=Yk();e&&Date.now()-e.lastSeenAt>6e5&&Zk(e.sandboxId)}},[nt,x]),(0,W.useEffect)(()=>{w&&(T(!1),nt(`exit`).then(e=>{if(!e.ok)return nt(`exit_without_saving`)}))},[nt,w]),{actions:Te,applyCloudSave:Je,applyDevStateJson:Ve,buyMaxMode:le,buyUnitMode:de,changeSandbox:nt,claimOfflineAdReward:Ie,clearSlot:ke,devModeActive:h,dismissIncompatibleSaveNotice:Le,dismissOfflineProgress:je,eraseAllSaveProgress:Ae,exportSaveJson:Ge,incompatibleSaveReason:l,offlineProgress:s,achievementBaseline:ae,opsSamples:re,prepareCloudRestore:Xe,prepareCloudUpload:Ye,prepareICloudRestore:Ze,prepareManualBackup:Ke,purchaseSupporterDummy:tt,redeemUnlockCode:et,renameSaveSlot:$e,resetByteFoundry:De,restartPurge:Oe,resetDevState:Be,resetGame:Ee,restoringSandbox:S,restoreSandboxBackup:Qe,sandboxActive:j,saveSlots:p,savesMeta:d,supporterUnlocked:ne,setBuyMaxMode:ue,setBuyUnitMode:pe,setDevState:He,skipDevTime:Ue,state:t,tierBalanceFeedback:t[l0]?.cue,switchSaveSlot:Re,toggleDevMode:ze}},rA=()=>window.matchMedia?.(pS)?.matches===!0,iA=e=>{let t=window.matchMedia?.(pS);return t?.addEventListener?.(`change`,e),()=>t?.removeEventListener?.(`change`,e)},aA=e=>{let[t,n]=(0,W.useState)(!1);return(0,W.useLayoutEffect)(()=>{if(!e)return;let t=document.createElement(`div`);Object.assign(t.style,{position:`fixed`,visibility:`hidden`,pointerEvents:`none`,height:`0`,width:`max(0px, calc(env(viewport-segment-left 1 0, 0px) - env(viewport-segment-right 0 0, 0px)))`}),t.setAttribute(`aria-hidden`,`true`),document.body.append(t);let r=()=>n(t.getBoundingClientRect().width>0),i=typeof ResizeObserver==`function`?new ResizeObserver(r):null;return i?.observe(t),window.addEventListener(`resize`,r),r(),()=>{i?.disconnect(),window.removeEventListener(`resize`,r),t.remove()}},[e]),e&&t},oA=`tens_chunk_reload`,sA=(e,t=()=>window.location.reload(),n=Date.now)=>e().then(e=>{try{sessionStorage.removeItem(oA)}catch{}return e},e=>{try{let e=n(),r=Number(sessionStorage.getItem(oA)),i=e-r;if(!(r>0&&i>=0&&i<6e4))return sessionStorage.setItem(oA,String(e)),t(),new Promise(()=>{})}catch{}throw e}),cA=e=>(0,W.lazy)(()=>sA(e)),lA=cA(()=>Xy(()=>import(`./AchievementsPage-CPnGaQOk.js`),[])),uA=cA(()=>Xy(()=>import(`./ChallengesPage-DaQid6Zt.js`),__vite__mapDeps([0,1]))),dA=cA(()=>Xy(()=>import(`./PerksPage-DwpWdyw6.js`),__vite__mapDeps([2,3,1]))),fA=cA(()=>Xy(()=>import(`./HyperscalePage-Cd4ob-ze.js`),__vite__mapDeps([4,2,3,1]))),pA=cA(()=>Xy(()=>import(`./ArenaPage-D9AaGlY6.js`),__vite__mapDeps([5,0,1,3]))),mA=cA(()=>Xy(()=>import(`./MinutePage-D4EB_rMq.js`),__vite__mapDeps([6,0,1]))),hA=cA(()=>Xy(()=>import(`./InfoPage-76i3Aja3.js`),[])),gA=cA(()=>Xy(()=>import(`./MilestonesPage-CzMaNX67.js`),[])),_A=cA(()=>Xy(()=>import(`./SettingsPage-BO_ngzQj.js`),__vite__mapDeps([7,3]))),vA=cA(()=>Xy(()=>import(`./StatsPage-hFAj3Bim.js`),[])),yA=e=>e,bA=[],xA=()=>Y5(I8());C7();var SA=([e,t])=>{let n=new Date().getHours();return e<=t?n>=e&&n<t:n>=e||n<t},CA=()=>cr.enabled?`achievements`:`milestones`,wA=new Set([`info`,`boosters`,`compute`,`milestones`,`achievements`,`darkweb`,`stats`,`settings`,`dev`]),TA=1100,EA=K.main`
  box-sizing: border-box;
  display: grid;
  align-content: center;
  justify-items: center;
  min-block-size: 100dvh;
  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
    max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
`,DA=K.div`
  width: min(calc(100% - 2rem), 34rem);
  margin: 0 auto;
  padding-block: calc(1.25rem + env(safe-area-inset-top));
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,OA=K.div`
  width: min(100%, 24rem);
  position: relative;
`,kA=K.div`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.xl.size};
  font-weight: 700;
  position: absolute;
  inset-inline: 0;
  inset-block-end: calc(100% + 1rem);
  text-align: center;

  small {
    display: block;
    margin-top: 0.25rem;
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    font-weight: 500;
  }

  @media (prefers-reduced-motion: no-preference) {
    &:not(:empty) { animation: first-ping-signal 220ms ease-out both; }
    @keyframes first-ping-signal {
      from { opacity: 0; transform: translateY(0.3rem); }
      to { opacity: 1; transform: translateY(0); }
    }
  }
`,AA=K.aside`
  align-items: center;
  background: ${e=>e.theme.color.surfaceRaised};
  border-bottom: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  padding: calc(0.3rem + env(safe-area-inset-top)) 0.75rem 0.3rem;
  position: sticky;
  top: 0;
  z-index: 30;
`;function jA(){let e=nA(),t=Q8(e),[n,r]=(0,W.useState)(!1),i=X1(e.tierBalanceFeedback),{intro:a,guides:o,achievements:s}=e.state,c=XS(!!(a.byteCreated||a.mainGameUnlocked)),l=!e.devModeActive&&!e.sandboxActive&&!e.incompatibleSaveReason&&!a.byteCreated&&!a.mainGameUnlocked&&!(a.bits>0)&&!(s?.counters?.pings>0)&&!Object.values(s?.earned??{}).some(Boolean)&&Dy(o)&&!(e.state.purge?.count>0)&&!(e.state.era?.count>0),u=l&&!Ly(e.state,`openingPrelude`),d=(0,W.useRef)(!1),f=(0,W.useRef)(null),p=(0,W.useRef)(!1),m=(0,W.useCallback)(e=>{e&&p.current&&(p.current=!1,document.activeElement===document.body&&e.focus())},[]);(0,W.useLayoutEffect)(()=>{!u&&l&&d.current&&(d.current=!1,f.current?.focus())},[l,u]);let h=()=>{d.current=!0,e.actions.markGuideSeen(ky)},[g,_]=(0,W.useState)(!1),v=(0,W.useRef)(!1),y=l||g,b=()=>{l&&!v.current&&(v.current=!0,p.current=document.activeElement===f.current,_(!0),e.actions.tapIntroBit())};(0,W.useEffect)(()=>{if(!g)return;let e=setTimeout(()=>_(!1),TA);return()=>clearTimeout(e)},[g]),(0,W.useEffect)(()=>{l&&!g&&(v.current=!1)},[l,g]);let[x,S]=(0,W.useState)(ux),C=(e,t)=>{S(n=>({...n,[e]:t})),dx(e,t)},[w,T]=(0,W.useState)(ox),[E,D]=(0,W.useState)(I8),[O,k]=(0,W.useState)(xA),[A,j]=(0,W.useState)(z8),[M,N]=(0,W.useState)(null),P=$8(),F=rx({saved:A,preview:M,entitlements:P}),[I,L]=(0,W.useState)(`game`),[ee]=(0,W.useState)(()=>mS()),[R,te]=(0,W.useState)(yS),ne=(0,W.useSyncExternalStore)(iA,rA,()=>!1),re=aA(ne&&!ee),ie=ee||C1.getPlatform()===`ios`,[ae,oe]=(0,W.useState)(null),z=q5(),B=z.layoutClass!==`compact`,se=z.width>=r2.expanded,ce=ee?R:`left`,le=xS(se,ee),V=e=>{bS(e),te(e)},[H,ue]=(0,W.useState)(!1),[de,fe]=(0,W.useState)(!1),U=(0,W.useRef)(!1);(0,W.useEffect)(()=>{U.current&&!e.sandboxActive&&(L(`game`),fe(!1)),U.current=e.sandboxActive},[e.sandboxActive]);let pe=(0,W.useRef)(null),[me,he]=(0,W.useState)(null),[ge,_e]=(0,W.useState)(0),ve=_9(),ye=e.state.intro.mainGameUnlocked,be=!!(ye&&ve),xe=!wA.has(I)&&(!ye||I===`foundry`),Se=F5(I),Ce=cr.enabled&&jc(e.state,{kind:`secretsEarned`,min:1}),we=gh(e.state),Te=Ms(e.state),Ee=ye,De=ye&&lu(e.state),Oe=ye&&!Q(e.state)&&jc(e.state,{kind:`rebootReached`}),ke=ye&&cu(e.state),Ae=ye&&Oc(e.state),je=Ae,Me=y2===`ios`&&!e.devModeActive,Ne=Ae&&!e.sandboxActive&&(!e.devModeActive&&j2||Me),Pe=new Set([(!we||ie)&&`boosters`,!Te&&`compute`,!Oe&&`hyperscale`,!Ee&&`game`,!De&&`perks`,!ke&&`challenges`,!je&&`arena`,!Ne&&`minute`,`dev`,!cr.enabled&&`achievements`,!Ce&&`darkweb`]),Fe=new Set(Object.keys(uS).filter(e=>!Pe.has(e))),Ie=xe?`foundry`:Fe.has(I)?I:ye?`game`:`foundry`,Le=gS(Ie,ee),Re=B?null:k9(Fe,ie?D9:void 0),ze=Re?O9(Ie,Re)?.id:void 0,Be=Re?.find(e=>e.id===ze),Ve=(0,W.useRef)({});(0,W.useLayoutEffect)(()=>{ze&&(Ve.current[ze]=Ie)},[ze,Ie]);let He=F5(Ie)?`progress`:Ie,{recordEasterEgg:Ue}=e.actions,We=(0,W.useCallback)(e=>{sx(e)&&(T(e),e===5&&Ue(`selfDestructMessage`))},[Ue]),Ge=(0,W.useRef)(0),Ke=(0,W.useRef)(0),qe=(0,W.useRef)(new Set),Je=`${e.achievementBaseline.epoch}:${e.sandboxActive}`;(0,W.useEffect)(()=>{Ge.current=0,Ke.current=0,qe.current=new Set},[Je]);let Ye=[`foundry`,we&&!ie&&`boosters`,Te&&`compute`,Oe&&`hyperscale`,Ee&&`game`,De&&`perks`,ke&&`challenges`,je&&`arena`,`progress`,`stats`,`info`,`settings`].filter(Boolean),Xe=e=>{qe.current.add(F5(e)?`progress`:e),!qe.current.done&&Ye.every(e=>qe.current.has(e))&&(qe.current.done=!0,Ue(`webCrawler`))};(0,W.useEffect)(()=>{Xe(He)},[He,Je,Ye.length]),(0,W.useEffect)(()=>{if(y||typeof navigator<`u`&&navigator.webdriver)return;let e=()=>{SA(Lr)&&document.visibilityState!==`hidden`&&Ue(`nightOwl`)};e();let t=setInterval(e,6e4);return()=>clearInterval(t)},[Ue,y]);let Ze=B&&!ee&&ne&&z.width>=784?fS(Ie,{available:Fe,gated:!ye,challengeActive:!!Q(e.state)}):null,Qe=re&&(!Ze||u||y),$e=!e.restoringSandbox&&(Ie===`darkweb`||Ze===`darkweb`),et=(0,W.useRef)(new Set);(0,W.useLayoutEffect)(()=>{et.current.clear()},[$e,Je]);let tt=t=>{$e&&Rc(e.state,t)&&(Rc(e.state,`pandorasBox`)||Ue(`firstDarkWebLeakOpened`),Rc(e.state,`tearOne`)||et.current.size>=3||et.current.has(t)||(et.current.add(t),et.current.size===3&&Ue(`darkWebLeaksRead`,3)))},[nt,rt]=(0,W.useState)(null),it=t=>{e.actions.openManualLink(),ct(`info`),rt({section:`achievements section`,anchor:`manual-${t}`,nonce:Date.now()})},[at,ot]=(0,W.useState)(null),st=(0,W.useRef)(0),ct=(e,{boostTierIndex:t}={})=>{rt(null);let n=ie&&e===`boosters`&&we,r=e===`storage`||n?`foundry`:e;Fe.has(r)&&(ot(n||r===`boosters`&&t!=null?{tierIndex:t??1,nonce:++st.current}:null),Xe(r),r===`foundry`&&_e(e=>e+1),L(r))},lt=e=>{if(Re){if(ie&&e===`perks`&&Ie===`perks`&&pe.current){pe.current.cycleTab();return}let t=Re.find(t=>t.id===e);t&&ct(A9(t,Ie,Ve.current[t.id]))}else if(e===`progress`){let e=P5(Ce).map(e=>e.id).filter(e=>Fe.has(e));ct(Se&&e.includes(I)?e[(e.indexOf(I)+1)%e.length]:CA())}else e===He&&pe.current?pe.current.cycleTab():ct(e)},ut=async(t=!1)=>{if(t&&!window.confirm(`Exit Sandbox and lose any unsaved progress?`))return;ue(!0);let n=await e.changeSandbox(t?`exit_without_saving`:`exit`);ue(!1),fe(!n.ok)},dt=()=>{Dl(e.state)||window.confirm(Qb(e.sandboxActive))&&(e.resetGame()?.ok===!1?window.alert(`Could not disconnect local sync before resetting. Your progress has not been reset.`):L(`game`))},{requestReset:ft,dialog:pt}=K7([Ie,e.savesMeta?.activeSlotId,e.sandboxActive,e.state.era?.count,e.state.purge.count,e.state.scaleUpCount,e.state.overclockLastClaimCompletedLevels,Q(e.state)?.id,Dl(e.state)].join(`:`)),mt=()=>{Dl(e.state)||ft({key:`restart`,title:`Restart current Purge?`,confirmLabel:`Restart Purge`,gain:[`Fresh Factory run`,`No PP`],lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock`,`Active Power Boosts`],note:`A running Challenge restarts.`,keep:[`Foundry`,`Existing PP`,`Purge count`,`Permanent upgrades`,`Reboot progress`],run:e.restartPurge})},ht=()=>{Dl(e.state)||ft({key:`reformat`,prestige:!0,icon:`💿`,title:`Reformat Byte Foundry?`,confirmLabel:`Reformat`,gain:`Fresh Foundry`,lose:[`Live Foundry balances`,`Disks`,`Pool compactions`,`Lake contents`,`Automated Power units`],keep:[`Factory`,`PP`,`Permanent upgrades`,`Power tiers without Auto-charge`,`Data Stream and disk rebuild milestones`],run:()=>{e.resetByteFoundry(),I===`boosters`&&L(`foundry`)}})},{recordButtonClick:gt}=e.actions;(0,W.useEffect)(()=>{let e=!1,t=t=>{t.repeat&&t.key===`Enter`&&t.target?.closest?.(`button, [role="button"]`)&&(e=!0)},n=t=>{if(e){e=!1;return}let n=t.target?.closest?.(`button, [role="button"]`);n&&gt(n)};return document.addEventListener(`keydown`,t,!0),document.addEventListener(`click`,n,!0),()=>{document.removeEventListener(`keydown`,t,!0),document.removeEventListener(`click`,n,!0)}},[gt]),(0,W.useEffect)(()=>{let e=e=>{let t=e.target?.closest?.(`button`);t?.disabled&&/^buy\b/i.test((t.getAttribute(`aria-label`)??t.textContent??``).trim())&&(Ke.current+=1,Ue(`unaffordableTaps`,Ke.current))},t=()=>Ue(`confirmCancels`);return document.addEventListener(`pointerdown`,e,!0),window.addEventListener(b7,t),()=>{document.removeEventListener(`pointerdown`,e,!0),window.removeEventListener(b7,t)}},[Ue]),(0,W.useEffect)(()=>{if(E!==`system`||typeof window.matchMedia!=`function`)return;let e=window.matchMedia(`(prefers-color-scheme: light)`),t=()=>k(Y5(`system`));return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[E]);let _t=(0,W.useCallback)(e=>{B8(e),j(e),N(null)},[]),vt=e=>{e!==E&&(Ge.current+=1,Ue(`themeSwitches`,Ge.current),Y5(e)===`light`&&SA(Rr)&&Ue(`flashbang`)),V8(e),D(e),k(Y5(e))},[yt,bt]=(0,W.useState)(null),[xt,St]=(0,W.useState)(null),Ct=e.devModeActive||e.sandboxActive,wt=Ta(Je,e.achievementBaseline.challengeIds??bA,d1(e.state),!Ct),Tt=wt.ids.length>0,Et=$2(),Dt={capabilities:{rewardedAds:!Ct&&Et.adsAvailable,store:!Ct&&Et.iapAvailable,cloudSave:!Ct&&!1}},Ot=e.achievementBaseline.epoch,kt=Ie,At=yt?.epoch===Ot&&yt.page===kt?yt:null,jt=Q(e.state),Mt=!y&&!e.devModeActive&&kt!==`dev`&&!(jt&&kt===`game`),Nt=new Set([kt]);ie&&kt===`foundry`&&we&&Nt.add(`boosters`),Ze&&Nt.add(Ze),jt&&Nt.delete(`game`);let Pt=fc(e.state)>0||e.state.era?.count>0,Ft=Mt?By(e.state,Dt).filter(t=>(!Pt||t.id!==`factory`&&t.id!==`purge`)&&!(e.state.era?.count>0&&t.id===`reboot`)):[],It=Ft.find(e=>Nt.has(e.page)||!jt&&e.layout===`factoryChain`&&kt===`foundry`),Lt=At?jy[At.id]:It,Rt=ba(!!Lt,{ignoreAchievementToasts:Lt?.id===`reboot`}),zt=xt?.epoch===Ot&&xt?.page===kt,Bt=e.state[p0],Vt=!Rt&&!Bt&&!e.incompatibleSaveReason?Lt:null,Ht=zt?jy[xt.id]:Vt,Ut=MS({visible:cr.enabled&&!e.restoringSandbox&&!y&&!Ht&&!Bt&&!e.incompatibleSaveReason&&(Ie===`game`||Ze===`game`)&&!(e.state.purge?.count===0&&Dl(e.state)),earned:Rc(e.state,`upsideDownMonitor`),epoch:Je,onEarn:()=>Ue(`factoryUpsideDown`)});(0,W.useLayoutEffect)(()=>{!zt&&Vt&&St({id:Vt.id,epoch:Ot,page:kt,preview:!!At})},[zt,Vt,Ot,kt,At]);let Wt=()=>{(zt?xt.preview:At)||(e.actions.markGuideSeen(Ht.id),Ht.layout===`factoryChain`&&Ie!==`game`&&ct(`game`)),St(null),bt(null)},Gt=(n,a,o=!1)=>{let s=Ft.some(e=>e.presentation===`full`&&e.page===n),c=n===`game`&&!o&&!s&&Ut.control?{label:Ut.flipped?`Restore Factory orientation`:Ut.control===`check`?`Check Factory orientation`:`Flip Factory display`,activate:Ut.toggle}:void 0,l;if(s&&(n===`game`||n===`boosters`))l=(0,J.jsxs)(J.Fragment,{children:[n===`game`&&a&&!o&&(0,J.jsx)(vC,{capRaisable:Os(e.state),claimOfflineAdReward:e.claimOfflineAdReward,dismissOfflineProgress:e.dismissOfflineProgress,offlineProgress:e.offlineProgress}),(0,J.jsxs)(DA,{children:[(0,J.jsx)(T5,{title:n===`game`?`Byte Factory`:`Power`}),(0,J.jsx)(`p`,{children:`Intro first, then you can get started.`})]})]});else switch(n){case`foundry`:l=(0,J.jsx)(HD,{showMission:a&&!o,onIntroPingMount:a&&!o?m:void 0,onOpenFactory:()=>ct(`game`),inlinePower:ie,iPadLayout:ee,showPower:we,powerEntry:ie&&a&&!o?at:void 0,onOpenPower:!ie&&we&&!o?e=>ct(`boosters`,{boostTierIndex:e}):void 0,focusNonce:o?void 0:ge,game:e,showOfflineProgress:a&&!o,tabletSinglePage:B&&Le&&a&&!o});break;case`info`:l=(0,J.jsx)(hA,{focus:o?null:nt,game:e,tabletSinglePage:B&&Le&&a&&!o});break;case`boosters`:l=(0,J.jsx)(aT,{game:e,requestedBoostTierIndex:a&&!o?at?.tierIndex:void 0},a&&!o?at?.nonce:void 0);break;case`compute`:l=(0,J.jsx)(aO,{game:e,tabletSinglePage:B&&Le&&a&&!o});break;case`hyperscale`:l=(0,J.jsx)(fA,{game:e,rebootIntroPending:s,tabletSinglePage:B&&Le&&a&&!o});break;case`perks`:l=(0,J.jsx)(dA,{onTabChange:void 0,game:e,fullScreens:ie,ref:a&&!o?pe:void 0,tabletSinglePage:B&&Le&&a&&!o});break;case`challenges`:l=(0,J.jsx)(uA,{game:e});break;case`arena`:l=(0,J.jsx)(pA,{game:e,tabletSinglePage:B&&Le&&a&&!o});break;case`minute`:l=(0,J.jsx)(mA,{game:e,allowBots:Me,eventHaptics:i.supported&&i.events,onRoundChange:a&&!o?r:void 0});break;case`milestones`:l=(0,J.jsx)(gA,{game:e,onNavigate:o?void 0:ct});break;case`stats`:l=(0,J.jsx)(vA,{game:e});break;case`achievements`:l=(0,J.jsx)(lA,{game:e,onOpenManual:it,tabletSinglePage:B&&Le&&a&&!o},Ot);break;case`darkweb`:l=(0,J.jsx)(lA,{darkWeb:!0,game:e,onOpenManual:it,onOpenLeak:o?void 0:tt},`darkweb:${Ot}`);break;case`dev`:l=null;break;case`settings`:l=(0,J.jsx)(_A,{iCloudSync:t,achievementGestures:x,onAchievementGestureChange:C,achievementNotificationSeconds:w,onAchievementNotificationSecondsChange:We,game:e,gameHaptics:i,navSide:R,onNavSideChange:ee?V:void 0,onReset:dt,onResetByteFoundry:ht,onRestartPurge:mt,onSandboxOpened:()=>L(`game`),onThemePreferenceChange:vt,themePreference:E,onThemeStyleChange:_t,themeStyle:A,themeEntitlements:P,themePreview:M,onThemePreviewChange:N,tabletSinglePage:B&&Le&&a&&!o});break;default:l=(0,J.jsx)(Sk,{game:e,resetPreview:o,hasNotchBalances:be,onOpenHyperscale:!o&&Oe&&Ks(e.state)?()=>ct(`hyperscale`):void 0,factoryTitleAction:c,showMission:a&&!o,showOfflineProgress:a&&!o,tabletSinglePage:B&&Le&&a&&!o})}let u=(0,J.jsxs)(W.Suspense,{fallback:null,children:[l,o&&(0,J.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),d=a?(0,J.jsx)(I5,{group:Be,titleIconAction:c,currentPage:n,onNavigate:ct,wideProgress:B&&F5(n),showDarkWeb:Ce,children:u}):u;return(0,J.jsx)(wn,{theme:n===`darkweb`?z5:yA,children:d})},Kt=a5(e.state);return ie&&(Kt.foundry=t5({...Kt,lakes:r5(e.state)},[`foundry`,`lakes`,`boosters`])),(0,J.jsxs)(X5,{mode:O,themeStyle:F,children:[(0,J.jsx)(H5,{$darkWeb:Ie===`darkweb`,$iPhone:C1.getPlatform()===`ios`&&!ee,$foldSingle:Qe,$maskedHinge:re}),!e.restoringSandbox&&(0,J.jsxs)(J.Fragment,{children:[u?(0,J.jsx)(my,{guide:jy.openingPrelude,onAcknowledge:h},`opening-prelude`):y?(0,J.jsx)(EA,{children:(0,J.jsxs)(OA,{children:[(0,J.jsx)(kA,{role:`status`,children:g?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`span`,{children:`0 → 1 bit`}),(0,J.jsx)(`small`,{children:`Now fill it.`})]}):null}),(0,J.jsx)(ME,{ref:f,"aria-label":`ping to generate a bit`,"aria-disabled":g,type:`button`,onClick:b,children:`👆 Ping`})]})}):(0,J.jsxs)(J.Fragment,{children:[be&&(0,J.jsx)(wn,{theme:Ie===`darkweb`?z5:yA,children:(0,J.jsx)(d9,{state:e.state,shoulders:ve})}),(0,J.jsx)(ES,{rail:B,foldSingle:Qe,navClearance:ae,attention:Kt,railSide:ce,railInset:le,mirrored:ee,primary:Ie,swipeViews:Be?.pages??(B&&F5(Ie)&&cr.enabled?P5(Ce):void 0),onSwipeView:ct,swipeBlocked:!!(n||Ht||Bt||e.incompatibleSaveReason),centerPrimary:Ie===`foundry`&&!ye,secondary:n?null:Ze,renderPage:Gt,factoryFlipped:Ut.flipped,banner:e.sandboxActive&&(0,J.jsxs)(AA,{"aria-label":`Sandbox mode`,children:[(0,J.jsx)(`strong`,{children:`Sandbox`}),(0,J.jsx)(Y,{disabled:H,onClick:()=>ut(),type:`button`,variant:`primary`,children:(0,J.jsx)(ma,{children:`Exit Sandbox`})}),de&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`span`,{role:`status`,children:`Could not keep your latest Sandbox progress.`}),(0,J.jsx)(Y,{disabled:H,onClick:()=>ut(!0),type:`button`,variant:`ghost`,children:(0,J.jsx)(ma,{children:`Exit and discard latest progress…`})})]})]}),navigation:!n&&(0,J.jsx)(wn,{theme:Ie===`darkweb`?z5:yA,children:(0,J.jsx)(o9,{onClearanceChange:oe,attention:Kt,currentPage:ze??He,darkWeb:Ie===`darkweb`,groups:Re,onNavigate:lt,rail:B,railSide:ce,railLabels:se,showBoosters:we&&!ie,showComputeFlops:Te,showHyperscale:Oe,showDev:!1,showPerks:De,showChallenges:ke,showArena:je,showMinute:Ne,showTiers:Ee,themeMode:O})})},e.sandboxActive?`sandbox`:`player`),Ht&&(0,J.jsx)(my,{guide:Oy(e.state,Ht),onAcknowledge:Wt},`${Ot}:${Ht.id}`),(0,J.jsx)(c0,{event:Bt,haptics:i.supported&&i.events}),(0,J.jsx)(Da,{ids:wt.ids,eligible:!Ht&&!Bt&&!jt&&!e.offlineProgress&&!e.incompatibleSaveReason&&ke,onDismiss:wt.dismiss,onOpen:()=>{wt.dismiss(),ct(`challenges`)},bottomClearance:B?`env(safe-area-inset-bottom)`:ae,reserveMeter:Ie===`game`||Ze===`game`}),(0,J.jsx)(JS,{bottomClearance:B?`env(safe-area-inset-bottom)`:ae,rail:B,rightInset:ee?le:void 0,reserveMeter:Ie===`game`||Ze===`game`,eligible:!Tt&&!Ct&&!Lt&&!Ht&&!Bt&&!jt&&c&&(a.byteCreated||ye)&&!e.incompatibleSaveReason&&(Ie===`foundry`||Ie===`game`)}),(0,J.jsx)(QC,{hasPlayed:!!(e.state.intro?.byteCreated||ye),isolated:Ct,eligible:!Tt&&!Lt&&!Ht&&!Bt&&!jt&&!e.incompatibleSaveReason&&!e.offlineProgress}),e.incompatibleSaveReason?(0,J.jsx)(CC,{onDismiss:e.dismissIncompatibleSaveNotice}):null]}),!1,pt,(0,J.jsx)(Ax,{paused:u||!!Ht,gestures:x,baseline:e.achievementBaseline,state:e.state,durationSeconds:w})]})]})}var MA=e=>{e&&e instanceof Function&&Xy(async()=>{let{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}=await import(`./web-vitals-fK_gmnL2.js`);return{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}},[]).then(({onCLS:t,onINP:n,onFCP:r,onLCP:i,onTTFB:a})=>{t(e),n(e),r(e),i(e),a(e)})},NA=document.getElementById(`root`);if(!NA)throw Error(`Root element not found`);var PA=q2();PA.init(),(0,Ne.createRoot)(NA,PA.rootOptions).render((0,J.jsx)(W.StrictMode,{children:(0,J.jsx)(jA,{})})),MA();export{t5 as $,Ln as $i,Go as $n,Ha as $r,C1 as $t,vS as A,mi as Ai,Jg as An,o_ as Ar,F2 as At,u7 as B,sr as Bi,Cs as Bn,ys as Br,C2 as Bt,hk as C,Li as Ci,Kc as Cn,l_ as Cr,u3 as Ct,NS as D,ii as Di,Ic as Dn,jc as Dr,C3 as Dt,XC as E,ti as Ei,Pc as En,ed as Er,y4 as Et,K7 as F,Ui as Fi,zo as Fn,$s as Fr,T2 as Ft,T5 as G,Ci as Gi,Nl as Gn,po as Gr,_2 as Gt,f7 as H,Gn as Hi,wc as Hn,Ol as Hr,c2 as Ht,I7 as I,Oi as Ii,n_ as In,Ks as Ir,S2 as It,A5 as J,vi as Ji,Zs as Jn,oo as Jr,hy as Jt,C5 as K,zr as Ki,qc as Kn,yo as Kr,jy as Kt,A7 as L,Ki as Li,r_ as Ln,Jo as Lr,D2 as Lt,lS as M,Yr as Mi,Kg as Mn,yl as Mr,N2 as Mt,z9 as N,Xr as Ni,Qg as Nn,gh as Nr,j2 as Nt,FS as O,vr as Oi,Gc as On,Rc as Or,x3 as Ot,I9 as P,Ji as Pi,Yg as Pn,Oc as Pr,E2 as Pt,$x as Q,Jr as Qi,ul as Qn,Va as Qr,Z1 as Qt,g7 as R,ei as Ri,i_ as Rn,hl as Rr,w2 as Rt,tk as S,zi as Si,Fc as Sn,c_ as Sr,I3 as St,oO as T,Bi as Ti,Nc as Tn,Bg as Tr,o3 as Tt,L5 as U,yr as Ui,Hc as Un,Zl as Ur,u2 as Ut,m7 as V,gi as Vi,vl as Vn,af as Vr,d2 as Vt,B5 as W,hi as Wi,Vs as Wn,Q as Wr,h2 as Wt,i5 as X,q as Xi,oc as Xn,to as Xr,Q0 as Xt,d5 as Y,yi as Yi,qs as Yn,Z as Yr,Pv as Yt,Qx as Z,Ai as Zi,td as Zn,io as Zr,Q1 as Zt,uk as _,ki as _i,Ws as _n,Es as _r,z3 as _t,dk as a,c as aa,ma as ai,m1 as an,ol as ar,kb as at,sk as b,Qn as bi,Vc as bn,Po as br,x4 as bt,GO as c,ha as ci,ou as cn,Vl as cr,Hb as ct,AO as d,Zi as di,ls as dn,ts as dr,_4 as dt,G as ea,Pa as ei,w1 as en,Js as er,ex as et,jO as f,cr as fi,Ys as fn,Ao as fr,p4 as ft,UO as g,gr as gi,wf as gn,ds as gr,R3 as gt,VO as h,Hr as hi,Oo as hn,ps as hr,r3 as ht,HO as i,u as ia,Y as ii,h1 as in,cl as ir,G8 as it,sS as j,ci as ji,Wg as jn,su as jr,P2 as jt,LS as k,_r as ki,dl as kn,zc as kr,$2 as kt,KO as l,$i as li,nc as ln,zl as lr,D8 as lt,NO as m,Tr as mi,hs as mn,ms as mr,T3 as mt,Ok as n,wn as na,ja as ni,f1 as nn,Ds as nr,nx as nt,mk as o,da as oi,g_ as on,fs as or,$b as ot,LO as p,Br as pi,xs as pn,jl as pr,M3 as pt,b5 as q,_i as qi,Qs as qn,vo as qr,Ly as qt,Sk as r,Cn as ra,Aa as ri,g1 as rn,ff as rr,Z8 as rt,fk as s,fa as si,Hg as sn,is as sr,e8 as st,Uk as t,K as ta,Na as ti,p1 as tn,fc as tr,tx as tt,WO as u,Yi as ui,ec as un,Bl as ur,T8 as ut,OO as v,Gi as vi,yf as vn,ks as vr,S4 as vt,xO as w,Ri as wi,Mc as wn,u_ as wr,i3 as wt,ck as x,ni as xi,Wc as xn,Bo as xr,H3 as xt,EO as y,Wi as yi,nu as yn,Hu as yr,W3 as yt,h7 as z,Qr as zi,Ml as zn,Dl as zr,O2 as zt};