const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sentryAdapter-DAiWsqZM.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/AchievementsPage-DLJ6alOc.js","assets/ChallengesPage-B2skgSan.js","assets/FactoryTab-BD1zBAEp.js","assets/PerksPage-DF9ZEDbD.js","assets/Switch-CGXdsxJe.js","assets/HyperscalePage-BT45_XQX.js","assets/ArenaPage-CGu1ySlt.js","assets/MinutePage-Dc5klDj8.js","assets/InfoPage-B2Q1mQ4x.js","assets/SettingsPage-DRPeVsI9.js","assets/StatsPage-DDfx7h1q.js"])))=>i.map(i=>d[i]);
import{r as e,t}from"./rolldown-runtime-BLXQ4ufn.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function N(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function P(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,P(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),P(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=P(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=P(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return P(N(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function F(e,t,n){if(e==null)return e;var r=[],i=0;return P(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ee(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var te=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function I(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,te)}catch(e){te(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function L(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else I(L.bind(null,e))}var R={map:F,forEach:function(e,t,n){F(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return F(e,function(){t++}),t},toArray:function(e){return F(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=R,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=L,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ee}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=I,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),r=t(((e,t)=>{t.exports=n()})),i=t((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),a=t(((e,t)=>{t.exports=i()})),o=t((e=>{var t=r();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(n(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),s=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=o()})),c=t((e=>{var t=a(),n=r(),i=s();function o(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(o(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(o(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(o(188))}if(n.return!==r.return)n=i,r=a;else{for(var s=!1,c=i.child;c;){if(c===n){s=!0,n=i,r=a;break}if(c===r){s=!0,r=i,n=a;break}c=c.sibling}if(!s){for(c=a.child;c;){if(c===n){s=!0,n=a,r=i;break}if(c===r){s=!0,r=a,n=i;break}c=c.sibling}if(!s)throw Error(o(189))}}if(n.alternate!==r)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),k=Symbol.for(`react.transitional.element`),A=Symbol.for(`react.portal`),j=Symbol.for(`react.fragment`),M=Symbol.for(`react.strict_mode`),N=Symbol.for(`react.profiler`),P=Symbol.for(`react.consumer`),F=Symbol.for(`react.context`),ee=Symbol.for(`react.forward_ref`),te=Symbol.for(`react.suspense`),I=Symbol.for(`react.suspense_list`),L=Symbol.for(`react.memo`),R=Symbol.for(`react.lazy`),ne=Symbol.for(`react.activity`),re=Symbol.for(`react.legacy_hidden`),ie=Symbol.for(`react.memo_cache_sentinel`),ae=Symbol.for(`react.view_transition`),oe=Symbol.for(`react.recoverable`),z=Symbol.iterator;function B(e){return typeof e!=`object`||!e?null:(e=z&&e[z]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case j:return`Fragment`;case N:return`Profiler`;case M:return`StrictMode`;case te:return`Suspense`;case I:return`SuspenseList`;case ne:return`Activity`;case ae:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case A:return`Portal`;case F:return e.displayName||`Context`;case P:return(e._context.displayName||`Context`)+`.Consumer`;case ee:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case L:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case R:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,V=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function pe(e){return{current:e}}function me(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function he(e,t){fe++,de[fe]=e.current,e.current=t}var ge=pe(null),_e=pe(null),ve=pe(null),ye=pe(null);function be(e,t){switch(he(ve,t),he(_e,e),he(ge,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?fp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=fp(t),e=pp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}me(ge),he(ge,e)}function xe(){me(ge),me(_e),me(ve)}function Se(e){var t=e.memoizedState;t!==null&&(lh._currentValue=t.memoizedState,he(ye,e)),t=ge.current;var n=pp(t,e.type);t!==n&&(he(_e,e),he(ge,n))}function Ce(e){_e.current===e&&(me(ge),me(_e)),ye.current===e&&(me(ye),lh._currentValue=ue)}var we,Te;function Ee(e){if(we===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);we=t&&t[1]||``,Te=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+we+e+Te}var De=!1;function U(e,t){if(!e||De)return``;De=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{De=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ee(n):``}function Oe(e,t){switch(e.tag){case 26:case 27:case 5:return Ee(e.type);case 16:return Ee(`Lazy`);case 13:return e.child!==t&&t!==null?Ee(`Suspense Fallback`):Ee(`Suspense`);case 19:return Ee(`SuspenseList`);case 0:case 15:return U(e.type,!1);case 11:return U(e.type.render,!1);case 1:return U(e.type,!0);case 31:return Ee(`Activity`);case 30:return Ee(`ViewTransition`);default:return``}}function ke(e){try{var t=``,n=null;do t+=Oe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ae=Object.prototype.hasOwnProperty,je=t.unstable_scheduleCallback,Me=t.unstable_cancelCallback,Ne=t.unstable_shouldYield,Pe=t.unstable_requestPaint,Fe=t.unstable_now,Ie=t.unstable_getCurrentPriorityLevel,Le=t.unstable_ImmediatePriority,Re=t.unstable_UserBlockingPriority,ze=t.unstable_NormalPriority,Be=t.unstable_LowPriority,Ve=t.unstable_IdlePriority,He=t.log,Ue=t.unstable_setDisableYieldValue,We=null,Ge=null;function Ke(e){if(typeof He==`function`&&Ue(e),Ge&&typeof Ge.setStrictMode==`function`)try{Ge.setStrictMode(We,e)}catch{}}var qe=Math.clz32?Math.clz32:Xe,Je=Math.log,Ye=Math.LN2;function Xe(e){return e>>>=0,e===0?32:31-(Je(e)/Ye|0)|0}var Ze=256,Qe=262144,$e=4194304;function et(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function tt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=et(n))):i=et(o):i=et(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=et(n))):i=et(o)):i=et(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function nt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-qe(n),i=1<<r;t|=e[r],n&=~i}return t}function it(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function at(){var e=$e;return $e<<=1,!($e&62914560)&&($e=4194304),e}function ot(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function st(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ct(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-qe(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&lt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function lt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-qe(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function ut(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-qe(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function dt(e,t){var n=t&-t;return n=n&42?1:ft(n),(n&(e.suspendedLanes|t))===0?n:0}function ft(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function pt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function mt(){var e=H.p;return e===0?(e=window.event,e===void 0?32:Th(e.type)):e}function ht(e,t){var n=H.p;try{return H.p=e,t()}finally{H.p=n}}var gt=Math.random().toString(36).slice(2),_t=`__reactFiber$`+gt,vt=`__reactProps$`+gt,yt=`__reactContainer$`+gt,bt=`__reactEvents$`+gt,xt=`__reactListeners$`+gt,St=`__reactHandles$`+gt,Ct=`__reactResources$`+gt,wt=`__reactMarker$`+gt,Tt=`__reactLoad$`+gt;function Et(e){delete e[_t],delete e[vt],delete e[xt],delete e[St]}function Dt(e){var t;if(t=e[_t])return t;for(var n=e.parentNode;n;){if(t=n[yt]||n[_t]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=mm(e);e!==null;){if(n=e[_t])return n;e=mm(e)}return t}e=n,n=e.parentNode}return null}function Ot(e){if(e=e[_t]||e[yt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function kt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function At(e){var t=e[Ct];return t||=e[Ct]={hoistableStyles:new Map,hoistableScripts:new Map}}function jt(e){e[wt]=!0}function Mt(e){e[Tt]=void 0}var Nt=new Set,Pt={};function Ft(e,t){It(e,t),It(e+`Capture`,t)}function It(e,t){for(Pt[e]=t,e=0;e<t.length;e++)Nt.add(t[e])}var Lt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Rt={},zt={};function Bt(e){return Ae.call(zt,e)?!0:Ae.call(Rt,e)?!1:Lt.test(e)?zt[e]=!0:(Rt[e]=!0,!1)}var Vt=!1;function Ht(){var e=Vt;return Vt=!1,e}function Ut(e,t,n){if(Bt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Wt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Gt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Kt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function qt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Jt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Yt(e){if(!e._valueTracker){var t=qt(e)?`checked`:`value`;e._valueTracker=Jt(e,t,``+e[t])}}function Xt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=qt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var Zt=/[\n"\\]/g;function Qt(e){return e.replace(Zt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function $t(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Kt(t)):e.value!==``+Kt(t)&&(e.value=``+Kt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):tn(e,Kt(n)):o===`number`&&e.value==t?tn(e,Kt(e.value)):tn(e,Kt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Kt(s):e.removeAttribute(`name`)}function en(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Yt(e);return}n=n==null?``:``+Kt(n),t=t==null?n:``+Kt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Yt(e)}function tn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function nn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Kt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function rn(e,t,n){t!=null&&(t=``+Kt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Kt(n)}function an(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(o(92));if(le(r)){if(1<r.length)throw Error(o(93));r=r[0]}n=r}n??=``,t=n}n=Kt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Yt(e)}function on(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var sn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function cn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||sn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function ln(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(o(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,Vt=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(cn(e,i,r),Vt=!0)}else for(var a in t)t.hasOwnProperty(a)&&cn(e,a,t[a])}function un(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var dn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),fn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function pn(e){return fn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function mn(){}var hn=null;function gn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var _n=null,vn=null;function yn(e){var t=Ot(e);if(t&&(e=t.stateNode)){var n=e[vt]||null;switch(e=t.stateNode,t.type){case`input`:if($t(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Qt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[vt]||null;if(!i)throw Error(o(90));$t(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Xt(r)}break;case`textarea`:rn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&nn(e,!!n.multiple,t,!1)}}}var bn=!1;function xn(e,t,n){if(bn)return e(t,n);bn=!0;try{return e(t)}finally{if(bn=!1,(_n!==null||vn!==null)&&(Rd(),_n&&(t=_n,e=vn,vn=_n=null,yn(t),e)))for(t=0;t<e.length;t++)yn(e[t])}}function Sn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[vt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(o(231,t,typeof n));return n}var Cn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,wn=!1;if(Cn)try{var Tn={};Object.defineProperty(Tn,"passive",{get:function(){wn=!0}}),window.addEventListener(`test`,Tn,Tn),window.removeEventListener(`test`,Tn,Tn)}catch{wn=!1}var W=null,En=null,Dn=null;function G(){if(Dn)return Dn;var e,t=En,n=t.length,r,i=`value`in W?W.value:W.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Dn=i.slice(e,1<r?1-r:void 0)}function On(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function kn(){return!0}function An(){return!1}function jn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?kn:An,this.isPropagationStopped=An,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=kn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=kn)},persist:function(){},isPersistent:kn}),t}var Mn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Nn=jn(Mn),K=D({},Mn,{view:0,detail:0}),Pn=jn(K),Fn,In,Ln,Rn=D({},K,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Ln&&(Ln&&e.type===`mousemove`?(Fn=e.screenX-Ln.screenX,In=e.screenY-Ln.screenY):In=Fn=0,Ln=e),Fn)},movementY:function(e){return`movementY`in e?e.movementY:In}}),zn=jn(Rn),Bn=jn(D({},Rn,{dataTransfer:0})),Vn=jn(D({},K,{relatedTarget:0})),Hn=jn(D({},Mn,{animationName:0,elapsedTime:0,pseudoElement:0})),Un=jn(D({},Mn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Wn=jn(D({},Mn,{data:0})),Gn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Kn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},qn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function Jn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=qn[e])?!!t[e]:!1}function Yn(){return Jn}var Xn=jn(D({},K,{key:function(e){if(e.key){var t=Gn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=On(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Kn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yn,charCode:function(e){return e.type===`keypress`?On(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?On(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Zn=jn(D({},Rn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Qn=jn(D({},Mn,{submitter:0})),$n=jn(D({},K,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yn})),er=jn(D({},Mn,{propertyName:0,elapsedTime:0,pseudoElement:0})),tr=jn(D({},Rn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),nr=jn(D({},Mn,{newState:0,oldState:0,source:0})),rr=[9,13,27,32],ir=Cn&&`CompositionEvent`in window,ar=null;Cn&&`documentMode`in document&&(ar=document.documentMode);var or=Cn&&`TextEvent`in window&&!ar,sr=Cn&&(!ir||ar&&8<ar&&11>=ar),cr=` `,lr=!1;function ur(e,t){switch(e){case`keyup`:return rr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function dr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var fr=!1;function pr(e,t){switch(e){case`compositionend`:return dr(t);case`keypress`:return t.which===32?(lr=!0,cr):null;case`textInput`:return e=t.data,e===cr&&lr?null:e;default:return null}}function mr(e,t){if(fr)return e===`compositionend`||!ir&&ur(e,t)?(e=G(),Dn=En=W=null,fr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return sr&&t.locale!==`ko`?null:t.data;default:return null}}var hr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function gr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!hr[e.type]:t===`textarea`}function _r(e,t,n,r){_n?vn?vn.push(r):vn=[r]:_n=r,t=Yf(t,`onChange`),0<t.length&&(n=new Nn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var vr=null,yr=null;function br(e){Vf(e,0)}function xr(e){if(Xt(kt(e)))return e}function Sr(e,t){if(e===`change`)return t}var Cr=!1;if(Cn){var wr;if(Cn){var Tr=`oninput`in document;if(!Tr){var Er=document.createElement(`div`);Er.setAttribute(`oninput`,`return;`),Tr=typeof Er.oninput==`function`}wr=Tr}else wr=!1;Cr=wr&&(!document.documentMode||9<document.documentMode)}function Dr(){vr&&(vr.detachEvent(`onpropertychange`,Or),yr=vr=null)}function Or(e){if(e.propertyName===`value`&&xr(yr)){var t=[];_r(t,yr,e,gn(e)),xn(br,t)}}function kr(e,t,n){e===`focusin`?(Dr(),vr=t,yr=n,vr.attachEvent(`onpropertychange`,Or)):e===`focusout`&&Dr()}function Ar(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return xr(yr)}function jr(e,t){if(e===`click`)return xr(t)}function Mr(e,t){if(e===`input`||e===`change`)return xr(t)}function Nr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Pr=typeof Object.is==`function`?Object.is:Nr;function Fr(e,t){if(Pr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ae.call(t,i)||!Pr(e[i],t[i]))return!1}return!0}function Ir(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Lr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Rr(e,t){var n=Lr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Lr(n)}}function zr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?zr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Br(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ir(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ir(e.document)}return t}function Vr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Hr=Cn&&`documentMode`in document&&11>=document.documentMode,Ur=null,Wr=null,Gr=null,Kr=!1;function qr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Kr||Ur==null||Ur!==Ir(r)||(r=Ur,`selectionStart`in r&&Vr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Gr&&Fr(Gr,r)||(Gr=r,r=Yf(Wr,`onSelect`),0<r.length&&(t=new Nn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Ur)))}function Jr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Yr={animationend:Jr(`Animation`,`AnimationEnd`),animationiteration:Jr(`Animation`,`AnimationIteration`),animationstart:Jr(`Animation`,`AnimationStart`),transitionrun:Jr(`Transition`,`TransitionRun`),transitionstart:Jr(`Transition`,`TransitionStart`),transitioncancel:Jr(`Transition`,`TransitionCancel`),transitionend:Jr(`Transition`,`TransitionEnd`)},Xr={},Zr={};Cn&&(Zr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Yr.animationend.animation,delete Yr.animationiteration.animation,delete Yr.animationstart.animation),`TransitionEvent`in window||delete Yr.transitionend.transition);function Qr(e){if(Xr[e])return Xr[e];if(!Yr[e])return e;var t=Yr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Zr)return Xr[e]=t[n];return e}var $r=Qr(`animationend`),ei=Qr(`animationiteration`),ti=Qr(`animationstart`),ni=Qr(`transitionrun`),ri=Qr(`transitionstart`),ii=Qr(`transitioncancel`),ai=Qr(`transitionend`),oi=new Map,si=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);si.push(`scrollEnd`);function ci(e,t){oi.set(e,t),Ft(t,[e])}var li=0;function ui(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=yd.identifierPrefix;var n=li++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function di(e){if(e==null||typeof e==`string`)return e;var t=null,n=Dd;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function fi(e,t){return e=di(e),t=di(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var pi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},mi=[],hi=0,gi=0;function _i(){for(var e=hi,t=gi=hi=0;t<e;){var n=mi[t];mi[t++]=null;var r=mi[t];mi[t++]=null;var i=mi[t];mi[t++]=null;var a=mi[t];if(mi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&xi(n,i,a)}}function vi(e,t,n,r){mi[hi++]=e,mi[hi++]=t,mi[hi++]=n,mi[hi++]=r,gi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function yi(e,t,n,r){return vi(e,t,n,r),Si(e)}function bi(e,t){return vi(e,null,null,t),Si(e)}function xi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-qe(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Si(e){if(50<Od)throw Od=0,kd=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ci={};function wi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ti(e,t,n,r){return new wi(e,t,n,r)}function Ei(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Di(e,t){var n=e.alternate;return n===null?(n=Ti(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Oi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ki(e,t,n,r,i,a){var s=0;if(r=e,typeof r==`function`)Ei(r)&&(s=1);else if(typeof r==`string`)s=Ym(e,n,ge.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ne:return e=Ti(31,n,t,i),e.elementType=ne,e.lanes=a,e;case j:return Ai(n.children,i,a,t);case M:s=8,i|=24;break;case N:return e=Ti(12,n,t,i|2),e.elementType=N,e.lanes=a,e;case te:return e=Ti(13,n,t,i),e.elementType=te,e.lanes=a,e;case I:return e=Ti(19,n,t,i),e.elementType=I,e.lanes=a,e;case re:case ae:return e=i|32,e=Ti(30,n,t,e),e.elementType=ae,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case F:s=10;break e;case P:s=9;break e;case ee:s=11;break e;case L:s=14;break e;case R:s=16,r=null;break e}s=29,n=Error(o(130,e===null?`null`:typeof e,``)),r=null}return t=Ti(s,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Ai(e,t,n,r){return e=Ti(7,e,r,t),e.lanes=n,e}function ji(e,t,n){return e=Ti(6,e,null,t),e.lanes=n,e}function Mi(e){var t=Ti(18,null,null,0);return t.stateNode=e,t}function Ni(e,t,n){return t=Ti(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Pi=new WeakMap;function Fi(e,t){if(typeof e==`object`&&e){var n=Pi.get(e);return n===void 0?(t={value:e,source:t,stack:ke(t)},Pi.set(e,t),t):n}return{value:e,source:t,stack:ke(t)}}var Ii=[],Li=0,Ri=null,zi=0,Bi=[],Vi=0,Hi=null,Ui=1,Wi=``;function Gi(e,t){Ii[Li++]=zi,Ii[Li++]=Ri,Ri=e,zi=t}function Ki(e,t,n){Bi[Vi++]=Ui,Bi[Vi++]=Wi,Bi[Vi++]=Hi,Hi=e;var r=Ui;e=Wi;var i=32-qe(r)-1;r&=~(1<<i),n+=1;var a=32-qe(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ui=1<<32-qe(t)+i|n<<i|r,Wi=a+e}else Ui=1<<a|n<<i|r,Wi=e}function qi(e){e.return!==null&&(Gi(e,1),Ki(e,1,0))}function Ji(e){for(;e===Ri;)Ri=Ii[--Li],Ii[Li]=null,zi=Ii[--Li],Ii[Li]=null;for(;e===Hi;)Hi=Bi[--Vi],Bi[Vi]=null,Wi=Bi[--Vi],Bi[Vi]=null,Ui=Bi[--Vi],Bi[Vi]=null}function q(e,t){Bi[Vi++]=Ui,Bi[Vi++]=Wi,Bi[Vi++]=Hi,Ui=t.id,Wi=t.overflow,Hi=e}var Yi=null,Xi=null,Zi=!1,Qi=null,$i=!1,ea=Error(o(519));function ta(e){throw oa(Fi(Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ea}function na(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[_t]=e,t[vt]=r,n){case`dialog`:Hf(`cancel`,t),Hf(`close`,t);break;case`iframe`:case`object`:case`embed`:Hf(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Hf(zf[n],t);break;case`source`:Hf(`error`,t);break;case`img`:case`image`:case`link`:Hf(`error`,t),Hf(`load`,t);break;case`details`:Hf(`toggle`,t);break;case`input`:Hf(`invalid`,t),en(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Hf(`invalid`,t);break;case`textarea`:Hf(`invalid`,t),an(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||tp(t.textContent,n)?(r.popover!=null&&(Hf(`beforetoggle`,t),Hf(`toggle`,t)),r.onScroll!=null&&Hf(`scroll`,t),r.onScrollEnd!=null&&Hf(`scrollend`,t),r.onClick!=null&&(t.onclick=mn),t=!0):t=!1,t||ta(e,!0)}function ra(e){for(Yi=e.return;Yi;)switch(Yi.tag){case 5:case 31:case 13:$i=!1;return;case 27:case 3:$i=!0;return;default:Yi=Yi.return}}function ia(e){if(e!==Yi)return!1;if(!Zi)return ra(e),Zi=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||hp(e.type,e.memoizedProps)),n=!n),n&&Xi&&ta(e),ra(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(317));Xi=pm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(317));Xi=pm(e)}else t===27?(t=Xi,wp(e.type)?(e=fm,fm=null,Xi=e):Xi=t):Xi=Yi?dm(e.stateNode.nextSibling):null;return!0}function aa(){Xi=Yi=null,Zi=!1}function J(){var e=Qi;return e!==null&&(dd===null?dd=e:dd.push.apply(dd,e),Qi=null),e}function oa(e){Qi===null?Qi=[e]:Qi.push(e)}var sa=pe(null),ca=null,la=null;function ua(e,t,n){he(sa,t._currentValue),t._currentValue=n}function da(e){e._currentValue=sa.current,me(sa)}function fa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function pa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var s=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),fa(a.return,n,e),r||(s=null);break e}a=c.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(o(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),fa(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),fa(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function ma(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(o(387));if(s=s.memoizedProps,s!==null){var c=i.type;Pr(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===ye.current){if(s=i.alternate,s===null)throw Error(o(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[lh]:e.push(lh))}i=i.return}return e!==null&&pa(t,e,n,r),t.flags|=262144,e!==null}function ha(e){for(e=e.firstContext;e!==null;){if(!Pr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ga(e){ca=e,la=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _a(e){return ya(ca,e)}function va(e,t){return ca===null&&ga(e),ya(e,t)}function ya(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},la===null){if(e===null)throw Error(o(308));la=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else la=la.next=t;return n}var ba=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},xa=t.unstable_scheduleCallback,Sa=t.unstable_NormalPriority,Ca={$$typeof:F,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wa(){return{controller:new ba,data:new Map,refCount:0}}function Ta(e){e.refCount--,e.refCount===0&&xa(Sa,function(){e.controller.abort()})}function Ea(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Da=null;function Oa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ka=null,Aa=0,ja=0,Ma=null;function Na(e,t){if(ka===null){var n=ka=[];Aa=0,ja=Pf(),Ma={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Aa++,t.then(Pa,Pa),t}function Pa(){if(--Aa===0&&(Da=null,ka!==null)){Ma!==null&&(Ma.status=`fulfilled`);var e=ka;ka=null,ja=0,Ma=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Fa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ia=V.S;V.S=function(e,t){if(md=Fe(),typeof t==`object`&&t&&typeof t.then==`function`&&Na(e,t),Da!==null)for(var n=bf;n!==null;)Ea(n,Da),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ea(r,n),r=r.next;if(ja!==0){r=Da,r===null&&(r=Da=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ia!==null&&Ia(e,t)};var La=pe(null);function Ra(){var e=La.current;return e===null?Yu.pooledCache:e}function za(e,t){t===null?he(La,La.current):he(La,t.pool)}function Ba(){var e=Ra();return e===null?null:{parent:Ca._currentValue,pool:e}}var Va=Error(o(460)),Ha=Error(o(474)),Ua=Error(o(542)),Wa={then:function(){}};function Ga(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ka(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(mn,mn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Xa(e),e===void 0&&!(`reason`in t)?Error(o(600)):e;default:if(typeof t.status==`string`)t.then(mn,mn);else{if(e=Yu,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Xa(e),e}throw Ja=t,Va}}function qa(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ja=e,Va):e}}var Ja=null;function Ya(){if(Ja===null)throw Error(o(459));var e=Ja;return Ja=null,e}function Xa(e){if(e===Va||e===Ua)throw Error(o(483))}var Za=null,Qa=0;function $a(e){var t=Qa;return Qa+=1,Za===null&&(Za=[]),Ka(Za,e,t)}function eo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function to(e,t){throw t.$$typeof===O?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function no(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Di(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=ji(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===j?(e=d(e,t,n.props.children,r,n.key),eo(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===R&&qa(a)===t.type)?(t=i(t,n.props),eo(t,n),t.return=e,t):(t=ki(n.type,n.key,n.props,null,e.mode,r),eo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ni(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Ai(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ji(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case k:return n=ki(t.type,t.key,t.props,null,e.mode,n),eo(n,t),n.return=e,n;case A:return t=Ni(t,e.mode,n),t.return=e,t;case R:return t=qa(t),f(e,t,n)}if(le(t)||B(t))return t=Ai(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,$a(t),n);if(t.$$typeof===F)return f(e,va(e,t),n);to(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case k:return n.key===i?l(e,t,n,r):null;case A:return n.key===i?u(e,t,n,r):null;case R:return n=qa(n),p(e,t,n,r)}if(le(n)||B(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,$a(n),r);if(n.$$typeof===F)return p(e,t,va(e,n),r);to(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case k:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case A:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case R:return r=qa(r),m(e,t,n,r,i)}if(le(r)||B(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,$a(r),i);if(r.$$typeof===F)return m(e,t,n,va(t,r),i);to(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),Zi&&Gi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return Zi&&Gi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),Zi&&Gi(i,h),l}function g(i,s,c,l){if(c==null)throw Error(o(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=a(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),Zi&&Gi(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(s=a(v,s,g),d===null?u=v:d.sibling=v,d=v);return Zi&&Gi(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=a(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),Zi&&Gi(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===j&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case k:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===j){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),eo(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===R&&qa(l)===r.type){n(e,r.sibling),c=i(r,a.props),eo(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===j?(c=Ai(a.props.children,e.mode,c,a.key),eo(c,a),c.return=e,e=c):(c=ki(a.type,a.key,a.props,null,e.mode,c),eo(c,a),c.return=e,e=c)}return s(e);case A:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ni(a,e.mode,c),c.return=e,e=c}return s(e);case R:return a=qa(a),_(e,r,a,c)}if(le(a))return h(e,r,a,c);if(B(a)){if(l=B(a),typeof l!=`function`)throw Error(o(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,$a(a),c);if(a.$$typeof===F)return _(e,r,va(e,a),c);to(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=ji(a,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Qa=0;var i=_(e,t,n,r);return Za=null,i}catch(t){if(t===Va||t===Ua)throw t;var a=Ti(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ro=no(!0),io=no(!1),ao=!1;function Y(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function oo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function so(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function co(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Ju&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Si(e),xi(e,null,n),t}return vi(e,r,t,n),Si(e)}function lo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ut(e,n)}}function uo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var fo=!1;function po(){if(fo){var e=Ma;if(e!==null)throw e}}function mo(e,t,n,r){fo=!1;var i=e.updateQueue;ao=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Zu&f)===f:(r&f)===f){f!==0&&f===ja&&(fo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=D({},d,f);break e;case 2:ao=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),ad|=o,e.lanes=o,e.memoizedState=d}}function X(e,t){if(typeof e!=`function`)throw Error(o(191,e));e.call(t)}function ho(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)X(n[e],t)}var go=pe(null),_o=pe(0);function vo(e,t){e=rd,he(_o,e),he(go,t),rd=e|t.baseLanes}function yo(){he(_o,rd),he(go,go.current)}function bo(){rd=_o.current,me(go),me(_o)}var xo=pe(null),Z=null;function So(e){var t=e.alternate;he(Do,Do.current&1),he(xo,e),Z===null&&(t===null||go.current!==null||t.memoizedState!==null)&&(Z=e)}function Co(e){he(Do,Do.current),he(xo,e),Z===null&&(Z=e)}function wo(e){e.tag===22?(he(Do,Do.current),he(xo,e),Z===null&&(Z=e)):To()}function To(){he(Do,Do.current),he(xo,xo.current)}function Eo(e){me(xo),Z===e&&(Z=null),me(Do)}var Do=pe(0);function Oo(e,t){he(xo,xo.current),he(Do,t)}function ko(e){me(Do),me(xo),Z===e&&(Z=null)}function Ao(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||cm(n)||lm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var jo=0,Mo=null,No=null,Po=null,Fo=!1,Io=!1,Lo=!1,Ro=0,zo=0,Bo=null,Vo=0;function Ho(){throw Error(o(321))}function Uo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Pr(e[n],t[n]))return!1;return!0}function Wo(e,t,n,r,i,a){return jo=a,Mo=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,V.H=e===null||e.memoizedState===null?sc:cc,Lo=!1,a=n(r,i),Lo=!1,Io&&(a=Ko(t,n,r,i)),Go(e),a}function Go(e){V.H=oc;var t=No!==null&&No.next!==null;if(jo=0,Po=No=Mo=null,Fo=!1,zo=0,Bo=null,t)throw Error(o(300));e===null||Tc||(e=e.dependencies,e!==null&&ha(e)&&(Tc=!0))}function Ko(e,t,n,r){Mo=e;var i=0;do{if(Io&&(Bo=null),zo=0,Io=!1,25<=i)throw Error(o(301));if(i+=1,Po=No=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}V.H=lc,a=t(n,r)}while(Io);return a}function qo(){var e=V.H,t=e.useState()[0];return t=typeof t.then==`function`?es(t):t,e=e.useState()[0],(No===null?null:No.memoizedState)!==e&&(Mo.flags|=1024),t}function Jo(){var e=Ro!==0;return Ro=0,e}function Yo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Xo(e){if(Fo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Fo=!1}jo=0,Po=No=Mo=null,Io=!1,zo=Ro=0,Bo=null}function Zo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Po===null?Mo.memoizedState=Po=e:Po=Po.next=e,Po}function Qo(){if(No===null){var e=Mo.alternate;e=e===null?null:e.memoizedState}else e=No.next;var t=Po===null?Mo.memoizedState:Po.next;if(t!==null)Po=t,No=e;else{if(e===null)throw Mo.alternate===null?Error(o(467)):Error(o(310));No=e,e={memoizedState:No.memoizedState,baseState:No.baseState,baseQueue:No.baseQueue,queue:No.queue,next:null},Po===null?Mo.memoizedState=Po=e:Po=Po.next=e}return Po}function $o(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function es(e){var t=zo;return zo+=1,Bo===null&&(Bo=[]),e=Ka(Bo,e,t),t=Mo,(Po===null?t.memoizedState:Po.next)===null&&(t=t.alternate,V.H=t===null||t.memoizedState===null?sc:cc),e}function ts(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return es(e);if(e.$$typeof===oe)return;if(e.$$typeof===F)return _a(e)}throw Error(o(438,String(e)))}function ns(e){var t=null,n=Mo.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=Mo.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=$o(),Mo.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ie;return t.index++,n}function rs(e,t){return typeof t==`function`?t(e):t}function is(e){return as(Qo(),No,e)}function as(e,t,n){var r=e.queue;if(r===null)throw Error(o(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var s=i.next;i.next=a.next,a.next=s}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(jo&f)===f:(Zu&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ja&&(d=!0);else if((jo&p)===p){u=u.next,p===ja&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=a):l=l.next=f,Mo.lanes|=p,ad|=p;f=u.action,Lo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=a):l=l.next=p,Mo.lanes|=f,ad|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=a:l.next=c,!Pr(a,e.memoizedState)&&(Tc=!0,d&&(n=Ma,n!==null)))throw n;e.memoizedState=a,e.baseState=s,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function os(e){var t=Qo(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do a=e(a,s.action),s=s.next;while(s!==i);Pr(a,t.memoizedState)||(Tc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function ss(e,t,n){var r=Mo,i=Qo(),a=Zi;if(a){if(n===void 0)throw Error(o(407));n=n()}else n=t();var s=!Pr((No||i).memoizedState,n);if(s&&(i.memoizedState=n,Tc=!0),i=i.queue,Ms(us.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||Po!==null&&!!(Po.memoizedState.tag&1),Ds(e?9:8,{destroy:void 0},ls.bind(null,r,i,n,t),null),e){if(r.flags|=2048,Yu===null)throw Error(o(349));a||jo&127||cs(r,t,n)}return n}function cs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Mo.updateQueue,t===null?(t=$o(),Mo.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ls(e,t,n,r){t.value=n,t.getSnapshot=r,ds(t)&&fs(e)}function us(e,t,n){return n(function(){ds(t)&&fs(e)})}function ds(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Pr(e,n)}catch{return!0}}function fs(e){var t=bi(e,2);t!==null&&Nd(t,e,2)}function ps(e){var t=Zo();if(typeof e==`function`){var n=e;if(e=n(),Lo){Ke(!0);try{n()}finally{Ke(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rs,lastRenderedState:e},t}function ms(e,t,n,r){return e.baseState=n,as(e,No,typeof r==`function`?r:rs)}function hs(e,t,n,r,i){if(rc(e))throw Error(o(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};V.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,gs(t,a)):(a.next=n.next,t.pending=n.next=a)}}function gs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=V.T,o={};o.types=a===null?null:a.types,V.T=o;try{var s=n(i,r),c=V.S;c!==null&&c(o,s),_s(e,t,s)}catch(n){ys(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),V.T=a}}else try{a=n(i,r),_s(e,t,a)}catch(n){ys(e,t,n)}}function _s(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){vs(e,t,n)},function(n){return ys(e,t,n)}):vs(e,t,n)}function vs(e,t,n){t.status=`fulfilled`,t.value=n,bs(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,gs(e,n)))}function ys(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,bs(t),t=t.next;while(t!==r)}e.action=null}function bs(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xs(e,t){return t}function Ss(e,t){if(Zi){var n=Yu.formState;if(n!==null){e:{var r=Mo;if(Zi){if(Xi){t:{for(var i=Xi,a=$i;i.nodeType!==8;)if(!a||(i=dm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Xi=dm(i.nextSibling),r=i.data===`F!`;break e}}ta(r)}r=!1}r&&(t=n[0])}}return n=Zo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xs,lastRenderedState:t},n.queue=r,n=ec.bind(null,Mo,r),r.dispatch=n,r=ps(!1),a=nc.bind(null,Mo,!1,r.queue),r=Zo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=hs.bind(null,Mo,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Cs(e){return ws(Qo(),No,e)}function ws(e,t,n){if(t=as(e,t,xs)[0],e=is(rs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=es(t)}catch(e){throw e===Va?Ua:e}else r=t;t=Qo();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(Mo.flags|=2048,Ds(9,{destroy:void 0},Ts.bind(null,i,n),null)),[r,a,e]}function Ts(e,t){e.action=t}function Es(e){var t=Qo(),n=No;if(n!==null)return ws(t,n,e);Qo(),t=t.memoizedState,n=Qo();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ds(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=Mo.updateQueue,t===null&&(t=$o(),Mo.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Os(){return Qo().memoizedState}function ks(e,t,n,r){var i=Zo();Mo.flags|=e,i.memoizedState=Ds(1|t,{destroy:void 0},n,r===void 0?null:r)}function As(e,t,n,r){var i=Qo();r=r===void 0?null:r;var a=i.memoizedState.inst;No!==null&&r!==null&&Uo(r,No.memoizedState.deps)?i.memoizedState=Ds(t,a,n,r):(Mo.flags|=e,i.memoizedState=Ds(1|t,a,n,r))}function js(e,t){ks(8390656,8,e,t)}function Ms(e,t){As(2048,8,e,t)}function Ns(e){Mo.flags|=4;var t=Mo.updateQueue;if(t===null)t=$o(),Mo.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ps(e){var t=Qo().memoizedState;return Ns({ref:t,nextImpl:e}),function(){if(Ju&2)throw Error(o(440));return t.impl.apply(void 0,arguments)}}function Fs(e,t){return As(4,2,e,t)}function Is(e,t){return As(4,4,e,t)}function Ls(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Rs(e,t,n){n=n==null?null:n.concat([e]),As(4,4,Ls.bind(null,t,e),n)}function zs(){}function Bs(e,t){var n=Qo();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Uo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Vs(e,t){var n=Qo();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Uo(t,r[1]))return r[0];if(r=e(),Lo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r}function Hs(e,t,n){return n===void 0||jo&0x40000000&&!(Zu&261930)?e.memoizedState=t:(e.memoizedState=n,e=jd(),Mo.lanes|=e,ad|=e,n)}function Us(e,t,n,r){return Pr(n,t)?n:go.current===null?!(jo&106)||jo&0x40000000&&!(Zu&261930)?(Tc=!0,e.memoizedState=n):(e=jd(),Mo.lanes|=e,ad|=e,t):(e=Hs(e,n,r),Pr(e,t)||(Tc=!0),e)}function Ws(e,t,n,r,i){var a=H.p;H.p=a!==0&&8>a?a:8;var o=V.T,s={};s.types=o===null?null:o.types,V.T=s,nc(e,!1,t,n);try{var c=i(),l=V.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?tc(e,t,Fa(c,r),Ad(e)):tc(e,t,r,Ad(e))}catch(n){tc(e,t,{then:function(){},status:`rejected`,reason:n},Ad())}finally{H.p=a,o!==null&&s.types!==null&&(o.types=s.types),V.T=o}}function Gs(){}function Ks(e,t,n,r){if(e.tag!==5)throw Error(o(476));Ws(e,qs(e).queue,t,ue,n===null?Gs:function(){return Js(e),n(r)})}function qs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rs,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Js(e){var t=qs(e);t.next===null&&(t=e.alternate.memoizedState),tc(e,t.next.queue,{},Ad())}function Ys(){return _a(lh)}function Xs(){return Qo().memoizedState}function Zs(){return Qo().memoizedState}function Qs(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ad();e=so(n);var r=co(t,e,n);r!==null&&(Nd(r,t,n),lo(r,t,n)),t={cache:wa()},e.payload=t;return}t=t.return}}function $s(e,t,n){var r=Ad();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},rc(e)?ic(t,n):(n=yi(e,t,n,r),n!==null&&(Nd(n,e,r),ac(n,t,r)))}function ec(e,t,n){tc(e,t,n,Ad())}function tc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(rc(e))ic(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Pr(s,o))return vi(e,t,i,0),Yu===null&&_i(),!1}catch{}if(n=yi(e,t,i,r),n!==null)return Nd(n,e,r),ac(n,t,r),!0}return!1}function nc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},rc(e)){if(t)throw Error(o(479))}else t=yi(e,n,r,2),t!==null&&Nd(t,e,2)}function rc(e){var t=e.alternate;return e===Mo||t!==null&&t===Mo}function ic(e,t){Io=Fo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ac(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ut(e,n)}}var oc={readContext:_a,use:ts,useCallback:Ho,useContext:Ho,useEffect:Ho,useImperativeHandle:Ho,useLayoutEffect:Ho,useInsertionEffect:Ho,useMemo:Ho,useReducer:Ho,useRef:Ho,useState:Ho,useDebugValue:Ho,useDeferredValue:Ho,useTransition:Ho,useSyncExternalStore:Ho,useId:Ho,useHostTransitionStatus:Ho,useFormState:Ho,useActionState:Ho,useOptimistic:Ho,useMemoCache:Ho,useCacheRefresh:Ho,useEffectEvent:Ho},sc={readContext:_a,use:ts,useCallback:function(e,t){return Zo().memoizedState=[e,t===void 0?null:t],e},useContext:_a,useEffect:js,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ks(4194308,4,Ls.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ks(4194308,4,e,t)},useInsertionEffect:function(e,t){ks(4,2,e,t)},useMemo:function(e,t){var n=Zo();t=t===void 0?null:t;var r=e();if(Lo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Zo();if(n!==void 0){var i=n(t);if(Lo){Ke(!0);try{n(t)}finally{Ke(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=$s.bind(null,Mo,e),[r.memoizedState,e]},useRef:function(e){var t=Zo();return e={current:e},t.memoizedState=e},useState:function(e){e=ps(e);var t=e.queue,n=ec.bind(null,Mo,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:zs,useDeferredValue:function(e,t){return Hs(Zo(),e,t)},useTransition:function(){var e=ps(!1);return e=Ws.bind(null,Mo,e.queue,!0,!1),Zo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=Mo,i=Zo();if(Zi){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),Yu===null)throw Error(o(349));Zu&127||cs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,js(us.bind(null,r,a,e),[e]),r.flags|=2048,Ds(9,{destroy:void 0},ls.bind(null,r,a,n,t),null),n},useId:function(){var e=Zo(),t=Yu.identifierPrefix;if(Zi){var n=Wi,r=Ui;n=(r&~(1<<32-qe(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Ro++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Vo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ys,useFormState:Ss,useActionState:Ss,useOptimistic:function(e){var t=Zo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=nc.bind(null,Mo,!0,n),n.dispatch=t,[e,t]},useMemoCache:ns,useCacheRefresh:function(){return Zo().memoizedState=Qs.bind(null,Mo)},useEffectEvent:function(e){var t=Zo(),n={impl:e};return t.memoizedState=n,function(){if(Ju&2)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},cc={readContext:_a,use:ts,useCallback:Bs,useContext:_a,useEffect:Ms,useImperativeHandle:Rs,useInsertionEffect:Fs,useLayoutEffect:Is,useMemo:Vs,useReducer:is,useRef:Os,useState:function(){return is(rs)},useDebugValue:zs,useDeferredValue:function(e,t){return Us(Qo(),No.memoizedState,e,t)},useTransition:function(){var e=is(rs)[0],t=Qo().memoizedState;return[typeof e==`boolean`?e:es(e),t]},useSyncExternalStore:ss,useId:Xs,useHostTransitionStatus:Ys,useFormState:Cs,useActionState:Cs,useOptimistic:function(e,t){return ms(Qo(),No,e,t)},useMemoCache:ns,useCacheRefresh:Zs,useEffectEvent:Ps},lc={readContext:_a,use:ts,useCallback:Bs,useContext:_a,useEffect:Ms,useImperativeHandle:Rs,useInsertionEffect:Fs,useLayoutEffect:Is,useMemo:Vs,useReducer:os,useRef:Os,useState:function(){return os(rs)},useDebugValue:zs,useDeferredValue:function(e,t){var n=Qo();return No===null?Hs(n,e,t):Us(n,No.memoizedState,e,t)},useTransition:function(){var e=os(rs)[0],t=Qo().memoizedState;return[typeof e==`boolean`?e:es(e),t]},useSyncExternalStore:ss,useId:Xs,useHostTransitionStatus:Ys,useFormState:Es,useActionState:Es,useOptimistic:function(e,t){var n=Qo();return No===null?(n.baseState=e,[e,n.queue.dispatch]):ms(n,No,e,t)},useMemoCache:ns,useCacheRefresh:Zs,useEffectEvent:Ps};function uc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var dc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=so(r);i.payload=t,n!=null&&(i.callback=n),t=co(e,i,r),t!==null&&(Nd(t,e,r),lo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ad(),i=so(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=co(e,i,r),t!==null&&(Nd(t,e,r),lo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ad(),r=so(n);r.tag=2,t!=null&&(r.callback=t),t=co(e,r,n),t!==null&&(Nd(t,e,n),lo(t,e,n))}};function fc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Fr(n,r)||!Fr(i,a):!0}function pc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&dc.enqueueReplaceState(t,t.state,null)}function mc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function hc(e){pi(e)}function gc(e){console.error(e)}function _c(e){pi(e)}function vc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function yc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function bc(e,t,n){return n=so(n),n.tag=3,n.payload={element:null},n.callback=function(){vc(e,t)},n}function xc(e){return e=so(e),e.tag=3,e}function Sc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){yc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){yc(t,n,r),typeof i!=`function`&&(_d===null?_d=new Set([this]):_d.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Cc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ma(t,n,i,!0),n=xo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Z===null?Gd():n.alternate===null&&id===0&&(id=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Wa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===Wa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(o(435,n.tag))}return mf(e,r,i),Gd(),!1}if(Zi)return t=xo.current,t===null?(r!==ea&&(t=Error(o(423),{cause:r}),oa(Fi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Fi(r,n),i=bc(e.stateNode,r,i),uo(e,i),id!==4&&(id=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ea&&(e=Error(o(422),{cause:r}),oa(Fi(e,n)))),!1;var a=Error(o(520),{cause:r});if(a=Fi(a,n),ud===null?ud=[a]:ud.push(a),id!==4&&(id=2),t===null)return!0;r=Fi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=bc(n.stateNode,r,e),uo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(_d===null||!_d.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=xc(i),Sc(i,e,n,r),uo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var wc=Error(o(461)),Tc=!1;function Ec(e,t,n,r){t.child=e===null?io(t,null,n,r):ro(t,e.child,n,r)}function Dc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ga(t),r=Wo(e,t,n,o,a,i),s=Jo(),e!==null&&!Tc?(Yo(e,t,i),tl(e,t,i)):(Zi&&s&&qi(t),t.flags|=1,Ec(e,t,r,i),t.child)}function Oc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ei(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,kc(e,t,a,r,i)):(e=ki(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!nl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Fr:n,n(o,r)&&e.ref===t.ref)return tl(e,t,i)}return t.flags|=1,e=Di(a,r),e.ref=t.ref,e.return=t,t.child=e}function kc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Fr(a,r)&&e.ref===t.ref){if(Tc=!1,t.pendingProps=r=a,nl(e,i))e.flags&131072&&(Tc=!0);else return t.lanes=e.lanes,tl(e,t,i)}}return Lc(e,t,n,r,i)}function Ac(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Mc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&za(t,a===null?null:a.cachePool),a===null?yo():vo(t,a),wo(t);else return r=t.lanes=536870912,Mc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&za(t,null),yo(),To()):(za(t,a.cachePool),vo(t,a),To(),t.memoizedState=null);return Ec(e,t,i,n),t.child}function jc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Mc(e,t,n,r,i){var a=Ra();return a=a===null?null:{parent:Ca._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&za(t,null),yo(),wo(t),e!==null&&ma(e,t,r,!0),t.childLanes=i,null}function Nc(e,t){return t=Kc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Pc(e,t,n){return ro(t,e.child,null,n),e=Nc(t,t.pendingProps),e.flags|=2,Eo(t),t.memoizedState=null,e}function Fc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(Zi){if(r.mode===`hidden`)return e=Nc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},jc(null,e);if(Co(t),(e=Xi)?(e=sm(e,$i),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Hi===null?null:{id:Ui,overflow:Wi},retryLane:536870912,hydrationErrors:null},n=Mi(e),n.return=t,t.child=n,Yi=t,Xi=null)):e=null,e===null)throw ta(t);return t.lanes=536870912,null}return Nc(t,r)}var a=e.memoizedState;if(a!==null){var s=a.dehydrated;if(Co(t),i){if(t.flags&256)t.flags&=-257,t=Pc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(o(558))}else if(Tc||ma(e,t,n,!1),i=(n&e.childLanes)!==0,Tc||i){if(go.current===null){if(r=Yu,r!==null&&(s=dt(r,n),s!==0&&s!==a.retryLane))throw a.retryLane=s,bi(e,s),Nd(r,e,s),wc;Gd()}t=Pc(e,t,n)}else e=a.treeContext,Xi=dm(s.nextSibling),Yi=t,Zi=!0,Qi=null,$i=!1,e!==null&&q(t,e),t=Nc(t,r),t.flags|=0x8001000;return t}return e=Di(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ic(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Lc(e,t,n,r,i){return ga(t),n=Wo(e,t,n,r,void 0,i),r=Jo(),e!==null&&!Tc?(Yo(e,t,i),tl(e,t,i)):(Zi&&r&&qi(t),t.flags|=1,Ec(e,t,n,i),t.child)}function Rc(e,t,n,r,i,a){return ga(t),t.updateQueue=null,n=Ko(t,r,n,i),Go(e),r=Jo(),e!==null&&!Tc?(Yo(e,t,a),tl(e,t,a)):(Zi&&r&&qi(t),t.flags|=1,Ec(e,t,n,a),t.child)}function zc(e,t,n,r,i){if(ga(t),t.stateNode===null){var a=Ci,o=n.contextType;typeof o==`object`&&o&&(a=_a(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=dc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Y(t),o=n.contextType,a.context=typeof o==`object`&&o?_a(o):Ci,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(uc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&dc.enqueueReplaceState(a,a.state,null),mo(t,r,a,i),po(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=mc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ci,typeof u==`object`&&u&&(o=_a(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&pc(t,a,r,o),ao=!1;var f=t.memoizedState;a.state=f,mo(t,r,a,i),po(),l=t.memoizedState,s||f!==l||ao?(typeof d==`function`&&(uc(t,n,d,r),l=t.memoizedState),(c=ao||fc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,oo(e,t),o=t.memoizedProps,u=mc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ci,typeof l==`object`&&l&&(c=_a(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&pc(t,a,r,c),ao=!1,f=t.memoizedState,a.state=f,mo(t,r,a,i),po();var p=t.memoizedState;o!==d||f!==p||ao||e!==null&&e.dependencies!==null&&ha(e.dependencies)?(typeof s==`function`&&(uc(t,n,s,r),p=t.memoizedState),(u=ao||fc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ha(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Ic(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ro(t,e.child,null,i),t.child=ro(t,null,n,i)):Ec(e,t,n,i),t.memoizedState=a.state,e=t.child):e=tl(e,t,i),e}function Bc(e,t,n,r){return aa(),t.flags|=256,Ec(e,t,n,r),t.child}var Vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hc(e){return{baseLanes:e,cachePool:Ba()}}function Uc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=cd),e}function Wc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Do.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(Zi){if(i?So(t):To(),(e=Xi)?(e=sm(e,$i),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Hi===null?null:{id:Ui,overflow:Wi},retryLane:536870912,hydrationErrors:null},n=Mi(e),n.return=t,t.child=n,Yi=t,Xi=null)):e=null,e===null)throw ta(t);return t.lanes=lm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(To(),i=t.mode,a=Kc({mode:`hidden`,children:a},i),r=Ai(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Hc(n),r.childLanes=Uc(e,o,n),t.memoizedState=Vc,jc(null,r)):(So(t),Gc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return Jc(e,t,a,o,r,c,s,n)}return i?(To(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Di(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Ai(i,a,n,null),i.flags|=2):i=Di(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,jc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Hc(n):(a=i.cachePool,a===null?a=Ba():(s=Ca._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Uc(e,o,n),t.memoizedState=Vc,jc(e.child,r)):(So(t),n=e.child,e=n.sibling,n=Di(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Gc(e,t){return t=Kc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Kc(e,t){return e=Ti(22,e,null,t),e.lanes=0,e}function qc(e,t,n){return ro(t,e.child,null,n),e=Gc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Jc(e,t,n,r,i,a,s,c){if(n)return t.flags&256?(So(t),t.flags&=-257,qc(e,t,c)):t.memoizedState===null?(To(),a=i.fallback,s=t.mode,i=Kc({mode:`visible`,children:i.children},s),a=Ai(a,s,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,ro(t,e.child,null,c),i=t.child,i.memoizedState=Hc(c),i.childLanes=Uc(e,r,c),t.memoizedState=Vc,jc(null,i)):(To(),t.child=e.child,t.flags|=128,null);if(So(t),lm(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(o(419)),i.stack=``,i.digest=r,oa({value:i,source:null,stack:null})),qc(e,t,c)}if(Tc||ma(e,t,c,!1),r=(c&e.childLanes)!==0,Tc||r){if(go.current!==null)return qc(e,t,c);if(r=Yu,r!==null&&(i=dt(r,c),i!==0&&i!==s.retryLane))throw s.retryLane=i,bi(e,i),Nd(r,e,i),wc;return cm(a)||Gd(),qc(e,t,c)}return cm(a)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Xi=dm(a.nextSibling),Yi=t,Zi=!0,Qi=null,$i=!1,e!==null&&q(t,e),t=Gc(t,i.children),t.flags|=0x8001000,t)}function Yc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),fa(e.return,t,n)}function Xc(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ao(n)===null&&(t=e),e=e.sibling}return t}function Zc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Qc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function $c(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Do.current;if(t.flags&128)return Oo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Oo(t,o),i===`backwards`&&e!==null?(Qc(e),Ec(e,t,r,n),Qc(e)):Ec(e,t,r,n),r=Zi?zi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Yc(e,n,t);else if(e.tag===19)Yc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=Xc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Qc(t)),Zc(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ao(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Zc(t,!0,n,null,a,r);break;case`together`:Zc(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=Xc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Zc(t,!1,i,n,a,r)}return t.child}function el(e,t,n){var r=t.pendingProps;return ua(t,t.type,r.value),Ec(e,t,r.children,n),t.child}function tl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ad|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ma(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Di(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Di(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function nl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ha(e)))}function rl(e,t,n){switch(t.tag){case 3:be(t,t.stateNode.containerInfo),ua(t,Ca,e.memoizedState.cache),aa();break;case 27:case 5:Se(t);break;case 4:be(t,t.stateNode.containerInfo);break;case 10:ua(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Co(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return So(t),t.flags|=128,null;r=ma(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Wc(e,t,n):(So(t),e=tl(e,t,n),e===null?null:e.sibling)}So(t);break;case 19:if(t.flags&128)return $c(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ma(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return $c(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Oo(t,Do.current),r)break;return null;case 22:return t.lanes=0,Ac(e,t,n,t.pendingProps);case 24:ua(t,Ca,e.memoizedState.cache)}return tl(e,t,n)}function il(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Tc=!0;else{if(!nl(e,n)&&!(t.flags&128))return Tc=!1,rl(e,t,n);Tc=!!(e.flags&131072)}}else Tc=!1,Zi&&t.flags&1048576&&Ki(t,zi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=qa(t.elementType),t.type=e,typeof e==`function`)Ei(e)?(r=mc(e,r),t.tag=1,t=zc(null,t,e,r,n)):(t.tag=0,t=Lc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ee){t.tag=11,t=Dc(null,t,e,r,n);break e}if(i===L){t.tag=14,t=Oc(null,t,e,r,n);break e}if(i===F){t.tag=10,t.type=e,t=el(null,t,n);break e}}throw t=ce(e)||e,Error(o(306,t,``))}}return t;case 0:return Lc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=mc(r,t.pendingProps),zc(e,t,r,i,n);case 3:e:{if(be(t,t.stateNode.containerInfo),e===null)throw Error(o(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,oo(e,t),mo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ua(t,Ca,r),r!==a.cache&&pa(t,[Ca],n,!0),po(),r=s.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Bc(e,t,r,n);break e}if(r!==i){i=Fi(Error(o(424)),t),oa(i),t=Bc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,Xi=dm(e.firstChild),Yi=t,Zi=!0,Qi=null,$i=!0,n=io(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(aa(),r===i){t=tl(e,t,n);break e}Ec(e,t,r,n)}t=t.child}return t;case 26:return Ic(e,t),e===null?(n=Fm(t.type,null,t.pendingProps,null))?t.memoizedState=n:Zi||(t.stateNode=mp(t.type,t.pendingProps,ve.current,t)):t.memoizedState=Fm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Se(t),e===null&&Zi&&(r=t.stateNode=_m(t.type,t.pendingProps,ve.current),Yi=t,$i=!0,i=Xi,wp(t.type)?(fm=i,Xi=dm(r.firstChild)):Xi=i),Ec(e,t,t.pendingProps.children,n),Ic(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Zi&&((i=r=Xi)&&(r=am(r,t.type,t.pendingProps,$i),r===null?i=!1:(t.stateNode=r,Yi=t,Xi=dm(r.firstChild),$i=!1,i=!0)),i||ta(t)),Se(t),i=t.type,a=t.pendingProps,s=e===null?null:e.memoizedProps,r=a.children,hp(i,a)?r=null:s!==null&&hp(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=Wo(e,t,qo,null,null,n),lh._currentValue=i),Ic(e,t),Ec(e,t,r,n),t.child;case 6:return e===null&&Zi&&((e=n=Xi)&&(n=om(n,t.pendingProps,$i),n===null?e=!1:(t.stateNode=n,Yi=t,Xi=null,e=!0)),e||ta(t)),null;case 13:return Wc(e,t,n);case 4:return be(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ro(t,null,r,n):Ec(e,t,r,n),t.child;case 11:return Dc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Ic(e,t),Ec(e,t,r,n),t.child;case 8:case 12:return Ec(e,t,t.pendingProps.children,n),t.child;case 10:return el(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ga(t),i=_a(i),r=r(i),t.flags|=1,Ec(e,t,r,n),t.child;case 14:return Oc(e,t,t.type,t.pendingProps,n);case 15:return kc(e,t,t.type,t.pendingProps,n);case 19:return $c(e,t,n);case 31:return Fc(e,t,n);case 22:return Ac(e,t,n,t.pendingProps);case 24:return ga(t),r=_a(Ca),e===null?(i=Ra(),i===null&&(i=Yu,a=wa(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},Y(t),ua(t,Ca,i)):((e.lanes&n)!==0&&(oo(e,t),mo(t,null,null,n),po()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,ua(t,Ca,r),r!==i.cache&&pa(t,[Ca],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ua(t,Ca,r))),Ec(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:Zi&&qi(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Ic(e,t),Ec(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function al(e){e.flags|=4}function ol(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Xm(t,r):Xm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Hd())e.flags|=8192;else throw Ja=Wa,Ha}}else e.flags&=-16777217}function sl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Zm(t)){if(Hd())e.flags|=8192;else throw Ja=Wa,Ha}}function cl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:at(),e.lanes|=t,ld|=t)}function ll(e,t){if(!Zi)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ul(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function dl(e,t,n){var r=t.pendingProps;switch(Ji(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return ul(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),da(Ca),xe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ia(t)?al(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,J())),ul(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(al(t),a===null?(ul(t),ol(t,i,null,r,n)):(ul(t),sl(t,a))):a?a===e.memoizedState?(ul(t),t.flags&=-16777217):(al(t),ul(t),sl(t,a)):(e=e.memoizedProps,e!==r&&al(t),ul(t),ol(t,i,e,r,n)),null;case 27:if(Ce(t),n=ve.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&al(t);else{if(!r){if(t.stateNode===null)throw Error(o(166));return ul(t),t.subtreeFlags&=-33554433,null}e=ge.current,ia(t)?na(t,e):(e=_m(i,r,n),t.stateNode=e,al(t))}return ul(t),t.subtreeFlags&=-33554433,null;case 5:if(Ce(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&al(t);else{if(!r){if(t.stateNode===null)throw Error(o(166));return ul(t),t.subtreeFlags&=-33554433,null}if(a=ge.current,ia(t))na(t,a);else{var s=dp(ve.current);switch(a){case 1:a=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=s.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}a[_t]=t,a[vt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)a.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=a,ip(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&al(t)}}return ul(t),t.subtreeFlags&=-33554433,ol(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&al(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(o(166));if(e=ve.current,ia(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=Yi,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[_t]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||tp(e.nodeValue,n)),e||ta(t,!0)}else e=dp(e).createTextNode(r),e[_t]=t,t.stateNode=e}return ul(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ia(t),n!==null){if(e===null){if(!r)throw Error(o(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(557));e[_t]=t}else aa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ul(t),e=!1}else n=J(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Eo(t),t):(Eo(t),null);if(t.flags&128)throw Error(o(558))}return ul(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ia(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(o(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(o(317));i[_t]=t}else aa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ul(t),i=!1}else i=J(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Eo(t),t):(Eo(t),null)}return Eo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),cl(t,t.updateQueue),ul(t),null);case 4:return xe(),e===null&&Gf(t.stateNode.containerInfo),t.flags|=67108864,ul(t),null;case 10:return da(t.type),ul(t),null;case 19:if(ko(t),r=t.memoizedState,r===null)return ul(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)ll(r,!1);else{if(id!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Ao(e),a!==null){for(t.flags|=128,ll(r,!1),e=a.updateQueue,t.updateQueue=e,cl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Oi(n,e),n=n.sibling;return Oo(t,Do.current&1|2),Zi&&Gi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Fe()>hd&&(t.flags|=128,i=!0,ll(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Ao(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,cl(t,e),ll(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!Zi)return ul(t),null}else 2*Fe()-r.renderingStartTime>hd&&n!==536870912&&(t.flags|=128,i=!0,ll(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Fe(),e.sibling=null,a=Do.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||Zi?Oo(t,a):(n=a,he(xo,t),he(Do,n),Z===null&&(Z=t)),Zi&&Gi(t,r.treeForkCount),e}return ul(t),null;case 22:case 23:return Eo(t),bo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(ul(t),t.subtreeFlags&6&&(t.flags|=8192)):ul(t),n=t.updateQueue,n!==null&&cl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&me(La),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),da(Ca),ul(t),null;case 25:return null;case 30:return t.flags|=33554432,ul(t),null}throw Error(o(156,t.tag))}function fl(e,t){switch(Ji(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return da(Ca),xe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ce(t),null;case 31:if(t.memoizedState!==null){if(Eo(t),t.alternate===null)throw Error(o(340));aa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Eo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));aa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ko(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return xe(),null;case 10:return da(t.type),null;case 22:case 23:return Eo(t),bo(),e!==null&&me(La),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return da(Ca),null;default:return null}}function pl(e,t){switch(Ji(t),t.tag){case 3:da(Ca),xe();break;case 26:case 27:case 5:Ce(t);break;case 4:xe();break;case 31:t.memoizedState!==null&&Eo(t);break;case 13:Eo(t);break;case 19:ko(t);break;case 10:da(t.type);break;case 22:case 23:Eo(t),bo(),e!==null&&me(La);break;case 24:da(Ca)}}function ml(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){pf(t,t.return,e)}}function hl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){pf(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){pf(t,t.return,e)}}function gl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ho(t,n)}catch(t){pf(e,e.return,t)}}}function _l(e,t,n){n.props=mc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){pf(e,t,n)}}function vl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=ui(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Ip(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Lp(e);h(e.child,!1,em,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){pf(e,t,n)}}function yl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){pf(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){pf(e,t,n)}else n.current=null}}function bl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)nm(e.stateNode,t[n])}function xl(e){for(var t=e.return;t!==null&&(wl(t)&&nm(e.stateNode,t.stateNode),!Cl(t));)t=t.return}function Sl(e){for(var t=e.return;t!==null&&(wl(t)&&rm(e.stateNode,t.stateNode),!Cl(t));)t=t.return}function Cl(e){return e.tag===5||e.tag===3||e.tag===27}function wl(e){return e&&e.tag===7&&e.stateNode!==null}function Tl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){pf(e,e.return,t)}}function El(e,t,n){try{var r=e.stateNode;op(r,e.type,n,t),r[vt]=t}catch(t){pf(e,e.return,t)}}function Dl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&wp(e.type)||e.tag===4}function Ol(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Dl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&wp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function kl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=mn)),bl(e,r),Vt=!0;else if(i!==4&&(i===27&&(bl(e,r),r=null,wp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(kl(e,t,n,r),e=e.sibling;e!==null;)kl(e,t,n,r),e=e.sibling}function Al(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),bl(e,r),Vt=!0;else if(i!==4&&(i===27&&(bl(e,r),r=null,wp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Al(e,t,n,r),e=e.sibling;e!==null;)Al(e,t,n,r),e=e.sibling}function jl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);ip(t,r,n),t[_t]=e,t[vt]=n}catch(t){pf(e,e.return,t)}}var Ml=!1,Nl=null;function Pl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Ml=!0)}var Fl=null;function Il(){var e=Fl;return Fl=null,e}var Ll=0;function Rl(e,t,n,r,i){return Ll=0,zl(e.child,t,n,r,i)}function zl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Ap(o);r.push(s),s.view&&(a=!0)}else a||Ap(o).view&&(a=!0);Ml=!0,Dp(o,Ll===0?t:t+`_`+Ll,n),Ll++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||zl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Bl(e,t){for(;e!==null;)e.tag===5?Op(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Bl(e.child,t),e=e.sibling}function Vl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Vl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(o(544));var n=t.name;t=fi(t.default,t.share),t!==`none`&&(Rl(e,n,t,null,!1)||Bl(e.child,!1))}e=e.sibling}}function Hl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=ui(r,n),a=fi(r.default,n.paired?r.share:r.enter);a===`none`?Vl(e):Rl(e,i,a,null,!1)?(Vl(e),n.paired||t||Md(e,r.onEnter)):Bl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Hl(e,t),e=e.sibling;else Vl(e)}function Ul(e){if(Nl!==null&&Nl.size!==0){var t=Nl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=fi(n.default,n.share);if(a!==`none`&&(Rl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Md(e,n.onShare)):Bl(e.child,!1)),t.delete(r),t.size===0)break}}}Ul(e)}e=e.sibling}}}function Wl(e){if(e.tag===30){var t=e.memoizedProps,n=ui(t,e.stateNode),r=Nl===null?void 0:Nl.get(n),i=fi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Rl(e,n,i,null,!1)?r===void 0?Md(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Nl.delete(n),Md(e,t.onShare)):Bl(e.child,!1)),Nl!==null&&Ul(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Wl(e),e=e.sibling;else Nl!==null&&Ul(e)}function Gl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=ui(t,e.stateNode);t=fi(t.default,t.update),e.flags&=-5,t!==`none`&&Rl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Gl(e);e=e.sibling}}function Kl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Bl(e.child,!1))}Kl(e)}e=e.sibling}}function ql(e){if(e.tag===30)e.stateNode.paired=null,Bl(e.child,!1),Kl(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ql(e),e=e.sibling;else Kl(e)}function Jl(e){for(e=e.child;e!==null;)e.tag===30?Bl(e.child,!1):e.subtreeFlags&33554432&&Jl(e),e=e.sibling}function Yl(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Ll<a.length){var l=a[Ll],u=Ap(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Dp(c,Ll===0?n:n+`_`+Ll,i),s&&e.flags&4||(Fl===null&&(Fl=[]),Fl.push(c,Ll===0?r:r+`_`+Ll,t.memoizedProps)),Ll++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Yl(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function Xl(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=ui(n,r),a=fi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(jp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Ll=0,i=Yl(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Md(e,n.onUpdate))}else e.subtreeFlags&33554432&&Xl(e,t);e=e.sibling}}var Zl=!1,Ql=!1,$l=!1,eu=!1,tu=typeof WeakSet==`function`?WeakSet:Set,nu=null,ru=!1,iu=!1,au=!1,ou=!1;function su(e,t,n){if(e=e.containerInfo,lp=vh,e=Br(e),Vr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(up={focusedElem:e,selectionRange:r},vh=!1,n=(n&335544064)===n,nu=t,t=n?9270:1024;nu!==null;){if(e=nu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Wl(r[a]);if(e.alternate===null&&e.flags&2)n&&Pl(e),cu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Wl(r),cu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Pl(e),cu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,nu=r):(n&&Gl(e),cu(n))}}Nl=null}function cu(e){for(;nu!==null;){var t=nu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var s=mc(t.type,i);n=a.getSnapshotBeforeUpdate(s,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){pf(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)im(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:im(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=ui(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=fi(i.default,i.update),i!==`none`&&Rl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(o(163))}if(r=t.sibling,r!==null){r.return=t.return,nu=r;break}nu=t.return}}function lu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ku(e,n),r&4&&ml(5,n);break;case 1:if(ku(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){pf(n,n.return,e)}else{var i=mc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){pf(n,n.return,e)}}}r&64&&gl(n),r&512&&vl(n,n.return);break;case 3:if(ku(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{ho(e,t)}catch(e){pf(n,n.return,e)}}break;case 27:t===null&&r&4&&jl(n);case 26:case 5:ku(e,n),t===null&&r&4&&Tl(n),r&512&&vl(n,n.return);break;case 12:ku(e,n);break;case 31:ku(e,n),r&4&&vu(e,n);break;case 13:ku(e,n),r&4&&yu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),um(e,n))));break;case 22:if(r=n.memoizedState!==null||Zl,!r){var a=t!==null&&t.memoizedState!==null||Ql;t=Zl,i=Ql,Zl=r,(Ql=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ju(e,n,r)):ku(e,n),Zl=t,Ql=i}break;case 30:ku(e,n),r&512&&vl(n,n.return);break;case 7:r&512&&vl(n,n.return);default:ku(e,n)}}function uu(e,t){for(e=e.child;e!==null;)du(e,t),e=e.sibling}function du(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){pf(e,e.return,t)}fu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,Vt=!0}catch(t){pf(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?Ep(s,!0):Ep(e.stateNode,!1)}catch(t){pf(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&uu(e,t);break;default:uu(e,t)}}function fu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:du(n,r);break e;case 22:n.memoizedState===null&&fu(n,r);break e;default:fu(n,r)}}e=e.sibling}}function pu(e){var t=e.alternate;t!==null&&(e.alternate=null,pu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Et(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var mu=null,hu=!1;function gu(e,t,n){for(n=n.child;n!==null;)_u(e,t,n),n=n.sibling}function _u(e,t,n){if(Ge&&typeof Ge.onCommitFiberUnmount==`function`)try{Ge.onCommitFiberUnmount(We,n)}catch{}switch(n.tag){case 26:Ql||yl(n,t),gu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ql&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ql||yl(n,t),Sl(n);var r=mu,i=hu;wp(n.type)&&(mu=n.stateNode,hu=!1),gu(e,t,n),vm(n.stateNode,n.type,n.memoizedProps),mu=r,hu=i;break;case 5:Ql||yl(n,t),Sl(n);case 6:if(n.tag===6&&Sl(n),r=mu,i=hu,mu=null,gu(e,t,n),mu=r,hu=i,mu!==null){if(hu)try{(mu.nodeType===9?mu.body:mu.nodeName===`HTML`?mu.ownerDocument.body:mu).removeChild(n.stateNode),Vt=!0}catch(e){pf(n,t,e)}else try{mu.removeChild(n.stateNode),Vt=!0}catch(e){pf(n,t,e)}}break;case 18:mu!==null&&(hu?(e=mu,Tp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Wh(e)):Tp(mu,n.stateNode));break;case 4:r=mu,i=hu,mu=n.stateNode.containerInfo,hu=!0,gu(e,t,n),mu=r,hu=i;break;case 0:case 11:case 14:case 15:hl(2,n,t),Ql||hl(4,n,t),gu(e,t,n);break;case 1:Ql||(yl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&_l(n,t,r)),gu(e,t,n);break;case 21:gu(e,t,n);break;case 22:Ql=(r=Ql)||n.memoizedState!==null,gu(e,t,n),Ql=r;break;case 30:yl(n,t),gu(e,t,n);break;case 7:Ql||yl(n,t),gu(e,t,n);break;default:gu(e,t,n)}}function vu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Wh(e)}catch(e){pf(t,t.return,e)}}}function yu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Wh(e)}catch(e){pf(t,t.return,e)}}function bu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new tu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new tu),t;default:throw Error(o(435,e.tag))}}function xu(e,t){var n=bu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Su(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(wp(l.type)){mu=l.stateNode,hu=!1;break e}break;case 5:mu=l.stateNode,hu=!1;break e;case 3:case 4:mu=l.stateNode.containerInfo,hu=!0;break e}l=l.return}if(mu===null)throw Error(o(160));_u(s,c,a),mu=null,hu=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)wu(t,e,n),t=t.sibling}var Cu=null;function wu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var s=r[a];s.ref.impl=s.nextImpl}Su(t,e,n),Tu(e),i&4&&(hl(3,e,e.return),ml(3,e),hl(5,e,e.return));break;case 1:Su(t,e,n),Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),i&64&&Zl&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Cu,Su(t,e,n),Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(Zl)e.stateNode=mp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[wt]||r[_t]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),ip(r,t,n),r[_t]=e,jt(r),t=r;break e;case`link`:if(a=qm(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<a.length;s++)if(r=a[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(s,1);break t}}r=i.createElement(t),ip(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=qm(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<a.length;s++)if(r=a[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(s,1);break t}}r=i.createElement(t),ip(r,t,n),i.head.appendChild(r);break;default:throw Error(o(468,t))}r[_t]=e,jt(r),t=r}e.stateNode=t}}else Zl||Jm(a,e.type,e.stateNode)}else e.stateNode=Hm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&El(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||Ql||t.parentNode.removeChild(t)):i.count--,n===null?Zl||Jm(a,e.type,e.stateNode):Hm(a,n,e.memoizedProps))}break;case 27:Su(t,e,n),Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),r!==null&&i&4&&El(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=$l,$l=!1,Su(t,e,n),$l=a,Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),e.flags&32){t=e.stateNode;try{on(t,``),Vt=!0}catch(t){pf(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,El(e,t,r===null?t:r.memoizedProps)),i&1024&&(eu=!0);break;case 6:if(Su(t,e,n),Tu(e),i&4){if(e.stateNode===null)throw Error(o(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Vt=!0}catch(t){pf(e,e.return,t)}}break;case 3:if(Vt=!1,Km=null,a=Cu,Cu=Sm(t.containerInfo),Su(t,e,n),Cu=a,Tu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Wh(t.containerInfo)}catch(t){pf(e,e.return,t)}eu&&(eu=!1,Eu(e)),Vt=!1;break;case 4:i=$l,$l=Zl,r=Ht(),a=Cu,Cu=Sm(e.stateNode.containerInfo),Su(t,e,n),Tu(e),Cu=a,Vt&&iu&&(au=!0),Vt=r,$l=i;break;case 12:Su(t,e,n),Tu(e);break;case 31:Su(t,e,n),Tu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xu(e,t)));break;case 13:Su(t,e,n),Tu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(pd=Fe()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xu(e,t)));break;case 22:a=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=Zl,l=Ql,u=$l;Zl=c||a,$l=u||a,Ql=l||s,Su(t,e,n),Ql=l,$l=u,Zl=c,Tu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||s||Zl||Ql||(t=s||Ql,n=Zl,r=Ql,Zl=a||Zl,Ql=t,Au(e,2),Zl=n,Ql=r),!a&&$l||uu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,xu(e,n))));break;case 19:Su(t,e,n),Tu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xu(e,t)));break;case 30:i&512&&(Ql||r===null||yl(r,r.return)),i=Ht(),a=iu,s=(n&335544064)===n,c=e.memoizedProps,iu=s&&fi(c.default,c.update)!==`none`,Su(t,e,n),Tu(e),s&&r!==null&&Vt&&(e.flags|=4),iu=a,Vt=i;break;case 21:break;case 7:i&512&&(Ql||r===null||yl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Su(t,e,n),Tu(e)}}function Tu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Dl(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(wl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Cl(i))break;i=i.return}var s=r;if(n==null)throw Error(o(160));switch(n.tag){case 27:var c=n.stateNode;Al(e,Ol(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(on(l,``),n.flags&=-33),Al(e,Ol(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;kl(e,Ol(e),u,s);break;default:throw Error(o(161))}}catch(t){pf(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Eu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Eu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,vh=!0,t.reset(),vh=!1),e=e.sibling}}function Du(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Ou(t,e),t=t.sibling;else Xl(t,!1)}function Ou(e,t){var n=e.alternate;if(n===null)Hl(e,!1);else switch(e.tag){case 3:if(ou=ru=!1,Il(),Du(t,e),!ru&&!au){if(e=Fl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Op(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),ou=!0}Fl=null;break;case 5:Du(t,e);break;case 4:r=ru,ru=!1,Du(t,e),ru&&(au=!0),ru=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Du(t,e):Hl(e,!1));break;case 30:r=ru,i=Il(),ru=!1,Du(t,e),ru&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=ui(a,o),o=ui(n.memoizedProps,o);var s=fi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Ll=0,t=Yl(e,n,t,o,s,a,!0),Ll!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Md(e,e.memoizedProps.onUpdate),Fl=i):i!==null&&(i.push.apply(i,Fl),Fl=i),ru=e.flags&32?!0:r;break;default:Du(t,e)}}function ku(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)lu(e,t.alternate,t),t=t.sibling}function Au(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:hl(4,n,n.return),Au(n,r);break;case 1:yl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&_l(n,n.return,i),Au(n,r);break;case 27:r&2&&vm(n.stateNode,n.type,n.memoizedProps);case 5:yl(n,n.return),n.tag!==5&&n.tag!==27||Sl(n),Au(n,r);break;case 6:Sl(n);break;case 26:yl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Ql||i.parentNode.removeChild(i),Au(n,r);break;case 22:n.memoizedState===null&&Au(n,r);break;case 30:yl(n,n.return),Au(n,r);break;case 7:yl(n,n.return);default:Au(n,r)}e=e.sibling}}function ju(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ju(i,a,n),ml(4,a);break;case 1:if(ju(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){pf(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)X(l[i],c)}catch(e){pf(r,r.return,e)}}s&&o&64&&gl(a),vl(a,a.return);break;case 27:n&2&&jl(a);case 5:a.tag!==5&&a.tag!==27||xl(a),ju(i,a,n),s&&r===null&&o&4&&Tl(a),vl(a,a.return);break;case 6:xl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||Zl||Jm(Sm(c.ownerDocument),a.type,c),ju(i,a,n),s&&r===null&&o&4&&Tl(a),vl(a,a.return);break;case 12:ju(i,a,n);break;case 31:ju(i,a,n),s&&o&4&&vu(i,a);break;case 13:ju(i,a,n),s&&o&4&&yu(i,a);break;case 22:a.memoizedState===null&&ju(i,a,n),vl(a,a.return);break;case 30:ju(i,a,n),vl(a,a.return);break;case 7:vl(a,a.return);default:ju(i,a,n)}t=t.sibling}}function Mu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ta(n))}function Nu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ta(e))}function Pu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Fu(e,t,n,r),t=t.sibling;else i&&Jl(t)}function Fu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ql(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Pu(e,t,n,r),a&2048&&ml(9,t);break;case 1:Pu(e,t,n,r);break;case 3:Pu(e,t,n,r),i&&ou&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ta(a)));break;case 12:if(a&2048){Pu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){pf(t,t.return,e)}}else Pu(e,t,n,r);break;case 31:case 13:Pu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ql(t),o._visibility&2?Pu(e,t,n,r):(o._visibility|=2,Iu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ql(s),o._visibility&2?Pu(e,t,n,r):Lu(e,t)),a&2048&&Mu(s,t);break;case 24:Pu(e,t,n,r),a&2048&&Nu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Bl(a.child,!0),Bl(t.child,!0))),Pu(e,t,n,r);break;default:Pu(e,t,n,r)}}function Iu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Iu(a,o,s,c,i),ml(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Iu(a,o,s,c,i)):u._visibility&2?Iu(a,o,s,c,i):Lu(a,o),i&&l&2048&&Mu(o.alternate,o);break;case 24:Iu(a,o,s,c,i),i&&l&2048&&Nu(o.alternate,o);break;default:Iu(a,o,s,c,i)}t=t.sibling}}function Lu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Lu(n,r),i&2048&&Mu(r.alternate,r);break;case 24:Lu(n,r),i&2048&&Nu(r.alternate,r);break;default:Lu(n,r)}t=t.sibling}}var Ru=8192;function zu(e,t,n){if(e.subtreeFlags&Ru)for(e=e.child;e!==null;)Bu(e,t,n),e=e.sibling}function Bu(e,t,n){switch(e.tag){case 26:zu(e,t,n),e.flags&Ru&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&$m(n,e)):eh(n,Cu,e.memoizedState,e.memoizedProps));break;case 5:zu(e,t,n),e.flags&Ru&&(e=e.stateNode,(t&335544128)===t&&$m(n,e));break;case 3:case 4:var r=Cu;Cu=Sm(e.stateNode.containerInfo),zu(e,t,n),Cu=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ru,Ru=16777216,zu(e,t,n),Ru=r):zu(e,t,n));break;case 30:if((e.flags&Ru)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Nl===null&&(Nl=new Map),Nl.set(r,i)}zu(e,t,n);break;default:zu(e,t,n)}}function Vu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Hu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nu=r,Gu(r,e)}Vu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Uu(e),e=e.sibling}function Uu(e){switch(e.tag){case 0:case 11:case 15:Hu(e),e.flags&2048&&hl(9,e,e.return);break;case 3:case 12:Hu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Wu(e)):Hu(e);break;default:Hu(e)}}function Wu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nu=r,Gu(r,e)}Vu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:hl(8,t,t.return),Wu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Wu(t));break;default:Wu(t)}e=e.sibling}}function Gu(e,t){for(;nu!==null;){var n=nu;switch(n.tag){case 0:case 11:case 15:hl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ta(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,nu=r;else for(n=e;nu!==null;){r=nu;var i=r.sibling,a=r.return;if(pu(r),r===n){nu=null;break}if(i!==null){i.return=a,nu=i;break}nu=a}}}var Ku={getCacheForType:function(e){var t=_a(Ca),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return _a(Ca).controller.signal}},qu=typeof WeakMap==`function`?WeakMap:Map,Ju=0,Yu=null,Xu=null,Zu=0,Qu=0,$u=null,ed=!1,td=!1,nd=!1,rd=0,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=null,dd=null,fd=!1,pd=0,md=0,hd=1/0,gd=null,_d=null,vd=0,yd=null,bd=null,xd=0,Sd=0,Cd=null,wd=null,Td=null,Ed=null,Dd=null,Od=0,kd=null;function Ad(){return Ju&2&&Zu!==0?Zu&-Zu:V.T===null?mt():Pf()}function jd(){if(cd===0){if(!(Zu&536870912)||Zi){var e=Qe;Qe<<=1,!(Qe&3932160)&&(Qe=262144),cd=e}else cd=536870912}return e=xo.current,e!==null&&(e.flags|=32),cd}function Md(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Ip(ui(e.memoizedProps,n))),Ed===null&&(Ed=[]),Ed.push(t.bind(null,r))}}function Nd(e,t,n){(e===Yu&&(Qu===2||Qu===9)||e.cancelPendingCommit!==null)&&(Bd(e,0),Ld(e,Zu,cd,!1)),st(e,n),Ju&2&&e===Yu||(e===Yu&&(!(Ju&2)&&(od|=n),id===4&&Ld(e,Zu,cd,!1)),Ef(e))}function Pd(e,t,n){if(Ju&6)throw Error(o(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||nt(e,t),i=r?Jd(e,t):Kd(e,t,!0),a=r;do{if(i===0){td&&!r&&Ld(e,t,0,!1);break}if(n=e.current.alternate,a&&!Id(n))i=Kd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=ud;var l=c.current.memoizedState.isDehydrated;if(l&&(Bd(c,s).flags|=256),s=Kd(c,s,!1),s!==2&&s!==6){if(nd&&!l){c.errorRecoveryDisabledLanes|=a,od|=a,i=4;break e}a=dd,dd=i,a!==null&&(dd===null?dd=a:dd.push.apply(dd,a))}i=s}if(a=!1,i!==2)continue}}if(i===1){Bd(e,0),Ld(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ld(r,t,cd,!ed);break e;case 2:dd=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(i=pd+300-Fe(),10<i)){if(Ld(r,t,cd,!ed),tt(r,0,!0)!==0)break e;xd=t,r.timeoutHandle=vp(Fd.bind(null,r,n,dd,gd,fd,t,cd,od,ld,ed,a,`Throttled`,-0,0),i);break e}Fd(r,n,dd,gd,fd,t,cd,od,ld,ed,a,null,-0,0)}break}}while(1);Ef(e)}function Fd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:mn},Nl=null,Bu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=ih.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?pd-Fe():(a&4194048)===a?md-Fe():0,m=nh(d,m),m!==null)?(xd=a,e.cancelPendingCommit=m(tf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Ld(e,a,o,!l)):tf(e,t,a,n,r,i,o,s,c,l,u,d)}function Id(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Pr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ld(e,t,n,r){t=rt(e,t),t&=~sd,t&=~od,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-qe(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&lt(e,n,t)}function Rd(){return Ju&6?!0:(Df(0,!1),!1)}function zd(){if(Xu!==null){if(Qu===0)var e=Xu.return;else e=Xu,la=ca=null,Xo(e),Za=null,Qa=0,e=Xu;for(;e!==null;)pl(e.alternate,e),e=e.return;Xu=null}}function Bd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,yp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),xd=0,zd(),Yu=e,Xu=n=Di(e.current,null),Zu=t,Qu=0,$u=null,ed=!1,td=nt(e,t),nd=!1,ld=cd=sd=od=ad=id=0,dd=ud=null,fd=!1,rd=rt(e,t),_i(),n}function Vd(e,t){Mo=null,V.H=oc,t===Va||t===Ua?(t=Ya(),Qu=3):t===Ha?(t=Ya(),Qu=4):Qu=t===wc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,$u=t,Xu===null&&(id=1,vc(e,Fi(t,e.current)))}function Hd(){var e=xo.current;return e===null?!0:(Zu&4194048)===Zu?Z===null:(Zu&62914560)===Zu||Zu&536870912?e===Z:!1}function Ud(){var e=V.H;return V.H=oc,e===null?oc:e}function Wd(){var e=V.A;return V.A=Ku,e}function Gd(){id=4,ed||(Zu&4194048)!==Zu&&xo.current!==null||(td=!0),!(ad&0x7ffffff)&&!(od&0x7ffffff)||Yu===null||Ld(Yu,Zu,cd,!1)}function Kd(e,t,n){var r=Ju;Ju|=2;var i=Ud(),a=Wd();(Yu!==e||Zu!==t)&&(gd=null,Bd(e,t)),t=!1;var o=id;e:do try{if(Qu!==0&&Xu!==null){var s=Xu,c=$u;switch(Qu){case 8:zd(),o=6;break e;case 3:case 2:case 9:case 6:xo.current===null&&(t=!0);var l=Qu;if(Qu=0,$u=null,Qd(e,s,c,l),n&&td){o=0;break e}break;default:l=Qu,Qu=0,$u=null,Qd(e,s,c,l)}}qd(),o=id;break}catch(t){Vd(e,t)}while(1);return t&&e.shellSuspendCounter++,la=ca=null,Ju=r,V.H=i,V.A=a,Xu===null&&(Yu=null,Zu=0,_i()),o}function qd(){for(;Xu!==null;)Xd(Xu)}function Jd(e,t){var n=Ju;Ju|=2;var r=Ud(),i=Wd();Yu!==e||Zu!==t?(gd=null,hd=Fe()+500,Bd(e,t)):td=nt(e,t);e:do try{if(Qu!==0&&Xu!==null){t=Xu;var a=$u;t:switch(Qu){case 1:Qu=0,$u=null,Qd(e,t,a,1);break;case 2:case 9:if(Ga(a)){Qu=0,$u=null,Zd(t);break}t=function(){Qu!==2&&Qu!==9||Yu!==e||(Qu=7),Ef(e)},a.then(t,t);break e;case 3:Qu=7;break e;case 4:Qu=5;break e;case 7:Ga(a)?(Qu=0,$u=null,Zd(t)):(Qu=0,$u=null,Qd(e,t,a,7));break;case 5:var s=null;switch(Xu.tag){case 26:s=Xu.memoizedState;case 5:case 27:var c=Xu;if(s?Zm(s):c.stateNode.complete){Qu=0,$u=null;var l=c.sibling;if(l!==null)Xu=l;else{var u=c.return;u===null?Xu=null:(Xu=u,$d(u))}break t}}Qu=0,$u=null,Qd(e,t,a,5);break;case 6:Qu=0,$u=null,Qd(e,t,a,6);break;case 8:zd(),id=6;break e;default:throw Error(o(462))}}Yd();break}catch(t){Vd(e,t)}while(1);return la=ca=null,V.H=r,V.A=i,Ju=n,Xu===null?(Yu=null,Zu=0,_i(),id):0}function Yd(){for(;Xu!==null&&!Ne();)Xd(Xu)}function Xd(e){var t=il(e.alternate,e,rd);e.memoizedProps=e.pendingProps,t===null?$d(e):Xu=t}function Zd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Rc(n,t,t.pendingProps,t.type,void 0,Zu);break;case 11:t=Rc(n,t,t.pendingProps,t.type.render,t.ref,Zu);break;case 5:Xo(t);var r=t;r===Yi&&(Zi?(ra(r),r.tag===5&&r.stateNode!=null&&(Xi=r.stateNode)):(ra(r),Zi=!0));default:pl(n,t),t=Xu=Oi(t,rd),t=il(n,t,rd)}e.memoizedProps=e.pendingProps,t===null?$d(e):Xu=t}function Qd(e,t,n,r){la=ca=null,Xo(t),Za=null,Qa=0;var i=t.return;try{if(Cc(e,i,t,n,Zu)){id=1,vc(e,Fi(n,e.current)),Xu=null;return}}catch(t){if(i!==null)throw Xu=i,t;id=1,vc(e,Fi(n,e.current)),Xu=null;return}t.flags&32768?(Zi||r===1?e=!0:td||Zu&536870912?e=!1:(ed=e=!0,(r===2||r===9||r===3||r===6)&&(r=xo.current,r!==null&&r.tag===13&&(r.flags|=16384))),ef(t,e)):$d(t)}function $d(e){var t=e;do{if(t.flags&32768){ef(t,ed);return}e=t.return;var n=dl(t.alternate,t,rd);if(n!==null){Xu=n;return}if(t=t.sibling,t!==null){Xu=t;return}Xu=t=e}while(t!==null);id===0&&(id=5)}function ef(e,t){do{var n=fl(e.alternate,e);if(n!==null){n.flags&=32767,Xu=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Xu=e;return}Xu=e=n}while(e!==null);id=6,Xu=null}function tf(e,t,n,r,i,a,s,c,l,u,d,f){e.cancelPendingCommit=null;do uf();while(vd!==0);if(Ju&6)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));e===Yu&&(Xu=Yu=null,Zu=0),bd=t,yd=e,xd=n,Cd=i,wd=r,nf(e,t,n,s,c,l,f)}}function nf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Sd=s,s|=gi,ct(e,n,s,r,i,a),Ed=null,(n&335544064)===n?(Dd=Oa(e),r=10262):(Dd=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(ze,function(){return df(),null})):(e.callbackNode=null,e.callbackPriority=0),Ml=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=V.T,V.T=null,i=H.p,H.p=2,a=Ju,Ju|=4;try{su(e,t,n)}finally{Ju=a,H.p=i,V.T=r}}vd=1,Ml?Td=Pp(o,e.containerInfo,Dd,of,sf,af,cf,df,rf,null,null):(of(),sf(),cf())}function rf(e){vd!==0&&(0,yd.onRecoverableError)(e,{componentStack:null})}function af(){vd===3&&(vd=0,Ou(bd,yd),vd=4)}function of(){if(vd===1){vd=0;var e=yd,t=bd,n=xd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=V.T,V.T=null;var i=H.p;H.p=2;var a=Ju;Ju|=4;try{iu=au=!1,wu(t,e,n),n=up;var o=Br(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&zr(s.ownerDocument.documentElement,s)){if(c!==null&&Vr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Rr(s,h),v=Rr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}vh=!!lp,up=lp=null}finally{Ju=a,H.p=i,V.T=r}}e.current=t,vd=2}}function sf(){if(vd===2){vd=0;var e=yd,t=bd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=V.T,V.T=null;var r=H.p;H.p=2;var i=Ju;Ju|=4;try{lu(e,t.alternate,t)}finally{Ju=i,H.p=r,V.T=n}}vd=3}}function cf(){if(vd===4||vd===3){vd=0;var e=Td;Td=null,Pe();var t=yd,n=bd,r=xd,i=wd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?vd=5:(vd=0,bd=yd=null,lf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(_d=null),pt(r),n=n.stateNode,Ge&&typeof Ge.onCommitFiberRoot==`function`)try{Ge.onCommitFiberRoot(We,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=V.T,a=H.p,H.p=2,V.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{V.T=n,H.p=a}}if(i=Ed,o=Dd,Dd=null,i!==null&&(Ed=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);xd&3&&uf(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===kd?Od++:(Od=0,kd=t):(Od=0,kd=null),Df(0,!1)}}function lf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ta(t)))}function uf(){return Td!==null&&(Td.skipTransition(),Td=null),of(),sf(),cf(),df()}function df(){if(vd!==5)return!1;var e=yd,t=Sd;Sd=0;var n=pt(xd),r=V.T,i=H.p;try{H.p=32>n?32:n,V.T=null,n=Cd,Cd=null;var a=yd,s=xd;if(vd=0,bd=yd=null,xd=0,Ju&6)throw Error(o(331));var c=Ju;if(Ju|=4,Uu(a.current),Fu(a,a.current,s,n),Ju=c,Df(0,!1),Ge&&typeof Ge.onPostCommitFiberRoot==`function`)try{Ge.onPostCommitFiberRoot(We,a)}catch{}return!0}finally{H.p=i,V.T=r,lf(e,t)}}function ff(e,t,n){t=Fi(n,t),t=bc(e.stateNode,t,2),e=co(e,t,2),e!==null&&(st(e,2),Ef(e))}function pf(e,t,n){if(e.tag===3)ff(e,e,n);else for(;t!==null;){if(t.tag===3){ff(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(_d===null||!_d.has(r))){e=Fi(n,e),n=xc(2),r=co(t,n,2),r!==null&&(Sc(n,r,t,e),st(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new qu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(nd=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Yu===e&&(Zu&n)===n&&(id===4||id===3&&(Zu&62914560)===Zu&&300>Fe()-pd?Ju&2?sd|=n:Bd(e,0):sd|=n,ld===Zu&&(ld=0)),Ef(e)}function gf(e,t){t===0&&(t=at()),e=bi(e,t),e!==null&&(st(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(o(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return je(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-qe(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=Zu,a=tt(r,r===Yu?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||nt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&_p()&&(e=Tf);for(var t=Fe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}vd!==0&&vd!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-qe(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=it(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Yu,n=Zu,n=tt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Qu===2||Qu===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||nt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Me(r),pt(n)){case 2:case 8:n=Re;break;case 32:n=ze;break;case 268435456:n=Ve;break;default:n=ze}return r=jf.bind(null,e),n=je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Me(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(vd!==0&&vd!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(uf()&&e.callbackNode!==n)return null;var r=Zu;return r=tt(e,e===Yu?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Pd(e,r,t),Af(e,Fe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(uf())return null;Pd(e,t,!0)}function Nf(){Sp(function(){Ju&6?je(Le,Of):kf()})}function Pf(){if(Tf===0){var e=ja;e===0&&(e=Ze,Ze<<=1,!(Ze&261888)&&(Ze=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:pn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[vt]||null).action),o=r.submitter;o&&(t=(t=o[vt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Nn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);Ks(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Ks(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<si.length;Lf++){var Rf=si[Lf];ci(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}ci($r,`onAnimationEnd`),ci(ei,`onAnimationIteration`),ci(ti,`onAnimationStart`),ci(`dblclick`,`onDoubleClick`),ci(`focusin`,`onFocus`),ci(`focusout`,`onBlur`),ci(ni,`onTransitionRun`),ci(ri,`onTransitionStart`),ci(ii,`onTransitionCancel`),ci(ai,`onTransitionEnd`),It(`onMouseEnter`,[`mouseout`,`mouseover`]),It(`onMouseLeave`,[`mouseout`,`mouseover`]),It(`onPointerEnter`,[`pointerout`,`pointerover`]),It(`onPointerLeave`,[`pointerout`,`pointerover`]),Ft(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ft(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ft(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ft(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ft(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ft(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){pi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){pi(e)}i.currentTarget=null,a=c}}}}function Hf(e,t){var n=t[bt];n===void 0&&(n=t[bt]=new Set);var r=e+`__bubble`;n.has(r)||(Kf(t,e,2,!1),n.add(r))}function Uf(e,t,n){var r=0;t&&(r|=4),Kf(n,e,r,t)}var Wf=`_reactListening`+Math.random().toString(36).slice(2);function Gf(e){if(!e[Wf]){e[Wf]=!0,Nt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Uf(t,!1,e),Uf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Wf]||(t[Wf]=!0,Uf(`selectionchange`,!1,t))}}function Kf(e,t,n,r){switch(Th(t)){case 2:var i=yh;break;case 8:i=bh;break;default:i=xh}n=i.bind(null,t,n,e),i=void 0,!wn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function qf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Dt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}xn(function(){var r=a,i=gn(n),o=[];e:{var s=oi.get(e);if(s!==void 0){var c=Nn,u=e;switch(e){case`keypress`:if(On(n)===0)break e;case`keydown`:case`keyup`:c=Xn;break;case`focusin`:u=`focus`,c=Vn;break;case`focusout`:u=`blur`,c=Vn;break;case`beforeblur`:case`afterblur`:c=Vn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=zn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Bn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=$n;break;case $r:case ei:case ti:c=Hn;break;case ai:c=er;break;case`scroll`:case`scrollend`:c=Pn;break;case`wheel`:c=tr;break;case`copy`:case`cut`:case`paste`:c=Un;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=Zn;break;case`submit`:c=Qn;break;case`toggle`:case`beforetoggle`:c=nr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Sn(m,p),g!=null&&d.push(Jf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==hn&&(u=n.relatedTarget||n.fromElement)&&(Dt(u)||u[yt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Dt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=zn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Zn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:kt(s),h=c==null?u:kt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Dt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?E(s,c,Xf):null,s!==null&&Zf(o,u,s,d,!1),c!==null&&f!==null&&Zf(o,f,c,d,!0)))}e:{if(s=r?kt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Sr;else if(gr(s)){if(Cr)_=Mr;else{_=Ar;var v=kr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&un(r.elementType)&&(_=Sr):_=jr;if(_&&=_(e,r)){_r(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?kt(r):window,e){case`focusin`:(gr(v)||v.contentEditable===`true`)&&(Ur=v,Wr=r,Gr=null);break;case`focusout`:Gr=Wr=Ur=null;break;case`mousedown`:Kr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Kr=!1,qr(o,n,i);break;case`selectionchange`:if(Hr)break;case`keydown`:case`keyup`:qr(o,n,i)}var y;if(ir)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else fr?ur(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(sr&&n.locale!==`ko`&&(fr||b!==`onCompositionStart`?b===`onCompositionEnd`&&fr&&(y=G()):(W=i,En=`value`in W?W.value:W.textContent,fr=!0)),v=Yf(r,b),0<v.length&&(b=new Wn(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=dr(n),y!==null&&(b.data=y)))),(y=or?pr(e,n):mr(e,n))&&(b=Yf(r,`onBeforeInput`),0<b.length&&(v=new Wn(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function Jf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Yf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Sn(e,n),i!=null&&r.unshift(Jf(e,i,a)),i=Sn(e,t),i!=null&&r.push(Jf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Xf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Zf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Sn(n,a),l!=null&&o.unshift(Jf(n,l,c))):i||(l=Sn(n,a),l!=null&&o.push(Jf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Qf=/\r\n?/g,$f=/\u0000|\uFFFD/g;function ep(e){return(typeof e==`string`?e:``+e).replace(Qf,`
`).replace($f,``)}function tp(e,t){return t=ep(t),ep(e)===t}function np(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||on(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&on(e,``+r);else return;break;case`className`:Wt(e,`class`,r);break;case`tabIndex`:Wt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Wt(e,n,r);break;case`style`:ln(e,r,a);return;case`data`:if(t!==`object`){Wt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=pn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&np(e,t,`name`,i.name,i,null),np(e,t,`formEncType`,i.formEncType,i,null),np(e,t,`formMethod`,i.formMethod,i,null),np(e,t,`formTarget`,i.formTarget,i,null)):(np(e,t,`encType`,i.encType,i,null),np(e,t,`method`,i.method,i,null),np(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=pn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=mn);return;case`onScroll`:r!=null&&Hf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Hf(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(o(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(o(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=pn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Hf(`beforetoggle`,e),Hf(`toggle`,e),Ut(e,`popover`,r);break;case`xlinkActuate`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Gt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Gt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Gt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Gt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Ut(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=dn.get(n)||n,Ut(e,n,r);else return}Vt=!0}function rp(e,t,n,r,i,a){switch(n){case`style`:ln(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(o(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(o(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)on(e,r);else if(typeof r==`number`||typeof r==`bigint`)on(e,``+r);else return;break;case`onScroll`:r!=null&&Hf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Hf(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=mn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Pt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[vt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}Vt=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Ut(e,n,r)}return}Vt=!0}function ip(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Hf(`error`,e),Hf(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var s=n[a];if(s!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(o(137,t));default:np(e,t,a,s,n,null)}}i&&np(e,t,`srcSet`,n.srcSet,n,null),r&&np(e,t,`src`,n.src,n,null);return;case`input`:Hf(`invalid`,e);var c=a=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(o(137,t));break;default:np(e,t,r,d,n,null)}}en(e,a,c,l,u,s,i,!1);return;case`select`:for(i in Hf(`invalid`,e),r=s=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:np(e,t,i,c,n,null)}t=a,n=s,e.multiple=!!r,t==null?n!=null&&nn(e,!!r,n,!0):nn(e,!!r,t,!1);return;case`textarea`:for(s in Hf(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(o(91));break;default:np(e,t,s,c,n,null)}an(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:np(e,t,l,r,n,null));return;case`dialog`:Hf(`beforetoggle`,e),Hf(`toggle`,e),Hf(`cancel`,e),Hf(`close`,e);break;case`iframe`:case`object`:Hf(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Hf(zf[r],e);break;case`image`:Hf(`error`,e),Hf(`load`,e);break;case`details`:Hf(`toggle`,e);break;case`embed`:case`source`:case`link`:Hf(`error`,e),Hf(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(o(137,t));default:np(e,t,u,r,n,null)}return;default:if(un(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&rp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&np(e,t,c,r,n,null))}var ap={};function op(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||np(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(Vt=!0),a=m;break;case`name`:m!==f&&(Vt=!0),i=m;break;case`checked`:m!==f&&(Vt=!0),u=m;break;case`defaultChecked`:m!==f&&(Vt=!0),d=m;break;case`value`:m!==f&&(Vt=!0),s=m;break;case`defaultValue`:m!==f&&(Vt=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(o(137,t));break;default:m!==f&&np(e,t,p,m,r,f)}}$t(e,s,c,l,u,d,a,i);return;case`select`:for(a in m=s=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||np(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(Vt=!0),p=a;break;case`defaultValue`:a!==l&&(Vt=!0),c=a;break;case`multiple`:a!==l&&(Vt=!0),s=a;default:a!==l&&np(e,t,i,a,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?nn(e,!!n,n?[]:``,!1):nn(e,!!n,t,!0)):nn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:np(e,t,c,null,r,i)}for(s in r)if(i=r[s],a=n[s],r.hasOwnProperty(s)&&(i!=null||a!=null))switch(s){case`value`:i!==a&&(Vt=!0),p=i;break;case`defaultValue`:i!==a&&(Vt=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(o(91));break;default:i!==a&&np(e,t,s,i,r,a)}rn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:np(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(Vt=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):np(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&np(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(o(137,t));break;default:np(e,t,u,p,r,m)}return;default:if(un(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&rp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||rp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&np(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||np(e,t,f,p,r,m)}function sp(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function cp(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&sp(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&sp(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var lp=null,up=null;function dp(e){return e.nodeType===9?e:e.ownerDocument}function fp(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function pp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function mp(e,t,n,r){return n=dp(n).createElement(e),n[_t]=r,n[vt]=t,ip(n,e,t),jt(n),n}function hp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var gp=null;function _p(){var e=window.event;return e&&e.type===`popstate`?e!==gp&&(gp=e,!0):(gp=null,!1)}var vp=typeof setTimeout==`function`?setTimeout:void 0,yp=typeof clearTimeout==`function`?clearTimeout:void 0,bp=typeof Promise==`function`?Promise:void 0,xp=typeof requestAnimationFrame==`function`?requestAnimationFrame:vp,Sp=typeof queueMicrotask==`function`?queueMicrotask:bp===void 0?vp:function(e){return bp.resolve(null).then(e).catch(Cp)};function Cp(e){setTimeout(function(){throw e})}function wp(e){return e===`head`}function Tp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Wh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)ym(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,ym(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[wt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&ym(e.ownerDocument.body)}n=i}while(n);Wh(t)}function Ep(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Dp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Op(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function kp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Ap(e){return kp(e.getBoundingClientRect(),getComputedStyle(e),e)}function jp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return kp(t,n,e)}function Mp(e){return e.documentElement.clientHeight}function Np(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Pp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Mp(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Qm(f),u>th){s.length=o;break}f=new Promise(Np.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Fp(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Fp.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Fp.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Fp.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ip(e){return{name:e,group:new Fp(`group`,e),imagePair:new Fp(`image-pair`,e),old:new Fp(`old`,e),new:new Fp(`new`,e)}}function Lp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Lp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Hp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Bp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Rp,e,s,r)}this._eventListeners=a}};function Rp(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Lp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Hp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Bp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,zp,e,n,i),r.splice(t,1),a!==null&&a()}};function zp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Bp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Vp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Hp(e,t,n,r){if(e.length===0)return-1;r=Vp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&Vp(a.optionsOrUseCapture)===r)return i}return-1}Lp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Bp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Bp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Lp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Up,e,void 0,void 0)};function Up(e,t){return e.tag!==6&&(e=b(e),hm(e,t))}Lp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Wp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Up(t[n],e);n--);};function Wp(e,t){return t.push(e),!1}Lp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=dp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0))};function Gp(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Lp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Kp,e,void 0,void 0)};function Kp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Lp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,qp,e,void 0,void 0);for(var n=t=0;n<Jp.length;n++){var r=Jp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Jp[t++]=r}Jp.length=t}};function qp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Jp=[],Yp=!1;function Xp(e,t,n){Jp.push({fragmentInstance:e,observer:t,instance:n}),Yp||(Yp=!0,gm(function(){Yp=!1;var e=Jp;Jp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Lp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Zp,e,void 0,void 0),e};function Zp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Lp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Lp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Wp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Qp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Qp(e,t,n,r,i){var a=Dt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function $p(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Lp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(o(566));var t=[];h(this._fragmentFiber.child,!1,Wp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),$p(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),$p(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function em(e,t){return e=b(e),tm(e,t),!1}function tm(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function nm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Bp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Jp.length;i++){var a=Jp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Jp[r++]=a)}Jp.length=r,n.observe(e)}),tm(e,t))}function rm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Bp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Xp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function im(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:im(n),Et(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function am(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[wt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=dm(e.nextSibling),e===null)break}return null}function om(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=dm(e.nextSibling),e===null))return null;return e}function sm(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=dm(e.nextSibling),e===null))return null;return e}function cm(e){return e.data===`$?`||e.data===`$~`}function lm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function um(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function dm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var fm=null;function pm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return dm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function mm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function hm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function gm(e){xp(function(){xp(function(t){return e(t)})})}function _m(e,t,n){switch(t=dp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(o(452));return e;case`head`:if(e=t.head,!e)throw Error(o(453));return e;case`body`:if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function vm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&np(e,t,r,null,ap,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===mn&&(e.onclick=null),Et(e)}function ym(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Et(e)}var bm=new Map,xm=new Set;function Sm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Cm=H.d;H.d={f:wm,r:Tm,D:Om,C:km,L:Am,m:jm,X:Nm,S:Mm,M:Pm};function wm(){var e=Cm.f(),t=Rd();return e||t}function Tm(e){var t=Ot(e);t!==null&&t.tag===5&&t.type===`form`?Js(t):Cm.r(e)}var Em=typeof document>`u`?null:document;function Dm(e,t,n){var r=Em;if(r&&typeof t==`string`&&t){var i=Qt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),xm.has(i)||(xm.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),ip(t,`link`,e),jt(t),r.head.appendChild(t)))}}function Om(e){Cm.D(e),Dm(`dns-prefetch`,e,null)}function km(e,t){Cm.C(e,t),Dm(`preconnect`,e,t)}function Am(e,t,n){Cm.L(e,t,n);var r=Em;if(r&&e&&t){var i=`link[rel="preload"][as="`+Qt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Qt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Qt(n.imageSizes)+`"]`)):i+=`[href="`+Qt(e)+`"]`;var a=i;switch(t){case`style`:a=Im(e);break;case`script`:a=Bm(e)}if(!(bm.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),bm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Lm(a))||t===`script`&&r.querySelector(Vm(a))))){var o=r.createElement(`link`);ip(o,`link`,e),t===`style`&&(o[Tt]=!0,o.onload=o.onerror=function(){Mt(o)}),jt(o),r.head.appendChild(o)}}}function jm(e,t){Cm.m(e,t);var n=Em;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Qt(r)+`"][href="`+Qt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Bm(e)}if(!bm.has(a)&&(e=D({rel:`modulepreload`,href:e},t),bm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Vm(a)))return}r=n.createElement(`link`),ip(r,`link`,e),jt(r),n.head.appendChild(r)}}}function Mm(e,t,n){Cm.S(e,t,n);var r=Em;if(r&&e){var i=At(r).hoistableStyles,a=Im(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Lm(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=bm.get(a))&&Wm(e,n);var c=o=r.createElement(`link`);jt(c),ip(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Um(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Nm(e,t){Cm.X(e,t);var n=Em;if(n&&e){var r=At(n).hoistableScripts,i=Bm(e),a=r.get(i);a||(a=n.querySelector(Vm(i)),a||(e=D({src:e,async:!0},t),(t=bm.get(i))&&Gm(e,t),a=n.createElement(`script`),jt(a),ip(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Pm(e,t){Cm.M(e,t);var n=Em;if(n&&e){var r=At(n).hoistableScripts,i=Bm(e),a=r.get(i);a||(a=n.querySelector(Vm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=bm.get(i))&&Gm(e,t),a=n.createElement(`script`),jt(a),ip(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Fm(e,t,n,r){var i=(i=ve.current)?Sm(i):null;if(!i)throw Error(o(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Im(n.href),t=At(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Im(n.href);var a=At(i).hoistableStyles,s=a.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,s),(a=i.querySelector(Lm(e)))?a._p||(s.instance=a,s.state.loading=5):(a=bm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},bm.set(e,a)),zm(i,e,a,s.state))),t&&r===null)throw Error(o(528,``));return s}if(t&&r!==null)throw Error(o(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Bm(n),t=At(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Im(e){return`href="`+Qt(e)+`"`}function Lm(e){return`link[rel="stylesheet"][`+e+`]`}function Rm(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function zm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Tt]){r.loading=1;return}}else t=e.createElement(`link`),t[Tt]=!0,t.onload=t.onerror=Mt.bind(null,t),ip(t,`link`,n),jt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Bm(e){return`[src="`+Qt(e)+`"]`}function Vm(e){return`script[async]`+e}function Hm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Qt(n.href)+`"]`);if(r)return t.instance=r,jt(r),r;var i=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),jt(r),ip(r,`style`,i),Um(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Im(n.href);var a=e.querySelector(Lm(i));if(a)return t.state.loading|=4,t.instance=a,jt(a),a;r=Rm(n),(i=bm.get(i))&&Wm(r,i),a=(e.ownerDocument||e).createElement(`link`),jt(a);var s=a;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),ip(a,`link`,r),t.state.loading|=4,Um(a,n.precedence,e),t.instance=a;case`script`:return a=Bm(n.src),(i=e.querySelector(Vm(a)))?(t.instance=i,jt(i),i):(r=n,(i=bm.get(a))&&(r=D({},n),Gm(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),jt(i),ip(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(o(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Um(r,n.precedence,e));return t.instance}function Um(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Wm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Gm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Km=null;function qm(e,t,n){if(Km===null){var r=new Map,i=Km=new Map;i.set(n,r)}else i=Km,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[wt]||a[_t]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Jm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Ym(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Xm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Zm(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Qm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function $m(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Qm(t),e.suspenseyImages.push(t)),e=ah.bind(e),t.decode().then(e,e))}function eh(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Im(r.href),a=t.querySelector(Lm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=ih.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,jt(a);return}a=t.ownerDocument||t,r=Rm(r),(i=bm.get(i))&&Wm(r,i),a=a.createElement(`link`),jt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),ip(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=ih.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var th=0;function nh(e,t){return e.stylesheets&&e.count===0&&sh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&sh(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&th===0&&(th=62500*cp());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&sh(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>th?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function rh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)sh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ih(){this.count--,rh(this)}function ah(){this.imgCount--,rh(this)}var oh=null;function sh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,oh=new Map,t.forEach(ch,e),oh=null,ih.call(e))}function ch(e,t){if(!(t.state.loading&4)){var n=oh.get(e);if(n)var r=n.get(null);else{n=new Map,oh.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=ih.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var lh={$$typeof:F,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function uh(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ot(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ot(0),this.hiddenUpdates=ot(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function dh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new uh(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ti(3,null,null,t),e.current=a,a.stateNode=e,t=wa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Y(a),e}function fh(e){return e?e=Ci:Ci}function ph(e,t,n,r,i,a){i=fh(i),r.context===null?r.context=i:r.pendingContext=i,r=so(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=co(e,r,t),n!==null&&(Nd(n,e,t),lo(n,e,t))}function mh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function hh(e,t){mh(e,t),(e=e.alternate)&&mh(e,t)}function gh(e){if(e.tag===13||e.tag===31){var t=bi(e,67108864);t!==null&&Nd(t,e,67108864),hh(e,67108864)}}function _h(e){if(e.tag===13||e.tag===31){var t=Ad();t=ft(t);var n=bi(e,t);n!==null&&Nd(n,e,t),hh(e,t)}}var vh=!0;function yh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=2,xh(e,t,n,r)}finally{H.p=a,V.T=i}}function bh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=8,xh(e,t,n,r)}finally{H.p=a,V.T=i}}function xh(e,t,n,r){if(vh){var i=Sh(r);if(i===null)qf(e,t,r,Ch,n),Ph(e,r);else if(Ih(i,e,t,n,r))r.stopPropagation();else if(Ph(e,r),t&4&&-1<Nh.indexOf(e)){for(;i!==null;){var a=Ot(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=et(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-qe(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(Ju&6)&&(hd=Fe()+500,Df(0,!1))}}break;case 31:case 13:s=bi(a,2),s!==null&&Nd(s,a,2),Rd(),hh(a,2)}if(a=Sh(r),a===null&&qf(e,t,r,Ch,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else qf(e,t,r,null,n)}}function Sh(e){return e=gn(e),wh(e)}var Ch=null;function wh(e){if(Ch=null,e=Dt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ch=e,null}function Th(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ie()){case Le:return 2;case Re:return 8;case ze:case Be:return 32;case Ve:return 268435456;default:return 32}default:return 32}}var Eh=!1,Dh=null,Oh=null,kh=null,Ah=new Map,jh=new Map,Mh=[],Nh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Ph(e,t){switch(e){case`focusin`:case`focusout`:Dh=null;break;case`dragenter`:case`dragleave`:Oh=null;break;case`mouseover`:case`mouseout`:kh=null;break;case`pointerover`:case`pointerout`:Ah.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:jh.delete(t.pointerId)}}function Fh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ot(t),t!==null&&gh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ih(e,t,n,r,i){switch(t){case`focusin`:return Dh=Fh(Dh,e,t,n,r,i),!0;case`dragenter`:return Oh=Fh(Oh,e,t,n,r,i),!0;case`mouseover`:return kh=Fh(kh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Ah.set(a,Fh(Ah.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,jh.set(a,Fh(jh.get(a)||null,e,t,n,r,i)),!0}return!1}function Lh(e){var t=Dt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,ht(e.priority,function(){_h(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,ht(e.priority,function(){_h(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Rh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Sh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);hn=r,n.target.dispatchEvent(r),hn=null}else return t=Ot(n),t!==null&&gh(t),e.blockedOn=n,!1;t.shift()}return!0}function zh(e,t,n){Rh(e)&&n.delete(t)}function Bh(){Eh=!1,Dh!==null&&Rh(Dh)&&(Dh=null),Oh!==null&&Rh(Oh)&&(Oh=null),kh!==null&&Rh(kh)&&(kh=null),Ah.forEach(zh),jh.forEach(zh)}function Vh(e,n){e.blockedOn===n&&(e.blockedOn=null,Eh||(Eh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Bh)))}var Hh=null;function Uh(e){Hh!==e&&(Hh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Hh===e&&(Hh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(wh(r||n)===null)continue;break}var a=Ot(n);a!==null&&(e.splice(t,3),t-=3,Ks(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Wh(e){function t(t){return Vh(t,e)}Dh!==null&&Vh(Dh,e),Oh!==null&&Vh(Oh,e),kh!==null&&Vh(kh,e),Ah.forEach(t),jh.forEach(t);for(var n=0;n<Mh.length;n++){var r=Mh[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Mh.length&&(n=Mh[0],n.blockedOn===null);)Lh(n),n.blockedOn===null&&Mh.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[vt]||null;if(typeof a==`function`)o||Uh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[vt]||null)s=o.formAction;else if(wh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Uh(n)}}}function Gh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Kh(e){this._internalRoot=e}qh.prototype.render=Kh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));ph(t.current,Ad(),e,t,null,null)},qh.prototype.unmount=Kh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ph(e.current,2,null,e,null,null),Rd(),t[yt]=null}};function qh(e){this._internalRoot=e}qh.prototype.unstable_scheduleHydration=function(e){if(e){var t=mt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Mh.length&&t!==0&&t<Mh[n].priority;n++);Mh.splice(n,0,e),n===0&&Lh(e)}};var Jh=n.version;if(Jh!==`19.3.1`)throw Error(o(527,Jh,`19.3.1`));H.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(o(188)):(e=Object.keys(e).join(`,`),Error(o(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var Yh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:V,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Xh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xh.isDisabled&&Xh.supportsFiber)try{We=Xh.inject(Yh),Ge=Xh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(o(299));var n=!1,r=``,i=hc,a=gc,s=_c;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=dh(e,1,!1,null,null,n,r,null,i,a,s,Gh),e[yt]=t.current,Gf(e),new Kh(t)}})),l=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=c()})),u=`-ms-`,d=`-moz-`,f=`-webkit-`,p=`comm`,m=`rule`,h=`decl`,g=`@import`,_=`@namespace`,v=`@keyframes`,y=`@layer`,b=Math.abs,x=String.fromCharCode,S=Object.assign;function C(e,t){return O(e,0)^45?(((t<<2^O(e,0))<<2^O(e,1))<<2^O(e,2))<<2^O(e,3):0}function w(e){return e.trim()}function T(e,t){return(e=t.exec(e))?e[0]:e}function E(e,t,n){return e.replace(t,n)}function D(e,t,n){return e.indexOf(t,n)}function O(e,t){return e.charCodeAt(t)|0}function k(e,t,n){return e.slice(t,n)}function A(e){return e.length}function j(e){return e.length}function M(e,t){return t.push(e),e}function N(e,t){return e.map(t).join(``)}function P(e,t){return e.filter(function(e){return!T(e,t)})}var F=1,ee=1,te=0,I=0,L=0,R=``;function ne(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:F,column:ee,length:o,return:``,siblings:s}}function re(e,t){return S(ne(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function ie(e){for(;e.root;)e=re(e.root,{children:[e]});M(e,e.siblings)}function ae(){return L}function oe(){return L=I>0?O(R,--I):0,ee--,L===10&&(ee=1,F--),L}function z(){return L=I<te?O(R,I++):0,ee++,L===10&&(ee=1,F++),L}function B(){return O(R,I)}function se(){return I}function ce(e,t){return k(R,e,t)}function le(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function V(e){return F=ee=1,te=A(R=e),I=0,[]}function H(e){return R=``,e}function ue(e){return w(ce(I-1,pe(e===91?e+2:e===40?e+1:e)))}function de(e){for(;(L=B())&&L<33;)z();return le(e)>2||le(L)>3?``:` `}function fe(e,t){for(;--t&&z()&&!(L<48||L>102||L>57&&L<65||L>70&&L<97););return ce(e,se()+(t<6&&B()==32&&z()==32))}function pe(e){for(;z();)switch(L){case e:return I;case 34:case 39:e!==34&&e!==39&&pe(L);break;case 40:e===41&&pe(e);break;case 92:z()}return I}function me(e,t){for(;z()&&e+L!==57&&(e+L!==84||B()!==47););return`/*`+ce(t,I-1)+`*`+x(e===47?e:z())}function he(e){for(;!le(B());)z();return ce(e,I)}function ge(e){return H(_e(``,null,null,null,[``],e=V(e),0,[0],e))}function _e(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,S=i,C=a,w=r,T=y;g;)switch(m=v,v=z()){case 40:if(m!=108&&O(T,d-1)==58){D(T+=E(ue(v),`&`,`&\f`),`&\f`,b(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:T+=ue(v);break;case 9:case 10:case 13:case 32:T+=de(m);break;case 92:T+=fe(se()-1,7);continue;case 47:switch(B()){case 42:case 47:M(ye(me(z(),se()),t,n,c),c),(le(m||1)==5||le(B()||1)==5)&&A(T)&&k(T,-1,void 0)!==` `&&(T+=` `);break;default:T+=`/`}break;case 123*h:s[l++]=A(T)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(T=E(T,/\f/g,``)),p>0&&(A(T)-d||h===0&&m===47)&&M(p>32?be(T+`;`,r,n,d-1,c):be(E(T,` `,``)+`;`,r,n,d-2,c),c);break;case 59:T+=`;`;default:if(M(w=ve(T,t,n,l,u,i,s,y,S=[],C=[],d,a),a),v===123){if(u===0)_e(T,t,w,w,S,a,d,s,C);else{switch(f){case 99:if(O(T,3)===110)break;case 108:if(O(T,2)===97)break;default:u=0;case 100:case 109:case 115:}u?_e(e,w,w,r&&M(ve(e,w,w,0,0,i,s,y,i,S=[],d,C),C),i,C,d,s,r?S:C):_e(T,w,w,w,[``],C,0,s,C)}}}l=u=p=0,h=_=1,y=T=``,d=o;break;case 58:d=1+A(T),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&oe()==125)continue}switch(T+=x(v),v*h){case 38:_=u>0?1:(T+=`\f`,-1);break;case 44:s[l++]=(A(T)-1)*_,_=1;break;case 64:B()===45&&(T+=ue(z())),f=B(),u=d=A(y=T+=he(se())),v++;break;case 45:m===45&&A(T)==2&&(h=0)}}return a}function ve(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],h=j(p),g=0,_=0,v=0;g<r;++g)for(var y=0,x=k(e,f+1,f=b(_=o[g])),S=e;y<h;++y)(S=w(_>0?p[y]+` `+x:E(x,/&\f/g,p[y])))&&(c[v++]=S);return ne(e,t,n,i===0?m:s,c,l,u,d)}function ye(e,t,n,r){return ne(e,t,n,p,x(ae()),k(e,2,-2),0,r)}function be(e,t,n,r,i){return ne(e,t,n,h,k(e,0,r),k(e,r+1,-1),r,i)}function xe(e,t,n){switch(C(e,t)){case 5103:return f+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return f+e+e;case 4855:return f+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return d+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return f+e+d+e+u+e+e;case 5936:switch(O(e,t+11)){case 114:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return f+e+u+e+e;case 6165:return f+e+u+`flex-`+e+e;case 5187:return f+e+E(e,/(\w+).+(:[^]+)/,f+`box-$1$2`+u+`flex-$1$2`)+e;case 5443:return f+e+u+`flex-item-`+E(e,/flex-|-self/g,``)+(T(e,/flex-|baseline/)?``:u+`grid-row-`+E(e,/flex-|-self/g,``))+e;case 4675:return f+e+u+`flex-line-pack`+E(e,/align-content|flex-|-self/g,``)+e;case 5548:return f+e+u+E(e,`shrink`,`negative`)+e;case 5292:return f+e+u+E(e,`basis`,`preferred-size`)+e;case 6060:return f+`box-`+E(e,`-grow`,``)+f+e+u+E(e,`grow`,`positive`)+e;case 4554:return f+E(e,/([^-])(transform)/g,`$1`+f+`$2`)+e;case 6187:return E(E(E(e,/(zoom-|grab)/,f+`$1`),/(image-set)/,f+`$1`),e,``)+e;case 5495:case 3959:return E(e,/(image-set\([^]*)/,f+"$1$`$1");case 4968:return E(E(e,/(.+:)(flex-)?(.*)/,f+`box-pack:$3`+u+`flex-pack:$3`),/space-between/,`justify`)+f+e+e;case 4200:if(!T(e,/flex-|baseline/))return u+`grid-column-align`+k(e,t)+e;break;case 2592:case 3360:return u+E(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,T(e.props,/grid-\w+-end/)})?~D(e+(n=n[t].value),`span`,0)?e:u+E(e,`-start`,``)+e+u+`grid-row-span:`+(~D(n,`span`,0)?T(n,/\d+/):+T(n,/\d+/)-T(e,/\d+/))+`;`:u+E(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return T(e.props,/grid-\w+-start/)})?e:u+E(E(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return E(e,/(.+)-inline(.+)/,f+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(A(e)-1-t>6)switch(O(e,t+1)){case 109:if(O(e,t+4)!==45)break;case 102:return E(e,/(.+:)(.+)-([^]+)/,`$1`+f+`$2-$3$1`+d+(O(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~D(e,`stretch`,0)?xe(E(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return E(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return u+n+`:`+r+s+(i?u+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(O(e,t+6)===121)return E(e,`:`,`:`+f)+e;break;case 6444:switch(O(e,O(e,14)===45?18:11)){case 120:return E(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+f+(O(e,14)===45?`inline-`:``)+`box$3$1`+f+`$2$3$1`+u+`$2box$3`)+e;case 100:return E(e,`:`,`:`+u)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return E(e,`scroll-`,`scroll-snap-`)+e}return e}function Se(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Ce(e,t,n,r){switch(e.type){case y:if(e.children.length)break;case g:case _:case h:return e.return=e.return||e.value;case p:return``;case v:return e.return=e.value+`{`+Se(e.children,r)+`}`;case m:if(!A(e.value=e.props.join(`,`)))return``}return A(n=Se(e.children,r))?e.return=e.value+`{`+n+`}`:``}function we(e){var t=j(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function Te(e){return function(t){t.root||(t=t.return)&&e(t)}}function Ee(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case h:e.return=xe(e.value,e.length,n);return;case v:return Se([re(e,{value:E(e.value,`@`,`@`+f)})],r);case m:if(e.length)return N(n=e.props,function(t){switch(T(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:ie(re(e,{props:[E(t,/:(read-\w+)/,`:`+d+`$1`)]})),ie(re(e,{props:[t]})),S(e,{props:P(n,r)});break;case`::placeholder`:ie(re(e,{props:[E(t,/:(plac\w+)/,`:`+f+`input-$1`)]})),ie(re(e,{props:[E(t,/:(plac\w+)/,`:`+d+`$1`)]})),ie(re(e,{props:[E(t,/:(plac\w+)/,u+`input-$1`)]})),ie(re(e,{props:[t]})),S(e,{props:P(n,r)})}return``})}}var De=l(),U=e(r());function Oe(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var ke=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,Ae=`active`,je=`data-styled-version`,Me=`6.7.0`,Ne=`/*!sc*/
`,Pe=typeof window<`u`&&typeof document<`u`;if(!U.createContext)throw Oe(19);function Fe(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var Ie=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:Fe(`REACT_APP_SC_DISABLE_SPEEDY`)??Fe(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),Le=`sc-keyframes-`,Re={},ze=new Map,Be=new Map,Ve=1,He=e=>{if(ze.has(e))return ze.get(e);for(;Be.has(Ve);)Ve++;let t=Ve++;return ze.set(e,t),Be.set(t,e),t},Ue=e=>Be.get(e),We=(e,t)=>{Ve=t+1,ze.set(e,t),Be.set(t,e)},Ge=Object.freeze([]),Ke=Object.freeze({});function qe(e,t,n=Ke){return e.theme!==n.theme&&e.theme||t||n.theme}var Je=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Ye=/(^-|-$)/g;function Xe(e){return e.replace(Je,`-`).replace(Ye,``)}var Ze=/(a)(d)/gi,Qe=e=>String.fromCharCode(e+(e>25?39:97));function $e(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=Qe(t%52)+n;return(Qe(t%52)+n).replace(Ze,`$1-$2`)}var et=5381,tt=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},nt=e=>tt(et,e);function rt(e){return $e(nt(e)>>>0)}function it(e){return e.displayName||e.name||`Component`}function at(e){return typeof e==`string`&&!0}function ot(e){return at(e)?`styled.${e}`:`Styled(${it(e)})`}var st=Symbol.for(`react.memo`),ct=Symbol.for(`react.forward_ref`),lt={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},ut={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},dt={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},ft={[ct]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[st]:dt};function pt(e){return(`type`in(t=e)&&t.type.$$typeof)===st?dt:`$$typeof`in e?ft[e.$$typeof]:lt;var t}var mt=Object.defineProperty,ht=Object.getOwnPropertyNames,gt=Object.getOwnPropertySymbols,_t=Object.getOwnPropertyDescriptor,vt=Object.getPrototypeOf,yt=Object.prototype;function bt(e,t,n){if(typeof t!=`string`){let r=vt(t);r&&r!==yt&&bt(e,r,n);let i=ht(t).concat(gt(t)),a=pt(e),o=pt(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in ut||n&&n[s]||o&&s in o||a&&s in a)){let n=_t(t,s);try{mt(e,s,n)}catch{}}}}return e}function xt(e){return typeof e==`function`}var St=Symbol.for(`react.forward_ref`);function Ct(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===St&&(wt(e)||!0===e.styledComponentId)}function wt(e){let t=e.styledComponentId;return typeof t==`string`&&t.length>0}function Tt(e,t){return e&&t?e+` `+t:e||t||``}function Et(e,t){return e.join(t||``)}function Dt(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Ot(e,t,n=!1){if(!n&&!Dt(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Ot(e[n],t[n]);else if(Dt(t))for(let n in t)e[n]=Ot(e[n],t[n]);return e}function kt(e,t){Object.defineProperty(e,"toString",{value:t})}var At=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw Oe(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+Ne;return t}},jt=`style[${ke}][${je}="${Me}"]`,Mt=RegExp(`^${ke}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Nt=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,Pt=e=>{if(!e)return document;if(Nt(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(Nt(t))return t}return document},Ft=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},It=(e,t)=>{let n=(t.textContent??``).split(Ne),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(Mt);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(We(n,t),Ft(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},Lt=e=>{let t=Pt(e.options.target).querySelectorAll(jt);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(ke)!==Ae&&(It(e,r),r.parentNode&&r.parentNode.removeChild(r))}},Rt=!1;function zt(){if(!1!==Rt)return Rt;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return Rt=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return Rt=t.getAttribute(`content`)||void 0}return Rt=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var Bt=(e,t)=>{if(typeof document>`u`)throw Oe(20);let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${ke}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(ke,Ae),i.setAttribute(je,Me);let s=t||zt();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},Vt=class{constructor(e,t){this.element=Bt(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw Oe(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},Ht=class{constructor(e,t){this.element=Bt(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},Ut=Pe,Wt={isServer:!Pe,useCSSOMInjection:!Ie},Gt=class e{static registerId(e){return He(e)}constructor(e=Ke,t={},n){this.options=Object.assign(Object.assign({},Wt),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Pe&&Ut&&(Ut=!1,Lt(this)),kt(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=Ue(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=ke+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&Pe&&Lt(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Pe&&t.target!==this.options.target&&Pt(this.options.target)!==Pt(t.target)&&Lt(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new Vt(t,n):new Ht(t,n))(this.options),new At(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){He(e),e.startsWith(Le)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(He(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(He(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},Kt=new WeakSet,qt=new Set(`WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom`.split(` `));function Jt(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||qt.has(e)||e.startsWith(`--`)?String(t).trim():t+`px`}var Yt=47;function Xt(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var Zt=Symbol.for(`sc-keyframes`);function Qt(e){return typeof e==`object`&&!!e&&Zt in e}function $t(e){return xt(e)&&!(e.prototype&&e.prototype.isReactComponent)}var en=e=>e==null||!1===e||e===``,tn=Symbol.for(`react.client.reference`);function nn(e){return e.$$typeof===tn}function rn(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!en(r)&&(Array.isArray(r)&&Kt.has(r)||xt(r)?t.push(Xt(n)+`:`,r,`;`):Dt(r)?(t.push(n+` {`),rn(r,t),t.push(`}`)):t.push(Xt(n)+`: `+Jt(n,r)+`;`))}}function an(e,t,n,r,i=[]){if(en(e))return i;if(typeof e==`string`)return i.push(e),i;if(typeof e==`function`)return nn(e)?i:wt(e)?(i.push(`.${e.styledComponentId}`),i):$t(e)&&t?an(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)an(e[a],t,n,r,i);return i}if(typeof e==`object`){if(nn(e))return i;if(wt(e))return i.push(`.${e.styledComponentId}`),i;if(Qt(e))return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(Dt(e))return e.toString===Object.prototype.toString?(rn(e,i),i):(i.push(e.toString()),i)}return i.push(e.toString()),i}var on=nt(Me),sn=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=tt(on,t),this.baseStyle=n,Gt.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if($t(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=Et(an(r,e,t,n)))}else i+=Et(an(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=$e(tt(tt(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=Tt(r,a)}}return r}},cn=/&/g;function ln(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function un(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==Yt||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===Yt&&(o=!1,c++);else if(l!==34&&l!==39||ln(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function dn(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&dn(a.children,t)}return e}function fn({options:e=Ke,plugins:t=Ge}=Ke){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(cn,r).replace(i,a))}),e.prefix&&o.push(Ee),o.push(Ce);let s=[],c=we(o.concat(Te(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return un(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||ln(e,o)){if(s===0){if(t===Yt&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==Yt);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===Yt)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===Yt&&o+1<r&&e.charCodeAt(o+1)===Yt){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:un(i)):l===0?e:un(e)}(t),d=ge(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=dn(d,e.namespace)),s=[],Se(d,c),s},u=e,d=et;for(let e=0;e<t.length;e++){if(!t[e].name)throw Oe(15);d=tt(d,t[e].name)}return u!=null&&u.namespace&&(d=tt(d,u.namespace)),u!=null&&u.prefix&&(d=tt(d,`p`)),l.hash=d===et?``:d.toString(),l}var pn=new Gt,mn=fn(),hn=U.createContext({shouldForwardProp:void 0,styleSheet:pn,stylis:mn,stylisPlugins:void 0});hn.Consumer;function gn(){return U.useContext(hn)}var _n=U.createContext(void 0);_n.Consumer;function vn(){let e=U.useContext(_n);if(!e)throw Oe(18);return e}function yn(e){let t=U.useContext(_n),n=U.useMemo(()=>function(e,t){if(!e)throw Oe(14);if(xt(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw Oe(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?U.createElement(_n.Provider,{value:n},e.children):null}var bn={};function xn(e,t){let n=typeof e==`string`?Xe(e):`sc`;bn[n]=(bn[n]||0)+1;let r=n+`-`+rt(Me+n+bn[n]);return t?t+`-`+r:r}function Sn(e,t,n){let r=Ct(e),i=e,a=!at(e),{attrs:o=Ge,componentId:s=xn(t.displayName,t.parentComponentId),displayName:c=ot(e)}=t,l=t.displayName&&t.componentId?Xe(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new sn(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=U.useContext(_n),u=gn(),d=e.shouldForwardProp||u.shouldForwardProp,f=qe(t,l,a)||Ke,[p,m]=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=null,a=e.length>1;for(let t=0;t<e.length;t++){let n=e[t],o=xt(n)?n(a?Object.assign({},r):r):n;for(let e in o)e===`className`?r.className=Tt(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):o[e]===void 0?e in r&&(r[e]!==void 0&&(i||=[]).push(e),r[e]=void 0):r[e]=o[e]}return`className`in t&&typeof t.className==`string`&&(r.className=Tt(r.className,t.className)),[r,i]}(r,t,f),h=i.generateAndInjectStyles(p,u.styleSheet,u.stylis),g=p.as||c,_=at(g),v=function(e,t,n,r,i,a){let o={};for(let s in e)s[0]===`$`||s===`as`||s===`theme`&&e.theme===n||(s===`forwardedAs`?e.forwardedAs!==void 0&&(o.as=e.forwardedAs):e[s]===void 0?s===`className`||i||a!==null&&a.indexOf(s)!==-1||r&&!r(s,t)||(o[s]=void 0):r&&!r(s,t)||(o[s]=e[s]));return o}(p,g,f,d,_,m),y=Tt(o,s);return h&&(y+=` `+h),p.className&&(y+=` `+p.className),v[_&&g.includes(`-`)?`class`:`className`]=y,n&&(v.ref=n),(0,U.createElement)(g,v)}(m,e,t)}p.displayName=c;let m=U.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?Tt(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Ot(e,n,!0);return e}({},i.defaultProps,e):e}}),kt(m,()=>`.${m.styledComponentId}`),a&&bt(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var Cn=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function wn(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var Tn=e=>(Kt.add(e),e);function W(e,...t){if(xt(e)||Dt(e))return Tn(an(wn(Ge,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?an(n):Tn(an(wn(n,t)))}function En(e,t,n=Ke){if(!t)throw Oe(1,t);let r=(r,...i)=>e(t,n,W(r,...i));return r.attrs=r=>En(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>En(e,t,Object.assign(Object.assign({},n),r)),r}var Dn=e=>En(Sn,e),G=Dn;Cn.forEach(e=>{G[e]=Dn(e)});var On=new WeakMap,kn=class{constructor(e,t){this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1)if(xt(e[t]))return!1;return!0}(e),Gt.registerId(this.componentId)}removeStyles(e,t){(function(e,t,n){let r=On.get(e),i=r?.get(t);r!==void 0&&i!==void 0&&(i.delete(n),i.size===0&&r.delete(t))})(t,this.componentId,e),this.rebuildGroup(t,On.get(t)?.get(this.componentId))}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))(function(e,t,n){return(On.get(e)?.get(t))?.get(n)})(n,i,e)===void 0&&this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.buildEntry(e,t,n,r),o=this.entriesFor(n),s=o.get(e);if(o.set(e,a),n.server&&!s)n.insertRules(i,a.name,a.rules);else{if(!n.server&&s){let e=s.rules,t=a.rules;if(e.length===t.length){let n=!0;for(let r=0;r<e.length;r++)if(e[r]!==t[r]){n=!1;break}if(n)return}}this.rebuildGroup(n,o)}}buildEntry(e,t,n,r){let i=Et(an(this.rules,t,n,r));return{name:this.componentId+e,rules:r(i,``)}}computeRules(e,t,n,r){let i=this.buildEntry(e,t,n,r);return this.entriesFor(n).set(e,i),i}entriesFor(e){let t=On.get(e);t===void 0&&(t=new Map,On.set(e,t));let n=t.get(this.componentId);return n===void 0&&(n=new Map,t.set(this.componentId,n)),n}rebuildGroup(e,t){if(e.clearRules(this.componentId),t!==void 0)for(let n of t.values())e.insertRules(this.componentId,n.name,n.rules)}};function An(e,...t){let n=W(e,...t),r=`sc-global-${rt(JSON.stringify(n))}`,i=new kn(n,r),a=e=>{let t=gn(),n=U.useContext(_n),a;{let e=U.useRef(null);e.current!==null&&e.current.sheet===t.styleSheet||(e.current={instance:t.styleSheet.allocateGSInstance(r),sheet:t.styleSheet}),a=e.current.instance}return t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis),U.useLayoutEffect(()=>{t.styleSheet.server||o(a,e,t.styleSheet,n,t.stylis)},i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i]),U.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i]),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,Re,n,o);else{let s=Object.assign(Object.assign({},t),{theme:qe(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return U.memo(a)}var jn,Mn=class{constructor(e,t){this[jn]=!0,this.inject=(e,t=mn)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=Le+e,this.rules=t,He(this.id),kt(this,()=>{throw Oe(12,String(this.name))})}getName(e=mn){return e.hash?this.name+$e(e.hash>>>0):this.name}};function Nn(e,...t){let n=Et(W(e,...t));return new Mn(rt(n),n)}jn=Zt,`${ke}`,`${ke}`,`${ke}`;var K=[{id:`tier01`,name:`Kilobytes`,symbol:`KB`,baseCost:1e3,costResourceId:`base`,producesResourceId:`bytes`,baseTickSpeedSeconds:1},{id:`tier02`,name:`Megabytes`,symbol:`MB`,baseCost:1e6,costResourceId:`base`,producesResourceId:`tier01`,baseTickSpeedSeconds:2},{id:`tier03`,name:`Gigabytes`,symbol:`GB`,baseCost:1e9,costResourceId:`base`,producesResourceId:`tier02`,baseTickSpeedSeconds:3},{id:`tier04`,name:`Terabytes`,symbol:`TB`,baseCost:1e12,costResourceId:`base`,producesResourceId:`tier03`,baseTickSpeedSeconds:4},{id:`tier05`,name:`Petabytes`,symbol:`PB`,baseCost:1e15,costResourceId:`base`,producesResourceId:`tier04`,baseTickSpeedSeconds:5},{id:`tier06`,name:`Exabytes`,symbol:`EB`,baseCost:1e18,costResourceId:`base`,producesResourceId:`tier05`,baseTickSpeedSeconds:6},{id:`tier07`,name:`Zettabytes`,symbol:`ZB`,baseCost:1e21,costResourceId:`base`,producesResourceId:`tier06`,baseTickSpeedSeconds:7},{id:`tier08`,name:`Yottabytes`,symbol:`YB`,baseCost:1e24,costResourceId:`base`,producesResourceId:`tier07`,baseTickSpeedSeconds:8},{id:`tier09`,name:`Ronnabytes`,symbol:`RB`,baseCost:1e27,costResourceId:`base`,producesResourceId:`tier08`,baseTickSpeedSeconds:9},{id:`tier10`,name:`Quettabytes`,symbol:`QB`,baseCost:1e30,costResourceId:`base`,producesResourceId:`tier09`,baseTickSpeedSeconds:10}],Pn=Object.assign(Object.create(null),Object.fromEntries(K.map(e=>[e.id,e]))),Fn=Object.assign(Object.create(null),Object.fromEntries(K.map((e,t)=>[e.id,t]))),In=Object.fromEntries(K.map(e=>[e.id,e.symbol])),Ln=Object.fromEntries(K.map(e=>[e.id,e.baseTickSpeedSeconds])),Rn=`bytes`,zn=e=>e===`bytes`?`B`:In[e]||`b`,Bn=e=>Ln[e]??1,Vn=`base`,Hn=1e100,Un=Hn*8,Wn=10**120*8,Gn=(e,t,n,r,i,a,o={})=>({id:t,layer:`F`,target:`${n===`tierTickspeed`?`⚙ `:``}${K[e].name}`,codename:r,automation:{kind:n,key:K[e].id},effect:i,rule:a,goal:Un,levers:o}),Kn=[Gn(0,`F1`,`tierAutobuyer`,`Half Duplex`,`halfDuplex`,`Kilobytes produce at half speed.`,{clockSpeedPower:.85}),Gn(1,`F2`,`tierAutobuyer`,`Write Lock`,`writeLock`,`Buying Megabytes pauses production briefly.`,{scaleUpPower:.9}),Gn(2,`F3`,`tierAutobuyer`,`Cascade Delete`,`cascadeDelete`,`Buying Gigabytes resets lower tiers' owned counts.`,{costMultiplier:3}),Gn(3,`F4`,`tierAutobuyer`,`Premium Tier`,`premiumTier`,`Terabytes cost ×1000.`,{clockSpeedPower:.85}),Gn(4,`F5`,`tierAutobuyer`,`Hard Refresh`,`hardRefresh`,`Petabytes owned resets every 10s.`),Gn(5,`F6`,`tierAutobuyer`,`Address Space`,`addressSpace`,`Exabytes is the top tier.`,{scaleUpPower:2,clockSpeedPower:1.5}),Gn(6,`F7`,`tierAutobuyer`,`Single Instance`,`singleInstance`,`Scale Up never doubles Zettabytes.`,{costMultiplier:3}),Gn(7,`F8`,`tierAutobuyer`,`Memory Leak`,`memoryLeak`,`Yottabytes lose 1% owned per second.`),Gn(8,`F9`,`tierAutobuyer`,`Bit Rot`,`bitRot`,`Corruption grows exponentially; if it passes your Bits, the cycle restarts.`,{scaleUpPower:.85}),Gn(9,`F10`,`tierAutobuyer`,`Flat Rate`,`flatRate`,`Quettabytes get no level multiplier.`),Gn(0,`F11`,`tierTickspeed`,`Clock Gated`,`clockGated`,`Kilobytes tickspeed disabled.`,{clockSpeedPower:.4}),Gn(1,`F12`,`tierTickspeed`,`Half Step`,`halfStep`,`Megabytes tickspeed gives 5% per level, not 10%.`,{scaleUpPower:.75}),Gn(2,`F13`,`tierTickspeed`,`Clock Skew`,`clockSkew`,`Gigabytes delivery period ×2.`,{costMultiplier:10}),Gn(3,`F14`,`tierTickspeed`,`Rate Limit`,`rateLimit`,`Terabytes tickspeed capped at +3 levels.`,{scaleUpPower:.65,costMultiplier:3}),Gn(4,`F15`,`tierTickspeed`,`Clock Drift`,`clockDrift`,`Petabytes tickspeed loses a level every 10 min.`,{clockSpeedPower:.75,costMultiplier:10}),Gn(5,`F16`,`tierTickspeed`,`Egress Fees`,`egressFees`,`Exabytes tickspeed levels cost one level more.`,{costMultiplier:20}),Gn(6,`F17`,`tierTickspeed`,`Noisy Neighbour`,`noisyNeighbour`,`Each Zettabytes tickspeed level slows other tiers 2%.`,{production:.5,clockSpeedPower:.75}),Gn(7,`F18`,`tierTickspeed`,`Daisy Chain`,`daisyChain`,`Yottabytes tickspeed capped at Zettabytes' level.`,{scaleUpPower:.6}),Gn(8,`F19`,`tierTickspeed`,`Duty Cycle`,`dutyCycle`,`Ronnabytes tickspeed alternates 30 s on, 30 s off.`,{clockSpeedPower:.25}),Gn(9,`F20`,`tierTickspeed`,`Burn Rate`,`burnRate`,`Quettabytes tickspeed spends its full requirement.`,{production:.5,scaleUpPower:.75,costMultiplier:3}),{id:`F21`,layer:`F`,target:`Accelerate`,codename:`Base Clock`,automation:{kind:`global`,key:`speedUp`},effect:`clockSpeedDisabled`,rule:`Accelerate is disabled.`,goal:Un,levers:{costMultiplier:30}},{id:`F22`,layer:`F`,target:`Scale Up`,codename:`Scale Out`,automation:{kind:`global`,key:`scaleUp`},effect:`scaleUpNoDoubling`,rule:`Scale Up doubles nothing.`,goal:Un},{id:`F23`,layer:`F`,target:`Restage`,codename:`Code Freeze`,automation:{kind:`global`,key:`restage`},effect:`restageDisabled`,rule:`Restage disabled.`,goal:Un,levers:{costMultiplier:250}},{id:`F24`,layer:`F`,target:`Overclock`,codename:`Stock Cooling`,automation:{kind:`global`,key:`overclock`},effect:`overclockDisabled`,rule:`Overclock is disabled.`,goal:Un,levers:{scaleUpPower:.5,clockSpeedPower:.5,costMultiplier:40}},{id:`F25`,layer:`F`,target:`Purge`,codename:`Scope Creep`,automation:{kind:`global`,key:`purge`},effect:`raisedGoal`,rule:`Higher Purge goal; no freeze at 1 Googol.`,goal:Wn,levers:{clockSpeedPower:.5,costMultiplier:30}}],qn=({production:e,clockSpeedPower:t,scaleUpPower:n,costMultiplier:r}={})=>[e!=null&&`Production ×${e}.`,t!=null&&`Accelerate ^${t}.`,n!=null&&`Scale Up ^${n}.`,r!=null&&`Costs ×${r}.`].filter(Boolean),Jn=Kn.map(e=>{let t=[e.rule,...qn(e.levers)];return{...e,rules:t,rule:t.join(` `)}}),Yn=.5,Xn=1e3,Zn=.01,Qn=1e3,$n=1e6,er=.05,tr=.02,nr=Object.fromEntries(Jn.map(e=>[e.id,e])),rr=new Set(Jn.map(e=>e.id)),ir={enabled:!0},ar={enabled:!0},or={enabled:!1},sr={enabled:!1},cr=.4,lr=.02,ur=.1,dr=.05,fr=.01,pr=.01,mr=.02,hr=.1,gr=3600,_r=e=>Math.max(5,e),vr=[1,2,3,4,5,6,7,8,9,10],yr=Math.round((1.1+dr*vr.length)*1e6)/1e6,br=`kibiNotKilo`,xr=[{id:`firstSession`,name:`First session`,boostArea:`foundry`,reveal:null},{id:`foundry`,name:`Foundry`,boostArea:`foundry`,reveal:{kind:`storageUnlocked`}},{id:`foundrySpeed`,name:`Foundry speed`,boostArea:`foundry`,reveal:{kind:`foundrySpeedUnlocked`,min:2}},{id:`power`,name:`Power`,boostArea:`power`,reveal:{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]}},{id:`tierLadder`,name:`Tier ladder`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`earlyFactory`,name:`Early Factory`,boostArea:`factory`,reveal:{kind:`factoryUnlocked`}},{id:`levelPower`,name:`Level power`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`overclockStep`,name:`Overclock step`,boostArea:`factory`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]}},{id:`firstPurge`,name:`First Purge and after`,boostArea:`purgePoints`,reveal:{kind:`googolReached`}},{id:`latePurge`,name:`Late Purge layer`,boostArea:`purgePoints`,reveal:{kind:`lifetimePurges`,min:1}},{id:`factoryChallenges`,name:`Factory Challenges`,boostArea:`factory`,completionBonusRate:0,reveal:{kind:`challengesPageUnlocked`}},{id:`reboot`,name:`Reboot`,boostArea:`kernels`,reveal:{kind:`rebootReached`}},{id:`secrets`,name:`Dark web`,boostArea:null,reveal:{kind:`secretsEarned`,min:1}}],Sr=[`Kilo-what?`,`Mega bite`,`Giga-what now`,`Tera-fying`,`Peta-fied`,`Exa-ggerated`,`Zetta slow`,`Yotta be kidding me`,`Ronna-way process`,`Quetta while`],Cr=[1,3,6,8,K.length],wr=[{arrayStepGain:.02},{arrayStepGain:.03},{lakeSpeed:.05},{lakeSpeed:.05},{syncedBitrate:!0}],Tr=e=>`${Math.round(e*1e3)/10}%`,Er=({arrayStepGain:e,lakeSpeed:t,syncedBitrate:n})=>{let r=[],i=[];return e&&(r.push(`Disk step ${Tr(e)}`),i.push(`Disk steps close ${Tr(e)} of the gap (was 1%)`)),t&&(r.push(`Lake speed +${Tr(t)}`),i.push(`Every Data Lake +${Tr(t)} of pool Bandwidth`)),n&&(r.push(`One Upgrade does both`),i.push(`Bitrate always matches Capacity`)),{shortBonus:r.join(`, `),bonus:i.join(`. `),rewardReplaces:e?`diskStep`:null,details:[e&&`Disk steps are the size steps inside a pool that have no Flush Pool upgrade yet; each closes part of its gap to 1.0.`,n&&`There is no separate Upgrade Bitrate; every Upgrade raises both.`].filter(Boolean).join(` `)||null}},Dr=`buyMaxRush`,Or=1e3,kr=[10,100,1e3].map(e=>e*8),Ar=.5,jr=1024,Mr={pingDecay:{base:1,combine:`min`},pingTap:{base:5,combine:`max`}},Nr=[2,4],Pr=[22,6],Fr=3e3,Ir=[{id:`helloWorld`,name:`Hello, World`,group:`firstSession`,trigger:`Ping for the first time`,short:`Ping`,shortBonus:`Byte Generator unlocked.`,condition:{kind:`counter`,key:`pings`,min:1}},{id:`itCompiles`,name:`It compiles, ship it`,group:`firstSession`,trigger:`Compile for the first time`,short:`Compile`,shortBonus:`Starts automatic bit production`,condition:{kind:`byteCreated`}},{id:`pingOfDeath`,details:`Counts every Ping you have ever made, across Purges and Reboots.`,name:`Ping of Death`,group:`firstSession`,trigger:`Ping 256 times`,short:`Ping ×256`,shortBonus:`Ping bonus lasts 2× as long`,bonus:`Ping bonus fades ${Ar}%/s (was 1%/s)`,effect:{kind:`pingDecay`,value:Ar},condition:{kind:`counter`,key:`pings`,min:256}},{id:`pressAnyKey`,name:`Press any key`,group:`firstSession`,trigger:`Ping ${jr} times`,short:`Ping ×${jr}`,shortBonus:`Each Ping +10%`,bonus:`Each Ping adds 10% bonus (was 5%)`,effect:{kind:`pingTap`,value:10},condition:{kind:`counter`,key:`pings`,min:jr}},...kr.map((e,t)=>({id:`bitrateGain${t+1}`,name:[`Baud to the bone`,`Bit by bit`,`Full throttle`][t],group:`firstSession`,trigger:`Reach ${e/8} B Capacity`,short:`${e/8} B Capacity`,shortBonus:`Bitrate ×2`,bonus:t===2?`Bitrate ×2 (full pace)`:`Bitrate ×2`,...t===2?{details:`Full pace: Bitrate = √Capacity in B/s.`}:{},condition:{kind:`introCapacity`,minBits:e}})),{id:br,name:`A round thousand`,group:`firstSession`,trigger:`Reach 1 KB Data Stream capacity`,short:`1 KB Capacity`,shortBonus:`Unlocks Storage Pools`,condition:{kind:`storagePoolMilestone`}},...[[`foundrySprint`,`Steady Does It`,`Apply 1× and let a Storage Pool fill`,`Fill Staging at 1×`,`1 hour`,`Apply 1× on a pool or the Data Stream and wait for an affected pool’s Staging to fill. No benchmark needed.`],[`foundrySlowWins`,`Quick Start`,`Apply a faster speed and reach 25% Staging`,`Reach 25% at a faster speed`,`10 minutes`,`After Steady Does It, apply a speed above 1× while Staging is below a quarter. Let an affected pool reach 25%.`],[`foundryHandoff`,`Local Control`,`Try a different speed in a TB+ pool`,`Use a different speed in a TB+ pool`,`1 minute`,`After Quick Start, apply a speed different from the Data Stream in a TB or larger pool. Let it reach full at 1× or 25% at a faster speed.`]].map(([e,t,n,r,i,a])=>({id:e,name:t,trigger:n,short:r,details:a,group:`foundrySpeed`,shortBonus:`Speed cooldown ${i}`,bonus:`Foundry speed cooldown: ${i}`,condition:{kind:`counter`,key:e,min:1},...e===`foundryHandoff`?{reveal:{kind:`foundrySpeedUnlocked`,min:4}}:{}})),...Cr.map((e,t)=>({id:`reclaim${t+1}`,name:[`Flush with success`,`Garbage, collected`,`Marie Kondo'd`,`Swamp drained`,`The Great Flushening`][t],group:`foundry`,trigger:e===1?`Flush a Storage pool for the first time`:t===Cr.length-1?`Flush every Storage pool at least once`:`Flush ${e} different Storage pools`,short:e===1?`Flush a pool`:t===Cr.length-1?`Flush every pool`:`Flush ${e} pools`,...Er(wr[t]),condition:{kind:`poolsCompacted`,min:e}})),...K.map((e,t)=>({id:`tier${String(t+1).padStart(2,`0`)}Bought`,name:Sr[t],group:`tierLadder`,trigger:`Buy your first ${e.name}`,short:`Buy ${e.symbol}`,...t===0&&{shortBonus:`+0.1 per-level multiplier`,bonus:`Per-level multiplier ×${1 .toFixed(1)} → ×${1.1.toFixed(1)}`},condition:{kind:`tierPurchased`,tierId:e.id}})),{id:`quettaSpent`,details:`You must click Restage yourself; Auto Restage does not count. Afterwards Quettabytes arrive 1 every 10 s at 1 completed level, every 5 s at 10, every 3.33 s at 100.`,name:`Quetta broke`,group:`tierLadder`,trigger:`Restage while holding 0 Quettabytes`,short:`Restage at 0 QB`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},shortBonus:`QB credited without balance`,bonus:`Quettabytes credited regardless of balance`,condition:{kind:`counter`,key:`emptyRestages`,min:1}},{id:`mooresLaw`,name:`Moore's Law`,group:`earlyFactory`,trigger:`Scale Up twice within 18 seconds of play`,short:`Scale Up ×2 in 18 s`,reveal:{kind:`anyOf`,conditions:[{kind:`scaleUpRevealed`},{kind:`achievementEarned`,id:`mooresLaw`}]},condition:{kind:`counter`,key:`quickScaleUps`,min:1}},{id:`tickTock`,name:`Tick tock`,group:`earlyFactory`,trigger:`Buy your first Accelerate level`,short:`Accelerate 1`,condition:{kind:`clockSpeedLevel`,min:1}},{id:`megahertzMyth`,name:`Megahertz myth`,group:`earlyFactory`,trigger:`Reach Accelerate level 10`,short:`Accelerate 10`,shortBonus:`Accelerate starts at 10 B`,bonus:`Accelerate starts at 10 B instead of 1,000 B.`,condition:{kind:`clockSpeedLevel`,min:10}},{id:`warrantyVoid`,name:`Warranty void`,group:`earlyFactory`,trigger:`Overclock for the first time`,short:`Overclock`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},condition:{kind:`overclocked`}},{id:Dr,details:`Any button on any screen works, as long as all ten clicks are on the same one. Automation does not count, and clicking a different button in between starts the count over. Buy max makes each purchase buy every affordable level.`,name:`Click fast, buy max`,group:`earlyFactory`,trigger:`Click one button 10× within 1 second`,short:`Click ×10 in 1 s`,shortBonus:`Unlocks Buy max`,bonus:`Unlocks Buy max (Firmware → Prestige)`,progressLabel:`Best`,condition:{kind:`anyOf`,conditions:[{kind:`counter`,key:`maxRapidClicks`,min:10},{kind:`legacyBuyMax`}]}},...vr.map((e,t)=>({id:`levelPower${t+1}`,name:[`High five`,`Five alive`,`Take five`,`The Fifth Element`,`Jackson 5`,`Six pack`,`Lucky seven`,`Eight is enough`,`Cloud nine`,`Perfect ten`][t],group:`levelPower`,trigger:`Complete ${_r(e)} levels on ${K[e-1].name}`,short:`${K[e-1].symbol} level ${_r(e)}`,shortBonus:`+${dr} per-level multiplier`,bonus:`Per-level multiplier +${dr} (×${yr} with all ten)`,condition:{kind:`tierLevel`,tierId:K[e-1].id,min:_r(e)+1}})),{id:`overclockStep1`,name:`Patient Overclock`,group:`overclockStep`,short:`First Overclock at 6+`,shortBonus:`Overclock step −1`,trigger:`First Overclock of a Purge at 6+ levels`,bonus:`Overclock step +4 → +3`,details:`Levels are completed last-tier levels. The Overclock step is how many more completed levels each later Overclock needs than the one before.`,condition:{kind:`counter`,key:`maxFirstOverclock`,min:6}},{id:`overclockStep2`,name:`Overclock fast`,group:`overclockStep`,short:`Purge with ≤10 Scale Ups per Overclock`,shortBonus:`Overclock step −1`,trigger:`Purge with ≤10 Scale Ups per Overclock`,bonus:`Overclock step +3 → +2`,details:`After earning Patient Overclock, reach Overclock readiness and Purge. The Scale Up counter must stay at 10 or less in each stretch, including the stretch before Purge. Each Overclock starts a new count. Scale Up Head Start counts; Accelerate is allowed.`,condition:{kind:`counter`,key:`acceleratelessOverclocks`,min:1}},{id:`overclockStep3`,name:`Beyond Googol`,group:`overclockStep`,short:`DeGoogol, Overclock at 12+`,shortBonus:`Overclock step −1`,trigger:`After DeGoogol, Overclock at 12+ levels`,bonus:`Overclock step +2 → +1`,details:`Counts only after Overclock fast. Levels are completed last-tier levels.`,condition:{kind:`counter`,key:`overflowDeepOverclock`,min:1}},{id:`powerUser`,name:`Power user`,group:`power`,trigger:`Unlock Power (find it under the Data tab)`,short:`Unlock Power`,condition:{kind:`powerPageUnlocked`}},{id:`batteriesIncluded`,name:`Batteries included`,group:`power`,trigger:`Build your first Battery`,short:`First Battery`,condition:{kind:`computeEntityBuilt`,fromIndex:1}},{id:`turboButton`,name:`Turbo button`,group:`power`,trigger:`Activate your first Turbo Boost`,short:`First Turbo`,condition:{kind:`counter`,key:`turboBoosts`,min:1}},{id:`stackOverflow`,name:`Stack Overflow`,group:`power`,trigger:`Stack a Boost to its maximum`,short:`Max Boost stack`,condition:{kind:`counter`,key:`maxBoostStack`,min:1}},{id:`coldFusion`,name:`Cold fusion`,group:`power`,trigger:`Build your first Fusion`,short:`First Fusion`,condition:{kind:`computeEntityBuilt`,fromIndex:9}},{id:`justGoogolIt`,name:`Just Googol it`,group:`firstPurge`,trigger:`Reach 1 Googol Bytes`,short:`1 Googol Bytes`,reveal:{kind:`storageUnlocked`},condition:{kind:`googolReached`}},{id:`remindMeLater`,name:`Remind me later`,group:`secrets`,secret:!0,trigger:`Leave a Purge pending for over 1 hour of play`,short:`Purge pending >1 h`,shortBonus:`A snooze button for your snooze button`,condition:{kind:`purgeWait`}},{id:`nap`,name:`Nap`,group:`firstPurge`,trigger:`Stay away for 4 hours in one go`,short:`4 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:4}},{id:`siesta`,name:`Siesta`,group:`firstPurge`,trigger:`Stay away for 8 hours in one go`,short:`8 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:8}},{id:`sweetDreams`,name:`Sweet Dreams`,group:`firstPurge`,trigger:`Stay away for 16 hours in one go`,short:`16 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:16}},{id:`hibernate`,name:`Hibernate`,group:`firstPurge`,trigger:`Stay away for 24 hours in one go`,short:`24 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:24}},{id:`startAllOver`,name:`Wait, do I start all over?`,group:`firstPurge`,trigger:`Purge for the first time`,short:`Purge`,condition:{kind:`lifetimePurges`,min:1}},{id:`tenTypes`,name:`There are 10 types of people`,group:`firstPurge`,trigger:`Purge at least 2 times`,short:`Purge ×2`,condition:{kind:`lifetimePurges`,min:2}},{id:`scriptKiddie`,name:`Script kiddie`,group:`firstPurge`,trigger:`Unlock your first autobuyer`,short:`First autobuyer`,condition:{kind:`autobuyers`,mode:`any`}},{id:`jumpTheQueue`,name:`Jump the Queue`,group:`firstPurge`,reveal:{kind:`autobuyers`,mode:`any`},short:`Start 3 tiers ahead of autobuyers`,trigger:`Start 3 tiers ahead of a lower autobuyer`,details:`Your chosen tier must have zero owned units and an unlocked autobuyer. A lower tier must own units and have an enabled autobuyer that can afford its next purchase from the same Bits balance before you buy. The current Buy mode decides whether it needs one unit or the rest of a level. Each tier counts once, across resets. Afterwards tier autobuyers prioritize tiers with zero owned units, in KB → QB order within each group.`,shortBonus:`Autobuyers start empty tiers first`,bonus:`Autobuyers fill empty tiers first`,condition:{kind:`queueJumpTiers`,min:3}},{id:`hex10`,name:`0x10`,group:`firstPurge`,trigger:`Purge at least 16 times`,short:`Purge ×16`,shortBonus:`Purge Dividend level 1, free`,bonus:`Unlocks a 10% Purge Dividend`,condition:{kind:`lifetimePurges`,min:16}},{id:`cronJob`,name:`Cron job`,group:`firstPurge`,trigger:`Unlock every tier autobuyer`,short:`All autobuyers`,condition:{kind:`autobuyers`,mode:`all`}},{id:`noHands`,name:`Look ma, no hands`,group:`secrets`,secret:!0,trigger:`Purge with no manual tier purchase`,short:`Hands-free Purge`,shortBonus:`A round of applause. No hands involved.`,condition:{kind:`counter`,key:`handsFreePurges`,min:1}},{id:`stillClicker`,name:`Oh, it's still a clicker game!`,group:`secrets`,secret:!0,trigger:`Ping while every tier autobuyer is unlocked`,short:`Ping, all automated`,shortBonus:`A mouse click, signed by the mouse`,condition:{kind:`counter`,key:`automatedPings`,min:1}},{id:`lossless`,name:`Lossless`,group:`latePurge`,trigger:`Buy your first Compression level`,short:`Compression 1`,condition:{kind:`doublePpLevel`,min:1}},{id:`middleOut`,name:`Middle-out`,group:`latePurge`,trigger:`Reach Compression level 5`,short:`Compression 5`,condition:{kind:`doublePpLevel`,min:5}},{id:`zipBomb`,name:`Zip bomb`,group:`latePurge`,trigger:`Compress until 1 power earns 1 PP`,short:`1 power per PP`,condition:{kind:`onePowerPerPp`}},{id:`howHardCanItBe`,name:`How hard can it be?`,group:`factoryChallenges`,trigger:`Enter your first challenge`,short:`Enter a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`entered`}},{id:`altF4`,name:`Alt+F4`,group:`factoryChallenges`,trigger:`Exit a challenge`,short:`Exit a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`exited`}},{id:`f1ForHelp`,name:`F1 for help`,group:`factoryChallenges`,trigger:`Complete F1`,short:`Complete F1`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F1`}},{id:`f5f5f5`,name:`F5 F5 F5`,group:`factoryChallenges`,trigger:`Survive three refreshes in one F5 run`,short:`3 refreshes in F5`,condition:{kind:`challengeMilestone`,check:`runRefreshes`,min:3}},{id:`outOfMemory`,name:`Out of memory`,group:`factoryChallenges`,trigger:`Complete F8`,short:`Complete F8`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F8`}},{id:`blueScreen`,name:`Blue Screen`,group:`factoryChallenges`,trigger:`Lose a cycle to Bit Rot in F9`,short:`Bit Rot restart`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`bitRotLoss`}},{id:`functionRow`,name:`Function row`,group:`factoryChallenges`,trigger:`Complete F1–F12`,short:`Complete F1–F12`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedRange`,from:1,to:12}},{id:`f13Exists`,name:`F13 exists, apparently`,group:`factoryChallenges`,trigger:`Complete any challenge past F12`,short:`Complete F13+`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedAbove`,number:12}},{id:`brokenPencil`,name:`Broken Pencil`,group:`factoryChallenges`,trigger:`Win a Factory challenge you have already beaten`,short:`Win a repeated Factory challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`counter`,key:`factoryChallengeRepeatWin`,min:1}},{id:`whileTrue`,name:`while (true)`,group:`latePurge`,trigger:`Run Auto-Purge at a 1 second interval`,short:`Auto-Purge 1 s`,condition:{kind:`fastAutoPurge`}},{id:`notABug`,name:`It's not a bug, it's a feature`,group:`latePurge`,trigger:`Pass 1 Googol Bytes in Overflow mode`,short:`Googol in Overflow`,reveal:{kind:`fastAutoPurge`},condition:{kind:`overflowPastGoogol`}},{id:`bit64`,name:`64-bit upgrade`,group:`latePurge`,trigger:`Purge at least 64 times`,short:`Purge ×64`,condition:{kind:`lifetimePurges`,min:64}},{id:`devOps`,name:`DevOps`,group:`latePurge`,trigger:`Unlock every global automation`,short:`Unlock every automation`,condition:{kind:`allGlobalAutomations`}},{id:`someoneElsesComputer`,name:`The cloud is just someone else's computer`,group:`latePurge`,trigger:`Buy your first Supercloud`,short:`First Supercloud`,reveal:{kind:`computeFlopsPageUnlocked`},condition:{kind:`superCloudOwned`}},{id:`offAndOn`,name:`Have you tried turning it off and on again?`,group:`reboot`,trigger:`Reboot for the first time`,short:`Reboot`,condition:{kind:`eraCount`,min:1}},{id:`rmRf`,name:`rm -rf`,group:`reboot`,trigger:`Reformat the Byte Foundry`,short:`Reformat Foundry`,condition:{kind:`counter`,key:`reformats`,min:1}},{id:`broadband`,name:`Broadband`,group:`reboot`,trigger:`Reformat the Byte Foundry 5 times`,short:`Reformat Foundry ×5`,condition:{kind:`counter`,key:`reformats`,min:5}},{id:`kernelPanic`,name:`Kernel panic`,group:`secrets`,secret:!0,trigger:`Reboot twice within an hour of play`,short:`Reboot ×2 in 1 h`,shortBonus:`A rubber duck in crisis counselling`,condition:{kind:`counter`,key:`quickReboots`,min:1}},{id:`blinkOfAnEye`,name:`Blink of an eye`,group:`secrets`,secret:!0,short:`Upgrade any autobuyer to 100 ms or less`,shortBonus:`A photo of your eyelids, from the inside`,condition:{kind:`counter`,key:`fastAutobuyerUpgrade`,min:1}},{id:`selfDestructMessage`,name:`This message will self-destruct in 5 seconds`,group:`secrets`,secret:!0,short:`Set achievement notifications to 5 seconds`,shortBonus:`A receipt that’s already ash`,condition:{kind:`counter`,key:`selfDestructMessage`,min:1}},{id:`titleDeed`,name:`Title Deed`,group:`secrets`,secret:!0,short:`Expand a title to read its description`,shortBonus:`A deed to one square pixel`,condition:{kind:`counter`,key:`titleDescriptionOpened`,min:1}},{id:`feelingWacky`,name:`Im feeling wacky`,group:`secrets`,secret:!0,short:`Jump to the first Manual search result`,shortBonus:`A search engine with no brakes`,condition:{kind:`counter`,key:`manualLuckySearch`,min:1}},{id:`bitsOrBytes`,name:`2B || ~2b?`,group:`secrets`,secret:!0,short:`Select both Buy modes`,shortBonus:`A bit part in Hamlet.`,unlockFlavor:`That’s the question.`,condition:{kind:`counter`,key:`buyModesTried`,min:3}},{id:`loremIpsum`,name:`Lorem Ipsum`,group:`secrets`,secret:!0,short:`Find the filler text in the Manual`,shortBonus:`Placeholder reward goes here`,condition:{kind:`counter`,key:`manualPlaceholderOpened`,min:1}},{id:`writeThatDown`,name:`Write that down!`,group:`secrets`,secret:!0,short:`Make a local backup of your progress`,shortBonus:`A pen with unlimited undo`,condition:{kind:`counter`,key:`manualBackupMade`,min:1}},{id:`rtfm`,name:`RTFM`,group:`secrets`,secret:!0,trigger:`Open the Manual from an achievement`,short:`Tap an achievement ⓘ`,shortBonus:`A bookmark for the page you won’t read`,condition:{kind:`counter`,key:`manualLinks`,min:1}},{id:`darkModeEnjoyer`,name:`Dark mode enjoyer`,group:`secrets`,secret:!0,trigger:`Switch the theme 10 times in one session`,short:`Switch theme 10× in a session`,shortBonus:`Sunglasses for your monitor`,condition:{kind:`counter`,key:`themeSwitches`,min:10}},{id:`notFound`,name:`404 Not Found`,group:`secrets`,secret:!0,short:`Open the onion address on the Dark Web`,shortBonus:`An onion with no forwarding address`,condition:{kind:`counter`,key:`darkWebAddressTapped`,min:1}},{id:`theCodeIsALie`,name:`The Code Is a Lie`,group:`secrets`,secret:!0,short:`Tap Cheat Codes in the Manual`,shortBonus:`A slice of cake that isn’t there`,condition:{kind:`counter`,key:`manualCheatCodesOpened`,min:1}},{id:`ctrlAltDel`,name:`Ctrl+Alt+Del`,group:`secrets`,secret:!0,short:`Open the Task Manager`,shortBonus:`One spare Ctrl key. Still no Esc.`,condition:{kind:`counter`,key:`taskManagerOpened`,min:1}},{id:`agreeToTerms`,name:`I have read and agree to the Terms`,group:`secrets`,secret:!0,trigger:`Open the Terms and return within ${Fr/1e3} s`,short:`Skim the Terms in ${Fr/1e3} s`,shortBonus:`A diploma in not reading the fine print`,condition:{kind:`counter`,key:`termsSkimmed`,min:1}},{id:`areYouSure`,name:`Are you sure? [y/N]`,group:`secrets`,secret:!0,short:`Cancel a confirmation`,shortBonus:`A trophy for almost doing something`,condition:{kind:`counter`,key:`confirmCancels`,min:1}},{id:`paymentRequired`,name:`402 Payment Required`,group:`secrets`,secret:!0,trigger:`Tap an unaffordable Buy 10 times in a session`,short:`Tap 10× on a Buy you can't afford`,shortBonus:`A coupon for one free declined payment`,condition:{kind:`counter`,key:`unaffordableTaps`,min:10}},{id:`nightOwl`,name:`Night owl`,group:`secrets`,secret:!0,trigger:`Play between ${Nr[0]} and ${Nr[1]} AM`,short:`Play at ${Nr[0]}–${Nr[1]} AM`,shortBonus:`A mug of imaginary coffee`,condition:{kind:`counter`,key:`nightOwl`,min:1}},{id:`flashbang`,name:`Flashbang`,group:`secrets`,secret:!0,trigger:`Switch to the light theme between ${Pr[0]}:00 and ${Pr[1]}:00`,short:`Go light theme at night`,shortBonus:`An apology from the colour white`,condition:{kind:`counter`,key:`flashbang`,min:1}},{id:`webCrawler`,name:`Web crawler`,group:`secrets`,secret:!0,trigger:`Visit every page in the menu in one session`,short:`Visit every page in a session`,shortBonus:`A tiny pair of shoes. You need four.`,condition:{kind:`counter`,key:`webCrawler`,min:1}},{id:`onionRouting`,name:`Onion routing`,group:`secrets`,secret:!0,trigger:`Earn 10 other secret achievements`,short:`Peel 10 secret layers`,shortBonus:`An onion that refuses to identify itself`,condition:{kind:`secretsEarned`,min:10}},{id:`upsideDownMonitor`,name:`Why is my monitor upside down?`,group:`secrets`,secret:!0,short:`Keep the Factory upside down for 10 seconds`,shortBonus:`A gravity-defying warranty.`,unlockFlavor:`Nothing wrong with the hardware. It’s the software that flipped.`,invertToast:!0,condition:{kind:`counter`,key:`factoryUpsideDown`,min:1}},{id:`pandorasBox`,name:`Pandora’s Box`,group:`secrets`,secret:!0,short:`Open your first Dark Web leak`,shortBonus:`A box with no undo button.`,unlockFlavor:`The FBI would like to know your location.`,condition:{kind:`counter`,key:`firstDarkWebLeakOpened`,min:1}},{id:`tearOne`,name:`Tear One`,group:`secrets`,secret:!0,trigger:`Open 3 different leak details in one visit`,short:`Read three discovered leaks in one visit`,shortBonus:`One tissue, end-to-end encrypted.`,unlockFlavor:`Peel back enough layers and even incognito can’t hide the tears.`,condition:{kind:`counter`,key:`darkWebLeaksRead`,min:3}},{id:`popcorn`,name:`Popcorn`,group:`reboot`,trigger:`Earn 100 Kernels in total`,short:`100 Kernels`,condition:{kind:`kernelsEarned`,min:100}}].map(e=>({secret:!1,platformDependent:!1,progressLabel:null,details:null,trigger:null,bonus:null,rewardReplaces:null,effect:null,short:null,shortBonus:null,reveal:void 0,...e})),Lr=[{id:`ping`,name:`Ping`,members:[`helloWorld`,`pingOfDeath`,`pressAnyKey`]},{id:`bitrateGain`,name:`Bitrate gain`,members:kr.map((e,t)=>`bitrateGain${t+1}`)},{id:`poolReset`,name:`Reclamation`,members:Cr.map((e,t)=>`reclaim${t+1}`)},{id:`tierBought`,name:`First purchase`,members:K.map((e,t)=>`tier${String(t+1).padStart(2,`0`)}Bought`)},{id:`accelerate`,name:`Accelerate`,members:[`tickTock`,`megahertzMyth`]},{id:`levelPower`,name:`Level power`,members:vr.map((e,t)=>`levelPower${t+1}`)},{id:`overclockStep`,name:`Overclock step`,members:[`overclockStep1`,`overclockStep2`,`overclockStep3`]}],Rr=Object.fromEntries(Lr.flatMap(e=>e.members.map((t,n)=>[t,{...e,level:n+1}]))),zr=Object.fromEntries(Ir.map(e=>[e.id,e])),Br=1024,Vr=1e3,Hr=1e3,Ur=8*Hr**2/10,Wr=(e=1)=>({startBits:8,endBits:.8*Hr**(Math.max(1,Math.floor(Number(e)||1))+1)}),Gr=.5,Kr=.9,qr=8*Vr,Jr=8e3,Yr=Ur,Xr=[{inputField:`computeCores`,outputField:`computeNodes`,autoFlagField:`autoMergeCoresIntoNode`,timerField:`computeCoresMergeRemainingSeconds`,label:`Cells→Batteries`},{inputField:`computeNodes`,outputField:`computeClusters`,autoFlagField:`autoMergeNodesIntoCluster`,timerField:`computeNodesMergeRemainingSeconds`,label:`Batteries→Packs`},{inputField:`computeClusters`,outputField:`computeNetworks`,autoFlagField:`autoMergeClustersIntoNetwork`,timerField:`computeClustersMergeRemainingSeconds`,label:`Packs→Banks`},{inputField:`computeNetworks`,outputField:`computeGrids`,autoFlagField:`autoMergeNetworksIntoGrid`,timerField:`computeNetworksMergeRemainingSeconds`,label:`Banks→Generators`},{inputField:`computeGrids`,outputField:`computeFabrics`,autoFlagField:`autoMergeGridsIntoFabric`,timerField:`computeGridsMergeRemainingSeconds`,label:`Generators→Turbines`},{inputField:`computeFabrics`,outputField:`computeClouds`,autoFlagField:`autoMergeFabricsIntoCloud`,timerField:`computeFabricsMergeRemainingSeconds`,label:`Turbines→Plants`},{inputField:`computeClouds`,outputField:`computeDatacenters`,autoFlagField:`autoMergeCloudsIntoDatacenter`,timerField:`computeCloudsMergeRemainingSeconds`,label:`Plants→Grids`},{inputField:`computeDatacenters`,outputField:`computeSupercomputers`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,timerField:`computeDatacentersMergeRemainingSeconds`,label:`Grids→Reactors`},{inputField:`computeSupercomputers`,outputField:`computeMegacomputers`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,timerField:`computeSupercomputersMergeRemainingSeconds`,label:`Reactors→Fusions`}],Zr={burst:{multiplier:20,durationSeconds:600,poolBonusPercent:200},standard:{multiplier:5,durationSeconds:3600,poolBonusPercent:50},sustain:{multiplier:2,durationSeconds:36e3,poolBonusPercent:10}},Qr=`sustain`,$r=[`Cell`,`Battery`,`Pack`,`Bank`,`Generator`,`Turbine`,`Plant`,`Grid`,`Reactor`,`Fusion`],ei=[`Cells`,`Batteries`,`Packs`,`Banks`,`Generators`,`Turbines`,`Plants`,`Grids`,`Reactors`,`Fusions`],ti=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],ni=[1,10,100],ri=[9,9,9],ii=1e3,ai=[ii,1e4,1e5],oi=[...ni,...ai],si=[`KB`,`MB`,`GB`,`TB`,`PB`,`EB`,`ZB`,`YB`,`RB`,`QB`],ci=10*ni.length,li=[1,10,100,1e3],ui=.5,di=86400,fi=14400,pi=14400,mi=[4,40,400,4e3,4e4],hi=2e3,gi=1024,_i=.1,vi=.01,yi=.1,bi=Math.floor(Math.log2(gi)),xi=.9,Si=.01,Ci={speedUp:8,scaleUp:16,restage:32,overclock:64,purge:128},wi={speedUp:{baseCost:8,baseSeconds:1},scaleUp:{baseCost:16,baseSeconds:64},restage:{baseCost:32,baseSeconds:128},overclock:{baseCost:32,baseSeconds:256},purge:{baseCost:64,baseSeconds:1024}},Ti={baseCost:100,baseSeconds:16},Ei=.01,Di=1e3,Oi=.1,ki=.01,Ai=.01,ji=.1,Mi=1e3,Ni=1e30,Pi=1e-4,Fi=[{id:`flop01`,name:`Cores`,outputLabel:`KFlops`,symbol:`KF`,baseCostPP:1e3,boostsTierId:`tier01`},{id:`flop02`,name:`Chips`,outputLabel:`MFlops`,symbol:`MF`,baseCostPP:1e6,boostsTierId:`tier02`},{id:`flop03`,name:`Servers`,outputLabel:`GFlops`,symbol:`GF`,baseCostPP:1e9,boostsTierId:`tier03`},{id:`flop04`,name:`Racks`,outputLabel:`TFlops`,symbol:`TF`,baseCostPP:1e12,boostsTierId:`tier04`},{id:`flop05`,name:`Pods`,outputLabel:`PFlops`,symbol:`PF`,baseCostPP:1e15,boostsTierId:`tier05`},{id:`flop06`,name:`Clusters`,outputLabel:`EFlops`,symbol:`EF`,baseCostPP:1e18,boostsTierId:`tier06`},{id:`flop07`,name:`Datacenters`,outputLabel:`ZFlops`,symbol:`ZF`,baseCostPP:1e21,boostsTierId:`tier07`},{id:`flop08`,name:`Regions`,outputLabel:`YFlops`,symbol:`YF`,baseCostPP:1e24,boostsTierId:`tier08`},{id:`flop09`,name:`Clouds`,outputLabel:`RFlops`,symbol:`RF`,baseCostPP:1e27,boostsTierId:`tier09`},{id:`flop10`,name:`Superclouds`,outputLabel:`QFlops`,symbol:`QF`,baseCostPP:1e30,boostsTierId:`tier10`}],Ii=Object.assign(Object.create(null),Object.fromEntries(Fi.map(e=>[e.id,e]))),Li=Object.assign(Object.create(null),Object.fromEntries(Fi.map((e,t)=>[e.id,t]))),Ri=Hn,zi=[0,10,60,600,3600,21600,86400],Bi=[0,1.5,2,5,10,100],Vi=1e-5,Hi=[{id:`hyperscalerEfficiency`,levelField:`hyperscalerEfficiencyLevel`,costBase:1,costGrowth:10,maxLevel:10},{id:`eonAmplifier`,levelField:`eonAmplifierLevel`,costBase:10,costGrowth:10,maxLevel:9}],Ui=Object.assign(Object.create(null),Object.fromEntries(Hi.map(e=>[e.id,e]))),Wi=(...e)=>t=>t.theme.game?W(...e):null,Gi={light:{frame:14,white:20},dark:{frame:10,white:4}},Ki=Wi`
  border: ${e=>e.theme.game.frameWidth??`1.5px`} solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
  border-radius: ${e=>e.theme.game.corner??e.theme.radius.lg};
  background-image: ${e=>e.theme.game.edge?`${e.theme.game.edge}, `:``}linear-gradient(
    to bottom,
    ${e=>e.theme.game.gloss?`color-mix(in srgb, ${e.theme.game.frame} ${Gi[e.theme.mode].frame}%, color-mix(in srgb, white ${Gi[e.theme.mode].white}%, transparent)), transparent 1.4rem`:`color-mix(in srgb, ${e.theme.game.frame} 9%, transparent), transparent 2.5rem`}
  );
  ${e=>e.theme.game.edge&&`background-size: 100% 2px, auto; background-repeat: no-repeat;`}
  box-shadow:
    inset 0 1px 0 ${e=>e.theme.game.bevelHigh},
    inset 0 -2px 0 ${e=>e.theme.game.bevelLow},
    0 4px 14px ${e=>e.theme.game.depth};
`,qi=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),Ji=t(((e,t)=>{t.exports=qi()})),q=Ji(),Yi={primary:`accent`,success:`good`,prestige:`warn`,info:`info`,smart:`violet`,neutral:`textMuted`,ghost:`textMuted`,danger:`danger`,plain:`text`},Xi=({variant:e,color:t,theme:n,disabled:r})=>{let i=e&&Yi[e];return i?r?n.color.disabled:n.color[i]:t},Zi={white:`255, 255, 255`,darkgrey:`169, 169, 169`},Qi=e=>{let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n,16);return`${r>>16&255}, ${r>>8&255}, ${r&255}`},$i=e=>e?e.startsWith(`#`)?Qi(e):Zi[e]??`255, 255, 255`:`255, 255, 255`,ea=Nn`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: 0 0 8px 2px rgba(var(--glow-rgb), 0.55); }
`,ta=Nn`
  0%, 100% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 10px 2px rgba(var(--glow-rgb), 0.6); }
`,na=Wi`
  --game-bevel: inset 0 1px 0 ${e=>e.theme.game.bevelHigh};
  --game-ledge: color-mix(in srgb, ${e=>Xi(e)??e.theme.color.borderStrong} 45%, ${e=>e.theme.game.depth});
  border-width: 2px;
  border-radius: ${e=>e.theme.game.corner??`9px`};
  background-image: ${e=>e.$progress==null&&e.$secondaryProgress==null?`linear-gradient(to bottom, ${e.theme.game.bevelHigh}, transparent 60%)`:null};
  box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge);
  animation: ${e=>e.$pulse&&!e.disabled?W`${ta} 1.8s ease-in-out infinite`:`none`};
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
`,ra=e=>Math.min(100,Math.max(0,e??0)),ia=({disabled:e,$progress:t,$secondaryProgress:n,$progressColor:r,$secondaryProgressColor:i,theme:a})=>{if(t==null&&n==null)return null;let o=r??a.color.good,s=i??a.color.warn,c=e?`20`:`61`,l=e?`20`:`52`;return W`
    background: linear-gradient(
      to right,
      ${o}${c} 0%,
      ${o}${c} var(--fill-start, 0%),
      ${s}${l} var(--fill-start, 0%),
      ${s}${l} var(--fill-end, 0%),
      transparent var(--fill-end, 0%),
      transparent 100%
    ), ${a.color.surfaceSunken};
  `},aa=({style:e,$progress:t,$secondaryProgress:n})=>{if(t==null&&n==null)return{style:e};let r=ra(t),i=ra(r+(n??0));return{style:{...e,"--fill-start":`${r}%`,"--fill-end":`${i}%`}}},J=G.button.withConfig({shouldForwardProp:e=>e!==`variant`}).attrs(aa)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95em;
  font-weight: 600;
  margin: 0;
  padding: 0.5em 0.9em;
  border-radius: 6px;
  color: ${Xi};
  border: 1.5px solid ${Xi};
  background: ${e=>e.theme.color.surfaceSunken};
  ${ia}
  cursor: ${e=>e.disabled?`not-allowed`:`pointer`};
  --glow-rgb: ${e=>$i(Xi(e))};
  animation: ${e=>e.$pulse&&!e.disabled?W`${ea} 1.8s ease-in-out infinite`:`none`};
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.25);
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid ${Xi};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${na}
`,oa=G.span.attrs({"aria-hidden":!0})`
  flex: 0 0 auto;
`,sa=G.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ca=/^[^\p{L}\p{N}$€£(\[{"'“‘…+\-−×]/u,la=({children:e})=>{let t=Array.isArray(e)?e:[e];if(!t.every(e=>typeof e==`string`||typeof e==`number`))return(0,q.jsx)(sa,{children:e});let n=t.join(``),r=n.indexOf(` `);return r===-1||!ca.test(n)?(0,q.jsx)(sa,{children:n}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(oa,{children:n.slice(0,r+1)}),(0,q.jsx)(sa,{children:n.slice(r+1)})]})},ua=G.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,da=`[aria-modal="true"]:not([data-guide-sheet]), [data-nav-overlay], [data-guide-blocker]`,fa=`[data-achievement-toast]`,pa=[`aria-modal`,`data-guide-sheet`,`data-nav-overlay`,`data-guide-blocker`,`data-achievement-toast`],ma=(e=!1)=>!!document.querySelector(e?da:`${da}, ${fa}`),ha=(e,{ignoreAchievementToasts:t=!1}={})=>{let[n,r]=(0,U.useState)(null);return(0,U.useLayoutEffect)(()=>{if(!e){r(null);return}let n=()=>{let e=ma(t);r(n=>n?.ignoreAchievementToasts===t&&n.blocked===e?n:{ignoreAchievementToasts:t,blocked:e})},i=new MutationObserver(n);return i.observe(document.body,{childList:!0,subtree:!0,attributeFilter:pa}),n(),()=>i.disconnect()},[e,t]),e&&(n?.ignoreAchievementToasts!==t||n.blocked)},ga=12e3,_a=G.aside`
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
`,va=e=>(document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)),ya=()=>document.visibilityState!==`hidden`,ba=(e,t,n,r=!0)=>{let i=(0,U.useRef)(null),[a,o]=(0,U.useState)(null),s=n.join(`,`);return(0,U.useEffect)(()=>{if(i.current?.epoch!==e&&(i.current={epoch:e,ids:new Set(t)}),!r)return;let n=s?s.split(`,`).filter(e=>!i.current.ids.has(e)):[];if(n.length){for(let e of n)i.current.ids.add(e);o(t=>({epoch:e,ids:[...t?.epoch===e?t.ids:[],...n]}))}},[e,t,s,r]),{ids:r&&a?.epoch===e?a.ids.filter(e=>n.includes(e)):[],dismiss:()=>o(null)}},xa=({title:e,summary:t,bottomClearance:n,reserveMeter:r,onOpen:i,onDismiss:a})=>{let[o,s]=(0,U.useState)(!1),[c,l]=(0,U.useState)(!1),u=(0,U.useRef)(a);return(0,U.useEffect)(()=>{u.current=a},[a]),(0,U.useEffect)(()=>{if(o||c)return;let e=setTimeout(()=>u.current(),ga);return()=>clearTimeout(e)},[o,c]),(0,q.jsxs)(_a,{"data-notice-center":!0,"aria-label":`New Factory Challenges`,$bottomClearance:n,$reserveMeter:r,onPointerEnter:e=>{e.pointerType===`mouse`&&s(!0)},onPointerLeave:()=>s(!1),onFocus:()=>l(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||l(!1)},children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`p`,{children:(0,q.jsx)(`strong`,{children:e})}),(0,q.jsx)(`small`,{children:t})]}),(0,q.jsxs)(`div`,{className:`actions`,children:[(0,q.jsx)(`button`,{type:`button`,onClick:i,children:`View Challenges`}),(0,q.jsx)(`button`,{type:`button`,onClick:a,children:`Dismiss`})]})]})},Sa=({ids:e,eligible:t,...n})=>{let r=(0,U.useSyncExternalStore)(va,ya,()=>!0),i=!!(t&&e.length&&r),a=ha(i),o=i&&!a,s=o?e.map(e=>nr[e]?.codename).filter(Boolean):[],c=e.length===1?`Factory Challenge unlocked`:`${e.length} Factory Challenges unlocked`,l=s.slice(0,2).join(` · `)+(s.length>2?` +${s.length-2} more`:``);return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ua,{"aria-live":`polite`,"aria-atomic":`true`,role:`status`,children:o?`${c}. ${l}`:``}),o&&(0,q.jsx)(xa,{title:c,summary:l,...n},e.join(`,`))]})},Ca={scaleUp:{startCost:10,maxLevel:6},overclock:{startCost:50,maxLevel:10}},wa=(e,t)=>{let n=Object.hasOwn(Ca,e)?Ca[e].maxLevel:0;return Number.isFinite(t)?Math.max(0,Math.min(n,Math.floor(t))):0},Ta=(e,t)=>wa(t,e?.factoryTuning?.[t]),Ea=(e,t)=>{if(!Object.hasOwn(Ca,t))return null;let n=Ca[t],r=Ta(e,t);return r<n.maxLevel?n.startCost*10**r:null},Da=e=>({scaleUp:Ta(e,`scaleUp`),overclock:Ta(e,`overclock`)}),Oa=e=>Number.isFinite(e)&&e>=0,ka=e=>{if(Array.isArray(e.era?.recentPrestiges))return e.era.recentPrestiges.slice(0,10);let t=e.prestigeMuseum?.history;return Array.isArray(t)?t.slice(0,10).map(e=>({kind:`purge`,number:e?.purgeNumber,seconds:null})):[]},Aa=(e,t,n,r)=>[{kind:t,number:n,seconds:Oa(r)?r:null},...ka(e).slice(0,9)],ja=[`restage`,`scaleUp`,`overclock`],Ma=e=>Number.isSafeInteger(e)&&e>=0,Na=e=>Number.isFinite(e)&&e>=0,Pa=(e,t)=>t(e)?e:null,Fa=e=>Math.round(e*100)/100,Ia=e=>Object.fromEntries(ja.map(t=>[t,e(t)])),La=e=>{let t=(Array.isArray(e?.runs)?e.runs:[]).filter(e=>Array.isArray(e)&&Ma(e[0])&&e[0]>0).slice(0,20).map(([e,t])=>[e,Pa(t,Na)]);return{number:Pa(e?.number,Ma),within:Pa(e?.within,Ma),count:Math.max(t.length,Ma(e?.count)?e.count:0),runs:t,...e?.endedEarly===!0?{endedEarly:!0}:{}}},Ra=e=>({purge:Pa(e?.purge,Ma),overclocks:Pa(e?.overclocks,Ma),restages:Pa(e?.restages,Ma),since:Ia(t=>Pa(e?.since?.[t],Na)),open:Ia(t=>e?.open?.[t]===!0&&La(e?.groups?.[t]?.[0]).runs.length>0),groups:Ia(t=>(Array.isArray(e?.groups?.[t])?e.groups[t]:[]).slice(0,10).map(La).filter(e=>e.runs.length>0))}),za=(e,t,{clock:n,startedAt:r,run:i,number:a,within:o})=>{if(i===null)return e;let s=e.groups[t],c=Na(r)&&n>=r?Fa(n-r):null,l=e.open[t]&&s.length>0?s[0]:{count:0,runs:[]},u={number:a,within:o,count:l.count+1,runs:l.runs.length<20?[...l.runs,[i,c]]:l.runs},d=e.open[t]?s.slice(1):s;return{...e,open:{...e.open,[t]:!0},groups:{...e.groups,[t]:[u,...d].slice(0,10)}}},Ba={restage:0,scaleUp:1,overclock:2,cycle:3,abandon:3},Va={scaleUp:`within`,overclock:`number`},Ha=(e,t,{clock:n=0,purge:r=null,scaleUps:i=0,overclocked:a=!1,restaged:o=!1}={})=>{let s=e??Ra(null),c=s.purge??r,l=Ba[t]===Ba.cycle,u=a?s.overclocks:0,d=o?s.restages:0,f=!a&&i===0;t===`restage`?s=za(s,`restage`,{clock:n,startedAt:s.since.restage,run:d===null?null:d+1,number:i+1,within:u===null?null:u+1}):t===`scaleUp`?s=za(s,`scaleUp`,{clock:n,startedAt:s.since.scaleUp??(f?0:null),run:i+1,number:u===null?null:u+1,within:c}):t===`overclock`&&(s=za(s,`overclock`,{clock:n,startedAt:s.since.overclock??(a?null:0),run:u===null?null:u+1,number:c,within:null}));let p=Ba[t],m=l?0:n,h=t!==`abandon`||c===null?s.groups:Ia(e=>s.groups[e].map(t=>Va[e]&&t[Va[e]]===c?{...t,endedEarly:!0}:t));return{...s,groups:h,purge:l?null:c,overclocks:l?0:t===`overclock`&&u!==null?u+1:u,restages:t===`restage`?d===null?null:d+1:0,since:Ia(e=>Ba[e]<=p?m:s.since[e]),open:Ia(e=>Ba[e]<p?!1:s.open[e])}},Ua=e=>(e?.runs??[]).filter(([,e])=>e!==null),Wa=e=>e.length>0?e.reduce((e,t)=>e+t,0)/e.length:null,Ga=(e,t)=>e>0&&t>0?e/t:null,Ka=e=>Wa(Ua(e).map(([,e])=>e)),qa=(e,t)=>{let n=new Map(Ua(t)),r=Ua(e).filter(([e])=>n.has(e)).map(([e,t])=>({number:e,seconds:t,earlierSeconds:n.get(e),ratio:Ga(n.get(e),t)})),i=Wa(r.map(e=>e.seconds)),a=Wa(r.map(e=>e.earlierSeconds));return{runs:r,average:i,earlierAverage:a,ratio:Ga(a,i)}},Ja=e=>Number.isFinite(e)&&e>0?e:0,Ya=e=>Math.min(10,Math.floor(Ja(e))),Xa=(e=0)=>({level:Ya(e),shortest:0,bestAward:0,bestSeconds:0,cycleSeconds:0,progress:0,pending:0}),Za=e=>{if(!e||typeof e!=`object`)return{...Xa(),cycleSeconds:null};let t=Ja(e.shortest),n=Ja(e.bestAward),r=Ja(e.bestSeconds);return{level:Ya(e.level),cycleSeconds:Number.isFinite(e.cycleSeconds)&&e.cycleSeconds>=0?e.cycleSeconds:null,shortest:t&&n&&r?Math.max(.001,Math.min(t,r)):0,bestAward:t&&r?n:0,bestSeconds:t&&n?Math.max(.001,r):0,progress:Ya(e.level)>0&&Number.isFinite(e.progress)&&e.progress>=0&&e.progress<1?e.progress:0,pending:Ya(e.level)?Ja(e.pending):0}},Qa=(e,t,n)=>{let r=Za(e);if(!Ja(t)||!Ja(n))return r;let i=Math.max(.001,n),a=t/i,o=r.bestSeconds?r.bestAward/r.bestSeconds:0,s=a>o||a===o&&t>r.bestAward;return{...r,shortest:r.shortest?Math.min(r.shortest,i):i,bestAward:s?t:r.bestAward,bestSeconds:s?i:r.bestSeconds}},$a=e=>{let t=Ya(e?.level);return t===0||t>=10?null:100**t},eo=e=>{let t=Math.round(e),n=4*2**-52*Math.abs(e);return t-e>0&&t-e<=n?t:Math.floor(e)},to=(e,t=e?.level)=>{let n=e?.shortest??0,r=e?.bestSeconds??0,i=Ya(t)/10;return{amount:r>0?(e.bestAward??0)*(n/r)*i:0,interval:n}},no=(e,t)=>{if(!Ja(t))return e;let n=e.purge?.dividend??Za(null),r=n.cycleSeconds==null?null:n.cycleSeconds+t,{amount:i,interval:a}=to(n);if(!n.level||!Ja(i)||!Ja(a))return r===n.cycleSeconds?e:{...e,purge:{...e.purge,dividend:{...n,cycleSeconds:r}}};let o=t/a,s=n.progress+o,c=Math.floor(s+1e-10),l=Math.max(0,s-c),u=n.pending??0,d=i*n.progress,f=Math.abs(u-d)<=2**-52*16*Math.max(d,u),p=u-d,m=c>0||f?i*l:p+i*s,h=f?i:p+i,g=c>0?eo(h)+(c-1)*eo(i):0;if(!Number.isFinite(g)||!Number.isFinite(m))return e;let _=Math.min(Number.MAX_VALUE,eo(e.purge.points??0)+g);return{...e,purge:{...e.purge,points:_,dividend:{...n,cycleSeconds:r,progress:l,pending:m}}}},ro=(e,t=1)=>100*t**(1-2*Math.min(1,Math.max(0,e))),io=(e,t,n,r,i=1)=>{if(!(n>0&&r>0))return null;let a=Math.max(0,e),o=Math.min(n,t);if(o<=a)return null;if(i===1)return(o-a)/r;let s=2*Math.log(i);return n/r*i**(2*a/n-1)*Math.expm1(s*((o-a)/n))/s},ao=(e,t,n,r,i=1)=>{if(!(t>0&&n>0&&r>0))return 0;let a=Math.max(0,e),o=t-a;if(o<=0)return 0;if(i===1)return Math.min(o,n*r);if(r>=io(a,t,t,n,i))return o;let s=2*Math.log(i);return Math.min(o,Math.log1p(n/t*s*i**(1-2*a/t)*r)/s*t)},Y=e=>Math.max(0,Number.isFinite(e)?e:0),oo=()=>K[K.length-1].id,so=1e-9,co=new Intl.NumberFormat(`en-US`),lo=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:0}),uo=1e4,fo=1e3,po=1+1e-12,mo=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t*po;n>=10&&(n/=10,t+=1),n<1&&(n*=10,--t);let r=Math.floor(n*fo)/fo;return`${Number(r.toFixed(3))}e${t}`},X=e=>{let t=Y(e);return t<uo?co.format(t):mo(t)},ho=1e-9,go=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t;return Math.abs(n-8)>ho?null:`${mo(10**t)} ${zn(Rn)}`},_o=e=>{let t=Math.floor(Y(e)),n=zn(Vn);return t<uo?`${lo.format(t)} ${n}`:go(t)??`${mo(t)} ${n}`},vo=e=>{let t=Math.floor(Y(e)),n=zn(Rn);return t<uo?`${lo.format(t)} ${n}`:`${mo(t)} ${n}`},yo=8e3,bo=e=>{let t=Math.floor(Y(e));if(t<yo)return _o(t);let n=Math.floor(t/8);return n<uo?`${lo.format(n)} B`:`${mo(n)} B`},xo=e=>!!nr[e]&&rr.has(e),Z=e=>{let t=e.challenges?.active;return t&&xo(t)?nr[t]:null},So=(e,t)=>!!e.challenges?.completed?.[t],Co=(e,t)=>Z(e)?.effect===t,wo=(e,t)=>{let n=Z(e);return n?.effect===t?n.automation.key:null},To=(e,t)=>({balance:Math.max(e.balance??0,Y(t.resources?.[Vn])),clock:Math.max(e.clock??0,t.globalTickspeedMultiplier??0),owned:Object.fromEntries(K.map(n=>[n.id,Math.max(e.owned?.[n.id]??0,t.owned?.[n.id]??0)])),purchaseLevels:Object.fromEntries(K.map(n=>[n.id,Math.max(e.purchaseLevels?.[n.id]??1,t.purchaseLevels?.[n.id]??1)]))}),Eo=(e,t,n)=>Z(e)?.levers?.[t]??e.runLevers?.[t]??n,Do=(e,t)=>(wo(e,`halfDuplex`)===t?Yn:1)*Eo(e,`production`,1),Oo=(e,t)=>{let n=Pn[t];if(!n)return n;let r=(wo(e,`premiumTier`)===t?Xn:1)*Eo(e,`costMultiplier`,1);return r===1?n:{...n,baseCost:n.baseCost*r}},ko=e=>Co(e,`addressSpace`)?6:K.length,Ao=e=>K[ko(e)-1],jo=e=>Math.floor(Y(e.challenges?.activeSeconds)/30+1e-9)%2==0,Mo=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(!Z(e))return n;if(wo(e,`clockGated`)===t||wo(e,`dutyCycle`)===t&&!jo(e))return 1;if(wo(e,`daisyChain`)===t){let r=K[(Fn[t]??1)-1];return Math.min(n,e.tickspeedLevels?.[r.id]??1)}return n},No=e=>Z(e)?.goal??8e100,Po=(e,t)=>Jn.find(n=>n.automation.kind===e&&n.automation.key===t&&xo(n.id))??null,Fo=(e,t,n)=>{let r=Po(t,n);return!!r&&!So(e,r.id)},Io=e=>{let t=Y(e);return t===0?1:2+(t-1)*t/2},Lo=e=>{let t=e.purchaseLevels?.[oo()]??1,n=Math.max(0,t-1);return 8+1*Math.floor(n/100)},Ro=(e,t)=>{let n=Fn[e?.id];if(n===void 0)return Io(t);let r=Y(t);if(r<=2)return r+1;let i=r-2,a=Math.floor(i/10),o=i-a*10,s=10*(a*(a-1))/2+a*o;return 3+(n+1)*i+s},zo=(e,t)=>{let n=Math.max(0,t-1);return e.baseCost*10**(Ro(e,n)-1)},Bo=(e,t,n)=>{let r=Math.max(0,Y(e)-Y(t));return Math.max(0,Math.min(Y(n),r))},Vo=e=>!!e.computeFlops?.pageUnlocked||Y(e.purge?.points??0)>=100,Ho=e=>e.computeFlops?.pageUnlocked||Y(e.purge?.points??0)<100?e:{...e,computeFlops:{...e.computeFlops,pageUnlocked:!0}},Uo=(e,t,n)=>{let r=Ii[t];if(!r)return{affordable:0,totalCost:0};let i=Y(e.computeFlops?.owned?.[t]??0),a=Y(e.purge?.points??0);if(a===1/0)return{affordable:n,totalCost:0};let o=0,s=0,c=i;for(;o<n;){let e=Go(r,c);if(a<e)break;a-=e,s+=e,o++,c++}return{affordable:o,totalCost:s}},Wo=(e,t,n)=>r=>{if(t<=0)return r;let i=Ho(r),a=Y(i.computeFlops?.owned?.[e]??0);return{...i,purge:{...i.purge,points:(i.purge?.points??0)-n},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:a+t}}}},Go=(e,t=0)=>{let n=t+1;return zo({baseCost:e.baseCostPP},n)},Ko=(e,t)=>{let n=Ii[t];if(!n)return!1;let r=Go(n,Y(e.computeFlops?.owned?.[t]??0));return Y(e.purge?.points??0)>=r},qo=(e,t,n,r)=>{if(n===1/0)return{affordable:r,totalCost:0};let i=0,a=n,o=t;for(;i<r;){let t=Go(e,o);if(a>=t)a-=t,i++,o++;else break}return{affordable:i,totalCost:n-a}},Jo=(e,t=1)=>n=>{let r=Ii[e];if(!r)return n;let i=Ho(n),a=Y(i.computeFlops?.owned?.[e]??0),{affordable:o,totalCost:s}=qo(r,a,Y(i.purge?.points??0),t);return o===0?n:{...i,purge:{...i.purge,points:i.purge.points-s},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:Y(a+o)}}}},Yo=e=>10**Y(e),Xo=e=>Fi.reduce((t,n,r)=>t+Y(e.computeFlops?.cumulativeBoost?.[n.boostsTierId]??0)*Yo(r),0),Zo=e=>{let t=Y(e.hyperscalerCount??0);return t<=0?0:t*(Pi+Y(e.eonsUpgrades?.hyperscalerEfficiencyLevel??0)*Vi)},Qo=(e,t)=>1+Y(e.computeFlops?.cumulativeBoost?.[t]??0),$o=e=>{let t=Y(e);return t===0?`0 Flops`:`${X(t)} Flops`},es=e=>t=>{if(e<=0)return Ho(t);let n=Ho(t),r=n.computeFlops?.owned??{},i=!1,a={...n.computeFlops.cumulativeBoost},o=Zo(n)*e;return Fi.forEach(t=>{let n=Y(r[t.id]??0)*Pi*e+o;if(n<=0)return;let s=t.boostsTierId;a[s]=Y((a[s]??0)+n),i=!0}),i?{...n,computeFlops:{...n.computeFlops,cumulativeBoost:a}}:n},ts=e=>Y(e.purge?.points??0)>=Ri,ns=e=>10**Y(e.eonsUpgrades?.eonAmplifierLevel??0),rs=e=>10**Y(e),is=e=>Y(e.eons?.balance??0)>=rs(e.hyperscalerCount??0),as=e=>{if(!is(e))return e;let t=rs(e.hyperscalerCount??0);return{...e,eons:{...e.eons,balance:Y(e.eons.balance)-t},hyperscalerCount:Y(e.hyperscalerCount??0)+1}},os=(e,t)=>{let n=Ui[t];return n?Y(e.eonsUpgrades?.[n.levelField]??0):0},ss=(e,t)=>{let n=Ui[e];return n?n.costBase*n.costGrowth**Y(t):1/0},cs=(e,t)=>{let n=Ui[t];return!n||n.maxLevel!=null&&os(e,t)>=n.maxLevel},ls=(e,t)=>!cs(e,t)&&Y(e.eons?.balance??0)>=ss(t,os(e,t)),us=e=>t=>{if(!ls(t,e))return t;let n=Ui[e],r=os(t,e);return{...t,eons:{...t.eons,balance:Y(t.eons.balance)-ss(e,r)},eonsUpgrades:{...t.eonsUpgrades,[n.levelField]:r+1}}},ds=e=>!e.eonsUpgrades?.autoHyperscalerUnlocked&&Y(e.eons?.balance??0)>=100,fs=e=>ds(e)?{...e,eons:{...e.eons,balance:Y(e.eons.balance)-100},eonsUpgrades:{...e.eonsUpgrades,autoHyperscalerUnlocked:!0}}:e,ps=e=>t=>{let n=!!e;return(t.eonsUpgrades?.autoHyperscalerEnabled??!0)===n?t:{...t,eonsUpgrades:{...t.eonsUpgrades,autoHyperscalerEnabled:n}}},ms=e=>{if(!e.eonsUpgrades?.autoHyperscalerUnlocked||!(e.eonsUpgrades.autoHyperscalerEnabled??!0))return e;let t=e;for(;is(t);)t=as(t);return t},hs=e=>1+Math.max(0,Li[e]??-1)*1,gs=e=>{let t=Y(e.era?.count??0),n=!1,r={...e.computeFlopsAutobuyers};return Fi.forEach(e=>{(r[e.id]??null)===null&&t>=hs(e.id)&&(r[e.id]=1,n=!0)}),n?{...e,computeFlopsAutobuyers:r}:e},_s=(e,t)=>n=>!Fi.some(t=>t.id===e)||(n.computeFlopsAutobuyers?.[e]??null)===null?n:{...n,computeFlopsAutobuyersEnabled:{...n.computeFlopsAutobuyersEnabled,[e]:t}},vs=e=>t=>{if(e<=0)return t;let n=t;return Fi.forEach(t=>{if((n.computeFlopsAutobuyers?.[t.id]??null)===null||!(n.computeFlopsAutobuyersEnabled?.[t.id]??!0))return;let r=(n.computeFlopsAutobuyerAttemptBudgets?.[t.id]??0)+e,i=Math.floor(r+so);if(i>=1){let{affordable:e,totalCost:a}=Uo(n,t.id,i);e>0&&(n=Wo(t.id,e,a)(n),r-=e)}n={...n,computeFlopsAutobuyerAttemptBudgets:{...n.computeFlopsAutobuyerAttemptBudgets,[t.id]:r}}}),n},ys=()=>({cycleSeconds:0,refreshes:0,haltSeconds:0,leakRemainder:0}),bs=1e-9,xs=()=>{let e=new Set([Vn]);return K.forEach(t=>{e.add(t.costResourceId),t.producesResourceId!==`bytes`&&e.add(t.producesResourceId)}),[...e]},Ss=()=>({depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,purchased:0,boostersUnlocked:!1,autoConvertActive:!1,capacityLevel:0,boosterAuto:!1,resetCount:0,rebuilding:!1,bandwidthSteps:0}),Cs=()=>{let e={};for(let t=1;t<=10;t+=1)e[t]=Ss();return e},ws=()=>({resources:xs().reduce((e,t)=>({...e,[t]:+(t===`base`)}),{}),owned:K.reduce((e,t)=>({...e,[t.id]:0}),{}),purchased:K.reduce((e,t)=>({...e,[t.id]:0}),{}),purchaseLevels:K.reduce((e,t)=>({...e,[t.id]:1}),{}),purchaseLevelProgress:K.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyers:K.reduce((e,t)=>({...e,[t.id]:null}),{}),autobuyersEnabled:K.reduce((e,t)=>({...e,[t.id]:!0}),{}),tickspeedLevels:K.reduce((e,t)=>({...e,[t.id]:1}),{}),autobuyerAttemptBudgets:K.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyerIntervalLevels:K.reduce((e,t)=>({...e,[t.id]:0}),{}),automationIntervalLevels:{speedUp:0,scaleUp:0,restage:0,overclock:0,purge:0},tierTickspeedIntervalLevels:K.reduce((e,t)=>({...e,[t.id]:0}),{}),automationAttemptBudgets:{speedUp:0,scaleUp:0,restage:0,overclock:0},tierTickspeedAttemptBudgets:K.reduce((e,t)=>({...e,[t.id]:0}),{}),autoOverclock:!1,autoOverclockEnabled:!0,computeAutoChargeEnabled:!0,tierTickspeedAutobuyer:K.reduce((e,t)=>({...e,[t.id]:!1}),{}),tierTickspeedAutobuyerEnabled:K.reduce((e,t)=>({...e,[t.id]:!0}),{}),tierProductionAccumulators:K.reduce((e,t)=>({...e,[t.id]:0}),{}),lastTierLevelCreditTimer:0,accelerateBoughtThisCycle:!1,overclockFastCapExceeded:!1,manualPurchaseThisCycle:!1,autoPurge:null,autoPurgeEnabled:!0,autoPurgeSettings:{targetPpExponent:0,minSeconds:0,bestMultiplier:0},globalTickspeedMultiplier:null,autoPurgeAttemptBudget:0,challenges:{active:null,activeSeconds:0,completed:{},bestSeconds:{},enteredCount:0,exitedCount:0,bitRotLosses:0,run:ys(),pausedFactory:null},achievements:{earned:{},counters:{pings:0}},guides:{seen:{},catalog:2},daily:{runs:{},results:{},rewarded:{},rewardTiers:{},repairs:{},checkpointReceipts:{},monthlySpeedWins:0,streak:0,checkpoints:0,streakPaid:0,autoPause:{}},hackathon:{level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}},prestigeDoublePpLevel:0,playtimeBonusUnlocked:!1,buyMaxUnlocked:!1,sleepModeCapLevel:0,cacheWarmUnlocked:!1,autobuyerJumpStartUnlocked:!1,scaleUpHeadStartLevel:0,factoryTuning:{scaleUp:0,overclock:0},prestigeSpeedBonusUnlocked:!1,speedBonusGrandfathered:!0,activePlaySeconds:0,scaleUpCount:0,scaleUpTierCounts:Object.fromEntries(K.map(e=>[e.id,0])),scaleUpTargetTierIndex:0,overclockLastClaimCompletedLevels:null,autoScaleUp:!1,autoXpTickspeed:!1,autoXpTickspeedEnabled:!0,computeAutoBoostUnlocked:!1,autoScaleUpEnabled:!0,autoGlobalTickspeed:!1,autoGlobalTickspeedEnabled:!0,lastTierXpConsumed:0,everUnlockedTierIds:K.reduce((e,t,n)=>({...e,[t.id]:n===0}),{}),purge:{xp:0,points:0,count:0,highestMilestone:Kl(1),cycleSeconds:0,remindMeLaterWait:null,highestAward:0,dividend:Xa(),unboundedUnlocked:!1},era:{count:0},eons:{balance:0},hyperscalerCount:0,eonsUpgrades:{autoHyperscalerUnlocked:!1,autoHyperscalerEnabled:!0,eonAmplifierLevel:0,hyperscalerEfficiencyLevel:0},computeFlopsAutobuyers:Fi.reduce((e,t)=>({...e,[t.id]:null}),{}),computeFlopsAutobuyersEnabled:Fi.reduce((e,t)=>({...e,[t.id]:!0}),{}),computeFlopsAutobuyerAttemptBudgets:Fi.reduce((e,t)=>({...e,[t.id]:0}),{}),prestigeMuseum:{history:[],pinnedIds:[]},computeFlops:{pageUnlocked:!1,owned:Fi.reduce((e,t)=>({...e,[t.id]:0}),{}),cumulativeBoost:K.reduce((e,t)=>({...e,[t.id]:0}),{})},intro:{bits:0,capacity:8,foundrySpeedSelection:null,poolFoundrySpeedSelections:{},foundrySpeedSavedAtMs:null,foundrySpeedPracticeScope:null,byteCreated:!1,foundryResetCaps:null,lowerRebuild:null,mainGameUnlocked:!1,capacityUpgradeQueued:!1,capacityUpgradeProgress:0,speedUpgradeQueued:!1,speedUpgradeProgress:0,unlockedDiskSteps:1,poolExponentBonuses:{},bitrateGainLevel:0,bitsRemainder:0,byteCreditRemainder:0,disks:{},disksBuiltTotal:{},diskCache:{},diskReadCacheFlush:{},diskWriteCache:{},diskBuild:null,diskProvisionPasses:{},diskBuildQueued:!1,diskBuildQueuedByReplay:!1,poolBuffers:{},dataLakes:Cs(),poolResetRebuildingCount:0,poolFlushRecovery:null,poolResetCount:0,computeCores:0,computeCoresEverEarned:0,computeNodes:0,computeClusters:0,computeNetworks:0,computeGrids:0,computeFabrics:0,computeClouds:0,computeDatacenters:0,computeSupercomputers:0,computeMegacomputers:0,computeMergePageUnlocked:!1,chargerUnlockProgress:{},autoMergeCoresIntoNode:!1,autoMergeNodesIntoCluster:!1,autoMergeClustersIntoNetwork:!1,autoMergeNetworksIntoGrid:!1,autoMergeGridsIntoFabric:!1,autoMergeFabricsIntoCloud:!1,autoMergeCloudsIntoDatacenter:!1,autoMergeDatacentersIntoSupercomputer:!1,autoMergeSupercomputersIntoMegacomputer:!1,computeCoresMergeRemainingSeconds:0,computeNodesMergeRemainingSeconds:0,computeClustersMergeRemainingSeconds:0,computeNetworksMergeRemainingSeconds:0,computeGridsMergeRemainingSeconds:0,computeFabricsMergeRemainingSeconds:0,computeCloudsMergeRemainingSeconds:0,computeDatacentersMergeRemainingSeconds:0,computeSupercomputersMergeRemainingSeconds:0,computeChargeSeconds:{},computeDefaultBoostType:null,computeAutoBoostEnabled:!0,computeBoosts:{},dataStreamTapBonusPercent:0,poolTapBonusPercents:{}}}),Ts=(e,t,n,r,i)=>zo(e,t)*Bo(n,r,i),Es=(e,t,n,r,i,a)=>{let o=Bo(n,r,a),s=zo(e,t);return s<=0?o:Math.min(o,Math.floor(Y(i)/s))},Ds=e=>10**(10-Math.min(K.length-1,Math.max(0,e))),Os=(e,t)=>Ds(Math.max(0,Fn[e]??-1))**Math.max(0,Y(t)-1),ks=(e,t)=>Os(e,t),As=e=>1+Math.max(0,Fn[e]??-1)*1,js=e=>11+Math.max(0,Fn[e]??-1)*1,Ms=e=>{let t=Y(e.purge?.count??0),n=!1,r={...e.autobuyers},i={...e.tierTickspeedAutobuyer};K.forEach(e=>{(r[e.id]??null)===null&&t>=As(e.id)&&(r[e.id]=1,n=!0),!i[e.id]&&t>=js(e.id)&&(i[e.id]=!0,n=!0)});let a={};return!e.autoGlobalTickspeed&&t>=Ci.speedUp&&(a.autoGlobalTickspeed=!0),!e.autoXpTickspeed&&t>=Ci.restage&&(a.autoXpTickspeed=!0),!e.autoScaleUp&&t>=Ci.scaleUp&&(a.autoScaleUp=!0),!e.autoOverclock&&t>=Ci.overclock&&(a.autoOverclock=!0),(e.autoPurge??null)===null&&t>=Ci.purge&&(a.autoPurge=1),!n&&Object.keys(a).length===0?e:{...e,...a,autobuyers:r,tierTickspeedAutobuyer:i}},Ns=(e,t=yi)=>(1+t)**Y((e??1)-1),Ps=e=>!!(e.runLevers||Z(e)),Fs=e=>(Ps(e)||tl(e,`megahertzMyth`)?10:Di)*10**Y(e.globalTickspeedMultiplier),Is=e=>Fs(e)*8,Ls=e=>(e.resources?.base??0)>=Is(e),Rs=e=>(e.resources?.base??0)>=Di*8,zs=e=>(e.globalTickspeedMultiplier??null)===null?Ps(e)?(e.purchaseLevels?.tier01??1)>=2:Rs(e)||e.guides?.accelerateRevealed===!0||!!e.guides?.seen?.accelerate||tl(e,`tickTock`)||tl(e,`megahertzMyth`)||Dc(e)>0||(e.era?.count??0)>0:!0,Bs=e=>e.guides?.accelerateRevealed===!0||Ps(e)||!zs(e)?e:{...e,guides:{...e.guides,accelerateRevealed:!0}},Vs=(e,t=0,n=0)=>{let r=Y(e??0);return(1+Ei*El(t,n))**r},Hs=e=>(e.scaleUpTierCounts?.[Ao(e).id]??0)>=1,Us=e=>Cu(e,Ao(e).id)>0,Ws=e=>(1+Ai)**Y(e),Gs=e=>Math.max(1,Math.ceil(ji*Y(e))),Ks=(e,t=!0)=>t?1+_i*Y(e):1,qs=e=>!!e.prestigeSpeedBonusUnlocked,Js=e=>{if(e.prestigeSpeedBonusUnlocked||Y(e.purge.points)<1)return e;let t=Ho(e);return{...t,purge:{...t.purge,points:t.purge.points-1},prestigeSpeedBonusUnlocked:!0}},Ys=e=>e.playtimeBonusUnlocked?1+vi*(Y(e.activePlaySeconds??0)/3600):1,Xs=e=>{if(e.playtimeBonusUnlocked||Y(e.purge.points)<100)return e;let t=Ho(e);return{...t,purge:{...t.purge,points:t.purge.points-100},playtimeBonusUnlocked:!0}},Zs=e=>{if(e.cacheWarmUnlocked||Y(e.purge.points)<20)return e;let t=Ho(e);return _c({...t,purge:{...t.purge,points:t.purge.points-20},cacheWarmUnlocked:!0})},Qs=e=>!!(Z(e)||e.runLevers||e.runPeaks),$s=e=>e.autobuyerJumpStartUnlocked!==!0&&!Qs(e)&&Y(e.purge?.points)>=20,ec=e=>{if(!$s(e))return e;let t=Ho(e);return{...t,purge:{...t.purge,points:t.purge.points-20},autobuyerJumpStartUnlocked:!0}},tc=(e,t)=>Qs(e)?0:Ta(e,t),nc=(e,t)=>{let n=Ea(e,t);return n!==null&&!Qs(e)&&(Y(e.purge?.count)>0||Y(e.era?.count)>0)&&Y(e.purge?.points)>=n},rc=e=>t=>{if(!nc(t,e))return t;let n=Ho(t);return{...n,purge:{...n.purge,points:n.purge.points-Ea(t,e)},factoryTuning:{...Da(t),[e]:Ta(t,e)+1}}},ic=e=>2+.5*wa(`scaleUp`,e),ac=e=>(Math.round((1+Oi)*100)+wa(`overclock`,e))/100,oc=e=>Math.min(10,Math.floor(Y(e?.scaleUpHeadStartLevel??0))),sc=e=>{let t=oc(e);return t<10?30*10**t:null},cc=e=>{let t=sc(e);return t!==null&&Y(e.purge?.points)>=t&&!Qs(e)},lc=e=>{if(!cc(e))return e;let t=Ho(e);return{...t,purge:{...t.purge,points:t.purge.points-sc(e)},scaleUpHeadStartLevel:oc(e)+1}},uc=e=>{let t=oc(e);if(!t||Qs(e))return e;let n=e;for(let e=0;e<t;e++)n={...n,...j1(n)};return{...n,guides:{...n.guides,scaleUpRevealed:!0}}},dc=(e,t)=>_c(t?.runLevers||t?.runPeaks?e:uc(e)),fc=e=>(e.purge?.dividend?.level??0)>=1||Dc(e)>=16,pc=e=>e.runLevers||e.runPeaks||(e.purge?.dividend?.level??0)>=1||Dc(e)<16?e:{...e,purge:{...e.purge,dividend:{...Za(e.purge?.dividend),level:1}}},mc=e=>{let t=$a(e.purge?.dividend);return t!==null&&(e.purge?.points??0)>=t&&!Qs(e)},hc=e=>{if(!mc(e))return e;let t=Ho(e),n=t.purge.dividend??Za(null);return{...t,purge:{...t.purge,points:t.purge.points-$a(n),dividend:{...n,level:n.level+1}}}},gc=e=>K[Math.min(K.length,Math.max(1,Ed(e)))-1],_c=e=>{if(!e.cacheWarmUnlocked||Z(e))return e;let t=gc(e).id;if((e.purchaseLevels?.[t]??1)>1)return e;let n=Math.max(0,Lo(e)-(e.purchaseLevelProgress?.[t]??0));return Pc(e,{...e,resources:{...e.resources,[t]:(e.resources[t]??0)+n},owned:{...e.owned,[t]:(e.owned[t]??0)+n},purchased:{...e.purchased,[t]:Cu(e,t)+n},purchaseLevels:{...e.purchaseLevels,[t]:2},purchaseLevelProgress:{...e.purchaseLevelProgress,[t]:0}},t)},vc=mi.length,yc=e=>Math.min(vc,Math.floor(Y(e?.sleepModeCapLevel??0))),bc=e=>Math.min(di,fi+pi*yc(e)),xc=e=>((e?.purge?.count??0)>=1||(e?.era?.count??0)>=1)&&yc(e)<vc,Sc=e=>mi[e]??null,Cc=e=>{let t=yc(e),n=Sc(t);if(n===null||Y(e.purge.points)<n)return e;let r=Ho(e);return{...r,purge:{...r.purge,points:r.purge.points-n},sleepModeCapLevel:t+1}},wc=e=>t=>({...t,activePlaySeconds:Y(t.activePlaySeconds??0)+Y(e)}),Tc=(e,t)=>{let n=e.intro??{},r=!!n.byteCreated;return{...t.intro,byteCreated:r,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:0,mainGameUnlocked:e.intro?.mainGameUnlocked??t.intro.mainGameUnlocked,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?.bitrateGainLevel,unlockedDiskSteps:Ru(n),foundryResetCaps:e1(n.foundryResetCaps,$_(n)),chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??t.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??t.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??t.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??t.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??t.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??t.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??t.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??t.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??t.intro.autoMergeSupercomputersIntoMegacomputer,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??t.intro.computeMergePageUnlocked,computeDefaultBoostType:e.intro?.computeDefaultBoostType??t.intro.computeDefaultBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??t.intro.computeAutoBoostEnabled}},Ec=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],Dc=e=>Math.max(e.achievements?.counters?.purges??0,e.purge?.count??0),Oc=e=>!e.intro?.mainGameUnlocked||Qs(e)||e.scaleUpCount>0||Tl(e)!==null||jc(e,`scaleUp`)||jc(e,`overclock`)||Dc(e)||e.era?.count>0?!1:Ru(e.intro)>1||[e.intro.disksBuiltTotal,e.intro.foundryResetCaps?.disksBuiltTotal].some(e=>Object.values(e??{}).some(e=>e>0)),kc=(e,t)=>t===K[0].id&&Oc(e)?10:1,Ac=e=>e===`scaleUp`||e===`overclock`||/^unlock:tier\d{2}$/.test(e)&&(Fn[e.slice(7)]??0)>0,jc=(e,t)=>{let n=e.guides?.missionUses?.[t];return Number.isSafeInteger(n)?Math.min(10,Math.max(0,n)):0},Mc=(e,t)=>{if(!e.intro?.mainGameUnlocked||Z(e))return e;let n=jc(e,t);return n>=10?e:{...e,guides:{...e.guides,missionUses:{...e.guides?.missionUses,[t]:n+1}}}},Nc=(e,t,n)=>{let r=Pn[n];return(Fn[n]??0)===0||Gl(e)(r)||!Gl(t)(r)?t:Mc(t,`unlock:${n}`)},Pc=(e,t,n)=>{let r=Fn[n];if(e===t||r===void 0)return t;let i=Nc(e,t,n),a=K[r+1];return a&&(e.purchaseLevels?.[n]??1)!==(t.purchaseLevels?.[n]??1)?Nc(e,i,a.id):i},Fc=e=>e.guides?.scaleUpRevealed===!0||!!e.guides?.seen?.scaleUp||(e.scaleUpCount??0)>0||(e.scaleUpTargetTierIndex??0)>0||Dc(e)>0||(e.era?.count??0)>0||(e.purchaseLevels?.tier01??1)>2||K.some((t,n)=>n>0&&e.everUnlockedTierIds?.[t.id]===!0),Ic=(e,t)=>t!==`tier01`||e.guides?.scaleUpRevealed===!0||(e.purchaseLevels?.tier01??1)<=2?e:{...e,guides:{...e.guides,scaleUpRevealed:!0}},Lc=(e,t,n=1,r=`add`)=>{if(!ir.enabled)return e;let i=e.achievements??ws().achievements,a=i.counters?.[t]??0,o=r===`max`?Math.max(a,n):r===`set`?n:a+n;return o===a&&i.counters?.[t]!==void 0?e:rl({...e,achievements:{...i,counters:{...i.counters,[t]:o}}})},Rc=e=>e.achievements?.counters?.queueJumpTierMask??0,zc=e=>{let t=Rc(e);return K.filter((e,n)=>t&1<<n).length},Bc=e=>K.every(t=>(e.autobuyers?.[t.id]??null)!==null),Vc=e=>Hc(e.intro),Hc=e=>{let t=0;for(let n=1;n<=10;n+=1)Number(e?.poolExponentBonuses?.[n])>=1&&(t+=1);return t},Uc=e=>{let t=Hc(e);return Cr.filter(e=>t>=e).length},Wc=(e,t)=>{let n=wr.slice(0,Uc(e)).filter(e=>e.arrayStepGain);return n.length?n.at(-1).arrayStepGain:t},Gc=e=>ar.enabled&&((e.purge?.count??0)>=1||(e.era?.count??0)>=1),Kc=e=>Number(String(e).slice(1)),qc=(e,t)=>{let n=e.challenges??{},r=Object.keys(n.completed??{}).filter(e=>n.completed[e]);switch(t.check){case`entered`:return(n.enteredCount??0)>=1;case`exited`:return(n.exitedCount??0)>=1;case`completed`:return!!n.completed?.[t.id];case`completedRange`:return Array.from({length:t.to-t.from+1},(e,n)=>`F${t.from+n}`).every(e=>n.completed?.[e]);case`completedAbove`:return r.some(e=>e.startsWith(`F`)&&Kc(e)>t.number);case`runRefreshes`:return(n.run?.refreshes??0)>=t.min;case`bitRotLoss`:return(n.bitRotLosses??0)>=1;default:return!1}},Jc=(e,t)=>{switch(t.kind){case`purgeWait`:return(e.purge?.remindMeLaterWait?.seconds??0)>gr;case`counter`:return(e.achievements?.counters?.[t.key]??0)>=t.min;case`introCapacity`:return(e.intro?.capacity??0)>=t.minBits;case`always`:return!0;case`byteCreated`:return!!e.intro?.byteCreated;case`factoryUnlocked`:return!!e.intro?.mainGameUnlocked;case`accelerateUnlocked`:return zs(e);case`challengesPageUnlocked`:return Du(e);case`dailyChallengesUnlocked`:return Gc(e);case`buyMaxUnlocked`:return Eu(e);case`foundrySpeedUnlocked`:return Dd(e.intro)>=t.min;case`storagePoolMilestone`:return!!e.intro?.mainGameUnlocked||Pf(e);case`tapeDrivesUnlocked`:return Object.keys(e.intro?.dataLakes??{}).some(t=>(zm(e,Number(t))[1e3]??0)>0);case`storageUnlocked`:return!!e.intro?.mainGameUnlocked||Ff(e);case`scaleUpRevealed`:return Fc(e);case`tierPurchased`:return(e.purchased?.[t.tierId]??0)>0||(e.purchaseLevels?.[t.tierId]??1)>1;case`clockSpeedLevel`:return(e.globalTickspeedMultiplier??0)>=t.min;case`overclocked`:return e.overclockLastClaimCompletedLevels!=null;case`tierLevel`:return(e.purchaseLevels?.[t.tierId]??1)>=t.min;case`poolsCompacted`:return Vc(e)>=t.min;case`queueJumpTiers`:return zc(e)>=t.min;case`lifetimePurges`:return Dc(e)>=t.min;case`kernelsEarned`:return Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0)>=t.min;case`eraCount`:return(e.era?.count??0)>=t.min;case`challengeMilestone`:return qc(e,t);case`doublePpLevel`:return(e.prestigeDoublePpLevel??0)>=t.min;case`onePowerPerPp`:return nu(e.prestigeDoublePpLevel??0)<=1;case`googolReached`:return(e.resources?.base??0)>=8e100||Dc(e)>0||(e.era?.count??0)>0;case`fastAutoPurge`:return(e.autoPurge??null)!==null&&z_(e,`purge`)<=1;case`overflowPastGoogol`:return(e.achievements?.counters?.overflowPurges??0)>=1||Ml(e)&&(e.resources?.base??0)>=8e100;case`superCloudOwned`:return(e.computeFlops?.owned?.flop10??0)>=1;case`computeFlopsPageUnlocked`:return Vo(e);case`rebootReached`:return(e.era?.count??0)>0||ts(e);case`achievementEarned`:return tl(e,t.id);case`allGlobalAutomations`:return!!(e.autoGlobalTickspeed&&e.autoXpTickspeed&&e.autoScaleUp&&e.autoOverclock)&&(e.autoPurge??null)!==null;case`secretsEarned`:return Ir.filter(t=>t.secret&&tl(e,t.id)).length>=t.min;case`legacyBuyMax`:return!!e.buyMaxUnlocked;case`anyOf`:return(t.conditions??[]).some(t=>Jc(e,t));case`powerPageUnlocked`:return Zh(e)||!!e.intro?.computeMergePageUnlocked||(e.intro?.computeCoresEverEarned??0)>0||Ec.some(t=>(e.intro?.[t]??0)>0);case`computeEntityBuilt`:return Ec.slice(t.fromIndex).some(t=>(e.intro?.[t]??0)>0);case`autobuyers`:{let n=K.map(t=>(e.autobuyers?.[t.id]??null)!==null);return t.mode===`all`?n.every(Boolean):n.some(Boolean)}default:return!1}},Yc=(e,t)=>{if(t.min<=1)return null;switch(t.kind){case`purgeWait`:return{current:e.purge?.remindMeLaterWait?.seconds??0,target:gr};case`counter`:return t.key===`maxFirstOverclock`?null:{current:e.achievements?.counters?.[t.key]??0,target:t.min};case`kernelsEarned`:return{current:Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0),target:t.min};case`lifetimePurges`:return{current:Dc(e),target:t.min};case`anyOf`:for(let n of t.conditions??[]){let t=Yc(e,n);if(t)return t}return null;case`clockSpeedLevel`:return{current:e.globalTickspeedMultiplier??0,target:t.min};case`tierLevel`:return{current:Math.max(0,(e.purchaseLevels?.[t.tierId]??1)-1),target:t.min-1};case`poolsCompacted`:return{current:Vc(e),target:t.min};case`queueJumpTiers`:return{current:zc(e),target:t.min};case`storageUnlocked`:case`storagePoolMilestone`:{let t=e=>rd(Math.max(e,8));return{current:t(e.intro?.capacity??0),target:t(qr)}}default:return null}},Xc=e=>e.bonus??e.shortBonus??null,Zc=e=>e.short??e.trigger,Qc=e=>e.trigger??e.short,$c=e=>e.shortBonus??e.bonus??null,el=e=>e>=1?Math.max(ki,10/(1+Math.log10(e))):1/0,tl=(e,t)=>!!e.achievements?.earned?.[t],nl=(e,t)=>{if(!t||tl(e,t.id))return!0;let n=Rr[t.id];if(n&&n.level>1&&!tl(e,n.members[n.level-2]))return!1;let r=t.reveal===void 0?xr.find(e=>e.id===t.group)?.reveal:t.reveal;return!r||Jc(e,r)},rl=e=>{if(!ir.enabled)return e;let t=Ir.filter(t=>!tl(e,t.id)&&Jc(e,t.condition)),n={...e.achievements?.earned};for(let e of t)n[e.id]=!0;let r=Math.max(Number(e.intro?.bitrateGainLevel)||0,kr.filter((e,t)=>n[`bitrateGain${t+1}`]).length),i=e.intro&&Number.isFinite(e.intro.bitrateGainLevel)&&e.intro.bitrateGainLevel!==r?{...e.intro,bitrateGainLevel:r}:e.intro;return t.length===0?i===e.intro?e:{...e,intro:i}:{...e,intro:i,achievements:{counters:{pings:0},...e.achievements,earned:n}}},il=(e,t)=>{let{base:n,combine:r}=Mr[t];if(!ir.enabled||e?.runLevers)return n;let i=n;for(let n of Ir)n.effect?.kind===t&&tl(e,n.id)&&(i=r===`min`?Math.min(i,n.effect.value):Math.max(i,n.effect.value));return i},al=e=>xr.filter(t=>{let n=Ir.filter(e=>e.group===t.id);return n.length>0&&n.every(t=>tl(e,t.id))}).map(e=>e.id),ol=.1,sl=(e,t)=>{let n=Ir.filter(e=>e.group===t&&!e.platformDependent&&!e.secret),r=n.filter(t=>tl(e,t.id)).length,i=n.length>0&&r===n.length,a=xr.find(e=>e.id===t)?.completionBonusRate??ol,o=Math.ceil(n.length*a);return{earned:r,bonus:i?o:0,total:n.length+o,complete:i}},cl=e=>xr.reduce((t,n)=>{let{earned:r,bonus:i}=sl(e,n.id);return t+r+i},0),ll=e=>ir.enabled?Math.round((1+fr*cl(e))*1e6)/1e6:1,ul=e=>Math.round((1+pr*Math.max(0,e.daily?.streak??0)+mr*Math.max(0,e.daily?.checkpoints??0)+hr*Math.max(0,e.daily?.monthlySpeedWins??0))*1e6)/1e6,dl=e=>{for(let t=ti.length;t>=1;t--)if(uh(e,t))return t;return 0},fl=e=>t=>{let n=ti[e-1];return!n||ph(t,e)<1?t:{...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}}},pl=e=>t=>{let n=ti[e-1];if(!n)return t;let r=h_(t),i={...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}},a=W1(r,e)(i);return a===i?t:a},ml=e=>{if(!ts(e))return e;let t=ws(),n=ns(e),r=Y(e.era?.count??0)+1,i=Y(e.activePlaySeconds??0),a=e.era?.startedAtActiveSeconds??e.achievements?.counters?.lastRebootPlaySeconds,o=r===1?0:a,s=Oa(o)&&i>=o?i-o:null,c=Ml(e);return dc(gs({...t,prestigeMuseum:e.prestigeMuseum??t.prestigeMuseum,intro:Tc(e,t),autobuyers:e.autobuyers??t.autobuyers,autobuyersEnabled:e.autobuyersEnabled??t.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??t.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??t.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??t.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??t.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??t.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??t.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??t.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??t.autoPurgeSettings,autoScaleUp:e.autoScaleUp??t.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??t.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??t.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??t.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??t.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??t.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??t.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??t.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??t.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??t.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??t.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??t.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:oc(e),factoryTuning:Da(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??t.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??t.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??t.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??t.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??t.autoGlobalTickspeedEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:t.computeFlops.owned,cumulativeBoost:t.computeFlops.cumulativeBoost},computeFlopsAutobuyers:e.computeFlopsAutobuyers??t.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??t.computeFlopsAutobuyersEnabled,computeFlopsAutobuyerAttemptBudgets:t.computeFlopsAutobuyerAttemptBudgets,challenges:{...t.challenges,...e.challenges,active:null,activeSeconds:0,run:ys(),pausedFactory:null},achievements:e.achievements??t.achievements,guides:Bs(e).guides??t.guides,daily:e.daily??t.daily,hackathon:e.hackathon??t.hackathon,era:{count:r,startedAtActiveSeconds:i,recentPrestiges:Aa(e,`reboot`,r,s),...e.era?.resetTrends?{resetTrends:Ha(e.era.resetTrends,`abandon`,{purge:Dc(e)+1})}:{}},eons:{balance:Y(e.eons?.balance??0)+n},hyperscalerCount:Y(e.hyperscalerCount??0),eonsUpgrades:e.eonsUpgrades??t.eonsUpgrades,purge:{...t.purge,unboundedUnlocked:c,points:0,count:0,dividend:Xa(e.purge?.dividend?.level)},prestigeDoublePpLevel:t.prestigeDoublePpLevel}),e)},hl=e=>{let t=e.prestigeDoublePpLevel??0,n=iu(t);if(Y(e.purge.points)<n)return e;let r=Ho(e);return{...r,purge:{...r.purge,points:r.purge.points-n},prestigeDoublePpLevel:t+1}},gl=e=>{let t=Ir.filter(t=>t.group===`levelPower`&&tl(e,t.id)).length,n=tl(e,`tier01Bought`)?ur:0;return Math.round((1+n+dr*t)*1e6)/1e6},_l=(e,t=1)=>{let n=Math.max(0,Y(e)-1),r=Math.floor(n/10);return t**(n-r)*10**r},vl=(e,t=0)=>ic(t)**Y(e),yl=(e,t)=>Co(e,`scaleUpNoDoubling`)||wo(e,`singleInstance`)===t?1:vl(e.scaleUpTierCounts?.[t]??e.scaleUpCount??0,tc(e,`scaleUp`))**Eo(e,`scaleUpPower`,1),bl=e=>Math.min(Y(e.scaleUpTargetTierIndex??0),ko(e)-1),xl=e=>K[bl(e)],Sl=e=>3*(Math.max(0,Y(e.scaleUpCount??0)-(ko(e)-1))+1),Cl=e=>{let t=Tl(e);return t===null?5:t+wl(e)},wl=e=>{let t=Ir.filter(t=>t.group===`overclockStep`&&tl(e,t.id)).length;return Math.max(1,4-t)},Tl=e=>{let t=e.overclockLastClaimCompletedLevels??(Y(e.overclockCount??0)>0?e.overclockCount:null);return t==null?null:Y(t)},El=(e,t=0)=>ac(t)**Y(e),Dl=e=>Ci[e],Ol=e=>({...ws().autoPurgeSettings,...e.autoPurgeSettings??{}}),kl=e=>{let t=Ol(e);if(t.minSeconds>0&&Y(e.purge?.cycleSeconds??0)<t.minSeconds-1e-9)return!1;if(!Ml(e))return!0;let n=au(e.resources[Vn],e.prestigeDoublePpLevel??0,!0);if(t.targetPpExponent>0&&n<10**t.targetPpExponent)return!1;let r=Y(e.purge?.highestAward??0);return!(t.bestMultiplier>0&&r>0&&n<t.bestMultiplier*r)},Al=(e,t)=>n=>{if(!(e===`targetPpExponent`?Number.isInteger(t)&&t>=0&&t<=100:e===`minSeconds`?zi.includes(t):e===`bestMultiplier`&&Bi.includes(t)))return n;let r=Ol(n);return r[e]===t?n:{...n,autoPurgeSettings:{...r,[e]:t}}},jl=e=>1/z_(e,`purge`),Ml=e=>!!e.purge?.unboundedUnlocked||(e.autoPurge??null)!==null&&z_(e,`purge`)<=1,Nl=e=>{if(!Co(e,`bitRot`))return 0;let t=Y(e.challenges?.run?.cycleSeconds)-120;return t<=0?0:Math.min($n,Qn*2**(t/30))/10**(Ru(e.intro)-1)},Pl=(e,{kind:t,key:n})=>t===`tierAutobuyer`?e.autobuyerIntervalLevels?.[n]??0:t===`tierTickspeed`?e.tierTickspeedIntervalLevels?.[n]??0:e.automationIntervalLevels?.[n]??0,Fl=e=>{let{kind:t,key:n}=e.automation;return 5*(t===`tierAutobuyer`?As(n):t===`tierTickspeed`?js(n):Dl(n))},Il=(e,t)=>{let n=nr[t];if(!n)return!1;if(e.challenges?.completed?.[t]||e.challenges?.active===t)return!0;let{kind:r,key:i}=n.automation;return(r===`tierAutobuyer`?e.autobuyers?.[i]!=null:r===`tierTickspeed`?!!e.tierTickspeedAutobuyer?.[i]:V_(e,i))&&Y(e.purge?.count??0)>=Fl(n)},Ll=e=>{let t=e.challenges?.completed??{},n=Jn.filter(n=>xo(n.id)&&!t[n.id]&&Pl(e,n.automation)>0).map(e=>e.id);return n.length===0?e:{...e,challenges:{...ws().challenges,...e.challenges,completed:{...t,...Object.fromEntries(n.map(e=>[e,!0]))}}}},Rl=e=>t=>{if(!Z(t))return t;let n=t.challenges.run??ys();return{...t,challenges:{...t.challenges,activeSeconds:Y(t.challenges.activeSeconds)+e,run:{...n,cycleSeconds:Y(n.cycleSeconds)+e}}}},zl=(e,t)=>({...e,challenges:{...e.challenges,run:{...e.challenges.run??ys(),...t}}}),Bl=(e,t,n)=>{if(n===t)return n;let r=n;if(wo(n,`cascadeDelete`)===e){let t=Fn[e],n={...r.owned},i={...r.resources};K.slice(0,t).forEach(e=>{n[e.id]=0,i[e.id]=0}),r={...r,owned:n,resources:i}}return wo(n,`writeLock`)===e&&(r=zl(r,{haltSeconds:10})),r},Vl={hardRefresh:{interval:10,apply:(e,t)=>zl({...e,owned:{...e.owned,[t]:0},resources:{...e.resources,[t]:0}},{refreshes:(e.challenges.run?.refreshes??0)+1})},clockDrift:{interval:600,apply:(e,t)=>({...e,tickspeedLevels:{...e.tickspeedLevels,[t]:Math.max(1,(e.tickspeedLevels?.[t]??1)-1)}})},dutyCycle:{interval:30,apply:e=>e}},Hl=(e,t)=>{let n=t,r=wo(n,`memoryLeak`);if(r){let t=n.owned[r]??0,i=t*(1-(1-Zn)**e)+(n.challenges.run?.leakRemainder??0),a=Math.min(t,Math.floor(i));n=zl({...n,owned:{...n.owned,[r]:t-a},resources:{...n.resources,[r]:Math.max(0,(n.resources[r]??0)-a)}},{leakRemainder:i-Math.floor(i)})}if(Co(n,`bitRot`)&&Nl(n)>Y(n.resources.base)){let e=_1(n,!1);n={...e,challenges:{...e.challenges,run:{...ys(),refreshes:0},bitRotLosses:(e.challenges.bitRotLosses??0)+1}}}return n},Ul=(e,t,n,r,i)=>{let a=n,o=e;for(let e=0;o>1e-12&&e<2e4;e++){let e=Z(a);if(!e&&n.challenges.pausedFactory)return a;if(!e)return du(o,t,0,r,i)(a);let s=Vl[e.effect],c=Y(a.challenges.activeSeconds),l=e.effect===`bitRot`?Math.min(o,1):o,u=!1;if(s){let e=(Math.floor(c/s.interval+1e-9)+1)*s.interval-c;e<=l+1e-9&&(l=Math.max(e,1e-9),u=!0)}let d=Y(a.challenges.run?.haltSeconds),f=d>0?zl(a,{haltSeconds:Math.max(0,d-l)}):a,p=(e=>Z(e)?Rl(l)(e):e)(du(l,t,d,r,i)(f)),m=!Z(p)&&p.challenges.completed?.[e.id]?{...p,challenges:{...p.challenges,bestSeconds:{...p.challenges.bestSeconds,[e.id]:Math.min(a.challenges.bestSeconds?.[e.id]??1/0,c+l)}}}:p;a=Z(m)?Hl(l,m):m,u&&Z(a)&&(a=s.apply(a,e.automation.key)),o-=l}return a},Wl=e=>!Ml(e)&&Y(e.resources.base)>=No(e),Gl=e=>t=>{let n=Fn[t.id]??-1;if(n>=ko(e))return!1;if(n===0||(e.owned[t.id]??0)>0||(e.purchaseLevels?.[t.id]??1)>1)return!0;if(!e.everUnlockedTierIds?.[t.id])return!1;let r=K[n-1];return(e.purchaseLevels?.[r.id]??1)>=3},Kl=e=>ql(Y(e)/8),ql=e=>{let t=Y(e);return t<1?0:Math.floor(Math.log10(t))},Jl=(e,t=Un)=>{let n=t===8e100?Math.floor(Math.log10(Hn)):Math.round(Math.log10(t/8)),r=ql(e)/n*100;return Math.min(100,Math.max(0,Math.round(r)))},Yl=e=>{let t=Lo(e),n=K.filter(Gl(e)).reduce((n,r)=>{let i=Oo(e,r.id)??r;return Math.min(n,zo(i,e.purchaseLevels?.[r.id]??1)*t)},1/0);return Number.isFinite(n)?n:0},Xl=(e,t)=>{let n=Y(e)/8,r=Y(t)/8;if(n<=0||r<=0)return 0;let i=10**Math.ceil(Math.log10(r));return Math.min(1,n/i)},Zl=e=>Co(e,`clockSpeedDisabled`)?1:Vs(e.globalTickspeedMultiplier??null,Tl(e)??0,tc(e,`overclock`))**Eo(e,`clockSpeedPower`,1),Ql=e=>Co(e,`clockSpeedDisabled`)?0:(1+Ei*El(Tl(e)??0,tc(e,`overclock`)))**Eo(e,`clockSpeedPower`,1)-1,$l=e=>Co(e,`scaleUpNoDoubling`)?1:ic(tc(e,`scaleUp`))**Eo(e,`scaleUpPower`,1),eu=(e,t)=>{let n=Ns(Mo(e,t),wo(e,`halfStep`)===t?er:yi)*(t===Ao(e).id?Ws(e.lastTierXpConsumed??0):1),r=Zl(e),i=wo(e,`noisyNeighbour`),a=(wo(e,`clockSkew`)===t?2:1)*(i&&i!==t?(1+tr)**Math.max(0,(e.tickspeedLevels?.[i]??1)-1):1),o=Bn(t)*a/(n*r);return Number.isFinite(o)&&o>0?o:bs},tu=()=>Math.log2(64),nu=(e=0)=>{let t=Y(e);return 64/2**Math.min(t,tu())},ru=(e=0)=>{let t=Y(e),n=tu();return t>n?2**(t-n):1},iu=(e=0)=>10**(Y(e)+1),au=(e,t=0,n=!1)=>{let r=Y(e);if(r<8e100)return 0;let i=Math.floor(Math.log10(Hn)),a=n?Math.max(i,ql(r/8)):i,o=nu(t),s=ru(t);return Math.floor(a/o)*s},ou=(e,t)=>{let n=Kl(Y(e[Vn]));return n<=0||n<=t.highestMilestone?t:{...t,xp:t.xp+(n-t.highestMilestone),highestMilestone:n}},su=200,cu=(e,t,n,r,i)=>{let a=e,o=r+t/n,s=0;for(;o>=1-1e-9&&s<su;){let e=i(a);if(e===a){o=Math.min(o,1);break}a=e,--o,s+=1}return s>=su&&(o=Math.min(o,1)),{state:a,budget:o}},lu=(e,t,n,r)=>{let{state:i,budget:a}=cu(e,t,z_(e,n),e.automationAttemptBudgets?.[n]??0,r);return{...i,automationAttemptBudgets:{...i.automationAttemptBudgets,[n]:a}}},uu=`unit`,du=(e,t,n,r,i,a)=>o=>{let s=cp(o),c=of(e)(s),l=a===`compile`?c:lp(e)(c),u=pf(Gp(e)(Df(e)(Af(e)(l)))),d=vm(e)(u),f=fm(e)(d),p=i1(vm(0)(f)),m=Ug.reduce((t,n)=>n(e)(t),p),h=yh(e)(m),g=p_(e)(h),_=!g.intro.mainGameUnlocked&&Ff(g)&&!Qs(g),v=a===`factory`||_,y=v?g:up(g),b=sf(e)(y),x=Ph(Gh(e,y)(b)),S=Vh(e)(x),C=ms(vs(e)(es(e)(S))),w=(C.autoPurge??null)!==null&&(C.autoPurgeEnabled??!0),T=t=>{let n=v?t:Dm(Tm(t)),r=Hp(e)(Wp(e)(n)),a=cp(r===t?t:vm(0)(r));return i?kp(o,l,y,b,a):a};if(v)return T(C);if(Wl(C)){if(!w)return T(C);let t=(C.autoPurgeAttemptBudget??0)+jl(C)*e;if(t>=1-1e-9&&kl(C)){let t=V1(C,e);return Z(C)&&C.challenges.pausedFactory?t:T(t)}return T({...C,autoPurgeAttemptBudget:t})}let E=C.prestigeSpeedBonusUnlocked?Y(C.purge.count):0,D=Ys(C)*ll(C)*ul(C),O=(r||ir.enabled&&tl(C,`jumpTheQueue`)?[...K].sort((e,t)=>Number((C.owned?.[e.id]??0)>0)-Number((C.owned?.[t.id]??0)>0)):K).reduce((n,r)=>{if((n.autobuyers[r.id]??null)===null||!Gl(n)(r)||!(n.autobuyersEnabled?.[r.id]??!0))return n;if(n.autobuyerJumpStartUnlocked===!0&&!Qs(n)&&Cu(n,r.id)===0){let e=Tu(r.id,1)(n);if(e!==n)return{...e,autobuyerAttemptBudgets:{...e.autobuyerAttemptBudgets,[r.id]:0}}}let i=n,a=(n.autobuyerAttemptBudgets[r.id]??0)+e/O_(n,r.id);for(;a>=1-so&&!(Math.floor(a+1e-9)<=0);){let e=i.purchaseLevelProgress?.[r.id]??0;if(t===`unit`){let e=Tu(r.id,1)(i);if(e===i)break;i=e,--a;continue}let n=A_(i,r.id);if(n>1&&e===0){let e=Fu(r.id,n)(i);if(e!==i){i=e,--a;continue}}if(!Au(i,r))break;let o=Tu(r.id,2**53-1)(i);if(o===i)break;i=o,--a}return{...i,autobuyerAttemptBudgets:{...i.autobuyerAttemptBudgets,[r.id]:a}}},C),k={...O.resources},A={...O.owned},j,M={...O.tierProductionAccumulators},N=Math.max(n,Y(O.challenges?.run?.haltSeconds)),P=Math.max(0,e-N),F=N>0&&P<=0;K.forEach(e=>{if(!Gl(O)(e)||F)return;let t=eu(O,e.id),n=(M[e.id]??0)+P,r=Math.floor((n+so)/t);if(M[e.id]=n-r*t,r<=0)return;let i=wo(O,`flatRate`)===e.id?1:_l(O.purchaseLevels?.[e.id]??1,gl(O)),a=Do(O,e.id),o=$g(O.intro,Fn[e.id]+1),s=Qo(O,e.id),c=yl(O,e.id),l=kc(O,e.id),u=(O.owned[e.id]??0)*r*D*c*l*i*a*o*s,d=u*E,f=E===0?0:Number.isFinite(d)?d/(1/_i):E*_i*u,p=Math.floor(u+f);e.producesResourceId===`bytes`?p>0&&(k[Vn]=Y((k.base??0)+p*8)):k[e.producesResourceId]=Y((k[e.producesResourceId]??0)+p);let m=e.producesResourceId;if(Pn[m]){let e=A[m]??0,t=Y(e+p);A[m]=t,e===0&&t>0&&Fn[m]>0&&(j??=[]).push(m)}});let ee=O.lastTierLevelCreditTimer??0,te=Pn[oo()],I=Math.max(0,(O.purchaseLevels?.[te.id]??1)-1);if(I>0&&tl(O,`quettaSpent`)&&Gl(O)(te)&&!F){let e=el(I);ee+=P;let t=Math.floor(ee/e+so);t>0&&(ee=Math.max(0,ee-t*e),k[te.id]=Y((k[te.id]??0)+t),A[te.id]=Y((A[te.id]??0)+t))}let L=Bs({...O,lastTierLevelCreditTimer:ee,resources:k,owned:A,tierProductionAccumulators:M,purge:ou(k,O.purge),...w?{autoPurgeAttemptBudget:(O.autoPurgeAttemptBudget??0)+jl(O)*e}:{}});if(j)for(let e of j)L=Nc(O,L,e);let R=L.runPeaks?To(L.runPeaks,L):null,ne=Ml(L)&&Y(L.resources.base)>=8e100?Lc(L,`overflowPurges`,1,`max`):L;if(Ml(ne)&&w&&Y(ne.resources.base)>=No(ne)&&(ne.autoPurgeAttemptBudget??0)>=1-1e-9&&kl(ne)){let t=Z(ne)&&ne.challenges.pausedFactory;if(ne=V1(ne,e),t&&!Z(ne))return ne}let re=ne.autoOverclock&&(ne.autoOverclockEnabled??!0)?lu(ne,e,`overclock`,A1):ne,ie=re.autoScaleUp&&(re.autoScaleUpEnabled??!0)?lu(re,e,`scaleUp`,O1):re,ae=ie.autoXpTickspeed&&(ie.autoXpTickspeedEnabled??!0)?lu(ie,e,`restage`,e=>R1(e.purge.xp)(e)):ie,oe=R?{...ae,runPeaks:R}:ae,z=K.reduce((t,n)=>{if(!t.tierTickspeedAutobuyer?.[n.id]||!(t.tierTickspeedAutobuyerEnabled?.[n.id]??!0))return t;let{state:r,budget:i}=cu(t,e,G_(t,n.id),t.tierTickspeedAttemptBudgets?.[n.id]??0,e=>w_(n.id)(e));return{...r,tierTickspeedAttemptBudgets:{...r.tierTickspeedAttemptBudgets,[n.id]:i}}},oe);return T(z.autoGlobalTickspeed&&(z.autoGlobalTickspeedEnabled??!0)?lu(z,e,`speedUp`,Q_):z)},fu=e=>e.purge?.remindMeLaterWait?{...e,purge:{...e.purge,remindMeLaterWait:null}}:e,pu=(e,t,n)=>{if(!ir.enabled||e<=0||tl(n,`remindMeLater`))return n;let r=Y(n.resources?.[Vn]);if(Z(n)||r<8e100)return fu(n);let i=Y(t.resources?.[Vn]),a=Ml(n),o=a?au(r,n.prestigeDoublePpLevel,!0):null,s=n.purge.remindMeLaterWait,c=n.purge.count===t.purge.count&&i>=8e100&&!Z(t)&&Ml(t)===a&&(!t.purge.remindMeLaterWait||s),l=o,u=0;if(c){let n=s&&s.startingPp!==null===a?s.seconds:0;if(a){let e=au(i,t.prestigeDoublePpLevel,!0);l=s?.startingPp??e,(e-l)/l>=.1&&(l=e,n=0)}a&&(o-l)/l>=.1?l=o:u=Math.round((n+e)*1e6)/1e6}return{...n,purge:{...n.purge,remindMeLaterWait:{startingPp:l,seconds:u}}}},mu=(e,t=1,{zeroOwnedAutobuyerPriority:n=!1,isActivePlay:r=!0,observeFoundryBuffers:i=!1,productionPause:a=null}={})=>o=>{let s=r?a:null,c=i?o:Dp(o),l=s===`reboot`||Qs(c)?c:no(c,e);if(s===`reboot`)return rl(l);let u=Z(l)&&e>0?Ul(e,t,l,n,i):du(e,t,0,n,i,s)(l);if(l.challenges?.pausedFactory&&Z(l)&&!Z(u))return rl(u);let d=rl(r?pu(e,l,u):fu(u));return s===`factory`||u===l||e<=0||d.purge?.count!==l.purge?.count?d:{...d,purge:{...d.purge,cycleSeconds:Y(d.purge.cycleSeconds??0)+e}}},hu=(e,t=di)=>{let n=Math.min(Y(e),t,di);return Math.floor(n*(n>600?ui:1))},gu=(e,t=1)=>n=>{let r=hu(e,bc(n)),i=n;for(let e=0;e<r;e++)i=mu(1,t,{isActivePlay:!1})(i);return _u(e)(i)},_u=e=>t=>{let n=Math.min(24,Math.floor(Y(e)/3600));return n>0?Lc(t,`longestSleepHours`,n,`max`):t},vu=(e,t=di)=>Math.floor(Math.min(Y(e),t,di))-hu(e,t),yu=(e,t=1,n)=>r=>{let i=vu(e,n??bc(r)),a=r;for(let e=0;e<i;e++)a=mu(1,t,{isActivePlay:!1})(a);return a},bu=e=>{let t=Math.max(0,Math.floor(Y(e))),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},xu=e=>{let t=K[0],n=e.prestigeSpeedBonusUnlocked?Y(e.purge?.count??0):0,r=wo(e,`flatRate`)===t.id;return Math.floor((e.owned?.[t.id]??0)*Ys(e)*ll(e)*ul(e)*(1+n*_i)*yl(e,t.id)*kc(e,t.id)*(r?1:_l(e.purchaseLevels?.[t.id]??1,gl(e)))*Do(e,t.id)*$g(e.intro,Fn[t.id]+1)*Qo(e,t.id))*8/eu(e,t.id)},Su=(e,t)=>e.resources[t.costResourceId]??0,Cu=(e,t)=>e.purchased?.[t]??0,wu=(e,t)=>n=>{if(Wl(n))return n;let r=Oo(n,e);if(!r||!Gl(n)(r))return n;let i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=Lo(n),s=Es(r,i,o,a,Su(n,r),t);if(s<=0)return n;let c=zo(r,i)*s,l=Cu(n,e)+s,u=a+s,d=u>=o;return Pc(n,Ic({...Bs(n),resources:{...n.resources,[r.costResourceId]:Y((n.resources[r.costResourceId]??0)-c),[e]:(n.resources[e]??0)+s},owned:{...n.owned,[e]:(n.owned[e]??0)+s},purchased:{...n.purchased,[e]:l},purchaseLevels:{...n.purchaseLevels,[e]:d?i+1:i},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:d?0:u}},e),e)},Tu=(e,t)=>n=>Bl(e,n,wu(e,t)(n)),Eu=e=>!!e.buyMaxUnlocked||tl(e,`buyMaxRush`),Du=e=>Y(e.purge?.count??0)>=1||Y(e.era?.count??0)>=1||Xr.some(t=>!!e.intro?.[t.autoFlagField]),Ou=e=>Du(e)||Eu(e),ku=e=>t=>{let n=t;for(let t=0;t<gi;t++){let t=e(n);if(t===n)break;n=t}return n},Au=(e,t)=>{let n=Oo(e,t.id)??t,r=e.purchaseLevels?.[n.id]??1,i=Lo(e),a=e.purchaseLevelProgress?.[n.id]??0;return Es(n,r,i,a,Su(e,n),i)>=i-a},ju=(e,t)=>{let n=Oo(e,t.id)??t;if((e.purchaseLevelProgress?.[n.id]??0)>0)return!1;let r=e.purchaseLevels?.[n.id]??1,i=Lo(e);return Es(n,r,i,0,Su(e,n),i)>=i},Mu=e=>t=>{if(Wl(t))return t;let n=Oo(t,e);if(!n||!Gl(t)(n))return t;if(!ju(t,n))return Tu(e,2**53-1)(t);let r=t;for(let t=0;t<1024&&ju(r,n);t++){let t=Tu(e,2**53-1)(r);if(t===r)break;r=t}return r},Nu=e=>t=>Bl(e,t,Mu(e)(t)),Pu=(e,t)=>n=>{if(Wl(n))return n;let r=Oo(n,e);if(!r||!Gl(n)(r))return n;let i=n;for(let n=0;n<Math.min(t,gi)&&ju(i,r);n++){let t=Tu(e,2**53-1)(i);if(t===i)break;i=t}return i},Fu=(e,t)=>n=>Bl(e,n,Pu(e,t)(n)),Iu=(e,t)=>{let n=Oo(e,t);if(Wl(e)||!n||!Gl(e)(n)||!ju(e,n))return{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0};let r=e,i=0,a=0;for(let e=0;e<1024&&ju(r,n);e++){let e=Tu(t,2**53-1)(r);if(e===r)break;let o=r.purchaseLevels?.[t]??1,s=Lo(r);a=Ts(n,o,s,0,s),i+=a,r=e}let o=Lo(r),s=r.purchaseLevels?.[t]??1,c=Math.min(o-1,Es(n,s,o,0,Su(r,n),o));return{levels:(r.purchaseLevels?.[t]??1)-(e.purchaseLevels?.[t]??1),cost:i,lastLevelCost:a,partialQuantity:c,partialCost:c>0?Ts(n,s,o,0,c):0}},Lu=(e,t)=>n=>{if(!Pn[e]||t<=0)return n;let r=Lo(n),i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=Cu(n,e),s=a+t,c=Math.floor(s/r),l=s%r,u=i+c,d=o+t;return Pc(n,Ic({...n,resources:{...n.resources,[e]:(n.resources[e]??0)+t},owned:{...n.owned,[e]:(n.owned[e]??0)+t},purchased:{...n.purchased,[e]:d},purchaseLevels:{...n.purchaseLevels,[e]:u},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:l}},e),e)},Ru=e=>{let t=Math.floor(Number(e?.unlockedDiskSteps));return Math.min(10*ni.length,Number.isFinite(t)&&t>=1?t:1)},zu=e=>{let t=Ru(e),n=Math.floor((t-1)/ni.length),r=t-1-n,i=0;for(let n=1;n<=10;n+=1){let r=Math.min(ni.length-1,Math.max(0,t-1-(n-1)*ni.length)),a=Number(e?.poolExponentBonuses?.[n]);i+=Math.min(r,Number.isFinite(a)?Math.min(2,Math.max(0,Math.floor(a))):0)}let a=Kr,o=1-Wc(e,(1-a)**2);return 1-(1-Gr)*a**(n+i)*o**(r-i)},Bu=(e,t=Gr)=>{let n=e/8;return!Number.isFinite(n)||n<=0?0:n**t},Vu=e=>wr.slice(0,Uc(e)).some(e=>e.syncedBitrate),Hu=(e,t)=>{if(!(e>=8)||!Number.isFinite(e))return Math.max(0,e);let n=8;for(;Vd(n*t)<=e;)n*=t;return n},Uu=e=>Hu(e,2),Wu=e=>Hu(e,4),Gu=e=>!(e>8)||!Number.isFinite(e)?e:8*4**Math.ceil(Math.log(e/8)/Math.log(4)-1e-9),Ku=e=>Vu(e)?Uu(e.capacity??0):e.speedCapacity??e.capacity??0,qu=e=>{let t=kr,n=Math.floor(Number(e?.bitrateGainLevel));if(!Number.isFinite(n))return 2**t.length;let r=t.filter(t=>(e?.capacity??0)>=t).length;return 2**Math.min(t.length,Math.max(0,n,r))},Ju=e=>Bu(Ku(e),zu(e))*qu(e),Yu=e=>e.capacity>0?Math.min(1,e.bits/e.capacity):0,Xu=e=>ro(Yu(e),Od(e)),Zu=e=>Xu(e),Qu=e=>1+(e?.dataStreamTapBonusPercent??0)/100,$u=e=>Zu(e)/100,ed=e=>Ju(e)*Qg(e)*Qu(e),td=e=>ed(e)*$u(e),nd=e=>e?.byteCreated&&!e.mainGameUnlocked&&e.capacity<8e3,rd=e=>Math.floor(Math.log10(e/8)+1e-9),id=e=>8*10**(rd(Math.max(e,8))+1),ad=e=>{if(!(e>8)||!Number.isFinite(e))return e;let t=rd(Wr(md()).endBits);if(rd(e)>=t)return 8*10**t;let n=8*10**rd(e);if(Math.abs(e-n)<=n*1e-9)return n;let r=Vd(e)/8;return 8*10**Math.ceil(Math.log10(r)-1e-9)},od=e=>e.capacity,sd=e=>nd(e)?Math.max(8,Vd(Math.ceil(Ju(e)*6))):_f(e),cd=100,ld=e=>{let t=!!e?.speedUpgradeQueued;if(!t&&!e?.capacityUpgradeQueued)return null;let n=t?sd(e):od(e),r=t?e.speedUpgradeProgress:e.capacityUpgradeProgress,i=Number.isFinite(r)&&r>0?r:0,a=Qu(e),o=cd*a,s=Ju(e)*a;return{kind:t?`speed`:`capacity`,cost:n,progress:i,multiplierPercent:o,rate:s}},ud=e=>{if(e.intro.byteCreated&&Ff(e)){let t=e.intro.dataStreamTapBonusPercent??0;return t>=100?e:{...e,intro:{...e.intro,dataStreamTapBonusPercent:Math.min(100,t+il(e,`pingTap`))}}}if(e.intro.bits>=e.intro.capacity)return e;let t=e.intro.byteCreated?Math.max(1,Math.floor(Ju(e.intro))):1,n=Math.min(e.intro.capacity,e.intro.bits+t),r=n<e.intro.capacity?e.intro.bitsRemainder??0:0;return{...e,intro:{...e.intro,bits:n,bitsRemainder:r}}},dd=e=>{if(!ir.enabled)return e;let t=e.achievements??ws().achievements,n=rl({...e,achievements:{...t,counters:{...t.counters,pings:(t.counters?.pings??0)+1}}});return Bc(n)?Lc(n,`automatedPings`,1,`max`):n},fd=e=>{let t=ud(e);return t===e?e:dd(t)},pd=e=>e.intro.byteCreated||e.intro.bits<8?e:{...e,intro:{...e.intro,bits:e.intro.bits-8,byteCreated:!0,capacityUpgradeQueued:!1}},md=()=>10,hd=e=>{let t=Om(e);return t?Math.ceil(t/ni.length):null},gd=(e,t)=>{if(!Number.isInteger(t)||t<1||t>md())return!1;let n=(t-1)*ni.length+1;return ni.every((t,r)=>{let i=dp(n+r);return(e.intro?.disksBuiltTotal?.[i]??0)>=9})},_d=e=>{let t=(e-1)*ni.length+1;return ni.map((e,n)=>dp(t+n))},vd=(e,t)=>Object.fromEntries(t.map(t=>[t,Math.max(e.disks?.[t]??0,(e.disksBuiltTotal?.[t]??0)-1)])),yd=(e,t,n)=>{if(!e)return e;let r=hd(t),i=e[r];return!i||n<=(i[t]??0)?e:{...e,[r]:{...i,[t]:Math.min(n,9)}}},bd=(e,t)=>{let n=e.intro,r=n.poolFlushRecovery?.[t];if(!r&&!Sd(e,t))return null;let i=_d(t),a=r??vd(n,i),o=i.map(e=>Math.min(9,Math.max(0,Math.floor(Number(a[e])||0)))),s=i.length*9,c=o.reduce((e,t)=>e+t,0);return c===s?null:{total:s,restored:c,readSize:i[0],remainingSizes:i.filter((e,t)=>o[t]<9)}},xd=(e,t)=>Object.keys(e.intro?.dataLakes??{}).some(n=>{let r=Number(n);return r<t&&!!Mm(e,r)?.rebuilding}),Sd=(e,t)=>!!Mm(e,t)?.rebuilding,Cd=(e,t)=>!Number.isInteger(t)||t<1||t>md()?!1:t===1||gd(e,t-1),wd=e=>{let t=0;for(let n=1;n<=md()&&Cd(e,n);n+=1)t=n;return t},Td=e=>8*Vr**e,Ed=e=>Dd(e.intro),Dd=e=>{let t=1;for(let n=2;n<=md()&&!((e?.capacity??0)<Td(n));n+=1)t=n;return t},Od=(e,t=Dd(e))=>Number.isFinite(e?.foundrySpeedSelection)?Math.min(t,Math.max(1,e.foundrySpeedSelection)):t,kd=[[`foundryHandoff`,60],[`foundrySlowWins`,600],[`foundrySprint`,3600]],Ad=e=>kd.find(([t])=>tl(e,t))?.[1]??36e3,jd=(e,t)=>{let n=e.intro?.foundrySpeedSavedAtMs;if(!Number.isFinite(n))return 0;let r=Ad(e);return Math.min(r,Math.max(0,r-(t-n)/1e3))},Md=(e,t)=>{let n=e?.poolFoundrySpeedSelections?.[t];return Number.isInteger(n)&&n>=1&&n<=md()?n:null},Nd=(e,t,n=Dd(e))=>{let r=Md(e,t);return r===null?Od(e,n):Math.min(n,r)},Pd=(e,t,n)=>n>=2&&Number.isFinite(t)&&jd(e,t)===0,Fd=(e,t)=>Number.isInteger(e)&&e>=1&&e<=t,Id=(e,t,n,r=0)=>({...e,intro:{...t,foundrySpeedSavedAtMs:n,foundrySpeedPracticeScope:r}}),Ld=(e,t)=>n=>{let r=Dd(n.intro);return!Pd(n,t,r)||!Fd(e,r)||e===Od(n.intro,r)?n:Id(n,{...n.intro,foundrySpeedSelection:e===r?null:e},t)},Rd=(e,t,n)=>r=>{let i=Dd(r.intro);if(!Pd(r,n,i)||!Number.isInteger(e)||e<1||e>i||t!==null&&!Fd(t,i)||t===Md(r.intro,e)||t!==null&&t===Nd(r.intro,e,i))return r;let a={...r.intro.poolFoundrySpeedSelections};return t===null?delete a[e]:a[e]=t,Id(r,{...r.intro,poolFoundrySpeedSelections:a},n,e)},zd=(e,t,n,r,i,a,o)=>{if(!ir.enabled||o<2||tl(e,`foundryHandoff`))return e;let s=Md(e.intro,t),c=e.intro.foundrySpeedPracticeScope;if(c!==t&&(c!==0||s!==null))return e;let l=a===1?i:i/4;return l>0&&n<l&&r>=l?tl(e,`foundrySprint`)?tl(e,`foundrySlowWins`)?t>=4&&c===t&&s!==null&&a!==Od(e.intro,o)?Lc(e,`foundryHandoff`,1,`max`):e:a>1?Lc(e,`foundrySlowWins`,1,`max`):e:a===1?Lc(e,`foundrySprint`,1,`max`):e:e},Bd=[1,2,4,8,16,32,64,125,250,500],Vd=e=>{if(!Number.isFinite(e))return 0;if(e<8)return Math.max(0,e);let t=Math.max(0,Math.round(Math.log2(e/8)));return Bd[t%10]*1e3**Math.floor(t/10)*8},Hd=e=>Number.isFinite(e)?e<8?Math.max(0,e):8*2**Math.round(Math.log2(e/8)):0,Ud=e=>Number.isFinite(e)?e<8?Math.max(0,e):10**rd(e)*8:0,Wd=(e,t)=>{if(!Number.isInteger(t)||t<1||t>Ed(e))return 0;let n=(Kd(e,t)/8)**zu(e.intro),r=Ju(e.intro??{})/8,i=Hd(Math.min(r,n)*8),a=Math.max(0,Mm(e,t)?.bandwidthSteps??0);if(a===0)return i;let o=i;for(let e=0;e<a;e+=1)o=Hd(o*Math.SQRT2);if(t>=md())return o;let s=Wd(e,t+1);return Math.max(i,Math.min(o,s/2))},Gd=(e,t)=>{let n=Ud(e??0),r=t===1?Wr(1).startBits:Wr(t-1).endBits,i=Wr(t).endBits;return Math.min(Math.max(n,r),i)},Kd=(e,t)=>!Number.isInteger(t)||t<1||t>Ed(e)?0:Gd(e.intro?.capacity??0,t),qd=(e,t)=>Kd(e,t),Jd=(e,t)=>t<=Ed(e)?qd(e,t):Gd(Td(t),t),Yd=(e,t)=>e.intro?.poolBuffers?.[t]??0,Xd=(e,t)=>{let n=qd(e,t);return n>0?Math.min(1,Yd(e,t)/n):0},Zd=(e,t)=>ro(Xd(e,t),Nd(e.intro,t)),Qd=(e,t)=>e.intro?.poolTapBonusPercents?.[t]??0,$d=(e,t)=>Zd(e,t),ef=(e,t)=>1+Qd(e,t)/100,tf=(e,t)=>t_(e.intro,t)*ef(e,t),nf=(e,t)=>$d(e,t)/100*tf(e,t),rf=(e,t)=>{let n=Ju(e.intro??{});for(let r=1;r<t;r+=1)n=Math.max(0,n-Wd(e,r));return Math.min(Wd(e,t),n)},af=e=>t=>{if(!Number.isInteger(e)||e<1||e>Ed(t))return t;let n=Qd(t,e);return n>=100?t:dd({...t,intro:{...t.intro,poolTapBonusPercents:{...t.intro.poolTapBonusPercents??{},[e]:Math.min(100,n+il(t,`pingTap`))}}})},of=e=>t=>{let n=il(t,`pingDecay`)*e,r=t.intro.dataStreamTapBonusPercent??0,i=n>0?Math.max(0,r-n):r,a=Math.min(i,100),o=t.intro.poolTapBonusPercents??{},s=!1,c={};return Object.keys(o).forEach(e=>{let t=o[e],r=n>0?Math.max(0,t-n):t,i=Math.min(r,100);i!==t&&(s=!0),c[e]=i}),a===r&&!s?t:{...t,intro:{...t.intro,dataStreamTapBonusPercent:a,poolTapBonusPercents:c}}},sf=e=>t=>{if(!Ff(t))return t;let n=Ed(t);if(n<1)return t;let r=t.intro.bits,i={...t.intro.poolBuffers??{}},a={...t.intro.dataLakes},o=!1,s=t;for(let c=1;c<=n;c+=1){let l=rf(t,c);if(l<=0||r<=0)continue;let u=Nd(t.intro,c,n),d=i[c]??0,f=qd(t,c),p=Math.max(0,f-d),m=l*tf(t,c),h=e;if(p>0){let t=ao(d,f,m,e,u),a=Math.min(t,p,r);if(a>0&&(r-=a,i[c]=d+a,o=!0),a>0&&(s=zd(s,c,d,d+a,f,u,n)),a<p||r<=0)continue;let l=io(d,f,f,m,u)??e;h=Math.max(0,e-l)}if(h<=0||!sh(t,c)||!gd(t,c)||Wh(t,c))continue;let{lake:g,remainingBits:_,changed:v}=zh(t,c,l*ef(t,c)*oh(t,c),h,r);v&&(a[c]=g,r=_,o=!0)}return o?{...s,intro:{...s.intro,bits:r,poolBuffers:i,dataLakes:a}}:t},cf=e=>{if(!e?.intro)return e;let t=!!e.intro.capacityUpgradeQueued&&(!e.intro.byteCreated||mf(e)),n=!!e.intro.speedUpgradeQueued&&(!e.intro.byteCreated||e.intro.capacityUpgradeQueued),r=t||n,i={...e.intro};t&&Object.assign(i,{capacityUpgradeQueued:!1,capacityUpgradeProgress:0}),n&&Object.assign(i,{speedUpgradeQueued:!1,speedUpgradeProgress:0});let a=Math.max(0,i.capacity??8);a!==i.capacity&&(r=!0,i.capacity=a);let o=1;for(let[e,t]of Object.entries(i.disksBuiltTotal??{}))t>0&&(o=Math.max(o,Om(Number(e))??1));for(let[e,t]of Object.entries(i.diskProvisionPasses??{}))t>0&&(o=Math.max(o,Om(Number(e))??1));i.diskBuild?.size>0&&(o=Math.max(o,Om(i.diskBuild.size)??1)),o>Ru(i)&&(r=!0,i.unlockedDiskSteps=o);let s={...i.poolExponentBonuses??{}};for(let t=1;t<=10;t+=1){let n=Number(i.dataLakes?.[t]?.resetCount),a=e.achievements?.earned??{},o=`pool${String(t).padStart(2,`0`)}Reset`,c=a[`${o}II`]?2:+!!a[`${o}I`],l=Number(s[t]),u=Number.isFinite(l)?Math.min(2,Math.max(0,Math.floor(l))):0,d=Math.max(u,Number.isFinite(n)?Math.min(2,Math.max(0,Math.floor(n))):0,c);d>u&&(s[t]=d,r=!0)}r&&(i.poolExponentBonuses=s);let c={...e,intro:i};if(i.poolBuffers){let e={...i.poolBuffers},t=!1;for(let n of Object.keys(e)){let r=Number(n);if(!Number.isInteger(r)||r<1||r>md())continue;let i=e[r]??0,a=Jd(c,r),o=Math.min(Math.max(i,0),a);o!==i&&(e[r]=o,t=!0)}t&&(r=!0,i.poolBuffers=e)}if(i.diskProvisionPasses){let t=i.disksBuiltTotal??{},n={...i.diskProvisionPasses},a={...i.poolBuffers??{}},o=!1,s=!1;for(let r of Object.keys(n)){let c=Number(r),l=n[r]??0;if(!(l>0)||(t[c]??0)<9)continue;let u=hd(c);if(u){let t=Jd({...e,intro:{...i,poolBuffers:a}},u),n=a[u]??0,r=Math.min(t,n+l*c);r!==n&&(a[u]=r,s=!0)}delete n[r],o=!0}o&&(r=!0,i.diskProvisionPasses=n),s&&(r=!0,i.poolBuffers=a)}if(i.dataLakes){let e={...i.dataLakes},t=!1;for(let n of Object.keys(e)){let r=e[n];if(!r)continue;let i=r.capacityLevel??0,a=Math.min(Math.max(Math.trunc(i)||0,0),3),o=Number(n);if(!(o>=1&&o<=10))continue;let s=Lh(o),c=Math.max(0,Math.trunc(Number(r.resetCount))||0),l=li[a]+c*ii,u=Math.max(Lm(Im(a,c),l),Math.min(Math.max(Math.trunc(Number(r.depositedUnits))||0,0),l-1)),d=Math.max(Math.trunc(Number(r.depositedUnits))||0,0),f=Math.max(Number(r.fillBits)||0,0);if(d>u&&(f+=(d-u)*s,d=u),f>s){let e=Math.min(Math.floor(f/s+1e-9),u-d);d+=e,f=Math.min(s,f-e*s)}let p=r.lakeTransfer??null;if(p){let e=Number(p.target),t=Number(p.movedBits);p=oi.includes(e)&&Number.isFinite(t)?{target:e,movedBits:Math.min(Math.max(t,0),e*s)}:null}let m=JSON.stringify(p)===JSON.stringify(r.lakeTransfer??null);a===i&&d===(r.depositedUnits??0)&&f===(r.fillBits??0)&&m||(e[n]={...r,capacityLevel:a,depositedUnits:d,fillBits:f,lakeTransfer:p},t=!0)}t&&(r=!0,i.dataLakes=e)}if(!i.diskBuild&&!i.diskBuildQueued){let t={...e,intro:i},n=yp(t),a=Sp(t,n),o=bp(t,n),s=r1(t,n);a>0&&a<o&&s>0&&(r=!0,i.diskBuildQueued=!0,i.diskBuildQueuedByReplay=Number.isFinite(s))}let l=Math.min(Math.max(i.dataStreamTapBonusPercent??0,0),100);if(l!==i.dataStreamTapBonusPercent&&(r=!0,i.dataStreamTapBonusPercent=l),i.poolTapBonusPercents){let e={...i.poolTapBonusPercents},t=!1;for(let n of Object.keys(e)){let r=e[n],i=Math.min(Math.max(r??0,0),100);i!==r&&(e[n]=i,t=!0)}t&&(r=!0,i.poolTapBonusPercents=e)}return r?{...e,intro:i}:e},lf=(e,t)=>{if((e.intro?.disks?.[t]??0)<=0||e.intro?.diskBuild?.size===t)return!1;let n=bm(e,t);return!n||Fn[n.id]>=ko(e)?!1:(e.purchaseLevelProgress?.[n.id]??0)===0},uf=e=>Object.keys(e.intro?.disks??{}).map(Number).some(t=>lf(e,t)),df=(e,t)=>{if(!t||t>Ed(e))return 0;let n=Lh(t),r=e.intro?.diskCache?.[n]??0;return Math.max(0,n-r)},ff=e=>{if(!Ff(e)||e.intro.diskBuild||hp(e)||vp(e))return!1;let t=yp(e);if(Sp(e,t)>=bp(e,t))return!0;let n=hd(t);return Sd(e,n)||xd(e,n)?!1:Wd(e,n)>0&&qd(e,n)>=t},pf=e=>{if(!(e.intro?.poolResetRebuildingCount>0))return e;let t=e;for(let e=1;e<=md();e+=1){let n=Mm(t,e);if(!n?.rebuilding)continue;let r=_d(e);if(!t.intro.poolFlushRecovery?.[e]){let{intro:n}=t;t={...t,intro:{...n,poolFlushRecovery:{...n.poolFlushRecovery,[e]:vd(n,r)}}}}let i=r.find(e=>(t.intro.disksBuiltTotal?.[e]??0)<9);if(!i){t=Dh(e,!1)({...t,intro:{...t.intro,poolResetRebuildingCount:Math.max(0,(t.intro.poolResetRebuildingCount??1)-1),dataLakes:{...t.intro.dataLakes,[e]:{...n,rebuilding:!1}}}});continue}if(qd(t,e)<i)continue;let a=t.intro.disksBuiltTotal?.[i]??0,o=t.intro.disks?.[i]??0;a>0&&o<a||(t={...t,intro:{...t.intro,disksBuiltTotal:{...t.intro.disksBuiltTotal,[i]:a+1},poolFlushRecovery:yd(t.intro.poolFlushRecovery,i,a)}})}return t},mf=e=>{let t=md(),{endBits:n}=Wr(t);return Kd(e,t)>=n},hf=e=>{let t=e.intro.capacity,n=t<(e.intro.foundryResetCaps?.capacity??0),r=t>=Yr&&!n?Nf(e):e,i=id(r.intro.capacity),a=Vu(r.intro)?i:r.intro.speedCapacity??r.intro.capacity;return sp({...r,intro:{...r.intro,speedCapacity:a,capacity:i,...t<8e3&&i>=8e3?{bitsRemainder:0,byteCreditRemainder:0}:{},capacityUpgradeQueued:!1,capacityUpgradeProgress:0}})},gf=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated?!1:!mf(e)},_f=e=>Vd(Ku(e)*2),vf=e=>Ku(e)*4,yf=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated||Vu(t)?!1:Vd(vf(t))<=t.capacity},bf=e=>{let t=e.intro??{};return(nd(t)||Oc(e))&&!t.capacityUpgradeQueued&&!Vu(t)&&Vd(vf(t))<=t.capacity},xf=e=>yf(e)?Ef({...e,intro:{...e.intro,speedUpgradeQueued:!0,speedUpgradeProgress:0}}):e,Sf=e=>{if(!e.intro?.speedUpgradeQueued||!Vu(e.intro))return e;let t=Math.max(0,Number(e.intro.speedUpgradeProgress)||0);return{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+t),speedUpgradeQueued:!1,speedUpgradeProgress:0}}},Cf=(e,t,n,r)=>{let i=Math.min(t.cost,t.progress+n),a={...e.intro,bits:e.intro.bits-r},o=t.cost-i<=so;if(t.kind===`speed`)return o?{...e,intro:{...a,speedCapacity:vf(a),speedUpgradeQueued:!1,speedUpgradeProgress:0}}:{...e,intro:{...a,speedUpgradeProgress:i}};let s={...e,intro:{...a,capacityUpgradeProgress:i}};return o?hf(s):s},wf=(e,t,n)=>{let{intro:r}=e;if(!r.diskBuildQueued||r.diskBuildQueuedByReplay||Ed(e)!==1||!Ip(e))return 0;let i=Math.max(0,qd(e,1)-Yd(e,1)),a=rf(e,1)*tf(e,1);return Math.min(i,Math.min(a,t.rate/2)*n)},Tf=(e,t,n)=>{let r=e.intro.bits-wf(e,t,n),i=Math.max(0,Math.min(r,t.rate*n,t.cost-t.progress));return Cf(e,t,i,i)},Ef=e=>{if(!nd(e.intro))return e;let t=ld(e.intro),n=Math.max(0,Math.min(e.intro.bits,t.cost-t.progress));return n>0?Cf(e,t,n,n):e},Df=e=>t=>t.intro?.speedUpgradeQueued?Vu(t.intro)?Sf(t):Tf(t,ld(t.intro),e):t,Of=e=>kf(e),kf=e=>gf(e)?Ef({...e,intro:{...e.intro,capacityUpgradeQueued:!0,capacityUpgradeProgress:0}}):e,Af=e=>t=>t.intro?.capacityUpgradeQueued?mf(t)?jf(t):Tf(t,ld(t.intro),e):t,jf=e=>e.intro?.capacityUpgradeQueued??!1?{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+(e.intro.capacityUpgradeProgress??0)),capacityUpgradeQueued:!1,capacityUpgradeProgress:0}}:e,Mf=[`computeCoresMergeRemainingSeconds`,`computeNodesMergeRemainingSeconds`,`computeClustersMergeRemainingSeconds`,`computeNetworksMergeRemainingSeconds`,`computeGridsMergeRemainingSeconds`,`computeFabricsMergeRemainingSeconds`,`computeCloudsMergeRemainingSeconds`,`computeDatacentersMergeRemainingSeconds`,`computeSupercomputersMergeRemainingSeconds`],Nf=e=>{let t=e.intro??{},n=!1,r={...t};for(let e of ti)(r[e]??0)!==0&&(r[e]=0,n=!0);for(let e of Mf)(r[e]??0)!==0&&(r[e]=0,n=!0);Object.keys(r.computeChargeSeconds??{}).length>0&&(r.computeChargeSeconds={},n=!0);let i=(r.computeBoostType??null)!==null||(r.computeBoostStacks??0)!==0||(r.computeBoostRemainingSeconds??0)!==0||r.computeBoostTierIndex!=null;return(Object.keys(r.computeBoosts??{}).length>0||i)&&(r.computeBoosts={},delete r.computeBoostType,delete r.computeBoostTierIndex,delete r.computeBoostStacks,delete r.computeBoostRemainingSeconds,n=!0),n?{...e,intro:r}:e},Pf=e=>(e.intro?.capacity??0)>=qr,Ff=e=>Pf(e)&&(!ir.enabled||tl(e,`kibiNotKilo`)||Jc(e,zr.kibiNotKilo.condition)),If=[`B`,...K.map(e=>e.symbol)],Lf=1e3,Rf=[`b`,...If.slice(1).map(e=>e.replace(/B$/,`b`))],zf=e=>{let t=1,n=0;for(;e/t>=Lf&&n<Rf.length-1;)t*=Lf,n+=1;return{symbol:Rf[n],divisor:t}},Bf=e=>{let t=8,n=0;for(;e/t>=Lf&&n<If.length-1;)t*=Lf,n+=1;return{symbol:If[n],divisor:t}},Vf=[`B`,...K.map(e=>e.symbol)],Hf=(e,t)=>{if(!t)return null;let n=8,r=0;for(;e/n>=1e3&&r<Vf.length-1;)n*=Vr,r+=1;return{symbol:Vf[r],divisor:n}},Uf=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t,Wf=e=>{let t=Math.floor(e);return`${X(t)} bit${t===1?``:`s`}`},Gf=3,Kf=5,qf=e=>e>=4?Kf:4,Jf=e=>{let t=e>=1?Math.floor(Math.log10(e))+1:1;return Math.min(Gf,Math.max(0,qf(t)-t))},Yf=(e,t)=>{if(t){let n=e/t.divisor,r=Uf(n,Jf(n));return r>0&&r<1?Wf(e):`${X(r)} ${t.symbol}`}return Wf(e)},Xf=Array.from({length:4},(e,t)=>new Intl.NumberFormat(`en-US`,{minimumFractionDigits:t,maximumFractionDigits:t})),Zf=(e,t)=>{if(!t)return Wf(e);let n=e/t.divisor,r=Jf(n),i=Uf(n,r);return i>0&&i<1?Wf(e):i===0?`${X(i)} ${t.symbol}`:`${Xf[r].format(i)} ${t.symbol}`},Qf=e=>{if(!(e>0))return`0`;let t=Math.min(1,10**(Math.floor(Math.log10(e))-2));return Number((Math.floor(e/t+1e-9)*t).toPrecision(12)).toLocaleString(`en-US`,{maximumFractionDigits:2})},$f=e=>e.replace(/^[\d,]*\.?\d+/,e=>Qf(Number(e.replace(/,/g,``)))),ep=e=>Yf(e,Hf(e,!0)),tp=[`B`,...K.map(e=>e.symbol.replace(/B$/,`iB`))],np=e=>{let t=8,n=0;for(;e/t>=1024&&n<tp.length-1;)t*=Br,n+=1;return{symbol:tp[n],divisor:t}},rp=e=>Yf(e,np(e)),ip=e=>Yf(e,Bf(e)),ap=e=>zo(K[0],e.purchaseLevels?.[K[0].id]??1)*8,op=e=>{let t=ap(e);return e.intro.bits<t?e:Lu(K[0].id,1)({...e,intro:{...e.intro,bits:e.intro.bits-t}})},sp=e=>{if(!Pf(e)||!ir.enabled||tl(e,`kibiNotKilo`))return e;let t=e.achievements??{counters:{pings:0}};return{...e,achievements:{...t,earned:{...t.earned,[br]:!0}}}},cp=e=>{if(e.intro?.mainGameUnlocked||!Ff(e))return e;let{disksBuiltTotal:t,disks:n}=e.intro;return[t,n].some(e=>Object.values(e??{}).some(e=>e>0))?{...e,intro:{...e.intro,mainGameUnlocked:!0}}:e},lp=e=>t=>{let n=t.intro;if(!n.byteCreated||e<=0)return t;let{bits:r,capacity:i}=n,a=i>=8e3?8:1,o=a===1?`bitsRemainder`:`byteCreditRemainder`,s=n[o]??0;if(r>=i)return s===0?t:{...t,intro:{...n,[o]:0}};let c=ed(n);if(!(c>0))return t;let l=Od(n),u=Math.min(i,r+s),d=i-u,f=ao(u,i,c,e,l);if(f>=d&&(s+d)%a>1e-9){let t=d>0?io(u,i,i,c,l):0;f+=Math.max(0,e-t)*c/l}let p=s+f,m=Math.floor((p+so)/a)*a,h=Math.min(i,r+m),g=h<i?Math.max(0,p-m):0;return h===r&&g===s?t:{...t,intro:{...n,bits:h,[o]:g}}},up=e=>{let t=K[0].id,n=e.purchaseLevelProgress?.[t]??0,r=Bo(Lo(e),n,2**53-1),i=ap(e),a=i>0?Math.floor(e.intro.bits/i):r,o=Math.min(r,a);if(o>0){let n=o*i;return Lu(t,o)({...e,intro:{...e.intro,bits:e.intro.bits-n}})}return e},dp=e=>Jr*10**(Math.max(1,Number.isFinite(e)?Math.floor(e):1)-1),fp=e=>wd(e)*ni.length,pp=e=>Math.min(fp(e),Ru(e.intro)),mp=e=>dp(Ru(e.intro)),hp=e=>{let t=yp(e);return t<mp(e)&&!Sd(e,hd(t))},gp=e=>e.intro?.diskBuild||!vp(e)?!1:Ru(e.intro)<fp(e),_p=e=>{if(!gp(e))return e;let t=Ru(e.intro)+1,n=U1(e);return{...n,intro:{...n.intro,unlockedDiskSteps:t}}},vp=e=>((e.intro?.disksBuiltTotal??{})[dp(pp(e))]??0)>=9,yp=e=>{let t=e.intro?.disksBuiltTotal??{},n=pp(e),r=1,i=dp(r);for(;r<n&&(t[i]??0)>=9;)r+=1,i=dp(r);return i},bp=(e,t)=>Math.min(10,(e.intro?.disksBuiltTotal?.[t]??0)+1),xp=(e,t)=>t*bp(e,t),Sp=(e,t)=>e.intro?.diskProvisionPasses?.[t]??0,Cp=ip,wp=e=>({symbol:If[e]??If[If.length-1],divisor:8*Lf**e}),Tp=(e,t)=>Yf(e,wp(t)),Ep=Symbol(`foundry buffer observation`),Dp=e=>{if(!(Ep in e))return e;let{[Ep]:t,...n}=e;return n},Op=(e,t)=>t?{bits:Yd(e,t),capacity:qd(e,t)}:{bits:e.intro.bits,capacity:e.intro.capacity},kp=(e,t,n,r,i)=>{let a={},o=Ff(i)?Ed(i):0;for(let s=0;s<=o;s+=1){let o=Op(e,s),c=Op(i,s),{bits:l,capacity:u}=c,d=u-l;if(o.capacity!==u||!(d>0))continue;let f=s?Op(r,s).bits-Op(n,s).bits:t.intro.bits-o.bits,p=o.bits-l+f;if(!(f>0&&p>0)||!(Math.abs(l-o.bits)<=Math.max(1,u*2**-52))&&d>Math.min(f,p))continue;let m=s?wp(s):Hf(u,i.intro.byteCreated);d<=(m?m.divisor/10**Jf(u/m.divisor*(1-2**-52)):1)&&(a[s]=c)}return Object.keys(a).length===0?Dp(i):{...i,[Ep]:a}},Ap=(e,t=0)=>{let n=e[Ep]?.[t];if(!n)return!1;let{bits:r,capacity:i}=Op(e,t);return r===n.bits&&i===n.capacity},jp=(e,t)=>{let n=wp(t);return e>0&&e<n.divisor?Bf(e):n},Mp=(e,t)=>Yf(e,jp(e,t)),Np=(e,t)=>Zf(e,jp(e,t)),Pp=e=>Yf(e,zf(e)),Fp=e=>{let t=e.intro?.disksBuiltTotal??{},n=e.intro?.disks??{},r=yp(e),i=[];for(let t=1;t<=Ed(e);t+=1)i.push(Lh(t));return[...new Set([...Object.keys(t).map(Number),...Object.keys(n).map(Number),r,...i])].filter(e=>(t[e]??0)>0||(n[e]??0)>0||e===r||i.includes(e)).sort((e,t)=>e-t)},Ip=e=>ff(e)&&!uf(e),Lp=e=>{let t=e.intro??{};return!Ff(e)||t.mainGameUnlocked||t.diskBuild?!1:![t.disksBuiltTotal,t.disks,t.poolExponentBonuses].some(e=>Object.values(e??{}).some(e=>e>0))},Rp=e=>{if(!Lp(e))return e;let t=yp(e);return cp({...e,intro:{...e.intro,disksBuiltTotal:{...e.intro.disksBuiltTotal,[t]:1},diskProvisionPasses:{},diskBuildQueued:!1,diskBuildQueuedByReplay:!1}})},zp=e=>!Ip(e)||e.intro.diskBuildQueued?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},Bp=e=>!Ff(e)||e.intro?.diskBuildQueued||hp(e)||e.intro.diskBuild||vp(e)?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},Vp=e=>e.intro?.diskBuildQueued??!1?{...e,intro:{...e.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}:e,Hp=(e=0)=>t=>{if(!(t.intro?.diskBuildQueued??!1)||!Ip(t))return t;let n=yp(t),r=hd(n),i=Sp(t,n),a=bp(t,n),o=!!t.intro?.diskBuildQueuedByReplay,s=o?r1(t,n):1/0;if(s<=0)return{...t,intro:{...t.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}};let c=i>=a,l=Yd(t,r),u=Math.max(0,l-df(t,r)),d=Wd(t,r)*ef(t,r),f=Math.max(0,Math.min(a-i,s)),p=c?0:Math.min(Math.max(0,e)*d,u,f*n);if(!c&&!(p>0))return t;let m=i+p/n,h={...t.intro.poolBuffers,[r]:l-p};if(c||m>=a-1e-9){let{[n]:e,...r}=t.intro.diskProvisionPasses??{};return{...t,intro:{...t.intro,poolBuffers:c?t.intro.poolBuffers:h,diskProvisionPasses:r,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n]:(t.intro.disksBuiltTotal?.[n]??0)+1},diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}}let g=o&&Number.isFinite(s)&&m-i>=s-1e-9;return{...t,intro:{...t.intro,poolBuffers:h,diskProvisionPasses:{...t.intro.diskProvisionPasses,[n]:m},...g?{diskBuildQueued:!1,diskBuildQueuedByReplay:!1}:null}}},Up=200,Wp=(e=0)=>t=>{if(!t.intro?.byteCreated)return t;if(!hp(t))return t.intro.lowerRebuild?{...t,intro:{...t.intro,lowerRebuild:null}}:t;let n=t.intro,r=Math.max(0,e),i=!1;for(let e=0;e<Up;e+=1){let e={...t,intro:n};if(!hp(e))break;let a=yp(e),o=hd(a);if(Sd(e,o)||xd(e,o)||qd(e,o)<a||n.diskBuild)break;let s=n.disksBuiltTotal?.[a]??0,c=n.disks?.[a]??0;if(s>=9&&c>=s)break;let l=Wd(e,o)*ef(e,o);if(!(l>0)||!Number.isFinite(l))break;let u=n.lowerRebuild?.size===a?n.lowerRebuild.progress:0,d=n.poolBuffers?.[o]??0,f=Math.max(0,d-df(e,o)),p=Math.min(r*l,f,Math.max(0,1-u)*a);if(!(p>0))break;let m=u+p/a,h={...n.poolBuffers,[o]:d-p};if(r=Math.max(0,r-p/l),m<1-1e-9){n={...n,poolBuffers:h,lowerRebuild:{size:a,progress:m}},i=!0;break}n={...n,poolBuffers:h,disks:{...n.disks,[a]:c+1},disksBuiltTotal:{...n.disksBuiltTotal,[a]:Math.max(s,c+1)},lowerRebuild:null},i=!0}return i?{...t,intro:n}:t},Gp=e=>t=>{let n=t.intro.diskBuild;if(!n)return t;let r=n.remainingSeconds-e;return r>1e-9?{...t,intro:{...t.intro,diskBuild:{...n,remainingSeconds:r}}}:{...t,intro:{...t.intro,diskBuild:null,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n.size]:(t.intro.disksBuiltTotal?.[n.size]??0)+1}}}},Kp=e=>{let t=Om(e);return t?dp(t+1):e*10},qp=e=>{let t=hd(e);return!!t&&hd(Kp(e))===t},Jp=(e,t)=>e.intro?.diskWriteCache?.[t]??null,Yp=e=>e?Number.isFinite(e.collectedBits)?Math.max(0,e.collectedBits):Math.max(0,e.segmentsCollected??0)*(e.sourceSize??0):0,Xp=e=>e?Array.isArray(e.transfers)?e.transfers:e.transferSize?[{size:e.transferSize,remainingSeconds:e.segmentRemainingSeconds??0,totalSeconds:e.segmentTotalSeconds??0}]:[]:[],Zp=e=>e.totalSeconds>0?e.size*(1-e.remainingSeconds/e.totalSeconds):0,Qp=e=>{if(!e||e.segmentsCollected>=10)return 0;let t=e.sourceSize??0;if(!(t>0))return 0;let n=Math.max(0,Yp(e)-(e.segmentsCollected??0)*t),r=Xp(e).reduce((e,t)=>e+Zp(t),0);return Math.min(1,Math.max(0,(n+r)/t))},$p=e=>!e||e.segmentsCollected<10||e.flushTotalSeconds<=0?0:1-e.flushRemainingSeconds/e.flushTotalSeconds,em=(e,t)=>{let n=Jp(e,t);if(!n||n.segmentsCollected>=10)return!1;let r=Xp(n);return r.length>0&&r.every(t=>xm(e,t.size))},tm=e=>{let t=Om(e);if(!t||t<=1)return null;let n=dp(t-1),r=hd(e);return r&&hd(n)===r?n:null},nm=(e,t)=>!tm(t)||e.intro.diskBuild?.size===t||e.intro.diskWriteCache?.[t]?!1:(e.intro.disksBuiltTotal?.[t]??0)>(e.intro.disks?.[t]??0),rm=(e,t,n=!1)=>({sourceSize:tm(t),segmentsCollected:0,collectedBits:0,transfers:[],flushRemainingSeconds:0,flushTotalSeconds:0,expedite:n}),im=(e,t)=>{if(!tm(t)||e.intro?.diskBuild?.size===t||(e.intro?.disksBuiltTotal?.[t]??0)<=(e.intro?.disks?.[t]??0))return!1;let n=Jp(e,t);return!n||!n.expedite&&n.segmentsCollected<10},am=(e,t)=>!!Jp(e,t)?.expedite,om=e=>t=>{if(!im(t,e))return t;let n=Jp(t,e);return{...t,intro:{...t.intro,diskWriteCache:{...t.intro.diskWriteCache??{},[e]:n?{...n,expedite:!0}:rm(t,e,!0)}}}},sm=(e,t)=>{let n=e[t]??0;if(n<=1){let{[t]:n,...r}=e;return r}return{...e,[t]:n-1}},cm=(e,t)=>{let n=Wd(e,hd(t))*5;return t/Math.max(n,Number.MIN_VALUE)},lm=(e,t,n,r)=>{let i=hd(t),a={};for(let[n,r]of Object.entries(e.intro.diskWriteCache??{}))if(Number(n)!==t)for(let e of Xp(r))a[e.size]=(a[e.size]??0)+1;for(let e of r)a[e.size]=(a[e.size]??0)+1;let o=[],s=n,c=_d(i).filter(e=>e<t).sort((e,t)=>t-e);for(let t of c){if(e.intro.diskBuild?.size===t||xm(e,t))continue;let n=(e.intro.disks?.[t]??0)-(a[t]??0);for(;n>0&&t<=s*(1+1e-9);)o.push(t),s-=t,--n}return o},um=1-1e-9,dm=(e,t)=>e.length===t.length&&e.every((e,n)=>e.size===t[n].size&&e.remainingSeconds===t[n].remainingSeconds),fm=e=>t=>{let n=t.intro,r=n.disks??{},i=n.poolFlushRecovery,a={...n.diskWriteCache??{}},o=!1,s=null;for(let e of Object.keys(a).map(Number)){let i=a[e];if(!i)continue;let c=hd(i.sourceSize);if(c===hd(e)||(i.segmentsCollected??0)>=10)continue;let l=Math.max(0,i.segmentsCollected??0),u=r[i.sourceSize]??0,d=Math.max(0,(n.disksBuiltTotal?.[i.sourceSize]??0)-u),f=Math.min(d,l);f>0&&(r={...r,[i.sourceSize]:u+f});let p=(l-f)*i.sourceSize;p>0&&c&&(s??={...n.poolBuffers??{}},s[c]=Math.min((s[c]??0)+p,Jd(t,c)));let{[e]:m,...h}=a;a=h,o=!0}let c={...t,intro:{...n}};Object.defineProperties(c.intro,{disks:{get:()=>r,enumerable:!0},diskWriteCache:{get:()=>a,enumerable:!0},poolBuffers:{get:()=>s??n.poolBuffers,enumerable:!0}});let l=Object.keys(n.disksBuiltTotal??{}).map(Number).sort((e,t)=>e-t);for(let e of l){let t=c;nm(t,e)&&(a[e]=rm(t,e),o=!0)}let u=Object.keys(a).map(Number).sort((e,t)=>+!!a[t]?.expedite-!!a[e]?.expedite||e-t);for(let l of u){let u=a[l];if(!u)continue;let d=hd(l),f=ef(t,d),p=(n.disksBuiltTotal?.[l]??0)>(r[l]??0);if((u.segmentsCollected??0)>=10){if(!p)continue;let t=u.flushRemainingSeconds-e*f;if(t>1e-9){t!==u.flushRemainingSeconds&&(a[l]={...u,flushRemainingSeconds:t},o=!0);continue}r={...r,[l]:(r[l]??0)+1},i=yd(i,l,r[l]);let{[l]:n,...s}=a;a=s,o=!0;continue}if(!p)continue;let m=u.sourceSize??tm(l);if(!(m>0))continue;let h=Xp(u),g=Yp(u),_=[];for(let t of h){if(xm(c,t.size)){_.push(t);continue}let n=t.remainingSeconds-e*f;n>1e-9?_.push({...t,remainingSeconds:n}):(r[t.size]??0)>0&&(r=sm(r,t.size),g+=t.size)}if(d){let e=(s??n.poolBuffers??{})[d]??0,t=Math.max(0,e-df(c,d)),r=Math.max(0,l-g);_.length>0&&t>=r&&(_=[]);let i=_.reduce((e,t)=>e+t.size,0),a=Math.min(t,Math.max(0,r-i));a>0&&(s??={...n.poolBuffers??{}},s[d]=e-a,g+=a)}if(u.expedite&&g<l*um){let e=_.reduce((e,t)=>e+t.size,0);for(let n of lm(c,l,l-g-e,_)){let e=cm(t,n);_.push({size:n,remainingSeconds:e,totalSeconds:e})}}let{transferSize:v,segmentRemainingSeconds:y,segmentTotalSeconds:b,...x}=u,S={...x,sourceSize:m,transfers:_};if(g>=l*um){r={...r,[l]:(r[l]??0)+1},i=yd(i,l,r[l]);let{[l]:e,...t}=a;a=t,o=!0}else S.collectedBits=g,S.segmentsCollected=Math.min(9,Math.floor(g/m+1e-9)),S.collectedBits===u.collectedBits&&S.segmentsCollected===u.segmentsCollected&&Array.isArray(u.transfers)&&dm(S.transfers,u.transfers)&&S.flushRemainingSeconds===u.flushRemainingSeconds&&S.sourceSize===u.sourceSize||(a[l]=S,o=!0)}return o?{...t,intro:{...n,disks:r,diskWriteCache:a,poolFlushRecovery:i,...s?{poolBuffers:s}:null}}:t},pm=(e,t)=>e.intro?.diskReadCacheFlush?.[t]??null,mm=(e,t)=>{let n=t/8,r=Wd(e,hd(t))*2;return n/Math.max(r,Number.MIN_VALUE)},hm=e=>!e||e.totalSeconds<=0?0:1-e.remainingSeconds/e.totalSeconds,gm=(e,t)=>pm(e,t)?xm(e,t):!1,_m=e=>Am(e)===ni[0],vm=(e=0)=>t=>{let n=t.intro?.disksBuiltTotal??{},r=t.intro.diskBuild?.size,i={...t.intro.poolBuffers??{}},a=e=>i[e]??0,o={...t.intro.disks??{}},s={...t.intro.diskCache??{}},c={...t.intro.diskReadCacheFlush??{}},l=t.intro.poolFlushRecovery,u=!1,d=Ed(t),f=e=>{if(!_m(e))return!1;let t=hd(e);return!!t&&t<=d};for(let e in s){let n=Number(e);if(f(n))continue;let r=hd(n);r&&(i[r]=Math.min(a(r)+s[n],Jd(t,r))),delete s[n],u=!0}for(let e in c){let t=Number(e);f(t)||(delete c[t],u=!0)}let p=[];for(let e=1;e<=d;e+=1)p.push(Lh(e));let m=p.filter(e=>e!==r).sort((e,t)=>e-t);for(let e in c){let t=Number(e);(t===r||(n[t]??0)<=(o[t]??0))&&(delete c[t],u=!0)}for(let n of m){if(c[n])continue;let r=hd(n),o=s[n]??0,l=a(r);if(o<n&&l>0&&e>0){let a=e*Wd(t,r)*5*ef(t,r),c=Math.min(n-o,l,a);if(c>0){i[r]=l-c;let e=o+c;s[n]=n-e<=n*1e-9?n:e,u=!0}}}for(let e of m){if(c[e]||Jp(t,e))continue;let r=(n[e]??0)>(o[e]??0),i=s[e]??0;if(!r||i<e||xm(t,e))continue;let a=mm(t,e);c[e]={remainingSeconds:a,totalSeconds:a},u=!0}let h=[];for(let e in c)h.push(Number(e));h.sort((e,t)=>e-t);let g={...t,intro:{...t.intro}};Object.defineProperties(g.intro,{poolBuffers:{get:()=>i,enumerable:!0},disks:{get:()=>o,enumerable:!0},diskCache:{get:()=>s,enumerable:!0},diskReadCacheFlush:{get:()=>c,enumerable:!0}});for(let r of h){let i=c[r];if(!i||xm(g,r))continue;let a=i.remainingSeconds-e*ef(t,hd(r));if(a>1e-9){a!==i.remainingSeconds&&(c[r]={...i,remainingSeconds:a},u=!0);continue}let d=(n[r]??0)>(o[r]??0),f=s[r]??0;d&&f>=r&&(s[r]=f-r,o[r]=(o[r]??0)+1,l=yd(l,r,o[r])),delete c[r],u=!0}return u?{...t,intro:{...t.intro,poolBuffers:i,disks:o,diskCache:s,diskReadCacheFlush:c,poolFlushRecovery:l}}:t},ym=e=>{let t=Am(e);return t?ni.indexOf(t)+1:null},bm=(e,t)=>{let n=km(t),r=ym(t);if(!n||!r)return;let i=K[n-1];if(i)return(e.purchaseLevels?.[i.id]??1)===r?i:void 0},xm=(e,t)=>bm(e,t)!==void 0,Sm=(e,t)=>{let n=km(t),r=ym(t);if(!n||!r)return!1;let i=K[n-1];return i?(e.purchaseLevels?.[i.id]??1)>r:!1},Cm=(e,t)=>bm(e,t)?.name??null,wm=e=>t=>{if(!lf(t,e))return t;let n=bm(t,e),r=t.intro.disks[e],{[e]:i,...a}=t.intro.disks,o=r>1?{...t.intro.disks,[e]:r-1}:a;return Lu(n.id,Lo(t))({...t,intro:{...t.intro,disks:o}})},Tm=e=>{let t=Object.keys(e.intro.disks??{}).map(Number).filter(t=>lf(e,t)).sort((e,t)=>e-t)[0];return t===void 0?e:wm(t)(e)},Em=(e,t)=>{if(e<1||e>10)return null;let n=ni[t-1];return n===void 0?null:dp(Ih(e,n))},Dm=e=>{let t=e,n=!1;for(let e of K){if(Fn[e.id]>=ko(t))continue;let r=t.purchaseLevels?.[e.id]??1;if(r!==1)continue;let i=Em(Fn[e.id]+1,1);if(i===null||lf(t,i)||t.intro.diskBuild?.size===i)continue;let a=t.intro.diskCache?.[i]??0,o=zo(e,r);if(!(o>0)||a<o)continue;let s=t.purchaseLevelProgress?.[e.id]??0,c=Lo(t)-s,l=Math.min(c,Math.floor(a/o));if(l<=0)continue;let u=l*o,{[i]:d,...f}=t.intro.diskReadCacheFlush??{};t=Lu(e.id,l)({...t,intro:{...t.intro,diskCache:{...t.intro.diskCache,[i]:a-u},diskReadCacheFlush:f}}),n=!0}return n?t:e},Om=e=>{if(!(e>0)||!Number.isFinite(e))return null;let t=e/Jr;if(t<1)return null;let n=Math.round(Math.log10(t))+1;return n<1||dp(n)!==e?null:n},km=e=>{let t=Om(e);return!t||t>ci?null:Math.floor((t-1)/ni.length)+1},Am=e=>{let t=Om(e);return!t||t>ci?null:ni[(t-1)%ni.length]},jm=e=>si[e-1]??null,Mm=(e,t)=>t<1||t>10?null:e.intro?.dataLakes?.[t]??Ss(),Nm=(e,t)=>Mm(e,t)?.capacityLevel??0,Pm=(e,t)=>Nm(e,t)>=3,Fm=(e,t)=>li[Math.min(Nm(e,t),3)]+Math.max(0,Mm(e,t)?.resetCount??0)*ii,Im=(e,t)=>{let n={};ni.forEach((t,r)=>{n[t]=r<e?ri[r]:0});let r=e>=3?Math.max(0,Math.trunc(Number(t))||0):0;return ai.forEach((e,t)=>{let i=Math.floor(r/(e/ii));n[e]=t===ai.length-1?i:Math.min(9,i)}),n},Lm=(e,t)=>Math.min(t-1,oi.reduce((t,n)=>t+n*(e[n]??0),0)),Rm=e=>{let t=Math.max(0,Math.trunc(e)||0);return Object.fromEntries(oi.map((e,n)=>{let r=Math.floor(t/e);return[e,n===oi.length-1?r:r%10]}))},zm=(e,t)=>Im(Nm(e,t),Mm(e,t)?.resetCount??0),Bm=(e,t)=>Lm(zm(e,t),Fm(e,t)),Vm=(e,t)=>Math.min(Fm(e,t),Bm(e,t)+1),Hm=(e,t)=>Rm(Mm(e,t)?.depositedUnits??0),Um=(e,t)=>Mm(e,t)?.fillBits??0,Wm=(e,t)=>{let n=Lh(t);return n>0&&Um(e,t)>=n},Gm=(e,t)=>{let n=Lh(t);return n>0?Math.min(1,Math.max(0,Um(e,t)/n)):0},Km=(e,t)=>Mm(e,t)?.lakeTransfer??null,qm=(e,t)=>{let n=Km(e,t);if(!n)return 0;let r=n.target*Lh(t);return r>0?Math.min(1,Math.max(0,n.movedBits/r)):0},Jm=(e,t)=>(Mm(e,t)?.depositedUnits??0)+ +!!Wm(e,t),Ym=(e,t)=>{let n=Mm(e,t),r=Lh(t);return!n||!(r>0)?0:(n.depositedUnits??0)+(n.fillBits??0)/r+(n.lakeTransfer?.target??0)},Xm=(e,t)=>{let n=lh(t)(e);if(!(n>0)||!Number.isFinite(n))return 100;let r=Ym(e,t);return r>=n*(1-1e-9)&&bh(e,t,n)!==null?100:Math.max(0,Math.min(99,Math.floor(r/n*100)))},Zm=(e,t)=>lh(t)(e)<=Vm(e,t),Qm=(e,t)=>!Wm(e,t),$m=(e,t)=>{let n=Mm(e,t);if(!n||n.lakeTransfer||!Wm(e,t))return null;let r=zm(e,t),i=n.depositedUnits??0;if(i+1>=Fm(e,t))return null;let a=Rm(i);for(let e=oi.length-1;e>=0;--e){let t=oi[e];if(!((r[t]??0)<=(a[t]??0))&&i%t===t-1)return t}return null},eh=(e,t,n)=>Wd(e,t)*ef(e,t)*(n===1?2:5),th=(e,t)=>{let n=Um(e,t);return n>0&&n<Lh(t)},nh=(e,t)=>{let n=qd(e,t);return n>0&&Yd(e,t)>=n},rh=(e,t)=>!!Mm(e,t)?.acquiring,ih=(e,t)=>th(e,t)?!0:rh(e,t)?Hh(e,t)&&!Uh(e,t,!0)&&Yd(e,t)>df(e,t):nh(e,t),ah=e=>wr.slice(0,Uc(e.intro)).reduce((e,t)=>e+(t.lakeSpeed??0),0),oh=(e,t)=>Math.round((.1+.1*Math.max(0,Mm(e,t)?.resetCount??0)+ah(e))*1e6)/1e6,sh=(e,t)=>(e.intro?.disksBuiltTotal?.[Lh(t)]??0)>0,ch=(e,t)=>(Mm(e,t)?.boostersUnlocked??!1)||sh(e,t),lh=e=>t=>{let n=Mm(t,e);return n?(n.purchased??0)+1:0},uh=(e,t)=>{let n=Xr[t-1];return!!n&&(e.intro?.[n.autoFlagField]??!1)},dh=(e,t)=>uh(e,t)?18:10,fh=(e,t)=>dh(e,ti.indexOf(t)+1),ph=(e,t)=>{let n=ti[t-1];return n?Math.max(0,dh(e,t)-(e.intro?.[n]??0)):0},mh=(e,t)=>{if(!uh(e,t))return 0;let n=Xr[t-1];if((e.intro?.[n.timerField]??0)>0)return 8;let r=ti[t-1],i=e.intro?.[r]??0;return Math.min(8,Math.max(0,i-10)+_h(e,t-1))},hh=(e,t)=>{let n=e.intro?.computeChargeSeconds?.[t];return Number.isFinite(n)&&n>=0?n:null},gh=(e,t)=>hh(e,t)!==null,_h=(e,t)=>{let n=hh(e,t);return n===null?0:Math.floor(+n+so)},vh=()=>e=>e,yh=e=>t=>{let n=t.intro?.computeChargeSeconds,r=n?Object.keys(n):[];if(r.length===0)return t;let i={...n},a={...t.intro};for(let n of r){let r=Number(n),o=Xr[r],s=hh(t,r),c=o?a[o.inputField]??0:0;if(!o||s===null||c<8||(a[o.outputField]??0)>=fh({...t,intro:a},o.outputField)){delete i[n];continue}let l=s+e;if(Math.max(0,c-10)+Math.floor(+l+1e-9)<8){i[n]=l;continue}delete i[n];let u=a[o.outputField]??0,d=fh({...t,intro:a},o.outputField);u>=d||(a={...a,[o.inputField]:c-8,[o.outputField]:Math.max(u,Math.min(u+1,d))})}return{...t,intro:{...a,computeChargeSeconds:i}}},bh=(e,t,n)=>{let r=Mm(e,t);if(!r||!(n>0))return null;let i=Hm(e,t),a=oi.map(e=>i[e]??0);Wm(e,t)&&(a[0]+=1);let o=(e,t)=>{if(t===0)return!0;if(e===a.length-1)return t<=a[e];for(let n=t%10;n<=Math.min(a[e],t);n+=10)if(o(e+1,(t-n)/10))return!0;return!1};if((zm(e,t)[1e3]??0)>0){let i=(r.depositedUnits??0)%ii,a=i+ +!!Wm(e,t),s=n%ii,c=Math.min(a,n);for(let e=c-(c-s+ii)%ii;e>=s;e-=ii){let t=(n-e)/ii;if(o(ni.length,t)){let t=Math.max(0,e-i);return{depositedUnits:n-t,bufferUnits:t}}}return null}for(let e=n%10;e<=Math.min(a[0],n);e+=10)if(o(1,(n-e)/10)){let t=Math.max(0,e-(i[1]??0));return{depositedUnits:n-t,bufferUnits:t}}return null},xh=(e,t)=>ch(e,t)&&ph(e,t)>0&&bh(e,t,lh(t)(e))!==null,Sh=(e,t)=>ph(e,t)<=0,Ch=(e,t=1)=>n=>{let r=Mm(n,e);if(!r||!ch(n,e))return n;let i=ti[e-1];if(!i)return n;let a=ph(n,e);if(a<=0)return n;let o=r,s=0,c=n,l=Math.min(t,a);for(;s<l;){let t=(o.purchased??0)+1,n=bh(c,e,t);if(n===null)break;o={...o,depositedUnits:(o.depositedUnits??0)-n.depositedUnits,fillBits:n.bufferUnits>0?0:o.fillBits??0,acquiring:!1,purchased:(o.purchased??0)+1},c={...c,intro:{...c.intro,dataLakes:{...c.intro.dataLakes,[e]:o}}},s+=1}if(s<=0)return n;let u=Fh(n.intro,e,i,s),d=o;return{...n,intro:{...n.intro,...u,dataLakes:{...n.intro.dataLakes,[e]:d}}}},wh=(e,t)=>{let n=lh(t)(e);if(bh(e,t,n)!==null)return 0;let r=Lh(t);return Math.max(r,(n-Ym(e,t))*r)},Th=(e,t)=>{if(gd(e,t)||!sh(e,t))return!1;let n=Lh(t);return wh(e,t)<=n*1e-9||lh(t)(e)>Vm(e,t)||!Qm(e,t)?!1:Yd(e,t)>0&&ih(e,t)},Eh=e=>t=>{if(!Th(t,e))return t;let n=wh(t,e),r=Yd(t,e),i=Lh(e)-Um(t,e),a=rh(t,e)&&!th(t,e)?Math.max(0,r-df(t,e)):r,o=Math.min(n,a,i);if(!(o>0))return t;let{unconsumedBits:s,...c}=Rh(t,t.intro.dataLakes,e,o),l=o-s;return{...t,intro:{...t.intro,poolBuffers:{...t.intro.poolBuffers,[e]:r-l},dataLakes:{...t.intro.dataLakes,[e]:c}}}},Dh=(e,t)=>n=>{let r=Mm(n,e);return r?{...n,intro:{...n.intro,dataLakes:{...n.intro.dataLakes,[e]:{...r,autoConvertActive:t}}}}:n},Oh=(e,t)=>Mm(e,t)?.autoConvertActive??!1,kh=(e,t)=>!!Mm(e,t)?.boosterAuto||gd(e,t),Ah=(e,t)=>{let n=Mm(e,t);return!n||(n.autoConvertActive??!1)||n.boosterAuto||!ch(e,t)||!sh(e,t)?!1:ph(e,t)>0},jh=(e,t)=>{let n=Mm(e,t);return!n||n.rebuilding||!gd(e,t)?!1:!n.lakeTransfer&&Jm(e,t)>=Fm(e,t)&&lh(t)(e)>Fm(e,t)},Mh=e=>t=>{if(!jh(t,e))return t;let n=Mm(t,e),r=_d(e),i=e=>Object.fromEntries(Object.entries(e??{}).filter(([e])=>!r.includes(Number(e)))),a=(n.resetCount??0)+1,o=Math.min(2,Math.max(0,Number(t.intro.poolExponentBonuses?.[e])||0)),s=Math.min(2,Math.max(o+1,a)),c=hd(t.intro.diskBuild?.size)===e,l=Object.fromEntries(Object.entries(t.intro.diskWriteCache??{}).filter(([e,t])=>!r.includes(Number(e))&&!r.includes(Number(t?.sourceSize))));return rl({...t,intro:{...t.intro,poolExponentBonuses:{...t.intro.poolExponentBonuses,[e]:s},disks:i(t.intro.disks),disksBuiltTotal:i(t.intro.disksBuiltTotal),diskCache:i(t.intro.diskCache),diskReadCacheFlush:i(t.intro.diskReadCacheFlush),diskWriteCache:l,diskProvisionPasses:i(t.intro.diskProvisionPasses),diskBuild:c?null:t.intro.diskBuild,diskBuildQueued:!c&&t.intro.diskBuildQueued,diskBuildQueuedByReplay:!c&&t.intro.diskBuildQueuedByReplay,poolBuffers:{...t.intro.poolBuffers,[e]:0},dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,autoConvertActive:!1,resetCount:a,rebuilding:!0}},poolFlushRecovery:{...t.intro.poolFlushRecovery,[e]:{}},poolResetRebuildingCount:(t.intro.poolResetRebuildingCount??0)+1,poolResetCount:(t.intro.poolResetCount??0)+1}})},Nh=e=>t=>{let n=Mm(t,e);return n&&!n.autoConvertActive&&!n.boosterAuto&&xh(t,e)?Ch(e,1)(t):Ah(t,e)?Dh(e,!0)(t):t},Ph=e=>{let t=e;for(let e=1;e<=10;e+=1){if(gd(t,e)&&!Mm(t,e)?.boosterAuto){let n=Mm(t,e);t={...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,boosterAuto:!0}}}}}Mm(t,e)?.boosterAuto&&lh(e)(t)<=Fm(t,e)&&xh(t,e)&&(t=Ch(e,1)(t)),Oh(t,e)&&(ph(t,e)<=0?t=Dh(e,!1)(t):sh(t,e)?xh(t,e)?(t=Ch(e,1)(t),t=Dh(e,!1)(t)):t=Eh(e)(t):t=Dh(e,!1)(t))}return t},Fh=(e,t,n,r=1)=>{let i=(e[n]??0)+r,a={[n]:i};return t===1&&(a.computeCoresEverEarned=(e.computeCoresEverEarned??0)+r,a.computeMergePageUnlocked=(e.computeMergePageUnlocked??!1)||a.computeCoresEverEarned>=8),a},Ih=(e,t)=>(e-1)*ni.length+ni.indexOf(t)+1,Lh=e=>dp(Ih(e,ni[0])),Rh=(e,t,n,r)=>{let i=t[n]??Mm(e,n),a=Lh(n),o=Math.min(a,Math.max(0,i.fillBits??0)),s=Math.max(0,a-o),c=Math.min(s,Math.max(0,r)),l=o+c,u=l>=a*(1-1e-12)?a:l;return{...i,fillBits:u,boostersUnlocked:(i.boostersUnlocked??!1)||u>=a,acquiring:(i.acquiring??!1)||c>0,unconsumedBits:Math.max(0,r-c)}},zh=(e,t,n,r,i)=>{let a=Mm(e,t),o=Math.max(0,Lh(t)-(a.fillBits??0)),s=Math.min(i,Math.max(0,n*r),o);if(!(s>0))return{lake:a,remainingBits:i,changed:!1};let{unconsumedBits:c,...l}=Rh(e,{[t]:a},t,s);return{lake:l,remainingBits:i-(s-c),changed:!0}},Bh=(e,t,n)=>{let r=Mm(e,t);if(!r||!sh(e,t))return r;let i=Lh(t),a=r,o=Math.max(0,n);for(let n=0;n<8;n+=1){let n={...e,intro:{...e.intro,dataLakes:{...e.intro.dataLakes,[t]:a}}};if(!a.lakeTransfer){let e=$m(n,t);if(e===null)break;a={...a,depositedUnits:(a.depositedUnits??0)-(e-1),fillBits:0,lakeTransfer:{target:e,movedBits:0}};continue}let{target:r,movedBits:s}=a.lakeTransfer,c=eh(n,t,r);if(!(c>0))break;let l=Math.max(0,r*i-s)/c;if(l<=o*(1+1e-9))o=Math.max(0,o-l),a={...a,depositedUnits:(a.depositedUnits??0)+r,lakeTransfer:null,boostersUnlocked:!0};else{a={...a,lakeTransfer:{target:r,movedBits:s+c*o}};break}}return a},Vh=e=>t=>{let n=null;for(let r=1;r<=10;r+=1){let i=Mm(t,r),a=Bh(t,r,e);a!==i&&t.intro?.dataLakes?.[r]&&(n??={...t.intro.dataLakes},n[r]=a)}return n?{...t,intro:{...t.intro,dataLakes:n}}:t},Hh=(e,t)=>_d(t).every(t=>(e.intro?.disks?.[t]??0)>=(e.intro?.disksBuiltTotal?.[t]??0)),Uh=(e,t,n=!1)=>{let r=e.intro??{};if(Sd(e,t))return!0;if(hp(e)){let n=yp(e);if(hd(n)===t&&qd(e,t)>=n)return!0}if(r.diskBuild&&hd(r.diskBuild.size)===t)return!0;let i=_d(t);return!n&&i.some(t=>Sp(e,t)>0)?!0:!!r.diskBuildQueued&&i.includes(yp(e))},Wh=(e,t)=>!sh(e,t)||!Qm(e,t)?!1:th(e,t)?Yd(e,t)>0:(rh(e,t)||nh(e,t))&&Hh(e,t)&&!Uh(e,t,rh(e,t))&&Yd(e,t)>df(e,t),Gh=(e,t=null)=>n=>{if(!(e>0))return n;let r=Ed(n),i=null,a=null;for(let o=1;o<=r;o+=1){if(t&&t.intro?.dataLakes?.[o]!==n.intro?.dataLakes?.[o]||!Wh(n,o))continue;let r=Yd(n,o),s=th(n,o)?r:Math.max(0,r-df(n,o));if(s<=0)continue;let c=Wd(n,o)*ef(n,o)*oh(n,o),{lake:l,remainingBits:u,changed:d}=zh(n,o,c,e,s);d&&(i??={...n.intro.poolBuffers??{}},a??={...n.intro.dataLakes},i[o]=r-(s-u),a[o]=l)}return i?{...n,intro:{...n.intro,poolBuffers:i,dataLakes:a}}:n},Kh=(e,t)=>Ym(e,t)*Lh(t),qh=(e,t)=>dp(Ih(e,ni[t])),Jh=(e,t)=>{if(t<1||t>10||Pm(e,t))return!1;let n=qh(t,Nm(e,t));return(e.intro?.disksBuiltTotal?.[n]??0)>=9},Yh=(e,t)=>Jh(e,t),Xh=e=>t=>{if(!Yh(t,e))return t;let n=Mm(t,e);return{...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,capacityLevel:Nm(t,e)+1}}}}},Zh=e=>Math.max(e.intro?.capacity??0,e.intro?.foundryResetCaps?.capacity??0)>=Yr,Qh=(e,t)=>{let n=Number(e.intro?.chargerUnlockProgress?.[t]??0);return Number.isFinite(n)?Math.max(0,Math.min(10,Math.floor(n))):0},$h=(e,t,n)=>r=>{if(r.intro?.[n])return r;let i=r.intro?.[e]??0,a=Qh(r,n),o=Math.min(10-a,Math.floor(i/8));if(o>0){let t=a+o;return{...r,intro:{...r.intro,[e]:i-o*8,chargerUnlockProgress:{...r.intro?.chargerUnlockProgress??{},[n]:t},...t>=10?{[n]:!0}:{}}}}let s=r.intro?.[t]??0,c=Math.max(0,fh(r,t)-s),l=Math.min(c,Math.floor(i/8));return l<=0?r:{...r,intro:{...r.intro,[e]:i-l*8,[t]:s+l}}},eg=$h(`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`),tg=$h(`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`),ng=$h(`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`),rg=$h(`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`),ig=$h(`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`),ag=$h(`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`),og=$h(`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),sg=$h(`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),cg=$h(`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),lg=(e,t,n,r,i,a)=>o=>!(o.intro?.[n]??!1)||(o.intro?.[r]??0)>0||(o.intro?.[e]??0)<a||(o.intro?.[t]??0)>=fh(o,t)||!(i>0)?o:{...o,intro:{...o.intro,[e]:(o.intro?.[e]??0)-8,[r]:i}},ug=(e,t,n)=>r=>{let i=r.intro?.[t]??0;if(i<=0)return r;let a=i-e;return a>0?{...r,intro:{...r.intro,[t]:a}}:{...r,intro:{...r.intro,[t]:0,[n]:Math.max(r.intro?.[n]??0,Math.min(fh(r,n),(r.intro?.[n]??0)+1))}}},dg=(e,t,n,r,i,a)=>o=>{let s=o.intro?.[i]??0,c=!!o.intro?.[r]&&(o.computeAutoChargeEnabled??!0)&&!gh(o,a)&&(o.intro?.[t]??0)>=18;if(!(s>0)&&!c)return o;let l=fg(o,a),u=l>0&&s>l?{...o,intro:{...o.intro,[i]:l}}:o,d=c?lg(t,n,r,i,l,18)(u):u;return ug(e,i,n)(d)},fg=(e,t)=>{if(!Number.isInteger(t)||t<0||t>=Xr.length)return 0;let n=t+1,r=Wd(e,n);return!(r>0)||!Number.isFinite(r)?0:8*mm(e,dp((n-1)*ni.length+1))},pg=(e,t,n)=>!(e.intro?.[n]??!1)&&(e.intro?.[t]??0)>=10,mg=(e,t)=>n=>pg(n,e,t)?{...n,intro:{...n.intro,[e]:(n.intro?.[e]??0)-10,[t]:!0}}:n,hg=e=>e,gg=e=>dg(e,`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`,`computeCoresMergeRemainingSeconds`,0),_g=mg(`computeNodes`,`autoMergeCoresIntoNode`),vg=hg,yg=e=>dg(e,`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`,`computeNodesMergeRemainingSeconds`,1),bg=mg(`computeClusters`,`autoMergeNodesIntoCluster`),xg=hg,Sg=e=>dg(e,`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`,`computeClustersMergeRemainingSeconds`,2),Cg=mg(`computeNetworks`,`autoMergeClustersIntoNetwork`),wg=hg,Tg=e=>dg(e,`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`,`computeNetworksMergeRemainingSeconds`,3),Eg=mg(`computeGrids`,`autoMergeNetworksIntoGrid`),Dg=hg,Og=e=>dg(e,`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`,`computeGridsMergeRemainingSeconds`,4),kg=mg(`computeFabrics`,`autoMergeGridsIntoFabric`),Ag=hg,jg=e=>dg(e,`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`,`computeFabricsMergeRemainingSeconds`,5),Mg=mg(`computeClouds`,`autoMergeFabricsIntoCloud`),Ng=hg,Pg=e=>dg(e,`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`,`computeCloudsMergeRemainingSeconds`,6),Fg=mg(`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),Ig=hg,Lg=e=>dg(e,`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`,`computeDatacentersMergeRemainingSeconds`,7),Rg=mg(`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),zg=hg,Bg=e=>dg(e,`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`,`computeSupercomputersMergeRemainingSeconds`,8),Vg=mg(`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),Hg=hg,Ug=[gg,yg,Sg,Tg,Og,jg,Pg,Lg,Bg],Wg=e=>Number.isInteger(e)&&e>=1&&e<=ti.length,Gg=e=>Wg(e)?ti[e-1]:null,Kg=(e,t)=>{let n=Zr[e];return!n||!Wg(t)?0:n.multiplier},qg=(e,t)=>{let n=Zr[e];return!n||!Wg(t)?0:n.durationSeconds},Jg=e=>{let t=e?.computeBoostType??null;if(!t||!Zr[t])return null;let n=e.computeBoostTierIndex??1,r=Wg(n)?n:1,i=Zr[t].durationSeconds,a=e.computeBoostRemainingSeconds??0,o=Math.max(1,Math.min(e.computeBoostStacks??1,Math.ceil(a/i)));return{type:t,queue:Array(o).fill(r),remainingSeconds:a-(o-1)*i}},Yg=e=>{let t=e?.computeBoosts??{},n=Jg(e),r=[];for(let e of Object.keys(Zr)){let i=t[e];Array.isArray(i?.queue)&&i.queue.length>0?r.push({type:e,queue:i.queue,remainingSeconds:i.remainingSeconds??0}):n?.type===e&&r.push(n)}return r},Xg=(e,t)=>Yg(e).find(e=>e.type===t)??null,Zg=(e,t)=>{let n={};for(let e of t)e.queue.length>0&&(n[e.type]={queue:e.queue,remainingSeconds:e.remainingSeconds});let{computeBoostType:r,computeBoostTierIndex:i,computeBoostStacks:a,computeBoostRemainingSeconds:o,...s}=e.intro;return{...e,intro:{...s,computeBoosts:n}}},Qg=e=>Yg(e).reduce((e,t)=>e+Zr[t.type].multiplier,0)||1,$g=(e,t)=>Yg(e).reduce((e,n)=>e+(n.queue[0]>=t?Zr[n.type].multiplier:0),0)||1,e_=e=>Yg(e).reduce((e,t)=>Math.max(e,t.queue[0]),0),t_=(e,t)=>1+Yg(e).reduce((e,n)=>e+(n.queue[0]>=t?Zr[n.type].poolBonusPercent??0:0),0)/100,n_=(e,t,n)=>{if(!Zr[t])return!1;let r=Gg(n);return!r||(Xg(e.intro,t)?.queue.length??0)>=10?!1:(e.intro[r]??0)>=1},r_=(e,t,n)=>n_(e,t,n),i_=(e,t)=>{let n=Xg(e.intro,t);return!!n&&n_(e,t,n.queue[0])},a_=(e,t)=>i_(e,t),o_=(e,t)=>Math.max(0,(Xg(e.intro,t)?.queue.length??0)-1),s_=(e,t)=>o_(e,t)>0,c_=e=>t=>{if(!s_(t,e))return t;let n=Yg(t.intro),r=n.find(t=>t.type===e),i=Gg(r.queue[r.queue.length-1]),a=Zg(t,n.map(e=>e===r?{...e,queue:e.queue.slice(0,-1)}:e));return{...a,intro:{...a.intro,[i]:(t.intro[i]??0)+1}}},l_=(e,t)=>{let n=Xg(e.intro,t);return!!n&&n.queue.length===1},u_=e=>t=>l_(t,e)?Zg(t,Yg(t.intro).filter(t=>t.type!==e)):t,d_=(e,t)=>n=>{if(!r_(n,e,t))return n;let r=Gg(t),i=Yg(n.intro),a=i.find(t=>t.type===e),o;if(a){let e=a.queue.slice(),n=e.length;for(;n>1&&e[n-1]<t;)--n;e.splice(n,0,t),o={...a,queue:e}}else o={type:e,queue:[t],remainingSeconds:qg(e,t)};let s=Zg(n,[...i.filter(e=>e!==a),o]);return{...s,intro:{...s.intro,[r]:(n.intro[r]??0)-1}}},f_=e=>t=>a_(t,e)?W1(e,Xg(t.intro,e).queue[0])(t):t,p_=e=>t=>{let n=Yg(t.intro);if(n.length===0)return t;let r=[];for(let t of n){let n=t.queue,i=t.remainingSeconds-e;for(;i<=0&&n.length>0&&(n=n.slice(1),n.length!==0);)i+=qg(t.type,n[0]);n.length>0&&r.push({type:t.type,queue:n,remainingSeconds:i})}return Zg(t,r)},m_=e=>t=>(t.intro?.computeAutoBoostEnabled??!0)===!!e?t:{...t,intro:{...t.intro,computeAutoBoostEnabled:!!e}},h_=e=>{let t=e.intro?.computeDefaultBoostType;return Object.hasOwn(Zr,t)?t:Qr},g_=e=>t=>!Object.hasOwn(Zr,e)||t.intro?.computeDefaultBoostType===e?t:{...t,intro:{...t.intro,computeDefaultBoostType:e}},__=e=>{for(let t=dl(e);t>=1;t--)if(uh(e,t)&&r_(e,h_(e),t))return t;return 0},v_=e=>{if(!(e.intro?.computeAutoBoostEnabled??!0)||Yg(e.intro).length>0)return e;let t=__(e);return t?W1(h_(e),t)(e):e},y_=(e,t)=>n=>(n.autobuyers[e]??null)===null?n:{...n,autobuyersEnabled:{...n.autobuyersEnabled,[e]:!!t}},b_=(e,t,n)=>n+ +(wo(e,`egressFees`)===t),x_=(e,t,n)=>{let r=b_(e,t,n);return wo(e,`burnRate`)===t?Os(t,r):ks(t,r)},S_=(e,t,n)=>Math.max(Os(t,b_(e,t,n)),x_(e,t,n)+(t===oo()?0:1)),C_=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(wo(e,`clockGated`)===t||wo(e,`rateLimit`)===t&&n+1>4)return!0;if(wo(e,`daisyChain`)===t){let r=K[(Fn[t]??1)-1];if(n+1>(e.tickspeedLevels?.[r.id]??1))return!0}return!1},w_=e=>t=>{if(Wl(t))return t;let n=Pn[e];if(!n||!Gl(t)(n))return t;let r=t.tickspeedLevels?.[e]??1;if(C_(t,e))return t;let i=x_(t,e,r+1),a=t.resources[n.id]??0;return a<S_(t,e,r+1)?t:rl({...t,resources:{...t.resources,[n.id]:Y(a-i)},owned:{...t.owned,[n.id]:Y(a-i)},tickspeedLevels:{...t.tickspeedLevels,[e]:r+1}})},T_=e=>1*((Fn[e]??0)+1),E_=e=>Math.max(0,Math.ceil(Math.log(Si/T_(e))/Math.log(xi))),D_=(e,t)=>Math.max(Si,T_(e)*xi**t),O_=(e,t)=>D_(t,e.autobuyerIntervalLevels?.[t]??0),k_=(e,t)=>Math.min(bi,Math.max(0,(e.autobuyerIntervalLevels?.[t]??0)-E_(t))),A_=(e,t)=>2**k_(e,t),j_=e=>E_(e)+bi,M_=e=>Bd[e%10]*1e3**Math.floor(e/10),N_=(e,t)=>{let n=1,r=Bd.indexOf(e);for(;r===-1&&n<e;)n*=10,r=Bd.indexOf(e/n);if(r===-1)throw Error(`siCleanSeriesCost: base ${e} is not a series rung × 10^k`);return n*M_(r+t)},P_=(e,t=K[0].id)=>((Fn[t]??0)+1)*N_(10,e),F_=(e,t,n)=>n<=.1&&n<t?Lc(e,`fastAutobuyerUpgrade`,1,`max`):e,I_=e=>t=>{if(Wl(t)||Fo(t,`tierAutobuyer`,e)||!Pn[e]||t.autobuyers[e]==null)return t;let n=t.autobuyerIntervalLevels?.[e]??0;if(n>=j_(e))return t;let r=P_(n,e);if(Y(t.purge.points)<r)return t;let i=Ho(t),a={...i,purge:{...i.purge,points:i.purge.points-r},autobuyerIntervalLevels:{...i.autobuyerIntervalLevels,[e]:n+1}};return F_(a,O_(t,e),O_(a,e))},L_=e=>Math.max(0,Math.ceil(Math.log(Si/e)/Math.log(xi))),R_=e=>L_(wi[e].baseSeconds),z_=(e,t)=>Math.max(Si,wi[t].baseSeconds*xi**(e.automationIntervalLevels?.[t]??0)),B_=(e,t)=>N_(wi[e].baseCost,t),V_=(e,t)=>t===`speedUp`?!!e.autoGlobalTickspeed:t===`scaleUp`?!!e.autoScaleUp:t===`restage`?!!e.autoXpTickspeed:t===`overclock`?!!e.autoOverclock:t===`purge`&&(e.autoPurge??null)!==null,H_=V_,U_=e=>t=>{if(!wi[e]||Wl(t)||Fo(t,`global`,e)||!V_(t,e))return t;let n=t.automationIntervalLevels?.[e]??0;if(n>=R_(e))return t;let r=B_(e,n);if(Y(t.purge.points)<r)return t;let i=Ho(t),a={...i,purge:{...i.purge,points:i.purge.points-r},automationIntervalLevels:{...i.automationIntervalLevels,[e]:n+1}};return e===`speedUp`?F_(a,z_(t,e),z_(a,e)):a},W_=()=>L_(Ti.baseSeconds),G_=(e,t)=>Math.max(Si,Ti.baseSeconds*xi**(e.tierTickspeedIntervalLevels?.[t]??0)),K_=(e,t=K[0].id)=>((Fn[t]??0)+1)*N_(Ti.baseCost,e),q_=e=>t=>{if(Wl(t)||Fo(t,`tierTickspeed`,e)||!Pn[e]||!t.tierTickspeedAutobuyer?.[e])return t;let n=t.tierTickspeedIntervalLevels?.[e]??0;if(n>=W_())return t;let r=K_(n,e);if(Y(t.purge.points)<r)return t;let i=Ho(t),a={...i,purge:{...i.purge,points:i.purge.points-r},tierTickspeedIntervalLevels:{...i.tierTickspeedIntervalLevels,[e]:n+1}};return F_(a,G_(t,e),G_(a,e))},J_=e=>t=>({...t,computeAutoChargeEnabled:!!e}),Y_=e=>t=>t.autoOverclock?{...t,autoOverclockEnabled:!!e}:t,X_=(e,t)=>n=>n.tierTickspeedAutobuyer?.[e]?{...n,tierTickspeedAutobuyerEnabled:{...n.tierTickspeedAutobuyerEnabled,[e]:!!t}}:n,Z_=e=>t=>(t.autoPurge??null)===null?t:{...t,autoPurgeEnabled:!!e},Q_=e=>{if(Wl(e)||Co(e,`clockSpeedDisabled`)||!zs(e))return e;let t=Is(e),n=e.resources.base??0;if(n<t)return e;let r=(e.globalTickspeedMultiplier??0)+1,i={...Bs(e),resources:{...e.resources,[Vn]:n-t},globalTickspeedMultiplier:r,accelerateBoughtThisCycle:!0};return r===10&&!Ps(e)?rl(i):i},$_=e=>{let t=e?.disksBuiltTotal??{},n={};for(let[e,r]of Object.entries(t)){let t=Math.max(0,Math.floor(Y(r)));t>0&&(n[e]=t)}let r=e?.diskBuild?.size;if(r!=null){let e=String(r);n[e]=(n[e]??0)+1}let i=e?.diskProvisionPasses??{},a={};for(let[e,t]of Object.entries(i)){let n=Math.max(0,Math.floor(Y(t)));n>0&&(a[e]=n)}let o={};for(let[t,n]of Object.entries(e?.dataLakes??{})){let e=Math.max(0,Math.floor(Y(n?.capacityLevel??0))),r=Math.max(0,Math.floor(Y(n?.purchased??0)));(e>0||r>0)&&(o[t]={capacityLevel:e,purchased:r})}return{lakes:o,byteCreated:e?.byteCreated===!0,disksBuiltTotal:n,diskProvisionPasses:a,capacity:Math.max(8,Y(e?.capacity??8)),speedCapacity:Math.max(8,Y(e?.speedCapacity??e?.capacity??8))}},e1=(e,t)=>{let n=e??$_(null),r=t??$_(null),i={},a={},o=new Set([...Object.keys(n.disksBuiltTotal??{}),...Object.keys(r.disksBuiltTotal??{}),...Object.keys(n.diskProvisionPasses??{}),...Object.keys(r.diskProvisionPasses??{})]);for(let e of o){let t=n.disksBuiltTotal?.[e]??0,o=r.disksBuiltTotal?.[e]??0,s=n.diskProvisionPasses?.[e]??0,c=r.diskProvisionPasses?.[e]??0,l=t>o||t===o&&s>=c,u=l?t:o,d=l?s:c;u>0&&(i[e]=u),d>0&&(a[e]=d)}let s={};for(let e of new Set([...Object.keys(n.lakes??{}),...Object.keys(r.lakes??{})]))s[e]={capacityLevel:Math.max(n.lakes?.[e]?.capacityLevel??0,r.lakes?.[e]?.capacityLevel??0),purchased:Math.max(n.lakes?.[e]?.purchased??0,r.lakes?.[e]?.purchased??0)};let c=Math.max(n.capacity??8,r.capacity??8);return{lakes:s,byteCreated:n.byteCreated||r.byteCreated,disksBuiltTotal:i,diskProvisionPasses:a,capacity:c,speedCapacity:Math.min(Wu(c),Math.max(n.speedCapacity??n.capacity??8,r.speedCapacity??r.capacity??8))}},t1=(e,t)=>{let n=yp(e),r=e.intro?.disksBuiltTotal?.[n]??0,i=t.disksBuiltTotal?.[String(n)]??t.disksBuiltTotal?.[n]??0;return r<i?!0:r>i?!1:Sp(e,n)<(t.diskProvisionPasses?.[String(n)]??t.diskProvisionPasses?.[n]??0)},n1=e=>{let t=e.intro,n=t?.foundryResetCaps;return n?{compile:!(!n.byteCreated||t.byteCreated),capacity:(n.capacity??0)>(t.capacity??0),bitrate:!Vu(t)&&(n.speedCapacity??n.capacity??0)>(t.speedCapacity??t.capacity??0),provision:!hp(e)&&t1(e,n)}:{compile:!1,capacity:!1,bitrate:!1,provision:!1}},r1=(e,t)=>{let n=e.intro?.foundryResetCaps;if(!n||(e.intro?.disksBuiltTotal?.[t]??0)!==(n.disksBuiltTotal?.[String(t)]??n.disksBuiltTotal?.[t]??0))return 1/0;let r=Sp(e,t),i=n.diskProvisionPasses?.[String(t)]??n.diskProvisionPasses?.[t]??0;return Math.max(0,i-r)},i1=e=>{let t=e.intro?.foundryResetCaps;if(!t)return e;let n=e,r=!1;if(t.byteCreated&&!n.intro.byteCreated){let e=pd(n);e!==n&&(n=e,r=!0)}if(!hp(n)&&t1(n,t)){let e=zp(n);e!==n&&(n=e.intro?.diskBuildQueued?{...e,intro:{...e.intro,diskBuildQueuedByReplay:!0}}:e,r=!0)}if(!n.intro?.capacityUpgradeQueued&&!n.intro?.speedUpgradeQueued){let e=!Vu(n.intro)&&(t.speedCapacity??t.capacity??0)>(n.intro?.speedCapacity??n.intro?.capacity??0),i=(t.capacity??0)>(n.intro?.capacity??0),a=n;e&&(a=xf(n)),a===n&&i&&(a=kf(n)),a!==n&&(n=a,r=!0)}for(let[e,i]of Object.entries(t.lakes??{})){let t=Number(e);if((Mm(n,t)?.purchased??0)<(i.purchased??0)&&xh(n,t)){let e=Ch(t,(i.purchased??0)-(Mm(n,t)?.purchased??0))(n);e!==n&&(n=e,r=!0)}if(((Mm(n,t)?.purchased??0)>=(i.purchased??0)||Sh(n,t)||lh(t)(n)>Fm(n,t))&&Nm(n,t)<(i.capacityLevel??0)){let e=Xh(t)(n);e!==n&&(n=e,r=!0)}}return r?n:e},a1=e=>{let t=ws().intro,n=e.intro??{},r=e1(n.foundryResetCaps,$_(n)),i={...t.dataLakes},a=t=>uh(e,t);for(let[e,t]of Object.entries(i)){let o=n.dataLakes?.[e],s=a(Number(e)),c=s?0:o?.purchased??0;i[e]={...t,boosterAuto:o?.boosterAuto??!1,purchased:c},!s&&r.lakes[e]&&(r.lakes[e].purchased=c)}let o=[...ti.filter((e,t)=>!a(t+1)),...Xr.map(({autoFlagField:e})=>e),`computeCoresEverEarned`,`computeMergePageUnlocked`,`chargerUnlockProgress`,`computeDefaultBoostType`,`computeAutoBoostEnabled`],s=Object.fromEntries(o.map(e=>[e,n[e]??t[e]])),c=Object.fromEntries(Yg(n).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]));return{...e,intro:{...t,...s,computeBoosts:c,dataLakes:i,mainGameUnlocked:n.mainGameUnlocked===!0,foundryResetCaps:r,foundrySpeedSelection:n.foundrySpeedSelection??null,poolFoundrySpeedSelections:n.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:n.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:n.foundrySpeedPracticeScope??null,unlockedDiskSteps:Ru(n),poolExponentBonuses:{...n.poolExponentBonuses??{}},bitrateGainLevel:n.bitrateGainLevel}}},o1=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`tickspeedLevels`,`tierProductionAccumulators`,`autobuyerAttemptBudgets`,`automationAttemptBudgets`,`tierTickspeedAttemptBudgets`,`autoPurgeAttemptBudget`,`computeFlopsAutobuyerAttemptBudgets`,`lastTierLevelCreditTimer`,`accelerateBoughtThisCycle`,`overclockFastCapExceeded`,`manualPurchaseThisCycle`,`globalTickspeedMultiplier`,`scaleUpCount`,`scaleUpTierCounts`,`scaleUpTargetTierIndex`,`overclockLastClaimCompletedLevels`,`lastTierXpConsumed`,`everUnlockedTierIds`],s1=[`xp`,`highestMilestone`,`cycleSeconds`,`remindMeLaterWait`],c1=(e,t)=>Object.fromEntries(t.filter(t=>Object.hasOwn(e??{},t)).map(t=>[t,e[t]])),l1=e=>Object.fromEntries(Yg(e).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}])),u1=(e,t)=>({challengeId:t,factory:c1(e,o1),purge:c1(e.purge,s1),dividendCycleSeconds:e.purge.dividend?.cycleSeconds??null,cumulativeBoost:e.computeFlops?.cumulativeBoost??{},computeBoosts:l1(e.intro)}),d1=(e,t)=>{let n=e=>e&&typeof e==`object`&&!Array.isArray(e),r=e=>Number.isFinite(e)&&e>=0;if(!xo(t)||e?.challengeId!==t||!n(e.factory?.resources)||!r(e.factory.resources.base)||!n(e.factory.owned)||!n(e.purge))return null;let i=ws();i.overclockFastCapExceeded=C1(e.factory);let a=(e,t)=>typeof t==`boolean`?typeof e==`boolean`?e:t:t===null?r(e)?e:null:typeof t==`number`?r(e)?e:t:Object.fromEntries(Object.entries(t).map(([t,n])=>[t,a(e?.[t],n)]));return{challengeId:t,factory:Object.fromEntries(o1.map(t=>[t,a(e.factory[t],i[t])])),purge:{xp:a(e.purge.xp,i.purge.xp),highestMilestone:a(e.purge.highestMilestone,i.purge.highestMilestone),cycleSeconds:a(e.purge.cycleSeconds,i.purge.cycleSeconds),remindMeLaterWait:null},dividendCycleSeconds:a(e.dividendCycleSeconds,null),cumulativeBoost:a(e.cumulativeBoost,i.computeFlops.cumulativeBoost),computeBoosts:Object.fromEntries(Yg({computeBoosts:e.computeBoosts}).filter(({queue:e,remainingSeconds:t})=>e.length<=10&&e.every(Wg)&&r(t)).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]))}},f1=(e,t)=>{let n=e.challenges.pausedFactory;return n?{...t,...n.factory,purge:{...t.purge,...n.purge,dividend:{...t.purge.dividend,cycleSeconds:n.dividendCycleSeconds}},computeFlops:{...t.computeFlops,cumulativeBoost:n.cumulativeBoost},intro:{...t.intro,computeBoosts:n.computeBoosts}}:dc(t,e)},p1=e=>{if(Y(e.resources.base)<No(e))return e;let t=Z(e);if(!t)return dc(_1(e,!0),e);let n=So(e,t.id),r=Y(e.challenges.activeSeconds),i=e.challenges.bestSeconds?.[t.id];return f1(e,{..._1(e,!n),challenges:{...e.challenges,active:null,pausedFactory:null,activeSeconds:0,run:ys(),completed:{...e.challenges.completed,[t.id]:!0},bestSeconds:{...e.challenges.bestSeconds,[t.id]:i===void 0?r:Math.min(i,r)}}})},m1=e=>t=>{if(!xo(e)||Z(t)||!Il(t,e))return t;let n={...ws().challenges,...t.challenges};return rl({..._1(t,!1),challenges:{...n,active:e,activeSeconds:0,enteredCount:n.enteredCount+1,run:ys(),pausedFactory:u1(t,e)}})},h1=e=>Z(e)?rl(f1(e,{..._1(e,!1),challenges:{...e.challenges,active:null,activeSeconds:0,exitedCount:e.challenges.exitedCount+1,run:ys(),pausedFactory:null}})):e,g1=e=>{if(!e.intro?.mainGameUnlocked||Wl(e))return e;let t=T1(e,fu(dc(_1(e,!1),e)),`abandon`);return Z(e)?{...t,challenges:{...e.challenges,activeSeconds:0,run:ys()}}:t},_1=(e,t)=>{let n=e.prestigeDoublePpLevel??0,r=Ml(e),i=t?au(e.resources[Vn],n,r):0,a=ws(),o=e.purge.count+ +!!t,s={id:`p${o}-${Date.now()}`,at:Date.now(),purgeNumber:o,pointsAwarded:i,moneyBits:Y(e.resources[Vn])},c=e.prestigeMuseum??a.prestigeMuseum,l=(t?[s,...c.history??[]]:c.history??[]).slice(0,20),u=new Set(l.map(e=>e.id)),d=(c.pinnedIds??[]).filter(e=>u.has(e));return Ms({...a,challenges:e.challenges??a.challenges,achievements:e.achievements??a.achievements,guides:Fc(e)?{...Bs(e).guides??a.guides,scaleUpRevealed:!0}:Bs(e).guides??a.guides,daily:e.daily??a.daily,hackathon:e.hackathon??a.hackathon,prestigeMuseum:{history:l,pinnedIds:d},intro:{...a.intro,mainGameUnlocked:e.intro?.mainGameUnlocked??a.intro.mainGameUnlocked,capacity:e.intro?.capacity??a.intro.capacity,byteCreated:e.intro?.byteCreated??a.intro.byteCreated,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:e.intro?.bits??a.intro.bits,bitsRemainder:e.intro?.bitsRemainder??0,byteCreditRemainder:e.intro?.byteCreditRemainder??0,foundryResetCaps:e.intro?.foundryResetCaps??a.intro.foundryResetCaps,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?e.intro.bitrateGainLevel:a.intro.bitrateGainLevel,disks:e.intro?.disks??a.intro.disks,disksBuiltTotal:e.intro?.disksBuiltTotal??a.intro.disksBuiltTotal,diskCache:e.intro?.diskCache??a.intro.diskCache,diskBuild:e.intro?.diskBuild??a.intro.diskBuild,diskProvisionPasses:e.intro?.diskProvisionPasses??a.intro.diskProvisionPasses,diskBuildQueued:e.intro?.diskBuildQueued??a.intro.diskBuildQueued,diskBuildQueuedByReplay:e.intro?.diskBuildQueuedByReplay??a.intro.diskBuildQueuedByReplay,capacityUpgradeQueued:e.intro?.capacityUpgradeQueued??a.intro.capacityUpgradeQueued,capacityUpgradeProgress:e.intro?.capacityUpgradeProgress??a.intro.capacityUpgradeProgress,speedCapacity:e.intro?.speedCapacity,unlockedDiskSteps:Ru(e.intro),speedUpgradeQueued:e.intro?.speedUpgradeQueued??a.intro.speedUpgradeQueued,speedUpgradeProgress:e.intro?.speedUpgradeProgress??a.intro.speedUpgradeProgress,poolBuffers:e.intro?.poolBuffers??a.intro.poolBuffers,lowerRebuild:e.intro?.lowerRebuild??a.intro.lowerRebuild,diskReadCacheFlush:e.intro?.diskReadCacheFlush??a.intro.diskReadCacheFlush,diskWriteCache:e.intro?.diskWriteCache??a.intro.diskWriteCache,dataLakes:e.intro?.dataLakes??a.intro.dataLakes,poolResetCount:e.intro?.poolResetCount??a.intro.poolResetCount,poolResetRebuildingCount:e.intro?.poolResetRebuildingCount??a.intro.poolResetRebuildingCount,poolFlushRecovery:e.intro?.poolFlushRecovery??a.intro.poolFlushRecovery,computeCores:e.intro?.computeCores??a.intro.computeCores,computeCoresEverEarned:e.intro?.computeCoresEverEarned??a.intro.computeCoresEverEarned,computeNodes:e.intro?.computeNodes??a.intro.computeNodes,computeClusters:e.intro?.computeClusters??a.intro.computeClusters,computeNetworks:e.intro?.computeNetworks??a.intro.computeNetworks,computeGrids:e.intro?.computeGrids??a.intro.computeGrids,computeFabrics:e.intro?.computeFabrics??a.intro.computeFabrics,computeClouds:e.intro?.computeClouds??a.intro.computeClouds,computeDatacenters:e.intro?.computeDatacenters??a.intro.computeDatacenters,computeSupercomputers:e.intro?.computeSupercomputers??a.intro.computeSupercomputers,computeMegacomputers:e.intro?.computeMegacomputers??a.intro.computeMegacomputers,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??a.intro.computeMergePageUnlocked,chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??a.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??a.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??a.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??a.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??a.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??a.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??a.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??a.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??a.intro.autoMergeSupercomputersIntoMegacomputer,computeDefaultBoostType:e.intro?.computeDefaultBoostType??a.intro.computeDefaultBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??a.intro.computeAutoBoostEnabled,computeCoresMergeRemainingSeconds:e.intro?.computeCoresMergeRemainingSeconds??a.intro.computeCoresMergeRemainingSeconds,computeNodesMergeRemainingSeconds:e.intro?.computeNodesMergeRemainingSeconds??a.intro.computeNodesMergeRemainingSeconds,computeClustersMergeRemainingSeconds:e.intro?.computeClustersMergeRemainingSeconds??a.intro.computeClustersMergeRemainingSeconds,computeNetworksMergeRemainingSeconds:e.intro?.computeNetworksMergeRemainingSeconds??a.intro.computeNetworksMergeRemainingSeconds,computeGridsMergeRemainingSeconds:e.intro?.computeGridsMergeRemainingSeconds??a.intro.computeGridsMergeRemainingSeconds,computeFabricsMergeRemainingSeconds:e.intro?.computeFabricsMergeRemainingSeconds??a.intro.computeFabricsMergeRemainingSeconds,computeCloudsMergeRemainingSeconds:e.intro?.computeCloudsMergeRemainingSeconds??a.intro.computeCloudsMergeRemainingSeconds,computeDatacentersMergeRemainingSeconds:e.intro?.computeDatacentersMergeRemainingSeconds??a.intro.computeDatacentersMergeRemainingSeconds,computeSupercomputersMergeRemainingSeconds:e.intro?.computeSupercomputersMergeRemainingSeconds??a.intro.computeSupercomputersMergeRemainingSeconds,computeBoosts:t&&!Qs(e)?l1(e.intro):{}},autobuyers:e.autobuyers??a.autobuyers,autobuyersEnabled:e.autobuyersEnabled??a.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??a.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??a.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??a.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??a.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??a.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??a.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??a.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??a.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??a.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??a.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??a.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??a.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??a.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??a.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??a.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??a.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??a.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??a.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??a.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??a.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??a.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:oc(e),factoryTuning:Da(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??a.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??a.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??a.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??a.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??a.autoGlobalTickspeedEnabled,era:e.era??a.era,eons:e.eons??a.eons,hyperscalerCount:e.hyperscalerCount??a.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??a.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??a.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??a.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked||Y(e.purge.points)+i>=100,owned:e.computeFlops?.owned??a.computeFlops.owned,cumulativeBoost:a.computeFlops.cumulativeBoost},purge:{...a.purge,points:Y(e.purge.points)+i,count:o,unboundedUnlocked:r,highestAward:Math.max(Y(e.purge.highestAward??0),i),dividend:{...e.purge.dividend??a.purge.dividend,cycleSeconds:0}}})},v1=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return!(n.history??[]).some(t=>t.id===e)||(n.pinnedIds??[]).includes(e)||(n.pinnedIds??[]).length>=10?t:{...t,prestigeMuseum:{history:n.history??[],pinnedIds:[...n.pinnedIds??[],e]}}},y1=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return(n.pinnedIds??[]).includes(e)?{...t,prestigeMuseum:{history:n.history??[],pinnedIds:(n.pinnedIds??[]).filter(t=>t!==e)}}:t},b1=(e,t)=>t!==e&&Co(t,`bitRot`)?zl(t,{cycleSeconds:0}):t,x1=(e,t)=>t===e?t:_c(t),S1=e=>!Co(e,`overclockDisabled`)&&(Tl(e)!==null||(e.purchaseLevels?.[Ao(e).id]??1)-1>=Cl(e)),C1=e=>typeof e.overclockFastCapExceeded==`boolean`?e.overclockFastCapExceeded:Tl(e)!==null,w1=e=>!C1(e)&&(e.scaleUpCount??0)<=10,T1=(e,t,n)=>t===e||Qs(e)?t:{...t,era:{...t.era,resetTrends:Ha(e.era?.resetTrends,n,{clock:Y(e.purge?.cycleSeconds??0),purge:Dc(e)+1,scaleUps:Y(e.scaleUpCount??0),overclocked:Tl(e)!==null,restaged:Y(e.lastTierXpConsumed??0)>0})}},E1=(e,t)=>{let n=T1(e,b1(e,x1(e,M1(e))),`scaleUp`);if(n===e)return e;let r=Mc(n,`scaleUp`);return t?k1(e,r):r},D1=e=>E1(e,!0),O1=e=>E1(e,!1),k1=(e,t)=>{if(!ir.enabled)return t;let n=Y(t.activePlaySeconds??0),r=e.achievements?.counters?.lastScaleUpPlaySeconds;return Lc(r!=null&&n-r<=18?Lc(t,`quickScaleUps`,1,`max`):t,`lastScaleUpPlaySeconds`,n,`set`)},A1=e=>{let t=P1(e);return t===e?b1(e,x1(e,t)):rl(N1(e,Mc(T1(e,{...b1(e,dc(t,e)),overclockFastCapExceeded:!w1(e)},`overclock`),`overclock`)))},j1=e=>{let t=bl(e),n=K[t],r=K[t+1];return{scaleUpCount:(e.scaleUpCount??0)+1,scaleUpTargetTierIndex:Y(e.scaleUpTargetTierIndex??0)+1,scaleUpTierCounts:Object.fromEntries(K.map((n,r)=>[n.id,(e.scaleUpTierCounts?.[n.id]??0)+ +(r<=t)])),everUnlockedTierIds:{[K[0].id]:!0,...e.everUnlockedTierIds,[n.id]:!0,...r&&t+1<ko(e)?{[r.id]:!0}:{}}}},M1=e=>{if(Wl(e))return e;let t=xl(e);if(Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)<Sl(e))return e;let n=ws();return{...n,intro:e.intro??n.intro,autobuyers:e.autobuyers??n.autobuyers,autobuyersEnabled:e.autobuyersEnabled??n.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??n.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??n.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??n.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??n.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??n.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??n.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??n.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??n.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??n.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??n.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??n.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??n.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??n.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??n.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??n.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??n.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??n.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??n.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??n.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??n.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??n.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:oc(e),factoryTuning:Da(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??n.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??n.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??n.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??n.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??n.autoGlobalTickspeedEnabled,...j1(e),overclockFastCapExceeded:C1(e),prestigeMuseum:e.prestigeMuseum??n.prestigeMuseum,era:e.era??n.era,eons:e.eons??n.eons,hyperscalerCount:e.hyperscalerCount??n.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??n.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??n.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??n.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??n.computeFlops.owned,cumulativeBoost:n.computeFlops.cumulativeBoost},challenges:e.challenges??n.challenges,achievements:e.achievements??n.achievements,guides:Bs(e).guides??n.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??n.daily,hackathon:e.hackathon??n.hackathon,purge:{...e.purge,xp:n.purge.xp,highestMilestone:n.purge.highestMilestone,remindMeLaterWait:null},overclockLastClaimCompletedLevels:Tl(e)??n.overclockLastClaimCompletedLevels}},N1=(e,t)=>{let n=Math.max(0,(e.purchaseLevels?.[Ao(e).id]??1)-1),r={pings:0,...t.achievements?.counters},i=Tl(e)===null,a={...r};return i&&(a.maxFirstOverclock=Math.max(r.maxFirstOverclock??0,n)),Ml(e)&&n>=12&&tl(e,`overclockStep2`)&&(a.overflowDeepOverclock=1),{...t,achievements:{earned:{},...t.achievements,counters:a}}},P1=e=>{if(Wl(e)||Co(e,`overclockDisabled`))return e;let t=Ao(e),n=Math.max(0,(e.purchaseLevels?.[t.id]??1)-1);if(n<Cl(e))return e;let r=ws();return{...r,intro:e.intro??r.intro,autobuyers:e.autobuyers??r.autobuyers,autobuyersEnabled:e.autobuyersEnabled??r.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??r.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??r.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??r.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??r.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??r.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??r.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??r.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??r.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??r.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??r.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??r.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??r.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??r.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??r.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??r.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??r.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??r.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??r.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??r.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??r.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:oc(e),factoryTuning:Da(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??r.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??r.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??r.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??r.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??r.autoGlobalTickspeedEnabled,prestigeMuseum:e.prestigeMuseum??r.prestigeMuseum,era:e.era??r.era,eons:e.eons??r.eons,hyperscalerCount:e.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??r.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??r.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??r.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??r.computeFlops.owned,cumulativeBoost:r.computeFlops.cumulativeBoost},challenges:e.challenges??r.challenges,achievements:e.achievements??r.achievements,guides:Bs(e).guides??r.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??r.daily,hackathon:e.hackathon??r.hackathon,purge:{...e.purge,xp:r.purge.xp,highestMilestone:r.purge.highestMilestone,remindMeLaterWait:null},scaleUpCount:r.scaleUpCount,overclockLastClaimCompletedLevels:n}},F1=e=>t=>t.autoXpTickspeed?{...t,autoXpTickspeedEnabled:!!e}:t,I1=e=>t=>t.autoScaleUp?{...t,autoScaleUpEnabled:!!e}:t,L1=e=>t=>t.autoGlobalTickspeed?{...t,autoGlobalTickspeedEnabled:!!e}:t,R1=e=>t=>B1(e,!1)(t),z1=e=>t=>{if(!Us(t))return t;let n=Y(t.owned?.[Ao(t).id])<=0,r=B1(e,!0)(t);if(!n||r===t||!ir.enabled)return r;let i=r.achievements??ws().achievements;return rl({...r,achievements:{...i,counters:{...i.counters,emptyRestages:(i.counters?.emptyRestages??0)+1}}})},B1=(e,t)=>n=>{if(Wl(n)||Co(n,`restageDisabled`)||!Hs(n))return n;let r=Ao(n).id;if(!t&&Y(n.owned?.[r])<=0)return n;let i=Math.floor(Y(e));if(i<=0)return n;let a=n.lastTierXpConsumed??0;if(i<Gs(a))return n;let o=Y(n.purge.xp);if(i>o)return n;let s=K.filter(e=>e.id!==r).map(e=>e.id);return T1(n,{...n,purge:{...n.purge,xp:o-i,remindMeLaterWait:null},lastTierXpConsumed:a+i,owned:{...n.owned,...s.reduce((e,t)=>({...e,[t]:0}),{})},resources:{...n.resources,[Vn]:0,...s.reduce((e,t)=>({...e,[t]:0}),{})}},`restage`)},V1=(e,t=0)=>{let n=T1(e,p1(e),`cycle`);if(n!==e&&n.purge.count>e.purge.count){let r=Z(e)?e.challenges.activeSeconds:e.purge?.cycleSeconds;n={...n,era:{...n.era,recentPrestiges:Aa(e,`purge`,Dc(e)+1,Oa(r)?r+t:null)}}}if(n!==e&&n.purge.count>e.purge.count&&!Qs(e)){let t=e.purge.dividend?.cycleSeconds,r=au(e.resources[Vn],e.prestigeDoublePpLevel,Ml(e));n={...n,purge:{...n.purge,dividend:Qa(n.purge.dividend,r,t)}}}if(n===e||!ir.enabled)return n;let r=Ml(e)&&Y(e.resources?.base)>=8e100?Lc(n,`overflowPurges`,1,`max`):n;if(n.purge.count<=e.purge.count){let t=Z(e);return t?.layer===`F`&&Number.isFinite(e.challenges.bestSeconds?.[t.id])?Lc(r,`factoryChallengeRepeatWin`,1,`max`):r}let i=Lc(r,`purges`,Dc(e)+1,`max`);tl(e,`overclockStep1`)&&S1(e)&&w1(e)&&(i=Lc(i,`acceleratelessOverclocks`,1,`max`));let a=e.runLevers||e.runPeaks?i:pc(i);return e.manualPurchaseThisCycle?a:Lc(a,`handsFreePurges`,1,`max`)},H1=e=>{let t=ml(e);if(t===e||!ir.enabled)return t;let n=ns(e),r=Y(t.activePlaySeconds??0),i=t.achievements?.counters?.lastRebootPlaySeconds,a=Lc(t,`purges`,Dc(e),`max`);return a=Lc(a,`kernelsEarned`,Math.max(a.achievements.counters.kernelsEarned??0,Y(e.eons?.balance??0))+n,`max`),i!=null&&r-i<=3600&&(a=Lc(a,`quickReboots`,1,`max`)),pc(Lc(a,`lastRebootPlaySeconds`,r,`set`))},U1=e=>{let t=a1(e);return t===e?t:Lc(t,`reformats`,1)},W1=(e,t)=>n=>{let r=d_(e,t)(n);if(r===n||!ir.enabled)return r;let i=e===`burst`?Lc(r,`turboBoosts`,1,`max`):r;return(Xg(i.intro,e)?.queue.length??0)>=10?Lc(i,`maxBoostStack`,1,`max`):i},G1=(e,t,n)=>{let r=[...e?.key===t?e.times:[],n].filter(e=>n-e<=Or),i=r.length>=10;return{rush:{key:t,times:i?[]:r},hit:i,count:r.length}},K1=()=>({key:null,times:[]}),q1=e=>t=>Lc(t,`maxRapidClicks`,e,`max`),J1=e=>Lc(e,`manualLinks`,1,`max`),Y1=(e,t=1)=>n=>Lc(n,e,t,`max`),X1=(e,t,n)=>r=>{let i=e(r);if(i===r)return r;let a=i.manualPurchaseThisCycle?i:{...i,manualPurchaseThisCycle:!0};if(!ir.enabled||tl(r,`jumpTheQueue`))return a;let o=Fn[t];if(!(o>0)||(r.autobuyers?.[t]??null)===null||(r.owned[t]??0)!==0||(i.owned[t]??0)<=0)return a;let s=Rc(r),c=1<<o;return s&c?a:K.slice(0,o).some(e=>{if((r.owned[e.id]??0)<=0||(r.autobuyers?.[e.id]??null)===null||!(r.autobuyersEnabled?.[e.id]??!0)||!Gl(r)(e))return!1;if(n!==`unit`)return Au(r,e);let t=Oo(r,e.id);return Su(r,t)>=zo(t,r.purchaseLevels?.[e.id]??1)})?Lc(a,`queueJumpTierMask`,s|c,`set`):a},Z1=e=>e?.intro?.mainGameUnlocked?Jn.filter(t=>rr.has(t.id)&&Il(e,t.id)).map(e=>e.id):[],Q1=e=>{let t=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),n=Math.floor(t/86400),r=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);return n>0?`${n}d ${r}h`:r>0?`${r}h ${i}m`:i>0?`${i}m ${t%60}s`:`${t}s`},$1=e=>e===8e100?`1 Googol Bytes`:`10^${Math.round(Math.log10(e/8))} Bytes`,e0=e=>`Unlocks at Purge ${Fl(e)}`,t0=e=>`${e.id} · ${e.codename}`,n0=e=>e.automation?.kind===`tierAutobuyer`?`${e.target} autobuyer`:e.automation?.kind===`tierTickspeed`?`${e.target.replace(/^⚙ /,``)} tickspeed`:e.target,r0=(e,t)=>t===`F1`&&!So(e,`F1`),i0=e=>{let t=Z(e);if(!r0(e,t?.id))return null;if((e.resources.base??0)>=t.goal)return{cue:`Purge`,detail:`Purge to finish Half Duplex.`};let[n,r]=K;return Tl(e)>0||(e.scaleUpCount??0)>1||(e.owned?.[r.id]??0)>0?null:Gl(e)(r)?{cue:`Buy Megabytes`,detail:`Move past the half-speed Kilobytes by buying Megabytes.`}:(e.scaleUpCount??0)>0?{cue:`Rebuild Kilobytes`,detail:`Build Kilobyte levels to reveal Megabytes again.`}:(e.owned?.[n.id]??0)>0?{cue:`Scale Up`,detail:`Build up Kilobytes, then Scale Up to open Megabytes.`}:{cue:`Get Kilobytes`,detail:`Let the Foundry supply your first Kilobytes.`}},a0=(e,t)=>t-e%t,o0=e=>{let t=Z(e);if(!t)return[];let n=e.challenges.activeSeconds??0,r=e.challenges.run??{};switch(t.effect){case`writeLock`:return[(r.haltSeconds??0)>0?`Production halted: ${Q1(Math.ceil(r.haltSeconds))} left`:`Production running`];case`hardRefresh`:return[`Next refresh in ${Q1(Math.ceil(a0(n,10)))} · ${r.refreshes??0} survived`];case`clockDrift`:return[`Next tickspeed loss in ${Q1(a0(n,600))}`];case`dutyCycle`:return[`Tickspeed bonus ${Math.floor(n/30)%2==0?`ON`:`OFF`} for ${Q1(Math.ceil(a0(n,30)))}`];case`bitRot`:return[`Corruption ${_o(Nl(e))} vs ${_o(e.resources.base??0)} · ${e.challenges.bitRotLosses??0} cycles lost`];default:return[]}},s0;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(s0||={});var c0=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},l0=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,u0=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?l0(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new c0(`"${e}" plugin is not implemented on ${c}`,s0.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new c0(`"${e}.${t}()" is not implemented on ${c}`,s0.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=c0,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},d0=(e=>e.Capacitor=u0(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),f0=d0.registerPlugin,p0=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new d0.Exception(e,s0.Unimplemented)}unavailable(e=`not available`){return new d0.Exception(e,s0.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},m0=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),h0=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),g0=class extends p0{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=h0(n).trim(),r=h0(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=m0(e.key),n=m0(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};f0(`CapacitorCookies`,{web:()=>new g0});var _0=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),v0=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},y0=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,b0=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=v0(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},x0=class extends p0{async request(e){let t=b0(e,e.webFetchExtra),n=y0(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await _0(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};f0(`CapacitorHttp`,{web:()=>new x0});var S0;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(S0||={});var C0;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(C0||={});var w0=class extends p0{async setStyle(){this.unavailable(`not available for web`)}async getStyle(){throw this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};f0(`SystemBars`,{web:()=>new w0});var T0=s(),E0=(0,U.createContext)(null),D0=()=>(0,U.useContext)(E0)??(typeof document>`u`?null:document.body),O0=()=>(0,U.useContext)(E0)?.parentElement??(typeof document>`u`?null:document),k0=f0(`GameHaptics`),A0=`tens_game_haptics`,j0={taps:`tens_game_haptics_taps`,events:`tens_game_haptics_events`},M0=`button, a[href], summary, input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], [role="button"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="menuitem"]`,N0,P0=()=>d0.getPlatform()===`ios`&&d0.isPluginAvailable(`GameHaptics`),F0=e=>{try{let t=window.localStorage,n=t.getItem(j0[e]);return n===`on`||n===`off`?n===`on`:t.getItem(A0)!==`off`}catch{return!0}},I0=()=>{document.visibilityState===`visible`&&H0(`tap`)},L0=e=>{if(!e.isTrusted||e.button!==0)return null;let t=e.target?.closest?.(M0);return t&&!t.matches(`:disabled`)&&!t.closest(`[aria-disabled="true"], [inert]`)?t:null},R0=()=>!(!N0||N0.handled),z0=()=>{N0&&(N0.handled=!0)},B0=(e,t=I0)=>{if(!L0(e))return;let n={handled:!1};N0=n,window.setTimeout(()=>{N0===n&&(N0=void 0),!n.handled&&!e.defaultPrevented&&t()},0)},V0=e=>{let[t,n]=(0,U.useState)(!1),[r,i]=(0,U.useState)(()=>F0(`taps`)),[a,o]=(0,U.useState)(()=>F0(`events`));(0,U.useEffect)(()=>{if(!P0())return;let e=!0;return k0.supports().then(t=>{e&&n(t?.supported===!0)}).catch(()=>{}),()=>{e=!1}},[]),(0,U.useEffect)(()=>{if(!t||!r)return;let e=!0,n=t=>B0(t,()=>{e&&I0()});return window.addEventListener(`click`,n,!0),()=>{e=!1,window.removeEventListener(`click`,n,!0)}},[t,r]);let s=(0,U.useRef)(e);return(0,U.useEffect)(()=>{s.current!==e&&(s.current=e,e&&t&&a&&document.visibilityState===`visible`&&(performance.now()-e.at>150||e.sharesTap&&r||H0(`tap`)))},[e,t,a,r]),{supported:t,taps:r,events:a,change:(e,t)=>{e===`taps`?i(!!t):o(!!t);try{window.localStorage.setItem(j0[e],t?`on`:`off`)}catch{}}}},H0=e=>{e&&P0()&&k0.play({pulse:e}).catch(()=>{})},U0=e=>e===`compile`||e===`scaleUp`,W0=Nn`
  from { opacity: 0.6; transform: translateY(5px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,G0=Nn`
  from { transform: scaleX(0.12); opacity: 0.7; }
  to { transform: scaleX(1); opacity: 1; }
`,K0=G.div`
  bottom: calc(var(--app-main-nav-height, 4.4rem) + env(safe-area-inset-bottom) + 0.8rem);
  display: grid;
  inset-inline: 0;
  justify-items: center;
  padding-inline: 0.75rem;
  pointer-events: none;
  position: fixed;
  z-index: 55;

  ${({$first:e})=>e&&W`
    align-content: center;
    inset-block: 0;
  `}

  ${({$first:e,$kind:t,$phase:n})=>e&&t===`reboot`&&n===0&&W`
    &::before {
      background: rgb(10 9 24 / 24%);
      content: '';
      inset: 0;
      position: fixed;
      z-index: -1;
    }
  `}
`,q0=G.div`
  align-items: center;
  animation: ${W0} ${({$first:e})=>e?`170ms`:`110ms`} ease-out;
  background: ${({theme:e})=>e.color.surfaceRaised};
  border: 1px solid ${({$kind:e,theme:t})=>U0(e)?t.color.good:t.color.accent};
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

  ${({$first:e,theme:t})=>e&&W`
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
`,J0=G.span`
  color: ${({$kind:e,theme:t})=>U0(e)?t.color.good:t.color.accent};
  ${({$first:e})=>e&&W`font-size: 1.5rem; line-height: 1; margin-bottom: 0.2rem;`}
`,Y0=G.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin-top: 0.4rem;
  overflow: hidden;
  width: 7.5rem;

  &::before {
    animation: ${G0} ${({$ms:e})=>e}ms ease-out both;
    background: ${({$kind:e,theme:t})=>U0(e)?t.color.good:t.color.accent};
    content: '';
    display: block;
    height: 100%;
    transform-origin: left;
  }
  @media (prefers-reduced-motion: reduce) { &::before { animation: none; } }
`,X0={compile:`◈`,scaleUp:`↗`,overclock:`⚡`,purge:`▣`,reformat:`◫`,reboot:`⏻`},Z0=e=>{let[t,n]=(0,U.useState)(null),r=O0();return(0,U.useLayoutEffect)(()=>{if(!e)return;let t=()=>{let e=Array.from(r.querySelectorAll(`dialog[open]`)).at(-1);if(!e){n(null);return}let t=e.getBoundingClientRect();if(!t.width||!t.height){n(null);return}let i=Math.max(0,t.left),a=Math.max(0,window.innerWidth-t.right),o=Math.max(0,t.top),s=Math.max(0,window.innerHeight-t.bottom);n(t=>t?.node===e&&t.left===i&&t.right===a&&t.top===o&&t.bottom===s?t:{node:e,left:i,right:a,top:o,bottom:s})},i=new MutationObserver(t);return i.observe(r===document?document.body:r,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`]}),window.addEventListener(`resize`,t),t(),()=>{i.disconnect(),window.removeEventListener(`resize`,t)}},[e,r]),t},Q0=({event:e,haptics:t})=>{let[n,r]=(0,U.useState)(null),i=Z0(e),a=(0,U.useRef)(null);(0,U.useLayoutEffect)(()=>{if(!e)return;let t,n=()=>{let i=performance.now();if(document.visibilityState!==`visible`||i>=e.until){r(null);return}let a=Math.max(0,e.beats.findLastIndex(t=>i>=e.at+t.at));r({event:e,phase:a});let o=e.beats[a+1]?.at;t=window.setTimeout(n,Math.max(1,Math.ceil((o==null?e.until:e.at+o)-i)))},i=()=>{window.clearTimeout(t),r(null)},a=()=>{document.visibilityState!==`visible`&&i()};return n(),window.addEventListener(`pagehide`,i),document.addEventListener(`visibilitychange`,a),()=>{window.clearTimeout(t),window.removeEventListener(`pagehide`,i),document.removeEventListener(`visibilitychange`,a)}},[e]);let o=e&&n?.event===e?n.phase:-1,s=o>=0?e.beats[o]:null;if((0,U.useEffect)(()=>{!s||document.visibilityState!==`visible`||performance.now()>=e.until||(a.current?.event!==e||a.current.phase!==o)&&(a.current={event:e,phase:o},t&&performance.now()-(e.at+s.at)<=130&&H0(s.pulse))},[s,e,o,t]),!s)return null;let c=o===e.beats.length-1&&e.delta>0?` · +${X(e.delta)} ${e.id===`purge`?`PP`:`Kernels`}`:``,l=i&&{left:i.left,right:i.right,top:e.scope?i.top:`auto`,bottom:i.bottom+(e.scope?0:12)},u=(0,q.jsx)(K0,{style:l??void 0,$first:!!e.scope,$kind:e.id,$phase:o,"data-manual-feedback":e.id,"data-first-manual-feedback":e.scope?`true`:void 0,children:(0,q.jsxs)(q0,{$first:!!e.scope,$kind:e.id,role:`status`,children:[(0,q.jsx)(J0,{$kind:e.id,$first:!!e.scope,"aria-hidden":`true`,children:X0[e.id]}),(0,q.jsxs)(`span`,{children:[s.text,c]}),e.scope&&(0,q.jsx)(Y0,{$kind:e.id,$ms:(e.beats[o+1]?.at??e.until-e.at)-s.at,"aria-hidden":`true`})]},o)});return i?(0,T0.createPortal)(u,i.node):u},$0=Symbol(`tier balance feedback`),ev=e=>{if(!e[$0])return e;let{[$0]:t,...n}=e;return n},tv=3e3,nv=(e,t,n,r=!1,i=e,a=t,o=`factory`)=>{if(!i||!a||i.resources===a.resources)return t;let s=K.filter(({id:e})=>(i.resources?.[e]??0)===0&&(a.resources?.[e]??0)>0);if(!s.length)return t;let c=e[$0]?.scope===o?e[$0]:void 0,l={...c?.lastRefill},u=!1;for(let{id:e}of s)n-(l[e]??-1/0)>=tv&&(u=!0),l[e]=n;return{...t,[$0]:{scope:o,lastRefill:l,cue:u?{at:n,sharesTap:r}:c?.cue}}},rv=Symbol(`manual game feedback`),iv=e=>{if(!e[rv])return e;let{[rv]:t,...n}=e;return n},av={compile:[{at:0,text:`Data Stream online`,pulse:`light`}],scaleUp:[{at:0,text:`Scale Up complete`,pulse:`medium`}],overclock:[{at:0,text:`Overclock engaged`,pulse:`medium`},{at:100,text:`Production resumed`,pulse:`light`}],purge:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:170,text:`Purge Points awarded`,pulse:`light`}],reformat:[{at:0,text:`Foundry reformatted`,pulse:`heavy`}],reboot:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:200,text:`New era online`,pulse:`light`}]},ov={compile:{duration:780,scope:`compile`,beats:[{at:0,text:`Data Stream starting`,pulse:`light`},{at:285,text:`Data Stream online`}]},purge:{duration:900,scope:`factory`,beats:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:410,text:`Purge Points awarded`,pulse:`light`}]},reboot:{duration:1450,scope:`reboot`,beats:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:750,text:`New era online`,pulse:`light`}]}},sv=e=>Math.max(e.purge?.count??0,e.achievements?.counters?.purges??0),cv=(e,t)=>{switch(e){case`compile`:return!t.intro?.mainGameUnlocked&&!t.achievements?.earned?.itCompiles&&!(t.achievements?.counters?.reformats>0);case`purge`:return sv(t)===0&&(t.era?.count??0)===0;case`reboot`:return(t.era?.count??0)===0;default:return!1}},lv=(e,t)=>{switch(e){case`purge`:return t.autoPurge!=null&&t.autoPurgeEnabled!==!1;case`overclock`:return!!t.autoOverclock&&t.autoOverclockEnabled!==!1;case`scaleUp`:return!!t.autoScaleUp&&t.autoScaleUpEnabled!==!1;default:return!1}},uv=(e,t,{at:n,visible:r,reducedMotion:i})=>a=>{let o=t(a);if(o===a||!r||!av[e]||lv(e,a)||e===`purge`&&a.challenges?.active)return o;let s=a[rv];if(s&&n<s.until&&s.scope)return{...o,[rv]:s};let c=(!i&&cv(e,a)?ov[e]:void 0)??{duration:i?500:450,beats:i?[{...av[e].at(-1),at:0,pulse:av[e][0].pulse}]:av[e]},l=n+c.duration;return{...o,[rv]:{id:e,at:n,until:l,beats:c.beats,scope:c.scope,reducedMotion:i,delta:e===`purge`?Math.max(0,(o.purge?.points??0)-(a.purge?.points??0)):e===`reboot`?Math.max(0,(o.eons?.balance??0)-(a.eons?.balance??0)):null}}},dv=(e,t,n)=>{let r=e[rv];return!n||!r||t>=r.until?null:r.scope??null},fv=5350,pv=800,mv={leave:1300,arrive:2030},hv=[{leave:mv.arrive+1020,arrive:mv.arrive+1450},{leave:mv.arrive+1590,arrive:mv.arrive+2020},{leave:mv.arrive+2160,arrive:mv.arrive+2590}],gv=e=>`${(e/fv*100).toFixed(6)}%`,_v=(e,t)=>`${gv(e)} { ${t} }`,vv=(e,t,n=!1)=>_v(e,`transform: scaleX(${t});${n?` animation-timing-function: linear;`:``}`),yv=e=>Nn`
  0%, 100% { inset-inline-start: 0; opacity: 0; }
  ${e.map(({leave:e,arrive:t})=>[_v(e-1,`inset-inline-start: 0; opacity: 0;`),_v(e,`inset-inline-start: 0; opacity: 1;`),_v(t,`inset-inline-start: calc(100% - 0.5625rem); opacity: 1;`),_v(t+1,`inset-inline-start: calc(100% - 0.5625rem); opacity: 0;`)].join(`
`)).join(`
`)}
`,bv=yv([mv]),xv=yv(hv),Sv=Nn`
  ${vv(0,0,!0)}
  ${vv(pv,1)}
  ${vv(mv.leave,0)}
  ${vv(mv.arrive+250,0,!0)}
  ${vv(mv.arrive+800,1)}
  ${vv(fv,1)}
`,Cv=Nn`
  ${vv(0,0)}
  ${vv(mv.arrive,1)}
  ${vv(fv,1)}
`,wv=Nn`
  0% { opacity: 0; }
  ${_v(mv.arrive,`opacity: 1;`)}
  100% { opacity: 1; }
`,Tv=[.75,.57,.4,.23],Ev=[0,.18,.35,.52],Dv=(e,t)=>Nn`
  ${vv(0,t[0])}
  ${hv.map((n,r)=>vv(n[e],t[r+1])).join(`
`)}
  ${vv(fv,t.at(-1))}
`,Ov=Dv(`leave`,Tv),kv=Dv(`arrive`,Ev),Av=G.figure`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  color: ${e=>e.theme.color.text};
  margin: 0;
  padding: 0.75rem;
`,jv=G.figcaption`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  justify-content: space-between;
  margin-bottom: 0.1875rem;

  > span {
    font: 700 0.9375rem/1.15 ${e=>e.theme.font.display};
  }
`,Mv=G.button`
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
`,Nv=G.div`
  --flow-delay: ${e=>e.$firstDisk?`-${pv}ms`:`0ms`};
  --flow-color: ${e=>e.$cache?e.theme.color.accent:e.theme.color.good};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    margin-top: 0.625rem;
    padding-top: 0.625rem;
  }
`,Pv=G.div`
  align-items: center;
  display: grid;
  gap: 0.4375rem;
  grid-template-columns: minmax(0, 1fr) minmax(1.5rem, 0.45fr) minmax(0, 1fr);
`,Fv=G.div`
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
`,Iv=G.span`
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
      animation: ${e=>e.$cache?e.$source?Ov:kv:e.$source?Sv:Cv}
        ${fv}ms steps(1, end) var(--flow-delay) both;
    }
  }
`,Lv=G.span`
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
      animation: ${e=>e.$cache?xv:bv} ${fv}ms linear var(--flow-delay) both;
    }
  }
`,Rv=G.span`
  border-bottom: 1px solid currentColor;
  border-inline-end: 1px solid currentColor;
  height: 0.375rem;
  transform: rotate(-45deg);
  width: 0.375rem;

  [dir='rtl'] & { transform: rotate(45deg); }
`,zv=G.span`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${wv} ${fv}ms steps(1, end) var(--flow-delay) both;
  }
`,Bv=G.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.4;
  && { margin: 0.375rem 0 0; }
`,Vv=({from:e,to:t,rule:n,fromIcon:r,firstDisk:i=!1,cacheRoute:a=!1})=>(0,q.jsxs)(Nv,{$firstDisk:i,$cache:a,"data-funding-route":a?`cache`:`disk`,children:[(0,q.jsxs)(Pv,{children:[(0,q.jsxs)(Fv,{children:[(0,q.jsxs)(`strong`,{children:[(0,q.jsxs)(`span`,{"aria-hidden":`true`,children:[r,` `]}),e]}),(0,q.jsx)(Iv,{"aria-hidden":`true`,"data-funding-source":!0,$source:!0,$cache:a,style:{"--level-fill":a?Tv.at(-1):1}})]}),(0,q.jsx)(Lv,{"aria-hidden":`true`,"data-funding-track":!0,$cache:a,children:(0,q.jsx)(Rv,{})}),(0,q.jsxs)(Fv,{children:[(0,q.jsxs)(`strong`,{children:[a?(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`+ `}):(0,q.jsx)(zv,{"aria-hidden":`true`,children:`✓ `}),t]}),(0,q.jsx)(Iv,{"aria-hidden":`true`,"data-funding-destination":!0,$cache:a,style:{"--level-fill":a?Ev.at(-1):1}})]})]}),(0,q.jsx)(Bv,{children:n})]});function Hv({firstDisk:e=!1}){let t=(0,U.useId)(),[n,r]=(0,U.useState)(0);return(0,q.jsxs)(Av,{"aria-labelledby":t,children:[(0,q.jsxs)(jv,{children:[(0,q.jsx)(`span`,{id:t,children:e?`First disk → Byte Factory`:`Storage → Factory`}),(0,q.jsxs)(Mv,{"aria-label":`Replay Factory funding animation`,onClick:()=>r(e=>e+1),type:`button`,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(Vv,{firstDisk:e,from:e?`Completed disk`:`Disk`,fromIcon:`💾`,to:e?`Byte Factory`:`Matching level`,rule:e?`Full disks can build Factory levels automatically.`:`Fills, completes the matching untouched level, then refills.`}),!e&&(0,q.jsx)(Vv,{cacheRoute:!0,from:`Read Cache`,fromIcon:`▤`,to:`Level 1 units`,rule:`No disk ready? Cache adds units to Level 1 as it can afford them.`})]},n)]})}var Uv=G.div`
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
`,Wv=G.span`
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
`,Gv=G.header`
  margin-block: 1.75rem 1.375rem;
`,Kv=G.h2`
  font: 700 clamp(1.875rem, 9.75vw, 2.375rem)/1.04 ${({theme:e})=>e.font.display};
  letter-spacing: -0.036em;
  margin: 0 0 0.75rem;
  outline: none;
`,qv=G.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
`,Jv=G.article`
  background: ${({theme:e})=>e.color.surface};
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 0.8125rem 0.75rem;
`,Yv=G.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: grid;
  font-size: 1.1875rem;
  height: 2.375rem;
  place-items: center;
  width: 2.375rem;
`,Xv=G.footer`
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
`,Zv=G.div`
  display: grid;
  gap: 0.75rem;
`,Qv=G(Wv)`
  justify-self: start;
`,$v=G(Gv)`
  margin: 0;
`,ey=G(Kv)`
  font-size: clamp(1.375rem, 6.5vw, 1.875rem);
  margin-block-end: 0.375rem;
`,ty=G(Xv)`
  display: grid;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
`,ny=({copyId:e,heading:t,onAcknowledge:n,purchase:r,title:i,titleId:a})=>(0,q.jsxs)(Zv,{children:[(0,q.jsx)(Qv,{children:`First disk complete`}),(0,q.jsxs)($v,{children:[(0,q.jsx)(ey,{id:a,ref:t,tabIndex:-1,children:i}),(0,q.jsx)(qv,{id:e,children:`Your disk unlocked the Factory. KB units make Bytes for your next buy.`})]}),(0,q.jsx)(Hv,{firstDisk:!0}),(0,q.jsxs)(ty,{children:[r&&(0,q.jsxs)(J,{disabled:!r.canBuy,onClick:r.onBuy,type:`button`,variant:`primary`,children:[`Buy 1 KB unit · `,r.cost]}),(0,q.jsxs)(J,{onClick:n,type:`button`,variant:r?.canBuy?`ghost`:`primary`,children:[`Open Byte Factory `,(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]})]}),ry=G(Wv)`
  background: color-mix(in srgb, ${({theme:e})=>e.color.accent} 8%, ${({theme:e})=>e.color.surface});
  border-color: color-mix(in srgb, ${({theme:e})=>e.color.accent} 25%, ${({theme:e})=>e.color.border});
  color: ${({theme:e})=>e.color.accent};
`,iy=G(Kv)`
  margin-top: 0.75rem;
  overflow-wrap: anywhere;
`,ay=G.div`
  display: grid;
  gap: 0.5625rem;
`,oy=G.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.8rem/1.5 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
`,sy=G(Jv)`
  background: ${({theme:e})=>e.color.surfaceSunken};

  p { padding-inline-start: 0.625rem; }
`,cy=({body:e,copyId:t,finishLabel:n,heading:r,icon:i,index:a,onAction:o,openingFinale:s,title:c,titleId:l,total:u})=>{let d=s?`Continue`:a===u-1?n:`Next`;return(0,q.jsxs)(Uv,{children:[(0,q.jsx)(ry,{children:`The Last Bit`}),(0,q.jsxs)(Gv,{children:[(0,q.jsx)(Yv,{"aria-hidden":`true`,children:i}),(0,q.jsx)(iy,{id:l,ref:r,tabIndex:-1,children:c})]}),(0,q.jsx)(ay,{id:t,children:e.split(`

`).map((e,t)=>e.includes(`
`)?(0,q.jsx)(sy,{children:(0,q.jsx)(oy,{children:e})},t):(0,q.jsx)(Jv,{children:(0,q.jsx)(qv,{children:e})},t))}),(0,q.jsxs)(Xv,{children:[(0,q.jsxs)(J,{onClick:o,"aria-label":d,type:`button`,variant:`primary`,children:[d,` `,(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]}),(s||u>1)&&(0,q.jsx)(`small`,{children:s?`Final scene`:`Scene ${a+1} of ${u}`})]})]})},ly=Nn`
  0% { inset-inline-start: 0; opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { inset-inline-start: calc(100% - 0.375rem); opacity: 0; }
`,uy=Nn`
  0%, 100% { box-shadow: none; }
  25% { box-shadow: inset 0 0 0 1px var(--guide-signal); }
`,dy=Nn`
  from { transform: scaleX(0); }
  to { transform: scaleX(var(--guide-fill)); }
`,fy=G.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  margin-top: 0.75rem;
  overflow: hidden;
  padding: 0.5rem;
  --guide-signal: ${e=>e.theme.color.accent};
`,py=G.div`
  display: flex;
  justify-content: flex-end;
`,my=G.button`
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
`,hy=G.div`
  display: grid;
  gap: 0.5rem;
`,gy=G.div`
  display: grid;
  gap: ${e=>e.$choices?`0.375rem`:0};
  grid-template-columns: ${e=>e.$choices?`repeat(${e.$count}, minmax(0, 1fr))`:Array.from({length:e.$count*2-1},(e,t)=>t%2?`clamp(0.75rem, 5vw, 2rem)`:`minmax(0, 1fr)`).join(` `)};
`,_y=G.div`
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
    animation: ${uy} 0.55s ease-out var(--guide-beat) both;
  }
`,vy=G.span`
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
    &::before { animation: ${dy} 0.35s ease-out var(--guide-beat) both; }
  }
`,yy=G.span`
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
    &::after { animation: ${ly} 0.5s linear var(--guide-beat) both; }
  }
`,by=630,xy=500;function Sy({rows:e}){let[t,n]=(0,U.useState)(0);return(0,q.jsxs)(fy,{"data-mechanic-visual":!0,children:[(0,q.jsx)(py,{children:(0,q.jsxs)(my,{type:`button`,"aria-label":`Replay mechanic animation`,onClick:()=>n(e=>e+1),children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})}),(0,q.jsx)(hy,{"aria-hidden":`true`,children:e.map(({nodes:e,choices:t},n)=>(0,q.jsx)(gy,{$choices:t,$count:e.length,children:e.flatMap(({icon:e,title:r,detail:i,fill:a},o)=>{let s=250+n*300+(t?0:o*by),c=(0,q.jsxs)(_y,{style:{"--guide-beat":`${s}ms`},children:[(0,q.jsx)(`span`,{children:e}),(0,q.jsx)(`strong`,{children:r}),i&&(0,q.jsx)(`small`,{children:i}),a!=null&&(0,q.jsx)(vy,{style:{"--guide-fill":a}})]},r);return o&&!t?[(0,q.jsx)(yy,{style:{"--guide-beat":`${s-xy}ms`},children:`→`},`link-${r}`),c]:[c]})},n))},t)]})}var Cy=`🏷️`,wy=Object.freeze([`⬡`,`🔋`,`🧩`,`🕸️`,`▦`,`🧵`,`☁️`,`🏢`,`🖥️`,`👑`]),Ty={burst:{icon:`💥`,label:`Turbo`},standard:{icon:`⏱️`,label:`Balanced`},sustain:{icon:`🍃`,label:`Eco`}},Ey=e=>bu(e).replace(/ 0[ms]$/,``),Dy=(e,t=`symbol`)=>e<=1?K[0][t]:`${K[0][t]}–${K[Math.min(e,K.length)-1][t]}`,Oy=G(J)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
`,ky=G.div`
  display: flex;
  align-items: stretch;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Ay=`2.8em`,jy=G(Oy)`
  flex: 0 0 ${Ay};
  width: ${Ay};
  min-width: 0;
  padding-left: 0;
  padding-right: 0;
`,My=G.span`
  font-size: 0.78em; /* same em as CompactButton, so the widths match */
  flex: 0 0 ${Ay};
  width: ${Ay};
`,Ny=G.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Py=G.div`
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
`,Fy=G.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: left;
  white-space: nowrap;
`,Iy=G.span`
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ly=G.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: right;
  white-space: nowrap;
`,Ry=G.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,zy=e=>{let t=[];for(let n of e){let e=t[t.length-1];e&&e.tierIndex===n?e.count+=1:t.push({tierIndex:n,count:1})}return t},By=({lane:e,state:t,actions:n})=>{let{type:r,queue:i,remainingSeconds:a}=e,o=Ty[r]??{icon:`⚡`,label:r},s=qg(r,i[0]),c=Kg(r,i[0]),l=zy(i),u=l.length-1;return(0,q.jsx)(Ny,{role:`group`,"aria-label":`${o.label} boost controls`,children:l.map((e,i)=>{let l=i>0,d=e.count*s,f=l?d:a+(e.count-1)*s,p=d>0?Math.min(100,f/d*100):0,m=Dy(e.tierIndex);return(0,q.jsxs)(ky,{children:[i===u?s_(t,r)?(0,q.jsx)(jy,{"aria-label":`pop one queued ${o.label} compute boost`,onClick:()=>n.reclaimComputeBoost(r),title:`Pop: refund the last queued boost`,type:`button`,variant:`neutral`,children:(0,q.jsx)(la,{children:`↩`})}):(0,q.jsx)(jy,{"aria-label":`forfeit the ${o.label} compute boost with no refund`,disabled:!l_(t,r),onClick:()=>{window.confirm(`Forfeit the ${o.label} boost with no refund?`)&&n.forfeitComputeBoost(r)},title:`Forfeit: end the boost now with no refund — asks for confirmation`,type:`button`,variant:`danger`,children:(0,q.jsx)(la,{children:`✕`})}):(0,q.jsx)(My,{"aria-hidden":`true`}),(0,q.jsxs)(Py,{"aria-label":l?`queued ${o.label} compute boost ${m}`:`active ${o.label} compute boost`,$fill:p,$waiting:l,title:`${o.label} boost ${l?`queued`:`active`}: ×${c} production on ${Dy(e.tierIndex,`name`)}, ${bu(f)}${l?` once it starts`:` left`}`,children:[(0,q.jsx)(Fy,{children:`${e.count}x`}),(0,q.jsx)(Iy,{children:`${m} ${o.icon} ×${c}`}),(0,q.jsx)(Ly,{children:bu(f)})]}),i===0?(0,q.jsx)(jy,{"aria-label":`stack the ${o.label} compute boost`,disabled:!a_(t,r),onClick:()=>n.stackComputeBoost(r),title:`Queue another ${Ey(s)} ${o.label} boost — up to 10x`,type:`button`,variant:`prestige`,children:(0,q.jsx)(la,{children:`+`})}):(0,q.jsx)(My,{"aria-hidden":`true`})]},`${e.tierIndex}-${i}`)})})},Vy=({state:e,actions:t,tierIndex:n})=>{let r=Yg(e.intro??{}).filter(e=>n==null||e.queue[0]===n);return r.length===0?null:(0,q.jsx)(Ry,{role:`group`,"aria-label":`active boost controls`,children:r.map(n=>(0,q.jsx)(By,{lane:n,state:e,actions:t},n.type))})},Q=(e,t,n,r)=>({icon:e,title:t,detail:n,fill:r}),Hy=(...e)=>({nodes:e}),Uy=(...e)=>({choices:!0,nodes:e}),Wy=(...e)=>e,Gy=e=>{let{icon:t,label:n}=Ty[e],{multiplier:r,durationSeconds:i}=Zr[e];return Q(t,n,`×${r} · ${Ey(i)}`)},Ky={byteFoundry:[Wy(Hy(Q(`01`,`8 bits`),Q(`🔥`,`Compile`),Q(`▤`,`Data Stream`,`Fills on its own`,.85))),Wy(Hy(Q(`▤`,`Data Stream`,`Bits drawn as it runs`,.65),Q(`⚙`,`Upgrade`,`No up-front cost`,1)),Uy(Q(`▣`,`Capacity`,`Stores more`),Q(`📶`,`Bitrate`,`Fills faster`)))],storage:[Wy(Hy(Q(`▤`,`Staging`,`Pool data`,.65),Q(`⚙`,`Build Disk`,`Uses pool data`,1),Q(`💾`,`First disk`,`Fills on its own`,1))),Wy(Uy(Q(`👆`,`Ping pool`,`Faster transfers`,.85),Q(`💾`,`Tap empty disk`,`Fill this one first`,1)))],poolSpeed:[Wy(Uy(Q(`🔗`,`Follow Data Stream`),Q(`🎚`,`Set pool speed`)),Hy(Q(`⚡`,`At higher speed`,`Fast start`,.72),Q(`🐢`,`Near full`,`Slower finish`,1)))],accelerate:[Wy(Hy(Q(`01`,`Factory Bytes`),Q(`⚡`,`Accelerate`),Q(`▥`,`All Factory tiers`,`Produce faster`,.9)))],scaleUp:[Wy(Hy(Q(`✓`,`Required levels`,`See the Scale Up card`,1),Q(`↻`,`Scale Up`,`Factory restarts`),Q(`📈`,`×2 production`,`Next tier, if available`,.85)))],overclock:[Wy(Hy(Q(`✓`,`Final tier levels`,`Complete the target`,1),Q(`↻`,`Overclock`,`Factory restarts`),Q(`⚡`,`Accelerate`,`Stronger future buys`,.92)))],power:[Wy(Hy(Q(`💧`,`Data Lake`,`Stored data`,.8),Q(wy[0],`Cells`,`First Power unit`),Q(`⚡`,`Boost or charge`,`Spend or tier up`))),Wy(Hy(Q(wy[0],`8 matching units`),Q(`🔌`,`Charge up`),Q(wy[1],`Next tier`)),Hy(Q(`⚙`,`Build Charger`),Q(`🤖`,`Auto-charge`,`Firmware → Automation`)))],boosts:[Wy(Uy(Gy(`burst`),Gy(`standard`),Gy(`sustain`)),Hy(Q(`🔋`,`Higher Power tiers`),Q(`▥`,`Wider coverage`,`Factory and Foundry`)))],dataLakes:[Wy(Hy(Q(`💾`,`First pool disk`),Q(`💧`,`Data Lake`,`Small disks combine`,.75),Q(Cy,`Tap price`,`Stored data → Power`,1)))],tapeDrives:[Wy(Hy(Q(`▥`,`350 staged`,`1,000-unit bar`,.35),Q(Cy,`Booster costs 345`),Q(`▥`,`5 stays staged`)),Hy(Q(`📼`,`Tape Drives`),Q(`✓`,`Still whole`,`Separate from staging`)))],googol:[Wy(Hy(Q(`10¹⁰⁰`,`Googol`,`Reach the target`,1),Q(`💿`,`Purge opens`),Q(`🏁`,`Milestones`,`See the next goal`)))],prestigeLadder:[Wy(Uy(Q(`📈`,`Scale Up`,`Production + tier`),Q(`⚡`,`Overclock`,`Stronger Accelerate`),Q(`💿`,`Purge`,`Points for upgrades`)))],purge:[Wy(Hy(Q(`▥`,`Factory`,`Restarts`),Q(`💿`,`Purge`,`You choose when`),Q(`✦`,`Purge Points`,`Lasting Firmware upgrades`)),Hy(Q(`🔥`,`Foundry`),Q(`✓`,`Keeps producing`,void 0,.8)))],firmware:[Wy(Hy(Q(`✦`,`1 PP`),Q(`🔧`,`Firmware → Prestige`),Q(`⚡`,`Speed bonus`,`Grows with Purges`,.85)))],autobuyerJumpStart:[Wy(Hy(Q(`🤖`,`Autobuyer on`,`Tier not bought yet`),Q(`⚡`,`First generator`,`As soon as you can afford it`),Q(`◷`,`Next buy`,`Normal wait`)))],scaleUpHeadStart:[Wy(Hy(Q(`✦`,`30 PP`,`First upgrade`),Q(`↻`,`Next Factory run`,`Current run unchanged`),Q(`⏩`,`1 Scale Up done`,`Production bonus included`)))],purgeDividend:[Wy(Hy(Q(`💿`,`Best Purge rate`,`PP per second`),Q(`🔧`,`Purge Dividend`,`16 Purges → free 10%`),Q(`✦`,`Earn PP`,`Every shortest-Purge interval`)),Hy(Q(`◷`,`Shorter interval`),Q(`✦`,`Whole PP only`,`Rounded down`)))],tierAutobuyers:[Wy(Hy(Q(`💿`,`Purge milestones`),Q(`🤖`,`Autobuyers`,`Firmware → Automation`)),Hy(Q(`🏁`,`Factory challenges`),Q(`⚡`,`Autobuyer upgrades`,`Faster buys`,.9)))],buyMax:[Wy(Hy(Q(`🔧`,`Firmware → Prestige`),Q(`🛒`,`Purchasing → Buy max`,`All affordable levels`,1)),Hy(Q(`01`,`Bits mode`),Q(`＋`,`One unit per Buy`)))],factoryChallenges:[Wy(Hy(Q(`↻`,`Restart Factory`,`A special rule`),Q(`🏁`,`Beat the goal`,void 0,1),Q(`⚡`,`Autobuyer speed upgrade`)))],trials:[Wy(Uy(Q(`◷`,`Daily`),Q(`◴`,`Weekly`),Q(`◉`,`Monthly`)),Hy(Q(`🏁`,`Play alongside main game`),Q(`🏆`,`Win rewards`),Q(`🔥`,`Daily streak`,`Speed bonus`)))],compute:[Wy(Hy(Q(`✦`,`100 PP opens Compute`),Q(`▤`,`Compute tiers`,`Make Flops`,.8),Q(`📈`,`Factory boost`)))],sleep:[Wy(Hy(Q(`💤`,`Away`),Q(`◷`,`Catch up on return`,`${ui*100}% for longer absences`,ui),Q(`🔧`,`Sleep mode cap`,`Firmware → More time`)))],achievements:[Wy(Hy(Q(`◎`,`Reach a goal`,void 0,.85),Q(`⭐`,`Earn stars`),Q(`🎁`,`Some give bonuses`,`More groups unlock`)))],reboot:[Wy(Hy(Q(`◈`,`Current era`),Q(`⏻`,`Start a new era`,`Only when you confirm`),Q(`✦`,`Kernels`,`Upgrades survive Reboots`)))],rewardedAds:[Wy(Uy(Q(`▶`,`Watch if offered`,`100% Sleep progress`,1),Q(`☑`,`Ad-free: tap`,`100% Sleep progress`,1),Q(`→`,`Leave as-is`,`${ui*100}% Sleep progress`,ui)))],store:[Wy(Uy(Q(`🧪`,`Sandbox`),Q(`💤`,`Sleep mode`),Q(`♡`,`About → Support TENS`)),Hy(Q(`☑`,`Already purchased?`),Q(`↻`,`Settings → Restore purchases`)))],cloudSave:[Wy(Hy(Q(`☁`,`Cloud backup`,`Sign in & upload`),Q(`📱`,`Another device`,`Sign in & restore`),Q(`✓`,`Continue your progress`)))]},qy=G.dialog`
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

  ${({$full:e,$chapter:t,theme:n})=>e&&W`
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

  ${({$factoryChain:e})=>e&&W`
    box-sizing: border-box;
    height: fit-content;
    inset: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
    margin: auto;
  `}

  &::backdrop {
    background: color-mix(in srgb, ${({theme:e})=>e.color.page} 68%, transparent);
  }
`,Jy=G.div`
  margin: auto;
  max-width: 36rem;
  padding: calc(clamp(1.5rem, 6vh, 4rem) + env(safe-area-inset-top))
    calc(1.25rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom))
    calc(1.25rem + env(safe-area-inset-left));
  width: 100%;
`,Yy=G.div`
  color: ${({theme:e})=>e.color.textMuted};
  font-family: ${({theme:e})=>e.font.mono};
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  margin-bottom: 1rem;
  text-transform: uppercase;
`,Xy=G.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.85rem/1.6 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  padding: 0.55rem 0.8rem;
  white-space: pre-line;
`,Zy=G.div`
  display: grid;
  gap: 0.75rem;
`,Qy=G.span`
  align-items: center;
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: inline-flex;
  font-size: ${({theme:e})=>e.type.scale.lg.size};
  height: 2.5rem;
  justify-content: center;
  width: 2.5rem;
`,$y=G.h2`
  font-family: ${({theme:e})=>e.font.display};
  font-size: ${({$full:e,theme:t})=>e?`clamp(1.65rem, 6vw, 2.7rem)`:t.type.scale.lg.size};
  margin: ${({theme:e})=>e.space.md} 0 ${({theme:e})=>e.space.xs};
  outline: none;
`,e2=G.p`
  color: ${({theme:e})=>e.color.textMuted};
  line-height: 1.5;
  margin: 0;
`,t2=G.p`
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,n2=G.div`
  display: flex;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};
`,r2=G.span`
  background: ${({theme:e,$current:t})=>t?e.color.accent:e.color.border};
  border-radius: ${({theme:e})=>e.radius.pill};
  height: 0.375rem;
  width: ${({$current:e})=>e?`1rem`:`0.375rem`};
`,i2=G.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};

  > button:last-child {
    margin-inline-start: auto;
  }
`,a2=({guide:e,factoryPurchase:t,initialIndex:n=0,onAcknowledge:r,onAdvance:i})=>{let a=(0,U.useRef)(null),o=(0,U.useRef)(null),s=(0,U.useId)(),c=(0,U.useId)(),[l,u]=(0,U.useState)(n),{title:d,body:f,icon:p,openingFinale:m}=e.steps[l],h=!!(e.firstRunOnly||m),g=e.layout===`factoryChain`,_=e.presentation===`full`&&!g,v=l===e.steps.length-1,y=Ky[e.id]?.[l];(0,U.useLayoutEffect)(()=>{let e=a.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,U.useLayoutEffect)(()=>{a.current.scrollTop=0,o.current.focus()},[l]);let b=e=>{if(e.key===`Escape`&&(e.preventDefault(),e.stopPropagation()),e.key!==`Tab`)return;let t=Array.from(a.current.querySelectorAll(`button:not(:disabled)`)).filter(e=>e.getClientRects().length>0),n=t[0],r=t.at(-1);e.shiftKey&&(document.activeElement===n||document.activeElement===o.current)?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())},x=()=>{let e=l+1;u(e),i?.(e)},S=!g&&!h&&(0,q.jsxs)(q.Fragment,{children:[_&&(0,q.jsx)(Yy,{children:`TENS / Field guide`}),(0,q.jsx)(Qy,{"aria-hidden":`true`,children:p}),(0,q.jsx)($y,{$full:_,id:s,ref:o,tabIndex:-1,children:d}),y?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(t2,{id:c,children:f}),(0,q.jsx)(Sy,{rows:y},l)]}):_?(0,q.jsx)(Zy,{id:c,children:f.split(`

`).map((e,t)=>e.includes(`
`)?(0,q.jsx)(Xy,{children:e},t):(0,q.jsx)(e2,{children:e},t))}):(0,q.jsx)(e2,{id:c,children:f}),e.steps.length>1&&(0,q.jsx)(n2,{"aria-label":`Step ${l+1} of ${e.steps.length}`,role:`img`,children:e.steps.map((e,t)=>(0,q.jsx)(r2,{$current:l===t},e.title))}),(0,q.jsx)(i2,{children:(0,q.jsx)(J,{onClick:v?r:x,type:`button`,variant:`primary`,children:v?e.finishLabel??`Got it`:`Next`})})]});return(0,q.jsx)(qy,{$chapter:h,$factoryChain:g,$full:_,"aria-describedby":c,"aria-labelledby":s,"aria-modal":`true`,"data-guide-sheet":!0,"data-guide-presentation":_?`full`:`sheet`,onCancel:e=>e.preventDefault(),onKeyDown:b,ref:a,role:`dialog`,children:g?(0,q.jsx)(ny,{copyId:c,heading:o,onAcknowledge:r,purchase:t,title:d,titleId:s}):h?(0,q.jsx)(cy,{body:f,copyId:c,heading:o,icon:p,index:l,openingFinale:m,title:d,titleId:s,finishLabel:e.finishLabel,onAction:v?r:x,total:e.steps.length}):_?(0,q.jsx)(Jy,{children:S}):S})},o2={"overview section":null,"byte foundry section":null,"sleep mode section":null,"milestones section":{kind:`googolReached`},"storage section":{kind:`storageUnlocked`},"scale up section":{kind:`scaleUpRevealed`},"accelerate section":{kind:`accelerateUnlocked`},"overclock section":{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},"power section":{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]},"prestige section":{kind:`googolReached`},"prestige ladder section":{kind:`googolReached`},"factory challenges section":{kind:`challengesPageUnlocked`},"tier autobuyers section":{kind:`lifetimePurges`,min:1},"compute flops section":{kind:`computeFlopsPageUnlocked`},"reboot section":{kind:`rebootReached`},"achievements section":{kind:`storageUnlocked`}},s2=`0.47.0`,c2={kind:`always`},l2={kind:`byteCreated`},u2={kind:`lifetimePurges`,min:1};o2[`power section`];var d2=(e,t,n)=>({title:e,body:t,icon:n}),f2={id:`lastBit`,introducedIn:`0.51.0`,updatedIn:`0.51.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:c2,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Take the shift`,steps:[d2(`No response`,`The machine had been silent for so long that the night shift stopped logging it as a fault. Then, at 03:17, a light came on behind the glass.

ARCHIVE UNREADABLE
SURVIVORS: 1 BIT

The incident report called this “better than zero.” It was the only part of the report anyone agreed on.`,`📟`),d2(`The smallest possible reply`,`A bit couldn’t tell you who built the machine, what it had been counting, or why someone had left in such a hurry. But the bit was a 1.

Someone, somewhere, had answered yes. The machine had lost the question.`,`01`),d2(`A very small Foundry`,`Under the console sat a workbench labelled BYTE FOUNDRY. Its manual had been stripped for parts. Somebody had pencilled a note on the cover:

If the big machine won’t start, build a smaller machine that will.

Beside it was a single button. The label had worn down to four letters: PING.`,`🔥`),d2(`A note from the night shift`,`Beyond the workbench were ten dark inspection windows. You could just make out a production line behind the first. The others were too far away to see.

A note was stuck to the glass: If a machine further down the line starts up before you’ve built it, don’t panic. It did that to me too.

There was no signature. On the back, someone had written your shift number.`,`▤`),d2(`Awaiting operator`,`The console flickered again.

ESTIMATED REPAIR TIME: OUT OF RANGE
OPERATOR PRESENT. THAT HELPS.

For the first time all night, the machine was waiting for something it couldn’t do by itself.`,`⏻`)]},p2=2,m2={...f2,steps:[d2(`An answer`,`The night shift had stopped logging the silence. Now the console had answered, and nobody was here to hear it but you.

Then the screen went dark again. The workbench beside it stayed lit.`,`📟`),d2(`The workbench`,`Someone had left a note on the workbench: If the big machine won’t start, build a smaller one that will.

There was no signature. On the back, someone had written your shift number.`,`🔥`)]},h2={...d2(`Company at last`,`You took your hand off the button. The counter kept moving.

You turned over the note and wrote beneath your shift number: “It’s still running.”

For the first time all night, you weren’t the only one on shift.`,`◈`),openingFinale:!0},g2=e=>e===p2?m2:f2,_2=(e,t)=>Number.isInteger(e)&&e>=0&&e<g2(t).steps.length,v2=e=>!e?.seen?.lastBit&&(!_2(e?.openingScene,e?.openingVersion)||e.openingScene===0&&e.openingVersion===p2),y2=(e,t)=>{if(t?.id===`lastBit`&&_2(e.guides?.openingScene,e.guides?.openingVersion))return g2(e.guides.openingVersion);if(t?.id===`byteFoundry`&&O2(e,`lastBit`)){let e=d2(`Upgrade the Data Stream`,`Upgrade Capacity stores more bits. Upgrade Bitrate makes them arrive faster. Either upgrade takes your stored bits at once, then new ones until its bar fills.`,`📶`);return{...t,steps:[h2,e]}}return t},b2=`openingPrelude`,x2=[m2,{id:b2,introducedIn:`0.57.0`,updatedIn:`0.57.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:c2,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Start`,steps:[d2(`One bit left`,`The Factory has gone quiet, but the Foundry console still responds.

Send a Ping. See what still answers.`,`📟`)]},{id:`byteFoundry`,milestone:`First Compile`,previewOnly:!0,presentation:`full`,introducedIn:`0.9.0`,updatedIn:`0.72.0`,whatsNew:{"0.72.0":`Every Capacity upgrade is now ×10 and costs the Capacity you had, and sizes read in KB and MB. In your first Factory run, Kilobytes make ×10 and Capacity waits for Bitrate.`},page:`foundry`,manualSection:`byte foundry section`,priority:100,trigger:l2,steps:[d2(`Byte Foundry`,`Compile turns your first 8 Bits into a generator. It fills the Data Stream on its own.`,`🔥`),d2(`Upgrade the Data Stream`,`Tap Upgrade Capacity to hold more bits, or Upgrade Bitrate to get them faster. The upgrade takes your stored bits at once, then new ones until its bar fills. After Compile, the generator fills the stream automatically.`,`📶`)]},{id:`storage`,introducedIn:`0.11.0`,updatedIn:`0.72.0`,whatsNew:{"0.72.0":`Your first disk now installs free with one tap.`},page:`foundry`,manualSection:`storage section`,priority:90,steps:[d2(`Storage & Disks`,`Your Data Stream can now feed a Storage Pool, which builds disks. Tap Install 1 KB disk: the first one is free.`,`💾`),d2(`Move data sooner`,`Ping a pool to boost its transfers. Tap an empty disk to prioritize filling it with available data.`,`⚡`)]},{id:`poolSpeed`,introducedIn:`0.49.0`,updatedIn:`0.49.0`,page:`foundry`,manualSection:`storage section`,priority:65,trigger:{kind:`foundrySpeedUnlocked`,min:2},steps:[d2(`Pool speed`,`Open a pool to set its own speed or let it follow the Data Stream. Higher speeds fill the first part faster and the last part slower.`,`⚡`)]},{id:`factory`,milestone:`Byte Factory unlocked`,presentation:`full`,layout:`factoryChain`,introducedIn:`0.1.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overview section`,priority:100,trigger:{kind:`factoryUnlocked`},steps:[d2(`Foundry feeds the Factory`,`Your first disk brought the Factory back online. The Foundry supplies data; the Factory puts it to work.`,`🏭`)]},{id:`accelerate`,introducedIn:`0.6.0`,updatedIn:`0.57.0`,whatsNew:{"0.57.0":`Accelerate opens at 1,000 B. Its first level costs 1,000 B until Megahertz myth lowers the starting price to 10 B.`},page:`game`,manualSection:`accelerate section`,priority:85,trigger:{kind:`anyOf`,conditions:[{kind:`accelerateUnlocked`},u2]},steps:[d2(`Accelerate`,`Spend Bytes on Accelerate to make every Factory tier deliver more often.`,`⚡`)]},{id:`scaleUp`,introducedIn:`0.5.1`,updatedIn:`0.41.0`,page:`game`,manualSection:`scale up section`,priority:80,steps:[d2(`Scale Up`,`Complete the levels shown on the card to Scale Up. It restarts Factory production, multiplies it by 2, and opens the next tier when one remains.`,`📈`)]},{id:`overclock`,introducedIn:`0.10.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overclock section`,priority:75,steps:[d2(`Overclock`,`Complete levels of the final tier to Overclock. It restarts the Factory and strengthens future Accelerate purchases.`,`🌐`)]},{id:`power`,milestone:`Power unlocked`,presentation:`full`,introducedIn:`0.10.0`,updatedIn:`0.51.0`,whatsNew:{"0.51.0":`Reformat only resets Power tiers that have unlocked Auto-charge.`},page:`boosters`,manualSection:`power section`,priority:100,steps:[d2(`Power`,`The console shows a new reading. Storage wasn’t only keeping a record; it was charging the machine. Data Lakes turn stored data into Power units, starting with Cells. Spend them on Boosts or charge them into the next tier.`,`⚡`),d2(`Charge up`,`Charge ups use 8 units of the same tier. Build its Charger to unlock Auto-charge, then manage it in Firmware → Automation.`,`🔌`)]},{id:`boosts`,introducedIn:`0.11.0`,updatedIn:`0.70.0`,whatsNew:{"0.59.0":`Auto Boost now runs when you log in: with no Boost running, it starts a 10-hour Eco Boost from your highest automated Power tier.`,"0.70.0":`Sprint rewards store first. Set Default Boost once in Firmware for both overflow rewards and login Auto Boost.`},page:`boosters`,manualSection:`power section`,priority:80,trigger:{kind:`anyOf`,conditions:[{kind:`computeEntityBuilt`,fromIndex:0},{kind:`achievementEarned`,id:`powerUser`}]},steps:[d2(`Boosts`,`Choose Turbo for a short, strong Boost, Eco for a longer one, or Balanced in between. Higher Power tiers can boost more of the Factory and Foundry. For automatic spending, set Default Boost in Firmware → Automation. It starts on Eco.`,`🌟`)]},{id:`dataLakes`,introducedIn:`0.15.1`,updatedIn:`0.36.0`,page:`foundry`,manualSection:`storage section`,priority:70,trigger:{kind:`factoryUnlocked`},steps:[d2(`Data Lakes`,`After building the pool’s first disk, use the lake’s price button to turn stored data into Power units. Smaller lake disks consolidate into larger ones.`,`💧`)]},{id:`tapeDrives`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`foundry`,manualSection:`storage section`,priority:71,trigger:{kind:`tapeDrivesUnlocked`},steps:[d2(`Tape Drives`,`After your first Flush, the smaller disks share a 1,000-unit staging bar. A Booster can spend from that bar before it’s full; a cost of 345 leaves 5 if you have 350. Tape Drives consolidate automatically and spend whole. Larger sizes unlock after 10 and 100 Flushes of the same pool.`,`📼`)]},{id:`googol`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`milestones section`,priority:90,steps:[d2(`Go Googol`,`Reaching Googol opens the path to a Purge and permanent upgrades. Check Milestones for the next major goal.`,`🏁`)]},{id:`prestigeLadder`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`prestige ladder section`,priority:80,steps:[d2(`Prestige ladder`,`Scale Up, Overclock, and Purge restart different parts of a run. Each trades progress for a lasting boost or new unlock.`,`📈`)]},{id:`purge`,milestone:`Go Googol`,presentation:`full`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`game`,manualSection:`prestige section`,priority:95,steps:[d2(`Purge`,`The console offers to clear the production floor. It doesn’t offer to make the decision for you. A Purge restarts the Factory in exchange for Purge Points, which buy lasting upgrades in Firmware. The Foundry keeps producing. Reading this doesn’t start a Purge.`,`💿`)]},{id:`firmware`,introducedIn:`0.2.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`prestige section`,priority:100,trigger:u2,steps:[d2(`Firmware & Purge Points`,`Spend Purge Points on lasting upgrades in Firmware → Prestige. The Speed bonus costs 1 PP and grows with your Purge count.`,`🔧`)]},{id:`autobuyerJumpStart`,introducedIn:`0.68.0`,updatedIn:`0.68.0`,page:`perks`,manualSection:`prestige section`,priority:96,trigger:u2,eligible:e=>e.autobuyerJumpStartUnlocked===!0&&!e.challenges?.active&&!e.runLevers&&!e.runPeaks,steps:[d2(`Autobuyer Jump Start`,`An enabled autobuyer buys your first generator in an untouched tier as soon as you can afford it. The next buy waits the full interval. Production ticks stay the same.`,`⚡`)]},{id:`scaleUpHeadStart`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`perks`,manualSection:`prestige section`,priority:96,trigger:u2,eligible:e=>!e.challenges?.active&&((e.purge?.points??0)>=30||(e.scaleUpHeadStartLevel??0)>0),steps:[d2(`Scale Up Head Start`,`Start your next normal Factory run with Scale Ups already done and their production bonuses active. The first costs 30 PP; each further level costs ten times as much. Challenges and Sprints start as usual.`,`⏩`)]},{id:`purgeDividend`,introducedIn:`0.59.0`,updatedIn:`0.70.0`,whatsNew:{"0.61.2":`Your 16th Purge now unlocks level 1 for free. Level 2 costs 100 PP, and later levels cost 100 times more each.`,"0.70.0":`Each payout now rounds down to whole PP. A payout under 1 PP pays nothing.`},page:`perks`,manualSection:`prestige section`,priority:95,trigger:u2,eligible:fc,steps:[d2(`Purge Dividend`,`Your 16th Purge unlocks 10% of your best Purge PP per second for free. Upgrade it in Firmware → Prestige. It pays a portion every time your shortest Purge duration elapses. Payouts round down to whole PP; fractions are discarded.`,`✦`)]},{id:`tierAutobuyers`,introducedIn:`0.3.0`,updatedIn:`0.45.0`,page:`perks`,manualSection:`tier autobuyers section`,priority:85,steps:[d2(`Tier Autobuyers`,`Purge milestones unlock tier autobuyers. Pause or resume them in Firmware → Automation and clear Factory challenges to unlock speed upgrades.`,`🤖`)]},{id:`buyMax`,introducedIn:`0.25.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`overview section`,priority:80,trigger:{kind:`buyMaxUnlocked`},steps:[d2(`Buy max`,`Turn on Buy max in Firmware → Prestige → Purchasing to buy all affordable levels at once. In Bits mode, Buy still buys one unit.`,`🛒`)]},{id:`factoryChallenges`,introducedIn:`0.35.0`,updatedIn:`0.70.0`,whatsNew:{"0.70.0":`Your first F1 clear has optional contextual help. Open How challenges work for an overview.`,"0.62.0":`Factory Challenges now pause your current Purge. Exit or finish to pick up where you left off.`},page:`challenges`,manualSection:`factory challenges section`,priority:85,steps:[d2(`Factory challenges`,`Factory Challenges run under special rules while your current Purge waits. Beat the goal to unlock speed upgrades for that automation, or exit any time to resume your Purge.`,`🏁`)]},{id:`trials`,introducedIn:`0.35.0`,updatedIn:`0.50.0`,whatsNew:{"0.49.0":`Trial wins now pay rewards and build a streak that speeds up your Factory.`,"0.50.0":`Trials are now Sprints, in the new Arena. Auto-pause is now set per Sprint, in its details.`},page:`arena`,manualSection:`milestones section`,priority:90,trigger:{kind:`dailyChallengesUnlocked`},steps:[d2(`Sprints`,`The Daily, Weekly, and Monthly Sprints run alongside your main game. Win them for rewards, and keep a Daily streak for a speed bonus.`,`🏆`)]},{id:`compute`,introducedIn:`0.14.0`,updatedIn:`0.41.0`,page:`compute`,manualSection:`compute flops section`,priority:90,steps:[d2(`Compute (Flops)`,`Compute opens at 100 PP. Spend PP on Compute tiers to generate Flops and boost Factory production.`,`🖥️`)]},{id:`sleep`,introducedIn:`0.9.1`,updatedIn:`0.68.0`,page:`perks`,manualSection:`sleep mode section`,priority:65,trigger:u2,steps:[d2(`Sleep mode`,`While you’re away, the game catches up at ${ui*100}% speed for longer absences. Upgrade the cap in Firmware to catch up for longer. Sleep achievements count real time away, regardless of the cap.`,`💤`)]},{id:`achievements`,introducedIn:`0.36.0`,updatedIn:`0.59.0`,whatsNew:{"0.59.0":`Kilo-what? now raises every tier’s per-level multiplier from ×1 to ×1.1, and all ten Level power achievements take it to ×1.6.`,"0.49.0":`Each achievement shows ◎ what it takes until you earn it, then 🎁 what it gave. Tap ⓘ for the fine print in the Manual. Ping achievements now reward you: longer-lasting, stronger Pings. A few joke achievements moved to the secret Dark web.`},page:`achievements`,manualSection:`achievements section`,priority:90,availability:`achievements`,steps:[d2(`Achievements`,`Earn stars for reaching goals and pick up bonuses from some achievements. New groups appear as you progress.`,`⭐`)]},{id:`reboot`,milestone:`First Reboot`,milestoneTrigger:{kind:`eraCount`,min:1},presentation:`full`,introducedIn:`0.14.0`,updatedIn:`0.43.0`,page:`hyperscale`,manualSection:`reboot section`,priority:90,steps:[d2(`Reboot & Kernels`,`The machine is ready to start a new era. This time, it knows what to carry forward. A Reboot awards Kernels for upgrades that last across Reboots. You decide when to begin; the guide does not start a Reboot.`,`⏻`)]},{id:`rewardedAds`,introducedIn:`0.29.0`,updatedIn:`0.56.0`,whatsNew:{"0.56.0":`Ad-free players can claim full-speed Sleep mode with one tap and no video. If you don’t tap, you keep 50%.`},page:`settings`,manualSection:`sleep mode section`,priority:40,trigger:l2,legacyDeviceScoped:!0,availability:`rewardedAds`,steps:[d2(`Rewarded video`,`When offered on the Sleep mode notice, a video (or one tap, if you’re ad-free) raises that return’s offline progress to full speed. Leave it and you keep 50%.`,`▶`)]},{id:`store`,introducedIn:`0.29.0`,updatedIn:`0.46.0`,page:`settings`,manualSection:`overview section`,priority:45,trigger:c2,legacyDeviceScoped:!0,availability:`store`,steps:[d2(`Store`,`Find optional purchases where you use them, such as Sandbox, Sleep mode, and About. Use Restore purchases in Settings to recover supported purchases from your store account.`,`🛒`)]},{id:`cloudSave`,introducedIn:`0.29.0`,updatedIn:`0.29.0`,page:`settings`,manualSection:`overview section`,priority:50,trigger:c2,legacyDeviceScoped:!0,availability:`cloudSave`,steps:[d2(`Cloud backup`,`Sign in under Settings → Cloud backup to back up your progress. Sign in on another device to restore it.`,`☁`)]}].map(e=>({...e,trigger:e.trigger??o2[e.manualSection]??c2})),S2=Object.assign(Object.create(null),Object.fromEntries(x2.map(e=>[e.id,e]))),C2=()=>({seen:{},catalog:2}),w2=(e,t)=>{if(e===t)return 0;if(e===`next`)return 1;if(t===`next`)return-1;let n=String(e??``).split(`.`).map(e=>Number.parseInt(e,10)||0),r=String(t??``).split(`.`).map(e=>Number.parseInt(e,10)||0);for(let e=0;e<Math.max(n.length,r.length,3);e+=1){let t=(n[e]??0)-(r[e]??0);if(t!==0)return t<0?-1:1}return 0},T2=e=>{let t=JSON.stringify([e.steps,Object.values(e.whatsNew??{})]),n=0;for(let e=0;e<t.length;e+=1)n=Math.imul(n,31)+t.charCodeAt(e)|0;return`next:${n.toString(36)}`},E2=e=>e.updatedIn===`next`?T2(e):e.updatedIn,D2=e=>typeof e==`string`&&/^(?:\d+\.\d+\.\d+|next:-?[a-z0-9]+)$/.test(e),O2=(e,t)=>Object.hasOwn(S2,t)&&D2(e.guides?.seen?.[t]),k2=(e,t)=>e.availability===`achievements`?ir.enabled:!e.availability||!!t[e.availability],A2=(e,t={})=>x2.filter(n=>(!n.firstRunOnly||_2(e.guides?.openingScene,e.guides?.openingVersion)&&!e.intro?.byteCreated&&!e.intro?.mainGameUnlocked)&&k2(n,t)&&Jc(e,n.trigger)&&(!n.eligible||n.eligible(e))),j2=(e,{capabilities:t}={})=>A2(e,t).filter(t=>!t.previewOnly&&!O2(e,t.id)).sort((e,t)=>t.priority-e.priority),M2=e=>t=>{let n=S2[e];if(!n||O2(t,e))return t;let r={...t.guides??C2()};return e===`lastBit`&&(delete r.openingScene,delete r.openingVersion),{...t,guides:{...r,seen:{...r.seen,[e]:E2(n)}}}},N2=e=>{let t=Object.fromEntries(Object.entries(e?.done??{}).filter(([,e])=>e===!0)),n=typeof e?.active==`string`?e.active:void 0;return n||Object.keys(t).length?{...n?{active:n}:{},done:t}:void 0},P2=(e,t,n={})=>{let{seen:r,catalog:i}=t??{},a=Object.fromEntries(Object.entries(r??{}).filter(([e,t])=>Object.hasOwn(S2,e)&&D2(t)));if(!i)for(let t of A2(e))t.legacyDeviceScoped||a[t.id]||w2(t.introducedIn,s2)>0||(a[t.id]=s2);if(i!==2)for(let e of x2){let t=n[e.id];e.legacyDeviceScoped&&!a[e.id]&&D2(t)&&(a[e.id]=t)}let{openingScene:o,openingVersion:s}=t??{},c=_2(o,s)&&!a.lastBit?{openingScene:o,...s===p2?{openingVersion:s}:{}}:{},l=t?.scaleUpRevealed===!0?{scaleUpRevealed:!0}:{},u=N2(t?.missions),d=Object.fromEntries(Object.entries(t?.missionUses??{}).filter(([e,t])=>Ac(e)&&Number.isSafeInteger(t)&&t>0).map(([e,t])=>[e,Math.min(t,10)]));return Bs({...e,guides:{...C2(),seen:a,...c,...l,...t?.accelerateRevealed===!0?{accelerateRevealed:!0}:{},...u?{missions:u}:{},...Object.keys(d).length?{missionUses:d}:{}}})},F2=`modulepreload`,I2=function(e){return`/tens/`+e},L2={},R2={},z2=function(e){return e.pathname.endsWith(`.css`)},B2=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},V2=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=I2(t,n);let r=s(t),i=z2(r);return B2(L2,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?R2[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:F2,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete R2[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(R2[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},H2=()=>V2(()=>import(`./sentryAdapter-DAiWsqZM.js`),__vite__mapDeps([0,1])),U2={dark:{page:`#0c0d11`,surface:`#16181f`,surfaceRaised:`#1e212a`,surfaceSunken:`#262a34`,border:`#2a2e39`,borderStrong:`#3a3f4d`,text:`#eef1f7`,textMuted:`#98a1b2`,textFaint:`#6b7280`,accent:`#7c9bff`,good:`#57d98a`,warn:`#f0c260`,info:`#56b6f0`,violet:`#b39bff`,danger:`#f87171`,disabled:`#7d8595`},light:{page:`#e8ecf2`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dfe4ec`,border:`#d4dae4`,borderStrong:`#bec7d4`,text:`#171a21`,textMuted:`#5c6675`,textFaint:`#808a99`,accent:`#3b5bdb`,good:`#0a6b30`,warn:`#875600`,info:`#1f7ac0`,violet:`#7048c4`,danger:`#d64545`,disabled:`#9aa0ab`}},W2={dark:{sm:`0 1px 2px rgba(0, 0, 0, 0.45)`,md:`0 6px 18px rgba(0, 0, 0, 0.55)`},light:{sm:`0 1px 3px rgba(20, 30, 60, 0.08)`,md:`0 8px 24px rgba(20, 30, 60, 0.12)`}},G2={dark:[`#60a5fa`,`#f472b6`,`#a78bfa`,`#fb923c`,`#22d3ee`,`#38bdf8`,`#f87171`,`#818cf8`],light:[`#2563eb`,`#db2777`,`#7c3aed`,`#ea580c`,`#0891b2`,`#0284c7`,`#dc2626`,`#4f46e5`]},K2={xs:`0.25rem`,sm:`0.4rem`,md:`0.6rem`,lg:`0.85rem`,xl:`1.25rem`,"2xl":`2rem`},q2={sm:`6px`,md:`10px`,lg:`12px`,pill:`999px`},J2={minHeight:500,medium:600,expanded:900,wide:1360},Y2={duration:{fast:`0.05s`,base:`0.15s`,slow:`0.4s`},easing:{standard:`ease`,out:`ease-out`,inOut:`ease-in-out`}},X2={display:`"Space Grotesk", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,body:`"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,mono:`ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`},Z2={scale:{xs:{size:`0.72rem`,lineHeight:`1rem`},sm:{size:`0.82rem`,lineHeight:`1.15rem`},md:{size:`0.95rem`,lineHeight:`1.35rem`},lg:{size:`1.1rem`,lineHeight:`1.5rem`},xl:{size:`1.75rem`,lineHeight:`2.1rem`},hero:{size:`2.4rem`,lineHeight:`2.7rem`}},numeric:`tabular-nums`},Q2={dark:{bevelHigh:`rgba(255, 255, 255, 0.09)`,bevelLow:`rgba(0, 0, 0, 0.45)`,depth:`rgba(0, 0, 0, 0.55)`},light:{bevelHigh:`rgba(255, 255, 255, 0.85)`,bevelLow:`rgba(20, 20, 50, 0.10)`,depth:`rgba(20, 20, 60, 0.22)`}},$2={tens:{label:`Tens`,description:`Game chrome in the original colours`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#1c2340`,`#0c0d11`]},light:{frame:`#7088e2`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e8ecf2`]}}},tenspop:{label:`Tens Pop`,description:`Tens colours with round, glossy candy panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#6f88ff`,glow:`#8fb0ff`,heading:`#ffffff`,backdrop:[`#25306a`,`#0c0d11`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#6f8bff`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e4eaff`],corner:`16px`,pattern:`dots`,gloss:!0}}},tensneon:{label:`Tens Neon`,description:`Tens colours with a neon edge and bright glow`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#7c9bff`,glow:`#a9bdff`,heading:`#ffffff`,backdrop:[`#1a2260`,`#05060a`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #2ee6ff, #7c9bff, #b39bff)`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e6eaff`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #1f7ac0, #3451c7, #7048c4)`}}},tensretro:{label:`Tens Retro`,description:`Tens colours on square, scanlined panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#141a33`,`#0c0d11`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#f4f6fb`,`#e8ecf2`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`}}},highcontrast:{label:`High Contrast`,description:`Black and white with bold outlines, for easy reading`,palette:{dark:{page:`#000000`,surface:`#000000`,surfaceRaised:`#0a0a0a`,surfaceSunken:`#121212`,border:`#ffffff`,borderStrong:`#ffffff`,text:`#ffffff`,textMuted:`#a6a6a6`,textFaint:`#8f8f8f`,accent:`#ffe14d`,good:`#4dff88`,warn:`#ffc233`,info:`#66ccff`,violet:`#d4b8ff`,danger:`#ff8080`,disabled:`#8c8c8c`},light:{page:`#ffffff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ececec`,border:`#000000`,borderStrong:`#000000`,text:`#000000`,textMuted:`#4a4a4a`,textFaint:`#5c5c5c`,accent:`#0033b3`,good:`#005a1f`,warn:`#6b3d00`,info:`#00467f`,violet:`#4b1fa6`,danger:`#990000`,disabled:`#6e6e6e`}},game:{dark:{frame:`#ffffff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#000000`,`#000000`],corner:`6px`,frameWidth:`2px`,pattern:`none`},light:{frame:`#000000`,glow:`#0033b3`,heading:`#000000`,backdrop:[`#ffffff`,`#ffffff`],corner:`6px`,frameWidth:`2px`,pattern:`none`}}},classic:{label:`Classic`,description:`The original clean look`,palette:{dark:{},light:{}},game:null},arcade:{label:`Arcade`,description:`Neon cabinet glow`,palette:{dark:{page:`#0a0820`,surface:`#141036`,surfaceRaised:`#1b1645`,surfaceSunken:`#241d55`,border:`#382d78`,borderStrong:`#5a4bb0`,accent:`#2ee6ff`,textMuted:`#a7a2cf`,textFaint:`#7d77a8`},light:{page:`#ebe8ff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6e2fb`,border:`#cfc7f5`,borderStrong:`#a99ce8`,accent:`#5124d6`,textMuted:`#57527a`}},game:{dark:{frame:`#7b5cff`,glow:`#2ee6ff`,heading:`#ffffff`,backdrop:[`#2a1a6b`,`#0a0820`]},light:{frame:`#8c72ff`,glow:`#5124d6`,heading:`#2c1580`,backdrop:[`#ffffff`,`#ebe8ff`]}}},forge:{label:`Forge`,description:`Brass, embers and iron`,palette:{dark:{page:`#130c07`,surface:`#1f150d`,surfaceRaised:`#291c11`,surfaceSunken:`#332315`,border:`#4d341f`,borderStrong:`#77532f`,accent:`#ff9b42`,textMuted:`#b3a08c`,textFaint:`#86735f`},light:{page:`#f1e6d6`,surface:`#fffaf2`,surfaceRaised:`#fffaf2`,surfaceSunken:`#f3e8d8`,border:`#dcc6a6`,borderStrong:`#c2a37c`,accent:`#a8470a`,textMuted:`#655645`}},game:{dark:{frame:`#c98d42`,glow:`#ffb35c`,heading:`#ffe2b8`,backdrop:[`#3a220f`,`#130c07`]},light:{frame:`#b8843a`,glow:`#a8470a`,heading:`#5b2c08`,backdrop:[`#fffaf2`,`#f1e6d6`]}}},circuit:{label:`Circuit`,description:`Phosphor-green terminal`,palette:{dark:{page:`#05110b`,surface:`#0c1d15`,surfaceRaised:`#11271c`,surfaceSunken:`#163024`,border:`#214b37`,borderStrong:`#2e6e50`,accent:`#45e6c8`,textMuted:`#95b3a5`,textFaint:`#6c8c7d`},light:{page:`#e2f0e7`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e1efe6`,border:`#bcdcc7`,borderStrong:`#8fc1a0`,accent:`#0a6e5a`,textMuted:`#4d6358`}},game:{dark:{frame:`#2fa36b`,glow:`#45e6c8`,heading:`#d8ffe9`,backdrop:[`#0f3322`,`#05110b`]},light:{frame:`#3a9a68`,glow:`#0a6e5a`,heading:`#0c3d2a`,backdrop:[`#ffffff`,`#e2f0e7`]}}},beige:{label:`Beige`,description:`A 90s desktop PC`,palette:{dark:{page:`#1d1b17`,surface:`#2a2722`,surfaceRaised:`#333029`,surfaceSunken:`#3b3730`,border:`#4f4a40`,borderStrong:`#6d6658`,accent:`#8fb0ff`,textMuted:`#bdb6a6`,textFaint:`#8f8877`},light:{page:`#d6d1c4`,surface:`#f0ece2`,surfaceRaised:`#f5f2ea`,surfaceSunken:`#e2ddd0`,border:`#b4ad9c`,borderStrong:`#8f8877`,accent:`#1f3a8a`,textMuted:`#4f4a40`,good:`#08632c`}},game:{dark:{frame:`#a39b88`,glow:`#5fc4bc`,heading:`#f1ead8`,backdrop:[`#1f4a47`,`#1d1b17`],corner:`3px`},light:{frame:`#8f8877`,glow:`#1f3a8a`,heading:`#1c2b5e`,backdrop:[`#7fb9b3`,`#d6d1c4`],corner:`3px`}}},bios:{label:`BIOS`,description:`A blue setup screen`,palette:{dark:{page:`#000a4f`,surface:`#00106b`,surfaceRaised:`#001478`,surfaceSunken:`#001a85`,border:`#2a3aa8`,borderStrong:`#5566cc`,accent:`#ffe14d`,textMuted:`#b8c4ff`,textFaint:`#8090dd`},light:{page:`#d9def5`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e3e7f8`,border:`#aab3e0`,borderStrong:`#7d88c9`,accent:`#0018a8`,textMuted:`#3d4580`}},game:{dark:{frame:`#c0c8ff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#001a99`,`#000a4f`],corner:`0`,pattern:`none`},light:{frame:`#3344b8`,glow:`#0018a8`,heading:`#000f73`,backdrop:[`#ffffff`,`#d9def5`],corner:`0`,pattern:`none`}}},amber:{label:`Amber`,description:`A monochrome amber monitor`,palette:{dark:{page:`#0d0800`,surface:`#1a1100`,surfaceRaised:`#221700`,surfaceSunken:`#2a1c02`,border:`#4a3208`,borderStrong:`#6e4b0e`,accent:`#ffb000`,textMuted:`#d1a35a`,textFaint:`#9a7638`},light:{page:`#f5ead2`,surface:`#fffaf0`,surfaceRaised:`#fffaf0`,surfaceSunken:`#f2e6cc`,border:`#e0c896`,borderStrong:`#c9a560`,accent:`#8a5200`,textMuted:`#6b5330`}},game:{dark:{frame:`#b87a00`,glow:`#ffb000`,heading:`#ffcc66`,backdrop:[`#2e1d00`,`#0d0800`],pattern:`scanlines`},light:{frame:`#c18a2a`,glow:`#8a5200`,heading:`#5c3600`,backdrop:[`#fffaf0`,`#f5ead2`],pattern:`scanlines`}}},blueprint:{label:`Blueprint`,description:`A chip schematic`,palette:{dark:{page:`#0b2a4a`,surface:`#0d3057`,surfaceRaised:`#10365f`,surfaceSunken:`#133c68`,border:`#3d6a9a`,borderStrong:`#6d97c4`,accent:`#7cc2ff`,textMuted:`#b9d0e8`,textFaint:`#86a6c8`},light:{page:`#e4eef8`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dde9f5`,border:`#a9c4e0`,borderStrong:`#6f97c2`,accent:`#0b4f94`,textMuted:`#3b5675`}},game:{dark:{frame:`#d8ecff`,glow:`#9fd3ff`,heading:`#ffffff`,backdrop:[`#14457a`,`#0b2a4a`],corner:`4px`,pattern:`dots`},light:{frame:`#2f6db0`,glow:`#0b4f94`,heading:`#0b2a4a`,backdrop:[`#ffffff`,`#e4eef8`],corner:`4px`,pattern:`dots`}}},silicon:{label:`Silicon`,description:`A polished wafer`,palette:{dark:{page:`#101215`,surface:`#1a1d22`,surfaceRaised:`#22262c`,surfaceSunken:`#2a2f36`,border:`#3a4049`,borderStrong:`#59616d`,accent:`#9ad8ff`,textMuted:`#aab3c0`,textFaint:`#7a8391`},light:{page:`#e6e9ee`,surface:`#fbfcfd`,surfaceRaised:`#fbfcfd`,surfaceSunken:`#e2e6ec`,border:`#c4cad3`,borderStrong:`#9aa3b0`,accent:`#3a4fb8`,textMuted:`#4d5562`}},game:{dark:{frame:`#9aa4b2`,glow:`#d29bff`,heading:`#eef2f7`,backdrop:[`#2a2140`,`#101215`],edge:`linear-gradient(90deg, #ff7eb3, #ffd36e, #7dffb0, #6ec8ff, #c98bff)`},light:{frame:`#8d97a6`,glow:`#7a3fd6`,heading:`#262c36`,backdrop:[`#ffffff`,`#e6e9ee`],edge:`linear-gradient(90deg, #e0457f, #d99a00, #1fae63, #1f8fd6, #8a4fe0)`}}},rpg:{label:`RPG Menu`,description:`Classic adventure menu windows`,palette:{dark:{page:`#05082a`,surface:`#0e1a5c`,surfaceRaised:`#12206b`,surfaceSunken:`#16277a`,border:`#3a4fa8`,borderStrong:`#8091d6`,accent:`#f5d77a`,textMuted:`#c3ccf2`,textFaint:`#8f9ad0`},light:{page:`#dfe4fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6eafb`,border:`#a7b2e6`,borderStrong:`#6c7bcc`,accent:`#1a2a8c`,textMuted:`#3f4a85`}},game:{dark:{frame:`#f2f4ff`,glow:`#ffffff`,heading:`#ffffff`,backdrop:[`#1b2a8a`,`#05082a`],corner:`6px`,pattern:`none`,frameWidth:`2px`},light:{frame:`#2b3ba3`,glow:`#1a2a8c`,heading:`#0e1a5c`,backdrop:[`#ffffff`,`#dfe4fb`],corner:`6px`,pattern:`none`,frameWidth:`2px`}}},scifi:{label:`Sci-fi HUD`,description:`A starship cockpit display`,palette:{dark:{page:`#03090f`,surface:`#07141f`,surfaceRaised:`#0a1a28`,surfaceSunken:`#0d2131`,border:`#164a63`,borderStrong:`#2a7899`,accent:`#3ff0ff`,textMuted:`#8fb8c8`,textFaint:`#5f8a9a`},light:{page:`#e3f2f6`,surface:`#fafeff`,surfaceRaised:`#fafeff`,surfaceSunken:`#ddeef3`,border:`#a3d0dc`,borderStrong:`#5fa8bd`,accent:`#006b80`,textMuted:`#3c5a64`}},game:{dark:{frame:`#2bd4e6`,glow:`#3ff0ff`,heading:`#e6fdff`,backdrop:[`#06324a`,`#03090f`],corner:`2px`},light:{frame:`#1497ad`,glow:`#006b80`,heading:`#03323d`,backdrop:[`#ffffff`,`#e3f2f6`],corner:`2px`}}},fantasy:{label:`Fantasy`,description:`Parchment, wood and gold`,palette:{dark:{page:`#1a120a`,surface:`#2a1e12`,surfaceRaised:`#322416`,surfaceSunken:`#3a2a19`,border:`#5c4326`,borderStrong:`#8a6a3a`,accent:`#e8c36a`,textMuted:`#cbb796`,textFaint:`#957f5e`},light:{page:`#e9dcbc`,surface:`#f7eed6`,surfaceRaised:`#faf3e0`,surfaceSunken:`#efe2c2`,border:`#cdb486`,borderStrong:`#a88a55`,accent:`#7a4a10`,textMuted:`#5c4a2e`,good:`#08632c`}},game:{dark:{frame:`#c9a24a`,glow:`#f0cf73`,heading:`#f6e3b4`,backdrop:[`#3d2a14`,`#1a120a`],pattern:`none`,frameWidth:`2px`},light:{frame:`#9a7a3a`,glow:`#7a4a10`,heading:`#4a2c08`,backdrop:[`#fbf4e2`,`#e9dcbc`],pattern:`none`,frameWidth:`2px`}}},voxel:{label:`Voxel`,description:`Blocks of grass and dirt`,palette:{dark:{page:`#141a10`,surface:`#222b1a`,surfaceRaised:`#283320`,surfaceSunken:`#2f3b25`,border:`#4a5a38`,borderStrong:`#6f8552`,accent:`#8fdc5a`,textMuted:`#b5c2a2`,textFaint:`#7f8f6c`},light:{page:`#d9e4c8`,surface:`#f6f9ef`,surfaceRaised:`#f6f9ef`,surfaceSunken:`#e3ebd4`,border:`#b4c69a`,borderStrong:`#86a064`,accent:`#2f6b12`,textMuted:`#4a5a38`}},game:{dark:{frame:`#8a7450`,glow:`#8fdc5a`,heading:`#eef5e2`,backdrop:[`#2a3a1c`,`#141a10`],corner:`0`,frameWidth:`3px`},light:{frame:`#8a7048`,glow:`#2f6b12`,heading:`#24400c`,backdrop:[`#f6f9ef`,`#d9e4c8`],corner:`0`,frameWidth:`3px`}}},candy:{label:`Candy`,description:`Bright, glossy and sweet`,palette:{dark:{page:`#1d0f22`,surface:`#2b1533`,surfaceRaised:`#331a3d`,surfaceSunken:`#3b1f47`,border:`#5e3570`,borderStrong:`#8d55a6`,accent:`#ff8fd0`,textMuted:`#d6b5e0`,textFaint:`#a07cab`},light:{page:`#ffe6f3`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ffeaf5`,border:`#f5bcdc`,borderStrong:`#e88bc0`,accent:`#b0186e`,textMuted:`#6e3a5c`}},game:{dark:{frame:`#ff7ac4`,glow:`#ffb3e1`,heading:`#fff0fa`,backdrop:[`#4a1a52`,`#1d0f22`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f06aae`,glow:`#b0186e`,heading:`#7a0c4a`,backdrop:[`#ffffff`,`#ffe6f3`],corner:`16px`,pattern:`dots`,gloss:!0}}},sherbet:{label:`Sherbet`,description:`Peach, orange and raspberry stripes`,palette:{dark:{page:`#22120d`,surface:`#311a13`,surfaceRaised:`#3a2018`,surfaceSunken:`#43251c`,border:`#69402f`,borderStrong:`#9a6048`,accent:`#ff9cb5`,textMuted:`#e0bfae`,textFaint:`#a8836f`},light:{page:`#ffe9dc`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fff0e6`,border:`#f7c9ad`,borderStrong:`#eb9f78`,accent:`#b3264f`,textMuted:`#6e4232`}},game:{dark:{frame:`#ff9a6b`,glow:`#ffc09e`,heading:`#fff1e8`,backdrop:[`#5a2a1a`,`#22120d`],corner:`16px`,pattern:`stripes`,gloss:!0},light:{frame:`#f08a5d`,glow:`#b3264f`,heading:`#7a1834`,backdrop:[`#ffffff`,`#ffe9dc`],corner:`16px`,pattern:`stripes`,gloss:!0}}},mintchip:{label:`Mint Chip`,description:`Mint green, flecked with chips`,palette:{dark:{page:`#0f1a15`,surface:`#16261f`,surfaceRaised:`#1b2e25`,surfaceSunken:`#20362c`,border:`#2f5242`,borderStrong:`#4a7a63`,accent:`#5fc596`,textMuted:`#bcd6c8`,textFaint:`#86a597`},light:{page:`#e3f7ee`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#eafaf3`,border:`#b5e5d0`,borderStrong:`#7fc9aa`,accent:`#5a3418`,textMuted:`#4f4034`}},game:{dark:{frame:`#7fdcb2`,glow:`#a8f0cf`,heading:`#eafff5`,backdrop:[`#1d4a38`,`#0f1a15`],corner:`16px`,pattern:`chips`,gloss:!0},light:{frame:`#6cc79e`,glow:`#5a3418`,heading:`#3b200c`,backdrop:[`#ffffff`,`#e3f7ee`],corner:`16px`,pattern:`chips`,gloss:!0}}},jelly:{label:`Jelly`,description:`Shiny teal and lime gummies`,palette:{dark:{page:`#06191a`,surface:`#0c2426`,surfaceRaised:`#102c2e`,surfaceSunken:`#143437`,border:`#1f5458`,borderStrong:`#2f8a8a`,accent:`#94d140`,textMuted:`#a9d4cf`,textFaint:`#77a39e`},light:{page:`#e2faf6`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e8fbf7`,border:`#a9e8dc`,borderStrong:`#5fcdb9`,accent:`#00706a`,textMuted:`#2f5752`}},game:{dark:{frame:`#3fe0c8`,glow:`#c4ff6b`,heading:`#effff9`,backdrop:[`#0d4a46`,`#06191a`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0},light:{frame:`#2cc4ad`,glow:`#00706a`,heading:`#00403c`,backdrop:[`#ffffff`,`#e2faf6`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0}}},lagoon:{label:`Lagoon`,description:`Aqua and coral with bubbles`,palette:{dark:{page:`#071722`,surface:`#0d2230`,surfaceRaised:`#112a3a`,surfaceSunken:`#153244`,border:`#225066`,borderStrong:`#36809e`,accent:`#ff9a85`,textMuted:`#a9cfdd`,textFaint:`#76a0b0`},light:{page:`#e0f6fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e9f8fc`,border:`#a8dfec`,borderStrong:`#62bfd6`,accent:`#b33a26`,textMuted:`#2f5361`}},game:{dark:{frame:`#4fd2ee`,glow:`#ffb4a3`,heading:`#ecfbff`,backdrop:[`#0d4660`,`#071722`],corner:`16px`,pattern:`bubbles`,gloss:!0},light:{frame:`#35b9d8`,glow:`#b33a26`,heading:`#0b3f52`,backdrop:[`#ffffff`,`#e0f6fb`],corner:`16px`,pattern:`bubbles`,gloss:!0}}},lemonade:{label:`Lemonade`,description:`Lemon yellow and sky blue`,palette:{dark:{page:`#181606`,surface:`#24210c`,surfaceRaised:`#2b2810`,surfaceSunken:`#332f13`,border:`#58501f`,borderStrong:`#8a7d30`,accent:`#8fd0ff`,textMuted:`#ddd3a6`,textFaint:`#a69d70`},light:{page:`#fff8cf`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fffbe3`,border:`#f2e08a`,borderStrong:`#e0c547`,accent:`#1d5fa8`,textMuted:`#5a5130`}},game:{dark:{frame:`#ffe04d`,glow:`#9fd8ff`,heading:`#fffbe6`,backdrop:[`#4a4210`,`#181606`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f5c900`,glow:`#1d5fa8`,heading:`#0f3d73`,backdrop:[`#ffffff`,`#fff8cf`],corner:`16px`,pattern:`dots`,gloss:!0}}}},e4=Object.keys($2),t4=[{id:`tens`,label:`Tens`,styles:[`tens`,`classic`,`highcontrast`,`tenspop`,`tensneon`,`tensretro`]},{id:`computers`,label:`Computers`,styles:[`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`]},{id:`worlds`,label:`Game worlds`,styles:[`arcade`,`forge`,`rpg`,`scifi`,`fantasy`,`voxel`]},{id:`playful`,label:`Bright & playful`,styles:[`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`]}],n4=`tens`,r4={dark:{danger:`#ff8f8f`},light:{danger:`#b42323`,info:`#165f99`}},i4=[`dark`,`light`],a4=`dark`,o4=(e,t=n4)=>{let n=i4.includes(e)?e:a4,r=$2[t]?t:n4,i=$2[r],a=i.game?{...Q2[n],...i.game[n]}:null;return{mode:n,style:r,color:{...U2[n],...i.game?r4[n]:{},...i.palette[n]},shadow:W2[n],tierAccents:G2[n],game:a,space:K2,radius:q2,motion:Y2,breakpoints:J2,font:X2,type:Z2}},s4={dark:o4(`dark`),light:o4(`light`)},c4=Object.fromEntries(e4.flatMap(e=>i4.map(t=>[`${e}:${t}`,o4(t,e)]))),l4=Object.freeze({ios:`game-center`,android:`play-games`}),u4=null,d4=u4!==null,f4=Object.freeze([`tens`,`classic`,`highcontrast`]),p4=Object.freeze(e4.filter(e=>!f4.includes(e))),m4=e=>`theme:${e}`;({...Object.fromEntries(p4.map(e=>[m4(e),{id:`tens_theme_${e}`,type:`non_consumable`}]))});var h4=`https://tens.mohanpednekar.com/`,g4=`${h4}ios/`,_4=`${h4}android/`,v4=`${h4}privacy`,y4=`${h4}terms`,b4={hackathonWeek:{ios:void 0,android:void 0},hackathonLevel:{ios:void 0,android:void 0}},x4={duel:void 0,group:void 0},S4=!!(u4===`ios`&&x4.duel&&x4.group&&null),C4=Promise.resolve(),w4=({canonical:e=!1}={})=>{let t=!1,n=[];return{connect:async({kind:e,partyCode:t,onRoster:n,onPacket:r,onFailure:i})=>{throw await C4,Error(`Min It is unavailable`)},send:e=>void 0,seal:()=>void 0,leave:()=>{if(t)return C4;t=!0;let e=n.splice(0);return C4=C4.catch(()=>{}).then(async()=>{await Promise.allSettled(e.map(e=>e.remove())),await void 0})}}},T4=()=>{let e={localPlayerId:`bot-match-local`,localName:`You`,players:[],expectedPlayerCount:0};return{connect:async()=>e,seal:async()=>e,send:async()=>{},leave:async()=>{}}},E4=`0.72.0`,D4=`tens@${E4}`,O4=({native:e=!1,devBuild:t=!1,dev:n=!1}={})=>t?`dev-build`:n?`development`:e?`native`:`production`,k4=`tens_error_reporting_player_id`,A4=/^[0-9a-f]{32}$/,j4=e=>{let t=new Uint8Array(16);return e.getRandomValues(t),Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)},M4=()=>{try{return globalThis.localStorage}catch{return null}},N4=e=>{try{return e?.getItem(`tens_error_reporting_player_id`)??null}catch{return null}},P4=({storage:e=M4(),cryptoApi:t=globalThis.crypto}={})=>{let n=N4(e);if(typeof n==`string`&&A4.test(n))return n;let r;try{r=j4(t)}catch{return null}try{e?.setItem(k4,r)}catch{}return r},F4=10,I4=({load:e=H2,dsn:t=`https://b9b259a339c567daf3f47888934d5b6c@o4512532522336256.ingest.us.sentry.io/4512532900675584`,environment:n,getPlayerId:r=P4}={})=>{let i=typeof t==`string`?t.trim():``,a=!!(e&&i),o=null,s=[],c=new Map,l=(e,t,n)=>{if(a)try{o?o.captureReactError(e,t,{handled:n}):s&&s.length<F4&&s.push([e,t,n])}catch{}},u=()=>a?e().then(e=>{let t=null;try{t=r()}catch{}e.init({dsn:i,release:D4,environment:n??O4(),...t?{playerId:t}:{}}),o=e,c.forEach((e,t)=>o.setTag?.(t,e));let a=s;return s=null,a.forEach(([e,t,n])=>l(e,t,n)),!0}).catch(()=>(s=null,!1)):Promise.resolve(!1),d=e=>(t,n)=>{l(t,n,e),console.error(t)};return{enabled:a,init:u,rootOptions:a?{onUncaughtError:d(!1),onCaughtError:d(!0),onRecoverableError:d(!0)}:{},setTag:(e,t)=>{if(a){c.set(e,t);try{o?.setTag?.(e,t)}catch{}}}}},L4=null,R4=()=>L4??=I4(),z4=Object.freeze({removeAds:!1,sandbox:!1,fullStack:!1,adFree:!1,themeBundle:!1,themes:Object.freeze([])}),B4=()=>({adsAvailable:!1,iapAvailable:!1,removeAdsAvailable:!1,init:async()=>{},showRewarded:async()=>({shown:!1,rewarded:!1,reason:`ads_disabled`}),adPrivacyOptionsRequired:async()=>!1,adsBlockedByConsent:async()=>!1,showAdPrivacyOptions:async()=>({ok:!1,reason:`ads_disabled`}),purchase:async()=>({ok:!1,reason:`iap_disabled`}),restore:async()=>({ok:!1,reason:`iap_disabled`}),getSupportOffers:async()=>[],subscribeEntitlements:()=>()=>{},getRemoveAdsOffer:async()=>`unavailable`,getPrices:async()=>({}),getEntitlements:async()=>z4}),V4=[`supportTip`,`sponsorTip`],H4=({loadAds:e=null,loadIap:t=null,demoAds:n=!1,webMode:r=!1}={})=>{if(!e&&!t)return B4();let i=null,a=null,o=null,s=!1,c=z4,l=new Set,u=()=>i??=(async()=>{let[n,r]=await Promise.all([e?e().catch(()=>null):null,t?t().catch(()=>null):null]);if(r)try{await r.init(),o=r,d(await o.getEntitlements()),o.listen?.(d)}catch{o=null}if(n)try{await n.init(),a=n}catch{a=null}})(),d=e=>{c=e,l.forEach(e=>e(c))},f=e=>(e?.entitlements&&d(e.entitlements),e);return{adsAvailable:!!e,iapAvailable:!!t,removeAdsAvailable:!!e&&!n,init:u,showRewarded:e=>{let t=()=>c.adFree||c.removeAds?Promise.resolve({shown:!1,rewarded:!0,reason:`ad_free`}):a?a.showRewarded(e):Promise.resolve({shown:!1,rewarded:!1,reason:`ads_unavailable`});return r?a?t():Promise.resolve({shown:!1,rewarded:!1,reason:`load_failed`}):u().then(t)},adPrivacyOptionsRequired:async()=>(await u(),a?.privacyOptionsRequired?.()===!0),adsBlockedByConsent:async()=>(await u(),a?.consentBlocksAds?.()===!0),showAdPrivacyOptions:async()=>(await u(),a?.showPrivacyOptions?.()??{ok:!1,reason:`ads_unavailable`}),purchase:async t=>{if(t===`removeAds`&&(!e||n))return{ok:!1,reason:`ads_unavailable`};if(await u(),!o)return{ok:!1,reason:`iap_unavailable`};if(t===`removeAds`&&c.removeAds)return{ok:!0,entitlements:c};if(V4.includes(t)&&!c.fullStack)return{ok:!1,reason:`full_stack_required`};if(s)return{ok:!1,cancelled:!0,reason:`checkout_in_progress`};s=!0;try{return f(await o.purchase(t))}finally{s=!1}},restore:async()=>(await u(),o?f(await o.restore()):{ok:!1,reason:`iap_unavailable`}),subscribeEntitlements:e=>(l.add(e),()=>{l.delete(e)}),getSupportOffers:async()=>{if(await u(),!o||!c.fullStack)return[];let e=await Promise.all(V4.map(async e=>({key:e,price:await o.getProductPrice(e)})));return c.fullStack?e.filter(e=>e.price):[]},getRemoveAdsOffer:async()=>(await u(),c.removeAds||c.themeBundle||c.adFree?`owned`:!o||a?.isDemo!==!1?`unavailable`:await o.hasProduct(`removeAds`)?`available`:`unavailable`),getPrices:async e=>(await u(),o?.getPrices?o.getPrices(e):{}),getEntitlements:async()=>(await u(),c)}},U4=null,W4=()=>U4??=H4({demoAds:!1,webMode:!1,loadAds:null,loadIap:null}),G4=e=>`tens_icloud_sync_v1_${e}`,K4=e=>{try{let t=localStorage.getItem(G4(e));if(!t)return null;let n=JSON.parse(t);return typeof n?.accountToken!=`string`||!n.accountToken||typeof n?.version!=`string`||!n.version||!/^[0-9a-f]{64}$/.test(n?.localHash)?null:{raw:t,base:n}}catch{return null}},q4=e=>{try{let t=G4(e);return localStorage.getItem(t)===null||(localStorage.removeItem(t),localStorage.getItem(t)===null)}catch{return!1}},J4=e=>`tens_icloud_device_backup_v2_${e}`;function Y4(e){try{let t=localStorage.getItem(J4(e));if(t!==null){let e=JSON.parse(t);return typeof e?.accountToken==`string`&&e.accountToken&&typeof e.enabled==`boolean`&&(e.version===null||typeof e.version==`string`)?e:null}}catch{return null}let t=K4(e)?.base;return t&&!t.paused?{enabled:!0,accountToken:t.accountToken,version:null}:null}function X4(e,t){try{let n=JSON.stringify(t);return localStorage.setItem(J4(e),n),localStorage.getItem(J4(e))===n}catch{return!1}}function Z4(e){return q4(e)}var Q4=`tens_guides_device_seen`,$4=()=>{try{let e=JSON.parse(localStorage.getItem(Q4)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},e3=1e80,t3=30,n3=20,r3=2**53-1,i3=[{id:`10m`,cadence:`daily`,cadenceLabel:`Daily`,label:`10 minutes`,seconds:600,stepSeconds:1,botCeilingSeconds:540,style:`Hands-on: every second counts`,warmupSeconds:[14400,21600],startExponent:[3,9],modifierCount:[1,2],automations:`mix`,checkInSeconds:null},{id:`1h`,cadence:`weekly`,cadenceLabel:`Weekly`,label:`1 hour`,seconds:3600,stepSeconds:5,botCeilingSeconds:3e3,style:`Steady: check in now and then`,warmupSeconds:[7200,14400],startExponent:[3,9],modifierCount:[1,2],automations:`buying`,checkInSeconds:null},{id:`10h`,cadence:`monthly`,cadenceLabel:`Monthly`,label:`10 hours`,seconds:36e3,stepSeconds:120,botCeilingSeconds:28800,style:`Passive: a few well-timed decisions`,warmupSeconds:[0,3600],startExponent:[3,8],modifierCount:[1,2],automations:`all`,startPaused:[`scaleUp`,`restage`,`overclock`],checkInSeconds:12600}],a3=[1,2,5],o3=Object.fromEntries(i3.map(e=>[e.id,e])),s3=[{lever:`production`,values:[.25,.5,2,4],describe:e=>`Production ×${e}`},{lever:`clockSpeedPower`,values:[.5,.75,1.5,2],describe:e=>`Accelerate ^${e}`},{lever:`scaleUpPower`,values:[.5,.75,1.5,2],describe:e=>`Scale Up ^${e}`},{lever:`costMultiplier`,values:[.1,.5,5,25],describe:e=>`Costs ×${e}`}],c3=[...K.map(e=>({key:`buy:${e.id}`,group:`buy`,label:e.symbol,unlock:t=>({...t,autobuyers:{...t.autobuyers,[e.id]:1}}),set:t=>y_(e.id,t),isOn:t=>t.autobuyersEnabled?.[e.id]??!0})),...K.map(e=>({key:`tickspeed:${e.id}`,group:`tickspeed`,label:e.symbol,unlock:t=>({...t,tierTickspeedAutobuyer:{...t.tierTickspeedAutobuyer,[e.id]:!0}}),set:t=>X_(e.id,t),isOn:t=>t.tierTickspeedAutobuyerEnabled?.[e.id]??!0})),{key:`speedUp`,group:`global`,label:`Accelerate`,unlock:e=>({...e,autoGlobalTickspeed:!0}),set:L1,isOn:e=>e.autoGlobalTickspeedEnabled??!0},{key:`scaleUp`,group:`global`,label:`Scale Up`,unlock:e=>({...e,autoScaleUp:!0}),set:I1,isOn:e=>e.autoScaleUpEnabled??!0},{key:`restage`,group:`global`,label:`Restage`,unlock:e=>({...e,autoXpTickspeed:!0}),set:F1,isOn:e=>e.autoXpTickspeedEnabled??!0},{key:`overclock`,group:`global`,label:`Overclock`,unlock:e=>({...e,autoOverclock:!0}),set:Y_,isOn:e=>e.autoOverclockEnabled??!0}],l3=Object.fromEntries(c3.map(e=>[e.key,e])),u3=(e,t)=>!!l3[t]?.isOn(e),d3=e=>new Date(e).toISOString().slice(0,10),f3=(e,t)=>{let n=o3[e]?.cadence??`daily`;if(n===`monthly`)return new Date(t).toISOString().slice(0,7);if(n===`weekly`){let e=new Date(t),n=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()));n.setUTCDate(n.getUTCDate()+4-(n.getUTCDay()||7));let r=Math.ceil(((n-Date.UTC(n.getUTCFullYear(),0,1))/864e5+1)/7);return`${n.getUTCFullYear()}-W${String(r).padStart(2,`0`)}`}return d3(t)},p3=(e,t)=>{let n=o3[e]?.cadence??`daily`,r=new Date(t),i=r.getUTCFullYear(),a=r.getUTCMonth(),o=r.getUTCDate();return n===`monthly`?Date.UTC(i,a+1,1)-t:n===`weekly`?Date.UTC(i,a,o+(8-(r.getUTCDay()||7)))-t:Date.UTC(i,a,o+1)-t},m3=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},h3=e=>{let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},g3=(e,[t,n])=>t+Math.floor(e()*(n-t+1)),_3=(e,t)=>{let n=c3.map(e=>e.key);if(t===`all`)return n;if(t===`buying`)return n.filter(e=>e.startsWith(`buy:`)||e===`speedUp`);let r=e()<.5,i=n.filter(t=>t===`buy:${K[0].id}`?!0:t.startsWith(`buy:`)?e()<.65:t.startsWith(`tickspeed:`)?r:e()<.5);return i.length===n.length?i.filter(e=>e!==`scaleUp`):i},v3=(e,t)=>e.runLevers===t?e:{...e,runLevers:t},y3=e=>e.startBytes*8,b3=e=>`${e.scaleUpCount??0}|${e.overclockLastClaimCompletedLevels??``}|${e.lastTierXpConsumed??0}`,x3=(e,t,n)=>{let r=v3(t,n.levers);return b3(e)===b3(r)?r:{...r,resources:{...r.resources,[Vn]:y3(n)}}},S3={buyTier:{make:e=>Tu(e,r3)},tierTickspeed:{make:e=>w_(e)},clockSpeed:{make:()=>Q_},scaleUp:{make:()=>D1},overclock:{make:()=>A1},restage:{make:e=>z1(e)},automation:{make:e=>Object.hasOwn(l3,e?.key??``)?l3[e.key].set(!!e.enabled):e=>e}},C3=K[K.length-1],w3=Object.entries({balance:{weight:2,amount:!0,describe:e=>`Reach a balance of ${X(e)} B`},own:{weight:1,amount:!0,wholeUnits:!0,perTier:!0,describe:(e,t)=>`Own ${X(e)} ${t.name}`},levels:{weight:1,perTier:!0,describe:(e,t)=>`Complete ${e} level${e===1?``:`s`} of ${t.name}`},clock:{weight:2,describe:e=>`Reach Accelerate level ${e}`},overclock:{weight:3,describe:e=>`Overclock at ${e} ${C3.symbol} levels`}}).flatMap(([e,t])=>t.perTier?K.map(n=>({key:`${e}:${n.id}`,kind:e,tier:n,...t})):[{key:e,kind:e,...t}]),T3=Object.fromEntries(w3.map(e=>[e.key,e])),E3=Object.fromEntries(w3.map(e=>[e.key,0])),D3={balance:0,clock:0,owned:{},purchaseLevels:{}},O3=(e,t=e)=>({...e,runPeaks:To(e.runPeaks??D3,t)}),k3=(e,t,n)=>{let r=t.runPeaks,i={...n,balance:Math.max(n.balance,r.balance/8),clock:Math.max(n.clock,r.clock)};for(let e of K)i[`own:${e.id}`]=Math.max(n[`own:${e.id}`],r.owned[e.id]??0),i[`levels:${e.id}`]=Math.max(n[`levels:${e.id}`],(r.purchaseLevels[e.id]??1)-1);let a=Tl(t)??0;return a!==(Tl(e)??0)&&(i.overclock=Math.max(n.overclock,a)),i},A3=(e,t,n,r)=>{let i=e.game,a=x3(i,O3(mu(n,r3,{zeroOwnedAutobuyerPriority:!0})(i)),t);return r&&b3(i)!==b3(a)&&r(a),{game:a,metrics:k3(i,a,e.metrics)}},j3=(e,t,n,r,i)=>{let a=e.game,o=S3[n].make(r)(a);if(o===a)return e;let s=x3(a,O3({...o,runPeaks:a.runPeaks},o),t);return i&&b3(a)!==b3(s)&&i(s),{game:s,metrics:k3(a,s,e.metrics)}},M3=[[`clockSpeed`],...K.map(e=>e.id).reverse().map(e=>[`buyTier`,e]),[`scaleUp`],[`overclock`]],N3=(e,t,n)=>{let r=e;for(let e=0;e<n3;e++){let e=r;for(let[r,i]of M3)e=j3(e,t,r,i,n);if(e===r)break;r=e}return r},P3=e=>({...e,runPeaks:To(D3,e)}),F3=e=>({game:e,metrics:k3(e,e,E3)}),I3=(e,t,n,r,i)=>{let a=N3(F3(e),t,i),o=[a.metrics];for(let e=0;e<r;e++)a=N3(A3(a,t,n,i),t,i),o.push(a.metrics);return o},L3=(e,t=0)=>e.map(e=>[t,e,!0]),R3=[L3([`scaleUp`,`restage`,`overclock`]),L3([`scaleUp`,`restage`]),[...L3([`scaleUp`,`restage`]),...L3([`overclock`],1)],[...L3([`scaleUp`,`restage`]),...L3([`overclock`],2)],[...L3([`scaleUp`,`restage`,`overclock`]),[1,`overclock`,!1]],[...L3([`scaleUp`,`restage`,`overclock`]),[2,`scaleUp`,!1],[2,`overclock`,!1]],L3([`overclock`,`restage`])],z3=(e,t)=>{let n=new Map;for(let[r,i,a]of e){let e=r*t;n.set(e,[...n.get(e)??[],[`automation`,{key:i,enabled:a}]])}return[...n].map(([e,t])=>({step:e,actions:t})).sort((e,t)=>e.step-t.step)},B3=(e,t,n,r,i)=>{let a=F3(e),o=[];for(let e=0;e<=r;e++){e>0&&(a=A3(a,t,n));let r=i.find(t=>t.step===e);if(r)for(let[e,n]of r.actions)a=j3(a,t,e,n);o.push(a.metrics)}return o},V3=(e,t)=>{if(!(e>0))return 0;let n=10**(Math.floor(Math.log10(e))-t+1),r=Math.floor(e/n)*n;for(;r>e;)r-=n;return r},H3=e=>({scaleUps:Math.max(0,...Object.values(e.scaleUpTierCounts??{})),overclock:Tl(e)??0}),U3=(e,t,n,r)=>{let i=Math.max(t,r);if(!e.amount)return n>i?n:null;for(let e=1;e<=4;e++){let t=V3(n,e);if(t>i)return t}return null},W3=(e,t)=>{let n=[...t],r=[];for(;n.length>0;){let t=e()*n.reduce((e,t)=>e+t.weight,0),i=n.findIndex(e=>(t-=e.weight)<0);i<0&&(i=n.length-1),r.push(...n.splice(i,1))}return r},G3=(e,t,n,r=``)=>{let i=o3[t],a=n===`fallback`,o=m3(`${r?`${r}|`:``}${e}|${t}|v12|${n}`),s=h3(o),c=a?1e6:a3[Math.floor(s()*a3.length)]*10**g3(s,i.startExponent),l=[];if(!a){let e=[...s3],t=g3(s,i.modifierCount);for(let n=0;n<t;n++){let[t]=e.splice(Math.floor(s()*e.length),1);l.push({lever:t.lever,value:t.values[Math.floor(s()*t.values.length)]})}}let u=Object.fromEntries(l.map(e=>[e.lever,e.value])),d=a?[]:_3(s,i.automations),f=!!i.checkInSeconds&&!a,p=a?0:g3(s,i.warmupSeconds.map(e=>e/t3))*t3,m=i.seconds/i.stepSeconds,h=m/2,g=i.botCeilingSeconds/i.stepSeconds,_=a?g:h+1+Math.floor(s()*(g-h)),v={dateId:e,formatId:t,seed:o,generatorVersion:12,limitSeconds:i.seconds,stepSeconds:i.stepSeconds,startBytes:c,levers:u,conditions:l.map(e=>s3.find(t=>t.lever===e.lever).describe(e.value)),automations:d},y=ws();y.resources={...y.resources,[Vn]:y3(v)};for(let e of d)y=l3[e].unlock(y);y=P3(v3(y,u));let b=y;I3(y,v,t3,p/t3,e=>{b=e});for(let e of a?[]:i.startPaused??[])b=x3(b,l3[e].set(!1)(b),v);b=P3(b);let x=[F3(b).metrics];for(let e=F3(b),t=0;t<m;t++)e=A3(e,v,i.stepSeconds),x.push(e.metrics);if(x[m].balance>1e80)return null;let S=x[m],C=a?w3:W3(s,w3),w=(e,t)=>{let n=U3(e,t[h][e.key],t[_][e.key],S[e.key]);if(n===null)return null;let r=t.findIndex(t=>t[e.key]>=n)*i.stepSeconds;return r>=i.seconds/2&&r<=i.botCeilingSeconds?{objective:e,target:n,botSeconds:r}:null},T=null;if(f){let e=R3.map(e=>z3(e,i.checkInSeconds/i.stepSeconds)).map(e=>({plan:e,series:B3(b,v,i.stepSeconds,_,e)})).filter(e=>e.series[_].balance<=e3);for(let t of C){let n=e.reduce((e,n)=>!e||n.series[_][t.key]>e.series[_][t.key]?n:e,null),r=n&&w(t,n.series);if(r){T={...r,plan:n.plan};break}}}else{let e=I3(b,v,i.stepSeconds,_);if(e[_].balance>1e80)return null;for(let t of C)if(T=w(t,e)){T={...T,plan:null};break}}if(!T)return null;let{objective:E,target:D,botSeconds:O,plan:k}=T;return{def:{...v,objective:{key:E.key,kind:E.kind,target:D,label:E.describe(D,E.tier)},headStart:H3(b)},startGame:b,validation:{attempt:n,warmupSeconds:p,botSeconds:O,plan:k}}},K3=new Map,q3=(e,t,n=``)=>{let r=`${n}|${e}|${t}`,i=K3.get(r);if(!i){for(let r=0;r<8&&!i;r++)i=G3(e,t,r,n);i??=G3(e,t,`fallback`),K3.size>64&&K3.clear(),K3.set(r,i)}return i},J3=(e,t)=>q3(e,t).def,Y3=(e,t)=>{let{def:n,startGame:r}=q3(e,t);return Object.fromEntries(n.automations.map(e=>[e,u3(r,e)]))},X3={balance:[`Byte Me`,`An eye on the balance. A finger off the Buy button.`],own:[`Tier Pressure`,`One tier takes the spotlight. How many can you put to work?`],levels:[`Going Up`,`The units are only the beginning. Take one tier to the next level.`],clock:[`Local Motion`,`Make the clock work for you.`],overclock:[`Second Wind`,`Starting over is the plan. The trick is when.`]},Z3=e=>{let t=e?.objective?.kind,[n,r]=(e?.formatId===`1h`?{own:[`Unit Economics`,`The whole Factory can work toward one tier. Where will you invest?`]}:e?.formatId===`10h`?{own:[`Stock Option`,`Build up one tier without losing sight of the rest of the Factory.`],levels:[`Release Management`,`One tier has a long runway. How far can you level it up?`]}:{})[t]??X3[t]??[`Factory Sprint`,`See what this run has in store.`];return{title:n,hook:r}};typeof DedicatedWorkerGlobalScope<`u`&&globalThis instanceof DedicatedWorkerGlobalScope&&globalThis.addEventListener(`message`,({data:e})=>{for(let{period:t,id:n}of e)globalThis.postMessage([t,n,Z3(J3(t,n))])});var Q3=(e,t,n)=>q3(e,t,n),$3=e=>e.metrics?.[e.def.objective?.key]??0,e6=e=>$3(e)>=e.def.objective?.target,t6=(e,t=null)=>{let n=e.def.objective;if(!n)return 0;let r=$3(e);if(r>=n.target)return 1;let i=T3[n.key]?.amount?e=>Math.log10(Math.max(1,e)):e=>e,a=i(Number.isFinite(t)?t:0),o=i(n.target)-a;return o>0?Math.min(1,Math.max(0,(i(r)-a)/o)):0},n6=/^\d{4}-\d{2}-\d{2}$/,r6=(e,t,n)=>({...e,daily:{...e.daily,runs:{...e.daily.runs,[t]:n}}}),i6=(e,t,n)=>{let r=e.daily.runs[t];if(!r)return e;let i=e6(r),a=r.simSeconds>=r.def.limitSeconds;if(!i&&!a)return e;let o=n6.test(r.def.dateId)&&o3[t].cadence!==`daily`?f3(t,r.startedAt):r.def.dateId,s=e.daily.results[o]?.[t]??{won:!1,bestSeconds:null,attempts:0},c=i?s.bestSeconds===null?r.simSeconds:Math.min(s.bestSeconds,r.simSeconds):s.bestSeconds,l={won:s.won||i,bestSeconds:c,attempts:s.attempts+1,lastOutcome:i?`won`:`expired`,lastFinishedAt:n},u=r6(e,t,null);return{...u,daily:{...u.daily,results:{...u.daily.results,[o]:{...u.daily.results[o],[t]:l}}}}},a6=(e,t,n)=>({def:e,game:t,startedAt:n,lastTickAt:n,simSeconds:0,metrics:F3(t).metrics}),o6=(e,t)=>{let{stepSeconds:n,limitSeconds:r}=e.def,i=Math.max(0,Math.round((r-e.simSeconds)/n)),a=Math.min(i,Math.max(0,Math.floor((t-e.lastTickAt)/1e3/n))),o=t<e.lastTickAt?t:e.lastTickAt+a*n*1e3;if(a===0&&o===e.lastTickAt)return e;let s={game:e.game,metrics:e.metrics},c=0;for(;c<a&&(s=A3(s,e.def,n),c++,!(s.metrics[e.def.objective.key]>=e.def.objective.target)););return{...e,...s,lastTickAt:o,simSeconds:e.simSeconds+c*n}},s6=e=>e6(e)||e.simSeconds>=e.def.limitSeconds,c6=(e,t,n)=>{if(!Object.hasOwn(S3,t))return e;let r={game:e.game,metrics:e.metrics},i=j3(r,e.def,t,n);return i===r?e:{...e,...i}},l6=(e,t,n)=>r=>{if(!Gc(r)||!o3[e]||r.daily.runs[e])return r;let i=f3(e,t);if(n&&n.period!==i)return r;let{def:a,startGame:o}=q3(i,e),s=o;for(let e of a.automations??[]){let t=n?.automations?.[e];typeof t==`boolean`&&(s=l3[e].set(t)(s))}return r6(r,e,a6(a,s,t))},u6=e=>t=>t.daily.runs[e]?r6(t,e,null):t,d6=(e,t)=>Number.isFinite(e.startedAt)?e.startedAt+p3(t,e.startedAt):1/0,f6=(e,t)=>e.daily?.autoPause?.[t]===!0,p6=e=>i3.some(({id:t})=>f6(e,t)),m6=(e,t,n)=>!!e&&Number.isFinite(e.pausedAt)&&!e.pauseLocked&&n<d6(e,t),h6=(e,t)=>({...e,lastTickAt:e.lastTickAt+Math.max(0,t-e.pausedAt),pausedAt:null}),g6=(e,t,n)=>{let r=e.daily.runs[t];return!!r&&!r.pauseLocked&&r.def.dateId===f3(t,n)},_6=(e,t)=>n=>{if(!g6(n,e,t))return n;let r=f6(n,e)&&m6(n.daily.runs[e],e,t),i=l6(e,t)(u6(e)(n)),a=i.daily.runs[e];return r&&a?r6(i,e,{...a,pausedAt:t}):i},v6=e=>t=>N6(e)(y6(e)(t)),y6=e=>t=>{let n=t;for(let t of i3){let r=n.daily?.runs?.[t.id];if(!r)continue;let i=r;if(i.def.generatorVersion!==12){n=r6(n,t.id,null);continue}let a=d6(i,t.id);if(Number.isFinite(i.pausedAt)){if(f6(n,t.id)&&m6(i,t.id,e))continue;i=h6(i,Math.min(e,a))}e>=a&&!i.pauseLocked&&(i={...i,pauseLocked:!0});let o=o6(i,e);o===i&&i.simSeconds<i.def.limitSeconds?i!==r&&(n=r6(n,t.id,i)):n=i6(r6(n,t.id,o),t.id,e)}return n},b6=(e,t,{fromLastTick:n=!1}={})=>r=>{if(!p6(r))return v6(t)(r);let i=n?r:v6(t)(r);for(let{id:r}of i3){let a=i.daily.runs[r];if(!a)continue;let o=d6(a,r);if(r===e&&Number.isFinite(a.pausedAt))i=r6(i,r,h6(a,Math.min(t,o)));else if(r!==e&&f6(i,r)&&!a.pauseLocked&&!Number.isFinite(a.pausedAt)){let e=n?Math.min(a.lastTickAt,t):t;e<o&&(i=r6(i,r,{...a,pausedAt:e}))}}return v6(t)(i)},x6=(e,t,n,r)=>i=>{if(!i3.some(({id:t})=>t===e)||f6(i,e)===t)return i;let a=v6(r)(i),o={...a.daily.autoPause??{}};return t?o[e]=!0:delete o[e],b6(n,r)({...a,daily:{...a.daily,autoPause:o}})},S6=(e,t,n,r)=>i=>{if(!Object.hasOwn(S3,t))return i;let a=v6(r)(i),o=a.daily.runs[e];if(!o)return a;if(m6(o,e,r)){let r=n?.key;if(t!==`automation`||!Object.hasOwn(l3,r)||!o.def.automations?.includes(r)||typeof n.enabled!=`boolean`)return a;let i=l3[r].set(n.enabled)(o.game);return i===o.game?a:r6(a,e,{...o,game:i})}let s=c6(o,t,n);return s===o?a:N6(r)(i6(r6(a,e,s),e,r))},C6={"10m":`booster`,"1h":`nextBooster`,"10h":`monthlySpeed`},w6=864e5,T6=e=>Date.parse(`${e}T00:00:00Z`),E6=e=>new Date(e).toISOString().slice(0,10),D6=(e,t)=>{let n=Math.max(1,dl(e));return t===`1h`?Math.min(ti.length,n+1):n},O6=(e,t)=>`${e}|${t}`,k6=(e,t)=>{let n=e.daily?.results??{},r=e.daily?.repairs??{},i=Object.keys(n).filter(e=>n6.test(e)&&n[e]?.[`10m`]?.won).sort();if(i.length===0)return{streak:0,repair:null,forfeited:!1,run:0,milestones:0,milestoneDates:[]};let a=f3(`10m`,t),o=e.daily?.runs?.[`10m`]?.def?.dateId,s=T6(i[0]),c=T6(a),l=0,u=0,d=[],f=[],p=!1;for(let e=s;e<=c;e+=w6){let t=E6(e);if(n[t]?.[`10m`]?.won)l+=1,u+=1,f=[],p=!1,u>=10&&(d.push(t),u=0);else if(t===a||t===o){t!==a&&(u=0);continue}else{if(u=0,r[t]){f=[];continue}if(p)continue;f.push(t),l=Math.max(0,l-10),f.length>=10&&(p=!0,l=0,f=[])}}let m=E6(c-10*w6),h=f.filter(e=>e>=m),g=h.length>0?{dates:h,cost:h.length*(h.length+1)/2}:null;return{streak:l,repair:g,forfeited:p,run:u,milestones:d.length,milestoneDates:d}},A6=(e,t,n=k6(e,t))=>{let r=d3(t),i=T6(r),a=e.daily??{},o=a.results??{},s=a.runs?.[`10m`]?.def?.dateId,c=new Set(n.repair?.dates??[]),l=a.checkpointReceipts??{},u=o[r]?.[`10m`]?.won?i:i-w6,d=E6(u-9*w6),f=Object.keys(o).some(e=>n6.test(e)&&e<d&&o[e]?.[`10m`]?.won);return Array.from({length:10},(e,t)=>{let n=E6(u-(10-t-1)*w6),r;return o[n]?.[`10m`]?.won?(r=`won`,f=!0):r=a.repairs?.[n]?`repaired`:n===s?`pending`:c.has(n)?`repairable`:f?`missed`:`empty`,{date:n,status:r,checkpoints:l[n]??0}})},j6=e=>{let t=Object.entries(e.daily?.rewarded??{}).filter(([e,t])=>e.endsWith(`|10h`)&&t===!0).length,n=Object.values(e.daily?.repairs??{}).reduce((e,t)=>e+(Number.isFinite(t)?t:1),0);return Math.max(0,t+(e.daily?.streakPaid??0)-n)},M6=e=>{let t=[];for(let[n,r]of Object.entries(e.daily?.results??{}))for(let i of i3){let a=O6(n,i.id);if(C6[i.id]===`monthlySpeed`||!r?.[i.id]?.won||e.daily?.rewarded?.[a])continue;let o=e.daily?.rewardTiers?.[a]??D6(e,i.id);t.push({key:a,periodId:n,formatId:i.id,tier:o,full:ph(e,o)<1})}return t},N6=e=>t=>{if(!t.daily)return t;let n=t,r=t.daily.rewarded??{},i=t.daily.rewardTiers??{},a=i,o=0;for(let[e,i]of Object.entries(t.daily.results??{}))for(let t of i3){let s=O6(e,t.id);if(i?.[t.id]?.won&&!r[s]){if(C6[t.id]===`monthlySpeed`)o+=1,r={...r,[s]:`monthlySpeed`};else{{let e=a[s]??D6(n,t.id);a[s]===void 0&&(a={...a,[s]:e});let r=(ph(n,e)<1?pl(e):fl(e))(n);if(r===n)continue;n=r}r={...r,[s]:!0}}}}let s=r===t.daily.rewarded&&a===i?n:{...n,daily:{...n.daily,rewarded:r,rewardTiers:a}},{streak:c,milestones:l,milestoneDates:u}=k6(s,e),d=s.daily.streakPaid??0,f=Math.max(d,l),p=j6({daily:{...s.daily,streakPaid:f}}),m=(s.daily.monthlySpeedWins??0)+o;if(s===t&&c===t.daily.streak&&p===t.daily.checkpoints&&f===d)return t;let h=s.daily.checkpointReceipts??{};if(f>d){let t=E6(T6(d3(e))-10*w6);h=Object.fromEntries(Object.entries(h).filter(([e])=>e>=t));for(let e of u.slice(d))e>=t&&(h[e]=(h[e]??0)+1)}return{...s,daily:{...s.daily,streak:c,checkpoints:p,streakPaid:f,checkpointReceipts:h,monthlySpeedWins:m}}},P6=e=>t=>{let{repair:n}=k6(t,e);if(!n||j6(t)<n.cost)return t;let r={...t.daily.repairs??{}};return n.dates.forEach((e,t)=>{r[e]=t+1}),N6(e)({...t,daily:{...t.daily,repairs:r}})},F6=(e,t)=>Gc(e)?i3.filter(({id:n})=>!e.daily?.runs?.[n]&&!e.daily?.results?.[f3(n,t)]?.[n]).length:0,I6=6048e5,L6=Date.UTC(2020,0,1),R6=Date.UTC(2100,0,1),z6=20,B6=/^\d{4}-W\d{2}$/,V6=/^\d{4}-\d{2}-\d{2}$/,H6=e=>or.enabled&&Gc(e),U6=e=>Math.min(10,Math.max(0,Math.floor(Number.isFinite(e)?e:0))),W6=e=>Math.max(1,U6(e)),G6=e=>{let t=W6(e),n=t<10?(10-t)*10:0,r=(t-1)*10;return{up:n,stay:100-n-r,down:r}},K6=(e,t)=>{let n=W6(e),{up:r,stay:i}=G6(n);return t<=r?U6(n+1):t<=r+i?n:U6(n-1)},q6=(e,t)=>{let n=1;for(let r=1;r<=t;r++)n=n*(e-t+r)/r;return n},J6=e=>q6(9,W6(e)-1)/512,Y6=e=>{let t=W6(e),n=0;for(let e=1;e<t;e++)n+=J6(e);return[n,n+J6(t)]},X6=e=>10**(cr*(.5-e)),Z6=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},Q6=e=>{let t=e||1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},$6=e=>11-U6(e),eb=({won:e,seconds:t,limitSeconds:n,progress:r})=>e&&Number.isFinite(t)&&t>0?t:r>0&&Number.isFinite(n)&&n>0?n/Math.min(r,1):1/0,tb=(e,t)=>{if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>0))return 0;let n=100*t/e;return Number.isFinite(n)?n:0},nb=(e,t)=>{let n=W6(t),[r,i]=Y6(n),a=Q6(Z6(`hackathon|${e}|L${n}`)),o=[];for(let e=0;e<99;e++){let t=X6(r+(e+.5)/99*(i-r)),n=0;for(let e=0;e<7;e++)n+=100/(t*10**(lr*(2*a()-1)));o.push(n)}return o.sort((e,t)=>t-e)},rb=(e,t)=>1+t.filter(t=>t>e).length,ib=e=>{let t=new Date(e);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())-(t.getUTCDay()+6)%7*864e5},ab=e=>{let t=new Date(ib(e)),n=new Date(t.getTime()+2592e5),r=n.getUTCFullYear(),i=Math.ceil(((n-Date.UTC(r,0,1))/864e5+1)/7);return`${r}-W${String(i).padStart(2,`0`)}`},ob=()=>({level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}}),sb=e=>Number.isFinite(e)&&e>=L6&&e<R6?ib(e):null,cb=e=>typeof e==`object`&&!!e&&!Array.isArray(e),lb=e=>Number.isFinite(e)&&e>0?e:0,ub=e=>{let t=ob();if(!cb(e))return t;let n=(e,t,n)=>Object.fromEntries(Object.entries(cb(e)?e:{}).filter(([e,n])=>t.test(e)&&cb(n)).map(([e,t])=>[e,n(t)]));return{level:sb(e.joinedAt)===null?0:U6(e.level),joinedWeek:typeof e.joinedWeek==`string`&&B6.test(e.joinedWeek)?e.joinedWeek:null,joinedAt:sb(e.joinedAt),settledAt:sb(e.joinedAt)===null?null:sb(e.settledAt)??sb(e.joinedAt),problems:n(e.problems,V6,e=>({attempts:Math.min(11,Math.floor(lb(e.attempts))),bestPoints:lb(e.bestPoints)})),practice:cb(e.practice)&&typeof e.practice.weekId==`string`&&B6.test(e.practice.weekId)?{weekId:e.practice.weekId,used:Math.min(5,Math.floor(lb(e.practice.used)))}:t.practice,results:n(e.results,B6,e=>({level:U6(e.level),rank:e.rank===null?null:Math.min(100,Math.max(1,Math.floor(e.rank)||100)),outcome:[`up`,`stay`,`down`].includes(e.outcome)?e.outcome:`stay`,points:lb(e.points)})),run:fb(e.run),lastRun:pb(e.lastRun),clock:{offsetMs:db(e.clock?.offsetMs)&&Math.abs(e.clock.offsetMs)<316224e5?e.clock.offsetMs:0,syncedAt:null},seenDay:typeof e.seenDay==`string`&&V6.test(e.seenDay)&&sb(Date.parse(`${e.seenDay}T00:00:00Z`))!==null?e.seenDay:null}},db=e=>Number.isFinite(e),fb=e=>cb(e)&&typeof e.problemId==`string`&&V6.test(e.problemId)&&cb(e.def)&&cb(e.def.objective)&&cb(e.game)&&cb(e.metrics)&&[e.startedAt,e.lastTickAt,e.simSeconds,e.referenceSeconds,e.def.objective.target].every(db)&&e.def.stepSeconds>0&&e.def.limitSeconds>0?{...e,practice:e.practice===!0,startValue:lb(e.startValue)}:null,pb=e=>cb(e)&&typeof e.problemId==`string`&&V6.test(e.problemId)?{problemId:e.problemId,practice:e.practice===!0,won:e.won===!0,seconds:db(e.seconds)?e.seconds:null,points:lb(e.points)}:null,mb=e=>e.hackathon??ob(),hb=e=>new Date(e).toISOString().slice(0,10),gb=e=>ab(Date.parse(`${e}T00:00:00Z`)),_b=e=>t=>{let n=mb(t);if(!H6(t)||n.joinedAt!==null)return t;let r=ib(e);return{...t,hackathon:{...n,joinedWeek:ab(e),joinedAt:r,settledAt:r}}},vb=e=>hb(e),yb=(e,t)=>Math.max(0,$6(mb(e).level)-(mb(e).problems[t]?.attempts??0)),bb=(e,t)=>e.seenDay!==null&&e.seenDay!==void 0&&t<e.seenDay,xb=e=>t=>{let n=mb(t),r=vb(e);return n.joinedAt===null||n.seenDay&&n.seenDay>=r?t:{...t,hackathon:{...n,seenDay:r}}},Sb=(e,t)=>n=>{let r=mb(n);if(!H6(n)||r.joinedAt===null||r.settledAt!==ib(t)||e!==vb(t)||bb(r,e)||yb(n,e)<=0)return n;let i=r.problems[e]??{attempts:0,bestPoints:0};return{...n,hackathon:{...r,problems:{...r.problems,[e]:{...i,attempts:i.attempts+1}}}}},Cb=(e,t,n)=>r=>{let i=mb(r),a=i.problems[e];return!H6(r)||!a||a.attempts<=0||e!==vb(n)||!Number.isFinite(t)||!(t>a.bestPoints)?r:{...r,hackathon:{...i,problems:{...i.problems,[e]:{...a,bestPoints:t}}}}},wb=(e,t)=>{let n=mb(e);if(n.level<8)return 0;let r=n.practice?.weekId===ab(t)?n.practice.used:0;return Math.max(0,5-r)},Tb=e=>t=>{let n=mb(t);if(!H6(t)||n.joinedAt===null||n.settledAt!==ib(e)||wb(t,e)<=0||bb(n,vb(e)))return t;let r=ab(e),i=n.practice?.weekId===r?n.practice.used:0;return{...t,hackathon:{...n,practice:{weekId:r,used:i+1}}}},Eb=(e,t)=>Object.entries(mb(e).problems).filter(([e])=>gb(e)===t).reduce((e,[,t])=>e+t.bestPoints,0),Db=e=>Object.fromEntries(Object.entries(e).sort(([e],[t])=>e<t?1:-1).slice(0,10)),Ob=Array(99).fill(0),kb=(e,t,n)=>{let r=U6(e);if(!(t>0))return{rank:null,next:0};if(r===0)return{rank:null,next:1};let i=rb(t,sr.enabled?nb(n,r):Ob);return{rank:i,next:Math.max(1,K6(r,i))}},Ab=e=>t=>{let n=mb(t);if(n.joinedAt===null)return t;let r=ib(e),i=n.settledAt??n.joinedAt;if(i>=r)return t;let{level:a}=n;i<r-z6*I6&&(i=r-z6*I6,a=0);let o={...n.results};for(;i<r;i+=I6){let e=ab(i);if(o[e])continue;let n=Eb(t,e),{rank:r,next:s}=kb(a,n,e);o[e]={level:a,rank:r,outcome:s>a?`up`:s<a?`down`:`stay`,points:n},a=s}let s=Object.fromEntries(Object.entries(n.problems).filter(([e])=>Date.parse(`${e}T00:00:00Z`)>=r));return{...t,hackathon:{...n,level:a,settledAt:r,problems:s,results:Db(o)}}},jb=864e5,Mb=e=>Date.parse(`${e}T00:00:00Z`)+jb,Nb=e=>{let{def:t,startGame:n,validation:r}=Q3(e,`10m`,`hackathon`);return{def:t,startGame:n,referenceSeconds:r.botSeconds}},Pb=e=>t6(e,e.startValue),Fb=e=>tb(eb({won:e6(e),seconds:e.simSeconds,limitSeconds:e.def.limitSeconds,progress:Pb(e)}),e.referenceSeconds),Ib=(e,t)=>({...e,hackathon:{...mb(e),...t}}),Lb=(e,t)=>{let{run:n}=mb(e);if(!n)return e;let r=e6(n),i=Fb(n),a=Mb(n.problemId),o=Math.max(a-jb,Math.min(t,a-1));return Ib(n.practice?e:Cb(n.problemId,i,o)(e),{run:null,lastRun:{problemId:n.problemId,practice:n.practice,won:r,seconds:r?n.simSeconds:null,points:i}})},Rb=e=>t=>{let{run:n}=mb(t);if(!n)return t;if(n.def.generatorVersion!==12)return Ib(t,{run:null});let r=Mb(n.problemId),i=o6(n,Math.min(e,r)),a=i===n?t:Ib(t,{run:i});return s6(i)||e>=r?Lb(a,e):a},zb=e=>H6(e)||mb(e).joinedAt!==null,Bb=e=>t=>zb(t)?Ab(e)(Rb(e)(xb(e)(_b(e)(t)))):t,Vb=(e,t)=>n=>!Number.isFinite(e)||!Number.isFinite(t)?n:Ib(n,{clock:{offsetMs:e,syncedAt:t}}),Hb=(e,t)=>{let n=mb(e).clock?.syncedAt;return Number.isFinite(n)&&t>=n&&t-n<=6e4},Ub=(e,{practice:t=!1}={})=>n=>{if(!Hb(n,e))return n;let r=Bb(e)(n),i=e=>Ib(e,{clock:{...mb(e).clock,syncedAt:null}});if(mb(r).run)return i(r);let a=vb(e),o=t?Tb(e)(r):Sb(a,e)(r);if(o===r)return i(r);let{def:s,startGame:c,referenceSeconds:l}=Nb(a),u=a6(s,c,e),{clock:d}=mb(o);return Ib(o,{run:{...u,problemId:a,practice:t,startValue:$3(u),referenceSeconds:l},clock:{...d,syncedAt:null}})},Wb=(e,t,n)=>r=>{let i=Bb(n)(r),{run:a}=mb(i);if(!a)return i;let o=c6(a,e,t);if(o===a)return i;let s=Ib(i,{run:o});return s6(o)?Lb(s,n):s},Gb=e=>t=>Lb(Bb(e)(t),e),Kb=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),qb=new Set([`Tens`,`Thousands`,`Millions`,`Billions`,`Trillions`,`Quadrillions`,`Pentillions`,`Hexillions`,`Septillions`,`Octillions`,`Nonillions`,`Decillions`]),Jb=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`autobuyers`,`autobuyersEnabled`,`tickspeedLevels`,`autobuyerAttemptBudgets`,`tierProductionAccumulators`,`smartAutobuyer`,`tierTickspeedAutobuyer`,`tierTickspeedAutobuyerEnabled`,`everUnlockedTierIds`],Yb=e=>e&&Kb(e)&&Object.keys(e).some(e=>qb.has(e)),Xb=e=>{if(!e||!Kb(e)||e.saveSchemaVersion===3)return null;if(e.resources?.Ones!==void 0)return`legacy_money_id`;let t=e.intro;if(t===void 0){if(Jb.some(t=>{let n=e[t];return n&&Kb(n)&&Object.keys(n).length>0}))return`missing_intro`}else{if(t.completed!==void 0&&t.mainGameUnlocked===void 0)return`legacy_intro_gate`;if(t.storageBanks!==void 0||t.storageBanksBuiltTotal!==void 0||t.storageAutoRedeemedSizes!==void 0)return`legacy_storage_fields`}return e.prestige?.pp!==void 0&&e.prestige?.xp===void 0?`legacy_prestige_xp`:e.prestige?.level!==void 0&&e.prestige?.count===void 0?`legacy_prestige_count`:e.autobuyers&&Object.values(e.autobuyers).some(e=>e===!0||e===!1)?`legacy_boolean_autobuyers`:e.autoPrestige===!0||e.autoPrestige===!1?`legacy_boolean_auto_prestige`:Jb.some(t=>Yb(e[t]))?`legacy_tier_ids`:null},Zb=[[`reboot`,`purge`],[`prestige`,`purge`],[`autoReboot`,`autoPurge`],[`autoPrestige`,`autoPurge`],[`autoRebootEnabled`,`autoPurgeEnabled`],[`autoPrestigeEnabled`,`autoPurgeEnabled`],[`autoRebootAttemptBudget`,`autoPurgeAttemptBudget`],[`autoPrestigeAttemptBudget`,`autoPurgeAttemptBudget`]],Qb=[[`latency`,`speedUp`],[`reboot`,`purge`],[`prestige`,`purge`]],$b=[[`rebootNumber`,`purgeNumber`],[`prestigeNumber`,`purgeNumber`]],e8=(e,t)=>{if(!e||typeof e!=`object`)return e;let n={...e};for(let[e,r]of t)e in n&&(r in n||(n[r]=n[e]),delete n[e]);return n},t8=e=>{let t=e8(e,Zb);return t.automationIntervalLevels&&=e8(t.automationIntervalLevels,Qb),t.automationAttemptBudgets&&=e8(t.automationAttemptBudgets,Qb),Array.isArray(t.prestigeMuseum?.history)&&(t.prestigeMuseum={...t.prestigeMuseum,history:t.prestigeMuseum.history.map(e=>e8(e,$b))}),t},n8=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),r8=e=>{let{saveSchemaVersion:t,...n}=e;return n},i8=e=>{if(!n8(e))return{ok:!1,reason:`invalid_payload`};if(e.saveSchemaVersion===3)return{ok:!0,payload:r8(e)};if(e.saveSchemaVersion===1||e.saveSchemaVersion===2)return{ok:!0,payload:t8(r8(e))};let t=Xb(e);return t?{ok:!1,reason:t}:{ok:!0,payload:t8(e)}},a8=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),o8=e=>JSON.parse(e,(e,t)=>{if(e!==`__proto__`&&e!==`constructor`&&e!==`prototype`)return t}),s8=()=>D8(),c8=(e,t=s8())=>{if(!t)return i8(e);if(!e||typeof e!=`object`||Array.isArray(e))return{ok:!1,reason:`invalid_payload`};let{saveSchemaVersion:n,...r}=e;return{ok:!0,payload:t8(r)}},l8=`tens_game_state`,u8=`tens_last_save_timestamp`,d8=`tens_saves_meta`,f8=`dev`,p8=`tens_dev_state`,m8=`tens_dev_timestamp`,h8=`TENS-SUPPORT`,g8=e=>`tens_icloud_before_copy_${e}`,_8=e=>e===f8?p8:e===`0`?l8:`tens_slot_${e}_state`,v8=e=>e===f8?m8:e===`0`?u8:`tens_slot_${e}_timestamp`,y8=e=>`Game ${e+1}`,b8=()=>({activeSlotId:`0`,unlockedSlotCount:1,supporterUnlocked:!1,supporterSource:null,slots:[{id:`0`,name:y8(0)}]}),x8=e=>String(e??``).trim().toUpperCase().replace(/[\s_]+/g,`-`).replace(/-+/g,`-`),S8=()=>{try{let e=localStorage.getItem(d8);return e?o8(e):null}catch{return null}},C8=e=>{try{localStorage.setItem(d8,JSON.stringify(e))}catch{}},w8=e=>{let t=e.supporterUnlocked?3:1,n=[],r=new Map;if(e.slots)for(let t of e.slots)r.set(t.id,t);for(let e=0;e<t;e+=1){let t=String(e);n.push(r.get(t)??{id:t,name:y8(e)})}let i=n.some(t=>t.id===e.activeSlotId)?e.activeSlotId:`0`;return{...e,unlockedSlotCount:t,activeSlotId:i,slots:n,supporterUnlocked:!!e.supporterUnlocked,supporterSource:e.supporterSource??null}},T8=e=>{let t=b8();if(!a8(e))return t;let n=!!e.supporterUnlocked,r=new Map;if(Array.isArray(e.slots))for(let t of e.slots){if(!a8(t))continue;let e=String(t.id??``);if(!/^\d+$/.test(e))continue;let n=Number(e);n<0||n>=3||r.set(e,{id:e,name:typeof t.name==`string`&&t.name.trim()&&t.name.trim()!==`Save ${n+1}`?t.name.trim():y8(n)})}return w8({...t,supporterUnlocked:n,supporterSource:e.supporterSource===`code`||e.supporterSource===`dummy_purchase`?e.supporterSource:n?`code`:null,activeSlotId:String(e.activeSlotId??`0`),slots:Array.from(r.values())})},E8=()=>{let e=T8(S8());return C8(e),e},D8=()=>!1,O8=()=>D8()?f8:E8().activeSlotId,k8=()=>{let e=E8();if(e.supporterUnlocked)return{ok:!0,already:!0,meta:e};let t=w8({...e,supporterUnlocked:!0,supporterSource:`code`});return C8(t),{ok:!0,meta:t}},A8=e=>{try{return localStorage.getItem(_8(e))!=null}catch{return!1}},j8=()=>{let e=E8(),t=[],n=new Map;for(let t of e.slots)n.set(t.id,t);for(let r=0;r<3;r+=1){let i=String(r),a=r<e.unlockedSlotCount,o=n.get(i);t.push({id:i,name:o?.name??y8(r),unlocked:a,isActive:e.activeSlotId===i,isEmpty:!a||!A8(i)})}return t},M8=e=>{if(D8())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=E8(),r=Number(t);if(!Number.isInteger(r)||r<0||r>=n.unlockedSlotCount)return{ok:!1,reason:`locked`};if(n.activeSlotId===t)return{ok:!0,already:!0,meta:n};let i={...n,activeSlotId:t};return C8(i),{ok:!0,meta:i}},N8=(e,t)=>{let n=String(e),r=E8(),i=String(t??``).trim();if(!i)return{ok:!1,reason:`empty`};let a=r.slots.findIndex(e=>e.id===n);if(a<0)return{ok:!1,reason:`missing`};let o=r.slots.map((e,t)=>t===a?{...e,name:i.slice(0,40)}:e),s={...r,slots:o};return C8(s),{ok:!0,meta:s}},P8=e=>x8(e)===`TENS-SUPPORT`?k8():{ok:!1,reason:`invalid`},F8=()=>!1,I8=()=>({ok:!1,reason:`unavailable`}),L8=()=>{let e=E8();return e.slots.find(t=>t.id===e.activeSlotId)?.name??y8(0)},R8=(e=!1)=>{if(e)return`Reset Sandbox progress and start from the Byte Foundry? This cannot be undone.`;let t=E8(),n=L8(),r=[];return t.unlockedSlotCount>1&&r.push(`other game slots`),t.supporterUnlocked&&r.push(`your Supporter unlock`),`Erase "${n}" (current game) and start over from the Byte Foundry?${r.length?`\n\nKept: ${r.join(` and `)}.`:``}\n\nThis cannot be undone.`},z8=e=>`Clear "${e?.name??`this game`}"${e?.isActive?` (currently active — you will restart at the Byte Foundry)`:``}?\n\nOther slots and your Supporter unlock (if any) stay.\n\nThis cannot be undone.`,B8=()=>`Erase ALL game progress on this device?\n\n${E8().supporterUnlocked?`Your Supporter unlock and slot names stay.`:`Slot names stay.`}\n\nThis cannot be undone.`,V8=e=>{try{localStorage.removeItem(_8(e)),localStorage.removeItem(v8(e)),localStorage.removeItem(ax(e)),localStorage.removeItem(g8(e))}catch{}},H8=e=>{if(D8())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=E8(),r=Number(t);return!Number.isInteger(r)||r<0||r>=n.unlockedSlotCount?{ok:!1,reason:`locked`}:Z4(t)?(V8(t),{ok:!0,clearedActive:n.activeSlotId===t,meta:n}):{ok:!1,reason:`storage_error`}},U8=()=>{if(D8())return{ok:!1,reason:`dev_mode_active`};let e=Array.from({length:3},(e,t)=>String(t));for(let t of e)if(!Z4(t))return{ok:!1,reason:`storage_error`};for(let t of e)V8(t);return{ok:!0,meta:E8()}},W8=e=>{try{let t=O8(),n=(e??localStorage).getItem(_8(t));return n?o8(n):null}catch{return null}},G8=()=>{let e=O8(),t=W8();if(!t)return null;let n=c8(t);return n.ok?null:(Z4(e)&&V8(e),s8()?null:n.reason)},K8=(e,t)=>({...e,...t??{}}),q8=e=>a8(e)&&!(`depositedUnits`in e)&&(`deposits`in e||`transfers`in e),J8=e=>q8(e)&&Array.isArray(e.transfers)?e.transfers.length:0,Y8=e=>{let t=e.deposits??{},n=ni.reduce((e,n)=>e+(Number(t[n])||0)*n,0),r=Math.max(0,Number(e.purchased)||0)+J8(e);return{depositedUnits:n,fillBits:0,purchased:r,boostersUnlocked:n>0||r>0,autoConvertActive:!1,capacityLevel:Math.max(0,Number(e.capacityLevel)||0)}},X8=(e,t)=>{let n=Cs(),r={};for(let e of Object.keys(n)){let i=t?.[e];if(q8(i)){n[e]={...n[e],...Y8(i)};let t=J8(i);t>0&&(r[e]=t)}else n[e]={...n[e],...i??{}}}return{dataLakes:n,pendingComputeGrants:r}},Z8=(e,t)=>{let n=Object.keys(t);if(n.length===0)return e;let r={...e};for(let e of n){let n=Number(e),i=ti[n-1];if(!i)continue;let a=t[e];r[i]=(r[i]??0)+a,n===1&&(r.computeCoresEverEarned=(r.computeCoresEverEarned??0)+a,r.computeMergePageUnlocked=(r.computeMergePageUnlocked??!1)||r.computeCoresEverEarned>=8)}return r},Q8=(e,t)=>{let n={...e,...t??{}};return Hi.forEach(e=>{let t=Number(n[e.levelField]),r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;n[e.levelField]=e.maxLevel==null?r:Math.min(r,e.maxLevel)}),n},$8=e=>Object.fromEntries(i3.filter(({id:t})=>e===!0||e&&typeof e==`object`&&e[t]===!0).map(({id:e})=>[e,!0])),ex=e=>{let{capacity:t,foundryResetCaps:n}=e,r={};if(Number.isFinite(t)&&ad(t)!==t&&(r.capacity=ad(t),e.speedCapacity===void 0&&(r.speedCapacity=Gu(t))),Number.isFinite(e.speedCapacity)&&(r.speedCapacity=Gu(e.speedCapacity)),Number.isFinite(n?.capacity)){let e=ad(n.capacity);r.foundryResetCaps={...n,capacity:e};let t=n.speedCapacity??(e===n.capacity?void 0:n.capacity);Number.isFinite(t)&&(r.foundryResetCaps.speedCapacity=Math.min(Gu(t),Wu(e)))}return r},tx=e=>{let t=e,n=(e,t)=>Number.isFinite(e)&&e>=0&&e<t?e:0,r=ws(),{lastTierTickspeedXpUnlocked:i,lastTierLevelCreditAccumulator:a,autobuyerBulkLevels:o,autoPrestigeAutobuyer:s,autoPrestigeAutobuyerEnabled:c,speedUpCount:l,autoSpeedUp:u,autoSpeedUpEnabled:d,scaledAfterOverclockAvailable:f,...p}=t,{dataLakes:m,pendingComputeGrants:h}=X8(r.intro.dataLakes,t.intro?.dataLakes),{introPingRechargeRemaining:g,tickSpeedSeconds:_,productionMultiplier:v,productionAccumulator:y,productionMilestoneTier:b,productionMilestoneTierClaims:x,computeFundedBandwidthClaims:S,computeBandwidthSacrificeIndex:C,computeMergeDurationUpgrades:w,foundrySpeedTrial:T,foundrySpeedBenchmark:E,foundrySpeedFills:D,foundrySpeedFillTimes:O,computeAutoBoostType:k,...A}=t.intro??{},j={...t.achievements?.earned??{}},M=t.achievements?.counters?.longestSleepHours,N=j.hibernate===!0&&!(Number.isFinite(M)&&M>=24);return N&&(delete j.hibernate,j.nap=!0),P2(pc(Ll(Ms(cf(gs({...r,...p,accelerateBoughtThisCycle:typeof t.accelerateBoughtThisCycle==`boolean`?t.accelerateBoughtThisCycle:t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??0)>0,overclockFastCapExceeded:C1(t),manualPurchaseThisCycle:typeof t.manualPurchaseThisCycle==`boolean`?t.manualPurchaseThisCycle:Object.values(t.purchased??{}).some(e=>e>0)||t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??l??0)>0,scaleUpCount:t.scaleUpCount??l??r.scaleUpCount,scaleUpTierCounts:K8(r.scaleUpTierCounts,t.scaleUpTierCounts??Object.fromEntries(Object.keys(r.scaleUpTierCounts).map(e=>[e,t.scaleUpCount??l??0]))),prestigeSpeedBonusUnlocked:t.prestigeSpeedBonusUnlocked===!0,autobuyerJumpStartUnlocked:t.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:oc(t),factoryTuning:Da(t),buyMaxUnlocked:t.buyMaxUnlocked===!0,autoScaleUp:t.autoScaleUp??u??r.autoScaleUp,autoScaleUpEnabled:t.autoScaleUpEnabled??d??r.autoScaleUpEnabled,resources:K8(r.resources,(({bytes:e,...t})=>t)(t.resources??{})),owned:K8(r.owned,t.owned),purchased:K8(r.purchased,t.purchased),purchaseLevels:K8(r.purchaseLevels,t.purchaseLevels),purchaseLevelProgress:K8(r.purchaseLevelProgress,t.purchaseLevelProgress),autobuyers:K8(r.autobuyers,t.autobuyers),autobuyersEnabled:K8(r.autobuyersEnabled,t.autobuyersEnabled),tickspeedLevels:K8(r.tickspeedLevels,t.tickspeedLevels),autobuyerAttemptBudgets:K8(r.autobuyerAttemptBudgets,t.autobuyerAttemptBudgets),tierProductionAccumulators:K8(r.tierProductionAccumulators,t.tierProductionAccumulators),autobuyerIntervalLevels:K8(r.autobuyerIntervalLevels,t.autobuyerIntervalLevels),automationIntervalLevels:{...r.automationIntervalLevels,...t.automationIntervalLevels??{}},tierTickspeedIntervalLevels:K8(r.tierTickspeedIntervalLevels,t.tierTickspeedIntervalLevels),automationAttemptBudgets:{...r.automationAttemptBudgets,...t.automationAttemptBudgets??{}},tierTickspeedAttemptBudgets:K8(r.tierTickspeedAttemptBudgets,t.tierTickspeedAttemptBudgets),autoOverclock:t.autoOverclock??r.autoOverclock,autoOverclockEnabled:t.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:t.computeAutoChargeEnabled??r.computeAutoChargeEnabled,tierTickspeedAutobuyer:K8(r.tierTickspeedAutobuyer,t.tierTickspeedAutobuyer),tierTickspeedAutobuyerEnabled:K8(r.tierTickspeedAutobuyerEnabled,t.tierTickspeedAutobuyerEnabled),everUnlockedTierIds:K8(r.everUnlockedTierIds,t.everUnlockedTierIds),purge:{...r.purge,...t.purge??{},points:Number.isFinite(t.purge?.points)?Math.max(0,eo(t.purge.points)):r.purge.points,unboundedUnlocked:!!t.purge?.unboundedUnlocked,dividend:Za(t.purge?.dividend),remindMeLaterWait:null},challenges:{...r.challenges,...t.challenges??{},completed:{...t.challenges?.completed??{}},run:{...r.challenges.run,...t.challenges?.run??{}},bestSeconds:{...t.challenges?.bestSeconds??{}},pausedFactory:d1(t.challenges?.pausedFactory,t.challenges?.active)},achievements:{earned:j,counters:{...r.achievements.counters,...t.achievements?.counters??{},...N?{longestSleepHours:Math.max(4,Number.isFinite(M)?M:0)}:{},...t.eons?.balance>(t.achievements?.counters?.kernelsEarned??0)?{kernelsEarned:t.eons.balance}:{}}},daily:{runs:{...t.daily?.runs??{}},results:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).map(([e,t])=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!t?.[`10h`])return[e,t];let{"10h":n,...r}=t;return[e,r]})):{...t.daily?.results??{}},rewarded:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).flatMap(([e,t])=>[`10m`,`1h`].filter(e=>t?.[e]?.won).map(t=>[`${e}|${t}`,!0]))):{...t.daily?.rewarded??{}},rewardTiers:{...t.daily?.rewardTiers??{}},repairs:{...t.daily?.repairs??{}},checkpointReceipts:{...t.daily?.checkpointReceipts??{}},streak:t.daily?.streak??0,checkpoints:t.daily?.checkpoints??0,streakPaid:t.daily?.streakPaid??0,monthlySpeedWins:t.daily?.monthlySpeedWins??0,autoPause:$8(t.daily?.autoPause)},hackathon:ub(t.hackathon),era:{...r.era,...t.era??{},...t.era?.resetTrends===void 0?{}:{resetTrends:Ra(t.era.resetTrends)}},eons:{...r.eons,...t.eons??{}},hyperscalerCount:t.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:Q8(r.eonsUpgrades,t.eonsUpgrades),autoPurgeSettings:{...r.autoPurgeSettings,...t.autoPurgeSettings??{}},computeFlopsAutobuyers:K8(r.computeFlopsAutobuyers,t.computeFlopsAutobuyers),computeFlopsAutobuyersEnabled:K8(r.computeFlopsAutobuyersEnabled,t.computeFlopsAutobuyersEnabled),computeFlopsAutobuyerAttemptBudgets:K8(r.computeFlopsAutobuyerAttemptBudgets,t.computeFlopsAutobuyerAttemptBudgets),prestigeMuseum:{history:Array.isArray(t.prestigeMuseum?.history)?t.prestigeMuseum.history:r.prestigeMuseum.history,pinnedIds:Array.isArray(t.prestigeMuseum?.pinnedIds)?t.prestigeMuseum.pinnedIds:r.prestigeMuseum.pinnedIds},intro:Z8({...r.intro,...A,...ex(A),computeDefaultBoostType:Object.hasOwn(A,`computeDefaultBoostType`)?[`burst`,`standard`,`sustain`].includes(A.computeDefaultBoostType)?A.computeDefaultBoostType:null:[`burst`,`sustain`].includes(k)?k:null,bitsRemainder:ad(A.capacity??r.intro.capacity)<8e3?n(A.bitsRemainder,1):0,byteCreditRemainder:ad(A.capacity??r.intro.capacity)>=8e3?n(A.byteCreditRemainder,8):0,bitrateGainLevel:A.bitrateGainLevel??kr.length,foundrySpeedPracticeScope:Number.isInteger(A.foundrySpeedPracticeScope)&&A.foundrySpeedPracticeScope>=0&&A.foundrySpeedPracticeScope<=10?A.foundrySpeedPracticeScope:null,dataLakes:m},h),computeFlops:{pageUnlocked:!!t.computeFlops?.pageUnlocked||Math.max(0,Number(t.purge?.points)||0)>=100,owned:{...r.computeFlops.owned,...t.computeFlops?.owned??{}},cumulativeBoost:{...r.computeFlops.cumulativeBoost,...t.computeFlops?.cumulativeBoost??{}}}}))))),t.guides,t.guides?.catalog===2?void 0:$4())},nx=(e,t=O8())=>{try{localStorage.setItem(_8(t),JSON.stringify({saveSchemaVersion:3,...e})),localStorage.setItem(v8(t),String(Date.now()))}catch{}},rx=e=>{let{sandboxId:t,...n}=o8(e),r=c8(n);return r.ok?tx(r.payload):null},ix=e=>{try{let t=W8(e);if(!t)return null;let n=c8(t);return n.ok?tx(n.payload):null}catch{return null}},ax=e=>`${v8(e)}_sleep_began`,ox=(e,t=O8())=>{try{let n=ax(t),r=Number(localStorage.getItem(n));if(r>0&&r<=e)return;localStorage.setItem(n,String(e))}catch{}},sx=(e=O8())=>{try{let t=ax(e),n=Number(localStorage.getItem(t));return localStorage.removeItem(t),Number.isFinite(n)&&n>0?n:null}catch{return null}},cx=()=>{let e=O8();try{let t=localStorage.getItem(v8(e));if(!t)return null;let n=Number(t);return Number.isFinite(n)?n:null}catch{return null}},lx=()=>{if(D8())ux();else return H8(O8())},ux=()=>D8()?(V8(f8),{ok:!0}):{ok:!1,reason:`dev_mode_inactive`},dx=(e,t)=>Object.keys(t).reduce((n,r)=>{if(r===`__proto__`||r===`constructor`||r===`prototype`)return n;let i=t[r],a=e[r];return n[r]=a8(i)&&a8(a)?dx(a,i):i,n},{...e}),fx=(e,t)=>{let n;try{n=o8(e)}catch{return{ok:!1,reason:`invalid_json`}}return a8(n)?{ok:!0,state:{...a8(t)?dx(t,n):n,saveSchemaVersion:3}}:{ok:!1,reason:`invalid_json`}},px=(e,t)=>{if(!D8())return{ok:!1,reason:`dev_mode_inactive`};let n=fx(e,t);if(!n.ok)return n;try{localStorage.setItem(p8,JSON.stringify(n.state))}catch{return{ok:!1,reason:`storage_error`}}let r=ix();return r?{ok:!0,state:r}:{ok:!1,reason:`invalid_state`}},mx=e=>JSON.stringify({saveSchemaVersion:3,...e}),hx=e=>{if(!Object.keys(e).some(e=>Object.hasOwn(ws(),e))||e.resources!==void 0&&!a8(e.resources))return!1;let t=e.resources?.base;return t===void 0||Number.isFinite(t)},gx=(e,{devBuild:t=s8()}={})=>{let n;try{n=o8(e)}catch{return{ok:!1,reason:`invalid_json`}}if(!a8(n)||Object.hasOwn(n,`sandboxId`))return{ok:!1,reason:`invalid_json`};let r=c8(n,t);return r.ok?!t&&!hx(r.payload)?{ok:!1,reason:`invalid_state`}:{ok:!0,state:tx(r.payload)}:{ok:!1,reason:`incompatible_save`}},_x=e=>{let t=gx(e);if(t.ok){let e=O8();if(e!==f8&&!Z4(e))return{ok:!1,reason:`storage_error`};nx(t.state)}return t},vx=e=>{try{let t=JSON.parse(localStorage.getItem(g8(e)));return typeof t?.payload==`string`&&typeof t?.savedAt==`string`?t:null}catch{return null}},yx=(e,t,n=null,r=null)=>{if(t===f8||O8()!==t)return{ok:!1,reason:`save_changed`};let i=gx(e);if(!i.ok)return i;let a=[];try{let e=Date.now(),o=Number.isFinite(n)&&n>0?Math.min(n,e):e,s=[...r===null?[]:[[g8(t),JSON.stringify({payload:r,savedAt:new Date(e).toISOString()})]],[v8(t),String(o)],[_8(t),mx(i.state)]].map(([e,t])=>[e,t,localStorage.getItem(e)]);for(let[e,t,n]of s)if(localStorage.setItem(e,t),a.push([e,n]),localStorage.getItem(e)!==t)throw Error(`iCloud restore write did not persist`);return i}catch{for(let[e,t]of a.reverse())try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}return{ok:!1,reason:`storage_error`}}},bx=`tens_buy_max_mode`,xx=()=>{try{return localStorage.getItem(bx)===`true`}catch{return!1}},Sx=e=>{try{localStorage.setItem(bx,e?`true`:`false`)}catch{}},Cx=`tens_buy_unit_mode`,wx=()=>{try{return localStorage.getItem(Cx)===`true`}catch{return!1}},Tx=e=>{try{localStorage.setItem(Cx,e?`true`:`false`)}catch{}},Ex=`tens_theme_preference`,Dx=()=>{try{let e=localStorage.getItem(Ex);return e===`dark`||e===`light`||e===`system`?e:`system`}catch{return`system`}},Ox=`tens_theme_style`,kx=[`tens`,`tenspop`,`tensneon`,`tensretro`,`highcontrast`,`classic`,`arcade`,`forge`,`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`,`rpg`,`scifi`,`fantasy`,`voxel`,`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`],Ax=()=>{try{let e=localStorage.getItem(Ox);return kx.includes(e)?e:`tens`}catch{return`tens`}},jx=e=>{try{kx.includes(e)&&localStorage.setItem(Ox,e)}catch{}},Mx=e=>{try{(e===`dark`||e===`light`||e===`system`)&&localStorage.setItem(Ex,e)}catch{}},Nx,Px=({native:e=!1,platform:t=d0.getPlatform()}={})=>e&&t===`ios`,Fx=async()=>{if(!Px())return null;try{let e=Nx??=f0(`ICloudBackup`),t=await e.status();return t.configured?{...t.onlineSaves?{onlineRead:t=>e.onlineRead(t),onlineCommit:t=>e.onlineCommit(t)}:{},...t.onlineMigrationClaims?{claimOnlineMigration:t=>e.claimOnlineMigration(t)}:{},...t.deviceSaves?{deviceAccount:()=>e.deviceAccount(),deviceRename:t=>e.deviceRename(t),deviceList:t=>e.deviceList(t),deviceBackup:t=>e.deviceBackup(t),deviceHistory:t=>e.deviceHistory(t),deviceRead:t=>e.deviceRead(t)}:{},inspect:t=>e.inspect(t),backup:t=>e.backup(t),...t.forceReconciliation?{forceReconcile:t=>e.forceReconcile(t)}:{},restore:t=>e.restore(t),fingerprint:t=>e.fingerprint(t),recoveryList:t=>e.recoveryList(t),recoveryRead:t=>e.recoveryRead(t),protectConflict:t=>e.protectConflict(t),foreground:t=>e.foreground(t),acknowledgeSnapshot:t=>e.acknowledgeSnapshot(t)}:null}catch{return null}},Ix=e=>({not_configured:`iCloud backup is not configured in this build.`,no_account:`Sign in to iCloud in your device settings, then try again.`,account_changed:`The iCloud account changed. Refresh the backup and review it again.`,backup_changed:`The iCloud backup changed. Refresh and review the latest version before trying again.`,invalid_backup:`This iCloud backup could not be read.`,incompatible_backup:`This backup needs a newer version of TENS. Update the app before replacing or restoring it.`,reconciliation_pending:`The shared progress needs to be checked again. Reopen TENS before reviewing snapshots.`,reconciliation_applied:`iCloud was replaced, but this device could not finish switching. Reopen TENS to load the shared progress.`,another_device_active:`This save is being played on another device. Try again when it’s available.`,save_changed:`The active progress changed while you were reviewing this backup. Nothing was replaced.`,storage_error:`Could not save the backup on this device. Current progress was not switched. Check available storage and try again.`,too_large:`There isn’t enough iCloud space or this backup is too large. You can still use Back up progress.`})[e]??`Could not finish the iCloud request. Check your connection and try again.`,Lx=`tens_icloud_device_name`,Rx=()=>{try{let e=JSON.parse(localStorage.getItem(Lx));if(typeof e?.name==`string`&&Number.isSafeInteger(e.revision))return e}catch{}return{name:``,revision:0}},zx=12e4,Bx=e=>e.savesMeta?.activeSlotId??`0`,Vx=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Hx=[`backup_changed`,`incompatible_backup`],Ux=e=>({idle:`Backs up this device automatically. Other devices keep their own progress.`,uploaded:`This device is backed up. Other devices keep their own progress.`,offline:`You can keep playing offline. Backup will retry when connected.`,no_account:`Sign in to iCloud in your device settings to back up this device.`,backup_changed:`iCloud already has a different backup from this device. Review it under Snapshots, or back up this progress instead.`})[e]??Ix(e);function Wx(e){let[t,n]=(0,U.useState)(()=>Px()?void 0:null),[r,i]=(0,U.useState)(null),[a,o]=(0,U.useState)(()=>Rx().name),[s,c]=(0,U.useState)(!1),l=(0,U.useRef)(!1),u=(0,U.useRef)(!1),d=(0,U.useRef)(!1),f=(0,U.useRef)(new Map),p=(0,U.useRef)(null),m=(0,U.useRef)(new Map),h=Bx(e),g=!(!t||e.onlineAuthoritative||e.sandboxActive||e.devModeActive),_=(0,U.useRef)(null);_.current={game:e,eligible:g},(0,U.useEffect)(()=>(l.current=!0,e.onlineAuthoritative||Fx().then(e=>{l.current&&n(e?.deviceBackup?e:null)}),()=>{l.current=!1}),[]);let v=e=>l.current&&_.current.eligible&&Bx(_.current.game)===e&&O8()===e,y=(e,t,n)=>{v(e)&&i({id:e,status:t,savedAt:n})},b=async e=>{let n=Y4(e),{accountToken:r}=await t.deviceAccount()??{};if(!v(e)||!Vx(Y4(e),n))return null;if(typeof r!=`string`||!r)throw{code:`no_account`};let i=n?.accountToken===r;if(i&&n.enabled)return n;let a={enabled:!0,accountToken:r,version:i?n.version:null,savedAt:i?n.savedAt??null:null};if(!X4(e,a))throw{code:`storage_error`};return a},x=async e=>{if(!v(e)||_.current.game.incompatibleSaveReason)return;if(u.current){d.current=!0;return}if(navigator.onLine===!1){y(e,f.current.get(e)?.code??`offline`);return}u.current=!0;let n=Y4(e);try{let r=f.current.get(e);if(r){let{accountToken:i}=await t.deviceAccount()??{};if(!v(e))return;if(!i||i===r.account||!Vx(Y4(e),n)){y(e,r.code);return}if(f.current.delete(e),n=await b(e),!n)return}let i=m.current.get(e);if(i){if(!Vx(n,i.before))m.current.delete(e);else if(X4(e,i.after))m.current.delete(e),n=i.after;else throw{code:`storage_error`}}if(!n?.enabled&&(n=await b(e),!n))return;let a=_.current.game.prepareCloudUpload()?.();if(!a||!v(e)||p.current?.id===e&&p.current.account===n.accountToken&&p.current.version===n.version&&p.current.payload===a)return;let o=Rx(),s=await t.deviceBackup({slotId:e,accountToken:n.accountToken,schemaVersion:3,payload:a,deviceName:o.name,deviceNameRevision:o.revision,...n.version?{version:n.version}:{}});if(!s?.version)throw{code:`invalid_backup`};let c=Y4(e);if(Vx(c,n)){let t={...c,version:s.version,savedAt:s.savedAt};if(!X4(e,t)){m.current.set(e,{before:c,after:t}),y(e,`storage_error`);return}p.current={id:e,account:n.accountToken,version:s.version,payload:a},y(e,`uploaded`,s.savedAt)}}catch(t){if(!Vx(Y4(e),n))return;let r=t?.code??`server_error`;if(r===`account_changed`)try{let t=await b(e);if(t&&t.accountToken!==n?.accountToken){d.current=!0;return}}catch(t){y(e,t?.code??`server_error`);return}Hx.includes(r)&&f.current.set(e,{code:r,account:n?.accountToken}),y(e,r)}finally{u.current=!1,d.current&&(d.current=!1,x(Bx(_.current.game)))}};(0,U.useEffect)(()=>{if(!g)return;i(null);let e=()=>void x(h);e();let t=window.setInterval(()=>{document.visibilityState!==`hidden`&&e()},zx);return window.addEventListener(`online`,e),document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(t),window.removeEventListener(`online`,e),document.removeEventListener(`visibilitychange`,e)}},[h,g,t]);let S=async()=>{if(!v(h))return!1;c(!0);try{let e=await t.deviceList({slotId:h});if(!v(h))return!1;if(typeof e?.accountToken!=`string`||!e.accountToken||!Array.isArray(e.entries))throw{code:`invalid_backup`};let n=e.entries.find(t=>t?.id===e.localId&&typeof t.version==`string`);if(n&&n.schemaVersion>3)throw{code:`incompatible_backup`};if(!X4(h,{enabled:!0,accountToken:e.accountToken,version:n?.version??null,savedAt:n?.savedAt??null}))throw{code:`storage_error`};return f.current.delete(h),m.current.delete(h),p.current=null,y(h,`idle`),x(h),!0}catch(e){return y(h,e?.code??`server_error`),!1}finally{l.current&&c(!1)}},C=async e=>{if(!v(h))return!1;let n=typeof e==`string`?e.trim().slice(0,40):``,r=Math.max(Date.now(),Rx().revision+1);try{if(localStorage.setItem(Lx,JSON.stringify({name:n,revision:r})),Rx().revision!==r)return!1}catch{return!1}o(n);let i=Y4(h);if(i?.enabled&&t.deviceRename)try{await t.deviceRename({slotId:h,accountToken:i.accountToken,deviceName:n,deviceNameRevision:r})}catch(e){y(h,e?.code??`server_error`)}return!0},w=e=>{if(!v(h))return;let t=Y4(h);if(e&&t?.accountToken===e.accountToken){if(!X4(h,{...t,enabled:!0,version:e.version})){y(h,`storage_error`);return}f.current.delete(h),m.current.delete(h)}x(h)},T=g?Y4(h):null;return{backend:t,eligible:g,linked:!!T?.enabled,busy:s,backUpThisProgress:S,afterCopy:w,deviceName:a,renameDevice:C,status:r?.id===h?r.status:`idle`,savedAt:r?.id===h&&r.savedAt?r.savedAt:T?.savedAt}}var Gx=(e=W4())=>{let[t,n]=(0,U.useState)(null);return(0,U.useEffect)(()=>{let t=!0,r=e.subscribeEntitlements(e=>{t&&n(e)});return e.getEntitlements().then(e=>{t&&n(e)}).catch(()=>{}),()=>{t=!1,r()}},[e]),t},Kx=!1,qx=(e,t=!1)=>!t||f4.includes(e),Jx=(e,t,n=Kx)=>!n||f4.includes(e)||t===null||!!t?.themeBundle||!!t?.themes?.includes(e),Yx=({saved:e,preview:t=null,entitlements:n,forSale:r=Kx,hidePaid:i=!1})=>t&&qx(t,i)?t:qx(e,i)&&Jx(e,n,r)?e:n4,Xx=`tens_achievement_notification_seconds`,Zx=e=>Number.isInteger(e)&&e>=3&&e<=15,Qx=()=>{try{let e=Number(localStorage.getItem(Xx));if(Zx(e))return e}catch{}return 10},$x=e=>{if(!Zx(e))return!1;try{localStorage.setItem(Xx,String(e))}catch{}return!0},e5={swipeDismiss:`tens_achievement_swipe_dismiss`,tapExpand:`tens_achievement_tap_expand`},t5={swipeDismiss:!0,tapExpand:!0},n5=()=>{try{return Object.fromEntries(Object.entries(e5).map(([e,t])=>[e,localStorage.getItem(t)!==`off`]))}catch{return t5}},r5=(e,t)=>{try{localStorage.setItem(e5[e],t?`on`:`off`)}catch{}},i5=G.div`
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
`,a5=G.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.warn};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  max-width: 26rem;
  pointer-events: ${e=>e.$interactive?`auto`:`none`};
  position: relative;
  touch-action: ${e=>e.$swipe?`pan-y pinch-zoom`:`auto`};
  ${e=>e.$inverted&&W`transform: rotate(180deg);`}
  padding: ${e=>e.theme.space.sm} ${e=>e.theme.space.lg};
  text-align: center;
  width: 100%;
  ${e=>e.$secret&&c5}
`,o5={background:`linear-gradient(135deg, #120e1c 0%, #1e1631 100%)`,edge:`#b39bff`,text:`#ece8ff`,muted:`#a89fc4`},s5=Nn`
  from { filter: blur(6px); letter-spacing: 0.3em; opacity: 0.2; }
  to { filter: blur(0); letter-spacing: 0.02em; opacity: 1; }
`,c5=W`
  background: ${o5.background};
  border: 1px dashed ${o5.edge};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.18), 0 10px 28px rgba(0, 0, 0, 0.55);
  color: ${o5.text};
  font-family: ${e=>e.theme.font.mono};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
`,l5=G.div`
  animation: ${s5} 0.9s ease-out both;
  font-size: 1.05rem;
  font-weight: 600;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`,u5=G.div`
  color: ${e=>e.$secret?o5.edge:e.theme.color.warn};
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,d5=G.div`
  color: ${e=>e.$secret?o5.muted:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin-top: ${e=>e.theme.space.xs};
`,f5=G(d5)`
  border-top: 1px solid currentColor;
  color: ${e=>e.$secret?o5.edge:e.theme.color.good};
  font-weight: 600;
  margin-top: 0.35rem;
  padding-top: 0.3rem;
  text-align: center;
  overflow-wrap: anywhere;
`,p5=({children:e,...t})=>(0,q.jsxs)(f5,{role:`group`,"aria-label":`Reward`,...t,children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`🎁\xA0`}),(0,q.jsx)(`span`,{children:e})]}),m5=G.button`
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
`,h5=G.button`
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
`,g5=({def:e,gestures:t,expanded:n,toggleDetails:r,dismiss:i})=>{let a=(0,U.useId)(),o=(0,U.useRef)(null),s=(0,U.useRef)(!1),c=$c(e),l=t.tapExpand&&n;return(0,q.jsxs)(a5,{$secret:e.secret,$inverted:e.invertToast,$interactive:t.tapExpand||t.swipeDismiss,$swipe:t.swipeDismiss,"data-achievement-toast":!0,"data-secret":e.secret?`true`:void 0,onPointerDown:e=>{(t.swipeDismiss||t.tapExpand)&&e.isPrimary&&e.button===0&&(s.current=!1,o.current={id:e.pointerId,x:e.clientX,y:e.clientY})},onPointerUp:e=>{let n=o.current;if(!n||n.id!==e.pointerId)return;o.current=null;let r=Math.abs(e.clientX-n.x),a=Math.abs(e.clientY-n.y);s.current=Math.hypot(r,a)>12,t.swipeDismiss&&r>=50&&r>a*1.4&&(e.preventDefault(),i())},onPointerCancel:()=>{o.current=null},children:[(0,q.jsx)(u5,{$secret:e.secret,children:e.secret?`🕵️ Secret unlocked`:`Achievement unlocked`}),e.secret?(0,q.jsx)(l5,{children:e.name}):e.name,e.unlockFlavor&&(0,q.jsx)(d5,{$secret:e.secret,children:e.unlockFlavor}),c&&!e.toastRewardInDetails&&(0,q.jsx)(p5,{$secret:e.secret,children:c}),t.tapExpand&&(0,q.jsx)(m5,{type:`button`,"aria-label":`Details for ${e.name}`,"aria-expanded":l,"aria-controls":a,onClick:e=>{e.detail!==0&&s.current?e.preventDefault():r()}}),t.swipeDismiss&&(0,q.jsx)(h5,{type:`button`,"aria-label":`Dismiss ${e.name}`,onClick:i}),t.tapExpand&&(0,q.jsxs)(`div`,{id:a,hidden:!l,children:[l&&e.trigger&&(0,q.jsx)(d5,{$secret:e.secret,children:e.trigger}),l&&(e.toastRewardInDetails?e.bonus??c:e.bonus!==c&&e.bonus)&&(0,q.jsx)(p5,{$secret:e.secret,children:e.bonus??c})]})]})},_5=e=>Object.keys(e.achievements?.earned??{}).filter(t=>e.achievements.earned[t]),v5=()=>typeof document<`u`&&document.visibilityState===`hidden`,y5=e=>{let t=1e4,n=[],r=[],i=null,a=0,o=0,s=null,c=null,l=!1,u=new Map,d=()=>e(r.map(e=>({...e,expanded:e.key===i}))),f=e=>{let t=setTimeout(()=>h(e.key),Math.max(0,e.hideAt-Date.now()));u.set(e.key,t)},p=()=>{u.forEach(clearTimeout),u.clear()},m=e=>{if(!(e===i||e!==null&&!r.some(t=>t.key===e))){if(i=e,p(),e===null){let e=c??Date.now();r=r.map((n,r)=>({...n,hideAt:e+t+r*250})),r.length&&(a=e+(r.length-1)*250),l&&c===null&&r.forEach(f)}d(),g()}},h=e=>{r.some(t=>t.key===e)&&(clearTimeout(u.get(e)),u.delete(e),r=r.filter(t=>t.key!==e),e===i?m(null):(d(),g()))};function g(){if(!l||(clearTimeout(s),s=null,c!==null||i!==null||n.length===0||v5()||r.length>=5))return;let e=a+250-Date.now();if(e>0){s=setTimeout(g,e);return}let u=n.shift(),p=Date.now();o+=1;let m={key:`${u}-${o}`,id:u,hideAt:p+t};r=[...r,m],a=p,d(),f(m),g()}let _=()=>{v5()||g()};return{mount(){l=!0,i===null&&c===null&&r.forEach(f),document.addEventListener(`visibilitychange`,_),g()},unmount(){l=!1,p(),clearTimeout(s),s=null,document.removeEventListener(`visibilitychange`,_)},setDuration(e){t=e*1e3},pause(e,t){if(t&&(e||c!==null)&&(n=[],p(),r=[],i=null,a=0,d()),e===(c!==null))return;if(e){c=Date.now(),p(),g();return}let o=Math.max(0,Date.now()-c);c=null,r=r.map(e=>({...e,hideAt:e.hideAt+o})),l&&i===null&&r.forEach(f),d(),g()},enqueue(e){n.push(...e),g()},dismiss:h,setExpanded:m,clearQueue(){n=[],m(null)}}},b5=[`dialog[open]`,`[role="dialog"][aria-modal="true"]`,`[role="alertdialog"][aria-modal="true"]`].map(e=>`${e}:not([data-guide-sheet])`).join(`, `),x5=()=>{let[e,t]=(0,U.useState)(!1);return(0,U.useLayoutEffect)(()=>{let e=()=>t(Array.from(document.querySelectorAll(b5)).some(e=>!e.closest(`[hidden], [inert]`)&&getComputedStyle(e).display!==`none`&&getComputedStyle(e).visibility!==`hidden`));if(e(),typeof MutationObserver>`u`)return;let n=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(b5)||e.querySelector(b5))))&&e()});return n.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`,`role`,`aria-modal`,`hidden`,`inert`,`data-guide-sheet`]}),()=>n.disconnect()},[]),e};function S5({state:e,baseline:t,paused:n=!1,durationSeconds:r=10,gestures:i=t5}){let[a,o]=(0,U.useState)([]),s=x5(),c=n||s,l=(0,U.useRef)(null),u=(0,U.useRef)(null),d=(0,U.useRef)(null);d.current===null&&(d.current=y5(o)),(0,U.useLayoutEffect)(()=>{d.current.pause(c,u.current!==null&&u.current!==t.epoch)},[c,t.epoch]),(0,U.useEffect)(()=>{d.current.setDuration(r)},[r]),(0,U.useEffect)(()=>{i.tapExpand||d.current.setExpanded(null)},[i.tapExpand]),(0,U.useEffect)(()=>(d.current.mount(),()=>d.current.unmount()),[]);let f=ir.enabled?_5(e):[],p=f.join(`,`);return(0,U.useEffect)(()=>{let e=new Set(f);(l.current===null||u.current!==t.epoch)&&(l.current!==null&&d.current.clearQueue(),u.current=t.epoch,l.current=new Set(Object.keys(t.earned??{}).filter(e=>t.earned[e])));let n=f.filter(e=>!l.current.has(e)&&zr[e]);l.current=e,d.current.enqueue(n)},[p,t.epoch]),(0,q.jsx)(i5,{"data-toast-viewport":!0,"aria-atomic":`false`,"aria-label":`achievement notifications`,"aria-live":`polite`,"aria-relevant":`additions`,role:`status`,children:!c&&a.map(({key:e,id:t,expanded:n})=>(0,q.jsx)(g5,{def:zr[t],gestures:i,expanded:n,toggleDetails:()=>d.current.setExpanded(n?null:e),dismiss:()=>d.current.dismiss(e)},e))})}var C5=e=>e>=8e3?`1 KB`:`${X(e/8)} B`,w5=`game`,T5=`foundry`,E5=(e,t)=>Math.max(0,(e.purchaseLevels?.[t.id]??1)-1),D5=(e,t,n)=>({current:Math.min(e,t),target:t,unit:n}),O5=(e,t,n,r,i)=>({id:e,page:t,now:n,next:r,later:i}),k5=e=>{let t=0;for(let n=Math.max(e,8);n<qr;n=id(n))t+=1;return t},A5=k5(8),j5=e=>D5(A5-k5(e),A5,`steps to 1 KB`),M5=()=>O5(`openFactory`,w5,{title:`First disk ready`,action:`Open the Factory`}),N5=e=>{let{intro:t}=e,n=t.capacity;if(n>=8e3)return O5(`buildFirstDisk`,T5,{title:`Add your first disk`,hint:`Tap Install 1 KB disk. It’s free.`});let r=id(n),i=t.capacityUpgradeQueued?`Capacity upgrade running.`:t.speedUpgradeQueued?`Finish the Bitrate upgrade, then upgrade Capacity.`:bf(e)?`Tap Upgrade Bitrate first. Then Capacity fills much sooner.`:`Tap ${Vu(t)?`Upgrade`:`Upgrade Capacity`}. Saved bits go in at once.`;return O5(`growStream`,T5,{title:`Grow the Data Stream to ${C5(r)}`,hint:i,tip:yf(e)?`Upgrade Bitrate makes bits arrive faster.`:void 0,progress:j5(n)},r===8e3?{title:`Add your first disk`}:{title:`Reach 1 KB to unlock Storage Pools`,value:`${C5(n)} / 1 KB`})},P5=`reboot`,F5=`firstPurge`,I5=`purge`,L5=new Set([P5,F5,I5]),R5=95,z5=e=>`Unlock the ${e.symbol} tier`,B5=e=>{let t=e.intro;if(!t||Z(e))return null;if(!t.mainGameUnlocked){if(!t.byteCreated){if(!(t.bits>0||e.achievements?.counters?.pings>0))return null;let n=t.bits>=8;return O5(n?`compileByte`:`collectBits`,T5,{title:n?`Compile your first Byte`:`Collect 8 bits`,hint:n?`Compile turns them into a generator that makes bits for you.`:`Bits are your money. Each Ping adds 1.`,progress:D5(t.bits,8,`bits`)})}return N5(e)}if(ts(e)&&!H5(e,P5))return O5(P5,`hyperscale`,{title:(e.era?.count??0)>0?`Reboot again`:`Make your first Reboot`,hint:`Open Hyperscale to review what carries over before you Reboot.`,action:`Go to Hyperscale`});if(!Wl(e)&&!O2(e,`factory`)&&!Dc(e)&&!(e.era?.count>0))return M5();let n=Dc(e)>0||(e.era?.count??0)>0,r=Kl(e.resources?.base??0),i=n&&!Vo(e)&&(e.purge?.points??0)>=10?{title:`Unlock Compute`,value:`${X(e.purge?.points??0)} / 100 PP`}:void 0;if(Wl(e))return n?O5(I5,w5,{title:`Purge`,hint:`Use Purge to earn Purge Points and restart the Factory.`},void 0,i):O5(F5,w5,{title:`Make your first Purge`,hint:`Use Purge to restart Factory production and earn Purge Points.`},void 0,i);if(!Ml(e)&&r>=R5)return O5(n?I5:`googol`,w5,{title:n?`Reach a googol to Purge`:`Reach a googol`,hint:`Build more levels and upgrade Accelerate to push the balance higher.`,progress:D5(r,100,`powers of ten`)},n?{title:`Purge`}:void 0,i);let a=Gl(e),o=K.filter(a),s=K[0],c=xl(e),l=Sl(e),u=E5(e,c),d=Ao(e),f={...D5(o.length,K.indexOf(d)+1,`tiers open now`),label:`Factory tier roadmap`},p=a(d),m=c===d?void 0:K[K.indexOf(c)+1],h=m&&!a(m)?m:void 0,g=Tl(e),_=Cl(e),v=E5(e,d),y=!H5(e,`scaleUp`),b=!H5(e,`overclock`),x=y?{title:`Scale Up`}:void 0,S=b?{title:`Overclock`,value:`${X(Math.min(v,_))} / ${X(_)} ${d.symbol} levels`}:void 0,C=!n&&p&&g!==null&&r>=90?{title:`Reach a googol`,value:`10^${r} / 10^100 Bytes`}:void 0,w=!O2(e,`power`)&&!Jc(e,{kind:`powerPageUnlocked`})&&t.capacity>=Yr/10&&t.capacity<Yr,T=C??i??(w?{title:`Unlock Power with one more Capacity upgrade in Foundry`}:void 0);if(!Fc(e))return O5(`growFactory`,w5,{title:`Grow the Factory`,hint:E5(e,s)===0?`Each KB makes Bytes. Tap Buy on the KB row for more.`:`Buy more KB. Disks also complete levels for free.`,progress:f},{title:`Complete 2 KB levels`},T);if(b&&p&&v>=_)return O5(`overclock`,w5,{title:`Overclock`,hint:`Use Overclock to strengthen Accelerate for the next climb.`,progress:f},void 0,T);let E=h?`unlock:${h.id}`:`scaleUp`;if(a(c)&&u>=l&&!H5(e,E)){let e=h?`Scale Up restarts the Factory. Rebuild ${c.symbol} to open ${h.symbol}.`:`Use Scale Up to boost Factory production.`;return O5(E,w5,{title:h?z5(h):`Scale Up`,hint:e,progress:f},p?S:void 0,T)}if(!a(c)&&!(p&&g===null)){let t=o.at(-1),r=K[K.indexOf(t)+1]??c,i=`unlock:${r.id}`;if(!H5(e,i)){let a=!n&&g===null&&e.scaleUpCount===1&&t===s;return O5(i,w5,{title:z5(r),hint:a?`Rebuild 2 KB levels to open MB.`:`Rebuild ${t.symbol} to open ${r.symbol}.`,progress:f},void 0,T)}}return b&&p&&(g===null||!y)?O5(`prepareOverclock`,w5,{title:`Prepare for Overclock`,hint:`Build ${d.symbol} levels.`,progress:f},S,T):O5(h?`unlock:${h.id}`:`prepareScaleUp`,w5,{title:h?z5(h):`Grow the Factory`,hint:`Build ${c.symbol} levels.`,progress:f},x,T)},V5=e=>e===`prepareScaleUp`?`scaleUp`:e===`prepareOverclock`?`overclock`:e,H5=(e,t)=>{if(t===P5)return(e.era?.count??0)>=10;if(t===I5||t===F5||t===`googol`)return Dc(e)>=10;let n=V5(t);return Ac(n)?jc(e,n)>=10:e.guides?.missions?.done?.[t]===!0},U5=(e,t)=>{if(e===`game`)return W5;let n=t.intro;if(e===`foundry`&&n?.byteCreated)return[[`Bits`,`Your money. The Data Stream collects them on its own.`],[`Max`,`The most bits the stream can hold. Upgrade Capacity raises it.`],[`📶 Bitrate`,`How fast bits arrive. Upgrade Bitrate raises it.`],[`Upgrades`,nd(n)?`They take your stored bits at once, then new ones as they arrive.`:`They draw bits from the stream until their bar fills.`],...Ff(t)?[[`Storage Pool`,`Collects bits from the stream to build disks. Tap it to speed it up for a while.`],[`Disks`,n.mainGameUnlocked?`Built from pool data. Each fills itself, then completes a Factory level for free.`:`Built from pool data. Each fills itself.`]]:[],...n.mainGameUnlocked?[[`Factory`,`KB units make Bytes. Spend Bytes on more units.`]]:[]]},W5=[[`KB`,`A generator. Every KB you own makes Bytes on its own.`],[`Bytes`,`Your money, shown at the top. Spend it on more units.`],[`🛒 Buy`,`The number is levels completed. ⏳ is how long until you can afford more. The fill is progress to the next level.`],[`⚙ Speed up`,`Spends units of that tier to make it deliver more often.`],[`Disks`,`Disks built in the Foundry fill up and complete levels for you, free.`]],G5=e=>{let t=B5(e);return t&&!H5(e,t.id)?t:null},K5=e=>t=>{let n=t.guides??{},{active:r,done:i={}}=n.missions??{};if(!e||L5.has(e)||r===e||i[e]===!0)return t;let a=Ac(V5(e)),o=r&&!Ac(V5(r));return a&&!o?t:{...t,guides:{...n,missions:{...a?{}:{active:e},done:o?{...i,[r]:!0}:i}}}},q5=`high`,J5=`normal`,Y5=(e=[])=>({level:e.includes(`high`)?q5:e.length?J5:!1,weight:Math.min(4,e.length)}),X5=e=>Array(Math.min(e,4)).fill(J5),Z5=e=>e??!0,Q5={speedUp:[`autoGlobalTickspeed`,`autoGlobalTickspeedEnabled`],scaleUp:[`autoScaleUp`,`autoScaleUpEnabled`],overclock:[`autoOverclock`,`autoOverclockEnabled`],purge:[`autoPurge`,`autoPurgeEnabled`]},$5=(e,t)=>{let[n,r]=Q5[t];return Z5(e[r])&&(t===`purge`?e[n]!=null:!!e[n])},e7=(e,t,n)=>e?.[n]!=null&&Z5(t?.[n]),t7=e=>{if(Wl(e))return[];let t=Lo(e),n=Gl(e);return K.filter(r=>{let i=Oo(e,r.id)??r;if(!n(i)||e7(e.autobuyers,e.autobuyersEnabled,i.id))return!1;let a=e.purchaseLevelProgress?.[i.id]??0,o=Math.max(0,t-a);return o>0&&Es(i,e.purchaseLevels?.[i.id]??1,t,a,Su(e,i),o)>=o})},n7=e=>!Wl(e)&&!$5(e,`speedUp`)&&!Co(e,`clockSpeedDisabled`)&&zs(e)&&Ls(e),r7=e=>{if(Wl(e)||$5(e,`scaleUp`))return!1;let t=xl(e);return Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=Sl(e)},i7=e=>{if(Wl(e)||$5(e,`overclock`)||Co(e,`overclockDisabled`))return!1;let t=Ao(e);return Gl(e)(t)?Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=Cl(e):!1},a7=e=>!$5(e,`purge`)&&(e.resources?.base??0)>=No(e),o7=e=>[...X5(t7(e).length),a7(e)&&(Wl(e)?`high`:`normal`),n7(e)&&`normal`,r7(e)&&`normal`,i7(e)&&`normal`].filter(Boolean),s7=e=>{let t=e.intro??{},n=t.bits??0,r=n1(e);if(!t.byteCreated)return!r.compile&&n>=8?[q5]:[];let i=[],a=!r.capacity&&!bf(e)&&gf(e)&&n>=t.capacity,o=!r.bitrate&&yf(e)&&n>=_f(t),s=n>=t.capacity&&!Ap(e);return a&&i.push(s?q5:J5),o&&i.push(s&&!a?q5:J5),!r.provision&&!t.diskBuildQueued&&!hp(e)&&Ip(e)&&i.push(J5),gp(e)&&i.push(J5),i},c7=e=>{if(!Zh(e)||!e.intro?.computeMergePageUnlocked)return[];let t=e.intro??{},n=[];return Xr.forEach(({inputField:r,outputField:i,autoFlagField:a})=>{if(t[a])return;let o=t[r]??0,s=t[i]??0;o>=8&&(Qh(e,a)<10||s<fh(e,i))&&n.push(J5),s>=10&&n.push(J5)}),n},l7=e=>Vo(e)?Fi.filter(t=>!e7(e.computeFlopsAutobuyers,e.computeFlopsAutobuyersEnabled,t.id)&&Ko(e,t.id)):[],u7=[`speedUp`,`scaleUp`,`restage`,`overclock`,`purge`],d7=e=>{if((e.purge?.count??0)<1||Wl(e))return 0;let t=e.purge?.points??0,n=u7.filter(n=>{if(!H_(e,n)||Fo(e,`global`,n))return!1;let r=e.automationIntervalLevels?.[n]??0;return r<R_(n)&&t>=B_(n,r)}).length;for(let{id:r}of K){let i=e.autobuyerIntervalLevels?.[r]??0;e.autobuyers?.[r]!=null&&!Fo(e,`tierAutobuyer`,r)&&i<j_(r)&&t>=P_(i,r)&&n++;let a=e.tierTickspeedIntervalLevels?.[r]??0;e.tierTickspeedAutobuyer?.[r]&&!Fo(e,`tierTickspeed`,r)&&a<W_()&&t>=K_(a,r)&&n++}return n},f7=e=>{if((e.purge?.count??0)<1)return 0;let t=e.purge?.points??0,n=Sc(yc(e));return[t>=iu(e.prestigeDoublePpLevel??0),!e.prestigeSpeedBonusUnlocked&&t>=1,!e.cacheWarmUnlocked&&t>=20,$s(e),mc(e),cc(e),n!==null&&t>=n,!e.playtimeBonusUnlocked&&t>=100].filter(Boolean).length},p7=e=>e.era?.count>0||e.eons?.balance>0?[!(e.eonsUpgrades?.autoHyperscalerUnlocked&&Z5(e.eonsUpgrades.autoHyperscalerEnabled))&&is(e),ds(e),...Object.keys(Ui).map(t=>ls(e,t))].filter(Boolean).length:0,m7=e=>d7(e)>0,h7=e=>f7(e)>0,g7=(e,t)=>Y5([e,t].filter(Boolean)).level,_7=(e,t)=>{let n=!1,r=0;for(let i of new Set(t)){let t=e[i];t?.level&&(n=g7(n,t.level),r+=t.weight)}return{level:n,weight:Math.min(4,r)}},v7=(e,t)=>jh(e,t)?{kind:`flush`,level:q5}:xh(e,t)?{kind:`buy`,level:J5}:Jh(e,t)&&!Oh(e,t)&&!Sh(e,t)?{kind:`scale`,level:J5}:null,y7=e=>Y5(Array.from({length:Ed(e)},(t,n)=>v7(e,n+1)?.level).filter(Boolean)),b7=e=>({upgrades:Y5(X5(d7(e))),prestige:Y5(X5(f7(e)))}),x7=(e,t=Date.now())=>({game:Y5(o7(e)),foundry:Y5(s7(e)),boosters:Y5(c7(e)),compute:Y5(X5(l7(e).length)),hyperscale:Y5([...X5(p7(e)),...ts(e)?[J5]:[]]),perks:Y5(X5(d7(e)+f7(e))),arena:Y5(X5(F6(e,t))),settings:Y5([])}),S7=Nn`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.86); opacity: 0.85; }
`,C7=(e,t)=>(e===`high`?[0,10,11,12,12]:[0,4,6,8,10])[t],w7=G.span`
  background: ${e=>e.$emphasis===`high`?e.$dark?`#ff8b42`:`#bf4b00`:e.theme.color.good};
  border-radius: 50%;
  display: block;
  position: absolute;
  right: ${e=>e.$header?`0`:`0.22rem`};
  top: ${e=>e.$header?`0`:`0.18rem`};
  pointer-events: none;
  height: ${e=>C7(e.$emphasis,e.$weight)}px;
  width: ${e=>C7(e.$emphasis,e.$weight)}px;

  ${e=>e.$emphasis===`high`&&W`
    box-shadow: 0 0 0 2px ${e.theme.color.surfaceRaised};
    animation: ${S7} 1.4s ease-in-out infinite;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `}
`,T7=G.div`
  position: fixed;
  /* Above the Factory's sticky balances (100), below notices (850+), toasts and dialogs. */
  z-index: 800;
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
`,E7=G.h4`
  margin: 0 0 ${e=>e.theme.space.xs};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,D7=G.dl`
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
`,O7=G.p`
  margin: ${e=>e.theme.space.xs} 0 0;
  color: ${e=>e.theme.color.textMuted};
`,k7=8,A7=6,j7=({anchorRef:e,id:t,onClose:n,title:r,rows:i,note:a,children:o})=>{let s=D0(),c=(0,U.useRef)(null),[l,u]=(0,U.useState)(null);return(0,U.useLayoutEffect)(()=>{let t=e.current?.getBoundingClientRect();if(!t)return;let n=c.current?.offsetHeight??0,r=c.current?.offsetWidth??0,i=window.innerHeight-k7-n,a=t.bottom+A7,o=t.top-A7-n,s=a<=i||o<k7?Math.max(k7,Math.min(a,i)):o,l=document.body.clientWidth||window.innerWidth,d=l-t.right,f=Math.max(k7,l-r-k7),p=Math.max(k7,Math.min(d,f));u(e=>e?.top===s&&e?.right===p?e:{top:s,right:p})}),(0,U.useLayoutEffect)(()=>{let t=c.current,n=e.current;return t?.focus({preventScroll:!0}),()=>{t?.contains(document.activeElement)&&n?.focus({preventScroll:!0})}},[e]),(0,U.useEffect)(()=>{let t=()=>!!c.current?.closest(`[inert]`),r=e=>c.current?.contains(e),i=i=>{t()||r(i.target)||e.current?.contains(i.target)||n()},a=e=>{!t()&&!r(e.target)&&n()},o=e=>{!t()&&e.key===`Escape`&&n()};document.addEventListener(`pointerdown`,i,!0),document.addEventListener(`wheel`,a,{capture:!0,passive:!0}),document.addEventListener(`touchmove`,a,{capture:!0,passive:!0}),document.addEventListener(`scroll`,a,!0),document.addEventListener(`keydown`,o);let s=()=>{t()||n()};return window.addEventListener(`resize`,s),()=>{document.removeEventListener(`pointerdown`,i,!0),document.removeEventListener(`wheel`,a,{capture:!0}),document.removeEventListener(`touchmove`,a,{capture:!0}),document.removeEventListener(`scroll`,a,!0),document.removeEventListener(`keydown`,o),window.removeEventListener(`resize`,s)}},[e,n]),(0,T0.createPortal)((0,q.jsxs)(T7,{ref:c,id:t,role:`dialog`,"aria-label":r,tabIndex:-1,style:l??{top:0,right:k7,opacity:0},onClick:e=>e.stopPropagation(),children:[(0,q.jsx)(E7,{children:r}),o??(0,q.jsx)(D7,{children:i.map(({label:e,value:t})=>(0,q.jsxs)(`div`,{style:{display:`contents`},children:[(0,q.jsx)(`dt`,{children:e}),(0,q.jsx)(`dd`,{children:t})]},e))}),a&&(0,q.jsx)(O7,{children:a})]}),s)},M7=G.header`
  align-items: center;
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  text-align: center;
  width: 100%;
`,N7=Wi`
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
`,P7=G.h1`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  ${N7}
`,F7=G.div`
  align-items: center;
  display: grid;
  /* With both a neighbor and "?" on the right, the sides flex so a phone-width title stays on one line. */
  grid-template-columns: ${e=>e.$wide?`minmax(36px, 1fr) auto minmax(68px, 1fr)`:`44px minmax(0, 1fr) 44px`};
  width: 100%;

  > h1 { grid-column: 2; grid-row: 1; }
  ${e=>e.$wide&&`> button, > div > button { width: 36px; }`}
`,I7=G.button`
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
`,L7=G.span`
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  flex: 0 0 6px;
  height: 6px;
  opacity: 0.55;
  transform: rotate(${e=>e.$previous?`135deg`:`-45deg`});
`,R7=G.span`
  font-size: 0.82em;
  margin-inline-end: 0.36em;
  vertical-align: 0.04em;
  &[data-swipe-icon-hidden] { visibility: hidden; }
`,z7=G.span`
  display: inline-block;
  position: relative;
  & > [data-nav-attention] { right: .1em; top: -.15em; }
`,B7=G(w7)`
  &[data-swipe-attention-hidden] { visibility: hidden; }
`,V7=({signal:e})=>{let t=vn();return e?.level?(0,q.jsx)(B7,{$header:!0,$dark:t.mode===`dark`,$emphasis:e.level,$weight:e.weight,"data-nav-attention":!0,"aria-hidden":`true`}):null},H7=G.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 0.25rem;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
  &:focus-visible { outline: 2px solid currentColor; }
`,U7=G.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
  margin: 0;
`,W7=(0,U.createContext)(!1),G7=(0,U.createContext)(void 0),K7=(0,U.createContext)(null),q7=({page:e,previous:t=!1,onNavigate:n,attention:r})=>{if(!e?.icon)return null;let i=e.title??e.label;return(0,q.jsxs)(I7,{$previous:t,"aria-label":`${t?`Previous`:`Next`} screen: ${i}`,"data-page-neighbor":t?`previous`:`next`,"aria-description":r?.level?`Action available on a screen to the ${t?`left`:`right`}`:void 0,onClick:n?e=>n(t?-1:1,e.detail===0?e.currentTarget:null):void 0,title:i,type:`button`,children:[t&&(0,q.jsx)(L7,{$previous:!0,"aria-hidden":`true`,"data-page-neighbor-chevron":``}),(0,q.jsx)(`span`,{"aria-hidden":`true`,"data-page-neighbor-icon":``,children:e.icon}),(0,q.jsx)(V7,{signal:r}),!t&&(0,q.jsx)(L7,{"aria-hidden":`true`,"data-page-neighbor-chevron":``})]})},J7=G.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 50%;
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 32px;
  font: inherit;
  height: 44px;
  padding: 0;
  width: 32px;

  > span {
    border: 1.5px solid currentColor;
    border-radius: 50%;
    display: grid;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.9rem;
    font-weight: 700;
    line-height: 1;
  }
  &:hover, &[aria-expanded='true'] { color: ${e=>e.theme.color.text}; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,Y7=G.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  grid-column: 3;
  grid-row: 1;
`,X7=G.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
`,Z7=G.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.4rem 0.7rem;
  margin: 0;

  dt { font-weight: 700; }
  dd { margin: 0; color: ${e=>e.theme.color.textMuted}; }
`,Q7=({items:e})=>{let[t,n]=(0,U.useState)(!1),r=(0,U.useRef)(null),i=(0,U.useId)(),a=(0,U.useCallback)(()=>n(!1),[]);return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(J7,{ref:r,type:`button`,"aria-label":`How it works`,title:`How it works`,"aria-haspopup":`dialog`,"aria-expanded":t,"aria-controls":t?i:void 0,onClick:()=>n(e=>!e),children:(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`?`})}),t&&(0,q.jsx)(j7,{anchorRef:r,id:i,onClose:a,title:`How it works`,children:(0,q.jsx)(Z7,{children:e.map(([e,t])=>[(0,q.jsx)(`dt`,{children:e},`${e}-term`),(0,q.jsx)(`dd`,{children:t},`${e}-text`)])})})]})},$7=({title:e,icon:t,hidden:n=!1,children:r,iconAction:i,help:a})=>{let o=(0,U.useContext)(W7),s=(0,U.useContext)(G7),c=(0,U.useContext)(K7),l=(0,U.useRef)(null),u=c?.focusSource,d=c?.clearFocus;(0,U.useLayoutEffect)(()=>{u&&l.current&&((document.activeElement===document.body||document.activeElement===u)&&l.current.focus({preventScroll:!0}),d?.())},[u,d]);let f=t??s;if(o)return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ua,{as:`h2`,children:e}),r&&(0,q.jsx)(M7,{children:r})]});if(n&&!s){let t=(0,q.jsx)(ua,{as:`h1`,children:e});return a?(0,q.jsxs)(X7,{children:[t,(0,q.jsx)(Q7,{items:a})]}):t}let p=f&&(0,q.jsxs)(z7,{"aria-hidden":`true`,"data-page-title-glyph":``,children:[(0,q.jsx)(R7,{"data-page-title-icon":``,children:f}),(0,q.jsx)(V7,{signal:c?.currentAttention})]}),m=(0,q.jsxs)(P7,{ref:l,"aria-description":c?.currentAttention?.level?`Action available on this screen`:void 0,"aria-label":i?e:void 0,tabIndex:c?-1:void 0,children:[p&&(i?(0,q.jsx)(H7,{type:`button`,"aria-label":i.label,onClick:i.activate,children:p}):p),e]}),h=!!(c?.previous?.icon||c?.next?.icon);return(0,q.jsxs)(M7,{children:[h||a?(0,q.jsxs)(F7,{$wide:!!(a&&h),children:[h&&(0,q.jsx)(q7,{page:c.previous,previous:!0,onNavigate:c.onNavigate,attention:c.previousAttention}),m,a?(0,q.jsxs)(Y7,{children:[h&&(0,q.jsx)(q7,{page:c.next,onNavigate:c.onNavigate,attention:c.nextAttention}),(0,q.jsx)(Q7,{items:a})]}):(0,q.jsx)(q7,{page:c.next,onNavigate:c.onNavigate,attention:c.nextAttention})]}):m,r]})},e9=`1.5rem`,t9=G.div`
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
  ${({$fadeStart:e,$fadeEnd:t})=>{if(!e&&!t)return null;let n=`linear-gradient(to right, ${e?`transparent, #000 ${e9}`:`#000`}, ${t?`#000 calc(100% - ${e9}), transparent`:`#000`})`;return W`
    mask-image: ${n};
    -webkit-mask-image: ${n};
  `}}

  &::-webkit-scrollbar {
    display: none;
  }
`,n9=G(J)`
  flex: 1 0 auto;
  font-size: 0.95rem;
  gap: 0.4rem;
  padding-inline: 0.9rem;
  position: relative;
  scroll-snap-align: center;
  white-space: nowrap;
`,r9=()=>typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,i9=({label:e,tabs:t,value:n,onChange:r,panelId:i})=>{let a=(0,U.useRef)([]),o=(0,U.useRef)(null),[s,c]=(0,U.useState)({start:!1,end:!1}),l=t.findIndex(e=>e.id===n);(0,U.useLayoutEffect)(()=>{let e=o.current;if(!e)return;let t=()=>{let t=e.scrollWidth-e.clientWidth,n=t>1&&e.scrollLeft>1,r=t>1&&e.scrollLeft<t-1;c(e=>e.start===n&&e.end===r?e:{start:n,end:r})};t(),e.addEventListener(`scroll`,t,{passive:!0});let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let e of a.current)e&&n?.observe(e);return()=>{e.removeEventListener(`scroll`,t),n?.disconnect()}},[t.length]);let u=(0,U.useRef)(!1);(0,U.useLayoutEffect)(()=>{let e=o.current,t=a.current[l];if(!e||!t||e.scrollWidth<=e.clientWidth)return;let n=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,r=u.current&&!r9()?`smooth`:`auto`;u.current=!0,typeof e.scrollTo==`function`?e.scrollTo({left:n,behavior:r}):e.scrollLeft=n},[l,t.length]);let d=(e,n)=>{let i=t.length-1,o={ArrowLeft:n===0?i:n-1,ArrowRight:n===i?0:n+1,Home:0,End:i}[e.key];Number.isInteger(o)&&(e.preventDefault(),a.current[o]?.focus(),r(t[o].id))};return(0,q.jsx)(t9,{ref:o,$fadeEnd:s.end,$fadeStart:s.start,role:`tablist`,"aria-label":e,children:t.map((e,t)=>{let o=e.id===n;return(0,q.jsxs)(n9,{ref:e=>{a.current[t]=e},"aria-controls":i,"aria-describedby":e.describedBy,"aria-label":e.ariaLabel,"aria-selected":o,id:e.tabId,onClick:()=>r(e.id),onKeyDown:e=>d(e,t),role:`tab`,tabIndex:o?0:-1,title:e.title,type:`button`,variant:o?`plain`:`neutral`,children:[e.icon&&(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.label,e.adornment]},e.id)})})},a9=G.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-inline: auto;
  padding-top: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)));
  width: min(880px, calc(100% - 2rem));
`,o9=G.div`
  ${e=>e.$grouped&&W`
    /* The shared title already owns the top safe-area inset. Custom page
       wrappers can consume the same content gap without adding it again. */
    --tens-grouped-page-gap: ${e.$compact?`0.65rem`:`0.85rem`};
    /* The Dark web's dotted frame adds a border to the already centered
       title row. Count that frame in the compact content gap, not after it. */
    ${e.$compact&&`--tens-grouped-dark-page-gap: .25rem;`}
    /* A page inside a SidePanelLayout keeps its <main> two wrappers down. */
    > main,
    > [data-side-panel] > [data-side-panel-main] > main { padding-top: var(--tens-grouped-page-gap); }
  `}
`,s9=[{id:`achievements`,icon:`⭐`,label:`Achievements`},{id:`milestones`,icon:`🚩`,label:`Milestones`},{id:`darkweb`,icon:`🧅`,label:`Dark web`}],c9=e=>s9.filter(t=>t.id!==`darkweb`||e),l9=e=>s9.some(t=>t.id===e),u9=({group:e,currentPage:t,onNavigate:n,wideProgress:r,showDarkWeb:i,titleIconAction:a,titleOverride:o,help:s,children:c})=>{let l=(0,U.useId)(),u=(0,U.useContext)(K7),d=`${l}-panel`,f=r&&ir.enabled,p=e?.pages.length>1,m=p||f,h=e?.pages.find(e=>e.id===t),g=o??h?.title??h?.label??`Progress`,_=f?c9(i).map(e=>({...e,tabId:`${l}-${e.id}`,ariaLabel:`open ${e.id}`})):[],v=h?.icon??(u?_.find(e=>e.id===t)?.icon:void 0);return(0,q.jsxs)(q.Fragment,{children:[m&&(0,q.jsxs)(a9,{children:[(0,q.jsx)($7,{icon:v,iconAction:a,title:g,help:s}),f&&(0,q.jsx)(i9,{label:`progress views`,onChange:n,panelId:d,tabs:_,value:t})]}),(0,q.jsx)(o9,{$compact:p,$grouped:m,role:f?`tabpanel`:void 0,id:f?d:void 0,"aria-labelledby":f?`${l}-${t}`:void 0,tabIndex:f?0:void 0,children:(0,q.jsx)(W7.Provider,{value:m,children:(0,q.jsx)(G7.Provider,{value:h?.icon,children:c})})})]})},d9={page:`#241539`,surface:`#201631`,surfaceRaised:`#2d1e46`,surfaceSunken:`#32224e`,border:`#50386e`,borderStrong:`#715391`,text:`#ece8ff`,textMuted:`#c3b4dd`,textFaint:`#a99ac4`,accent:`#c9aaff`,warn:`#c9aaff`,good:`#7ee0a3`},f9=`linear-gradient(145deg, #372052 0, ${d9.page} 28rem)`,p9=e=>({...e,game:null,color:{...e.color,...d9}}),m9=e=>({...p9(e),font:{...e.font,display:e.font.mono,body:e.font.mono}}),h9=({frame:e,heading:t,pattern:n=`grid`})=>{let r=`color-mix(in srgb, ${e} 7%, transparent)`;if(n===`none`)return``;if(n===`scanlines`)return`repeating-linear-gradient(transparent 0 2px, color-mix(in srgb, ${e} 9%, transparent) 2px 3px) fixed,`;if(n===`dots`)return`radial-gradient(circle, color-mix(in srgb, ${e} 16%, transparent) 1px, transparent 1.5px) 0 0 / 24px 24px fixed,`;if(n===`stripes`)return`repeating-linear-gradient(135deg, color-mix(in srgb, ${e} 8%, transparent) 0 12px, transparent 12px 24px) fixed,`;if(n===`bubbles`){let t=`color-mix(in srgb, ${e} 18%, transparent)`;return`radial-gradient(circle, transparent 5px, ${t} 5.5px 6.5px, transparent 7px) 0 0 / 56px 56px fixed,
        radial-gradient(circle, transparent 2.5px, ${t} 3px 3.8px, transparent 4.3px) 28px 30px / 56px 56px fixed,`}if(n===`chips`){let e=`color-mix(in srgb, ${t} 16%, transparent)`;return`radial-gradient(3px 2px, ${e} 90%, transparent) 0 0 / 40px 40px fixed,
        radial-gradient(2px 3px, ${e} 90%, transparent) 20px 26px / 40px 40px fixed,`}return`linear-gradient(transparent 31px, ${r} 32px) 0 0 / 100% 32px fixed,
        linear-gradient(90deg, transparent 31px, ${r} 32px) 0 0 / 32px 100% fixed,`},g9=An`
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
    background: ${e=>e.$darkWeb?d9.page:e.theme.color.page};
    color: ${e=>e.theme.color.text};
  }

  ${e=>!e.$darkWeb&&e.theme.game&&`
    body {
      background:
        radial-gradient(120% 60% at 50% 0%, ${e.theme.game.backdrop[0]} 0%, transparent 70%) fixed,
        ${h9(e.theme.game)}
        ${e.theme.game.backdrop[1]};
    }
  `}

  ${e=>e.$foldSingle&&`
    html { background: ${e.$darkWeb?d9.page:e.theme.color.page}; }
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
`,_9=({width:e,height:t})=>!(t>=J2.minHeight)||!(e>=J2.medium)?`compact`:e<J2.expanded?`medium`:e<J2.wide?`expanded`:`wide`;J2.medium,J2.expanded,J2.wide;var v9={layoutClass:`compact`,width:0,height:0},y9=()=>{if(typeof window>`u`)return null;let e=window.visualViewport,t=Math.round(window.innerWidth||e?.width||0),n=Math.round(window.innerHeight||e?.height||0);return t>0&&n>0?{width:t,height:n}:null},b9=()=>{let e=y9();return e?{...e,layoutClass:_9(e)}:v9},x9=()=>{let[e,t]=(0,U.useState)(b9);return(0,U.useEffect)(()=>{if(typeof window>`u`)return;let e=null,n=window.requestAnimationFrame??(e=>setTimeout(e,16)),r=window.cancelAnimationFrame??clearTimeout,i=()=>{e=null;let n=b9();t(e=>e.width===n.width&&e.height===n.height&&e.layoutClass===n.layoutClass?e:n)},a=()=>{e===null&&(e=n(i))};window.addEventListener(`resize`,a),window.addEventListener(`orientationchange`,a);let o=window.visualViewport;return o?.addEventListener(`resize`,a),a(),()=>{window.removeEventListener(`resize`,a),window.removeEventListener(`orientationchange`,a),o?.removeEventListener(`resize`,a),e!==null&&r(e)}},[]),e};(0,U.createContext)(v9);var S9=()=>typeof window>`u`||typeof window.matchMedia!=`function`?a4:window.matchMedia(`(prefers-color-scheme: light)`).matches?`light`:`dark`,C9=e=>e===`light`||e===`dark`?e:S9(),w9=({mode:e=a4,themeStyle:t=n4,children:n})=>(0,q.jsx)(yn,{theme:c4[`${t}:${e}`]??s4[e]??s4.dark,children:n}),T9=`dialog, [role="dialog"], [role="alertdialog"]`,E9=`dialog[open], [role="dialog"][aria-modal="true"], [role="alertdialog"]`,D9=({enabled:e,width:t,viewport:n})=>!!e&&n.width>n.height&&t>=832,O9=(0,U.createContext)(null),k9=(e,t)=>{let[n,r]=(0,U.useState)(0);return(0,U.useLayoutEffect)(()=>{let n=e.current?.parentElement;if(!t||!n){r(0);return}let i=()=>r(Math.round(n.getBoundingClientRect().width));if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},A9=(e,t)=>{let[n,r]=(0,U.useState)(0);return(0,U.useLayoutEffect)(()=>{let n=e.current?.parentElement;for(;n&&n!==document.body&&!/(auto|scroll)/.test(getComputedStyle(n).overflowY);)n=n.parentElement;if(!t||!n||n===document.body){r(0);return}let i=()=>r(n.clientHeight);if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},j9=G.div`
  ${e=>!e.$wide&&W`display: contents;`}
  ${e=>e.$wide&&W`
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
`,M9=G.div`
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
`,N9=G.div`
  ${e=>!e.$wide&&W`display: contents;`}
`,P9=G.aside`
  position: sticky;
  top: 0;
  max-height: 100dvh;
  overflow: auto;
  overscroll-behavior: contain;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,F9=G.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,I9=G.div`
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
`,L9=G.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  padding: 1.25rem 0.85rem;
  text-align: center;
`,R9=({enabled:e,label:t,placeholder:n,closable:r=!0,defaultId:i=null,preferDefault:a=!1,requestedId:o=null,mainWidth:s=`27rem`,bare:c=!1,children:l})=>{let u=(0,U.useRef)(null),d=x9(),f=D9({enabled:e,width:k9(u,e),viewport:d}),p=A9(u,f),m=(0,U.useId)(),h=(0,U.useId)(),[g,_]=(0,U.useState)(null),[v,y]=(0,U.useState)(null),[b,x]=(0,U.useState)(null),[S,C]=(0,U.useState)(!1),w=(0,U.useRef)([]),[T,E]=(0,U.useState)(0),D=(0,U.useRef)([]),O=(0,U.useRef)(null),k=(0,U.useRef)(null),A=(0,U.useRef)(null),j=(0,U.useRef)(!1),M=(0,U.useCallback)((e,t)=>{let n=w.current.find(t=>t.id===e);return n?Object.assign(n,t):(w.current=[...w.current,{id:e,...t}],E(e=>e+1)),()=>{w.current=w.current.filter(t=>t.id!==e),D.current=D.current.filter(t=>t!==e),E(e=>e+1)}},[]),N=(0,U.useCallback)((e,t)=>{D.current=D.current.filter(t=>t!==e),t&&D.current.push(e)},[]),P=()=>{let e=w.current.map(e=>e.id);return(e.includes(i)?i:e[0])??null},[F,ee]=(0,U.useState)(f);if(f!==F&&(ee(f),f)){let e=w.current.map(e=>e.id),t=a&&e.includes(i)?i:[...D.current].reverse().find(t=>e.includes(t));O.current=null,x(t??P()),C(!1)}(0,U.useLayoutEffect)(()=>{if(!f)return;let e=w.current.map(e=>e.id),t=P();b!=null&&e.includes(b)||b==null&&S&&r||t!==b&&(O.current=null,x(t))},[f,b,S,r,i,T]),(0,U.useEffect)(()=>{j.current&&(j.current=!1,k.current?.focus({preventScroll:!0}))},[b]);let te=(0,U.useCallback)((e,t)=>{if(e==null){if(!r)return;x(null),C(!0)}else O.current=t??null,j.current=!!t,x(e),C(!1)},[r]);(0,U.useLayoutEffect)(()=>{f&&o&&w.current.some(e=>e.id===o)&&te(o)},[f,o,te]);let I=(0,U.useCallback)(()=>{let e=[...u.current?.querySelectorAll(`[aria-expanded="true"]`)??[]].find(e=>e.getAttribute(`aria-controls`)===m),t=O.current?.isConnected?O.current:e;te(null),t?.focus({preventScroll:!0})},[te,m]),L=f&&r&&b!=null;(0,U.useEffect)(()=>{let e=A.current;if(!e||!L)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||e.target?.closest?.(T9)||document.querySelector(E9)||(e.preventDefault(),I())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[L,I]);let R=!!e,ne=(0,U.useMemo)(()=>({enabled:R,wide:f,selectedId:b,select:te,register:M,noteOpen:N,panelNode:g,topNode:v,panelId:m,closable:r}),[R,f,b,te,M,N,g,v,m,r]),re=w.current.find(e=>e.id===b);return(0,q.jsx)(O9.Provider,{value:ne,children:(0,q.jsxs)(j9,{$mainWidth:s,$wide:f,"data-side-panel":e?f?`wide`:`inline`:`off`,ref:u,children:[f&&(0,q.jsx)(M9,{"data-side-panel-top":!0,ref:y}),(0,q.jsx)(N9,{$wide:f,"data-side-panel-main":!0,children:l}),f&&(0,q.jsx)(P9,{"aria-labelledby":h,"data-no-view-swipe":!0,id:m,ref:A,style:p>0?{maxHeight:p}:void 0,children:(0,q.jsxs)(F9,{style:c?{display:`contents`}:void 0,children:[(0,q.jsxs)(I9,{style:c?{position:`absolute`,clipPath:`inset(50%)`,width:1,height:1,minHeight:0,padding:0,overflow:`hidden`}:void 0,children:[(0,q.jsx)(`h2`,{id:h,ref:k,tabIndex:-1,children:re?.title??t}),r&&re&&(0,q.jsx)(J,{"aria-label":`Close ${re.title}`,onClick:I,type:`button`,variant:`ghost`,children:`×`})]}),!re&&n&&(0,q.jsx)(L9,{children:n}),(0,q.jsx)(`div`,{"aria-label":t,ref:_,role:`group`})]})})]})})},z9=({show:e=!0,children:t})=>{let n=(0,U.useContext)(O9),r=(0,U.useRef)(null),[i]=(0,U.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),a=(0,U.useCallback)(e=>{r.current=e,e&&i&&!i.parentNode&&e.appendChild(i)},[i]);return(0,U.useEffect)(()=>()=>i?.remove(),[i]),(0,U.useLayoutEffect)(()=>{let t=n?.wide&&e&&n.topNode?n.topNode:r.current;if(!i||!t||i.parentNode===t)return;let a=i.contains(document.activeElement)?document.activeElement:null;t.appendChild(i),a&&document.activeElement!==a&&a.focus({preventScroll:!0})}),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`div`,{"data-side-panel-top-slot":!0,ref:a,style:{display:`contents`}}),i&&(0,T0.createPortal)(t,i)]})},B9=()=>!!(0,U.useContext)(O9)?.wide,V9=()=>!!(0,U.useContext)(O9)?.enabled,H9=(e,{title:t,defaultOpen:n=!1,open:r,onOpenChange:i}={})=>{let a=(0,U.useContext)(O9),o=r!==void 0,[s,c]=(0,U.useState)(n),[l,u]=(0,U.useState)(null),d=l??(o?!!r:s),f=!!a?.wide,p=f&&a.selectedId===e,m=(0,U.useRef)(i);m.current=i;let h=(0,U.useRef)(!1);(0,U.useLayoutEffect)(()=>a?.register(e,{title:t}),[a?.register,e,t]),(0,U.useLayoutEffect)(()=>{a?.noteOpen(e,d)},[a?.noteOpen,e,d]);let[g,_]=(0,U.useState)(f);if(f!==g&&(_(f),!f)){let t=!!a&&a.selectedId===e;o?u(t):c(t)}(0,U.useEffect)(()=>{l!=null&&(l===!!r?u(null):m.current?.(l,{byPlayer:!1}))},[l,r]);let v=(0,U.useRef)(!1);(0,U.useLayoutEffect)(()=>{let t=r&&!v.current;v.current=r;let n=h.current;h.current=!1,o&&f&&(t&&!p?a.select(e):!!r!==p&&(v.current=p,m.current?.(p,{byPlayer:n})))});let[y]=(0,U.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),b=(0,U.useRef)(null),x=f?p:d,S=(0,U.useRef)(null);S.current=y?.contains(document.activeElement)?document.activeElement:null,(0,U.useEffect)(()=>()=>y?.remove(),[y]),(0,U.useLayoutEffect)(()=>{let e=f?a?.panelNode:b.current;if(!x||!y||!e||y.parentNode===e)return;let t=S.current;e.appendChild(y),t?.isConnected&&document.activeElement!==t&&t.focus({preventScroll:!0})});let C=t=>{h.current=!0,f?p?a.closable?a.select(null):(h.current=!1,o&&m.current?.(!0,{byPlayer:!0})):a.select(e,t?.currentTarget):o?m.current?.(!d,{byPlayer:!0}):c(e=>!e)};return{open:x,wide:f,toggle:C,show:e=>{x||C(e)},render:e=>(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`div`,{ref:b,style:{display:`contents`}}),x&&y&&(0,T0.createPortal)(e,y)]}),controls:f?a.panelId:void 0}},U9=({id:e,title:t,defaultOpen:n,open:r,onOpenChange:i,children:a})=>a(H9(e,{title:t,defaultOpen:n,open:r,onOpenChange:i})),W9=G.section`
  background: ${e=>e.$raised?e.theme.color.surfaceRaised:e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem 1rem;
  ${Ki}
`,G9=[],K9=e=>Array.from(e.querySelectorAll(`a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]`)).filter(e=>e.tabIndex>=0&&!e.matches(`:disabled`)&&!e.closest(`[hidden], [inert]`)&&e.getClientRects().length>0&&getComputedStyle(e).visibility!==`hidden`);function q9({active:e,modalRef:t,initialFocusRef:n,onEscape:r,remountKey:i}){let a=(0,U.useRef)(r);a.current=r,(0,U.useLayoutEffect)(()=>{let r=t.current;if(!e||!r)return;let i=r.ownerDocument,o=i.defaultView,s=i.activeElement,c=o?.CSS?.supports?.(`selector(:modal)`),l=()=>{if(G9.at(-1)!==r||r.closest(`[inert]`))return!1;let e=c&&i.activeElement?.closest(`dialog:modal`);return!e||e.contains(r)},u=()=>{let e=n?.current;(e&&r.contains(e)&&!e.matches(`:disabled`)?e:K9(r)[0]??r).focus()};G9.push(r),r.closest(`[inert]`)||u();let d=e=>{l()&&!r.contains(e.target)&&u()},f=e=>{if(!l()||e.defaultPrevented)return;if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),a.current?.(e);return}if(e.key!==`Tab`)return;let t=K9(r),n=t[0],o=t.at(-1),s=i.activeElement;if(!n||!t.includes(s)||s===(e.shiftKey?n:o)){e.preventDefault();let t=e.shiftKey?o:n;t?t.focus():u()}};return i.addEventListener(`focusin`,d),o?.addEventListener(`keydown`,f,!0),()=>{let e=G9.at(-1)===r,t=G9.indexOf(r);t>=0&&G9.splice(t,1),i.removeEventListener(`focusin`,d),o?.removeEventListener(`keydown`,f,!0);let n=i.activeElement;e&&(n===i.body||r.contains(n))&&s?.isConnected&&!s.matches(`:disabled`)&&!s.closest(`[hidden], [inert]`)&&s.focus({preventScroll:!0})}},[e,n,t,i])}var J9=`tens:confirm-cancelled`,Y9=()=>window.dispatchEvent(new Event(J9)),X9=(e,t)=>{t&&Y9(),e?.()},Z9=()=>{if(typeof window>`u`||window.confirm.tensTracked)return;let e=window.confirm.bind(window),t=t=>{let n=e(t);return n||Y9(),n};t.tensTracked=!0,window.confirm=t},Q9=G.div`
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
  ${e=>e.$prestige&&W`
    backdrop-filter: blur(6px);
    background: rgba(0, 0, 0, 0.78);
    z-index: 1000;
  `}
`,$9=G(W9)`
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
  ${e=>e.$compactReset&&W`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.border};
    box-shadow: none;
    gap: ${e=>e.theme.space.sm};
    max-width: 22rem;
    padding: ${e=>e.theme.space.lg};
  `}
  ${e=>e.$prestige&&W`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.borderStrong};
    border-top: 4px solid ${e=>e.theme.color.warn};
    border-radius: ${e=>e.theme.radius.lg};
    box-shadow: ${e=>e.theme.shadow.md};
    gap: ${e=>e.theme.space.md};
    max-width: 24rem;
    padding: ${e=>e.theme.space.xl} ${e=>e.theme.space.lg} ${e=>e.theme.space.lg};
    ${Wi`
      box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 0 3px color-mix(in srgb, ${e=>e.theme.color.warn} 25%, transparent), 0 12px 32px ${e=>e.theme.game.depth};
    `}
  `}
`,eS=G.header`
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
`,tS=G.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  flex: 0 0 auto;
  margin: 0;
  overflow-wrap: anywhere;
  ${e=>e.$compactReset&&W`
    text-align: start;
    font-family: inherit;
  `}
  ${e=>e.$prestige&&W`
    color: ${e=>e.theme.color.warn};
    font-size: ${e=>e.theme.type.scale.xl.size};
    font-weight: 700;
    line-height: ${e=>e.theme.type.scale.xl.lineHeight};
  `}
`,nS=G.div`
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
`,rS=G.div`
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

  ${e=>e.$compactReset&&W`
    > button { flex-basis: 6.5rem; }
  `}

  ${e=>e.$prestige&&W`
    flex-direction: column;
    > button { flex: 0 0 auto; width: 100%; }
  `}
`,iS=({open:e,title:t,children:n,confirmLabel:r=`Confirm`,cancelLabel:i=`Cancel`,confirmVariant:a=`prestige`,onConfirm:o,confirmDisabled:s=!1,cancelDisabled:c=!1,dismissible:l=!0,trackCancellation:u=!0,onCancel:d,ariaLabel:f,prestige:p=!1,compactReset:m=!1,titleIcon:h,subtitle:g})=>{let _=()=>{l&&!c&&X9(d,u)},v=(0,U.useRef)(null),y=(0,U.useRef)(null),b=(0,U.useRef)(null),x=(0,U.useRef)(null),S=(0,U.useId)(),C=V9(),w=D0(),T=(0,U.useRef)(!1),E=e&&(T.current||C);if(T.current=E,(0,U.useLayoutEffect)(()=>{if(!e||!x.current)return;let t=x.current,n=()=>{t.tabIndex=t.scrollHeight>t.clientHeight?0:-1};n();let r=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return r?.observe(t),()=>r?.disconnect()},[e,E]),q9({active:e,modalRef:b,initialFocusRef:l?v:y,remountKey:E,onEscape:_}),!e)return null;let D=(0,q.jsx)(J,{type:`button`,variant:a,"aria-label":r,disabled:s,onClick:o,children:r}),O=(0,q.jsx)(J,{ref:v,type:`button`,variant:`neutral`,"aria-label":i,disabled:c,onClick:_,children:i}),k=(0,q.jsx)(Q9,{ref:b,"data-modal-viewport":!0,$prestige:p,tabIndex:-1,role:`dialog`,"aria-modal":`true`,"aria-labelledby":p&&f?void 0:S,"aria-label":f??t,onClick:e=>{e.target===e.currentTarget&&_()},children:(0,q.jsxs)($9,{$raised:!0,$prestige:p,$compactReset:m,children:[p?(0,q.jsxs)(eS,{children:[h&&(0,q.jsx)(`div`,{className:`icon`,"aria-hidden":`true`,children:h}),(0,q.jsx)(tS,{id:S,ref:y,tabIndex:-1,$prestige:!0,children:t}),g&&(0,q.jsx)(`p`,{children:g})]}):(0,q.jsx)(tS,{id:S,ref:y,tabIndex:-1,$compactReset:m,children:t}),(0,q.jsx)(nS,{ref:x,tabIndex:-1,"aria-label":l?`Confirmation details`:`Reset details`,children:n}),(0,q.jsx)(rS,{$prestige:p,$compactReset:m,children:l?p?(0,q.jsxs)(q.Fragment,{children:[D,O]}):(0,q.jsxs)(q.Fragment,{children:[O,D]}):D})]})});return E?(0,T0.createPortal)(k,w):k},aS=`tens_reset_confirmations_v1`,oS=Object.freeze(Object.fromEntries([...[`purge`,`overclock`,`restage`,`reboot`,`restart`,`reformat`,`compactPool`,`scaleOut`].map(e=>[e,10]),...K.map(({id:e,symbol:t})=>[`scaleUp:${e}`,t===`QB`?20:10])])),sS=new Map,cS=e=>{let t={},n;try{n=e??globalThis.localStorage;let r=JSON.parse(n?.getItem(`tens_reset_confirmations_v1`)??`{}`);r&&typeof r==`object`&&!Array.isArray(r)&&(t=r)}catch{}return{store:n,counts:t}},lS=(e,t,n,r)=>{let i=Object.hasOwn(e,t)?e[t]:0;return Math.max(Number.isInteger(i)&&i>=0?Math.min(i,n):0,r?0:sS.get(t)??0)};function uS(e){let t=Object.hasOwn(oS,e)?oS[e]:0;return t?t-lS(cS().counts,e,t):0}function dS(e,t,n,{deferLast:r=!1}={}){if(t||!Object.hasOwn(oS,e))return null;let i=oS[e],{store:a,counts:o}=cS(n),s=lS(o,e,i,n);if(s>=i)return null;if(r&&s===i-1)return 0;try{if(!a)throw Error(`No local storage`);a.setItem(aS,JSON.stringify({...o,[e]:s+1})),n||sS.delete(e)}catch{n||sS.set(e,s+1)}return i-s-1}var fS=G.dl`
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

  ${e=>!e.$prestige&&W`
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

  ${e=>e.$prestige&&W`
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
`,pS=G.button`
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
`,mS=G.div`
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
`,hS=Nn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.68; }
`,gS=G.div`
  color: ${({theme:e,$final:t})=>t?e.color.warn:e.color.textMuted};
  margin: 0.65rem 0 0;
  font-size: 0.8rem;
  text-align: ${e=>e.$prestige?`center`:`start`};
  p { margin: 0; }
  p + p { margin-top: 0.16rem; }
  ${e=>e.$final&&W`
    font-weight: 700;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${hS} 560ms ease-in-out 1;
    }
  `}
`;function _S({items:e}){return(0,q.jsx)(`ul`,{role:`list`,"aria-label":`Gain`,children:[e].flat().map(e=>(0,q.jsx)(`li`,{children:e},e))})}function vS({label:e,symbol:t,items:n,listId:r}){return(0,q.jsxs)(`div`,{className:e.toLowerCase(),children:[(0,q.jsxs)(`dt`,{children:[(0,q.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:t}),(0,q.jsx)(`span`,{children:e})]}),(0,q.jsx)(`dd`,{children:(0,q.jsx)(`ul`,{id:r,role:`list`,"aria-label":e,children:n.map(e=>(0,q.jsx)(`li`,{children:e},e))})})]})}function yS({prestige:e,gain:t,keep:n,lose:r,keepExtra:i=[],loseExtra:a=[],note:o}){let[s,c]=(0,U.useState)(!1),l=(0,U.useId)(),u=`${l}-keep`,d=`${l}-lose`,f=i.length>0||a.length>0;return(0,q.jsxs)(fS,{$prestige:e,children:[!e&&(0,q.jsxs)(`div`,{className:`gain`,children:[(0,q.jsxs)(`dt`,{children:[(0,q.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:`+`}),(0,q.jsx)(`span`,{children:`Gain`})]}),(0,q.jsx)(`dd`,{children:(0,q.jsx)(_S,{items:t})})]}),(0,q.jsx)(vS,{label:`Keep`,symbol:`✓`,listId:u,items:s?[...n,...i]:n}),(0,q.jsx)(vS,{label:`Lose`,symbol:`−`,listId:d,items:s?[...r,...a]:r}),o&&(0,q.jsxs)(`div`,{className:`note`,children:[(0,q.jsx)(`dt`,{children:`Note`}),(0,q.jsx)(`dd`,{children:o})]}),f&&(0,q.jsxs)(`div`,{className:`disclosure`,children:[(0,q.jsx)(`dt`,{className:`sr-only`,children:`Additional tradeoffs`}),(0,q.jsx)(`dd`,{children:(0,q.jsx)(pS,{type:`button`,"aria-expanded":s,"aria-controls":`${u} ${d}`,onClick:()=>c(e=>!e),children:s?`Fewer details`:`More details`})})]})]})}function bS(e){let[t,n]=(0,U.useState)(null),r=(0,U.useRef)(null),i=t?.scope===e?t:null,a=()=>{r.current=null,n(null)};(0,U.useEffect)(()=>{r.current&&r.current.scope!==e&&(r.current=null,n(null))},[e]);let o=({key:t,automated:i=!1,showOnly:a=!1,summaryOnly:o=!1,run:s,...c})=>{if(r.current?.scope===e)return;let l=o?null:dS(t,i,void 0,{deferLast:!0});if(l===null&&(!o||i)){a||s();return}let u={scope:e,resetKey:t,run:s,remaining:l,summaryOnly:o,...c};r.current=u,n(u)},s=i?.remaining===0,c=s&&i.confirmingLast;return{requestReset:o,dialog:i&&(0,q.jsx)(iS,{open:!0,title:i.title,ariaLabel:i.ariaLabel,confirmLabel:s&&!c?`Continue`:i.confirmLabel,onCancel:a,dismissible:!i.summaryOnly,prestige:i.prestige,compactReset:!i.prestige,titleIcon:i.icon,subtitle:i.status,onConfirm:()=>{if(r.current===i){if(s&&!c){let e={...i,confirmingLast:!0};r.current=e,n(e)}else s&&dS(i.resetKey,!1),a(),i.run()}},children:c?(0,q.jsx)(gS,{$prestige:i.prestige,$final:!0,children:(0,q.jsx)(`p`,{children:`You will never see this confirmation again.`})}):(0,q.jsxs)(q.Fragment,{children:[i.prestige&&(0,q.jsxs)(mS,{children:[(0,q.jsx)(`span`,{className:`label`,children:`Gain`}),(0,q.jsx)(`div`,{role:`group`,"aria-label":i.rewardLabel??`${i.confirmLabel} reward`,children:(0,q.jsx)(_S,{items:i.gain})})]}),(0,q.jsx)(yS,{...i}),!i.summaryOnly&&(0,q.jsxs)(gS,{$prestige:i.prestige,$final:s,children:[(0,q.jsx)(`p`,{children:i.remaining===0?`This is the last time you will see this confirmation.`:`You will see this confirmation only ${i.remaining} more ${i.remaining===1?`time`:`times`}.`}),(0,q.jsx)(`p`,{children:`Please read carefully`})]})]})},c?`confirm-last`:`review`)}}var xS=f0(`NativeAppNav`),SS=[{id:`game`,label:`Systems`,initialPage:`foundry`,ariaLabel:`open systems`,icon:`🏭`,pages:[{id:`foundry`,label:`Foundry`,title:`Byte Foundry`,icon:`🔥`},{id:`boosters`,label:`Power`,icon:`⚡`},{id:`game`,label:`Factory`,title:`Byte Factory`,icon:`🏭`},{id:`compute`,label:`Compute`,icon:`🖥️`},{id:`hyperscale`,label:`Hyperscale`,icon:`☁`}]},{id:`perks`,label:`Firmware`,ariaLabel:`open firmware`,icon:`🔧`,pages:[{id:`perks`,label:`Upgrades`,title:`Firmware Upgrades`,icon:`🔧`}]},{id:`challenges`,label:`Challenges`,initialPage:`arena`,ariaLabel:`open challenges`,icon:`🏁`,pages:[{id:`challenges`,label:`Challenges`,title:`Factory Challenges`,icon:`🏁`},{id:`arena`,label:`Sprints`,icon:`🏆`}]},{id:`progress`,label:`Progress`,ariaLabel:`open progress`,icon:`🏅`,pages:[{id:`achievements`,label:`Achievements`,icon:`⭐`},{id:`milestones`,label:`Milestones`,icon:`🚩`},{id:`stats`,label:`Stats`,title:`Game Statistics`,icon:`📊`},{id:`darkweb`,label:`Dark web`,icon:`🧅`}]},{id:`arena`,label:`Arena`,ariaLabel:`open arena`,icon:`🏟️`,prominent:!0,pages:[{id:`minute`,label:`Min It`,title:`Min It`,icon:`⏱`}]}],CS=[{id:`settings`,label:`Settings`,ariaLabel:`open settings`,icon:`⚙️`},{id:`info`,label:`Manual`,ariaLabel:`open manual`,icon:`?`},{id:`dev`,label:`Dev Mode`,ariaLabel:`open dev mode`,icon:`🧪`}],wS=(e,t=SS)=>t.find(t=>t.pages.some(t=>t.id===e)),TS=(e,t=SS)=>t.map(t=>({...t,pages:t.pages.filter(t=>e.has(t.id))})).filter(e=>e.pages.length>0),ES=(e,t,n)=>{let r=e.pages.findIndex(e=>e.id===t);return r===-1?e.pages.find(e=>e.id===n)?.id??e.pages.find(t=>t.id===e.initialPage)?.id??e.pages[0]?.id:e.pages[(r+1)%e.pages.length]?.id},DS=`4.25rem`,OS=e=>W`
  background: ${e=>e.theme.color.surfaceRaised};
  ${e?`border-left`:`border-right`}: 1px solid ${e=>e.theme.color.border};

  ${Wi`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    ${e?`border-left`:`border-right`}: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: ${e?`-6px`:`6px`} 0 18px ${e=>e.theme.game.depth};
  `}
`,kS=G.nav`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: 0;
  left: 0;
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  position: fixed;
  right: 0;
  z-index: 40;
  visibility: ${e=>e.$nativeVisible?`hidden`:`visible`};
  ${Wi`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: 0 -6px 18px ${e=>e.theme.game.depth};

  `}

  &[data-rail] {
    ${OS(!1)}
    display: flex;
    flex-direction: column;
    border-top: 0;
    padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom) env(safe-area-inset-left);
    right: auto;
    top: 0;
    width: var(--app-rail-edge);
  }
  &[data-rail-side='right'] {
    ${OS(!0)}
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
`,AS=G.div`
  display: flex;
  gap: 0.15rem;
  justify-content: safe center;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  padding: 0.35rem 0.4rem;
  scrollbar-width: none;

  [data-rail] & {
    flex-direction: column;
    flex: 1;
    min-height: 0;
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
`,jS=G.button`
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

    ${e=>e.$longLabel&&W`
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

  ${e=>e.$active&&Wi`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 18%, ${e=>e.theme.color.surfaceSunken}), ${e=>e.theme.color.surfaceSunken} 35%);
    border-color: color-mix(in srgb, ${e=>e.theme.game.glow} 60%, ${e=>e.theme.color.borderStrong});
    box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 10px color-mix(in srgb, ${e=>e.theme.game.glow} 35%, transparent);
    text-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 60%, transparent);
  `}

  ${e=>e.$prominent&&W`
    border-color: ${e=>e.theme.color.accent};
    color: ${e=>e.theme.color.accent};
  `}

  [data-platform='ios']:not([data-rail]) & {
    border-color: ${e=>e.$prominent?e.theme.color.accent:`transparent`};
    border-radius: 999px;
  }

  [data-platform='android'] & {
    background: transparent;
    border-color: ${e=>e.$prominent?e.theme.color.accent:`transparent`};
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,MS=G.span`
  font-size: 1.05rem;
  line-height: 1;

  [data-platform='android'] & {
    background: ${e=>e.$active?`color-mix(in srgb, ${e.theme.color.accent} 22%, ${e.theme.color.surfaceRaised})`:`transparent`};
    border-radius: 999px;
    padding: 0.15rem 0.65rem;
  }
`,NS=G.span`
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
`,PS=G.nav`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-inline: max(.25rem, env(safe-area-inset-left, 0px)) max(.25rem, env(safe-area-inset-right, 0px));
  min-height: 44px;
  /* Only the gear/help controls, not empty space across the entire screen,
     may overlay the scrolled page or intercept a title's neighbor button. */
  width: fit-content;
  margin-inline-start: auto;
  margin-top: env(safe-area-inset-top, 0px);
  position: sticky;
  top: env(safe-area-inset-top, 0px);
  z-index: 39;
  background: ${e=>e.theme.color.page};
  [data-rail] & {
    position: static;
    width: 100%;
    margin: 0;
    padding: .25rem 0;
    border-top: 1px solid ${e=>e.theme.color.border};
    flex-direction: column;
    flex: none;
    background: transparent;
  }
`,FS=G(jS)`
  flex: 0 0 auto;
  width: 44px;
  min-width: 44px;
  min-height: 44px;
  font-size: .72rem;
  padding: 0;
  [data-rail] & { width: 100%; }
`,IS=({currentPage:e,onNavigate:t,showDev:n,rail:r=!1})=>(0,q.jsx)(PS,{"aria-label":`utility navigation`,children:CS.filter(e=>e.id!==`dev`||n).map(n=>(0,q.jsxs)(FS,{"aria-label":n.ariaLabel,title:n.label,"aria-current":e===n.id?`page`:void 0,$active:e===n.id,type:`button`,onClick:()=>t(n.id),children:[(0,q.jsx)(MS,{"aria-hidden":`true`,children:n.icon}),r&&(0,q.jsx)(NS,{children:n.label})]},n.id))}),LS=`tensNativeNavSelect`,RS=`tensNativeNavLayout`,zS=e=>Number.isFinite(e)&&e>0&&e<window.innerHeight,BS=`[role="dialog"], [role="alertdialog"], dialog[open], [data-nav-overlay]`,VS=(e,t,n)=>{let[r,i]=(0,U.useState)(!1),[a,o]=(0,U.useState)(null),s=(0,U.useEffectEvent)(({id:e})=>t(e)),c=n&&d0.getPlatform()===`ios`&&d0.isPluginAvailable(`NativeAppNav`),l=c?JSON.stringify(e):null;return(0,U.useEffect)(()=>{if(!c)return;let e=e=>{document.querySelector(BS)||s(e)},t=e=>{!document.querySelector(BS)&&zS(e.bottomClearance)&&o(e.bottomClearance)};return window.addEventListener(LS,e),window.addEventListener(RS,t),()=>{window.removeEventListener(LS,e),window.removeEventListener(RS,t),xS.hide().catch(()=>{})}},[c]),(0,U.useEffect)(()=>{if(l===null)return;let e=!1,t,n=()=>{let n=!!document.querySelector(BS);n!==t&&(t=n,n&&(i(!1),o(null)),(n?xS.hide():xS.render({snapshot:l})).then(r=>{!e&&t===n&&(!n&&zS(r?.bottomClearance)&&o(r.bottomClearance),i(!n))}).catch(()=>{e||i(!1)}))};n();let r=new MutationObserver(e=>{e.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(BS)||e.querySelector(BS))))&&n()});return r.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`role`,`open`,`data-nav-overlay`]}),()=>{e=!0,r.disconnect()}},[l]),{visible:c&&r,clearance:a}},HS=({currentPage:e,groups:t=null,onNavigate:n,onUtilityNavigate:r=n,rail:i=!1,railSide:a=`left`,railLabels:o=!0,showTiers:s=!0,showBoosters:c=!1,showComputeFlops:l=!1,showHyperscale:u=!1,showPerks:d=!1,cycleFirmware:f=!1,showChallenges:p=!1,showArena:m=!1,showMinute:h=!1,showDev:g=!1,attention:_={},themeMode:v,darkWeb:y=!1,onClearanceChange:b})=>{let x=t??[{id:`foundry`,ariaLabel:`open byte foundry`,icon:`🔥`,label:`Foundry`,title:`Byte Foundry — Data Stream and Storage`},c&&{id:`boosters`,ariaLabel:`open power`,icon:`⚡`,label:`Power`,title:`Power — Cells, charge chain, Boost`},s&&{id:`game`,ariaLabel:`open byte factory`,icon:`🏭`,label:`Factory`,title:`Byte Factory — buy and produce`},l&&{id:`compute`,ariaLabel:`open compute`,icon:`🖥`,label:`Compute`,title:`Compute — PP Flops tiers boost Factory production`},u&&{id:`hyperscale`,ariaLabel:`open hyperscale`,icon:`☁`,label:`Hyperscale`},d&&{id:`perks`,ariaLabel:`open upgrades`,icon:`🔧`,label:`Upgrades`,title:`Firmware Upgrades — automation and prestige upgrades`},p&&{id:`challenges`,ariaLabel:`open challenges`,icon:`🏁`,label:`Challenges`,title:`Challenges — Factory challenges`},m&&{id:`arena`,ariaLabel:`open sprints`,icon:`🏆`,label:`Sprints`,title:`Daily, Weekly and Monthly Sprints`},{id:`progress`,ariaLabel:`open progress`,icon:`🏅`,label:`Progress`,title:`Achievements and milestones`},{id:`stats`,ariaLabel:`open stats`,icon:`📊`,label:`Stats`,title:`Game statistics`},h&&{id:`minute`,ariaLabel:`open Min It`,icon:`🏟️`,label:`Arena`,title:`Min It`,prominent:!0}].filter(Boolean),S=t=>t.id===e&&((t.pages?.length??0)>1||t.id===`perks`&&f),C=e=>_7(_,e.pages?.map(e=>e.id)??[e.id]),w=(0,U.useRef)(null),T=(0,U.useRef)(null),E=(0,U.useRef)(null),{visible:D,clearance:O}=VS({accent:vn().color.accent,dark:y||v===`dark`,darkWeb:y,items:x.map(t=>{let{level:n,weight:r}=C(t);return{id:t.id,label:t.label,accessibilityLabel:t.ariaLabel,canCycle:S(t),active:e===t.id,attention:n||``,attentionWeight:r}})},e=>{Array.from(T.current?.querySelectorAll(`[data-nav-id]`)??[]).find(t=>t.dataset.navId===e)?.click()},!i);return(0,U.useLayoutEffect)(()=>{if(i||!b)return;if(D){b(O==null?`calc(74px + env(safe-area-inset-bottom))`:`${O}px`);return}let e=E.current,t=()=>b(`${e.getBoundingClientRect().height+(parseFloat(getComputedStyle(e).bottom)||0)}px`);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e,{box:`border-box`}),()=>n.disconnect()},[i,D,O,b]),(0,U.useEffect)(()=>{let e=T.current,t=w.current;if(!e||!t)return;let n=()=>{let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();i?r.top<n.top?e.scrollTop+=r.top-n.top:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom):r.left<n.left?e.scrollLeft+=r.left-n.left:r.right>n.right&&(e.scrollLeft+=r.right-n.right)};if(n(),typeof ResizeObserver>`u`)return;let r=new ResizeObserver(n);return r.observe(e),()=>r.disconnect()},[e,c,l,u,s,d,p,m,g,i]),(0,q.jsxs)(kS,{ref:E,"data-grouped":t?``:void 0,$nativeVisible:!i&&D,"aria-label":`main navigation`,"data-platform":d0.getPlatform(),"data-rail":i?o?`labels`:`icons`:void 0,"data-rail-side":i?a:void 0,children:[(0,q.jsx)(AS,{ref:T,children:x.map(t=>{let r=e===t.id,i=t.label.length>9,{level:a,weight:o}=C(t),s=o?o===1?a===`high`?`Important action available`:`Action available`:a===`high`?`Multiple actions, including an important action`:`Multiple actions available`:``,c=[S(t)&&`Activate again to switch views`,s].filter(Boolean).join(`. `);return(0,q.jsxs)(jS,{"data-nav-id":t.id,ref:r?w:void 0,"aria-current":r?`page`:void 0,"aria-label":t.ariaLabel,"aria-description":c||void 0,$active:r,$longLabel:i,$prominent:t.prominent,onClick:()=>{r&&!S(t)&&z0(),n(t.id)},title:t.title,type:`button`,children:[a&&(0,q.jsx)(w7,{"data-attention-level":a,"data-attention-weight":o,$dark:y||v===`dark`,$emphasis:a,$weight:o,"aria-label":a===`high`?`important action available`:`action available`}),(0,q.jsx)(MS,{$active:r,"aria-hidden":`true`,children:t.icon}),(0,q.jsx)(NS,{$long:i,children:t.label})]},t.id)})}),i&&(0,q.jsx)(IS,{rail:!0,currentPage:e,onNavigate:r,showDev:g})]})},US=`var(--app-main-nav-height, calc(${DS} + env(safe-area-inset-bottom)))`,WS=G.div`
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
`,GS=G.div`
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
`,KS=e=>{let t=e.eons?.balance??0,n=(e.era?.count??0)>=1||t>0,r=e.purge?.points??0,i=n||(e.purge?.count??0)>=1||r>0,a={id:`pp`,label:`Purge Points`,unit:`PP`,amount:r};return n?[a,{id:`kernels`,label:`Kernels`,unit:`⏻`,amount:t}]:[{id:`bytes`,label:`Factory Bytes`,unit:`B`,amount:Math.floor((e.resources?.base??0)/8)},...i?[a]:[]]};function qS({state:e,shoulders:t}){return t?(0,q.jsx)(WS,{"aria-label":`Currency balances`,role:`group`,$gap:t.gap,$height:t.height,children:KS(e).map(({id:e,label:n,unit:r,amount:i},a)=>{let o=X(i),s=o.replace(/\.\d+e/,`e`);return(0,q.jsxs)(GS,{"aria-label":`${n}: ${o}`,role:`group`,$right:a===1,$points:e===`pp`,$gap:t.gap,children:[(0,q.jsxs)(`span`,{"aria-hidden":`true`,className:`full`,children:[o,` `,r]}),(0,q.jsxs)(`span`,{"aria-hidden":`true`,className:`compact`,children:[s,(0,q.jsx)(`br`,{}),r]})]},e)})}):null}var JS=({native:e,insetTop:t,width:n=0,height:r=1,screenShortSide:i=0})=>!e||!(t>=20)||i>500||n>=r?null:{height:t,gap:t>=51?140:215},YS=e=>{if(!e?.body)return null;let t=e.createElement(`div`);return t.setAttribute(`aria-hidden`,`true`),t.style.cssText=`position:fixed;top:0;left:0;width:0;visibility:hidden;pointer-events:none;height:env(safe-area-inset-top, 0px)`,e.body.appendChild(t),t},XS=e=>{let t=e?.getBoundingClientRect().height;return Number.isFinite(t)?t:0},ZS=(e=globalThis.document)=>{let t=YS(e),n=XS(t);return t?.remove(),n},QS=(e,t)=>JS({native:e,insetTop:e?t():0,width:window.innerWidth,height:window.innerHeight,screenShortSide:Math.min(window.screen?.width??0,window.screen?.height??0)}),$S=({native:e=d0.isNativePlatform(),measure:t=ZS}={})=>{let[n,r]=(0,U.useState)(()=>QS(e,t));return(0,U.useEffect)(()=>{if(!e)return;let n=t===ZS?YS(document):null,i=n?()=>XS(n):t,a=()=>{let t=QS(e,i);r(e=>e?.height===t?.height&&e?.gap===t?.gap?e:t)},o=0,s=()=>{a(),cancelAnimationFrame(o),o=requestAnimationFrame(a)},c=n&&typeof ResizeObserver<`u`?new ResizeObserver(a):null;return c?.observe(n),a(),window.addEventListener(`resize`,s),window.addEventListener(`orientationchange`,s),document.addEventListener(`visibilitychange`,s),()=>{c?.disconnect(),n?.remove(),document.removeEventListener(`visibilitychange`,s),cancelAnimationFrame(o),window.removeEventListener(`resize`,s),window.removeEventListener(`orientationchange`,s)}},[e,t]),n},eC=e=>{for(let t=e.parentElement;t&&t!==document.body;t=t.parentElement){let{overflowY:e}=getComputedStyle(t);if((e===`auto`||e===`scroll`)&&t.scrollHeight>t.clientHeight)return t}return null},tC=(e,t,n=0)=>{let r=eC(e),i=r?r.getBoundingClientRect().top:0,a=r?r.scrollTop:window.scrollY,o=e.getBoundingClientRect().bottom+1,s=t?t.getBoundingClientRect().top-n:o,c=Math.max(0,Math.ceil(a+Math.max(o,s)-i));(r??window).scrollTo({top:c,behavior:`instant`})},nC=e=>{e&&(eC(e)??window).scrollTo({top:0,behavior:`instant`})},rC=G.div`
  display: flow-root;
  min-width: 0;
  position: relative;

  &[data-sliding] {
    clip-path: inset(0);
  }
`,iC=G.div`
  display: flow-root;
  min-width: 0;
`,aC=G.div`
  background: ${e=>e.$darkWeb?f9:e.theme.color.page};
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  position: absolute;
  visibility: hidden;

  [data-sliding] > & {
    visibility: visible;
  }
`,oC=G.span`
  display: block;
  left: 0;
  pointer-events: none;
  position: absolute;
  text-align: center;
  top: 0;
  z-index: 1;

  &[hidden] { display: none; }
`,sC=G(oC)`
  border-radius: 50%;
`,cC=({swipe:e,renderPreview:t,children:n})=>{let[r]=(0,U.useState)(()=>typeof document>`u`?null:document.createElement(`div`)),i=(0,U.useEffectEvent)(()=>e.previewReady?.());return(0,U.useLayoutEffect)(()=>{let t=e.incoming.current;if(!r||!t||!e.preview)return;let n=()=>{let e=r.firstElementChild;if(!e?.querySelector(`[data-swipe-preview-ready]`))return!1;let n=e.cloneNode(!0);return n.style.removeProperty(`display`),n.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`)),n.querySelectorAll(`dialog, [role="dialog"], [role="alertdialog"]`).forEach(e=>e.remove()),n.querySelectorAll(`[autofocus]`).forEach(e=>e.removeAttribute(`autofocus`)),t.replaceChildren(n),i(),!0},a=new MutationObserver(()=>{n()&&a.disconnect()});return n()||a.observe(r,{subtree:!0,childList:!0}),()=>{a.disconnect(),t.replaceChildren()}},[r,e.preview,e.incoming]),(0,q.jsxs)(rC,{ref:e.stage,"data-swipe-stage":``,children:[(0,q.jsx)(iC,{ref:e.outgoing,children:n}),(0,q.jsx)(aC,{$darkWeb:e.preview===`darkweb`,ref:e.incoming,"aria-hidden":`true`,inert:!0,"data-swipe-preview":``}),(0,q.jsx)(oC,{ref:e.flyingIcon,"aria-hidden":`true`,"data-swipe-icon-flight":``,hidden:!0}),(0,q.jsx)(sC,{ref:e.flyingAttention,"aria-hidden":`true`,"data-swipe-attention-flight":``,hidden:!0}),e.preview&&r&&(0,T0.createPortal)((0,q.jsx)(U.Activity,{mode:`hidden`,children:(0,q.jsx)(iC,{children:t(e.preview)},e.preview)}),r)]})},lC=G.div`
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
`,uC=G.span`
  background: ${e=>e.$current?e.theme.color.text:e.theme.color.textMuted};
  border-radius: 50%;
  height: 5px;
  opacity: ${e=>e.$current?1:.5};
  width: 5px;
`,dC=({swipe:e,inset:t})=>e.enabled&&(0,q.jsx)(lC,{ref:e.indicator,"aria-hidden":`true`,"data-page-indicator":``,$inset:t,children:e.views.map(t=>(0,q.jsx)(uC,{$current:t.id===e.active,"data-current":t.id===e.active?``:void 0},t.id))}),fC=(e,t,n)=>e+(t-e)*n,pC=({stage:e,outgoing:t,incoming:n,element:r,attentionElement:i,x:a,width:o,direction:s})=>{let c=s>0?`next`:`previous`,l=t.querySelector(`[data-page-neighbor="${c}"]`),u=l?.querySelector(`[data-page-neighbor-icon]`),d=n.querySelector(`[data-page-title-icon]`);if(!u||!d||u.textContent!==d.textContent||!r)return null;let f=e.getBoundingClientRect(),p=u.getBoundingClientRect(),m=d.getBoundingClientRect(),h=window.visualViewport,g=h?.offsetTop??0,_=g+(h?.height??window.innerHeight);if(!p.width||!m.width||p.bottom<=g||p.top>=_||m.bottom<=g||m.top>=_)return null;let v=getComputedStyle(u),y=getComputedStyle(d),b={x:p.left-f.left+p.width/2-a,y:p.top-f.top+p.height/2},x={x:m.left-f.left+m.width/2-a-o*s,y:m.top-f.top+m.height/2},S=-a*s/o,C=parseFloat(y.fontSize)/parseFloat(v.fontSize);if(!Number.isFinite(C)||C<=0)return null;let w=Number(v.opacity),T=Number(y.opacity),E=e=>{let t=-e*s/o;return t>=S?S===1?1:(t-S)/(1-S):0},D=e=>{let t=E(e),n=-e*s/o>=S?fC(b.x+a,x.x,t):b.x+e,r=fC(b.y,x.y,t);return{transform:`translate3d(${n-p.width/2}px, ${r-p.height/2}px, 0) scale(${fC(1,C,t)})`,opacity:fC(w,T,t)}},O=mC({source:l.querySelector(`[data-nav-attention]`),target:d.closest(`[data-page-title-glyph]`)?.querySelector(`[data-nav-attention]`),element:i,room:f,x:a,width:o,direction:s,progressAt:E});return r.textContent=u.textContent,Object.assign(r.style,{fontFamily:v.fontFamily,fontSize:v.fontSize,fontWeight:v.fontWeight,lineHeight:v.lineHeight,color:v.color,width:`${p.width}px`,height:`${p.height}px`,...D(a)}),r.hidden=!1,u.setAttribute(`data-swipe-icon-hidden`,``),d.setAttribute(`data-swipe-icon-hidden`,``),{track:e=>{Object.assign(r.style,D(e)),O?.track(e)},settle:(e,t,n)=>[r.animate([D(e),D(t)],n),...O?[O.settle(e,t,n)]:[]],clear:()=>{O?.clear(),r.hidden=!0,r.textContent=``,r.removeAttribute(`style`),u.removeAttribute(`data-swipe-icon-hidden`),d.removeAttribute(`data-swipe-icon-hidden`)}}};function mC({source:e,target:t,element:n,room:r,x:i,width:a,direction:o,progressAt:s}){if(!e||!t||!n)return null;let c=e.getBoundingClientRect(),l=t.getBoundingClientRect();if(!c.width||!l.width)return null;let u=getComputedStyle(e),d=getComputedStyle(t),f=c.left-r.left+c.width/2,p=c.top-r.top+c.height/2,m=l.left-r.left+l.width/2-i-a*o,h=l.top-r.top+l.height/2,g=u.backgroundColor,_=d.backgroundColor,v=u.boxShadow,y=d.boxShadow,b=Number(u.opacity),x=Number(d.opacity),S=e=>{let t=s(e),n=-e*o/a<-i*o/a?f+e-i:fC(f,m,t),r=fC(p,h,t);return{transform:`translate3d(${n-c.width/2}px, ${r-c.height/2}px, 0) scale(${fC(1,l.width/c.width,t)})`,backgroundColor:t<=0?g:t>=1?_:`color-mix(in srgb, ${g} ${100*(1-t)}%, ${_})`,boxShadow:t<.5?v:y,opacity:fC(b,x,t)}};return Object.assign(n.style,{width:`${c.width}px`,height:`${c.height}px`,...S(i)}),n.hidden=!1,e.setAttribute(`data-swipe-attention-hidden`,``),t.setAttribute(`data-swipe-attention-hidden`,``),{track:e=>Object.assign(n.style,S(e)),settle:(e,t,r)=>n.animate([S(e),S(t)],r),clear:()=>{n.hidden=!0,n.removeAttribute(`style`),e.removeAttribute(`data-swipe-attention-hidden`),t.removeAttribute(`data-swipe-attention-hidden`)}}}var hC=1e3,gC=1450,_C,vC,yC=e=>{clearTimeout(e?.webTimer),clearTimeout(e?.nativeTimer)},bC=e=>{if(!_C||e&&e!==_C.owner)return;let t=_C;_C=null,vC?.disconnect(),yC(t),t.element.removeAttribute(`data-visible`),t.native&&xS.hidePageIndicator().catch(()=>{})},xC=(e,t,n,{pageCount:r,pageIndex:i,tracking:a,rail:o,dark:s})=>{if(!t||r<2||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;_C?.owner!==e&&bC(),yC(_C);let{left:c,width:l}=n.getBoundingClientRect(),u=c+l/2;t.style.left=`${u}px`;let d=d0.getPlatform()===`ios`&&d0.isPluginAvailable(`NativeAppNav`),f={owner:e,element:t,native:d};_C=f;let p=performance.now(),m=()=>{if(_C!==f)return;f.native=!1,clearTimeout(f.nativeTimer);let n=hC-(performance.now()-p);(a||n>0)&&t.setAttribute(`data-visible`,``),a||(f.webTimer=setTimeout(()=>bC(e),Math.max(0,n)))};d?(xS.showPageIndicator({pageCount:r,pageIndex:i,tracking:a,centerX:u,dark:s,...o||n.closest(`[data-pane]`)?{bottomInset:12}:{}}).then(()=>{_C===f&&t.removeAttribute(`data-visible`)},m),a||(f.nativeTimer=setTimeout(()=>{f.native=!1,bC(e)},gC))):m(),vC?.disconnect(),vC=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes].some(e=>e instanceof Element&&(e.matches(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||e.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))))&&document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)&&bC(e)}),vC.observe(document.body,{childList:!0,subtree:!0,attributeFilter:[`open`,`aria-modal`,`data-nav-overlay`]})},SC=`[data-swipe-views]`,CC=`[data-view-scrollport]`,wC=`a,button,input,select,textarea,label,summary,[contenteditable]:not([contenteditable="false"]),[draggable="true"],[role="button"],[role="link"],[role="slider"],[role="switch"],[role="separator"],[role="tablist"],[role="dialog"],[role="alertdialog"],dialog,[data-no-view-swipe]`,TC=12,EC=52,DC=1.4,OC=700,kC=24,AC=180,jC=()=>window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,MC=e=>`translate3d(${e}px, 0, 0)`,NC=(e,t,n)=>{let r=e?.findIndex(e=>e.id===t)??-1;return r===-1?void 0:e[r+n]},PC=(e,t)=>{for(let n=e;n&&n!==t;n=n.parentElement){if(n.scrollWidth-n.clientWidth<2)continue;let e=window.getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`||e===`overlay`)return!0}return!1},FC=(e,t,n,{blocked:r,inner:i,rail:a,dark:o}={})=>{let s=(0,U.useRef)(null),c=(0,U.useRef)(null),l=(0,U.useRef)(null),u=(0,U.useRef)(null),d=(0,U.useRef)(null),f=(0,U.useRef)(null),p=(0,U.useRef)(null),m=(0,U.useRef)(null),h=(0,U.useRef)(null),[g,_]=(0,U.useState)(null),[v,y]=(0,U.useState)(null),b=(0,U.useRef)(null),x=!!(n&&e?.length>1&&e.some(e=>e.id===t)),S=x&&!r,C=(0,U.useEffectEvent)(()=>({views:e,active:t})),w=n=>{let r=s.current;r&&S&&xC(s,d.current,r,{pageCount:e.length,pageIndex:e.findIndex(e=>e.id===t),tracking:n,rail:a,dark:o})},T=(0,U.useEffectEvent)(w),E=()=>{let e=b.current;b.current=null,e?.stopWaiting?.(),e?.animations?.forEach(e=>e.cancel()),e?.iconFlight?.clear(),c.current?.removeAttribute(`data-sliding`),l.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`top`),_(null)},D=(0,U.useEffectEvent)(E),O=(0,U.useEffectEvent)(()=>{v&&v.id!==t&&y(null)}),k=S?e.map(e=>e.id).join(`|`):``;(0,U.useLayoutEffect)(()=>{if(D(),O(),!S){bC(s);return}if(h.current===t){let e=s.current?.closest(CC),t=i?Math.max(0,(c.current?.getBoundingClientRect().top??0)-(e?.getBoundingClientRect().top??0)+(e?.scrollTop??window.scrollY)):0;(e?.scrollTop??window.scrollY)>t&&(e??window).scrollTo({top:t,behavior:`instant`})}h.current=null;let e=m.current,n=e===null;m.current={active:t,viewOrder:k},e?.active===t&&e.viewOrder===k||n&&i&&s.current?.parentElement?.closest(SC)||T(!1)},[t,S,k,i]),(0,U.useLayoutEffect)(()=>()=>{b.current?.stopWaiting?.(),b.current?.animations?.forEach(e=>e.cancel()),b.current?.iconFlight?.clear(),b.current=null,bC(s)},[]);let A=(e,t)=>{let n=c.current,r=n?.getBoundingClientRect().width;if(!r||!u.current||jC()||typeof l.current?.animate!=`function`)return null;let i=s.current?.closest(CC)?.getBoundingClientRect().top??0,a={next:e,width:r,x:0,direction:t};return b.current=a,u.current.style.top=`${Math.max(0,i-n.getBoundingClientRect().top)}px`,u.current.style.transform=MC(r*t),n.setAttribute(`data-sliding`,``),_(e),a},j=()=>{let e=b.current;!e||e.animations||e.iconFlight||(e.iconFlight=pC({stage:c.current,outgoing:l.current,incoming:u.current,element:f.current,attentionElement:p.current,x:e.x,width:e.width,direction:e.direction}))};function M(e,t,r=null){let i=b.current,a=()=>{e?(0,T0.flushSync)(()=>{h.current=t,y(r&&document.activeElement===r?{id:t,source:r}:null),E(),n(t)}):(E(),w(!1))};if(!i||jC()||!u.current?.firstElementChild){a();return}let{width:o,x:c,direction:d}=i,f=e?-o*d:0;if(c===f){a();return}let p={duration:Math.min(190,105+85*Math.abs(f-c)/o),easing:`cubic-bezier(.22,.75,.28,1)`,fill:`forwards`};i.animations=[l.current.animate([{transform:MC(c)},{transform:MC(f)}],p),u.current.animate([{transform:MC(c+o*d)},{transform:MC(f+o*d)}],p)],i.iconFlight&&i.animations.push(...i.iconFlight.settle(c,f,p)),i.animations[0].finished.then(()=>{b.current===i&&(document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),bC(s)):a())}).catch(()=>{})}let N=(0,U.useEffectEvent)(A),P=(0,U.useEffectEvent)((e,t)=>M(e,t));return(0,U.useEffect)(()=>{let e=s.current;if(!S||!e)return;let t=null;function n(n){if(t&&a(),t=null,b.current||n.touches.length!==1||n.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let r=n.target;if(!(r instanceof Element)||r.closest(SC)!==e||r.closest(wC)||PC(r,e))return;let i=n.touches[0],o=window.visualViewport;if((o?.scale??1)>1.01)return;let s=o?.offsetLeft??0,c=s+(o?.width??window.innerWidth);i.clientX-s<kC||c-i.clientX<kC||window.getSelection()?.isCollapsed!==!1&&(t={x:i.clientX,y:i.clientY,id:i.identifier,at:n.timeStamp,active:C().active,direction:0})}function r(e){if(!t)return;let n=e.touches[0],r=C();if(e.touches.length!==1||n.identifier!==t.id||!t.direction&&e.timeStamp-t.at>OC||r.active!==t.active||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)){a();return}let i=n.clientX-t.x,o=n.clientY-t.y;if(!t.direction){if(Math.max(Math.abs(i),Math.abs(o))<TC)return;if(Math.abs(i)<Math.abs(o)*DC){t=null;return}let e=i<0?1:-1,n=NC(r.views,r.active,e)?.id;if(!n){t=null;return}t.direction=e,N(n,e),T(!0)}if(b.current){let{width:e,direction:t}=b.current,n=Math.min(e,Math.max(0,-i*t))*-t;b.current.x=n,b.current.iconFlight?.track(n),l.current.style.transform=MC(n),u.current.style.transform=MC(n+e*t)}e.cancelable&&e.preventDefault()}function i(e){let n=t;if(t=null,!n?.direction)return;let r=Array.from(e.changedTouches).find(e=>e.identifier===n.id),i=C();if(!r||i.active!==n.active||e.touches.length!==0||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||window.getSelection()?.isCollapsed===!1){P(!1);return}let a=(n.x-r.clientX)*n.direction,o=Math.abs(r.clientY-n.y),s=NC(i.views,i.active,n.direction)?.id;a<EC||a<o*DC||!s?P(!1):(e.cancelable&&e.preventDefault(),P(!0,s))}function a(){t?.direction&&P(!1),t=null}function o(){t=null,D(),bC(s)}return e.addEventListener(`touchstart`,n,{passive:!0}),e.addEventListener(`touchmove`,r,{passive:!1}),e.addEventListener(`touchend`,i,{passive:!1}),e.addEventListener(`touchcancel`,a,{passive:!0}),window.addEventListener(`resize`,o),window.addEventListener(`blur`,o),document.addEventListener(`visibilitychange`,o),()=>{window.removeEventListener(`resize`,o),window.removeEventListener(`blur`,o),document.removeEventListener(`visibilitychange`,o),e.removeEventListener(`touchstart`,n),e.removeEventListener(`touchmove`,r),e.removeEventListener(`touchend`,i),e.removeEventListener(`touchcancel`,a)}},[S,t,k]),{ref:s,enabled:S,stage:c,outgoing:l,incoming:u,preview:g,indicator:d,views:e,active:t,eligible:x,navigateAdjacent:(n,r)=>{let i=NC(e,t,n)?.id;if(!S||!i||b.current||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let a=A(i,n);if(!a){M(!0,i,r);return}w(!0);let o=()=>{b.current===a&&(a.stopWaiting(),document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),bC(s)):M(!0,i,r))},c=new MutationObserver(()=>{u.current?.firstElementChild&&o()});c.observe(u.current,{childList:!0});let l=setTimeout(o,AC);a.stopWaiting=()=>{c.disconnect(),clearTimeout(l)}},flyingIcon:f,flyingAttention:p,previewReady:j,keyboardLanding:v,clearKeyboardLanding:()=>y(null)}},IC={foundry:`Foundry`,boosters:`Power`,compute:`Compute`,hyperscale:`Hyperscale`,game:`Factory`,perks:`Upgrades`,challenges:`Challenges`,arena:`Sprints`,minute:`Min It`,milestones:`Milestones`,achievements:`Achievements`,darkweb:`Dark web`,stats:`Stats`,info:`Manual`,settings:`Settings`,dev:`Dev Mode`},LC={foundry:[`boosters`,`game`],boosters:[`foundry`],game:[`compute`,`boosters`,`foundry`],compute:[`perks`],perks:[`compute`,`game`],challenges:[`game`],arena:[`game`],milestones:[`achievements`],achievements:[`milestones`],darkweb:[`achievements`]},RC=(e,{available:t,gated:n,challengeActive:r})=>{let i=e=>t.has(e)&&(!n||e===`boosters`);return e===`game`&&r&&i(`challenges`)?`challenges`:LC[e]?.find(i)??null},zC=`(horizontal-viewport-segments: 2)`,BC=(e=globalThis.navigator)=>/\biPad\b/i.test(e?.userAgent??``)||(e?.maxTouchPoints??0)>1&&(/^Mac/i.test(e?.platform??``)||/\bMacintosh\b/i.test(e?.userAgent??``)),VC=new Set([`game`,`foundry`,`settings`,`info`,`arena`,`compute`,`hyperscale`,`achievements`,`perks`,`dev`]),HC=(e,t)=>t&&VC.has(e),UC=`tens_nav_side`,WC=[`left`,`right`],GC=()=>{try{return window.localStorage.getItem(UC)===`right`?`right`:`left`}catch{return`left`}},KC=e=>{if(WC.includes(e))try{window.localStorage.setItem(UC,e)}catch{}},qC=(e,t)=>`calc(${e?`5rem`:`56px`} + ${t?`max(env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))`:`env(safe-area-inset-left, 0px)`})`,JC=G.div`
  /* AppLayout transfers a player's explicit scroll offset between the page
     and pane on fold/rotation. Browser scroll anchoring must not rebase it
     on a moving child (the utility strip switches between frame and rail). */
  overflow-anchor: none;
  ${e=>e.$utility&&W`
    --tens-phone-page-top: .375rem;
    --app-utility-height: calc(44px + env(safe-area-inset-top, 0px));
  `}
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&W`
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  `}
  ${e=>e.$foldSingle&&W`
    display: flex;
    flex-direction: column;
    height: 100dvh;
  `}
  ${e=>e.$rail&&W`
    --app-rail-edge: ${e.$railInset};
    --pane-left: ${e.$mirrored||e.$railSide===`left`?`var(--app-rail-edge)`:`env(safe-area-inset-left, 0px)`};
    --pane-right: ${e.$mirrored||e.$railSide===`right`?`var(--app-rail-edge)`:`env(safe-area-inset-right, 0px)`};
    height: 100dvh;
    padding-left: var(--pane-left);
    padding-right: var(--pane-right);

  `}
`,YC=G.div`
  position: fixed;
  top: 0;
  bottom: 0;
  ${e=>e.$right?`right: 0;`:`left: 0;`}
  width: var(--app-rail-edge);
  pointer-events: none;
  ${e=>OS(e.$right)}
`,XC=G.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  ${e=>e.$fold&&W`
    /* Physical viewport segments, not the center of the content minus the rail. */
    --fold-left: env(viewport-segment-right 0 0, 50vw);
    --fold-right: env(viewport-segment-left 1 0, 50vw);
    grid-template-columns: minmax(0, calc(var(--fold-left) - var(--pane-left)))
      max(0px, calc(var(--fold-right) - var(--fold-left))) minmax(0, 1fr);
    > [data-pane="side"] { grid-column: 3; grid-row: 1; }
  `}
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&W`
    flex: 1;
    min-height: 0;
  `}
`,ZC=G.section`
  ${e=>e.$darkWeb&&W`
    background: ${f9};
    min-height: ${e.$rail?`0`:`100dvh`};
  `}
  ${e=>e.$ordinaryCompanion&&W`
    background: ${e.theme.color.page};
  `}
  min-width: 0;
  --tens-page-indicator-bottom: ${e=>e.$rail?`calc(12px + env(safe-area-inset-bottom))`:`calc(${US} + 8px)`};
  padding-bottom: ${e=>e.$rail?`0`:US};
  ${e=>(e.$rail||e.$foldSingle)&&W`
    overflow: auto;
    overflow-anchor: none;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  `}

  ${e=>e.$swipe&&!e.$center&&W`
    display: flex;
    flex-direction: column;

    > [data-swipe-stage] { flex: 1 0 auto; }
  `}

  ${e=>e.$center&&W`
    display: grid;
    align-content: safe center;
  `}

  ${e=>e.$factoryFlipped&&W`
    height: ${e.$rail?`100%`:`calc(100dvh - var(--app-main-nav-height, calc(4.25rem + env(safe-area-inset-bottom))) - var(--app-utility-height, 0px))`};
    overflow: auto;
    overscroll-behavior: contain;
    transform: rotate(180deg);
  `}

  /* Keep viewport-fixed game dialogs global. Use container queries for page density only. */
  container: game-pane / inline-size;

`,QC=({rail:e,foldSingle:t,railSide:n=`left`,railInset:r,mirrored:i,primary:a,centerPrimary:o,secondary:s,renderPage:c,factoryFlipped:l,navigation:u,utilityNavigation:d,banner:f,navClearance:p,swipeViews:m,onSwipeView:h,swipeBlocked:g,attention:_={}})=>{let v=vn(),y=FC(m,a,h,{blocked:g,rail:e,dark:a===`darkweb`||v.mode===`dark`}),{ref:b,enabled:x}=y,S=(0,U.useRef)(0),C=e||t,w=(0,U.useRef)(C),T=(0,U.useRef)(0);(0,U.useLayoutEffect)(()=>{let e=b.current,t=C?e:window,n=!1,r=null;if(w.current!==C){let t=S.current,i=T.current,a=()=>{C?e.scrollTop=t:window.scrollTo(0,t)};n=!0,a(),r=requestAnimationFrame(()=>{T.current===i&&a(),S.current=C?e.scrollTop:window.scrollY,n=!1}),w.current=C}let i=()=>{n||(S.current=C?e.scrollTop:window.scrollY)};return t.addEventListener(`scroll`,i,{passive:!0}),()=>{t.removeEventListener(`scroll`,i),r!==null&&cancelAnimationFrame(r)}},[C]);let E=(0,U.useRef)(a);(0,U.useLayoutEffect)(()=>{let e=E.current!==a,t=CS.some(e=>e.id===a||e.id===E.current);E.current=a,e&&t&&(C&&b.current?b.current.scrollTop=0:window.scrollY&&window.scrollTo(0,0),S.current=0,T.current+=1)},[a,C]);let D=!!s,O=D?{"--pane-right":`calc(100vw - var(--fold-left))`}:void 0,k=D?{"--pane-left":`var(--fold-right)`}:void 0,A=(e,t=!1)=>{let n=m?.findIndex(t=>t.id===e)??-1,r=_[e],i=x&&!D&&n>=0?{currentAttention:r,previousAttention:_7(_,m.slice(0,n).map(e=>e.id)),nextAttention:_7(_,m.slice(n+1).map(e=>e.id)),previous:NC(m,e,-1),next:NC(m,e,1),onNavigate:t?void 0:y.navigateAdjacent,focusSource:!t&&y.keyboardLanding?.id===e?y.keyboardLanding.source:null,clearFocus:y.clearKeyboardLanding}:r?.level?{currentAttention:r}:null;return(0,q.jsx)(K7.Provider,{value:i,children:c(e,!0,t)})};return(0,q.jsxs)(JC,{$utility:!!d,$rail:e,$foldSingle:t,$railSide:n,$railInset:r,$mirrored:i,$centerPrimary:o,$swipe:y.eligible,style:!e&&p?{"--app-main-nav-height":p}:void 0,children:[d,f,(0,q.jsxs)(XC,{$rail:e,$foldSingle:t,$centerPrimary:o,$swipe:y.eligible,$fold:D,children:[(0,q.jsxs)(ZC,{"data-factory-inverted":l&&a===`game`?``:void 0,$factoryFlipped:l&&a===`game`,ref:b,$foldSingle:t,"data-swipe-views":x?!0:void 0,$darkWeb:a===`darkweb`,$rail:e,$swipe:y.eligible,$center:o,"aria-label":e?`Primary: ${IC[a]}`:void 0,"data-pane":e?`primary`:void 0,"data-view-scrollport":C?``:void 0,style:O,children:[(0,q.jsx)(cC,{swipe:y,renderPreview:e=>A(e,!0),children:A(a)}),(0,q.jsx)(dC,{swipe:y,inset:`var(--tens-page-indicator-bottom)`})]}),D&&(0,q.jsx)(ZC,{"data-factory-inverted":l&&s===`game`?``:void 0,$factoryFlipped:l&&s===`game`,$rail:!0,$darkWeb:s===`darkweb`,$ordinaryCompanion:a===`darkweb`&&s!==`darkweb`,"aria-label":`Side: ${IC[s]}`,"data-pane":`side`,"data-view-scrollport":!0,style:k,children:c(s,!1)})]}),e&&i&&(0,q.jsx)(YC,{"aria-hidden":`true`,$right:n===`left`,theme:a===`darkweb`?p9(v):v}),u]})};function $C({strictDisplay:e,displayUpsideDown:t,deviceUpsideDown:n}){return t||!e&&n}function ew({screen:e,orientation:t}=window){let n=e?.orientation?.type;return n?n===`portrait-secondary`:Math.abs(t)===180}function tw({beta:e,gamma:t}){return!Number.isFinite(e)||!Number.isFinite(t)?null:Math.sin(e*Math.PI/180)<=-Math.sqrt(3)/2}function nw({userAgent:e=``,platform:t=``,maxTouchPoints:n=0}){return/iPad/i.test(e)||t===`MacIntel`&&n>1}var rw=d0.getPlatform()===`ios`?f0(`FactoryOrientation`):null;function iw({visible:e,epoch:t,earned:n,onEarn:r}){let[i,a]=(0,U.useState)(!1),[o,s]=(0,U.useState)(null),c=(0,U.useRef)(null),l=(0,U.useRef)(!1),u=(0,U.useRef)({earned:n,onEarn:r});return(0,U.useLayoutEffect)(()=>{u.current={earned:n,onEarn:r}},[n,r]),(0,U.useLayoutEffect)(()=>{if(a(!1),s(null),!e)return;let t=!1,n=!1,r=null,i=null,o=!1,d=!1,f=!1,p=!1,m=l.current||nw(navigator),h,g,_=!1,v,y=navigator.maxTouchPoints>0&&/Android|iPhone|iPod|Mobile/i.test(navigator.userAgent),b=()=>document.visibilityState!==`hidden`,x=()=>{r=null,i=null},S=e=>{x(),o=e,a(e),C()},C=()=>{if(n||u.current.earned||!b())return x();let e=performance.now(),t=!rw&&ew();t&&(l.current=m=!0);let a=h&&e-g<=750,s=$C(rw?{strictDisplay:h?.strictDisplay??!0,displayUpsideDown:a&&h.displayUpsideDown,deviceUpsideDown:a&&h.deviceUpsideDown}:{strictDisplay:m,displayUpsideDown:t,deviceUpsideDown:_})?`real`:o?`simulated`:null;if(!s)return x();i!==s&&(i=s,r=e),e-r>=1e4&&(n=!0,u.current.onEarn())},w=()=>{s(rw?h&&!h.strictDisplay&&!h.motionAvailable?`flip`:null:m?null:!y||f?`flip`:d?null:`check`)},T=()=>{let e=m;C(),!e&&m&&(o&&S(!1),w())},E=e=>{if(!b())return;let t=tw(e);t!==null&&(d||(d=!0,f=!1,p=!1,clearTimeout(v),y&&o&&S(!1),w()),_=t,C())};c.current=async()=>{if(!(t||!b()||(rw?!h||h.strictDisplay||h.motionAvailable:m))){if(rw||!y||f)return S(!o);if(!(d||p)){p=!0;try{let e=window.DeviceOrientationEvent,n=typeof e==`function`&&(typeof e.requestPermission!=`function`||await e.requestPermission()===`granted`);if(t||!b()){p=!1;return}if(n&&!d){v=setTimeout(()=>{p=!1,!d&&b()&&(f=!0,S(!0)),w()},1200);return}n||(f=!0,S(!0))}catch{!t&&b()&&(f=!0,S(!0))}p=!1,t||w()}}};let D=e=>{e.key===`Escape`&&o&&!e.defaultPrevented&&(e.preventDefault(),S(!1))},O=()=>{x(),g=void 0,_=!1,!b()&&o&&S(!1)},k=()=>{x(),g=void 0,_=!1,o&&S(!1)};document.addEventListener(`visibilitychange`,O),window.addEventListener(`pagehide`,k),window.addEventListener(`keydown`,D),window.addEventListener(`deviceorientation`,E),window.addEventListener(`orientationchange`,T);let A=window.screen?.orientation;A?.addEventListener?.(`change`,T);let j=!1,M=async()=>{if(!b())return x();if(!rw)return T();if(!(h&&(n||u.current.earned))){if(j)return C();j=!0;try{let e=await rw.read();if(t||!b())return;let n=performance.now();(g===void 0||n-g>750)&&x();let r=!h||e.strictDisplay!==h.strictDisplay||e.motionAvailable!==h.motionAvailable;h=e,g=n,r&&(o&&(e.strictDisplay||e.motionAvailable)&&S(!1),w()),C()}catch{x()}finally{j=!1}}};w(),M();let N=setInterval(M,200);return()=>{t=!0,c.current=null,clearInterval(N),clearTimeout(v),document.removeEventListener(`visibilitychange`,O),window.removeEventListener(`pagehide`,k),window.removeEventListener(`keydown`,D),window.removeEventListener(`deviceorientation`,E),window.removeEventListener(`orientationchange`,T),A?.removeEventListener?.(`change`,T),rw&&rw.stop().catch(()=>{})}},[e,t]),{flipped:e&&i,control:e?o:null,toggle:()=>c.current?.()}}var aw=`tens_daily_thought`,ow=[`I tried to tell a joke about compression. Long story short.`,`The cloud leaked. Now it’s called rain.`,`Binary jokes have two outcomes: you get them, or you don’t.`,`I asked the server for a joke. It said it was all out of requests.`,`I told the disk a secret. It promised to keep it under wraps and over writes.`,`A bit walked into a bar. It ordered a byte to eat.`,`I told my computer it needed a break. It opened another tab.`,`I bought a used keyboard. The previous owner left no space.`,`The calculator broke up with its partner. Things just didn’t add up.`,`I would make a DNS joke, but it might take a while to resolve.`,`The programmer went camping to get away from all the bugs.`,`My clock has been putting in extra hours. It’s about time.`,`The router tried stand-up. It lost the room when the connection dropped.`,`My backup has my back. It’s the only file I trust behind me.`,`My monitor and I see things differently. It has a better resolution.`,`The easiest way to talk to a computer is bit by bit.`],sw=e=>Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5,cw=e=>{try{return JSON.parse(e.getItem(aw))}catch{return null}},lw=(e,t=null)=>{try{let n=cw(t??window.localStorage);return n?.day===e&&typeof n.thought==`string`?n.thought:null}catch{return null}},uw=(e,t=null)=>{try{t??=window.localStorage;let n=cw(t);if(Number.isInteger(n?.day)&&n.day>=e)return null;let r=((Number.isInteger(n?.index)&&n.index>=0?n.index:-1)+1)%ow.length,i=ow[r];return t.setItem(aw,JSON.stringify({day:e,index:r,thought:i})),i}catch{return null}},dw=({claim:e,skip:t,signal:n,native:r=!1,getLocks:i=()=>navigator.locks})=>{let a=()=>{n.aborted||(r?e():t())};if(!n.aborted){try{let t=i();if(typeof t?.request==`function`)return t.request(aw,{signal:n},()=>{n.aborted||e()}).catch(a)}catch{}a()}},fw=750,pw=1e4,mw=G.aside`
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
`,hw=G.div`
  flex: 1;
  min-inline-size: 0;
  padding-block: 0.15rem;
`,gw=G.p`
  color: ${e=>e.theme.color.accent};
  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  margin: 0 0 ${e=>e.theme.space.xs};
  text-transform: uppercase;
`,_w=G.p`
  font-size: 0.925rem;
  line-height: 1.35;
  margin: 0;
`,vw=G.button`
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
`,yw=()=>document.visibilityState===`visible`?sw(new Date):null,bw=({eligible:e,bottomClearance:t,rail:n,rightInset:r,reserveMeter:i})=>{let[a,o]=(0,U.useState)(yw),[s,c]=(0,U.useState)(null),[l,u]=(0,U.useState)(null),[d,f]=(0,U.useState)(!1),p=e&&a!==null&&l!==a&&s===null,m=ha(p||!!s);(0,U.useEffect)(()=>{let e=()=>{o(yw()),document.visibilityState!==`visible`&&(c(null),f(!1))};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pageshow`,e)}},[]);let h=(0,U.useEffectEvent)(t=>{e&&yw()===t&&!ma()&&(u(t),c(uw(t)))});(0,U.useEffect)(()=>{if(!p||m)return;let e=new AbortController,t=window.setTimeout(()=>{yw()!==a||ma()||dw({claim:()=>h(a),skip:()=>u(a),signal:e.signal,native:!1})},fw);return()=>{window.clearTimeout(t),e.abort()}},[p,m,a]),(0,U.useEffect)(()=>{if(!s)return;if(!e||m){c(null),f(!1);return}if(d)return;let t=window.setTimeout(()=>c(null),pw);return()=>window.clearTimeout(t)},[s,e,m,d]);let g=!!(s&&e&&!m);return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ua,{"aria-live":`polite`,"aria-atomic":`true`,children:g?`Thought for the day: ${s}`:``}),g&&(0,q.jsxs)(mw,{$bottomClearance:t,$rail:n,$rightInset:r,$reserveMeter:i,"aria-label":`Thought for the day`,"data-daily-thought":!0,children:[(0,q.jsxs)(hw,{children:[(0,q.jsx)(gw,{children:`Thought for the day`}),(0,q.jsx)(_w,{children:s})]}),(0,q.jsx)(vw,{"aria-label":`Dismiss thought for the day`,onFocus:()=>f(!0),onBlur:()=>f(!1),onClick:()=>{f(!1),c(null)},type:`button`,children:`×`})]})]})},xw=`tens_thought_first_session_started`;function Sw(e){let[t]=(0,U.useState)(e),[n,r]=(0,U.useState)(!1),i=(0,U.useRef)(!1);return(0,U.useEffect)(()=>{let e=()=>{let e=document.visibilityState===`visible`;if(e!==i.current&&(i.current=e,e))try{let e=window.localStorage,n=e.getItem(xw)===`1`;n||e.setItem(xw,`1`),(t||n)&&r(!0)}catch{}},n=()=>{i.current=!1};return e(),document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,e)}},[t]),n}var Cw=!1,ww=0,Tw=0,Ew=Date.now(),Dw=e=>{Tw+=Math.max(0,e-Ew),Ew=e},Ow=(e=Date.now())=>(Dw(e),{playing:Cw,revision:ww,activeMs:Tw}),kw=1e4,Aw=400,jw=100,Mw=G.div`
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
  transition: opacity ${Aw}ms ease;
  z-index: 900;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Nw=G(W9).attrs({$raised:!0})`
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
`,Pw=G.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  margin: 0;
`,Fw=G.dl`
  display: grid;
  gap: ${e=>e.theme.space.sm};
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
`,Iw=G.div`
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
`,Lw=G.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`,Rw=G.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 999px;
  height: 0.5rem;
  overflow: hidden;
`,zw=G.div`
  background: ${e=>e.$full?e.theme.color.good:e.theme.color.accent};
  border-radius: inherit;
  height: 100%;
  width: ${e=>e.$percent}%;
`,Bw=G.p`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.md.size};
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  margin: 0;
`,Vw=G.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,Hw=G.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,Uw=G(J)`
  flex-direction: column;
  font-size: 1.05em;
  gap: 0.1rem;
  padding: 0.7em 0.9em;
  width: 100%;
`,Ww=G.span`
  font-size: 0.8em;
  font-weight: 500;
`,Gw=G(J)`
  width: 100%;
`,Kw={busy:`A video is already loading. Try again in a moment.`,load_failed:`No video is available right now. Try again later.`,failed_to_show:`The video couldn’t play. Try again later.`,ads_unavailable:`No video is available right now. Try again later.`},qw=new Set(Object.keys(Kw)),Jw=Math.round(ui*100),Yw=e=>!!(e?.adFree||e?.removeAds),Xw=({offlineProgress:e,dismissOfflineProgress:t,claimOfflineAdReward:n,capRaisable:r=!1,requiredChoice:i=!1,onRewardPending:a,monetization:o=W4()})=>{let s=vn(),[c,l]=(0,U.useState)(null),[u,d]=(0,U.useState)(!1),[f,p]=(0,U.useState)(`unavailable`),[m,h]=(0,U.useState)(!1),[g,_]=(0,U.useState)(null),[v,y]=(0,U.useState)(!1),[b,x]=(0,U.useState)(100),[S,C]=(0,U.useState)(!1),[w,T]=(0,U.useState)(null),E=c!==null,D=(0,U.useRef)(null),O=(0,U.useRef)(null);(0,U.useLayoutEffect)(()=>{},[c]),q9({active:!!e&&!0,modalRef:D,initialFocusRef:O,onEscape:()=>{!i&&!E&&t()}});let k=e?vu(e.elapsedRealSeconds,e.capSeconds):0,A=!!n&&!!e&&!e.rewardClaimed&&k>0,j=A&&(o.adsAvailable&&!S||u);if((0,U.useEffect)(()=>{if(!e||!o.adsAvailable||!o.adsBlockedByConsent)return;let t=!0;return o.adsBlockedByConsent().then(e=>{t&&C(e)}).catch(()=>{}),()=>{t=!1}},[e,o]),(0,U.useEffect)(()=>{if(!A)return;let e=!0,t=0,n=n=>{let r=++t;n&&d(Yw(n)),Yw(n)?p(`owned`):(o.getEntitlements?.().then(n=>{e&&r===t&&d(Yw(n))}).catch(()=>{}),o.adsAvailable&&o.getRemoveAdsOffer&&o.getRemoveAdsOffer().then(n=>{e&&r===t&&p(n)}).catch(()=>{}))},r=o.subscribeEntitlements?.(t=>{e&&n(t)});return n(),()=>{e=!1,r?.()}},[A,o]),(0,U.useEffect)(()=>{if(!e)return;let t=Date.now();_({start:t,end:t+kw}),y(!1),x(100),h(!1),T(null)},[e]),(0,U.useEffect)(()=>{if(E||!e)return;let t=Date.now();_(e=>e&&{start:t,end:t+kw})},[E,e]),(0,U.useEffect)(()=>{if(i||!e||!g||v||E)return;let{start:t,end:n}=g,r=n-t,a=()=>{let e=n-Date.now();e<=0?(x(0),y(!0)):x(Math.round(e/r*100))};a();let o=setInterval(a,jw);return()=>clearInterval(o)},[e,g,v,E,i]),(0,U.useEffect)(()=>{if(i||!v||E)return;let e=setTimeout(t,Aw);return()=>clearTimeout(e)},[v,E,t,i]),!e)return null;let{elapsedRealSeconds:M,effectiveSeconds:N,capSeconds:P,rewardClaimed:F}=e,ee=Number.isFinite(P)&&M>P,te=ee?P:M,I=F||te<=0?100:Math.min(100,Math.round(N/te*100)),L=async()=>{let t=e;y(!1),T(null),l(`video`),a?.(!0);try{let e=await o.showRewarded(`offline_full_speed`);e.rewarded?await n(t):e.reason===`consent_unavailable`?!o.adsBlockedByConsent||await o.adsBlockedByConsent().catch(()=>!1)?C(!0):T(Kw.load_failed):qw.has(e.reason)&&T(Kw[e.reason]??Kw.load_failed)}catch{T(Kw.load_failed)}finally{a?.(!1),l(null)}},R=async()=>{y(!1),h(!1),l(`purchase`);try{let e=await o.purchase(`removeAds`);e.ok&&e.entitlements?.removeAds?(d(!0),p(`owned`)):e.cancelled||h(!0)}catch{h(!0)}finally{l(null)}},ne=e=>{!i&&e.target===e.currentTarget&&!E&&t()},re=i?null:(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`Time until this notice auto-dismisses`,"aria-valuenow":b,"aria-valuemin":0,"aria-valuemax":100});return(0,q.jsx)(Mw,{"data-modal-viewport":!0,"data-nav-overlay":!0,$fading:v,onClick:ne,children:(0,q.jsxs)(Nw,{ref:D,role:`dialog`,"aria-modal":`true`,"aria-label":`offline progress notice`,tabIndex:-1,children:[(0,q.jsx)(Pw,{ref:O,tabIndex:-1,children:`💤 Resumed from sleep`}),(0,q.jsxs)(Fw,{children:[(0,q.jsxs)(Iw,{children:[(0,q.jsx)(`dt`,{children:`Away`}),(0,q.jsx)(`dd`,{children:bu(M)})]}),(0,q.jsxs)(Iw,{children:[(0,q.jsx)(`dt`,{children:i?`Available progress`:`Progress made`}),(0,q.jsx)(`dd`,{children:bu(N)})]})]}),(0,q.jsxs)(Lw,{children:[(0,q.jsx)(Rw,{"aria-label":`Offline progress speed`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":I,role:`meter`,children:(0,q.jsx)(zw,{$full:I>=100,$percent:I})}),(0,q.jsx)(Bw,{children:i?`Ready to catch up at ${I}% speed.`:F?`Caught up at 100% speed with the bonus.`:`Caught up at ${I}% speed.`})]}),ee&&(0,q.jsxs)(Vw,{children:[`Sleep mode covers up to `,bu(P),` away.`,r?` Raise the cap in Upgrades → Prestige.`:``]}),(0,q.jsxs)(Hw,{children:[j&&(0,q.jsxs)(Uw,{"aria-label":u?`Claim 100% speed for your time away, without a video`:`Watch a video for 100% speed on your time away`,disabled:E,onClick:L,title:u?`Claim the bonus without a video. If you leave it, you keep ${Jw}%.`:`Watch a short video for 100% speed. If you leave it, you keep ${Jw}%.`,type:`button`,variant:`primary`,$progress:b,$progressColor:s.color.borderStrong,children:[c===`video`?u?`Claiming…`:`Loading video…`:u?`⚡ Claim 100% speed`:`▶ Watch a video for 100% speed`,!E&&(0,q.jsxs)(Ww,{children:[`+`,bu(k),` more progress · or keep `,Jw,`%`,!1]}),re]}),(i||!j)&&(0,q.jsxs)(Gw,{"aria-label":i?`Continue at ${I}% speed`:`Continue: dismiss offline progress notice`,disabled:E,variant:i&&!j?`primary`:`neutral`,onClick:t,title:i?`Commit the selected offline progress`:`Close this notice`,type:`button`,$progress:b,$progressColor:s.color.textFaint,children:[i?`Continue at ${I}%`:`Continue`,re]}),!i&&j&&f===`available`&&(0,q.jsx)(J,{disabled:E,onClick:R,type:`button`,variant:`ghost`,children:c===`purchase`?`Opening Store…`:`Remove ads`})]}),w&&(0,q.jsx)(Vw,{role:`status`,children:w}),m&&(0,q.jsx)(Vw,{role:`alert`,children:`Couldn’t complete the purchase. Please try again.`})]})})},Zw=G.div`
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
`,Qw=G(W9)`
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
`,$w=G.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,eT=G.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  text-align: left;
`,tT=({onDismiss:e})=>{let t=(0,U.useRef)(null),n=(0,U.useRef)(null),r=(0,U.useId)(),i=(0,U.useId)();return q9({active:!0,modalRef:t,initialFocusRef:n}),(0,q.jsx)(Zw,{ref:t,"data-modal-viewport":!0,role:`dialog`,"aria-modal":`true`,"aria-labelledby":r,"aria-describedby":i,tabIndex:-1,children:(0,q.jsxs)(Qw,{$raised:!0,children:[(0,q.jsx)($w,{id:r,ref:n,tabIndex:-1,children:`Progress not compatible`}),(0,q.jsx)(eT,{id:i,children:`This progress is from an older version of TENS and can no longer be loaded. It has been cleared so you can start fresh from the Byte Foundry.`}),(0,q.jsx)(J,{type:`button`,variant:`prestige`,"aria-label":`Start fresh`,onClick:e,children:`Start fresh`})]})})},nT=`tens_whats_new_seen`,rT=/^\d+\.\d+\.\d+$/,iT=(e=null)=>{try{let t=(e??window.localStorage).getItem(nT);return rT.test(t??``)?t:null}catch{return null}},aT=(e,t=null)=>{try{(t??window.localStorage).setItem(nT,e)}catch{}},oT=(e,t)=>e!=null&&w2(e,t)>=0,sT=(e,{seen:t,current:n,hasPlayed:r})=>oT(t,n)||t==null&&!r?[]:e.filter(e=>w2(e.version,n)<=0&&(t==null?e.version===n:w2(e.version,t)>0)),cT=(e,{itemLimit:t=6,versionLimit:n=3}={})=>{let r=t,i=0,a=[];e.forEach((e,t)=>{let o=[];for(let a of e.sections){if(i+=a.items.length,t>=n||r<=0)continue;let e=a.items.slice(0,r);r-=e.length,e.length&&o.push({...a,items:e})}o.length&&a.push({...e,sections:o})});let o=a.reduce((e,t)=>e+t.sections.reduce((e,t)=>e+t.items.length,0),0);return{entries:a,more:i-o}},lT=()=>V2(()=>import(`./_virtual_tens-changelog-RayvYp1x.js`).then(e=>e.default),[]),uT=12,dT=G.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  inset: 0;
  display: flex;
  justify-content: center;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  z-index: 950;
`,fT=G(W9)`
  gap: ${e=>e.theme.space.lg};
  max-block-size: 100%;
  max-inline-size: 28rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  width: 100%;
`,pT=G.header`
  display: grid;
  flex: none;
  gap: ${e=>e.theme.space.xs};
  text-align: center;
`,mT=G.p`
  color: ${e=>e.theme.color.accent};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.06em;
  margin: 0;
  text-transform: uppercase;
`,hT=G.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,gT=G.div`
  display: grid;
  gap: ${e=>e.theme.space.lg};
  min-block-size: min(4.5rem, 25dvh);
  overflow-y: auto;
  overscroll-behavior: contain;

  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,_T=G.section`
  display: grid;
  gap: ${e=>e.theme.space.sm};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: ${e=>e.theme.space.lg};
  }
`,vT=G.h3`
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
`,yT=G.div`
  display: grid;
  gap: ${e=>e.theme.space.xs};
`,bT=G.h4`
  color: ${e=>e.theme.color[e.$tone]??e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.05em;
  margin: 0;
  text-transform: uppercase;
`,xT=G.ul`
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
`,ST=G.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin: 0;
  text-align: center;
`,CT=G.div`
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};

  > button {
    flex: 1 1 8rem;
    min-width: 0;
  }
`,wT={Added:`accent`,Changed:`info`,Fixed:`good`,Removed:`warn`},TT=e=>{if(!e)return null;let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t.toLocaleDateString(void 0,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})},ET=({entry:e,showHeading:t=!0})=>(0,q.jsxs)(_T,{"aria-label":`Version ${e.version}`,children:[t&&(0,q.jsxs)(vT,{children:[(0,q.jsxs)(`span`,{children:[`Version `,e.version]}),e.date&&(0,q.jsx)(`small`,{children:TT(e.date)})]}),e.sections.map(e=>(0,q.jsxs)(yT,{children:[(0,q.jsx)(bT,{$tone:wT[e.kind],children:e.label}),(0,q.jsx)(xT,{children:e.items.map(e=>(0,q.jsxs)(`li`,{children:[e.text,e.details?.length>0&&(0,q.jsx)(xT,{as:`ul`,children:e.details.map(e=>(0,q.jsx)(`li`,{children:e},e))})]},e.text))})]},e.kind))]}),DT=({loader:e})=>{let[t,n]=(0,U.useState)(null),[r,i]=(0,U.useState)(!1),[a,o]=(0,U.useState)(uT);return(0,U.useEffect)(()=>{let t=!0;return e().then(e=>{t&&n(e)},()=>{t&&i(!0)}),()=>{t=!1}},[e]),r?(0,q.jsx)(ST,{role:`status`,children:`Couldn’t load the changelog. Try again later.`}):t?(0,q.jsxs)(q.Fragment,{children:[t.slice(0,a).map(e=>(0,q.jsx)(ET,{entry:e},e.version)),a<t.length&&(0,q.jsx)(J,{type:`button`,variant:`neutral`,onClick:()=>o(e=>e+uT),children:`Show older updates`})]}):(0,q.jsx)(ST,{role:`status`,children:`Loading…`})},OT=({version:e,entries:t=[],more:n=0,initialView:r=`recent`,onClose:i,loader:a=lT})=>{let[o,s]=(0,U.useState)(r),c=(0,U.useId)(),l=D0(),u=(0,U.useRef)(null),d=(0,U.useRef)(null),f=(0,U.useRef)(null);q9({active:!0,modalRef:u,initialFocusRef:d,onEscape:i}),(0,U.useEffect)(()=>{d.current?.focus({preventScroll:!0}),f.current?.scrollTo?.(0,0)},[o]);let p=o===`full`,m=t.length===1;return(0,T0.createPortal)((0,q.jsx)(dT,{ref:u,role:`dialog`,tabIndex:-1,"aria-modal":`true`,"aria-labelledby":c,"data-whats-new":!0,"data-modal-viewport":!0,onClick:e=>{e.target===e.currentTarget&&i?.()},children:(0,q.jsxs)(fT,{$raised:!0,children:[(0,q.jsxs)(pT,{children:[(0,q.jsx)(mT,{children:p?`Changelog`:`What’s new`}),(0,q.jsx)(hT,{id:c,ref:d,tabIndex:-1,children:p?`Every update to Tens`:`Version ${e}`})]}),(0,q.jsxs)(gT,{ref:f,role:`region`,"aria-label":`Release notes`,tabIndex:0,children:[p?(0,q.jsx)(DT,{loader:a}):t.map(t=>(0,q.jsx)(ET,{entry:t,showHeading:!m||t.version!==e},t.version)),!p&&n>0&&(0,q.jsxs)(ST,{children:[`And `,n,` more `,n===1?`change`:`changes`,` in the full changelog.`]})]}),(0,q.jsx)(CT,{children:p?(0,q.jsxs)(q.Fragment,{children:[r!==`full`&&(0,q.jsx)(J,{type:`button`,variant:`neutral`,onClick:()=>s(`recent`),children:`Back`}),(0,q.jsx)(J,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Close`})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(J,{type:`button`,variant:`neutral`,onClick:()=>s(`full`),children:`See full changelog`}),(0,q.jsx)(J,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Got it`})]})})]})}),l)},kT=1200,AT=({eligible:e,hasPlayed:t,isolated:n=!1,version:r=E4,loader:i=lT})=>{let[a,o]=(0,U.useState)(()=>oT(iT(),r)),[s,c]=(0,U.useState)(null);(0,U.useEffect)(()=>{!n&&!t&&iT()==null&&(aT(r),o(!0))},[n,t,r]);let l=e&&!n&&!a&&!s,u=ha(l);return(0,U.useEffect)(()=>{if(!l||u)return;let e=!0,n=window.setTimeout(()=>{i().then(n=>{if(!e||ma())return;let i=sT(n,{seen:iT(),current:r,hasPlayed:t});i.length===0?(aT(r),o(!0)):c(cT(i))},()=>{e&&o(!0)})},kT);return()=>{e=!1,window.clearTimeout(n)}},[l,u,i,r,t]),s?(0,q.jsx)(OT,{version:r,entries:s.entries,more:s.more,loader:i,onClose:()=>{aT(r),o(!0),c(null)}}):null},jT=G.section`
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
`,MT=G.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  font-variant-numeric: tabular-nums;
`,NT=[`ArrowLeft`,`ArrowRight`,`ArrowDown`,`ArrowUp`,`Home`,`End`,`PageDown`,`PageUp`],PT=e=>`${e}× / ${Number((1/e).toFixed(3))}×`;function FT({state:e,speed:t,maximum:n,id:r,hidden:i,label:a=`Foundry speed`,followsDataStream:o,onSave:s,onFollowDataStream:c}){let[l,u]=(0,U.useState)(null),[d,f]=(0,U.useState)(Date.now),p=jd(e,d),m=`${r}-slider`,h=`${r}-cooldown`,g=`${r}-speed-hint`,_=l??Math.round(t),v=l!=null&&l!==t,y=p>0,b=e=>{l==null&&_!==t&&u(e.currentTarget.valueAsNumber)};return(0,U.useEffect)(()=>{if(!y)return;let e=window.setInterval(()=>f(Date.now()),1e3);return()=>window.clearInterval(e)},[y]),(0,q.jsxs)(jT,{id:r,hidden:i,"aria-label":a,children:[(0,q.jsxs)(MT,{children:[(0,q.jsx)(`label`,{htmlFor:m,children:a}),(0,q.jsxs)(`span`,{children:[o?`Data Stream ·`:`Active`,` `,PT(t)]})]}),(0,q.jsx)(`input`,{id:m,type:`range`,min:1,max:n,step:1,value:_,"aria-valuetext":PT(_),"aria-describedby":y?`${g} ${h}`:g,disabled:y,onClick:b,onKeyUp:e=>{NT.includes(e.key)&&b(e)},onChange:e=>u(Number(e.target.value))}),(0,q.jsx)(`span`,{id:g,children:(l??t)===1?`Fills steadily and reaches full sooner.`:`Fills faster when empty, slower near full.`}),v&&(0,q.jsxs)(MT,{children:[(0,q.jsxs)(`span`,{children:[`Pending `,PT(l)]}),(0,q.jsx)(J,{variant:`primary`,disabled:y,onClick:()=>s(l),children:`Apply`})]}),!v&&!y&&c&&(0,q.jsx)(MT,{children:(0,q.jsx)(J,{onClick:c,children:`Use Data Stream speed`})}),y&&(0,q.jsxs)(`span`,{id:h,children:[`Cooldown `,bu(Math.ceil(p))]})]})}var IT={burst:`Turbo`,standard:`Balanced`,sustain:`Eco`},LT=e=>e_(e)>0,RT=e=>LT(e),zT=(e,t)=>t<e_(e),BT=(e,t)=>t<=e_(e),VT=(e,t=0)=>{let n=Yg(e).filter(e=>e.queue[0]>t);if(n.length===0)return null;let r=n.map(e=>{let t=e.queue.length-1,n=e.remainingSeconds+t*Zr[e.type].durationSeconds;return`${IT[e.type]??e.type} ×${Zr[e.type].multiplier} (${bu(n)} left${t>0?`, ${t} queued`:``})`});return`Boosted ×${$g(e,t+1)} production by Compute Boosts — ${r.join(` + `)}`},HT=W`
  --boost-glow: ${e=>e.theme.color.warn};
  box-shadow: 0 0 0 1px var(--boost-glow), 0 0 10px 1px var(--boost-glow);
  animation: ${Nn`
  0%, 100% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 6px 0 var(--boost-glow); }
  50% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 14px 2px var(--boost-glow); }
`} 2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,UT=G.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  width: 100%;
`,WT=G.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: 3.4rem minmax(0, 1fr);
  width: 100%;
`,GT=G.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,KT=G.p`
  margin: 0;
  width: 100%;
  text-align: center;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.accent};
`,qT=G.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,JT=Nn`
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.25); }
`,YT=e=>e.$activeKind===`rebuild`?e.theme.color.warn:e.theme.color.violet,XT=Nn`
  0%, 100% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 6px 1px var(--disk-glow); }
  50% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 14px 4px var(--disk-glow); }
`,ZT=G.div.attrs(e=>({style:e.$activeKind?{background:`conic-gradient(from 0deg, color-mix(in srgb, ${YT(e)} 70%, transparent) ${Math.round((e.$progress??0)*360)}deg, ${e.theme.color.surfaceSunken} 0deg)`}:void 0}))`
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
  border: 1.5px solid ${e=>e.$activeKind?YT(e):e.$full?e.theme.color.accent:e.$empty?e.theme.color.textMuted:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?e.$pullEligible?e.theme.color.good:`color-mix(in srgb, ${e.theme.color.accent} 40%, transparent)`:e.$empty?e.theme.color.surfaceSunken:`transparent`};
  ${e=>e.$activeKind?`--disk-glow: ${YT(e)}; box-shadow: 0 0 0 1px var(--disk-glow), 0 0 10px 2px var(--disk-glow);`:``}
  ${e=>e.$queued?`border-style: dashed; border-color: ${e.theme.color.info};`:``}
  animation: ${e=>e.$activeKind&&!e.$paused?XT:e.$pullEligible?JT:`none`} 1.4s ease-in-out infinite;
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
`,QT=G.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,$T=G.div`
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
`,eE=G.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.$flushing?e.theme.color.info:e.theme.color.accent};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
  opacity: 0.85;
  pointer-events: none;
`,tE=G.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,nE=G.div`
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
`,rE=G.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.info};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,iE=({actions:e,size:t,state:n})=>{let{intro:r}=n,i=r.disks?.[t]??0,a=r.disksBuiltTotal??{},o=Math.max(a[t]??0,i),s=Math.max(0,o-i),c=Cm(n,t),l=c!==null,u=lf(n,t),d=Sm(n,t),f=r.diskBuild?.size===t,p=r.diskCache?.[t]??0,m=t/8,h=Cp(t),g=Pp(m),_=f?(r.disksBuiltTotal?.[t]??0)+1:null,v=f?Math.ceil(r.diskBuild.remainingSeconds):null,y=yp(n),b=hp(n),x=t===y?Sp(n,t):0,S=t===y&&!b&&o<9&&(!!r.diskBuildQueued||x>0),C=t===y&&b&&i<9&&o<9,w=S?`provision`:C?`rebuild`:null,T=S?o:C?i:-1,E=S?Math.min(1,x/bp(n,t)):C&&r.lowerRebuild?.size===t?Math.min(1,r.lowerRebuild.progress??0):0,D=S&&(!r.diskBuildQueued||!Ip(n)||Math.max(0,(Yd(n,hd(t))??0)-df(n,hd(t)))<=0),O=Math.round(E*100),k=Jp(n,t),A=k?em(n,t):!1,j=k?Qp(k):0,M=k?$p(k):0,N=k&&k.segmentsCollected<10,P=k&&k.segmentsCollected>=10,F=im(n,t)&&typeof e?.expediteDiskFill==`function`,ee=am(n,t),te=Xp(k).length>0,I=pm(n,t),L=!!I,R=L&&gm(n,t),ne=L?Math.max(0,1-hm(I)):1,re=L?t*ne:p,ie=_m(t);return(0,q.jsxs)(UT,{children:[f?(0,q.jsx)(KT,{children:`Rebuilding ${h} x ${_} array - Ready in ${v}s`}):ie?(0,q.jsxs)(WT,{children:[(0,q.jsx)(GT,{"aria-hidden":`true`,title:`${g} read-cache blocks`,children:g}),(0,q.jsx)(QT,{role:`group`,"aria-label":L?`${h} read cache flushing to disk${R?` paused for tier match`:``}`:`${h} read cache`,children:Array.from({length:8},(e,r)=>{let i=Math.min(m,Math.max(0,re-r*m)),a=i>=m,o=!a&&i>0?i/m:0;return(0,q.jsx)($T,{role:`img`,"aria-label":L?`${h} cache block ${r+1} flushing to disk`:`${h} cache block ${r+1}`,title:L?R?`Flush paused — matching tier claims this size first`:`Flushing read cache to disk (${Math.ceil(I.remainingSeconds/ef(n,hd(t)))}s)`:a?`${g} banked toward ${c??`the matching tier`}`:o>0?`Filling from Staging (${Math.round(o*100)}%)`:`Filling from Staging`,$full:a,$flushing:L&&(a||o>0),children:o>0?(0,q.jsx)(eE,{$fill:o,$flushing:L}):null},r)})})]}):null,k&&!f?(0,q.jsxs)(WT,{children:[(0,q.jsxs)(GT,{"aria-hidden":`true`,title:`${h} write cache`,children:[`→ `,h]}),(0,q.jsx)(tE,{role:`progressbar`,"aria-label":P?`${h} write cache flushing to disk`:`${h} write cache collecting${A?` paused for tier match`:``}`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round((P?M:j)*100),children:N?Array.from({length:10},(e,t)=>{let n=k.segmentsCollected,r=Qp(k),i=t<n,a=t===n&&r>0;return(0,q.jsx)(nE,{$filled:i||a,$active:a||t===n&&!A,title:A?`Collect paused — matching tier claims those smaller disks first`:i?`Collected`:a?te?`Collecting from smaller disks and Staging`:`Filling from Staging`:ee?`Filling from smaller disks and Staging`:`Waiting for Staging`},t)}):(0,q.jsx)(nE,{$filled:!0,$active:!0,$flushBar:!0,style:{flex:`1 1 100%`},children:(0,q.jsx)(rE,{$fill:M})})})]}):null,(0,q.jsxs)(WT,{children:[(0,q.jsx)(GT,{"aria-hidden":`true`,title:`${h} disks`,children:h}),(0,q.jsx)(qT,{role:`group`,"aria-label":`${h} disks`,children:Array.from({length:9},(n,r)=>{let a=r<i,o=!a&&r<i+s,p=w!==null&&r===T,m=o&&!p&&F,g=o&&!p&&ee&&r===i;return(0,q.jsx)(ZT,{...p?{role:`progressbar`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":O}:m?null:{role:`img`},...m?{as:`button`,type:`button`,onClick:()=>e.expediteDiskFill(t)}:null,"aria-label":p?`${w===`provision`?`building`:`rebuilding`} ${h} disk`:a?u?`${h} disk pulling into ${c}`:`full ${h} disk`:o?g?`empty ${h} disk queued for filling`:m?`empty ${h} disk — fill sooner from smaller disks`:`empty ${h} disk`:`not yet built ${h} disk`,title:p?`${w===`provision`?`Building`:`Rebuilding`} this disk — ${O}%${D?` (paused)`:``}`:f?`This array is offline while it rebuilds`:a?u?`Pulling into 1 free ${c} — empties it, ready to fill again from Staging`:d?`${c??`Its matching tier`} has already moved past this size — can't fund that tier again until the next Purge${qp(t)?`, but can still fill a queued larger disk`:``}`:l?`Waiting its turn — the matching tier already has progress toward this level`:`Pulls automatically once ${h}'s own fixed corresponding tier reaches its matching level`:o?ie?`Built, waiting to fill from read cache`:g?`Queued — filling from smaller disks and Staging at once`:m?`Filling from Staging — click to also fill it from smaller disks`:`Built, filling from Staging`:`Not yet built`,$full:a,$empty:o,$pullEligible:a&&u,$activeKind:p?w:null,$progress:p?E:0,$paused:p&&D,$clickable:m,$queued:g},r)})})]})]})},aE=G.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  width: 1rem;
  margin-right: 0.25rem;
  font-size: 0.75rem;
  line-height: 1;
  text-align: center;
  font-weight: 400;
`,oE=G.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.lg};
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(${e=>e.theme.space.xl} + env(safe-area-inset-top))))
    ${e=>e.theme.space.lg} ${e=>e.theme.space.xl};
  color: ${e=>e.theme.color.text};
`,sE=G.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,cE=G.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
`,lE=G.div`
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
`,uE=G.div`
  height: 0.6rem;
`,dE=G.div`
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  margin-left: auto;
  gap: 4px;
  ${e=>e.$inline?`flex-direction: column; align-items:stretch; width:calc((100% - 2 * var(--power-gap, 6px)) / 3);`:``}
`,fE=G.span`
  color: ${e=>e.theme.color.textMuted};
  flex: 0 0 auto;
  font-size: 0.78em;
  font-weight: 400;
  white-space: nowrap;
`,pE=G.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding: 0.45rem 0.6rem;
  border-radius: ${e=>e.theme.radius.lg};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.$selected?e.theme.color.warn:e.theme.color.border};
  ${e=>e.$inline?`border:0; padding:0; background:transparent; border-radius:0; gap:2px;`:``}
`,mE=G.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.md};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
`,hE=G.div`
  display: flex;
  align-items: center;
  flex-wrap: ${e=>e.$inline?`nowrap`:`wrap`};
  gap: 4px ${e=>e.theme.space.xs};
  width: 100%;
`,gE=G.button`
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
`,_E=G.span`
  flex: 0 0 auto;
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
`,vE=G.span`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 5px;
`,yE=G.span`
  align-items: baseline;
  display: flex;
  gap: 0.35rem;
  min-width: 0;
`,bE=G(fE)`
  flex-shrink: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,xE=G.span`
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
`,SE=G.span`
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
`,CE=G.span`
  flex: 0 0 auto;
  width: 1.6rem;
  font-size: 1.15rem;
  text-align: center;
`,wE=G.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: nowrap;
  justify-content: flex-start;
  gap: 3px;
`,TE=G.span`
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
`,EE=G.span`
  flex: 0 0 auto;
  width: 0.62rem;
  height: 0.62rem;
  border-radius: 50%;
  border: 1.2px solid ${e=>e.$filled?e.theme.color.good:e.theme.color.borderStrong};
  background: ${e=>e.$filled?e.theme.color.good:`transparent`};
`,DE=G(J)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
  ${e=>e.$largeTarget?`min-height:44px; min-width:44px;`:``}
`,OE=G(DE)`
  border-radius: 999px;
  font-size: 0.72rem;
  min-height: 1.45rem;
  min-width: 4.5rem;
  padding: 0.1em 0.75em;
  ${e=>e.$largeTarget?`border-radius:.55rem; min-height:44px; min-width:44px; width:100%; padding-inline:.15rem;`:``}
`,kE=G(DE)`
  min-height: 1.9rem;
  min-width: 3.9rem;
`,AE=G.span`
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
`,jE=G.p`
  margin: 0;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,ME=G(DE)`
  &&, &&:disabled {
    min-height: 44px;
    padding: 0;
    border: 0;
    box-shadow: none;
    background: transparent;
  }
  &&:active:not(:disabled) { transform: none; }
  &&:active:not(:disabled) > span { transform: translateY(1px); }
`,NE=G.span`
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
`,PE=G.div`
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
`,FE=[{key:`core`,label:`Cells`,symbol:wy[0],countField:`computeCores`,mergeOutputLabel:`Battery`,mergeOutputField:`computeNodes`,mergeAction:`mergeComputeCoresIntoNode`,autoFlagField:`autoMergeCoresIntoNode`,autoCostLabel:`Batteries`,autoCostField:`computeNodes`,enableAutoAction:`enableAutoMergeCoresIntoNode`,autoAriaLabel:`unlock the Charger for Cells into Batteries`,startAction:`startComputeCoresMerge`,timerField:`computeCoresMergeRemainingSeconds`},{key:`nodesIntoCluster`,label:`Batteries`,symbol:wy[1],countField:`computeNodes`,mergeOutputLabel:`Pack`,mergeOutputField:`computeClusters`,mergeAction:`mergeComputeNodesIntoCluster`,autoFlagField:`autoMergeNodesIntoCluster`,autoCostLabel:`Packs`,autoCostField:`computeClusters`,enableAutoAction:`enableAutoMergeNodesIntoCluster`,autoAriaLabel:`unlock the Charger for Batteries into Packs`,startAction:`startComputeNodesMerge`,timerField:`computeNodesMergeRemainingSeconds`},{key:`clustersIntoNetwork`,label:`Packs`,symbol:wy[2],countField:`computeClusters`,mergeOutputLabel:`Bank`,mergeOutputField:`computeNetworks`,mergeAction:`mergeComputeClustersIntoNetwork`,autoFlagField:`autoMergeClustersIntoNetwork`,autoCostLabel:`Banks`,autoCostField:`computeNetworks`,enableAutoAction:`enableAutoMergeClustersIntoNetwork`,autoAriaLabel:`unlock the Charger for Packs into Banks`,startAction:`startComputeClustersMerge`,timerField:`computeClustersMergeRemainingSeconds`},{key:`networksIntoGrid`,label:`Banks`,symbol:wy[3],countField:`computeNetworks`,mergeOutputLabel:`Generator`,mergeOutputField:`computeGrids`,mergeAction:`mergeComputeNetworksIntoGrid`,autoFlagField:`autoMergeNetworksIntoGrid`,autoCostLabel:`Generators`,autoCostField:`computeGrids`,enableAutoAction:`enableAutoMergeNetworksIntoGrid`,autoAriaLabel:`unlock the Charger for Banks into Generators`,startAction:`startComputeNetworksMerge`,timerField:`computeNetworksMergeRemainingSeconds`},{key:`gridsIntoFabric`,label:`Generators`,symbol:wy[4],countField:`computeGrids`,mergeOutputLabel:`Turbine`,mergeOutputField:`computeFabrics`,mergeAction:`mergeComputeGridsIntoFabric`,autoFlagField:`autoMergeGridsIntoFabric`,autoCostLabel:`Turbines`,autoCostField:`computeFabrics`,enableAutoAction:`enableAutoMergeGridsIntoFabric`,autoAriaLabel:`unlock the Charger for Generators into Turbines`,startAction:`startComputeGridsMerge`,timerField:`computeGridsMergeRemainingSeconds`},{key:`fabricsIntoCloud`,label:`Turbines`,symbol:wy[5],countField:`computeFabrics`,mergeOutputLabel:`Plant`,mergeOutputField:`computeClouds`,mergeAction:`mergeComputeFabricsIntoCloud`,autoFlagField:`autoMergeFabricsIntoCloud`,autoCostLabel:`Plants`,autoCostField:`computeClouds`,enableAutoAction:`enableAutoMergeFabricsIntoCloud`,autoAriaLabel:`unlock the Charger for Turbines into Plants`,startAction:`startComputeFabricsMerge`,timerField:`computeFabricsMergeRemainingSeconds`},{key:`cloudsIntoDatacenter`,label:`Plants`,symbol:wy[6],countField:`computeClouds`,mergeOutputLabel:`Grid`,mergeOutputField:`computeDatacenters`,mergeAction:`mergeComputeCloudsIntoDatacenter`,autoFlagField:`autoMergeCloudsIntoDatacenter`,autoCostLabel:`Grids`,autoCostField:`computeDatacenters`,enableAutoAction:`enableAutoMergeCloudsIntoDatacenter`,autoAriaLabel:`unlock the Charger for Plants into Grids`,startAction:`startComputeCloudsMerge`,timerField:`computeCloudsMergeRemainingSeconds`},{key:`datacentersIntoSupercomputer`,label:`Grids`,symbol:wy[7],countField:`computeDatacenters`,mergeOutputLabel:`Reactor`,mergeOutputField:`computeSupercomputers`,mergeAction:`mergeComputeDatacentersIntoSupercomputer`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,autoCostLabel:`Reactors`,autoCostField:`computeSupercomputers`,enableAutoAction:`enableAutoMergeDatacentersIntoSupercomputer`,autoAriaLabel:`unlock the Charger for Grids into Reactors`,startAction:`startComputeDatacentersMerge`,timerField:`computeDatacentersMergeRemainingSeconds`},{key:`supercomputersIntoMegacomputer`,label:`Reactors`,symbol:wy[8],countField:`computeSupercomputers`,mergeOutputLabel:`Fusion`,mergeOutputField:`computeMegacomputers`,mergeAction:`mergeComputeSupercomputersIntoMegacomputer`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,autoCostLabel:`Fusions`,autoCostField:`computeMegacomputers`,enableAutoAction:`enableAutoMergeSupercomputersIntoMegacomputer`,autoAriaLabel:`unlock the Charger for Reactors into Fusions`,startAction:`startComputeSupercomputersMerge`,timerField:`computeSupercomputersMergeRemainingSeconds`},{key:`megacomputer`,label:`Fusions`,symbol:wy[9],countField:`computeMegacomputers`}],IE=(e,t,n)=>e>=8&&t<n,LE=({game:e,requestedBoostTierIndex:t,embedded:n=!1,collapsed:r=!1,onOpen:i,phoneToggle:a=!1,boostStatus:o,tierLabel:s})=>{let c=(0,U.useId)(),l=(0,U.useRef)(null),u=(0,U.useRef)(!1),d=e=>{a&&(u.current=e.currentTarget===document.activeElement),i?.(e)};(0,U.useLayoutEffect)(()=>{u.current&&(u.current=!1,l.current?.focus({preventScroll:!0}))},[r]);let{actions:f,state:p}=e,{intro:m}=p,h=Yg(m),g=h.length>0,_=n&&h.some(e=>e.queue[0]===t),v=h.map(e=>e.queue[0]),y=FE.reduce((e,t,n)=>(m[t.countField]??0)>0?n:t.autoFlagField&&(m[t.autoFlagField]||Qh(p,t.autoFlagField)>0)?Math.max(e,n+1):e,0),b=Math.min(FE.length,y+2),x=e=>{let t=FE[e],n=FE[e-1];return e===0||FE.some((t,n)=>n>=e&&(m[t.countField]??0)>0)||t.autoFlagField&&m[t.autoFlagField]||(m[t.timerField]??0)>0||v.includes(e+1)||n&&((m[n.countField]??0)>=8||m[n.autoFlagField])},[S,C]=(0,U.useState)(()=>{if(n||m.computeMergePageUnlocked&&t>=1&&t<=b&&x(t-1))return t;let e=FE.reduce((e,t,n)=>t.autoFlagField&&m[t.autoFlagField]?n+1:e,0);return e>0?e:Yg(m)[0]?.queue[0]??1}),w=m.computeMergePageUnlocked||n?S:1,T=w?FE[w-1]:null,E=n?FE[t-1]:null;if(n&&r&&E){let e=p.intro[E.countField]??0,{autoFlagField:n,mergeOutputField:r,mergeOutputLabel:i,mergeAction:a,label:c,symbol:u}=E,h=n&&Qh(p,n)<10,g=m.computeMergePageUnlocked&&n&&!m[n]&&(h?e>=8:IE(e,m[r]??0,fh(p,r))),_=h?`this tier’s Charger`:`1 ${i?.toLowerCase()}`,v=h?`🔌`:FE[t]?.symbol;return(0,q.jsxs)(pE,{$inline:!0,children:[(0,q.jsxs)(gE,{ref:l,type:`button`,"aria-label":`${s} Power`,"aria-description":`${e} ready${o?`, ${o}`:``}`,"aria-expanded":!1,onClick:d,style:{minHeight:44,display:`grid`,alignContent:`center`,gap:5,width:`100%`,paddingInline:0},children:[(0,q.jsxs)(`span`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`baseline`,gap:6,width:`100%`},children:[(0,q.jsxs)(`span`,{style:{display:`flex`,alignItems:`baseline`,gap:6},children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:E.symbol}),(0,q.jsx)(_E,{children:E.label}),(0,q.jsxs)(fE,{children:[`→ `,Dy(t)]})]}),(0,q.jsx)(fE,{children:o??`${X(e)} ready`})]}),(0,q.jsx)(TE,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(t,n)=>(0,q.jsx)(`i`,{"data-full":n<e?``:void 0},n))})]}),g&&(0,q.jsx)(OE,{$largeTarget:!0,type:`button`,variant:`success`,"aria-label":`Charge up 8 ${c.toLowerCase()} into ${_}`,onClick:e=>{e.currentTarget===document.activeElement&&l.current?.focus({preventScroll:!0}),f[a]()},children:(0,q.jsxs)(la,{children:[`Charge up `,(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`8 ${u} → ${v}`})]})})]})}let D=`Costs 1 ${$r[w-1]} per Boost`,O=T&&(0,q.jsxs)(q.Fragment,{children:[!m.computeMergePageUnlocked&&!n&&(0,q.jsx)(jE,{title:`Boosts ${Dy(w,`name`)}`,children:`Boosts ${Dy(w)}`}),!n&&(0,q.jsx)(jE,{title:D,children:`🏷️ 1 ${T.symbol}`}),(0,q.jsx)(PE,{$inCard:n,role:`group`,"aria-label":`compute boost`,children:Object.keys(Zr).map(e=>{let t=Kg(e,w),r=qg(e,w),i=Ty[e].label,a=!!Xg(m,e),o=`×${t} production, ${Ey(r)}`;return(0,q.jsx)(n?ME:DE,{"aria-label":a?`queue ${i.toLowerCase()} compute boost`:`activate ${i.toLowerCase()} compute boost`,"aria-description":n?`${D}; ${o}`:void 0,disabled:!r_(p,e,w),onClick:()=>f.activateComputeBoost(e,w),title:a?`Queue ${i}: runs after the current one, ${o}. ${D} — up to 10x`:`${i}: ${o}. ${D} — runs alongside other boosts and adds up`,type:`button`,variant:`prestige`,children:n?(0,q.jsxs)(NE,{"aria-hidden":`true`,"data-boost-face":!0,children:[(0,q.jsxs)(`span`,{children:[Ty[e].icon,a?`+`:``]}),(0,q.jsxs)(`span`,{children:[`×`,t,` · `,Ey(r)]})]}):(0,q.jsx)(la,{children:`${Ty[e].icon} ×${t} · ${Ey(r)}`})},e)})})]});return(0,q.jsxs)(oE,{style:n?{padding:`0`,gap:0,maxWidth:`100%`,width:`100%`}:void 0,children:[!n&&(0,q.jsx)($7,{hidden:g,title:`Power`}),g&&!n&&(0,q.jsx)(Vy,{actions:f,state:p}),!g&&!n&&(0,q.jsx)(jE,{children:`No boost running`}),!m.computeMergePageUnlocked&&!n&&(0,q.jsx)(mE,{"aria-label":`boost`,children:O}),m.computeMergePageUnlocked||n?(0,q.jsx)(cE,{"aria-label":`compute entities`,children:FE.slice(0,n?t:b).map((e,r)=>{let a=r+1;if(n&&t!==a)return null;let u=m[e.countField]??0,h=!!e.autoFlagField&&(!n||m.computeMergePageUnlocked),g=h?!!m[e.autoFlagField]:!1,v=e.autoCostField?m[e.autoCostField]??0:0,y=h&&!g&&v>=10,b=h?Qh(p,e.autoFlagField):0,S=h&&!g&&b<10,T=Math.min(100,v/10*100),E=e.timerField?m[e.timerField]??0:0,D=E>0,k=h?fh(p,e.mergeOutputField):10,A=h?mh(p,a):0,j=Math.min(u,10),M=!n||!g?null:D?`running`:p.computeAutoChargeEnabled??!0?(m[e.mergeOutputField]??0)>=k?`capped`:A>=8?fg(p,r)>0?`ready`:`waiting`:`collecting`:`paused`,N=`${A}/8`,P=M?`${N} merge slots filled · ${{running:`Auto-charge running, ${bu(Math.ceil(E))} left`,paused:`Auto-charge paused`,capped:`${e.mergeOutputLabel} storage full`,ready:`Ready to auto-charge`,waiting:`Waiting for pool bandwidth`,collecting:`Collecting for auto-charge`}[M]}`:void 0,F=M===`running`?`⏳ ${Ey(Math.ceil(E))}`:{paused:`⏸`,capped:`⊘`,waiting:`…`}[M],ee=h&&(!g||w===a||D||A>0);if(w!==a&&!x(r))return null;let te=FE[r+1]?.symbol??`⬆`,I=h&&!g&&(0,q.jsx)(OE,{$largeTarget:n,"aria-label":`charge up 8 ${e.label.toLowerCase()} into 1 ${e.mergeOutputLabel.toLowerCase()}`,disabled:S?u<8:!IE(u,m[e.mergeOutputField]??0,k),onClick:()=>f[e.mergeAction](),title:S?`Charge up: spend 8 ${e.label} into this tier's Charger (${b}/10) — the first 10 charges unlock Auto-charge, then it charges automatically`:(m[e.mergeOutputField]??0)>=k?`${e.mergeOutputLabel} is already at the max of ${k}`:`Charge up: spend 8 ${e.label} for 1 ${e.mergeOutputLabel}`,type:`button`,variant:`success`,children:n?(0,q.jsx)(la,{children:`8 ${e.symbol} · ${S?`${b}/10 🔌`:`→1 ${te}`}`}):(0,q.jsx)(la,{children:`${e.symbol} 8→1 ${S?`🔌`:te}`})}),L=h&&(g?(0,q.jsx)(AE,{$fill:A/8,$running:D,"aria-label":D?`${e.label} charger, auto-charge in progress, ${bu(E)} left`:`${e.label} charger, ${A}/8 filled`,role:`img`,title:D?`Auto-charging: ${bu(E)} left`:`Charger: ${A}/8 — fills past 10 held and charges on its own when full`,children:D?`⏳ ${bu(E)}`:`🔌 ${A}/8`}):y?(0,q.jsx)(kE,{"aria-label":e.autoAriaLabel,onClick:()=>f[e.enableAutoAction](),title:`Unlock this tier's Charger now: sacrifice 10 of your ${X(v)} ${e.autoCostLabel}`,type:`button`,variant:`info`,$progress:T,children:(0,q.jsx)(la,{children:`🔓 10/10`})}):(0,q.jsx)(AE,{$fill:b/10,"aria-label":`${e.label} charger unlock, ${b}/10 charges`,role:`img`,title:`Charger: ${b}/10 — this tier's first 10 charges build it, then it charges on its own whenever ${e.label} is completely full`,children:`🔓 ${b}/10`})),R=h&&!g&&ee;return(0,q.jsxs)(U.Fragment,{children:[(0,q.jsxs)(pE,{$inline:n,"data-boost-tier":!0,"aria-label":`${e.label} tier`,$selected:w===a,children:[(0,q.jsxs)(hE,{$inline:n,children:[(0,q.jsxs)(gE,{$inline:n,ref:n&&i?l:void 0,style:n&&g?{position:`relative`,paddingBottom:`.55rem`}:void 0,as:n&&!i?`div`:`button`,type:n&&!i?void 0:`button`,onClick:n?i?d:void 0:()=>C(a),"aria-pressed":n?void 0:w===a,"aria-expanded":n&&i?!0:void 0,"aria-label":n?`${s} Power`:`select ${e.label} to fund a compute boost`,"aria-description":n&&!M?`${e.label}, ${X(j)} ready`:void 0,"aria-describedby":M?c:void 0,title:`Select ${e.label} to show its Boost presets — they'll boost ${Dy(a,`name`)}`,$selected:w===a,children:[(0,q.jsx)(CE,{"data-inline-tier-symbol":!0,"aria-hidden":`true`,children:e.symbol}),(0,q.jsxs)(vE,{"data-inline-tier-body":!0,children:[(0,q.jsxs)(yE,{"data-inline-tier-title":!0,"data-inline-merge-shown":M?``:void 0,children:[(0,q.jsxs)(_E,{children:[e.label,(0,q.jsx)(ua,{children:` ${X(j)}/10`})]}),(0,q.jsxs)(bE,{"aria-hidden":`true`,children:[`→ `,Dy(a)]}),M&&(0,q.jsxs)(xE,{title:P,$phase:M,"data-inline-merge-status":!0,children:[(0,q.jsx)(SE,{"aria-hidden":`true`,"data-inline-merge-inputs":!0,children:Array.from({length:8},(t,n)=>(0,q.jsx)(`span`,{"data-full":n<A?``:void 0,children:e.symbol},n))}),(0,q.jsxs)(`span`,{"aria-hidden":`true`,"data-inline-merge-output":!0,children:[`→ `,te]}),F&&(0,q.jsx)(`span`,{"aria-hidden":`true`,children:F}),(0,q.jsxs)(ua,{id:c,children:[e.label,`, `,X(j),` ready; `,e.label,` into `,e.mergeOutputLabel,`; `,P]})]})]}),n?!g&&(0,q.jsx)(TE,{$alignHeader:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(e,t)=>(0,q.jsx)(`i`,{"data-full":t<j?``:void 0},t))}):(0,q.jsx)(wE,{role:`group`,"aria-label":`${e.label} slots`,children:Array.from({length:10},(e,t)=>(0,q.jsx)(EE,{$filled:t<j,"aria-hidden":`true`},t))}),n&&o&&!_&&(0,q.jsx)(fE,{children:o})]}),n&&g&&(0,q.jsx)(q.Fragment,{children:(0,q.jsx)(TE,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,style:{position:`absolute`,bottom:0,left:0},children:Array.from({length:10},(e,t)=>(0,q.jsx)(`i`,{"data-full":t<j?``:void 0},t))})})]}),!(n&&g)&&L&&(0,q.jsx)(dE,{$inline:n,children:n&&R?(0,q.jsxs)(q.Fragment,{children:[I,y&&L]}):L})]}),w===a&&O]}),!n&&(R?(0,q.jsx)(lE,{children:I}):(0,q.jsx)(uE,{}))]},e.key)})}):(0,q.jsx)(sE,{children:`${wy[0]} ${X(m.computeCores??0)}/10 · ${wy[1]} ${X(m.computeNodes??0)}/10`}),_&&(0,q.jsx)(Vy,{actions:f,state:p,tierIndex:t})]})},RE=e=>{let t=e.intro;return Math.max(0,...ti.map((e,n)=>(t[e]??0)>0?n+1:0),...Xr.map(({autoFlagField:n},r)=>t[n]||Qh(e,n)>0?r+2:0),...Yg(t).flatMap(e=>e.queue))},zE=(e,t)=>{let n=e.filter(e=>e.queue[0]>=t),r=e.some(e=>e.queue[0]!==t&&e.queue.includes(t));return[n.length>1?`${n.length} boosts active`:n[0]?`${Ty[n[0].type].label} · ${Ey(n[0].remainingSeconds)}`:null,r?`Boost queued`:null].filter(Boolean).join(` · `)},BE=G.main`
  display: grid;
  align-content: start;
  gap: .65rem;
  max-width: 480px;
  margin-inline: auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, 1.25rem)) 1rem 1.25rem;
  @container game-pane (min-width: 850px) {
    max-width: 850px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    > header { grid-column: 1 / -1; }
  }
`;function VE({game:e,requestedBoostTierIndex:t}){let{state:n}=e,r=RE(n),i=Math.max(1,Ed(n),r),a=Array.from({length:Math.min(i,K.length)},(e,t)=>t+1).filter(e=>e===1||e<=r||sh(n,e)),[o,s]=(0,U.useState)(t??null),c=Yg(n.intro);return(0,q.jsxs)(BE,{children:[(0,q.jsx)($7,{title:`Power`}),a.map(t=>{let n=K[t-1].symbol;return(0,q.jsx)(`section`,{"aria-label":`${n} Power card`,children:(0,q.jsx)(LE,{game:e,requestedBoostTierIndex:t,embedded:!0,collapsed:o!==t,phoneToggle:!0,onOpen:()=>s(e=>e===t?null:t),boostStatus:zE(c,t),tierLabel:n})},t)})]})}var HE=G.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${e=>e.theme.space.md};
  width: 100%;
`,UE=G.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,WE=G.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,GE=G.h4`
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
`,KE=G.button`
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
`,qE=G.span`
  flex-shrink: 0;
`,JE=G.div`
  position: relative;
  width: 100%;
  /* Insets the text to the same left/right edges as the pool tile above; a header-only render's
     container (a collapsed pool card's lake row) supplies its own padding instead. */
  padding: ${e=>e.$flush?`0`:`0 0.25rem`};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`,YE=G.span`
  display:inline-block;
  flex:none;
  width:.42rem;
  height:.42rem;
  margin-inline-start:.35rem;
  border-radius:50%;
  background:${e=>e.$important?e.theme.color.warn:e.theme.color.good};
`,XE=G.div`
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
`,ZE=G.span`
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
`,QE=G.div`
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
`,$E=G.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,eD=G.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,tD=e=>{let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:bu(t)},nD=G.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
  font-variant-numeric: tabular-nums;
`,rD=G.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,iD=G.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: ${e=>e.$tapeDrive?`minmax(3.4rem, max-content)`:`3.4rem`} minmax(0, 1fr);
  width: 100%;
`,aD=G.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,oD=G(aD)`
  line-height: 1.15;
  white-space: normal;

  > span {
    display: block;
    white-space: nowrap;
  }
`,sD=G.div`
  position: relative;
  width: 100%;
  min-height: 1.8rem;
  border-radius: ${e=>e.theme.radius.md};
  overflow: hidden;
  background: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 45%, ${e=>e.theme.color.surface});
  display: flex;
  align-items: center;
  justify-content: center;
`,cD=G.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.35;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,lD=G.span`
  position: relative;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,uD=G.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  justify-content: space-between;
  margin-top: 0.15rem;
`,dD=G.div`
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
`,fD=G.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.8;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,pD=G(J)`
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
`,mD=G.hr`
  width: 100%;
  border: none;
  border-top: 1px solid ${e=>e.theme.color.border};
  margin: 0;
`,hD=(e,t)=>`${e.toLocaleString(`en-US`)} ${t}`,gD=e=>{let t=[];for(let n=1;n<=10;n+=1){let r=getDataLakeDepositedUnits(n)(e),i=Mm(e,n),a=Nm(e,n)>0;(r>0||(i?.purchased??0)>0||(i?.boostersUnlocked??!1)||a)&&t.push(n)}return t},_D=({actions:e,state:t,bare:n=!1,tierIndex:r,section:i,onOpenPower:a,onToggle:o,expanded:s})=>{let c=i!==`body`,l=i!==`header`,u=i===`header`,{requestReset:d,dialog:f}=bS([r,t.era?.count,t.purge?.count,JSON.stringify(t.intro?.poolResetCount??{})].join(`:`)),p=r==null?gD(t):[r];if(p.length===0)return null;let m=(0,q.jsx)(HE,{children:p.map(n=>{let r=jm(n),i=lh(n)(t),f=ei[n-1]??`Cells`,p=$r[n-1]??`Cell`,m=Lh(n),h=Fm(t,n),g=!Pm(t,n)&&li[Nm(t,n)+1],_=Tp(h*m,n),v=Tp(i*m,n),y=zm(t,n),b=Hm(t,n),x=Um(t,n),S=Km(t,n),C=(y[1e3]??0)>0,w=ai.includes(S?.target),T=C?Math.min(ii,ni.reduce((e,t)=>e+(b[t]??0)*t,0)+Gm(t,n)):0,E=Xm(t,n),D=Zm(t,n),O=Jh(t,n),k=Kh(t,n),A=sh(t,n),j=gd(t,n),M=kh(t,n),N=xh(t,n),P=!N&&Sh(t,n),F=Oh(t,n),ee=jh(t,n),te=Ym(t,n)*m,I=Qm(t,n),L=I&&Wh(t,n),R=L||I&&j&&Yd(t,n)>=qd(t,n)?Wd(t,n)*(L?ef(t,n):1)*oh(t,n):0,ne=ee||O&&!F&&!P&&!N,re=o&&u?v7(t,n):null,ie={flush:`Flush Pool`,scale:`Scale Out`,buy:`Buy ${p}`}[re?.kind],ae=i*m,oe=!ne&&A&&!P&&R>0&&i<=h&&te<ae?tD((ae-te)/R):null,z=A?E/100:0,B=(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(aE,{children:Cy}),v,(0,q.jsx)(`span`,{"aria-hidden":`true`,children:` → ${wy[n-1]}`})]}),se=(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(qE,{children:[(0,q.jsx)(aE,{children:`🏞️`}),r]}),(0,q.jsx)(`span`,{children:`Lake`})]}),ce=`${A?E:0}%`;return(0,q.jsxs)(UE,{"aria-label":c?`${r} lake`:void 0,children:[c&&(0,q.jsxs)(JE,{$flush:u,children:[(0,q.jsxs)(WE,{children:[(0,q.jsx)(GE,{title:`${r} Data Lake — funds ${f}`,children:o?(0,q.jsxs)(KE,{type:`button`,"aria-label":`${r} Lake`,"aria-description":u&&ie?`${ie} available`:void 0,"aria-expanded":s,onClick:o,children:[se,u&&ie&&(0,q.jsx)(YE,{"data-lake-attention":ie,"aria-hidden":`true`,$important:re?.level===`high`})]}):a?(0,q.jsx)(KE,{type:`button`,"aria-label":`${r} Lake: Go to Power`,onClick:()=>a(n),children:se}):se}),(0,q.jsxs)($E,{title:`Current fill speed`,children:[`⚡ `,rp(R),`/s`]})]}),o&&a&&!u&&(0,q.jsx)(KE,{type:`button`,"aria-label":`${r} Lake: Go to Power`,style:{minHeight:44},onClick:()=>a(n),children:`⚡ Power →`}),(!o||!u)&&(0,q.jsxs)(XE,{children:[F?(0,q.jsx)(nD,{title:`Auto-converting toward the next ${p} — drawing from this pool's own staging until ${v} is banked, then buys 1 and stops`,children:B}):P?(0,q.jsx)(nD,{title:`${f} are already at the max — spend or charge it up first`,children:B}):M?(0,q.jsx)(nD,{title:`Automatically buys the next ${p} for ${v} whenever this lake has enough stored`,children:B}):N?(0,q.jsx)(pD,{"aria-label":`buy 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Buy 1 ${p} for ${v}`,type:`button`,variant:`success`,children:(0,q.jsx)(la,{children:B})}):A?(0,q.jsx)(pD,{"aria-label":`start converting toward 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Draws from this pool's own staging automatically until ${v} is banked, then buys 1 ${p} and stops — automatic overflow fill takes over once this entire pool is built`,type:`button`,variant:`success`,children:(0,q.jsx)(la,{children:B})}):(0,q.jsx)(nD,{title:`Build a ${Cp(m)} disk in Storage to unlock ${f} here`,children:B}),ee?(0,q.jsx)(pD,{"aria-label":`flush the ${r} Storage Pool`,onClick:()=>d({key:`compactPool`,title:`Flush ${r} Storage Pool?`,confirmLabel:`Flush Pool`,gain:[`+${hD(1e3,r)} permanent Tape Drive capacity`,`Free rebuild`],lose:[`This pool’s live storage`,`This pool’s lake contents`],keep:[`Other pools`,`Power`,`Earlier pool bonuses`,`Factory progress`],run:()=>e.flushStoragePool(n)}),title:`Empty this pool and lake, add ${hD(1e3,r)} of permanent Tape Drive capacity, and begin free automatic disk rebuilding`,type:`button`,variant:`prestige`,children:(0,q.jsx)(la,{children:`🗜 Flush Pool`})}):O&&!F&&!P&&!N?(0,q.jsx)(pD,{"aria-label":`increase the ${r} Data Lake's capacity ×10`,onClick:()=>d({key:`scaleOut`,title:`Scale Out ${r}?`,confirmLabel:`Scale Out`,gain:`Capacity: ${_} → ${Tp(g*m,n)}`,lose:[`Deposits in this lake`],keep:[`Storage Pool disks`,`Power`,`Other lakes`],run:()=>e.doubleDataLakeCapacity(n)}),title:`Empties the lake (${Cp(k)} banked) to grow its capacity from ${_} to ${Tp(g*m,n)} — unlocked by completing that array in Storage`,type:`button`,variant:`prestige`,children:(0,q.jsx)(la,{children:`⚡ Scale Out`})}):oe?(0,q.jsxs)(eD,{title:`Time until the next Cell's cost is banked at the current fill speed`,children:[`⏳ `,oe]}):null]}),u?(0,q.jsx)(ZE,{$withBar:!0,title:D?`Banked toward the next ${p} (${v})`:`The next ${p} costs more than this lake can hold (${v}) — Scale Out or Flush Pool`,children:ce}):(0,q.jsx)(ZE,{$withBar:!0,title:`Currently filled`,children:$f(Mp(te,n))}),(0,q.jsx)(QE,{role:`progressbar`,"aria-label":`${r} lake fill progress`,"aria-valuenow":A?E:0,"aria-valuemin":0,"aria-valuemax":100,$fill:z})]}),l&&C&&(0,q.jsxs)(sD,{role:`progressbar`,"aria-label":`${r} storage ready for Tape Drives`,"aria-valuenow":Math.floor(T*100)/100,"aria-valuemin":0,"aria-valuemax":1e3,"aria-valuetext":`${Tp(Math.floor(T*100)/100*m,n)} of ${hD(1e3,r)}`,title:`Spend the data already stored on Boosters, or let it fill before consolidating into a Tape Drive`,children:[(0,q.jsx)(cD,{$fill:T/1e3}),(0,q.jsxs)(lD,{children:[Tp(Math.floor(T*100)/100*m,n),` / `,hD(1e3,r)]})]}),l&&!C&&(()=>{let e=A?Gm(t,n):0,i=Cp(m);return(0,q.jsxs)(sD,{role:`progressbar`,"aria-label":`${r} lake pool — fills its ${i} buffer`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,title:A?`${r} Lake buffer — pool input fills this permanent ${i} buffer first; each full buffer is then moved into a ${i} disk (or consolidated with 9 disks of every smaller size into a larger one)`:`${r} Lake pool — waiting on a ${i} disk to be built in Storage before this can start filling`,children:[(0,q.jsx)(cD,{$fill:e}),(0,q.jsx)(lD,{children:A?`${Cp(x)} / ${i} buffer`:`Locked · 0 / ${i}`})]})})(),l&&S&&(!C||w)&&(()=>{let e=qm(t,n),i=w,a=i?`${hD(S.target,r)} Tape Drive`:`${Tp(m*S.target,n)} disk`;return(0,q.jsxs)(`div`,{title:`Moving the full buffer${S.target>1?` and all smaller storage`:``} into one ${a}`,children:[(0,q.jsxs)(uD,{children:[(0,q.jsxs)(`span`,{children:[`→ `,a]}),(0,q.jsxs)(`span`,{children:[Math.round(e*100),`%`]})]}),(0,q.jsx)(QE,{role:`progressbar`,"aria-label":i?`Building a ${a}`:`${r} lake transfer — building a ${a}`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,$fill:e,style:{marginTop:`0.2rem`}})]})})(),l&&oi.filter(e=>(y[e]??0)>0&&(!C||ai.includes(e))).map(e=>{let i=b[e]??0,a=y[e],o=A&&S?.target===e,s=m*e,c=o?qm(t,n):0,l=ai.includes(e),u=l?hD(e,r):Tp(s,n),d=l?`${u} Tape Drive`:`${u} lake disk`;return(0,q.jsxs)(iD,{$tapeDrive:l,children:[l?(0,q.jsxs)(oD,{"aria-hidden":`true`,children:[(0,q.jsx)(`span`,{children:`Tape Drive`}),(0,q.jsx)(`span`,{children:u})]}):(0,q.jsx)(aD,{"aria-hidden":`true`,children:u}),(0,q.jsx)(rD,{role:`group`,"aria-label":l?`${d}s`:`${r} lake ${u} disks`,children:Array.from({length:a},(e,t)=>{let n=t<i,r=!n&&t===i&&o;return(0,q.jsx)(dD,{$full:n,"aria-label":n?`full ${d}`:r?`filling ${d}, ${Math.round(c*100)}%`:`empty ${d}`,children:r&&(0,q.jsx)(fD,{$fill:c})},t)})})]},e)}),l&&(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`${r} lake deposits`,"aria-valuenow":Math.round((h>0?Math.min(1,Ym(t,n)/h):0)*100),"aria-valuemin":0,"aria-valuemax":100})]},n)})});return n?(0,q.jsxs)(q.Fragment,{children:[c&&!u&&(0,q.jsx)(mD,{}),m,f]}):(0,q.jsxs)(W9,{"aria-label":`Data Lakes`,children:[m,f]})},vD=G.section`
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
`,yD=G.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 0.42rem;

  h2 { margin: 0; font: 700 0.93rem/1.2 ${e=>e.theme.font.display}; }
`,bD=G.span`
  display: grid;
  place-items: center;
  width: 1.25em;
  height: 1.25em;
  align-self: center;
  color: var(--mission-accent);

`,xD=G.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.81rem;
  line-height: 1.33;
`,SD=G.span`
  white-space: nowrap;
  font: 600 0.72rem/1.2 ${e=>e.theme.font.mono};
`,CD=G.div`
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
`,wD=G(xD)`
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
`,TD=G.dl`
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
`,ED=({label:e,step:t})=>t&&(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`dt`,{children:e}),(0,q.jsxs)(`dd`,{children:[t.title,t.value&&` · ${t.value}`]})]}),DD=({mission:e,onContinue:t,continueLabel:n,onShown:r})=>{let i=(0,U.useId)(),a=e?.id;if((0,U.useEffect)(()=>{a&&r?.(a)},[a,r]),!e)return null;let{now:o,next:s,later:c}=e,l=o.progress,u=l?Math.max(0,Math.min(l.current,l.target)):0,d=l&&`${X(u)} / ${X(l.target)}`,f=l&&`${d} ${l.unit}`,p=e=>e&&e.title!==o.title&&e.title!==o.action,m=p(s),h=p(c)&&(!m||s.title!==c.title||s.value!==c.value);return(0,q.jsxs)(vD,{"aria-label":`Current mission`,children:[(0,q.jsxs)(yD,{children:[(0,q.jsx)(bD,{"aria-hidden":`true`,children:(0,q.jsx)(`svg`,{width:`100%`,height:`100%`,viewBox:`0 0 20 20`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:(0,q.jsx)(`path`,{d:`M10 2 18 10 10 18 2 10Z M10 6.5 13.5 10 10 13.5 6.5 10Z`})})}),(0,q.jsx)(`h2`,{id:i,children:o.title}),l&&(0,q.jsx)(SD,{"aria-hidden":`true`,children:d})]}),l&&(0,q.jsx)(CD,{role:`progressbar`,"aria-label":l.label,"aria-labelledby":l.label?void 0:i,"aria-valuemin":0,"aria-valuemax":l.target,"aria-valuenow":u,"aria-valuetext":f,style:{"--mission-progress":`${l.target>0?100*u/l.target:0}%`}}),o.hint&&o.hint!==o.title&&(0,q.jsx)(xD,{children:o.hint}),o.tip&&(0,q.jsxs)(wD,{children:[(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`📶`}),(0,q.jsx)(`span`,{children:o.tip})]}),(m||h)&&(0,q.jsxs)(TD,{children:[m&&(0,q.jsx)(ED,{label:`Next`,step:s}),h&&(0,q.jsx)(ED,{label:`Later`,step:c})]}),t&&(0,q.jsx)(J,{type:`button`,variant:`primary`,onClick:t,children:o.action??n})]})},OD=G.div`
  overflow: hidden;
  margin: 0.3rem 0;
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  font-size: 0.75rem;
`,kD=G.div.attrs(aa)`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  min-height: 3rem;
  gap: 0.35rem;
  padding: 0.3rem 0.55rem;
  ${ia}
`,AD=G.span`
  justify-self: end;
  color: ${e=>e.theme.color.text};
  text-align: right;
  line-height: 1.2;
`,jD=G.div.attrs(aa).attrs(e=>({$progressColor:e.theme.color.accent}))`
  position: relative;
  box-sizing: border-box;
  min-height: 3rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  ${ia}
`,MD=G.div`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(${e=>e.$total}, minmax(0, 1fr));

  > span:not(:last-child) {
    box-shadow: inset -1px 0 ${e=>e.theme.color.border};
  }
`,ND=G.strong`
  justify-self: center;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-variant-numeric: tabular-nums;
`,PD=G(ND)`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
`,FD=(e,t,n,r)=>{let{intro:i}=e;if((i.disksBuiltTotal?.[n]??0)<=(i.disks?.[n]??0))return qd(e,t)<n?{label:`Waiting for pool capacity`,fill:0,priority:0}:{label:`Preparing next disk`,fill:0,priority:0};let a=Jp(e,n);if(a){if(a.segmentsCollected>=10)return{label:`Filling from write cache`,fill:$p(a),priority:3};let n=Xp(a),r=Yd(e,t)>df(e,t),i=n.some(t=>!xm(e,t.size));return{label:r||i?`Filling from write cache`:n.length?`Waiting for Factory demand to clear`:`Waiting for staging`,fill:((a.segmentsCollected??0)+Qp(a))/10,priority:r||i?3:2}}if(n!==r)return{label:`Preparing next disk`,fill:0,priority:0};let o=pm(e,n),s=i.diskCache?.[n]??0;if(o){let t=gm(e,n);return{label:t?`Waiting for Factory demand to clear`:`Filling from read cache`,fill:hm(o),priority:t?2:3}}if(s>=n&&xm(e,n))return{label:`Waiting for Factory demand to clear`,fill:1,priority:2};let c=Yd(e,t)>0;return{label:c?`Filling read cache`:`Waiting for staging`,fill:s/n,priority:c?3:2}},ID=({poolIndex:e,state:t})=>{let n=bd(t,e);if(!n)return null;let{readSize:r,remainingSizes:i,restored:a,total:o}=n,s=i.map(n=>({size:n,...FD(t,e,n,r)})).reduce((e,t)=>!e||t.priority>e.priority?t:e,null),c=Math.min(100,Math.max(0,Math.floor(s.fill*100)||0)),l=`${Tp(s.size,e)} disk`;return(0,q.jsxs)(OD,{"aria-label":`Pool Flush recovery`,role:`region`,children:[(0,q.jsxs)(kD,{role:`progressbar`,"aria-label":s.label,"aria-valuenow":c,"aria-valuetext":`${c}% for ${l}`,"aria-valuemin":0,"aria-valuemax":100,$progress:c,children:[(0,q.jsx)(`strong`,{children:l}),(0,q.jsxs)(ND,{"aria-hidden":`true`,children:[c,`%`]}),(0,q.jsx)(AD,{children:s.label})]}),(0,q.jsxs)(jD,{role:`progressbar`,"aria-label":`Disks restored`,"aria-valuemax":o,"aria-valuemin":0,"aria-valuenow":a,"aria-valuetext":`${a} of ${o} disks restored`,$progress:a/o*100,children:[(0,q.jsx)(MD,{$total:o,"aria-hidden":`true`,children:Array.from({length:o},(e,t)=>(0,q.jsx)(`span`,{},t))}),(0,q.jsxs)(PD,{"aria-hidden":`true`,children:[a,`/`,o]})]})]})},LD=G.div`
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

  ${e=>e.$tabletSinglePage&&W`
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

        ${e.$multiplePools&&W`
          > [data-foundry-pool] {
            grid-column: auto;
          }
        `}
      }
    }
  `}
`,RD=G.p`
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
    ${e=>e.$bonusActive&&W`font-size: ${e.theme.type.scale.sm.size};`}
  }
`,zD=G.button`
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
`,BD=({theme:e})=>W`
  border: 1.5px solid color-mix(in srgb, ${e.color.borderStrong} 65%, ${e.color.text});
  box-shadow: ${e.shadow.md};
`,VD=({theme:e})=>`color-mix(in srgb, ${e.color.surfaceSunken} 45%, ${e.color.surface})`,HD=G.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;

  ${e=>W`
  button {
    background-color: ${VD(e)};
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`}
`,UD=G(W9)`
  width: 100%;
  padding: 0;
  overflow: hidden;
  ${BD}
  ${e=>e.$showDiskPasses&&W`gap: 0;`}

  button {
    background-color: ${VD};
    border: 0;
    border-radius: 0;
    min-block-size: ${e=>e.$showDiskPasses?`3rem`:`auto`};
  }
`,WD=G.p`
  margin: 0;
  padding: 0.42rem 0.68rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  line-height: 1.35;
  border-top: 1px solid ${e=>e.theme.color.border};
`,GD=e=>{if(!Number.isFinite(e))return`—`;let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:bu(t)},KD=(e,t,n,r)=>io(e,t,t,n,r),qD=(e,t,n,r)=>{if(!(n>0))return 1/0;let i=Math.max(0,e-t);return i===0?e/n:r>0?Math.max(e/n,i/r):1/0},JD=(e,t,n,r)=>{let i=KD(e,t,n,r);return i===null?null:GD(i)},YD=G.div`
  display: flex;
  gap: ${e=>e.theme.space.sm};
  width: 100%;

  > button {
    flex: 1;
    min-width: 0;
  }
`,XD=G.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 0;
`,ZD=Nn`
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
`,QD=G.span`
  display: inline-block;
  animation: ${ZD} 1.2s steps(4, jump-none) infinite;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,$D=G.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  grid-template-rows: auto auto;
  column-gap: ${e=>e.theme.space.md};
  width: 100%;
  min-width: 0;
  text-align: left;
`,eO=G.span`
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
`,tO=G.span`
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
`,nO=G.span`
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
`,rO=G.span`
  grid-column: 3;
  grid-row: 2;
  align-self: end;
  justify-self: end;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,iO=G.span`
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,aO=G(QE)`
  margin-top: 0;
`,oO=G.span`
  font-size: 0.75em;
  font-weight: 500;
  opacity: 0.85;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,sO=G(W9)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${BD}
  ${e=>e.$boosted&&HT}
`,cO=G(W9)`
  width: 100%;
  display: grid;
  align-items: stretch;
  padding:0;
  gap:0;
  overflow:hidden;
  ${BD}
  ${e=>e.$boosted&&HT}
  & > * {min-width:0}
  & > :first-child {border:0;border-radius:0;box-shadow:none;background:none}
  & > :not(:first-child) {border-top:1px solid ${e=>e.theme.color.border}}
  ${e=>e.$selected&&W`border-color:${e=>e.theme.color.accent};`}
`,lO=G.section`
  display:flex;
  flex-direction:column;
  padding:${e=>e.$power?`.35rem .75rem .5rem`:`.55rem .75rem`};
  gap:.4rem;
  min-width:0;
`,uO=G.div`
  padding: calc(0.6rem - 1px) 0.75rem 0.6rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  &:empty {
    display: none;
  }
`,dO=G.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;
`,fO=G.div`
  ${e=>e.$panel?W`padding-top: ${e.theme.space.xs};`:W`display: contents;`}
`,pO=G(W9)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${BD}
  ${e=>e.$boosted&&HT}

  > :first-child {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
`,mO=G.button`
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
`,hO=G.div`
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  pointer-events: none;
`,gO=G.button`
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
`,_O=G.div`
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
`,vO=G.h3`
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
`,yO=G.span`
  flex-shrink: 0;
`,bO=G(G.span`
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
`,xO=G.div.attrs(aa)`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 0.75rem;
  border: 0;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  ${ia}
  background-color: ${VD};
`,SO=G(xO)`
  position: relative;
`,CO=G(xO)`
  align-items: stretch;
  padding-top: calc(0.6rem - 1px);
  border-top: 1px solid ${e=>e.theme.color.border};
  border-radius: 0;
`,wO=G.div`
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
`,TO=G(xO).attrs(e=>({$progressColor:e.theme.color.accent}))`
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
`,EO=G(xO)`
  position: relative;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
`,DO=(e,t,n,r=!0)=>{let i=Hf(t,n),a=i&&e>0&&e<i.divisor?Hf(e,n):i;return r?Zf(e,a):Yf(e,a)},OO=(e,t,n=``)=>{let r=n===`/s`?np(e):Hf(e,!0);return`${Qf(e/r.divisor)} → ${Qf(t/r.divisor)} ${r.symbol}${n}`},kO=(e,t)=>Yf(e,Hf(e,t)),AO=5e3,jO=e=>/^[\d,]+(\.0+)?(\s|$)/.test(e),MO=e=>{let[t,n]=(0,U.useState)(null),[r,i]=(0,U.useState)(0);return(0,U.useEffect)(()=>{let e=()=>i(e=>e+1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[]),(0,U.useEffect)(()=>{if(n(null),!jO(e))return;let t=setTimeout(()=>n(e),AO);return()=>clearTimeout(t)},[e,r]),t===e},NO=({bits:e,capacity:t,poolIndex:n,bonusActive:r,fullForDisplay:i})=>{let a=i?Tp(t,n):Np(e,n),o=MO(a)&&!i?Mp(e,n):a;return(0,q.jsx)(RD,{$bonusActive:r,children:o})},PO=e=>Math.min(100,Math.max(0,e)),FO=G.span`
  font-size: 0.7rem;
  color: ${e=>e.theme.color.textMuted};
`,IO=8,LO=G.div`
  display: grid;
  grid-area: 2 / 1 / 3 / -1;
  grid-template-columns: 1fr 40% 1fr;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  font-size: 0.7rem;
  font-variant-numeric: tabular-nums;

  ${e=>!e.$hasBonus&&W`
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
`,RO=G.span`
  justify-self: start;
  text-align: left;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,zO=G.span`
  justify-self: end;
  font-weight: 600;
  color: ${e=>e.theme.color.warn};
  white-space: nowrap;
`,BO=G.span`
  grid-column: 3;
  justify-self: end;
  text-align: right;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,VO=G.div`
  position: relative;
  min-width: 0;
  height: ${IO}px;
  border-radius: ${e=>e.theme.radius.pill};
  background: transparent;
  overflow: hidden;
`,HO=G(G.div`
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
`,UO=G.span`
  filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.85));
`,WO=({capacityText:e,bonusPercent:t=0,ariaLabel:n,timeLeftText:r=null,bufferNoun:i=`buffer`})=>{let a=Math.min(100,Math.max(0,t)),o=a>0;return(0,q.jsxs)(LO,{$hasBonus:o,children:[(0,q.jsxs)(RO,{children:[`max `,e]}),o&&(0,q.jsx)(VO,{role:`progressbar`,"aria-label":`${n} ping bonus`,"aria-valuenow":Math.round(a),"aria-valuetext":`+${Math.round(a)}%`,"aria-valuemin":0,"aria-valuemax":100,children:(0,q.jsx)(HO,{$widthPercent:a/100*100})}),o&&(0,q.jsxs)(zO,{children:[`+`,Math.round(a),`% `,(0,q.jsx)(UO,{children:`👆`})]}),!o&&r&&(0,q.jsxs)(BO,{title:`Estimated time until this ${i} is full, following the fill multiplier and assuming nothing else draws from it`,children:[`⏳ `,r]})]})},GO=[[10,[229,72,77]],[100,[59,130,246]],[1e3,[48,164,108]]],KO=e=>{let t=GO.length-1;if(e<=GO[0][0])return`rgb(${GO[0][1].join(`,`)})`;if(e>=GO[t][0])return`rgb(${GO[t][1].join(`,`)})`;let n=GO.findIndex(([t])=>e<=t),[r,i]=GO[n-1],[a,o]=GO[n],s=Math.log(e/r)/Math.log(a/r);return`rgb(${i.map((e,t)=>Math.round(e+(o[t]-e)*s)).join(`,`)})`},qO=e=>{let{intro:t}=e,n=vp(e),r=hp(e);return r&&!t.diskBuild&&!gp(e)&&!n?hd(yp(e)):t.diskBuild?hd(t.diskBuild.size):t.diskBuildQueued&&!n&&!r?hd(mp(e)):null},JO=e=>{let{state:t}=e.game,n=Ed(t),r=e.inlinePower&&e.showPower?RE(t):0,i=Math.max(n,r),[a,o]=(0,U.useState)(null),[s,c]=(0,U.useState)(null),[l,u]=(0,U.useState)({tier:0}),d=e.powerEntry&&e.inlinePower&&n>0?Math.max(1,Math.min(i,e.powerEntry.tierIndex??1)):null;(0,U.useEffect)(()=>{d!=null&&(u({tier:d,power:!0}),c(d))},[e.powerEntry,d]),(0,U.useEffect)(()=>{o(null),c(e=>e>i?null:e)},[n,i]);let f=qO(t),p=s>=1&&s<=i?s:f>=1&&f<=n?f:n,m=!!(e.tabletSinglePage&&t.intro.mainGameUnlocked&&(Ff(t)||r>0)&&i>0);return(0,q.jsx)(R9,{bare:e.inlinePower,closable:!1,defaultId:`pool-${p}`,requestedId:d==null?null:`pool-${d}`,enabled:m,label:e.inlinePower?`Tier details`:`Pool details`,mainWidth:e.inlinePower?`25rem`:`30rem`,preferDefault:!0,children:(0,q.jsx)(YO,{...e,highestPowerTier:r,openCards:l,setOpenCards:u,expandedPoolIndex:a,panelPool:p,setExpandedPoolIndex:o,setPickedPoolIndex:c})})},YO=({game:e,focusNonce:t=0,showOfflineProgress:n=!0,tabletSinglePage:r=!1,showMission:i=!0,onIntroPingMount:a,onOpenFactory:o,onOpenPower:s,expandedPoolIndex:c,panelPool:l,setExpandedPoolIndex:u,setPickedPoolIndex:d,openCards:f,setOpenCards:p,showPower:m,iPadLayout:h,inlinePower:g=!1,highestPowerTier:_=0})=>{let{actions:v,claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x,state:S}=e,{intro:C}=S,w=B9(),T=qO(S)!=null,E=i?G5(S):null,D=E?.page===`foundry`||E?.now.action===`Open the Factory`?E:null,O=C.bits>=C.capacity,k=MO(DO(C.bits,C.capacity,C.byteCreated,!0)),A=!C.byteCreated&&C.bits>=8,j=Ff(S),M=j&&![C.disksBuiltTotal,C.disks,C.poolExponentBonuses].some(e=>Object.values(e??{}).some(e=>e>0)),N=Ed(S),P=Od(C,N),F=N>=2&&C.byteCreated,[ee,te]=(0,U.useState)(!1),I=(0,U.useId)(),L=w?l:c===0?null:c??N,[R,ne]=(0,U.useState)(null),re=(0,U.useRef)(null),ie=(0,U.useCallback)(()=>ne(null),[]),ae=e=>ne(t=>t===e?null:e),oe=e=>`${$f(rp(e))}/s`,z=Ju(C),B=Qg(C),se=C.byteCreated?oe(td(C)):null,ce=Zu(C),le=C.dataStreamTapBonusPercent??0,V=C.byteCreated?JD(C.bits,C.capacity,z*B*Qu(C),P):null,H=hp(S),ue=yp(S),de=mp(S),fe=xp(S,de),pe=bp(S,de),me=hd(de),he=Math.max(0,Yd(S,me)-df(S,me)),ge=vp(S),_e=gp(S),ve=zu(C).toFixed(3),ye=zu({...C,unlockedDiskSteps:Ru(C)+1}).toFixed(3),be=Cp(dp(Ru(C)+1)),{requestReset:xe,dialog:Se}=bS([e.savesMeta?.activeSlotId,e.sandboxActive,S.era?.count,Ru(C),_e].join(`:`)),Ce=()=>{_e&&xe({key:`reformat`,prestige:!0,icon:`💿`,title:`Unlock ${be} disks?`,confirmLabel:`Reformat`,gain:[`${be} disks`,`Bitrate exponent ${ve} → ${ye}`],lose:[`Live Foundry balances`,`Pool compactions`,`Power units in automated tiers`],keep:[`Factory`,`Manual Power units`,`Previous upgrade levels for Data Stream, disks and lakes`],run:v.unlockNextDiskSize})},we=j?Fp(S):[],Te=!H&&Ip(S),Ee=C.diskBuild,De=!H&&!ge&&ff(S)&&!Te&&!Ee,Oe=Math.min(pe,Sp(S,de)),ke=Math.min(pe,Math.floor(Oe+1e-9)),Ae=ke===pe?100:PO((Oe-ke)*100),je=Ae===100?100:Math.min(99,Math.floor(Ae+1e-9)),Me=Oe>0||C.diskBuildQueued,Ne=Ee?PO(100-Ee.remainingSeconds/Ee.totalSeconds*100):ge?100:Me?PO(Oe/pe*100):0,Pe=Cm(S,de),Fe=bf(S),Ie=!Fe&&gf(S),Le=yf(S),Re=!!C.capacityUpgradeQueued,ze=!!C.speedUpgradeQueued,Be=Re||ze,Ve=od(C),He=sd(C),Ue=id(C.capacity),We=`×${Qf(Ue/C.capacity)}`,Ge=kO(Ue,!0),Ke=Vu(C),qe=Ju(Ke?{...C,capacity:Ue}:{...C,speedCapacity:vf(C)}),Je=`${rp(qe)}/s`,Ye=z>0?`×${Number((qe/z).toFixed(2))}`:``,Xe=PO(C.bits/8*100),Ze=PO((C.capacityUpgradeProgress??0)/Ve*100),Qe=PO((C.speedUpgradeProgress??0)/He*100),$e=ze?Qe:Ze,et=ld(C),tt=et?.cost??0,nt=et?.progress??0,rt=et?.multiplierPercent??100,it=oe(et?.rate??0),at=et?.rate??0,ot=GD(at>0&&tt>0?Math.max(0,tt-nt)/at:1/0),st=PO(C.bits/C.capacity*100),ct=()=>{Te?v.provisionDisk():v.queueDiskBuild()},lt=C.diskBuildQueued,ut=`${ke}/${pe}`,dt=!Me&&pe>1?` · ${ut}`:``,ft=`Build ${Cp(de)} Disk`,pt=!!lt&&!Ee&&!ge&&!H,mt=Me&&!Ee&&!ge&&!H&&!_e,ht=Te?he>0?`building`:`waiting for staging`:De?`after disk fill`:`waiting for pool`,gt=H&&!Ee&&!_e&&!ge,_t=hd(ue),vt=gt?Wd(S,_t)*ef(S,_t):0,yt=gt?Math.max(0,Yd(S,_t)-df(S,_t)):0,bt=H?C.diskBuild?`waiting for build`:xd(S,_t)?`waiting for earlier pool`:Sd(S,_t)?`waiting for pool`:qd(S,_t)<ue||!(vt>0)?`waiting for pool capacity`:yt<=0?`waiting for staging`:null:null,xt=C.lowerRebuild?.size===ue?PO(C.lowerRebuild.progress*100):0,St=gt?dp(Ru(C)-1):ue,Ct=St>ue?`${Cp(ue)} → ${Cp(St)}`:`${Cp(ue)} disks`,wt=Math.min(99,Math.floor(xt)),Tt=Math.min(9,C.disksBuiltTotal?.[ue]??0),Et=Math.max(0,(1-xt/100)*ue),Dt=Math.min(Et,yt),Ot=gt&&!bt?rf(S,_t)*nf(S,_t):0,kt=Et>Dt,At=bt?1/0:qD(Et,Dt,vt,Ot),jt=Ee?{icon:`🏗`,label:`Building ${Cp(Ee.size)} Disk`,status:`${Math.ceil(Ee.remainingSeconds)}s left`}:ge?{icon:`✅`,label:`All Pools Complete (${Cp(de)})`,status:null}:H?{icon:`🔁`,label:ft,status:`Rebuilding ${Cp(ue)} first · ${bt??`automatic`}`}:lt?{icon:`⏳`,label:`Building ${Cp(de)} Disk`,status:`Queued · ${ht}`}:Te?{icon:`🏦`,label:ft,status:`Ready · ${Cy} ${Cp(fe)}${dt}`}:{icon:`🏦`,label:ft,status:`${Cy} ${Cp(fe)}${dt} · tap to queue`,reason:De?`disk fill comes first`:`pool not ready (offline, rebuilding or too small)`},Mt=ef(S,H?_t:me),Nt=100*Mt,Pt=H?vt:Wd(S,me)*Mt,Ft=`${$f(rp(Pt))}/s`,It=gt?xt:Ne,Lt=Math.max(0,(pe-Oe)*de),Rt=rf(S,me)*nf(S,me),zt=Math.min(Lt,he),Bt=Pt>0?zt/Pt+(Lt-zt)/Math.max(Math.min(Pt,Rt),Number.MIN_VALUE):1/0,Vt=H?GD(At):De?`—`:GD(Bt),Ht=gt||j&&!ge&&!Ee&&Pt>0&&lt,Ut=(0,q.jsx)(J,{"aria-label":`reformat to unlock disk size`,onClick:Ce,title:`Reformat the Byte Foundry to unlock ${be} disks. The Foundry rebuilds automatically up to its previous upgrade levels. Power tiers with Auto-charge and pool compactions restart. The bitrate exponent rises ${ve} → ${ye}.`,type:`button`,variant:`prestige`,children:(0,q.jsxs)(XD,{children:[(0,q.jsxs)(`span`,{children:[`🔁 Reformat: unlock `,be,` Disks`]}),(0,q.jsx)(oO,{children:`Bitrate exponent ${ve} → ${ye} · auto-rebuilds to your highs`})]})}),Wt=Lp(S),Gt=(0,q.jsx)(J,{"aria-label":`install first disk`,onClick:v.installStarterDisk,type:`button`,variant:`info`,$pulse:!0,children:(0,q.jsxs)(XD,{children:[(0,q.jsxs)(`span`,{children:[`💾 Install `,Cp(de),` Disk`]}),(0,q.jsx)(oO,{children:`Free · ready at once`})]})}),Kt=_e?Ut:Wt?Gt:(0,q.jsxs)(J,{"aria-label":Ee?`disk array rebuilding`:ge?`disk ladder complete`:`build disk`,"aria-description":jt.reason?`${jt.status} (${jt.reason})`:jt.status??void 0,disabled:!!Ee||ge||H,onClick:ct,title:Ee?`Building ${Cp(Ee.size)} — ${Math.ceil(Ee.remainingSeconds)}s (array offline)`:ge?`All ${md()} storage pools are complete through ${Cp(de)}`:H?`Smaller sizes are rebuilt first (one staging fill per disk, no provisioning cost) (${Cp(ue)} now); ${Cp(de)} unlocks for provisioning once they are done`:lt?`Armed — draws from the pool staging at the pool's fixed bandwidth${De?` once Disk Fill is done`:``} (${ke}/${pe} passes so far)`:Te?C.mainGameUnlocked?Pe?`Costs ${Cp(fe)}, paid in ${pe} pass${pe===1?``:`es`} of ${Cp(de)} each (${ke}/${pe} collected) — creates an empty ${Cp(de)} container; its cache fills it automatically, and once full it is pulled right away to complete a ${Pe} level`:`Costs ${Cp(fe)}, paid in ${pe} pass${pe===1?``:`es`} of ${Cp(de)} each (${ke}/${pe} collected) — creates an empty ${Cp(de)} container; its cache fills it automatically; it is pulled once its matching tier reaches the matching level`:`Uses ${Cp(fe)} from this Storage Pool. The disk starts empty and fills on its own.`:De?`Disk Fill comes first — click to arm this build so it starts the instant it is your turn`:`The pool isn't ready yet (offline, rebuilding or too small) — click to arm this build so it starts as soon as it is (${ke}/${pe} passes so far)`,type:`button`,variant:ge||H?`neutral`:lt?`smart`:Te?`info`:`neutral`,$progress:mt?Ae:It,$pulse:pt,children:[Ht?(0,q.jsxs)($D,{children:[(0,q.jsxs)(eO,{children:[jt.icon,` `,gt?Ct:`${Cp(de)} Disk…`]}),(0,q.jsx)(tO,{children:gt?bt?bt[0].toUpperCase()+bt.slice(1):`Reprovisioning`:ht[0].toUpperCase()+ht.slice(1)}),(0,q.jsxs)(nO,{children:[gt?wt:mt?je:Math.floor(It),`%`]}),(!gt||!bt)&&(0,q.jsxs)(iO,{style:{color:KO(Nt)},title:`Pool fill bandwidth funding this disk`,children:[`📶 `,Ft]}),Vt!==`—`&&(0,q.jsxs)(rO,{title:gt?`Estimated time to fill the current disk at the present rate`:void 0,children:[`⏳ `,gt&&kt?`~`:``,Vt]})]}):(0,q.jsxs)(XD,{children:[(0,q.jsxs)(`span`,{children:[jt.icon,` `,jt.label,pt?`…`:``]}),(jt.status||mt)&&(0,q.jsx)(oO,{children:[jt.status,mt?`${je}% this pass`:null].filter(Boolean).join(` · `)})]}),!mt&&!gt&&(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`byte foundry disk build progress`,"aria-valuenow":Math.round(It),"aria-valuemin":0,"aria-valuemax":100})]}),qt=R===null||R===`stream`&&!!se||R===`upgrade`&&C.byteCreated&&Be&&!!et||j&&Array.from({length:N},(e,t)=>`pool-${t+1}`).some(e=>R===e||R?.startsWith(`${e}-`));(0,U.useEffect)(()=>{qt||ne(null)},[qt]);let Jt=R===`stream`,Yt=null;if(Jt){let e=Xu(C),t=0;for(let e=1;e<=N;e+=1)t+=Wd(S,e);Yt=[{label:`Bitrate now`,value:se},{label:`Base Bitrate`,value:oe(z)},...B===1?[]:[{label:`Compute Boost`,value:`×${B}`}],{label:`Fill multiplier`,value:`${Math.round(e)}%`},...le>0?[{label:`Remaining Ping bonus`,value:`+${Math.round(le)}%`}]:[],{label:`Bitrate exponent`,value:ve},...j&&N>0?[{label:`Reserved by pools`,value:oe(Math.min(z,t))}]:[],...et?[{label:`Upgrade bar drawing`,value:it}]:[],{label:`Buffer`,value:`${Math.floor(st*10)/10}% full`},{label:`Time to full`,value:V??(O?`Full`:`—`)},...Le&&!Be?[{label:`After Upgrade Bitrate`,value:`${Je} (${Ye})`}]:[]]}let Xt=R===`upgrade`&&!!et,Zt=Xt?[{label:`Draw now`,value:it},{label:`Base Bitrate`,value:oe(z)},{label:`Data Stream delivers`,value:se},{label:`Progress`,value:`${ep(nt)} / ${ep(tt)}`},{label:`Time left`,value:ot},...et.kind===`speed`?[{label:`Bitrate after`,value:OO(z,qe,`/s`)}]:[{label:`Capacity after`,value:OO(C.capacity,Ue)},...Ke?[{label:`Bitrate after`,value:OO(z,qe,`/s`)}]:[]]]:null,Qt=C.byteCreated&&j?(0,q.jsxs)(UD,{"aria-label":`Disks`,$showDiskPasses:mt||gt,"data-side-panel-top-pair":!0,children:[Kt,mt&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`Current disk build pass`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":je}),(0,q.jsxs)(TO,{role:`progressbar`,"aria-label":`Disk build passes completed`,"aria-valuemin":0,"aria-valuemax":pe,"aria-valuenow":ke,"aria-valuetext":`${ke} of ${pe} passes`,$progress:ke/pe*100,children:[(0,q.jsx)(wO,{"aria-hidden":`true`,"data-provision-pass-segments":!0,children:Array.from({length:pe},(e,t)=>(0,q.jsx)(`span`,{},t))}),(0,q.jsx)(`strong`,{"aria-hidden":`true`,children:ut})]})]}),gt&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`Current disk refill during reprovisioning`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":wt}),(0,q.jsxs)(TO,{role:`progressbar`,"aria-label":`${Cp(ue)} disks restored`,"aria-valuemin":0,"aria-valuemax":9,"aria-valuenow":Tt,"aria-valuetext":`${Tt} of 9 disks restored`,$progress:Tt/9*100,children:[(0,q.jsx)(wO,{"aria-hidden":`true`,"data-reprovision-disk-segments":!0,children:Array.from({length:9},(e,t)=>(0,q.jsx)(`span`,{},t))}),(0,q.jsxs)(`strong`,{"aria-hidden":`true`,children:[Tt,`/`,9]})]})]}),M&&!Wt&&(0,q.jsx)(WD,{children:C.mainGameUnlocked?`Disks fill with Foundry data and automatically complete matching Factory levels. Then they refill.`:`Building uses data from this Storage Pool. A finished disk fills and refills.`})]}):null;return(0,q.jsxs)(LD,{$tabletSinglePage:r&&C.mainGameUnlocked&&!w,$multiplePools:N>1,children:[(0,q.jsxs)(z9,{show:!g&&T,children:[n&&(0,q.jsx)(Xw,{capRaisable:xc(S),claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x}),(0,q.jsx)($7,{title:`Byte Foundry`,help:U5(`foundry`,S)}),(0,q.jsx)(DD,{mission:D,onShown:e.actions?.recordMissionShown,onContinue:C.mainGameUnlocked&&D?.now.action?o:void 0}),s&&m&&!O2(S,`power`)&&Jc(S,{kind:`powerPageUnlocked`})&&(0,q.jsx)(J,{type:`button`,variant:`primary`,onClick:()=>s(),children:`⚡ Power is unlocked: open it`}),(0,q.jsxs)(pO,{"aria-label":`Data Stream`,$boosted:RT(C),"data-side-panel-top-pair":!0,children:[(0,q.jsx)(SO,{as:C.mainGameUnlocked?`div`:`section`,"aria-label":C.mainGameUnlocked?void 0:`data stream balance`,$progress:st,children:(0,q.jsxs)(hO,{children:[(0,q.jsxs)(_O,{children:[(0,q.jsx)(vO,{children:F?(0,q.jsx)(gO,{type:`button`,"aria-expanded":ee,"aria-controls":I,onClick:()=>te(e=>!e),children:(0,q.jsxs)(`span`,{children:[(0,q.jsx)(aE,{children:`🌊`}),`Data Stream`]})}):(0,q.jsxs)(`span`,{children:[(0,q.jsx)(aE,{children:`🌊`}),`Data Stream`]})}),(0,q.jsx)(RD,{$bonusActive:le>0,children:Ap(S)?kO(C.capacity,C.byteCreated):DO(C.bits,C.capacity,C.byteCreated,!k)}),se&&(0,q.jsxs)(bO,{ref:Jt?re:void 0,$color:KO(ce),title:`Delivered bitrate at ${Math.round(ce)}% fill multiplier`,"aria-label":`data stream bitrate ${se}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":Jt,"aria-controls":Jt?`data-stream-speed-details`:void 0,onClick:()=>ae(`stream`),children:[`📶 `,se]}),Jt&&(0,q.jsx)(j7,{anchorRef:re,id:`data-stream-speed-details`,onClose:ie,title:`Data Stream bitrate`,rows:Yt}),(0,q.jsx)(WO,{capacityText:kO(C.capacity,C.byteCreated),bonusPercent:le,timeLeftText:V,ariaLabel:`data stream fill-based bitrate multiplier`})]}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`data stream bit balance`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":C.capacity})]})}),C.byteCreated&&Be&&(0,q.jsxs)(CO,{"aria-label":ze?`upgrade bitrate`:`upgrade capacity`,as:`section`,title:ze?`Upgrading Bitrate — pulling the Data Stream's Bitrate into the bar`:`Upgrading to ${Ge} — pulling the Data Stream's base Bitrate into the bar`,children:[(0,q.jsxs)($D,{children:[(0,q.jsxs)(eO,{children:[(0,q.jsx)(aE,{children:`⏫`}),`Upgrading`,(0,q.jsx)(QD,{children:`…`})]}),(0,q.jsxs)(tO,{children:[(0,q.jsx)(aE,{children:ze?`📶`:`🌊`}),ze?OO(z,qe,`/s`):OO(C.capacity,Ue)]}),(0,q.jsxs)(nO,{children:[Math.floor($e),`%`]}),(0,q.jsxs)(bO,{ref:Xt?re:void 0,$color:KO(rt),style:{gridColumn:3,gridRow:1,alignSelf:`start`,justifySelf:`end`},title:`Upgrade draw at a constant 1x Bitrate`,"aria-label":`upgrade draw bitrate ${it}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":Xt,"aria-controls":Xt?`upgrade-speed-details`:void 0,onClick:()=>ae(`upgrade`),children:[`📶 `,it]}),Xt&&(0,q.jsx)(j7,{anchorRef:re,id:`upgrade-speed-details`,onClose:ie,title:et.kind===`speed`?`Upgrade Bitrate draw`:`Upgrade Capacity draw`,rows:Zt}),(0,q.jsxs)(rO,{children:[`⏳ `,ot]})]}),(0,q.jsx)(aO,{$fill:Math.min(1,Math.max(0,$e/100)),"aria-hidden":`true`}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`data stream upgrade progress`,"aria-valuenow":Math.round($e),"aria-valuemin":0,"aria-valuemax":100})]}),(A||C.byteCreated&&!Be)&&(0,q.jsxs)(HD,{children:[A&&(0,q.jsxs)(J,{"aria-label":`compile 8 bits into a Byte`,onClick:v.combineIntroByte,type:`button`,variant:`primary`,$progress:Xe,children:[(0,q.jsx)(la,{children:`🔗 Compile into a Byte`}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`byte foundry compile progress`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":8})]}),C.byteCreated&&!Be&&(0,q.jsx)(YD,{children:!Be&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(J,{"aria-label":`upgrade data stream capacity`,disabled:!Ie,onClick:v.pickIntroCapacityMilestone,title:Ie?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling makes Capacity ten times bigger${Ke?` and raises Bitrate with it`:``}`:Fe?`Upgrade Bitrate first: it is much quicker`:`Capacity is already at its maximum`,"aria-description":Ie?`Costs ${ep(Ve)}; capacity ${Ge}${Ke?` and bitrate ${Je}`:``} after upgrading`:void 0,type:`button`,variant:Ie?`prestige`:`neutral`,children:(0,q.jsxs)(XD,{children:[(0,q.jsx)(`span`,{children:Ke?`Upgrade`:`Upgrade Capacity`}),(0,q.jsx)(oO,{children:Ie?`🏷️ ${ep(Ve)} · holds ${We}${Ke?` · 📶 ${Ye}`:``}`:Fe?`Upgrade Bitrate first`:`Max capacity`})]})}),!Ke&&(0,q.jsx)(J,{"aria-label":`upgrade data stream bitrate`,disabled:!Le,onClick:v.queueIntroSpeedUpgrade,title:Le?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling raises Bitrate`:`Base Bitrate cannot exceed Capacity^${ve} — upgrade Capacity first`,"aria-description":Le?`Costs ${ep(He)}; bitrate ${Je} after upgrading`:void 0,type:`button`,variant:Le?`prestige`:`neutral`,children:(0,q.jsxs)(XD,{children:[(0,q.jsx)(`span`,{children:`Upgrade Bitrate`}),(0,q.jsx)(oO,{children:Le?`🏷️ ${ep(He)} · ${Ye} faster`:`Needs Capacity`})]})})]})})]}),F&&(0,q.jsx)(FT,{state:S,speed:P,maximum:N,id:I,hidden:!ee,onSave:v.saveFoundrySpeed},`${N}:${P}`)]}),!C.byteCreated&&(0,q.jsx)(zD,{ref:a,"aria-label":`ping to generate a bit`,disabled:O,onClick:v.tapIntroBit,type:`button`,children:`👆 Ping`}),(!g||!w)&&Qt]}),Array.from({length:Math.max(j?N:0,_)},(t,n)=>{let r=n+1;if(!j||r>N){let t=K[n].symbol;return(0,q.jsx)(U9,{id:`pool-${r}`,title:`${t} Power`,onOpenChange:(e,{byPlayer:t}={})=>{e&&t&&d(r)},children:n=>{let i=e=>{n.wide?n.show(e):p(e=>e.tier===r?{...e,power:h||!e.power}:{tier:r,power:!0})},a=(a=!1)=>(0,q.jsx)(cO,{$selected:n.wide&&!a&&n.open,"data-tier-stack":r,"data-tier-detail":a||void 0,children:(0,q.jsx)(lO,{$power:!0,"aria-label":`${t} Power card`,children:(0,q.jsx)(LE,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!a&&(n.wide||!(h||f.tier===r&&f.power)),onOpen:a?void 0:i,phoneToggle:!n.wide&&!h,boostStatus:zE(Yg(C),r),tierLabel:t})})});return(0,q.jsxs)(q.Fragment,{children:[a(),n.wide&&n.render((0,q.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[Qt,a(!0)]}))]})}},r)}let i=rf(S,r),a=Yd(S,r),o=qd(S,r),c=o>0?PO(a/o*100):0,l=a>=o,y=$d(S,r),b=Qd(S,r),x=Nd(C,r,N),w=Md(C,r),T=`${I}-pool-${r}`,E=JD(a,o,i*t_(C,r)*ef(S,r),x),D=Wh(S,r),O=we.filter(e=>hd(e)===r),k=L===r,A=(e,{byPlayer:t}={})=>{u(t=>e?r:(t??N)===r?0:t),t&&d(t=>e?r:t===r?null:t)},M=K[r-1]?.symbol??`#${r}`,P=e=>`${$f(rp(e))}/s`,ee=P(i*nf(S,r)),te=R===`pool-${r}`||R?.startsWith(`pool-${r}-`),ne=null,oe=Wd(S,r);if(te){let e=0;for(let t=1;t<r;t+=1)e+=Wd(S,t);let t=Zd(S,r);ne=[{label:`Fill bandwidth now`,value:ee},{label:`Available (before multiplier)`,value:P(i)},{label:`Bandwidth (theoretical)`,value:P(oe)},{label:`Data Stream bitrate`,value:P(z)},...r>1?[{label:`Taken by earlier pools`,value:P(Math.min(z,e))}]:[],{label:`Fill multiplier`,value:`${Math.round(t)}%`},{label:`Ping bonus (refill and transfers)`,value:`+${Math.round(b)}%`},{label:`Staging`,value:`${Math.floor(c*10)/10}% full`},{label:`Time to full`,value:E??(l?`Full`:`—`)},...D?[{label:`Draining to Data Lake`,value:P(oe*ef(S,r))}]:[]]}return(0,q.jsx)(U9,{id:`pool-${r}`,onOpenChange:A,open:k,title:`${M} Pool`,children:t=>{let n=(n=!1)=>{let u=g&&t.wide?`pool-${r}-${n?`detail`:`list`}`:`pool-${r}`,d=R===u,D=e=>n||!t.wide&&(h||f.tier===r&&!!f[e]),k=Yg(C),A=g&&m&&(sh(S,r)||_>=r),j=(e,i)=>{t.wide?n||t.show(i):p(t=>t.tier===r?{...t,[e]:h||!t[e]}:{tier:r,[e]:!0})},P=g?D(`pool`):t.open,te=D(`lake`),I=D(`power`),L=zE(k,r),z=(0,q.jsxs)(fO,{$panel:!g&&t.wide,children:[F&&(0,q.jsx)(FT,{id:T,label:`Pool speed`,state:S,speed:x,maximum:N,followsDataStream:w===null,onSave:e=>v.savePoolFoundrySpeed(r,e),onFollowDataStream:w===null?void 0:()=>v.savePoolFoundrySpeed(r,null)},`${N}:${x}:${w}`),(0,q.jsxs)(dO,{children:[O.map(e=>(0,q.jsx)(iE,{actions:v,size:e,state:S},e)),!g&&(0,q.jsx)(_D,{actions:v,onOpenPower:s,state:S,bare:!0,tierIndex:r})]})]}),B=(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(sO,{"data-foundry-pool":r,"aria-label":`pool ${r}`,$boosted:!g&&BT(C,r),children:[(0,q.jsxs)(EO,{$progress:c,children:[(0,q.jsx)(mO,{type:`button`,onClick:()=>{b>=100&&z0(),v.tapPoolBuffer(r)},"aria-label":`ping pool ${r} staging`}),(0,q.jsxs)(hO,{children:[(0,q.jsxs)(_O,{children:[(0,q.jsx)(vO,{children:(0,q.jsxs)(gO,{type:`button`,"aria-expanded":P,"aria-controls":t.wide?t.controls:P&&F?T:void 0,"aria-label":g?`${M} Pool`:t.wide?`pool ${r} details`:`${P?`collapse`:`expand`} pool ${r}`,onClick:g?e=>j(`pool`,e):t.toggle,children:[(0,q.jsxs)(yO,{"aria-hidden":`true`,children:[(0,q.jsx)(aE,{children:`💧`}),M]}),(0,q.jsx)(`span`,{children:`Pool`})]})}),(0,q.jsx)(NO,{bits:a,capacity:o,poolIndex:r,bonusActive:b>0,fullForDisplay:l||Ap(S,r)}),(0,q.jsxs)(bO,{ref:d?re:void 0,$color:KO(y),title:`Available fill bandwidth at ${Math.round(y)}% fill multiplier`,"aria-label":`pool ${r} bandwidth ${ee}, show bandwidth details`,"aria-haspopup":`dialog`,"aria-expanded":d,"aria-controls":d?`pool-${r}-speed-details`:void 0,onClick:()=>ae(u),children:[`📶 `,ee]}),d&&(0,q.jsx)(j7,{anchorRef:re,id:`pool-${r}-speed-details`,onClose:ie,title:`${M} Pool bandwidth`,rows:ne,note:i>=oe?void 0:r>1?`Limited by the Data Stream: earlier pools take their Bandwidth first.`:`Limited by the Data Stream's own bitrate.`}),(0,q.jsx)(WO,{capacityText:Tp(o,r),bonusPercent:b,timeLeftText:E,bufferNoun:`staging`,ariaLabel:`pool ${r} fill-based bandwidth multiplier`})]}),(0,q.jsx)(FO,{"aria-hidden":`true`,children:`👆 Tap to speed up`}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`pool ${r} staging`,"aria-valuenow":Math.round(c),"aria-valuemin":0,"aria-valuemax":100})]})]}),(0,q.jsx)(ID,{poolIndex:r,state:S}),!g&&!P&&(0,q.jsx)(uO,{children:(0,q.jsx)(_D,{actions:v,onOpenPower:s,state:S,bare:!0,section:`header`,tierIndex:r})}),g?P&&z:t.render(z)]}),g&&(0,q.jsx)(lO,{"aria-label":`${M} Lake card`,children:(0,q.jsx)(_D,{actions:v,state:S,bare:!0,section:te?void 0:`header`,tierIndex:r,expanded:te,onOpenPower:s,onToggle:e=>j(`lake`,e)})}),A&&(0,q.jsx)(lO,{$power:!0,"aria-label":`${M} Power card`,children:(0,q.jsx)(LE,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!I,onOpen:n?void 0:e=>j(`power`,e),phoneToggle:!t.wide&&!h,boostStatus:L,tierLabel:M})})]});return g?(0,q.jsx)(cO,{$selected:t.wide&&!n&&t.open,$boosted:BT(C,r),"data-tier-stack":r,"data-tier-detail":n||void 0,children:B}):B};return(0,q.jsxs)(q.Fragment,{children:[n(),g&&t.wide&&t.render((0,q.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[Qt,n(!0)]}))]})}},r)}),Se]})},XO=G.b`
  color: ${e=>e.theme.color.text};
  font-size: 1.25em;
  padding: 0.25em 0;
  font-variant-numeric: tabular-nums;
`,ZO=G.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  max-width: 520px;
  margin: 0 auto;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 1rem calc(1.25rem + env(safe-area-inset-bottom));
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,QO=G.p`
  color: ${e=>e.theme.color.accent};
  font-family: ${e=>e.theme.font.display};
  font-size: 1.35rem;
  font-weight: 600;
  margin: 0;
`,$O=G.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.85rem;
  line-height: 1.4;
  margin: 0;
  text-align: center;
`,ek=G.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,tk=G(W9)`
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
  ${e=>e.$selected&&W`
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
`,nk=W`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,rk=G.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.xs};
  display: flex;
  grid-area: name;
  min-width: 0;
`,ik=G.button`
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
`,ak=G.span`
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 500;
  ${nk}
`,ok=G.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: boost;
  text-align: right;
  ${nk}
`,sk=G(J)`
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
`,ck=G.div`
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  grid-area: details;
  margin-top: ${e=>e.theme.space.xs};
  padding: ${e=>e.theme.space.xs} 0 2px;
`,lk=G.dl`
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
`,uk=Object.fromEntries(K.map(e=>[e.id,e])),dk=({game:e,tabletSinglePage:t=!1})=>{let{actions:n,state:r}=e,i=r.purge?.points??0,a=Xo(r),o=Vo(r),s=vn(),c=(e,t)=>{e.open||n?.recordTitleDescriptionOpened?.(),e.toggle(t)},l=Fi.reduce((e,t,n)=>(r.computeFlops?.owned?.[t.id]??0)>0||Ko(r,t.id)?n:e,-1),u=Fi.slice(0,Math.max(1,l+2));return(0,q.jsx)(R9,{enabled:t,label:`Tier details`,placeholder:`Pick a tier to see its details.`,children:(0,q.jsxs)(ZO,{"aria-label":`compute flops screen`,children:[(0,q.jsx)($7,{title:`Compute`,children:(0,q.jsx)(QO,{"aria-label":`cumulative flops boost`,children:$o(a)})}),!o&&(0,q.jsxs)($O,{children:[`Unlocks at `,100,` PP — you have `,X(i),` PP.`]}),(0,q.jsx)(ek,{"aria-label":`compute flops tiers`,children:u.map((e,t)=>{let a=r.computeFlops?.owned?.[e.id]??0,l=Qo(r,e.boostsTierId),u=Go(e,a),d=Ko(r,e.id),f=uk[e.boostsTierId],p=f?.name??e.boostsTierId,m=(Pi*100).toFixed(2);return(0,q.jsx)(U9,{id:e.id,title:`${e.name} · ${e.outputLabel}`,children:r=>(0,q.jsxs)(tk,{$accent:s.tierAccents[t%s.tierAccents.length],$selected:r.wide&&r.open,"aria-label":`${e.name} · ${e.outputLabel} compute tier`,children:[(0,q.jsxs)(rk,{children:[(0,q.jsx)(ik,{"aria-controls":r.controls,"aria-expanded":r.open,"aria-label":`${e.symbol}: ${e.name} (${e.outputLabel}) details`,onClick:e=>c(r,e),type:`button`,title:`${e.name} · ${e.outputLabel}`,children:e.symbol}),(0,q.jsxs)(ak,{title:`Owned`,children:[(0,q.jsx)(ua,{children:`Owned: `}),X(a)]})]}),(0,q.jsxs)(ok,{title:`${p} production multiplier`,children:[f?.symbol??p,` ×`,l.toFixed(2)]}),(0,q.jsx)(sk,{"aria-label":`buy ${e.name} (${e.outputLabel}) for ${X(u)} Purge Points`,disabled:!o||!d,onClick:()=>n.buyComputeFlopsTier(e.id),title:o?d?`Spend ${X(u)} PP for +${m}%/s on ${p}`:`Costs ${X(u)} PP — you have ${X(i)} PP`:`Reach 100 PP to reveal Compute`,type:`button`,variant:`success`,children:(0,q.jsxs)(la,{children:[X(u),` PP`]})}),r.render(r.wide?(0,q.jsxs)(lk,{"aria-label":`${e.name} details`,children:[(0,q.jsx)(`dt`,{children:`Output`}),(0,q.jsx)(`dd`,{children:e.outputLabel}),(0,q.jsx)(`dt`,{children:`Owned`}),(0,q.jsx)(`dd`,{children:X(a)}),(0,q.jsx)(`dt`,{children:`Boosts`}),(0,q.jsxs)(`dd`,{children:[p,` production`]}),(0,q.jsx)(`dt`,{children:`Each adds`}),(0,q.jsxs)(`dd`,{children:[`+`,m,`%/s`]}),(0,q.jsxs)(`dt`,{children:[p,` now`]}),(0,q.jsxs)(`dd`,{children:[`×`,l.toFixed(4)]}),(0,q.jsx)(`dt`,{children:`Next costs`}),(0,q.jsxs)(`dd`,{children:[X(u),` PP`]})]}):(0,q.jsxs)(ck,{children:[e.name,` · `,e.outputLabel,` · +`,m,`%/s `,p,` production each ·`,` `,p,` ×`,l.toFixed(4)]}))]})},e.id)})})]})})},fk=({challenge:e,onExit:t,hasPausedPurge:n=!1})=>{let[r,i]=(0,U.useState)(!1);return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(J,{"aria-label":`Exit challenge ${e.id} ${e.codename}`,onClick:()=>i(!0),title:`Abandon this challenge with no reward`,type:`button`,variant:`prestige`,children:`Exit`}),(0,q.jsx)(iS,{confirmLabel:`Exit challenge`,onCancel:()=>i(!1),onConfirm:()=>{i(!1),t()},open:r,title:`Exit ${e.id}?`,children:(0,q.jsxs)(`p`,{children:[`You’ll lose this challenge’s progress and earn no reward.`,n?` Your previous Purge resumes where you left off.`:` This challenge was started before Purge pausing was available, so the Factory will start a fresh cycle.`]})})]})},pk=G.section`
  min-width: 0;
  --challenge-accent: ${e=>e.theme.color.accent};
  padding: .12rem .72rem;
  background:
    linear-gradient(105deg, color-mix(in srgb, var(--challenge-accent) 11%, transparent), transparent 72%),
    ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
`,mk=G.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: .6rem;
`,hk=G.button`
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
`,gk=G.span`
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
`,_k=G.span`
  color: ${e=>e.theme.color.textMuted};
  flex: none;
`,vk=G.span`
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  white-space: nowrap;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-variant-numeric: tabular-nums;
  svg { width: .9rem; height: .9rem; color: var(--challenge-accent); flex: none; }
`,yk=G.p`
  margin: .15rem 0 .4rem;
  color: ${e=>e.$warning?e.theme.color.warn:e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,bk=G.details`
  padding: 0 .5rem;
  margin-block: 0 .4rem;
  border-inline-start: 2px solid var(--challenge-accent);
  background: color-mix(in srgb, var(--challenge-accent) 9%, transparent);
  border-radius: .34rem;
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.35;
  summary {
    cursor: pointer; min-height: 44px; display: flex; align-items: center; gap: .5rem; list-style: none;
    &:focus-visible { outline: 2px solid var(--challenge-accent); }
    &::-webkit-details-marker { display: none; }
  }
  strong { flex: none; font-family: ${e=>e.theme.font.mono}; color: ${e=>e.theme.color.accent}; }
  .help-arrow { margin-inline-start: auto; }
  &[open] .help-arrow { transform: rotate(180deg); }
  p { margin: 0 0 .5rem; }
`,xk=G.div`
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
`,Sk=G.ul`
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
`,Ck=()=>(0,q.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,children:[(0,q.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.75`}),(0,q.jsx)(`path`,{d:`M8 4.7V8l2 1.4`})]}),wk=({state:e,onExit:t,children:n})=>{let[r,i]=(0,U.useState)(!1),a=(0,U.useId)(),o=Z(e);if(!o)return null;let s=Q1(e.challenges.activeSeconds),c=o.goal===8e100?null:$1(o.goal),l=o.effect===`writeLock`&&(e.challenges.run?.haltSeconds??0)>0,u=i0(e),d=o.effect===`writeLock`&&!l?[]:o0(e);return(0,q.jsxs)(pk,{"aria-label":`active challenge banner`,children:[(0,q.jsxs)(mk,{children:[(0,q.jsxs)(hk,{"aria-expanded":r,"aria-controls":a,"aria-label":`${o.id} ${o.codename} details`,onClick:()=>i(e=>!e),type:`button`,children:[(0,q.jsx)(gk,{children:o.id}),o.codename,(0,q.jsx)(_k,{"aria-hidden":`true`,children:r?`▴`:`▾`})]}),(0,q.jsxs)(vk,{role:`timer`,"aria-label":`Elapsed time`,children:[(0,q.jsx)(Ck,{}),` `,s]})]}),u&&(0,q.jsxs)(bk,{children:[(0,q.jsxs)(`summary`,{"aria-label":`F1 for help: ${u.cue}`,children:[(0,q.jsx)(`strong`,{"aria-hidden":`true`,children:`F1?`}),(0,q.jsx)(`span`,{children:u.cue}),(0,q.jsx)(`span`,{className:`help-arrow`,"aria-hidden":`true`,children:`⌄`})]}),(0,q.jsx)(`p`,{children:u.detail})]},u.cue),c&&(0,q.jsxs)(yk,{children:[`Purge target: `,(0,q.jsx)(`strong`,{children:c})]}),d.map(e=>(0,q.jsx)(yk,{$warning:l,"aria-label":`challenge status: ${e}`,children:e},e)),n,(0,q.jsx)(xk,{id:a,hidden:!r,children:r&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Sk,{role:`list`,"aria-label":`Challenge rules`,children:o.rules.map(e=>(0,q.jsx)(`li`,{children:e},e))}),(0,q.jsx)(`div`,{className:`challenge-exit`,children:(0,q.jsx)(fk,{challenge:o,hasPausedPurge:!!e.challenges.pausedFactory,onExit:t})})]})})]})},Tk=G.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
  gap: 0.35rem;
  margin: 0;
  min-width: 0;
`,Ek=G.div`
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
`,Dk=G.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.8rem;
  line-height: 1.4;
  margin: 0.3rem 0 0;
  overflow-wrap: anywhere;
`;function Ok({stats:e,note:t}){return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Tk,{children:e.map(([e,t,n])=>(0,q.jsxs)(Ek,{children:[(0,q.jsx)(`dt`,{children:e}),(0,q.jsxs)(`dd`,{children:[t,n&&(0,q.jsx)(`small`,{children:n})]})]},e))}),t&&(0,q.jsx)(Dk,{children:t})]})}var kk=`2.5rem`,Ak=e=>W`
  @media (orientation: landscape) {
    @container game-pane (min-width: 52rem) { ${e} }
  }
`,jk=G.main`
  width: ${e=>e.$sprint?`100%`:`min(880px, calc(100% - 2rem))`};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: ${e=>e.$sprint?e.theme.space.xs:`var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))`} 0 calc(1.25rem + env(safe-area-inset-bottom) + ${e=>e.$hasProgressBar?kk:`0px`});
  font-variant-numeric: tabular-nums;

  ${e=>e.$tabletSinglePage&&W`
    width: min(620px, calc(100% - 2rem));
    ${Ak(W`
      width: min(970px, calc(100% - 3rem));
      padding-top: calc(1rem + env(safe-area-inset-top));
      gap: .75rem;
    `)}
  `}
`,Mk=W`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Nk=G.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};

  ${e=>e.$tabletSinglePage&&Ak(W`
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
`,Pk=Nn`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,Fk=G.p`
  margin: 0;
  text-align: center;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8rem;
`,Ik=G.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 6.5rem 9rem;
  column-gap: ${e=>e.theme.space.sm};
  width: 100%;
  box-sizing: border-box;
  padding: 0 ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.md};
  /* TierLine's 3px accent edge, so the tracks line up. */
  border-left: 3px solid transparent;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;

  > span:not(:first-child) { text-align: center; }

  @container game-pane (max-width: 40rem) {
    grid-template-columns: minmax(0, 1fr) 5.7rem 7.9rem;
    column-gap: 6px;
    padding: 0 3px 0 ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 7.3rem;
  }

  @container game-pane (max-width: 21rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 6.9rem;
    column-gap: 4px;
  }

  /* Two tier columns on a wide tablet: one heading row would line up with neither. */
  ${e=>e.$tabletSinglePage&&Ak(W`display: none;`)}
`,Lk=G(W9)`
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
  animation: ${e=>e.$animateReveal?W`${Pk} 0.4s ease-out`:`none`};
  ${e=>e.$boosted&&HT}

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
`,Rk=e=>W`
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
`,zk=G.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8rem;
  font-weight: 400;
  margin-left: auto;
  white-space: nowrap;
`,Bk=G.div`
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
`,Vk=G(W9)`
  ${Rk(`#0e7490`)}
`,Hk=G(W9)`
  ${Rk(`#1d4ed8`)}
`,Uk=G(W9)`
  ${Rk(`#8b5cf6`)}
`,Wk=G(W9)`
  ${Rk(`#c2410c`)}
`,Gk=G.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  > * {
    min-width: 0;
  }

  ${e=>e.$tabletSinglePage&&Ak(W`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: .8rem;
    }
  `)}
`,Kk=G(W9)`
  align-items: center;
  text-align: center;

  ${e=>e.$actionable&&W`
    cursor: pointer;

    &:hover {
      filter: brightness(1.15);
    }
  `}

  ${e=>e.$actionable&&W`
    &:focus-visible {
      outline: 2px solid ${e.theme.color.warn};
      outline-offset: 2px;
    }
  `}

`,qk=G.button.attrs({type:`button`})`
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
`,Jk=G.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,Yk=G.b`
  color: ${e=>e.theme.color.warn};
  font-size: 1.25em;
  ${Wi`text-shadow: 0 0 10px color-mix(in srgb, ${e=>e.theme.color.warn} 55%, transparent);`}
`,Xk=G(XO)`
  font-family: ${e=>e.theme.font.body};
  font-size: ${e=>e.theme.type.scale.hero.size};
  line-height: ${e=>e.theme.type.scale.hero.lineHeight};
  padding: 0;
  ${Wi`
    font-family: ${e=>e.theme.font.display};
    letter-spacing: 0.02em;
    text-shadow: 0 2px 0 ${e=>e.theme.game.depth}, 0 0 18px color-mix(in srgb, ${e=>e.theme.game.glow} 45%, transparent);
  `}
`,Zk=G(Jk)`
  text-align: center;
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1;
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  margin-top: 0.1rem;
  pointer-events: none;
`,Qk=G.div`
  position: relative;
`,$k=G.div`
  display: flex;
  gap: 3px;
  margin-top: 0.5rem;
  width: 100%;
`,eA=G.span`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 2px;
  flex: 1;
  height: 0.4rem;
  ${Wi`
    border-radius: 3px;
    box-shadow: inset 0 1px 2px ${e=>e.theme.game.bevelLow};
    height: 0.55rem;
  `}
  min-width: 0;
  overflow: hidden;
`,tA=G.span`
  background: ${e=>e.theme.color.accent};
  display: block;
  height: 100%;
  transition: width ${e=>e.theme.motion.duration.slow} ${e=>e.theme.motion.easing.out};
  width: ${e=>e.$fraction*100}%;
  ${Wi`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 70%, #fff), ${e=>e.theme.game.glow});
    box-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 70%, transparent);
  `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,nA=G.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: ${US};
  left: 0;
  padding: ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-left)) ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-right));
  position: fixed;
  right: 0;
  z-index: 39;
  ${Wi`
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 60%, ${e=>e.theme.color.border});
    box-shadow: 0 -4px 14px ${e=>e.theme.game.depth};
  `}
  ${e=>e.$transparentTrack&&W`
    background: transparent;
    border-top-color: transparent;
    box-shadow: none;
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
`,rA=G.div.attrs(e=>aa({style:e.style,$progress:e.$percent}))`
  ${e=>ia({$progress:e.$percent,$progressColor:e.theme.color.accent,theme:e.theme})}
  align-items: center;
  border-radius: ${e=>e.theme.radius.pill};
  display: flex;
  height: 1.5rem;
  justify-content: center;
  margin: 0 auto;
  max-width: min(880px, calc(100vw - 2rem));
  width: 100%;
  ${Wi`
    border: 1.5px solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
    box-shadow: inset 0 2px 3px ${e=>e.theme.game.bevelLow};
  `}
  ${e=>e.$transparentTrack&&W`
    --purge-fill: color-mix(in srgb, ${e.theme.color.accent} 38%, ${e.theme.color.surfaceSunken});
    background: linear-gradient(to right,
      var(--purge-fill) 0 var(--fill-start, 0%),
      transparent var(--fill-start, 0%) 100%);
    border-color: transparent;
    box-shadow: none;
  `}
`,iA=G(rA).attrs({as:`button`})`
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
`,aA=G.span`
  ${e=>e.$transparentTrack&&W`
    text-shadow: 0 0 2px ${e.theme.color.page}, 0 0 4px ${e.theme.color.page};
  `}
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
`,oA=G(Kk)`
  box-shadow: none;
  padding: 0.5rem 1rem;
`,sA=G.ul`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8em;
  margin: 0.5rem 0 0;
  padding-left: 1.1rem;
  text-align: left;

  li {
    margin: 0.15rem 0;
  }
`,cA=G.div`
  background: ${e=>e.theme.color.page};
  display: flex;
  flex-direction: ${e=>e.$compressed?`row`:`column`};
  gap: ${e=>e.$compressed?`0.5rem`:`0.6rem`};
  ${e=>e.$sticky&&W`
    position: sticky;
    top: ${e.$belowBar?`${e.$belowBarHeight}px`:`env(safe-area-inset-top)`};
    z-index: 100;
    /* Keep the sticky background from flickering while scrolling in Chromium. */
    will-change: transform;
  `}
  ${Wi`
    background: ${e=>e.$compressed?e.theme.color.page:`transparent`};
  `}

  ${e=>e.$compressed&&W`
    box-shadow: ${e.theme.shadow.md};
    padding: 0.25rem 0;

    ${Kk} {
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
    ${XO} {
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
`,lA=G.div`
  height: 16px;
  margin-top: calc(-0.85rem - 16px);
`,uA=G.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: flex;
  grid-area: name;
  min-width: 0;
  width: 100%;
`,dA=G.div`
  grid-area: details;
  font-size: ${e=>e.theme.type.scale.xs.size};
  line-height: ${e=>e.theme.type.scale.xs.lineHeight};
  margin-top: ${e=>e.theme.space.xs};
  padding-top: ${e=>e.theme.space.xs};
  border-top: 1px solid ${e=>e.theme.color.border};
`,fA=G.div`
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
`,pA=G.div`
  height: ${e=>e.$height}px;

  [data-pane] & {
    display: none;
  }
`,mA=G.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,hA=G.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,gA=G.h3`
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
`,_A=G.span`
  cursor: pointer;
  flex-shrink: 0;
  min-width: 2.2rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
    border-radius: ${e=>e.theme.radius.sm};
  }
`,vA=G.details`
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
  summary:has(${Bk}) {
    pointer-events: none;
    width: 100%;
  }

  summary:has(${Bk}) h2 {
    pointer-events: auto;
  }

  p {
    margin-top: 0.3rem;
  }
`,yA=G.span`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  margin: 0;
  ${Mk}

  @container game-pane (max-width: 24.5rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    line-height: 1.15;
  }
`,bA=G(J)`
  grid-area: buy;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  min-height: 2rem;
  padding: 0 0.6em;
  ${Mk}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.5em;
  }
`,xA=G(oa)`
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding-right: 0.5em;
  font-variant-numeric: tabular-nums;
`,SA=G.span`
  font-weight: 800;
`,CA=G(sa)`
  flex: 1 0 auto;
  text-align: right;
`,wA=G(J)`
  grid-area: upgrade;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  min-height: 2rem;
  padding: 0 0.5em;
  ${Mk}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.4em;
  }
`,TA=(e,t)=>t===`base`?_o(e):t===`bytes`?vo(e):`${X(e)} ${zn(t)}`,EA=(e,t)=>Math.min(100,Math.round(e/t*100)),DA=e=>(Math.round(e*100)/100).toFixed(2).replace(/\.?0+$/,``),OA=e=>Math.round((e-1)*100),kA=e=>(Math.round((e-1)*100*100)/100).toFixed(2).replace(/\.?0+$/,``),AA=(e,{precise:t=!1}={})=>e>=2?`${DA(e)}x`:`+${t?kA(e):OA(e)}%`,jA=e=>e<60?`${e}s`:e<3600?`${Math.ceil(e/60)}m`:`${Math.ceil(e/3600)}h`,MA=({game:e,showOfflineProgress:t=!0,tabletSinglePage:n=!1,showMission:r=!0,factoryTitleAction:i,onOpenHyperscale:a,hasNotchBalances:o=!1,resetPreview:s=!1})=>{let c=(0,U.useId)(),{actions:l,claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f,state:p}=e,m=vn(),{purge:h}=p,g=e.goal?null:G5(p),_=r?g:null,v=Dc(p)===0&&(p.era?.count??0)===0&&!Z(p),y=v&&g?.id===`googol`,b=e.goal||!v||y,x=!e.goal&&!y,S=p.resources[Vn]>=No(p),C=Ml(p),w=p.prestigeDoublePpLevel??0,T=qs(p),E=Ks(h.count,T),D=ll(p),O=au(p.resources[Vn],w,Ml(p)),k=y?EA(g.now.progress.current,g.now.progress.target):Jl(p.resources[Vn],No(p)),A=Xl(p.resources[Vn],Yl(p)),j=Math.round(A*100),M=p.resources[Vn],N=bo(M),P=_o(M),F=!!Z(p)&&So(p,Z(p).id),ee=$1(No(p)),te=F?0:Math.max(1,O),I=C&&S?`Purge (optional — claim accumulated PP)`:`Purge (requires ${ee})`,L=F?`${I} — completes the challenge repeat, awards no Purge Points`:`${I} — awards +${X(te)} Purge Point${te===1?``:`s`}`,[R]=(0,U.useState)(()=>new Set(K.filter(e=>Gl(p)(e)).map(e=>e.id))),[ne,re]=(0,U.useState)(()=>new Set),ie=e=>{ne.has(e)||l?.recordTitleDescriptionOpened?.(),re(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},ae=e=>{!e.defaultPrevented&&!e.currentTarget.parentElement.open&&l?.recordTitleDescriptionOpened?.()},oe=(0,U.useRef)(null),z=(0,U.useRef)(new Map),B=(0,U.useRef)(new Map);(0,U.useEffect)(()=>{if(typeof IntersectionObserver>`u`)return;let e=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting)return;let t=e.target.dataset.tierId;re(e=>{if(!e.has(t))return e;let n=new Set(e);return n.delete(t),n})})});return oe.current=e,()=>e.disconnect()},[]);let se=e=>(B.current.has(e)||B.current.set(e,t=>{let n=oe.current,r=z.current.get(e);n&&r&&r!==t&&n.unobserve(r),t?(z.current.set(e,t),n&&n.observe(t)):z.current.delete(e)}),B.current.get(e)),[ce,le]=(0,U.useState)(!1),V=`${c}-global-multipliers`,H=()=>{wt?(nC(xt.current),le(!0)):le(e=>!e)},ue=Wl(p),de=Z(p),fe=e=>de?.effect===e,pe=de?` — disabled by challenge ${de.id} ${de.codename}`:``,me=h.count===0,he=!!e.buyUnitMode,ge=!!e.buyMaxMode&&Eu(p)&&!he,_e=Lo(p),ve=ue&&me&&!de,ye=ue,be=!!de||ye||!!e.goal||Yg(p.intro??{}).length>0,xe=Ao(p),Se=xu(p),Ce=p.purchaseLevels?.[xe.id]??1,we=Gl(p)(xe),Te=xl(p),Ee=p.purchaseLevels?.[Te.id]??1,De=p.scaleUpCount??0,Oe=!!(de||e.goal)||Fc(p),ke=Sl(p),Ae=Math.max(0,Ce-1),je=Math.max(0,Ee-1),Me=ke,Ne=EA(je,Me),Pe=!ue&&je>=ke,Fe=Te.id===xe.id?null:K[K.indexOf(Te)+1],Ie=De>=K.length?null:Fe?{symbol:Fe.symbol,name:Fe.name}:Te.symbol===`QB`&&!fe(`overclockDisabled`)?{symbol:`⚡`,name:`Overclock`}:null,Le=$l(p),Re=Number.isInteger(Le)?String(Le):Le.toFixed(2),ze=Le===2?`doubles`:`multiplies by ${Re}`,[Be,Ve]=(0,U.useState)(we);(0,U.useEffect)(()=>{we&&Ve(!0)},[we]);let He=Tl(p)??0,Ue=Cl(p),We=Ue,Ge=1+Ql(p),Ke=1+Ql({...p,overclockLastClaimCompletedLevels:null,overclockCount:0}),qe=1+Oi,Je=EA(Ae,We),Ye=!ue&&!fe(`overclockDisabled`)&&Ae>=Ue,Xe=(p.globalTickspeedMultiplier??null)!==null,Ze=Zl(p),Qe=Fs(p),$e=zs(p),et=!ue&&!fe(`clockSpeedDisabled`)&&$e&&Ls(p),tt=Hs(p),nt=Us(p),rt=p.owned[xe.id]??0,it=p.lastTierXpConsumed??0,at=Math.floor(p.purge.xp??0),ot=Gs(it),st=EA(at,ot),ct=tt&&nt&&!ue&&!fe(`restageDisabled`)&&at>=ot,lt=AA(Ws(at)),ut=[e.savesMeta?.activeSlotId,e.sandboxActive,de?.id,p.era?.count,h.count,ue,p.scaleUpCount,Te.id,He,it].join(`:`),{requestReset:dt,dialog:ft}=bS(ut),pt=()=>{ct&&dt({key:`restage`,prestige:!0,icon:`🧬`,automated:!!(p.autoXpTickspeed&&(p.autoXpTickspeedEnabled??!0)),title:`Restage?`,confirmLabel:`Restage`,gain:`${lt} faster ${xe.symbol} ticks`,lose:[`${X(at)} XP`,`Your bits`,`Other tiers’ owned units`],note:rt>0?null:`You have no ${xe.name} units, so nothing will be left producing.`,keep:[`${xe.name} units`,`Completed tier levels`,`Foundry`,`Purge Points`],run:()=>l.consumeXpForLastTierTickspeed(at)})},mt=(e=!1)=>{if(!S)return;let t=!!de;dt({key:`purge`,showOnly:e===!0,prestige:!0,summaryOnly:ue,automated:(p.autoPurge??null)!==null&&(p.autoPurgeEnabled??!0),title:ve?`Disk full`:t?ue?`Challenge goal reached`:`Complete challenge?`:ue?`Purge ready`:`Purge?`,ariaLabel:ve?`Purge required`:void 0,status:ue?`Production stopped`:void 0,icon:ue?`💾`:`✦`,rewardLabel:t?`Challenge reward`:`Purge reward`,confirmLabel:ve?`Purge now`:t?`Complete challenge`:`Purge`,gain:F?[`Challenge clear`,`No additional PP`]:t?`Unlock ${n0(de)} speed upgrades`:`+${X(te)} Purge Point${te===1?``:`s`}`,lose:t?[`Progress in this challenge run`]:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock progress`],keep:t?[`Your main run`,`Foundry`,`Permanent progress`]:[`Foundry`,`Existing Purge Points`,`Upgrades`,`Active Power Boosts`],run:l.purge})},ht=()=>{Pe&&dt({key:`scaleUp:${Te.id}`,prestige:!0,icon:`⏩`,automated:!!(p.autoScaleUp&&(p.autoScaleUpEnabled??!0)),title:`Scale Up · ${Te.symbol}?`,confirmLabel:`Scale Up`,gain:[`×${Re} production`,...Ie?[`Unlock ${Ie.name}`]:[]],lose:[`Factory balance`,`Tier levels`,`Accelerate progress`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`,`Prior Scale Up bonuses`],run:l.scaleUp})},gt=()=>{Ye&&dt({key:`overclock`,prestige:!0,icon:`⚡`,automated:!!(p.autoOverclock&&(p.autoOverclockEnabled??!0)),title:`Overclock?`,confirmLabel:`Overclock`,gain:`Accelerate bonus ×${qe} per completed ${xe.symbol} level`,lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up bonuses`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`],run:l.overclock})},_t=(0,U.useRef)(null);(0,U.useEffect)(()=>{!s&&ue&&S&&_t.current!==ut&&(_t.current=ut,mt(!0))});let vt=EA(p.resources.base??0,Is(p)),[yt,bt]=(0,U.useState)($e);(0,U.useEffect)(()=>{$e&&bt(!0)},[$e]);let xt=(0,U.useRef)(null),[St,Ct]=(0,U.useState)(!1),wt=St&&!o,Tt=ce&&!wt;(0,U.useEffect)(()=>{let e=xt.current;if(o||!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(e=>{let t=e.at(-1);t?.rootBounds&&(t.boundingClientRect.bottom<=t.rootBounds.top?Ct(!0):t.intersectionRatio>=1&&Ct(!1))},{threshold:[0,1]});return t.observe(e),()=>t.disconnect()},[o]);let Et=(0,U.useRef)(null),[Dt,Ot]=(0,U.useState)(60);(0,U.useEffect)(()=>{let e=Et.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>Ot(e.offsetHeight));return t.observe(e),()=>t.disconnect()},[ye]);let kt=(0,U.useRef)(!o&&h.count>=10),At=(0,U.useRef)(null),jt=(0,U.useRef)(0);return jt.current=ye?Dt:null,(0,U.useEffect)(()=>{let e=xt.current;if(!kt.current||!e||typeof IntersectionObserver>`u`)return;let t=requestAnimationFrame(()=>{(0,T0.flushSync)(()=>Ct(!0)),tC(e,At.current,jt.current??ZS())});return()=>cancelAnimationFrame(t)},[]),(0,q.jsxs)(jk,{$hasProgressBar:!!b,$tabletSinglePage:n,"data-tablet-factory":n?``:void 0,$sprint:!!e.goal?.onToggle,children:[(0,q.jsx)(wk,{onExit:l.exitChallenge,state:p}),ye&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(fA,{ref:Et,"aria-label":`purge available banner`,children:[(0,q.jsxs)(mA,{children:[ee,` reached — production has stopped.`]}),(0,q.jsxs)(J,{"aria-label":L,variant:`prestige`,onClick:mt,title:`Awards Purge Points and resets your resources`,type:`button`,$pulse:!0,children:[(0,q.jsx)(oa,{children:`✦ `}),(0,q.jsx)(sa,{children:F?`Complete challenge`:`Purge +${X(te)} PP`})]})]}),(0,q.jsx)(pA,{$height:Dt})]}),b&&(0,q.jsxs)(nA,{$transparentTrack:x,$interactive:!!e.goal?.onToggle,"aria-label":e.goal?`goal progress`:y?`googol progress`:`purge progress`,children:[(0,q.jsx)(ua,{role:`progressbar`,"aria-label":e.goal?e.goal.ariaLabel:y?`progress toward a googol`:`progress toward ${ee}, when Purge becomes available`,"aria-valuenow":e.goal?e.goal.percent:k,"aria-valuemin":0,"aria-valuemax":100}),e.goal?.onToggle?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(iA,{$percent:e.goal.percent,"aria-controls":e.goal.panelId,"aria-expanded":e.goal.open,"aria-haspopup":`dialog`,"aria-label":`Sprint progress and controls`,onClick:e.goal.onToggle,ref:e.goal.triggerRef,type:`button`,children:[(0,q.jsx)(aA,{children:e.goal.label}),(0,q.jsx)(`span`,{children:e.goal.timeLeft}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.goal.open?`▾`:`▴`})]}),e.goal.panel]}):(0,q.jsx)(rA,{$transparentTrack:x,$percent:e.goal?e.goal.percent:k,children:(0,q.jsx)(aA,{$transparentTrack:x,children:e.goal?e.goal.label:`${k}% to ${y?`Googol`:`Purge`}`})})]}),(0,q.jsx)($7,{hidden:be,title:`Byte Factory`,icon:i?`🏭`:void 0,iconAction:i,help:U5(`game`,p)}),a&&!de&&!e.goal&&(0,q.jsx)(J,{type:`button`,variant:`prestige`,onClick:a,children:`⏻ Reboot`}),(0,q.jsx)(Vy,{actions:l,state:p}),t&&(0,q.jsx)(Xw,{capRaisable:xc(p),claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f}),(0,q.jsx)(lA,{ref:xt,"aria-hidden":`true`}),(0,q.jsxs)(cA,{ref:At,"data-layout":wt?`cards`:`full`,$sticky:!o,$compressed:wt,$belowBar:ye,$belowBarHeight:Dt,children:[(0,q.jsxs)(Kk,{$raised:!0,children:[(0,q.jsxs)(Qk,{children:[(0,q.jsx)(qk,{"aria-controls":Tt?V:void 0,"aria-expanded":Tt,"aria-label":`Money display: ${N}`,onClick:H,title:`Show or hide the global production multipliers currently in effect`,children:(0,q.jsx)(Xk,{children:N})}),!wt&&N!==P&&(0,q.jsx)(Zk,{"aria-label":`balance in bits: ${P}`,children:P})]}),!wt&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)($k,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>{let n=t/8,r=Math.min(1,Math.max(0,(A-n)/.125));return(0,q.jsx)(eA,{children:(0,q.jsx)(tA,{$fraction:r})},t)})}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`progress toward the next power of ten Bytes`,"aria-valuenow":j,"aria-valuemin":0,"aria-valuemax":100})]}),Tt&&(0,q.jsxs)(sA,{id:V,"aria-label":`global production multipliers`,children:[!me&&(0,q.jsxs)(`li`,{children:[`Playtime bonus: `,p.playtimeBonusUnlocked?`${AA(Ys(p))} production speed from ${X(Math.floor((p.activePlaySeconds??0)/3600))}h active play`:`not yet unlocked (${X(100)} PP on Firmware → Prestige)`]}),!me&&(0,q.jsxs)(`li`,{children:[`Prestige speed bonus: `,T?`${AA(E)} production speed from ${X(h.count)} Purge${h.count===1?``:`s`}`:`not yet unlocked (${X(1)} PP on Firmware → Prestige)`]}),D>1&&(0,q.jsxs)(`li`,{children:[`Achievement stars: `,AA(D),` production speed`]}),Oe&&(0,q.jsxs)(`li`,{children:[`Scale Up: `,De>0?`${De} activation${De===1?``:`s`}; multiplier varies by tier`:`not yet activated (reach ${X(Me)} completed levels on ${Te.name})`]}),yt&&(0,q.jsxs)(`li`,{children:[`Accelerate: `,Xe?`${AA(Ze,{precise:!0})} faster ticks on every tier`:`not yet active`]}),Be&&(0,q.jsxs)(`li`,{children:[`Overclock: `,He>0?`The per-level speed bonus is now ${kA(Ge)}% (was ${kA(Ke)}%)`:`not yet claimed (reach ${X(We)} completed levels on ${xe.name})`]})]})]}),!me&&(0,q.jsx)(oA,{"aria-label":`purge points display`,$actionable:S,onClick:S?mt:void 0,onKeyDown:e=>{!S||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),mt())},role:S?`button`:void 0,tabIndex:S?0:void 0,title:S?`Awards Purge Points and resets your resources`:void 0,children:(0,q.jsxs)(Jk,{children:[(0,q.jsxs)(Yk,{children:[X(h.points),` PP`]}),T&&` · ${AA(E)} production speed`]})})]}),_?.page===`game`&&!_.now.action&&(0,q.jsx)(DD,{mission:_,onShown:e.actions?.recordMissionShown}),(yt||tt)&&(0,q.jsxs)(Gk,{$tabletSinglePage:n,children:[yt&&(0,q.jsxs)(Hk,{"aria-label":`global accelerate panel`,children:[(0,q.jsxs)(vA,{children:[(0,q.jsx)(`summary`,{onClick:ae,children:(0,q.jsxs)(Bk,{children:[(0,q.jsx)(`h2`,{children:`Accelerate`}),(0,q.jsxs)(zk,{title:`Each Accelerate level makes every tier's production ticks faster by this factor (this is the live rate: Overclock raises it and some challenges weaken it)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 +`,kA(Ge),`%/lvl`]})]})}),(0,q.jsx)(hA,{children:Xe?`${AA(Ze,{precise:!0})} faster ticks on every tier.`:`Not active yet — spend Bytes to make every tier's production ticks faster, one level at a time.`})]}),(0,q.jsxs)(J,{"aria-label":Xe?`Upgrade Accelerate for ${vo(Qe)} (currently ${AA(Ze,{precise:!0})} faster ticks on every tier)`:`Enable Accelerate for ${vo(Qe)}`,color:et?`#3b82f6`:`darkgrey`,disabled:!et,onClick:l.buyGlobalTickspeedMultiplier,title:`Spend Bytes to make every tier's production ticks faster (more frequent deliveries, not bigger ones) — each level costs the next power of ten${fe(`clockSpeedDisabled`)?pe:``}`,type:`button`,$progress:vt,$progressColor:`#3b82f6`,$pulse:et,children:[(0,q.jsx)(oa,{children:`🌐 `}),(0,q.jsx)(sa,{children:vo(Qe)}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`Accelerate progress`,"aria-valuenow":vt,"aria-valuemin":0,"aria-valuemax":100})]})]}),tt&&(0,q.jsxs)(Uk,{"aria-label":`restage panel`,children:[(0,q.jsxs)(vA,{children:[(0,q.jsx)(`summary`,{onClick:ae,children:(0,q.jsxs)(Bk,{children:[(0,q.jsx)(`h2`,{children:`Restage`}),(0,q.jsxs)(zk,{title:`Each XP consumed makes ${xe.name} ticks faster by this factor (compounding)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[xe.symbol,` +`,OA(Ws(1)),`%/XP`]})]})}),(0,q.jsxs)(hA,{children:[AA(Ws(it),{precise:!0}),` faster `,xe.name,` ticks`,` `,`from `,X(it),` XP consumed. Next consumption needs at least `,X(ot),` XP.`]})]}),(0,q.jsxs)(J,{"aria-label":`Restage: consume ${X(at)} XP for ${lt} ${xe.name} tickspeed (resets every other tier's owned quantity and Bits to 0)${fe(`restageDisabled`)?pe:``}`,variant:`smart`,disabled:!ct,onClick:pt,title:nt?rt>0?`Consume XP for a compounding +1% ${xe.name} tickspeed per XP (min ${X(ot)} XP right now) — resets every other tier's owned quantity and Bits to 0`:`No ${xe.name} owned right now — Restaging now resets everything with nothing left producing`:void 0,type:`button`,$progress:st,$pulse:ct,children:[(0,q.jsx)(oa,{children:`🧬 `}),(0,q.jsxs)(sa,{children:[X(at),` XP`]}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`${xe.name} Restage progress`,"aria-valuenow":st,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),Oc(p)&&(0,q.jsxs)(Fk,{children:[`🚀 First run: Kilobytes make ×`,10,` until your first Scale Up, which doubles the normal rate.`]}),(0,q.jsxs)(Ik,{"aria-hidden":`true`,$tabletSinglePage:n,children:[(0,q.jsx)(`span`,{children:`Tier · owned`}),(0,q.jsx)(`span`,{children:`Speed up`}),(0,q.jsx)(`span`,{children:`Buy · levels done`})]}),(0,q.jsx)(Nk,{$tabletSinglePage:n,children:K.map((e,t)=>{if(!Gl(p)(e))return null;let n=p.resources[e.id]??0,r=p.owned[e.id]??0,i=Cu(p,e.id),a=Su(p,e),o=p.purchaseLevels?.[e.id]??1,s=Math.max(0,o-1),u=p.purchaseLevelProgress?.[e.id]??0,d=Oo(p,e.id)??e,f=Es(d,o,_e,u,a,2**53-1),h=he?Math.min(1,f):f,g=Ts(d,o,_e,u,1),_=h>0?Ts(d,o,_e,u,h):g,v=f>0&&!ue,y=u/_e*100,b=h/_e*100,x=p.tickspeedLevels?.[e.id]??1,S=Ns(x)*(e.id===xe.id?Ws(p.lastTierXpConsumed??0):1),C=AA(S),w=_l(o,gl(p)),T=yl(p,e.id),O=Math.floor(r*E*D*T*kc(p,e.id)*w*Do(p,e.id)),k=e.producesResourceId===`base`?_o(O):e.producesResourceId===`bytes`?vo(O):`${X(O)} ${zn(e.producesResourceId)}`,A=Bn(e.id),j=eu(p,e.id),M=x_(p,e.id,x+1),N=S_(p,e.id,x+1),P=n>=N&&!ue&&!C_(p,e.id),F=ge?Iu(p,e.id):{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0},ee=F.levels>0?`Buy ${X(F.levels)} full level${F.levels===1?``:`s`} for ${_o(F.cost)} total; highest level costs ${_o(F.partialQuantity>0?F.partialCost:F.lastLevelCost)}${F.partialQuantity>0?` (${F.partialQuantity} of ${_e} purchases toward the next level)`:``} (${X(s)} completed levels)`:`Buy${h>1?` ×${h}`:``} for ${_o(_)} (${X(s)} completed levels, ${X(u)} of ${_e} purchased toward the next)`,te=`Tickspeed multiplier (+10% faster ticks) for ${TA(M,e.id)}${N>M+1?` (requires ${TA(N,e.id)} owned)`:``}`,I=F.levels>0?`+${X(F.levels)}`:``,L=`⚙ ${TA(M,e.id)}`,re=EA(n,N),ae=_-a,oe=!v&&!ue&&ae>0&&Se>0&&ae/Se<86400?jA(Math.ceil(ae/Se)):null,z=m.tierAccents[t%m.tierAccents.length],B=ne.has(e.id),ce=`${c}-${e.id}-details`,le=zT(p.intro,t);return(0,q.jsxs)(Lk,{ref:se(e.id),"data-tier-id":e.id,"aria-label":`${e.name} layer`,$accent:z,$animateReveal:!R.has(e.id),$boosted:le,children:[(0,q.jsxs)(uA,{children:[(0,q.jsx)(gA,{children:(0,q.jsxs)(_A,{title:e.name,role:`button`,tabIndex:0,"aria-expanded":B,"aria-controls":ce,onClick:()=>ie(e.id),onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),ie(e.id))},children:[(0,q.jsx)(ua,{children:e.name}),(0,q.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]})}),(0,q.jsxs)(yA,{title:`Owned`,children:[(0,q.jsx)(ua,{children:`Owned: `}),X(r)]})]}),B&&(0,q.jsx)(dA,{id:ce,children:(0,q.jsx)(Ok,{stats:[[`Output`,`+${k.replace(/ (B|b)$/,(e,t)=>t===`B`?` Bytes`:` bits`)}`,`Every ${DA(j)}s`],[`Next level`,`${X(u)} / ${_e}`,`Buys spend bits`],...w>1?[[`Purchase bonus`,`×${DA(w)}`,`${X(i)} lifetime buys`]]:[],...T>1?[[`Scale Up bonus`,`×${DA(T)}`]]:[]],note:[...DA(A)===DA(j)?[]:[`Base ${DA(A)}s`],...S>1?[`Tier speed ×${DA(S)}`]:[],...Ze>1?[`Global speed ×${DA(Ze)}`]:[],...le?[VT(p.intro,t)]:[]].join(` · `)})}),(0,q.jsxs)(wA,{"aria-label":te,variant:`success`,disabled:!P,onClick:()=>l.buyTickspeedMultiplier(e.id),title:`Tickspeed multiplier level ${x} (${C} faster ticks) — the next level makes it 10% more`,$progress:re,$pulse:P,children:[(0,q.jsx)(la,{children:L}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`${e.name} tickspeed multiplier progress`,"aria-valuenow":re,"aria-valuemin":0,"aria-valuemax":100})]}),(0,q.jsxs)(bA,{"aria-label":ee,variant:`plain`,disabled:!v,onClick:()=>l.buyTierQuantity(e.id),title:`Buy ${e.name} to increase your ${zn(e.producesResourceId)} production — completing every level (${_e} purchases) also multiplies it by ×${gl(p)}`,$progress:y,$secondaryProgress:b,$pulse:v,children:[(0,q.jsxs)(xA,{children:[`🛒 `,X(s),I&&(0,q.jsx)(SA,{children:I}),oe&&` ⏳${oe}`]}),(0,q.jsx)(CA,{children:_o(F.levels>0?F.partialQuantity>0?F.partialCost:F.lastLevelCost:_)}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`${e.name} cost-block progress`,"aria-valuenow":u,"aria-valuemin":0,"aria-valuemax":_e})]})]},e.id)})}),(Oe||Be)&&(0,q.jsxs)(Gk,{$tabletSinglePage:n,children:[Oe&&(0,q.jsxs)(Vk,{"aria-label":`scale up panel`,children:[(0,q.jsxs)(vA,{children:[(0,q.jsx)(`summary`,{onClick:ae,children:(0,q.jsxs)(Bk,{children:[(0,q.jsx)(`h2`,{children:`Scale Up`}),(0,q.jsxs)(zk,{title:`${Le===2?`Doubles`:`Multiplies`} production for tiers unlocked so far`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 ×`,Re,Ie&&(0,q.jsxs)(q.Fragment,{children:[` · `,(0,q.jsxs)(`span`,{role:`img`,"aria-label":`Next unlock: ${Ie.name}`,children:[`🔓 `,Ie.symbol]})]})]})]})}),(0,q.jsxs)(hA,{children:[`Resets tiers and `,ze,` production of every tier unlocked so far`,Ie?`, and leads to ${Ie.name}`:``,`. Needs `,X(Me),` completed `,Te.name,` levels.`]})]}),(0,q.jsxs)(J,{"aria-label":`Scale Up (requires ${Me} completed ${Te.name} levels) — ${ze} production for tiers unlocked so far${Ie?` and unlocks ${Ie.symbol===`⚡`?Ie.name:Ie.symbol}`:``}`,color:Pe?`#22d3ee`:`darkgrey`,disabled:!Pe,onClick:ht,title:`Resets tiers, ${ze} production for tiers unlocked so far${Ie?`, and leads to ${Ie.name}`:``} — requires ${Me} completed ${Te.name} levels`,type:`button`,$progress:Ne,$progressColor:`#22d3ee`,$pulse:Pe,children:[(0,q.jsx)(oa,{children:`⏩ `}),(0,q.jsxs)(sa,{children:[Te.symbol,` `,X(je),`/`,X(Me)]}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`Scale Up progress`,"aria-valuenow":Ne,"aria-valuemin":0,"aria-valuemax":100})]})]}),Be&&(0,q.jsxs)(Wk,{"aria-label":`overclock panel`,children:[(0,q.jsxs)(vA,{children:[(0,q.jsx)(`summary`,{onClick:ae,children:(0,q.jsxs)(Bk,{children:[(0,q.jsx)(`h2`,{children:`Overclock`}),(0,q.jsxs)(zk,{title:`Each completed level multiplies the per-level speed bonus`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🌐 +`,DA(10),`%/lvl`]})]})}),(0,q.jsx)(hA,{children:He>0?`The per-level speed bonus is now ${kA(Ge)}% (was ${kA(Ke)}%).`:`Not claimed yet — reach ${X(We)} completed ${xe.name} levels. Each completed level then multiplies the per-level speed bonus by ×${qe}.`})]}),(0,q.jsxs)(J,{"aria-label":`Overclock (requires ${We} completed ${xe.name} levels) — resets Scale Up's bonus; each completed ${xe.name} level (${X(Ae)} now) multiplies the per-level speed bonus by ×${qe}`,color:Ye?`#fb923c`:`darkgrey`,disabled:!Ye,onClick:gt,title:`Resets tiers (and Scale Up's bonus); each completed ${xe.name} level multiplies the per-level speed bonus by ×${qe} — requires ${We} completed levels${fe(`overclockDisabled`)?pe:``}`,type:`button`,$progress:Je,$progressColor:`#fb923c`,$pulse:Ye,children:[(0,q.jsx)(oa,{children:`⚡ `}),(0,q.jsxs)(sa,{children:[xe.symbol,` `,X(Ae),`/`,X(We)]}),(0,q.jsx)(ua,{role:`progressbar`,"aria-label":`Overclock progress`,"aria-valuenow":Je,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),ft]})},NA=5e3,PA=class extends Error{constructor(e){super(e),this.code=e}},FA=800,IA=e=>{let t=gx(e,{devBuild:!1});if(!t.ok)throw new PA(t.reason??`invalid_online_save`);return t.state},LA=({initialState:e,session:t,view:n})=>{let[r,i]=(0,U.useState)(e),a=(0,U.useRef)(null),o=(0,U.useRef)([]),s=(0,U.useRef)(!1),c=(0,U.useRef)(null),l=(0,U.useRef)(!1),u=(0,U.useRef)(null),d=(0,U.useRef)(!0),f=(0,U.useRef)(t);f.current=t;let p=(0,U.useCallback)(()=>{c.current!==null&&window.clearTimeout(c.current),c.current=null,o.current=[],s.current=!1},[]);(0,U.useEffect)(()=>(d.current=!0,()=>{d.current=!1,p()}),[p]),(0,U.useEffect)(()=>{t&&n?.status!==`ready`&&p()},[p,t,n?.status]);let m=(0,U.useMemo)(()=>{if(!t)return null;let r=n?.confirmed;if(!r)return e;let i=u.current;return i?.payload===r.progress&&i.revision===r.revision?i.state:IA(r.progress)},[e,t,n?.confirmed?.progress,n?.confirmed?.revision]),h=(0,U.useCallback)((e=!1)=>{let t=f.current;if(!t||!d.current||l.current)return!1;let n=t.view();if(n.status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`)return p(),!1;let r=o.current;if(p(),!e&&r.length===0)return!0;if(r.some(e=>e.revision!==n.revision))return!1;let i=n.liveWindow.elapsedMs;if(i>5e3)return t.suspend(),!1;let s=a.current?i:0,c=u.current,m,h,g=n.buyUnitMode;try{m=c?.payload===n.progress&&c.revision===n.revision?c.state:IA(n.progress),s>0&&(m=a.current(m,s,n.buyUnitMode,n.liveWindow.fromMs+s));for(let{reducer:e,replacementBuyMode:t}of r)e!==null&&(m=typeof e==`function`?e(m):e),t!==void 0&&(g=t);h=mx(m)}catch{return t.suspend(),!1}if(!e&&s===0&&h===n.progress&&g===n.buyUnitMode)return!0;l.current=!0;let _={payload:h,state:m,revision:n.revision+1};return u.current=_,t.checkpoint({expectedRevision:n.revision,elapsedMs:s,reduce:e=>{if(e.progress!==n.progress||e.revision!==n.revision||e.liveWindow.fromMs!==n.liveWindow.fromMs||e.liveWindow.observedMs!==n.liveWindow.observedMs)throw new PA(`stale_revision`);return{progress:h,buyUnitMode:g}}}).catch(()=>{u.current===_&&(u.current=null)}).finally(()=>{l.current=!1}),!0},[p]),g=(0,U.useCallback)((e,t)=>{let n=f.current;if(!n)return i(e),!0;let r=n.view();return!d.current||l.current||r.status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`?!1:(o.current.push({reducer:e,replacementBuyMode:t,revision:r.revision}),s.current||(s.current=!0,queueMicrotask(()=>{s.current&&(s.current=!1,h())})),!0)},[h]),_=(0,U.useCallback)(e=>g(e),[g]),v=(0,U.useCallback)(e=>{let t=f.current;return!t||(a.current=e,!d.current||l.current||t.view().status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`)?!1:(c.current===null&&(c.current=window.setTimeout(()=>h(!0),FA)),!0)},[h]),y=(0,U.useCallback)(async e=>{let t=f.current;if(!t||!d.current||l.current||t.view().status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`)return{ok:!1,reason:`online_busy`};let n=t.view(),r;try{let t=e(IA(n.progress));if(!t)return{ok:!1,reason:`reset_forbidden`};r=mx(t)}catch{return{ok:!1,reason:`invalid_online_save`}}p(),l.current=!0;try{let e=await t.reset({expectedRevision:n.revision,progress:r});return e.status!==`ready`||e.confirmed?.progress!==r?{ok:!1,pending:!0}:{ok:!0}}catch(e){return{ok:!1,reason:e?.code??`commit_unconfirmed`,pending:!0}}finally{l.current=!1}},[p]),b=(0,U.useCallback)((e,t)=>g(t,!!e),[g]);return{state:t?m:r,dispatch:_,tick:v,setCanonicalBuyUnitMode:b,resetConfirmed:y}},RA=(e,t)=>`tens_online_experiment_v1:`+JSON.stringify([e.accountToken,e.playerToken,e.writer,t]),zA=(e,t)=>!!e&&!!t&&e.accountToken===t.accountToken&&e.playerToken===t.playerToken&&e.writer===t.writer&&e.writerEpoch===t.writerEpoch,$=e=>({ok:!1,reason:e}),BA=({session:e,storage:t,ready:n,encode:r,decode:i,fresh:a,devEnabled:o=!1,sandboxStore:s=null})=>{let c=0,l=null,u=null,d=!1,f=!1,p=e.scope(),m=new Set,h=()=>{if(!n()||e.view().status!==`ready`)return null;let t=e.scope();return t&&[t.accountToken,t.playerToken,t.writer].every(e=>typeof e==`string`&&e.length>0)&&Number.isSafeInteger(t.writerEpoch)?t:null},g=()=>{for(let e of m)e()},_=()=>{let t=e.scope();!t&&p||t&&!zA(p,t)?(p=t,l=null,u=null,c+=1,g()):l?.mode===`sandbox`&&zA(l.scope,t)&&x(t)},v=()=>({mode:l?.mode??`main`,generation:c,state:l?.state??null,preferences:l?.preferences??null,sandboxError:l?.error??null}),y=e=>RA(e,`sandbox-return`),b=e=>{try{t.removeItem(y(e))}catch{}},x=r=>{let i=e.view().liveWindow?.observedMs;if(n()&&e.view().status===`ready`&&Number.isSafeInteger(i))try{t.setItem(y(r),String(i))}catch{}},S=(e,t,n={})=>({mode:`sandbox`,scope:e,state:t,preferences:{buyMaxMode:!!n.buyMaxMode,buyUnitMode:!!n.buyUnitMode},pending:0,tail:Promise.resolve(),error:null,lastTickMs:null}),C=(e,t)=>{if(e===null)return null;let n=JSON.parse(e);if(n.version!==1||typeof n.progress!=`string`||typeof n.buyMaxMode!=`boolean`||typeof n.buyUnitMode!=`boolean`)throw Error(`invalid_experiment`);let r=i(n.progress);if(!r)throw Error(`invalid_experiment`);return S(t,r,n)},w=(e,t)=>JSON.stringify({version:1,progress:r(e),...t}),T=(e,n)=>{let i=r(n),a=RA(e.scope,e.mode);if(t.setItem(a,i),t.getItem(a)!==i)throw Error(`storage_error`);e.state=n},E=e=>{if(!o||l||e!==c)return $(`experiment_unavailable`);let n=h();if(!n||!zA(p,n))return $(`online_busy`);try{let e=t.getItem(RA(n,`dev`)),r=e===null?a():i(e);if(!r)return $(`invalid_experiment`);let o={mode:`dev`,scope:n,state:r};return e===null&&T(o,r),l=o,c+=1,g(),{ok:!0,state:r}}catch{return $(`storage_error`)}},D=async(t,r=e.scope(),i=!1)=>{let a=performance.now()+3e3;for(;n()&&!l&&t===c&&zA(r,e.scope());){if(R(t)&&(!i||!d))return!0;if(![`ready`,`settling`].includes(e.view().status)||performance.now()>=a)break;await new Promise(e=>setTimeout(e,50))}return!1},O=async t=>{if(!s||!await D(t,e.scope(),!0))return $(`online_busy`);let n=h();if(!n||d)return $(`online_busy`);d=!0;try{if(!await s.entitled())return R(t)&&zA(n,h())&&ee(),$(`purchase_required`);if(!await D(t,n))return $(`save_changed`);if(u&&zA(n,u.scope))return{ok:!0,exists:!0};let e=await s.read(n);return await D(t,n)?(u=C(e,n),{ok:!0,exists:!!u}):$(`save_changed`)}catch{return R(t)&&zA(n,h())&&ee(),$(`storage_error`)}finally{d=!1}},k=async e=>{let t=await O(e);if(!t.ok||t.exists)return t;let n=h();try{let r=await s.legacy();return await D(e,n)?{...t,legacy:!!r}:$(`save_changed`)}catch{return t}},A=async(t,n,a,o={})=>{if(f)return $(`online_busy`);f=!0;try{let d=await O(n);if(!d.ok)return d;let f=e.scope();if(!await D(n,f))return $(`online_busy`);if(t===`resume`){if(!u)return $(`missing_sandbox`);if(await u.tail,!await D(n,f))return $(`save_changed`);if(u.error){let e=await s.read(f);if(!await D(n,f))return $(`save_changed`);let t=C(e,f);if(!t)return $(`missing_sandbox`);u=t}}else if([`fork`,`replace`,`legacy`].includes(t)){if(t!==`replace`&&u)return $(`sandbox_exists`);let e=u;e&&await e.tail;let c=t===`legacy`?await s.legacy():null,l=t===`legacy`?c?.state:a();if(!l||!await D(n,f))return $(`save_changed`);let d=i(r(l));if(!d)return $(`invalid_experiment`);let p=S(f,d,c??o);if(await s.write(f,w(p.state,p.preferences)),!await D(n,f))return $(`save_changed`);u=p}else return $(`experiment_unavailable`);return!u||!await D(n,u.scope)?$(`save_changed`):(l=u,x(f),c+=1,g(),{ok:!0,state:l.state})}catch{return $(`storage_error`)}finally{f=!1}},j=async n=>{let r=h();if(!s||!R(n)||!r)return $(`online_busy`);let i;try{i=t.getItem(y(r))}catch{return $(`storage_error`)}if(i===null)return $(`missing_sandbox`);let a=e.view().liveWindow?.observedMs-Number(i);return!Number.isFinite(a)||a<0||a>6e5?(b(r),$(`expired`)):A(`resume`,n)},M=(t,n,r,i=!1,a={})=>{let o=()=>u===t&&zA(t.scope,h())&&(i?l!==t:l===t&&c===n);return!t||f||t.error||!o()||i&&t.pending>0?$(`online_busy`):(t.pending+=1,t.tail=t.tail.then(async()=>{if(!o()||t.error)return $(`online_busy`);try{let n={...t.preferences,...a},i=typeof r==`function`?r(structuredClone(t.state),t.preferences):r;return!i||!o()?$(`save_changed`):(await s.write(t.scope,w(i,n)),t.state=i,t.preferences=n,l===t&&zA(t.scope,e.scope())&&g(),{ok:!0,state:i})}catch{return t.error=`storage_error`,l===t&&g(),$(`storage_error`)}}).finally(()=>{--t.pending}),{ok:!0,pending:!0,completion:t.tail})},N=(e,t=null,n=100,r=5e3)=>{let i=u;if(f||!i||i.pending>0||!zA(i.scope,h()))return $(`online_busy`);if(t===null)return M(i,c,e,l!==i);if(!Number.isSafeInteger(t))return $(`online_busy`);if(i.lastTickMs===null)return i.lastTickMs=t,$(`clock_pending`);let a=Math.floor((t-i.lastTickMs)/n)*n;return a<0||a>r?(i.lastTickMs=t,$(`clock_pending`)):a?(i.lastTickMs+=a,M(i,c,(t,n)=>e(t,n,a),l!==i)):$(`clock_pending`)},P=async(e,t=!1)=>{let n=l;if(!n||n.mode!==`sandbox`||c!==e||f)return $(`experiment_unavailable`);f=!0;try{return!t&&(await n.tail,n.error)?$(`storage_error`):l!==n||c!==e?$(`save_changed`):(t&&(u=null),b(n.scope),te(e))}finally{f=!1}},F=async e=>{let t=h();if(!s||!u||!t||c!==e)return!1;let n=!1;try{n=await s.entitled()}catch{}return c!==e||!zA(t,h())?!1:(n||ee(),n)},ee=()=>{u&&b(u.scope),l?.mode===`sandbox`&&(l=null,c+=1,g()),u=null},te=e=>!l||e!==c?$(`experiment_unavailable`):(l=null,c+=1,g(),{ok:!0}),I=(e,t)=>{let n=l;if(!n||e!==c||!zA(n.scope,h()))return $(`online_busy`);if(n.mode===`sandbox`)return M(n,e,t);try{let r=structuredClone(n.state),i=typeof t==`function`?t(r):t;return!i||!zA(n.scope,h())||l!==n||e!==c?$(`experiment_unavailable`):(T(n,i),g(),{ok:!0,state:i})}catch{return $(`storage_error`)}},L=(e,t,n,r=e=>e)=>![`buyMaxMode`,`buyUnitMode`].includes(t)||l?.mode!==`sandbox`?$(`experiment_unavailable`):M(l,e,r,!1,{[t]:!!n}),R=e=>!l&&e===c&&zA(p,h());return{view:v,sync:_,enterDev:E,enterSandbox:A,inspectSandbox:k,loadEntitledSandbox:O,restoreRecentSandbox:j,setSandboxPreference:L,leaveSandbox:P,tickSandbox:N,revalidateSandbox:F,revokeSandbox:ee,leave:te,dispatch:I,validMain:R,validExperiment:e=>!!l&&e===c&&zA(l.scope,h()),subscribe(e){return m.add(e),()=>m.delete(e)}}},VA=(e,t,n)=>Object.hasOwn(o3,e)&&Number.isSafeInteger(t)&&t>0&&typeof n==`string`&&f3(e,t)===n&&p3(e,t)>5e3,HA=({type:e,formatId:t,expectedPeriod:n,automations:r,enabled:i,viewed:a,actionName:o,arg:s},c)=>l=>{if(!Number.isSafeInteger(c)||c<=0)return l;switch(e){case`start`:return VA(t,c,n)?b6(a,c)(l6(t,c,{period:n,automations:r})(v6(c)(l))):l;case`restart`:{if(!VA(t,c,n))return l;let e=v6(c)(l);return g6(e,t,c)?_6(t,c)(e):e}case`forfeit`:return u6(t)(v6(c)(l));case`view`:return b6(a,c)(l);case`autoPause`:return x6(t,i,a,c)(l);case`play`:return S6(t,o,s,c)(l);case`repair`:return P6(c)(l);default:return l}},UA=5e3,WA=Date.UTC(2020,0,1),GA=Date.UTC(2100,0,1),KA=(e,t)=>{if(!e)return null;if(typeof e.get==`function`)return e.get(t);let n=Object.keys(e).find(e=>e.toLowerCase()===t);return n?e[n]:null},qA=async e=>KA((await fetch(`/tens/?time-sync=${e}`,{method:`HEAD`,cache:`no-store`})).headers,`date`),JA=async({request:e=qA,now:t=Date.now,timeoutMs:n=UA}={})=>{let r=t(),i,a;try{i=await Promise.race([e(r),new Promise((e,t)=>{a=setTimeout(()=>t(Error(`timeout`)),n)})])}catch(e){return{ok:!1,reason:e?.message===`timeout`?`timeout`:`offline`}}finally{clearTimeout(a)}let o=t(),s=typeof i==`string`?Date.parse(i):NaN;if(!Number.isFinite(s)||s<WA||s>=GA)return{ok:!1,reason:`invalid`};let c=s+500+(o-r)/2;return{ok:!0,offsetMs:Math.round(c-o),serverNowMs:Math.round(c)}},YA=e=>Number.isFinite(e)&&e>0?Math.round(e*100):0,XA=12e4,{reportHackathon:ZA,ensureArenaAccount:QA,showHackathonLeaderboard:$A,authenticateOnlinePlayer:ej}=(({platform:e=u4,load:t=null,leaderboards:n=b4,signInTimeoutMs:r=XA}={})=>{let i=null,a=null,o=new Map,s=()=>!t||!e||!Object.hasOwn(l4,e)?Promise.resolve(null):i??=t().then(t=>t?.platform===e&&t.provider===l4[e]?t:null,()=>null),c=async e=>{let t=a??Promise.race([e.signIn().then(e=>!!e?.signedIn,()=>!1),new Promise(e=>{setTimeout(()=>e(!1),r)})]);a=t;let n=await t;return!n&&a===t&&(a=null),n},l=async(e,t,r)=>{let i=await s(),a=i&&n[e]?.[i.platform];if(!a||o.get(e)===t)return`skipped`;if(!await c(i))return`failed`;try{return await i.submitScore(a,r),o.set(e,t),`sent`}catch{return`failed`}};return{reportHackathon:async({weekId:e,weekPoints:t,level:n})=>{let r=YA(t),i=r>0?l(`hackathonWeek`,`${e}:${r}`,r):Promise.resolve(`skipped`),a=l(`hackathonLevel`,String(n),n);return{week:await i,level:await a}},ensureArenaAccount:async()=>{let e=await s();return!!e&&c(e)},authenticateOnlinePlayer:async()=>{let e=await s();if(!e||e.platform!==`ios`)return!1;try{return!!(await e.signIn())?.signedIn}catch{return!1}},showHackathonLeaderboard:async()=>{let e=await s(),t=e&&n.hackathonWeek[e.platform];if(!t||!await c(e))return!1;try{return await e.showLeaderboard(t),!0}catch{return!1}}}})(),tj=2**53-1,nj=e=>e?uu:tj,rj=(e,t=null)=>n=>{let r=b6(null,e,{fromLastTick:!0})(n);return t&&p6(n)?b6(t,e)(r):r},ij=e=>p6(e)?rj(Date.now())(e):e,aj=(e,t,n=tj)=>{let r=e>0?hu(e,bc(t)):0;return r<=0?null:{state:gu(e,n)(rj(Date.now())(t)),offlineProgress:e>600?{elapsedRealSeconds:e,effectiveSeconds:r,capSeconds:bc(t)}:null}},oj=()=>{E8();let e=G8(),t=ix(),n=typeof document>`u`||document.visibilityState===`visible`?sx():null;if(!t)return{state:ws(),offlineProgress:null,incompatibleSaveReason:e,baselineEarned:{},baselineChallengeIds:[]};let r=cx(),i=Date.now(),a=aj(r?(i-r)/1e3:0,t,nj(wx()))??{state:ij(t),offlineProgress:null};return{...a,state:v_(Ho(n===null?a.state:_u((i-n)/1e3)(a.state))),incompatibleSaveReason:null,baselineEarned:t.achievements?.earned??{},baselineChallengeIds:Z1(t)}},sj=e=>{let t=aj(Number.isFinite(e.timestamp)?(Date.now()-e.timestamp)/1e3:0,e.state,nj(e.buyUnitMode));return{state:t?.state??ij(e.state),offlineProgress:t?.offlineProgress,baselineEarned:e.state.achievements?.earned,baselineChallengeIds:Z1(e.state),buyMaxMode:e.buyMaxMode,buyUnitMode:e.buyUnitMode}},cj=e=>`tens_player_sandbox_${e}`,lj=f0(`SandboxFile`);Promise.resolve();var uj=async e=>localStorage.getItem(cj(e)),dj=async e=>{let t=await uj(e);if(t===null)return null;try{let{sandboxId:e,timestamp:n,state:r,buyMaxMode:i,buyUnitMode:a}=JSON.parse(t),o=typeof e==`string`&&rx(JSON.stringify(r));return o?{sandboxId:e,timestamp:n,state:o,buyMaxMode:!!i,buyUnitMode:!!a}:{incompatible:!0}}catch{return{incompatible:!0}}},fj=(e,t,{buyMaxMode:n,buyUnitMode:r})=>JSON.stringify({sandboxId:e,timestamp:Date.now(),buyMaxMode:n,buyUnitMode:r,state:{saveSchemaVersion:3,...t,sandboxId:e}}),pj=()=>Object.assign(Error(`Sandbox already exists`),{code:`sandbox_exists`}),mj=()=>Object.assign(Error(`Sandbox was replaced`),{code:`sandbox_replaced`}),hj=async(e,t,n,r,i=`update`)=>{let a=fj(t,n,r),o=cj(e),s=localStorage.getItem(o);if(i===`fork`&&s!==null)throw pj();if((i===`update`||i===`restore`)&&JSON.parse(s)?.sandboxId!==t)throw mj();localStorage.setItem(o,a)},gj=`tens_sandbox_session`,_j=()=>{try{let e=JSON.parse(localStorage.getItem(gj));return e&&typeof e.sandboxId==`string`&&typeof e.slotId==`string`&&Number.isFinite(e.lastSeenAt)?e:null}catch{return null}},vj=e=>{try{localStorage.setItem(gj,JSON.stringify(e))}catch{}},yj=e=>{try{_j()?.sandboxId===e&&localStorage.removeItem(gj)}catch{}},bj=()=>!1,xj=Promise.resolve(),Sj=e=>JSON.stringify([e.accountToken,e.playerToken,e.writer]),Cj={entitled:async()=>bj()&&(await lj.canonicalEntitled()).entitled===!0,read:async e=>(await xj,(await lj.readCanonical({scope:Sj(e)}))?.data??null),write:(e,t)=>{let n=Sj(e),r=xj.then(()=>lj.writeCanonical({scope:n,data:t}));return xj=r.catch(()=>{}),r},legacy:async()=>{let e=await dj(`0`);return e?.state?e:null}},wj=6e4,Tj=5e3,Ej=6e4,Dj=10,Oj=({onlineSession:e=null,onlineView:t=null}={})=>{let n=!!e,[r]=(0,U.useState)(()=>{if(!n)return oj();let e=IA(t?.confirmed?.progress);return{state:e,offlineProgress:null,incompatibleSaveReason:null,baselineEarned:e.achievements?.earned??{},baselineChallengeIds:Z1(e)}}),{state:i,dispatch:a,tick:o,setCanonicalBuyUnitMode:s,resetConfirmed:c}=LA({initialState:r.state,session:e,view:t}),l=n&&bj(),[u]=(0,U.useState)(()=>n?BA({session:e,storage:localStorage,devEnabled:!1,sandboxStore:l?Cj:null,ready:()=>navigator.onLine!==!1&&document.visibilityState===`visible`,encode:mx,decode:e=>{let t=gx(e,{devBuild:!0});return t.ok?t.state:null},fresh:ws}):null),[d,f]=(0,U.useState)(()=>u?.view());(0,U.useEffect)(()=>{if(!u)return;let t=()=>f(u.view()),n=u.subscribe(t),r=e.subscribe(()=>u.sync());return t(),()=>{n(),r()}},[u,e]);let p=d?.generation,m=d?.mode===`dev`,h=d?.mode===`sandbox`,g=m||h,_=g?d.state:i,v=(0,U.useCallback)(e=>u?g?u.dispatch(p,e).ok:u.validMain(p)&&a(e):a(e),[a,u,g,p]),y=(0,U.useRef)(null),b=(0,U.useRef)(!1),x=(0,U.useCallback)(()=>!b.current&&document.visibilityState===`visible`?y.current:null,[]),S=()=>{let t=e?.view();return t?.status===`ready`?t.liveWindow.observedMs:null},C=e=>{let t=S();return t===null||[`start`,`restart`].includes(e.type)&&!VA(e.formatId,t,e.expectedPeriod)?!1:v(HA(e,t))},w=(0,U.useCallback)((e,t)=>{if(!(u&&u.view().generation!==p)&&(t||y.current===e)){if(y.current=t?e:null,n){let e=S();e!==null&&v(HA({type:`view`,viewed:x()},e))}else v(b6(x(),Date.now()))}},[x,v,u,p]),[T,E]=(0,U.useState)(r.offlineProgress),[D,O]=(0,U.useState)(r.incompatibleSaveReason),[k,A]=(0,U.useState)(()=>n?{activeSlotId:t?.confirmed?.slotId,slots:[],supporterUnlocked:!1}:E8()),[j,M]=(0,U.useState)(()=>n?[]:j8()),[N,P]=(0,U.useState)(()=>!n&&D8()),F=m||N,[ee,te]=(0,U.useState)(()=>!n&&F8()),[I,L]=(0,U.useState)(null),[R]=(0,U.useState)(()=>{if(n)return null;let e=_j();return e&&!D8()&&Date.now()-e.lastSeenAt<=6e5?e:null}),[ne,re]=(0,U.useState)(!!R),[ie,ae]=(0,U.useState)(!1),oe=(0,U.useRef)(0),z=(0,U.useRef)(null),B=(0,U.useRef)(!1),se=(0,U.useRef)(null),ce=(0,U.useRef)(0),le=h||I!==null,V=(0,U.useRef)(null),[H,ue]=(0,U.useState)(!1),de=(0,U.useRef)(!1),fe=(0,U.useRef)(-1/0),pe=(0,U.useRef)(null),me=(0,U.useRef)(0),he=e=>{me.current+=1,v(ev(iv(e)))},ge=()=>n?`online:${e.view().confirmed?.slotId}:${e.view().confirmed?.writerEpoch}`:`${O8()}|${z.current??``}|${B.current}|${me.current}`,_e=!n&&k.supporterUnlocked,[ve,ye]=(0,U.useState)([]),[be,xe]=(0,U.useState)(()=>({epoch:0,earned:r.baselineEarned,challengeIds:r.baselineChallengeIds})),Se=(0,U.useCallback)((e,t=null)=>{xe(n=>({epoch:n.epoch+1,earned:t?.baselineEarned??e?.achievements?.earned??{},challengeIds:t?.baselineChallengeIds??Z1(e)}))},[]),Ce=(0,U.useRef)(_);(0,U.useEffect)(()=>{Ce.current=_},[_]);let we=(0,U.useRef)(t?.confirmed?.writerEpoch);(0,U.useEffect)(()=>{let e=t?.confirmed?.writerEpoch;n&&e!=null&&e!==we.current&&(we.current=e,Se(_),ye([]))},[n,t?.confirmed?.writerEpoch,_,Se]);let Te=(0,U.useRef)(K1()),Ee=(0,U.useRef)(p);(0,U.useEffect)(()=>{u&&Ee.current!==p&&(Ee.current=p,y.current=null,Te.current=K1(),Se(_),E(null),ye([]))},[p,u,_,Se]);let De=(0,U.useCallback)(()=>{n||(A(E8()),M(n?[]:j8()))},[]),Oe=(0,U.useCallback)((e,t)=>{z0();let n=performance.now(),r=document.visibilityState===`visible`,i=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches===!0;v(uv(e,t,{at:n,visible:r,reducedMotion:i}))},[v]),[ke,Ae]=(0,U.useState)(xx),je=(0,U.useRef)(ke),Me=(0,U.useRef)(ke),Ne=(0,U.useCallback)(e=>{h?u.setSandboxPreference(p,`buyMaxMode`,e):u&&(g?!u.validExperiment(p):!u.validMain(p))||(je.current=!!e,!g&&!z.current&&(Me.current=!!e,Sx(!!e)),Ae(!!e))},[u,g,h,p]),[Pe,Fe]=(0,U.useState)(()=>n?!!t?.confirmed?.buyUnitMode:wx()),Ie=(0,U.useRef)(Pe);(0,U.useEffect)(()=>{if(!n||!t?.confirmed||g)return;let e=t.confirmed.buyUnitMode;Ie.current=e,Fe(e)},[n,t?.confirmed?.buyUnitMode,g]),(0,U.useEffect)(()=>{u&&(je.current=h?d.preferences?.buyMaxMode??!1:!g&&Me.current,Ae(je.current),g&&(Ie.current=h?d.preferences?.buyUnitMode??!1:!1,Fe(Ie.current)))},[u,g,h,d?.preferences?.buyMaxMode,d?.preferences?.buyUnitMode]);let Le=(0,U.useCallback)(e=>{if(h){let t=e?2:1;u.setSandboxPreference(p,`buyUnitMode`,e,e=>Y1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e));return}if(n&&!g){if(!u.validMain(p))return;let t=e?2:1;s(e,e=>Y1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e));return}if(g&&!u.validExperiment(p))return;Ie.current=!!e,!g&&!z.current&&Tx(!!e),Fe(!!e);let t=e?2:1;v(e=>Y1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e))},[v,u,g,h,p,s]);(0,U.useEffect)(()=>{if(!l||!u)return;let t=!0,n=-1/0,r=async()=>{if(!t||Date.now()-n<3e5||e.view().status!==`ready`)return;n=Date.now();let r=u.view();if(r.mode===`main`){if((await u.restoreRecentSandbox(r.generation)).ok||!t||u.view().generation!==r.generation)return;let e=await u.loadEntitledSandbox(r.generation);t&&[`online_busy`,`save_changed`].includes(e.reason)&&(n=-1/0)}else r.mode===`sandbox`&&await u.revalidateSandbox(r.generation)};r();let i=window.setInterval(r,1e4);return()=>{t=!1,window.clearInterval(i)}},[l,u,e,p]);let Re=(0,U.useCallback)(()=>({buyMaxMode:je.current,buyUnitMode:Ie.current}),[]),ze=(0,U.useCallback)((e,t=!1)=>{e.sandboxId?(t||!B.current)&&(e.lastWriteAt=Date.now(),hj(e.slotId,e.sandboxId,e.state,e).catch(()=>{})):nx(e.state,e.slotId)},[]),Be=(0,U.useCallback)((e,t)=>{let n=se.current;if(!n)return;let r=e(n.state);r!==n.state&&(n.state=r,ze(n)),t&&(n.offlineProgress=t)},[ze]);(0,U.useEffect)(()=>{let t=Date.now(),r=Ow(t),i=0,a=null,s=()=>{let a=Date.now();if(n){if(document.visibilityState!==`visible`||e.view().status!==`ready`||navigator.onLine===!1){t=a;return}if(a-t>2e3){t=a,e.suspend();return}let n=u.view();if(n.mode,n.mode===`dev`&&u.dispatch(n.generation,t=>{let n=.1,r=dv(t,performance.now(),!0),i=mu(n,nj(Ie.current),{isActivePlay:!0,observeFoundryBuffers:!0,productionPause:r})(t),a=wc(n)(i);return b6(x(),e.view().liveWindow.observedMs,{fromLastTick:!0})(a)}),l){let t=e.view().liveWindow.observedMs;u.tickSandbox((e,r,i)=>{let a=n.mode===`sandbox`,o=.1,s=performance.now(),c=e;for(let e=0;e<i;e+=100){let e=c,t=dv(e,s,a),n=e[rv]?.until<=s?iv(e):e,i=mu(o,nj(r.buyUnitMode),{isActivePlay:a,observeFoundryBuffers:a,productionPause:t})(n);c=a?wc(o)(i):i,a&&!t&&!x()&&(c=nv(e,c,s))}return b6(a?x():null,t,{fromLastTick:!0})(c)},t,100,NA)}o((e,t,n,r)=>{let i=u.view().mode!==`main`,a=.1,o=performance.now(),s=e;for(let e=0;e<t;e+=100){let e=s,t=dv(e,o,!0),r=e[rv]?.until<=o?iv(e):e,c=mu(a,nj(n),{isActivePlay:!i,observeFoundryBuffers:!i,productionPause:t})(r),l=i?c:wc(a)(c);s=i||t||x()?l:nv(e,l,o)}let c=i?null:x(),l=b6(c,r,{fromLastTick:!0})(s),d=c&&s.daily?.runs?.[c],f=c&&l.daily?.runs?.[c];return d&&f&&d.startedAt===f.startedAt&&r-d.lastTickAt<2e3?nv(s,l,o,!1,d.game,f.game,`sprint:${c}:${d.startedAt}`):l}),t=a;return}let s=Ow(a),c=s.playing||s.revision!==r.revision||i>0,d=c?Math.max(0,s.activeMs-r.activeMs)+i:a-t;if(r=s,s.playing){i=d,t=a;return}if(i=0,c&&d<100){t=a;return}let f=d/1e3;if(z.current&&document.visibilityState===`visible`&&d>6e5&&ae(!0),f>2){let e=nj(Ie.current),n=se.current;if(n){let e=aj(f,n.state,nj(n.buyUnitMode));e&&Be(()=>e.state,e.offlineProgress)}let i=bc(Ce.current),o=hu(f,i);if(o>0){let n=x(),s=document.visibilityState===`visible`;v(t=>{let r=gu(f,e)(rj(a,n)(t));return s?v_(r):r}),f>600&&E({elapsedRealSeconds:f,effectiveSeconds:o,capSeconds:i}),t=Date.now(),r=Ow(t);return}}let p=f>.2&&f<=2?f:.1,m=document.visibilityState===`visible`&&!ne;if(f<=2&&se.current){let e=nj(se.current.buyUnitMode);Be(mu(p,e,{isActivePlay:!1}))}let h=performance.now(),g=m&&!x()&&!B.current;v(e=>{let t=dv(e,h,m),n=e[rv]?.until<=h?iv(e):e,r=mu(p,nj(Ie.current),{isActivePlay:m,observeFoundryBuffers:!0,productionPause:t})(n),i=m?wc(p)(r):r;return g&&!t?nv(e,i,h):i}),t=Date.now(),r=Ow(t)},c=window.setInterval(s,100),d=()=>{if(b.current=!0,n)return;let e=Date.now();!z.current&&a===null&&(a={slotId:O8(),at:e},ox(e,a.slotId));let t=b6(null,e);v(e=>t(ev(iv(e))))},f=()=>{if(n)b.current=document.visibilityState!==`visible`,t=Date.now();else if(document.visibilityState===`visible`){if(b.current=!1,!z.current){let e=O8(),t=sx(e)??(a?.slotId===e?a.at:null);t!==null&&v(_u((Date.now()-t)/1e3))}a=null,s(),v(v_),v(b6(x(),Date.now()))}else d(),v(fu),se.current?.sandboxId&&!B.current&&ze(se.current,!0)},p=e=>{e.persisted&&document.visibilityState===`visible`&&f()};return document.addEventListener(`visibilitychange`,f),window.addEventListener(`pagehide`,d),window.addEventListener(`pageshow`,p),()=>{window.clearInterval(c),document.removeEventListener(`visibilitychange`,f),window.removeEventListener(`pagehide`,d),window.removeEventListener(`pageshow`,p)}},[x,ze,ne,Be,n,e,o,u,v,l]),(0,U.useEffect)(()=>{if(n)return;let e=window.setInterval(()=>{let e=Date.now(),t=performance.now(),n=pe.current;pe.current={now:e,mono:t},n&&Math.abs(e-n.now-(t-n.mono))>Tj&&(V.current=null,fe.current=-1/0,ue(!1));let r=V.current,i=!d4||!or.enabled||r===null?e=>e:Bb(e+r);Be(t=>i(b6(null,e,{fromLastTick:!0})(t)));let a=x();v(n=>{let r=i(b6(a,e,{fromLastTick:!0})(n)),o=a&&n.daily?.runs?.[a],s=a&&r.daily?.runs?.[a];return o&&s&&o.startedAt===s.startedAt&&e-o.lastTickAt<2e3?nv(n,r,t,!1,o.game,s.game,`sprint:${a}:${o.startedAt}`):r}),d4&&or.enabled&&r===null&&!de.current&&e-fe.current>=wj&&(zb(Ce.current)||se.current&&zb(se.current.state))&&(de.current=!0,fe.current=e,JA().then(e=>{de.current=!1,e.ok&&(V.current=e.offsetMs,ue(!0))}))},1e3);return()=>window.clearInterval(e)},[x,Be,n]);let Ve=_.hackathon?.problems,He=_.hackathon?.level,Ue=_.hackathon?.joinedAt!=null,[We,Ge]=(0,U.useState)(0),Ke=(0,U.useRef)(0);(0,U.useEffect)(()=>{if(n||!d4||!or.enabled||!H||!Ue||I||F||V.current===null)return;let e=ab(Date.now()+V.current),t=!1,r=null;return ZA({weekId:e,weekPoints:Eb(Ce.current,e),level:He}).then(e=>{t||(Object.values(e??{}).includes(`failed`)?(Ke.current+=1,Ke.current<=Dj&&(r=window.setTimeout(()=>Ge(e=>e+1),Ej))):Ke.current=0)}),()=>{t=!0,r!==null&&window.clearTimeout(r)}},[F,Ue,He,Ve,H,We,I]),(0,U.useEffect)(()=>{n||I!==z.current||(I?B.current||(ce.current=Date.now(),hj(se.current.slotId,I,_,Re()).catch(()=>{})):nx(_,F?void 0:k.activeSlotId))},[ke,Pe,Re,F,I,k.activeSlotId,_,n]),(0,U.useEffect)(()=>{if(!I)return;let e=()=>{if(z.current!==I)return;let e=Date.now();oe.current=e,vj({slotId:se.current.slotId,sandboxId:I,lastSeenAt:e})},t=document.visibilityState===`hidden`,n=()=>{t||z.current!==I||B.current||(t=!0,e())},r=()=>{document.visibilityState===`hidden`?n():Date.now()-oe.current>6e5?ae(!0):(t=!1,e())},i=window.setInterval(()=>{!t&&document.visibilityState===`visible`&&!B.current&&e()},1e3),a=e=>{e.persisted&&document.visibilityState===`visible`&&r()};return document.addEventListener(`visibilitychange`,r),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,a),()=>{window.clearInterval(i),document.removeEventListener(`visibilitychange`,r),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,a)}},[Re,I]),(0,U.useEffect)(()=>{if(!_e){ye([]);return}let e=()=>{let e=Ce.current;ye(t=>{let n=[...t,{t:Date.now(),money:e.resources?.base??0,prestigePoints:e.purge?.points??0}];return n.length>60?n.slice(n.length-60):n})};e();let t=window.setInterval(e,hi);return()=>window.clearInterval(t)},[_e,k.activeSlotId,F,I]);let qe=(0,U.useCallback)(e=>{if(u&&u.view().generation!==p||!Ce.current.intro?.mainGameUnlocked)return;let{rush:t,count:n}=G1(Te.current,e,Date.now());Te.current=t,n>(Ce.current.achievements?.counters?.maxRapidClicks??0)&&v(q1(n))},[v,u,p]),Je=(0,U.useMemo)(()=>{let e=(e,t)=>v(n=>(je.current&&Eu(n)?t:e)(n)),t=(e,t=!1)=>{let n=performance.now(),r=document.visibilityState===`visible`,i=R0();v(a=>{let o=t||Ie.current?X1(Tu(e,1),e,t?void 0:uu)(a):X1(je.current&&Eu(a)?Nu(e):Tu(e,tj),e)(a);return r?nv(a,o,n,i):o})};return{recordButtonClick:qe,openManualLink:()=>v(J1),recordEasterEgg:(e,t=1)=>v(Y1(e,t)),recordTitleDescriptionOpened:()=>v(Y1(`titleDescriptionOpened`)),markGuideSeen:e=>v(M2(e)),recordMissionShown:e=>v(K5(e)),buyTierQuantity:e=>t(e),buySingleTierUnit:e=>t(e,!0),buyTickspeedMultiplier:t=>e(w_(t),ku(w_(t))),buyAutobuyerIntervalUpgrade:e=>v(I_(e)),buyAutomationIntervalUpgrade:e=>v(U_(e)),buyTierTickspeedIntervalUpgrade:e=>v(q_(e)),setAutoOverclockEnabled:e=>v(Y_(e)),startComputeCharge:e=>v(vh(e)),setComputeAutoChargeEnabled:e=>v(J_(e)),buyGlobalTickspeedMultiplier:()=>e(Q_,ku(Q_)),buyPlaytimeBonus:()=>v(Xs),buyCacheWarm:()=>v(Zs),buyAutobuyerJumpStart:()=>v(ec),buyScaleUpHeadStart:()=>e(lc,ku(lc)),buyFactoryTuning:t=>{let n=rc(t);e(n,ku(n))},buyPurgeDividend:()=>e(hc,ku(hc)),buySleepModeCapUpgrade:()=>e(Cc,ku(Cc)),buyPrestigeSpeedBonus:()=>v(Js),buyPrestigeDoublePp:()=>e(hl,ku(hl)),buyComputeFlopsTier:t=>e(Jo(t),ku(Jo(t))),buyHyperscaler:()=>v(as),setAutoPurgeSetting:(e,t)=>v(Al(e,t)),buyEonUpgrade:e=>v(us(e)),buyAutoHyperscaler:()=>v(fs),setAutoHyperscalerEnabled:e=>v(ps(e)),eraAscend:()=>Oe(`reboot`,H1),enterChallenge:e=>v(m1(e)),exitChallenge:()=>v(h1),purge:()=>Oe(`purge`,V1),dailyStart:(e,t)=>n?C({type:`start`,formatId:e,expectedPeriod:t?.period,automations:t?.automations,viewed:e}):v(l6(e,Date.now(),t)),setTrialViewing:w,setTrialAutoPause:(e,t)=>n?C({type:`autoPause`,formatId:e,enabled:t,viewed:x()}):v(x6(e,t,x(),Date.now())),dailyForfeit:e=>n?C({type:`forfeit`,formatId:e}):v(u6(e)),dailyRestart:(e,t)=>n?C({type:`restart`,formatId:e,expectedPeriod:t}):v(_6(e,Date.now())),dailyPlay:(e,t,r)=>{let i=n?S():Date.now();if(i===null)return!1;let a=performance.now(),o=x()===e&&t===`buyTier`,s=R0();v(c=>{let l=n?HA({type:`play`,formatId:e,actionName:t,arg:r},i)(c):S6(e,t,r,i)(c),u=c.daily?.runs?.[e],d=l.daily?.runs?.[e];return o&&u&&d&&u.startedAt===d.startedAt&&i-u.lastTickAt<2e3?nv(c,l,a,s,u.game,d.game,`sprint:${e}:${u.startedAt}`):l})},dailyRepair:()=>n?C({type:`repair`}):v(P6(Date.now())),hackathonStart:async({practice:e=!1}={})=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(!d4)return{ok:!1,reason:`platform_unavailable`};if(!or.enabled)return{ok:!1,reason:`feature_unavailable`};let t=ge();if(!await QA())return{ok:!1,reason:`account_required`};if(ge()!==t)return{ok:!1,reason:`save_changed`};let r=await JA();return r.ok?(V.current=r.offsetMs,ue(!0),ge()===t?(v(t=>{let n=Date.now()+r.offsetMs;return Ub(n,{practice:e})(Vb(r.offsetMs,n)(t))}),r):{ok:!1,reason:`save_changed`}):r},hackathonPlay:(e,t)=>{!n&&d4&&or.enabled&&V.current!==null&&v(Wb(e,t,Date.now()+V.current))},hackathonFinish:()=>{!n&&d4&&or.enabled&&V.current!==null&&v(Gb(Date.now()+V.current))},scaleUp:()=>Oe(`scaleUp`,D1),overclock:()=>Oe(`overclock`,A1),setComputeAutoBoostEnabled:e=>v(m_(e)),setDefaultComputeBoostType:e=>v(g_(e)),consumeXpForLastTierTickspeed:e=>v(z1(e)),setAutoScaleUpEnabled:e=>v(I1(e)),setAutoXpTickspeedEnabled:e=>v(F1(e)),setAutoGlobalTickspeedEnabled:e=>v(L1(e)),setAutoPurgeEnabled:e=>v(Z_(e)),setAutobuyerEnabled:(e,t)=>v(y_(e,t)),setTierTickspeedAutobuyerEnabled:(e,t)=>v(X_(e,t)),setComputeFlopsAutobuyerEnabled:(e,t)=>v(_s(e,t)),tapIntroBit:()=>v(fd),saveFoundrySpeed:e=>v(Ld(e,Date.now())),savePoolFoundrySpeed:(e,t)=>v(Rd(e,t,Date.now())),tapPoolBuffer:e=>v(af(e)),combineIntroByte:()=>Oe(`compile`,pd),pickIntroCapacityMilestone:()=>v(Of),queueIntroSpeedUpgrade:()=>v(xf),unlockNextDiskSize:()=>Oe(`reformat`,_p),clearIntroCapacityUpgradeQueue:()=>v(jf),convertIntroBitsToKilobytes:()=>v(op),provisionDisk:()=>v(zp),installStarterDisk:()=>v(Rp),queueDiskBuild:()=>v(Bp),clearDiskBuildQueue:()=>v(Vp),expediteDiskFill:e=>v(om(e)),doubleDataLakeCapacity:e=>v(Xh(e)),activateComputeBoost:(e,t)=>v(W1(e,t)),stackComputeBoost:e=>v(f_(e)),reclaimComputeBoost:e=>v(c_(e)),forfeitComputeBoost:e=>v(u_(e)),mergeComputeCoresIntoNode:()=>v(eg),mergeComputeNodesIntoCluster:()=>v(tg),mergeComputeClustersIntoNetwork:()=>v(ng),mergeComputeNetworksIntoGrid:()=>v(rg),mergeComputeGridsIntoFabric:()=>v(ig),mergeComputeFabricsIntoCloud:()=>v(ag),mergeComputeCloudsIntoDatacenter:()=>v(og),mergeComputeDatacentersIntoSupercomputer:()=>v(sg),mergeComputeSupercomputersIntoMegacomputer:()=>v(cg),enableAutoMergeCoresIntoNode:()=>v(_g),enableAutoMergeNodesIntoCluster:()=>v(bg),enableAutoMergeClustersIntoNetwork:()=>v(Cg),enableAutoMergeNetworksIntoGrid:()=>v(Eg),enableAutoMergeGridsIntoFabric:()=>v(kg),enableAutoMergeFabricsIntoCloud:()=>v(Mg),enableAutoMergeCloudsIntoDatacenter:()=>v(Fg),enableAutoMergeDatacentersIntoSupercomputer:()=>v(Rg),enableAutoMergeSupercomputersIntoMegacomputer:()=>v(Vg),startComputeCoresMerge:()=>v(vg),startComputeNodesMerge:()=>v(xg),startComputeClustersMerge:()=>v(wg),startComputeNetworksMerge:()=>v(Dg),startComputeGridsMerge:()=>v(Ag),startComputeFabricsMerge:()=>v(Ng),startComputeCloudsMerge:()=>v(Ig),startComputeDatacentersMerge:()=>v(zg),startComputeSupercomputersMerge:()=>v(Hg),startDataLakeAutoConvert:e=>v(Nh(e)),flushStoragePool:e=>v(Mh(e)),pinMuseumEntry:e=>v(v1(e)),unpinMuseumEntry:e=>v(y1(e))}},[x,Oe,w,v,qe]),Ye=(0,U.useCallback)(()=>{if(h){let e=u.dispatch(p,()=>ws());return e.completion?.then(e=>(e.ok&&u.view().generation===p&&(Se(null),E(null),ye([])),e))??e}if(m){let e=u.dispatch(p,()=>ws());return e.ok&&(Se(null),E(null),ye([])),e}if(n&&!u.validMain(p))return{ok:!1,reason:`online_busy`};if(n)return c(e=>Wl(e)?null:ws());if(!z.current){let e=lx();if(e?.ok===!1)return e}Se(null),he(ws()),E(null),O(null),ye([]),De()},[De,n,c,u,m,h,p,Se]),Xe=(0,U.useCallback)(()=>{Oe(`reformat`,U1)},[Oe]),Ze=(0,U.useCallback)(()=>{v(g1)},[v]),Qe=(0,U.useCallback)(e=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(z.current)return{ok:!1,reason:`sandbox_active`};let t=H8(e);return t.ok&&(t.clearedActive&&(Se(null),he(ws()),E(null),O(null),ye([])),De()),t},[De]),$e=(0,U.useCallback)(()=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(z.current)return{ok:!1,reason:`sandbox_active`};let e=U8();return e.ok&&(Se(null),he(ws()),E(null),O(null),ye([]),De()),e},[De]),et=(0,U.useCallback)(()=>E(null),[]),tt=(0,U.useRef)(new WeakSet),[nt,rt]=(0,U.useState)(0),it=(0,U.useRef)(0),at=(0,U.useCallback)(e=>n||it.current!==nt||!e||e.rewardClaimed||tt.current.has(e)?!1:(tt.current.add(e),v(t=>yu(e.elapsedRealSeconds,nj(Ie.current),e.capSeconds)(t)),E(t=>t===e?{...e,effectiveSeconds:e.effectiveSeconds+vu(e.elapsedRealSeconds,e.capSeconds),rewardClaimed:!0}:t),!0),[nt]),ot=(0,U.useCallback)(()=>{if(n)return;let e=O8();(D8()||Z4(e))&&O(null)},[]),st=(0,U.useCallback)(e=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(z.current||B.current)return{ok:!1,reason:`sandbox_active`};nx(Ce.current);let t=M8(e);if(!t.ok)return t;if(t.already)return De(),t;se.current&&ze(se.current,!0),se.current=null;let r=G8(),i=ix()??ws(),a=cx(),o=aj(a?(Date.now()-a)/1e3:0,i,nj(Ie.current));return Se(i),he(v_(o?.state??ij(i))),E(o?.offlineProgress??null),O(r),ye([]),De(),t},[ze,De]),ct=(0,U.useCallback)(()=>{if(n)return m?u.leave(p):u.enterDev(p)},[ze,De,u,m,p]),lt=(0,U.useCallback)(()=>{if(n){if(!m)return;let e=u.dispatch(p,()=>ws());return e.ok&&(Se(null),E(null),ye([])),e}D8()&&(ux(),Se(null),he(ws()),E(null),O(null),ye([]))},[u,m,p,v,Se]),ut=(0,U.useCallback)(e=>{if(n){if(!m||!u.validExperiment(p))return{ok:!1,reason:`dev_mode_inactive`};let t=fx(e,u.view().state);if(!t.ok)return t;let n=gx(JSON.stringify(t.state),{devBuild:!0});if(!n.ok)return n;let r=u.dispatch(p,n.state);return r.ok&&(Se(r.state),E(null)),r}let t=px(e,Ce.current);return t.ok&&(Se(t.state),he(t.state),E(null),O(null)),t},[u,m,p,Se,v]),dt=(0,U.useCallback)(e=>{(n?!m:!D8())||v(t=>cf(e(t)))},[v,m]),ft=(0,U.useCallback)(e=>{if((n?!m:!D8())||z.current||!(e>0)||m&&!u.validExperiment(p))return{ok:!1};let t=m?u.view().state:Ce.current,r=aj(e,t,nj(Ie.current));if(!r)return{ok:!1};if(n){if(!u.dispatch(p,r.state).ok)return{ok:!1}}else Ce.current=r.state,v(r.state);return r.offlineProgress&&E(r.offlineProgress),{ok:!0,effectiveSeconds:hu(e,bc(t))}},[u,m,p,v]),pt=()=>!n&&!D8()&&!z.current&&!B.current,mt=()=>pt()?mx(Ce.current):null,ht=()=>{if(n||z.current||B.current)return null;let e=mx(Ce.current),t=ge(),r=!D8()&&!B.current;return{json:e,complete:()=>{r&&!D8()&&ge()===t&&v(Y1(`manualBackupMade`))}}},gt=(e,t,n)=>{if(!pt()||ge()!==t)return{ok:!1,reason:`save_changed`};let r=n(e);return r.ok&&(Ce.current=r.state,Se(r.state),he(r.state),E(null),O(null)),r},_t=(e,t=ge())=>gt(e,t,_x),vt=()=>{if(!pt())return null;let e=ge();return()=>ge()===e?mt():null},yt=()=>{if(!pt())return null;let e=ge();return t=>_t(t,e)},bt=()=>{if(!pt())return null;let e=O8(),t=ge();return(n,r=!1)=>gt(n,t,t=>yx(t,e,null,r?mx(Ce.current):null))},xt=(0,U.useCallback)(async e=>{if(n){if(!h||!u.validExperiment(p)||!await u.revalidateSandbox(p))return{ok:!1,reason:`purchase_required`};let t=gx(e,{devBuild:!1});if(!t.ok)return t;let n=u.dispatch(p,ij(t.state)),r=n.completion?await n.completion:n;return r.ok&&u.view().generation===p&&(Se(r.state),E(null),ye([])),r}let t=z.current,r=se.current?.slotId;if(!t||r==null||B.current||D8())return{ok:!1,reason:`sandbox_inactive`};B.current=!0;try{if(!E8().supporterUnlocked)return{ok:!1,reason:`purchase_required`};let n=gx(e);if(!n.ok)return n;let i=ij(n.state);await hj(r,t,i,Re(),`restore`);let a=Date.now();return ce.current=a,oe.current=a,vj({slotId:r,sandboxId:t,lastSeenAt:a}),it.current+=1,rt(it.current),Ce.current=i,Te.current=K1(),Se(i),he(i),E(null),O(null),ye([]),{ok:!0}}catch{return{ok:!1,reason:`storage_error`}}finally{B.current=!1}},[Re,Se,u,h,p]),St=(0,U.useCallback)((e,t)=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(z.current)return{ok:!1,reason:`sandbox_active`};let r=N8(e,t);return r.ok&&De(),r},[De]),Ct=(0,U.useCallback)(e=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(z.current)return{ok:!1,reason:`sandbox_active`};let t=P8(e);return t.ok&&De(),t},[De]),wt=(0,U.useCallback)(()=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};let e=I8();return e.ok&&te(!0),e},[]),Tt=(0,U.useCallback)(()=>u?.inspectSandbox(p),[u,p]),Et=(0,U.useCallback)(async(t,r=null)=>{if(n)return l?t===`exit`||t===`exit_without_saving`?u.leaveSandbox(p,t!==`exit`):u.enterSandbox(t,p,()=>{let t=e.view();return t.status===`ready`?ij(IA(t.progress)):null},{buyMaxMode:Me.current,buyUnitMode:e.view().buyUnitMode}):{ok:!1,reason:`purchase_required`};if(B.current||D8())return{ok:!1,reason:`unavailable`};let i=t===`exit`||t===`exit_without_saving`,a=z.current;if(i!==!!a)return{ok:!1,reason:`unavailable`};B.current=!0;try{let e,n=null;if(i){let n=!1;if(t===`exit`)try{await hj(se.current.slotId,a,Ce.current,Re()),n=!0}catch(e){if(e.code!==`sandbox_replaced`)throw e}e=se.current;let r=fu(Ce.current);se.current=n?{slotId:e.slotId,sandboxId:a,state:r,offlineProgress:T,baselineEarned:r.achievements?.earned,baselineChallengeIds:Z1(r),lastWriteAt:Date.now(),...Re()}:null,yj(a)}else{if(t===`resume`){let t=se.current,i=t?.sandboxId&&t.slotId===k.activeSlotId?t:await dj(k.activeSlotId);if(!i?.state||r&&(r.slotId!==k.activeSlotId||r.sandboxId!==i.sandboxId))return{ok:!1,reason:`missing_sandbox`};n=i.sandboxId,e=i===t?t:sj(i)}else if(t===`fork`||t===`replace`)n=crypto.randomUUID(),e={state:Ce.current,...Re()},await hj(k.activeSlotId,n,e.state,e,t);else return{ok:!1,reason:`unavailable`};let i=fu(Ce.current);se.current={slotId:k.activeSlotId,state:i,offlineProgress:T,baselineEarned:i.achievements?.earned,baselineChallengeIds:Z1(i),...Re()},nx(i,k.activeSlotId);let a=Date.now();oe.current=a,vj({slotId:k.activeSlotId,sandboxId:n,lastSeenAt:a})}return it.current+=1,rt(it.current),z.current=n,Ce.current=e.state,je.current=e.buyMaxMode,Ie.current=e.buyUnitMode,Ae(e.buyMaxMode),Fe(e.buyUnitMode),Te.current=K1(),L(n),Se(e.state,e),he(e.state),E(e.offlineProgress??null),O(e.incompatibleSaveReason??null),ye([]),{ok:!0}}catch(e){return{ok:!1,reason:e.code===`sandbox_exists`?e.code:`storage_error`}}finally{B.current=!1}},[Re,T,Se,k.activeSlotId,l,u,p,e]);(0,U.useEffect)(()=>{if(n||le||ne||F)return;let e=k.activeSlotId;if(se.current?.slotId===e)return;let t=!0;return(async()=>{let n=await dj(e);if(!n?.state||!t||!t||z.current||B.current||se.current)return;let r={...sj(n),slotId:e,sandboxId:n.sandboxId,lastWriteAt:0};se.current=r,ze(r,!0)})().catch(()=>{}),()=>{t=!1}},[F,ze,ne,le,k.activeSlotId,n]);let Dt=(0,U.useRef)(!1);return(0,U.useEffect)(()=>{if(!n){if(R)Dt.current||(Dt.current=!0,Et(`resume`,R).then(e=>{e.ok||yj(R.sandboxId),re(!1)}));else{let e=_j();e&&Date.now()-e.lastSeenAt>6e5&&yj(e.sandboxId)}}},[Et,R]),(0,U.useEffect)(()=>{ie&&(ae(!1),Et(`exit`).then(e=>{if(!e.ok)return Et(`exit_without_saving`)}))},[Et,ie]),{onlineAuthoritative:n,onlineSandboxAvailable:l,sandboxSaveError:d?.sandboxError,inspectOnlineSandbox:Tt,onlineTimeMs:n?t?.confirmed?.serverObservedMs:void 0,actions:Je,applyCloudSave:_t,applyDevStateJson:ut,buyMaxMode:ke,buyUnitMode:Pe,changeSandbox:Et,claimOfflineAdReward:at,clearSlot:Qe,devModeActive:F,dismissIncompatibleSaveNotice:ot,dismissOfflineProgress:et,eraseAllSaveProgress:$e,exportSaveJson:mt,incompatibleSaveReason:D,offlineProgress:T,achievementBaseline:be,opsSamples:ve,prepareCloudRestore:yt,prepareCloudUpload:vt,prepareICloudRestore:bt,prepareManualBackup:ht,purchaseSupporterDummy:wt,redeemUnlockCode:Ct,renameSaveSlot:St,resetByteFoundry:Xe,restartPurge:Ze,resetDevState:lt,resetGame:Ye,restoringSandbox:ne,restoreSandboxBackup:xt,sandboxActive:le,saveSlots:j,savesMeta:k,supporterUnlocked:_e,setBuyMaxMode:Ne,setBuyUnitMode:Le,setDevState:dt,skipDevTime:ft,state:_,tierBalanceFeedback:_[$0]?.cue,switchSaveSlot:st,toggleDevMode:ct}},kj=()=>window.matchMedia?.(zC)?.matches===!0,Aj=e=>{let t=window.matchMedia?.(zC);return t?.addEventListener?.(`change`,e),()=>t?.removeEventListener?.(`change`,e)},jj=e=>{let[t,n]=(0,U.useState)(!1);return(0,U.useLayoutEffect)(()=>{if(!e)return;let t=document.createElement(`div`);Object.assign(t.style,{position:`fixed`,visibility:`hidden`,pointerEvents:`none`,height:`0`,width:`max(0px, calc(env(viewport-segment-left 1 0, 0px) - env(viewport-segment-right 0 0, 0px)))`}),t.setAttribute(`aria-hidden`,`true`),document.body.append(t);let r=()=>n(t.getBoundingClientRect().width>0),i=typeof ResizeObserver==`function`?new ResizeObserver(r):null;return i?.observe(t),window.addEventListener(`resize`,r),r(),()=>{i?.disconnect(),window.removeEventListener(`resize`,r),t.remove()}},[e]),e&&t},Mj=`tens_chunk_reload`,Nj=(e,t=()=>window.location.reload(),n=Date.now)=>e().then(e=>{try{sessionStorage.removeItem(Mj)}catch{}return e},e=>{try{let e=n(),r=Number(sessionStorage.getItem(Mj)),i=e-r;if(!(r>0&&i>=0&&i<6e4))return sessionStorage.setItem(Mj,String(e)),t(),new Promise(()=>{})}catch{}throw e}),Pj=e=>(0,U.lazy)(()=>Nj(e)),Fj=Pj(()=>V2(()=>import(`./AchievementsPage-DLJ6alOc.js`),__vite__mapDeps([2,1]))),Ij=Pj(()=>V2(()=>import(`./ChallengesPage-B2skgSan.js`).then(e=>e.t),__vite__mapDeps([3,1,4]))),Lj=Pj(()=>V2(()=>import(`./PerksPage-DF9ZEDbD.js`),__vite__mapDeps([5,1,6,4]))),Rj=Pj(()=>V2(()=>import(`./HyperscalePage-BT45_XQX.js`),__vite__mapDeps([7,1,5,6,4]))),zj=Pj(()=>V2(()=>import(`./ArenaPage-CGu1ySlt.js`),__vite__mapDeps([8,1,3,4,6]))),Bj=Pj(()=>V2(()=>import(`./MinutePage-Dc5klDj8.js`),__vite__mapDeps([9,1,3,4]))),Vj=Pj(()=>V2(()=>import(`./InfoPage-B2Q1mQ4x.js`),__vite__mapDeps([10,1]))),Hj=Pj(()=>V2(()=>import(`./MilestonesPage-Tx12mVxu.js`),[])),Uj=Pj(()=>V2(()=>import(`./SettingsPage-DRPeVsI9.js`),__vite__mapDeps([11,1,6]))),Wj=Pj(()=>V2(()=>import(`./StatsPage-DDfx7h1q.js`),__vite__mapDeps([12,1]))),Gj=e=>e,Kj=[],qj=()=>C9(Dx());Z9();var Jj=([e,t])=>{let n=new Date().getHours();return e<=t?n>=e&&n<t:n>=e||n<t},Yj=()=>ir.enabled?`achievements`:`milestones`,Xj=new Set([`info`,`boosters`,`compute`,`milestones`,`achievements`,`darkweb`,`stats`,`settings`,`dev`]),Zj=1100,Qj=G.main`
  box-sizing: border-box;
  display: grid;
  align-content: center;
  justify-items: center;
  min-block-size: 100dvh;
  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
    max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
`,$j=G.div`
  width: min(calc(100% - 2rem), 34rem);
  margin: 0 auto;
  padding-block: calc(1.25rem + env(safe-area-inset-top));
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,eM=G.div`
  width: min(100%, 24rem);
  position: relative;
`,tM=G.div`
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
`,nM=G.aside`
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
`;function rM({onlineSession:e=null,onlineView:t=null,onlineAccount:n=null}={}){let r=Oj({onlineSession:e,onlineView:t}),i=Wx(r),[a,o]=(0,U.useState)(!1),s=V0(r.tierBalanceFeedback),{intro:c,guides:l,achievements:u}=r.state,d=Sw(!!(c.byteCreated||c.mainGameUnlocked)),f=!r.devModeActive&&!r.sandboxActive&&!r.incompatibleSaveReason&&!c.byteCreated&&!c.mainGameUnlocked&&!(c.bits>0)&&!(u?.counters?.pings>0)&&!Object.values(u?.earned??{}).some(Boolean)&&v2(l)&&!(r.state.purge?.count>0)&&!(r.state.era?.count>0),p=f&&!O2(r.state,`openingPrelude`),m=(0,U.useRef)(!1),h=(0,U.useRef)(null),g=(0,U.useRef)(!1),_=(0,U.useCallback)(e=>{e&&g.current&&(g.current=!1,document.activeElement===document.body&&e.focus())},[]);(0,U.useLayoutEffect)(()=>{!p&&f&&m.current&&(m.current=!1,h.current?.focus())},[f,p]);let v=()=>{m.current=!0,r.actions.markGuideSeen(b2)},[y,b]=(0,U.useState)(!1),x=(0,U.useRef)(!1),S=(0,U.useRef)(!1),C=f||y,w=()=>{f&&!x.current&&(x.current=!0,g.current=document.activeElement===h.current,r.onlineAuthoritative?(S.current=!0,r.actions.tapIntroBit()||(S.current=!1,x.current=!1)):(b(!0),r.actions.tapIntroBit()))};(0,U.useLayoutEffect)(()=>{r.onlineAuthoritative&&S.current&&t?.status===`ready`&&(S.current=!1,c.bits>0&&!f?b(!0):x.current=!1)},[r.onlineAuthoritative,t?.status,c.bits,f]),(0,U.useEffect)(()=>{if(!y)return;let e=setTimeout(()=>b(!1),Zj);return()=>clearTimeout(e)},[y]),(0,U.useEffect)(()=>{f&&!y&&!S.current&&(x.current=!1)},[f,y]);let[T,E]=(0,U.useState)(n5),D=(e,t)=>{E(n=>({...n,[e]:t})),r5(e,t)},[O,k]=(0,U.useState)(Qx),[A,j]=(0,U.useState)(Dx),[M,N]=(0,U.useState)(qj),[P,F]=(0,U.useState)(Ax),[ee,te]=(0,U.useState)(null),I=Gx(),L=Yx({saved:P,preview:ee,entitlements:I}),[R,ne]=(0,U.useState)(`game`),[re]=(0,U.useState)(()=>BC()),[ie,ae]=(0,U.useState)(GC),oe=(0,U.useSyncExternalStore)(Aj,kj,()=>!1),z=jj(oe&&!re),B=re||d0.getPlatform()===`ios`,[se,ce]=(0,U.useState)(null),le=x9(),V=le.layoutClass!==`compact`,H=le.width>=J2.expanded,ue=re?ie:`left`,de=qC(H,re),fe=e=>{KC(e),ae(e)},[pe,me]=(0,U.useState)(!1),[he,ge]=(0,U.useState)(!1),_e=(0,U.useRef)(!1);(0,U.useEffect)(()=>{_e.current&&!r.sandboxActive&&(ne(`game`),ge(!1)),_e.current=r.sandboxActive},[r.sandboxActive]);let ve=(0,U.useRef)(null),[ye,be]=(0,U.useState)(null),[xe,Se]=(0,U.useState)(0),Ce=$S(),we=r.state.intro.mainGameUnlocked,Te=!!(we&&Ce),Ee=!Xj.has(R)&&(!we||R===`foundry`),De=l9(R),Oe=ir.enabled&&Jc(r.state,{kind:`secretsEarned`,min:1}),ke=Zh(r.state),Ae=Vo(r.state),je=we,Me=we&&Ou(r.state),Ne=(r.state.purge?.count??0)>=1||(r.state.era?.count??0)>=1||Eu(r.state)&&Xr.some(e=>r.state.intro?.[e.autoFlagField]),Pe=we&&!Z(r.state)&&Jc(r.state,{kind:`rebootReached`}),Fe=we&&Du(r.state),Ie=we&&Gc(r.state),Le=Ie,Re=u4===`ios`&&!r.devModeActive,ze=Ie&&!r.sandboxActive&&(r.onlineAuthoritative?!!(n&&!r.devModeActive&&Re):!r.devModeActive&&S4||Re),Be=new Set([!ke&&`boosters`,!Ae&&`compute`,!Pe&&`hyperscale`,!je&&`game`,!Me&&`perks`,!Fe&&`challenges`,!Le&&`arena`,!ze&&`minute`,`dev`,!ir.enabled&&`achievements`,!Oe&&`darkweb`]),Ve=new Set(Object.keys(IC).filter(e=>!Be.has(e))),He=Ee?`foundry`:Ve.has(R)?R:we?`game`:`foundry`,Ue=HC(He,re),We=V?null:TS(Ve),Ge=We?wS(He,We)?.id:void 0,Ke=We?.find(e=>e.id===Ge),qe=(0,U.useRef)({});(0,U.useLayoutEffect)(()=>{Ge&&(qe.current[Ge]=He)},[Ge,He]);let Je=l9(He)?`progress`:He,{recordEasterEgg:Ye}=r.actions,Xe=(0,U.useCallback)(e=>{$x(e)&&(k(e),e===5&&Ye(`selfDestructMessage`))},[Ye]),Ze=(0,U.useRef)(0),Qe=(0,U.useRef)(0),$e=(0,U.useRef)(new Set),et=`${r.achievementBaseline.epoch}:${r.sandboxActive}`;(0,U.useEffect)(()=>{Ze.current=0,Qe.current=0,$e.current=new Set},[et]);let tt=[`foundry`,ke&&`boosters`,Ae&&`compute`,Pe&&`hyperscale`,je&&`game`,Me&&`perks`,Fe&&`challenges`,Le&&`arena`,`progress`,`stats`,`info`,`settings`].filter(Boolean),nt=e=>{$e.current.add(l9(e)?`progress`:e),!$e.current.done&&tt.every(e=>$e.current.has(e))&&($e.current.done=!0,Ye(`webCrawler`))};(0,U.useEffect)(()=>{nt(Je)},[Je,et,tt.length]),(0,U.useEffect)(()=>{if(C||typeof navigator<`u`&&navigator.webdriver)return;let e=()=>{Jj(Nr)&&document.visibilityState!==`hidden`&&Ye(`nightOwl`)};e();let t=setInterval(e,6e4);return()=>clearInterval(t)},[Ye,C]);let rt=V&&!re&&oe&&le.width>=784?RC(He,{available:Ve,gated:!we,challengeActive:!!Z(r.state)}):null,it=z&&(!rt||p||C),at=!r.restoringSandbox&&(He===`darkweb`||rt===`darkweb`),ot=(0,U.useRef)(new Set);(0,U.useLayoutEffect)(()=>{ot.current.clear()},[at,et]);let st=e=>{at&&tl(r.state,e)&&(tl(r.state,`pandorasBox`)||Ye(`firstDarkWebLeakOpened`),tl(r.state,`tearOne`)||ot.current.size>=3||ot.current.has(e)||(ot.current.add(e),ot.current.size===3&&Ye(`darkWebLeaksRead`,3)))},[ct,lt]=(0,U.useState)(null),ut=e=>{r.actions.openManualLink(),mt(`info`),lt({section:`achievements section`,anchor:`manual-${e}`,nonce:Date.now()})},[dt,ft]=(0,U.useState)(null),pt=(0,U.useRef)(0),mt=(e,{boostTierIndex:t}={})=>{lt(null);let n=e===`storage`?`foundry`:e;Ve.has(n)&&(ft(n===`boosters`&&t!=null?{tierIndex:t,nonce:++pt.current}:null),nt(n),n===`foundry`&&Se(e=>e+1),ne(n))},ht=e=>{if(We){if(Ne&&e===`perks`&&He===`perks`&&ve.current){ve.current.cycleTab();return}let t=We.find(t=>t.id===e);t&&mt(ES(t,He,qe.current[t.id]))}else if(e===`progress`){let e=c9(Oe).map(e=>e.id).filter(e=>Ve.has(e));mt(De&&e.includes(R)?e[(e.indexOf(R)+1)%e.length]:Yj())}else e===Je&&ve.current?ve.current.cycleTab():mt(e)},gt=async(e=!1)=>{if(e&&!window.confirm(`Exit Sandbox and lose any unsaved progress?`))return;me(!0);let t=await r.changeSandbox(e?`exit_without_saving`:`exit`);me(!1),ge(!t.ok)},_t=async()=>{if(Wl(r.state))return;let e=r.onlineAuthoritative&&!r.devModeActive&&!r.sandboxActive?`Erase the current online game on all devices and start over from the Byte Foundry?

Other game slots and account-level attempts are kept. This cannot be undone.`:r.devModeActive&&r.onlineAuthoritative?`Reset only the detached Dev experiment? Your online game is kept.`:R8(r.sandboxActive);if(!window.confirm(e))return;let t=r.onlineAuthoritative?await r.resetGame():r.resetGame();t?.ok===!1?window.alert(r.onlineAuthoritative?t.pending?`The reset is awaiting online verification. Reconnect before repeating it.`:`The online save is busy or unavailable. No reset was requested.`:`Could not disconnect local sync before resetting. Your progress has not been reset.`):ne(`game`)},{requestReset:vt,dialog:yt}=bS([He,r.savesMeta?.activeSlotId,r.sandboxActive,r.devModeActive,r.state.era?.count,r.state.purge.count,r.state.scaleUpCount,r.state.overclockLastClaimCompletedLevels,Z(r.state)?.id,Wl(r.state)].join(`:`)),bt=()=>{Wl(r.state)||vt({key:`restart`,title:`Restart current Purge?`,confirmLabel:`Restart Purge`,gain:[`Fresh Factory run`,`No PP`],lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock`,`Active Power Boosts`],note:`A running Challenge restarts.`,keep:[`Foundry`,`Existing PP`,`Purge count`,`Permanent upgrades`,`Reboot progress`],run:r.restartPurge})},xt=()=>{Wl(r.state)||vt({key:`reformat`,prestige:!0,icon:`💿`,title:`Reformat Byte Foundry?`,confirmLabel:`Reformat`,gain:`Fresh Foundry`,lose:[`Live Foundry balances`,`Disks`,`Pool compactions`,`Lake contents`,`Automated Power units`],keep:[`Factory`,`PP`,`Permanent upgrades`,`Power tiers without Auto-charge`,`Data Stream and disk rebuild milestones`],run:()=>{r.resetByteFoundry(),R===`boosters`&&ne(`foundry`)}})},{recordButtonClick:St}=r.actions;(0,U.useEffect)(()=>{let e=!1,t=t=>{t.repeat&&t.key===`Enter`&&t.target?.closest?.(`button, [role="button"]`)&&(e=!0)},n=t=>{if(e){e=!1;return}let n=t.target?.closest?.(`button, [role="button"]`);n&&St(n)};return document.addEventListener(`keydown`,t,!0),document.addEventListener(`click`,n,!0),()=>{document.removeEventListener(`keydown`,t,!0),document.removeEventListener(`click`,n,!0)}},[St]),(0,U.useEffect)(()=>{let e=e=>{let t=e.target?.closest?.(`button`);t?.disabled&&/^buy\b/i.test((t.getAttribute(`aria-label`)??t.textContent??``).trim())&&(Qe.current+=1,Ye(`unaffordableTaps`,Qe.current))},t=()=>Ye(`confirmCancels`);return document.addEventListener(`pointerdown`,e,!0),window.addEventListener(J9,t),()=>{document.removeEventListener(`pointerdown`,e,!0),window.removeEventListener(J9,t)}},[Ye]),(0,U.useEffect)(()=>{if(A!==`system`||typeof window.matchMedia!=`function`)return;let e=window.matchMedia(`(prefers-color-scheme: light)`),t=()=>N(C9(`system`));return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[A]);let Ct=(0,U.useCallback)(e=>{jx(e),F(e),te(null)},[]),wt=e=>{e!==A&&(Ze.current+=1,Ye(`themeSwitches`,Ze.current),C9(e)===`light`&&Jj(Pr)&&Ye(`flashbang`)),Mx(e),j(e),N(C9(e))},[Tt,Et]=(0,U.useState)(null),[Dt,Ot]=(0,U.useState)(null),kt=r.devModeActive||r.sandboxActive,At=ba(et,r.achievementBaseline.challengeIds??Kj,Z1(r.state),!kt),jt=At.ids.length>0,Mt=W4(),Nt={capabilities:{rewardedAds:!kt&&Mt.adsAvailable,store:!kt&&Mt.iapAvailable,cloudSave:!r.onlineAuthoritative&&!kt&&!1}},Pt=r.achievementBaseline.epoch,Ft=He,It=Tt?.epoch===Pt&&Tt.page===Ft?Tt:null,Lt=Z(r.state),Rt=!C&&!r.devModeActive&&Ft!==`dev`&&!(Lt&&Ft===`game`),zt=new Set([Ft]);rt&&zt.add(rt),Lt&&zt.delete(`game`);let Bt=Dc(r.state)>0||r.state.era?.count>0,Vt=Rt?j2(r.state,Nt).filter(e=>(!Bt||e.id!==`factory`&&e.id!==`purge`)&&!(r.state.era?.count>0&&e.id===`reboot`)):[],Ht=Vt.find(e=>zt.has(e.page)||!Lt&&e.layout===`factoryChain`&&Ft===`foundry`),Ut=It?S2[It.id]:Ht,Wt=ha(!!Ut,{ignoreAchievementToasts:Ut?.id===`reboot`}),Gt=Dt?.epoch===Pt&&Dt?.page===Ft,Kt=r.state[rv],qt=!Wt&&!Kt&&!r.incompatibleSaveReason?Ut:null,Jt=Gt?S2[Dt.id]:qt,Yt=iw({visible:ir.enabled&&!r.restoringSandbox&&!C&&!Jt&&!Kt&&!r.incompatibleSaveReason&&(He===`game`||rt===`game`)&&!(r.state.purge?.count===0&&Wl(r.state)),earned:tl(r.state,`upsideDownMonitor`),epoch:et,onEarn:()=>Ye(`factoryUpsideDown`)});(0,U.useLayoutEffect)(()=>{!Gt&&qt&&Ot({id:qt.id,epoch:Pt,page:Ft,preview:!!It})},[Gt,qt,Pt,Ft,It]);let Xt=Gt?Dt.preview:!!It,Zt=()=>{Xt||(r.actions.markGuideSeen(Jt.id),Jt.layout===`factoryChain`&&He!==`game`&&mt(`game`)),Ot(null),Et(null)},Qt=K[0],$t;if(Jt?.layout===`factoryChain`&&!Xt&&!Lt){let e=r.state,t=zo(Qt,e.purchaseLevels?.[Qt.id]??1),n=Gl(e)(Qt)&&!Wl(e)&&Su(e,Qt)>=t;$t={canBuy:n,cost:ep(t),onBuy:()=>{n&&(r.actions.buySingleTierUnit(Qt.id),Zt())}}}let en=(t,a,c=!1)=>{let l=Vt.some(e=>e.presentation===`full`&&e.page===t),u=t===`game`&&!c&&!l&&Yt.control?{label:Yt.flipped?`Restore Factory orientation`:Yt.control===`check`?`Check Factory orientation`:`Flip Factory display`,activate:Yt.toggle}:void 0,d;if(t===`game`&&a&&!c&&!Xt&&Jt?.id===`factory`)d=(0,q.jsx)(`div`,{inert:!0,children:en(`foundry`,!1)});else if(l&&(t===`game`||t===`boosters`))d=(0,q.jsxs)(q.Fragment,{children:[t===`game`&&a&&!c&&(0,q.jsx)(Xw,{capRaisable:xc(r.state),claimOfflineAdReward:r.claimOfflineAdReward,dismissOfflineProgress:r.dismissOfflineProgress,offlineProgress:r.offlineProgress}),(0,q.jsxs)($j,{children:[(0,q.jsx)($7,{title:t===`game`?`Byte Factory`:`Power`}),(0,q.jsx)(`p`,{children:`Intro first, then you can get started.`})]})]});else switch(t){case`foundry`:d=(0,q.jsx)(JO,{showMission:a&&!c,onIntroPingMount:a&&!c?_:void 0,onOpenFactory:()=>mt(`game`),inlinePower:B,iPadLayout:re,showPower:!1,onOpenPower:ke&&!c?e=>mt(`boosters`,{boostTierIndex:e}):void 0,focusNonce:c?void 0:xe,game:r,showOfflineProgress:a&&!c,tabletSinglePage:V&&Ue&&a&&!c});break;case`info`:d=(0,q.jsx)(Vj,{focus:c?null:ct,game:r,tabletSinglePage:V&&Ue&&a&&!c});break;case`boosters`:d=(0,q.jsx)(B?VE:LE,{game:r,requestedBoostTierIndex:a&&!c?dt?.tierIndex:void 0},a&&!c?dt?.nonce:void 0);break;case`compute`:d=(0,q.jsx)(dk,{game:r,tabletSinglePage:V&&Ue&&a&&!c});break;case`hyperscale`:d=(0,q.jsx)(Rj,{game:r,rebootIntroPending:l,tabletSinglePage:V&&Ue&&a&&!c});break;case`perks`:d=(0,q.jsx)(Lj,{onTabChange:void 0,game:r,fullScreens:B,ref:a&&!c?ve:void 0,tabletSinglePage:V&&Ue&&a&&!c});break;case`challenges`:d=(0,q.jsx)(Ij,{game:r});break;case`arena`:d=(0,q.jsx)(zj,{game:r,tabletSinglePage:V&&Ue&&a&&!c});break;case`minute`:d=(0,q.jsx)(Bj,{game:r,onlineAccount:n,onlineSession:e,allowBots:Re,eventHaptics:s.supported&&s.events,onRoundChange:a&&!c?o:void 0});break;case`milestones`:d=(0,q.jsx)(Hj,{game:r,onNavigate:c?void 0:mt});break;case`stats`:d=(0,q.jsx)(Wj,{game:r});break;case`achievements`:d=(0,q.jsx)(Fj,{game:r,onOpenManual:ut,tabletSinglePage:V&&Ue&&a&&!c},Pt);break;case`darkweb`:d=(0,q.jsx)(Fj,{darkWeb:!0,game:r,onOpenManual:ut,onOpenLeak:c?void 0:st},`darkweb:${Pt}`);break;case`dev`:d=null;break;case`settings`:d=(0,q.jsx)(Uj,{onlineAccount:n,iCloudSync:i,achievementGestures:T,onAchievementGestureChange:D,achievementNotificationSeconds:O,onAchievementNotificationSecondsChange:Xe,game:r,gameHaptics:s,navSide:ie,onNavSideChange:re?fe:void 0,onReset:_t,onResetByteFoundry:xt,onRestartPurge:bt,onSandboxOpened:()=>ne(`game`),onThemePreferenceChange:wt,themePreference:A,onThemeStyleChange:Ct,themeStyle:P,themeEntitlements:I,themePreview:ee,onThemePreviewChange:te,tabletSinglePage:V&&Ue&&a&&!c});break;default:d=(0,q.jsx)(MA,{game:r,resetPreview:c,hasNotchBalances:Te,onOpenHyperscale:!c&&Pe&&ts(r.state)?()=>mt(`hyperscale`):void 0,factoryTitleAction:u,showMission:a&&!c,showOfflineProgress:a&&!c,tabletSinglePage:V&&Ue&&a&&!c})}let f=(0,q.jsxs)(U.Suspense,{fallback:null,children:[d,c&&(0,q.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),p=a?(0,q.jsx)(u9,{group:Ke,titleIconAction:u,help:l?void 0:U5(t,r.state),currentPage:t,onNavigate:mt,wideProgress:V&&l9(t),showDarkWeb:Oe,children:f}):f;return(0,q.jsx)(yn,{theme:t===`darkweb`?p9:Gj,children:p})},tn=x7(r.state,r.onlineTimeMs);return B&&(tn.foundry=_7({...tn,lakes:y7(r.state)},[`foundry`,`lakes`])),(0,q.jsxs)(w9,{mode:M,themeStyle:L,children:[(0,q.jsx)(g9,{$darkWeb:He===`darkweb`,$iPhone:d0.getPlatform()===`ios`&&!re,$foldSingle:it,$maskedHinge:z}),!r.restoringSandbox&&(0,q.jsxs)(q.Fragment,{children:[p?(0,q.jsx)(a2,{guide:S2.openingPrelude,onAcknowledge:v},`opening-prelude`):C?(0,q.jsx)(Qj,{children:(0,q.jsxs)(eM,{children:[(0,q.jsx)(tM,{role:`status`,children:y?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`span`,{children:`0 → 1 bit`}),(0,q.jsx)(`small`,{children:`Now fill it.`})]}):null}),(0,q.jsx)(zD,{ref:h,"aria-label":`ping to generate a bit`,"aria-disabled":y,type:`button`,onClick:w,children:`👆 Ping`})]})}):(0,q.jsxs)(q.Fragment,{children:[Te&&(0,q.jsx)(yn,{theme:He===`darkweb`?p9:Gj,children:(0,q.jsx)(qS,{state:r.state,shoulders:Ce})}),(0,q.jsx)(QC,{rail:V,foldSingle:it,navClearance:se,attention:tn,railSide:ue,railInset:de,mirrored:re,primary:He,swipeViews:Ke?.pages??(V&&l9(He)&&ir.enabled?c9(Oe):void 0),onSwipeView:mt,swipeBlocked:!!(a||Jt||Kt||r.incompatibleSaveReason),centerPrimary:He===`foundry`&&!we,secondary:a?null:rt,renderPage:en,factoryFlipped:Yt.flipped,banner:r.sandboxActive&&(0,q.jsxs)(nM,{"aria-label":`Sandbox mode`,children:[(0,q.jsx)(`strong`,{children:`Sandbox`}),(0,q.jsx)(J,{disabled:pe,onClick:()=>gt(),type:`button`,variant:`primary`,children:(0,q.jsx)(la,{children:`Exit Sandbox`})}),(he||r.sandboxSaveError)&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`span`,{role:`status`,children:`Could not keep your latest Sandbox progress.`}),(0,q.jsx)(J,{disabled:pe,onClick:()=>gt(!0),type:`button`,variant:`ghost`,children:(0,q.jsx)(la,{children:`Exit and discard latest progress…`})})]})]}),utilityNavigation:!V&&!a&&(0,q.jsx)(yn,{theme:He===`darkweb`?p9:Gj,children:(0,q.jsx)(IS,{currentPage:He,onNavigate:mt,showDev:!1})}),navigation:!a&&(0,q.jsx)(yn,{theme:He===`darkweb`?p9:Gj,children:(0,q.jsx)(HS,{onClearanceChange:ce,attention:tn,currentPage:Ge??Je,darkWeb:He===`darkweb`,groups:We,onNavigate:ht,onUtilityNavigate:mt,rail:V,railSide:ue,railLabels:H,showBoosters:ke,showComputeFlops:Ae,showHyperscale:Pe,showDev:!1,showPerks:Me,cycleFirmware:Ne,showChallenges:Fe,showArena:Le,showMinute:ze,showTiers:je,themeMode:M})})},r.sandboxActive?`sandbox`:`player`),Jt&&(0,q.jsx)(a2,{guide:y2(r.state,Jt),factoryPurchase:$t,onAcknowledge:Zt},`${Pt}:${Jt.id}`),(0,q.jsx)(Q0,{event:Kt,haptics:s.supported&&s.events}),(0,q.jsx)(Sa,{ids:At.ids,eligible:!Jt&&!Kt&&!Lt&&!r.offlineProgress&&!r.incompatibleSaveReason&&Fe,onDismiss:At.dismiss,onOpen:()=>{At.dismiss(),mt(`challenges`)},bottomClearance:V?`env(safe-area-inset-bottom)`:se,reserveMeter:He===`game`||rt===`game`}),(0,q.jsx)(bw,{bottomClearance:V?`env(safe-area-inset-bottom)`:se,rail:V,rightInset:re?de:void 0,reserveMeter:He===`game`||rt===`game`,eligible:!jt&&!kt&&!Ut&&!Jt&&!Kt&&!Lt&&d&&(c.byteCreated||we)&&!r.incompatibleSaveReason&&(He===`foundry`||He===`game`)}),(0,q.jsx)(AT,{hasPlayed:!!(r.state.intro?.byteCreated||we),isolated:kt,eligible:!jt&&!Ut&&!Jt&&!Kt&&!Lt&&!r.incompatibleSaveReason&&!r.offlineProgress}),r.incompatibleSaveReason?(0,q.jsx)(tT,{onDismiss:r.dismissIncompatibleSaveNotice}):null]}),!1,yt,(0,q.jsx)(S5,{paused:p||!!Jt,gestures:T,baseline:r.achievementBaseline,state:r.state,durationSeconds:O})]})]})}var iM=36e5,aM=`tens:minute:attempt-bank:v1`,oM=/^match-v[1-9]\d*-[0-9a-f]{32}$/,sM=64,cM=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>sM||n.spent.some(e=>typeof e!=`string`||!oM.test(e)))throw Error(`Invalid attempt bank`);return n},lM=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/iM);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*iM}},uM=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(aM);return{record:lM(cM(n,t),t),raw:n}},dM=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(aM,r)},fM=(e,t)=>{try{let{record:n,raw:r}=uM(e,t);return dM(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+iM}}catch{return null}},pM=(e,t,n)=>{if(typeof t!=`string`||!oM.test(t))return!1;try{let{record:r,raw:i}=uM(e,n);return r.spent.includes(t)?!0:r.balance?(dM(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},mM=[`0`,`1`,`2`],hM=e=>mM.map(t=>({id:t,name:e?.[t]??`Game ${Number(t)+1}`,unlocked:t===`0`})),gM=e=>typeof e==`string`&&e.trim()===e&&e.length>0&&new TextEncoder().encode(e).length<=128&&!/[\u0000-\u001f\u007f]/.test(e);G.section`
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.75rem;
  min-height: 100dvh;
  padding: 1rem;
  text-align: center;
  color: ${e=>e.theme.color.text};
  h1 { margin: 0; font-size: 1.25rem; }
  /* Programmatic focus announces the heading; interactive controls retain their themed focus rings. */
  h1:focus { outline: none; }
  p { max-width: 30rem; margin: 0; color: ${e=>e.theme.color.textMuted}; }
  ${e=>e.$retained&&`
    position: fixed;
    inset: 0;
    z-index: 1200;
    min-height: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    border: 0;
    overflow-y: auto;
    align-content: safe center;
    background: ${e.theme.color.page};
    padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
      max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
  `}
`,G.div`
  position: fixed;
  top: max(0.5rem, env(safe-area-inset-top));
  left: 50%;
  transform: translateX(-50%);
  z-index: 1200;
  max-width: calc(100% - 2rem);
  padding: 0.35rem 0.75rem;
  border-radius: 1rem;
  text-align: center;
  background: ${e=>e.theme.color.page};
  color: ${e=>e.theme.color.text};
  pointer-events: none;
`,G.div`
  width: min(100%, 24rem);
  display: grid;
  gap: 0.5rem;
`;var _M=e=>{e&&e instanceof Function&&V2(async()=>{let{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}=await import(`./web-vitals-fK_gmnL2.js`);return{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}},[]).then(({onCLS:t,onINP:n,onFCP:r,onLCP:i,onTTFB:a})=>{t(e),n(e),r(e),i(e),a(e)})},vM=document.getElementById(`root`);if(!vM)throw Error(`Root element not found`);var yM=R4();yM.init(),(0,De.createRoot)(vM,yM.rootOptions).render((0,q.jsx)(U.StrictMode,{children:(0,q.jsx)(rM,{})})),_M();export{U7 as $,hr as $i,bc as $n,No as $r,o2 as $t,Ok as A,Jn as Ai,cl as An,zs as Ar,Z3 as At,cC as B,li as Bi,B_ as Bn,$o as Br,g4 as Bt,yA as C,Ir as Ci,sl as Cn,Jc as Cr,A6 as Ct,_A as D,wi as Di,Xc as Dn,Eu as Dr,D6 as Dt,gA as E,fr as Ei,Yc as En,H_ as Er,f3 as Et,lw as F,Fi,P_ as Fn,Gl as Fr,E4 as Ft,U9 as G,Ri as Gi,al as Gn,hs as Gr,m4 as Gt,uS as H,Gr as Hi,gc as Hn,ss as Hr,v4 as Ht,WC as I,Xr as Ii,j_ as In,mu as Ir,T4 as It,B9 as J,Yr as Ji,h_ as Jn,ts as Jr,t4 as Jt,R9 as K,Ci as Ki,Xl as Kn,rs as Kr,n4 as Kt,NC as L,$r as Li,As as Ln,ds as Lr,w4 as Lt,OT as M,Pi as Mi,A_ as Mn,Wl as Mr,m6 as Mt,aw as N,Mi as Ni,E_ as Nn,fc as Nr,f6 as Nt,uA as O,Bi as Oi,Zc as On,Il as Or,t6 as Ot,sw as P,Ni as Pi,O_ as Pn,Ff as Pr,W4 as Pt,K7 as Q,Vn as Qi,Dc as Qn,Po as Qr,O2 as Qt,FC as R,mr as Ri,R_ as Rn,ls as Rr,S4 as Rt,Qk as S,ir as Si,il as Sn,Ed as Sr,k6 as St,Nk as T,Rr as Ti,ll as Tn,nl as Tr,M6 as Tt,iS as U,Kr as Ui,Fl as Un,os as Ur,h4 as Ut,bS as V,ri as Vi,Yl as Vn,Xo as Vr,p4 as Vt,W9 as W,Ui as Wi,Vc as Wn,ns as Wr,y4 as Wt,m9 as X,rr as Xi,Dl as Xn,Z as Xr,c4 as Xt,d9 as Y,qr as Yi,Dd as Yn,Lo as Yr,o4 as Yt,$7 as Z,di as Zi,Is as Zn,Oo as Zr,S2 as Zt,zk as _,sa as _i,cc as _n,js as _r,c3 as _t,pM as a,mi as aa,$a as ai,$1 as an,iu as ar,_7 as at,Hk as b,Wi as bi,Yf as bn,K_ as br,g6 as bt,VA as c,Wr as ca,qa as ci,t0 as cn,Ks as cr,Jx as ct,bA as d,yn as da,Oa as di,Q_ as dn,oc as dr,h8 as dt,ui as ea,So as ei,Ty as en,Hf as er,i9 as et,CA as f,W as fa,Ea as fi,w_ as fn,ic as fr,z8 as ft,$k as g,oa as gi,mc as gn,Ts as gr,gx as gt,tA as h,la as hi,nc as hn,md as hr,vx as ht,fM as i,pi as ia,eo as ii,f0 as in,Ys as ir,h7 as it,fk as j,Zr as ji,Ol as jn,Ml as jr,u3 as jt,wA as k,zi as ki,$c as kn,Zh as kr,Y3 as kt,MA as l,Nn as la,Ka as li,e0 as ln,Jl as lr,Ux as lt,eA as m,r as ma,J as mi,$s as mn,Sc as mr,O8 as mt,gM as n,Fr as na,_o as ni,H0 as nn,Cl as nr,b7 as nt,dj as o,K as oa,to as oi,Q1 as on,nu as or,Kx as ot,xA as p,vn as pa,Ta as pi,Tu as pn,yc as pr,B8 as pt,H9 as q,Vi as qi,ul as qn,cs as qr,$2 as qt,iM as r,fi as ra,bo as ri,d0 as rn,ac as rr,m7 as rt,JA as s,Ti as sa,ja as si,n0 as sn,ru as sr,qx as st,hM as t,vi as ta,X as ti,Hv as tn,Tl as tr,P7 as tt,Zk as u,G as ua,ka as ui,r0 as un,sc as ur,Ix as ut,Bk as v,ua as vi,ws as vn,W_ as vr,i3 as vt,Lk as w,xr as wi,Qc as wn,tl as wr,p3 as wt,Xk as x,Ki as xi,bu as xn,S_ as xr,J3 as xt,Kk as y,Ji as yi,ep as yn,G_ as yr,C6 as yt,dC as z,pr as zi,z_ as zn,is as zr,_4 as zt};