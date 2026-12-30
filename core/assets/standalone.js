/* Third-party license notices
react 19.3.1
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


react-dom 19.3.1
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


scheduler 0.28.0
MIT License

Copyright (c) Meta Platforms, Inc. and affiliates.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/
"use strict";(()=>{var RE=Object.create;var h0=Object.defineProperty;var zE=Object.getOwnPropertyDescriptor;var OE=Object.getOwnPropertyNames;var BE=Object.getPrototypeOf,LE=Object.prototype.hasOwnProperty;var Aa=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var _E=(e,t,n,r)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of OE(t))!LE.call(e,a)&&a!==n&&h0(e,a,{get:()=>t[a],enumerable:!(r=zE(t,a))||r.enumerable});return e};var S=(e,t,n)=>(n=e!=null?RE(BE(e)):{},_E(t||!e||!e.__esModule?h0(n,"default",{value:e,enumerable:!0}):n,e));var T0=Aa(xe=>{"use strict";/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yf=Symbol.for("react.transitional.element"),DE=Symbol.for("react.portal"),HE=Symbol.for("react.fragment"),$E=Symbol.for("react.strict_mode"),IE=Symbol.for("react.profiler"),UE=Symbol.for("react.consumer"),jE=Symbol.for("react.context"),PE=Symbol.for("react.forward_ref"),XE=Symbol.for("react.suspense"),YE=Symbol.for("react.memo"),m0=Symbol.for("react.lazy"),FE=Symbol.for("react.activity"),qE=Symbol.for("react.view_transition"),d0=Symbol.iterator;function KE(e){return e===null||typeof e!="object"?null:(e=d0&&e[d0]||e["@@iterator"],typeof e=="function"?e:null)}var g0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},x0=Object.assign,y0={};function Ul(e,t,n){this.props=e,this.context=t,this.refs=y0,this.updater=n||g0}Ul.prototype.isReactComponent={};Ul.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ul.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function v0(){}v0.prototype=Ul.prototype;function vf(e,t,n){this.props=e,this.context=t,this.refs=y0,this.updater=n||g0}var wf=vf.prototype=new v0;wf.constructor=vf;x0(wf,Ul.prototype);wf.isPureReactComponent=!0;var p0=Array.isArray;function xf(){}var at={H:null,A:null,T:null,S:null},w0=Object.prototype.hasOwnProperty;function kf(e,t,n){var r=n.ref;return{$$typeof:yf,type:e,key:t,ref:r!==void 0?r:null,props:n}}function GE(e,t){return kf(e.type,t,e.props)}function Sf(e){return typeof e=="object"&&e!==null&&e.$$typeof===yf}function VE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var f0=/\/+/g;function gf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?VE(""+e.key):t.toString(36)}function WE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(xf,xf):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Il(e,t,n,r,a){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var i=!1;if(e===null)i=!0;else switch(o){case"bigint":case"string":case"number":i=!0;break;case"object":switch(e.$$typeof){case yf:case DE:i=!0;break;case m0:return i=e._init,Il(i(e._payload),t,n,r,a)}}if(i)return a=a(e),i=r===""?"."+gf(e,0):r,p0(a)?(n="",i!=null&&(n=i.replace(f0,"$&/")+"/"),Il(a,t,n,"",function(c){return c})):a!=null&&(Sf(a)&&(a=GE(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(f0,"$&/")+"/")+i)),t.push(a)),1;i=0;var l=r===""?".":r+":";if(p0(e))for(var s=0;s<e.length;s++)r=e[s],o=l+gf(r,s),i+=Il(r,t,n,o,a);else if(s=KE(e),typeof s=="function")for(e=s.call(e),s=0;!(r=e.next()).done;)r=r.value,o=l+gf(r,s++),i+=Il(r,t,n,o,a);else if(o==="object"){if(typeof e.then=="function")return Il(WE(e),t,n,r,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function Vu(e,t,n){if(e==null)return e;var r=[],a=0;return Il(e,r,"","",function(o){return t.call(n,o,a++)}),r}function ZE(e){if(e._status===-1){var t=e._result,n=t();n.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r,n.status===void 0&&(n.status="fulfilled",n.value=r))},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r,n.status===void 0&&(n.status="rejected",n.reason=r))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var b0=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function k0(e){var t=at.T,n={};n.types=t!==null?t.types:null,at.T=n;try{var r=e(),a=at.S;a!==null&&a(n,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(xf,b0)}catch(o){b0(o)}finally{t!==null&&n.types!==null&&(t.types=n.types),at.T=t}}function S0(e){var t=at.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else k0(S0.bind(null,e))}var QE={map:Vu,forEach:function(e,t,n){Vu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Vu(e,function(){t++}),t},toArray:function(e){return Vu(e,function(t){return t})||[]},only:function(e){if(!Sf(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};xe.Activity=FE;xe.Children=QE;xe.Component=Ul;xe.Fragment=HE;xe.Profiler=IE;xe.PureComponent=vf;xe.StrictMode=$E;xe.Suspense=XE;xe.ViewTransition=qE;xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=at;xe.__COMPILER_RUNTIME={__proto__:null,c:function(e){return at.H.useMemoCache(e)}};xe.addTransitionType=S0;xe.cache=function(e){return function(){return e.apply(null,arguments)}};xe.cacheSignal=function(){return null};xe.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var r=x0({},e.props),a=e.key;if(t!=null)for(o in t.key!==void 0&&(a=""+t.key),t)!w0.call(t,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&t.ref===void 0||(r[o]=t[o]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var i=Array(o),l=0;l<o;l++)i[l]=arguments[l+2];r.children=i}return kf(e.type,a,r)};xe.createContext=function(e){return e={$$typeof:jE,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:UE,_context:e},e};xe.createElement=function(e,t,n){var r,a={},o=null;if(t!=null)for(r in t.key!==void 0&&(o=""+t.key),t)w0.call(t,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(a[r]=t[r]);var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){for(var l=Array(i),s=0;s<i;s++)l[s]=arguments[s+2];a.children=l}if(e&&e.defaultProps)for(r in i=e.defaultProps,i)a[r]===void 0&&(a[r]=i[r]);return kf(e,o,a)};xe.createRef=function(){return{current:null}};xe.forwardRef=function(e){return{$$typeof:PE,render:e}};xe.isValidElement=Sf;xe.lazy=function(e){return{$$typeof:m0,_payload:{_status:-1,_result:e},_init:ZE}};xe.memo=function(e,t){return{$$typeof:YE,type:e,compare:t===void 0?null:t}};xe.startTransition=k0;xe.unstable_useCacheRefresh=function(){return at.H.useCacheRefresh()};xe.use=function(e){return at.H.use(e)};xe.useActionState=function(e,t,n){return at.H.useActionState(e,t,n)};xe.useCallback=function(e,t){return at.H.useCallback(e,t)};xe.useContext=function(e){return at.H.useContext(e)};xe.useDebugValue=function(){};xe.useDeferredValue=function(e,t){return at.H.useDeferredValue(e,t)};xe.useEffect=function(e,t){return at.H.useEffect(e,t)};xe.useEffectEvent=function(e){return at.H.useEffectEvent(e)};xe.useId=function(){return at.H.useId()};xe.useImperativeHandle=function(e,t,n){return at.H.useImperativeHandle(e,t,n)};xe.useInsertionEffect=function(e,t){return at.H.useInsertionEffect(e,t)};xe.useLayoutEffect=function(e,t){return at.H.useLayoutEffect(e,t)};xe.useMemo=function(e,t){return at.H.useMemo(e,t)};xe.useOptimistic=function(e,t){return at.H.useOptimistic(e,t)};xe.useReducer=function(e,t,n){return at.H.useReducer(e,t,n)};xe.useRef=function(e){return at.H.useRef(e)};xe.useState=function(e){return at.H.useState(e)};xe.useSyncExternalStore=function(e,t,n){return at.H.useSyncExternalStore(e,t,n)};xe.useTransition=function(){return at.H.useTransition()};xe.version="19.3.1"});var Q=Aa((nj,N0)=>{"use strict";N0.exports=T0()});var E0=Aa(Bn=>{"use strict";/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var JE=Q();function M0(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function $o(){}var Fn={d:{f:$o,r:function(){throw Error(M0(522))},D:$o,C:$o,L:$o,m:$o,X:$o,S:$o,M:$o},p:0,findDOMNode:null},e3=Symbol.for("react.portal"),t3=Symbol.for("react.recoverable"),A0=Symbol.for("react.optimistic_key");function n3(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:e3,key:r==null?null:r===A0?A0:""+r,children:e,containerInfo:t,implementation:n}}var lc=JE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Wu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Fn;Bn.browser=function(e){return{$$typeof:t3,_reason:e}};Bn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(M0(299));return n3(e,t,null,n)};Bn.flushSync=function(e){var t=lc.T,n=Fn.p;try{if(lc.T=null,Fn.p=2,e)return e()}finally{lc.T=t,Fn.p=n,Fn.d.f()}};Bn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Fn.d.C(e,t))};Bn.prefetchDNS=function(e){typeof e=="string"&&Fn.d.D(e)};Bn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,r=Wu(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,o=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Fn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n==="script"&&Fn.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Bn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Wu(t.as,t.crossOrigin);Fn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Fn.d.M(e)};Bn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,r=Wu(n,t.crossOrigin);Fn.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Bn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Wu(t.as,t.crossOrigin);Fn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Fn.d.m(e)};Bn.requestFormReset=function(e){Fn.d.r(e)};Bn.unstable_batchedUpdates=function(e,t){return e(t)};Bn.useFormState=function(e,t,n){return lc.H.useFormState(e,t,n)};Bn.useFormStatus=function(){return lc.H.useHostTransitionStatus()};Bn.version="19.3.1"});var Tf=Aa((aj,R0)=>{"use strict";function C0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(C0)}catch(e){console.error(e)}}C0(),R0.exports=E0()});var U0=Aa(pt=>{"use strict";/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */function Ef(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<Zu(a,t))e[r]=t,e[n]=a,n=r;else break e}}function Ma(e){return e.length===0?null:e[0]}function Ju(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,a=e.length,o=a>>>1;r<o;){var i=2*(r+1)-1,l=e[i],s=i+1,c=e[s];if(0>Zu(l,n))s<a&&0>Zu(c,l)?(e[r]=c,e[s]=n,r=s):(e[r]=l,e[i]=n,r=i);else if(s<a&&0>Zu(c,n))e[r]=c,e[s]=n,r=s;else break e}}return t}function Zu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}pt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(z0=performance,pt.unstable_now=function(){return z0.now()}):(Nf=Date,O0=Nf.now(),pt.unstable_now=function(){return Nf.now()-O0});var z0,Nf,O0,oo=[],Io=[],r3=1,Hr=null,Ln=3,Cf=!1,sc=!1,cc=!1,Rf=!1,_0=typeof setTimeout=="function"?setTimeout:null,D0=typeof clearTimeout=="function"?clearTimeout:null,B0=typeof setImmediate<"u"?setImmediate:null;function Qu(e){for(var t=Ma(Io);t!==null;){if(t.callback===null)Ju(Io);else if(t.startTime<=e)Ju(Io),t.sortIndex=t.expirationTime,Ef(oo,t);else break;t=Ma(Io)}}function zf(e){if(cc=!1,Qu(e),!sc)if(Ma(oo)!==null)sc=!0,Pl||(Pl=!0,jl());else{var t=Ma(Io);t!==null&&Of(zf,t.startTime-e)}}var Pl=!1,uc=-1,H0=5,$0=-1;function I0(){return Rf?!0:!(pt.unstable_now()-$0<H0)}function Af(){if(Rf=!1,Pl){var e=pt.unstable_now();$0=e;var t=!0;try{e:{sc=!1,cc&&(cc=!1,D0(uc),uc=-1),Cf=!0;var n=Ln;try{t:{for(Qu(e),Hr=Ma(oo);Hr!==null&&!(Hr.expirationTime>e&&I0());){var r=Hr.callback;if(typeof r=="function"){Hr.callback=null,Ln=Hr.priorityLevel;var a=r(Hr.expirationTime<=e);if(e=pt.unstable_now(),typeof a=="function"){Hr.callback=a,Qu(e),t=!0;break t}Hr===Ma(oo)&&Ju(oo),Qu(e)}else Ju(oo);Hr=Ma(oo)}if(Hr!==null)t=!0;else{var o=Ma(Io);o!==null&&Of(zf,o.startTime-e),t=!1}}break e}finally{Hr=null,Ln=n,Cf=!1}t=void 0}}finally{t?jl():Pl=!1}}}var jl;typeof B0=="function"?jl=function(){B0(Af)}:typeof MessageChannel<"u"?(Mf=new MessageChannel,L0=Mf.port2,Mf.port1.onmessage=Af,jl=function(){L0.postMessage(null)}):jl=function(){_0(Af,0)};var Mf,L0;function Of(e,t){uc=_0(function(){e(pt.unstable_now())},t)}pt.unstable_IdlePriority=5;pt.unstable_ImmediatePriority=1;pt.unstable_LowPriority=4;pt.unstable_NormalPriority=3;pt.unstable_Profiling=null;pt.unstable_UserBlockingPriority=2;pt.unstable_cancelCallback=function(e){e.callback=null};pt.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H0=0<e?Math.floor(1e3/e):5};pt.unstable_getCurrentPriorityLevel=function(){return Ln};pt.unstable_next=function(e){switch(Ln){case 1:case 2:case 3:var t=3;break;default:t=Ln}var n=Ln;Ln=t;try{return e()}finally{Ln=n}};pt.unstable_requestPaint=function(){Rf=!0};pt.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Ln;Ln=e;try{return t()}finally{Ln=n}};pt.unstable_scheduleCallback=function(e,t,n){var r=pt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?r+n:r):n=r,e){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=n+a,e={id:r3++,callback:t,priorityLevel:e,startTime:n,expirationTime:a,sortIndex:-1},n>r?(e.sortIndex=n,Ef(Io,e),Ma(oo)===null&&e===Ma(Io)&&(cc?(D0(uc),uc=-1):cc=!0,Of(zf,n-r))):(e.sortIndex=a,Ef(oo,e),sc||Cf||(sc=!0,Pl||(Pl=!0,jl()))),e};pt.unstable_shouldYield=I0;pt.unstable_wrapCallback=function(e){var t=Ln;return function(){var n=Ln;Ln=t;try{return e.apply(this,arguments)}finally{Ln=n}}}});var P0=Aa((ij,j0)=>{"use strict";j0.exports=U0()});var E2=Aa(Ld=>{"use strict";/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jt=P0(),M1=Q(),a3=Tf();function $(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function E1(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Zc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function C1(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function R1(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function X0(e){if(Zc(e)!==e)throw Error($(188))}function o3(e){var t=e.alternate;if(!t){if(t=Zc(e),t===null)throw Error($(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var o=a.alternate;if(o===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===n)return X0(a),e;if(o===r)return X0(a),t;o=o.sibling}throw Error($(188))}if(n.return!==r.return)n=a,r=o;else{for(var i=!1,l=a.child;l;){if(l===n){i=!0,n=a,r=o;break}if(l===r){i=!0,r=a,n=o;break}l=l.sibling}if(!i){for(l=o.child;l;){if(l===n){i=!0,n=o,r=a;break}if(l===r){i=!0,r=o,n=a;break}l=l.sibling}if(!i)throw Error($(189))}}if(n.alternate!==r)throw Error($(190))}if(n.tag!==3)throw Error($(188));return n.stateNode.current===n?e:t}function z1(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=z1(e),t!==null)return t;e=e.sibling}return null}function cr(e,t,n,r,a,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,a,o)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&cr(e.child,t,n,r,a,o))return!0;e=e.sibling}return!1}function al(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Y0(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function O1(e){var t=[null,null],n=al(e);return n===null||B1(t,e,n.child,{foundSelf:!1}),t}function B1(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&B1(e,t,n.child,r))return!0;n=n.sibling}return!1}function Qt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error($(559))}}var Vl=null,ub=null;function i3(e,t,n){return e===n?!0:e===t?(Vl=e,!0):!1}function l3(e,t,n){return e===n?(ub=e,!1):e===t?(ub!==null&&(Vl=e),!0):!1}function F0(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function hb(e,t,n){for(var r=0,a=e;a;a=n(a))r++;a=0;for(var o=t;o;o=n(o))a++;for(;0<r-a;)e=n(e),r--;for(;0<a-r;)t=n(t),a--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var nt=Object.assign,s3=Symbol.for("react.element"),eh=Symbol.for("react.transitional.element"),gc=Symbol.for("react.portal"),Wl=Symbol.for("react.fragment"),L1=Symbol.for("react.strict_mode"),db=Symbol.for("react.profiler"),_1=Symbol.for("react.consumer"),Ba=Symbol.for("react.context"),wm=Symbol.for("react.forward_ref"),pb=Symbol.for("react.suspense"),fb=Symbol.for("react.suspense_list"),km=Symbol.for("react.memo"),Xo=Symbol.for("react.lazy"),bb=Symbol.for("react.activity"),c3=Symbol.for("react.legacy_hidden"),u3=Symbol.for("react.memo_cache_sentinel"),mb=Symbol.for("react.view_transition"),h3=Symbol.for("react.recoverable"),q0=Symbol.iterator;function hc(e){return e===null||typeof e!="object"?null:(e=q0&&e[q0]||e["@@iterator"],typeof e=="function"?e:null)}var d3=Symbol.for("react.client.reference");function gb(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===d3?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Wl:return"Fragment";case db:return"Profiler";case L1:return"StrictMode";case pb:return"Suspense";case fb:return"SuspenseList";case bb:return"Activity";case mb:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case gc:return"Portal";case Ba:return e.displayName||"Context";case _1:return(e._context.displayName||"Context")+".Consumer";case wm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case km:return t=e.displayName||null,t!==null?t:gb(e.type)||"Memo";case Xo:t=e._payload,e=e._init;try{return gb(e(t))}catch{}}return null}var xc=Array.isArray,me=M1.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xe=a3.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Fi={pending:!1,data:null,method:null,action:null},xb=[],Zl=-1;function Ua(e){return{current:e}}function wn(e){0>Zl||(e.current=xb[Zl],xb[Zl]=null,Zl--)}function lt(e,t){Zl++,xb[Zl]=e.current,e.current=t}var Ha=Ua(null),_c=Ua(null),Qo=Ua(null),Uh=Ua(null);function jh(e,t){switch(lt(Qo,t),lt(_c,e),lt(Ha,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?i1(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=i1(t),e=r2(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}wn(Ha),lt(Ha,e)}function gs(){wn(Ha),wn(_c),wn(Qo)}function yb(e){var t=e.memoizedState;t!==null&&(Ms._currentValue=t.memoizedState,lt(Uh,e)),t=Ha.current;var n=r2(t,e.type);t!==n&&(lt(_c,e),lt(Ha,n))}function Ph(e){_c.current===e&&(wn(Ha),wn(_c)),Uh.current===e&&(wn(Uh),Ms._currentValue=Fi)}var Bf,K0;function jo(e){if(Bf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Bf=t&&t[1]||"",K0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Bf+e+K0}var Lf=!1;function _f(e,t){if(!e||Lf)return"";Lf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(b){var h=b}Reflect.construct(e,[],d)}else{try{d.call()}catch(b){h=b}d=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(b){h=b}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(b){if(b&&h&&typeof b.stack=="string")return[b.stack,h.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=r.DetermineComponentFrameRoot(),i=o[0],l=o[1];if(i&&l){var s=i.split(`
`),c=l.split(`
`);for(a=r=0;r<s.length&&!s[r].includes("DetermineComponentFrameRoot");)r++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(r===s.length||a===c.length)for(r=s.length-1,a=c.length-1;1<=r&&0<=a&&s[r]!==c[a];)a--;for(;1<=r&&0<=a;r--,a--)if(s[r]!==c[a]){if(r!==1||a!==1)do if(r--,a--,0>a||s[r]!==c[a]){var u=`
`+s[r].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=r&&0<=a);break}}}finally{Lf=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?jo(n):""}function p3(e,t){switch(e.tag){case 26:case 27:case 5:return jo(e.type);case 16:return jo("Lazy");case 13:return e.child!==t&&t!==null?jo("Suspense Fallback"):jo("Suspense");case 19:return jo("SuspenseList");case 0:case 15:return _f(e.type,!1);case 11:return _f(e.type.render,!1);case 1:return _f(e.type,!0);case 31:return jo("Activity");case 30:return jo("ViewTransition");default:return""}}function G0(e){try{var t="",n=null;do t+=p3(e,n),n=e,e=e.return;while(e);return t}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var vb=Object.prototype.hasOwnProperty,Sm=Jt.unstable_scheduleCallback,Df=Jt.unstable_cancelCallback,f3=Jt.unstable_shouldYield,b3=Jt.unstable_requestPaint,Nr=Jt.unstable_now,m3=Jt.unstable_getCurrentPriorityLevel,D1=Jt.unstable_ImmediatePriority,H1=Jt.unstable_UserBlockingPriority,Xh=Jt.unstable_NormalPriority,g3=Jt.unstable_LowPriority,$1=Jt.unstable_IdlePriority,x3=Jt.log,y3=Jt.unstable_setDisableYieldValue,Qc=null,Ar=null;function qo(e){if(typeof x3=="function"&&y3(e),Ar&&typeof Ar.setStrictMode=="function")try{Ar.setStrictMode(Qc,e)}catch{}}var Mr=Math.clz32?Math.clz32:k3,v3=Math.log,w3=Math.LN2;function k3(e){return e>>>=0,e===0?32:31-(v3(e)/w3|0)|0}var th=256,nh=262144,rh=4194304;function Ui(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function bd(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var a=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var l=r&134217727;return l!==0?(r=l&~o,r!==0?a=Ui(r):(i&=l,i!==0?a=Ui(i):n||(n=l&~e,n!==0&&(a=Ui(n))))):(l=r&~o,l!==0?a=Ui(l):i!==0?a=Ui(i):n||(n=r&~e,n!==0&&(a=Ui(n)))),a===0?0:t!==0&&t!==a&&(t&o)===0&&(o=a&-a,n=t&-t,o>=n||o===32&&(n&4194048)!==0)?t:a}function Jc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function I1(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Mr(n),a=1<<r;t|=e[r],n&=~a}return t}function S3(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function U1(){var e=rh;return rh<<=1,(rh&62914560)===0&&(rh=4194304),e}function Hf(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function eu(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function T3(e,t,n,r,a,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(n=i&~n;0<n;){var u=31-Mr(n),d=1<<u;l[u]=0,s[u]=-1;var h=c[u];if(h!==null)for(c[u]=null,u=0;u<h.length;u++){var p=h[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&j1(e,r,0),o!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~t))}function j1(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Mr(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function P1(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Mr(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}function X1(e,t){var n=t&-t;return n=(n&42)!==0?1:Tm(n),(n&(e.suspendedLanes|t))!==0?0:n}function Tm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Nm(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Y1(){var e=Xe.p;return e!==0?e:(e=window.event,e===void 0?32:N2(e.type))}function V0(e,t){var n=Xe.p;try{return Xe.p=e,t()}finally{Xe.p=n}}var yo=Math.random().toString(36).slice(2),yn="__reactFiber$"+yo,ur="__reactProps$"+yo,Rs="__reactContainer$"+yo,W0="__reactEvents$"+yo,N3="__reactListeners$"+yo,A3="__reactHandles$"+yo,Z0="__reactResources$"+yo,tu="__reactMarker$"+yo,Yh="__reactLoad$"+yo;function md(e){delete e[yn],delete e[ur],delete e[N3],delete e[A3]}function Xi(e){var t;if(t=e[yn])return t;for(var n=e.parentNode;n;){if(t=n[Rs]||n[yn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=f1(e);e!==null;){if(n=e[yn])return n;e=f1(e)}return t}e=n,n=e.parentNode}return null}function zs(e){if(e=e[yn]||e[Rs]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function yc(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error($(33))}function ls(e){var t=e[Z0];return t||(t=e[Z0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ln(e){e[tu]=!0}function F1(e){e[Yh]=void 0}var q1=new Set,K1={};function ol(e,t){xs(e,t),xs(e+"Capture",t)}function xs(e,t){for(K1[e]=t,e=0;e<t.length;e++)q1.add(t[e])}var M3=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Q0={},J0={};function E3(e){return vb.call(J0,e)?!0:vb.call(Q0,e)?!1:M3.test(e)?J0[e]=!0:(Q0[e]=!0,!1)}var $e=!1;function ev(){var e=$e;return $e=!1,e}function wh(e,t,n){if(E3(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var r=t.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function ah(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function io(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function wr(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function G1(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function C3(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var a=r.get,o=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function wb(e){if(!e._valueTracker){var t=G1(e)?"checked":"value";e._valueTracker=C3(e,t,""+e[t])}}function V1(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=G1(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}var R3=/[\n"\\]/g;function Pr(e){return e.replace(R3,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function kb(e,t,n,r,a,o,i,l){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),t!=null?i==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+wr(t)):e.value!==""+wr(t)&&(e.value=""+wr(t)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),t!=null?i==="number"&&e.value==t?$f(e,wr(e.value)):$f(e,wr(t)):n!=null?$f(e,wr(n)):r!=null&&e.removeAttribute("value"),a==null&&o!=null&&(e.defaultChecked=!!o),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+wr(l):e.removeAttribute("name")}function W1(e,t,n,r,a,o,i,l){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),t!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||t!=null)){wb(e);return}n=n!=null?""+wr(n):"",t=t!=null?""+wr(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}r=r??a,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=l?e.checked:!!r,e.defaultChecked=!!r,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),wb(e)}function $f(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ss(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+wr(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,r&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Z1(e,t,n){if(t!=null&&(t=""+wr(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+wr(n):""}function Q1(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error($(92));if(xc(r)){if(1<r.length)throw Error($(93));r=r[0]}n=r}n==null&&(n=""),t=n}n=wr(t),e.defaultValue=n,r=e.textContent,r===n&&r!==""&&r!==null&&(e.value=r),wb(e)}function ys(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var z3=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function tv(e,t,n){var r=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?r?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":r?e.setProperty(t,n):typeof n!="number"||n===0||z3.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function J1(e,t,n){if(t!=null&&typeof t!="object")throw Error($(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",$e=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(tv(e,a,r),$e=!0)}else for(var o in t)t.hasOwnProperty(o)&&tv(e,o,t[o])}function Am(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var O3=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),B3=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kh(e){return B3.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function La(){}var Sb=null;function Mm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ql=null,cs=null;function nv(e){var t=zs(e);if(t&&(e=t.stateNode)){var n=e[ur]||null;e:switch(e=t.stateNode,t.type){case"input":if(kb(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Pr(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[ur]||null;if(!a)throw Error($(90));kb(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&V1(r)}break e;case"textarea":Z1(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&ss(e,!!n.multiple,t,!1)}}}var If=!1;function ew(e,t,n){if(If)return e(t,n);If=!0;try{var r=e(t);return r}finally{if(If=!1,(Ql!==null||cs!==null)&&(Rd(),Ql&&(t=Ql,e=cs,cs=Ql=null,nv(t),e)))for(t=0;t<e.length;t++)nv(e[t])}}function Dc(e,t){var n=e.stateNode;if(n===null)return null;var r=n[ur]||null;if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error($(231,t,typeof n));return n}var po=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Tb=!1;if(po)try{Xl={},Object.defineProperty(Xl,"passive",{get:function(){Tb=!0}}),window.addEventListener("test",Xl,Xl),window.removeEventListener("test",Xl,Xl)}catch{Tb=!1}var Xl,Ko=null,Em=null,Sh=null;function tw(){if(Sh)return Sh;var e,t=Em,n=t.length,r,a="value"in Ko?Ko.value:Ko.textContent,o=a.length;for(e=0;e<n&&t[e]===a[e];e++);var i=n-e;for(r=1;r<=i&&t[n-r]===a[o-r];r++);return Sh=a.slice(e,1<r?1-r:void 0)}function Th(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function oh(){return!0}function rv(){return!1}function Vn(e){function t(n,r,a,o,i){this._reactName=n,this._targetInst=a,this.type=r,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?oh:rv,this.isPropagationStopped=rv,this}return nt(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=oh)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=oh)},persist:function(){},isPersistent:oh}),t}var pi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gd=Vn(pi),nu=nt({},pi,{view:0,detail:0}),L3=Vn(nu),Uf,jf,dc,xd=nt({},nu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==dc&&(dc&&e.type==="mousemove"?(Uf=e.screenX-dc.screenX,jf=e.screenY-dc.screenY):jf=Uf=0,dc=e),Uf)},movementY:function(e){return"movementY"in e?e.movementY:jf}}),av=Vn(xd),_3=nt({},xd,{dataTransfer:0}),D3=Vn(_3),H3=nt({},nu,{relatedTarget:0}),Pf=Vn(H3),$3=nt({},pi,{animationName:0,elapsedTime:0,pseudoElement:0}),I3=Vn($3),U3=nt({},pi,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),j3=Vn(U3),P3=nt({},pi,{data:0}),ov=Vn(P3),X3={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Y3={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},F3={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function q3(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=F3[e])?!!t[e]:!1}function Cm(){return q3}var K3=nt({},nu,{key:function(e){if(e.key){var t=X3[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Th(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Y3[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cm,charCode:function(e){return e.type==="keypress"?Th(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Th(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),G3=Vn(K3),V3=nt({},xd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),iv=Vn(V3),W3=nt({},pi,{submitter:0}),Z3=Vn(W3),Q3=nt({},nu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cm}),J3=Vn(Q3),eC=nt({},pi,{propertyName:0,elapsedTime:0,pseudoElement:0}),tC=Vn(eC),nC=nt({},xd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),rC=Vn(nC),aC=nt({},pi,{newState:0,oldState:0,source:0}),oC=Vn(aC),iC=[9,13,27,32],Rm=po&&"CompositionEvent"in window,kc=null;po&&"documentMode"in document&&(kc=document.documentMode);var lC=po&&"TextEvent"in window&&!kc,nw=po&&(!Rm||kc&&8<kc&&11>=kc),lv=" ",sv=!1;function rw(e,t){switch(e){case"keyup":return iC.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function aw(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jl=!1;function sC(e,t){switch(e){case"compositionend":return aw(t);case"keypress":return t.which!==32?null:(sv=!0,lv);case"textInput":return e=t.data,e===lv&&sv?null:e;default:return null}}function cC(e,t){if(Jl)return e==="compositionend"||!Rm&&rw(e,t)?(e=tw(),Sh=Em=Ko=null,Jl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return nw&&t.locale!=="ko"?null:t.data;default:return null}}var uC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function cv(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!uC[e.type]:t==="textarea"}function ow(e,t,n,r){Ql?cs?cs.push(r):cs=[r]:Ql=r,t=dd(t,"onChange"),0<t.length&&(n=new gd("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Sc=null,Hc=null;function hC(e){e2(e,0)}function yd(e){var t=yc(e);if(V1(t))return e}function uv(e,t){if(e==="change")return t}var iw=!1;po&&(po?(lh="oninput"in document,lh||(Xf=document.createElement("div"),Xf.setAttribute("oninput","return;"),lh=typeof Xf.oninput=="function"),ih=lh):ih=!1,iw=ih&&(!document.documentMode||9<document.documentMode));var ih,lh,Xf;function hv(){Sc&&(Sc.detachEvent("onpropertychange",lw),Hc=Sc=null)}function lw(e){if(e.propertyName==="value"&&yd(Hc)){var t=[];ow(t,Hc,e,Mm(e)),ew(hC,t)}}function dC(e,t,n){e==="focusin"?(hv(),Sc=t,Hc=n,Sc.attachEvent("onpropertychange",lw)):e==="focusout"&&hv()}function pC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return yd(Hc)}function fC(e,t){if(e==="click")return yd(t)}function bC(e,t){if(e==="input"||e==="change")return yd(t)}function mC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Cr=typeof Object.is=="function"?Object.is:mC;function $c(e,t){if(Cr(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!vb.call(t,a)||!Cr(e[a],t[a]))return!1}return!0}function Nb(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function dv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function pv(e,t){var n=dv(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=dv(n)}}function sw(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?sw(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function cw(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Nb(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Nb(e.document)}return t}function zm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var gC=po&&"documentMode"in document&&11>=document.documentMode,es=null,Ab=null,Tc=null,Mb=!1;function fv(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Mb||es==null||es!==Nb(r)||(r=es,"selectionStart"in r&&zm(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Tc&&$c(Tc,r)||(Tc=r,r=dd(Ab,"onSelect"),0<r.length&&(t=new gd("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=es)))}function $i(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var ts={animationend:$i("Animation","AnimationEnd"),animationiteration:$i("Animation","AnimationIteration"),animationstart:$i("Animation","AnimationStart"),transitionrun:$i("Transition","TransitionRun"),transitionstart:$i("Transition","TransitionStart"),transitioncancel:$i("Transition","TransitionCancel"),transitionend:$i("Transition","TransitionEnd")},Yf={},uw={};po&&(uw=document.createElement("div").style,"AnimationEvent"in window||(delete ts.animationend.animation,delete ts.animationiteration.animation,delete ts.animationstart.animation),"TransitionEvent"in window||delete ts.transitionend.transition);function il(e){if(Yf[e])return Yf[e];if(!ts[e])return e;var t=ts[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in uw)return Yf[e]=t[n];return e}var hw=il("animationend"),dw=il("animationiteration"),pw=il("animationstart"),xC=il("transitionrun"),yC=il("transitionstart"),vC=il("transitioncancel"),fw=il("transitionend"),bw=new Map,Eb="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Eb.push("scrollEnd");function fa(e,t){bw.set(e,t),ol(t,[e])}var wC=0;function fo(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=pa.identifierPrefix;var n=wC++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function bv(e){if(e==null||typeof e=="string")return e;var t=null,n=ms;if(n!==null)for(var r=0;r<n.length;r++){var a=e[n[r]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function vo(e,t){return e=bv(e),t=bv(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Fh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ir=[],ns=0,Om=0;function vd(){for(var e=ns,t=Om=ns=0;t<e;){var n=Ir[t];Ir[t++]=null;var r=Ir[t];Ir[t++]=null;var a=Ir[t];Ir[t++]=null;var o=Ir[t];if(Ir[t++]=null,r!==null&&a!==null){var i=r.pending;i===null?a.next=a:(a.next=i.next,i.next=a),r.pending=a}o!==0&&mw(n,a,o)}}function wd(e,t,n,r){Ir[ns++]=e,Ir[ns++]=t,Ir[ns++]=n,Ir[ns++]=r,Om|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Bm(e,t,n,r){return wd(e,t,n,r),qh(e)}function ll(e,t){return wd(e,null,null,t),qh(e)}function mw(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var a=!1,o=e.return;o!==null;)o.childLanes|=n,r=o.alternate,r!==null&&(r.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(a=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,a&&t!==null&&(a=31-Mr(n),e=o.hiddenUpdates,r=e[a],r===null?e[a]=[t]:r.push(t),t.lane=n|536870912),o):null}function qh(e){if(50<Lc)throw Lc=0,Lh=null,Error($(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var rs={};function kC(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function lr(e,t,n,r){return new kC(e,t,n,r)}function Lm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function uo(e,t){var n=e.alternate;return n===null?(n=lr(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function gw(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Nh(e,t,n,r,a,o){var i=0;if(r=e,typeof r=="function")Lm(r)&&(i=1);else if(typeof r=="string")i=G8(e,n,Ha.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case bb:return e=lr(31,n,t,a),e.elementType=bb,e.lanes=o,e;case Wl:return qi(n.children,a,o,t);case L1:i=8,a|=24;break;case db:return e=lr(12,n,t,a|2),e.elementType=db,e.lanes=o,e;case pb:return e=lr(13,n,t,a),e.elementType=pb,e.lanes=o,e;case fb:return e=lr(19,n,t,a),e.elementType=fb,e.lanes=o,e;case c3:case mb:return e=a|32,e=lr(30,n,t,e),e.elementType=mb,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Ba:i=10;break e;case _1:i=9;break e;case wm:i=11;break e;case km:i=14;break e;case Xo:i=16,r=null;break e}i=29,n=Error($(130,e===null?"null":typeof e,"")),r=null}return t=lr(i,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function qi(e,t,n,r){return e=lr(7,e,r,t),e.lanes=n,e}function Ff(e,t,n){return e=lr(6,e,null,t),e.lanes=n,e}function xw(e){var t=lr(18,null,null,0);return t.stateNode=e,t}function qf(e,t,n){return t=lr(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var mv=new WeakMap;function Xr(e,t){if(typeof e=="object"&&e!==null){var n=mv.get(e);return n!==void 0?n:(t={value:e,source:t,stack:G0(t)},mv.set(e,t),t)}return{value:e,source:t,stack:G0(t)}}var as=[],os=0,Kh=null,Ic=0,Ur=[],jr=0,si=null,_a=1,Da="";function so(e,t){as[os++]=Ic,as[os++]=Kh,Kh=e,Ic=t}function yw(e,t,n){Ur[jr++]=_a,Ur[jr++]=Da,Ur[jr++]=si,si=e;var r=_a;e=Da;var a=32-Mr(r)-1;r&=~(1<<a),n+=1;var o=32-Mr(t)+a;if(30<o){var i=a-a%5;o=(r&(1<<i)-1).toString(32),r>>=i,a-=i,_a=1<<32-Mr(t)+a|n<<a|r,Da=o+e}else _a=1<<o|n<<a|r,Da=e}function kd(e){e.return!==null&&(so(e,1),yw(e,1,0))}function _m(e){for(;e===Kh;)Kh=as[--os],as[os]=null,Ic=as[--os],as[os]=null;for(;e===si;)si=Ur[--jr],Ur[jr]=null,Da=Ur[--jr],Ur[jr]=null,_a=Ur[--jr],Ur[jr]=null}function vw(e,t){Ur[jr++]=_a,Ur[jr++]=Da,Ur[jr++]=si,_a=t.id,Da=t.overflow,si=e}var sn=null,it=null,Ee=!1,Jo=null,Yr=!1,Cb=Error($(519));function ci(e){var t=Error($(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uc(Xr(t,e)),Cb}function gv(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[yn]=e,t[ur]=r,n){case"dialog":ze("cancel",t),ze("close",t);break;case"iframe":case"object":case"embed":ze("load",t);break;case"video":case"audio":for(n=0;n<Yc.length;n++)ze(Yc[n],t);break;case"source":ze("error",t);break;case"img":case"image":case"link":ze("error",t),ze("load",t);break;case"details":ze("toggle",t);break;case"input":ze("invalid",t),W1(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ze("invalid",t);break;case"textarea":ze("invalid",t),Q1(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||r.suppressHydrationWarning===!0||n2(t.textContent,n)?(r.popover!=null&&(ze("beforetoggle",t),ze("toggle",t)),r.onScroll!=null&&ze("scroll",t),r.onScrollEnd!=null&&ze("scrollend",t),r.onClick!=null&&(t.onclick=La),t=!0):t=!1,t||ci(e,!0)}function Gh(e){for(sn=e.return;sn;)switch(sn.tag){case 5:case 31:case 13:Yr=!1;return;case 27:case 3:Yr=!0;return;default:sn=sn.return}}function Yl(e){if(e!==sn)return!1;if(!Ee)return Gh(e),Ee=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||pm(e.type,e.memoizedProps)),n=!n),n&&it&&ci(e),Gh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(317));it=p1(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(317));it=p1(e)}else t===27?(t=it,fi(e.type)?(e=gm,gm=null,it=e):it=t):it=sn?Fr(e.stateNode.nextSibling):null;return!0}function Wi(){it=sn=null,Ee=!1}function Kf(){var e=Jo;return e!==null&&(or===null?or=e:or.push.apply(or,e),Jo=null),e}function Uc(e){Jo===null?Jo=[e]:Jo.push(e)}var Rb=Ua(null),sl=null,co=null;function Go(e,t,n){lt(Rb,t._currentValue),t._currentValue=n}function ho(e){e._currentValue=Rb.current,wn(Rb)}function Ah(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function zb(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var i=a.child;o=o.firstContext;e:for(;o!==null;){var l=o;o=a;for(var s=0;s<t.length;s++)if(l.context===t[s]){o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Ah(o.return,n,e),r||(i=null);break e}o=l.next}}else if(a.tag===18){if(i=a.return,i===null)throw Error($(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Ah(i,n,e),i=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,i=a.alternate,i!==null&&(i.lanes|=n),Ah(a.return,n,e),i=a.child,i=i!==null?i.sibling:null):i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===e){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}}function Zi(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if((a.flags&524288)!==0)o=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var i=a.alternate;if(i===null)throw Error($(387));if(i=i.memoizedProps,i!==null){var l=a.type;Cr(a.pendingProps.value,i.value)||(e!==null?e.push(l):e=[l])}}else if(a===Uh.current){if(i=a.alternate,i===null)throw Error($(387));i.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(Ms):e=[Ms])}a=a.return}return e!==null&&zb(t,e,n,r),t.flags|=262144,e!==null}function Vh(e){for(e=e.firstContext;e!==null;){if(!Cr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Qi(e){sl=e,co=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function vn(e){return ww(sl,e)}function sh(e,t){return sl===null&&Qi(e),ww(e,t)}function ww(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},co===null){if(e===null)throw Error($(308));co=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else co=co.next=t;return n}var SC=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,r){e.push(r)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},TC=Jt.unstable_scheduleCallback,NC=Jt.unstable_NormalPriority,Pt={$$typeof:Ba,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Dm(){return{controller:new SC,data:new Map,refCount:0}}function ru(e){e.refCount--,e.refCount===0&&TC(NC,function(){e.controller.abort()})}function xv(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var vc=null;function AC(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Nc=null,Ob=0,Ji=0,us=null;function MC(e,t){if(Nc===null){var n=Nc=[];Ob=0,Ji=ug(),us={status:"pending",value:void 0,then:function(r){n.push(r)}}}return Ob++,t.then(yv,yv),t}function yv(){if(--Ob===0&&(vc=null,Nc!==null)){us!==null&&(us.status="fulfilled");var e=Nc;Nc=null,Ji=0,us=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function EC(e,t){var n=[],r={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){r.status="fulfilled",r.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(r.status="rejected",r.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),r}var vv=me.S;me.S=function(e,t){if(Ik=Nr(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&MC(e,t),vc!==null)for(var n=Ts;n!==null;)xv(n,vc),n=n.next;if(n=e.types,n!==null){for(var r=Ts;r!==null;)xv(r,n),r=r.next;if(Ji!==0){r=vc,r===null&&(r=vc=[]);for(var a=0;a<n.length;a++){var o=n[a];r.indexOf(o)===-1&&r.push(o)}}}vv!==null&&vv(e,t)};var Ki=Ua(null);function Hm(){var e=Ki.current;return e!==null?e:tt.pooledCache}function Mh(e,t){t===null?lt(Ki,Ki.current):lt(Ki,t.pool)}function kw(){var e=Hm();return e===null?null:{parent:Pt._currentValue,pool:e}}var Os=Error($(460)),$m=Error($(474)),Sd=Error($(542)),Wh={then:function(){}};function wv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Sw(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(La,La),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Sv(e),e===void 0&&!("reason"in t)?Error($(600)):e;default:if(typeof t.status=="string")t.then(La,La);else{if(e=tt,e!==null&&100<e.shellSuspendCounter)throw Error($(482));e=t,e.status="pending",e.then(function(r){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=r}},function(r){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=r}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Sv(e),e}throw Gi=t,Os}}function ji(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Gi=n,Os):n}}var Gi=null;function kv(){if(Gi===null)throw Error($(459));var e=Gi;return Gi=null,e}function Sv(e){if(e===Os||e===Sd)throw Error($(483))}var hs=null,jc=0;function ch(e){var t=jc;return jc+=1,hs===null&&(hs=[]),Sw(hs,e,t)}function Uo(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function uh(e,t){throw t.$$typeof===s3?Error($(525)):(e=Object.prototype.toString.call(t),Error($(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Tw(e){function t(f,g){if(e){var m=f.deletions;m===null?(f.deletions=[g],f.flags|=16):m.push(g)}}function n(f,g){if(!e)return null;for(;g!==null;)t(f,g),g=g.sibling;return null}function r(f){for(var g=new Map;f!==null;)f.key===null?g.set(f.index,f):g.set(f.key,f),f=f.sibling;return g}function a(f,g){return f=uo(f,g),f.index=0,f.sibling=null,f}function o(f,g,m){return f.index=m,e?(m=f.alternate,m!==null?(m=m.index,m<g?(f.flags|=2,g):m):(f.flags|=134217730,g)):(f.flags|=1048576,g)}function i(f){return e&&f.alternate===null&&(f.flags|=134217730),f}function l(f,g,m,v){return g===null||g.tag!==6?(g=Ff(m,f.mode,v),g.return=f,g):(g=a(g,m),g.return=f,g)}function s(f,g,m,v){var w=m.type;return w===Wl?(f=u(f,g,m.props.children,v,m.key),Uo(f,m),f):g!==null&&(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Xo&&ji(w)===g.type)?(g=a(g,m.props),Uo(g,m),g.return=f,g):(g=Nh(m.type,m.key,m.props,null,f.mode,v),Uo(g,m),g.return=f,g)}function c(f,g,m,v){return g===null||g.tag!==4||g.stateNode.containerInfo!==m.containerInfo||g.stateNode.implementation!==m.implementation?(g=qf(m,f.mode,v),g.return=f,g):(g=a(g,m.children||[]),g.return=f,g)}function u(f,g,m,v,w){return g===null||g.tag!==7?(g=qi(m,f.mode,v,w),g.return=f,g):(g=a(g,m),g.return=f,g)}function d(f,g,m){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=Ff(""+g,f.mode,m),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case eh:return m=Nh(g.type,g.key,g.props,null,f.mode,m),Uo(m,g),m.return=f,m;case gc:return g=qf(g,f.mode,m),g.return=f,g;case Xo:return g=ji(g),d(f,g,m)}if(xc(g)||hc(g))return g=qi(g,f.mode,m,null),g.return=f,g;if(typeof g.then=="function")return d(f,ch(g),m);if(g.$$typeof===Ba)return d(f,sh(f,g),m);uh(f,g)}return null}function h(f,g,m,v){var w=g!==null?g.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return w!==null?null:l(f,g,""+m,v);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case eh:return m.key===w?s(f,g,m,v):null;case gc:return m.key===w?c(f,g,m,v):null;case Xo:return m=ji(m),h(f,g,m,v)}if(xc(m)||hc(m))return w!==null?null:u(f,g,m,v,null);if(typeof m.then=="function")return h(f,g,ch(m),v);if(m.$$typeof===Ba)return h(f,g,sh(f,m),v);uh(f,m)}return null}function p(f,g,m,v,w){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return f=f.get(m)||null,l(g,f,""+v,w);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case eh:return f=f.get(v.key===null?m:v.key)||null,s(g,f,v,w);case gc:return f=f.get(v.key===null?m:v.key)||null,c(g,f,v,w);case Xo:return v=ji(v),p(f,g,m,v,w)}if(xc(v)||hc(v))return f=f.get(m)||null,u(g,f,v,w,null);if(typeof v.then=="function")return p(f,g,m,ch(v),w);if(v.$$typeof===Ba)return p(f,g,m,sh(g,v),w);uh(g,v)}return null}function b(f,g,m,v){for(var w=null,k=null,T=g,N=g=0,C=null;T!==null&&N<m.length;N++){T.index>N?(C=T,T=null):C=T.sibling;var A=h(f,T,m[N],v);if(A===null){T===null&&(T=C);break}e&&T&&A.alternate===null&&t(f,T),g=o(A,g,N),k===null?w=A:k.sibling=A,k=A,T=C}if(N===m.length)return n(f,T),Ee&&so(f,N),w;if(T===null){for(;N<m.length;N++)T=d(f,m[N],v),T!==null&&(g=o(T,g,N),k===null?w=T:k.sibling=T,k=T);return Ee&&so(f,N),w}for(T=r(T);N<m.length;N++)C=p(T,f,N,m[N],v),C!==null&&(e&&(A=C.alternate,A!==null&&T.delete(A.key===null?N:A.key)),g=o(C,g,N),k===null?w=C:k.sibling=C,k=C);return e&&T.forEach(function(H){return t(f,H)}),Ee&&so(f,N),w}function x(f,g,m,v){if(m==null)throw Error($(151));for(var w=null,k=null,T=g,N=g=0,C=null,A=m.next();T!==null&&!A.done;N++,A=m.next()){T.index>N?(C=T,T=null):C=T.sibling;var H=h(f,T,A.value,v);if(H===null){T===null&&(T=C);break}e&&T&&H.alternate===null&&t(f,T),g=o(H,g,N),k===null?w=H:k.sibling=H,k=H,T=C}if(A.done)return n(f,T),Ee&&so(f,N),w;if(T===null){for(;!A.done;N++,A=m.next())A=d(f,A.value,v),A!==null&&(g=o(A,g,N),k===null?w=A:k.sibling=A,k=A);return Ee&&so(f,N),w}for(T=r(T);!A.done;N++,A=m.next())A=p(T,f,N,A.value,v),A!==null&&(e&&(C=A.alternate,C!==null&&T.delete(C.key===null?N:C.key)),g=o(A,g,N),k===null?w=A:k.sibling=A,k=A);return e&&T.forEach(function(I){return t(f,I)}),Ee&&so(f,N),w}function y(f,g,m,v){if(typeof m=="object"&&m!==null&&m.type===Wl&&m.key===null&&m.props.ref===void 0&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case eh:e:{for(var w=m.key;g!==null;){if(g.key===w){if(w=m.type,w===Wl){if(g.tag===7){n(f,g.sibling),v=a(g,m.props.children),Uo(v,m),v.return=f,f=v;break e}}else if(g.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Xo&&ji(w)===g.type){n(f,g.sibling),v=a(g,m.props),Uo(v,m),v.return=f,f=v;break e}n(f,g);break}else t(f,g);g=g.sibling}m.type===Wl?(v=qi(m.props.children,f.mode,v,m.key),Uo(v,m),v.return=f,f=v):(v=Nh(m.type,m.key,m.props,null,f.mode,v),Uo(v,m),v.return=f,f=v)}return i(f);case gc:e:{for(w=m.key;g!==null;){if(g.key===w)if(g.tag===4&&g.stateNode.containerInfo===m.containerInfo&&g.stateNode.implementation===m.implementation){n(f,g.sibling),v=a(g,m.children||[]),v.return=f,f=v;break e}else{n(f,g);break}else t(f,g);g=g.sibling}v=qf(m,f.mode,v),v.return=f,f=v}return i(f);case Xo:return m=ji(m),y(f,g,m,v)}if(xc(m))return b(f,g,m,v);if(hc(m)){if(w=hc(m),typeof w!="function")throw Error($(150));return m=w.call(m),x(f,g,m,v)}if(typeof m.then=="function")return y(f,g,ch(m),v);if(m.$$typeof===Ba)return y(f,g,sh(f,m),v);uh(f,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,g!==null&&g.tag===6?(n(f,g.sibling),v=a(g,m),v.return=f,f=v):(n(f,g),v=Ff(m,f.mode,v),v.return=f,f=v),i(f)):n(f,g)}return function(f,g,m,v){try{jc=0;var w=y(f,g,m,v);return hs=null,w}catch(T){if(T===Os||T===Sd)throw T;var k=lr(29,T,null,f.mode);return k.lanes=v,k.return=f,k}}}var el=Tw(!0),Nw=Tw(!1),Yo=!1;function Im(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Bb(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ei(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ti(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var a=r.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),r.pending=t,t=qh(e),mw(e,null,n),t}return wd(e,r,t,n),qh(e)}function Ac(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,P1(e,n)}}function Gf(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var a=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?a=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?a=o=t:o=o.next=t}else a=o=t;n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Lb=!1;function Mc(){if(Lb){var e=us;if(e!==null)throw e}}function Ec(e,t,n,r){Lb=!1;var a=e.updateQueue;Yo=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(l!==null){a.shared.pending=null;var s=l,c=s.next;s.next=null,i===null?o=c:i.next=c,i=s;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==i&&(l===null?u.firstBaseUpdate=c:l.next=c,u.lastBaseUpdate=s))}if(o!==null){var d=a.baseState;i=0,u=c=s=null,l=o;do{var h=l.lane&-536870913,p=h!==l.lane;if(p?(Le&h)===h:(r&h)===h){h!==0&&h===Ji&&(Lb=!0),u!==null&&(u=u.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var b=e,x=l;h=t;var y=n;switch(x.tag){case 1:if(b=x.payload,typeof b=="function"){d=b.call(y,d,h);break e}d=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=x.payload,h=typeof b=="function"?b.call(y,d,h):b,h==null)break e;d=nt({},d,h);break e;case 2:Yo=!0}}h=l.callback,h!==null&&(e.flags|=64,p&&(e.flags|=8192),p=a.callbacks,p===null?a.callbacks=[h]:p.push(h))}else p={lane:h,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(c=u=p,s=d):u=u.next=p,i|=h;if(l=l.next,l===null){if(l=a.shared.pending,l===null)break;p=l,l=p.next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}}while(!0);u===null&&(s=d),a.baseState=s,a.firstBaseUpdate=c,a.lastBaseUpdate=u,o===null&&(a.shared.lanes=0),di|=i,e.lanes=i,e.memoizedState=d}}function Aw(e,t){if(typeof e!="function")throw Error($(191,e));e.call(t)}function Mw(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Aw(n[e],t)}var ui=Ua(null),Zh=Ua(0);function Tv(e,t){e=xo,lt(Zh,e),lt(ui,t),xo=e|t.baseLanes}function _b(){lt(Zh,xo),lt(ui,ui.current)}function Um(){xo=Zh.current,wn(ui),wn(Zh)}var Tn=Ua(null),_n=null;function ni(e){var t=e.alternate;lt(kn,kn.current&1),lt(Tn,e),_n===null&&(t===null||ui.current!==null||t.memoizedState!==null)&&(_n=e)}function Db(e){lt(kn,kn.current),lt(Tn,e),_n===null&&(_n=e)}function Ew(e){e.tag===22?(lt(kn,kn.current),lt(Tn,e),_n===null&&(_n=e)):ri()}function ri(){lt(kn,kn.current),lt(Tn,Tn.current)}function kr(e){wn(Tn),_n===e&&(_n=null),wn(kn)}var kn=Ua(0);function Pc(e,t){lt(Tn,Tn.current),lt(kn,t)}function jm(e){wn(kn),wn(Tn),_n===e&&(_n=null)}function Qh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||mm(n)||fg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var bo=0,Ne=null,Je=null,jt=null,Jh=!1,ds=!1,tl=!1,ed=0,Xc=0,ps=null,CC=0;function Mt(){throw Error($(321))}function Pm(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Cr(e[n],t[n]))return!1;return!0}function Xm(e,t,n,r,a,o){return bo=o,Ne=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,me.H=e===null||e.memoizedState===null?ok:ik,tl=!1,o=n(r,a),tl=!1,ds&&(o=Rw(t,n,r,a)),Cw(e),o}function Cw(e){me.H=td;var t=Je!==null&&Je.next!==null;if(bo=0,jt=Je=Ne=null,Jh=!1,Xc=0,ps=null,t)throw Error($(300));e===null||Xt||(e=e.dependencies,e!==null&&Vh(e)&&(Xt=!0))}function Rw(e,t,n,r){Ne=e;var a=0;do{if(ds&&(ps=null),Xc=0,ds=!1,25<=a)throw Error($(301));if(a+=1,jt=Je=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}me.H=HC,o=t(n,r)}while(ds);return o}function RC(){var e=me.H,t=e.useState()[0];return t=typeof t.then=="function"?au(t):t,e=e.useState()[0],(Je!==null?Je.memoizedState:null)!==e&&(Ne.flags|=1024),t}function Ym(){var e=ed!==0;return ed=0,e}function Fm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function qm(e){if(Jh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Jh=!1}bo=0,jt=Je=Ne=null,ds=!1,Xc=ed=0,ps=null}function Gn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jt===null?Ne.memoizedState=jt=e:jt=jt.next=e,jt}function _t(){if(Je===null){var e=Ne.alternate;e=e!==null?e.memoizedState:null}else e=Je.next;var t=jt===null?Ne.memoizedState:jt.next;if(t!==null)jt=t,Je=e;else{if(e===null)throw Ne.alternate===null?Error($(467)):Error($(310));Je=e,e={memoizedState:Je.memoizedState,baseState:Je.baseState,baseQueue:Je.baseQueue,queue:Je.queue,next:null},jt===null?Ne.memoizedState=jt=e:jt=jt.next=e}return jt}function Td(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function au(e){var t=Xc;return Xc+=1,ps===null&&(ps=[]),e=Sw(ps,e,t),t=Ne,(jt===null?t.memoizedState:jt.next)===null&&(t=t.alternate,me.H=t===null||t.memoizedState===null?ok:ik),e}function Nd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return au(e);if(e.$$typeof===h3)return;if(e.$$typeof===Ba)return vn(e)}throw Error($(438,String(e)))}function Km(e){var t=null,n=Ne.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=Ne.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Td(),Ne.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=u3;return t.index++,n}function mo(e,t){return typeof t=="function"?t(e):t}function Eh(e){var t=_t();return Gm(t,Je,e)}function Gm(e,t,n){var r=e.queue;if(r===null)throw Error($(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var i=a.next;a.next=o.next,o.next=i}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var l=i=null,s=null,c=t,u=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(Le&d)===d:(bo&d)===d){var h=c.revertLane;if(h===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Ji&&(u=!0);else if((bo&h)===h){c=c.next,h===Ji&&(u=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=d,i=o):s=s.next=d,Ne.lanes|=h,di|=h;d=c.action,tl&&n(o,d),o=c.hasEagerState?c.eagerState:n(o,d)}else h={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=h,i=o):s=s.next=h,Ne.lanes|=d,di|=d;c=c.next}while(c!==null&&c!==t);if(s===null?i=o:s.next=l,!Cr(o,e.memoizedState)&&(Xt=!0,u&&(n=us,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=s,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Vf(e){var t=_t(),n=t.queue;if(n===null)throw Error($(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var i=a=a.next;do o=e(o,i.action),i=i.next;while(i!==a);Cr(o,t.memoizedState)||(Xt=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function zw(e,t,n){var r=Ne,a=_t(),o=Ee;if(o){if(n===void 0)throw Error($(407));n=n()}else n=t();var i=!Cr((Je||a).memoizedState,n);if(i&&(a.memoizedState=n,Xt=!0),a=a.queue,Vm(Lw.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||i||jt!==null&&(jt.memoizedState.tag&1)!==0,vs(e?9:8,{destroy:void 0},Bw.bind(null,r,a,n,t),null),e){if(r.flags|=2048,tt===null)throw Error($(349));o||(bo&127)!==0||Ow(r,t,n)}return n}function Ow(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ne.updateQueue,t===null?(t=Td(),Ne.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Bw(e,t,n,r){t.value=n,t.getSnapshot=r,_w(t)&&Dw(e)}function Lw(e,t,n){return n(function(){_w(t)&&Dw(e)})}function _w(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Cr(e,n)}catch{return!0}}function Dw(e){var t=ll(e,2);t!==null&&sr(t,e,2)}function Hb(e){var t=Gn();if(typeof e=="function"){var n=e;if(e=n(),tl){qo(!0);try{n()}finally{qo(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:mo,lastRenderedState:e},t}function Hw(e,t,n,r){return e.baseState=n,Gm(e,Je,typeof r=="function"?r:mo)}function zC(e,t,n,r,a){if(Md(e))throw Error($(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};me.T!==null?n(!0):o.isTransition=!1,r(o),n=t.pending,n===null?(o.next=t.pending=o,$w(t,o)):(o.next=n.next,t.pending=n.next=o)}}function $w(e,t){var n=t.action,r=t.payload,a=e.state;if(t.isTransition){var o=me.T,i={};i.types=o!==null?o.types:null,me.T=i;try{var l=n(a,r),s=me.S;s!==null&&s(i,l),Nv(e,t,l)}catch(c){$b(e,t,c)}finally{o!==null&&i.types!==null&&(o.types=i.types),me.T=o}}else try{o=n(a,r),Nv(e,t,o)}catch(c){$b(e,t,c)}}function Nv(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(r){Av(e,t,r)},function(r){return $b(e,t,r)}):Av(e,t,n)}function Av(e,t,n){t.status="fulfilled",t.value=n,Iw(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,$w(e,n)))}function $b(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status="rejected",t.reason=n,Iw(t),t=t.next;while(t!==r)}e.action=null}function Iw(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Uw(e,t){return t}function Mv(e,t){if(Ee){var n=tt.formState;if(n!==null){e:{var r=Ne;if(Ee){if(it){t:{for(var a=it,o=Yr;a.nodeType!==8;){if(!o){a=null;break t}if(a=Fr(a.nextSibling),a===null){a=null;break t}}o=a.data,a=o==="F!"||o==="F"?a:null}if(a){it=Fr(a.nextSibling),r=a.data==="F!";break e}}ci(r)}r=!1}r&&(t=n[0])}}return n=Gn(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Uw,lastRenderedState:t},n.queue=r,n=nk.bind(null,Ne,r),r.dispatch=n,r=Hb(!1),o=Jm.bind(null,Ne,!1,r.queue),r=Gn(),a={state:t,dispatch:null,action:e,pending:null},r.queue=a,n=zC.bind(null,Ne,a,o,n),a.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ev(e){var t=_t();return jw(t,Je,e)}function jw(e,t,n){if(t=Gm(e,t,Uw)[0],e=Eh(mo)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var r=au(t)}catch(i){throw i===Os?Sd:i}else r=t;t=_t();var a=t.queue,o=a.dispatch;return n!==t.memoizedState&&(Ne.flags|=2048,vs(9,{destroy:void 0},OC.bind(null,a,n),null)),[r,o,e]}function OC(e,t){e.action=t}function Cv(e){var t=_t(),n=Je;if(n!==null)return jw(t,n,e);_t(),t=t.memoizedState,n=_t();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function vs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=Ne.updateQueue,t===null&&(t=Td(),Ne.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Pw(){return _t().memoizedState}function Ch(e,t,n,r){var a=Gn();Ne.flags|=e,a.memoizedState=vs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Ad(e,t,n,r){var a=_t();r=r===void 0?null:r;var o=a.memoizedState.inst;Je!==null&&r!==null&&Pm(r,Je.memoizedState.deps)?a.memoizedState=vs(t,o,n,r):(Ne.flags|=e,a.memoizedState=vs(1|t,o,n,r))}function Rv(e,t){Ch(8390656,8,e,t)}function Vm(e,t){Ad(2048,8,e,t)}function BC(e){Ne.flags|=4;var t=Ne.updateQueue;if(t===null)t=Td(),Ne.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Xw(e){var t=_t().memoizedState;return BC({ref:t,nextImpl:e}),function(){if((Pe&2)!==0)throw Error($(440));return t.impl.apply(void 0,arguments)}}function Yw(e,t){return Ad(4,2,e,t)}function Fw(e,t){return Ad(4,4,e,t)}function qw(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Kw(e,t,n){n=n!=null?n.concat([e]):null,Ad(4,4,qw.bind(null,t,e),n)}function Wm(){}function Gw(e,t){var n=_t();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Pm(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Vw(e,t){var n=_t();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Pm(t,r[1]))return r[0];if(r=e(),tl){qo(!0);try{e()}finally{qo(!1)}}return n.memoizedState=[r,t],r}function Zm(e,t,n){return n===void 0||(bo&1073741824)!==0&&(Le&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=jk(),Ne.lanes|=e,di|=e,n)}function Ww(e,t,n,r){return Cr(n,t)?n:ui.current!==null?(e=Zm(e,n,r),Cr(e,t)||(Xt=!0),e):(bo&106)===0||(bo&1073741824)!==0&&(Le&261930)===0?(Xt=!0,e.memoizedState=n):(e=jk(),Ne.lanes|=e,di|=e,t)}function Zw(e,t,n,r,a){var o=Xe.p;Xe.p=o!==0&&8>o?o:8;var i=me.T,l={};l.types=i!==null?i.types:null,me.T=l,Jm(e,!1,t,n);try{var s=a(),c=me.S;if(c!==null&&c(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=EC(s,r);Cc(e,t,u,Er(e))}else Cc(e,t,r,Er(e))}catch(d){Cc(e,t,{then:function(){},status:"rejected",reason:d},Er())}finally{Xe.p=o,i!==null&&l.types!==null&&(i.types=l.types),me.T=i}}function LC(){}function Ib(e,t,n,r){if(e.tag!==5)throw Error($(476));var a=Qw(e).queue;Zw(e,a,t,Fi,n===null?LC:function(){return Jw(e),n(r)})}function Qw(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Fi,baseState:Fi,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:mo,lastRenderedState:Fi},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:mo,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Jw(e){var t=Qw(e);t.next===null&&(t=e.alternate.memoizedState),Cc(e,t.next.queue,{},Er())}function Qm(){return vn(Ms)}function ek(){return _t().memoizedState}function tk(){return _t().memoizedState}function _C(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Er();e=ei(n);var r=ti(t,e,n);r!==null&&(sr(r,t,n),Ac(r,t,n)),t={cache:Dm()},e.payload=t;return}t=t.return}}function DC(e,t,n){var r=Er();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Md(e)?rk(t,n):(n=Bm(e,t,n,r),n!==null&&(sr(n,e,r),ak(n,t,r)))}function nk(e,t,n){var r=Er();Cc(e,t,n,r)}function Cc(e,t,n,r){var a={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Md(e))rk(t,a);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var i=t.lastRenderedState,l=o(i,n);if(a.hasEagerState=!0,a.eagerState=l,Cr(l,i))return wd(e,t,a,0),tt===null&&vd(),!1}catch{}if(n=Bm(e,t,a,r),n!==null)return sr(n,e,r),ak(n,t,r),!0}return!1}function Jm(e,t,n,r){if(r={lane:2,revertLane:ug(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Md(e)){if(t)throw Error($(479))}else t=Bm(e,n,r,2),t!==null&&sr(t,e,2)}function Md(e){var t=e.alternate;return e===Ne||t!==null&&t===Ne}function rk(e,t){ds=Jh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ak(e,t,n){if((n&4194048)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,P1(e,n)}}var td={readContext:vn,use:Nd,useCallback:Mt,useContext:Mt,useEffect:Mt,useImperativeHandle:Mt,useLayoutEffect:Mt,useInsertionEffect:Mt,useMemo:Mt,useReducer:Mt,useRef:Mt,useState:Mt,useDebugValue:Mt,useDeferredValue:Mt,useTransition:Mt,useSyncExternalStore:Mt,useId:Mt,useHostTransitionStatus:Mt,useFormState:Mt,useActionState:Mt,useOptimistic:Mt,useMemoCache:Mt,useCacheRefresh:Mt,useEffectEvent:Mt},ok={readContext:vn,use:Nd,useCallback:function(e,t){return Gn().memoizedState=[e,t===void 0?null:t],e},useContext:vn,useEffect:Rv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ch(4194308,4,qw.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ch(4194308,4,e,t)},useInsertionEffect:function(e,t){Ch(4,2,e,t)},useMemo:function(e,t){var n=Gn();t=t===void 0?null:t;var r=e();if(tl){qo(!0);try{e()}finally{qo(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Gn();if(n!==void 0){var a=n(t);if(tl){qo(!0);try{n(t)}finally{qo(!1)}}}else a=t;return r.memoizedState=r.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},r.queue=e,e=e.dispatch=DC.bind(null,Ne,e),[r.memoizedState,e]},useRef:function(e){var t=Gn();return e={current:e},t.memoizedState=e},useState:function(e){e=Hb(e);var t=e.queue,n=nk.bind(null,Ne,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Wm,useDeferredValue:function(e,t){var n=Gn();return Zm(n,e,t)},useTransition:function(){var e=Hb(!1);return e=Zw.bind(null,Ne,e.queue,!0,!1),Gn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=Ne,a=Gn();if(Ee){if(n===void 0)throw Error($(407));n=n()}else{if(n=t(),tt===null)throw Error($(349));(Le&127)!==0||Ow(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Rv(Lw.bind(null,r,o,e),[e]),r.flags|=2048,vs(9,{destroy:void 0},Bw.bind(null,r,o,n,t),null),n},useId:function(){var e=Gn(),t=tt.identifierPrefix;if(Ee){var n=Da,r=_a;n=(r&~(1<<32-Mr(r)-1)).toString(32)+n,t="_"+t+"R_"+n,n=ed++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=CC++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Qm,useFormState:Mv,useActionState:Mv,useOptimistic:function(e){var t=Gn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Jm.bind(null,Ne,!0,n),n.dispatch=t,[e,t]},useMemoCache:Km,useCacheRefresh:function(){return Gn().memoizedState=_C.bind(null,Ne)},useEffectEvent:function(e){var t=Gn(),n={impl:e};return t.memoizedState=n,function(){if((Pe&2)!==0)throw Error($(440));return n.impl.apply(void 0,arguments)}}},ik={readContext:vn,use:Nd,useCallback:Gw,useContext:vn,useEffect:Vm,useImperativeHandle:Kw,useInsertionEffect:Yw,useLayoutEffect:Fw,useMemo:Vw,useReducer:Eh,useRef:Pw,useState:function(){return Eh(mo)},useDebugValue:Wm,useDeferredValue:function(e,t){var n=_t();return Ww(n,Je.memoizedState,e,t)},useTransition:function(){var e=Eh(mo)[0],t=_t().memoizedState;return[typeof e=="boolean"?e:au(e),t]},useSyncExternalStore:zw,useId:ek,useHostTransitionStatus:Qm,useFormState:Ev,useActionState:Ev,useOptimistic:function(e,t){var n=_t();return Hw(n,Je,e,t)},useMemoCache:Km,useCacheRefresh:tk,useEffectEvent:Xw},HC={readContext:vn,use:Nd,useCallback:Gw,useContext:vn,useEffect:Vm,useImperativeHandle:Kw,useInsertionEffect:Yw,useLayoutEffect:Fw,useMemo:Vw,useReducer:Vf,useRef:Pw,useState:function(){return Vf(mo)},useDebugValue:Wm,useDeferredValue:function(e,t){var n=_t();return Je===null?Zm(n,e,t):Ww(n,Je.memoizedState,e,t)},useTransition:function(){var e=Vf(mo)[0],t=_t().memoizedState;return[typeof e=="boolean"?e:au(e),t]},useSyncExternalStore:zw,useId:ek,useHostTransitionStatus:Qm,useFormState:Cv,useActionState:Cv,useOptimistic:function(e,t){var n=_t();return Je!==null?Hw(n,Je,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Km,useCacheRefresh:tk,useEffectEvent:Xw};function Wf(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:nt({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ub={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Er(),a=ei(r);a.payload=t,n!=null&&(a.callback=n),t=ti(e,a,r),t!==null&&(sr(t,e,r),Ac(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Er(),a=ei(r);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=ti(e,a,r),t!==null&&(sr(t,e,r),Ac(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Er(),r=ei(n);r.tag=2,t!=null&&(r.callback=t),t=ti(e,r,n),t!==null&&(sr(t,e,n),Ac(t,e,n))}};function zv(e,t,n,r,a,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,o,i):t.prototype&&t.prototype.isPureReactComponent?!$c(n,r)||!$c(a,o):!0}function Ov(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ub.enqueueReplaceState(t,t.state,null)}function nl(e,t){var n=t;if("ref"in t){n={};for(var r in t)r!=="ref"&&(n[r]=t[r])}if(e=e.defaultProps){n===t&&(n=nt({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function lk(e){Fh(e)}function sk(e){console.error(e)}function ck(e){Fh(e)}function nd(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(r){setTimeout(function(){throw r})}}function Bv(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function jb(e,t,n){return n=ei(n),n.tag=3,n.payload={element:null},n.callback=function(){nd(e,t)},n}function uk(e){return e=ei(e),e.tag=3,e}function hk(e,t,n,r){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var o=r.value;e.payload=function(){return a(o)},e.callback=function(){Bv(t,n,r)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Bv(t,n,r),typeof a!="function"&&(ai===null?ai=new Set([this]):ai.add(this));var l=r.stack;this.componentDidCatch(r.value,{componentStack:l!==null?l:""})})}function $C(e,t,n,r,a){if(n.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(t=n.alternate,t!==null&&Zi(t,n,a,!0),n=Tn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return _n===null?ud():n.alternate===null&&Et===0&&(Et=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Wh?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),rb(e,r,a)),!1;case 22:return n.flags|=65536,r===Wh?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),rb(e,r,a)),!1}throw Error($(435,n.tag))}return rb(e,r,a),ud(),!1}if(Ee)return t=Tn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Cb&&(e=Error($(422),{cause:r}),Uc(Xr(e,n)))):(r!==Cb&&(t=Error($(423),{cause:r}),Uc(Xr(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Xr(r,n),a=jb(e.stateNode,r,a),Gf(e,a),Et!==4&&(Et=2)),!1;var o=Error($(520),{cause:r});if(o=Xr(o,n),Bc===null?Bc=[o]:Bc.push(o),Et!==4&&(Et=2),t===null)return!0;r=Xr(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=jb(n.stateNode,r,e),Gf(n,e),!1;case 1:if(t=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(ai===null||!ai.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=uk(a),hk(a,e,n,r),Gf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var eg=Error($(461)),Xt=!1;function Zt(e,t,n,r){t.child=e===null?Nw(t,null,n,r):el(t,e.child,n,r)}function Lv(e,t,n,r,a){n=n.render;var o=t.ref;if("ref"in r){var i={};for(var l in r)l!=="ref"&&(i[l]=r[l])}else i=r;return Qi(t),r=Xm(e,t,n,i,o,a),l=Ym(),e!==null&&!Xt?(Fm(e,t,a),go(e,t,a)):(Ee&&l&&kd(t),t.flags|=1,Zt(e,t,r,a),t.child)}function _v(e,t,n,r,a){if(e===null){var o=n.type;return typeof o=="function"&&!Lm(o)&&o.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=o,dk(e,t,o,r,a)):(e=Nh(n.type,null,r,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!ng(e,a)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:$c,n(i,r)&&e.ref===t.ref)return go(e,t,a)}return t.flags|=1,e=uo(o,r),e.ref=t.ref,e.return=t,t.child=e}function dk(e,t,n,r,a){if(e!==null){var o=e.memoizedProps;if($c(o,r)&&e.ref===t.ref)if(Xt=!1,t.pendingProps=r=o,ng(e,a))(e.flags&131072)!==0&&(Xt=!0);else return t.lanes=e.lanes,go(e,t,a)}return Pb(e,t,n,r,a)}function pk(e,t,n,r){var a=r.children,o=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((t.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(r=t.child=e.child,a=0;r!==null;)a=a|r.lanes|r.childLanes,r=r.sibling;r=a&~o}else r=0,t.child=null;return Dv(e,t,o,n,r)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Mh(t,o!==null?o.cachePool:null),o!==null?Tv(t,o):_b(),Ew(t);else return r=t.lanes=536870912,Dv(e,t,o!==null?o.baseLanes|n:n,n,r)}else o!==null?(Mh(t,o.cachePool),Tv(t,o),ri(),t.memoizedState=null):(e!==null&&Mh(t,null),_b(),ri());return Zt(e,t,a,n),t.child}function Rc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Dv(e,t,n,r,a){var o=Hm();return o=o===null?null:{parent:Pt._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},e!==null&&Mh(t,null),_b(),Ew(t),e!==null&&Zi(e,t,r,!0),t.childLanes=a,null}function Rh(e,t){return t=Ed({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Hv(e,t,n){return el(t,e.child,null,n),e=Rh(t,t.pendingProps),e.flags|=2,kr(t),t.memoizedState=null,e}function IC(e,t,n){var r=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ee){if(r.mode==="hidden")return e=Rh(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Rc(null,e);if(Db(t),(e=it)?(e=p2(e,Yr),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:si!==null?{id:_a,overflow:Da}:null,retryLane:536870912,hydrationErrors:null},n=xw(e),n.return=t,t.child=n,sn=t,it=null)):e=null,e===null)throw ci(t);return t.lanes=536870912,null}return Rh(t,r)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(Db(t),a)if(t.flags&256)t.flags&=-257,t=Hv(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error($(558));else if(Xt||Zi(e,t,n,!1),a=(n&e.childLanes)!==0,Xt||a){if(ui.current===null){if(r=tt,r!==null&&(i=X1(r,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,ll(e,i),sr(r,e,i),eg;ud()}t=Hv(e,t,n)}else e=o.treeContext,it=Fr(i.nextSibling),sn=t,Ee=!0,Jo=null,Yr=!1,e!==null&&vw(t,e),t=Rh(t,r),t.flags|=134221824;return t}return e=uo(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function ql(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error($(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Pb(e,t,n,r,a){return Qi(t),n=Xm(e,t,n,r,void 0,a),r=Ym(),e!==null&&!Xt?(Fm(e,t,a),go(e,t,a)):(Ee&&r&&kd(t),t.flags|=1,Zt(e,t,n,a),t.child)}function $v(e,t,n,r,a,o){return Qi(t),t.updateQueue=null,n=Rw(t,r,n,a),Cw(e),r=Ym(),e!==null&&!Xt?(Fm(e,t,o),go(e,t,o)):(Ee&&r&&kd(t),t.flags|=1,Zt(e,t,n,o),t.child)}function Iv(e,t,n,r,a){if(Qi(t),t.stateNode===null){var o=rs,i=n.contextType;typeof i=="object"&&i!==null&&(o=vn(i)),o=new n(r,o),t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Ub,t.stateNode=o,o._reactInternals=t,o=t.stateNode,o.props=r,o.state=t.memoizedState,o.refs={},Im(t),i=n.contextType,o.context=typeof i=="object"&&i!==null?vn(i):rs,o.state=t.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(Wf(t,n,i,r),o.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&Ub.enqueueReplaceState(o,o.state,null),Ec(t,r,o,a),Mc(),o.state=t.memoizedState),typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!0}else if(e===null){o=t.stateNode;var l=t.memoizedProps,s=nl(n,l);o.props=s;var c=o.context,u=n.contextType;i=rs,typeof u=="object"&&u!==null&&(i=vn(u));var d=n.getDerivedStateFromProps;u=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,u||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l||c!==i)&&Ov(t,o,r,i),Yo=!1;var h=t.memoizedState;o.state=h,Ec(t,r,o,a),Mc(),c=t.memoizedState,l||h!==c||Yo?(typeof d=="function"&&(Wf(t,n,d,r),c=t.memoizedState),(s=Yo||zv(t,n,s,r,h,c,i))?(u||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(t.flags|=4194308)):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=c),o.props=r,o.state=c,o.context=i,r=s):(typeof o.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Bb(e,t),i=t.memoizedProps,u=nl(n,i),o.props=u,d=t.pendingProps,h=o.context,c=n.contextType,s=rs,typeof c=="object"&&c!==null&&(s=vn(c)),l=n.getDerivedStateFromProps,(c=typeof l=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==d||h!==s)&&Ov(t,o,r,s),Yo=!1,h=t.memoizedState,o.state=h,Ec(t,r,o,a),Mc();var p=t.memoizedState;i!==d||h!==p||Yo||e!==null&&e.dependencies!==null&&Vh(e.dependencies)?(typeof l=="function"&&(Wf(t,n,l,r),p=t.memoizedState),(u=Yo||zv(t,n,u,r,h,p,s)||e!==null&&e.dependencies!==null&&Vh(e.dependencies))?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,p,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,p,s)),typeof o.componentDidUpdate=="function"&&(t.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),o.props=r,o.state=p,o.context=s,r=u):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),r=!1)}return o=r,ql(e,t),r=(t.flags&128)!==0,o||r?(o=t.stateNode,n=r&&typeof n.getDerivedStateFromError!="function"?null:o.render(),t.flags|=1,e!==null&&r?(t.child=el(t,e.child,null,a),t.child=el(t,null,n,a)):Zt(e,t,n,a),t.memoizedState=o.state,e=t.child):e=go(e,t,a),e}function Uv(e,t,n,r){return Wi(),t.flags|=256,Zt(e,t,n,r),t.child}var Xb={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Yb(e){return{baseLanes:e,cachePool:kw()}}function Fb(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Tr),e}function fk(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(kn.current&2)!==0),i&&(a=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ee){if(a?ni(t):ri(),(e=it)?(e=p2(e,Yr),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:si!==null?{id:_a,overflow:Da}:null,retryLane:536870912,hydrationErrors:null},n=xw(e),n.return=t,t.child=n,sn=t,it=null)):e=null,e===null)throw ci(t);return fg(e)?t.lanes=32:t.lanes=536870912,null}return o=r.children,r=r.fallback,a?(ri(),a=t.mode,o=Ed({mode:"hidden",children:o},a),r=qi(r,a,n,null),o.return=t,r.return=t,o.sibling=r,t.child=o,r=t.child,r.memoizedState=Yb(n),r.childLanes=Fb(e,i,n),t.memoizedState=Xb,Rc(null,r)):(ni(t),tg(t,o))}var l=e.memoizedState;if(l!==null){var s=l.dehydrated;if(s!==null)return UC(e,t,o,i,r,s,l,n)}return a?(ri(),a=r.fallback,o=t.mode,l=e.child,s=l.sibling,r=uo(l,{mode:"hidden",children:r.children}),r.subtreeFlags=l.subtreeFlags&1206910976,s!==null?a=uo(s,a):(a=qi(a,o,n,null),a.flags|=2),a.return=t,r.return=t,r.sibling=a,t.child=r,Rc(null,r),r=t.child,a=e.child.memoizedState,a===null?a=Yb(n):(o=a.cachePool,o!==null?(l=Pt._currentValue,o=o.parent!==l?{parent:l,pool:l}:o):o=kw(),a={baseLanes:a.baseLanes|n,cachePool:o}),r.memoizedState=a,r.childLanes=Fb(e,i,n),t.memoizedState=Xb,Rc(e.child,r)):(ni(t),n=e.child,e=n.sibling,n=uo(n,{mode:"visible",children:r.children}),n.return=t,n.sibling=null,e!==null&&(i=t.deletions,i===null?(t.deletions=[e],t.flags|=16):i.push(e)),t.child=n,t.memoizedState=null,n)}function tg(e,t){return t=Ed({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ed(e,t){return e=lr(22,e,null,t),e.lanes=0,e}function hh(e,t,n){return el(t,e.child,null,n),e=tg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function UC(e,t,n,r,a,o,i,l){if(n)return t.flags&256?(ni(t),t.flags&=-257,hh(e,t,l)):t.memoizedState!==null?(ri(),t.child=e.child,t.flags|=128,null):(ri(),o=a.fallback,i=t.mode,a=Ed({mode:"visible",children:a.children},i),o=qi(o,i,l,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,el(t,e.child,null,l),a=t.child,a.memoizedState=Yb(l),a.childLanes=Fb(e,r,l),t.memoizedState=Xb,Rc(null,a));if(ni(t),fg(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,r!==""&&(a=Error($(419)),a.stack="",a.digest=r,Uc({value:a,source:null,stack:null})),hh(e,t,l)}if(Xt||Zi(e,t,l,!1),r=(l&e.childLanes)!==0,Xt||r){if(ui.current!==null)return hh(e,t,l);if(r=tt,r!==null&&(a=X1(r,l),a!==0&&a!==i.retryLane))throw i.retryLane=a,ll(e,a),sr(r,e,a),eg;return mm(o)||ud(),hh(e,t,l)}return mm(o)?(t.flags|=192,t.child=e.child,null):(e=i.treeContext,it=Fr(o.nextSibling),sn=t,Ee=!0,Jo=null,Yr=!1,e!==null&&vw(t,e),t=tg(t,a.children),t.flags|=134221824,t)}function jv(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ah(e.return,t,n)}function Pv(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Qh(n)===null&&(t=e),e=e.sibling}return t}function dh(e,t,n,r,a,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=a,i.treeForkCount=o)}function Zf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function qb(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;r=r.children;var i=kn.current;if(t.flags&128)return Pc(t,i),null;var l=(i&2)!==0;if(l?(i=i&1|2,t.flags|=128):i&=1,Pc(t,i),a==="backwards"&&e!==null?(Zf(e),Zt(e,t,r,n),Zf(e)):Zt(e,t,r,n),r=Ee?Ic:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&jv(e,n,t);else if(e.tag===19)jv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=Pv(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Zf(t)),dh(t,!0,a,null,o,r);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Qh(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}dh(t,!0,n,null,o,r);break;case"together":dh(t,!1,null,null,void 0,r);break;case"independent":t.memoizedState=null;break;default:n=Pv(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),dh(t,!1,a,n,o,r)}return t.child}function Xv(e,t,n){var r=t.pendingProps;return Go(t,t.type,r.value),Zt(e,t,r.children,n),t.child}function go(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),di|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(Zi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error($(153));if(t.child!==null){for(e=t.child,n=uo(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=uo(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ng(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Vh(e)))}function jC(e,t,n){switch(t.tag){case 3:jh(t,t.stateNode.containerInfo),Go(t,Pt,e.memoizedState.cache),Wi();break;case 27:case 5:yb(t);break;case 4:jh(t,t.stateNode.containerInfo);break;case 10:Go(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Db(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return ni(t),t.flags|=128,null;r=Zi(e,t,n,!1);var a=t.child.childLanes;return r||(n&a)!==0?fk(e,t,n):(ni(t),e=go(e,t,n),e!==null?e.sibling:null)}ni(t);break;case 19:if(t.flags&128)return qb(e,t,n);if(a=(e.flags&128)!==0,r=(n&t.childLanes)!==0,r||(Zi(e,t,n,!1),r=(n&t.childLanes)!==0),a){if(r)return qb(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Pc(t,kn.current),r)break;return null;case 22:return t.lanes=0,pk(e,t,n,t.pendingProps);case 24:Go(t,Pt,e.memoizedState.cache)}return go(e,t,n)}function bk(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Xt=!0;else{if(!ng(e,n)&&(t.flags&128)===0)return Xt=!1,jC(e,t,n);Xt=(e.flags&131072)!==0}else Xt=!1,Ee&&(t.flags&1048576)!==0&&yw(t,Ic,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=ji(t.elementType),t.type=e,typeof e=="function")Lm(e)?(r=nl(e,r),t.tag=1,t=Iv(null,t,e,r,n)):(t.tag=0,t=Pb(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===wm){t.tag=11,t=Lv(null,t,e,r,n);break e}else if(a===km){t.tag=14,t=_v(null,t,e,r,n);break e}else if(a===Ba){t.tag=10,t.type=e,t=Xv(null,t,n);break e}}throw t=gb(e)||e,Error($(306,t,""))}}return t;case 0:return Pb(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=nl(r,t.pendingProps),Iv(e,t,r,a,n);case 3:e:{if(jh(t,t.stateNode.containerInfo),e===null)throw Error($(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Bb(e,t),Ec(t,r,null,n);var i=t.memoizedState;if(r=i.cache,Go(t,Pt,r),r!==o.cache&&zb(t,[Pt],n,!0),Mc(),r=i.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Uv(e,t,r,n);break e}else if(r!==a){a=Xr(Error($(424)),t),Uc(a),t=Uv(e,t,r,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,it=Fr(e.firstChild),sn=t,Ee=!0,Jo=null,Yr=!0,n=Nw(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(Wi(),r===a){t=go(e,t,n);break e}Zt(e,t,r,n)}t=t.child}return t;case 26:return ql(e,t),e===null?(n=m1(t.type,null,t.pendingProps,null))?t.memoizedState=n:Ee||(t.stateNode=a2(t.type,t.pendingProps,Qo.current,t)):t.memoizedState=m1(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return yb(t),e===null&&Ee&&(r=t.stateNode=f2(t.type,t.pendingProps,Qo.current),sn=t,Yr=!0,a=it,fi(t.type)?(gm=a,it=Fr(r.firstChild)):it=a),Zt(e,t,t.pendingProps.children,n),ql(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ee&&((a=r=it)&&(r=B8(r,t.type,t.pendingProps,Yr),r!==null?(t.stateNode=r,sn=t,it=Fr(r.firstChild),Yr=!1,a=!0):a=!1),a||ci(t)),yb(t),a=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,r=o.children,pm(a,o)?r=null:i!==null&&pm(a,i)&&(t.flags|=32),t.memoizedState!==null&&(a=Xm(e,t,RC,null,null,n),Ms._currentValue=a),ql(e,t),Zt(e,t,r,n),t.child;case 6:return e===null&&Ee&&((e=n=it)&&(n=L8(n,t.pendingProps,Yr),n!==null?(t.stateNode=n,sn=t,it=null,e=!0):e=!1),e||ci(t)),null;case 13:return fk(e,t,n);case 4:return jh(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=el(t,null,r,n):Zt(e,t,r,n),t.child;case 11:return Lv(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,ql(e,t),Zt(e,t,r,n),t.child;case 8:return Zt(e,t,t.pendingProps.children,n),t.child;case 12:return Zt(e,t,t.pendingProps.children,n),t.child;case 10:return Xv(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Qi(t),a=vn(a),r=r(a),t.flags|=1,Zt(e,t,r,n),t.child;case 14:return _v(e,t,t.type,t.pendingProps,n);case 15:return dk(e,t,t.type,t.pendingProps,n);case 19:return qb(e,t,n);case 31:return IC(e,t,n);case 22:return pk(e,t,n,t.pendingProps);case 24:return Qi(t),r=vn(Pt),e===null?(a=Hm(),a===null&&(a=tt,o=Dm(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Im(t),Go(t,Pt,a)):((e.lanes&n)!==0&&(Bb(e,t),Ec(t,null,null,n),Mc()),a=e.memoizedState,o=t.memoizedState,a.parent!==r?(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Go(t,Pt,r)):(r=o.cache,Go(t,Pt,r),r!==a.cache&&zb(t,[Pt],n,!0))),Zt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!=="auto"?t.flags|=e===null?18882560:18874368:Ee&&kd(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:ql(e,t),Zt(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error($(156,t.tag))}function lo(e){e.flags|=4}function Qf(e,t,n,r,a){var o;if((o=(e.mode&32)!==0)&&(o=n===null?y1(t,r):y1(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Yk())e.flags|=8192;else throw Gi=Wh,$m}else e.flags&=-16777217}function Yv(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!x2(t))if(Yk())e.flags|=8192;else throw Gi=Wh,$m}function ph(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?U1():536870912,e.lanes|=t,ws|=t)}function pc(e,t){if(!Ee)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ot(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags&1206910976,r|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function PC(e,t,n){var r=t.pendingProps;switch(_m(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ot(t),null;case 1:return ot(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ho(Pt),gs(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Yl(t)?lo(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Kf())),ot(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(lo(t),o!==null?(ot(t),Yv(t,o)):(ot(t),Qf(t,a,null,r,n))):o?o!==e.memoizedState?(lo(t),ot(t),Yv(t,o)):(ot(t),t.flags&=-16777217):(e=e.memoizedProps,e!==r&&lo(t),ot(t),Qf(t,a,e,r,n)),null;case 27:if(Ph(t),n=Qo.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&lo(t);else{if(!r){if(t.stateNode===null)throw Error($(166));return ot(t),t.subtreeFlags&=-33554433,null}e=Ha.current,Yl(t)?gv(t,e):(e=f2(a,r,n),t.stateNode=e,lo(t))}return ot(t),t.subtreeFlags&=-33554433,null;case 5:if(Ph(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&lo(t);else{if(!r){if(t.stateNode===null)throw Error($(166));return ot(t),t.subtreeFlags&=-33554433,null}if(o=Ha.current,Yl(t))gv(t,o);else{var i=qc(Qo.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof r.is=="string"?i.createElement("select",{is:r.is}):i.createElement("select"),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is=="string"?i.createElement(a,{is:r.is}):i.createElement(a)}}o[yn]=t,o[ur]=r;e:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=o;e:switch(Sn(o,a,r),a){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&lo(t)}}return ot(t),t.subtreeFlags&=-33554433,Qf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&lo(t);else{if(typeof r!="string"&&t.stateNode===null)throw Error($(166));if(e=Qo.current,Yl(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=sn,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[yn]=t,e=!!(e.nodeValue===n||r!==null&&r.suppressHydrationWarning===!0||n2(e.nodeValue,n)),e||ci(t,!0)}else e=qc(e).createTextNode(r),e[yn]=t,t.stateNode=e}return ot(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Yl(t),n!==null){if(e===null){if(!r)throw Error($(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(557));e[yn]=t}else Wi(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ot(t),e=!1}else n=Kf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(kr(t),t):(kr(t),null);if((t.flags&128)!==0)throw Error($(558))}return ot(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Yl(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error($(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error($(317));a[yn]=t}else Wi(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;ot(t),a=!1}else a=Kf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(kr(t),t):(kr(t),null)}return kr(t),(t.flags&128)!==0?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ph(t,t.updateQueue),ot(t),null);case 4:return gs(),e===null&&hg(t.stateNode.containerInfo),t.flags|=67108864,ot(t),null;case 10:return ho(t.type),ot(t),null;case 19:if(jm(t),r=t.memoizedState,r===null)return ot(t),null;if(a=(t.flags&128)!==0,o=r.rendering,o===null)if(a)pc(r,!1);else{if(Et!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(o=Qh(e),o!==null){for(t.flags|=128,pc(r,!1),e=o.updateQueue,t.updateQueue=e,ph(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)gw(n,e),n=n.sibling;return Pc(t,kn.current&1|2),Ee&&so(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Nr()>sd&&(t.flags|=128,a=!0,pc(r,!1),t.lanes=4194304)}else{if(!a)if(e=Qh(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,ph(t,e),pc(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!o.alternate&&!Ee)return ot(t),null}else 2*Nr()-r.renderingStartTime>sd&&n!==536870912&&(t.flags|=128,a=!0,pc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e!==null?e.sibling=o:t.child=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Nr(),e.sibling=null,o=kn.current,o=a?o&1|2:o&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!n||Ee?Pc(t,o):(n=o,lt(Tn,t),lt(kn,n),_n===null&&(_n=t)),Ee&&so(t,r.treeForkCount),e}return ot(t),null;case 22:case 23:return kr(t),Um(),r=t.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(t.flags|=8192):r&&(t.flags|=8192),r?(n&536870912)!==0&&(t.flags&128)===0&&(ot(t),t.subtreeFlags&6&&(t.flags|=8192)):ot(t),n=t.updateQueue,n!==null&&ph(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&wn(Ki),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ho(Pt),ot(t),null;case 25:return null;case 30:return t.flags|=33554432,ot(t),null}throw Error($(156,t.tag))}function XC(e,t){switch(_m(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ho(Pt),gs(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ph(t),null;case 31:if(t.memoizedState!==null){if(kr(t),t.alternate===null)throw Error($(340));Wi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(kr(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error($(340));Wi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return jm(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return gs(),null;case 10:return ho(t.type),null;case 22:case 23:return kr(t),Um(),e!==null&&wn(Ki),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ho(Pt),null;case 25:return null;default:return null}}function mk(e,t){switch(_m(t),t.tag){case 3:ho(Pt),gs();break;case 26:case 27:case 5:Ph(t);break;case 4:gs();break;case 31:t.memoizedState!==null&&kr(t);break;case 13:kr(t);break;case 19:jm(t);break;case 10:ho(t.type);break;case 22:case 23:kr(t),Um(),e!==null&&wn(Ki);break;case 24:ho(Pt)}}function ou(e,t){try{var n=t.updateQueue,r=n!==null?n.lastEffect:null;if(r!==null){var a=r.next;n=a;do{if((n.tag&e)===e){r=void 0;var o=n.create,i=n.inst;r=o(),i.destroy=r}n=n.next}while(n!==a)}}catch(l){We(t,t.return,l)}}function hi(e,t,n){try{var r=t.updateQueue,a=r!==null?r.lastEffect:null;if(a!==null){var o=a.next;r=o;do{if((r.tag&e)===e){var i=r.inst,l=i.destroy;if(l!==void 0){i.destroy=void 0,a=t;var s=n,c=l;try{c()}catch(u){We(a,s,u)}}}r=r.next}while(r!==o)}}catch(u){We(t,t.return,u)}}function gk(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Mw(t,n)}catch(r){We(e,e.return,r)}}}function xk(e,t,n){n.props=nl(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(r){We(e,t,r)}}function za(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var a=e.stateNode,o=fo(e.memoizedProps,a);(a.ref===null||a.ref.name!==o)&&(a.ref=s2(o)),r=a.ref;break;case 7:if(e.stateNode===null){var i=new Rr(e);cr(e.child,!1,z8,i,void 0,void 0),e.stateNode=i}r=e.stateNode;break;default:r=e.stateNode}typeof n=="function"?e.refCleanup=n(r):n.current=r}}catch(l){We(e,t,l)}}function xn(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r=="function")try{r()}catch(a){We(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){We(e,t,a)}else n.current=null}function rd(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)d2(e.stateNode,t[n])}function Fv(e){for(var t=e.return;t!==null&&(ag(t)&&d2(e.stateNode,t.stateNode),!rg(t));)t=t.return}function zc(e){for(var t=e.return;t!==null&&(ag(t)&&O8(e.stateNode,t.stateNode),!rg(t));)t=t.return}function rg(e){return e.tag===5||e.tag===3||e.tag===27}function ag(e){return e&&e.tag===7&&e.stateNode!==null}function Kb(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&r.focus();break e;case"img":n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(a){We(e,e.return,a)}}function Jf(e,t,n){try{var r=e.stateNode;p8(r,e.type,n,t),r[ur]=t}catch(a){We(e,e.return,a)}}function yk(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fi(e.type)||e.tag===4}function eb(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||yk(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fi(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Gb(e,t,n,r){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=La)),rd(e,r),$e=!0;else if(a!==4&&(a===27&&(rd(e,r),r=null,fi(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Gb(e,t,n,r),e=e.sibling;e!==null;)Gb(e,t,n,r),e=e.sibling}function ad(e,t,n,r){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),rd(e,r),$e=!0;else if(a!==4&&(a===27&&(rd(e,r),r=null,fi(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(ad(e,t,n,r),e=e.sibling;e!==null;)ad(e,t,n,r),e=e.sibling}function vk(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Sn(t,r,n),t[yn]=e,t[ur]=n}catch(o){We(e,e.return,o)}}var od=!1,Sr=null;function qv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(od=!0)}var Oa=null;function Kv(){var e=Oa;return Oa=null,e}var ir=0;function Bs(e,t,n,r,a){return ir=0,wk(e.child,t,n,r,a)}function wk(e,t,n,r,a){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(r!==null){var l=fm(i);r.push(l),l.view&&(o=!0)}else o||fm(i).view&&(o=!0);od=!0,o2(i,ir===0?t:t+"_"+ir,n),ir++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||wk(e.child,t,n,r,a)&&(o=!0));e=e.sibling}return o}function Ia(e,t){for(;e!==null;)e.tag===5?i2(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ia(e.child,t)),e=e.sibling}function zh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(zh(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error($(544));var n=t.name;t=vo(t.default,t.share),t!=="none"&&(Bs(e,n,t,null,!1)||Ia(e.child,!1))}e=e.sibling}}function Vb(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,a=fo(r,n),o=vo(r.default,n.paired?r.share:r.enter);o!=="none"?Bs(e,a,o,null,!1)?(zh(e),n.paired||t||ks(e,r.onEnter)):Ia(e.child,!1):zh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vb(e,t),e=e.sibling;else zh(e)}function Wb(e){if(Sr!==null&&Sr.size!==0){var t=Sr;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,r=n.name;if(r!=null&&r!=="auto"){var a=t.get(r);if(a!==void 0){var o=vo(n.default,n.share);if(o!=="none"&&(Bs(e,r,o,null,!1)?(o=e.stateNode,a.paired=o,o.paired=a,ks(e,n.onShare)):Ia(e.child,!1)),t.delete(r),t.size===0)break}}}Wb(e)}e=e.sibling}}}function Zb(e){if(e.tag===30){var t=e.memoizedProps,n=fo(t,e.stateNode),r=Sr!==null?Sr.get(n):void 0,a=vo(t.default,r!==void 0?t.share:t.exit);a!=="none"&&(Bs(e,n,a,null,!1)?r!==void 0?(a=e.stateNode,r.paired=a,a.paired=r,Sr.delete(n),ks(e,t.onShare)):ks(e,t.onExit):Ia(e.child,!1)),Sr!==null&&Wb(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Zb(e),e=e.sibling;else Sr!==null&&Wb(e)}function kk(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=fo(t,e.stateNode);t=vo(t.default,t.update),e.flags&=-5,t!=="none"&&Bs(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&kk(e);e=e.sibling}}function Qb(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ia(e.child,!1))}Qb(e)}e=e.sibling}}function Oh(e){if(e.tag===30)e.stateNode.paired=null,Ia(e.child,!1),Qb(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Oh(e),e=e.sibling;else Qb(e)}function Sk(e){for(e=e.child;e!==null;)e.tag===30?Ia(e.child,!1):(e.subtreeFlags&33554432)!==0&&Sk(e),e=e.sibling}function og(e,t,n,r,a,o,i){for(var l=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(o!==null&&ir<o.length){var c=o[ir],u=fm(s);(c.view||u.view)&&(l=!0);var d;if(d=(e.flags&4)===0)if(u.clip)d=!0;else{d=c.rect;var h=u.rect;d=d.y!==h.y||d.x!==h.x||d.height!==h.height||d.width!==h.width}d&&(e.flags|=4),u.abs?u=!c.abs:(c=c.rect,u=u.rect,u=c.height!==u.height||c.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&o2(s,ir===0?n:n+"_"+ir,a),l&&(e.flags&4)!==0||(Oa===null&&(Oa=[]),Oa.push(s,ir===0?r:r+"_"+ir,t.memoizedProps)),ir++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?e.flags|=t.flags&32:og(e,t.child,n,r,a,o,i)&&(l=!0));t=t.sibling}return l}function Tk(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,a=fo(n,r),o=vo(n.default,n.update);if(t){r=r.clones;var i=r===null?null:r.map(y8)}else i=e.memoizedState,e.memoizedState=null;r=e;var l=e.child;ir=0,a=og(r,l,a,a,o,i,!1),(e.flags&4)!==0&&a&&(t||ks(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Tk(e,t);e=e.sibling}}var an=!1,qe=!1,Ea=!1,tb=!1,Gv=typeof WeakSet=="function"?WeakSet:Set,on=null,Ca=!1,wc=!1,id=!1,Jb=!1;function YC(e,t,n){if(e=e.containerInfo,hm=Es,e=cw(e),zm(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var a=r.getSelection&&r.getSelection();if(a&&a.rangeCount!==0){r=a.anchorNode;var o=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{r.nodeType,i.nodeType}catch{r=null;break e}var l=0,s=-1,c=-1,u=0,d=0,h=e,p=null;t:for(;;){for(var b;h!==r||o!==0&&h.nodeType!==3||(s=l+o),h!==i||a!==0&&h.nodeType!==3||(c=l+a),h.nodeType===3&&(l+=h.nodeValue.length),(b=h.firstChild)!==null;)p=h,h=b;for(;;){if(h===e)break t;if(p===r&&++u===o&&(s=l),p===i&&++d===a&&(c=l),(b=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=b}r=s===-1||c===-1?null:{start:s,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(dm={focusedElem:e,selectionRange:r},Es=!1,n=(n&335544064)===n,on=t,t=n?9270:1024;on!==null;){if(e=on,n&&(r=e.deletions,r!==null))for(o=0;o<r.length;o++)n&&Zb(r[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&qv(e),fh(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Zb(r),fh(n);continue}else if(r!==null&&r.memoizedState!==null){n&&qv(e),fh(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,on=r):(n&&kk(e),fh(n))}}Sr=null}function fh(e){for(;on!==null;){var t=on,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var i=nl(t.type,a);n=o.getSnapshotBeforeUpdate(i,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(l){We(t,t.return,l)}}break;case 3:if((a&1024)!==0){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)bm(r);else if(n===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":bm(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=fo(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=vo(a.default,a.update),a!=="none"&&Bs(r,n,a,r.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error($(163))}if(r=t.sibling,r!==null){r.return=t.return,on=r;break}on=t.return}}function Nk(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Ra(e,n),r&4&&ou(5,n);break;case 1:if(Ra(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(i){We(n,n.return,i)}else{var a=nl(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(i){We(n,n.return,i)}}r&64&&gk(n),r&512&&za(n,n.return);break;case 3:if(Ra(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Mw(e,t)}catch(i){We(n,n.return,i)}}break;case 27:t===null&&r&4&&vk(n);case 26:case 5:Ra(e,n),t===null&&r&4&&Kb(n),r&512&&za(n,n.return);break;case 12:Ra(e,n);break;case 31:Ra(e,n),r&4&&Ck(e,n);break;case 13:Ra(e,n),r&4&&Rk(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=n8.bind(null,n),_8(e,n))));break;case 22:if(r=n.memoizedState!==null||an,!r){var o=t!==null&&t.memoizedState!==null||qe;t=an,a=qe,an=r,(qe=o)&&!a?(r=2,(n.subtreeFlags&8772)!==0&&(r|=1),ua(e,n,r)):Ra(e,n),an=t,qe=a}break;case 30:Ra(e,n),r&512&&za(n,n.return);break;case 7:r&512&&za(n,n.return);default:Ra(e,n)}}function em(e,t){for(e=e.child;e!==null;)Ak(e,t),e=e.sibling}function Ak(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var a=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;a.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(s){We(e,e.return,s)}tm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,$e=!0}catch(s){We(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?u1(l,!0):u1(e.stateNode,!1)}catch(s){We(e,e.return,s)}break;case 22:case 23:e.memoizedState===null&&em(e,t);break;default:em(e,t)}}function tm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:Ak(n,r);break e;case 22:n.memoizedState===null&&tm(n,r);break e;default:tm(n,r)}}e=e.sibling}}function Mk(e){var t=e.alternate;t!==null&&(e.alternate=null,Mk(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&md(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ft=null,ar=!1;function ca(e,t,n){for(n=n.child;n!==null;)Ek(e,t,n),n=n.sibling}function Ek(e,t,n){if(Ar&&typeof Ar.onCommitFiberUnmount=="function")try{Ar.onCommitFiberUnmount(Qc,n)}catch{}switch(n.tag){case 26:qe||xn(n,t),ca(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!qe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:qe||xn(n,t),zc(n);var r=ft,a=ar;fi(n.type)&&(ft=n.stateNode,ar=!1),ca(e,t,n),b2(n.stateNode,n.type,n.memoizedProps),ft=r,ar=a;break;case 5:qe||xn(n,t),zc(n);case 6:if(n.tag===6&&zc(n),r=ft,a=ar,ft=null,ca(e,t,n),ft=r,ar=a,ft!==null)if(ar)try{(ft.nodeType===9?ft.body:ft.nodeName==="HTML"?ft.ownerDocument.body:ft).removeChild(n.stateNode),$e=!0}catch(o){We(n,t,o)}else try{ft.removeChild(n.stateNode),$e=!0}catch(o){We(n,t,o)}break;case 18:ft!==null&&(ar?(e=ft,c1(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Cs(e)):c1(ft,n.stateNode));break;case 4:r=ft,a=ar,ft=n.stateNode.containerInfo,ar=!0,ca(e,t,n),ft=r,ar=a;break;case 0:case 11:case 14:case 15:hi(2,n,t),qe||hi(4,n,t),ca(e,t,n);break;case 1:qe||(xn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"&&xk(n,t,r)),ca(e,t,n);break;case 21:ca(e,t,n);break;case 22:qe=(r=qe)||n.memoizedState!==null,ca(e,t,n),qe=r;break;case 30:xn(n,t),ca(e,t,n);break;case 7:qe||xn(n,t),ca(e,t,n);break;default:ca(e,t,n)}}function Ck(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Cs(e)}catch(n){We(t,t.return,n)}}}function Rk(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Cs(e)}catch(n){We(t,t.return,n)}}function FC(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Gv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Gv),t;default:throw Error($(435,e.tag))}}function bh(e,t){var n=FC(e);t.forEach(function(r){if(!n.has(r)){n.add(r);var a=r8.bind(null,e,r);r.then(a,a)}})}function qn(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],i=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(fi(s.type)){ft=s.stateNode,ar=!1;break e}break;case 5:ft=s.stateNode,ar=!1;break e;case 3:case 4:ft=s.stateNode.containerInfo,ar=!0;break e}s=s.return}if(ft===null)throw Error($(160));Ek(i,l,o),ft=null,ar=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)zk(t,e,n),t=t.sibling}var ha=null;function zk(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var o=0;o<r.length;o++){var i=r[o];i.ref.impl=i.nextImpl}qn(t,e,n),Kn(e),a&4&&(hi(3,e,e.return),ou(3,e),hi(5,e,e.return));break;case 1:qn(t,e,n),Kn(e),a&512&&(qe||r===null||xn(r,r.return)),a&64&&an&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=ha,qn(t,e,n),Kn(e),a&512&&(qe||r===null||xn(r,r.return)),a&4)if(a=r!==null?r.memoizedState:null,n=e.memoizedState,r===null)if(n===null)if(e.stateNode===null)if(an)e.stateNode=a2(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case"title":r=a.getElementsByTagName("title")[0],(!r||r[tu]||r[yn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector("head > title"))),Sn(r,t,n),r[yn]=e,ln(r),t=r;break e;case"link":if(o=x1("link","href",a).get(t+(n.href||""))){for(i=0;i<o.length;i++)if(r=o[i],r.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&r.getAttribute("rel")===(n.rel==null?null:n.rel)&&r.getAttribute("title")===(n.title==null?null:n.title)&&r.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break t}}r=a.createElement(t),Sn(r,t,n),a.head.appendChild(r);break;case"meta":if(o=x1("meta","content",a).get(t+(n.content||""))){for(i=0;i<o.length;i++)if(r=o[i],r.getAttribute("content")===(n.content==null?null:""+n.content)&&r.getAttribute("name")===(n.name==null?null:n.name)&&r.getAttribute("property")===(n.property==null?null:n.property)&&r.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break t}}r=a.createElement(t),Sn(r,t,n),a.head.appendChild(r);break;default:throw Error($(468,t))}r[yn]=e,ln(r),t=r}e.stateNode=t}else an||xm(o,e.type,e.stateNode);else e.stateNode=g1(o,n,e.memoizedProps);else a!==n?(a===null?(t=r.stateNode,t===null||qe||t.parentNode.removeChild(t)):a.count--,n===null?an||xm(o,e.type,e.stateNode):g1(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Jf(e,e.memoizedProps,r.memoizedProps);break;case 27:qn(t,e,n),Kn(e),a&512&&(qe||r===null||xn(r,r.return)),r!==null&&a&4&&Jf(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=Ea,Ea=!1,qn(t,e,n),Ea=o,Kn(e),a&512&&(qe||r===null||xn(r,r.return)),e.flags&32){t=e.stateNode;try{ys(t,""),$e=!0}catch(u){We(e,e.return,u)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Jf(e,t,r!==null?r.memoizedProps:t)),a&1024&&(tb=!0);break;case 6:if(qn(t,e,n),Kn(e),a&4){if(e.stateNode===null)throw Error($(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,$e=!0}catch(u){We(e,e.return,u)}}break;case 3:if($e=!1,Dh=null,o=ha,ha=Kc(t.containerInfo),qn(t,e,n),ha=o,Kn(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Cs(t.containerInfo)}catch(u){We(e,e.return,u)}tb&&(tb=!1,Ok(e)),$e=!1;break;case 4:a=Ea,Ea=an,r=ev(),o=ha,ha=Kc(e.stateNode.containerInfo),qn(t,e,n),Kn(e),ha=o,$e&&wc&&(id=!0),$e=r,Ea=a;break;case 12:qn(t,e,n),Kn(e);break;case 31:qn(t,e,n),Kn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bh(e,t)));break;case 13:qn(t,e,n),Kn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Cd=Nr()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bh(e,t)));break;case 22:o=e.memoizedState!==null,i=r!==null&&r.memoizedState!==null;var l=an,s=qe,c=Ea;an=l||o,Ea=c||o,qe=s||i,qn(t,e,n),qe=s,Ea=c,an=l,Kn(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||i||an||qe||(t=i||qe,n=an,r=qe,an=o||an,qe=t,Po(e,2),an=n,qe=r),!o&&Ea||em(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,bh(e,n))));break;case 19:qn(t,e,n),Kn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bh(e,t)));break;case 30:a&512&&(qe||r===null||xn(r,r.return)),a=ev(),o=wc,i=(n&335544064)===n,l=e.memoizedProps,wc=i&&vo(l.default,l.update)!=="none",qn(t,e,n),Kn(e),i&&r!==null&&$e&&(e.flags|=4),wc=o,$e=a;break;case 21:break;case 7:a&512&&(qe||r===null||xn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:qn(t,e,n),Kn(e)}}function Kn(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(yk(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(ag(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(rg(a))break;a=a.return}var i=r;if(n==null)throw Error($(160));switch(n.tag){case 27:var l=n.stateNode,s=eb(e);ad(e,s,l,i);break;case 5:var c=n.stateNode;n.flags&32&&(ys(c,""),n.flags&=-33);var u=eb(e);ad(e,u,c,i);break;case 3:case 4:var d=n.stateNode.containerInfo,h=eb(e);Gb(e,h,d,i);break;default:throw Error($(161))}}catch(p){We(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Ok(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Ok(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Es=!0,t.reset(),Es=!1),e=e.sibling}}function Fl(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Bk(t,e),t=t.sibling;else Tk(t,!1)}function Bk(e,t){var n=e.alternate;if(n===null)Vb(e,!1);else switch(e.tag){case 3:if(Jb=Ca=!1,Kv(),Fl(t,e),!Ca&&!id){if(e=Oa,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var a=e[r+1];i2(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Jb=!0}Oa=null;break;case 5:Fl(t,e);break;case 4:r=Ca,Ca=!1,Fl(t,e),Ca&&(id=!0),Ca=r;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Vb(e,!1):Fl(t,e));break;case 30:r=Ca,a=Kv(),Ca=!1,Fl(t,e),Ca&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=fo(o,i),i=fo(n.memoizedProps,i);var l=vo(o.default,o.update);l==="none"?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,ir=0,t=og(e,n,t,i,l,o,!0),ir!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(ks(e,e.memoizedProps.onUpdate),Oa=a):a!==null&&(a.push.apply(a,Oa),Oa=a),Ca=(e.flags&32)!==0?!0:r;break;default:Fl(t,e)}}function Ra(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Nk(e,t.alternate,t),t=t.sibling}function Po(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:hi(4,n,n.return),Po(n,r);break;case 1:xn(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&xk(n,n.return,a),Po(n,r);break;case 27:(r&2)!==0&&b2(n.stateNode,n.type,n.memoizedProps);case 5:xn(n,n.return),n.tag!==5&&n.tag!==27||zc(n),Po(n,r);break;case 6:zc(n);break;case 26:xn(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||qe||a.parentNode.removeChild(a),Po(n,r);break;case 22:n.memoizedState===null&&Po(n,r);break;case 30:xn(n,n.return),Po(n,r);break;case 7:xn(n,n.return);default:Po(n,r)}e=e.sibling}}function ua(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var r=t.alternate,a=e,o=t,i=o.flags,l=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:ua(a,o,n),ou(4,o);break;case 1:if(ua(a,o,n),r=o,a=r.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(u){We(r,r.return,u)}if(r=o,a=r.updateQueue,a!==null){var s=r.stateNode;try{var c=a.shared.hiddenCallbacks;if(c!==null)for(a.shared.hiddenCallbacks=null,a=0;a<c.length;a++)Aw(c[a],s)}catch(u){We(r,r.return,u)}}l&&i&64&&gk(o),za(o,o.return);break;case 27:(n&2)!==0&&vk(o);case 5:o.tag!==5&&o.tag!==27||Fv(o),ua(a,o,n),l&&r===null&&i&4&&Kb(o),za(o,o.return);break;case 6:Fv(o);break;case 26:s=o.stateNode,o.memoizedState!==null||s===null||an||xm(Kc(s.ownerDocument),o.type,s),ua(a,o,n),l&&r===null&&i&4&&Kb(o),za(o,o.return);break;case 12:ua(a,o,n);break;case 31:ua(a,o,n),l&&i&4&&Ck(a,o);break;case 13:ua(a,o,n),l&&i&4&&Rk(a,o);break;case 22:o.memoizedState===null&&ua(a,o,n),za(o,o.return);break;case 30:ua(a,o,n),za(o,o.return);break;case 7:za(o,o.return);default:ua(a,o,n)}t=t.sibling}}function ig(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&ru(n))}function lg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&ru(e))}function $r(e,t,n,r){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)Lk(e,t,n,r),t=t.sibling;else a&&Sk(t)}function Lk(e,t,n,r){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Oh(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:$r(e,t,n,r),o&2048&&ou(9,t);break;case 1:$r(e,t,n,r);break;case 3:$r(e,t,n,r),a&&Jb&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,t.alternate!==null&&(o=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==o&&(t.refCount++,o!=null&&ru(o)));break;case 12:if(o&2048){$r(e,t,n,r),o=t.stateNode;try{var i=t.memoizedProps,l=i.id,s=i.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(c){We(t,t.return,c)}}else $r(e,t,n,r);break;case 31:$r(e,t,n,r);break;case 13:$r(e,t,n,r);break;case 23:break;case 22:i=t.stateNode,l=t.alternate,t.memoizedState!==null?(a&&l!==null&&l.memoizedState===null&&Oh(l),i._visibility&2?$r(e,t,n,r):Oc(e,t)):(a&&l!==null&&l.memoizedState!==null&&Oh(t),i._visibility&2?$r(e,t,n,r):(i._visibility|=2,Kl(e,t,n,r,(t.subtreeFlags&10256)!==0||!1))),o&2048&&ig(l,t);break;case 24:$r(e,t,n,r),o&2048&&lg(t.alternate,t);break;case 30:a&&(o=t.alternate,o!==null&&(Ia(o.child,!0),Ia(t.child,!0))),$r(e,t,n,r);break;default:$r(e,t,n,r)}}function Kl(e,t,n,r,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var o=e,i=t,l=n,s=r,c=i.flags;switch(i.tag){case 0:case 11:case 15:Kl(o,i,l,s,a),ou(8,i);break;case 23:break;case 22:var u=i.stateNode;i.memoizedState!==null?u._visibility&2?Kl(o,i,l,s,a):Oc(o,i):(u._visibility|=2,Kl(o,i,l,s,a)),a&&c&2048&&ig(i.alternate,i);break;case 24:Kl(o,i,l,s,a),a&&c&2048&&lg(i.alternate,i);break;default:Kl(o,i,l,s,a)}t=t.sibling}}function Oc(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,a=r.flags;switch(r.tag){case 22:Oc(n,r),a&2048&&ig(r.alternate,r);break;case 24:Oc(n,r),a&2048&&lg(r.alternate,r);break;default:Oc(n,r)}t=t.sibling}}var Pi=8192;function Ii(e,t,n){if(e.subtreeFlags&Pi)for(e=e.child;e!==null;)_k(e,t,n),e=e.sibling}function _k(e,t,n){switch(e.tag){case 26:Ii(e,t,n),e.flags&Pi&&(e.memoizedState!==null?V8(n,ha,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&v1(n,e)));break;case 5:Ii(e,t,n),e.flags&Pi&&(e=e.stateNode,(t&335544128)===t&&v1(n,e));break;case 3:case 4:var r=ha;ha=Kc(e.stateNode.containerInfo),Ii(e,t,n),ha=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Pi,Pi=16777216,Ii(e,t,n),Pi=r):Ii(e,t,n));break;case 30:if((e.flags&Pi)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var a=e.stateNode;a.paired=null,Sr===null&&(Sr=new Map),Sr.set(r,a)}Ii(e,t,n);break;default:Ii(e,t,n)}}function Dk(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function fc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];on=r,$k(r,e)}Dk(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Hk(e),e=e.sibling}function Hk(e){switch(e.tag){case 0:case 11:case 15:fc(e),e.flags&2048&&hi(9,e,e.return);break;case 3:fc(e);break;case 12:fc(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Bh(e)):fc(e);break;default:fc(e)}}function Bh(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];on=r,$k(r,e)}Dk(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:hi(8,t,t.return),Bh(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Bh(t));break;default:Bh(t)}e=e.sibling}}function $k(e,t){for(;on!==null;){var n=on;switch(n.tag){case 0:case 11:case 15:hi(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:ru(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,on=r;else e:for(n=e;on!==null;){r=on;var a=r.sibling,o=r.return;if(Mk(r),r===n){on=null;break e}if(a!==null){a.return=o,on=a;break e}on=o}}}var qC={getCacheForType:function(e){var t=vn(Pt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return vn(Pt).controller.signal}},KC=typeof WeakMap=="function"?WeakMap:Map,Pe=0,tt=null,Oe=null,Le=0,Ge=0,vr=null,Vo=!1,Ls=!1,sg=!1,xo=0,Et=0,di=0,Vi=0,ld=0,Tr=0,ws=0,Bc=null,or=null,nm=!1,Cd=0,Ik=0,sd=1/0,cd=null,ai=null,yt=0,pa=null,rl=null,$a=0,rm=0,am=null,Uk=null,fs=null,bs=null,ms=null,Lc=0,Lh=null;function Er(){return(Pe&2)!==0&&Le!==0?Le&-Le:me.T!==null?ug():Y1()}function jk(){if(Tr===0)if((Le&536870912)===0||Ee){var e=nh;nh<<=1,(nh&3932160)===0&&(nh=262144),Tr=e}else Tr=536870912;return e=Tn.current,e!==null&&(e.flags|=32),Tr}function ks(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=s2(fo(e.memoizedProps,n))),bs===null&&(bs=[]),bs.push(t.bind(null,r))}}function sr(e,t,n){(e===tt&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)&&(Ss(e,0),Wo(e,Le,Tr,!1)),eu(e,n),((Pe&2)===0||e!==tt)&&(e===tt&&((Pe&2)===0&&(Vi|=n),Et===4&&Wo(e,Le,Tr,!1)),ja(e))}function Pk(e,t,n){if((Pe&6)!==0)throw Error($(327));var r=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Jc(e,t),a=r?WC(e,t):nb(e,t,!0),o=r;do{if(a===0){Ls&&!r&&Wo(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!GC(n)){a=nb(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;e:{var l=e;a=Bc;var s=l.current.memoizedState.isDehydrated;if(s&&(Ss(l,i).flags|=256),i=nb(l,i,!1),i!==2&&i!==6){if(sg&&!s){l.errorRecoveryDisabledLanes|=o,Vi|=o,a=4;break e}o=or,or=a,o!==null&&(or===null?or=o:or.push.apply(or,o))}a=i}if(o=!1,a!==2)continue}}if(a===1){Ss(e,0),Wo(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error($(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Wo(r,t,Tr,!Vo);break e;case 2:or=null;break;case 3:case 5:break;default:throw Error($(329))}if((t&62914560)===t&&(a=Cd+300-Nr(),10<a)){if(Wo(r,t,Tr,!Vo),bd(r,0,!0)!==0)break e;$a=t,r.timeoutHandle=dg(Vv.bind(null,r,n,or,cd,nm,t,Tr,Vi,ws,Vo,o,"Throttled",-0,0),a);break e}Vv(r,n,or,cd,nm,t,Tr,Vi,ws,Vo,o,null,-0,0)}}break}while(!0);ja(e)}function Vv(e,t,n,r,a,o,i,l,s,c,u,d,h,p){e.timeoutHandle=-1;var b=t.subtreeFlags,x=(o&335544064)===o;if(d=null,(x||b&8192||(b&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:La},Sr=null,_k(t,o,d),x&&(b=d,x=e.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(b.count++,b.waitingForViewTransition=!0,b=Gc.bind(b),x.finished.then(b,b))),b=(o&62914560)===o?Cd-Nr():(o&4194048)===o?Ik-Nr():0,b=W8(d,b),b!==null)){$a=o,e.cancelPendingCommit=b(Zv.bind(null,e,t,o,n,r,a,i,l,s,c,u,d,null,h,p)),Wo(e,o,i,!c);return}Zv(e,t,o,n,r,a,i,l,s,c,u,d)}function GC(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!Cr(o(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Wo(e,t,n,r){t=I1(e,t),t&=~ld,t&=~Vi,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var a=t;0<a;){var o=31-Mr(a),i=1<<o;r[o]=-1,a&=~i}n!==0&&j1(e,n,t)}function Rd(){return(Pe&6)===0?(iu(0,!1),!1):!0}function cg(){if(Oe!==null){if(Ge===0)var e=Oe.return;else e=Oe,co=sl=null,qm(e),hs=null,jc=0,e=Oe;for(;e!==null;)mk(e.alternate,e),e=e.return;Oe=null}}function Ss(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,m8(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),$a=0,cg(),tt=e,Oe=n=uo(e.current,null),Le=t,Ge=0,vr=null,Vo=!1,Ls=Jc(e,t),sg=!1,ws=Tr=ld=Vi=di=Et=0,or=Bc=null,nm=!1,xo=I1(e,t),vd(),n}function Xk(e,t){Ne=null,me.H=td,t===Os||t===Sd?(t=kv(),Ge=3):t===$m?(t=kv(),Ge=4):Ge=t===eg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,vr=t,Oe===null&&(Et=1,nd(e,Xr(t,e.current)))}function Yk(){var e=Tn.current;return e===null?!0:(Le&4194048)===Le?_n===null:(Le&62914560)===Le||(Le&536870912)!==0?e===_n:!1}function Fk(){var e=me.H;return me.H=td,e===null?td:e}function qk(){var e=me.A;return me.A=qC,e}function ud(){Et=4,Vo||(Le&4194048)!==Le&&Tn.current!==null||(Ls=!0),(di&134217727)===0&&(Vi&134217727)===0||tt===null||Wo(tt,Le,Tr,!1)}function nb(e,t,n){var r=Pe;Pe|=2;var a=Fk(),o=qk();(tt!==e||Le!==t)&&(cd=null,Ss(e,t)),t=!1;var i=Et;e:do try{if(Ge!==0&&Oe!==null){var l=Oe,s=vr;switch(Ge){case 8:cg(),i=6;break e;case 3:case 2:case 9:case 6:Tn.current===null&&(t=!0);var c=Ge;if(Ge=0,vr=null,is(e,l,s,c),n&&Ls){i=0;break e}break;default:c=Ge,Ge=0,vr=null,is(e,l,s,c)}}VC(),i=Et;break}catch(u){Xk(e,u)}while(!0);return t&&e.shellSuspendCounter++,co=sl=null,Pe=r,me.H=a,me.A=o,Oe===null&&(tt=null,Le=0,vd()),i}function VC(){for(;Oe!==null;)Kk(Oe)}function WC(e,t){var n=Pe;Pe|=2;var r=Fk(),a=qk();tt!==e||Le!==t?(cd=null,sd=Nr()+500,Ss(e,t)):Ls=Jc(e,t);e:do try{if(Ge!==0&&Oe!==null){t=Oe;var o=vr;t:switch(Ge){case 1:Ge=0,vr=null,is(e,t,o,1);break;case 2:case 9:if(wv(o)){Ge=0,vr=null,Wv(t);break}t=function(){Ge!==2&&Ge!==9||tt!==e||(Ge=7),ja(e)},o.then(t,t);break e;case 3:Ge=7;break e;case 4:Ge=5;break e;case 7:wv(o)?(Ge=0,vr=null,Wv(t)):(Ge=0,vr=null,is(e,t,o,7));break;case 5:var i=null;switch(Oe.tag){case 26:i=Oe.memoizedState;case 5:case 27:var l=Oe;if(i?x2(i):l.stateNode.complete){Ge=0,vr=null;var s=l.sibling;if(s!==null)Oe=s;else{var c=l.return;c!==null?(Oe=c,zd(c)):Oe=null}break t}}Ge=0,vr=null,is(e,t,o,5);break;case 6:Ge=0,vr=null,is(e,t,o,6);break;case 8:cg(),Et=6;break e;default:throw Error($(462))}}ZC();break}catch(u){Xk(e,u)}while(!0);return co=sl=null,me.H=r,me.A=a,Pe=n,Oe!==null?0:(tt=null,Le=0,vd(),Et)}function ZC(){for(;Oe!==null&&!f3();)Kk(Oe)}function Kk(e){var t=bk(e.alternate,e,xo);e.memoizedProps=e.pendingProps,t===null?zd(e):Oe=t}function Wv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=$v(n,t,t.pendingProps,t.type,void 0,Le);break;case 11:t=$v(n,t,t.pendingProps,t.type.render,t.ref,Le);break;case 5:qm(t);var r=t;r===sn&&(Ee?(Gh(r),r.tag===5&&r.stateNode!=null&&(it=r.stateNode)):(Gh(r),Ee=!0));default:mk(n,t),t=Oe=gw(t,xo),t=bk(n,t,xo)}e.memoizedProps=e.pendingProps,t===null?zd(e):Oe=t}function is(e,t,n,r){co=sl=null,qm(t),hs=null,jc=0;var a=t.return;try{if($C(e,a,t,n,Le)){Et=1,nd(e,Xr(n,e.current)),Oe=null;return}}catch(o){if(a!==null)throw Oe=a,o;Et=1,nd(e,Xr(n,e.current)),Oe=null;return}t.flags&32768?(Ee||r===1?e=!0:Ls||(Le&536870912)!==0?e=!1:(Vo=e=!0,(r===2||r===9||r===3||r===6)&&(r=Tn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Gk(t,e)):zd(t)}function zd(e){var t=e;do{if((t.flags&32768)!==0){Gk(t,Vo);return}e=t.return;var n=PC(t.alternate,t,xo);if(n!==null){Oe=n;return}if(t=t.sibling,t!==null){Oe=t;return}Oe=t=e}while(t!==null);Et===0&&(Et=5)}function Gk(e,t){do{var n=XC(e.alternate,e);if(n!==null){n.flags&=32767,Oe=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Oe=e;return}Oe=e=n}while(e!==null);Et=6,Oe=null}function Zv(e,t,n,r,a,o,i,l,s,c,u,d){e.cancelPendingCommit=null;do Od();while(yt!==0);if((Pe&6)!==0)throw Error($(327));if(t!==null){if(t===e.current)throw Error($(177));e===tt&&(Oe=tt=null,Le=0),rl=t,pa=e,$a=n,am=a,Uk=r,QC(e,t,n,i,l,s,d)}}function QC(e,t,n,r,a,o,i){var l=t.lanes|t.childLanes;if(rm=l,l|=Om,T3(e,n,l,r,a,o),bs=null,(n&335544064)===n?(ms=AC(e),r=10262):(ms=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,a8(Xh,function(){return sm(),null})):(e.callbackNode=null,e.callbackPriority=0),od=!1,r=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||r){r=me.T,me.T=null,a=Xe.p,Xe.p=2,o=Pe,Pe|=4;try{YC(e,t,n)}finally{Pe=o,Xe.p=a,me.T=r}}yt=1,od?fs=k8(i,e.containerInfo,ms,om,im,e8,lm,sm,JC,null,null):(om(),im(),lm())}function JC(e){if(yt!==0){var t=pa.onRecoverableError;t(e,{componentStack:null})}}function e8(){yt===3&&(yt=0,Bk(rl,pa),yt=4)}function om(){if(yt===1){yt=0;var e=pa,t=rl,n=$a,r=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||r){r=me.T,me.T=null;var a=Xe.p;Xe.p=2;var o=Pe;Pe|=4;try{wc=id=!1,zk(t,e,n),n=dm;var i=cw(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&sw(l.ownerDocument.documentElement,l)){if(s!==null&&zm(l)){var c=s.start,u=s.end;if(u===void 0&&(u=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(u,l.value.length);else{var d=l.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var p=h.getSelection(),b=l.textContent.length,x=Math.min(s.start,b),y=s.end===void 0?x:Math.min(s.end,b);!p.extend&&x>y&&(i=y,y=x,x=i);var f=pv(l,x),g=pv(l,y);if(f&&g&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var m=d.createRange();m.setStart(f.node,f.offset),p.removeAllRanges(),x>y?(p.addRange(m),p.extend(g.node,g.offset)):(m.setEnd(g.node,g.offset),p.addRange(m))}}}}for(d=[],p=l;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<d.length;l++){var v=d[l];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}Es=!!hm,dm=hm=null}finally{Pe=o,Xe.p=a,me.T=r}}e.current=t,yt=2}}function im(){if(yt===2){yt=0;var e=pa,t=rl,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=me.T,me.T=null;var r=Xe.p;Xe.p=2;var a=Pe;Pe|=4;try{Nk(e,t.alternate,t)}finally{Pe=a,Xe.p=r,me.T=n}}yt=3}}function lm(){if(yt===4||yt===3){yt=0;var e=fs;fs=null,b3();var t=pa,n=rl,r=$a,a=Uk,o=(r&335544064)===r?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?yt=5:(yt=0,rl=pa=null,Vk(t,t.pendingLanes)),o=t.pendingLanes,o===0&&(ai=null),Nm(r),n=n.stateNode,Ar&&typeof Ar.onCommitFiberRoot=="function")try{Ar.onCommitFiberRoot(Qc,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=me.T,o=Xe.p,Xe.p=2,me.T=null;try{for(var i=t.onRecoverableError,l=0;l<a.length;l++){var s=a[l];i(s.value,{componentStack:s.stack})}}finally{me.T=n,Xe.p=o}}if(a=bs,i=ms,ms=null,a!==null&&(bs=null,i===null&&(i=[]),e!==null))for(s=0;s<a.length;s++)n=(0,a[s])(i),n!==void 0&&e.finished.finally(n);($a&3)!==0&&Od(),ja(t),o=t.pendingLanes,(r&261930)!==0&&(o&42)!==0?t===Lh?Lc++:(Lc=0,Lh=t):(Lc=0,Lh=null),iu(0,!1)}}function Vk(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,ru(t)))}function Od(){return fs!==null&&(fs.skipTransition(),fs=null),om(),im(),lm(),sm()}function sm(){if(yt!==5)return!1;var e=pa,t=rm;rm=0;var n=Nm($a),r=me.T,a=Xe.p;try{Xe.p=32>n?32:n,me.T=null,n=am,am=null;var o=pa,i=$a;if(yt=0,rl=pa=null,$a=0,(Pe&6)!==0)throw Error($(331));var l=Pe;if(Pe|=4,Hk(o.current),Lk(o,o.current,i,n),Pe=l,iu(0,!1),Ar&&typeof Ar.onPostCommitFiberRoot=="function")try{Ar.onPostCommitFiberRoot(Qc,o)}catch{}return!0}finally{Xe.p=a,me.T=r,Vk(e,t)}}function Qv(e,t,n){t=Xr(n,t),t=jb(e.stateNode,t,2),e=ti(e,t,2),e!==null&&(eu(e,2),ja(e))}function We(e,t,n){if(e.tag===3)Qv(e,e,n);else for(;t!==null;){if(t.tag===3){Qv(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ai===null||!ai.has(r))){e=Xr(n,e),n=uk(2),r=ti(t,n,2),r!==null&&(hk(n,r,t,e),eu(r,2),ja(r));break}}t=t.return}}function rb(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new KC;var a=new Set;r.set(t,a)}else a=r.get(t),a===void 0&&(a=new Set,r.set(t,a));a.has(n)||(sg=!0,a.add(n),e=t8.bind(null,e,t,n),t.then(e,e))}function t8(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,tt===e&&(Le&n)===n&&((Et===4||Et===3&&(Le&62914560)===Le&&300>Nr()-Cd)&&(Pe&2)===0?Ss(e,0):ld|=n,ws===Le&&(ws=0)),ja(e)}function Wk(e,t){t===0&&(t=U1()),e=ll(e,t),e!==null&&(eu(e,t),ja(e))}function n8(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Wk(e,n)}function r8(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error($(314))}r!==null&&r.delete(t),Wk(e,n)}function a8(e,t){return Sm(e,t)}var Ts=null,Gl=null,cm=!1,hd=!1,ab=!1,Zo=0;function ja(e){e!==Gl&&e.next===null&&(Gl===null?Ts=Gl=e:Gl=Gl.next=e),hd=!0,cm||(cm=!0,i8())}function iu(e,t){if(!ab&&hd){ab=!0;do for(var n=!1,r=Ts;r!==null;){if(!t)if(e!==0){var a=r.pendingLanes;if(a===0)var o=0;else{var i=r.suspendedLanes,l=r.pingedLanes;o=(1<<31-Mr(42|e)+1)-1,o&=a&~(i&~l),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Jv(r,o))}else o=Le,o=bd(r,r===tt?o:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(o&3)===0||Jc(r,o)||(n=!0,Jv(r,o));r=r.next}while(n);ab=!1}}function o8(){Zk()}function Zk(){hd=cm=!1;var e=0;Zo!==0&&b8()&&(e=Zo);for(var t=Nr(),n=null,r=Ts;r!==null;){var a=r.next,o=Qk(r,t);o===0?(r.next=null,n===null?Ts=a:n.next=a,a===null&&(Gl=n)):(n=r,(e!==0||(o&3)!==0)&&(hd=!0)),r=a}yt!==0&&yt!==5||iu(e,!1),Zo!==0&&(Zo=0)}function Qk(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Mr(o),l=1<<i,s=a[i];s===-1?((l&n)===0||(l&r)!==0)&&(a[i]=S3(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}if(t=tt,n=Le,n=bd(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Ge===2||Ge===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Df(r),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Jc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Df(r),Nm(n)){case 2:case 8:n=H1;break;case 32:n=Xh;break;case 268435456:n=$1;break;default:n=Xh}return r=Jk.bind(null,e),n=Sm(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Df(r),e.callbackPriority=2,e.callbackNode=null,2}function Jk(e,t){if(yt!==0&&yt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Od()&&e.callbackNode!==n)return null;var r=Le;return r=bd(e,e===tt?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Pk(e,r,t),Qk(e,Nr()),e.callbackNode!=null&&e.callbackNode===n?Jk.bind(null,e):null)}function Jv(e,t){if(Od())return null;Pk(e,t,!0)}function i8(){g8(function(){(Pe&6)!==0?Sm(D1,o8):Zk()})}function ug(){if(Zo===0){var e=Ji;e===0&&(e=th,th<<=1,(th&261888)===0&&(th=256)),Zo=e}return Zo}function e1(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:kh(e)}function l8(e,t,n,r,a){if(t==="submit"&&n&&n.stateNode===a){var o=e1((a[ur]||null).action),i=r.submitter;i&&(t=(t=i[ur]||null)?e1(t.formAction):i.getAttribute("formAction"),t!==null&&(o=t,i=null));var l=new gd("action","action",null,r,a);e.push({event:l,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Zo!==0){var s=new FormData(a,i);Ib(n,{pending:!0,data:s,method:a.method,action:o},null,s)}}else typeof o=="function"&&(l.preventDefault(),s=new FormData(a,i),Ib(n,{pending:!0,data:s,method:a.method,action:o},o,s))},currentTarget:a}]})}}for(mh=0;mh<Eb.length;mh++)gh=Eb[mh],t1=gh.toLowerCase(),n1=gh[0].toUpperCase()+gh.slice(1),fa(t1,"on"+n1);var gh,t1,n1,mh;fa(hw,"onAnimationEnd");fa(dw,"onAnimationIteration");fa(pw,"onAnimationStart");fa("dblclick","onDoubleClick");fa("focusin","onFocus");fa("focusout","onBlur");fa(xC,"onTransitionRun");fa(yC,"onTransitionStart");fa(vC,"onTransitionCancel");fa(fw,"onTransitionEnd");xs("onMouseEnter",["mouseout","mouseover"]);xs("onMouseLeave",["mouseout","mouseover"]);xs("onPointerEnter",["pointerout","pointerover"]);xs("onPointerLeave",["pointerout","pointerover"]);ol("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ol("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ol("onBeforeInput",["compositionend","keypress","textInput","paste"]);ol("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ol("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ol("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),s8=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Yc));function e2(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=c;try{o(a)}catch(u){Fh(u)}a.currentTarget=null,o=s}else for(i=0;i<r.length;i++){if(l=r[i],s=l.instance,c=l.currentTarget,l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=c;try{o(a)}catch(u){Fh(u)}a.currentTarget=null,o=s}}}}function ze(e,t){var n=t[W0];n===void 0&&(n=t[W0]=new Set);var r=e+"__bubble";n.has(r)||(t2(t,e,2,!1),n.add(r))}function ob(e,t,n){var r=0;t&&(r|=4),t2(n,e,r,t)}var xh="_reactListening"+Math.random().toString(36).slice(2);function hg(e){if(!e[xh]){e[xh]=!0,q1.forEach(function(n){n!=="selectionchange"&&(s8.has(n)||ob(n,!1,e),ob(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xh]||(t[xh]=!0,ob("selectionchange",!1,t))}}function t2(e,t,n,r){switch(N2(t)){case 2:var a=eR;break;case 8:a=tR;break;default:a=xg}n=a.bind(null,t,n,e),a=void 0,!Tb||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),r?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function ib(e,t,n,r,a){var o=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var i=r.tag;if(i===3||i===4){var l=r.stateNode.containerInfo;if(l===a)break;if(i===4)for(i=r.return;i!==null;){var s=i.tag;if((s===3||s===4)&&i.stateNode.containerInfo===a)return;i=i.return}for(;l!==null;){if(i=Xi(l),i===null)return;if(s=i.tag,s===5||s===6||s===26||s===27){r=o=i;continue e}l=l.parentNode}}r=r.return}ew(function(){var c=o,u=Mm(n),d=[];e:{var h=bw.get(e);if(h!==void 0){var p=gd,b=e;switch(e){case"keypress":if(Th(n)===0)break e;case"keydown":case"keyup":p=G3;break;case"focusin":b="focus",p=Pf;break;case"focusout":b="blur",p=Pf;break;case"beforeblur":case"afterblur":p=Pf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=av;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=D3;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=J3;break;case hw:case dw:case pw:p=I3;break;case fw:p=tC;break;case"scroll":case"scrollend":p=L3;break;case"wheel":p=rC;break;case"copy":case"cut":case"paste":p=j3;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=iv;break;case"submit":p=Z3;break;case"toggle":case"beforetoggle":p=oC}var x=(t&4)!==0,y=!x&&(e==="scroll"||e==="scrollend"),f=x?h!==null?h+"Capture":null:h;x=[];for(var g=c,m;g!==null;){var v=g;if(m=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||m===null||f===null||(v=Dc(g,f),v!=null&&x.push(Fc(g,v,m))),y)break;g=g.return}0<x.length&&(h=new p(h,b,null,n,u),d.push({event:h,listeners:x}))}}if((t&7)===0){e:{if(p=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",p&&n!==Sb&&(b=n.relatedTarget||n.fromElement)&&(Xi(b)||b[Rs]))break e;(h||p)&&(b=u.window===u?u:(p=u.ownerDocument)?p.defaultView||p.parentWindow:window,h?(p=n.relatedTarget||n.toElement,h=c,p=p?Xi(p):null,p!==null&&(y=Zc(p),x=p.tag,p!==y||x!==5&&x!==27&&x!==6)&&(p=null)):(h=null,p=c),h!==p&&(x=av,v="onMouseLeave",f="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(x=iv,v="onPointerLeave",f="onPointerEnter",g="pointer"),y=h==null?b:yc(h),m=p==null?b:yc(p),b=new x(v,g+"leave",h,n,u),b.target=y,b.relatedTarget=m,v=null,Xi(u)===c&&(x=new x(f,g+"enter",p,n,u),x.target=m,x.relatedTarget=y,v=x),y=v,x=h&&p?hb(h,p,c8):null,h!==null&&r1(d,b,h,x,!1),p!==null&&y!==null&&r1(d,y,p,x,!0)))}e:{if(h=c?yc(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var w=uv;else if(cv(h))if(iw)w=bC;else{w=pC;var k=dC}else p=h.nodeName,!p||p.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&Am(c.elementType)&&(w=uv):w=fC;if(w&&(w=w(e,c))){ow(d,w,n,u);break e}k&&k(e,h,c)}switch(k=c?yc(c):window,e){case"focusin":(cv(k)||k.contentEditable==="true")&&(es=k,Ab=c,Tc=null);break;case"focusout":Tc=Ab=es=null;break;case"mousedown":Mb=!0;break;case"contextmenu":case"mouseup":case"dragend":Mb=!1,fv(d,n,u);break;case"selectionchange":if(gC)break;case"keydown":case"keyup":fv(d,n,u)}var T;if(Rm)e:{switch(e){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else Jl?rw(e,n)&&(N="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(N="onCompositionStart");N&&(nw&&n.locale!=="ko"&&(Jl||N!=="onCompositionStart"?N==="onCompositionEnd"&&Jl&&(T=tw()):(Ko=u,Em="value"in Ko?Ko.value:Ko.textContent,Jl=!0)),k=dd(c,N),0<k.length&&(N=new ov(N,e,null,n,u),d.push({event:N,listeners:k}),T?N.data=T:(T=aw(n),T!==null&&(N.data=T)))),(T=lC?sC(e,n):cC(e,n))&&(N=dd(c,"onBeforeInput"),0<N.length&&(k=new ov("onBeforeInput","beforeinput",null,n,u),d.push({event:k,listeners:N}),k.data=T)),l8(d,e,c,n,u)}e2(d,t)})}function Fc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function dd(e,t){for(var n=t+"Capture",r=[];e!==null;){var a=e,o=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||o===null||(a=Dc(e,n),a!=null&&r.unshift(Fc(e,a,o)),a=Dc(e,t),a!=null&&r.push(Fc(e,a,o))),e.tag===3)return r;e=e.return}return[]}function c8(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function r1(e,t,n,r,a){for(var o=t._reactName,i=[];n!==null&&n!==r;){var l=n,s=l.alternate,c=l.stateNode;if(l=l.tag,s!==null&&s===r)break;l!==5&&l!==26&&l!==27||c===null||(s=c,a?(c=Dc(n,o),c!=null&&i.unshift(Fc(n,c,s))):a||(c=Dc(n,o),c!=null&&i.push(Fc(n,c,s)))),n=n.return}i.length!==0&&e.push({event:t,listeners:i})}var u8=/\r\n?/g,h8=/\u0000|\uFFFD/g;function a1(e){return(typeof e=="string"?e:""+e).replace(u8,`
`).replace(h8,"")}function n2(e,t){return t=a1(t),a1(e)===t}function Ve(e,t,n,r,a,o){switch(n){case"children":if(typeof r=="string")t==="body"||t==="textarea"&&r===""||ys(e,r);else if(typeof r=="number"||typeof r=="bigint")t!=="body"&&ys(e,""+r);else return;break;case"className":ah(e,"class",r);break;case"tabIndex":ah(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":ah(e,n,r);break;case"style":J1(e,r,o);return;case"data":if(t!=="object"){ah(e,"data",r);break}case"src":case"href":if(r===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}r=kh(r),e.setAttribute(n,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(t!=="input"&&Ve(e,t,"name",a.name,a,null),Ve(e,t,"formEncType",a.formEncType,a,null),Ve(e,t,"formMethod",a.formMethod,a,null),Ve(e,t,"formTarget",a.formTarget,a,null)):(Ve(e,t,"encType",a.encType,a,null),Ve(e,t,"method",a.method,a,null),Ve(e,t,"target",a.target,a,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(n);break}r=kh(r),e.setAttribute(n,r);break;case"onClick":r!=null&&(e.onclick=La);return;case"onScroll":r!=null&&ze("scroll",e);return;case"onScrollEnd":r!=null&&ze("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error($(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error($(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}n=kh(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,r):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":r===!0?e.setAttribute(n,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(n,r):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case"popover":ze("beforetoggle",e),ze("toggle",e),wh(e,"popover",r);break;case"xlinkActuate":io(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":io(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":io(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":io(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":io(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":io(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":io(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":io(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":io(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":wh(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=O3.get(n)||n,wh(e,n,r);else return}$e=!0}function um(e,t,n,r,a,o){switch(n){case"style":J1(e,r,o);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error($(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error($(60));o?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof r=="string")ys(e,r);else if(typeof r=="number"||typeof r=="bigint")ys(e,""+r);else return;break;case"onScroll":r!=null&&ze("scroll",e);return;case"onScrollEnd":r!=null&&ze("scrollend",e);return;case"onClick":r!=null&&(e.onclick=La);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!K1.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),o=n.slice(2,a?n.length-7:void 0),t=e[ur]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(o,t,a),typeof r=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}$e=!0,n in e?e[n]=r:r===!0?e.setAttribute(n,""):wh(e,n,r)}return}$e=!0}function Sn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ze("error",e),ze("load",e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":r=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error($(137,t));default:Ve(e,t,o,i,n,null)}}a&&Ve(e,t,"srcSet",n.srcSet,n,null),r&&Ve(e,t,"src",n.src,n,null);return;case"input":ze("invalid",e);var l=o=i=a=null,s=null,c=null;for(r in n)if(n.hasOwnProperty(r)){var u=n[r];if(u!=null)switch(r){case"name":a=u;break;case"type":i=u;break;case"checked":s=u;break;case"defaultChecked":c=u;break;case"value":o=u;break;case"defaultValue":l=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error($(137,t));break;default:Ve(e,t,r,u,n,null)}}W1(e,o,l,s,c,i,a,!1);return;case"select":ze("invalid",e),r=i=o=null;for(a in n)if(n.hasOwnProperty(a)&&(l=n[a],l!=null))switch(a){case"value":o=l;break;case"defaultValue":i=l;break;case"multiple":r=l;default:Ve(e,t,a,l,n,null)}t=o,n=i,e.multiple=!!r,t!=null?ss(e,!!r,t,!1):n!=null&&ss(e,!!r,n,!0);return;case"textarea":ze("invalid",e),o=a=r=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":r=l;break;case"defaultValue":a=l;break;case"children":o=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error($(91));break;default:Ve(e,t,i,l,n,null)}Q1(e,r,a,o);return;case"option":for(s in n)n.hasOwnProperty(s)&&(r=n[s],r!=null)&&(s==="selected"?e.selected=r&&typeof r!="function"&&typeof r!="symbol":Ve(e,t,s,r,n,null));return;case"dialog":ze("beforetoggle",e),ze("toggle",e),ze("cancel",e),ze("close",e);break;case"iframe":case"object":ze("load",e);break;case"video":case"audio":for(r=0;r<Yc.length;r++)ze(Yc[r],e);break;case"image":ze("error",e),ze("load",e);break;case"details":ze("toggle",e);break;case"embed":case"source":case"link":ze("error",e),ze("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(r=n[c],r!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error($(137,t));default:Ve(e,t,c,r,n,null)}return;default:if(Am(t)){for(u in n)n.hasOwnProperty(u)&&(r=n[u],r!==void 0&&um(e,t,u,r,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null&&Ve(e,t,l,r,n,null))}var d8={};function p8(e,t,n,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,o=null,i=null,l=null,s=null,c=null,u=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=d;default:r.hasOwnProperty(p)||Ve(e,t,p,null,r,d)}}for(var h in r){var p=r[h];if(d=n[h],r.hasOwnProperty(h)&&(p!=null||d!=null))switch(h){case"type":p!==d&&($e=!0),o=p;break;case"name":p!==d&&($e=!0),a=p;break;case"checked":p!==d&&($e=!0),c=p;break;case"defaultChecked":p!==d&&($e=!0),u=p;break;case"value":p!==d&&($e=!0),i=p;break;case"defaultValue":p!==d&&($e=!0),l=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error($(137,t));break;default:p!==d&&Ve(e,t,h,p,r,d)}}kb(e,i,l,s,c,u,o,a);return;case"select":p=i=l=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":p=s;default:r.hasOwnProperty(o)||Ve(e,t,o,null,r,s)}for(a in r)if(o=r[a],s=n[a],r.hasOwnProperty(a)&&(o!=null||s!=null))switch(a){case"value":o!==s&&($e=!0),h=o;break;case"defaultValue":o!==s&&($e=!0),l=o;break;case"multiple":o!==s&&($e=!0),i=o;default:o!==s&&Ve(e,t,a,o,r,s)}t=l,n=i,r=p,h!=null?ss(e,!!n,h,!1):!!r!=!!n&&(t!=null?ss(e,!!n,t,!0):ss(e,!!n,n?[]:"",!1));return;case"textarea":p=h=null;for(l in n)if(a=n[l],n.hasOwnProperty(l)&&a!=null&&!r.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Ve(e,t,l,null,r,a)}for(i in r)if(a=r[i],o=n[i],r.hasOwnProperty(i)&&(a!=null||o!=null))switch(i){case"value":a!==o&&($e=!0),h=a;break;case"defaultValue":a!==o&&($e=!0),p=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error($(91));break;default:a!==o&&Ve(e,t,i,a,r,o)}Z1(e,h,p);return;case"option":for(var b in n)h=n[b],n.hasOwnProperty(b)&&h!=null&&!r.hasOwnProperty(b)&&(b==="selected"?e.selected=!1:Ve(e,t,b,null,r,h));for(s in r)h=r[s],p=n[s],r.hasOwnProperty(s)&&h!==p&&(h!=null||p!=null)&&(s==="selected"?(h!==p&&($e=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):Ve(e,t,s,h,r,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in n)h=n[x],n.hasOwnProperty(x)&&h!=null&&!r.hasOwnProperty(x)&&Ve(e,t,x,null,r,h);for(c in r)if(h=r[c],p=n[c],r.hasOwnProperty(c)&&h!==p&&(h!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error($(137,t));break;default:Ve(e,t,c,h,r,p)}return;default:if(Am(t)){for(var y in n)h=n[y],n.hasOwnProperty(y)&&h!==void 0&&!r.hasOwnProperty(y)&&um(e,t,y,void 0,r,h);for(u in r)h=r[u],p=n[u],!r.hasOwnProperty(u)||h===p||h===void 0&&p===void 0||um(e,t,u,h,r,p);return}}for(var f in n)h=n[f],n.hasOwnProperty(f)&&h!=null&&!r.hasOwnProperty(f)&&Ve(e,t,f,null,r,h);for(d in r)h=r[d],p=n[d],!r.hasOwnProperty(d)||h===p||h==null&&p==null||Ve(e,t,d,h,r,p)}function o1(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function f8(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),r=0;r<n.length;r++){var a=n[r],o=a.transferSize,i=a.initiatorType,l=a.duration;if(o&&l&&o1(i)){for(i=0,l=a.responseEnd,r+=1;r<n.length;r++){var s=n[r],c=s.startTime;if(c>l)break;var u=s.transferSize,d=s.initiatorType;u&&o1(d)&&(s=s.responseEnd,i+=u*(s<l?1:(l-c)/(s-c)))}if(--r,t+=8*(o+i)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var hm=null,dm=null;function qc(e){return e.nodeType===9?e:e.ownerDocument}function i1(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function r2(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function a2(e,t,n,r){return n=qc(n).createElement(e),n[yn]=r,n[ur]=t,Sn(n,e,t),ln(n),n}function pm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var lb=null;function b8(){var e=window.event;return e&&e.type==="popstate"?e===lb?!1:(lb=e,!0):(lb=null,!1)}var dg=typeof setTimeout=="function"?setTimeout:void 0,m8=typeof clearTimeout=="function"?clearTimeout:void 0,l1=typeof Promise=="function"?Promise:void 0,s1=typeof requestAnimationFrame=="function"?requestAnimationFrame:dg,g8=typeof queueMicrotask=="function"?queueMicrotask:typeof l1<"u"?function(e){return l1.resolve(null).then(e).catch(x8)}:dg;function x8(e){setTimeout(function(){throw e})}function fi(e){return e==="head"}function c1(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(r===0){e.removeChild(a),Cs(t);return}r--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")r++;else if(n==="html")cb(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,cb(n);for(var o=n.firstChild;o;){var i=o.nextSibling,l=o.nodeName;o[tu]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&cb(e.ownerDocument.body);n=a}while(n);Cs(t)}function u1(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=r}while(n)}function o2(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var r=1;else for(var a=r=0;a<t.length;a++){var o=t[a];0<o.width&&0<o.height&&r++}r===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function i2(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function l2(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function fm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return l2(t,n,e)}function y8(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return l2(t,n,e)}function v8(e){return e.documentElement.clientHeight}function w8(e){this.addEventListener("load",e),this.addEventListener("error",e)}function k8(e,t,n,r,a,o,i,l,s){var c=t.nodeType===9?t:t.ownerDocument;try{var u=c.startViewTransition({update:function(){var h=c.defaultView,p=h.navigation&&h.navigation.transition,b=c.fonts.status;r();var x=[];if(b==="loaded"&&(v8(c),c.fonts.status==="loading"&&x.push(c.fonts.ready)),b=x.length,e!==null)for(var y=e.suspenseyImages,f=0,g=0;g<y.length;g++){var m=y[g];if(!m.complete){var v=m.getBoundingClientRect();if(0<v.bottom&&0<v.right&&v.top<h.innerHeight&&v.left<h.innerWidth){if(f+=y2(m),f>Hh){x.length=b;break}m=new Promise(w8.bind(m)),x.push(m)}}}if(0<x.length)return h=Promise.race([Promise.all(x),new Promise(function(w){return setTimeout(w,500)})]).then(a,a),(p?Promise.allSettled([p.finished,h]):h).then(o,o);if(a(),p)return p.finished.then(o,o);o()},types:n});c.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var h=c.documentElement.getAnimations({subtree:!0}),p=0;p<h.length;p++){var b=h[p],x=b.effect,y=x.pseudoElement;if(y!=null&&y.startsWith("::view-transition")){d.push(b),b=x.getKeyframes();for(var f=y=void 0,g=!0,m=0;m<b.length;m++){var v=b[m],w=v.width;if(y===void 0)y=w;else if(y!==w){g=!1;break}if(w=v.height,f===void 0)f=w;else if(f!==w){g=!1;break}delete v.width,delete v.height,v.transform==="none"&&delete v.transform}g&&y!==void 0&&f!==void 0&&(x.setKeyframes(b),g=getComputedStyle(x.target,x.pseudoElement),g.width!==y||g.height!==f)&&(g=b[0],g.width=y,g.height=f,g=b[b.length-1],g.width=y,g.height=f,x.setKeyframes(b))}}i()},function(h){c.__reactViewTransition===u&&(c.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&s(h)}finally{r(),a(),i()}}),u.finished.finally(function(){for(var h=0;h<d.length;h++)d[h].cancel();c.__reactViewTransition===u&&(c.__reactViewTransition=null),l()}),u}catch{return r(),a(),i(),null}}function Yi(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Yi.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:nt({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Yi.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],a=0;a<n.length;a++){var o=n[a].effect;o!==null&&o.target===e&&o.pseudoElement===t&&r.push(n[a])}return r};Yi.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function s2(e){return{name:e,group:new Yi("group",e),imagePair:new Yi("image-pair",e),old:new Yi("old",e),new:new Yi("new",e)}}function Rr(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Rr.prototype.addEventListener=function(e,t,n){var r=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(c2(o,e,t,n)===-1){var i=this,l=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(l=function(s){i.removeEventListener(e,t,n),typeof t=="function"?t.call(this,s):t.handleEvent(s)}),r!==null&&(a=i.removeEventListener.bind(i,e,t,n),r.addEventListener("abort",a,{once:!0}),a=r.removeEventListener.bind(r,"abort",a)),r=Ns(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:a}),cr(this._fragmentFiber.child,!1,S8,e,l,r)}this._eventListeners=o}};function S8(e,t,n,r){return Qt(e).addEventListener(t,n,r),!1}Rr.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=c2(r,e,t,n),t!==-1)){var a=r[t];n=a.attachedListener;var o=a.cleanup;a=Ns(a.optionsOrUseCapture),cr(this._fragmentFiber.child,!1,T8,e,n,a),r.splice(t,1),o!==null&&o()}};function T8(e,t,n,r){return Qt(e).removeEventListener(t,n,r),!1}function Ns(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function h1(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function c2(e,t,n,r){if(e.length===0)return-1;r=h1(r);for(var a=0;a<e.length;a++){var o=e[a];if(o.type===t&&o.listener===n&&h1(o.optionsOrUseCapture)===r)return a}return-1}Rr.prototype.dispatchEvent=function(e){var t=al(this._fragmentFiber);if(t===null)return!0;t=Qt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var o=n[a];r.addEventListener(o.type,o.attachedListener,Ns(o.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(a=0;a<n.length;a++)o=n[a],r.removeEventListener(o.type,o.attachedListener,Ns(o.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)};Rr.prototype.focus=function(e){cr(this._fragmentFiber.child,!0,u2,e,void 0,void 0)};function u2(e,t){return e.tag===6?!1:(e=Qt(e),D8(e,t))}Rr.prototype.focusLast=function(e){var t=[];cr(this._fragmentFiber.child,!0,pg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!u2(t[n],e);n--);};function pg(e,t){return t.push(e),!1}Rr.prototype.blur=function(){var e=al(this._fragmentFiber);e!==null&&(e=Qt(e),e=qc(e).activeElement,e!==null&&cr(this._fragmentFiber.child,!1,N8,e,void 0,void 0))};function N8(e,t){return e.tag===6?!1:(e=Qt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Rr.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),cr(this._fragmentFiber.child,!1,A8,e,void 0,void 0)};function A8(e,t){return e.tag===6||(e=Qt(e),t.observe(e)),!1}Rr.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),cr(this._fragmentFiber.child,!1,M8,e,void 0,void 0);for(var n=t=0;n<da.length;n++){var r=da[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):da[t++]=r}da.length=t}};function M8(e,t){return e.tag===6||(e=Qt(e),t.unobserve(e)),!1}var da=[],sb=!1;function E8(e,t,n){da.push({fragmentInstance:e,observer:t,instance:n}),sb||(sb=!0,H8(function(){sb=!1;var r=da;da=[];for(var a=0;a<r.length;a++){var o=r[a];o.observer.unobserve(o.instance)}}))}Rr.prototype.getClientRects=function(){var e=[];return cr(this._fragmentFiber.child,!1,C8,e,void 0,void 0),e};function C8(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Qt(e),t.push.apply(t,e.getClientRects());return!1}Rr.prototype.getRootNode=function(e){var t=al(this._fragmentFiber);return t===null?this:Qt(t).getRootNode(e)};Rr.prototype.compareDocumentPosition=function(e){var t=al(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];cr(this._fragmentFiber.child,!1,pg,n,void 0,void 0);var r=Qt(t);if(n.length===0){if(n=r,Y0(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=r=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=O1(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=Qt(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Qt(n[0]),a=Qt(n[n.length-1]);var o=Y0(this._fragmentFiber)?t.parentElement:r;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),l=a.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=r&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||o&&a===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!o&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||R8(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function R8(e,t,n,r,a){var o=Xi(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=a.ownerDocument,a===o||a===o.documentElement||a===o.body;e:{for(o=t,t=al(t);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(t=hb(n,o,F0),t===null?t=!1:(cr(t,!0,i3,o,n),o=Vl,Vl=null,t=o!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!o)&&!(t=o===r)&&(t=hb(r,o,F0),t===null?t=!1:(cr(t,!0,l3,o,r),o=Vl,ub=Vl=null,t=o!==null)),t):!1}function d1(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Rr.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error($(566));var t=[];cr(this._fragmentFiber.child,!1,pg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var r=O1(this._fragmentFiber);if(r=n?r[1]||r[0]||al(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=Qt(r),d1(e,n);return}if(r=Qt(r),r.nodeType!==9){if(r.nodeType===11){n="host"in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=Qt(a),d1(a,n)):Qt(a).scrollIntoView(e),r+=n?-1:1}};function z8(e,t){return e=Qt(e),h2(e,t),!1}function h2(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function d2(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];e.addEventListener(a.type,a.attachedListener,Ns(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){for(var i=0,l=0;l<da.length;l++){var s=da[l];(s.fragmentInstance!==t||s.observer!==o||s.instance!==e)&&(da[i++]=s)}da.length=i,o.observe(e)}),h2(e,t))}function O8(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r];e.removeEventListener(a.type,a.attachedListener,Ns(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?E8(t,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function bm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":bm(n),md(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function B8(e,t,n,r){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[tu])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var o=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=Fr(e.nextSibling),e===null)break}return null}function L8(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Fr(e.nextSibling),e===null))return null;return e}function p2(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Fr(e.nextSibling),e===null))return null;return e}function mm(e){return e.data==="$?"||e.data==="$~"}function fg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function _8(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var r=function(){t(),n.removeEventListener("DOMContentLoaded",r)};n.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Fr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var gm=null;function p1(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Fr(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function f1(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function D8(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return r}function H8(e){s1(function(){s1(function(t){return e(t)})})}function f2(e,t,n){switch(t=qc(n),e){case"html":if(e=t.documentElement,!e)throw Error($(452));return e;case"head":if(e=t.head,!e)throw Error($(453));return e;case"body":if(e=t.body,!e)throw Error($(454));return e;default:throw Error($(451))}}function b2(e,t,n){for(var r in n){var a=n[r];n.hasOwnProperty(r)&&a!=null&&Ve(e,t,r,null,d8,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===La&&(e.onclick=null),md(e)}function cb(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);md(e)}var qr=new Map,b1=new Set;function Kc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var wo=Xe.d;Xe.d={f:$8,r:I8,D:U8,C:j8,L:P8,m:X8,X:F8,S:Y8,M:q8};function $8(){var e=wo.f(),t=Rd();return e||t}function I8(e){var t=zs(e);t!==null&&t.tag===5&&t.type==="form"?Jw(t):wo.r(e)}var _s=typeof document>"u"?null:document;function m2(e,t,n){var r=_s;if(r&&typeof t=="string"&&t){var a=Pr(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),b1.has(a)||(b1.add(a),e={rel:e,crossOrigin:n,href:t},r.querySelector(a)===null&&(t=r.createElement("link"),Sn(t,"link",e),ln(t),r.head.appendChild(t)))}}function U8(e){wo.D(e),m2("dns-prefetch",e,null)}function j8(e,t){wo.C(e,t),m2("preconnect",e,t)}function P8(e,t,n){wo.L(e,t,n);var r=_s;if(r&&e&&t){var a='link[rel="preload"][as="'+Pr(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Pr(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Pr(n.imageSizes)+'"]')):a+='[href="'+Pr(e)+'"]';var o=a;switch(t){case"style":o=As(e);break;case"script":o=Ds(e)}if(!(qr.has(o)||(e=nt({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),qr.set(o,e),r.querySelector(a)!==null||t==="style"&&r.querySelector(lu(o))||t==="script"&&r.querySelector(su(o))))){var i=r.createElement("link");Sn(i,"link",e),t==="style"&&(i[Yh]=!0,i.onload=i.onerror=function(){F1(i)}),ln(i),r.head.appendChild(i)}}}function X8(e,t){wo.m(e,t);var n=_s;if(n&&e){var r=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+Pr(r)+'"][href="'+Pr(e)+'"]',o=a;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Ds(e)}if(!qr.has(o)&&(e=nt({rel:"modulepreload",href:e},t),qr.set(o,e),n.querySelector(a)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(su(o)))return}r=n.createElement("link"),Sn(r,"link",e),ln(r),n.head.appendChild(r)}}}function Y8(e,t,n){wo.S(e,t,n);var r=_s;if(r&&e){var a=ls(r).hoistableStyles,o=As(e);t=t||"default";var i=a.get(o);if(!i){var l={loading:0,preload:null};if(i=r.querySelector(lu(o)))l.loading=5;else{e=nt({rel:"stylesheet",href:e,"data-precedence":t},n),(n=qr.get(o))&&bg(e,n);var s=i=r.createElement("link");ln(s),Sn(s,"link",e),s._p=new Promise(function(c,u){s.onload=c,s.onerror=u}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,_h(i,t,r)}i={type:"stylesheet",instance:i,count:1,state:l},a.set(o,i)}}}function F8(e,t){wo.X(e,t);var n=_s;if(n&&e){var r=ls(n).hoistableScripts,a=Ds(e),o=r.get(a);o||(o=n.querySelector(su(a)),o||(e=nt({src:e,async:!0},t),(t=qr.get(a))&&mg(e,t),o=n.createElement("script"),ln(o),Sn(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function q8(e,t){wo.M(e,t);var n=_s;if(n&&e){var r=ls(n).hoistableScripts,a=Ds(e),o=r.get(a);o||(o=n.querySelector(su(a)),o||(e=nt({src:e,async:!0,type:"module"},t),(t=qr.get(a))&&mg(e,t),o=n.createElement("script"),ln(o),Sn(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}function m1(e,t,n,r){var a=(a=Qo.current)?Kc(a):null;if(!a)throw Error($(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=As(n.href),t=ls(a).hoistableStyles,r=t.get(n),r||(r={type:"style",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=As(n.href);var o=ls(a).hoistableStyles,i=o.get(e);if(i||(a=a.ownerDocument||a,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=a.querySelector(lu(e)))?o._p||(i.instance=o,i.state.loading=5):(o=qr.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},qr.set(e,o)),K8(a,e,o,i.state))),t&&r===null)throw Error($(528,""));return i}if(t&&r!==null)throw Error($(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ds(n),t=ls(a).hoistableScripts,r=t.get(n),r||(r={type:"script",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error($(444,e))}}function As(e){return'href="'+Pr(e)+'"'}function lu(e){return'link[rel="stylesheet"]['+e+"]"}function g2(e){return nt({},e,{"data-precedence":e.precedence,precedence:null})}function K8(e,t,n,r){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Yh]!==!0){r.loading=1;return}}else t=e.createElement("link"),t[Yh]=!0,t.onload=t.onerror=F1.bind(null,t),Sn(t,"link",n),ln(t),e.head.appendChild(t);r.preload=t,t.addEventListener("load",function(){return r.loading|=1}),t.addEventListener("error",function(){return r.loading|=2})}function Ds(e){return'[src="'+Pr(e)+'"]'}function su(e){return"script[async]"+e}function g1(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var r=e.querySelector('style[data-href~="'+Pr(n.href)+'"]');if(r)return t.instance=r,ln(r),r;var a=nt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),ln(r),Sn(r,"style",a),_h(r,n.precedence,e),t.instance=r;case"stylesheet":a=As(n.href);var o=e.querySelector(lu(a));if(o)return t.state.loading|=4,t.instance=o,ln(o),o;r=g2(n),(a=qr.get(a))&&bg(r,a),o=(e.ownerDocument||e).createElement("link"),ln(o);var i=o;return i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),Sn(o,"link",r),t.state.loading|=4,_h(o,n.precedence,e),t.instance=o;case"script":return o=Ds(n.src),(a=e.querySelector(su(o)))?(t.instance=a,ln(a),a):(r=n,(a=qr.get(o))&&(r=nt({},n),mg(r,a)),e=e.ownerDocument||e,a=e.createElement("script"),ln(a),Sn(a,"link",r),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error($(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(r=t.instance,t.state.loading|=4,_h(r,n.precedence,e));return t.instance}function _h(e,t,n){for(var r=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=r.length?r[r.length-1]:null,o=a,i=0;i<r.length;i++){var l=r[i];if(l.dataset.precedence===t)o=l;else if(o!==a)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function bg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function mg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Dh=null;function x1(e,t,n){if(Dh===null){var r=new Map,a=Dh=new Map;a.set(n,r)}else a=Dh,r=a.get(n),r||(r=new Map,a.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var o=n[a];if(!(o[tu]||o[yn]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(t)||"";i=e+i;var l=r.get(i);l?l.push(o):r.set(i,[o])}}return r}function xm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function G8(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function y1(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function x2(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function y2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function v1(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=y2(t),e.suspenseyImages.push(t)),e=Z8.bind(e),t.decode().then(e,e))}function V8(e,t,n,r){if(n.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var a=As(r.href),o=t.querySelector(lu(a));if(o){t=o._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Gc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,ln(o);return}o=t.ownerDocument||t,r=g2(r),(a=qr.get(a))&&bg(r,a),o=o.createElement("link"),ln(o);var i=o;i._p=new Promise(function(l,s){i.onload=l,i.onerror=s}),Sn(o,"link",r),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Gc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Hh=0;function W8(e,t){return e.stylesheets&&e.count===0&&$h(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&$h(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+t);0<e.imgBytes&&Hh===0&&(Hh=62500*f8());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&$h(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Hh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(a)}}:null}function v2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)$h(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Gc(){this.count--,v2(this)}function Z8(){this.imgCount--,v2(this)}var pd=null;function $h(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,pd=new Map,t.forEach(Q8,e),pd=null,Gc.call(e))}function Q8(e,t){if(!(t.state.loading&4)){var n=pd.get(e);if(n)var r=n.get(null);else{n=new Map,pd.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<a.length;o++){var i=a[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),r=i)}r&&n.set(null,r)}a=t.instance,i=a.getAttribute("data-precedence"),o=n.get(i)||r,o===r&&n.set(null,a),n.set(i,a),this.count++,r=Gc.bind(this),a.addEventListener("load",r),a.addEventListener("error",r),o?o.parentNode.insertBefore(a,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var Ms={$$typeof:Ba,Provider:null,Consumer:null,_currentValue:Fi,_currentValue2:Fi,_threadCount:0};function J8(e,t,n,r,a,o,i,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Hf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hf(0),this.hiddenUpdates=Hf(null),this.identifierPrefix=r,this.onUncaughtError=a,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function w2(e,t,n,r,a,o,i,l,s,c,u,d){return e=new J8(e,t,n,i,s,c,u,d,l),t=1,o===!0&&(t|=24),o=lr(3,null,null,t),e.current=o,o.stateNode=e,t=Dm(),t.refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:r,isDehydrated:n,cache:t},Im(o),e}function k2(e){return e?(e=rs,e):rs}function S2(e,t,n,r,a,o){a=k2(a),r.context===null?r.context=a:r.pendingContext=a,r=ei(t),r.payload={element:n},o=o===void 0?null:o,o!==null&&(r.callback=o),n=ti(e,r,t),n!==null&&(sr(n,e,t),Ac(n,e,t))}function w1(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function gg(e,t){w1(e,t),(e=e.alternate)&&w1(e,t)}function T2(e){if(e.tag===13||e.tag===31){var t=ll(e,67108864);t!==null&&sr(t,e,67108864),gg(e,67108864)}}function k1(e){if(e.tag===13||e.tag===31){var t=Er();t=Tm(t);var n=ll(e,t);n!==null&&sr(n,e,t),gg(e,t)}}var Es=!0;function eR(e,t,n,r){var a=me.T;me.T=null;var o=Xe.p;try{Xe.p=2,xg(e,t,n,r)}finally{Xe.p=o,me.T=a}}function tR(e,t,n,r){var a=me.T;me.T=null;var o=Xe.p;try{Xe.p=8,xg(e,t,n,r)}finally{Xe.p=o,me.T=a}}function xg(e,t,n,r){if(Es){var a=ym(r);if(a===null)ib(e,t,r,fd,n),S1(e,r);else if(rR(a,e,t,n,r))r.stopPropagation();else if(S1(e,r),t&4&&-1<nR.indexOf(e)){for(;a!==null;){var o=zs(a);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=Ui(o.pendingLanes);if(i!==0){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;i;){var s=1<<31-Mr(i);l.entanglements[1]|=s,i&=~s}ja(o),(Pe&6)===0&&(sd=Nr()+500,iu(0,!1))}}break;case 31:case 13:l=ll(o,2),l!==null&&sr(l,o,2),Rd(),gg(o,2)}if(o=ym(r),o===null&&ib(e,t,r,fd,n),o===a)break;a=o}a!==null&&r.stopPropagation()}else ib(e,t,r,null,n)}}function ym(e){return e=Mm(e),yg(e)}var fd=null;function yg(e){if(fd=null,e=Xi(e),e!==null){var t=Zc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=C1(t),e!==null)return e;e=null}else if(n===31){if(e=R1(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fd=e,null}function N2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(m3()){case D1:return 2;case H1:return 8;case Xh:case g3:return 32;case $1:return 268435456;default:return 32}default:return 32}}var vm=!1,oi=null,ii=null,li=null,Vc=new Map,Wc=new Map,Fo=[],nR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function S1(e,t){switch(e){case"focusin":case"focusout":oi=null;break;case"dragenter":case"dragleave":ii=null;break;case"mouseover":case"mouseout":li=null;break;case"pointerover":case"pointerout":Vc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Wc.delete(t.pointerId)}}function bc(e,t,n,r,a,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},t!==null&&(t=zs(t),t!==null&&T2(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function rR(e,t,n,r,a){switch(t){case"focusin":return oi=bc(oi,e,t,n,r,a),!0;case"dragenter":return ii=bc(ii,e,t,n,r,a),!0;case"mouseover":return li=bc(li,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return Vc.set(o,bc(Vc.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,Wc.set(o,bc(Wc.get(o)||null,e,t,n,r,a)),!0}return!1}function A2(e){var t=Xi(e.target);if(t!==null){var n=Zc(t);if(n!==null){if(t=n.tag,t===13){if(t=C1(n),t!==null){e.blockedOn=t,V0(e.priority,function(){k1(n)});return}}else if(t===31){if(t=R1(n),t!==null){e.blockedOn=t,V0(e.priority,function(){k1(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ym(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Sb=r,n.target.dispatchEvent(r),Sb=null}else return t=zs(n),t!==null&&T2(t),e.blockedOn=n,!1;t.shift()}return!0}function T1(e,t,n){Ih(e)&&n.delete(t)}function aR(){vm=!1,oi!==null&&Ih(oi)&&(oi=null),ii!==null&&Ih(ii)&&(ii=null),li!==null&&Ih(li)&&(li=null),Vc.forEach(T1),Wc.forEach(T1)}function yh(e,t){e.blockedOn===t&&(e.blockedOn=null,vm||(vm=!0,Jt.unstable_scheduleCallback(Jt.unstable_NormalPriority,aR)))}var vh=null;function N1(e){vh!==e&&(vh=e,Jt.unstable_scheduleCallback(Jt.unstable_NormalPriority,function(){vh===e&&(vh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],a=e[t+2];if(typeof r!="function"){if(yg(r||n)===null)continue;break}var o=zs(n);o!==null&&(e.splice(t,3),t-=3,Ib(o,{pending:!0,data:a,method:n.method,action:r},r,a))}}))}function Cs(e){function t(s){return yh(s,e)}oi!==null&&yh(oi,e),ii!==null&&yh(ii,e),li!==null&&yh(li,e),Vc.forEach(t),Wc.forEach(t);for(var n=0;n<Fo.length;n++){var r=Fo[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Fo.length&&(n=Fo[0],n.blockedOn===null);)A2(n),n.blockedOn===null&&Fo.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var a=n[r],o=n[r+1],i=a[ur]||null;if(typeof o=="function")i||N1(n);else if(i){var l=null;if(o&&o.hasAttribute("formAction")){if(a=o,i=o[ur]||null)l=i.formAction;else if(yg(a)!==null)continue}else l=i.action;typeof l=="function"?n[r+1]=l:(n.splice(r,3),r-=3),N1(n)}}}function M2(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return a=i})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function vg(e){this._internalRoot=e}Bd.prototype.render=vg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error($(409));var n=t.current,r=Er();S2(n,r,e,t,null,null)};Bd.prototype.unmount=vg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;S2(e.current,2,null,e,null,null),Rd(),t[Rs]=null}};function Bd(e){this._internalRoot=e}Bd.prototype.unstable_scheduleHydration=function(e){if(e){var t=Y1();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Fo.length&&t!==0&&t<Fo[n].priority;n++);Fo.splice(n,0,e),n===0&&A2(e)}};var A1=M1.version;if(A1!=="19.3.1")throw Error($(527,A1,"19.3.1"));Xe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error($(188)):(e=Object.keys(e).join(","),Error($(268,e)));return e=o3(t),e=e!==null?z1(e):null,e=e===null?null:e.stateNode,e};var oR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:me,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(mc=__REACT_DEVTOOLS_GLOBAL_HOOK__,!mc.isDisabled&&mc.supportsFiber))try{Qc=mc.inject(oR),Ar=mc}catch{}var mc;Ld.createRoot=function(e,t){if(!E1(e))throw Error($(299));var n=!1,r="",a=lk,o=sk,i=ck;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=w2(e,1,!1,null,null,n,r,null,a,o,i,M2),e[Rs]=t.current,hg(e),new vg(t)};Ld.hydrateRoot=function(e,t,n){if(!E1(e))throw Error($(299));var r=!1,a="",o=lk,i=sk,l=ck,s=null;return n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=w2(e,1,!0,t,n??null,r,a,s,o,i,l,M2),t.context=k2(null),n=t.current,r=Er(),r=Tm(r),a=ei(r),a.callback=null,ti(n,a,r),n=r,t.current.lanes=n,eu(t,n),ja(t),e[Rs]=t.current,hg(e),new Bd(t)};Ld.version="19.3.1"});var z2=Aa((sj,R2)=>{"use strict";function C2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(C2)}catch(e){console.error(e)}}C2(),R2.exports=E2()});var LS=Aa(_d=>{"use strict";/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oz=Symbol.for("react.transitional.element"),iz=Symbol.for("react.fragment");function BS(e,t,n){var r=null;if(n!==void 0&&(r=""+n),t.key!==void 0&&(r=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:oz,type:e,key:r,ref:t!==void 0?t:null,props:n}}_d.Fragment=iz;_d.jsx=BS;_d.jsxs=BS});var E=Aa((lX,_S)=>{"use strict";_S.exports=LS()});var i0=S(Q(),1),ME=S(Tf(),1),EE=S(z2(),1);var O2=`/* Hermes GenUI: every class starts with hb- so nothing leaks into the app.
   Colours come from Hermes's own theme variables, so blocks follow the active theme (built in or installed) and light
   and dark mode. A theme only gives Hermes a few seed colours; Hermes mixes them into its --ui-* variables, and its own
   buttons, lines and cards use those. Blocks read the same variables, so they match any theme without knowing its
   name. Each one keeps a fallback, for older hosts and pages drawn outside Hermes. */
/* Type follows the chat. Hermes Desktop keeps a reply's text size in --conversation-text-font-size (14px at 100%,
   times the reader's text-size setting), and --hb-px is one pixel of it. Every size in the blocks is written
   calc(N * var(--hb-px, 1px)), so a board at 150% is the board at 100% made 1.5x, its tables and paragraphs too.
   Where the variable is missing (hermes dashboard, a page, anything drawn outside a board) N px is exactly what
   always shipped. The unit never drops below 1px: smaller chat text (compact density, a text size under 100%)
   leaves a board at the size it always drew, bigger text still grows it. The host draws three pieces beside a board
   rather than inside it, the drawing note, the living row and the send note, so they carry the unit too. Measured
   in real Chrome by tests/test_text_scale_chrome.py. */
.hb-blocks, .hb-tag, .hb-state, .hb-live, .hb-send-note { --hb-px: max(1px, calc(var(--conversation-text-font-size, 14px) / 14)); }
.hb-blocks {
  --hb-ink: var(--foreground, #1f2328);
  --hb-ink-2: var(--ui-text-secondary, color-mix(in srgb, var(--hb-ink) 80%, transparent));
  /* 65%, not 55%: at 55% the fallback small text (captions, headers, subtitles) reads only ~3.7:1
     on a light page. At 65% it clears 4.5:1 in light and dark, on the page and on a card
     (measured in real Chrome across the standalone defaults and two host themes). */
  --hb-muted: var(--ui-text-tertiary, color-mix(in srgb, var(--hb-ink) 65%, transparent));
  --hb-line: var(--ui-stroke-tertiary, color-mix(in srgb, var(--hb-ink) 10%, transparent));
  --hb-card: var(--ui-bg-card, color-mix(in srgb, var(--hb-ink) 3%, transparent));
  --hb-well: var(--ui-bg-quaternary, color-mix(in srgb, var(--hb-ink) 6%, transparent));
  /* The theme's accent: Hermes's own controls use --ui-accent. Some themes keep a pale "primary" for text on dark
     chrome (Midnight, Ember, Mono, Slate), so the primary is only the fallback. */
  --hb-accent: var(--ui-accent, var(--theme-primary, #2f6fed));
  --hb-accent-soft: color-mix(in srgb, var(--hb-accent) 13%, transparent);
  --hb-accent-ink: color-mix(in srgb, var(--hb-accent) 85%, var(--hb-ink));
  /* Text on a solid accent fill: Hermes picks black or white to read on the theme's accent; white only as a fallback. */
  --hb-on-accent: var(--dt-midground-foreground, #fff);
  --hb-good: var(--ui-success, #1a7f37);
  --hb-warn: #c2410c;
  /* A red for a value in a bad band (a load over its limit): the theme's destructive colour. */
  --hb-bad: var(--ui-danger, var(--dt-destructive, #b42318));
  /* The page behind the blocks, for the few marks that must hide what's under them (a progress checkpoint). */
  --hb-surface: var(--background, Canvas);
  /* A raised card (a chart's hover card). */
  --hb-shadow: 0 8px 28px rgba(15, 20, 30, 0.14), 0 1px 3px rgba(15, 20, 30, 0.1);
  /* One curve for everything that moves: transform, opacity and entrance animations. A colour or border
     fade keeps the browser's own ease, which is right for a tint. */
  --hb-ease-out: cubic-bezier(0.2, 0.8, 0.2, 1);
  /* Series colours in the order they are handed out, checked so neighbours stay apart for colour-blind readers:
     blue, amber, green, violet, cyan, red, lime, pink. */
  --hb-chart-1: #4f7cff;
  --hb-chart-2: #f59e0b;
  --hb-chart-3: #10b981;
  --hb-chart-4: #8b5cf6;
  --hb-chart-5: #06b6d4;
  --hb-chart-6: #ef4444;
  --hb-chart-7: #84cc16;
  --hb-chart-8: #ec4899;

  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 8px 0;
  /* A board stops at a comfortable reading width on a wide screen. A host can lift this cap when it gives
     the board a whole page or wide pane. */
  max-width: 1100px;
  color: var(--hb-ink);
  font-family: var(--dt-font-sans, inherit);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
}
/* A host that gives a board a wide page or pane can opt into filling that space; chat leaves the 1100px
   reading width unchanged. */
[data-hb-fill] .hb-blocks, .hb-blocks[data-hb-fill] { max-width: none; }
/* Dark mode (Hermes puts .dark on the page): the warning orange lightened to read on a dark background, a deeper
   shadow. */
.dark .hb-blocks {
  --hb-warn: #f0883e;
  --hb-bad: var(--ui-danger, var(--dt-destructive, #f0796c));
  --hb-shadow: 0 8px 28px rgba(0, 0, 0, 0.5), 0 1px 3px rgba(0, 0, 0, 0.4);
}
/* A stronger line, for chart axes, checkboxes and inputs. */
.hb-blocks { --hb-line-strong: var(--ui-stroke-secondary, color-mix(in srgb, var(--hb-ink) 18%, transparent)); }
.hb-blocks * { box-sizing: border-box; }
/* The chat wraps text "anywhere", which lets a label in a flex row shrink to one letter per line. Blocks wrap only
   between words (long words still break when they must). */
.hb-blocks { overflow-wrap: break-word; }
/* The chat's prose styles give images, figures and tables their own margins; blocks place their own. */
.hb-blocks img, .hb-blocks figure, .hb-blocks table { margin: 0; }
/* Block placement: a board puts a block off the left by drawing it inside a .hb-place box, which fills the column
   or cell just as the block did and keeps a plain block layout inside. That is the point: a block in a plain block
   context sizes exactly as it sized unwrapped (a capped card stays its cap, a fit-content table keeps hugging), and
   the auto margin then shares out only the space the block left over. A block that fills the width (a long line, a
   table card, prose) shifts by nothing. Never auto-margin a block in a flex column: the margin stops the stretch
   and the block collapses to its content. Left is how blocks sit already, so a board with no ask anywhere grows no
   .hb-place at all.
   The two classes compound on purpose: a block's own root reset (.hb-chart { margin: 0 } in chart.css, the host's
   figure margin in the line above) ties a single placement class on specificity and wins on load order alone \u2014
   block css is joined after tokens. Compounded, the ask (0,2,0) outranks every root reset (0,1,0 and 0,1,1), so a
   chart asked to center centers like every other card (measured in real Chrome: symmetric margins, never flush
   left). Placed cards keep the width caps their own rules give them; those are duplicated through the wrapper in
   each block's css. */
.hb-place { display: flow-root; }
.hb-place.hb-place-center > * { margin-inline: auto; }
.hb-place.hb-place-right > * { margin-inline-start: auto; margin-inline-end: 0; }
/* Text voice: how the words inside a block read (the model's \`text_align\`, the block's word or the board's
   default). The voice is a class on the block's wrapper and reaches the words by inheritance; a text-align only
   moves words that sit in a line box filling the available width, so where a block keeps its words in a
   shrink-wrapped box, the voice first opens that box (below). The box stays exactly where placement put it, and
   only blocks whose draw is words (heading, text, stat, callout) ever carry it. Left is how words read anyway,
   so a board with no ask grows no class and no wrapper. */
.hb-ta-center { text-align: center; }
.hb-ta-right { text-align: right; }
/* The line width a voice needs: text-align is no property of a shrink-wrapped flex item \u2014 a body that hugs its
   words has no free line for the words to travel on. heading and text are block boxes that already fill their
   column; a lone stat card fills its column and its label, value and change lines stretch across the card; only
   the callout sets its words in a non-growing body beside the fixed icon, so where a voice asks, that body is
   opened to the row beside the icon. Scoped to the voice classes on purpose: a callout nobody asked about keeps
   every rect it always had. A new text-bearing kind joins TEXT_BEARING (core/Blocks.tsx) only once its words
   measure at their voice in the Chrome probe (tests/test_layout_alignment.py). */
.hb-ta-center .hb-callout-body, .hb-ta-right .hb-callout-body { flex: 1 1 auto; min-width: 0; }
/* A placed kpis row (maintainer note 2): the cards are no ordinary card \u2014 the row is one grid whose auto-fill
   tracks eat the whole column and park the cards left, so an auto margin on a box that wide never moves
   (and the wrapper, display:flow-root, fills the width by design). Placed, the empty tracks collapse
   (auto-fit) and the used ones gather where the ask put them; the grid's box keeps filling the column and a
   card's own rects stay exactly as the unplaced row measured them. Left asks grow no wrapper at all, so the
   shipped default row is untouched by these rules \u2014 every selector here sits under a placement class. */
.hb-place.hb-place-center > .hb-kpis,
.hb-place.hb-place-right > .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(130px, 200px)); }
.hb-place.hb-place-center > .hb-kpis { justify-content: center; }
.hb-place.hb-place-right > .hb-kpis { justify-content: end; }
/* The follow-up strip: the quiet line of taps (core/FollowUps.tsx) a board grows when its envelope offers
   follow-ups. The row is width:0 + min-width:100% on purpose \u2014 the same trick a shipped tools row uses:
   it fills the board's column without ever contributing its own width to a fit-content hug, so the strip can
   never widen a board that hugs. Pills WRAP their labels and the row WRAPS its pills: the whole message is the
   point of the tap, so no board is too narrow to read one \u2014 height may grow, width never, nothing clips, no
   nowrap and no ellipsis. Pinned in real Chrome by tests/test_follow_ups_chrome.py. */
.hb-followups {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 8px;
  width: 0;
  min-width: 100%;
  box-sizing: border-box;
  padding: 2px 0 0;
}
.hb-followups .hb-pill {
  flex: 0 1 auto;
  min-width: 0;
  min-height: 28px;
  padding: 4px 12px;
  font-size: calc(12 * var(--hb-px, 1px));
}
.hb-followups .hb-followup-label { min-width: 0; white-space: normal; overflow-wrap: anywhere; }
/* The word the strip says is only ever the host's own answer to the LAST tap (core/FollowUps.tsx), and it
   follows the row's rule: WRAP, never clip \u2014 height may grow, width never. At rest it carries no text and
   costs the board nothing. */
.hb-followups-said {
  flex: 0 1 auto;
  min-width: 0;
  white-space: normal;
  overflow-wrap: anywhere;
  font-size: calc(12 * var(--hb-px, 1px));
  color: var(--hb-muted);
}

/* The provenance footer: one quiet line a board grows under itself. It speaks only the board's own source
   data that the flow has not already shown \u2014 a board drawing a source block says its sources there, once,
   and the line echoes nothing (maintainer note 2026-11-25) \u2014 plus, when and only when the plugin host itself
   knows this view keeps refreshing (a kept dashboard), the word Live, which stands alone when the page has
   no source block at all (Today's shape). Nothing new is asked of the model; the parts are plain spans of
   the line's own voice. The badge always carries its word; colour (the existing good green for Live) only
   sits beside it. A board with nothing to say and no live host never grows this node at all. */
.hb-provenance {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px;
  margin-top: 2px;
  font-size: calc(11.5 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-provenance-dot { opacity: 0.7; }
.hb-provenance-badge {
  padding: 0 7px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 999px;
  font-size: calc(10.5 * var(--hb-px, 1px));
  color: var(--hb-ink-2);
}
.hb-provenance-badge[data-live="live"] {
  color: var(--hb-good);
  border-color: color-mix(in srgb, var(--hb-good) 45%, transparent);
}
`;var B2=`/* Pieces several blocks share: cards, chips, pill buttons and the motion they use. */
/* A block that threw while drawing: a quiet one-line note in its place (core/Blocks.tsx). */
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-block-failed, :is(.hb-blocks, .hb-tag) p.hb-block-failed {
  margin: 0;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
/* What Hermes Desktop gives the lists, quotes, headings, table heads and links of a reply (a margin, a line at the side,
   another weight), set back to what a browser gives them. :where() weighs nothing, so every rule of a block goes first;
   over the host's own rules it is styles/aboveHost.ts that puts it. */
:where(.hb-blocks, .hb-tag) :where(li) { margin-block: 0; padding-inline-start: 0; }
:where(.hb-blocks, .hb-tag) :where(blockquote) { padding-inline-start: 0; border-inline-start: 0; }
:where(.hb-blocks, .hb-tag) :where(h1, h2, h3, h4) { line-height: inherit; color: inherit; }
:where(.hb-blocks, .hb-tag) :where(th) { font-weight: bold; color: inherit; }
:where(.hb-blocks, .hb-tag) :where(a) { text-underline-offset: auto; }
/* Cards */
.hb-card {
  background: var(--hb-card);
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  padding: 14px 16px;
}
.hb-card-title {
  font-size: calc(16 * var(--hb-px, 1px));
  line-height: calc(22 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
}
/* Chips */
.hb-chip {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 4px;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: calc(18 * var(--hb-px, 1px));
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
/* The soft and warn chips' text (and the warn-coloured text of table falls, KPI falls, a derived source kind, a widget
   note and a blocked checklist state) is the accent, or the warn colour, mixed toward the ink WHERE IT IS DRAWN. Not a
   token worked out once on the board: a story sets its own accent, ink and warn (ink is dark on a light page), and would
   inherit a finished colour made for the page. --hb-accent-ink alone (links, pills) reads only ~4.0-4.4:1 on the tint. */
.hb-chip-soft { background: var(--hb-accent-soft); color: color-mix(in srgb, var(--hb-accent) 55%, var(--hb-ink)); }
.hb-chip-good { background: color-mix(in srgb, var(--hb-good) 14%, transparent); color: var(--hb-good); }
.hb-chip-warn { background: color-mix(in srgb, var(--hb-warn) 13%, transparent); color: color-mix(in srgb, var(--hb-warn) 65%, var(--hb-ink)); }
.hb-chip-plain { background: var(--hb-well); color: var(--hb-ink-2); }
/* Pill buttons that act (actions, button, a form's Send): soft for buttons in a reply, solid for a form's Send. */
.hb-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  max-width: 100%;
  padding: 7px 14px;
  border: 0;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: calc(18 * var(--hb-px, 1px));
  text-align: left;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.15s ease, transform 0.1s var(--hb-ease-out);
}
.hb-pill svg { flex: none; }
.hb-pill:hover { background: color-mix(in srgb, var(--hb-accent) 22%, transparent); }
.hb-pill:active { transform: scale(0.97); }
.hb-pill:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-pill-solid { background: var(--hb-accent); color: var(--hb-on-accent); }
.hb-pill-solid:hover { background: color-mix(in srgb, var(--hb-accent) 86%, #000); }
.hb-pill:disabled { opacity: 0.45; cursor: default; transform: none; }
.hb-pill-solid:disabled:hover { background: var(--hb-accent); }
/* Motion: a panel appearing (section, tabs, photo overlay) and a bar growing (bar, progress). */
.hb-appear { animation: hb-appear 0.22s var(--hb-ease-out); }
@keyframes hb-appear { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@keyframes hb-grow { from { transform: scaleX(0); } }
@media (prefers-reduced-motion: reduce) {
  .hb-pill { transition: none; }
  .hb-appear { animation: none; }
}
`;var L2=`/* The block tag's own states */
.hb-state {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0;
  padding: 10px 14px;
  max-width: 100%;
  border-radius: 14px;
  background: color-mix(in srgb, var(--foreground, #1f2328) 5%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(13 * var(--hb-px, 1px));
}
.hb-pulse { animation: hb-pulse 1.2s ease-in-out infinite; }
@keyframes hb-pulse { 50% { opacity: 0.45; } }
@media (prefers-reduced-motion: reduce) {
  .hb-pulse { animation: none; }
}

/* --- Living Boards ---------------------------------------------------------------------------
   The quiet row a live board says under itself, and the pointer a later tag of the same address
   draws instead of a second board. Both sit OUTSIDE .hb-blocks (the board's own DOM is untouched)
   and animate nothing: with no motion of their own there is nothing for prefers-reduced-motion
   to still. Colors ride the app's own variables with fallbacks, as the chrome row's do. */
.hb-live {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  align-items: center;
  margin-top: 10px;
  padding: 6px 10px;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 10%, transparent);
  border-radius: 10px;
  background: color-mix(in srgb, var(--background, #ffffff) 60%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.hb-live-line { display: inline-flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.hb-live-mark { color: var(--ui-success, #1a7f37); }
.hb-live-version { font-weight: 600; color: var(--foreground, #1f2328); }
.hb-live-addr {
  font-family: ui-monospace, monospace;
  font-size: calc(11 * var(--hb-px, 1px));
  padding: 1px 6px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--foreground, #1f2328) 7%, transparent);
}
.hb-live-history, .hb-live-back, .hb-link-chip {
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font: inherit;
  padding: 1px 10px;
  cursor: pointer;
}
.hb-live-history[aria-pressed="true"], .hb-link-chip[aria-expanded="true"] {
  border-color: var(--theme-primary, #e0a83c);
  color: var(--foreground, #1f2328);
}
.hb-links { display: inline-flex; flex-wrap: wrap; gap: 8px; align-items: center; }
.hb-links-label { font-style: italic; }
.hb-link { display: contents; }
.hb-linked {
  width: 100%;
  margin-top: 4px;
  padding: 10px 12px;
  border: 1px dashed color-mix(in srgb, var(--foreground, #1f2328) 22%, transparent);
  border-radius: 10px;
}
.hb-linked-head {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 8px;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  overflow-wrap: anywhere;
}
.hb-linked-gone { color: var(--ui-text-tertiary, #6b7280); font-style: italic; }
.hb-live-pointer {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  margin: 6px 0;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(13 * var(--hb-px, 1px));
  overflow-wrap: anywhere;
}
/* Export affordance (host/ExportChrome.tsx): deterministic host acts \u2014 a chart's PNG (the SVG kinds and
   the DOM-drawn bars alike), a table's CSV, and the whole board's Markdown (from the ONE host writer, the
   /blocks/<id>/markdown door) or JSON (the stored envelope the page already holds). The board menu sits in
   the tag's top corner, in ONE STACK with #72's expand button: the expand owns the
   very top (6px), the board menu rides below it (42px), its popover below both (74px) \u2014 all at the tag's right
   edge, never sharing a spot. A block's own corner control (host/ExportChrome.tsx cornerOf) knows this stack's
   width and band and slides LEFT of it, clamped inside its own block. The per-block corner buttons live in a layer OUTSIDE .hb-blocks: the
   board's drawing stays exactly what it always was, the one mounted instance is never re-rendered by the
   chrome, and the walk pairs data with the elements the reader is looking at. Every exportable block's
   button is ALWAYS in the DOM and in the tab order (keyboard readers reach it without a mouse); at rest
   it is merely invisible and unreachable to the pointer (opacity 0, pointer-events none \u2014 neither keeps
   focus away), and the pointer lights its corner while any focus, especially a keyboard one, shows it
   whole. The menu's word (a failure) and the corner's word (no 2D painting here) WRAP: they may grow
   taller, never wider than their box, the rule every status word here keeps. Controls sit outside
   .hb-blocks, so --hb-* tokens are undefined here: the app tokens, with fallbacks. The tag itself takes
   position:relative and no part in layout beyond what it had \u2014 it only anchors the layer and the menu. */
.hb-export {
  position: absolute;
  top: 42px;
  right: 6px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 85%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  cursor: pointer;
  opacity: 0;
}

/* Expand / full-screen board (host/BlockTag.tsx): the images strip's full-size overlay pattern, raised to a
   whole board \u2014 the photo scrim's own numbers (fixed, same z, same appear animation) and the same way of
   closing (Escape, the scrim, a close control). One honest correction: a stateless photo may be re-drawn at
   full size, a board may not \u2014 its blocks carry live state. So the host wrapper (.hb-board-host) is a plain
   block container at rest, costing the inline board nothing, and IS the dialog while expanded: the ONE drawn
   .hb-blocks is lifted into it, not duplicated, and settles back into flow on close. The control lives
   OUTSIDE .hb-blocks and out of flow (absolute); it stays quiet until the pointer is on the board or the key
   reaches it. Inside the dialog the board's 1100px reading cap lifts, so full-width blocks ride the wider
   container, while every .hb-blocks > X cap (the 720px cards, the fit-content table) is the board's own rule
   and keeps its number in both views. Chrome measures exactly that (tests/test_expand_fullscreen.py). */
.hb-tag { position: relative; }
.hb-expand {
  position: absolute;
  top: 6px;
  right: 6px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 85%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  cursor: pointer;
  opacity: 0;
}
.hb-tag:hover .hb-expand, .hb-expand:focus-visible { opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .hb-expand { transition: none; }
}
.hb-board-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: rgba(0, 0, 0, 0.82);
  animation: hb-appear 0.18s ease-out;
  /* Shown as a popover (host/BlockTag.tsx): put back what the browser's own popover look takes away. */
  margin: 0;
  width: auto;
  height: auto;
  max-width: none;
  max-height: none;
  overflow: hidden;
  border: 0;
  color: inherit;
}
/* The wider container, in the ONE shipped rule: the expanded board box is a single element \u2014 it sheds the
   reading cap and its margin (folded into the panel's own padding) and carries the paper of its own accord.
   The caps are .hb-blocks > X rules, scoped to the blocks themselves \u2014 this selector reaches none of them. */
.hb-board-overlay .hb-blocks {
  box-sizing: border-box;
  width: min(1600px, 100%);
  max-width: none;
  max-height: 100%;
  overflow: auto;
  margin: 0;
  padding: 24px;
  border-radius: 16px;
  background: var(--background, Canvas);
}
/* The expanded box caps its height and scrolls, so its blocks keep their own height: as flex items they would
   otherwise shrink to fit, and a card that clips its overflow (a table) collapses to a thin strip. */
.hb-board-overlay .hb-blocks > *,
.hb-board-overlay .hb-blocks > .hb-slot > * { flex-shrink: 0; }  /* a slot draws no box: its block is the item */
.hb-overlay-close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 9px;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  cursor: pointer;
}
.hb-overlay-close:hover { background: rgba(0, 0, 0, 0.65); }
/* The board's own Close says its word: an icon alone is easy to miss on a full-window view. */
.hb-overlay-close.hb-board-close {
  z-index: 5;
  gap: 6px;
  width: auto;
  min-width: 64px;
  height: 36px;
  padding: 0 12px;
  border-color: rgba(255, 255, 255, 0.55);
  background: rgba(0, 0, 0, 0.62);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  font-weight: 650;
}
.hb-overlay-close.hb-board-close:hover { background: rgba(0, 0, 0, 0.78); }
.hb-overlay-close.hb-board-close:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.hb-overlay-close-word { white-space: nowrap; }

.hb-tag:hover .hb-export, .hb-export:focus-visible, .hb-export[aria-expanded="true"] { opacity: 1; }
.hb-export-menu {
  position: absolute;
  top: 74px;
  right: 6px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 150px;
  max-width: 240px;
  padding: 4px;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 10px;
  background: var(--background, #ffffff);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
}
.hb-export-menu > button {
  display: block;
  width: 100%;
  padding: 6px 10px;
  border: 0;
  border-radius: 7px;
  background: none;
  color: var(--foreground, #1f2328);
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  text-align: left;
  cursor: pointer;
}
.hb-export-menu > button:hover, .hb-export-menu > button:focus-visible {
  background: color-mix(in srgb, var(--foreground, #1f2328) 7%, transparent);
}
.hb-export-failed {
  padding: 4px 10px 6px;
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  white-space: normal;
  overflow-wrap: anywhere;
}
.hb-export-layer { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.hb-export-btn {
  position: absolute;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  padding: 0;
  border: 1px solid color-mix(in srgb, var(--foreground, #1f2328) 14%, transparent);
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 88%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  cursor: pointer;
  opacity: 0;              /* invisible at rest, never in the pointer's way \u2014 and still in the tab order */
  pointer-events: none;
}
.hb-export-btn.lit, .hb-export-btn:hover, .hb-export-btn:focus-visible {
  opacity: 1;
  pointer-events: auto;
  color: var(--foreground, #1f2328);
  background: var(--background, #ffffff);
}
.hb-export-said {
  position: absolute;
  max-width: 220px;
  padding: 4px 8px;
  border-radius: 8px;
  background: color-mix(in srgb, var(--background, #ffffff) 90%, transparent);
  color: var(--ui-text-tertiary, #6b7280);
  font-size: calc(12 * var(--hb-px, 1px));
  white-space: normal;
  overflow-wrap: anywhere;
}
/* While a details sheet is up (core/info/InfoSheet.tsx) the board's tools rest. A tap on a touch screen leaves the
   board "hovered", which would light them under the sheet's dim. (After the hover rules above, so it wins.) */
.hb-tag:has(.hb-info-sheet-layer) :is(.hb-expand, .hb-export, .hb-export-layer) { opacity: 0; pointer-events: none; }
/* Where a tap went when it did not reach the chat (host/spoken.tsx): one quiet line under the board. It sits in the
   reply beside the board, outside .hb-blocks and .hb-tag, and is a div, not a paragraph, so the host rules for
   reply paragraphs (their font size and gap) never reach it. */
.hb-send-note { margin: 6px 2px 0; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var _2=`/* Small pieces: heading, text, divider, badge, link, image, bar */
.hb-heading { font-size: calc(16 * var(--hb-px, 1px)); line-height: calc(22 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: -0.01em; margin-top: 4px; }
.hb-text { color: var(--hb-ink-2); }
.hb-text strong { color: var(--hb-ink); font-weight: 650; }
.hb-divider { height: 1px; background: var(--hb-line); margin: 2px 0; }

.hb-badge { display: flex; align-items: center; }
.hb-link a {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-accent-ink);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.hb-image { margin: 0; display: flex; flex-direction: column; gap: 6px; }
.hb-image img {
  display: block;
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  background: var(--hb-well);
}
.hb-image figcaption { padding: 0 4px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-bar { display: flex; flex-direction: column; justify-content: center; gap: 6px; padding: 11px 14px; }
.hb-bar-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; font-size: calc(13 * var(--hb-px, 1px)); }
.hb-bar-label { flex: 1 0 auto; font-weight: 600; color: var(--hb-ink-2); }
.hb-bar-amount { color: var(--hb-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-bar-track { height: 8px; border-radius: 999px; background: var(--hb-accent-soft); overflow: hidden; }
.hb-bar-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-accent); }
.hb-bar-fill { transform-origin: left; animation: hb-grow 0.9s var(--hb-ease-out); }
@media (prefers-reduced-motion: reduce) {
  .hb-bar-fill { animation: none; }
}
`;var D2=`.hb-source { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-source a { color: inherit; text-decoration: underline; text-underline-offset: 2px; }
.hb-source-list { display: flex; flex-direction: column; gap: 5px; }
.hb-source-head { color: var(--hb-ink-2); font-weight: 600; }
.hb-source-rows { display: flex; flex-direction: column; gap: 4px; margin: 0; padding: 0; list-style: none; }
.hb-source-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 5px; min-width: 0; }
.hb-source-n { color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-source-kind {
  padding: 1px 6px; border-radius: 999px; font-size: calc(10 * var(--hb-px, 1px)); line-height: calc(15 * var(--hb-px, 1px));
  background: var(--hb-well); color: var(--hb-ink-2);
}
.hb-source-kind-web { background: var(--hb-accent-soft); color: var(--hb-accent-ink); }
.hb-source-kind-tool { color: var(--hb-good); }
.hb-source-kind-derived { color: color-mix(in srgb, var(--hb-warn) 65%, var(--hb-ink)); }
.hb-source-accessed { color: var(--hb-muted); }
.hb-source-note { flex-basis: 100%; padding-left: 16px; color: var(--hb-ink-2); }
`;var H2=`.hb-callout strong { color: var(--hb-ink); font-weight: 650; }
.hb-callout {
  display: flex;
  gap: 10px;
  padding: 11px 14px;
  border-radius: 14px;
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(19 * var(--hb-px, 1px));
}
.hb-callout-icon { flex: none; margin-top: 1px; }
.hb-callout-body { min-width: 0; color: var(--hb-ink-2); }
.hb-callout-title { font-weight: 700; color: var(--hb-ink); }
.hb-callout-info { background: var(--hb-accent-soft); }
.hb-callout-info .hb-callout-icon { color: var(--hb-accent-ink); }
.hb-callout-tip { background: color-mix(in srgb, var(--hb-good) 11%, transparent); }
.hb-callout-tip .hb-callout-icon { color: var(--hb-good); }
.hb-callout-warn { background: color-mix(in srgb, var(--hb-warn) 10%, transparent); }
.hb-callout-warn .hb-callout-icon { color: var(--hb-warn); }
`;var $2=`/* Headline numbers */
/* Keep the grid for short rows, older engines and surfaces with their own tracks. */
.hb-kpis {
  --hb-kpi-gap: 8px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(130px, 200px));
  gap: var(--hb-kpi-gap);
}
/* At 500px three 130px cards fit, but auto-fill counts 200px tracks and leaves one card alone.
   When a full line won't fit, stack three cards or pair four. Round the shortfall UP to a full
   line: even a fractional pixel short must switch all the cards together. Round the minimum to
   whole pixels first so the fit test and the sum of the actual card widths agree at larger fonts. */
@supports (flex-basis: round(up, 1px - 100%, 1px)) {
  .hb-kpis:not(:where(.hb-dash *, .hb-story-block *, .hb-notes-figure *)):has(> :is(:nth-child(3), :nth-child(4)):last-child) {
    display: flex;
    flex-wrap: wrap;
    --hb-kpi-min: round(up, 130 * var(--hb-px, 1px), 1px);
    --hb-kpi-fit: calc(3 * var(--hb-kpi-min) + 2 * var(--hb-kpi-gap));
    --hb-kpi-fallback: 100%;
    &:has(> :nth-child(4)) {
      --hb-kpi-fit: calc(4 * var(--hb-kpi-min) + 3 * var(--hb-kpi-gap));
      --hb-kpi-fallback: calc((100% - var(--hb-kpi-gap)) / 2);
    }
    & > .hb-kpi {
      --hb-kpi-shortfall: round(up, var(--hb-kpi-fit) - 100%, var(--hb-kpi-fit));
      flex: 1 1 max(var(--hb-kpi-min), min(var(--hb-kpi-fallback), var(--hb-kpi-shortfall)));
      max-width: calc(200 * var(--hb-px, 1px));
    }
  }
}
.hb-kpi { display: flex; flex-direction: column; gap: 2px; min-width: 0; padding: 10px 12px; }
.hb-kpi-label { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 500; color: var(--hb-muted); }
.hb-kpi-value {
  font-size: calc(22 * var(--hb-px, 1px));
  line-height: 1.2;
  font-weight: 650;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
/* Counting up: the figure keeps its place unseen, and the count is laid over it. Only the figure takes room, so a
   count that is for a moment wider than its figure never changes the tile's size. */
.hb-kpi-value-counting { position: relative; }
.hb-kpi-value-counting > [aria-hidden="true"] { position: absolute; left: 0; top: 0; white-space: nowrap; }
.hb-kpi-settled { opacity: 0; }
.hb-kpi-value-text { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 700; }
/* A value nobody measured: the words in the quiet text colour, so the card doesn't read as a figure. */
.hb-kpi-value-empty { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-kpi-change { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; font-variant-numeric: tabular-nums; }
.hb-kpi-up { color: var(--hb-good); }
.hb-kpi-down { color: color-mix(in srgb, var(--hb-warn) 65%, var(--hb-ink)); }
.hb-kpi-flat { color: var(--hb-muted); }
/* A card where a fall is the good news (invert_tone): the two directions keep their class and swap their tone. */
.hb-kpi-change.hb-kpi-invert.hb-kpi-up { color: color-mix(in srgb, var(--hb-warn) 65%, var(--hb-ink)); }
.hb-kpi-change.hb-kpi-invert.hb-kpi-down { color: var(--hb-good); }
.hb-kpi-spark { display: block; width: 100%; height: 28px; margin-top: 6px; overflow: visible; }
.hb-kpi-spark path {
  fill: none;
  stroke: var(--hb-chart-1);
  stroke-width: 1.75;
  stroke-linejoin: round;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}
/* A tile with details: a tap anywhere on it opens them, the \u24D8 is in its top-right corner (the label keeps clear of it),
   and the open details take the one place after the row (core/info/ItemPeek.tsx). */
.hb-kpi-info { position: relative; cursor: pointer; }
.hb-kpi-info > .hb-kpi-label { padding-inline-end: calc(22px + var(--hb-info-shift, 0px)); }
.hb-kpi-info > .hb-info-mark { position: absolute; top: 8px; right: calc(8px + var(--hb-info-shift, 0px)); }
`;var I2=`/* Cards: a compact wall of project cards. One border, one radius, one padding per card \u2014 no nested panels. A 2-up grid
   on a wide board, a single column when narrow. Colours are tokens only, so light/dark and every theme follow. */
.hb-cards { display: grid; gap: var(--hb-gap, 10px); align-items: start; }  /* a short card keeps its own height */
/* A board that states columns: 2, and a board that says nothing at all, keep the auto-fit that shipped boards draw. */
.hb-cards-2,
.hb-cards-auto { grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); }
.hb-cards-1 { grid-template-columns: minmax(0, 1fr); }
/* Three up needs about 1100px of THE WALL, not of the window: the same board is drawn in a chat column, in the
   Mission Control pane (~380-700px) and in the webapp, so the wall measures its own frame and collapses to two
   below ~1100px and to one below ~720px. 1099 (not 1100) because a board stops at a 1100px reading width in chat
   (tokens.css): that board is exactly the consumer's ask \u2014 three 360px cards, six on a screen \u2014 and must not
   collapse. The media queries are the fallback for engines without container queries; the container rules come
   last, so a narrow pane wins over a wide window. */
.hb-cards-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
@media (max-width: 1099px) { .hb-cards-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 720px) { .hb-cards-3 { grid-template-columns: minmax(0, 1fr); } }
.hb-cards-frame { container-type: inline-size; }
@container (max-width: 1099px) { .hb-cards-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 720px) { .hb-cards-3 { grid-template-columns: minmax(0, 1fr); } }

/* A two-up wall that holds a hero: the hero takes the whole row and the cards beside it sit in exactly two tracks.
   An auto-fit would put three ordinary cards on a 1000px wall, which is not what "2-up beside a hero" means (the spec
   asks for the hero full width and the rest 2-up). The wall measures itself, so a chat column, a narrow pane and the
   webapp all collapse to one track below ~620px \u2014 about the width where two 300px cards stop fitting. */
.hb-cards-2.hb-cards-hero,
.hb-cards-auto.hb-cards-hero { grid-template-columns: repeat(2, minmax(0, 1fr)); }
@media (max-width: 620px) { .hb-cards-2.hb-cards-hero, .hb-cards-auto.hb-cards-hero { grid-template-columns: minmax(0, 1fr); } }
@container (max-width: 620px) { .hb-cards-2.hb-cards-hero, .hb-cards-auto.hb-cards-hero { grid-template-columns: minmax(0, 1fr); } }

/* Shelves: labelled groups of cards inside one block, each group its own wall. */
.hb-cards-shelves { display: flex; flex-direction: column; gap: 18px; }
.hb-card-shelf { display: flex; flex-direction: column; gap: 8px; }
.hb-card-shelf-label {
  margin: 0;
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--hb-muted);
}

.hb-cards > .hb-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: var(--hb-card-pad-y, 14px) var(--hb-card-pad-x, 16px);
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-card);
  min-width: 0;
}

/* A card that asks for the whole row (span 2 on a two-up wall): same anatomy, a slightly larger title. */
.hb-card-wide { grid-column: 1 / -1; }
.hb-card-wide .hb-card-title { font-size: calc(17 * var(--hb-px, 1px)); line-height: calc(22 * var(--hb-px, 1px)); }

.hb-card-head { display: flex; align-items: flex-start; gap: 10px; }
.hb-card-titles { min-width: 0; flex: 1; }
:where(.hb-cards > .hb-card) .hb-card-title { margin: 0; font-size: calc(15.5 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); font-weight: 650; letter-spacing: -0.01em; }

.hb-card-chip {
  flex: none;
  align-self: flex-start;
  padding: 2px 10px;
  border: 1px solid currentColor;
  border-radius: 999px;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 700;
  line-height: calc(18 * var(--hb-px, 1px));
  letter-spacing: 0.02em;
  text-transform: capitalize;
}

/* The status chip is the card's headline word (12px, bold, tone-coloured); the tags beside it are the small print. Up to three tiny tags: muted and unchanging, never the colour of \`needs\`. They truncate
   instead of wrapping, and the row does not exist at all when a card has none. */
.hb-card-tags { display: flex; flex: none; gap: 4px; margin: 0; padding: 0; list-style: none; max-width: 45%; }
.hb-card-tag, :is(.hb-blocks, .hb-tag) li.hb-card-tag {
  min-width: 0;
  padding: 1px 6px;
  border: 1px solid var(--hb-line);
  border-radius: 999px;
  background: var(--hb-well);
  color: var(--hb-muted);
  font-size: calc(10 * var(--hb-px, 1px));
  font-weight: 500;
  line-height: calc(14 * var(--hb-px, 1px));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hb-card-band { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; }
.hb-card-ring-wrap { flex: 0 0 auto; min-width: 64px; max-width: 100%; display: flex; flex-direction: column; align-items: center; }
.hb-card-ring { flex: none; }
.hb-card-ring-caption { margin: 0; text-align: center; white-space: normal; overflow-wrap: break-word; word-break: keep-all; max-width: 100%; hyphens: none; font-size: calc(11 * var(--hb-px, 1px)); line-height: calc(14 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
/* The stage word is ONE caption line under the ring (11px, whole). It may be as wide as the card's content; only a label
   with spaces may wrap, and only at the spaces. Never truncated, abbreviated, ellipsised or broken inside a word. */
.hb-card-ring-wrap-sm { min-width: 52px; margin-right: 12px; /* the 12px the small ring gives up stay as margin */ }

.hb-card-metrics { flex: 1 1 120px; min-width: 0; margin: 0; display: flex; flex-direction: column; gap: 3px; }
.hb-card-metric { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); }
.hb-card-metric dt { color: var(--hb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-card-metric dd { margin: 0; display: flex; align-items: center; gap: 6px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-card-spark { flex: none; width: 64px; height: 20px; overflow: visible; }
.hb-card-spark path { fill: none; stroke: var(--hb-accent); stroke-width: 1.5; opacity: 0.75; vector-effect: non-scaling-stroke; }

/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-card-needs, :is(.hb-blocks, .hb-tag) p.hb-card-needs { display: flex; align-items: center; gap: 7px; margin: 0; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); }
.hb-card-dot { flex: none; width: 7px; height: 7px; border-radius: 999px; background: currentColor; }

.hb-card-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 2px; }
.hb-card-fresh { font-size: calc(10.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
/* A stale card's figures are old: the freshness line dims and a plain word says so (never colour alone). */
.hb-card-fresh-dim { opacity: 0.65; }
.hb-card-stale {
  flex: none;
  padding: 0 6px;
  border: 1px solid var(--hb-line);
  border-radius: 999px;
  color: var(--hb-muted);
  font-size: calc(10 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: calc(15 * var(--hb-px, 1px));
  letter-spacing: 0.02em;
}
.hb-card-acts { display: flex; align-items: center; gap: 8px; margin-left: auto; flex: none; }
.hb-card-action {
  flex: none;
  padding: 3px 9px;
  border: 1px solid var(--hb-line);
  border-radius: 8px;
  background: transparent;
  color: var(--hb-accent-ink);
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}
.hb-card-action:hover { background: var(--hb-accent-soft); }
.hb-card-action:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }

/* A card's second action is the quieter one: a plain text link, no border, no fill. */
.hb-card-secondary {
  flex: none;
  padding: 0;
  border: 0;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}
.hb-card-secondary:hover { color: var(--hb-accent-ink); }
.hb-card-secondary:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }

/* Compact boards retighten the card's own rhythm (the padding already follows the density tokens). */
.hb-blocks[data-density="compact"] .hb-cards > .hb-card { gap: 6px; }
.hb-blocks[data-density="compact"] .hb-card-metrics { gap: 2px; }

.hb-tone-good { color: var(--hb-good); }
.hb-tone-warn { color: var(--hb-warn); }
.hb-tone-bad { color: var(--hb-warn); }
.hb-tone-neutral { color: var(--hb-muted); }

@media (prefers-reduced-motion: reduce) {
  .hb-card-action { transition: none; }
}


/* Card facts: owner \xB7 milestone \xB7 trend \xB7 budget \xB7 ARR (only the ones set). */
.hb-card-facts { display: flex; flex-wrap: wrap; gap: 10px 16px; margin: 8px 0 0; padding: 8px 0 0; border-top: 1px dashed var(--hb-line); }
.hb-card-facts > div { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.hb-card-facts dt { font-size: calc(9.5 * var(--hb-px, 1px)); text-transform: uppercase; letter-spacing: 0.05em; color: var(--hb-muted); }
.hb-card-facts dd { margin: 0; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink); }

/* Keep headers and actions inside cards in narrow containers. */
.hb-card-foot { flex-wrap: wrap; }
.hb-card-acts { flex: 0 1 auto; min-width: 0; max-width: 100%; flex-wrap: wrap; }
.hb-card-action, .hb-card-secondary {
  max-width: 100%;
  min-width: 0;
  white-space: normal;
  overflow-wrap: anywhere;
}
.hb-card-head { flex-wrap: wrap; }
.hb-card-titles { flex: 1 1 120px; }

/* A card with details: a tap on its body opens them (its buttons and links keep their own), the \u24D8 ends its head row, and
   the open details take a row of their own right after it, the notch under the \u24D8 (ItemPeek.tsx). */
.hb-card-open { cursor: pointer; }
.hb-card-head > .hb-info-mark { margin: -1px calc(var(--hb-info-shift, 0px) - 4px) -1px 0; }
.hb-cards > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
`;var U2=`/* Tasks: work-order / action-item cards. */
.hb-tasks { margin: 0; padding: 14px 16px 10px; }
.hb-task-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.hb-task-hit { display: flex; gap: 10px; align-items: flex-start; width: 100%; text-align: left; background: none; border: 0; padding: 6px 8px; border-radius: 10px; font: inherit; color: inherit; }
button.hb-task-hit { cursor: pointer; }
button.hb-task-hit:hover { background: var(--hb-well); }
.hb-task-box { flex: none; width: 18px; text-align: center; font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; line-height: calc(20 * var(--hb-px, 1px)); }
.hb-task-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.hb-task-title { font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; line-height: calc(19 * var(--hb-px, 1px)); }
.hb-task-done { text-decoration: line-through; color: var(--hb-muted); }
.hb-task-meta { display: flex; flex-wrap: wrap; gap: 8px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-task-owner { color: var(--hb-ink-2); }
.hb-task-prio { text-transform: uppercase; letter-spacing: 0.03em; font-weight: 700; font-size: calc(10 * var(--hb-px, 1px)); }
.hb-task-note { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
/* A task with details: the \u24D8 ends its row, level with the title; the open details take a line of their own under it,
   the notch under the \u24D8. A task without \`run\` opens them on a tap anywhere. */
.hb-task-has { display: flex; flex-wrap: wrap; align-items: flex-start; }
.hb-task-has > .hb-task-hit { flex: 1 1 0; width: auto; min-width: 0; }
.hb-task-has > .hb-info-mark { margin: 4px calc(8px + var(--hb-info-shift, 0px)) 0 0; }
.hb-task-has > .hb-info-peek { flex: 1 0 100%; margin: 4px 0 8px; }
.hb-task-open { cursor: pointer; }
.hb-task-open:hover { background: var(--hb-well); }
`;var j2=`/* Result: a delivered result card. */
.hb-result { margin: 0; padding: 14px 16px 12px; border: 1px solid var(--hb-line); border-radius: 14px; background: var(--hb-card); }
.hb-result-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 650; margin-bottom: 6px; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-result-body, :is(.hb-blocks, .hb-tag) p.hb-result-body { margin: 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.5; color: var(--hb-ink); white-space: pre-wrap; }
.hb-result-sources { margin: 10px 0 0; padding: 0 0 0 16px; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-result-sources a { color: var(--hb-accent-ink); }
.hb-result-model { margin-top: 8px; font-size: calc(10.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
`;var P2=`/* Suggestions: proposed changes to accept or skip. */
.hb-suggestions { margin: 0; padding: 14px 16px 10px; }
.hb-sug-list { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.hb-sug { display: flex; flex-direction: column; gap: 3px; padding: 9px 11px; border: 1px solid var(--hb-line); border-radius: 10px; background: var(--hb-card); }
.hb-sug-text { font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; }
.hb-sug-reason { font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-sug-actions { display: flex; gap: 8px; margin-top: 4px; }
.hb-sug-btn { padding: 3px 11px; border-radius: 8px; font: inherit; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; cursor: pointer; border: 1px solid var(--hb-line); background: transparent; }
.hb-sug-accept { color: var(--hb-good); border-color: color-mix(in srgb, var(--hb-good) 45%, transparent); }
.hb-sug-accept:hover { background: color-mix(in srgb, var(--hb-good) 12%, transparent); }
.hb-sug-skip { color: var(--hb-muted); }
.hb-sug-skip:hover { background: var(--hb-well); }
.hb-sug-btn:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var X2=`/* Timeline */
.hb-timeline { display: flex; flex-direction: column; gap: 14px; }
.hb-timeline-group { display: flex; flex-direction: column; }
.hb-timeline-group > .hb-chip { margin-bottom: 10px; }
.hb-stop { display: grid; grid-template-columns: 46px 22px 1fr; column-gap: 8px; }
/* Times that are long words ("Afternoon") get a column that holds one whole. */
.hb-timeline[data-times="words"] .hb-stop { grid-template-columns: calc(68 * var(--hb-px, 1px)) 22px 1fr; }
.hb-timeline[data-times="words"] .hb-info-peek { margin-left: calc(76 * var(--hb-px, 1px)); }
.hb-stop-time {
  padding-top: 2px;
  text-align: right;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-stop-rail { display: flex; flex-direction: column; align-items: center; }
.hb-stop-dot {
  display: grid;
  place-items: center;
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-stop-pip { width: 6px; height: 6px; border-radius: 999px; background: var(--hb-accent); }
.hb-stop-line { flex: 1; width: 1px; margin: 4px 0; background: var(--hb-line); }
.hb-stop-body { min-width: 0; }
.hb-stop-body-gap { padding-bottom: 14px; }
.hb-stop-title { font-size: calc(14.5 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); font-weight: 600; }
.hb-stop-place {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 1px;
  font-size: calc(12.5 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-stop-note { margin-top: 3px; font-size: calc(13 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
/* A stop with details: the \u24D8 sits after the title, a tap anywhere on the stop opens them, and the open details sit
   under the stop, in line with the rail. */
.hb-stop-open { cursor: pointer; }
.hb-stop-title .hb-info-mark { margin-inline-start: 6px; margin-block: -2px; }
.hb-timeline-group > .hb-info-peek { margin: 0 0 14px 54px; }
`;var Y2=`/* Containers. A row's small cards (stats, badges) end at the same height; a tall block never sits in a row
   (layout/read.ts draws that row as a stack). */
.hb-row { display: flex; flex-wrap: wrap; align-items: stretch; gap: 8px; }
.hb-row-cell { flex: 1 1 140px; min-width: 0; display: flex; flex-direction: column; }
.hb-row-cell > * { flex: 1; }
/* A block placed inside a row cell: the wrapper takes the flex:1 above and the block fills it, ending at the same
   height it would have sitting there directly. */
.hb-row-cell > .hb-place > * { height: 100%; }
/* Grid: each cell keeps its block's own height, top-aligned in its row. */
.hb-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; align-items: start; }
.hb-grid-cell { min-width: 0; display: flex; flex-direction: column; }
.hb-row-cell-own { flex: none; align-self: center; }
.hb-section { display: flex; flex-direction: column; gap: 8px; }
.hb-section-body { display: flex; flex-direction: column; gap: 10px; }
.hb-section .hb-card { background: var(--hb-well); border-color: transparent; }
.hb-section-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.hb-section-toggle .hb-card-title { flex: 1; min-width: 0; }
.hb-chevron { flex: none; color: var(--hb-muted); transition: transform 0.2s var(--hb-ease-out); }
.hb-chevron-open { transform: rotate(90deg); }
/* Tabs: underlined tab buttons in a bar that scrolls sideways when they don't fit, above one panel of blocks. */
.hb-tabs { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-tab-bar {
  display: flex;
  gap: 2px;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  border-bottom: 1px solid var(--hb-line);
}
.hb-tab-bar::-webkit-scrollbar { display: none; }
.hb-tab {
  flex: none;
  margin-bottom: -1px;
  padding: 7px 12px 8px;
  border: 0;
  border-bottom: 2px solid transparent;
  border-radius: 8px 8px 0 0;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.15s, border-color 0.15s, background 0.15s;
}
.hb-tab:hover { color: var(--hb-ink-2); background: var(--hb-well); }
.hb-tab-on, .hb-tab-on:hover { color: var(--hb-accent-ink); border-bottom-color: var(--hb-accent); background: none; }
.hb-tab:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
.hb-tab-badge { display: inline-block; min-width: 18px; margin-left: 6px; padding: 0 5px; border-radius: 99px;
  background: var(--hb-well); color: var(--hb-ink-2); font-size: calc(11 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); text-align: center;
  font-variant-numeric: tabular-nums; vertical-align: 1px; }
.hb-tab-on .hb-tab-badge { background: var(--hb-accent); color: var(--hb-on-accent); }
.hb-tab-panel { display: flex; flex-direction: column; gap: 10px; min-width: 0; }

/* Columns: dashboards side by side, each block at its own height (a short card beside a tall one stays short). */
.hb-columns { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 10px; align-items: start; }
.hb-column { min-width: 0; display: flex; flex-direction: column; gap: 10px; }
/* Beside other blocks a table's card fills its column or cell (on its own it hugs its columns); a place around it
   changes nothing about that. */
:is(.hb-column, .hb-grid-cell) > .hb-table-card,
:is(.hb-column, .hb-grid-cell) > .hb-place > .hb-table-card { width: auto; }
`;var F2=`/* Charts are drawn at their real width and fill their place inside a layout block (a column, a cell, a tab). At the
   top of a reply, placed or not, they stop at 720px; a long line (60+ points) takes the board's full width. */
.hb-chart { margin: 0; padding: 14px 16px 10px; }
.hb-blocks > .hb-chart:not(.hb-chart-wide),
.hb-blocks > .hb-place > .hb-chart:not(.hb-chart-wide),
.hb-blocks > .hb-slot > .hb-chart:not(.hb-chart-wide),
.hb-blocks > .hb-slot > .hb-place > .hb-chart:not(.hb-chart-wide) { max-width: 720px; }
.hb-chart-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.hb-chart-title {
  display: block;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
}
.hb-chart-figure { display: flex; align-items: baseline; gap: 8px; margin-top: 2px; min-width: 0; }
.hb-chart-big {
  font-size: calc(28 * var(--hb-px, 1px));
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.hb-chart-at {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(12 * var(--hb-px, 1px));
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-chart-other { margin-left: 8px; }
.hb-chart-plot { position: relative; margin-top: 8px; }
.hb-chart-svg { display: block; width: 100%; overflow: visible; touch-action: pan-y; user-select: none; }
.hb-chart-svg:focus-visible, .hb-pie-svg:focus-visible, .hb-hbar-grid:focus-visible {
  outline: 2px solid var(--hb-accent);
  outline-offset: 4px;
  border-radius: 4px;
}
.hb-chart-source { margin-top: 2px; text-align: right; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-chart-caveat { margin-top: 6px; font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.35; color: var(--hb-muted); overflow-wrap: anywhere; }
.hb-chart-axis-note { margin-top: 4px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }

/* Marks and text inside the drawings */
.hb-chart-axis, .hb-chart-tick { font-size: calc(11 * var(--hb-px, 1px)); fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-chart-value { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 500; fill: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-chart-end { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
/* Text drawn over lines (a change line's Start label): a rim of the page's colour behind the letters. */
.hb-chart-halo { paint-order: stroke; stroke: var(--hb-surface); stroke-width: 3px; stroke-linejoin: round; }
.hb-chart-rule { stroke: var(--hb-line); }
.hb-chart-rule-strong { stroke: var(--hb-line-strong); }
/* A waterfall's connector: the balance carried across to the next bar. A guide, so the gridline's colour, not the
   darker one an axis takes. */
.hb-waterfall-link { stroke: var(--hb-line); stroke-width: 1; }
.hb-chart-dot { stroke: var(--hb-surface); stroke-width: 2; }
/* Where a column has no value: a tick on the baseline in the no-data colour, so an unknown is not read as a zero. */
.hb-chart-gap { fill: var(--hb-well); }
/* A range's band: its series colour, soft, with the line colour as its edge. */
.hb-chart-band { fill-opacity: 0.2; stroke: var(--hb-line-strong); stroke-width: 1.25; }
.hb-chart-svg g, .hb-hbar-bar { transition: opacity 0.15s var(--hb-ease-out); }
.hb-chart-draw { animation: hb-chart-draw 1.2s var(--hb-ease-out) forwards; }
@keyframes hb-chart-draw { to { stroke-dashoffset: 0; } }

/* The hover card (ChartTip) */
.hb-tip {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 5;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 120px;
  padding: 8px 10px;
  border: 1px solid var(--hb-line);
  border-radius: 8px;
  background: var(--hb-surface);
  box-shadow: var(--hb-shadow);
  color: var(--hb-ink);
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 120ms var(--hb-ease-out);
}
.hb-tip-on { opacity: 1; }
.hb-tip-title, .hb-tip-note { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-tip-row { display: flex; align-items: center; gap: 8px; }
.hb-tip-row i { flex: none; width: 8px; height: 8px; border-radius: 2px; }
.hb-tip-name { flex: 1; color: var(--hb-ink-2); }
.hb-tip-value { margin-left: 12px; font-weight: 600; }
/* A point with details says so, and the chart shows a hand over it: "Tap" on a touch screen, "Click" with a mouse. */
.hb-tip-more { margin-top: 2px; padding-top: 5px; border-top: 1px solid var(--hb-line); font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600;
  color: var(--hb-accent-ink); }
.hb-tip-click { display: none; }
@media (hover: hover) and (pointer: fine) {
  .hb-tip-tap { display: none; }
  .hb-tip-click { display: inline; }
}
.hb-chart:has(.hb-tip-on .hb-tip-more) { cursor: pointer; }

@media (prefers-reduced-motion: reduce) {
  .hb-chart-draw { animation: none; stroke-dashoffset: 0; }
  .hb-tip, .hb-chart-svg g, .hb-hbar-bar, .hb-slice, .hb-pie-legend tr { transition: none; }
}

.hb-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 12px;
  margin-top: 6px;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: calc(16 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-legend-item { display: inline-flex; align-items: center; gap: 6px; }
.hb-legend-dot { flex: none; width: 10px; height: 10px; border-radius: 999px; }
.hb-legend-value { color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }

/* Pie and donut: the legend sits beside the drawing from 440px wide, below it when narrower. It stops at 420px so
   amounts stay near their names when the donut fills a wide section. */
.hb-pie { container-type: inline-size; }
.hb-pie-body { position: relative; display: flex; flex-direction: column; gap: 14px; margin-top: 10px; }
@container (min-width: 440px) {
  .hb-pie-body { flex-direction: row; align-items: center; gap: 20px; }
  .hb-pie-body .hb-pie-svg { margin: 0; }
}
.hb-pie-svg { display: block; flex: none; margin: 0 auto; user-select: none; }
.hb-pie-total { font-size: calc(17 * var(--hb-px, 1px)); font-weight: 650; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
.hb-slice { cursor: pointer; stroke: var(--hb-surface); stroke-width: 2; stroke-linejoin: round; transition: opacity 0.15s var(--hb-ease-out); }
.hb-pie-legend { flex: 1; min-width: 0; max-width: 420px; border-collapse: collapse; font-size: calc(13 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); font-variant-numeric: tabular-nums; }
.hb-pie-legend tr { cursor: pointer; transition: opacity 0.15s var(--hb-ease-out); }
.hb-pie-legend td { font-size: calc(13 * var(--hb-px, 1px)); padding: 3px 12px 3px 0; vertical-align: top; }
.hb-pie-legend td:last-child { padding-right: 0; }
.hb-pie-swatch { width: 10px; }
.hb-pie-swatch i { display: block; width: 10px; height: 10px; margin-top: 4px; border-radius: 3px; }
.hb-pie-name { width: 100%; color: var(--hb-ink-2); overflow-wrap: anywhere; }
.hb-pie-value { text-align: right; font-weight: 600; white-space: nowrap; }
.hb-pie-share { text-align: right; color: var(--hb-muted); white-space: nowrap; }

/* Horizontal bars: label | bar | value on each row. */
.hb-hbar-box { position: relative; margin: 10px 0 4px; }
.hb-hbar-grid {
  display: grid;
  grid-template-columns: fit-content(40%) minmax(0, 1fr) max-content;
  gap: 8px 12px;
  align-items: center;
  font-size: calc(13 * var(--hb-px, 1px));
}
.hb-hbar-label { min-width: 64px; line-height: calc(17 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
.hb-hbar-tracks, .hb-hbar-values { display: flex; flex-direction: column; gap: 4px; }
/* A bar is as tall as the line of its value, so the two stay level when the type grows with the chat. */
.hb-hbar-track { position: relative; height: calc(14 * var(--hb-px, 1px)); }
.hb-hbar-zero { position: absolute; top: -4px; bottom: -4px; width: 1px; background: var(--hb-line-strong); }
.hb-hbar-bar { position: absolute; top: 0; bottom: 0; border-radius: 3px; }
.hb-hbar-value { line-height: calc(14 * var(--hb-px, 1px)); text-align: right; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-hbar-many .hb-hbar-track { height: calc(12 * var(--hb-px, 1px)); }
.hb-hbar-many .hb-hbar-value { font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(12 * var(--hb-px, 1px)); }
.hb-hbar-up { color: var(--hb-good); }
.hb-hbar-down { color: var(--hb-warn); }

/* The drill-down detail (ChartDetail.tsx): one datum, focused, over the whole window \u2014 the same scrim, the same
   z and appear as the photo strip's full-size view. It mounts BESIDE the chart figure, never inside the card: a
   card that transforms or contains its own box \u2014 every entrance animation does, and Chrome measures a fixed
   descendant then resolving to that box, not the window (probed on Chrome 157; the container-type the pie already
   carries alone does NOT contain fixed) \u2014 would shrink an inside-mounted overlay to the card. Out of flow, the
   sibling mount costs the board's widths nothing \u2014 Chrome measures exactly that (tests/test_chart_drilldown_overlay.py). */
.hb-chart-detail {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 32px;
  background: rgba(0, 0, 0, 0.82);
  animation: hb-appear 0.18s ease-out;
}
/* Gate its own entrance AFTER the rule that declares it, so the cascade actually settles it: with reduced
   motion the scrim rests at the window's true corner (Chrome measures the -4px the animation starts at). */
@media (prefers-reduced-motion: reduce) {
  .hb-chart-detail { animation: none; }
}
.hb-chart-detail-card {
  box-sizing: border-box;
  width: min(440px, 100%);
  max-height: 100%;  /* long details scroll inside the card, within the window, never off-screen */
  overflow: auto;
  overscroll-behavior: contain;
  padding: 20px 22px 18px;
  border-radius: 16px;
  background: var(--hb-surface);
  box-shadow: var(--hb-shadow);
  color: var(--hb-ink);
}
.hb-chart-detail-where { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: var(--hb-muted); }
.hb-chart-detail-title { margin-top: 2px; font-size: calc(24 * var(--hb-px, 1px)); line-height: 1.15; font-weight: 800; letter-spacing: -0.02em; overflow-wrap: anywhere; }
/* A point's details (point_info), drawn with the board's blocks under the values. */
.hb-chart-detail-info { display: flex; flex-direction: column; gap: 12px; min-width: 0; margin-top: 14px; padding-top: 12px; border-top: 1px solid var(--hb-line); }
.hb-chart-detail-ask { margin-top: 14px; }
.hb-detail-row {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid var(--hb-line);
  font-size: calc(14 * var(--hb-px, 1px));
  font-variant-numeric: tabular-nums;
}
.hb-detail-row i { flex: none; width: 10px; height: 10px; border-radius: 3px; }
.hb-detail-name { flex: 1; min-width: 0; color: var(--hb-ink-2); overflow-wrap: anywhere; }
.hb-detail-value { font-weight: 700; text-align: right; overflow-wrap: anywhere; }
.hb-detail-note { margin-top: 10px; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-detail-source { margin-top: 12px; padding-top: 8px; border-top: 1px solid var(--hb-line); font-size: calc(11.5 * var(--hb-px, 1px)); text-align: right; color: var(--hb-muted); }

/* The dialog's close control, riding in its corner over the scrim \u2014 the same shape the photo strip and the
   host's own full-size layers use (the class is shared so one rule styles every corner close). */
.hb-overlay-close {
  position: absolute;
  top: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 9px;
  background: rgba(0, 0, 0, 0.45);
  color: #fff;
  cursor: pointer;
}
.hb-overlay-close:hover { background: rgba(0, 0, 0, 0.65); }

/* The stats kinds (gauge, bullet, funnel, pareto, radar, control, bubble, box, treemap \u2014 StatFrame.tsx): every one is a
   single svg drawn at the card's measured width, so nothing here scales text or shapes; type is 11px and up. */
.hb-stat .hb-chart-plot { margin-top: 10px; }
.hb-gauge-big { font-weight: 800; letter-spacing: -0.03em; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
.hb-gauge-sub { font-size: calc(12 * var(--hb-px, 1px)); fill: var(--hb-muted); }
.hb-funnel-label, .hb-bullet-label { fill: var(--hb-ink-2); font-size: calc(12 * var(--hb-px, 1px)); }
.hb-funnel-value { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 650; font-variant-numeric: tabular-nums; }
.hb-funnel-conv { font-variant-numeric: tabular-nums; }
.hb-bullet-num { font-size: calc(12 * var(--hb-px, 1px)); }
.hb-radar-name { fill: var(--hb-ink-2); font-size: calc(12 * var(--hb-px, 1px)); }
.hb-bubble-name { fill: var(--hb-ink-2); font-size: calc(11.5 * var(--hb-px, 1px)); }
.hb-treemap-label { font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 650; fill: var(--hb-ink); pointer-events: none; }
.hb-treemap-value { font-size: calc(12 * var(--hb-px, 1px)); fill: var(--hb-ink-2); font-variant-numeric: tabular-nums; pointer-events: none; }
.hb-treemap-tile { cursor: pointer; }
.hb-pareto-bar, .hb-box-box { transition: opacity 0.15s var(--hb-ease-out); }
`;var q2=`/* Photos */
.hb-photos { margin: 0; display: flex; flex-direction: column; gap: 8px; }
.hb-photo-strip {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  overflow-y: hidden;
  padding-bottom: 6px;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
}
.hb-photo {
  position: relative;
  flex: 0 0 220px;
  min-width: 0;
  height: auto;
  margin: 0;
  overflow: hidden;
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-card);
  color: inherit;
  font: inherit;
  scroll-snap-align: start;
}
.hb-photo-open {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: stretch;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: zoom-in;
}
.hb-photo-open:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
.hb-photo-download {
  position: absolute;
  right: 8px;
  bottom: 8px;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.6);
  color: #fff;
  font: inherit;
  font-size: calc(16 * var(--hb-px, 1px));
  line-height: 1;
  text-decoration: none;
  opacity: 0;
  transition: opacity 0.12s var(--hb-ease-out);
}
.hb-photo:hover .hb-photo-download,
.hb-photo:focus-within .hb-photo-download { opacity: 1; }
.hb-photo-label {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: zoom-in;
}
.hb-photo-label:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-photo-download:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
@media (hover: none) { .hb-photo-download { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .hb-photo-download { transition: none; } }
/* Four or more pictures read better as a grid: same cards and tokens, no sideways scroll. No model-written field. */
.hb-photos-grid .hb-photo-strip { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); overflow: visible; }
.hb-photos-grid .hb-photo { flex: initial; width: auto; }
/* In the full gallery the control sits on the right of the caption row, centred with it; the strip keeps it on the image. */
.hb-photos-grid .hb-photo-text { flex-direction: row; align-items: center; gap: 8px; }
.hb-photos-grid .hb-photo-download { position: static; flex: 0 0 28px; opacity: 1; }
@media (max-width: 520px) { .hb-photos-grid .hb-photo-strip { grid-template-columns: 1fr; } }
.hb-photo img { display: block; width: 100%; height: 150px; object-fit: cover; background: var(--hb-well); }
/* In the gallery each photo keeps the shape of a photo: the width sets the height, so a wide window adds columns. */
.hb-photos-grid .hb-photo img { height: auto; aspect-ratio: 4 / 3; }
.hb-photo-text { display: flex; flex-direction: column; gap: 2px; padding: 8px 10px 10px; }
.hb-photo-caption {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(17 * var(--hb-px, 1px));
  font-weight: 600;
}
.hb-photo-source { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-photo-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 32px;
  background: rgba(0, 0, 0, 0.82);
  cursor: zoom-out;
  animation: hb-appear 0.18s var(--hb-ease-out);
}
.hb-photo-overlay img { margin: 0; max-width: 100%; max-height: calc(100% - 48px); border-radius: 10px; object-fit: contain; }
.hb-photo-overlay-text { max-width: 720px; text-align: center; font-size: calc(14 * var(--hb-px, 1px)); color: rgba(255, 255, 255, 0.92); }
.hb-photo-overlay-text span { color: rgba(255, 255, 255, 0.6); }
/* A photo with details: the \u24D8 rides its top-right corner on a frosted dot (it lies over the picture; the download
   control keeps the bottom-right). In a sideways strip the open details take the one place after it; in the grid
   they are a row right after the photo's own row (spanning every column, the photo's row filled first), so on a
   phone, where the grid is one column, they open under the photo tapped. */
.hb-photo-info > .hb-info-mark { position: absolute; top: 8px; right: calc(8px + var(--hb-info-shift, 0px)); z-index: 1; }
.hb-photo-info > .hb-info-mark:not([aria-expanded="true"]) { color: #fff; background: rgba(12, 8, 24, 0.42); backdrop-filter: blur(6px); }
.hb-photos .hb-info-peeks > .hb-info-peek-at > .hb-info-peek { margin-top: 0; }
.hb-photos-grid .hb-photo-strip:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-photos-grid .hb-photo-strip > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
`;var K2=`/* Tables */
/* A table keeps its natural width (columns close together); the card hugs it. It scrolls inside the card: sideways
   when wider than the chat, down past 520px with the header kept in view. */
.hb-table-card { width: fit-content; max-width: 100%; padding: 4px 0 0; overflow: hidden; }
.hb-table-caption { padding: 10px 16px 2px; }
/* A structured table puts its caption in a real caption element, which would take its size from the table and so
   from the Desktop rule that sets every table in a reply to the smaller tool size. It carries the grid size itself. */
.hb-table-structured .hb-table-caption { font-size: calc(13 * var(--hb-px, 1px)); }
.hb-table-scroll { max-height: 520px; overflow: auto; }
.hb-table {
  border-collapse: separate;
  border-spacing: 0;
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(20 * var(--hb-px, 1px));
  font-variant-numeric: tabular-nums;
}
/* With 3 or more columns, a narrow chat scrolls the table rather than squeezing every column. */
.hb-table-wide { min-width: 420px; }
/* The size sits on the cells, not only on the table: Desktop gives every <table> in a reply its own smaller
   tool size (redesign.css, .aui-md table), which cells would otherwise inherit. */
.hb-table th, .hb-table td {
  font-size: calc(13.5 * var(--hb-px, 1px));
  height: 36px;
  padding: 8px 12px;
  border: 0;
  border-bottom: 1px solid var(--hb-line);
  background: none;
  text-align: left;
  vertical-align: middle;
  white-space: nowrap;
}
/* The header stays in view as the rows scroll; it is painted like the card so rows don't show through. */
.hb-table th {
  position: sticky;
  top: 0;
  z-index: 1;
  height: 34px;
  padding: 0;
  border-bottom-color: var(--hb-line-strong);
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
}
.hb-table th button {
  display: flex;
  align-items: center;
  gap: 4px;
  width: 100%;
  height: 34px;
  padding: 0 12px;
  border: 0;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  white-space: nowrap;
  cursor: pointer;
}
.hb-table th.hb-num button { justify-content: flex-end; }
.hb-table .hb-first, .hb-table th.hb-first button { padding-left: 16px; }
.hb-table td:last-child, .hb-table th:last-child button { padding-right: 16px; }
.hb-table tbody tr:last-child td { border-bottom: 0; }
.hb-table td.hb-first { font-weight: 600; }
.hb-table td.hb-num { text-align: right; }
.hb-table td.hb-wrap { min-width: 180px; white-space: normal; }
/* Sorting: a faint \u2195 on the header under the pointer, \u2191 or \u2193 on the sorted one. */
.hb-sort { opacity: 0; font-weight: 400; letter-spacing: 0; transition: opacity 0.12s var(--hb-ease-out); }
.hb-table th:hover .hb-sort, .hb-table th button:focus-visible .hb-sort { opacity: 0.6; }
.hb-table th.hb-sorted .hb-sort { opacity: 1; color: var(--hb-ink-2); }
/* The best row: an accent edge on its first cell and a chip; the best column: an accent line under its header. */
.hb-table tr.hb-best td.hb-first { box-shadow: inset 3px 0 0 var(--hb-accent); }
.hb-table th.hb-best-col { box-shadow: inset 0 -2px 0 var(--hb-accent); }
.hb-table .hb-chip { margin-left: 8px; vertical-align: 1px; padding: 0 7px; font-size: calc(11 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); letter-spacing: 0; text-transform: none; }
.hb-table th .hb-chip { margin-left: 4px; }
/* Changes: green for a rise, orange for a fall, with a small bar growing from the middle. */
.hb-table td.hb-up { color: var(--hb-good); }
.hb-table td.hb-down { color: color-mix(in srgb, var(--hb-warn) 65%, var(--hb-ink)); }
.hb-mini { display: inline-block; position: relative; width: 56px; height: 8px; margin-right: 8px; vertical-align: 0; }
.hb-mini-zero { position: absolute; top: -3px; bottom: -3px; left: 50%; width: 1px; background: var(--hb-line-strong); }
.hb-mini-bar { position: absolute; top: 0; bottom: 0; border-radius: 2px; background: currentColor; }
.hb-table td.hb-table-empty { color: var(--hb-muted); font-weight: 400; text-align: center; }
@media (prefers-reduced-motion: reduce) { .hb-sort { transition: none; } }
.hb-section .hb-table-card { background: none; border: 0; }
/* Structured tables: typed columns, local filter, pages, aggregates and source chips. */
/* Wider than the chat (a phone), the table scrolls sideways inside its card instead of being cut off. */
.hb-table-structured .hb-table-x { overflow-x: auto; overflow-y: hidden; }
.hb-table-structured .hb-table-grid > tbody > tr > td.hb-wrap { overflow-wrap: anywhere; }
.hb-table-structured .hb-table-grid { width: 100%; border-collapse: collapse; font-size: calc(13 * var(--hb-px, 1px)); }
/* The cell size is set on the cells of the grid itself, not on every cell below the card: a plain table opened in
   the details of a row is still a plain table and keeps its 13.5. */
.hb-table-grid > :is(thead, tbody, tfoot) > tr > td { font-size: calc(13 * var(--hb-px, 1px)); }
.hb-table-structured th, .hb-table-structured td { padding: 7px 10px; border-bottom: 1px solid var(--hb-line); text-align: left; vertical-align: top; }
.hb-table-structured th { color: var(--hb-ink-2); font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 700; }
.hb-table-structured .hb-align-right { text-align: right; font-variant-numeric: tabular-nums; }
.hb-table-structured .hb-align-center { text-align: center; }
.hb-table-structured tfoot td { color: var(--hb-ink-2); font-weight: 600; border-top: 1px solid var(--hb-line-strong); }
.hb-table-aggregate-label { color: var(--hb-muted); font-size: calc(11 * var(--hb-px, 1px)); font-weight: 400; }
.hb-table-sources { display: flex; flex-wrap: wrap; gap: 3px 8px; }
.hb-table-sources a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-table-source-hint { margin-left: 4px; color: var(--hb-muted); }
.hb-table-bar { display: flex; align-items: center; gap: 6px; min-width: 90px; }
/* The track is as long in every row, so a bar's share of it can be compared with the rows above and below. */
.hb-table-bar-track { flex: 1 1 60px; min-width: 48px; height: 6px; border-radius: 999px; background: var(--hb-well); overflow: hidden; }
.hb-table-bar-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-accent); }
.hb-table-bar-value { flex: none; text-align: right; font-variant-numeric: tabular-nums; }
.hb-table-tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding-top: 8px; }
.hb-table-tools input { min-width: 140px; max-width: 240px; padding: 5px 9px; border: 1px solid var(--hb-line-strong); border-radius: 8px; background: var(--hb-well); color: var(--hb-ink); font: inherit; font-size: calc(12 * var(--hb-px, 1px)); }
.hb-table-tools input:focus-visible, .hb-table-pages button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-table-pages { display: flex; align-items: center; gap: 8px; color: var(--hb-muted); font-size: calc(11.5 * var(--hb-px, 1px)); }
.hb-table-pages button { min-width: 26px; min-height: 26px; border: 1px solid var(--hb-line-strong); border-radius: 8px; background: var(--hb-well); color: var(--hb-ink); cursor: pointer; }
.hb-table-pages button:disabled { opacity: 0.4; cursor: default; }
/* The interactive card hugs its table. Both rows below it fill the card without contributing a width of their
   own, so the search field, the send pill and the page buttons wrap INSIDE the hug: opting in costs the tick
   column, never the width of a control, and a narrow card grows taller instead of wider. Scoped to the card
   that asked for ticks, so a plain structured table keeps #41's geometry exactly. */
.hb-table-interactive .hb-table-tools { width: 0; min-width: 100%; }
.hb-table-interactive .hb-table-tools input { flex: 1 1 140px; min-width: 0; }
/* The tick column: one checkbox, vertically centred, with the full row still clickable through its label-free cell. */
.hb-table-structured .hb-pick { width: 1%; padding-right: 0; vertical-align: middle; }
.hb-table-structured .hb-pick input { width: 15px; height: 15px; margin: 0; cursor: pointer; accent-color: var(--hb-accent); }
.hb-table-structured .hb-pick input:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-table-send { flex: none; }
/* The word after a tap WRAPS: a card hugging a narrow table grows taller rather than ever cutting the recovery
   instructions off, and it costs no width because it is pinned to the card it was given. The region is always
   there (and always announced); empty, it takes no space at all. */
.hb-table-status { width: 0; min-width: 100%; color: var(--hb-ink-2); font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(17 * var(--hb-px, 1px));
  white-space: normal; overflow-wrap: anywhere; }
.hb-table-status:not(:empty) { padding: 4px 16px 10px; }
/* A row with details: a tap on it opens them (not on its tick box or a link), in a row of their own under it. The
   first column stays in view while the table scrolls sideways, painted like the sticky header (the card's colour on
   the page's) so cells don't show through: the card's colour and a picked row's tint can both be see-through, and on
   a phone a tapped row stays hovered. Its header sits over the headers that slide under it. */
.hb-table-structured .hb-table-row-open { cursor: pointer; }
.hb-table-structured .hb-table-row-open:hover > td { background: var(--hb-well); }
.hb-table-structured .hb-table-sticky-first { position: sticky; left: 0; z-index: 1;
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface); }
.hb-table-structured .hb-table-row-open:hover > td.hb-table-sticky-first {
  background: linear-gradient(var(--hb-well), var(--hb-well)), linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface); }
.hb-table-structured th.hb-table-sticky-first { z-index: 2; }
.hb-table-structured .hb-table-sticky-first .hb-info-mark { margin-inline-start: 6px; margin-block: -2px; }
.hb-table-structured .hb-info-peek-row > td { padding: 0 8px 10px; border-bottom: 1px solid var(--hb-line); cursor: auto; }
/* While a row's details are open, the card fills the board (a narrow table's details get the board's width, not the
   table's) and is their size container: the details are as wide as the part of the table in view (100cqw) and stay put
   at its left edge while a wide table scrolls sideways. */
.hb-table-structured:has(.hb-info-peek-row) { width: 100%; container-type: inline-size; }
.hb-table-structured .hb-info-peek-row .hb-info-peek { margin-top: 4px; white-space: normal; position: sticky; left: 8px;
  box-sizing: border-box; width: calc(100cqw - 16px); }
`;var G2=`/* List */
/* The list measures itself, so a narrow one (a phone, a side column) can drop what the words cannot spare. */
.hb-list { padding: 4px 0; overflow: hidden; container-type: inline-size; }
.hb-list-heading { padding: 8px 16px 2px; font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); }
.hb-list-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  border-top: 1px solid var(--hb-line);
  color: inherit;
  text-decoration: none;
}
.hb-list > .hb-list-row:first-child, .hb-list-heading + .hb-list-row { border-top: 0; }
.hb-list-link, .hb-list-open { cursor: pointer; transition: background 0.15s; }
.hb-list-link:hover, .hb-list-open:hover { background: var(--hb-well); }
/* A row with details: the \u24D8 closes the row at its right end. A row that sends or links keeps its own tap, so its \u24D8
   sits beside it: this wrapper draws the row line, and the button or link inside fills the rest. */
.hb-list-split { display: flex; align-items: center; border-top: 1px solid var(--hb-line); }
.hb-list > .hb-list-split:first-child, .hb-list-heading + .hb-list-split { border-top: 0; }
.hb-list-split > .hb-list-row { flex: 1 1 auto; min-width: 0; border-top: 0; padding-inline-end: 10px; }
.hb-list-split > .hb-info-mark { margin-inline-end: calc(16px + var(--hb-info-shift, 0px)); }
.hb-list-open > .hb-info-mark { margin-inline-end: var(--hb-info-shift, 0px); }
/* The open details sit under their row, inset like the row's own padding, the notch over the \u24D8. */
.hb-list > .hb-info-peek { margin: 4px 12px 10px; }
.hb-list-rank {
  flex: none;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.hb-list-photo { flex: none; width: 44px; height: 44px; border-radius: 12px; object-fit: cover; background: var(--hb-well); }
.hb-list-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-list-initial {
  flex: none;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 999px;
  color: #fff;
  font-size: calc(15 * var(--hb-px, 1px));
  font-weight: 700;
}
.hb-list-body { flex: 1; min-width: 0; display: flex; flex-direction: column; }
.hb-list-title { font-size: calc(14.5 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); font-weight: 600; overflow-wrap: anywhere; }
.hb-list-subtitle {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 1px;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
.hb-list-value { flex: none; font-size: calc(14 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
/* The bar and the value share one right-hand block, so every track starts at the same x. In a list with bars the value
   column has a fixed width; a list without bars keeps the value at its natural width, as before. */
.hb-list-tail { flex: none; display: flex; align-items: center; gap: 8px; }
.hb-list-bars .hb-list-value { width: 6.5rem; text-align: right; overflow: hidden; text-overflow: ellipsis; }
.hb-list-bar { flex: none; width: 64px; height: 6px; border-radius: 999px; background: var(--hb-accent-soft); overflow: hidden; }
/* A narrow list keeps the names readable: the bars go (the value says the same), the value takes its natural width
   and the row tightens, so a 320px phone row reads "Apollo Hospitals \xB7 +28.9%", not one letter a line. */
@container (max-width: 380px) {
  .hb-list-row { gap: 10px; }
  .hb-list-bars .hb-list-bar { display: none; }
  .hb-list-bars .hb-list-value { width: auto; }
}
.hb-list-bar-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-accent); }
.hb-list-chevron { flex: none; color: var(--hb-muted); }
.hb-section .hb-list { padding: 0; }

/* List rows that send a message when tapped */
.hb-list-button {
  width: 100%;
  margin: 0;
  border: 0;
  border-top: 1px solid var(--hb-line);
  background: none;
  font: inherit;
  text-align: left;
}
.hb-list-button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
`;var V2=`/* Heatmap */
.hb-heatmap { display: flex; flex-direction: column; gap: 8px; }
.hb-heat-grid { display: grid; gap: 4px; align-items: center; }
.hb-heat-col {
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
}
.hb-heat-row {
  max-width: 96px;
  padding-right: 6px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
}
.hb-heat-cell {
  display: grid;
  place-items: center;
  min-width: 0;
  height: 32px;
  margin: 0;
  padding: 0 2px;
  overflow: hidden;
  border: 0;
  border-radius: 8px;
  color: var(--hb-ink);
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.hb-heat-cell:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-heat-picked { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-heat-picked b { font-weight: 600; color: var(--hb-ink); }
`;var W2=`/* Flash cards: a grid of cards, each turning over in 3D on a tap to a softly tinted answer. A card grows with its
   text: both faces sit in one grid cell, so the longer side sets its height, and the cards in a row share the row's. */
.hb-flip { display: flex; flex-direction: column; gap: 8px; }
/* At most --hb-flip-cols columns (set from the card count so the last row isn't a lone card), at least 200px each. */
.hb-flip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(max(200px, calc((100% - (var(--hb-flip-cols, 4) - 1) * 10px) / var(--hb-flip-cols, 4))), 1fr));
  gap: 10px;
}
.hb-flip-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  perspective: 1000px;
}
.hb-flip-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  min-height: 150px;
  transform-style: preserve-3d;
  transition: transform 0.5s var(--hb-ease-out);
}
/* A photo on any card makes every card at least as tall as a photo card needs, so the rows stay even. */
.hb-flip-tall .hb-flip-inner { min-height: 220px; }
.hb-flip-turned { transform: rotateY(180deg); }
.hb-flip-face {
  grid-area: 1 / 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow: hidden;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid var(--hb-line);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
.hb-flip-front { background: var(--hb-card); }
.hb-flip-card:hover .hb-flip-front { border-color: var(--hb-line-strong); }
/* The answer side: a soft wash of the accent over the page colour, text in the normal ink. */
.hb-flip-back {
  transform: rotateY(180deg);
  background: linear-gradient(var(--hb-accent-soft), var(--hb-accent-soft)), var(--hb-surface);
  border-color: color-mix(in srgb, var(--hb-accent) 30%, transparent);
}
.hb-flip-card:focus-visible .hb-flip-face { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-flip-label {
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-flip-back .hb-flip-label { color: var(--hb-accent-ink); }
.hb-flip-question, .hb-flip-answer { flex: 1; display: flex; align-items: center; min-height: 0; overflow-wrap: anywhere; }
.hb-flip-question { font-size: calc(14.5 * var(--hb-px, 1px)); line-height: 1.35; font-weight: 600; }
.hb-flip-answer { font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.45; }
.hb-flip-foot { display: flex; justify-content: space-between; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-flip-back img { display: block; flex: none; width: calc(100% + 28px); height: 96px; margin: -12px -14px 4px; object-fit: cover; }
@media (prefers-reduced-motion: reduce) {
  .hb-flip-inner, .hb-flip-turned { transition: none; transform: none; }
  .hb-flip-face, .hb-flip-back { transform: none; backface-visibility: visible; -webkit-backface-visibility: visible; transition: opacity 0.2s var(--hb-ease-out); }
  .hb-flip-inner:not(.hb-flip-turned) .hb-flip-back, .hb-flip-turned .hb-flip-front { opacity: 0; }
}
`;var Z2=`/* A story (Story.tsx): slides like a presentation's. A slide is a stage measured in units of its own width: --hb-story-u
   is one of them (1/960 of a wide slide), so the same slide fills a chat card and a projector. How a slide is laid out
   is on it as data-layout (layouts.ts); the theme's colours are in themes.css.
   Every motion starts from data-on, which the story sets on the slide it rests on. What arrives on a slide is animated
   from where it comes to where it is (fill: backwards), so once it is there nothing is left on it: a transform that
   stayed would hold a chart's full-window detail inside the slide. */
.hb-story { display: flex; flex-direction: column; gap: 8px; color: var(--hb-ink); }
.hb-story-card {
  position: relative;
  display: flex;
  flex-direction: column;
  max-width: 880px;
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-story-paper, var(--hb-card));
  transition: background-color 0.28s ease;
}
.hb-place-center > .hb-story > .hb-story-card { margin-inline: auto; }
.hb-place-right > .hb-story > .hb-story-card { margin-inline-start: auto; }

/* Where you are: one thin piece per slide, filled up to the one shown. Each is a button 14px tall for the finger. */
.hb-story-progress { display: flex; gap: 4px; padding: 6px 14px 0; }
.hb-story-seg {
  flex: 1;
  display: flex;
  align-items: center;
  height: 14px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.hb-story-seg::before {
  content: "";
  flex: 1;
  height: 2px;
  border-radius: 1px;
  background: var(--hb-line-strong);
  transition: background-color 0.3s ease;
}
.hb-story-seg-done::before { background: var(--hb-ink); }
.hb-story-seg:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; border-radius: 4px; }

/* The stage. The slides lie on each other in a stack that stays where it is, while the row under it scrolls and stops
   (one empty pane per slide). Story.tsx hands each slide --hb-story-shown as the row moves: 1 when the row is on it, 0
   from half-way to its neighbour, so one slide is gone before the next comes. */
.hb-story-track {
  display: grid;
  grid-template-columns: repeat(var(--hb-story-count), 100%);
  grid-template-rows: 100%;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  outline: none;
}
.hb-story-card[data-shape="tall"] > .hb-story-track { aspect-ratio: 4 / 5; }
.hb-story-track::-webkit-scrollbar { display: none; }
.hb-story-track:focus-visible { box-shadow: inset 0 0 0 2px var(--hb-accent); }
.hb-story-showing .hb-story-track:focus-visible { box-shadow: none; }
.hb-story-pane { grid-row: 1; scroll-snap-align: center; scroll-snap-stop: always; }
.hb-story-stack {
  grid-row: 1;
  grid-column: 1 / -1;
  position: sticky;
  left: 0;
  z-index: 1;
  display: grid;
  grid-template: 100% / 100%;
  width: calc(100% / var(--hb-story-count));
  height: 100%;
  min-width: 0;
}
.hb-story-slide { position: relative; grid-area: 1 / 1; min-width: 0; min-height: 0; overflow: hidden; opacity: var(--hb-story-shown, 0); }
.hb-story-slide[data-on="true"] { z-index: 1; }

/* --- What is on a slide ------------------------------------------------------------------------------------------- */
.hb-story-body {
  --hb-story-tight: 1;
  position: relative;
  display: flex;
  flex-direction: column;
  /* The foot of the slide is its footer's: what scrolls stops above it. */
  height: calc(100% - 44 * var(--hb-story-u));
  padding: calc(46 * var(--hb-story-u)) calc(60 * var(--hb-story-u)) calc(6 * var(--hb-story-u));
  overflow-x: hidden;
  overflow-y: auto;
  /* A slide scrolled to its end does not pull the page behind it. */
  overscroll-behavior-y: contain;
  scrollbar-width: thin;
}
.hb-story-slide[data-dense="true"] .hb-story-body {
  --hb-story-tight: 0.84;
  padding-block: calc(32 * var(--hb-story-u)) calc(4 * var(--hb-story-u));
}
.hb-story-title, :is(.hb-blocks, .hb-tag) h3.hb-story-title {
  margin: 0;
  max-width: 100%;
  font-family: var(--hb-story-face, inherit);
  font-size: calc(var(--hb-story-title, 34) * var(--hb-story-tight) * var(--hb-story-u));
  line-height: 1.14;
  font-weight: var(--hb-story-weight, 680);
  letter-spacing: var(--hb-story-track-in, -0.025em);
  text-wrap: balance;
  overflow-wrap: break-word;
  color: var(--hb-ink);
}
.hb-story-text, :is(.hb-blocks, .hb-tag) p.hb-story-text {
  margin: calc(10 * var(--hb-story-tight) * var(--hb-story-u)) 0 0;
  max-width: 46ch;
  font-family: var(--hb-story-text-face, inherit);
  font-size: calc(var(--hb-story-words, 19) * var(--hb-story-tight) * var(--hb-story-u));
  line-height: 1.42;
  text-wrap: pretty;
  color: var(--hb-ink-2);
}
.hb-story-foot { margin-top: calc(24 * var(--hb-story-tight) * var(--hb-story-u)); }
.hb-story-foot > .hb-pill { min-height: 32px; padding: 0 calc(16 * var(--hb-story-u)); font-size: max(12.5px, calc(15 * var(--hb-story-u))); }
.hb-story-footer {
  position: absolute;
  right: calc(60 * var(--hb-story-u));
  bottom: calc(18 * var(--hb-story-u));
  left: calc(60 * var(--hb-story-u));
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: max(10px, calc(11.5 * var(--hb-story-u)));
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
  color: var(--hb-muted);
}
.hb-story-footer > span:first-child { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* A slide still too full scrolls: its last lines fade, so it shows there is more. */
.hb-story-slide[data-scrolls="true"]::after { content: ""; position: absolute; right: 0; bottom: calc(44 * var(--hb-story-u)); left: 0; height: calc(28 * var(--hb-story-u)); background: linear-gradient(transparent, var(--hb-story-paper, var(--hb-surface))); pointer-events: none; }

/* title, section, statement: words alone, on the left, in the middle of the height. (A title slide has no footer.) */
.hb-story-slide[data-layout="title"] .hb-story-body { height: 100%; padding-bottom: calc(46 * var(--hb-story-u)); }
.hb-story-slide:is([data-layout="title"], [data-layout="section"], [data-layout="statement"]) .hb-story-body { justify-content: safe center; }
.hb-story-slide[data-layout="title"] { --hb-story-title: 68; --hb-story-words: 25; --hb-story-weight: 720; }
.hb-story-slide[data-layout="title"] .hb-story-title { line-height: 1.04; max-width: 15ch; }
.hb-story-slide[data-layout="title"] .hb-story-text { margin-top: calc(18 * var(--hb-story-u)); max-width: 36ch; text-wrap: balance; }
/* The closing slide is a little quieter than the opening one. */
.hb-story-slide[data-layout="title"]:last-child:not(:first-child) { --hb-story-title: 52; --hb-story-words: 22; }
.hb-story-slide[data-layout="title"]:last-child:not(:first-child) .hb-story-title { max-width: 20ch; }
.hb-story-slide[data-layout="section"] { --hb-story-title: 52; }
.hb-story-slide[data-layout="statement"] { --hb-story-title: 48; --hb-story-words: 22; }
.hb-story-slide[data-layout="statement"] .hb-story-title { max-width: 21ch; }
.hb-story-slide[data-layout="statement"] .hb-story-text { margin-top: calc(18 * var(--hb-story-u)); }
.hb-story-words-rule { display: block; width: calc(64 * var(--hb-story-u)); height: max(3px, calc(4 * var(--hb-story-u))); margin-bottom: calc(26 * var(--hb-story-u)); background: var(--hb-accent); transform-origin: left; }
.hb-story-by, :is(.hb-blocks, .hb-tag) p.hb-story-by { margin: calc(34 * var(--hb-story-u)) 0 0; font-size: max(11px, calc(15 * var(--hb-story-u))); line-height: 1.4; color: var(--hb-muted); }
.hb-story-section { display: block; margin-bottom: calc(12 * var(--hb-story-u)); font-size: calc(16 * var(--hb-story-u)); font-weight: 700; font-variant-numeric: tabular-nums; color: var(--hb-accent-ink); }

/* number: one figure as large as the slide allows; what it is above it, what it means at the foot. */
.hb-story-slide[data-layout="number"] { --hb-story-title: 25; --hb-story-words: 19; }
.hb-story-slide[data-layout="number"] .hb-story-title { color: var(--hb-accent-ink); }
.hb-story-slide[data-layout="number"] .hb-story-text { max-width: 60ch; }
.hb-story-figure { flex: 1; display: flex; flex-direction: column; justify-content: center; min-width: 0; }
.hb-story-figure-number {
  font-family: var(--hb-story-face, inherit);
  font-size: calc(var(--hb-story-size, 100) * var(--hb-story-tight) * var(--hb-story-u));
  line-height: 1.05;
  font-weight: var(--hb-story-weight, 700);
  letter-spacing: -0.04em;
  white-space: nowrap;
  color: var(--hb-ink);
}
.hb-story-figure-rule { width: calc(56 * var(--hb-story-u)); height: max(3px, calc(4 * var(--hb-story-u))); margin-top: calc(14 * var(--hb-story-u)); background: var(--hb-accent); transform-origin: left; }
.hb-story-figure-label { font-family: var(--hb-story-text-face, inherit); margin-top: calc(16 * var(--hb-story-u)); font-size: calc(24 * var(--hb-story-tight) * var(--hb-story-u)); line-height: 1.35; color: var(--hb-ink-2); }

/* points: one under another, each marked with a short dash; what explains a point is under it, quieter. */
.hb-story-points, :is(.hb-blocks, .hb-tag) ul.hb-story-points {
  --hb-story-point: 27;
  display: flex;
  flex-direction: column;
  gap: calc(20 * var(--hb-story-tight) * var(--hb-story-u));
  margin: 0;
  padding: 0;
  list-style: none;
}
.hb-story-points[data-many="true"], :is(.hb-blocks, .hb-tag) ul.hb-story-points[data-many="true"] { --hb-story-point: 22; gap: calc(14 * var(--hb-story-tight) * var(--hb-story-u)); }
.hb-story-slide[data-layout="points"] .hb-story-points { flex: 1; justify-content: center; padding-top: calc(16 * var(--hb-story-u)); }
.hb-story-point, :is(.hb-blocks, .hb-tag) li.hb-story-point {
  position: relative;
  font-family: var(--hb-story-text-face, inherit);
  margin: 0;
  padding: 0 0 0 calc(32 * var(--hb-story-u));
  font-size: calc(var(--hb-story-point) * var(--hb-story-tight) * var(--hb-story-u));
  line-height: 1.28;
  color: var(--hb-ink);
}
.hb-story-point::marker { content: ""; }
.hb-story-point::before {
  content: "";
  position: absolute;
  top: calc(0.64em - 1.5px);
  left: 0;
  width: calc(15 * var(--hb-story-u));
  height: max(2px, calc(3 * var(--hb-story-u)));
  background: var(--hb-accent);
}
.hb-story-point-head { display: block; }
.hb-story-point-detail { display: block; margin-top: 0.2em; font-size: 0.68em; line-height: 1.4; color: var(--hb-muted); }
.hb-story-point > span { transition: opacity 0.26s var(--hb-ease-out), transform 0.26s var(--hb-ease-out); }
/* A point that waits shows its dash, so the room sees how many are to come. */
.hb-story-point[data-out="false"]::before { opacity: 0.3; }
.hb-story-point[data-out="false"] > span { opacity: 0; transform: translateY(calc(8 * var(--hb-story-u))); transition-duration: 0.12s; }

/* visual and compare: the words, then what the slide shows. Beside each other, the words take a little over a third. */
.hb-story-blocks { flex: 1; display: flex; flex-direction: column; justify-content: safe center; gap: calc(16 * var(--hb-story-u)); min-width: 0; min-height: 0; margin-top: calc(18 * var(--hb-story-tight) * var(--hb-story-u)); }
.hb-story-block { min-width: 0; font-size: calc(14 * var(--hb-px, 1px)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="true"] .hb-story-body { flex-direction: row; align-items: center; gap: calc(44 * var(--hb-story-u)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="true"] .hb-story-words { flex: 0 0 36%; min-width: 0; }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="true"] .hb-story-blocks { align-self: stretch; margin-top: 0; }
/* A film is what the slide is for: it takes a little more. */
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="true"]:has(.hb-motion) .hb-story-words { flex-basis: 30%; }
/* A video too, and it is as large as the room it stands in allows, whichever way it is shaped: the block takes the whole
   room, and the video is measured from it (cqw, cqh), less the lines under it. */
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="true"]:has(.hb-video) .hb-story-words { flex-basis: 30%; }
.hb-story-card:not([data-shape="tall"]) .hb-story-block[data-kind="video"] { flex: 1 1 0; align-self: stretch; min-height: calc(230 * var(--hb-story-u)); container-type: size; }
.hb-story-card:not([data-shape="tall"]) .hb-story-block[data-kind="video"] .hb-video {
  --hb-video-wide: min(100cqw, calc((100cqh - var(--hb-video-lines) * 20 * var(--hb-px, 1px) - 12px) * var(--hb-video-ratio)));
  height: 100%;
  justify-content: center;
}
/* A low block (a row of boxes, a bar) sits a little above the middle, nearer its words. */
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-beside="false"] .hb-story-blocks:has(> :is([data-kind="flow"], [data-kind="progress"], [data-kind="kpis"]):only-child) { padding-bottom: calc(56 * var(--hb-story-u)); }
.hb-story-slide[data-beside="true"] .hb-story-points { --hb-story-point: 20; gap: calc(14 * var(--hb-story-tight) * var(--hb-story-u)); margin-top: calc(20 * var(--hb-story-u)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-layout="compare"] .hb-story-blocks { flex-direction: row; align-items: center; justify-content: center; gap: calc(32 * var(--hb-story-u)); }
.hb-story-slide[data-layout="compare"] .hb-story-block { flex: 1 1 0; }

/* The slide has the title; one a block brings is a quiet label over it. */
.hb-story-block :is(.hb-card-title, .hb-list-heading) { font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600; letter-spacing: 0; color: var(--hb-muted); }
/* A block on a slide has the slide for its ground: drawings lose their card, tiles and tables keep theirs. */
.hb-story-block > .hb-chart, .hb-story-block > .hb-info-corner > .hb-chart,
.hb-story-block > :is(.hb-motion, .hb-flow, .hb-drawing, .hb-timeline) { max-width: none; padding: 0; border: 0; background: none; box-shadow: none; }
.hb-story-block .hb-kpis { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: calc(14 * var(--hb-story-u)); }
.hb-story-block .hb-kpi { padding: calc(18 * var(--hb-story-u)) calc(18 * var(--hb-story-u)); }
.hb-story-block .hb-table-card { width: 100%; }
.hb-story-block .hb-table { width: 100%; min-width: 0; }
.hb-story-block .hb-table :is(td:not(.hb-num), th, th button) { min-width: 0; white-space: normal; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-table { font-size: calc(12 * var(--hb-px, 1px)); }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-table :is(td, th) { min-width: 0; padding-inline: 6px; white-space: normal; overflow-wrap: break-word; }
.hb-story-block .hb-table-caption { white-space: normal; }
/* A column's name may take two lines; its button grows with it. */
.hb-story-block .hb-table th button { height: auto; min-height: 34px; padding-block: 6px; line-height: 1.3; text-align: left; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-table th button { padding-inline: 0; }
.hb-story-block .hb-table :is(td, th) { height: calc(34 * var(--hb-px, 1px)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-dense="true"] .hb-story-block .hb-table :is(td, th) { height: calc(27 * var(--hb-px, 1px)); padding-block: 3px; }
.hb-story-card:not([data-shape="tall"]) .hb-story-slide[data-dense="true"] .hb-story-block .hb-table th button { min-height: 0; padding-block: 3px; }
.hb-story-block .hb-table-scroll { max-height: none; }
/* A calculator with a chart: what is set on the left, what comes of it on the right. */
.hb-story-card:not([data-shape="tall"]) .hb-story-block > .hb-calc:has(> .hb-chart) { display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); column-gap: calc(36 * var(--hb-story-u)); align-items: center; max-width: none; padding: 0; border: 0; background: none; box-shadow: none; }
.hb-story-card:not([data-shape="tall"]) .hb-story-block > .hb-calc:has(> .hb-chart) > * { grid-column: 1; }
.hb-story-card:not([data-shape="tall"]) .hb-story-block > .hb-calc:has(> .hb-chart) > .hb-chart { grid-column: 2; grid-row: 1 / span 12; margin: 0; padding: 0; border: 0; }
/* A ring takes a little under half its place, so the names beside it keep their words whole. */
.hb-story-card:not([data-shape="tall"]) .hb-story-block .hb-pie-svg { width: 44%; height: auto; }
/* A long timeline runs on in a second column. */
.hb-story-card:not([data-shape="tall"]) .hb-story-block:is([data-timeline="two"], [data-timeline="crowded"], [data-timeline="packed"]) > .hb-timeline { display: block; columns: 2; column-gap: calc(40 * var(--hb-story-u)); }
.hb-story-card:not([data-shape="tall"]) .hb-story-block[data-timeline="packed"] > .hb-timeline { columns: 3; column-gap: calc(24 * var(--hb-story-u)); }
.hb-story-block .hb-timeline .hb-stop { break-inside: avoid; }
.hb-story-block .hb-timeline-group { display: block; }
.hb-story-block .hb-timeline:has(.hb-timeline-group ~ .hb-timeline-group) .hb-timeline-group { break-inside: avoid; }
.hb-story-block .hb-timeline > .hb-card-title { margin-bottom: calc(8 * var(--hb-px, 1px)); }
.hb-story-block:is([data-timeline="crowded"], [data-timeline="packed"]) .hb-stop-note { display: none; }
.hb-story-block[data-timeline="packed"] .hb-stop-place { display: none; }
.hb-story-card:not([data-shape="tall"]) .hb-story-block[data-timeline="packed"] .hb-stop { grid-template-columns: calc(48 * var(--hb-px, 1px)) 22px 1fr; }
.hb-story-block .hb-timeline-group > .hb-chip { display: inline-block; break-after: avoid; }
.hb-story-block .hb-timeline-group + .hb-timeline-group { margin-top: calc(10 * var(--hb-px, 1px)); }
.hb-story-block .hb-stop { grid-template-columns: calc(74 * var(--hb-px, 1px)) 22px 1fr; }
.hb-story-block .hb-stop-time { overflow-wrap: normal; }
/* A flow's boxes have the slide's height to breathe in, and what they hold keeps inside them. */
.hb-story-card:not([data-shape="tall"]) .hb-story-block .hb-flow-node { min-height: calc(128 * var(--hb-story-u)); gap: calc(10 * var(--hb-story-u)); padding: calc(14 * var(--hb-story-u)) calc(10 * var(--hb-story-u)); }
.hb-story-block .hb-flow-chip { min-width: 0; max-width: 100%; white-space: normal; overflow-wrap: anywhere; font-family: inherit; }
/* What opens a box is offered to the pointer, not shown to a room. */
.hb-story-block .hb-flow-node:not(:hover, :focus-visible, [aria-expanded="true"]) .hb-flow-more { opacity: 0; }
.hb-story-block .hb-flow-icon { width: calc(26 * var(--hb-px, 1px)); height: calc(26 * var(--hb-px, 1px)); }
.hb-story-block .hb-flow-icon svg { width: 62%; height: 62%; }
/* One tile alone is the slide's one number: no tile, the figure as large as on a number slide. */
.hb-story-block .hb-kpis:has(> .hb-kpi:only-child) .hb-kpi { gap: calc(6 * var(--hb-story-u)); padding: 0; border: 0; background: none; }
.hb-story-block .hb-kpi:only-child .hb-kpi-label { font-size: calc(22 * var(--hb-story-u)); }
.hb-story-block .hb-kpi:only-child .hb-kpi-value:not(.hb-kpi-value-text, .hb-kpi-value-empty) { font-size: calc(112 * var(--hb-story-u)); line-height: 1.05; letter-spacing: -0.04em; font-family: var(--hb-story-face, inherit); }
.hb-story-block .hb-kpi:only-child .hb-kpi-change { font-size: calc(22 * var(--hb-story-u)); }
.hb-story-block .hb-kpi:only-child .hb-kpi-spark { max-width: 44%; height: calc(80 * var(--hb-story-u)); margin-top: calc(14 * var(--hb-story-u)); }
/* The words on a film's axes, a little larger (Motion.tsx, useLabelPx, keeps the same size). */
.hb-story-block :is(.hb-motion-tick, .hb-motion-axis-name, .hb-motion-label, .hb-motion-total) { font-size: min(14px, calc(11 * var(--hb-px, 1px))); }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-kpi:last-child:nth-child(odd) { grid-column: 1 / -1; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-kpis { grid-auto-flow: row; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-kpi { padding: 12px; }
/* Flash cards two to a row on a phone, as on a book's page: one under another, five of them are taller than the slide. */
.hb-story-card[data-shape="tall"] .hb-story-block .hb-flip-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-flip-inner { min-height: 104px; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-flip-face { padding: 8px 11px; gap: 3px; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-flip-question { font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.3; }
.hb-story-card[data-shape="tall"] .hb-story-block .hb-flip-answer { font-size: calc(12.5 * var(--hb-px, 1px)); line-height: 1.35; }

/* A phone held upright: one column, the type a little smaller. */
.hb-story-card[data-shape="tall"] .hb-story-body { height: calc(100% - 38 * var(--hb-story-u)); padding: calc(26 * var(--hb-story-u)) calc(22 * var(--hb-story-u)) calc(4 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-footer { right: calc(22 * var(--hb-story-u)); left: calc(22 * var(--hb-story-u)); bottom: calc(14 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-slide { --hb-story-title: 26; --hb-story-words: 16; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="title"] { --hb-story-title: 42; --hb-story-words: 19; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="title"]:last-child:not(:first-child) { --hb-story-title: 36; --hb-story-words: 18; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="section"] { --hb-story-title: 36; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="statement"] { --hb-story-title: 32; --hb-story-words: 18; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="number"] { --hb-story-title: 21; --hb-story-words: 16; }
.hb-story-card[data-shape="tall"] .hb-story-figure-label { font-size: calc(19 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-points { --hb-story-point: 20; gap: calc(16 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-points[data-many="true"] { --hb-story-point: 18; gap: calc(12 * var(--hb-story-u)); }
/* With little on it, a phone's slide keeps its title and its words together, in the middle. */
.hb-story-card[data-shape="tall"] .hb-story-slide:is([data-layout="number"], [data-layout="points"]) .hb-story-body { justify-content: safe center; }
.hb-story-card[data-shape="tall"] .hb-story-slide[data-layout="points"] .hb-story-points { flex: none; padding-top: calc(26 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-figure { flex: none; padding-block: calc(30 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-point { padding-left: calc(24 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-point-detail { font-size: 0.8em; }

/* --- How things arrive -------------------------------------------------------------------------------------------- */
/* The slide itself: the one that leaves fades out, the one that comes fades in from the side it comes from (from
   nowhere for a fade, from a little further off for a zoom). A swipe has already done this with the finger. */
.hb-story-slide[data-arrival="forward"] { --hb-story-from: translateX(calc(24 * var(--hb-story-u))); }
.hb-story-slide[data-arrival="back"] { --hb-story-from: translateX(calc(-24 * var(--hb-story-u))); }
.hb-story-track[data-transition="fade"] .hb-story-slide { --hb-story-from: none; }
.hb-story-track[data-transition="zoom"] .hb-story-slide:not([data-arrival="swipe"]) { --hb-story-from: scale(0.94); }
.hb-story-slide[data-on="true"]:is([data-arrival="forward"], [data-arrival="back"], [data-arrival="jump"]) { animation: hb-story-enter 0.32s var(--hb-ease-out) 0.08s backwards; }
@keyframes hb-story-enter { from { opacity: 0; transform: var(--hb-story-from, none); } }
.hb-story-slide[data-leaving="true"] { animation: hb-story-leave 0.14s ease-out; }
@keyframes hb-story-leave { from { opacity: 1; } to { opacity: 0; } }
/* Going forward, what is on it follows: the title, its words, then what it shows. */
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-title { animation: hb-story-arrive 0.42s var(--hb-ease-out) 0.14s backwards; }
.hb-story-slide[data-on="true"][data-arrival="forward"] :is(.hb-story-text, .hb-story-by, .hb-story-section) { animation: hb-story-arrive 0.42s var(--hb-ease-out) 0.24s backwards; }
.hb-story-slide[data-on="true"][data-arrival="forward"] :is(.hb-story-block, .hb-story-stage, .hb-story-foot) { animation: hb-story-arrive 0.48s var(--hb-ease-out) 0.32s backwards; }
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-block + .hb-story-block { animation-delay: 0.44s; }
.hb-story-slide[data-on="true"][data-arrival="forward"] :is(.hb-story-words-rule, .hb-story-figure-rule) { animation: hb-story-grow-in 0.6s var(--hb-ease-out) 0.3s backwards; }
@keyframes hb-story-arrive { from { opacity: 0; transform: translateY(calc(14 * var(--hb-story-u))); } }
@keyframes hb-story-grow-in { from { transform: scaleX(0); } }
/* In a reply nothing waits behind a press: the points come by themselves. */
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-points[data-steps="false"] .hb-story-point { animation: hb-story-arrive 0.42s var(--hb-ease-out) backwards; animation-delay: calc(0.32s + var(--hb-story-i, 0) * 0.11s); }
/* A chart on a slide draws itself as its slide comes, not before: a line from its start, columns from the ground up,
   rows from the left, a ring as it settles. */
.hb-story-slide:not([data-on="true"]) .hb-chart-draw { animation: none; }
.hb-story-slide[data-on="true"] .hb-chart-draw { animation-delay: 0.45s; }
.hb-story-block .hb-chart-bar { transform-box: fill-box; transform-origin: 50% 100%; }
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-block .hb-chart-bar { animation: hb-story-up 0.7s var(--hb-ease-out) 0.45s backwards; }
@keyframes hb-story-up { from { transform: scaleY(0); } }
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-block .hb-hbar-bar { transform-origin: left; animation: hb-story-grow-in 0.7s var(--hb-ease-out) 0.45s backwards; }
.hb-story-slide[data-on="true"][data-arrival="forward"] .hb-story-block .hb-pie-svg { animation: hb-story-settle 0.6s var(--hb-ease-out) 0.4s backwards; }
@keyframes hb-story-settle { from { opacity: 0; transform: scale(0.86); } }

/* While a story plays, the rows of a list on the slide arrive one at a time, as points do: each a little after the one
   before (a list's heading, when it has one, is its first child and simply takes the first turn). Rows past the tenth
   arrive with the tenth. The slide waits for them: show.ts (rowsArriveMs) keeps the same times. */
.hb-story[data-playing="true"] .hb-story-slide[data-on="true"] .hb-list > * {
  animation: hb-story-arrive 0.45s var(--hb-ease-out) backwards;
  animation-delay: calc(0.3s + var(--hb-story-turn, 9) * 0.35s);
}
.hb-story .hb-list > :nth-child(1) { --hb-story-turn: 0; }
.hb-story .hb-list > :nth-child(2) { --hb-story-turn: 1; }
.hb-story .hb-list > :nth-child(3) { --hb-story-turn: 2; }
.hb-story .hb-list > :nth-child(4) { --hb-story-turn: 3; }
.hb-story .hb-list > :nth-child(5) { --hb-story-turn: 4; }
.hb-story .hb-list > :nth-child(6) { --hb-story-turn: 5; }
.hb-story .hb-list > :nth-child(7) { --hb-story-turn: 6; }
.hb-story .hb-list > :nth-child(8) { --hb-story-turn: 7; }
.hb-story .hb-list > :nth-child(9) { --hb-story-turn: 8; }

/* --- Under the slides: where you are, the theme, "Present", and two arrows for a mouse (a finger swipes) ------------ */
.hb-story-nav { display: flex; align-items: center; justify-content: flex-end; gap: 6px; padding: 8px 12px 10px; border-top: 1px solid var(--hb-line); }
.hb-story-showing .hb-story-nav { border-top-color: transparent; }
.hb-story-count { margin-right: auto; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-story-arrow {
  display: none;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 16px;
  background: var(--hb-well);
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-story-arrow:hover { background: var(--hb-line-strong); }
.hb-story-arrow:disabled { opacity: 0.35; cursor: default; background: var(--hb-well); }
.hb-story :is(.hb-story-arrow, .hb-story-present, .hb-story-theme):focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
@media (hover: hover) {
  .hb-story-arrow { display: inline-flex; }
}
/* "Theme" and "Present", and "Play" on the full screen: words with a thin line round them. */
.hb-story-present {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 32px;
  margin: 0;
  padding: 0 12px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 16px;
  background: none;
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 550;
  cursor: pointer;
}
.hb-story-present:hover, .hb-story-present[aria-expanded="true"] { background: var(--hb-well); color: var(--hb-ink); }

/* --- Shown full screen, as a presentation --------------------------------------------------------------------------
   A <dialog> opened as a modal: it lies over everything on the page, and Escape closes it. The screen round a slide is
   the slide's own colour, so there are no bars beside it. */
.hb-story-show {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  /* The screen as it is now: on a phone, without the part a browser's own bars cover. */
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: hidden;
  overscroll-behavior: contain;
  background: var(--hb-story-ground, Canvas);
  color: var(--hb-ink);
}
.hb-story-show:focus { outline: none; }
.hb-story-show::backdrop { background: rgba(0, 0, 0, 0.5); }
.hb-story-showing { height: 100%; background: var(--hb-story-paper, var(--hb-story-ground, Canvas)); transition: background-color 0.28s ease; }
.hb-story-showing > .hb-story-card {
  flex: 1;
  min-height: 0;
  max-width: none;
  border: 0;
  border-radius: 0;
  background: none;
  padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
}
.hb-story-showing .hb-story-progress { align-items: center; gap: 5px; height: 40px; padding: 0 16px; }
.hb-story-showing .hb-story-close { display: inline-flex; flex: 0 0 auto; margin-left: 8px; }
/* The slide is as large as a 16:9 one can be, and the line on top and the buttons lie over its edges. They go while
   nobody uses them (data-idle), and the slide's own foot shows in their place. */
.hb-story-showing .hb-story-track { flex: 0 1 auto; width: min(100%, calc(100dvh * 16 / 9)); min-height: 0; margin: auto; }
.hb-story-showing > .hb-story-card:not([data-shape="tall"]) > :is(.hb-story-progress, .hb-story-nav) { position: absolute; right: env(safe-area-inset-right, 0px); left: env(safe-area-inset-left, 0px); z-index: 2; transition: opacity 0.3s ease; }
.hb-story-showing > .hb-story-card:not([data-shape="tall"]) > .hb-story-progress { top: env(safe-area-inset-top, 0px); }
.hb-story-showing > .hb-story-card:not([data-shape="tall"]) > .hb-story-nav { bottom: env(safe-area-inset-bottom, 0px); }
.hb-story-showing > .hb-story-card:not([data-shape="tall"]) .hb-story-footer { opacity: 0; transition: opacity 0.3s ease; }
.hb-story-showing[data-idle="true"] > .hb-story-card:not([data-shape="tall"]) .hb-story-footer { opacity: 1; }
.hb-story-showing[data-idle="true"] > .hb-story-card:not([data-shape="tall"]) > :is(.hb-story-progress, .hb-story-nav):not(:has(:focus-visible, [aria-expanded="true"])) { opacity: 0; pointer-events: none; }
.hb-story-showing[data-idle="true"] { cursor: none; }
/* The closing slide's button talks to the chat, which nobody sees now: it stays on the card. */
.hb-story-showing .hb-story-foot { display: none; }
.hb-story-showing > .hb-story-card[data-shape="tall"] > .hb-story-track { flex: 1; width: 100%; aspect-ratio: auto; margin: 0; }
.hb-story-showing .hb-story-nav { padding: 8px 16px 10px; border-top: 0; }
.hb-story-showing .hb-story-arrow { display: inline-flex; }
/* Playing: the piece of the slide shown fills as its time runs (Story.tsx gives the time). */
.hb-story-seg-filling::before {
  background: linear-gradient(to right, var(--hb-ink) 50%, var(--hb-line-strong) 50%) 100% 0 / 200% 100%;
  animation: hb-story-fill var(--hb-story-stay, 6000ms) linear both;
}
@keyframes hb-story-fill { to { background-position: 0 0; } }

.hb-story-count-up { font-variant-numeric: tabular-nums; }
/* Words for a screen reader only: where the story is now. */
.hb-story-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
@keyframes hb-story-in { to { opacity: 1; } }
@keyframes hb-story-grow { to { transform: scaleX(1); } }

/* --- One small picture (bars, a line, a flow of stops, a photo) ----------------------------------------------------- */
.hb-story-stage { --hb-px: calc(1.35 * var(--hb-story-u)); position: relative; display: flex; align-items: center; justify-content: center; width: 100%; min-width: 0; }
.hb-story-stage[data-kind="flow"] { --hb-px: calc(1.8 * var(--hb-story-u)); }
.hb-story-card[data-shape="tall"] .hb-story-stage { --hb-px: calc(1.1 * var(--hb-story-u)); }
/* A photo runs to the slide's own edge. */
.hb-story-stage[data-kind="photo"] { flex: 1; min-height: 220px; border-radius: calc(8 * var(--hb-story-u)); overflow: hidden; }

/* ---------- bars: each grows from the left, one after another ---------- */
.hb-story-bars { display: flex; flex-direction: column; gap: calc(14 * var(--hb-px, 1px)); width: 100%; }
/* Few bars: the words above, the bar under them. */
.hb-story-bar-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: baseline; column-gap: 12px; row-gap: 6px; }
.hb-story-bar-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
.hb-story-bar-value { font-size: calc(16 * var(--hb-px, 1px)); font-weight: 650; letter-spacing: -0.01em; color: var(--hb-ink); }
.hb-story-bar-room { grid-column: 1 / -1; height: calc(12 * var(--hb-px, 1px)); border-radius: 6px; background: var(--hb-line); overflow: hidden; }
.hb-story-bar { display: block; height: 100%; min-width: 0; border-radius: 5px; background: var(--hb-accent); transform: scaleX(0); transform-origin: left; }
.hb-story-bar-quiet .hb-story-bar { background: var(--hb-muted); }
.hb-story-bar-quiet .hb-story-bar-value { color: var(--hb-ink-2); font-weight: 600; }
.hb-story-slide[data-on="true"] .hb-story-bar { animation: hb-story-grow 0.9s var(--hb-ease-out) both; animation-delay: calc(0.2s + var(--hb-story-i, 0) * 0.15s); }
/* More bars: one tight row each (label, bar, value), so six still fit. */
.hb-story-bars-tight { gap: calc(10 * var(--hb-px, 1px)); }
.hb-story-bars-tight .hb-story-bar-row { grid-template-columns: minmax(0, 34%) minmax(0, 1fr) auto; align-items: center; }
.hb-story-bars-tight .hb-story-bar-label { font-size: calc(12.5 * var(--hb-px, 1px)); }
.hb-story-bars-tight .hb-story-bar-value { order: 3; min-width: calc(var(--hb-story-value-ch, 4) * 1ch); text-align: right; font-size: calc(12.5 * var(--hb-px, 1px)); }
.hb-story-bars-tight .hb-story-bar-room { grid-column: auto; order: 2; height: calc(9 * var(--hb-px, 1px)); }

/* ---------- line: it draws itself; a marked point lands as the line reaches it ---------- */
.hb-story-line { display: block; width: 100%; height: 100%; }
.hb-story-line-axis { stroke: var(--hb-line-strong); stroke-width: 1.5; stroke-linecap: round; }
.hb-story-line-path { fill: none; stroke: var(--hb-ink); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; }
.hb-story-line-area { fill: var(--hb-accent-soft); opacity: 0; }
.hb-story-line-landing { opacity: 0; }
.hb-story-line-end { fill: var(--hb-ink); }
.hb-story-line-mark { fill: var(--hb-accent); stroke: var(--hb-surface); stroke-width: 2; }
.hb-story-line-drop { stroke: var(--hb-accent); stroke-width: 1.5; stroke-dasharray: 2 4; stroke-linecap: round; opacity: 0.7; }
.hb-story-line-value { font-size: 11.5px; font-weight: 650; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }
.hb-story-line-value-marked { fill: var(--hb-accent-ink); }
.hb-story-line-tick { font-size: 11px; fill: var(--hb-muted); }
.hb-story-line-tick-marked { fill: var(--hb-accent-ink); font-weight: 600; }
/* 1.6s to draw, 0.2s after the slide arrives: Story.tsx times the landings with the same two numbers. */
.hb-story-slide[data-on="true"] .hb-story-line-path { animation: hb-story-draw 1.6s linear 0.2s both; }
@keyframes hb-story-draw { to { stroke-dashoffset: 0; } }
.hb-story-slide[data-on="true"] .hb-story-line-landing { animation: hb-story-in 0.35s ease both; }
.hb-story-slide[data-on="true"] .hb-story-line-area { animation: hb-story-in 0.9s ease 1.5s both; }

/* ---------- flow: stops light one after another as a dot travels along them ---------- */
.hb-story-flow { position: relative; display: flex; align-items: flex-start; width: 100%; padding: 0 6px; }
.hb-story-stop { position: relative; flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.hb-story-node {
  /* (Above the travelling dot, which passes under each stop and comes out the other side.) */
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(42 * var(--hb-px, 1px));
  height: calc(42 * var(--hb-px, 1px));
  border-radius: 50%;
  border: 1.5px solid var(--hb-line-strong);
  /* (The page colour under the card's wash, so the rail does not show through a stop.) */
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
  color: var(--hb-muted);
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 650;
  font-variant-numeric: tabular-nums;
}
.hb-story-stop-label { max-width: 100%; padding: 0 3px; font-size: calc(12 * var(--hb-px, 1px)); line-height: 1.25; text-align: center; color: var(--hb-ink-2); overflow-wrap: anywhere; }
/* The rail runs from the first stop's middle to the last one's: half a stop in from each side. */
.hb-story-flow-rail, .hb-story-flow-dot { position: absolute; top: calc(21 * var(--hb-px, 1px)); }
.hb-story-flow-rail {
  left: calc(6px + (100% - 12px) / var(--hb-story-n) / 2);
  right: calc(6px + (100% - 12px) / var(--hb-story-n) / 2);
  height: 1.5px;
  margin-top: -0.75px;
  background: var(--hb-line-strong);
}
.hb-story-flow-dot {
  left: calc(6px + (100% - 12px) / var(--hb-story-n) / 2);
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border-radius: 4px;
  background: var(--hb-accent);
  opacity: 0;
  z-index: 1;
}
/* The dot sets off 0.3s after the slide arrives and takes 0.7s from one stop to the next; a stop lights as the dot
   gets to it. (Duration and delay are written out: in the shorthand a lone time is the duration.) */
.hb-story-slide[data-on="true"] .hb-story-flow-dot {
  animation-name: hb-story-travel;
  animation-timing-function: linear;
  animation-duration: calc((var(--hb-story-n) - 1) * 0.7s + 0.8s);
  animation-delay: 0.3s;
  animation-fill-mode: backwards;
}
@keyframes hb-story-travel {
  0% { left: calc(6px + (100% - 12px) / var(--hb-story-n) / 2); opacity: 0; }
  6% { opacity: 1; }
  72% { left: calc(100% - 6px - (100% - 12px) / var(--hb-story-n) / 2); opacity: 1; }
  88% { left: calc(100% - 6px - (100% - 12px) / var(--hb-story-n) / 2); opacity: 0; }
  100% { left: calc(100% - 6px - (100% - 12px) / var(--hb-story-n) / 2); opacity: 0; }
}
.hb-story-slide[data-on="true"] .hb-story-node {
  animation: hb-story-light 0.35s ease both;
  animation-delay: calc(0.3s + var(--hb-story-i, 0) * ((var(--hb-story-n) - 1) * 0.7s + 0.8s) * 0.72 / (var(--hb-story-n) - 1));
}
@keyframes hb-story-light { to { border-color: var(--hb-accent); color: var(--hb-accent-ink); } }

/* ---------- photo: it fills the stage and drifts closer, very slowly ---------- */
.hb-story-photo { position: absolute; inset: 0; margin: 0; }
.hb-story-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.hb-story-slide[data-on="true"] .hb-story-photo img { animation: hb-story-drift 7s ease-out both; }
@keyframes hb-story-drift { from { transform: scale(1); } to { transform: scale(1.07); } }
.hb-story-photo figcaption {
  position: absolute;
  left: 8px;
  bottom: 8px;
  max-width: calc(100% - 16px);
  padding: 3px 8px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.55);
  color: #fff;
  font-size: calc(11.5 * var(--hb-px, 1px));
  line-height: 1.35;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.hb-story-nophoto { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 0 20px; color: var(--hb-muted); font-size: calc(13 * var(--hb-px, 1px)); text-align: center; }

/* ---------- icon: a line drawing above a slide's words, drawing itself ---------- */
.hb-story-icon { display: block; margin-bottom: calc(22 * var(--hb-story-u)); color: var(--hb-accent-ink); }
.hb-story-icon svg { display: block; width: calc(60 * var(--hb-story-u)); height: calc(60 * var(--hb-story-u)); }
/* (No icon's stroke is longer than 160 of its own units, so a dash that long hides it whole.) */
.hb-story-icon svg * { stroke-dasharray: 160; stroke-dashoffset: 160; }
.hb-story-slide[data-on="true"] .hb-story-icon svg * { animation: hb-story-stroke 1.8s ease-out 0.15s both; }
@keyframes hb-story-stroke { to { stroke-dashoffset: 0; } }

/* Less motion asked for: every picture shows its last frame at once, slides change in one cut, nothing travels. */
@media (prefers-reduced-motion: reduce) {
  .hb-story-seg::before, .hb-story-card, .hb-story-showing, .hb-story-point { transition: none; }
  .hb-story-point > span { transition: none; }
  .hb-story-point[data-out="false"] > span { transform: none; }
  .hb-story-slide, .hb-story-slide[data-on="true"] * { animation-duration: 1ms !important; animation-delay: 0ms !important; animation-iteration-count: 1 !important; }
  .hb-story-flow-dot { display: none; }
}
`;var Q2=`/* The themes of a story (themes.ts): the board's tones, said again inside the story, so a chart or a table on a slide
   wears them too. "plain" says nothing: it is the app's own look. data-deck names the theme; data-flood is on while the
   slide shown is set on the theme's solid colour (signal's title and number slides), so the buttons round it change with
   it. --hb-story-paper is the colour of the slide and of the screen round it. */
.hb-story[data-deck="ink"] {
  --hb-story-paper: #101826;
  --hb-surface: #101826;
  --hb-ink: #f4f6fa;
  --hb-ink-2: #c5ccd8;
  --hb-muted: #8e98a8;
  --hb-line: rgb(255 255 255 / 0.12);
  --hb-line-strong: rgb(255 255 255 / 0.24);
  --hb-card: rgb(255 255 255 / 0.05);
  --hb-well: rgb(255 255 255 / 0.08);
  --hb-accent: #5b9dff;
  --hb-accent-soft: rgb(91 157 255 / 0.18);
  --hb-accent-ink: #8bb8ff;
  --hb-on-accent: #0b1220;
  --hb-good: #5fd39a;
  --hb-warn: #f7a35c;
  --hb-bad: #ff8a80;
  --hb-chart-1: #6ea8ff;
  --hb-chart-2: #ffb74a;
  --hb-chart-3: #4fd1a5;
  --hb-chart-4: #b79cff;
  --hb-chart-5: #4dd0e1;
  --hb-chart-6: #ff7a7a;
  --hb-story-weight: 700;
  --hb-story-track-in: -0.03em;
}
:where(.dark) .hb-story[data-deck="ink"] { --hb-story-paper: #000; --hb-surface: #000; }

.hb-story[data-deck="paper"] {
  --hb-story-paper: #f6f1e7;
  --hb-surface: #f6f1e7;
  --hb-ink: #1b1712;
  --hb-ink-2: #40372d;
  --hb-muted: #73695b;
  --hb-line: rgb(27 23 18 / 0.14);
  --hb-line-strong: rgb(27 23 18 / 0.28);
  --hb-card: #fffdf7;
  --hb-well: rgb(27 23 18 / 0.05);
  --hb-accent: #8c2f1c;
  --hb-accent-soft: rgb(140 47 28 / 0.12);
  --hb-accent-ink: #8c2f1c;
  --hb-on-accent: #fff;
  --hb-good: #3f6f4a;
  --hb-warn: #a8541a;
  --hb-chart-1: #8c2f1c;
  --hb-chart-2: #1f5f8b;
  --hb-chart-3: #b7791f;
  --hb-chart-4: #3f6f4a;
  --hb-chart-5: #6b4a86;
  --hb-chart-6: #5a6470;
  --hb-story-face: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  --hb-story-text-face: var(--hb-story-face);
  --hb-story-weight: 600;
  --hb-story-track-in: -0.015em;
}
.dark .hb-story[data-deck="paper"] {
  --hb-story-paper: #1c1814;
  --hb-surface: #1c1814;
  --hb-ink: #f0e6d2;
  --hb-ink-2: #d3c6ae;
  --hb-muted: #a2947d;
  --hb-line: rgb(255 240 215 / 0.15);
  --hb-line-strong: rgb(255 240 215 / 0.3);
  --hb-card: #272019;
  --hb-well: rgb(255 240 215 / 0.07);
  --hb-accent: #e5805f;
  --hb-accent-soft: rgb(229 128 95 / 0.16);
  --hb-accent-ink: #e5805f;
  --hb-on-accent: #1c1814;
  --hb-good: #8fc49a;
  --hb-warn: #e8a45f;
  --hb-chart-1: #e5805f;
  --hb-chart-2: #7fb3d9;
  --hb-chart-3: #e0b25a;
  --hb-chart-4: #8fc49a;
  --hb-chart-5: #b9a0d4;
  --hb-chart-6: #a9b0ba;
}
/* Paper's opening slide is a title page: in the middle, under a thin double rule, its second line in italics. */
.hb-story[data-deck="paper"] .hb-story-slide[data-layout="title"] .hb-story-words { display: flex; flex-direction: column; align-items: center; text-align: center; }
/* Said to its lines as well: Hermes sets every heading and paragraph of a reply to the left. */
.hb-story[data-deck="paper"] .hb-story-slide[data-layout="title"] .hb-story-words > * { text-align: center; }
.hb-story[data-deck="paper"] .hb-story-slide[data-layout="title"] .hb-story-words-rule { width: calc(120 * var(--hb-story-u)); height: calc(5 * var(--hb-story-u) + 2px); border-block: 1px solid var(--hb-ink); background: none; transform-origin: center; }
.hb-story[data-deck="paper"] .hb-story-slide[data-layout="title"] .hb-story-title { max-width: 18ch; }
.hb-story[data-deck="paper"] .hb-story-slide[data-layout="title"] .hb-story-text { font-style: italic; }
.hb-story[data-deck="paper"] .hb-story-figure-number { letter-spacing: -0.02em; font-variant-numeric: lining-nums; }

.hb-story[data-deck="signal"] {
  --hb-story-paper: #fbfbfd;
  --hb-surface: #fbfbfd;
  --hb-ink: #0e1320;
  --hb-ink-2: #353c4d;
  --hb-muted: #6b7385;
  --hb-line: rgb(14 19 32 / 0.1);
  --hb-line-strong: rgb(14 19 32 / 0.2);
  --hb-card: #fff;
  --hb-well: rgb(14 19 32 / 0.045);
  --hb-accent: #1f44e0;
  --hb-accent-soft: rgb(31 68 224 / 0.12);
  --hb-accent-ink: #1a38b8;
  --hb-on-accent: #fff;
  --hb-chart-1: #1f44e0;
  --hb-chart-2: #f08a24;
  --hb-chart-3: #12a37f;
  --hb-chart-4: #7c5cff;
  --hb-chart-5: #0fa3c7;
  --hb-chart-6: #e5484d;
  --hb-story-weight: 750;
  --hb-story-track-in: -0.035em;
}
.dark .hb-story[data-deck="signal"] {
  --hb-story-paper: #0c0f1a;
  --hb-surface: #0c0f1a;
  --hb-ink: #eef1f8;
  --hb-ink-2: #c3c9d8;
  --hb-muted: #8a93a6;
  --hb-line: rgb(255 255 255 / 0.12);
  --hb-line-strong: rgb(255 255 255 / 0.22);
  --hb-card: rgb(255 255 255 / 0.05);
  --hb-well: rgb(255 255 255 / 0.08);
  --hb-accent: #5b7cff;
  --hb-accent-soft: rgb(91 124 255 / 0.18);
  --hb-accent-ink: #93a8ff;
  --hb-chart-1: #6f8cff;
  --hb-chart-2: #ffad4d;
  --hb-chart-3: #3fd0a6;
  --hb-chart-4: #a48bff;
  --hb-chart-5: #44c8e8;
  --hb-chart-6: #ff7b7f;
}
/* The solid slides. The tones are the whole story's while one is shown; the words of the slide it replaces are gone in
   the time the colour takes to change. */
.hb-story[data-deck="signal"][data-flood="true"] {
  --hb-story-paper: #1f44e0;
  --hb-surface: #1f44e0;
  --hb-ink: #fff;
  --hb-ink-2: rgb(255 255 255 / 0.88);
  --hb-muted: rgb(255 255 255 / 0.74);
  --hb-line: rgb(255 255 255 / 0.18);
  --hb-line-strong: rgb(255 255 255 / 0.36);
  --hb-card: rgb(255 255 255 / 0.08);
  --hb-well: rgb(255 255 255 / 0.14);
  --hb-accent: #fff;
  --hb-accent-soft: rgb(255 255 255 / 0.18);
  --hb-accent-ink: #fff;
  --hb-on-accent: #1f44e0;
}
/* Signal's opening slide sits at the bottom left, with no rule. */
.hb-story[data-deck="signal"] .hb-story-slide[data-layout="title"] .hb-story-body { justify-content: safe flex-end; }
.hb-story[data-deck="signal"] .hb-story-slide[data-layout="title"] .hb-story-words-rule { display: none; }

/* Dark slides on a light page: the tones that Hermes' dark mode gives a board (styles/tokens.css). */
.hb-story-card.dark {
  --hb-warn: #f0883e;
  --hb-bad: var(--ui-danger, var(--dt-destructive, #f0796c));
  --hb-shadow: 0 8px 28px rgb(0 0 0 / 0.5), 0 1px 3px rgb(0 0 0 / 0.4);
}

/* --- The row of themes -------------------------------------------------------------------------------------------- */
.hb-story-theme-row {
  position: absolute;
  right: 12px;
  bottom: 52px;
  z-index: 3;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 72px));
  gap: 4px;
  padding: 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 14px;
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
  box-shadow: var(--hb-shadow);
}
.hb-story-theme { display: flex; flex-direction: column; align-items: center; gap: 6px; margin: 0; padding: 7px 2px; border: 0; border-radius: 9px; background: none; font: inherit; font-size: calc(11.5 * var(--hb-px, 1px)); line-height: 1.2; color: var(--hb-ink); cursor: pointer; }
.hb-story-theme:hover { background: var(--hb-well); }
.hb-story-theme[aria-pressed="true"] { background: var(--hb-well); font-weight: 600; }
.hb-story-swatch { display: grid; place-items: center; width: 56px; height: 34px; border: 1px solid var(--hb-line-strong); border-radius: 4px; font-size: 15px; line-height: 1; font-weight: 700; }
.hb-story-theme[aria-pressed="true"] .hb-story-swatch { outline: 2px solid var(--hb-ink); outline-offset: 2px; }
.hb-story-swatch[data-swatch="plain"] { background: #fff; color: #1f2328; }
.hb-story-swatch[data-swatch="ink"] { background: #101826; color: #f4f6fa; }
.hb-story-swatch[data-swatch="paper"] { background: #f6f1e7; color: #8c2f1c; font-family: "Iowan Old Style", Palatino, Georgia, serif; }
.hb-story-swatch[data-swatch="signal"] { background: #1f44e0; color: #fff; }
`;var J2=`/* A motion block (Motion.tsx): a race of bars or bubbles on two axes, with one player under it. The marks wear the
   charts' colours; everything else (names, values, axes, the time written large) wears the text tones. */
.hb-motion { display: flex; flex-direction: column; gap: 10px; margin: 0; min-width: 0; }

/* The time, written large behind the drawing: read at a glance, never in the way. */
.hb-motion-stamp {
  font-weight: 700;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  fill: var(--hb-ink);
  color: var(--hb-ink);
  opacity: 0.09;
  pointer-events: none;
  user-select: none;
}

/* Race: rows laid over each other and moved to their place, so a bar slides up as it overtakes. */
.hb-motion-race { position: relative; overflow: hidden; }
.hb-motion-race > .hb-motion-stamp {
  position: absolute;
  right: 4px;
  bottom: -6px;
  font-size: calc(56 * var(--hb-px, 1px));
  line-height: 1;
}
.hb-motion-row {
  position: absolute;
  inset: 0 0 auto 0;
  display: flex;
  align-items: center;
  gap: 10px;
  height: var(--hb-motion-row, 30px);
  will-change: transform;
}
.hb-motion-name {
  flex: 0 0 auto;
  width: calc(var(--hb-motion-name-ch, 8) * 1ch);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: calc(13 * var(--hb-px, 1px));
  color: var(--hb-ink-2);
}
/* The track wears the value's own type, so the room kept for a value (in ch) is measured in its letters. */
.hb-motion-track {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
/* The unit, once, above the bars' far end. */
.hb-motion-unit {
  position: absolute;
  top: 0;
  right: 0;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: 18px;
  color: var(--hb-muted);
}
/* The longest bar leaves room for the longest value after it; the others are a share of that. */
.hb-motion-bar {
  flex: 0 0 auto;
  width: calc((100% - var(--hb-motion-value-ch, 6) * 1ch - 8px) * var(--hb-motion-share, 0));
  min-width: 2px;
  /* A little over half its row: 16px of 30. */
  height: calc(var(--hb-motion-row, 30px) * 0.54);
  border-radius: 0 4px 4px 0;
}
.hb-motion-value { flex: 0 0 auto; white-space: nowrap; color: var(--hb-ink); }

/* Lines: the names above with their values of the moment, the lines growing under them. */
.hb-motion-lines { min-width: 0; }
.hb-motion-lines svg { display: block; overflow: visible; }
.hb-motion-line { fill: none; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; }
.hb-motion-head { stroke: var(--hb-card); stroke-width: 2; }
.hb-motion-nowline { stroke: var(--hb-line-strong); stroke-width: 1; }
.hb-motion-legend { display: flex; flex-wrap: wrap; gap: 0 4px; margin: 0 -6px 4px; }
.hb-motion-key {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  /* Room for a finger: the name is small, the place to tap is not. */
  min-height: 36px;
  padding: 0 6px;
  border: 0;
  border-radius: 8px;
  background: none;
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  color: var(--hb-ink-2);
  cursor: pointer;
}
.hb-motion-key:disabled { cursor: default; }
.hb-motion-key[aria-pressed="true"] { background: color-mix(in srgb, var(--hb-ink) 7%, transparent); }
/* What takes a tap in a drawing: a slice, a bar's whole column, the plot of the lines. Nothing to see. */
.hb-motion-hit { fill: transparent; pointer-events: all; cursor: pointer; }
.hb-motion-donut .hb-motion-slice { cursor: pointer; }
.hb-motion-plot { position: relative; }
.hb-motion-key:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }
.hb-motion-key-mark { flex: 0 0 auto; width: 12px; height: 3px; border-radius: 2px; }
/* A value keeps the room of the longest one, so the names stay put while the numbers run. */
.hb-motion-key-value {
  min-width: calc(var(--hb-motion-value-ch, 3) * 1ch);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--hb-ink);
}

/* A donut: the ring, with the time and the whole in its middle. */
.hb-motion-donut, .hb-motion-stack { min-width: 0; }
.hb-motion-ring { position: relative; margin: 6px auto 0; }
.hb-motion-ring svg, .hb-motion-stack svg { display: block; overflow: visible; }
.hb-motion-slice { stroke: var(--hb-card); stroke-width: 2; stroke-linejoin: round; }
/* A moment with nothing to split: the ring's place, in the quietest tone. */
.hb-motion-track { fill: none; stroke: var(--hb-line); }
.hb-motion-hub {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  pointer-events: none;
}
.hb-motion-hub-now {
  font-size: calc(26 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
  color: var(--hb-ink);
}
.hb-motion-hub-whole, .hb-motion-hub-name { font-size: calc(12.5 * var(--hb-px, 1px)); font-variant-numeric: tabular-nums; color: var(--hb-muted); }
/* A picked slice: its value, then its name, kept inside the ring. */
.hb-motion-hub-picked { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; font-variant-numeric: tabular-nums; color: var(--hb-ink); }
.hb-motion-hub-picked, .hb-motion-hub-name { max-width: 52%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

/* Stacked bars: a thin line of the card between two pieces, the total over the bar the film is at. */
.hb-motion-piece { stroke: var(--hb-card); stroke-width: 1.5; }
.hb-motion-total { font-size: 11px; font-weight: 600; fill: var(--hb-ink); font-variant-numeric: tabular-nums; }

/* Bubbles */
.hb-motion-bubbles { min-width: 0; }
.hb-motion-bubbles svg { display: block; overflow: visible; }
.hb-motion-grid { stroke: var(--hb-line); stroke-width: 1; }
.hb-motion-axis { stroke: var(--hb-line-strong); stroke-width: 1; }
.hb-motion-tick, .hb-motion-axis-name { font-size: 11px; fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-motion-axis-name { fill: var(--hb-ink-2); }
.hb-motion-bubble { stroke: var(--hb-card); stroke-width: 1.5; fill-opacity: 0.82; cursor: pointer; outline: none; }
.hb-motion-bubble:focus-visible { stroke: var(--hb-ink); stroke-width: 2; }
.hb-motion-label { font-size: 11px; fill: var(--hb-ink-2); pointer-events: none; }
.hb-motion-path { fill: none; stroke-width: 1.5; stroke-dasharray: 2 4; stroke-linecap: round; opacity: 0.8; }
.hb-motion-readout, :is(.hb-blocks, .hb-tag) p.hb-motion-readout {
  margin: 4px 0 0;
  min-height: calc(18 * var(--hb-px, 1px));
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}

/* The player: play, the time as a slider, the time in words. */
.hb-motion-player { display: flex; align-items: center; gap: 10px; }
.hb-motion-play {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 1px solid var(--hb-line-strong);
  border-radius: 50%;
  background: none;
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-motion-play:hover { background: var(--hb-well); }
.hb-motion-play:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-motion-time {
  flex: 1;
  min-width: 0;
  /* Taller than the track it shows, so a finger finds it. */
  height: 36px;
  margin: 0;
  appearance: none;
  -webkit-appearance: none;
  background: none;
  cursor: pointer;
}
.hb-motion-time::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(to right, var(--hb-ink) var(--hb-motion-done, 0%), var(--hb-line-strong) var(--hb-motion-done, 0%));
}
.hb-motion-time::-moz-range-track { height: 4px; border-radius: 2px; background: var(--hb-line-strong); }
.hb-motion-time::-moz-range-progress { height: 4px; border-radius: 2px; background: var(--hb-ink); }
.hb-motion-time::-webkit-slider-thumb {
  appearance: none;
  -webkit-appearance: none;
  width: 20px;
  height: 20px;
  margin-top: -8px;
  border: 0;
  border-radius: 50%;
  background: var(--hb-ink);
}
.hb-motion-time::-moz-range-thumb { width: 20px; height: 20px; border: 0; border-radius: 50%; background: var(--hb-ink); }
.hb-motion-time:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }
.hb-motion-now {
  flex: 0 0 auto;
  min-width: 4ch;
  text-align: right;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--hb-ink);
}
`;var eS=`/* A drawing (Drawing.tsx): the model's SVG as an image, in the room the board gives it, never taller than a screen
   can show. \`color\` here is what the drawing's currentColor becomes; the transition is there for its end, which tells the
   drawing that the colour changed. */
.hb-drawing { display: flex; flex-direction: column; gap: 8px; margin: 0; min-width: 0; color: var(--hb-ink); transition: color 1ms; }
.hb-drawing-picture {
  display: block;
  width: 100%;
  max-height: 440px;
  object-fit: contain;
  border-radius: 12px;
  background: var(--hb-well);
  user-select: none;
}
.hb-drawing-caption, .hb-drawing-missing, :is(.hb-blocks, .hb-tag) p.hb-drawing-missing {
  margin: 0;
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
`;var tS=`/* --hb-video-wide: how wide the video is here. --hb-video-lines: how many lines are kept for what is under it, where its
   height must fit too (a story's slide). */
/* A video (Video.tsx): its cover, or its player over it, in the video's own shape, as wide as the board and never taller
   than a screen can show. Under it what to watch for, and where it is from. */
.hb-video { --hb-video-wide: min(100%, calc(440px * var(--hb-video-ratio))); --hb-video-lines: 1; display: flex; flex-direction: column; gap: 8px; margin: 0; min-width: 0; color: var(--hb-ink); }
.hb-video:has(.hb-video-caption) { --hb-video-lines: 3; }
.hb-video-stage {
  position: relative;
  width: var(--hb-video-wide);
  aspect-ratio: var(--hb-video-ratio);
  overflow: hidden;
  border-radius: 12px;
  background: #14161b;
}
.hb-video-cover, :is(.hb-blocks, .hb-tag) a.hb-video-cover {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: none;
  color: #fff;
  font: inherit;
  text-decoration: none;
}
:is(button, a).hb-video-cover { cursor: pointer; }
.hb-video-cover:focus-visible { outline: 3px solid var(--hb-accent); outline-offset: -3px; }
.hb-video-cover > * { grid-area: 1 / 1; }
.hb-video-picture { width: 100%; height: 100%; object-fit: cover; }
.hb-video-name {
  align-self: start;
  justify-self: start;
  padding: calc(16 * var(--hb-px, 1px));
  font-size: calc(15 * var(--hb-px, 1px));
  font-weight: 600;
  line-height: 1.3;
  text-align: start;
}
.hb-video-play {
  display: grid;
  place-items: center;
  width: calc(60 * var(--hb-px, 1px));
  height: calc(60 * var(--hb-px, 1px));
  border-radius: 50%;
  background: rgb(12 14 18 / 0.78);
  box-shadow: 0 0 0 1.5px rgb(255 255 255 / 0.75), 0 6px 24px rgb(0 0 0 / 0.35);
  transition: transform 0.18s var(--hb-ease-out), background 0.18s;
}
.hb-video-play > svg { width: 42%; height: 42%; margin-left: 4%; }
.hb-video-cover:is(:hover, :focus-visible) .hb-video-play { background: rgb(12 14 18 / 0.95); transform: scale(1.06); }
.hb-video-note {
  align-self: end;
  margin-bottom: calc(12 * var(--hb-px, 1px));
  padding: 4px 10px;
  border-radius: 999px;
  background: rgb(12 14 18 / 0.8);
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: 1.4;
}
.hb-video-player { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #000; }
.hb-video-foot { width: max(var(--hb-video-wide), min(100%, 280px)); font-size: calc(12.5 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-muted); text-align: start; }
.hb-video-caption { display: block; }
.hb-video-from { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
:is(.hb-blocks, .hb-tag) .hb-video-from a { color: inherit; text-decoration: none; }
:is(.hb-blocks, .hb-tag) .hb-video-from a:hover { color: var(--hb-ink); text-decoration: underline; }
.hb-video-stop { padding: 0; border: 0; background: none; color: var(--hb-ink); font: inherit; font-weight: 600; cursor: pointer; }
.hb-video-stop:focus-visible, .hb-video-from a:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 3px; border-radius: 3px; }
@media print {
  .hb-video-player, .hb-video-play, .hb-video-stop { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .hb-video-play { transition: none; }
}
`;var nS=`/* Notes (Notes.tsx): a study note set like a book, a page at a time. The type is a serif face the reader's device
   already has; the page wears the board's own tones (no paper, no colour of its own).

   How the pages are made: the text (.hb-notes-flow) is one column of a fixed height, so what does not fit runs on
   into a next column to its right, and so on. The book (.hb-notes-book) is a window on those columns, put on one
   page at a time. The space between two columns is twice the page's side margin, which makes one page
   exactly one card's width: page n starts at n card-widths. */
.hb-notes {
  --hb-notes-serif: ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  --hb-notes-side: calc(20 * var(--hb-px, 1px));
  /* A page keeps a book's upright shape in a narrow card, and stops growing in a wide one. */
  --hb-notes-page: clamp(460px, 150cqw, 600px);
  container-type: inline-size;
  position: relative;
  padding: 0;
  min-width: 0;
  overflow: hidden;
  /* The turning leaves stand out of the page in depth; they stay inside the card's rounded corners. */
  isolation: isolate;
}
.hb-notes-book {
  position: relative;
  height: var(--hb-notes-page);
  /* The book is moved from page to page by Notes.tsx, never by the reader's own scrolling: a sideways swipe turns a
     page (the finger is followed there), and an up-and-down one is the chat's. */
  overflow: hidden;
  touch-action: pan-y;
  /* Pages run left to right whatever the host's direction is; the arithmetic counts on it. */
  direction: ltr;
  /* How many columns a page has, for Notes.tsx to read: an open book turns its pages another way. */
  --hb-notes-columns: 1;
}
.hb-notes-book:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; }
.hb-notes-flow {
  box-sizing: border-box;
  height: 100%;
  padding: calc(22 * var(--hb-px, 1px)) var(--hb-notes-side) calc(8 * var(--hb-px, 1px));
  column-count: 1;
  column-gap: calc(2 * var(--hb-notes-side));
  column-fill: auto;
  orphans: 2;
  widows: 2;
}
/* Room for every page (the flowing text alone stops short of the last page's far margin). */
.hb-notes-room { position: absolute; top: 0; left: 0; height: 1px; pointer-events: none; }

/* A page turning (turn.ts): for the length of a turn, copies of pages lie over the book, cut along the crease of
   the folding sheet. Flat geometry only, so every browser draws the same turn. */
.hb-notes-leaves {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--hb-notes-page);
  pointer-events: none;
  /* As the book: the copies' pages run left to right too. */
  direction: ltr;
  /* Paper that hides what lies under it: the card's own tone, on the page's ground. */
  --hb-notes-paper: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
}
/* How much paper has lifted, 0 (none) to 1; turn.ts keeps it. The shadows follow it. */
.hb-notes-turn { --hb-notes-lift: 0; }
.hb-notes-turn, .hb-notes-turn-part, .hb-notes-leaf, .hb-notes-flap-lift, .hb-notes-flap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
/* A still copy of a page. */
.hb-notes-leaf { background: var(--hb-notes-paper); transform-origin: 0 0; }
.hb-notes-leaf-page { position: relative; overflow: hidden; }
/* A copy is a still picture: whatever moved when its page was first drawn (a chart drawing itself) is at its end. */
.hb-notes-leaf * {
  animation-delay: 0s !important;
  animation-duration: 0.001s !important;
  animation-iteration-count: 1 !important;
  transition: none !important;
}
/* The part of the sheet folded over, seen from the back: paper a shade deeper than the page, and the soft shadow
   lifted paper casts on what it lies over. */
.hb-notes-flap-lift {
  filter: drop-shadow(0 1px calc(16px * var(--hb-notes-lift)) rgb(0 0 0 / calc(0.34 * var(--hb-notes-lift))));
}
.hb-notes-flap {
  /* Plain paper where a browser does not mix colours. */
  background: var(--hb-notes-paper);
  background: linear-gradient(color-mix(in srgb, var(--hb-ink) 5%, transparent), color-mix(in srgb, var(--hb-ink) 5%, transparent)), var(--hb-notes-paper);
}
.hb-notes-leaf-back { background: none; }
/* A phone's page has a blank back: the print of its front shows through, faintly and the wrong way round. */
.hb-notes-leaf-through { opacity: 0.07; }
/* Shading laid along the crease (turn.ts places and sizes it). */
.hb-notes-turn-band { position: absolute; top: 0; left: 0; transform-origin: 0 0; }
/* Across the folded paper, from its far edge (left) to the crease (right): it rounds over, so it catches the light
   just before the crease and falls into shade at it. */
.hb-notes-turn-curl {
  background: linear-gradient(to right,
    rgb(0 0 0 / 0.1) 0%, rgb(0 0 0 / 0.02) 35%, rgb(255 255 255 / 0.1) 70%, rgb(0 0 0 / 0.04) 86%, rgb(0 0 0 / 0.2) 100%);
}
/* On the page uncovered, from the crease (left) outwards: the shadow under the lifted paper. */
.hb-notes-turn-cast {
  background: linear-gradient(to right, rgb(0 0 0 / 0.3), rgb(0 0 0 / 0.08) 45%, rgb(0 0 0 / 0));
  opacity: var(--hb-notes-lift);
}

/* The cover: the first page, to itself. The title in the middle of the page, a short line under it, then who it is
   by; a picture, when the note has one, above them. Nothing else: a book's cover is quiet. */
.hb-notes {
  /* One page's room for text: the page less the flow's own top and bottom margins. */
  --hb-notes-text-room: calc(var(--hb-notes-page) - 32 * var(--hb-px, 1px));
}
.hb-notes-front {
  box-sizing: border-box;
  height: var(--hb-notes-text-room);
  padding: 0 calc(8 * var(--hb-px, 1px)) calc(20 * var(--hb-px, 1px));
  display: flex;
  flex-direction: column;
  align-items: center;
  /* In the middle of the page; a cover with more than fits starts at the top and is cut at the foot, so nothing of
     it runs on to the opening page. */
  justify-content: safe center;
  overflow: hidden;
  gap: calc(14 * var(--hb-px, 1px));
  text-align: center;
  break-inside: avoid;
  break-after: column;
}
/* Its lines stand as the cover does: Hermes sets every paragraph of a reply to the left. */
.hb-notes .hb-notes-front > p { text-align: inherit; }
/* As wide as the page, for a drawing: it has no width of its own, and shrank to a dot. */
.hb-notes-front-picture { width: 100%; min-width: 0; max-width: 100%; }
/* The cover's picture is shown whole, at most two fifths of the page tall: with a title of four lines and the line
   under it, that still fits a phone's page. */
.hb-notes-front-picture :is(img, svg) {
  display: block;
  width: auto;
  max-width: 100%;
  max-height: calc(var(--hb-notes-page) * 0.42);
  margin: 0 auto;
  object-fit: contain;
}
.hb-notes-front-picture figcaption { display: none; }
.hb-notes-front-title, :is(.hb-blocks, .hb-tag) p.hb-notes-front-title {
  margin: 0;
  font-family: var(--hb-notes-serif);
  font-size: calc(30 * var(--hb-px, 1px));
  line-height: 1.12;
  font-weight: 600;
  letter-spacing: -0.012em;
  text-wrap: balance;
  color: var(--hb-ink);
  /* A very long title is cut after four lines here; the opening page has it whole. */
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  overflow: hidden;
  flex: 0 0 auto;
}
.hb-notes-front-line { flex: 0 0 auto; width: calc(36 * var(--hb-px, 1px)); height: 1px; background: var(--hb-line-strong); }
.hb-notes-front-by, :is(.hb-blocks, .hb-tag) p.hb-notes-front-by {
  margin: 0;
  font-family: var(--hb-notes-serif);
  font-size: calc(14.5 * var(--hb-px, 1px));
  font-style: italic;
  color: var(--hb-muted);
  /* One line: a longer one ends in an ellipsis. */
  flex: 0 0 auto;
  max-width: 100%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* The opening page: the title again, the opening paragraph and the contents, to itself. */
.hb-notes-cover { break-after: column; }
.hb-notes-title, :is(.hb-blocks, .hb-tag) h2.hb-notes-title {
  margin: 0 0 calc(14 * var(--hb-px, 1px));
  padding-bottom: calc(14 * var(--hb-px, 1px));
  border-bottom: 1px solid var(--hb-line-strong);
  font-family: var(--hb-notes-serif);
  font-size: calc(27 * var(--hb-px, 1px));
  line-height: 1.14;
  font-weight: 600;
  letter-spacing: -0.012em;
  text-wrap: balance;
  color: var(--hb-ink);
}
/* The contents: each section's number and title; a tap turns to its page. The list is never split: when it does
   not fit under a long opening it moves to the next page whole, as a contents page. */
.hb-notes-contents, :is(.hb-blocks, .hb-tag) ol.hb-notes-contents {
  list-style: none;
  margin: calc(14 * var(--hb-px, 1px)) 0 0;
  padding: calc(8 * var(--hb-px, 1px)) 0 0;
  border-top: 1px solid var(--hb-line);
  break-inside: avoid;
}
.hb-notes-contents li { margin: 0; padding: 0; }
.hb-notes-entry {
  display: flex;
  align-items: baseline;
  gap: calc(10 * var(--hb-px, 1px));
  width: 100%;
  margin: 0;
  padding: calc(3.5 * var(--hb-px, 1px)) 0;
  border: 0;
  background: none;
  font-family: var(--hb-notes-serif);
  font-size: calc(15 * var(--hb-px, 1px));
  line-height: 1.25;
  text-align: left;
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-notes-entry:hover { color: var(--hb-accent); }
.hb-notes-entry:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }

/* Under the pages: where you are, and two arrows for a mouse (a finger swipes). */
.hb-notes-nav {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  min-height: 32px;
  padding: calc(6 * var(--hb-px, 1px)) var(--hb-notes-side) calc(12 * var(--hb-px, 1px));
}
.hb-notes-count { margin-right: auto; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-notes-arrow {
  display: none;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 16px;
  background: var(--hb-well);
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-notes-arrow:hover { background: var(--hb-line-strong); }
.hb-notes-arrow:disabled { opacity: 0.35; cursor: default; background: var(--hb-well); }
.hb-notes-arrow:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
@media (hover: hover) {
  .hb-notes-arrow { display: inline-flex; }
}
.hb-notes-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* The prose: a book's measure and leading. */
.hb-notes-intro, .hb-notes-text, :is(.hb-blocks, .hb-tag) p:is(.hb-notes-intro, .hb-notes-text) {
  margin: 0 0 calc(10 * var(--hb-px, 1px));
  font-family: var(--hb-notes-serif);
  font-size: calc(16 * var(--hb-px, 1px));
  line-height: 1.58;
  color: var(--hb-ink);
  text-wrap: pretty;
  hyphens: auto;
  overflow-wrap: break-word;
}
.hb-notes-intro strong, .hb-notes-text strong { font-weight: 700; }
/* The opening paragraph begins with a large first letter, three lines deep. */
.hb-notes-intro::first-letter {
  float: left;
  margin: calc(5 * var(--hb-px, 1px)) calc(8 * var(--hb-px, 1px)) 0 0;
  font-size: calc(54 * var(--hb-px, 1px));
  line-height: 0.76;
  font-weight: 600;
}
.hb-notes-intro { margin-bottom: calc(6 * var(--hb-px, 1px)); }

/* A section is a chapter: it starts on a page of its own. */
.hb-notes-section { margin-top: 0; break-before: column; }
.hb-notes-heading, :is(.hb-blocks, .hb-tag) h3.hb-notes-heading {
  display: flex;
  align-items: baseline;
  gap: calc(9 * var(--hb-px, 1px));
  margin: 0;
  font-family: var(--hb-notes-serif);
  font-size: calc(18.5 * var(--hb-px, 1px));
  line-height: 1.25;
  font-weight: 700;
  color: var(--hb-ink);
  break-after: avoid;
  /* A heading is never left at the foot of a page with its text overleaf. Safari does not keep a heading with what
     follows, so the heading's own box, which is never split, reaches two lines down into its text and gives that
     room back with a margin: where those two lines do not fit, the heading goes over with them. */
  break-inside: avoid;
  padding-bottom: calc(52 * var(--hb-px, 1px));
  margin-bottom: calc(-45 * var(--hb-px, 1px));
}
/* The section's number, in the quiet tone and old-style figures where the face has them. */
.hb-notes-number {
  flex: 0 0 auto;
  font-weight: 400;
  font-variant-numeric: oldstyle-nums;
  color: var(--hb-muted);
}

/* A figure: another block inside the text. It keeps its own card. */
.hb-notes-figure {
  /* Under the large first letter, not beside it, when a chapter's text is only a line or two. */
  clear: both;
  margin: calc(12 * var(--hb-px, 1px)) 0;
  min-width: 0;
  break-inside: avoid;
  /* A figure taller than a page is kept to one, and scrolls up and down inside it. */
  max-height: calc(var(--hb-notes-page) - 44 * var(--hb-px, 1px));
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  /* A sideways swipe that starts on a figure turns the page, as one on the text does. */
  touch-action: pan-y;
}
/* A timeline longer than a page runs on to the next one, a stop at a time, as the text does. (Blocks, because a column
   does not part a flex box in every browser.) */
.hb-notes-figure[data-kind="timeline"] { max-height: none; overflow: visible; }
.hb-notes-figure :is(.hb-timeline, .hb-timeline-group) { display: block; }
.hb-notes-figure .hb-timeline > * + * { margin-top: 14px; }
/* A day's name stays with its first stop. */
.hb-notes-figure .hb-timeline-group > .hb-chip { display: flex; width: fit-content; break-after: avoid; }
.hb-notes-figure .hb-stop { break-inside: avoid; }
/* A plate: a figure to look at for a while (a picture, a film of numbers), on a page of its own after its chapter's text, in the middle of the page and
   shown whole. */
.hb-notes-plate {
  box-sizing: border-box;
  height: var(--hb-notes-text-room);
  max-height: none;
  margin: 0;
  padding-bottom: calc(20 * var(--hb-px, 1px));
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
  break-before: column;
}
.hb-notes-plate[data-kind="image"] :is(img, svg) {
  display: block;
  width: auto;
  max-width: 100%;
  max-height: calc(var(--hb-notes-page) * 0.72);
  margin: 0 auto;
  object-fit: contain;
}
.hb-notes-plate figcaption { text-align: center; }
/* A plate whose picture did not load (a dead link) is no page at all, rather than an empty one. A host's "show the
   picture" button counts as the picture: it is still to come. */
.hb-notes-plate:not(:has(img, svg, button)) { display: none; }
/* A table in a note does not scroll under its header, so the header need not stick. (Safari does not paint a
   sticky cell on a page after the first.) */
.hb-notes-figure .hb-table :is(th, td) { position: static; }

/* A page is narrow and as tall as it is: what a figure would hide past its edge is set closer instead. A table's words
   wrap, flash cards stand two to a row, and a flow that runs down keeps each box to a line where it can. */
.hb-notes-figure .hb-table-card { width: 100%; }
.hb-notes-figure .hb-table { width: 100%; min-width: 0; }
.hb-notes-figure .hb-table :is(td, th) { min-width: 0; padding-inline: 8px; font-size: calc(12.5 * var(--hb-px, 1px)); line-height: 1.35; white-space: normal; overflow-wrap: break-word; }
.hb-notes-figure .hb-table td.hb-num { white-space: nowrap; }
.hb-notes-figure .hb-table th button { height: auto; min-height: 30px; padding: 5px 0; line-height: 1.25; letter-spacing: 0; text-align: left; white-space: normal; }
/* Four headline numbers stand two and two, so none is left alone on a line. */
.hb-notes-figure .hb-kpis:has(> :nth-child(4):last-child) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hb-notes-figure .hb-flip-grid { grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 8px; }
.hb-notes-figure .hb-flip-inner { min-height: 104px; }
.hb-notes-figure .hb-flip-face { padding: 9px 11px; gap: 4px; }
.hb-notes-figure .hb-flip-question { font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.3; }
.hb-notes-figure .hb-flip-answer { font-size: calc(12.5 * var(--hb-px, 1px)); line-height: 1.35; }
.hb-notes-figure .hb-flow-down .hb-flow-node { min-height: 32px; padding-block: 5px; }
.hb-notes-figure .hb-flow-down .hb-flow-holds { flex-basis: auto; margin-left: auto; }
.hb-notes-figure .hb-flow-down .hb-flow-more { order: 1; }
.hb-notes-figure .hb-flow-down .hb-flow-node:has(.hb-flow-holds) .hb-flow-more { margin-left: 0; }
.hb-notes-figure .hb-flow-down .hb-flow-arrow { height: 16px; }

/* The rule to remember: a quiet box, the sentence in italics. */
.hb-notes-rule, :is(.hb-blocks, .hb-tag) p.hb-notes-rule {
  clear: both;
  display: flex;
  flex-direction: column;
  gap: calc(3 * var(--hb-px, 1px));
  margin: calc(12 * var(--hb-px, 1px)) 0 0;
  padding: calc(10 * var(--hb-px, 1px)) calc(14 * var(--hb-px, 1px)) calc(11 * var(--hb-px, 1px));
  border-left: 2px solid var(--hb-line-strong);
  border-radius: 0 6px 6px 0;
  background: var(--hb-well);
  break-inside: avoid;
}
.hb-notes-rule-name { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-notes-rule-text {
  font-family: var(--hb-notes-serif);
  font-size: calc(15.5 * var(--hb-px, 1px));
  line-height: 1.45;
  font-style: italic;
  color: var(--hb-ink);
  text-wrap: pretty;
}
/* The rule is set in italics, so a word it leans on stands upright, as in print. */
.hb-notes-rule-text em { font-style: normal; }

/* Where there is room, a page is two columns with a thin line between, as an open book: the cover on the left,
   the first section facing it. A heading stays with its text, and a figure or a rule is never split. */
@container (min-width: 700px) {
  .hb-notes-flow { column-count: 2; }
  .hb-notes-book { --hb-notes-columns: 2; }
  /* The line down the middle of the open book: on the card, so it stays put while the pages turn under it. */
  .hb-notes::before {
    content: "";
    position: absolute;
    left: 50%;
    top: calc(22 * var(--hb-px, 1px));
    width: 1px;
    height: calc(var(--hb-notes-page) - 44 * var(--hb-px, 1px));
    background: var(--hb-line);
    pointer-events: none;
  }
  /* The same line, drawn again inside a turn: over the lying pages, under the paper that folds across it. */
  .hb-notes-turn-spine {
    position: absolute;
    left: 50%;
    top: calc(22 * var(--hb-px, 1px));
    width: 1px;
    height: calc(100% - 44 * var(--hb-px, 1px));
    background: var(--hb-line);
  }
  .hb-notes-title, :is(.hb-blocks, .hb-tag) h2.hb-notes-title { font-size: calc(34 * var(--hb-px, 1px)); }
  .hb-notes-front-title, :is(.hb-blocks, .hb-tag) p.hb-notes-front-title { font-size: calc(38 * var(--hb-px, 1px)); }
}

/* On paper there is nothing to swipe: the whole note, top to bottom. */
@media print {
  .hb-notes-book { height: auto; overflow: visible; }
  .hb-notes-flow { height: auto; column-count: 1; }
  .hb-notes-cover, .hb-notes-front { break-after: auto; }
  .hb-notes-front, .hb-notes-plate { height: auto; }
  .hb-notes-section, .hb-notes-plate { break-before: auto; }
  /* The opening page's heading already says the title. */
  .hb-notes-front-title, .hb-notes-front-line { display: none; }
  .hb-notes-figure { max-height: none; overflow: visible; }
  .hb-notes-nav, .hb-notes-room, .hb-notes-leaves, .hb-notes::before { display: none; }
}
`;var rS=`/* The looks of a note (looks.ts): newsprint, a cloth-bound book, a magazine. The markup is the same in every look, so
   changing one is a change of attributes: data-look names the look (cloth-green), data-paper its family (cloth).
   A plain note has no data-paper and nothing in the first part touches it.

   Colour that must reach the edge of a page: to its sides, with box-shadows as wide as the page's margins, which take
   no room in the text; to its top and foot, on a layer of its own (.hb-notes-edge; Notes.tsx says why). */

/* --- Paper and ink: the board's tones, said again inside the note, so a figure on the page wears them too ---------- */
.hb-notes[data-paper] {
  --hb-notes-paper-tone: #f7f1e3;
  --hb-notes-acc: #8c2f1c;
  --hb-notes-rule: #1a150f;
  --hb-notes-dot: rgb(0 0 0 / 0.035);
  --hb-ink: #16120d;
  --hb-ink-2: #3c332a;
  --hb-muted: #6d6355;
  --hb-line: rgb(26 21 15 / 0.16);
  --hb-line-strong: rgb(26 21 15 / 0.3);
  --hb-well: rgb(26 21 15 / 0.06);
  --hb-card: #fffdf6;
  --hb-surface: var(--hb-notes-paper-tone);
  --hb-accent: var(--hb-notes-acc);
  --hb-accent-soft: color-mix(in srgb, var(--hb-notes-acc) 15%, transparent);
  --hb-accent-ink: var(--hb-notes-acc);
  --hb-notes-serif: "Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Georgia, serif;
  --hb-notes-display: Didot, "Bodoni 72", "Bodoni MT", "Playfair Display", Georgia, "Times New Roman", serif;
  --hb-notes-small: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: var(--hb-ink);
  background: radial-gradient(var(--hb-notes-dot) 1px, transparent 1px) 0 0 / 3px 3px, var(--hb-notes-paper-tone);
}
.dark .hb-notes[data-paper] {
  --hb-notes-paper-tone: #1e1914;
  --hb-notes-acc: #e5805f;
  --hb-notes-rule: #e9dcc3;
  --hb-notes-dot: rgb(255 240 215 / 0.03);
  --hb-ink: #f1e7d3;
  --hb-ink-2: #d5c8b0;
  --hb-muted: #a4967f;
  --hb-line: rgb(255 240 215 / 0.16);
  --hb-line-strong: rgb(255 240 215 / 0.32);
  --hb-well: rgb(255 240 215 / 0.07);
  --hb-card: #29221b;
}
/* A turning leaf is the same paper. */
.hb-notes[data-paper] .hb-notes-leaves {
  --hb-notes-paper: linear-gradient(var(--hb-notes-paper-tone), var(--hb-notes-paper-tone));
}

/* --- The layer of colour behind the text: one page wide each, at its page's place in the row of pages --------------- */
.hb-notes[data-paper] :is(.hb-notes-book, .hb-notes-leaf-page) { isolation: isolate; }
.hb-notes-edge { position: absolute; top: 0; left: 0; z-index: -1; width: 100%; pointer-events: none; print-color-adjust: exact; }
.hb-notes-edge-cover { height: 100%; }
.hb-notes-edge-foot { top: auto; bottom: 0; height: calc(16 * var(--hb-px, 1px)); }
.hb-notes-edge-head { left: calc(var(--hb-notes-column) * 100%); height: calc(26 * var(--hb-px, 1px)); }

/* --- What the three share ------------------------------------------------------------------------------------------ */
.hb-notes[data-paper] :is(.hb-notes-heading, .hb-notes-entry) .hb-notes-between { display: none; }
.hb-notes[data-paper] .hb-notes-second { display: block; }
.hb-notes[data-paper] p.hb-notes-front-title {
  font-family: var(--hb-notes-display);
  font-size: calc(var(--hb-notes-head) * var(--hb-px, 1px));
  font-weight: 700;
  /* The lines are set close: the last one's descenders need room of their own, or the clamp cuts them. */
  padding-bottom: 0.2em;
  overflow-wrap: anywhere;
  -webkit-line-clamp: 6;
  line-clamp: 6;
}
/* The cover has said the title; the opening page keeps it for a screen reader only. */
.hb-notes[data-paper] h2.hb-notes-title {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: 0;
  padding: 0;
  border: 0;
  overflow: hidden;
  clip-path: inset(50%);
}
.hb-notes[data-paper] ol.hb-notes-contents { clear: both; margin-top: 0; padding-top: 0; border-top: 0; }
.hb-notes[data-paper] .hb-notes-contents::before {
  content: "Inside";
  display: block;
  margin-bottom: calc(6 * var(--hb-px, 1px));
  font-family: var(--hb-notes-display);
  font-size: calc(32 * var(--hb-px, 1px));
  line-height: 1.1;
  font-weight: 700;
  color: var(--hb-ink);
}
.hb-notes[data-paper] .hb-notes-intro { margin-bottom: calc(16 * var(--hb-px, 1px)); }
.hb-notes[data-paper] .hb-notes-entry {
  padding: calc(8 * var(--hb-px, 1px)) 0;
  border-bottom: 1px solid var(--hb-line-strong);
  font-size: calc(16 * var(--hb-px, 1px));
}
.hb-notes[data-paper] .hb-notes-entry .hb-notes-number {
  min-width: calc(20 * var(--hb-px, 1px));
  font-family: var(--hb-notes-display);
  font-size: calc(24 * var(--hb-px, 1px));
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: lining-nums;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper] .hb-notes-entry .hb-notes-second {
  margin-top: 2px;
  font-size: calc(13.5 * var(--hb-px, 1px));
  font-style: italic;
  color: var(--hb-muted);
}
/* A chapter always starts a page, so its heading needs none of the room a plain note's keeps for two lines of text. */
.hb-notes[data-paper] h3.hb-notes-heading { display: block; padding-bottom: 0; margin-bottom: calc(12 * var(--hb-px, 1px)); }
.hb-notes[data-paper] .hb-notes-heading-title { display: block; text-wrap: balance; }
.hb-notes[data-paper] .hb-notes-heading .hb-notes-number {
  display: block;
  font-family: var(--hb-notes-small);
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: 1.3;
  font-weight: 800;
  font-variant-numeric: lining-nums;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper] .hb-notes-heading .hb-notes-number::before { content: "Chapter "; }
/* The first letter of a chapter, and of the opening paragraph, three lines deep in the look's colour. */
.hb-notes[data-paper] .hb-notes-intro::first-letter,
.hb-notes[data-paper] .hb-notes-heading + .hb-notes-text::first-letter {
  float: left;
  margin: 0;
  padding: calc(5 * var(--hb-px, 1px)) calc(8 * var(--hb-px, 1px)) 0 0;
  font-family: var(--hb-notes-display);
  font-size: calc(58 * var(--hb-px, 1px));
  line-height: 0.8;
  font-weight: 700;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper] p.hb-notes-rule { border: 0; border-radius: 0; background: none; padding: 0; margin-top: calc(16 * var(--hb-px, 1px)); }
.hb-notes[data-paper] .hb-notes-rule-name {
  font-family: var(--hb-notes-small);
  font-size: calc(10.5 * var(--hb-px, 1px));
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper] .hb-notes-rule-text { font-size: calc(18 * var(--hb-px, 1px)); line-height: 1.32; }

/* --- Newspaper ----------------------------------------------------------------------------------------------------- */
.hb-notes[data-paper="newspaper"] .hb-notes-front { justify-content: flex-start; align-items: stretch; gap: 0; padding: 0; }
.hb-notes[data-paper="newspaper"] .hb-notes-front > * { order: 3; }
.hb-notes[data-paper="newspaper"] p.hb-notes-front-by {
  order: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0 calc(12 * var(--hb-px, 1px));
  padding-bottom: calc(6 * var(--hb-px, 1px));
  border-bottom: 1px solid var(--hb-notes-rule);
  font-family: var(--hb-notes-small);
  font-size: calc(10 * var(--hb-px, 1px));
  font-style: normal;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: normal;
  color: var(--hb-ink-2);
}
.hb-notes[data-paper="newspaper"] p.hb-notes-front-title {
  order: 1;
  margin: calc(14 * var(--hb-px, 1px)) 0 calc(4 * var(--hb-px, 1px));
  line-height: 0.96;
  text-transform: uppercase;
}
.hb-notes[data-paper="newspaper"] .hb-notes-front-line {
  order: 2;
  width: auto;
  height: auto;
  margin-bottom: calc(16 * var(--hb-px, 1px));
  padding: calc(5 * var(--hb-px, 1px)) 0;
  border-top: 1px solid var(--hb-notes-rule);
  border-bottom: 3px double var(--hb-notes-rule);
  background: none;
}
.hb-notes[data-paper="newspaper"] .hb-notes-front-line::before {
  content: attr(data-chapters);
  font-family: var(--hb-notes-serif);
  font-size: calc(11.5 * var(--hb-px, 1px));
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--hb-ink-2);
}
.hb-notes[data-paper="newspaper"] p.hb-notes-lead {
  margin: 0;
  font-family: var(--hb-notes-serif);
  font-size: calc(17 * var(--hb-px, 1px));
  line-height: 1.42;
  font-style: italic;
  text-align: left;
  text-wrap: pretty;
  color: var(--hb-ink-2);
}
.hb-notes[data-paper="newspaper"] .hb-notes-lead::before {
  content: "In brief";
  display: table;
  margin-bottom: calc(9 * var(--hb-px, 1px));
}
.hb-notes[data-paper="newspaper"] .hb-notes-lead::before,
.hb-notes[data-paper="newspaper"] .hb-notes-heading .hb-notes-number {
  width: fit-content;
  padding: calc(4 * var(--hb-px, 1px)) calc(9 * var(--hb-px, 1px));
  border-radius: 2px;
  background: var(--hb-notes-acc);
  color: var(--hb-notes-paper-tone);
  font-family: var(--hb-notes-small);
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: 1.3;
  font-style: normal;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.hb-notes[data-paper="newspaper"] .hb-notes-contents::before { padding-bottom: calc(10 * var(--hb-px, 1px)); border-bottom: 3px double var(--hb-notes-rule); }
.hb-notes[data-paper="newspaper"] .hb-notes-heading-title {
  margin-top: calc(10 * var(--hb-px, 1px));
  padding-bottom: calc(11 * var(--hb-px, 1px));
  border-bottom: 1px solid var(--hb-line-strong);
  font-size: calc(29 * var(--hb-px, 1px));
  line-height: 1.05;
  font-weight: 900;
  letter-spacing: -0.01em;
}
.hb-notes[data-paper="newspaper"] .hb-notes-heading .hb-notes-second { font-style: italic; color: var(--hb-notes-acc); }
.hb-notes[data-paper="newspaper"] p.hb-notes-rule {
  padding: calc(10 * var(--hb-px, 1px)) 0;
  border-top: 3px solid var(--hb-notes-rule);
  border-bottom: 1px solid var(--hb-notes-rule);
}
.hb-notes[data-paper="newspaper"] .hb-notes-rule-text { font-size: calc(19 * var(--hb-px, 1px)); }

/* --- Cloth book ---------------------------------------------------------------------------------------------------- */
.hb-notes[data-paper="cloth"] { --hb-notes-cloth: #6b1d1a; --hb-notes-gold: #e3bf6c; }
.hb-notes[data-look="cloth-green"] { --hb-notes-cloth: #1f4a38; --hb-notes-acc: #22604a; }
.hb-notes[data-look="cloth-blue"] { --hb-notes-cloth: #1d355c; --hb-notes-acc: #27518f; }
.hb-notes[data-look="cloth-plum"] { --hb-notes-cloth: #54284f; --hb-notes-acc: #7b3a73; }
.dark .hb-notes[data-look="cloth-green"] { --hb-notes-acc: #7cc4a4; }
.dark .hb-notes[data-look="cloth-blue"] { --hb-notes-acc: #8fb4ee; }
.dark .hb-notes[data-look="cloth-plum"] { --hb-notes-acc: #d79bcf; }
.hb-notes[data-paper="cloth"] .hb-notes-front {
  position: relative;
  padding: calc(26 * var(--hb-px, 1px)) calc(24 * var(--hb-px, 1px));
  gap: calc(18 * var(--hb-px, 1px));
}
/* The cloth and its weave, over the whole page. */
.hb-notes-edge-cover {
  background:
    repeating-linear-gradient(0deg, rgb(255 255 255 / 0.035) 0 1px, transparent 1px 3px),
    repeating-linear-gradient(90deg, rgb(0 0 0 / 0.09) 0 1px, transparent 1px 3px), var(--hb-notes-cloth);
}
/* The gold frame: a thin line and a thick one. */
.hb-notes[data-paper="cloth"] .hb-notes-front::after {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px solid var(--hb-notes-gold);
  outline: 3px solid var(--hb-notes-gold);
  outline-offset: -9px;
  pointer-events: none;
}
.hb-notes[data-paper="cloth"] p.hb-notes-front-title { line-height: 1.08; color: var(--hb-notes-gold); }
.hb-notes[data-paper="cloth"] .hb-notes-front-line { width: auto; height: auto; background: none; line-height: 1; color: var(--hb-notes-gold); }
.hb-notes[data-paper="cloth"] .hb-notes-front-line::before { content: "\\25C6\\2002\\25C6\\2002\\25C6"; font-size: calc(9 * var(--hb-px, 1px)); }
.hb-notes[data-paper="cloth"] p.hb-notes-front-by { white-space: normal; line-height: 1.4; color: #f0dcae; }
.hb-notes[data-paper="cloth"] .hb-notes-piece { display: block; }
.hb-notes:is([data-paper="cloth"], [data-paper="newspaper"]) .hb-notes-piece .hb-notes-between { display: none; }
/* A drawing on the cloth writes its own words in the gold. */
.hb-notes[data-paper="cloth"] .hb-notes-front { --hb-ink: var(--hb-notes-gold); --hb-muted: #f0dcae; }
.hb-notes[data-paper="cloth"] .hb-notes-contents::before { content: "Contents"; text-align: center; color: var(--hb-notes-acc); }
.hb-notes[data-paper="cloth"] h3.hb-notes-heading { padding-top: calc(6 * var(--hb-px, 1px)); text-align: center; }
.hb-notes[data-paper="cloth"] .hb-notes-heading-title {
  margin-top: calc(8 * var(--hb-px, 1px));
  font-family: var(--hb-notes-display);
  font-size: calc(28 * var(--hb-px, 1px));
  line-height: 1.12;
}
.hb-notes[data-paper="cloth"] .hb-notes-heading .hb-notes-second {
  margin-top: calc(6 * var(--hb-px, 1px));
  font-family: var(--hb-notes-serif);
  font-size: calc(16 * var(--hb-px, 1px));
  font-weight: 400;
  font-style: italic;
  color: var(--hb-muted);
}
.hb-notes[data-paper="cloth"] .hb-notes-heading::after {
  content: "\\25C6";
  display: block;
  margin-top: calc(9 * var(--hb-px, 1px));
  font-size: calc(9 * var(--hb-px, 1px));
  line-height: 1;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper="cloth"] p.hb-notes-rule {
  padding: calc(16 * var(--hb-px, 1px)) calc(18 * var(--hb-px, 1px));
  border: 1px solid var(--hb-notes-acc);
  outline: 1px solid var(--hb-notes-acc);
  outline-offset: -5px;
  background: var(--hb-card);
  text-align: center;
}
.hb-notes[data-paper="cloth"] .hb-notes-rule-text { font-size: calc(17 * var(--hb-px, 1px)); }

/* --- Magazine: a colour for each chapter, six of them, then round again. --hb-notes-band is the colour under white
   words, day and night; --hb-notes-acc is the same colour as ink on the page. ---------------------------------------- */
.hb-notes[data-paper="magazine"] {
  --hb-notes-band-1: #a8361f; --hb-notes-band-2: #1d5f63; --hb-notes-band-3: #93650c; --hb-notes-band-4: #663259; --hb-notes-band-5: #27466f; --hb-notes-band-6: #3c5a2c;
  --hb-notes-acc-1: #a8361f; --hb-notes-acc-2: #1d5f63; --hb-notes-acc-3: #855a08; --hb-notes-acc-4: #663259; --hb-notes-acc-5: #27466f; --hb-notes-acc-6: #3c5a2c;
}
.dark .hb-notes[data-paper="magazine"] {
  --hb-notes-acc-1: #e5805f; --hb-notes-acc-2: #74c0c2; --hb-notes-acc-3: #e0b458; --hb-notes-acc-4: #d79bcf; --hb-notes-acc-5: #8fb4ee; --hb-notes-acc-6: #a5c68c;
}
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 1), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 1) { --hb-notes-band: var(--hb-notes-band-1); --hb-notes-acc: var(--hb-notes-acc-1); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 2), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 2) { --hb-notes-band: var(--hb-notes-band-2); --hb-notes-acc: var(--hb-notes-acc-2); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 3), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 3) { --hb-notes-band: var(--hb-notes-band-3); --hb-notes-acc: var(--hb-notes-acc-3); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 4), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 4) { --hb-notes-band: var(--hb-notes-band-4); --hb-notes-acc: var(--hb-notes-acc-4); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 5), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 5) { --hb-notes-band: var(--hb-notes-band-5); --hb-notes-acc: var(--hb-notes-acc-5); }
.hb-notes[data-paper="magazine"] :is(.hb-notes-tile, .hb-notes-contents li):nth-child(6n + 6), .hb-notes[data-paper="magazine"] .hb-notes-section:nth-of-type(6n + 6) { --hb-notes-band: var(--hb-notes-band-6); --hb-notes-acc: var(--hb-notes-acc-6); }

.hb-notes[data-paper="magazine"] .hb-notes-front {
  justify-content: flex-start;
  align-items: stretch;
  gap: 0;
  padding: 0;
  text-align: left;
  /* The tiles' colour runs out to the page's edges: cut there, not at the text's own box. One piece all the same. */
  overflow: visible;
  contain: size;
  clip-path: inset(0 -20px);
}
.hb-notes[data-paper="magazine"] .hb-notes-front > * { order: 2; }
.hb-notes[data-paper="magazine"] .hb-notes-front-line { order: 0; width: auto; height: auto; background: none; }
.hb-notes[data-paper="magazine"] .hb-notes-front-line::before {
  content: attr(data-chapters);
  font-family: var(--hb-notes-small);
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--hb-notes-acc);
}
.hb-notes[data-paper="magazine"] p.hb-notes-front-title { order: 1; margin: calc(10 * var(--hb-px, 1px)) 0 calc(3 * var(--hb-px, 1px)); line-height: 0.96; letter-spacing: -0.02em; }
.hb-notes[data-paper="magazine"] p.hb-notes-front-by { font-size: calc(13.5 * var(--hb-px, 1px)); }
.hb-notes[data-paper="magazine"] .hb-notes-front-picture { order: 3; margin-top: calc(16 * var(--hb-px, 1px)); }
.hb-notes-tiles { order: 3; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: minmax(calc(60 * var(--hb-px, 1px)), calc(118 * var(--hb-px, 1px))); max-height: calc(240 * var(--hb-px, 1px)); margin-top: auto; }
.hb-notes-tile {
  --hb-notes-side-way: -20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2px;
  min-width: 0;
  margin: 0;
  padding: calc(9 * var(--hb-px, 1px)) calc(12 * var(--hb-px, 1px));
  border: 0;
  border-radius: 0;
  background: var(--hb-notes-band);
  /* Out to the page's side. */
  box-shadow: var(--hb-notes-side-way) 0 0 var(--hb-notes-band);
  font-family: var(--hb-notes-serif);
  font-size: calc(14.5 * var(--hb-px, 1px));
  line-height: 1.15;
  font-weight: 700;
  text-align: left;
  color: #fff;
  cursor: pointer;
  print-color-adjust: exact;
}
.hb-notes-tile:nth-child(odd) { padding-left: 0; }
.hb-notes-tile:nth-child(even) { --hb-notes-side-way: 20px; padding-right: 0; }
.hb-notes-tile:last-child:nth-child(odd) { grid-column: 1 / -1; box-shadow: -20px 0 0 var(--hb-notes-band), 20px 0 0 var(--hb-notes-band); }
.hb-notes-tile::before { content: attr(data-number); font-family: var(--hb-notes-display); font-size: calc(28 * var(--hb-px, 1px)); line-height: 0.9; opacity: 0.9; }
/* Many chapters: low tiles, the number beside the name. */
.hb-notes-tiles:has(.hb-notes-tile:nth-child(5)) .hb-notes-tile { flex-direction: row; justify-content: flex-start; align-items: center; gap: calc(9 * var(--hb-px, 1px)); font-size: calc(13 * var(--hb-px, 1px)); }
.hb-notes-tile span { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; line-clamp: 2; overflow: hidden; }
.hb-notes-tile:hover { filter: brightness(1.12); }
.hb-notes-tile:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }

.hb-notes[data-paper="magazine"] h3.hb-notes-heading {
  position: relative;
  /* The number lies under the title inside the band only: neither may rise over a turning page. */
  isolation: isolate;
  margin-bottom: calc(18 * var(--hb-px, 1px));
  padding-bottom: calc(14 * var(--hb-px, 1px));
  background: var(--hb-notes-band);
  box-shadow: -20px 0 0 var(--hb-notes-band), 20px 0 0 var(--hb-notes-band);
  color: #fff;
  print-color-adjust: exact;
}
.hb-notes[data-paper="magazine"] .hb-notes-heading::after {
  content: attr(data-number);
  position: absolute;
  right: -8px;
  bottom: calc(12 * var(--hb-px, 1px));
  font-family: var(--hb-notes-display);
  font-size: calc(112 * var(--hb-px, 1px));
  line-height: 0.8;
  opacity: 0.2;
}
.hb-notes[data-paper="magazine"] .hb-notes-heading > span { position: relative; z-index: 1; }
.hb-notes[data-paper="magazine"] .hb-notes-heading .hb-notes-number { color: #fff; }
.hb-notes[data-paper="magazine"] .hb-notes-heading-title { margin-top: calc(22 * var(--hb-px, 1px)); font-family: var(--hb-notes-display); font-size: calc(29 * var(--hb-px, 1px)); line-height: 1.05; }
.hb-notes[data-paper="magazine"] .hb-notes-heading .hb-notes-second { margin-top: calc(6 * var(--hb-px, 1px)); font-family: var(--hb-notes-serif); font-size: calc(16 * var(--hb-px, 1px)); font-weight: 400; font-style: italic; }
.hb-notes[data-paper="magazine"] .hb-notes-figure { --hb-accent: var(--hb-notes-acc); --hb-accent-ink: var(--hb-notes-acc); --hb-accent-soft: color-mix(in srgb, var(--hb-notes-acc) 15%, transparent); }
.hb-notes[data-paper="magazine"] .hb-notes-text strong { color: var(--hb-notes-acc); }
.hb-notes[data-paper="magazine"] p.hb-notes-rule { padding: calc(13 * var(--hb-px, 1px)) calc(16 * var(--hb-px, 1px)) calc(14 * var(--hb-px, 1px)); border-radius: 4px; background: var(--hb-notes-band); print-color-adjust: exact; }
.hb-notes[data-paper="magazine"] :is(.hb-notes-rule-name, .hb-notes-rule-text) { color: #fff; }

/* --- Figures, printed: on paper a figure has no card of its own. It lies on the page between rules, its title in the
   look's display face, and its series wear the look's inks. The inks keep the board's order of hues apart enough to
   tell neighbours from each other; day and night each have their own set. ------------------------------------------- */
.hb-notes[data-paper] {
  --hb-chart-1: #a8361f; --hb-chart-2: #27518f; --hb-chart-3: #b27a10; --hb-chart-4: #2b7a6b;
  --hb-chart-5: #7b3a73; --hb-chart-6: #5d7a2a; --hb-chart-7: #6b5c4b; --hb-chart-8: #c2607a;
}
.dark .hb-notes[data-paper] {
  --hb-chart-1: #e5805f; --hb-chart-2: #8fb4ee; --hb-chart-3: #e0b458; --hb-chart-4: #74c0a8;
  --hb-chart-5: #d79bcf; --hb-chart-6: #a9c878; --hb-chart-7: #b9a992; --hb-chart-8: #ee9db2;
}
.hb-notes[data-paper] .hb-notes-figure .hb-card {
  padding: calc(10 * var(--hb-px, 1px)) 0;
  border: 0;
  border-radius: 0;
  background: none;
}
.hb-notes[data-paper] .hb-notes-figure :is(.hb-card-title, .hb-chart-title) {
  font-family: var(--hb-notes-display);
  font-size: calc(20 * var(--hb-px, 1px));
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: 0;
  white-space: normal;
  text-wrap: balance;
  color: var(--hb-ink);
}
/* Two headline numbers stand side by side on a phone's page too. */
.hb-notes[data-paper] .hb-notes-figure .hb-kpis:not(:has(> :nth-child(4):last-child)) { grid-template-columns: repeat(auto-fit, minmax(calc(120 * var(--hb-px, 1px)), 1fr)); }
.hb-notes[data-paper] .hb-notes-figure .hb-kpis { gap: 0 calc(16 * var(--hb-px, 1px)); }
/* The names above a film reach 6px past its card; a page has no card to reach into. */
.hb-notes[data-paper] .hb-notes-figure .hb-motion-legend { margin-inline: 0; }
.hb-notes[data-paper] .hb-notes-figure:not([data-kind="image"]) { border-top: 1px solid var(--hb-line-strong); border-bottom: 1px solid var(--hb-line-strong); }
/* On a page of its own a figure needs no rules to part it from the text. */
.hb-notes[data-paper] .hb-notes-plate:not([data-kind="image"]) { border: 0; }
.hb-notes[data-paper="newspaper"] .hb-notes-figure:not([data-kind="image"]) .hb-card { border-top: 3px solid var(--hb-notes-rule); }
.hb-notes[data-paper="newspaper"] .hb-notes-figure:not([data-kind="image"]) { border-top: 0; }
.hb-notes[data-paper="cloth"] .hb-notes-figure .hb-card-title { text-align: center; }
.hb-notes[data-paper="magazine"] .hb-notes-figure:not([data-kind="image"]) .hb-card { border-top: 6px solid var(--hb-notes-band); }
.hb-notes[data-paper="magazine"] .hb-notes-figure:not([data-kind="image"]) { border-top: 0; }
.hb-notes[data-paper="magazine"] .hb-notes-figure :is(.hb-card-title, .hb-chart-title) { color: var(--hb-notes-acc); }

/* --- The button that changes the look, on a plain note too --------------------------------------------------------- */
.hb-notes-nav { position: relative; z-index: 2; }
.hb-notes-look-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 32px;
  margin: 0;
  padding: 0 12px;
  border: 0;
  border-radius: 16px;
  background: var(--hb-well);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-notes-look-button:hover, .hb-notes-look-button[aria-expanded="true"] { background: var(--hb-line-strong); }
.hb-notes-look-row {
  position: absolute;
  right: calc(12 * var(--hb-px, 1px));
  bottom: calc(100% + 2px);
  left: calc(12 * var(--hb-px, 1px));
  max-width: 420px;
  margin-left: auto;
  padding: 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 14px;
  background: linear-gradient(var(--hb-card), var(--hb-card)), var(--hb-surface);
  box-shadow: var(--hb-shadow);
}
.hb-notes-look-choices { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 4px; }
.hb-notes-look-choice {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  margin: 0;
  padding: 7px 2px;
  border: 0;
  border-radius: 9px;
  background: none;
  font: inherit;
  font-size: calc(11.5 * var(--hb-px, 1px));
  line-height: 1.2;
  color: var(--hb-ink);
  cursor: pointer;
}
.hb-notes-look-choice:hover { background: var(--hb-well); }
.hb-notes-look-choice[aria-pressed="true"] { background: var(--hb-well); font-weight: 600; }
.hb-notes-look-swatch { display: grid; place-items: center; width: 40px; height: 50px; border: 1px solid var(--hb-line-strong); border-radius: 4px; font: 700 18px/1 Didot, "Bodoni 72", "Playfair Display", Georgia, serif; }
.hb-notes-look-choice[aria-pressed="true"] .hb-notes-look-swatch { outline: 2px solid var(--hb-ink); outline-offset: 2px; }
[data-swatch="newspaper"] { background: linear-gradient(#8c2f1c, #8c2f1c) 50% 8px / 24px 3px no-repeat #f7f1e3; color: #16120d; }
[data-swatch="cloth"] { background: #6b1d1a; color: #e3bf6c; }
[data-swatch="cloth-green"] { background: #1f4a38; }
[data-swatch="cloth-blue"] { background: #1d355c; }
[data-swatch="cloth-plum"] { background: #54284f; }
[data-swatch="magazine"] { background: linear-gradient(#1d5f63, #1d5f63) 0 100% / 50% 14px no-repeat, linear-gradient(#93650c, #93650c) 100% 100% / 50% 14px no-repeat, #a8361f; color: #fff; }
[data-swatch="plain"] { font-family: ui-serif, Georgia, serif; font-weight: 500; }
.hb-notes-look-cloths { display: flex; justify-content: center; gap: 10px; margin-top: 8px; padding-top: 10px; border-top: 1px solid var(--hb-line); }
.hb-notes-look-cloth { width: 30px; height: 30px; margin: 0; padding: 0; border: 2px solid transparent; border-radius: 15px; cursor: pointer; }
.hb-notes-look-cloth[aria-pressed="true"] { border-color: #e3bf6c; }
.hb-notes :is(.hb-notes-look-button, .hb-notes-look-choice, .hb-notes-look-cloth):focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }

/* Two pages side by side have room for a larger title. */
@container (min-width: 700px) {
  .hb-notes-edge { width: 50%; }
  /* Two columns to a page: a chapter's column is half as far along. */
  .hb-notes-edge-head { left: calc(var(--hb-notes-column) * 50%); }
  .hb-notes[data-paper] p.hb-notes-front-title { font-size: calc(var(--hb-notes-head) * 1.12 * var(--hb-px, 1px)); }
}

@media print {
  .hb-notes-looks, .hb-notes-edge { display: none; }
  /* The title at the head of the first page, as a plain note prints it; the cover stays on the screen. */
  .hb-notes[data-paper] .hb-notes-front { display: none; }
  .hb-notes[data-paper] h2.hb-notes-title { position: static; width: auto; height: auto; margin-bottom: 14px; clip-path: none; font-family: var(--hb-notes-display); }
}
`;var aS=`/* Flow: boxes joined by arrows, left to right (.hb-flow-right) or top to bottom (.hb-flow-down). A group is a dashed
   frame with its label (and count) on top; the lit box (from a steps block) gets the accent outline; boxes a walk
   hasn't reached are dimmed; a box's chips fade in when they change; a tapped box's note opens in a panel under the
   diagram. */
.hb-flow { display: flex; flex-direction: column; gap: 10px; }
.hb-flow-box { position: relative; width: 100%; min-width: 0; }
.hb-flow-chain { display: flex; margin: 0; padding: 0; list-style: none; }
.hb-flow-step { display: flex; align-items: center; min-width: 0; }
.hb-flow-right { flex-direction: row; align-items: stretch; }
.hb-flow-right .hb-flow-chain { flex-direction: row; }
.hb-flow-right .hb-flow-step { flex: 1 1 0; align-items: stretch; }
.hb-flow-right .hb-flow-arrow { align-self: center; }
.hb-flow-down, .hb-flow-down .hb-flow-chain { flex-direction: column; align-items: stretch; }
.hb-flow-down .hb-flow-step { flex-direction: column; align-items: stretch; }
.hb-flow-arrow { display: grid; place-items: center; flex: none; width: 24px; color: var(--hb-muted); }
.hb-flow-down .hb-flow-arrow { width: auto; height: 22px; }
.hb-flow-down .hb-flow-arrow svg { transform: rotate(90deg); }
.hb-flow-node {
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  gap: 6px;
  min-width: 0;
  min-height: 44px;
  margin: 0;
  padding: 8px 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 10px;
  background: var(--hb-surface);
  color: inherit;
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: 1.3;
  font-weight: 600;
  text-align: left;
  transition: border-color 0.15s, box-shadow 0.15s, background 0.15s;
}
.hb-flow-right .hb-flow-node { flex-direction: column; justify-content: center; text-align: center; }
button.hb-flow-node { cursor: pointer; }
button.hb-flow-node:hover { border-color: var(--hb-accent); }
button.hb-flow-node:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-flow-open { background: var(--hb-accent-soft); border-color: color-mix(in srgb, var(--hb-accent) 45%, transparent); }
.hb-flow-lit { border-color: var(--hb-accent); box-shadow: 0 0 0 2px var(--hb-accent); }
.hb-flow-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-flow-label { min-width: 0; }
.hb-flow-more { margin-left: auto; color: var(--hb-muted); font-weight: 400; }
.hb-flow-right .hb-flow-more { position: absolute; top: 2px; right: 6px; font-size: calc(12 * var(--hb-px, 1px)); }
.hb-flow-group {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 6px;
  border: 1px dashed var(--hb-line-strong);
  border-radius: 12px;
  background: var(--hb-card);
}
.hb-flow-group-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px; }
.hb-flow-down .hb-flow-group-head { justify-content: flex-start; }
.hb-flow-group-label { font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); text-align: center; }
.hb-flow-down .hb-flow-group-label { text-align: left; }
.hb-flow-down .hb-flow-node { flex-wrap: wrap; }
.hb-flow-holds { display: flex; flex-wrap: wrap; gap: 3px; animation: hb-flow-fade 0.2s var(--hb-ease-out); }
.hb-flow-right .hb-flow-holds { justify-content: center; }
.hb-flow-down .hb-flow-holds { flex-basis: 100%; }
@keyframes hb-flow-fade { from { opacity: 0; transform: translateY(-2px); } }
.hb-flow-chip {
  padding: 1px 6px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: var(--hb-well);
  color: var(--hb-ink-2);
  font: calc(11.5 * var(--hb-px, 1px))/calc(16 * var(--hb-px, 1px)) ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 400;
  white-space: nowrap;
}
.hb-flow-chip-accent { background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 700; }
/* A box the pass hasn't reached yet: faint, its chips only outlined. */
.hb-flow-idle { color: var(--hb-muted); }
.hb-flow-idle .hb-flow-holds { opacity: 0.6; }
.hb-flow-idle .hb-flow-chip { border-style: dashed; border-color: var(--hb-line-strong); background: none; color: var(--hb-muted); font-family: inherit; }
.hb-flow-packet {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 3;
  width: 12px;
  height: 12px;
  margin: -6px 0 0 -6px;
  border-radius: 999px;
  background: var(--hb-accent);
  box-shadow: 0 0 0 4px var(--hb-accent-soft), 0 0 14px var(--hb-accent);
  opacity: 0;
  pointer-events: none;
}
.hb-flow-right .hb-flow-group > .hb-flow-chain { flex: 1; }
.hb-flow-panel {
  padding: 10px 12px;
  border-radius: 10px;
  background: linear-gradient(var(--hb-accent-soft), var(--hb-accent-soft)), var(--hb-surface);
  border: 1px solid color-mix(in srgb, var(--hb-accent) 30%, transparent);
}
.hb-flow-panel-title { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-accent-ink); }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-flow-note, :is(.hb-blocks, .hb-tag) p.hb-flow-note { margin: 2px 0 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: 1.5; }
@media (prefers-reduced-motion: reduce) {
  .hb-flow-node { transition: none; }
  .hb-flow-holds { animation: none; }
}
`;var oS=`/* Steps: one step at a time; its place top right, the step's title and text, an optional photo, then a row of dots
   and Back / Next. */
.hb-steps { display: flex; flex-direction: column; gap: 10px; }
.hb-steps-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.hb-steps-place {
  margin-left: auto;
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-steps-body { display: flex; flex-direction: column; gap: 4px; min-height: 64px; }
.hb-steps-title { font-size: calc(15 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); font-weight: 650; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-steps-text, :is(.hb-blocks, .hb-tag) p.hb-steps-text { margin: 0; font-size: calc(14 * var(--hb-px, 1px)); line-height: 1.5; color: var(--hb-ink-2); }
.hb-steps-photo { display: block; width: 100%; max-height: 220px; margin-top: 6px; border-radius: 10px; object-fit: cover; }
.hb-steps-foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.hb-steps-dots { display: flex; flex-wrap: wrap; gap: 2px; }
/* Each dot is a 24px target with a small mark inside. */
.hb-steps-dot {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;
}
.hb-steps-dot::after {
  content: "";
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--hb-line-strong);
  transition: background 0.15s;
}
.hb-steps-dot-on::after { width: 18px; background: var(--hb-accent); }
.hb-steps-dot:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: -2px; border-radius: 999px; }
.hb-steps-moves { display: flex; gap: 6px; margin-left: auto; }
@media (prefers-reduced-motion: reduce) {
  .hb-steps-dot::after { transition: none; }
}
`;var iS=`/* Layers: the stack on a canvas beside the slab's note, Back / Next and the slab list (side by side when there is
   room, else the list under the drawing). The note and Back / Next use the steps block's classes. */
.hb-layers { display: flex; flex-direction: column; gap: 10px; container-type: inline-size; }
.hb-layers-body { display: grid; gap: 14px; }
@container (min-width: 640px) { .hb-layers-body { grid-template-columns: minmax(0, 1fr) 230px; align-items: start; } }
.hb-layers-stage { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.hb-layers-canvas {
  display: block;
  width: 100%;
  height: clamp(280px, 52cqi, 440px);
  border: 1px solid var(--hb-line);
  border-radius: 12px;
  background: var(--hb-surface);
  cursor: grab;
  touch-action: pan-y;
}
.hb-layers-canvas:active { cursor: grabbing; }
.hb-layers-canvas:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-layers-hint, .hb-layers-caption, :is(.hb-blocks, .hb-tag) :is(p.hb-layers-hint, p.hb-layers-caption) { margin: 0; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-layers-caption, :is(.hb-blocks, .hb-tag) p.hb-layers-caption { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
.hb-layers-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
/* Top slab first, as in the drawing. */
.hb-layers-list { display: flex; flex-direction: column-reverse; gap: 4px; margin: 0; padding: 0; list-style: none; }
.hb-layers-slab {
  width: 100%;
  min-height: 32px;
  padding: 5px 10px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 8px;
  background: var(--hb-surface);
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  text-align: left;
  cursor: pointer;
}
.hb-layers-slab[aria-pressed="true"] { border-color: var(--hb-accent); background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 650; }
.hb-layers-slab:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var lS=`/* Progress: a track toward a goal, with checkpoints, threshold bands and segments */
.hb-progress {
  /* The card, its icon, the fill and the ring take the tone of the value: good by default, warn or bad from a band. */
  --hb-tone: var(--hb-good);
  background: color-mix(in srgb, var(--hb-tone) 9%, transparent);
  border-color: color-mix(in srgb, var(--hb-tone) 22%, transparent);
}
.hb-progress-tone-warn { --hb-tone: var(--hb-warn); }
.hb-progress-tone-bad { --hb-tone: var(--hb-bad); }
.hb-progress-head { display: flex; align-items: center; gap: 8px; }
.hb-progress-head .hb-card-title { min-width: 0; }
.hb-progress-icon { display: flex; color: var(--hb-tone); }
.hb-progress-amount {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-ink-2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-progress-amount svg { color: var(--hb-tone); }
.hb-progress-pct {
  margin-left: 10px;
  font-size: calc(13 * var(--hb-px, 1px));
  font-weight: 650;
  color: var(--hb-tone);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-progress-track {
  display: block;
  height: 8px;
  margin: 16px 0 4px;
  overflow: hidden;
  border-radius: 999px;
  background: color-mix(in srgb, var(--hb-tone) 20%, transparent);
}
.hb-progress-fill { transform-origin: left; animation: hb-grow 0.9s var(--hb-ease-out); }
.hb-progress-fill { display: block; height: 100%; border-radius: 999px; background: var(--hb-tone); }
.hb-progress-nodes { position: relative; height: 24px; margin-top: 16px; }
.hb-progress-track-steps { position: absolute; top: 8px; margin: 0; }
.hb-progress-fill-steps { position: absolute; top: 8px; height: 8px; }

/* A marked track: the ticks and their labels are placed over and under the bar, so the wrapper holds the positions. */
.hb-progress-line { position: relative; margin: 16px 0 4px; }
.hb-progress-line .hb-progress-track { position: relative; margin: 0; }
.hb-progress-track-zoned { position: relative; }
.hb-progress-band { position: absolute; top: 0; bottom: 0; }
.hb-progress-band-good { background: color-mix(in srgb, var(--hb-good) 34%, transparent); }
.hb-progress-band-warn { background: color-mix(in srgb, var(--hb-warn) 34%, transparent); }
.hb-progress-band-bad { background: color-mix(in srgb, var(--hb-bad) 34%, transparent); }
.hb-progress-mark {
  position: absolute;
  top: -3px;
  width: 2px;
  height: 14px;
  margin-left: -1px;
  border-radius: 1px;
  background: var(--hb-ink-2);
  opacity: 0.55;
  pointer-events: none;
}
.hb-progress-mark-labels { position: relative; height: 15px; margin-top: 6px; }
.hb-progress-mark-labels span {
  position: absolute;
  transform: translateX(-50%);
  max-width: 45%;
  overflow: hidden;
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: calc(15 * var(--hb-px, 1px));
  font-weight: 500;
  color: var(--hb-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* Parts of one track: each starts where the last ended, cut apart by a hairline of the panel behind them. The track
   under them stays neutral, so the part that is still empty never reads as another green stage. */
.hb-progress-track-parts { background: var(--hb-well); }
.hb-progress-seg { position: absolute; top: 0; bottom: 0; }
.hb-progress-seg + .hb-progress-seg { border-left: 2px solid var(--hb-surface); }
.hb-progress-seg-good { background: var(--hb-good); }
.hb-progress-seg-warn { background: var(--hb-warn); }
.hb-progress-seg-bad { background: var(--hb-bad); }
.hb-progress-dot-good { background: var(--hb-good); }
.hb-progress-dot-warn { background: var(--hb-warn); }
.hb-progress-dot-bad { background: var(--hb-bad); }

/* Ring and gauge: one stroked path, the toned part drawn over the track, the figure in the middle. */
.hb-progress-ring { position: relative; width: 132px; margin: 10px auto 2px; }
.hb-progress-ring svg { display: block; width: 100%; height: auto; overflow: visible; }
.hb-progress-ring-track {
  fill: none;
  stroke: color-mix(in srgb, var(--hb-tone) 20%, transparent);
  stroke-width: 10;
  stroke-linecap: round;
}
.hb-progress-ring-fill { fill: none; stroke: var(--hb-tone); stroke-width: 10; }
.hb-progress-ring-good { stroke: var(--hb-good); }
.hb-progress-ring-warn { stroke: var(--hb-warn); }
.hb-progress-ring-bad { stroke: var(--hb-bad); }
/* A tick across the ring, in the same ink as the bar's mark, so it reads on a pale and on a dark card. */
.hb-progress-ring-mark { stroke: var(--hb-ink-2); stroke-width: 3; stroke-linecap: round; opacity: 0.55; }
.hb-progress-ring-pct {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: calc(20 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--hb-ink);
  font-variant-numeric: tabular-nums;
}
.hb-progress-ring-dash .hb-progress-ring-pct { padding-bottom: 12px; }

@media (prefers-reduced-motion: reduce) {
  .hb-progress-fill { animation: none; }
}
`;var sS=`/* Streak */
.hb-streak { padding: 0; overflow: hidden; }
.hb-streak-head { display: flex; align-items: center; gap: 12px; padding: 14px 16px 12px; }
.hb-streak-label {
  font-size: calc(12 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--hb-accent-ink);
}
.hb-streak-count {
  font-size: calc(32 * var(--hb-px, 1px));
  line-height: calc(38 * var(--hb-px, 1px));
  font-weight: 800;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.hb-streak-count span { text-transform: capitalize; }
.hb-streak-medal {
  flex: none;
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  margin-left: auto;
  border-radius: 999px;
  color: #fff;
  background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--hb-chart-2) 45%, #fff), var(--hb-chart-2) 55%,
    color-mix(in srgb, var(--hb-chart-2) 75%, #000));
  box-shadow: 0 8px 20px -8px color-mix(in srgb, var(--hb-chart-2) 70%, transparent);
}
.hb-streak-week { display: grid; padding: 12px 8px; border-top: 1px solid var(--hb-line); }
.hb-streak-day { display: flex; flex-direction: column; align-items: center; gap: 6px; }
.hb-streak-day-label { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-streak-done {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
}
.hb-streak-date {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  font-size: calc(16 * var(--hb-px, 1px));
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
}
.hb-streak-dot { width: 4px; height: 4px; border-radius: 999px; }
.hb-streak-today .hb-streak-day-label, .hb-streak-today .hb-streak-date { font-weight: 700; color: var(--hb-ink); }
.hb-streak-today .hb-streak-dot { background: var(--hb-ink-2); }
`;var cS=`/* A row of pill buttons (the pills themselves are in styles/shared.css). */
.hb-actions { display: flex; flex-wrap: wrap; gap: 8px; }
`;var uS=`/* Tiles: cover cards. Every card keeps the cover shape \u2014 its height comes from its aspect-ratio, never from the
   text, so rows stay even however long a reason is. The reason reads in up to three lines (the reader cuts it to
   about 120 characters between words), in full white with a shadow, and the photo stays bright: only the caption
   block darkens behind the text, there is no overlay over the whole card. */
.hb-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
.hb-tile {
  position: relative;
  display: block;
  aspect-ratio: 1 / 1.05;
  margin: 0;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 20px;
  color: #fff;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: transform 0.15s var(--hb-ease-out);
}
.hb-tile:hover { transform: translateY(-1px); }
.hb-tile:active { transform: scale(0.98); }
.hb-tile:disabled { cursor: default; transform: none; }
.hb-tile-static { cursor: default; }
.hb-tile-static:hover,
.hb-tile-static:active { transform: none; }
/* A tile with details sits in a cell that takes its place in the grid, the \u24D8 in the cell's top-right corner on a
   frosted dot (it lies over a photo). A tile with neither run nor ask opens its details on a tap. The open details
   are a row of the grid right after the tile's own row: they span every column, and dense packing fills the tile's
   row first, so on a phone, where the grid wraps, they open under the tile tapped. */
.hb-tile-cell { position: relative; min-width: 0; }
.hb-tile-cell > .hb-tile { width: 100%; }
.hb-tile-open { cursor: pointer; }
.hb-tile-cell > .hb-info-mark { position: absolute; top: 8px; right: calc(8px + var(--hb-info-shift, 0px)); z-index: 1; }
.hb-tile-cell > .hb-info-mark:not([aria-expanded="true"]) { color: #fff; background: rgba(12, 8, 24, 0.42); backdrop-filter: blur(6px); }
.hb-tiles:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-tiles > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
.hb-tile:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tile img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hb-tile-icon {
  position: absolute;
  top: 12px;
  left: 12px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.22);
  backdrop-filter: blur(8px);
}
/* The scrim is localized: it is the caption block's own background, so it fades in over the text and nowhere
   else \u2014 the photo above the caption keeps its full brightness. It is already dark by the title (the top third of
   the fade does most of the work), so a title over snow or sky reads as well as the lines under it. */
.hb-tile-text {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 30px 12px 12px 14px;
  background: linear-gradient(180deg, rgba(12, 8, 24, 0) 0%, rgba(12, 8, 24, 0.46) 34%, rgba(12, 8, 24, 0.72) 100%);
}
.hb-tile-title { font-size: calc(15.5 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: -0.01em; text-shadow: 0 1px 8px rgba(0, 0, 0, 0.3); }
.hb-tile-subtitle {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: calc(12.5 * var(--hb-px, 1px));
  line-height: calc(16 * var(--hb-px, 1px));
  color: #fff;
  text-shadow: 0 1px 2px rgba(12, 8, 24, 0.55);
}

/* Option cards (Tiles.tsx): tiles that say what an option is worth weighing by. A card on the board's own paper with
   a hairline: the figure large, the badge beside it, the title, the facts as quiet label and value lines, and a foot
   row that says what a tap does. Cards in one row are as tall as the tallest, and the foot row sits at the bottom of
   each, so the rows line up across cards. */
.hb-opts { min-width: 0; }
.hb-opts-strip { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; }
/* Open details are a row of the grid right after their card's own row, as for cover tiles. */
.hb-opts-strip:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-opts-strip > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
.hb-opt {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  margin: 0;
  padding: 14px;
  border: 1px solid var(--hb-line);
  border-radius: 22px;
  background: var(--hb-card);
  color: var(--hb-ink);
  font: inherit;
  text-align: start;
  transition: transform 0.15s var(--hb-ease-out), border-color 0.15s ease;
}
.hb-opt-open, .hb-opt-act { cursor: pointer; -webkit-tap-highlight-color: transparent; }
.hb-opt-open:active, .hb-opt-act:active { transform: scale(0.985); }
.hb-opt-act:disabled { cursor: default; transform: none; }
.hb-opt-pick { border-color: var(--hb-line-strong); }
.hb-opt-act:focus-visible, .hb-opt-more:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
@media (hover: hover) {
  .hb-opt-open:hover, .hb-opt-act:not(:disabled):hover { border-color: var(--hb-line-strong); }
}
/* A photo fills the card's top edge to edge, inside its rounding. */
.hb-opt-photo {
  display: block;
  margin: -14px -14px 2px;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  border-radius: 21px 21px 0 0;
  background: var(--hb-well);
}
.hb-opt-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.hb-opt-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
.hb-opt-figure { display: flex; flex-direction: column; min-width: 0; }
/* A block's figures step down in size together as its longest one gets longer (figureSize), so each still fits
   beside its badge and the cards of one block read on one line. */
.hb-opt-value {
  font-size: calc(38 * var(--hb-px, 1px));
  line-height: 1;
  font-weight: 650;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-opt-value-long { font-size: calc(30 * var(--hb-px, 1px)); letter-spacing: -0.035em; }
.hb-opt-value-longer { font-size: calc(24 * var(--hb-px, 1px)); letter-spacing: -0.03em; }
.hb-opt-value-label {
  margin-top: 6px;
  font-size: calc(12 * var(--hb-px, 1px));
  line-height: calc(16 * var(--hb-px, 1px));
  color: var(--hb-muted);
}
/* The badge is a quiet chip; on the recommended card it is solid ink, the one strong mark on the row. A recommended
   card with no badge words carries a small solid tick in the same place. */
.hb-opt-badge { flex: none; }
.hb-opt-badge-pick { background: var(--hb-ink); color: var(--hb-surface); }
.hb-opt-tick {
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: var(--hb-ink);
  color: var(--hb-surface);
}
.hb-opt-name {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: calc(18 * var(--hb-px, 1px));
  line-height: calc(23 * var(--hb-px, 1px));
  font-weight: 600;
  letter-spacing: -0.015em;
}
.hb-opt-name > svg { flex: none; color: var(--hb-muted); }
.hb-opt-title { flex: 1; min-width: 0; }
.hb-opt-sub {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: -5px;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  color: var(--hb-ink-2);
}
.hb-opt-facts {
  display: grid;
  grid-template-columns: fit-content(50%) minmax(0, 1fr);
  gap: 6px 14px;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
}
.hb-opt-fact { display: contents; }
.hb-opt-fact-label { color: var(--hb-muted); }
.hb-opt-fact-value { text-align: end; font-weight: 500; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
/* The foot row: "Look inside" on a card with details (the button the details belong to), or the words a tap sends
   on a card without. Pushed to the card's bottom. */
.hb-opt-more {
  appearance: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  margin: auto 0 0;
  padding: 10px 0 0;
  border: 0;
  border-top: 1px solid var(--hb-line);
  border-radius: 0;
  background: none;
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  font-weight: 550;
  text-align: start;
  cursor: pointer;
}
.hb-opt-more > svg { flex: none; color: var(--hb-muted); }
.hb-opt-more-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-opt-act:disabled .hb-opt-more { cursor: default; }

/* On a phone: one row that swipes sideways and comes to rest a card at a time, the next card showing at the edge.
   The row may run past the board to the screen's edges: a host says how far that is with --hb-bleed (0 unless said),
   so the next card peeks in from the edge of the screen, not of the board. No scrollbar is drawn; the dots under the
   row say where it rests, the resting card's dot drawn long. */
.hb-opts-row > .hb-opts-strip {
  display: flex;
  margin-inline: calc(-1 * var(--hb-bleed, 0px));
  /* (Room above and below for a card's focus ring: the row clips what leaves it.) */
  padding: 4px var(--hb-bleed, 0px) 6px;
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scroll-padding-inline: var(--hb-bleed, 0px);
  scrollbar-width: none;
}
.hb-opts-row > .hb-opts-strip::-webkit-scrollbar { display: none; }
.hb-opts-row > .hb-opts-strip > .hb-opt { flex: 0 0 min(78%, 320px); scroll-snap-align: start; }
/* The row clips what leaves it at its sides, so a card's focus ring is drawn just inside the card there. */
.hb-opts-row > .hb-opts-strip > .hb-opt-act:focus-visible { outline-offset: -2px; }
.hb-opts-dots { display: flex; justify-content: center; gap: 5px; margin-top: 6px; }
.hb-opts-dot {
  width: 5px;
  height: 5px;
  border-radius: 3px;
  background: var(--hb-line-strong);
  transition: width 0.25s var(--hb-ease-out), background-color 0.25s ease;
}
.hb-opts-dot-on { width: 14px; background: var(--hb-ink-2); }
@media (prefers-reduced-motion: reduce) {
  .hb-tile, .hb-opt, .hb-opts-dot { transition: none; }
}
`;var hS=`/* Checklist */
.hb-checklist { display: flex; flex-direction: column; }
.hb-checklist-head { display: flex; align-items: baseline; gap: 8px; }
.hb-checklist-head .hb-card-title { flex: 1; min-width: 0; }
.hb-checklist-count {
  margin-left: auto;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  color: var(--hb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.hb-checklist-count-done { color: var(--hb-good); }
.hb-checklist-track { display: block; height: 6px; margin: 8px 0 4px; overflow: hidden; border-radius: 999px; background: var(--hb-well); }
.hb-checklist-fill { display: block; width: 100%; height: 100%; border-radius: 999px; background: var(--hb-good); transform-origin: left; transition: transform 0.3s var(--hb-ease-out); }
.hb-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
.hb-checklist-compact { display: flex; gap: 4px; margin: 8px 0 4px; }
.hb-check-seg {
  flex: 1 1 0; min-width: 8px; height: 18px; padding: 0; border: 1px solid var(--hb-line-strong);
  border-radius: 5px; background: var(--hb-well); cursor: pointer; transition: background 0.15s, border-color 0.15s;
}
.hb-check-seg.hb-check-active { border-color: var(--hb-accent); background: var(--hb-accent-soft); }
.hb-check-seg.hb-check-blocked { border-color: var(--hb-warn); background: color-mix(in srgb, var(--hb-warn) 22%, transparent); }
.hb-check-seg.hb-check-skipped { border-style: dashed; border-color: var(--hb-muted); }
.hb-check-seg.hb-check-on { border-color: var(--hb-good); background: var(--hb-good); }
.hb-check-seg.hb-check-pointer { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-check-seg:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-checklist-group-label { padding: 10px 0 2px; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); }
.hb-check {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  width: 100%;
  margin: 0;
  padding: 7px 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
/* An item with details: the \u24D8 ends the row, level with the first line; the tick button takes the rest. The open details
   sit under the row, the notch under the \u24D8. */
.hb-checklist-row-info { display: flex; align-items: flex-start; }
.hb-checklist-row-info > .hb-check { flex: 1 1 0; width: auto; min-width: 0; }
.hb-checklist-row-info > .hb-info-mark { margin: 6px var(--hb-info-shift, 0px) 0 8px; }
.hb-checklist-group > .hb-info-peek, .hb-checklist-plain > .hb-info-peek { margin: 2px 0 8px; }
.hb-check:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 8px; }
.hb-check-mark {
  flex: none;
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin-top: 0.5px;
  border: 2px solid var(--hb-line-strong);
  border-radius: 999px;
  color: var(--hb-muted);
  font-size: calc(11 * var(--hb-px, 1px));
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  transition: background 0.15s, border-color 0.15s;
}
/* The state is a shape on the same 22px mark, so no icon has to carry it: a dot for the item being worked on, a bar
   for one that cannot move, a dashed ring for one dropped on purpose. */
.hb-check-mark::after { content: ""; display: block; border-radius: 999px; }
.hb-check-active .hb-check-mark { border-color: var(--hb-accent); }
.hb-check-active .hb-check-mark::after { width: 8px; height: 8px; background: var(--hb-accent); }
.hb-check-blocked .hb-check-mark { border-color: var(--hb-warn); }
.hb-check-blocked .hb-check-mark::after { width: 10px; height: 2px; background: var(--hb-warn); }
.hb-check-skipped .hb-check-mark { border-style: dashed; border-color: var(--hb-muted); }
.hb-check-pointer .hb-check-mark { border-color: var(--hb-accent); }
.hb-check-on .hb-check-mark { border-color: var(--hb-good); background: var(--hb-good); color: var(--hb-surface); }
.hb-check-text { flex: 1; min-width: 0; font-size: calc(14.5 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); transition: color 0.15s; }
.hb-check-line { display: flex; align-items: baseline; gap: 8px; }
.hb-check-label { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.hb-check-state { flex: none; font-size: calc(11.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); white-space: nowrap; }
.hb-check-blocked .hb-check-state { color: color-mix(in srgb, var(--hb-warn) 65%, var(--hb-ink)); }
.hb-check-owner { flex: none; font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); white-space: nowrap; }
.hb-check-note { display: block; margin-top: 2px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-muted); overflow-wrap: anywhere; }
.hb-check-source { display: block; margin-top: 1px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-check-on .hb-check-text { color: var(--hb-muted); }
.hb-check-on .hb-check-label { text-decoration: line-through; text-decoration-thickness: 1px; }
@media (prefers-reduced-motion: reduce) {
  .hb-checklist-fill, .hb-check-mark, .hb-check-text, .hb-check-seg { transition: none; }
}
`;var dS=`/* Calculator; a form's slider uses the same .hb-calc-head, .hb-calc-label, .hb-calc-value and .hb-range. */
.hb-calc { display: flex; flex-direction: column; }
/* At the top of a reply sliders stop at 720px rather than stretching across a wide board, placed or not; in a
   layout block they fill their place. */
.hb-blocks > .hb-calc, .hb-blocks > .hb-place > .hb-calc,
.hb-blocks > .hb-slot > .hb-calc, .hb-blocks > .hb-slot > .hb-place > .hb-calc { max-width: 720px; }
.hb-calc-slider { display: block; padding: 8px 0; }
.hb-calc-head { display: flex; align-items: baseline; gap: 8px; }
.hb-calc-label { flex: 1; min-width: 0; font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-calc-value { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-range { display: block; width: 100%; margin: 8px 0 0; accent-color: var(--hb-accent); cursor: pointer; }
.hb-calc-ends { display: flex; justify-content: space-between; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-calc-results { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; margin-top: 8px; }
/* A calculator's live chart sits in the calculator's card, so it drops its own card look. */
.hb-calc > .hb-chart { margin-top: 10px; padding: 10px 0 0; border: 0; border-top: 1px solid var(--hb-line); border-radius: 0; background: none; }
.hb-calc-result { min-width: 0; padding: 10px 14px; border-radius: 14px; background: var(--hb-accent-soft); }
.hb-calc-result-label { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-accent-ink); }
.hb-calc-result-value {
  margin-top: 2px;
  font-size: calc(20 * var(--hb-px, 1px));
  line-height: 1.2;
  font-weight: 800;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
`;var pS=`/* Simulation: a title with the view switch, then Play, the time scrubber and the sliders, then the piles of dots or
   the line chart. The sliders use the calculator's .hb-calc-slider and .hb-range; the legend the chart's. */
.hb-sim { display: flex; flex-direction: column; gap: 12px; container-type: inline-size; }
.hb-blocks > .hb-sim, .hb-blocks > .hb-place > .hb-sim,
.hb-blocks > .hb-slot > .hb-sim, .hb-blocks > .hb-slot > .hb-place > .hb-sim { max-width: 720px; }
.hb-sim-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 12px; }
.hb-sim-switch { display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: var(--hb-well); }
.hb-sim-switch button {
  min-height: 30px;
  padding: 5px 12px;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--hb-ink-2);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  cursor: pointer;
}
.hb-sim-switch button[aria-pressed="true"] { background: var(--hb-surface); color: var(--hb-ink); box-shadow: 0 1px 2px var(--hb-line-strong); }
.hb-sim-switch button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-sim-controls { display: grid; grid-template-columns: 1fr; gap: 0 18px; align-items: center; }
@container (min-width: 560px) { .hb-sim-controls { grid-template-columns: auto 1fr 1fr; } }
.hb-sim-play { justify-self: start; }
.hb-sim-piles { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; }
.hb-sim-pile { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-sim-pile-name { font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-sim-amount { font-size: calc(20 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; }
.hb-sim-canvas { display: block; width: 100%; border-bottom: 1px solid var(--hb-line-strong); }
.hb-sim-chart { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.hb-sim-chart svg { display: block; overflow: visible; }
.hb-sim-chart text { font-size: calc(11 * var(--hb-px, 1px)); fill: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-sim-grid { stroke: var(--hb-line); }
.hb-sim-line { fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linejoin: round; stroke-linecap: round; }
.hb-sim-point { fill: currentColor; stroke: var(--hb-surface); stroke-width: 2; }
`;var fS=`/* Form: at most 720px wide at the top of a reply (like a calculator), placed or not, filling its place in a
   layout block. */
.hb-blocks > .hb-form, .hb-blocks > .hb-place > .hb-form,
.hb-blocks > .hb-slot > .hb-form, .hb-blocks > .hb-slot > .hb-place > .hb-form { max-width: 720px; }
.hb-form-field { display: block; padding: 8px 0; }
.hb-form fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
.hb-form-sent fieldset { opacity: 0.6; }
.hb-form-label { display: block; margin-bottom: 6px; font-size: calc(13.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-input {
  display: block;
  width: 100%;
  min-width: 0;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 12px;
  background: var(--hb-surface);
  color: var(--hb-ink);
  font: inherit;
  font-size: calc(14 * var(--hb-px, 1px));
  color-scheme: light dark;
}
textarea.hb-input { height: auto; padding: 8px 12px; line-height: calc(20 * var(--hb-px, 1px)); resize: vertical; }
.hb-input:focus { outline: 2px solid var(--hb-accent); outline-offset: -1px; }
.hb-input::placeholder { color: var(--hb-muted); }
.hb-options { display: flex; flex-wrap: wrap; gap: 8px; }
.hb-option {
  min-height: 34px;
  max-width: 100%;
  margin: 0;
  padding: 6px 14px;
  border: 1px solid var(--hb-line-strong);
  border-radius: 999px;
  background: none;
  color: var(--hb-ink);
  font: inherit;
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
  text-align: left;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.hb-option:hover { background: var(--hb-well); }
.hb-option-on, .hb-option-on:hover { border-color: var(--hb-accent); background: var(--hb-accent-soft); color: var(--hb-accent-ink); font-weight: 600; }
.hb-option:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-option:disabled { cursor: default; }
.hb-form-foot { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-top: 8px; }
.hb-form-done { flex: 1; font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-good); }
/* Form extras: group headings, option notes, a select's note and a slider's end words */
.hb-form-group { padding: 12px 0 0; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); }
.hb-option-note { display: block; font-size: calc(11.5 * var(--hb-px, 1px)); line-height: calc(15 * var(--hb-px, 1px)); font-weight: 400; color: var(--hb-muted); }
.hb-option-on .hb-option-note { color: var(--hb-accent-ink); }
.hb-form-note { display: block; margin-top: 4px; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-form-ends { display: flex; justify-content: space-between; gap: 8px; margin-top: 2px; font-size: calc(11 * var(--hb-px, 1px)); color: var(--hb-muted); }
@media (prefers-reduced-motion: reduce) {
  .hb-option { transition: none; }
}
`;var bS=`/* briefing: Today's sky band. Fixed sky gradients with white text (every stop at least 4.5:1, a test checks); the counts
   sit on soft tinted chips, not loud badges. */
.hb-brief { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 8px; padding: 14px 18px;
  border-radius: 18px; color: #fff; background: linear-gradient(160deg, #1d4fa3, #3a6cc0); }
.hb-brief::after { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: .5; }
.hb-brief > * { position: relative; z-index: 1; }
.hb-brief-clear { background: linear-gradient(160deg, #1d4fa3 0%, #2c62bd 60%, #3a6cc0 100%); }
.hb-brief-cloud { background: linear-gradient(160deg, #3f4c63 0%, #55637c 60%, #66748c 100%); }
.hb-brief-rain { background: linear-gradient(160deg, #34435b 0%, #4d5e78 55%, #5f708a 100%); }
.hb-brief-rain::after { background: repeating-linear-gradient(105deg, transparent 0 13px, rgba(255, 255, 255, .08) 13px 14px); }
.hb-brief-snow { background: linear-gradient(160deg, #4a5d7c 0%, #5a6d8c 60%, #627592 100%); }
.hb-brief-storm { background: linear-gradient(160deg, #262f45 0%, #44506b 60%, #5a6680 100%); }
.hb-brief-fog { background: linear-gradient(160deg, #525a68 0%, #646d7b 60%, #6b7482 100%); }
.hb-brief-night { background: linear-gradient(160deg, #141b38 0%, #2a3566 60%, #45508a 100%); }
.hb-brief-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 6px 16px; }
.hb-brief-hello { display: flex; flex-direction: column; min-width: 0; }
.hb-brief-date { font-size: calc(12 * var(--hb-px, 1px)); opacity: .85; }
.hb-brief h2 { margin: 2px 0 0; font-size: calc(19 * var(--hb-px, 1px)); line-height: 1.2; font-weight: 700; letter-spacing: -0.01em; color: #fff; }
.hb-brief-wx { display: flex; flex-direction: column; align-items: flex-end; text-align: right; }
.hb-brief-temp { font-size: calc(26 * var(--hb-px, 1px)); line-height: 1; font-weight: 700; font-variant-numeric: tabular-nums; }
.hb-brief-sky { margin-top: 2px; font-size: calc(12 * var(--hb-px, 1px)); opacity: .9; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-brief-line, :is(.hb-blocks, .hb-tag) p.hb-brief-line { margin: 0; font-size: calc(15 * var(--hb-px, 1px)); line-height: 1.4; font-weight: 600; }
.hb-brief-bad, .hb-brief-good { padding: 1px 6px; border-radius: 6px; }
.hb-brief-bad { background: rgba(255, 110, 110, .3); }
.hb-brief-good { background: rgba(110, 230, 160, .26); }
`;var mS=`/* tracker: Needs you | Handled. Small and quiet: an 11px state pill, 18px count badges, a 3px coloured edge by
   state, outline help buttons, one solid pay link. */
.hb-tr { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-tr-switch { align-self: flex-start; display: inline-flex; gap: 2px; padding: 3px; border-radius: 999px; background: var(--hb-well); }
.hb-tr-switch button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px;
  border-radius: 999px; font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-tr-switch button[aria-selected="true"] { background: var(--hb-surface); color: var(--hb-ink); box-shadow: 0 1px 3px rgba(15, 20, 30, .14); }
.hb-tr-switch button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tr-badge { min-width: 18px; height: 18px; padding: 0 6px; border-radius: 999px; display: inline-grid; place-items: center;
  font-size: calc(11 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; background: var(--hb-line-strong); color: var(--hb-ink); }
.hb-tr-badge-red { background: #d63b2f; color: #fff; }
.hb-tr-badge-green { background: var(--hb-good); color: #fff; }
.hb-tr-pulse { animation: hb-tr-pulse 1.2s ease 1; }
@keyframes hb-tr-pulse { 0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--hb-good) 60%, transparent); }
  100% { box-shadow: 0 0 0 8px transparent; } }
.hb-tr-list { display: flex; flex-direction: column; gap: 8px; }
.hb-tr-card, .hb-tr-row { display: flex; flex-direction: column; gap: 6px; min-width: 0; padding: 10px 12px;
  border: 1px solid var(--hb-line); border-left: 3px solid var(--hb-line-strong); border-radius: 12px; background: var(--hb-card); }
.hb-tr-overdue { border-left-color: #d63b2f; }
.hb-tr-today, .hb-tr-soon { border-left-color: #e08a1e; }
.hb-tr-closed { border-left-color: var(--hb-good); background: color-mix(in srgb, var(--hb-good) 7%, var(--hb-card)); }
.hb-tr-protected { border-left-color: #d63b2f; }
.hb-tr-top { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.hb-tr-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; line-height: 1.3; min-width: 0; overflow-wrap: anywhere; }
.hb-tr-amount { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.hb-tr-pill { align-self: flex-start; display: inline-flex; align-items: center; gap: 5px; padding: 3px 7px; border-radius: 999px;
  font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.2; font-weight: 600; background: var(--hb-well); color: var(--hb-muted); }
.hb-tr-pill::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.hb-tr-pill-overdue { color: #c4321f; background: color-mix(in srgb, #d63b2f 12%, transparent); }
.hb-tr-pill-today, .hb-tr-pill-soon { color: #9a5a00; background: color-mix(in srgb, #e08a1e 14%, transparent); }
.dark .hb-tr-pill-overdue { color: #ff9a8a; }
.dark .hb-tr-pill-today, .dark .hb-tr-pill-soon { color: #ffc46b; }
.hb-tr-acts { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
.hb-tr-go, .hb-tr-help { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; padding: 4px 10px; border-radius: 999px; line-height: 1.3; }
.hb-tr-go { background: var(--hb-accent); color: var(--hb-on-accent); text-decoration: none; }
.hb-tr-help { all: unset; cursor: pointer; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; padding: 3px 10px; border-radius: 999px;
  border: 1px solid var(--hb-accent); color: var(--hb-accent-ink); }
.hb-tr-go:focus-visible, .hb-tr-help:focus-visible, .hb-tr-link:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-tr-verb { font-size: calc(11 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-muted); white-space: nowrap; }
.hb-tr-closed .hb-tr-verb { color: var(--hb-good); }
.hb-tr-protected .hb-tr-verb { color: #c4321f; }
.dark .hb-tr-protected .hb-tr-verb { color: #ff9a8a; }
.hb-tr-why { font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-tr-link { all: unset; cursor: pointer; align-self: flex-start; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); text-decoration: underline;
  text-underline-offset: 3px; }
.hb-tr-details summary { cursor: pointer; width: max-content; font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-tr-details dl { display: grid; grid-template-columns: max-content 1fr; gap: 3px 10px; margin: 6px 0 0; padding: 8px 10px;
  border-radius: 8px; background: var(--hb-well); font-size: calc(12 * var(--hb-px, 1px)); }
.hb-tr-details dt { color: var(--hb-muted); }
.hb-tr-details dd { margin: 0; min-width: 0; overflow-wrap: anywhere; }
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-tr-empty, :is(.hb-blocks, .hb-tag) p.hb-tr-empty { margin: 0; font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-muted); }
@media (prefers-reduced-motion: reduce) { .hb-tr-pulse { animation: none; } }
`;var gS=`/* prepared: photo ideas, two by two, captions on a dark scrim; small, quiet buttons. */
.hb-prep { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.hb-prep-label { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--hb-muted); }
.hb-prep-group { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border: 1px solid var(--hb-line);
  border-radius: 12px; background: var(--hb-card); }
.hb-prep-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; }
.hb-prep-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; }
.hb-prep-date { font-size: calc(12 * var(--hb-px, 1px)); color: var(--hb-muted); white-space: nowrap; }
.hb-prep-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }
.hb-prep-idea { all: unset; cursor: pointer; position: relative; overflow: hidden; border-radius: 10px; aspect-ratio: 4 / 3;
  max-width: 100%; background: linear-gradient(140deg, #6b7a99, #a3b0c7); }
.hb-prep-idea img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hb-prep-idea:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-prep-cap { position: absolute; inset: auto 0 0 0; padding: 16px 8px 6px; color: #fff; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600;
  line-height: 1.25; background: linear-gradient(180deg, transparent, rgba(10, 8, 20, .72)); display: flex; flex-direction: column; }
.hb-prep-cap small { font-size: calc(10.5 * var(--hb-px, 1px)); font-weight: 500; opacity: .85; }
.hb-prep-ask { all: unset; cursor: pointer; align-self: flex-start; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; padding: 3px 10px;
  border-radius: 999px; border: 1px solid var(--hb-accent); color: var(--hb-accent-ink); }
.hb-prep-ask:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var xS=`/* calendar: one flat, wide strip after Odie's Today. Date | next event and the day's events | the week. It stacks on
   a phone. */
.hb-blocks .hb-cal { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 18px;
  padding: 12px 16px; border-radius: 22px;
  background: linear-gradient(110deg, color-mix(in srgb, #8a63d2 12%, var(--hb-card)),
    color-mix(in srgb, #e86aa6 9%, var(--hb-card)) 80%); }
@media (max-width: 760px) { .hb-blocks .hb-cal { grid-template-columns: auto minmax(0, 1fr); }
  .hb-cal-week { grid-column: 1 / -1; } }

.hb-cal-date { display: flex; flex-direction: column; align-items: center; min-width: 76px; padding-right: 16px;
  border-right: 1px solid var(--hb-line); }
.hb-cal-weekday { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; text-transform: uppercase; letter-spacing: .04em; color: var(--hb-ink-2); }
.hb-cal-day { font-size: calc(44 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
.hb-cal-month { font-size: calc(11.5 * var(--hb-px, 1px)); color: var(--hb-muted); white-space: nowrap; }

.hb-cal-mid { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
.hb-cal-next-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; min-width: 0; }
.hb-cal-title { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-ink-2); }
.hb-cal-next { display: inline-flex; align-items: baseline; gap: 8px; min-width: 0; }
.hb-cal-next-when { font-size: calc(12 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-accent); }
.hb-cal-next-time { font-size: calc(15 * var(--hb-px, 1px)); font-weight: 700; font-variant-numeric: tabular-nums; }
.hb-cal-next-title { font-size: calc(14 * var(--hb-px, 1px)); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-cal-ask { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px;
  border-radius: 99px; background: var(--hb-ink); color: var(--hb-surface, #fff); font-size: calc(12.5 * var(--hb-px, 1px)); font-weight: 600;
  margin-left: auto; }
.hb-cal-ask:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-cal-events { list-style: none; margin: 0; padding: 0 28px 2px 0; display: flex; gap: 5px; overflow-x: auto; overflow-y: hidden;
  scrollbar-width: none; mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent);
  -webkit-mask-image: linear-gradient(to right, #000 calc(100% - 28px), transparent); }
.hb-cal-events li { flex: 0 0 auto; display: inline-flex; align-items: baseline; gap: 4px; padding: 2px 8px;
  border-radius: 99px; background: color-mix(in srgb, var(--hb-surface, #fff) 70%, transparent);
  border: 1px solid var(--hb-line); font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.5; white-space: nowrap; }
.hb-cal-event-time { font-weight: 700; color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-cal-event-title { font-weight: 500; }
.hb-cal-empty { font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-muted); }

.hb-cal-week { list-style: none; margin: 0; padding: 3px; display: grid; grid-template-columns: repeat(7, 30px); gap: 2px;
  border-radius: 16px; background: color-mix(in srgb, var(--hb-surface, #fff) 70%, transparent); border: 1px solid var(--hb-line); }
@media (max-width: 760px) { .hb-cal-week { grid-template-columns: repeat(7, minmax(0, 1fr)); } }
.hb-cal-week li { display: flex; flex-direction: column; align-items: center; gap: 1px; padding: 3px 0; border-radius: 10px;
  font-size: calc(10 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-cal-week li b { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); font-variant-numeric: tabular-nums; }
.hb-cal-week li i { width: 4px; height: 4px; border-radius: 50%; }
.hb-cal-week li.has-events i { background: var(--hb-accent); }
.hb-cal-week li.is-selected { background: var(--hb-ink); color: var(--hb-surface, #fff); }
.hb-cal-week li.is-selected b { color: var(--hb-surface, #fff); }
.hb-cal-week li.is-selected.has-events i { background: var(--hb-surface, #fff); }
/* An event with details: a tap anywhere on it opens them, the \u24D8 follows its name (smaller than elsewhere, with no
   height of its own, so the pill keeps its size; its centre stays within 2px of where the peek's notch aims), and the
   open details take one full-width row of the card (core/info/ItemPeek.tsx): after the strip when wide, between the
   events and the week when stacked on a phone. Shut, the row draws nothing (info.css), so it adds no grid gap. */
.hb-cal-event-open { cursor: pointer; }
.hb-cal-event-open > .hb-info-mark { width: 18px; height: 18px; margin: -4px 0; }
.hb-cal-event-open > .hb-info-mark svg { width: 14px; height: 14px; }
.hb-cal > .hb-info-peeks { grid-column: 1 / -1; }
.hb-cal > .hb-info-peeks > .hb-info-peek-at > .hb-info-peek { margin-top: 0; }
@media (max-width: 760px) { .hb-cal > .hb-info-peeks { order: 1; } .hb-cal > .hb-cal-week { order: 2; } }
`;var yS=`/* upnext: Odie's Up Next cards. Each card takes its kind's two pastel colours (--ka, --kb from EventArt's kindVars),
   and the deep night pair in dark mode (--kda, --kdb). */
.hb-up { display: flex; flex-direction: column; gap: 10px; container-type: inline-size; }
.hb-up-row { --up-n: 2; }
/* Only whole cards: as many as fit the width (about 160px or more each), never one sliced at the edge. The rest
   scroll in, a card at a time. */
@container (min-width: 520px) { .hb-up-row { --up-n: 3; } }
@container (min-width: 700px) { .hb-up-row { --up-n: 4; } }
@container (min-width: 880px) { .hb-up-row { --up-n: 5; } }
@container (min-width: 1060px) { .hb-up-row { --up-n: 6; } }
.hb-up-heading { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 700; color: var(--hb-ink-2); }
.hb-up-row { display: flex; gap: 12px; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; padding: 2px 0 8px;
  scrollbar-width: none; }
.hb-up-card { all: unset; box-sizing: border-box; cursor: pointer; scroll-snap-align: start; flex: 0 0 calc((100% - (var(--up-n) - 1) * 12px) / var(--up-n));
  min-width: 0; min-height: 168px; padding: 12px; border-radius: 24px; display: flex; flex-direction: column;
  background: linear-gradient(150deg, var(--ka), var(--kb)); color: #1d1a2c; border: 1px solid rgba(255, 255, 255, .6);
  box-shadow: 0 14px 30px -22px rgba(40, 30, 70, .45); transition: transform .15s var(--hb-ease-out); }
.dark .hb-up-card { background: linear-gradient(150deg, var(--kda), var(--kdb)); color: #f4f2fb; border-color: rgba(255, 255, 255, .08); }
.hb-up-card:hover { transform: translateY(-2px); }
.hb-up-card:active { transform: scale(.98); }
.hb-up-card:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
/* A card with details sits in a cell that takes its place in the row; the \u24D8 is in the cell's bottom-right corner,
   where nothing else of the card is (the art is top-right). The open details sit once after the row (in the compact
   grid, right after the card: see there). */
.hb-up-cell { position: relative; display: flex; flex: 0 0 calc((100% - (var(--up-n) - 1) * 12px) / var(--up-n)); min-width: 0;
  scroll-snap-align: start; }
.hb-up-cell > .hb-up-card { flex: 1 1 auto; }
.hb-up-cell > .hb-info-mark { position: absolute; right: 8px; bottom: 8px; z-index: 1; opacity: .7; }
.hb-up-cell > .hb-info-mark:not([aria-expanded="true"]):not(:hover) { color: #1d1a2c; }
.dark .hb-up-cell > .hb-info-mark:not([aria-expanded="true"]):not(:hover) { color: #f4f2fb; }
.hb-up-cell > .hb-info-mark:hover, .hb-up-cell > .hb-info-mark[aria-expanded="true"] { opacity: 1; }
.hb-up .hb-info-peeks > .hb-info-peek-at > .hb-info-peek { margin-top: 0; }
.hb-up-top { display: flex; align-items: flex-start; justify-content: space-between; }
.hb-up-top > span { display: flex; flex-direction: column; }
.hb-up-weekday { display: inline-flex; align-items: center; gap: 6px; font-size: calc(12 * var(--hb-px, 1px)); font-weight: 600; opacity: .75; }
.hb-up-source { display: inline-grid; place-items: center; width: 20px; height: 20px; border-radius: 50%;
  background: rgba(255, 255, 255, .85); color: #4a4560; }
.dark .hb-up-source { background: rgba(255, 255, 255, .14); color: #f4f2fb; }
.hb-up-day { font-size: calc(32 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em; font-variant-numeric: tabular-nums; }
.hb-up-title { margin-top: 10px; font-size: calc(14.5 * var(--hb-px, 1px)); line-height: 1.25; font-weight: 600; display: -webkit-box;
  -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 36px; }
.hb-up-meta { margin-top: auto; padding-top: 6px; font-size: calc(12.5 * var(--hb-px, 1px)); opacity: .7; font-variant-numeric: tabular-nums; }
/* A tracked item's state: a small pill (dot + words) on a translucent ground, so the card's own colours stay. Red only
   for overdue; amber for today and soon. */
.hb-up-state { align-self: flex-start; display: inline-flex; align-items: center; gap: 5px; margin-top: 6px;
  padding: 3px 7px; border-radius: 999px; font-size: calc(11 * var(--hb-px, 1px)); line-height: 1.2; font-weight: 600;
  background: rgba(255, 255, 255, .78); }
.dark .hb-up-state { background: rgba(0, 0, 0, .32); }
.hb-up-state::before { content: ""; flex: none; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.hb-up-state-overdue { color: #c4321f; }
.hb-up-state-today, .hb-up-state-soon { color: #9a5a00; }
.dark .hb-up-state-overdue { color: #ff9a8a; }
.dark .hb-up-state-today, .dark .hb-up-state-soon { color: #ffc46b; }
/* Compact (Today): smaller cards in rows that fit the width, no sideways scroll; at most two rows. */
.hb-up-compact { display: grid; grid-template-columns: repeat(auto-fit, minmax(124px, 1fr)); gap: 8px; overflow: visible;
  padding: 0; grid-auto-rows: auto; }
.hb-up-compact .hb-up-card { min-height: 112px; padding: 10px; border-radius: 16px; }
.hb-up-compact .hb-up-day { font-size: calc(22 * var(--hb-px, 1px)); }
.hb-up-compact .hb-up-title { margin-top: 6px; font-size: calc(13 * var(--hb-px, 1px)); min-height: 0; }
.hb-up-compact .hb-up-meta { font-size: calc(11.5 * var(--hb-px, 1px)); }
/* At most 8 cards (4 at 480px or less). Only cards count: an open peek's wrapper is a child of the grid too, and
   would otherwise push the last card shown out. */
.hb-up-compact > :nth-child(n+9 of .hb-up-card, .hb-up-cell) { display: none; }
@container (max-width: 480px) {
  .hb-up-compact { grid-template-columns: 1fr 1fr; }
  .hb-up-compact > :nth-child(n+5 of .hb-up-card, .hb-up-cell) { display: none; }
}
/* The compact grid wraps, so a card's open details sit right after it, as a full-width row under the card's own row;
   dense lets the cards after it fill the rest of that row. (The grid is auto-fit: while the peek is open, a grid with
   fewer cards than fit in a row keeps its empty tracks, so those cards are narrower until it closes.) */
.hb-up-compact:has(> .hb-info-peek-at) { grid-auto-flow: row dense; }
.hb-up-compact > .hb-info-peek-at > .hb-info-peek { grid-column: 1 / -1; margin-top: 0; }
@media (prefers-reduced-motion: reduce) { .hb-up-card { transition: none; } .hb-up-card:hover { transform: none; } }
`;var vS=`/* weather: one wide strip after Odie's Today. Big temperature | sky in place, high and tonight's low. */
.hb-blocks .hb-weather { display: flex; align-items: center; gap: 22px; padding: 16px 26px; border-radius: 22px;
  background: linear-gradient(105deg, color-mix(in srgb, #7aa7ff 22%, var(--hb-card)),
    color-mix(in srgb, #ffd66b 24%, var(--hb-card)) 100%); }
.hb-weather-temp { font-size: calc(44 * var(--hb-px, 1px)); line-height: 1; font-weight: 800; letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums; }
.hb-weather-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.hb-weather-where { font-size: calc(16 * var(--hb-px, 1px)); font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-weather-range { font-size: calc(13.5 * var(--hb-px, 1px)); color: var(--hb-ink-2); }
`;var wS=`/* Widget: one authored tree of layout, content, controls, structure and embedded blocks. Everything is drawn with the
   plugin's own pieces (cards, chips, pills, the chart and table blocks) and the shared tokens; a widget carries no
   style of its own, so nothing here is written by the model. */
.hb-widget {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
  padding: 14px 16px;
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  background: var(--hb-card);
}
/* The gap a layout element asked for; xs through lg keep to the spacing the rest of the blocks use. */
.hb-widget-gap-xs { gap: 4px; }
.hb-widget-gap-sm { gap: 6px; }
.hb-widget-gap-md { gap: 10px; }
.hb-widget-gap-lg { gap: 14px; }
.hb-widget-stack, .hb-widget-row, .hb-widget-grid, .hb-widget-surface { display: flex; flex-direction: column; min-width: 0; }
.hb-widget-row { flex-direction: row; flex-wrap: wrap; align-items: flex-start; }
/* A row shares its width between the parts, as the block rows do; a pill or a chip keeps its own. */
.hb-widget-row > * { flex: 1 1 140px; min-width: 0; display: flex; flex-direction: column; }
.hb-widget-row > .hb-widget-button, .hb-widget-row > .hb-widget-badge { flex: 0 0 auto; }
.hb-widget-grid { display: grid; align-items: start; }
.hb-widget-grid-1 { grid-template-columns: minmax(0, 1fr); }
.hb-widget-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hb-widget-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.hb-widget-grid-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (max-width: 560px) {
  .hb-widget-grid-3, .hb-widget-grid-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.hb-widget-surface {
  gap: 10px;
  padding: 14px 16px;
  border: 1px solid var(--hb-line);
  border-radius: 16px;
  background: var(--hb-card);
}
/* Content */
.hb-widget-text { min-width: 0; }
.hb-widget-tone-muted { color: var(--hb-muted); }
.hb-widget-tone-good { color: var(--hb-good); }
.hb-widget-tone-warn { color: var(--hb-warn); }
.hb-widget-tone-bad { color: var(--hb-bad); }
.hb-widget-tone-info { color: var(--hb-accent-ink); }
.hb-widget-figure { min-width: 0; padding: 2px 0; }
.hb-widget-figure-label { font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: var(--hb-muted); }
.hb-widget-figure-value {
  font-size: calc(24 * var(--hb-px, 1px));
  line-height: calc(30 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
}
.hb-widget-badge { display: flex; align-items: center; gap: 6px; }
.hb-widget-chip-bad { background: color-mix(in srgb, var(--hb-bad) 14%, transparent); color: var(--hb-bad); }
/* Controls: the shared input and range pieces, with the label and the value now on one line above. */
.hb-widget-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 6px 0; }
.hb-widget-field-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.hb-widget-label { font-size: calc(13.5 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-ink-2); }
.hb-widget-value { font-size: calc(13 * var(--hb-px, 1px)); line-height: calc(18 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-widget-check { flex-direction: row; align-items: center; gap: 8px; }
.hb-widget-check input { width: 18px; height: 18px; margin: 0; accent-color: var(--hb-accent); }
.hb-widget-button { display: flex; align-items: center; }
/* A figure the expression could not produce, or a binding that could not be evaluated: one quiet line. */
.hb-widget-note { display: block; margin: 0; font-size: calc(12 * var(--hb-px, 1px)); line-height: calc(16 * var(--hb-px, 1px)); color: color-mix(in srgb, var(--hb-warn) 65%, var(--hb-ink)); }
.hb-widget-repeat { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
`;var kS=`/* calendar_add: one event and the button that saves it to a calendar (the pill itself is in styles/shared.css). */
.hb-cal-add {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 11px 14px;
  border-radius: 14px;
  background: var(--hb-well);
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(19 * var(--hb-px, 1px));
}
.hb-cal-add-title { font-weight: 700; color: var(--hb-ink); }
.hb-cal-add-when { color: var(--hb-accent-ink); font-weight: 600; }
.hb-cal-add-place, .hb-cal-add-note { color: var(--hb-ink-2); }
.hb-cal-add-button { margin-top: 8px; }
`;var SS=`/* person: a round photo or initials, then the name and the role. */
.hb-person { display: flex; align-items: center; gap: 12px; min-width: 0; }
.hb-person-photo {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--hb-accent-soft);
  color: var(--hb-accent-ink);
  font-size: calc(14 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: 0.02em;
}
.hb-person-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hb-person-words { min-width: 0; font-size: calc(13.5 * var(--hb-px, 1px)); line-height: calc(19 * var(--hb-px, 1px)); }
.hb-person-name { font-weight: 700; color: var(--hb-ink); overflow-wrap: anywhere; }
.hb-person-name a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-person-role { color: var(--hb-ink-2); }
`;var TS=`/* quote: the words in quotes, then the stars and "\u2014 author \xB7 source". */
.hb-quote {
  margin: 0;
  padding: 2px 0 2px 12px;
  border-left: 3px solid var(--hb-accent-soft);
  font-size: calc(13.5 * var(--hb-px, 1px));
  line-height: calc(19 * var(--hb-px, 1px));
}
.hb-quote-text { margin: 0; color: var(--hb-ink); font-style: italic; overflow-wrap: anywhere; }
.hb-quote-by {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 8px;
  margin-top: 4px;
  color: var(--hb-muted);
  font-size: calc(12.5 * var(--hb-px, 1px));
}
.hb-quote-by a { color: var(--hb-accent-ink); text-decoration: underline; text-underline-offset: 2px; }
.hb-quote-stars {
  position: relative;
  display: inline-block;
  color: var(--hb-line-strong);
  font-size: calc(13 * var(--hb-px, 1px));
  letter-spacing: 1px;
  line-height: 1;
}
.hb-quote-stars-fill {
  position: absolute;
  inset: 0 auto 0 0;
  overflow: hidden;
  white-space: nowrap;
  color: var(--hb-warn);
}
`;var NS=`/* Details (core/info): the \u24D8 mark an item or a block with details carries, the panel it opens beside the \u24D8 on a
   wide board (direction A of mockups/popover-ux-2026-12-06.html), the inline peek it opens under the item on a
   narrow board, or when the panel has no room (direction C), and the sheet it raises from the bottom of a phone's
   screen (InfoSheet.tsx). */

/* The board's panel is placed in board coordinates (InfoPanel.tsx). */
.hb-blocks { position: relative; }

/* The mark: a quiet 22px circle, accent-tinted on hover and filled while its details are open. The ::after grows
   the tap target to 40px without moving anything around it. */
.hb-info-mark {
  appearance: none;
  box-sizing: border-box;
  position: relative;
  flex: none;
  display: inline-grid;
  place-items: center;
  width: 22px;
  height: 22px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--hb-muted);
  font: inherit;
  line-height: 0;
  vertical-align: middle;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}
/* --hb-info-shift: the item at the end of a board's first row moves its mark left of the board's own buttons. The host
   measures it and says how far (host/ExportChrome.tsx MARK_HOLDERS); each block adds it to the mark's own place, so what
   stands beside the mark makes room. */
.hb-info-mark::after { content: ""; position: absolute; inset: -9px; border-radius: 999px; }
.hb-info-mark:hover { background: var(--hb-accent-soft); color: var(--hb-accent-ink); }
.hb-info-mark:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-info-mark[aria-expanded="true"] { background: var(--hb-accent); color: var(--hb-on-accent); }

/* A block with details of its own: the mark sits in its top-right corner and the open details right under it.
   The wrapper is a column, so the block keeps filling its row cell when it sits in a row.
   --hb-info-end is how far the mark sits from the block's right edge; the words that run to that edge keep clear of it
   (end padding, below). Controls of the host own the same corner, so the mark moves left of them (checked in a
   browser against the real stylesheets):
     - the board's Expand button (and the board menu under it) sit 6px\u201334px from the board's right edge, on the first
       block's top right: the first block's mark moves to 42px;
     - the Export button (host/ExportChrome.tsx: every chart and every table, and only those) sits at its block's own
       corner, 8px\u201334px, or, for a block whose top is within 80px of the board's top (the first block, or the one
       after a short heading), slid left of Expand at 46px\u201372px (cornerOf). CSS cannot know which, so a chart's or a
       table's mark always sits at 76px, clear of both.
   A kpis row's tiles carry marks of their own in their corners, so a kpis row with details of its own makes a strip
   above the row for its mark. */
.hb-info-corner { --hb-info-end: 8px; position: relative; display: flex; flex-direction: column; min-width: 0; }
.hb-info-corner > :first-child { flex: 1 1 auto; }
.hb-info-corner > .hb-info-mark { position: absolute; top: 8px; right: var(--hb-info-end); z-index: 1; }
/* The first block, plain or inside the .hb-place box an aligned board gives it. :where() keeps this rule at the weight
   of one class, so the chart and table rule under it wins however the first block is wrapped. */
:where(.hb-blocks > .hb-slot:first-child, .hb-blocks > .hb-slot:first-child > .hb-place) > .hb-info-corner { --hb-info-end: 42px; }
.hb-info-corner:has(> :is(.hb-chart, .hb-table-card)) { --hb-info-end: 76px; }
.hb-info-corner:has(> .hb-kpis) { padding-top: 30px; }
/* Words that run to the right edge keep clear of the mark. */
.hb-blocks .hb-info-corner > .hb-callout, .hb-blocks .hb-info-corner > .hb-kpi, .hb-blocks .hb-info-corner > .hb-weather {
  padding-inline-end: calc(var(--hb-info-end) + 28px);
}
/* A chart's headline row (its title and change chip; a pie's or a bar list's title stands alone), a table's caption,
   a calculator's title and its first slider's label row. */
.hb-info-corner > .hb-chart .hb-chart-head, .hb-info-corner > .hb-chart > .hb-chart-title,
.hb-info-corner > .hb-table-card .hb-table-caption, .hb-info-corner > .hb-calc > .hb-card-title,
.hb-info-corner > .hb-calc > .hb-calc-slider:first-child .hb-calc-head { padding-inline-end: calc(var(--hb-info-end) + 14px); }
/* A table with no caption starts with its header row: the mark gets a strip of its own above it. */
.hb-info-corner > .hb-table-card:not(:has(.hb-table-caption)) { padding-top: 30px; }
/* The width caps a top-level block takes as a direct child of its slot (chart.css, calculator.css, form.css,
   simulate.css) move to the wrapper, so the mark stays on the card's own corner. */
.hb-blocks > .hb-slot > .hb-info-corner:has(> .hb-chart:not(.hb-chart-wide), > .hb-calc, > .hb-form, > .hb-sim),
.hb-blocks > .hb-slot > .hb-place > .hb-info-corner:has(> .hb-chart:not(.hb-chart-wide), > .hb-calc, > .hb-form, > .hb-sim) {
  max-width: 720px;
}
/* A placed kpis row (tokens.css) gathers its cards the same way through the wrapper. */
.hb-place.hb-place-center > .hb-info-corner > .hb-kpis,
.hb-place.hb-place-right > .hb-info-corner > .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(130px, 200px)); }
.hb-place.hb-place-center > .hb-info-corner > .hb-kpis { justify-content: center; }
.hb-place.hb-place-right > .hb-info-corner > .hb-kpis { justify-content: end; }

/* The inline peek: part of the board's own flow, under its item, with a notch pointing up at it. The notch sits at
   --hb-info-notch-x across the peek: InfoPeek.tsx moves it under the \u24D8 the details belong to (22px is only where it
   stands until then). When it opens it scrolls into view (InfoPeek.tsx), stopping this far short of the chat's
   edges: the chat's composer floats over the bottom of the chat (about 55px on a phone), so its foot stays clear. */
.hb-info-peek {
  --hb-info-notch-x: 22px;
  scroll-margin: 12px 0 80px;
  position: relative;
  display: flex;
  flex-direction: column;
  margin-top: 10px;
  border: 1px solid var(--hb-line);
  border-radius: 14px;
  background: var(--hb-surface);
  color: var(--hb-ink);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
  text-align: start;
  cursor: auto;
  animation: hb-info-appear 0.22s var(--hb-ease-out);
}
/* An item in a strip or a grid (ItemPeek.tsx) sends its peek through a wrapper that draws no box. A sideways strip's
   open details sit once, after the strip, in this place of their own; a grid's follow their item as a row. */
.hb-info-peek-at { display: contents; }
.hb-info-peeks:empty { display: none; }
.hb-info-peek-notch {
  position: absolute;
  top: -7px;
  left: calc(var(--hb-info-notch-x) - 6px);
  width: 12px;
  height: 12px;
  transform: rotate(45deg);
  border: 1px solid var(--hb-line);
  border-right: 0;
  border-bottom: 0;
  background: var(--hb-surface);
}
.hb-info-peek > .hb-info-head { padding: 10px 8px 0 14px; }
.hb-info-peek .hb-info-title { font-size: calc(15 * var(--hb-px, 1px)); line-height: calc(21 * var(--hb-px, 1px)); }
.hb-info-peek > .hb-info-body { padding: 8px 14px 14px; }

/* The anchored panel: floats over the board beside its \u24D8, at most 560px tall (the details scroll inside it), with a
   notch on the side facing the \u24D8 at --hb-info-notch along that side. Its width (340px, or 480px with a chart or a
   table inside) and its place are set by InfoPanel.tsx. */
.hb-info-panel {
  position: absolute;
  z-index: 10;
  display: flex;
  flex-direction: column;
  max-height: min(560px, calc(100vh - 16px));
  border: 1px solid var(--hb-line-strong);
  border-radius: 16px;
  background: var(--hb-surface);
  color: var(--hb-ink);
  box-shadow: var(--hb-shadow);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
  text-align: start;
  cursor: auto;
}
/* While a photo (or a chart's detail) is open large from inside the panel, the panel stops being a stacking context,
   so the full-window layer stacks against the whole page rather than under the panel's own z-index. */
.hb-info-panel:has(.hb-photo-overlay, .hb-chart-detail) { z-index: auto; }
/* It slides in from its \u24D8: the animation starts once it is placed (data-side), never while it is measured. */
.hb-info-panel[data-side] { animation: hb-info-slide 0.2s var(--hb-ease-out); }
.hb-info-panel[data-side="right"] { --hb-info-from: translateX(-6px); }
.hb-info-panel[data-side="left"] { --hb-info-from: translateX(6px); }
.hb-info-panel[data-side="below"] { --hb-info-from: translateY(-6px); }
.hb-info-panel[data-side="above"] { --hb-info-from: translateY(6px); }
.hb-info-panel-notch {
  position: absolute;
  width: 12px;
  height: 12px;
  border: 1px solid var(--hb-line-strong);
  border-top: 0;
  border-right: 0;
  background: var(--hb-surface);
}
.hb-info-panel[data-side="right"] > .hb-info-panel-notch {
  left: -7px; top: calc(var(--hb-info-notch) - 6px);
  transform: rotate(45deg);
}
.hb-info-panel[data-side="left"] > .hb-info-panel-notch {
  right: -7px; top: calc(var(--hb-info-notch) - 6px);
  transform: rotate(225deg);
}
.hb-info-panel[data-side="below"] > .hb-info-panel-notch {
  top: -7px; left: calc(var(--hb-info-notch) - 6px);
  transform: rotate(135deg);
}
.hb-info-panel[data-side="above"] > .hb-info-panel-notch {
  bottom: -7px; left: calc(var(--hb-info-notch) - 6px);
  transform: rotate(-45deg);
}
.hb-info-panel > .hb-info-head { align-items: flex-start; padding: 14px 12px 0 16px; }
.hb-info-panel .hb-info-title { font-size: calc(16 * var(--hb-px, 1px)); line-height: calc(22 * var(--hb-px, 1px)); }
.hb-info-panel > .hb-info-body {
  min-height: 0;
  padding: 12px 16px 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

/* What the peek and the panel share: the head (title, the item's time or place, \u2715) and the body. The title takes
   focus only by script, when the panel opens. */
.hb-info-head { flex: none; display: flex; align-items: center; gap: 6px; }
.hb-info-heading { flex: 1; min-width: 0; }
.hb-info-title { font-weight: 700; letter-spacing: -0.01em; }
.hb-info-title:focus { outline: none; }
.hb-info-meta { margin-top: 1px; font-size: calc(12.5 * var(--hb-px, 1px)); color: var(--hb-muted); font-variant-numeric: tabular-nums; }
.hb-info-close {
  appearance: none;
  box-sizing: border-box;
  flex: none;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: none;
  color: var(--hb-muted);
  cursor: pointer;
}
.hb-info-close:hover { background: var(--hb-well); color: var(--hb-ink); }
.hb-info-close:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 1px; }
.hb-info-body { display: flex; flex-direction: column; gap: 12px; min-width: 0; }

/* Details laid out by GenUI (InfoContent.tsx): the collage, the captions line, the facts list and the action row.
   The peek's body is .hb-info-compact: photos two side by side, tighter facts, buttons full width. */

/* The collage: one large photo and two small beside it (direction A), or two side by side in the peek (C). Over a
   photo, words are white on a dark fade whatever the theme, as on the images block's own strip and overlay. */
.hb-collage {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr);
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: 6px;
  height: 156px;
}
.hb-collage-3 > :first-child { grid-row: 1 / 3; }
.hb-collage-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: minmax(0, 1fr); }
.hb-collage-1 { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); height: 176px; }
.hb-collage-compact { height: 116px; }
.hb-collage-compact.hb-collage-1 { height: 150px; }
.hb-collage-tile {
  appearance: none;
  position: relative;
  display: block;
  min-width: 0;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 12px;
  overflow: hidden;
  background: var(--hb-well);
  color: #fff;
  font: inherit;
  text-align: start;
  cursor: zoom-in;
}
.hb-collage-tile:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
.hb-collage-tile img { display: block; width: 100%; height: 100%; object-fit: cover; }
.hb-collage-text {
  position: absolute;
  inset: auto 0 0;
  display: flex;
  flex-direction: column;
  padding: 18px 8px 6px;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.55));
  font-size: calc(11 * var(--hb-px, 1px));
  line-height: calc(14 * var(--hb-px, 1px));
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.45);
}
.hb-collage-caption, .hb-collage-source { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-collage-caption { font-weight: 600; }
.hb-collage-source { font-size: calc(10 * var(--hb-px, 1px)); opacity: 0.8; }
.hb-collage-more {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: rgba(0, 0, 0, 0.45);
  font-size: calc(18 * var(--hb-px, 1px));
  font-weight: 700;
  letter-spacing: -0.01em;
}

/* Opened out ("+N" tapped): every photo in an even grid, three across (two in the peek), and the way back under it. */
.hb-collage-all { height: auto; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-template-rows: none; }
.hb-collage-all > .hb-collage-tile { height: 96px; }
.hb-collage-all.hb-collage-compact { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.hb-collage-all.hb-collage-compact > .hb-collage-tile { height: 104px; }
.hb-collage-fewer {
  appearance: none;
  grid-column: 1 / -1;
  justify-self: start;
  align-self: start;
  margin: 0;
  padding: 2px 0;
  border: 0;
  background: none;
  color: var(--hb-accent-ink);
  font: inherit;
  font-size: calc(12.5 * var(--hb-px, 1px));
  font-weight: 600;
  cursor: pointer;
}
.hb-collage-fewer:hover { text-decoration: underline; text-underline-offset: 3px; }
.hb-collage-fewer:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; border-radius: 4px; }

/* Photos the host doesn't load leave their captions behind, as one quiet line. */
/* :is(.hb-blocks, .hb-tag) p.x outranks the Desktop rule font-size: inherit on every p, li, blockquote and pre
   in a reply (0,2,0), so a block keeps its own paragraph size there; .x alone still draws it anywhere else. */
.hb-info-captions, :is(.hb-blocks, .hb-tag) p.hb-info-captions { margin: 0; font-size: calc(12.5 * var(--hb-px, 1px)); line-height: calc(17 * var(--hb-px, 1px)); color: var(--hb-muted); }

/* The facts list: a quiet label and its value per line, hairlines between, labels in one column. */
.hb-info-facts {
  display: grid;
  grid-template-columns: fit-content(45%) minmax(0, 1fr);
  margin: 0;
  font-size: calc(13 * var(--hb-px, 1px));
  line-height: calc(18 * var(--hb-px, 1px));
}
.hb-info-fact { display: contents; }
/* (margin: 0 because the chat around a board gives a bare dt a top margin, which would drop each label below its
   value; tests/test_info_layout.py, TestFactsInTheHostChat.) */
.hb-info-facts dt { margin: 0; padding: 6px 14px 6px 0; font-weight: 500; color: var(--hb-muted); }
.hb-info-facts dd {
  margin: 0;
  padding: 6px 0;
  color: var(--hb-ink);
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.hb-info-fact + .hb-info-fact > dt,
.hb-info-fact + .hb-info-fact > dd { border-top: 1px solid var(--hb-line); }
.hb-info-compact .hb-info-facts { font-size: calc(12.5 * var(--hb-px, 1px)); line-height: calc(17 * var(--hb-px, 1px)); }
.hb-info-compact .hb-info-facts dt { padding: 3px 12px 3px 0; }
.hb-info-compact .hb-info-facts dd { padding: 3px 0; }

/* The action row: the links, buttons and calendar_add the details end with, on one line that wraps. A calendar_add
   card takes a line of its own. In the peek every button is full width, one under the other. */
.hb-info-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; }
.hb-info-actions > * { min-width: 0; }
.hb-info-actions > .hb-cal-add { flex-basis: 100%; }
.hb-info-actions .hb-link a { min-height: 36px; }
.hb-info-compact .hb-info-actions { flex-direction: column; align-items: stretch; gap: 8px; }
/* (A link line's box may be display: contents, host/blockTag.css, so its own link is centred too.) */
.hb-info-compact .hb-info-actions > .hb-link,
.hb-info-compact .hb-info-actions > .hb-link > a { align-self: center; }
.hb-info-compact .hb-info-actions .hb-pill { width: 100%; justify-content: center; }

/* The details' main button (InfoContent.tsx): what the item's own tap used to do, under the body. The body scrolls
   in the panel and the sheet; this stays in view. A long message is cut with an ellipsis (its title says it whole). */
.hb-info-foot { flex: none; display: flex; }
.hb-info-act { width: 100%; min-height: 40px; justify-content: center; }
.hb-info-act-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-info-peek > .hb-info-foot { padding: 0 14px 14px; }
.hb-info-panel > .hb-info-foot { padding: 10px 16px 14px; border-top: 1px solid var(--hb-line); }

/* The sheet (InfoSheet.tsx): details on a phone. A fixed layer over the whole screen: a dim, and at its foot the
   sheet, at most 86% of the screen tall (the details scroll inside it) and clear of the home bar. Never inside a
   box that moves or clips: the layer is a child of the board root, like the panel.
   A swipe on the dim or the head moves nothing behind it (touch-action: none; InfoSheet.tsx stops the rest), and the
   details keep their own scroll to themselves (overscroll-behavior).
   The sheet carries no transform once it has risen, so a photo or a chart opened large from inside it (fixed layers
   of their own) still gets the whole screen. */
.hb-info-sheet-layer {
  --hb-sheet-dim: rgba(8, 9, 12, 0.44);
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background-color: var(--hb-sheet-dim);
  cursor: auto;
  touch-action: none;
  overscroll-behavior: contain;
  -webkit-tap-highlight-color: transparent;
  animation: hb-sheet-dim 0.3s ease-out;
  transition: background-color 0.24s ease-in;
}
.dark .hb-info-sheet-layer { --hb-sheet-dim: rgba(0, 0, 0, 0.6); }
.hb-info-sheet {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 560px;
  max-height: 86vh;
  max-height: min(86dvh, calc(100dvh - env(safe-area-inset-top, 0px) - 24px));
  padding-bottom: env(safe-area-inset-bottom, 0px);
  border-radius: 26px 26px 0 0;
  background: var(--hb-surface);
  color: var(--hb-ink);
  box-shadow: 0 0 0 1px var(--hb-line), 0 -18px 48px rgba(0, 0, 0, 0.22);
  font-size: calc(14 * var(--hb-px, 1px));
  line-height: 1.45;
  text-align: start;
  /* It rises on one long ease; let go after a short pull, it settles back on the board's own curve. */
  animation: hb-sheet-rise 0.46s cubic-bezier(0.19, 1, 0.22, 1);
  transition: transform 0.3s var(--hb-ease-out);
}
/* Leaving (InfoSheet.tsx keeps it drawn for as long as this takes): the sheet slides down from wherever it is, a
   finger's pull included, and the dim clears. */
.hb-info-sheet-layer[data-leaving] { background-color: transparent; animation: none; }
.hb-info-sheet-layer[data-leaving] > .hb-info-sheet {
  transform: translateY(100%);
  animation: none;
  transition: transform 0.24s cubic-bezier(0.4, 0, 1, 1);
}
/* The grab pill and the title row are where a finger pulls the sheet down. */
.hb-info-sheet-grab { flex: none; display: block; padding: 8px 0 2px; touch-action: none; cursor: grab; }
.hb-info-sheet-grab::before {
  content: "";
  display: block;
  width: 38px;
  height: 5px;
  margin: 0 auto;
  border-radius: 3px;
  background: var(--hb-line-strong);
}
.hb-info-sheet > .hb-info-head {
  align-items: flex-start;
  padding: 8px 14px 10px 20px;
  touch-action: none;
  cursor: grab;
  -webkit-user-select: none;
  user-select: none;
}
.hb-info-sheet .hb-info-title {
  font-size: calc(19 * var(--hb-px, 1px));
  line-height: calc(25 * var(--hb-px, 1px));
  font-weight: 650;
  letter-spacing: -0.02em;
}
.hb-info-sheet .hb-info-meta { margin-top: 2px; font-size: calc(13 * var(--hb-px, 1px)); }
.hb-info-sheet .hb-info-close { width: 34px; height: 34px; background: var(--hb-well); color: var(--hb-ink-2); cursor: pointer; }
.hb-info-sheet > .hb-info-body {
  flex: 1 1 auto;
  min-height: 0;
  gap: 14px;
  padding: 4px 20px 20px;
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;
}
/* The details scroll inside the sheet, so their blocks keep their own height: as flex items of a box with a capped
   height they would otherwise shrink to fit, and a card that clips its overflow (a list, a table) would lose its
   last rows. (A slot draws no box: its block is the item.) */
.hb-info-sheet > .hb-info-body > *,
.hb-info-sheet > .hb-info-body > .hb-slot > * { flex-shrink: 0; }
/* The item's headline, said again where the sheet covers the item: its figure and its badge. */
.hb-info-sum { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
.hb-info-sum-figure { display: flex; flex-direction: column; min-width: 0; }
.hb-info-sum-value {
  font-size: calc(40 * var(--hb-px, 1px));
  line-height: 1.05;
  font-weight: 650;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}
.hb-info-sum-label { margin-top: 4px; font-size: calc(13 * var(--hb-px, 1px)); color: var(--hb-muted); }
/* A thumb reads these at arm's length: the facts get the room the peek saves. */
.hb-info-sheet .hb-info-facts { font-size: calc(14 * var(--hb-px, 1px)); line-height: calc(20 * var(--hb-px, 1px)); }
.hb-info-sheet .hb-info-facts dt { padding: 9px 14px 9px 0; }
.hb-info-sheet .hb-info-facts dd { padding: 9px 0; }
.hb-info-sheet > .hb-info-foot { padding: 10px 16px 12px; border-top: 1px solid var(--hb-line); }
.hb-info-sheet .hb-info-act { min-height: 50px; font-size: calc(15.5 * var(--hb-px, 1px)); }

@keyframes hb-info-appear { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
@keyframes hb-info-slide { from { opacity: 0; transform: var(--hb-info-from, none); } to { opacity: 1; transform: none; } }
@keyframes hb-sheet-rise { from { transform: translateY(100%); } to { transform: none; } }
@keyframes hb-sheet-dim { from { background-color: transparent; } }
@keyframes hb-sheet-fade { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .hb-info-mark { transition: none; }
  .hb-info-peek, .hb-info-panel[data-side] { animation: none; }
  /* The sheet appears where it rests, with a short fade, and is gone at once when closed. */
  .hb-info-sheet-layer { animation: none; transition: none; }
  .hb-info-sheet { animation: hb-sheet-fade 0.16s ease-out; transition: none; }
  .hb-info-sheet-layer[data-leaving] > .hb-info-sheet { transition: none; }
}
`;var AS=`/* The Today page: an assembled dashboard. Only its header is the page's own; everything under it is catalog blocks. */
.hb-dash { box-sizing: border-box; height: 100%; overflow-y: auto; padding: 28px clamp(16px, 4vw, 40px) 48px;
  background: var(--hb-surface); color: var(--hb-ink); }
/* The page takes the whole window: no chat-column cap on it or the board inside it. */
.hb-blocks.hb-dash, .hb-dash > .hb-blocks { max-width: none; }
.hb-dash-head { margin-bottom: 18px; }
.hb-dash-date { font-size: calc(13 * var(--hb-px, 1px)); font-weight: 600; color: var(--hb-muted); }
.hb-dash-head h1 { margin: 6px 0 0; font-size: clamp(28px, 4vw, 36px); line-height: 1.12; font-weight: 700;
  letter-spacing: -0.025em; }
.hb-dash-sub { color: var(--hb-muted); }
/* On the Today page, a row of numbers spans the page's width; in chat it keeps its compact 200px cards. */
.hb-dash .hb-kpis { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
/* A lone number (one stock's price) stays a card, not a banner. */
.hb-dash .hb-kpis:has(> :only-child) { grid-template-columns: minmax(150px, 320px); }
/* A designed page's snapshot line under the header: label \xB7 updated 09:12 \xB7 (why it failed) \xB7 \u21BB Refresh. */
.hb-refresh { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin: -6px 0 16px; font-size: calc(13 * var(--hb-px, 1px));
  color: var(--hb-muted); }
.hb-refresh-label { font-weight: 700; color: var(--hb-ink-2); }
.hb-refresh-error { color: var(--hb-warn, #b7791f); }
.hb-refresh-button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; height: 28px;
  padding: 0 12px; border-radius: 99px; border: 1px solid var(--hb-line); color: var(--hb-ink); font-weight: 600; }
.hb-refresh-button:disabled { cursor: default; opacity: .6; }
.hb-refresh-button:focus-visible { outline: 2px solid var(--hb-accent); outline-offset: 2px; }
`;var MS=`/* The \u2726 button in the message box and its list (prompts/). It sits in Hermes's own composer, so it wears Hermes's own
   look: the button copies the composer's ghost icon buttons (control-classes.ts: GHOST_ICON_BTN) and the panel copies
   the app's floating menus (components/ui/menu.ts: menuSurfaceClass, menuItemClass), through the same CSS variables,
   with fallbacks for older hosts and pages outside Hermes. */
.hb-prompts-anchor {
  --hb-pr-ink: var(--foreground, var(--color-foreground, #1f2328));
  --hb-pr-muted: var(--ui-text-tertiary, color-mix(in srgb, var(--hb-pr-ink) 54%, transparent));
  --hb-pr-line: var(--ui-stroke-secondary, color-mix(in srgb, var(--hb-pr-ink) 14%, transparent));
  --hb-pr-row-hover: var(--ui-control-active-background, color-mix(in srgb, var(--hb-pr-ink) 7%, transparent));
  --hb-pr-accent: var(--ui-accent, var(--theme-primary, #2f6fed));
  --hb-pr-danger: var(--ui-danger, var(--dt-destructive, #b42318));
  --hb-pr-surface: var(--ui-bg-elevated, var(--popover, var(--background, Canvas)));
  --hb-pr-radius: var(--radius-md, 0.375rem);
  /* The theme's field colour, else its page colour. Not Hermes's --ui-bg-input: that is #fcfcfc in the dark theme
     too, and the classic interface sets no --portal-surface-field, so the blanks were white with white labels. */
  --hb-pr-field: var(--portal-surface-field, var(--background, Canvas));
  display: inline-flex;
  color: var(--hb-pr-ink);
  font-family: var(--dt-font-sans, inherit);
}
.hb-prompts-anchor button { font: inherit; color: inherit; background: none; border: 0; cursor: pointer; margin: 0;
  padding: 0; }
.hb-prompts-anchor button:disabled { opacity: 0.5; cursor: default; }
.hb-prompts-anchor button:focus-visible { outline: 2px solid var(--hb-pr-accent); outline-offset: 1px; }

/* The button: the same box, icon size, muted colour and hover as the mic beside it. The accent only while the list is
   open, or for the one turn. */
.hb-prompts-anchor .hb-pr-spark {
  width: var(--composer-control-size, 1.5rem); height: var(--composer-control-size, 1.5rem); flex: none;
  display: inline-flex; align-items: center; justify-content: center; border-radius: var(--hb-pr-radius);
  color: var(--hb-pr-muted);
}
.hb-prompts-anchor .hb-pr-spark:hover {
  background: var(--chrome-action-hover, var(--ui-control-hover-background, var(--hb-pr-row-hover)));
  color: var(--hb-pr-ink);
}
.hb-prompts-anchor .hb-pr-spark.hb-pr-on,
.hb-prompts-anchor .hb-pr-spark.hb-pr-on:hover {
  background: color-mix(in srgb, var(--hb-pr-accent) 10%, transparent); color: var(--hb-pr-accent);
}
/* A phone: Hermes widens --composer-control-size to 2.75rem itself; this is only for hosts that don't. */
.hb-prompts-anchor .hb-pr-spark.hb-pr-narrow { min-width: 2.5rem; min-height: 2.5rem; }
.hb-pr-glyph { width: 0.875rem; height: 0.875rem; fill: currentColor; display: block; }
/* The turn: only the middle and end frames are given, so the start is the button's own look, and with no fill mode
   nothing of it stays once it ends or is cut short (PromptButton also drops the class after 1s). */
@keyframes hb-pr-turn {
  40% { color: var(--hb-pr-accent); }
  70% { color: var(--hb-pr-accent); }
  to { transform: rotate(360deg); }
}
.hb-pr-glyph.hb-pr-spin {
  animation: hb-pr-turn 0.8s var(--hb-ease-out, cubic-bezier(0.2, 0.8, 0.2, 1)) 1 none;
}
/* The same turn under a second name: a tap mid-turn switches to it, and a new name starts the turn over. */
@keyframes hb-pr-turn-again {
  40% { color: var(--hb-pr-accent); }
  70% { color: var(--hb-pr-accent); }
  to { transform: rotate(360deg); }
}
.hb-pr-glyph.hb-pr-spin.hb-pr-again { animation-name: hb-pr-turn-again; }
/* With a mouse, the \u2726 turns and takes the accent as the pointer comes onto it ("you're looking at me"); a tap or click
   turns it too (PromptButton). Not on touch screens, where :hover sticks after a tap. */
@media (hover: hover) and (pointer: fine) {
  .hb-prompts-anchor .hb-pr-spark:hover { color: var(--hb-pr-accent); }
  .hb-prompts-anchor .hb-pr-spark:hover .hb-pr-glyph {
    animation: hb-pr-turn 0.8s var(--hb-ease-out, cubic-bezier(0.2, 0.8, 0.2, 1)) 1 none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .hb-pr-glyph.hb-pr-spin, .hb-pr-glyph.hb-pr-spin.hb-pr-again, .hb-prompts-anchor .hb-pr-spark:hover .hb-pr-glyph {
    animation: none;
  }
}

/* The panel above the button (placed in PromptButton.tsx), or a bottom sheet on a phone: the app's menu surface. */
.hb-pr-panel {
  position: fixed; z-index: 60; display: flex; flex-direction: column; overflow: hidden; outline: none; padding: 0;
  border: 1px solid var(--hb-pr-line); border-radius: var(--radius-lg, 0.5rem);
  background: color-mix(in srgb, var(--hb-pr-surface) 96%, transparent);
  -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
  color: var(--color-popover-foreground, var(--hb-pr-ink));
  box-shadow: var(--shadow-md, 0 4px 16px rgba(0, 0, 0, 0.08), 0 16px 32px -24px rgba(0, 0, 0, 0.18));
  font-size: var(--conversation-text-font-size, 0.875rem); text-align: left;
}
/* The panel renders inside the composer's actions slot, so the Webapp's rule that centres composer buttons in the
   message-box row (margin-block on every \`button\` there, very specific) hits our list buttons too and makes the rows
   overlap. Nothing inside the panel belongs to that row. */
.hb-pr-panel button { margin-block: 0 !important; }
/* The sheet keeps one height, so it doesn't jump between the list and a row's screen. Its bottom padding keeps the
   rows and the sticky bar clear of the home indicator. */
.hb-pr-panel.hb-pr-sheet {
  width: 100vw; height: 72vh; border-radius: var(--radius-xl, 1rem) var(--radius-xl, 1rem) 0 0;
  border-width: 1px 0 0; padding: 0 0 env(safe-area-inset-bottom, 0px);
}
/* Plugins get no portals, so the sheet lives inside the message box's own layer, and the Webapp's coloured edge
   line under the box (a higher layer) would cut across the sheet's first row. Hide that line while the sheet is open;
   where there is no such line, this matches nothing. */
body:has(.hb-pr-sheet) .portal-composer-edge { visibility: hidden; }
.hb-pr-scrim { position: fixed; z-index: 59; width: 100vw; height: 100vh; background: rgba(0, 0, 0, 0.4); }

/* The phone sheet in the app's page layer (host/pageLayer.tsx). A real iPhone cut the in-box sheet down to the message
   box, so the sheet goes into the app's own dialog, drawn at page level with its own dim. The dialog's centred box
   becomes a tall bottom sheet: a strip of the dimmed chat stays above it, to show where you are and to tap closed.
   The app styles its box with utility classes in a cascade layer, and under 640px wide makes every dialog the whole
   window with a rule of four attributes and classes (portal-floating.css). This selector is one stronger, so the \u2726
   sheet keeps its own shape without !important; other dialogs are untouched. */
:root:root [data-slot="dialog-content"].hb-pr-layer:not([data-variant]) {
  inset: auto 0 0 0; translate: none; transform: none; animation: hb-pr-rise 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
  width: 100%; max-width: none; height: 88dvh; max-height: calc(100dvh - env(safe-area-inset-top, 0px) - 44px);
  padding: 0; overflow: hidden; border-width: 1px 0 0;
  border-radius: var(--radius-xl, 1rem) var(--radius-xl, 1rem) 0 0;
  --dialog-body-padding: 0; --dialog-max-h: 100dvh;
}
.hb-pr-layer > :has(> .hb-pr-paged) { display: flex; flex-direction: column; flex: 1; min-height: 0; padding: 0;
  overflow: hidden; }
@keyframes hb-pr-rise { from { transform: translateY(100%); } }
@media (prefers-reduced-motion: reduce) {
  :root:root [data-slot="dialog-content"].hb-pr-layer:not([data-variant]) { animation: none; }
}
/* The sheet inside it carries the \u2726 list's own variables (the anchor class), so it looks the same out of the box. */
.hb-pr-panel.hb-pr-sheet.hb-pr-paged {
  position: relative; inset: auto; display: flex; flex: 1; min-height: 0; width: 100%; height: auto;
  border: 0; border-radius: inherit; box-shadow: none; background: var(--hb-pr-surface);
  -webkit-backdrop-filter: none; backdrop-filter: none; padding: 0 0 env(safe-area-inset-bottom, 0px);
}
/* A grab pill, as a cue only: the dim above and \u2715 close it. */
.hb-pr-paged::before { content: ""; flex: none; width: 36px; height: 4px; margin: 8px auto 2px; border-radius: 2px;
  background: var(--hb-pr-line); }
.hb-pr-paged .hb-pr-list, .hb-pr-paged .hb-pr-scroll { overscroll-behavior: contain; }
.hb-pr-paged .hb-pr-tablist { display: flex; flex: 1; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-tab { flex: 1; height: 2.25rem; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-icon { width: 2.75rem; height: 2.75rem; }
.hb-pr-paged .hb-pr-narrow .hb-pr-row { min-height: 60px; gap: 12px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-glyph-box { width: 36px; height: 36px; font-size: 16px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-phead b { font-size: 1.0625rem; }
.hb-pr-paged .hb-pr-narrow .hb-pr-scroll { padding: 4px 16px 16px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-fold summary { min-height: 44px; }
.hb-pr-paged .hb-pr-narrow .hb-pr-bar { padding: 10px 16px; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-bar .hb-pr-btn { height: 3rem; font-size: 1rem;
  border-radius: 0.625rem; }
.hb-prompts-anchor.hb-pr-paged .hb-pr-narrow .hb-pr-bar .hb-pr-primary { flex: 1.6; }

.hb-prompts { position: relative; display: flex; flex-direction: column; min-height: 0; flex: 1; font-size: 0.75rem;
  line-height: 1.4; }

/* Tabs: the app's segmented tab list (components/ui/tabs.tsx), made compact, over a hairline. */
.hb-pr-tabs { display: flex; align-items: center; gap: 4px; padding: 6px 6px 6px 8px; flex: none;
  border-bottom: 1px solid var(--hb-pr-line); }
.hb-pr-tablist { display: inline-flex; align-items: center; gap: 2px; padding: 2px; border-radius: var(--radius-lg, 0.5rem);
  background: var(--color-muted, var(--dt-muted, color-mix(in srgb, var(--hb-pr-ink) 6%, transparent))); }
.hb-prompts-anchor .hb-pr-tab {
  height: 1.375rem; padding: 0 10px; border-radius: var(--hb-pr-radius); font-weight: 500; white-space: nowrap;
  color: var(--color-muted-foreground, var(--hb-pr-muted));
}
.hb-prompts-anchor .hb-pr-tab[aria-selected="true"] {
  background: var(--background, Canvas); color: var(--hb-pr-ink);
  box-shadow: var(--shadow-xs, 0 1px 2px rgba(0, 0, 0, 0.05));
}
.hb-pr-count { margin-left: 5px; color: var(--hb-pr-muted); }
.hb-pr-grow { flex: 1; }
.hb-prompts-anchor .hb-pr-icon {
  width: var(--composer-control-size, 1.5rem); height: var(--composer-control-size, 1.5rem); flex: none;
  display: inline-flex; align-items: center; justify-content: center; border-radius: var(--hb-pr-radius);
  color: var(--hb-pr-muted); font-size: 1rem; line-height: 1;
}
.hb-prompts-anchor .hb-pr-icon:hover:not(:disabled) {
  background: var(--chrome-action-hover, var(--ui-control-hover-background, var(--hb-pr-row-hover)));
  color: var(--hb-pr-ink);
}

/* Two panes: the rows, a hairline, the selected row's preview. */
.hb-pr-body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 232px) minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr); }
.hb-pr-left { min-height: 0; display: flex; flex-direction: column; border-right: 1px solid var(--hb-pr-line); }
.hb-pr-pane { min-height: 0; display: flex; flex-direction: column; }
.hb-pr-scroll { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding: 12px 14px;
  display: flex; flex-direction: column; gap: 10px; }

/* Rows: glyph, bold title, one muted line of the blocks it draws. Only the selected row is lit (hover selects): no
   :hover or :focus-within highlight of its own, so two rows never light at once. */
.hb-pr-list { flex: 1; min-height: 0; overflow-y: auto; scrollbar-width: thin; padding: 4px; outline: none; }
.hb-pr-row { display: flex; align-items: flex-start; gap: 10px; padding: 7px 8px; border-radius: var(--hb-pr-radius);
  cursor: pointer; user-select: none; }
.hb-pr-row[aria-selected="true"] { background: var(--hb-pr-row-hover); }
.hb-pr-list:focus-visible .hb-pr-row[aria-selected="true"] { box-shadow: inset 0 0 0 1.5px var(--hb-pr-accent); }
/* One pane (a phone) has no preview to follow the selection, so the first row would only look pressed: there the tint
   is for the keyboard, and a tap shows its own. */
.hb-pr-onepane .hb-pr-list:not(:focus-visible) .hb-pr-row[aria-selected="true"] { background: none; }
.hb-pr-onepane .hb-pr-row:active { background: var(--hb-pr-row-hover); }
.hb-pr-glyph-box { width: 26px; height: 26px; flex: none; margin-top: 1px; display: grid; place-items: center;
  border-radius: var(--hb-pr-radius); font-size: 13px; color: var(--hb-pr-accent);
  background: color-mix(in srgb, var(--hb-pr-accent) 10%, transparent); }
.hb-pr-rowtext { display: flex; flex-direction: column; min-width: 0; }
.hb-pr-title { font-weight: 600; font-size: 0.78rem; line-height: 1.3; overflow: hidden; text-overflow: ellipsis;
  white-space: nowrap; }
.hb-pr-sub { font-size: 0.6875rem; color: var(--hb-pr-muted); line-height: 1.35; margin-top: 1px;
  display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; }

/* The preview: title and block count, the blanks as fields, the sketch, the full prompt folded. */
.hb-pr-phead { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
.hb-pr-phead b { font-size: 0.875rem; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hb-pr-phead span { font-size: 0.6875rem; color: var(--hb-pr-muted); white-space: nowrap; }
.hb-pr-fields { display: flex; flex-wrap: wrap; gap: 6px; }
.hb-pr-field { display: inline-flex; align-items: stretch; max-width: 100%; overflow: hidden; cursor: text;
  border: 1px solid var(--hb-pr-line); border-radius: var(--hb-pr-radius); font-size: 0.72rem;
  background: var(--hb-pr-field); }
.hb-pr-field:focus-within { border-color: var(--hb-pr-accent); }
.hb-pr-flabel { padding: 3px 7px; color: var(--hb-pr-muted); white-space: nowrap; border-right: 1px solid var(--hb-pr-line);
  background: color-mix(in srgb, var(--hb-pr-ink) 3%, transparent); }
.hb-pr-field input { min-width: 3ch; max-width: 100%; border: 0; outline: 0; margin: 0; padding: 3px 7px; font: inherit;
  font-weight: 500; color: var(--hb-pr-accent); background: none; }
.hb-pr-blank { color: var(--hb-pr-accent); font-weight: 500; }
.hb-pr-fold summary { cursor: pointer; color: var(--hb-pr-muted); font-size: 0.72rem; list-style: none; width: max-content; }
.hb-pr-fold summary::-webkit-details-marker { display: none; }
.hb-pr-fold summary::before { content: "\u25B8 "; }
.hb-pr-fold[open] summary::before { content: "\u25BE "; }
.hb-pr-full { white-space: pre-wrap; overflow-wrap: anywhere; margin-top: 6px; padding: 8px 10px; font-size: 0.72rem;
  line-height: 1.5; border: 1px solid var(--hb-pr-line); border-radius: var(--hb-pr-radius);
  background: color-mix(in srgb, var(--hb-pr-ink) 3%, transparent); }

/* The action bar, pinned to the bottom of the preview (and of a row's screen in one pane). */
.hb-pr-bar { flex: none; display: flex; align-items: center; gap: 6px; padding: 8px 14px;
  border-top: 1px solid var(--hb-pr-line); }
.hb-pr-ask { color: var(--hb-pr-muted); }
.hb-pr-use kbd { margin-left: 6px; font: inherit; font-size: 0.625rem; opacity: 0.6; }

.hb-pr-empty { padding: 16px 12px 12px; text-align: center; color: var(--hb-pr-muted); }
.hb-pr-empty .hb-pr-btn { margin-top: 10px; }
.hb-prompts-anchor .hb-pr-btn {
  height: 1.625rem; padding: 0 12px; border-radius: var(--hb-pr-radius); border: 1px solid var(--hb-pr-line); flex: none;
  font-weight: 500; display: inline-flex; align-items: center; justify-content: center;
}
.hb-prompts-anchor .hb-pr-btn:hover:not(:disabled) { background: var(--hb-pr-row-hover); }
.hb-prompts-anchor .hb-pr-primary { background: var(--hb-pr-ink); border-color: var(--hb-pr-ink);
  color: var(--background, Canvas); }
.hb-prompts-anchor .hb-pr-primary:hover:not(:disabled) {
  background: color-mix(in srgb, var(--hb-pr-ink) 90%, transparent);
}
.hb-prompts-anchor .hb-pr-danger { border-color: var(--hb-pr-danger); color: var(--hb-pr-danger); }
.hb-pr-error { padding: 4px 14px; color: var(--hb-pr-danger); }

/* The paste box: the preview pane on a wide window, its own screen in one pane. */
.hb-pr-paste { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.hb-pr-addhead { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 12px 14px 4px; }
.hb-pr-box { flex: 1; min-height: 6rem; margin: 6px 14px; resize: none; padding: 8px 10px; font: inherit;
  border-radius: var(--hb-pr-radius); color: var(--hb-pr-ink); background: var(--hb-pr-field);
  border: 1px solid var(--hb-pr-line); }
.hb-pr-box:focus { border-color: var(--hb-pr-accent); outline: none; }
.hb-pr-hint { flex: 1; color: var(--hb-pr-muted); }
.hb-pr-hint kbd { font: 0.6875rem ui-monospace, Menlo, monospace; padding: 0 4px; border: 1px solid var(--hb-pr-line);
  border-radius: 4px; }

/* One pane: the rows fill the panel; a row's screen (or the paste screen) slides over them from the right. */
.hb-pr-under { flex: 1; min-height: 0; display: flex; flex-direction: column; }
.hb-pr-screen { position: absolute; inset: 0; z-index: 1; display: flex; flex-direction: column; outline: none;
  background: var(--hb-pr-surface); animation: hb-pr-slide 0.22s var(--hb-ease-out, cubic-bezier(0.2, 0.8, 0.2, 1)); }
@keyframes hb-pr-slide { from { transform: translateX(100%); } }
@media (prefers-reduced-motion: reduce) { .hb-pr-screen { animation: none; } }
.hb-pr-dhead { flex: none; display: flex; align-items: center; gap: 4px; padding: 6px 8px; min-width: 0; }
.hb-prompts-anchor .hb-pr-back { font-size: 1.25rem; }
.hb-pr-onepane .hb-pr-scroll { padding-top: 4px; }

/* A phone: rows at least 44px with room for two lines of blocks, targets of 40px or more, 16px in the fields and
   the box so the browser does not zoom in. */
.hb-pr-narrow { font-size: 0.875rem; }
.hb-pr-narrow .hb-pr-tabs { border-bottom: 0; padding: 8px 8px 4px 10px; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-tab { height: 2.5rem; padding: 0 14px; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-icon { width: 2.5rem; height: 2.5rem; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-btn { height: 2.5rem; padding: 0 14px; }
.hb-pr-narrow .hb-pr-list { padding: 0 8px 8px; }
.hb-pr-narrow .hb-pr-row { min-height: 44px; padding: 10px 8px; align-items: center; }
.hb-pr-narrow .hb-pr-glyph-box { width: 32px; height: 32px; font-size: 15px; }
.hb-pr-narrow .hb-pr-title { font-size: 0.9375rem; }
.hb-pr-narrow .hb-pr-sub { font-size: 0.75rem; -webkit-line-clamp: 2; }
.hb-pr-narrow .hb-pr-phead b { font-size: 1rem; }
.hb-pr-narrow .hb-pr-field { font-size: 0.875rem; }
.hb-pr-narrow .hb-pr-field input { font-size: 16px; padding: 9px 8px; }
.hb-pr-narrow .hb-pr-flabel { display: flex; align-items: center; padding: 0 8px; }
.hb-pr-narrow .hb-pr-fold summary { display: flex; align-items: center; min-height: 40px; font-size: 0.8125rem; }
.hb-pr-narrow .hb-pr-full { font-size: 0.8125rem; }
.hb-pr-narrow .hb-pr-bar { gap: 8px; padding: 10px 14px; }
.hb-prompts-anchor .hb-pr-narrow .hb-pr-bar .hb-pr-btn { flex: 1; height: 2.75rem; border-radius: var(--radius-lg, 0.5rem); }
.hb-pr-narrow .hb-pr-bar .hb-pr-grow { display: none; }
.hb-pr-narrow .hb-pr-addhead { padding: 8px 10px; }
.hb-pr-narrow .hb-pr-box { font-size: 16px; }

/* The sketch: one plain shape per block, in the text colour at low strength and the accent, so it reads on light
   and dark themes alike. Hover a shape for its name. */
.hb-pr-sketch {
  --sk: color-mix(in srgb, currentColor 9%, transparent);
  --sk2: color-mix(in srgb, currentColor 18%, transparent);
  --ska: color-mix(in srgb, var(--hb-pr-accent) 28%, transparent);
  --skb: color-mix(in srgb, var(--hb-pr-accent) 62%, transparent);
  display: flex; flex-direction: column; gap: 6px; padding: 8px; border: 1px solid var(--hb-pr-line);
  border-radius: var(--radius-lg, 0.5rem); background: color-mix(in srgb, currentColor 2%, transparent);
}
.hb-pr-sketch i { display: block; font-style: normal; }
.hb-pr-sb { position: relative; border-radius: 6px; transition: box-shadow 0.15s; }
.hb-pr-sb:hover { box-shadow: 0 0 0 1.5px var(--hb-pr-accent); }
.hb-pr-sb:hover::after { content: attr(data-name); position: absolute; right: 4px; top: -9px; z-index: 2;
  padding: 1px 5px; border-radius: 4px; font-size: 0.6rem; white-space: nowrap; pointer-events: none;
  background: var(--hb-pr-accent); color: var(--background, Canvas); }
.hb-pr-sk-strip { display: flex; gap: 3px; }
.hb-pr-sk-strip i { flex: 1; height: 26px; border-radius: 4px; background: var(--sk); position: relative; }
.hb-pr-sk-strip i::after { content: ""; position: absolute; right: 3px; top: 3px; width: 5px; height: 5px;
  border-radius: 50%; background: var(--sk2); }
.hb-pr-sk-cal { display: grid; grid-template-columns: repeat(8, 1fr); gap: 2px; }
.hb-pr-sk-cal i { height: 7px; border-radius: 2px; background: var(--sk); }
.hb-pr-sk-cal i.on { background: var(--ska); }
.hb-pr-sk-tabs { display: flex; gap: 3px; }
.hb-pr-sk-tabs i { width: 34px; height: 8px; border-radius: 3px; background: var(--sk); }
.hb-pr-sk-tabs i:first-child { background: var(--sk2); }
.hb-pr-sk-tl { display: flex; flex-direction: column; gap: 3px; margin: 5px 0 0 3px; padding-left: 9px;
  border-left: 2px solid var(--sk); }
.hb-pr-sk-tl i { height: 7px; border-radius: 2px; background: var(--sk); position: relative; }
.hb-pr-sk-tl i::before { content: ""; position: absolute; left: -13px; top: 0; width: 7px; height: 7px;
  border-radius: 50%; background: var(--sk2); }
.hb-pr-sk-tbl { display: flex; flex-direction: column; gap: 2px; }
.hb-pr-sk-tbl i { height: 7px; border-radius: 2px; background: var(--sk); }
.hb-pr-sk-tbl i:first-child { background: var(--sk2); }
.hb-pr-sk-svg { display: block; width: 100%; height: 46px; }
.hb-pr-sk-svg.hb-pr-sk-short { height: 24px; }
.hb-pr-sk-stroke { fill: none; stroke: var(--skb); stroke-width: 2; vector-effect: non-scaling-stroke; }
.hb-pr-sk-axis { stroke: var(--sk2); vector-effect: non-scaling-stroke; }
.hb-pr-sk-fill { fill: var(--sk2); }
.hb-pr-sk-hot { fill: var(--skb); }
.hb-pr-sk-btns { display: flex; gap: 4px; }
.hb-pr-sk-btns i { width: 58px; height: 12px; border-radius: 999px; border: 1.5px solid var(--sk2); }
.hb-pr-sk-kp { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; }
.hb-pr-sk-kp i { height: 22px; border-radius: 4px; background: var(--sk); }
.hb-pr-sk-call { height: 14px; border-radius: 5px; background: color-mix(in srgb, var(--hb-pr-accent) 14%, transparent);
  border-left: 3px solid var(--hb-pr-accent); }
.hb-pr-sk-wx { height: 20px; border-radius: 5px; background: linear-gradient(90deg, var(--ska), var(--sk)); }
.hb-pr-sk-flow { display: flex; align-items: center; gap: 3px; }
.hb-pr-sk-flow i { flex: 1; height: 14px; border-radius: 4px; background: var(--sk); }
.hb-pr-sk-flow b { font-size: 9px; font-weight: 400; color: var(--sk2); }
.hb-pr-sk-flip { display: flex; gap: 3px; }
.hb-pr-sk-flip i { width: 22px; height: 28px; border-radius: 4px; background: var(--sk); transform: rotate(-4deg); }
.hb-pr-sk-flip i:nth-child(2) { transform: rotate(3deg); }
.hb-pr-sk-prog { height: 8px; border-radius: 4px; background: var(--sk); overflow: hidden; }
.hb-pr-sk-prog i { width: 62%; height: 100%; background: var(--ska); }
.hb-pr-sk-calc { display: flex; flex-direction: column; gap: 6px; padding: 3px 0; }
.hb-pr-sk-calc i { height: 4px; border-radius: 2px; background: var(--sk); position: relative; }
.hb-pr-sk-calc i::after { content: ""; position: absolute; left: var(--p); top: -3px; width: 10px; height: 10px;
  box-sizing: border-box; border-radius: 50%; border: 1.5px solid var(--sk2); background: var(--hb-pr-surface); }
.hb-pr-sk-heat { display: grid; grid-template-columns: repeat(12, 1fr); gap: 2px; }
.hb-pr-sk-heat i { height: 6px; border-radius: 1px; background: var(--sk); }
.hb-pr-sk-heat i.on { background: var(--ska); }
.hb-pr-sk-heat i.hot { background: var(--skb); }
.hb-pr-sk-streak { display: flex; gap: 3px; }
.hb-pr-sk-streak i { width: 14px; height: 14px; border-radius: 50%; background: var(--sk); }
.hb-pr-sk-streak i.on { background: var(--skb); }
.hb-pr-sk-sec { display: flex; flex-direction: column; gap: 3px; padding: 4px 6px; border: 1px solid var(--sk2);
  border-radius: 6px; }
.hb-pr-sk-sec + .hb-pr-sk-sec { margin-top: 3px; }
.hb-pr-sk-sec u { display: block; width: 40%; height: 6px; border-radius: 2px; background: var(--sk2); }
.hb-pr-sk-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; }
.hb-pr-sk-tiles i { height: 34px; border-radius: 5px; background: linear-gradient(160deg, var(--sk), var(--sk2)); }
.hb-pr-sk-chk { display: flex; flex-direction: column; gap: 3px; }
.hb-pr-sk-chk i { height: 7px; margin-left: 11px; border-radius: 2px; background: var(--sk); position: relative; }
.hb-pr-sk-chk i::before { content: ""; position: absolute; left: -11px; top: 0; width: 7px; height: 7px;
  box-sizing: border-box; border: 1.5px solid var(--sk2); border-radius: 2px; }
.hb-pr-sk-slide { display: flex; flex-direction: column; justify-content: center; gap: 4px; height: 58px; padding: 0 12px;
  border: 1px solid var(--sk2); border-radius: 6px; background: linear-gradient(150deg, var(--ska), var(--sk)); }
.hb-pr-sk-slide u { display: block; width: 74%; height: 9px; border-radius: 2px; background: var(--skb); }
.hb-pr-sk-slide i { height: 5px; border-radius: 2px; background: var(--sk2); }
.hb-pr-sk-dots { display: flex; justify-content: center; gap: 4px; margin-top: 5px; }
.hb-pr-sk-dots i { width: 5px; height: 5px; border-radius: 50%; background: var(--sk2); }
.hb-pr-sk-dots i.on { width: 13px; border-radius: 3px; background: var(--skb); }
.hb-pr-sk-race { display: flex; flex-direction: column; gap: 3px; }
.hb-pr-sk-race i { height: 9px; border-radius: 0 3px 3px 0; background: var(--sk2); }
.hb-pr-sk-race i:first-child { background: var(--skb); }
.hb-pr-sk-race i:nth-child(2) { background: var(--ska); }
.hb-pr-sk-time { display: flex; align-items: center; gap: 5px; margin-top: 5px; }
.hb-pr-sk-time i { flex: 1; height: 3px; border-radius: 2px; background: linear-gradient(90deg, var(--skb) 40%, var(--sk2) 40%); }
.hb-pr-sk-play { display: block; flex: none; width: 13px; height: 13px; fill: var(--skb); }
.hb-pr-sk-art { display: block; width: 100%; height: 56px; }
.hb-pr-sk-arc { fill: none; stroke: var(--sk2); stroke-width: 9; stroke-linecap: round; }
.hb-pr-sk-arc.on { stroke: var(--skb); }
.hb-pr-sk-book { display: grid; grid-template-columns: 1fr 1fr; border: 1px solid var(--sk2); border-radius: 4px; }
.hb-pr-sk-book > div { display: flex; flex-direction: column; gap: 4px; padding: 8px 9px; }
.hb-pr-sk-book > div + div { border-left: 1px solid var(--sk2); }
.hb-pr-sk-book u { display: block; width: 54%; height: 7px; border-radius: 2px; background: var(--skb); }
.hb-pr-sk-book i { height: 4px; border-radius: 2px; background: var(--sk2); }
.hb-pr-sk-video { display: grid; place-items: center; height: 62px; border-radius: 6px;
  background: linear-gradient(160deg, var(--sk2), var(--sk)); }
.hb-pr-sk-video .hb-pr-sk-play { width: 26px; height: 26px; }
.hb-pr-sk-opts { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }
.hb-pr-sk-opts > div { display: flex; flex-direction: column; gap: 4px; padding: 7px 6px; border: 1px solid var(--sk2);
  border-radius: 5px; }
.hb-pr-sk-opts > div.on { border-color: var(--hb-pr-accent); background: var(--sk); }
.hb-pr-sk-opts u { display: block; width: 50%; height: 9px; border-radius: 2px; background: var(--sk2); }
.hb-pr-sk-opts > div.on u { background: var(--skb); }
.hb-pr-sk-opts i { height: 4px; border-radius: 2px; background: var(--sk2); }
.hb-pr-sk-funnel { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.hb-pr-sk-funnel i { height: 10px; border-radius: 3px; background: var(--ska); }
.hb-pr-sk-funnel i:first-child { background: var(--skb); }
`;var nz=[O2,B2,L2,_2,D2,H2,$2,I2,U2,j2,P2,X2,Y2,F2,q2,K2,G2,V2,W2,Z2,Q2,J2,eS,tS,nS,rS,aS,oS,iS,lS,sS,cS,uS,hS,dS,pS,fS,bS,mS,gS,xS,yS,vS,wS,kS,SS,TS,NS,AS,MS],ES=nz.join(`
`);var Xn=S(Q(),1);var no=S(Q(),1);var CS=new WeakSet;function zS(e){return e==="auto"||e==="scroll"||e==="overlay"}function RS(e,t){return!zS(getComputedStyle(e).overflowY)||e.scrollHeight<=e.clientHeight+1?!1:t>0?e.scrollTop+e.clientHeight<e.scrollHeight-1:e.scrollTop>0}function rz(e){return zS(getComputedStyle(e).overflowX)&&e.scrollWidth>e.clientWidth+1}function az(e,t){if(e.defaultPrevented||e.ctrlKey||CS.has(e))return;let n=e.deltaMode===1?16:e.deltaMode===2?600:1,r=e.deltaY*n;if(!r||Math.abs(r)<=Math.abs(e.deltaX*n))return;let a=null;for(let o=e.target;o&&o!==t;o=o.parentElement){if(RS(o,r))return;!a&&rz(o)&&(a=o)}if(a)for(let o=a.parentElement;o;o=o.parentElement){if(RS(o,r)){CS.add(e),e.preventDefault(),o.scrollTop+=r;return}if(getComputedStyle(o).position==="fixed")return}}function OS(e){let t=n=>az(n,e);return e.addEventListener("wheel",t,{passive:!1}),()=>e.removeEventListener("wheel",t)}var ba=S(Q(),1),IS=S(E(),1),wg=(0,ba.createContext)({walks:new Map,setWalk:()=>{}});function DS({children:e}){let[t,n]=(0,ba.useState)(()=>new Map),r=(0,ba.useCallback)((o,i)=>{n(l=>{let s=l.get(o);if(s===i||s&&i&&s.steps===i.steps&&s.at===i.at&&s.from===i.from)return l;let c=new Map(l);return i===void 0?c.delete(o):c.set(o,i),c})},[]),a=(0,ba.useMemo)(()=>({walks:t,setWalk:r}),[t,r]);return(0,IS.jsx)(wg.Provider,{value:a,children:e})}function HS(e){let{walks:t}=(0,ba.useContext)(wg);return e===void 0?void 0:t.get(e)}function $S(){return(0,ba.useContext)(wg).setWalk}var hu=S(Q(),1);var YS=S(Q(),1);var US=["mail","rupee","bell","cal","check","clock","chart","photo","spark","chat","brain","sun","moon","sunset","note","globe","search","heart","plane","bed","food","walk","pin","trophy","lock","star","leaf","flame","ticket","info","alert"];function P(e){return typeof e=="number"&&isFinite(e)?e:null}function kg(e,t){let n=e.slice(0,t);return/[\ud800-\udbff]$/.test(n)?n.slice(0,-1):n}function O(e,t=120){if(typeof e!="string")return;let n=e.trim();if(n)return kg(n,t)}var lz=/^[\s\u001c-\u001f\u0085]*$/;function Dd(e){return[...e.filter(t=>typeof t=="string"&&!lz.test(t)),...e]}function R(e,t=120){for(let n of e){let r=O(n,t);if(r!==void 0)return r}}function Dt(e,t){if(e.length<=t)return e;let n=e.slice(0,t-1);/[\uD800-\uDBFF]$/.test(n)&&(n=n.slice(0,-1));let r=n.search(/\s\S*$/);return`${(r>t/2?n.slice(0,r):n).replace(/[\s,;:.–—-]+$/,"")}\u2026`}function Ye(e,t=120){let n=R(e,1/0);return n===void 0?void 0:Dt(n,t)}function ne(e){return e.find(t=>Array.isArray(t))}function ma(e){if(US.includes(e))return e}function jS(e){return typeof e=="string"&&/^[0-9a-f]{8}$/.test(e)?e:void 0}function PS(e){if(!(typeof e!="number"||!Number.isInteger(e)||e<1||e>9999))return e}function cu(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="left"||t==="center"||t==="right"?t:void 0}function bi(e){if(typeof e=="string"&&/^[a-z][a-z0-9_-]{0,23}$/.test(e))return e}function De(e){if(typeof e=="string"&&/^https:\/\//.test(e))return e}function uu(e,t,n){if(e==null)return;let r=De(e);return r||t.at(n).drop(`${n} must be an https link; left out`),r}var sz=/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::\d{1,5})?(?:[/?#]|$)/i;function XS(e){if(typeof e!="string")return;let t=e.trim();if(/^https:\/\//i.test(t)||sz.test(t))return t}function B(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}var Hs=class e{path;dropped;constructor(t="",n=[]){this.path=t,this.dropped=n}at(t){let n=this.path?`${this.path}.${t}`:String(t);return new e(n,this.dropped)}drop(t){return this.dropped.push({path:this.path,why:t}),null}};function F(e,t,n,r){return e.length>t&&n.drop(`kept the first ${t} ${r} of ${e.length}`),e.slice(0,t)}function en(e,t=120){return P(e)!==null?String(e):O(e,t)}function ga(e,t=120){for(let n of e){let r=en(n,t);if(r!==void 0)return r}}var cz=/@\w[\w-]*:|@(?:diff|staged)\b/,Nn="a button's message can't start with / @ or ! or carry @-references";function Ze(e){if(typeof e!="string")return!1;let t=e.replace(/[\p{Cf}\p{Cc}]/gu,n=>n===`
`||n==="	"?n:"").trim();return/^[/@!]/.test(t)||cz.test(t)}var Sg=()=>{},ye=(0,YS.createContext)({send:async()=>"nowhere",fill:Sg}),FS=120,xa={sent:"Sent to chat.",drafted:"In the composer \u2014 press Send.",blocked:"Blocked from sending \u2014 in the composer \u2014 press Send.",failed:"Send failed \u2014 nothing was sent or kept.",closed:"Not sent \u2014 open this board's chat to answer.",nowhere:"No chat here.",unknown:"Delivery unconfirmed \u2014 check this board's chat and composer before retrying."};var Hd=S(Q(),1),ce=(0,Hd.createContext)({externalResources:!0,trackerManagement:!0,chatActions:!0,completeDraftedForms:!0});function Ct(){let{remoteImages:e,externalResources:t}=(0,Hd.useContext)(ce);return e??t}var qS=S(E(),1),uz={mail:'<path d="M4 6h16v12H4z"/><path d="m4 7 8 6 8-6"/>',rupee:'<path d="M7 5h10M7 9h10M13 19 8 13h2a4 4 0 0 0 0-8"/>',bell:'<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 2"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',note:'<path d="M6 4h9l4 4v12H6z"/><path d="M14 4v5h5M9 13h7M9 17h5"/>',globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.5 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.5-3.5-8.5s1-6 3.5-8.5z"/>',chart:'<path d="M4 19h16"/><path d="m5 15 4-5 4 3 6-7"/>',photo:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m4 17 5-4 4 3 3-2 4 3"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',chat:'<path d="M20 12a8 8 0 0 1-11.5 7.2L4 20l1-4.2A8 8 0 1 1 20 12z"/>',brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',moon:'<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z"/>',sunset:'<path d="M4 18h16M7 14a5 5 0 0 1 10 0M12 4v3M4.9 8.9l1.4 1.4M19.1 8.9l-1.4 1.4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',plane:'<path d="M10.5 13.5 3 11l1.5-1.5 7.5 1L16 6.5a2 2 0 0 1 3 3L15 13.5l1 7.5L14.5 22.5 12 15z"/>',bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.6"/>',food:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',walk:'<circle cx="13" cy="4.5" r="1.8"/><path d="M10 21l2-6 2.5 2V21M9 12l2-4 3 1 2 3M11 8l-2 5"/>',pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8M9.5 17h5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',star:'<path d="m12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 16.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/>',leaf:'<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7"/>',flame:'<path d="M12 21a6 6 0 0 0 6-6c0-4-3-6-4-10-2 2-3 4-3 6-1-1-1.5-2-1.5-3C7 10 6 12.5 6 15a6 6 0 0 0 6 6z"/>',ticket:'<path d="M4 8a2 2 0 0 0 0 4v4h16v-4a2 2 0 0 1 0-4V4H4zM14 4v16" transform="translate(0 2) scale(1 .9)"/>',info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8v.01"/>',alert:'<path d="M12 4.5 21 19.5H3z"/><path d="M12 10.5v4M12 17v.01"/>'};function Ae({name:e,size:t=16,stroke:n=2}){return(0,qS.jsx)("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:n,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",dangerouslySetInnerHTML:{__html:uz[e]}})}var Kr=S(E(),1);function KS({items:e}){let{send:t}=(0,hu.useContext)(ye),{chatActions:n}=(0,hu.useContext)(ce);return(0,Kr.jsx)("div",{className:"hb-actions",children:e.map((r,a)=>(0,Kr.jsxs)("button",{type:"button",className:"hb-pill",title:n?r.run:"No chat here.",disabled:!n,onClick:n?()=>t(r.run):void 0,children:[(0,Kr.jsx)(Ae,{name:"spark",size:14,stroke:2.2}),r.label]},a))})}function GS({label:e,run:t,url:n}){let{send:r}=(0,hu.useContext)(ye),{externalResources:a,chatActions:o}=(0,hu.useContext)(ce);return t?(0,Kr.jsx)("div",{className:"hb-actions",children:(0,Kr.jsxs)("button",{type:"button",className:"hb-pill",title:o?t:"No chat here.",disabled:!o,onClick:o?()=>r(t):void 0,children:[(0,Kr.jsx)(Ae,{name:"spark",size:14,stroke:2.2}),e]})}):(0,Kr.jsx)("div",{className:"hb-actions",children:a?(0,Kr.jsxs)("a",{className:"hb-pill",href:n,target:"_blank",rel:"noreferrer",children:[(0,Kr.jsx)(Ae,{name:"globe",size:14,stroke:2.2}),e]}):(0,Kr.jsxs)("span",{role:"note",children:[e," (link unavailable)"]})})}var hz=3;function VS(e,t){let n=ne([e.items,e.buttons]);if(!n)return t.drop("actions needs items");let r=[];return n.forEach((a,o)=>{let i=R([a?.label,a?.text],40),l=R([a?.run,a?.ask,a?.message],300);if(!i||!l){t.at("items").at(o).drop("button needs a label and a run message");return}if(Ze(l)){t.at("items").at(o).drop(Nn);return}r.push({label:i,run:l})}),r.length?{type:"actions",items:F(r,hz,t,"buttons")}:t.drop("actions has no usable button")}function WS(e,t){let n=R([e.label,e.text],40);if(!n)return t.drop("button needs a label");let r=R([e.run,e.ask,e.message],300),a=De(e.url);return!r&&!a?t.drop("button needs run or an https url"):Ze(r)?t.drop(Nn):B({type:"button",label:n,run:r,url:a})}var jd=S(Q(),1);function $d(){return typeof navigator<"u"&&navigator.language?navigator.language:"en-US"}function ZS(){return/-IN$/.test($d())}function Tg(e,t){return e.toLocaleString("en-IN",{maximumFractionDigits:t})}function Id(e,t="%"){if(e==null||!isFinite(e))return"";let n=Math.abs(e).toFixed(1),r=t==="pt"?" pt":"%";return e>0?`\u25B2 ${n}${r}`:e<0?`\u25BC ${n}${r}`:`${n}${r}`}var dz=/^([$₹€£¥])(Cr|K|M|B)?$/,pz=/^([$₹€£¥])(\s?\p{L}[\p{L} .]{0,11})$/u;function Pa(e,t){let n=dz.exec(t??""),r=n??pz.exec(t??"");if(!r)return null;let[,a,o=""]=r,i=Math.abs(e),l=i>=1e3?0:n?o?1:2:i>=100?1:2,s=a==="\u20B9"?Tg(i,l):Yt(i,{digits:l});return`${e<0?"-":""}${a}${s}${o==="Cr"?" Cr":o}`}function Yt(e,{digits:t}={}){let n=Math.abs(e);return t===void 0&&(t=n>=1e3?0:n>=100?1:2),e.toLocaleString($d(),{maximumFractionDigits:t})}function mi(e,t=$d()){return new Intl.NumberFormat(t,{notation:"compact",maximumSignificantDigits:3}).format(e)}function Ud(e,t=1){return`${Yt(e,{digits:t})}%`}function He(e,t){let n=Pa(e,t);if(n!==null)return n;let r=Yt(e);if(t==="%")return`${r}%`;if(!t)return r;let a=/^[a-z]{3,}s$/i.test(t);return e===1&&a?`${r} ${t.slice(0,-1)}`:`${r} ${t}`}var du=S(E(),1);function de({text:e}){let t=[],n=/\*\*(.+?)\*\*/g,r=0;for(let a of e.matchAll(n))a.index>r&&t.push(e.slice(r,a.index)),t.push((0,du.jsx)("strong",{children:a[1]},a.index)),r=a.index+a[0].length;return r<e.length&&t.push(e.slice(r)),(0,du.jsx)(du.Fragment,{children:t})}var bt=S(E(),1);function QS({text:e}){return(0,bt.jsx)("div",{className:"hb-heading",children:(0,bt.jsx)(de,{text:e})})}function JS({text:e}){return(0,bt.jsx)("div",{className:"hb-text",children:(0,bt.jsx)(de,{text:e})})}function eT(){return(0,bt.jsx)("div",{className:"hb-divider",role:"separator"})}function tT({text:e,tone:t}){return(0,bt.jsx)("div",{className:"hb-badge",children:(0,bt.jsx)("span",{className:`hb-chip hb-chip-${t??"plain"}`,children:e})})}function Pd({text:e,url:t}){let{externalResources:n}=(0,jd.useContext)(ce);return n?(0,bt.jsx)("div",{className:"hb-link",children:(0,bt.jsxs)("a",{href:t,target:"_blank",rel:"noreferrer",children:[(0,bt.jsx)(Ae,{name:"globe",size:14,stroke:2.2}),e]})}):(0,bt.jsxs)("div",{className:"hb-text",role:"note",children:[e," (link unavailable)"]})}function nT({url:e,caption:t}){let n=Ct(),[r,a]=(0,jd.useState)(!1);return n?r?null:(0,bt.jsxs)("figure",{className:"hb-image",children:[(0,bt.jsx)("img",{src:e,alt:t??"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>a(!0)}),t&&(0,bt.jsx)("figcaption",{children:t})]}):(0,bt.jsxs)("div",{className:"hb-text",role:"note",children:[t&&(0,bt.jsx)("div",{children:t}),"Image unavailable in this view."]})}function fz(e,t,n){if(e===null)return"no data";if(t===100&&!n)return`${e}%`;let r=Pa(e,n);if(r!==null)return`${r} / ${Pa(t,n)}`;let a=`${Yt(e,{digits:3})} / ${Yt(t,{digits:3})}`;return n?`${a} ${n}`:a}function Xd({label:e,value:t,max:n,unit:r}){let a=t===null?0:Math.max(0,Math.min(1,t/n));return(0,bt.jsxs)("div",{className:"hb-card hb-bar",children:[(0,bt.jsxs)("div",{className:"hb-bar-head",children:[(0,bt.jsx)("span",{className:"hb-bar-label",children:e}),(0,bt.jsx)("span",{className:"hb-bar-amount",children:fz(t,n,r)})]}),(0,bt.jsx)("div",{className:"hb-bar-track",children:(0,bt.jsx)("span",{className:"hb-bar-fill",style:{width:`${a*100}%`}})})]})}function rT(e,t){let n=R([e.text,e.title],80);return n?{type:"heading",text:n}:t.drop("heading needs text")}function aT(e,t){let n=Ye([e.text,e.content,e.body],600);return n?{type:"text",text:n}:t.drop("text needs text")}function oT(){return{type:"divider"}}function bz(e){let t=typeof e=="string"?e.toLowerCase():"";if(["good","success","positive","ok"].includes(t))return"good";if(["warn","warning","bad","negative","danger"].includes(t))return"warn"}function iT(e,t){let n=Ye([e.text,e.label],40);return n?B({type:"badge",text:n,tone:bz(e.tone)}):t.drop("badge needs text")}function lT(e,t){let n=De(e.url)??De(e.href);return n?{type:"link",text:R([e.text,e.label,e.title],80)??mz(n),url:n}:t.drop("link needs an https url")}function mz(e){try{return new URL(e).hostname.replace(/^www\./,"")}catch{return e}}function sT(e,t){let n=De(e.url)??De(e.src)??De(e.image);return n?B({type:"image",url:n,caption:R([e.caption,e.alt,e.title],80)}):t.drop("image needs an https url")}function Yd(e,t){let n=R([e.label,e.title],40);if(!n)return t.drop("bar needs a label");let r=P(e.value);if(r===null&&e.value!==null)return t.drop("bar needs a numeric value");let a=P(e.max)??P(e.goal)??P(e.total)??100;return a<=0&&(a=100),B({type:"bar",label:n,value:r,max:a,unit:O(e.unit,12)})}var lx=S(Q(),1);var An=S(Q(),1);var gz=/^\d+(?:\.[A-Za-z_]+(?:\.\d+)*)*$/;function Ng(e){return Array.isArray(e)?e.some(Ng):e===null||typeof e!="object"?!1:typeof e.type=="string"?!0:Object.values(e).some(Ng)}function Ag(e,t){if(!t&&Ng(e))return"\u25C7";if(e===null||typeof e!="object")return JSON.stringify(e)??"null";if(Array.isArray(e))return`[${e.map(o=>Ag(o,!1)).join(",")}]`;let n=e,r=typeof n.type=="string"&&typeof n.path=="string"&&gz.test(n.path);return`{${Object.keys(n).filter(o=>!(r&&o==="path")).sort().map(o=>`${JSON.stringify(o)}:${Ag(n[o],!1)}`).join(",")}}`}function Mg(e){let t=Ag(e,!0),n=2166136261;for(let r=0;r<t.length;r++)n^=t.charCodeAt(r),n=Math.imul(n,16777619)>>>0;return n.toString(16)}var xz=0,yz=e=>`${Mg(e)}:~${xz+=1}`,vz=new WeakMap,wz=new WeakMap;function Fd(e,t){vz.set(e,t)}function Eg(e){return wz.get(e)}function cT(e){return yz(e)}function Cg(e){return`k:${e}`}var cl=new Map,kz=new Set;var Og=new Map,Rg=new Map,zg=new Map,Sz=150;function Tz(e){let t=e?.state;return t&&typeof t=="object"&&!Array.isArray(t)?{...t}:{}}function Bg(e,t){if(e===t)return!0;if(e===null||t===null||typeof e!="object"||typeof t!="object"||Array.isArray(e)!==Array.isArray(t))return!1;let n=e,r=t,a=Object.keys(n);return a.length===Object.keys(r).length&&a.every(o=>Object.prototype.hasOwnProperty.call(r,o)&&Bg(n[o],r[o]))}async function Nz(e,t,n,r){await e(`/blocks/${t}/state`,{method:"PUT",body:{state:r}}),n.confirmed={...r};for(let a of n.failedEdits.keys())Object.prototype.hasOwnProperty.call(r,a)&&n.failedEdits.delete(a)}function Lg(e,t){let n=cl.get(t);if(n&&!n.released)return n.loaded;let r={state:{},confirmed:{},failedEdits:n?.failedEdits??new Map,loaded:Promise.resolve({}),saving:n?.saving??Promise.resolve(),ready:!1,released:!1},a=()=>e(`/blocks/${t}/state`),o=n?n.saving.then(a):a();return r.loaded=o.then(i=>{let l=Tz(i);r.confirmed=l,Object.assign(r.state,l);for(let[s,c]of r.failedEdits){let u=l[s];Bg(u,c.value)||!Bg(u,c.previous)?cl.get(t)===r&&!r.released&&r.failedEdits.delete(s):r.state[s]=c.value}return r.ready=!0,r.state},()=>(cl.get(t)===r&&(r.failedEdits.size>0?r.released=!0:cl.delete(t)),{})),cl.set(t,r),r.loaded}function Az(e){let t=cl.get(e);return t!==void 0&&t.ready?t.state:null}async function uT(e,t,n,r){let a=Lg(e,t),o=cl.get(t);if(!o)return;let i=()=>{if(o.ready)return o.state[n]=r,{...o.state}},l=o.ready?Promise.resolve(i()):a.then(i);o.saving=o.saving.then(async()=>{let s=await l;if(s!==void 0)try{await Nz(e,t,o,s)}catch{o.failedEdits.set(n,{value:r,previous:o.confirmed[n]})}}).then(()=>{},()=>{}),await o.saving}function hT(e){return kz.has(e)}function dT(e,t){return e[t]}function qd(e,t){let n=`${e}\0${t}`;return Og.has(n)?{value:Og.get(n)}:void 0}function _g(e,t,n,r,a,o){n!==null&&Og.set(`${t}\0${n}`,a);let i=Az(t);if(i!==null&&o!=="never"&&(i[r]=a),!e||o==="never")return;if(o==="now"){uT(e,t,r,a);return}let l=`${t}\0${r}`;Rg.set(l,{rest:e,value:a}),zg.has(l)||zg.set(l,setTimeout(()=>{zg.delete(l);let s=Rg.get(l);if(s!==void 0){Rg.delete(l);let c=l.indexOf("\0");uT(s.rest,l.slice(0,c),l.slice(c+1),s.value)}},Sz))}function pT(e,t){return e.includes(t)?e.filter(n=>n!==t):[...e,t].sort((n,r)=>n-r)}function fT(e,t){if(!Array.isArray(e))return null;let n=new Set;for(let r of e)Number.isInteger(r)&&r>=0&&r<t&&n.add(r);return[...n].sort((r,a)=>r-a)}var hr=(0,An.createContext)(null),gi=(0,An.createContext)(null),Xa=(0,An.createContext)(""),ko=(0,An.createContext)(null);function Dn(e){let{rest:t,blockId:n}=(0,An.useContext)(ye),r=(0,An.useContext)(hr),a=(0,An.useContext)(gi),o=(0,An.useContext)(ko),i=(0,An.useContext)(Xa),l=r===null?null:JSON.stringify([i,r,e.field??""]),s=n!==void 0&&r!==null&&hT(n),c=r===null?null:`${r}${e.field??""}`,u=`${e.path??""}${e.field??""}`,d=e.door==="identity",h=e.standaloneDurable===!0&&!d&&e.path!==void 0&&e.path.length>0?u:null,p=(d||s)&&c!==null,b=p&&c!==null?Cg(c):u,x=(0,An.useRef)(!1),[y,f]=(0,An.useState)(()=>{if(a!==null)return l===null?e.initial():a.has(l)?e.revive(a.get(l))??e.initial():h!==null&&o!==null?e.revive(o.read(h))??e.initial():e.initial();if(n===void 0||c===null||!p)return e.initial();let m=qd(n,c);return m===void 0?e.initial():e.revive(m.value)??e.initial()});return(0,An.useEffect)(()=>{if(a!==null||!t||n===void 0||d&&c===null)return;let m=!0;return Lg(t,n).then(v=>{if(!m||x.current||(e.skip?.()??!1))return;let w=dT(v,b);if(w===void 0)return;let k=e.revive(w);k!==null&&(f(k),c!==null&&_g(void 0,n,c,b,e.stored(k),"never"))}),()=>{m=!1}},[t,n,b,s,a]),[y,(m,v=!0)=>{if(v&&(x.current=!0),f(m),a!==null){if(v&&l!==null){let k=e.stored(m);a.set(l,k),h!==null&&o!==null&&o.edit(h,k)}return}if(n===void 0||!v||d&&c===null)return;let w=t?e.door==="always"?"now":"coalesce":"never";_g(t,n,c,b,e.stored(m),w)}]}var Mz=["line","bar","area","stacked","hbar","combo","pie","donut","scatter","waterfall","histogram","range","gauge","bullet","funnel","pareto","radar","control","bubble","box","treemap"],Ez={doughnut:"donut",stackedbar:"stacked",horizontalbar:"hbar",barh:"hbar",hist:"histogram",rangebar:"range",floatingbar:"range",dial:"gauge",speedometer:"gauge",bulletgraph:"bullet",heatmap:"treemap"};function fu(e){if(typeof e!="string")return"line";let t=e.toLowerCase().replace(/[\s_-]/g,""),n=Mz.find(r=>r===t);return n||(Ez[t]??"line")}function Wd(e){return e==="stacked"||e==="area"?6:e==="scatter"||e==="bullet"||e==="bubble"?2:e==="box"?8:e==="waterfall"||e==="histogram"||e==="range"||e==="funnel"||e==="pareto"||e==="control"||e==="treemap"||e==="gauge"?1:3}function gT(e,t,n,r,a){return e!=="combo"||t===0?!1:r==="right"?!0:n!==void 0&&n!==a}var Dg="(jan(uary)?|feb(ruary)?|mar(ch)?|apr(il)?|may|june?|july?|aug(ust)?|sep(t(ember)?)?|oct(ober)?|nov(ember)?|dec(ember)?)\\.?",pu="('?\\d{2}|\\d{4})",Gd=`(fy\\s*)?${pu}([-/]\\d{2,4})?`,Cz=["-?\\d+(\\.\\d+)?",`${Dg}(\\s*[-'\u2019/]?\\s*${pu})?`,`\\d{1,2}\\s+${Dg}(,?\\s+${pu})?`,`${Dg}\\s+\\d{1,2}(,?\\s+\\d{4})?`,`q[1-4](\\s*[-'\u2019]?\\s*${Gd})?`,`${Gd}\\s*-?\\s*q[1-4]`,`fy\\s*${pu}([-/]\\d{2,4})?`,"\\d{4}-\\d{2}(-\\d{2}([t ].*)?)?","\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}","(year|yr|month|week|wk|day|hour|hr)s?\\s*\\d+"].map(e=>new RegExp(`^${e}$`,"i"));function xT(e){let t=String(e).trim();return Cz.some(n=>n.test(t))}var Rz=["(mon|tues?|wed(nes)?|thu(rs?)?|fri|sat(ur)?|sun)(day)?","\\d{1,2}(:\\d{2})?\\s*(am|pm)","\\d{1,2}:\\d{2}",`h[12](\\s*[-'\u2019]?\\s*${Gd})?`,`${Gd}\\s*-?\\s*h[12]`,`(fy\\s*)?${pu}\\s*[efp]`,"\\d{4}s","w\\d{1,2}","yesterday|today|tomorrow|now"].map(e=>new RegExp(`^(${e})$`,"i"));function yT(e){let t=String(e).trim();return xT(t)||Rz.some(n=>n.test(t))}function ul(e){if(e.type!=="bar")return e.type;let{x:t}=e;return t.every(xT)?"bar":t.some(r=>String(r).length>12)||t.length>=2&&t.length<=3||e.series.length===1&&t.length>=9?"hbar":"bar"}function Is(e){let t=ul(e),n=[e.title?.trim()||e.series[0].name||"Chart",`${t} chart`],r=t!=="pie"&&t!=="donut"&&t!=="hbar";e.xLabel&&(r||t==="hbar")&&n.push(`${e.xLabel}${r?" along the bottom":" along the bars"}`),e.yLabel&&r&&n.push(`${e.yLabel} up the side`);let a=e.series[0].unit??e.unit,o=e.series[0].data.filter(l=>l!==null);if(o.length&&t!=="pie"&&t!=="donut"){let l=Hg(e.series[0].data),s=l===null?"":`, ${l>=0?"up":"down"} ${Math.abs(l).toFixed(1)}%`;n.push(`${z(o[0],a)} to ${z(o[o.length-1],a)}${s}`)}let i=Oz(e);return i.length&&n.push(i.length<=4?`${i.join(", ")} no data`:`${i.length} of ${e.x.length} labels with no data`),e.caveat&&n.push(e.caveat),n.join(". ")}function Hg(e){let t=e.filter(n=>n!==null);return t.length<2||t[0]===0?null:(t[t.length-1]-t[0])/Math.abs(t[0])*100}var bT=8;function vT(e,t){let n=[];if(t.forEach((l,s)=>{l!==null&&l>0&&s<e.length&&n.push({label:e[s],value:l})}),n.length<=bT)return{x:n.map(l=>l.label),data:n.map(l=>l.value)};let r=[...n].sort((l,s)=>s.value-l.value),a=new Set(r.slice(0,bT-1)),o=n.filter(l=>a.has(l)),i=0;for(let l of n)a.has(l)||(i+=l.value);return{x:[...o.map(l=>l.label),"Other"],data:[...o.map(l=>l.value),i]}}function wT(e,t){let n=new Array(t).fill(0),r=new Array(t).fill(0);return e.map(a=>{let o=[];for(let i=0;i<t;i++){let l=a.data[i]??null;l===null?o.push(null):l>=0?(o.push({from:n[i],to:n[i]+l}),n[i]+=l):(o.push({from:r[i],to:r[i]+l}),r[i]+=l)}return o})}function kT(e,t){let n=null;for(let r of e){let a=r.data[t]??null;a!==null&&(n=(n??0)+a)}return n}function bu(e){let t=[];return e.forEach((n,r)=>{for(let a of n.points??[])Vd(a.x)===null||Vd(a.y)===null||t.push({series:r,point:a,x:a.x,y:a.y})}),t.sort((n,r)=>n.x-r.x||n.y-r.y||n.series-r.series)}var Vd=e=>typeof e=="number"&&isFinite(e)?e:null,$g=e=>typeof e=="number"||typeof e=="string"&&e.trim()!==""&&isFinite(Number(e));function Ig(e){let t=e.x.length>0&&e.x.every($g);return e.x.map((n,r)=>e.labels?.[r]||(t?void 0:String(n))||void 0)}function Zd(e){return e.type==="scatter"?(e.series[0]?.points??[]).flatMap(t=>t.label?[t.label]:[]):e.type==="bubble"?Ig(e).map((t,n)=>t??`Point ${n+1}`):e.x.map(String)}function Qd(e){let t=0,n=!1,r=!1;return e.map(a=>{if(n)return null;if(a.total===!0){let l=Vd(a.value);return!r&&l!==null&&(t=l),{label:a.label,from:0,to:t,total:!0}}let o=Vd(a.value);if(o===null)return n=!0,null;let i={label:a.label,from:t,to:t+o,total:!1};return t+=o,r=!0,i})}var zz=/^(.+?)\s+(?:against|by|vs\.?)\s+(.+)$/i;function mu(e){let t=typeof e=="string"?zz.exec(e.trim()):null;if(!t)return{};let n=mT(t[1]),r=mT(t[2]);return r&&n?{x:r,y:n}:{}}function mT(e){return e.trim().toLowerCase().replace(/[\s:,.?!]+$/,"")||void 0}function $s(e,t){if(!e.length)return{min:0,max:1};let n=Math.min(...e),r=Math.max(...e);t&&(n=Math.min(0,n));let a=(r-n||Math.abs(r)||1)*.08;return{min:t&&n>=0?0:n-a,max:r+a}}function Ce(e){return`var(--hb-chart-${e%8+1})`}function Jd(e){let t=e*100;return t<10?`${+t.toFixed(1)}%`:`${Math.round(t)}%`}function Ug(e,t){let n=e.filter(a=>a!==null),r=n.reduce((a,o)=>a+o,0);if(!(n.some(a=>a<0)||r<=0))return`${Jd(t/r)} of total`}function cn(e,t){return e[t].name??(e.length===1?"Value":`Series ${t+1}`)}function Oz(e){return e.x.filter((t,n)=>e.series.every(r=>r.data[n]===null||r.data[n]===void 0)).map(String)}function ep(e,t){if(e.type==="scatter"){let i=bu(e.series);return{left:$s(i.map(l=>l.y),!1),right:null,x:$s(i.map(l=>l.x),!1)}}if(t){let i=t.flat().flatMap(l=>l===null?[]:[l.from,l.to]);return{left:$s(i,!0),right:null}}if(e.type==="range"){let i=e.series.flatMap(l=>(l.span??[]).flatMap(s=>s?Kd([s.low,s.high,s.now]):[]));return{left:$s(i.length?i:Kd(e.series[0].data),!1),right:null}}let n=e.series.filter(i=>!i.right).flatMap(i=>Kd(i.data)),r=e.series.filter(i=>i.right).flatMap(i=>Kd(i.data)),a=e.type==="bar"||e.type==="combo"||e.type==="histogram",o=r.length?$s(r,!1):null;return{left:$s(n,a),right:o}}function jg(e){let t=0,n=-1,r=-1;return e.forEach((a,o)=>{a!==null&&(t+=a,a>r&&(r=a,n=o))}),{total:t,tallest:n}}function Kd(e){return e.filter(t=>t!==null)}var gu=1e5,ST=12;function z(e,t,{full:n=!1,digits:r}={}){let a=(t?.length??0)>1?Pa(e,t):null;if(a!==null)return a;if(t==="%")return Ud(e,r);let o=Math.abs(e),i=t==="\u20B9"||t==="INR",l=i?"\u20B9":t&&/^[$€£¥]$/.test(t)?t:"",s=!n&&o>=gu,c=r??(o>=1e3?0:2),u=s?mi(o,i||ZS()?"en-IN":void 0):i?Tg(o,c):Yt(o,{digits:c}),d=`${e<0?"-":""}${l}${u}`;return l||!t||t==="pts"||t.length>ST?d:`${d} ${t}`}function tp(e,t,n){if(!(n>0)||n>=.01)return z(e,t);if(Math.abs(e)>0&&n<1e-9){let a=e.toExponential(2).replace(/\.?0+e/,"e");return t==="%"?`${a}%`:t&&/^[$€£¥]$/.test(t)?`${t}${a}`:t&&t!=="pts"&&t.length<=ST?`${a} ${t}`:a}let r=Math.min(10,Math.max(2,Math.ceil(-Math.log10(n))+1));return z(e,t,{digits:r})}function xu(e,t,n,{full:r=!1}={}){if(e===null||t===null){let a=e??t;return a===null?"\u2013":z(a,n,{full:r})}return`${z(e,n,{full:r})}\u2013${z(t,n,{full:r})}`}var MT={min:[1,10],max:[1,10],round:[1,2],abs:[1,1],if:[3,3],emi:[3,3],sip:[3,3],pct:[2,2],prepay_years:[4,4],prepay_interest:[4,4],balance:[4,4],principal_paid:[4,4],interest_paid:[4,4],sip_value:[3,3]};function xi(e){return Object.hasOwn(MT,e)}var np=/\s*(?:((?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([A-Za-z_][A-Za-z0-9_]*)|(<=|>=|==|!=|[-+*/^(),<>]))/iy;function Bz(e){if(e.length>300)throw new Error("formula too long");let t=[];for(np.lastIndex=0;np.lastIndex<e.length;){let n=np.lastIndex;if(/^\s*$/.test(e.slice(n)))break;let r=np.exec(e);if(!r)throw new Error(`can't read "${e.slice(n).trim().slice(0,12)}"`);t.push(r[1]??r[2]??r[3])}return t}function Fa(e){let t=Bz(e),n=0,r=0,a=()=>t[n],o=b=>{let x=t[n];if(b!==void 0&&x!==b)throw new Error(`expected ${b}`);return n+=1,x},i=()=>{if(r+=1,r>30)throw new Error("formula nests too deep")};function l(){let b=s();return["<","<=",">",">=","==","!="].includes(a())?{kind:"binary",op:o(),left:b,right:s()}:b}function s(){let b=c();for(;a()==="+"||a()==="-";)b={kind:"binary",op:o(),left:b,right:c()};return b}function c(){let b=u();for(;a()==="*"||a()==="/";)b={kind:"binary",op:o(),left:b,right:u()};return b}function u(){i();let b;return a()==="-"?(o(),b={kind:"negate",arg:u()}):a()==="+"?(o(),b=u()):b=d(),r-=1,b}function d(){let b=h();return a()==="^"?(o(),{kind:"binary",op:"^",left:b,right:u()}):b}function h(){let b=o();if(b===void 0)throw new Error("formula ends too soon");if(/^[\d.]/.test(b))return{kind:"number",value:Number(b)};if(b==="("){let g=l();return o(")"),g}if(!/^[A-Za-z_]/.test(b))throw new Error(`unexpected "${b}"`);if(a()!=="(")return{kind:"name",name:b};if(!xi(b))throw new Error(`unknown helper ${b}()`);o("(");let x=[l()];for(;a()===",";)o(),x.push(l());o(")");let[y,f]=MT[b];if(x.length<y||x.length>f)throw new Error(`${b}() takes ${y===f?y:`${y}-${f}`} values`);return{kind:"call",fn:b,args:x}}let p=l();if(n<t.length)throw new Error(`unexpected "${t[n]}"`);return p}function Ya(e,t=new Set){return e.kind==="name"&&t.add(e.name),e.kind==="negate"&&Ya(e.arg,t),e.kind==="binary"&&(Ya(e.left,t),Ya(e.right,t)),e.kind==="call"&&e.args.forEach(n=>Ya(n,t)),[...t]}function rp(e){return{left:e}}function ET(e,t=1){if(e&&(e.left-=t,e.left<0))throw new Error("too much work")}function hl(e,t,n){try{let r=typeof e=="string"?Fa(e):e,a=CT(r,t,n);return Number.isFinite(a)?a:null}catch{return null}}function CT(e,t,n){ET(n);let r=a=>CT(a,t,n);switch(e.kind){case"number":return e.value;case"name":{let a=t.get(e.name);if(a===void 0)throw new Error(`unknown name ${e.name}`);return a}case"negate":return-r(e.arg);case"binary":return Lz(e.op,r(e.left),r(e.right));case"call":return e.fn==="if"?r(e.args[0])!==0?r(e.args[1]):r(e.args[2]):_z(e.fn,e.args.map(r),n)}}function Lz(e,t,n){return e==="+"?t+n:e==="-"?t-n:e==="*"?t*n:e==="/"?RT(t,n):e==="^"?t**n:{"<":t<n,"<=":t<=n,">":t>n,">=":t>=n,"==":t===n,"!=":t!==n}[e]?1:0}function RT(e,t){if(t===0)throw new Error("division by zero");return e/t}function _z(e,t,n){switch(e){case"min":return Math.min(...t);case"max":return Math.max(...t);case"abs":return Math.abs(t[0]);case"round":return Dz(t[0],t[1]??0);case"pct":return RT(t[0],t[1])*100;case"emi":return ap(t[0],t[1],t[2]);case"sip":return NT(t[0],t[1],t[2]);case"prepay_years":return AT(t[0],t[1],t[2],t[3],n).months/12;case"prepay_interest":return AT(t[0],t[1],t[2],t[3],n).interest;case"balance":return zT(t[0],t[1],t[2],t[3]);case"principal_paid":return OT(t[0],t[1],t[2],t[3]);case"interest_paid":return Hz(t[0],t[1],t[2],t[3]);case"sip_value":return NT(t[0],t[1],t[2])}throw new Error(`unknown helper ${e}()`)}function Dz(e,t){let n=10**Math.round(t);return Math.round(e*n)/n}var TT=100;function Pg(e){if(!(e<=TT))throw new Error(`a loan term is at most ${TT} years`);return e*12}function ap(e,t,n){let r=Pg(n);if(r<=0)throw new Error("emi needs a term");let a=t/12/100;if(a===0)return e/r;let o=(1+a)**r;return e*a*o/(o-1)}function NT(e,t,n){let r=n*12,a=t/12/100;return a===0?e*r:e*((1+a)**r-1)/a*(1+a)}function zT(e,t,n,r){let a=Pg(n);if(a<=0)throw new Error("balance needs a term");let o=r*12;if(o<=0)return e;if(o>=a)return 0;let i=t/12/100;if(i===0)return e*(1-o/a);let l=(1+i)**o;return Math.max(0,e*l-ap(e,t,n)*(l-1)/i)}function OT(e,t,n,r){return e-zT(e,t,n,r)}function Hz(e,t,n,r){let a=Math.min(Math.max(r*12,0),n*12);return ap(e,t,n)*a-OT(e,t,n,r)}function AT(e,t,n,r,a){if(r<0)throw new Error("the yearly extra can't be negative");let o=ap(e,t,n),i=t/12/100,l=Math.ceil(Pg(n)),s=e,c=0,u=0;for(;s>.005&&u<l;){ET(a),u+=1;let d=s*i;c+=d,s=Math.max(0,s+d-o),u%12===0&&(s=Math.max(0,s-r))}return{months:u,interest:c}}var Xg=200,$z=3,Fg=1e6,Iz=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function BT(e,t,n){if(!e||typeof e!="object"||Array.isArray(e))return n.drop("chart must be an object")??void 0;let r=e.x&&typeof e.x=="object"?e.x:{},a=O(r.name,24),o=!a||!Iz.test(a)?'x needs a name like "y"':t.includes(a)?`x name "${a}" is an input's id`:xi(a)?`x name "${a}" is a helper's name`:null;if(o)return n.drop(o)??void 0;let i=Yg(r.from)??0,l=Yg(r.to),s=Yg(r.step)??1;if(l===null)return n.drop("x needs from, to and step (numbers or formulas)")??void 0;let c=[];if((ne([e.series])??[]).forEach((d,h)=>{let p=n.at("series").at(h),b=R([d?.name,d?.label],40),x=R([d?.formula,d?.expr],300);if(!b||!x)return p.drop("series needs a name and a formula");jz(x,[...t,a],p),c.push({name:b,formula:x})}),!c.length)return n.drop("chart has no usable series")??void 0;let u=fu(e.kind);return B({kind:u==="area"||u==="bar"?u:"line",title:R([e.title],80),unit:R([e.unit],12),x:B({name:a,from:i,to:l,step:s,label:Uz(R([r.label],40),a)}),series:F(c,$z,n,"series")})}function Uz(e,t){if(!e)return;let n=`{${t}}`,r=e.match(/\{[^{}]*\}/g)??[];return(r.length===1?e.replace(r[0],n):e).split(n).map(o=>o.replace(/[{}]/g,"")).join(n).trim()||void 0}function Yg(e){return P(e)??O(e,300)??null}function jz(e,t,n){try{let r=Ya(Fa(e)).filter(a=>!t.includes(a));r.length&&n.drop(`formula uses ${r.join(", ")}, which no input has; leaves gaps`)}catch(r){n.drop(`formula can't be read (${r.message}); leaves gaps`)}}function LT(e,t){let n=rp(Fg),r=h=>typeof h=="number"?h:hl(h,t,n),a=r(e.x.from),o=r(e.x.to),i=r(e.x.step);if(a===null||o===null||i===null)return null;let l=Pz(a,o,i);if(!l.length)return null;let s=e.series.map(h=>Xz(h.formula)),c=e.series.map((h,p)=>{let b=l.map(x=>{let y=s[p];return y?hl(y,new Map(t).set(e.x.name,x),n):null});return{name:h.name,data:b,right:!1}});if(c.every(h=>h.data.every(p=>p===null)))return null;let u=h=>e.x.label?e.x.label.split(`{${e.x.name}}`).join(String(h)):String(h),d=e.kind==="area"&&c.length>1?"line":e.kind;return B({type:d,title:e.title,x:l.map(u),series:c,unit:e.unit,figure:!1,calculatorX:d==="line"?l:void 0,calculatorZeroLabel:d==="line"?u(0):void 0})}function Pz(e,t,n){if(!(n>0)||t<e)return[];let r=i=>Math.floor((t-e)/i+1e-9)+1,a=n;if(r(a)>Xg&&(a=n*Math.ceil(r(a)/Xg)),!Number.isFinite(r(a)))return[];let o=Math.min(r(a),Xg);return Array.from({length:o},(i,l)=>Math.round((e+l*a)*1e9)/1e9)}function Xz(e){try{return Fa(e)}catch{return null}}var bn=S(Q(),1);var op=S(Q(),1),un=(0,op.createContext)(!1),yi=(0,op.createContext)(null),qa=(0,op.createContext)({remoteImages:!0,openOutside:!0});function Ft(e,t=11){return e.length*t*.6}function Us(e,t,n,r){if(e<=1||t<=0)return[0];let a=Math.max(1,Math.ceil(n/t)),o=r===void 0||r<0?0:r%a,i=[];for(let l=o;l<e;l+=a)i.push(l);return i}var Yz=96,Fz=14,qz=56,Kz=1.8;function qg(e,t,n,r=!1){let a=1;r&&(a=Kz);let o=Math.min(e/Math.max(t,1),Yz*a),i=Math.min(Math.max(o*.6/n,Fz),qz*a),l=Math.min(i,o*.9/n);return{slot:o,bar:l,start:(e-o*t)/2}}function yu(e,t,n,r,a=4){let o=c=>+c.toFixed(1),i=Math.min(a,t/2,Math.abs(n-r)),l=r<n?1:-1,s=e+t;return`M${o(e)},${o(n)}V${o(r+l*i)}Q${o(e)},${o(r)} ${o(e+i)},${o(r)}H${o(s-i)}Q${o(s)},${o(r)} ${o(s)},${o(r+l*i)}V${o(n)}Z`}var Gz=12;function vi(e){let t=[],n=null;return e.forEach((r,a)=>{if(r===null){n=null;return}n||(n={from:a,pts:[]},t.push(n)),n.pts.push(r)}),t}function dl(e,t=!1){if(t)return Vz(e);if(e.length>Gz)return Wz(e);let n=r=>+r.toFixed(1);return e.map(([r,a],o)=>`${o?"L":"M"}${n(r)},${n(a)}`).join("")}function Vz(e){if(!e.length)return"";let t=r=>+r.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let r=1;r<e.length;r++)n+=`L${t(e[r][0])},${t(e[r-1][1])}L${t(e[r][0])},${t(e[r][1])}`;return n}function Wz(e){if(!e.length)return"";let t=r=>+r.toFixed(1),n=`M${t(e[0][0])},${t(e[0][1])}`;for(let r=0;r<e.length-1;r++){let a=e[r-1]??e[r],o=e[r],i=e[r+1],l=e[r+2]??i;n+=` C${t(o[0]+(i[0]-a[0])/6)},${t(o[1]+(i[1]-a[1])/6)} ${t(i[0]-(l[0]-o[0])/6)},${t(i[1]-(l[1]-o[1])/6)} ${t(i[0])},${t(i[1])}`}return n}function ip(e,t=14,n=1/0){let r=e.map((i,l)=>l).sort((i,l)=>e[i]-e[l]),a=r.map(i=>e[i]);for(let i=1;i<a.length;i++)a[i]=Math.max(a[i],a[i-1]+t);if(a.length&&a[a.length-1]>n){a[a.length-1]=n;for(let i=a.length-2;i>=0;i--)a[i]=Math.min(a[i],a[i+1]-t)}let o=new Array(e.length);return r.forEach((i,l)=>o[i]=a[l]),o}function Mn(e,t,n=3){t-e<=1e-12*Math.max(Math.abs(e),Math.abs(t))&&([e,t]=[e-1,t+1]);let r=(t-e)/n,a=10**Math.floor(Math.log10(r)),o=a*([1,2,2.5,5].find(c=>r/a<=c)??10);if(!(o>0)||!Number.isFinite(o))return e===t?[e-1,e+1]:e<0&&t>0?[e,0,t]:[e,t];let i=Math.max(Math.abs(e),Math.abs(t)),l=Math.min(21,Math.max(12,Math.ceil(Math.log10(i/o))+3)),s=[];for(let c=Math.floor(e/o);c<=Math.ceil(t/o);c++)s.push(Number((c*o).toPrecision(l)));return s}var HT=210,Zz=220,Kg=10,$T=26,IT=16,lp=8,Qz=16,Jz=14,eO=12,tO=80,_T=16,vt=8;function Gg(e){return e.type==="line"&&e.tone==="change"&&e.series.length===1}function pl(e){let t=e.find(r=>r!==null)??null,n=e.length-1;for(;n>=0&&e[n]===null;)n--;return{first:t,last:n}}function sp(e,t,n){if(!Gg(e))return Ce(t);let r=pl(e.series[0].data).first??n;return n>=r?"var(--hb-good)":"var(--hb-warn)"}var vu=(e,t)=>t.unit??e.unit;function UT(e,t,n){let r=e.x.length,a=e.type==="bar"||e.type==="stacked"||e.type==="combo"||e.type==="histogram"||e.type==="range",o=ul(e),i=o!=="hbar"&&o!=="pie"&&o!=="donut",l=i&&e.xLabel?Qz:0,s=i&&e.yLabel?Jz:0,c=(e.height??(a?HT:Zz))+l+s,u=c-$T-l,d=e.type==="line"?sO(e):[],h=nO(e),p=h.length>1?Math.abs(h[1]-h[0]):0,b=h.length?vt+Math.max(...h.map(Y=>Ft(tp(Y,e.unit,p)))):0,x=(a?4:lp)+b,y=d.length?Math.min(110,14+Math.max(...d.map(Y=>Ft(Y.text,11.5)))):0,f=t-(y||(a?4:lp)),g=f-x,m=e.type==="bar"?e.series.length:1,v=qg(g,r,m,e.roomy),w=Y=>a?x+v.start+v.slot*(Y+.5):x+(r===1?g/2:g*Y/(r-1)),k=e.type==="line"?e.calculatorX:void 0,T;if(k?.length){T=x;let Y=k.findIndex(ge=>ge>=0);Y>=0&&k[0]<=0&&(T=k[Y]===0?w(Y):w(Y-1)+(w(Y)-w(Y-1))*(-k[Y-1]/(k[Y]-k[Y-1])))}let N=a?v.slot:r>1?g/(r-1):0,C=k?k.indexOf(0):-1,A=(e.type==="bar"||e.type==="histogram")&&r*m<=eO&&e.series.every(Y=>Y.data.every(ge=>ge===null||Ft(z(ge,vu(e,Y)),11.5)<=v.slot/m)),H=Kg+(A?IT:0)+s,I=({min:Y,max:ge})=>oe=>H+(u-H)*(1-(oe-Y)/(ge-Y||1)),M=I(h.length?{min:h[0],max:h[h.length-1]}:n.left),X=n.right?I(n.right):M,ee=Y=>Y.right?X:M,W=Math.max(...e.x.map(Y=>Ft(String(Y)))),D=a?W+8:Math.max(tO,W+12),re=k!==void 0&&k.length>0&&k[0]<0&&k[k.length-1]>0,Me,V;T!==void 0&&C>=0&&N>0?Me=Us(r,N,D,C):T!==void 0&&re?(Me=Us(r,N,D).filter(Y=>Math.abs(w(Y)-T)>=D),V={x:T,text:e.calculatorZeroLabel??"0"}):Me=Us(r,N,D);let G=d.map(Y=>M(Y.value)),U=ip(G,14,u),J=d.map((Y,ge)=>({series:Y.series,at:Y.at,text:Y.text,dotY:G[ge],y:U[ge],dot:sp(e,Y.series,Y.value),ink:e.series.length===1?"var(--hb-ink)":Ce(Y.series)}));return{W:t,H:c,left:x,right:f,top:H,base:u,slotted:a,slot:v.slot,bar:v.bar,xAt:w,yAt:M,yOf:ee,xLabels:Me,valueLabels:A,ends:J,ticks:h,axisX:T,axisZero:V}}function nO(e){if(e.type==="line"&&e.series.length<2&&!e.calculatorX)return[];if(e.type!=="line"&&e.type!=="range")return[];let t=e.type==="range"?e.series.flatMap(n=>(n.span??[]).flatMap(r=>r?[r.low,r.high,r.now]:[])).filter(n=>n!==null):e.series.flatMap(n=>n.data.filter(r=>r!==null));return t.length?Mn(Math.min(...t),Math.max(...t)):[]}var rO=6,aO=14,oO=9,iO=6;function jT(e,t,n,r,a){let o=lO(e,t,n),i=r-Math.min(r,...o),l=Math.max(r,...o)-r,s=r-rO,c=r+aO;return i>l?c<=a+iO?c:s:s-oO>=0?s:c}function lO(e,t,n){let r=[];return e.forEach(([a,o],i)=>{a>=t&&a<=n&&r.push(o);let l=e[i+1];if(l)for(let s of[t,n])a<s&&l[0]>s&&r.push(o+(l[1]-o)*(s-a)/(l[0]-a))}),r}function sO(e){let t=e.series.length===1;return e.series.flatMap((n,r)=>{let a=pl(n.data).last;if(a<0)return[];let o=n.data[a],i=cn(e.series,r),l=t?z(o,vu(e,n)):i.length>_T?`${i.slice(0,_T-1)}\u2026`:i;return[{series:r,at:a,value:o,text:l}]})}function Vg(e,t,n){if(e.type==="histogram")return pO(e,t,n);if(e.type==="range")return fO(e,t,n);let r=[],a=n.base,o=0;return e.series.forEach((i,l)=>{let s=i.data[t]??null;s!==null&&(r.push({colour:sp(e,l,s),name:cn(e.series,l),value:z(s,vu(e,i),{full:!0})}),o+=Math.max(s,0),a=Math.min(a,n.yOf(i)(e.type==="stacked"||e.type==="area"?o:s)))}),{x:n.xAt(t),y:a,title:String(e.x[t]),rows:r,note:r.length?cO(e,t):"no data"}}function cO(e,t){if(e.series.length!==1||e.type!=="line")return;let n=e.series[0].data,r=n[t]??null,a=n.findIndex(i=>i!==null),o=n[a];if(!(r===null||t<=a||o===0))return`${Id((r-o)/Math.abs(o)*100)} since start`}var uO=230,hO=30;function DT(e){return Mn(e.min,e.max)}function PT(e,t,n){let r=DT(n.x??{min:0,max:1}),a=DT(n.left),o=uO,i=o-hO,l=Kg+6,s=a.length?vt+Math.max(...a.map(g=>Ft(z(g,e.unit)))):0,c=lp+s,u=t-lp,d=r[0]??0,h=r[r.length-1]??1,p=a[0]??0,b=a[a.length-1]??1,x=g=>c+(u-c)*(g-d)/(h-d||1),y=g=>i-(i-l)*(g-p)/(b-p||1),f=bu(e.series).map(g=>({...g,cx:x(g.x),cy:y(g.y)}));return{W:t,H:o,left:c,right:u,top:l,base:i,xAt:x,yAt:y,xTicks:r,yTicks:a,dots:f}}function Wg(e,t,n){let r=n.dots[t],a=mu(e.title),o=e.series[r.series].unit??e.unit;return{x:r.cx,y:r.cy,title:r.point.label??cn(e.series,r.series),rows:[{colour:Ce(r.series),name:`${a.x??"x"} ${z(r.x)}`,value:`${a.y??"y"} ${z(r.y,o,{full:!0})}`}]}}var dO=8;function XT(e,t){let n=Qd(e.series[0]?.points??[]),r=n.length,a=n.flatMap(m=>m===null?[]:[m.from,m.to]),o=a.length?Mn(Math.min(0,...a),Math.max(0,...a)):[0],i=HT,l=i-$T,c=4+(vt+Math.max(...o.map(m=>Ft(z(m,e.unit))))),u=t-4,d=qg(u-c,r,1,e.roomy),h=m=>c+d.start+d.slot*(m+.5),p=n.filter(m=>m!==null),b=p.map(m=>cp(m,e.unit)),x=p.length<=dO&&b.every(m=>Ft(m,11.5)<=d.slot-4),y=Kg+(x?IT:0),f=m=>l-(l-y)*(m-o[0])/(o[o.length-1]-o[0]||1),g=e.x.map(m=>Dt(String(m),Math.max(6,Math.floor((d.slot-6)/(11*.6)))));return{W:t,H:i,left:c,right:u,top:y,base:l,slot:d.slot,bar:d.bar,xAt:h,yAt:f,ticks:o,valueLabels:x,labels:g,bars:n}}function cp(e,t){if(e.total)return z(e.to,t);let n=e.to-e.from;return`${n>0?"+":""}${z(n,t)}`}function Zg(e,t,n){let r=n.bars[t],a=e.series[0]?.unit??e.unit,i=r.to-r.from>=0;return{x:n.xAt(t),y:n.yAt(Math.max(r.from,r.to)),title:String(e.x[t]),rows:[{colour:r.total?Ce(0):i?"var(--hb-good)":"var(--hb-warn)",name:r.total?"Total":i?"\u25B2 increase":"\u25BC decrease",value:cp(r,a)}],note:`balance ${z(r.to,a,{full:!0})}`}}function pO(e,t,n){let r=e.series[0],a=r.data[t]??null,o=a===null?[]:[{colour:Ce(0),name:r.name??"Count",value:z(a,vu(e,r),{full:!0})}];return{x:n.xAt(t),y:a===null?n.base:n.yAt(a),title:String(e.x[t]),rows:o,note:a===null?"not counted":void 0}}function fO(e,t,n){let r=e.series[0],a=r.span?.[t]??{low:null,high:null,now:null},o=vu(e,r),l=a.low!==null&&a.high!==null?[{colour:Ce(0),name:r.name??"Range",value:xu(a.low,a.high,o,{full:!0})}]:[],s=[a.high,a.now].flatMap(c=>c===null?[]:[n.yAt(c)]);return{x:n.xAt(t),y:s.length?Math.min(...s):n.base,title:String(e.x[t]),rows:l,note:bO(a,o)}}function bO(e,t){if(e.now===null)return e.low===null?"no window":void 0;let n=`now ${z(e.now,t,{full:!0})}`;return e.low===null||e.high===null?n:e.now<e.low?`${n}, below the band`:e.now>e.high?`${n}, above the band`:n}var up=S(Q(),1),mO=560;function Ht(e){let[t,n]=(0,up.useState)(0);return(0,up.useLayoutEffect)(()=>{let r=e.current;if(!r)return;let a=()=>n(Math.round(r.getBoundingClientRect().width));if(a(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(a);return o.observe(r),()=>o.disconnect()},[e]),t||mO}function gO(e,t,n,r=!1){let a=t==="ArrowRight"||r&&t==="ArrowDown",o=t==="ArrowLeft"||r&&t==="ArrowUp";if(t==="Escape")return null;if(a)return e===null?0:Math.min(n-1,e+1);if(o)return e===null?n-1:Math.max(0,e-1)}function Gr(e,t,n,r=!1,a){return{tabIndex:0,onKeyDown:o=>{if(a&&(o.key==="Enter"||o.key===" ")){o.preventDefault(),a();return}let i=gO(t,o.key,e,r);i!==void 0&&(o.preventDefault(),n(i))},onBlur:o=>{o.relatedTarget&&n(null)}}}var So=S(Q(),1);var Ys=S(Q(),1);var dr=S(Q(),1);var hp=S(Q(),1),qT=S(E(),1),YT=(0,hp.createContext)({board:void 0,text:void 0});function js({board:e,text:t,children:n}){return(0,qT.jsx)(YT.Provider,{value:{board:e,text:t},children:n})}function FT(){return(0,hp.useContext)(YT)}var xO=new Set(["link","button","calendar_add"]),yO=new Set(["link","calendar_add"]);function KT(e,t){let n=[],r=Qg(e,t,n),a,o=r[0];t.remoteImages&&o?.type==="images"&&(a=o.images,r.shift());let i=r.length;for(;i>0&&xO.has(r[i-1].type);)i-=1;let l=r.slice(0,i),s=r.slice(i),c,u=l.findIndex(Jg);if(u>=0){let[d]=l.splice(u,1);c=d.rows.map(([h,p])=>[h??"",p??""])}return{...a&&{collage:a},...n.length&&{captions:n},...c&&{facts:c,factsAt:u},body:l,actions:s}}function GT(e,t){let n=[];return{blocks:Qg(e,t,n),captions:n}}function Qg(e,t,n){let r=[],a=!t.remoteImages,o=!t.openOutside;for(let i of e)if(!(!t.openOutside&&yO.has(i.type))){if(o&&i.type==="button"&&i.url){if(i.run){let{url:l,...s}=i;r.push(s)}continue}if(!t.remoteImages&&i.type==="images"){for(let l of i.images)l.caption&&n.push(l.caption);continue}if(!t.remoteImages&&i.type==="image"){i.caption&&n.push(i.caption);continue}if(!t.remoteImages&&i.type==="person"&&i.image){let{image:l,...s}=i;r.push(s);continue}if(i.type==="list"&&i.items.some(l=>a&&l.image||o&&l.url)){r.push({...i,items:i.items.map(({image:l,url:s,...c})=>({...c,...l&&!a?{image:l}:{},...s&&!o?{url:s}:{}}))});continue}if(i.type==="row"||i.type==="section"){let l=Qg(i.children,t,n);if(!l.length)continue;r.push(l.length===i.children.length&&l.every((s,c)=>s===i.children[c])?i:{...i,children:l});continue}r.push(i)}return r}function Jg(e){return e.type==="table"&&!("structured"in e)&&!e.caption&&!e.highlight&&e.columns.length===2&&e.columns.every(t=>!t.trim())&&e.rows.length<=8}var wi=S(Q(),1);var VT=S(Q(),1),Ps=class{constructor(t){this.ownerAvailable=t}ownerAvailable;active=!1;pending=new Map;records=new Map;listeners=new Set;available(){return this.active&&this.ownerAvailable()}activate(){this.active=!0}dispose(){this.active=!1,this.pending.clear(),this.records.clear()}getRecord(t){return this.records.get(t)??null}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});begin(t,n){if(!this.active||!this.ownerAvailable()||t.length===0)return null;let r={},a={...n,rows:[...n.rows]};return this.pending.set(r,{path:t,record:a}),r}finish(t,n,r){let a=this.pending.get(t);if(this.pending.delete(t),!a||!this.active||!this.ownerAvailable()||n!=="sent")return;let{path:o,record:i}=a;this.records.set(o,i);for(let l of[...this.listeners])if(this.listeners.has(l))try{l()}catch{}this.active&&this.ownerAvailable()&&this.records.get(o)===i&&r?.(o,i)}},fl=(0,VT.createContext)(null),WT=()=>()=>{};var bl=S(E(),1);function dp({children:e}){let t=(0,wi.useContext)(gi)!==null;return(0,bl.jsx)(un.Provider,{value:!0,children:t?(0,bl.jsx)(vO,{children:e}):e})}function vO({children:e}){let t=(0,wi.useContext)(fl),[n]=(0,wi.useState)(()=>new Map),[r]=(0,wi.useState)(()=>new Ps(()=>t?.available()??!1));return(0,wi.useLayoutEffect)(()=>(r.activate(),()=>{r.dispose(),n.clear()}),[r,n]),(0,bl.jsx)(ko.Provider,{value:null,children:(0,bl.jsx)(gi.Provider,{value:n,children:(0,bl.jsx)(Xa.Provider,{value:"",children:(0,bl.jsx)(fl.Provider,{value:r,children:e})})})})}var ZT=0,Xs=[];function Vr(){return Xs.push(++ZT),ZT}function Wr(e){let t=Xs.indexOf(e);t>=0&&Xs.splice(t,1)}function hn(e){return Xs.length>0&&Xs[Xs.length-1]===e}var qt=S(E(),1),Zr={line:"Point",bar:"Column",area:"Point",stacked:"Part",hbar:"Row",combo:"Point",pie:"Slice",donut:"Slice",scatter:"Point",waterfall:"Step",histogram:"Bin",range:"Span",gauge:"Reading",bullet:"Row",funnel:"Stage",pareto:"Category",radar:"Axis",control:"Reading",bubble:"Bubble",box:"Group",treemap:"Tile"},wO='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';function QT({detail:e,onClose:t,info:n,ask:r}){let a=(0,dr.useRef)(null),o=(0,dr.useRef)(null),i=(0,dr.useContext)(yi),l=(0,dr.useContext)(qa),s=(0,dr.useMemo)(()=>n?GT(n,l):void 0,[n,l]),{fill:c,canFill:u}=(0,dr.useContext)(ye),{chatActions:d}=(0,dr.useContext)(ce),h=(0,dr.useRef)(0);return(0,dr.useEffect)(()=>{let p=Vr();return h.current=p,()=>Wr(p)},[]),(0,dr.useEffect)(()=>{a.current?.focus();let p=b=>{if(b.key==="Escape"){if(!hn(h.current))return;b.stopImmediatePropagation(),t()}else if(b.key==="Tab"){if(!hn(h.current))return;b.preventDefault(),b.stopImmediatePropagation();let x=[...o.current?.querySelectorAll(wO)??[]],y=x.indexOf(document.activeElement),f=y<0?0:(y+(b.shiftKey?-1:1)+x.length)%x.length;x[f]?.focus()}};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[t]),(0,qt.jsxs)("div",{ref:o,className:"hb-chart-detail",role:"dialog","aria-modal":"true","aria-label":`Chart details: ${e.datum}`,onClick:p=>p.target===p.currentTarget&&t(),children:[(0,qt.jsx)("button",{ref:a,type:"button",className:"hb-overlay-close","aria-label":"Close chart details",onClick:t,children:(0,qt.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:(0,qt.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})}),(0,qt.jsxs)("div",{className:"hb-chart-detail-card",children:[(0,qt.jsxs)("div",{className:"hb-chart-detail-where",children:[e.kind,e.chartTitle?` \xB7 ${e.chartTitle}`:""]}),(0,qt.jsx)("div",{className:"hb-chart-detail-title",children:e.datum}),e.rows.map((p,b)=>(0,qt.jsxs)("div",{className:"hb-detail-row",children:[(0,qt.jsx)("i",{style:{background:p.colour}}),(0,qt.jsx)("span",{className:"hb-detail-name",children:p.name}),(0,qt.jsx)("b",{className:"hb-detail-value",children:p.value})]},b)),e.note&&(0,qt.jsx)("div",{className:"hb-detail-note",children:e.note}),s&&i&&(s.blocks.length>0||s.captions.length>0)&&(0,qt.jsx)("div",{className:"hb-chart-detail-info",children:(0,qt.jsx)(js,{children:(0,qt.jsxs)(dp,{children:[s.captions.length>0&&(0,qt.jsx)("p",{className:"hb-info-captions",children:s.captions.join(" \xB7 ")}),i(s.blocks)]})})}),r&&(!d||c!==Sg&&u!==!1)&&(0,qt.jsx)("button",{type:"button",className:"hb-pill hb-chart-detail-ask",disabled:!d,title:d?void 0:"No chat here.",onClick:d?()=>{c(r),t()}:void 0,children:"Ask about this point"}),e.source&&(0,qt.jsx)("div",{className:"hb-detail-source",children:e.source})]})]})}var JT=S(E(),1),wu=(0,Ys.createContext)(void 0),kO=(e,t,n=[],r=n.length)=>{let a=n.slice(0,10),o=Math.max(0,r-a.length),i=a.length?`${a.join(", ")}${o?` and ${o} more`:""}`:o?`and ${o} more`:"";return`Tell me more about ${e}${t?` in "${t}"`:""}${r?` (${r}): ${i}`:""}`};function SO(e){let t=n=>{for(let r of n){if(r.type==="table"){let a=r,o=a.rows??[],i=a.columns?.[0]?.id;return{names:o.map(s=>Array.isArray(s)?s[0]:(i===void 0?void 0:s.cells?.[i])?.text??"").filter(Boolean),total:o.length}}if(r.type==="list"){let o=(r.items??[]).map(i=>i.title??i.text).filter(Boolean);return{names:o,total:o.length}}if(["row","section","grid","columns"].includes(r.type)){let a=t(r.children??[]);if(a)return a}}};return t(e)??{names:[],total:0}}function Qr({detail:e,onClose:t}){let n=(0,Ys.useContext)(wu),[r]=(0,Ys.useState)(n),a=e.x,o=r&&a!==void 0&&Object.hasOwn(r,a)?r[a]:void 0,i=o?SO(o):{names:[],total:0},{names:l,total:s}=i,c=a!==void 0?kO(e.datum,e.chartTitle,l,s):void 0;return(0,JT.jsx)(QT,{detail:e,onClose:t,info:o,ask:c})}var Wn=S(E(),1),ex=12;function TO(e,t,n,r,a,o=0){let i=e+ex;i+n>a-2&&(i=Math.max(2,e-ex-n));let l=t-r-ex;return l<-8&&(l=t+14,o>0&&l+r>o-2&&(l=Math.max(2,o-r-2))),{left:i,top:l}}function pr({tip:e}){let t=(0,So.useRef)(null),[n,r]=(0,So.useState)(e);e&&e!==n&&r(e);let a=e??n,o=(0,So.useContext)(wu),l=!(0,So.useContext)(un)&&!!o&&a?.key!==void 0&&Object.hasOwn(o,a.key);return(0,So.useLayoutEffect)(()=>{let s=t.current;if(!s||!e)return;let c=s.offsetParent,{left:u,top:d}=TO(e.x,e.y,s.offsetWidth,s.offsetHeight,c?.clientWidth??0,c?.clientHeight??0);s.style.left=`${u}px`,s.style.top=`${d}px`},[e]),(0,Wn.jsx)("div",{ref:t,className:`hb-tip${e?" hb-tip-on":""}`,role:"status","aria-live":"polite",children:a&&(0,Wn.jsxs)(Wn.Fragment,{children:[(0,Wn.jsx)("div",{className:"hb-tip-title",children:a.title}),a.rows.map((s,c)=>(0,Wn.jsxs)("div",{className:"hb-tip-row",children:[(0,Wn.jsx)("i",{style:{background:s.colour}}),(0,Wn.jsx)("span",{className:"hb-tip-name",children:s.name}),(0,Wn.jsx)("b",{className:"hb-tip-value",children:s.value})]},c)),a.note&&(0,Wn.jsx)("div",{className:"hb-tip-note",children:a.note}),l&&(0,Wn.jsxs)("div",{className:"hb-tip-more",children:[(0,Wn.jsx)("span",{className:"hb-tip-tap",children:"Tap for details"}),(0,Wn.jsx)("span",{className:"hb-tip-click",children:"Click for details"})]})]})})}var ml=S(E(),1);function gl({series:e,at:t,unit:n}){return(0,ml.jsx)("div",{className:"hb-legend",children:e.map((r,a)=>{let o=t===void 0?null:r.data[t]??null;return(0,ml.jsxs)("span",{className:"hb-legend-item",children:[(0,ml.jsx)("i",{className:"hb-legend-dot",style:{background:Ce(a)}}),cn(e,a),o!==null&&(0,ml.jsx)("span",{className:"hb-legend-value",children:z(o,r.unit??n)}),r.right&&(0,ml.jsx)("span",{className:"hb-legend-note",children:"(right scale)"})]},a)})})}var Ke=S(E(),1);function eN({spec:e,layout:t,gid:n,hover:r}){let{xAt:a,yAt:o,left:i,right:l,top:s,base:c}=t,u=e.series.length===1,d=Gg(e)?pl(e.series[0].data).first:null,h=o(0),p=t.axisX===void 0&&!u&&h>s&&h<c;return(0,Ke.jsxs)("g",{children:[t.ticks.length?(0,Ke.jsx)(tx,{spec:e,layout:t}):(0,Ke.jsx)("line",{x1:i,x2:l,y1:c,y2:c,className:"hb-chart-rule"}),p&&(0,Ke.jsx)("line",{x1:i,x2:l,y1:h,y2:h,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),d!==null&&(0,Ke.jsx)(MO,{spec:e,layout:t,gid:n,start:d}),e.series.map((b,x)=>{let y=vi(AO(b.data,t));if(!y.length)return null;let f=d!==null?`url(#change-${n})`:Ce(x),g=pl(b.data).last;return(0,Ke.jsxs)("g",{children:[y.filter(m=>m.pts.length>1).map((m,v)=>(0,Ke.jsx)("path",{d:dl(m.pts,e.stepped),fill:"none",stroke:f,strokeWidth:u?2.25:1.75,strokeLinejoin:"round",strokeLinecap:"round",pathLength:1,strokeDasharray:"1",strokeDashoffset:"1",className:"hb-chart-line hb-chart-draw"},v)),y.filter(m=>m.pts.length===1&&m.from!==g).map((m,v)=>(0,Ke.jsx)("circle",{cx:m.pts[0][0],cy:m.pts[0][1],r:"2.5",fill:f,className:"hb-chart-dot"},v))]},x)}),t.ends.map(b=>(0,Ke.jsxs)("g",{children:[(0,Ke.jsx)("circle",{cx:a(b.at),cy:b.dotY,r:"3.5",fill:b.dot,className:"hb-chart-dot"}),(0,Ke.jsx)("text",{x:a(b.at)+8,y:b.y+4,className:"hb-chart-end",style:{fill:b.ink},children:b.text})]},b.series)),r!==null&&(0,Ke.jsxs)("g",{children:[(0,Ke.jsx)(nx,{layout:t,at:r}),e.series.map((b,x)=>{let y=b.data[r]??null;return y===null?null:(0,Ke.jsx)("circle",{cx:a(r),cy:o(y),r:"4",fill:sp(e,x,y),className:"hb-chart-dot"},x)})]})]})}function tx({spec:e,layout:t}){let{left:n,right:r,yAt:a,axisX:o,top:i,base:l}=t,s=o??n,c=t.ticks.length>1?Math.abs(t.ticks[1]-t.ticks[0]):0;return(0,Ke.jsxs)("g",{children:[o!==void 0&&(0,Ke.jsx)("line",{x1:s,x2:s,y1:i,y2:l,className:"hb-chart-rule-strong"}),t.ticks.map(u=>(0,Ke.jsxs)("g",{children:[(0,Ke.jsx)("line",{x1:n,x2:r,y1:a(u),y2:a(u),className:o!==void 0&&u===0?"hb-chart-rule-strong":"hb-chart-rule"}),o!==void 0&&(0,Ke.jsx)("line",{x1:s-3,x2:s+3,y1:a(u),y2:a(u),className:"hb-chart-rule-strong"}),(0,Ke.jsx)("text",{x:s-vt,y:a(u)+4,textAnchor:"end",className:o===void 0?"hb-chart-tick":"hb-chart-tick hb-chart-halo",children:tp(u,e.unit,c)})]},u))]})}function NO(e,{xAt:t,yAt:n}){return e.flatMap((r,a)=>r===null?[]:[[t(a),n(r)]])}function AO(e,{xAt:t,yAt:n}){return e.map((r,a)=>r===null?null:[t(a),n(r)])}function MO({spec:e,layout:t,gid:n,start:r}){let{left:a,right:o,top:i,base:l,yAt:s}=t,c=s(r),u=Math.min(1,Math.max(0,(c-i)/(l-i||1))),d=`Start ${z(r,e.series[0].unit??e.unit)}`,h=jT(NO(e.series[0].data,t),a,a+2+Ft(d),c,l);return(0,Ke.jsxs)("g",{children:[(0,Ke.jsx)("defs",{children:(0,Ke.jsxs)("linearGradient",{id:`change-${n}`,gradientUnits:"userSpaceOnUse",x1:"0",x2:"0",y1:i,y2:l,children:[(0,Ke.jsx)("stop",{offset:u,style:{stopColor:"var(--hb-good)"}}),(0,Ke.jsx)("stop",{offset:u,style:{stopColor:"var(--hb-warn)"}})]})}),(0,Ke.jsx)("line",{x1:a,x2:o,y1:c,y2:c,className:"hb-chart-rule-strong",strokeDasharray:"3 3"}),(0,Ke.jsx)("text",{x:a+2,y:h,className:"hb-chart-axis hb-chart-halo",children:d})]})}function nx({layout:e,at:t}){let n=e.xAt(t);return(0,Ke.jsx)("line",{x1:n,x2:n,y1:e.top,y2:e.base,className:"hb-chart-rule-strong"})}var Ie=S(E(),1),EO=2,xl=(e,t)=>e===null||e===t?1:.55;function tN({x:e,width:t,zero:n}){let r=Math.min(4,t);return(0,Ie.jsx)("rect",{x:e+(t-r)/2,y:n-4,width:r,height:8,rx:"1",className:"hb-chart-gap"})}function pp({layout:e}){let t=e.yAt(0);return(0,Ie.jsx)("line",{x1:e.left,x2:e.right,y1:t,y2:t,className:"hb-chart-rule-strong"})}function nN({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t,i=e.series.length,l=a(0);return(0,Ie.jsxs)("g",{children:[e.series.map((s,c)=>s.data.map((u,d)=>{let h=r(d)-o*i/2+c*o,p=i>1?o-EO:o;if(u===null)return(0,Ie.jsx)("g",{opacity:xl(n,d),children:(0,Ie.jsx)(tN,{x:h,width:p,zero:l})},`${c}-${d}`);let b=a(u);return(0,Ie.jsxs)("g",{opacity:xl(n,d),children:[(0,Ie.jsx)("path",{d:yu(h,p,l,b),fill:Ce(c),className:"hb-chart-bar"}),t.valueLabels&&(0,Ie.jsx)("text",{x:h+p/2,y:u<0?b+14:b-6,textAnchor:"middle",className:"hb-chart-value",children:z(u,s.unit??e.unit)})]},`${c}-${d}`)})),(0,Ie.jsx)(pp,{layout:t})]})}function rN({bands:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t;return(0,Ie.jsxs)("g",{children:[e.map((i,l)=>i.map((s,c)=>s===null||s.from===s.to?null:(0,Ie.jsx)("rect",{x:r(c)-o/2,y:Math.min(a(s.from),a(s.to)),width:o,height:Math.max(Math.abs(a(s.from)-a(s.to))-2,1),rx:"3",fill:Ce(l),opacity:xl(n,c)},`${l}-${c}`))),(0,Ie.jsx)(pp,{layout:t})]})}function aN({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o}=t,i=a(0);return(0,Ie.jsxs)("g",{children:[e.series[0].data.map((l,s)=>l===null?(0,Ie.jsx)("g",{opacity:xl(n,s),children:(0,Ie.jsx)(tN,{x:r(s)-o/2,width:o,zero:i})},s):(0,Ie.jsx)("path",{d:yu(r(s)-o/2,o,i,a(l)),fill:Ce(0),opacity:xl(n,s),className:"hb-chart-bar"},s)),(0,Ie.jsx)(pp,{layout:t}),e.series.slice(1).map((l,s)=>{let c=t.yOf(l),u=l.data.map((p,b)=>p===null?null:[r(b),c(p)]),d=vi(u);if(!d.length)return null;let h=Ce(s+1);return(0,Ie.jsxs)("g",{children:[d.filter(p=>p.pts.length>1).map((p,b)=>(0,Ie.jsx)("path",{d:dl(p.pts,e.stepped),fill:"none",stroke:h,strokeWidth:"2.25",strokeLinejoin:"round",strokeLinecap:"round"},b)),d.flatMap(p=>p.pts).map(([p,b],x)=>(0,Ie.jsx)("circle",{cx:p,cy:b,r:"3.5",fill:h,className:"hb-chart-dot"},x))]},s)})]})}function oN({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,slot:o}=t,i=a(0),l=Math.max(o-1,1),s=e.series[0].unit??e.unit;return(0,Ie.jsxs)("g",{children:[e.series[0].data.map((c,u)=>c===null?null:(0,Ie.jsxs)("g",{opacity:xl(n,u),children:[c!==0&&(0,Ie.jsx)("rect",{x:r(u)-l/2,y:Math.min(a(c),i),width:l,height:Math.max(Math.abs(i-a(c)),1),rx:"2",fill:Ce(0),className:"hb-chart-bar"}),t.valueLabels&&(0,Ie.jsx)("text",{x:r(u),y:a(c)-6,textAnchor:"middle",className:"hb-chart-value",children:z(c,s)})]},u)),(0,Ie.jsx)(pp,{layout:t})]})}function iN({spec:e,layout:t,hover:n}){let{xAt:r,yAt:a,bar:o,left:i,right:l,base:s}=t;return(0,Ie.jsxs)("g",{children:[(0,Ie.jsx)("line",{x1:i,x2:l,y1:s,y2:s,className:"hb-chart-rule"}),(e.series[0].span??[]).map((c,u)=>{if(!c||c.low===null&&c.high===null&&c.now===null)return null;let d=r(u),h=c.low,p=c.high;return(0,Ie.jsxs)("g",{opacity:xl(n,u),children:[h!==null&&p!==null&&(0,Ie.jsx)("rect",{x:d-o/2,y:a(p),width:o,height:Math.max(a(h)-a(p),1),rx:"3",fill:Ce(0),className:"hb-chart-band"}),c.now!==null&&(0,Ie.jsx)("circle",{cx:d,cy:a(c.now),r:"4",fill:Ce(0),className:"hb-chart-dot"})]},u)})]})}var To=S(E(),1);function lN({bands:e,layout:t}){return(0,To.jsxs)("g",{children:[(0,To.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),e.map((n,r)=>(0,To.jsx)(CO,{bands:n,layout:t,colour:Ce(r)},r))]})}function CO({bands:e,layout:t,colour:n}){let r=e.map((a,o)=>a===null?null:[t.xAt(o),t.yAt(a.to)]);return(0,To.jsx)("g",{children:vi(r).filter(a=>a.pts.length>1).map((a,o)=>{let i=a.pts.map((c,u)=>t.yAt(e[a.from+u].from)),l=dl(a.pts.map(([c],u)=>[c,i[u]]).reverse()).replace(/^M/,"L"),s=dl(a.pts);return(0,To.jsxs)("g",{children:[(0,To.jsx)("path",{d:`${s} ${l} Z`,fill:n,fillOpacity:".3"}),(0,To.jsx)("path",{d:s,fill:"none",stroke:n,strokeWidth:"2",strokeLinejoin:"round",strokeLinecap:"round"})]},o)})})}var Jr=S(Q(),1);function sN(e){let t=e.series.flatMap(o=>o.data.filter(i=>i!==null)),n=Math.min(0,...t),r=Math.max(0,...t),a=r-n||1;return{lo:n,hi:r,span:a,zeroAt:-n/a*100}}function cN(e,t,n){let r=Math.max(Math.abs(e)/t*100,1.5);return{left:e<0?n-r:n,width:r}}var wt=S(E(),1);function uN({spec:e}){let[t,n]=(0,Jr.useState)(null),[r,a]=(0,Jr.useState)(null),[o,i]=(0,Jr.useState)(null),l=(0,Jr.useContext)(un),s=(0,Jr.useRef)(null),c=(0,Jr.useRef)(null),u=(0,Jr.useRef)([]),{lo:d,span:h,zeroAt:p}=sN(e),b=e.series.length===1,x=d<0,y=(A,H)=>!b||!x?Ce(A):H>=0?"var(--hb-good)":"var(--hb-warn)",f=A=>e.series[A].unit??e.unit,g=A=>cN(A,h,p);function m(A){let H=[];return e.series.forEach((I,M)=>{let X=I.data[A]??null;X!==null&&H.push({colour:y(M,X),name:cn(e.series,M),value:z(X,f(M),{full:!0})})}),H}function v(A){a(A);let H=A===null?null:u.current[A];if(A===null||!H||!s.current)return n(null);let I=p;e.series.forEach(ee=>{let W=ee.data[A]??null;if(W===null)return;let{left:D,width:re}=g(W);I=Math.max(I,D+re)});let M=H.getBoundingClientRect(),X=s.current.getBoundingClientRect();n({x:M.left-X.left+M.width*I/100,y:M.top-X.top,title:String(e.x[A]),rows:m(A),key:String(e.x[A])})}function w(A){v(A),!l&&i({at:A,detail:{datum:String(e.x[A]),x:String(e.x[A]),chartTitle:e.title,kind:Zr.hbar,rows:m(A),source:e.source}})}let k=()=>{i(null),c.current?.focus()},T=A=>{(A!==null||!o)&&v(A)},N=A=>r===null||r===A?1:.55,C=A=>({onPointerEnter:()=>T(A),onPointerDown:()=>T(A),onClick:()=>w(A)});return(0,wt.jsxs)(wt.Fragment,{children:[(0,wt.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,wt.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!b&&(0,wt.jsx)(gl,{series:e.series}),(0,wt.jsxs)("div",{ref:s,className:"hb-hbar-box",children:[(0,wt.jsx)("div",{ref:c,className:`hb-hbar-grid${b?"":" hb-hbar-many"}`,role:"img","aria-label":Is(e),style:e.height?{minHeight:e.height}:void 0,...Gr(e.x.length,r,T,!0,()=>r!==null&&w(r)),onPointerLeave:()=>T(null),children:e.x.map((A,H)=>(0,wt.jsxs)(Jr.Fragment,{children:[(0,wt.jsx)("div",{className:"hb-hbar-label",...C(H),children:A}),(0,wt.jsx)("div",{className:"hb-hbar-tracks",ref:I=>{u.current[H]=I},...C(H),children:e.series.map((I,M)=>{let X=I.data[H]??null,ee=X===null?null:g(X);return(0,wt.jsxs)("div",{className:"hb-hbar-track",children:[x&&(0,wt.jsx)("div",{className:"hb-hbar-zero",style:{left:`${p}%`}}),X!==null&&ee&&(0,wt.jsx)("div",{className:"hb-hbar-bar",style:{left:`${ee.left}%`,width:`${ee.width}%`,background:y(M,X),opacity:N(H)}})]},M)})}),(0,wt.jsx)("div",{className:"hb-hbar-values",...C(H),children:e.series.map((I,M)=>{let X=I.data[H]??null,ee=b&&x&&X!==null?X>=0?" hb-hbar-up":" hb-hbar-down":"";return(0,wt.jsx)("span",{className:`hb-hbar-value${ee}`,children:X===null?"\u2013":z(X,f(M))},M)})})]},H))}),(0,wt.jsx)(pr,{tip:t})]}),e.xLabel&&(0,wt.jsx)("div",{className:"hb-chart-axis-note",children:e.xLabel}),e.caveat&&(0,wt.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,wt.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,wt.jsx)(Qr,{detail:o.detail,onClose:k})]})}var Hn=(e,t,n)=>Math.min(n,Math.max(t,e)),Su=e=>e.filter(t=>typeof t=="number"&&isFinite(t)),ki=e=>e.series[0]?.unit??e.unit;function Tu(e,t,n=11){if(Ft(e,n)<=t)return e;let r=Math.max(1,Math.floor(t/(n*.6))-1);return r>=e.length?e:`${e.slice(0,r).trimEnd()}\u2026`}function RO(e,t){let n=z(Math.abs(e),t);return e>0?`+${n}`:e<0?`\u2212${n}`:n}var Ka=(e,t=11)=>e.reduce((n,r)=>Math.max(n,Ft(r,t)),0);function zO(e,t){return t<=1?"var(--hb-accent)":e===0?"var(--hb-bad)":e===t-1?"var(--hb-good)":"var(--hb-warn)"}function hN(e,t){let n=e.series[0]?.data[0]??null,r=typeof n=="number"&&isFinite(n)?n:null,a=typeof e.min=="number"?e.min:0,o=typeof e.target=="number"?e.target:void 0,i=typeof e.max=="number"&&e.max>a?e.max:Math.max(a+1,r??0,o??0),l=f=>Hn((f-a)/(i-a||1),0,1),s=Hn(Math.round(Math.min(t/2,150)*.2),12,26),c=Math.max(40,Math.min(t/2-s/2-4,150)),u=t/2,d=Math.round(c+s/2+6),h=(f,g=c)=>{let m=Math.PI*(1-f);return[u+g*Math.cos(m),d-g*Math.sin(m)]},p=(f,g)=>{let[m,v]=h(f),[w,k]=h(g);return`M ${m.toFixed(2)} ${v.toFixed(2)} A ${c} ${c} 0 0 1 ${w.toFixed(2)} ${k.toFixed(2)}`},b=(e.bands??[]).map(l),x=b.map((f,g)=>({from:g===0?0:b[g-1],to:f,tone:zO(g,b.length)})).filter(f=>f.to>f.from),y=d+s/2+16;return{W:t,H:y+6,cx:u,cy:d,R:c,sw:s,min:a,max:i,value:r,target:o,t:l,pt:h,arc:p,bands:x,bigSize:Math.round(Hn(c*.34,20,36)),minLabel:{x:h(0)[0]-s/2,y,text:z(a,e.unit),anchor:"start"},maxLabel:{x:h(1)[0]+s/2,y,text:z(i,e.unit),anchor:"end"}}}function dN(e,t){let n=e.x.map(String),r=Math.max(n.length,1),a=e.series.slice(0,3),o=Hn(Math.round(e.height??t*.72),280,440),i=Math.min(120,Ka(n)+12),l=Math.max(60,Math.min(o/2-28,t/2-i)),s=t/2,c=o/2,u=(x,y)=>{let f=Math.PI*2*x/r-Math.PI/2;return[s+Math.cos(f)*y,c+Math.sin(f)*y]},d=Math.max(1,...a.flatMap(x=>Su(x.data))),h=Mn(0,d,4).at(-1),p=n.map((x,y)=>{let[f,g]=u(y,l),m=Math.PI*2*y/r-Math.PI/2,v=Math.cos(m),w=Math.sin(m),k=Math.abs(v)<.25?"middle":v>0?"start":"end",[T,N]=u(y,l+10);return{i:y,label:x,x:f,y:g,lx:T,ly:w<-.5?N-4:w>.5?N+12:N+4,anchor:k}}),b=a.map(x=>({points:n.map((y,f)=>{let g=x.data[f];return u(f,l*Hn(typeof g=="number"?g/h:0,0,1))})}));return{W:t,H:o,cx:s,cy:c,R:l,n:r,top:c-l,niceMax:h,axes:p,polys:b,at:u,rings:[.25,.5,.75,1].map(x=>({f:x,label:z(h*x,ki(e))}))}}function pN(e,t){let n=e.series[0]?.data??[],r=e.x.map((w,k)=>({src:k,label:String(w),v:n[k]})).filter(w=>typeof w.v=="number"&&w.v>0).sort((w,k)=>k.v-w.v),a=r.reduce((w,k)=>w+k.v,0),o=Mn(0,r[0]?.v??1,4),i=o[o.length-1],l=ki(e),s=Math.round(Ka(o.map(w=>z(w,l))))+vt+6,c=t-44,u=22,d=Hn(Math.round(e.height??280),200,480),h=d-36,p=Math.max(r.length,1),b=(c-s)/p,x=w=>h-w/i*(h-u),y=w=>h-w*(h-u),f=Ka(r.map(w=>w.label)),g=b>=Math.min(f,96)?1:Math.ceil(56/b),m=0,v=r.map((w,k)=>{m+=w.v;let T=a>0?m/a:0;return{src:w.src,label:w.label,text:Tu(w.label,Math.max(b-2,36)),shown:k%g===0,v:w.v,cum:T,share:a>0?w.v/a:0,x:s+b*(k+.5),w:Hn(b*.62,8,64),barTop:x(w.v),cumY:y(T),valueLabel:z(w.v,l)}});return{W:t,H:d,left:s,right:c,top:u,base:h,slot:b,ticks:o,cumTicks:[0,.25,.5,.75,1],yAt:x,cumAt:y,items:v}}function fN(e,t){let n=e.series[0]?.data??[],r=Su(n),a=r.length?r.reduce((A,H)=>A+H,0)/r.length:0,o=r.slice(1).map((A,H)=>Math.abs(A-r[H])),i=o.length?2.66*o.reduce((A,H)=>A+H,0)/o.length:0,l=a+i,s=a-i,c=ki(e),u=Mn(Math.min(s,...r),Math.max(l,...r),4),d=u[0],h=u[u.length-1],p=[`UCL ${z(l,c)}`,`mean ${z(a,c)}`,`LCL ${z(s,c)}`],b=Math.round(Ka(u.map(A=>z(A,c))))+vt+6,x=t-Math.round(Ka(p))-14,y=14,f=Hn(Math.round(e.height??260),180,480),g=f-32,m=e.x.length,v=A=>g-(A-d)/(h-d||1)*(g-y),w=A=>m<=1?(b+x)/2:b+A/(m-1)*(x-b),k=n.flatMap((A,H)=>typeof A=="number"&&isFinite(A)?[{i:H,v:A,x:w(H),y:v(A),out:i>0&&A>l?"above":i>0&&A<s?"below":null}]:[]),[T,N,C]=ip([v(l),v(a),v(s)],13);return{W:t,H:f,left:b,right:x,top:y,base:g,mean:a,ucl:l,lcl:s,meanY:v(a),uclY:v(l),lclY:v(s),limitLabels:[{text:p[0],y:T},{text:p[1],y:N},{text:p[2],y:C}],ticks:u,yAt:v,xAt:w,points:k,outside:k.filter(A=>A.out).length,xLabels:Us(m,m>1?(x-b)/(m-1):0,56)}}function bN(e,t){let n=e.series[0]?.data??[],r=e.series[1]?.data??[],a=e.x.length>0&&e.x.every($g),o=e.x.map((M,X)=>({i:X,x:a?Number(M):X,y:n[X],s:r[X]})).filter(M=>typeof M.y=="number"&&isFinite(M.y)),i=ki(e),l=Mn(Math.min(...o.map(M=>M.y),0),Math.max(...o.map(M=>M.y),1),4),s=Math.round(Ka(l.map(M=>z(M,i))))+vt+8,c=t-10,u=20,d=Hn(Math.round(e.height??t*.55),260,440),h=d-34,p=Hn(t*.05,14,28),b=5,x=Math.max(1,...o.map(M=>typeof M.s=="number"?M.s:0)),y=Math.min(...o.map(M=>M.x)),f=Math.max(...o.map(M=>M.x)),g=Math.min(...o.map(M=>M.y)),m=Math.max(...o.map(M=>M.y)),v=M=>f===y?(s+c)/2:s+p+(M-y)/(f-y)*(c-s-2*p),w=M=>m===g?(u+h)/2:h-p-(M-g)/(m-g)*(h-u-2*p),k=M=>typeof M=="number"&&M>0?b+Math.sqrt(M/x)*(p-b):6,T=new Set(o.slice().sort((M,X)=>(X.s??0)-(M.s??0)).slice(0,8).map(M=>M.i)),N=Ig(e),C=o.map(M=>{let X=N[M.i];return{i:M.i,x:M.x,y:M.y,size:typeof M.s=="number"?M.s:null,cx:v(M.x),cy:w(M.y),r:k(M.s??null),name:X,showName:!!X&&(o.length<=12||T.has(M.i))}}),A=(M,X,ee)=>{let W=M.filter(D=>D>=X&&D<=ee);return W.length>=2?W:[X,ee]},H=a?A(Mn(y,f,4),y,f).map(M=>({text:z(M),x:v(M)})):C.filter((M,X,ee)=>X%Math.max(1,Math.ceil(64/((c-s)/Math.max(ee.length,1))))===0).map(M=>({text:Tu(String(e.x[M.i]),72),x:M.cx})),I=A(Mn(g,m,4),g,m).map(M=>({v:M,y:w(M),text:z(M,i)}));return{W:t,H:d,left:s,right:c,top:u,base:h,rMax:p,numericX:a,dots:C,xTicks:H,yTicks:I}}function rx(e,t){if(!e.length)return 0;let n=(e.length-1)*t,r=Math.floor(n),a=e[Math.min(r+1,e.length-1)];return e[r]+(a-e[r])*(n-r)}function mN(e,t){let n=e.series.map((y,f)=>({label:String(e.x[f]??y.name??`Group ${f+1}`),v:Su(y.data).sort((g,m)=>g-m)})).filter(y=>y.v.length),r=n.flatMap(y=>y.v),a=ki(e),o=Mn(Math.min(...r),Math.max(...r),4),i=o[0],l=o[o.length-1],s=Math.round(Ka(o.map(y=>z(y,a))))+vt+6,c=t-10,u=14,d=Hn(Math.round(e.height??280),200,480),h=d-32,p=(c-s)/Math.max(n.length,1),b=y=>h-(y-i)/(l-i||1)*(h-u),x=n.map((y,f)=>({label:y.label,n:y.v.length,min:y.v[0],q1:rx(y.v,.25),med:rx(y.v,.5),q3:rx(y.v,.75),max:y.v[y.v.length-1],x:s+p*(f+.5),w:Hn(p*.5,14,72)}));return{W:t,H:d,left:s,right:c,top:u,base:h,ticks:o,yAt:b,groups:x}}function gN(e,t){let n=e.series[0]?.data??[],r=e.x.map((p,b)=>({src:b,label:String(p),v:n[b]})).filter(p=>typeof p.v=="number"&&p.v>=0),a=Math.max(1,...r.map(p=>p.v)),o=Math.round(Hn(Ka(r.map(p=>p.label))+4,56,t*.3)),i=o+12,l=t-56,s=Math.max(l-i,40),c=i+s/2,u=38,d=26,h=ki(e);return{W:t,H:r.length*u+8,labelW:o,convX:t-4,rowH:u,barH:d,rows:r.map((p,b)=>{let x=b>0?r[b-1].v:p.v,y=Math.max(4,p.v/a*s),f=z(p.v,h);return{src:p.src,label:p.label,text:Tu(p.label,o),v:p.v,conv:b>0&&x>0?Math.round(p.v/x*100):null,ofFirst:r[0].v>0?p.v/r[0].v:null,y:4+b*u,x:c-y/2,w:y,valueText:f,inside:y>=Ft(f,12)+14}})}}function xN(e,t){let n=e.series[0]?.data??[],r=e.series[1]?.data??[],a=e.bands??[],o=Math.max(1,...Su([...n,...r]),...a),i=Mn(0,o,4),l=i[i.length-1],s=ki(e),c=e.x.map((m,v)=>{let w=n[v],k=r[v];return`${typeof w=="number"?z(w,s):"\u2013"}${typeof k=="number"?` / ${z(k,s)}`:""}`}),u=Math.round(Hn(Ka(e.x.map(String))+4,56,t*.3)),d=Math.round(Ka(c,12))+8,h=u+12,p=Math.max(t-d-12,h+40),b=m=>h+Hn(m,0,l)/l*(p-h),x=36,y=e.x.map((m,v)=>{let w=typeof n[v]=="number"&&isFinite(n[v])?n[v]:null,k=typeof r[v]=="number"&&isFinite(r[v])?r[v]:null;return{i:v,label:String(m),text:Tu(String(m),u),y:4+v*x,x:h,barW:w===null?0:b(w)-h,value:w,target:k,targetX:k===null?null:b(k),valueText:c[v],hit:w!==null&&k!==null&&w>=k}}),f=a.map((m,v)=>({from:v===0?0:a[v-1],to:m})).filter(m=>m.to>m.from),g=4+y.length*x+10;return{W:t,H:g+10,x0:h,x1:p,labelW:u,valueW:d,rowH:x,rows:y,bands:f.map(m=>({from:b(m.from),to:b(m.to)})),ticks:i.map(m=>({text:z(m,s),x:b(m)})),axisY:g}}function ku(e,t,n){if(e.length===1){n.push(t);return}let r=e.reduce((c,u)=>c+u,0)||1,a=0,o=1;for(let c=0;c<e.length-1;c++)if(a+=e[c],a>=r/2){o=c+1;break}let i=e.slice(0,o).reduce((c,u)=>c+u,0)/r,l=e.slice(0,o),s=e.slice(o);t.w>=t.h?(ku(l,{...t,w:t.w*i},n),ku(s,{...t,x:t.x+t.w*i,w:t.w*(1-i)},n)):(ku(l,{...t,h:t.h*i},n),ku(s,{...t,y:t.y+t.h*i,h:t.h*(1-i)},n))}function yN(e,t){let n=e.series[0]?.data??[],r=e.change??null,a=r!==null,o=e.x.map((b,x)=>({i:x,label:String(b),w:n[x]??null})).filter(b=>typeof b.w=="number"&&b.w>0).sort((b,x)=>x.w-b.w),i=Hn(Math.round(e.height??t*.56),240,420),l=[];o.length&&ku(o.map(b=>b.w),{x:0,y:0,w:t,h:i},l);let s=o.reduce((b,x)=>b+x.w,0)||1,c=o[0]?.w??1,u=Math.max(0,...Su(r??[]).map(Math.abs)),d=e.changeUnit??"%",h=ki(e),p=o.map((b,x)=>{let y=r?r[b.i]??null:null,f=l[x],g=f.x+1,m=f.y+1,v=Math.max(f.w-2,1),w=Math.max(f.h-2,1),k=a?y===null||u===0?0:Math.min(1,Math.abs(y)/u):b.w/c,T=(ee,W)=>`color-mix(in srgb, var(${ee}) ${Math.round(W)}%, var(--hb-surface))`,N=a?y===null||y===0?"var(--hb-well)":T(y>0?"--hb-good":"--hb-bad",16+54*k):T("--hb-accent",14+34*k),C=y===null?"":RO(y,d),A=e.sizeBy==="move"?"":z(b.w,h),H=a?C:A,I=b.w/s,M=v>=46&&w>=24,X=[b.label,C,A?`size ${A}`:"",`${Math.round(I*1e3)/10}% of the whole`].filter(Boolean).join(" \xB7 ");return{i:b.i,label:b.label,x:g,y:m,w:v,h:w,weight:b.w,change:y,changeText:C,weightText:A,share:I,fill:N,depth:k,showLabel:M,showSecond:M&&!!H&&w>=42&&v>=54,text:Tu(b.label,v-14,12),second:H,tip:X}});return{W:t,H:i,heat:a,tiles:p,maxAbs:u}}var ea=S(Q(),1);var fr=S(E(),1);function dn(e,t){let n=(0,ea.useRef)(null),r=(0,ea.useRef)(null),a=Ht(n),[o,i]=(0,ea.useState)(null),[l,s]=(0,ea.useState)(null),c=(0,ea.useContext)(un),u=(0,ea.useRef)(null),d=(0,ea.useMemo)(()=>t(a),[e,a]),h=w=>{let k=r.current?.getBoundingClientRect();return!k||!k.width||!k.height?null:d.locate((w.clientX-k.left)/k.width*a,(w.clientY-k.top)/k.height*d.H)},p=(0,ea.useMemo)(()=>new Set(Zd(e)),[e]),b=w=>{let k=d.tip(w);return k&&{...k,key:p.has(k.title)?k.title:void 0}},x=o===null?null:b(o),y=w=>{let k=b(w);return k&&{datum:k.title,x:k.key,chartTitle:e.title,kind:Zr[e.type],rows:k.rows,note:d.note?.(w)??k.note,source:e.source}},f=w=>{let k=w===null?null:y(w);k&&!c&&s(k)},g=()=>{s(null),r.current?.focus()},m=w=>{(w!==null||!l)&&i(w)},v={ref:r,...Gr(d.n,o,m,d.vertical??!1,()=>f(o)),onPointerDown:w=>{u.current={x:w.clientX,y:w.clientY},i(h(w))},onPointerMove:w=>{(w.buttons||w.pointerType==="mouse")&&i(h(w))},onPointerLeave:()=>m(null),onClick:w=>{let k=u.current;k&&Math.abs(w.clientX-k.x)+Math.abs(w.clientY-k.y)<8&&f(h(w))}};return{plot:n,width:a,hover:o,tip:x,drill:l,close:g,svgProps:v,m:d}}function pn({spec:e,fallback:t,frame:n,height:r,label:a,children:o,legend:i,note:l}){return(0,fr.jsxs)(fr.Fragment,{children:[(0,fr.jsxs)("figure",{className:`hb-card hb-chart hb-stat hb-stat-${e.type}`,children:[(0,fr.jsx)("figcaption",{className:"hb-chart-head",children:(0,fr.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??t})}),(0,fr.jsxs)("div",{ref:n.plot,className:"hb-chart-plot",children:[(0,fr.jsx)("svg",{...n.svgProps,width:"100%",height:r,viewBox:`0 0 ${n.width} ${r}`,className:"hb-chart-svg",role:"img","aria-label":a,children:o}),(0,fr.jsx)(pr,{tip:n.tip})]}),i,l,e.caveat&&(0,fr.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,fr.jsx)("div",{className:"hb-chart-source",children:e.source})]}),n.drill&&(0,fr.jsx)(Qr,{detail:n.drill,onClose:n.close})]})}var br=(e,t)=>e===null||e===t?1:.55;var ta=S(E(),1);function vN({spec:e}){let t=dn(e,o=>{let i=hN(e,o),l=i.value!==null&&i.target!==void 0&&i.value>=i.target,s=l?"var(--hb-good)":"var(--hb-accent)",c=b=>i.pt(i.t(b)),u=`${z(i.min,e.unit)} to ${z(i.max,e.unit)}`,d=i.value!==null&&i.target!==void 0?l?`${z(i.value-i.target,e.unit)} past the target`:`${z(i.target-i.value,e.unit)} short of the target`:void 0,h=[];if(i.value!==null){let[b,x]=c(i.value);h.push({x:b,y:x,title:e.title??"Gauge",rows:[{colour:s,name:"Value",value:z(i.value,e.unit)},...i.target!==void 0?[{colour:"var(--hb-ink)",name:"Target",value:z(i.target,e.unit)}]:[],{colour:"var(--hb-line-strong)",name:"Scale",value:u}],note:d})}if(i.target!==void 0){let[b,x]=c(i.target);h.push({x:b,y:x,title:"Target",rows:[{colour:"var(--hb-ink)",name:"Target",value:z(i.target,e.unit)},...i.value!==null?[{colour:s,name:"Value",value:z(i.value,e.unit)}]:[]],note:d})}let p=(b,x)=>{if(i.target!==void 0){let[y,f]=c(i.target);if(Math.hypot(y-b,f-x)<=14&&i.value!==null)return 1}return i.value!==null&&x<=i.cy+16&&Math.hypot(b-i.cx,x-i.cy)<=i.R+i.sw/2+6?0:null};return{...i,n:h.length,locate:p,tip:b=>h[b]??null,tone:s}}),n=t.m,[r,a]=n.target===void 0?[null,null]:[n.pt(n.t(n.target),n.R-n.sw/2-3),n.pt(n.t(n.target),n.R+n.sw/2+3)];return(0,ta.jsx)(pn,{spec:e,fallback:"Gauge",frame:t,height:n.H,label:OO(e,n.value,n.min,n.max,n.target),children:(0,ta.jsxs)("g",{"aria-hidden":"true",children:[(0,ta.jsx)("path",{className:"hb-gauge-track",d:n.arc(0,1),stroke:"var(--hb-line)",fill:"none",strokeWidth:n.sw,strokeLinecap:"round"}),n.bands.map((o,i)=>(0,ta.jsx)("path",{className:"hb-gauge-band",d:n.arc(o.from,o.to),stroke:o.tone,strokeOpacity:.3,fill:"none",strokeWidth:n.sw},i)),n.value!==null&&n.t(n.value)>0&&(0,ta.jsx)("path",{className:"hb-gauge-value",d:n.arc(0,n.t(n.value)),stroke:n.tone,fill:"none",strokeWidth:n.sw,strokeLinecap:"round",opacity:t.hover===0||t.hover===null?1:.7}),r&&a&&(0,ta.jsx)("line",{className:"hb-gauge-target",x1:r[0],y1:r[1],x2:a[0],y2:a[1],stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,ta.jsx)("text",{className:"hb-gauge-big",x:n.cx,y:n.cy-4,textAnchor:"middle",style:{fontSize:n.bigSize},children:n.value===null?"\u2013":z(n.value,e.unit)}),n.target!==void 0&&(0,ta.jsxs)("text",{className:"hb-gauge-sub",x:n.cx,y:n.cy+14,textAnchor:"middle",children:["target ",z(n.target,e.unit)]}),(0,ta.jsx)("text",{className:"hb-gauge-min hb-chart-axis",x:n.minLabel.x,y:n.minLabel.y,textAnchor:n.minLabel.anchor,children:n.minLabel.text}),(0,ta.jsx)("text",{className:"hb-gauge-max hb-chart-axis",x:n.maxLabel.x,y:n.maxLabel.y,textAnchor:n.maxLabel.anchor,children:n.maxLabel.text})]})})}function OO(e,t,n,r,a){let o=t===null?"no value":z(t,e.unit);return`${e.title||"Gauge"}: ${o} on a scale ${z(n,e.unit)} to ${z(r,e.unit)}${a!==void 0?`, target ${z(a,e.unit)}`:""}`}var mr=S(E(),1);function wN({spec:e}){let t=dn(e,r=>{let a=xN(e,r),o=e.series[0]?.unit??e.unit;return{...a,n:a.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/a.rowH);return s>=0&&s<a.rows.length?s:null},tip:i=>{let l=a.rows[i];if(!l)return null;let s=l.value!==null&&l.target!==null?l.hit?`${z(l.value-l.target,o)} past the target`:`${z(l.target-l.value,o)} short of the target`:void 0;return{x:l.x+Math.max(l.barW,4),y:l.y+4,title:l.label,note:s,rows:[{colour:l.hit?"var(--hb-good)":"var(--hb-accent)",name:e.series[0]?.name??"Actual",value:l.value===null?"\u2013":z(l.value,o)},...l.target!==null?[{colour:"var(--hb-ink)",name:e.series[1]?.name??"Target",value:z(l.target,o)}]:[]]}}}}),n=t.m;return(0,mr.jsx)(pn,{spec:e,fallback:"Bullet",frame:t,height:n.H,label:`${e.title??"Bullet"}: ${n.rows.map(r=>`${r.label} ${r.valueText}`).join(", ")}`,children:(0,mr.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map((r,a)=>(0,mr.jsxs)("g",{children:[(0,mr.jsx)("line",{x1:r.x,x2:r.x,y1:4,y2:n.axisY-8,className:"hb-chart-rule"}),(0,mr.jsx)("text",{x:r.x,y:n.axisY+6,textAnchor:"middle",className:"hb-chart-tick",children:r.text})]},a)),n.rows.map((r,a)=>(0,mr.jsxs)("g",{opacity:br(t.hover,a),children:[(0,mr.jsx)("text",{className:"hb-chart-axis hb-bullet-label",x:0,y:r.y+18,children:r.text}),(0,mr.jsx)("rect",{className:"hb-bullet-track",x:n.x0,y:r.y+6,width:n.x1-n.x0,height:18,rx:3,fill:"var(--hb-well)"}),n.bands.map((o,i)=>(0,mr.jsx)("rect",{className:"hb-bullet-band",x:o.from,y:r.y+6,width:o.to-o.from,height:18,fill:"var(--hb-ink)",fillOpacity:.05+.05*(i+1)},i)),r.value!==null&&(0,mr.jsx)("rect",{className:"hb-bullet-value",x:n.x0,y:r.y+11,width:Math.max(r.barW,0),height:8,rx:2,fill:r.hit?"var(--hb-good)":"var(--hb-accent)"}),r.targetX!==null&&(0,mr.jsx)("line",{className:"hb-bullet-target",x1:r.targetX,x2:r.targetX,y1:r.y+3,y2:r.y+27,stroke:"var(--hb-ink)",strokeWidth:3,strokeLinecap:"round"}),(0,mr.jsx)("text",{className:"hb-chart-value hb-bullet-num",x:n.W,y:r.y+19,textAnchor:"end",children:r.valueText})]},a))]})})}var Ga=S(E(),1);function kN({spec:e}){let t=dn(e,r=>{let a=gN(e,r),o=e.series[0]?.unit??e.unit;return{...a,n:a.rows.length,vertical:!0,locate:(i,l)=>{let s=Math.floor((l-4)/a.rowH);return s>=0&&s<a.rows.length?s:null},tip:i=>{let l=a.rows[i];if(!l)return null;let s=[l.conv===null?"":`${l.conv}% of the stage before`,l.ofFirst===null||i===0?"":`${Math.round(l.ofFirst*1e3)/10}% of the first`].filter(Boolean).join(" \xB7 ");return{x:l.x+l.w/2,y:l.y,title:l.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:z(l.v,o)}],note:s||void 0}}}}),n=t.m;return(0,Ga.jsx)(pn,{spec:e,fallback:"Funnel",frame:t,height:n.H,label:`${e.title??"Funnel"}: ${n.rows.map(r=>`${r.label} ${r.valueText}`).join(", ")}`,children:(0,Ga.jsx)("g",{"aria-hidden":"true",children:n.rows.map((r,a)=>(0,Ga.jsxs)("g",{opacity:br(t.hover,a),children:[(0,Ga.jsx)("text",{className:"hb-chart-axis hb-funnel-label",x:0,y:r.y+n.barH/2+4,children:r.text}),(0,Ga.jsx)("rect",{className:"hb-funnel-bar",x:r.x,y:r.y,width:r.w,height:n.barH,rx:4,fill:"var(--hb-accent)",children:(0,Ga.jsxs)("title",{children:[r.label,": ",r.valueText]})}),(0,Ga.jsx)("text",{className:r.inside?"hb-funnel-value hb-funnel-in":"hb-funnel-value hb-funnel-out",y:r.y+n.barH/2+4.5,x:r.inside?r.x+r.w/2:r.x+r.w+6,textAnchor:r.inside?"middle":"start",fill:r.inside?"var(--hb-on-accent)":"var(--hb-ink)",children:r.valueText}),(0,Ga.jsx)("text",{className:"hb-chart-axis hb-funnel-conv",x:n.convX,y:r.y+n.barH/2+4,textAnchor:"end",children:r.conv===null?"":`${r.conv}%`})]},a))})})}var Zn=S(E(),1);function SN({spec:e}){let t=dn(e,a=>{let o=pN(e,a),i=e.series[0]?.unit??e.unit;return{...o,n:o.items.length,locate:(l,s)=>s<o.top-14||s>o.H||l<o.left||l>o.right?null:Math.min(o.items.length-1,Math.max(0,Math.floor((l-o.left)/o.slot))),tip:l=>{let s=o.items[l];return s?{x:s.x,y:s.barTop,title:s.label,rows:[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Count",value:z(s.v,i)}],note:`${Math.round(s.share*100)}% of the total \xB7 ${Math.round(s.cum*100)}% cumulative`}:null}}}),n=t.m,r=n.items.map(a=>`${a.x},${a.cumY}`).join(" ");return(0,Zn.jsx)(pn,{spec:e,fallback:"Pareto",frame:t,height:n.H,label:`${e.title??"Pareto"}: ${n.items.map(a=>`${a.label} ${a.valueLabel}`).join(", ")}; the first ${n.items.length?n.items.findIndex(a=>a.cum>=.8)+1:0} make 80%`,children:(0,Zn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(a=>(0,Zn.jsxs)("g",{children:[(0,Zn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(a),y2:n.yAt(a),className:"hb-chart-rule"}),(0,Zn.jsx)("text",{x:n.left-vt,y:n.yAt(a)+4,textAnchor:"end",className:"hb-chart-tick",children:z(a,e.unit)})]},a)),n.cumTicks.map(a=>(0,Zn.jsx)("text",{x:n.right+vt,y:n.cumAt(a)+4,className:"hb-chart-tick",children:`${Math.round(a*100)}%`},a)),n.items.map((a,o)=>(0,Zn.jsxs)("g",{opacity:br(t.hover,o),children:[(0,Zn.jsx)("rect",{className:"hb-pareto-bar",x:a.x-a.w/2,y:a.barTop,width:a.w,height:Math.max(n.base-a.barTop,0),rx:3,fill:"var(--hb-accent)",children:(0,Zn.jsx)("title",{children:`${a.label}: ${a.valueLabel} \xB7 ${Math.round(a.cum*100)}% cumulative`})}),(0,Zn.jsx)("text",{className:"hb-chart-value",x:a.x,y:a.barTop-5,textAnchor:"middle",children:a.valueLabel}),a.shown&&(0,Zn.jsx)("text",{className:"hb-chart-axis",x:a.x,y:n.base+17,textAnchor:"middle",children:a.text})]},o)),(0,Zn.jsx)("polyline",{className:"hb-pareto-cum",points:r,fill:"none",stroke:"var(--hb-ink-2)",strokeWidth:2,strokeLinejoin:"round"}),n.items.map((a,o)=>(0,Zn.jsx)("circle",{className:"hb-pareto-dot",cx:a.x,cy:a.cumY,r:3.5,fill:"var(--hb-surface)",stroke:"var(--hb-ink-2)",strokeWidth:2},o))]})})}var gr=S(E(),1),Nu=e=>e===0?"var(--hb-accent)":Ce(e);function TN({spec:e}){let t=e.series.slice(0,3),n=dn(e,a=>{let o=dN(e,a);return{...o,n:o.axes.length,locate:(i,l)=>{if(Math.hypot(i-o.cx,l-o.cy)>o.R+90)return null;let s=0,c=1/0;return o.axes.forEach((u,d)=>{let h=Math.abs(Math.atan2(l-o.cy,i-o.cx)-Math.atan2(u.y-o.cy,u.x-o.cx));h>Math.PI&&(h=2*Math.PI-h),h<c&&([s,c]=[d,h])}),s},tip:i=>{let l=o.axes[i];if(!l)return null;let s=Math.max(...t.map(d=>typeof d.data[i]=="number"?d.data[i]:0),0),[c,u]=o.at(i,o.R*Math.min(1,s/o.niceMax));return{x:c,y:u,title:l.label,rows:t.map((d,h)=>({colour:Nu(h),name:cn(t,h),value:typeof d.data[i]=="number"?z(d.data[i],d.unit??e.unit):"\u2013"}))}}}}),r=n.m;return(0,gr.jsx)(pn,{spec:e,fallback:"Radar",frame:n,height:r.H,label:`${e.title??"Radar"} across ${e.x.join(", ")}`,legend:t.length>1?(0,gr.jsx)("div",{className:"hb-legend",children:t.map((a,o)=>(0,gr.jsxs)("span",{className:"hb-legend-item",children:[(0,gr.jsx)("i",{className:"hb-legend-dot",style:{background:Nu(o)}}),cn(t,o)]},o))}):void 0,children:(0,gr.jsxs)("g",{"aria-hidden":"true",children:[r.rings.map(a=>(0,gr.jsx)("polygon",{fill:"none",className:"hb-chart-rule",strokeWidth:1,points:r.axes.map((o,i)=>r.at(i,r.R*a.f).join(",")).join(" ")},a.f)),r.axes.map(a=>(0,gr.jsx)("line",{x1:r.cx,y1:r.cy,x2:a.x,y2:a.y,className:"hb-chart-rule",strokeWidth:1},a.i)),r.rings.map(a=>(0,gr.jsx)("text",{x:r.cx+4,y:r.cy-r.R*a.f-3,className:"hb-chart-tick hb-chart-halo",children:a.label},a.f)),r.polys.map((a,o)=>(0,gr.jsxs)("g",{children:[(0,gr.jsx)("polygon",{className:"hb-radar-area",points:a.points.map(i=>i.join(",")).join(" "),fill:Nu(o),fillOpacity:.18,stroke:Nu(o),strokeWidth:2,strokeLinejoin:"round"}),a.points.map((i,l)=>(0,gr.jsx)("circle",{cx:i[0],cy:i[1],r:3.5,fill:Nu(o),stroke:"var(--hb-surface)",strokeWidth:1.5,opacity:n.hover===null||n.hover===l?1:.55},l))]},o)),r.axes.map(a=>(0,gr.jsx)("text",{className:"hb-radar-name hb-chart-axis",x:a.lx,y:a.ly,textAnchor:a.anchor,style:n.hover===a.i?{fill:"var(--hb-ink)",fontWeight:600}:void 0,children:a.label},a.i))]})})}var fn=S(E(),1);function NN({spec:e}){let t=dn(e,o=>{let i=fN(e,o),l=e.series[0]?.unit??e.unit;return{...i,n:i.points.length,locate:(s,c)=>{if(c<i.top-10||c>i.H)return null;let u=-1,d=1/0;return i.points.forEach((h,p)=>{let b=Math.abs(h.x-s);b<d&&([u,d]=[p,b])}),u<0?null:u},tip:s=>{let c=i.points[s];return c?{x:c.x,y:c.y,title:String(e.x[c.i]),rows:[{colour:c.out?"var(--hb-bad)":"var(--hb-accent)",name:e.series[0]?.name??"Reading",value:z(c.v,l)}],note:c.out?`${c.out==="above"?"above the upper":"below the lower"} limit (${z(c.out==="above"?i.ucl:i.lcl,l)})`:`within the limits (mean ${z(i.mean,l)})`}:null}}}),n=t.m,r=e.x.length-1,a=o=>o===0&&r>0?"start":o===r&&r>0?"end":"middle";return(0,fn.jsx)(pn,{spec:e,fallback:"Control chart",frame:t,height:n.H,label:`${e.title??"Control chart"}: mean ${z(n.mean,e.unit)}, ${n.outside} point${n.outside===1?"":"s"} outside the limits`,note:(0,fn.jsxs)("div",{className:"hb-chart-axis-note",children:["mean ",z(n.mean,e.unit)," \xB7 UCL ",z(n.ucl,e.unit)," \xB7 LCL ",z(n.lcl,e.unit),n.outside>0?` \xB7 ${n.outside} outside`:""]}),children:(0,fn.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(o=>(0,fn.jsxs)("g",{children:[(0,fn.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(o),y2:n.yAt(o),className:"hb-chart-rule"}),(0,fn.jsx)("text",{x:n.left-vt,y:n.yAt(o)+4,textAnchor:"end",className:"hb-chart-tick",children:z(o,e.unit)})]},o)),(0,fn.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.uclY,y2:n.uclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,fn.jsx)("line",{className:"hb-control-limit",x1:n.left,x2:n.right,y1:n.lclY,y2:n.lclY,stroke:"var(--hb-warn)",strokeDasharray:"5 4",strokeWidth:1.5}),(0,fn.jsx)("line",{className:"hb-control-mean",x1:n.left,x2:n.right,y1:n.meanY,y2:n.meanY,stroke:"var(--hb-ink-2)",strokeWidth:1.5}),n.limitLabels.map(o=>(0,fn.jsx)("text",{x:n.right+8,y:o.y+4,className:"hb-chart-tick",children:o.text},o.text)),(0,fn.jsx)("polyline",{className:"hb-control-line",points:n.points.map(o=>`${o.x},${o.y}`).join(" "),fill:"none",stroke:"var(--hb-accent)",strokeWidth:2,strokeLinejoin:"round"}),n.points.map((o,i)=>o.out?(0,fn.jsxs)("g",{opacity:br(t.hover,i),children:[(0,fn.jsx)("circle",{className:"hb-control-ring",cx:o.x,cy:o.y,r:10,fill:"none",stroke:"var(--hb-bad)",strokeWidth:2}),(0,fn.jsx)("circle",{className:"hb-control-out",cx:o.x,cy:o.y,r:5.5,fill:"var(--hb-bad)",stroke:"var(--hb-surface)",strokeWidth:1.5})]},o.i):(0,fn.jsx)("circle",{className:"hb-control-dot",cx:o.x,cy:o.y,r:t.hover===i?5.5:3.5,fill:"var(--hb-accent)",stroke:"var(--hb-surface)",strokeWidth:1.5},o.i)),n.xLabels.map(o=>(0,fn.jsx)("text",{x:n.xAt(o),y:n.base+19,textAnchor:a(o),className:"hb-chart-axis",children:String(e.x[o])},o))]})})}var Qn=S(E(),1);function AN({spec:e}){let t=dn(e,i=>{let l=bN(e,i),s=e.series[0]?.unit??e.unit;return{...l,n:l.dots.length,locate:(c,u)=>{let d=-1,h=1/0,p=1/0;return l.dots.forEach((b,x)=>{let y=Math.hypot(b.cx-c,b.cy-u)-b.r;y<=0?b.r<=h&&([d,h,p]=[x,b.r,-1/0]):y<=10&&p!==-1/0&&y<p&&([d,p]=[x,y])}),d<0?null:d},tip:c=>{let u=l.dots[c];return u?{x:u.cx,y:u.cy-u.r,title:u.name??`Point ${u.i+1}`,rows:[...l.numericX?[{colour:"var(--hb-line-strong)",name:e.xLabel??"x",value:z(u.x)}]:[],{colour:"var(--hb-accent)",name:cn(e.series,0),value:z(u.y,s)},...u.size!==null?[{colour:"var(--hb-accent)",name:e.series[1]?cn(e.series,1):"Size",value:z(u.size,e.series[1]?.unit)}]:[]]}:null}}}),n=t.m,r=e.series[0]?.unit??e.unit,a=n.dots.map((i,l)=>l).sort((i,l)=>n.dots[l].r-n.dots[i].r||i-l),o=e.yLabel??e.series[0]?.name;return(0,Qn.jsx)(pn,{spec:e,fallback:"Bubble",frame:t,height:n.H,label:`${e.title??"Bubble"}: ${n.dots.length} points${e.series[1]?`, bubble size is ${cn(e.series,1)}`:""}`,note:e.series[1]?(0,Qn.jsxs)("div",{className:"hb-chart-axis-note",children:["Bubble size = ",cn(e.series,1)]}):void 0,children:(0,Qn.jsxs)("g",{"aria-hidden":"true",children:[n.yTicks.map(i=>(0,Qn.jsxs)("g",{children:[(0,Qn.jsx)("line",{x1:n.left,x2:n.right,y1:i.y,y2:i.y,className:"hb-chart-rule"}),(0,Qn.jsx)("text",{x:n.left-vt,y:i.y+4,textAnchor:"end",className:"hb-chart-tick",children:i.text})]},i.v)),(0,Qn.jsx)("line",{x1:n.left,x2:n.right,y1:n.base,y2:n.base,className:"hb-chart-rule-strong"}),n.xTicks.map((i,l)=>(0,Qn.jsx)("text",{x:i.x,y:n.base+17,textAnchor:"middle",className:"hb-chart-axis",children:i.text},l)),o&&(0,Qn.jsx)("text",{x:n.left,y:n.top-8,className:"hb-chart-axis",children:o}),e.xLabel&&(0,Qn.jsx)("text",{x:n.right,y:n.H-2,textAnchor:"end",className:"hb-chart-axis",children:e.xLabel}),a.map(i=>{let l=n.dots[i];return(0,Qn.jsx)("circle",{className:"hb-bubble-dot",cx:l.cx,cy:l.cy,r:l.r,fill:"var(--hb-accent)",fillOpacity:.35,stroke:"var(--hb-accent)",strokeWidth:2,opacity:br(t.hover,i),children:(0,Qn.jsx)("title",{children:`${l.name??`Point ${l.i+1}`}: ${z(l.y,r)}${l.size!==null?` \xB7 size ${z(l.size)}`:""}`})},l.i)}),n.dots.map(i=>{if(!i.showName||!i.name)return null;let l=i.cx+i.r+4+Ft(i.name)<=n.W;return(0,Qn.jsx)("text",{className:"hb-bubble-name hb-chart-axis hb-chart-halo",x:l?i.cx+i.r+4:i.cx-i.r-4,y:i.cy+4,textAnchor:l?"start":"end",children:i.name},i.i)})]})})}var En=S(E(),1);function MN({spec:e}){let t=dn(e,a=>{let o=mN(e,a),i=e.series[0]?.unit??e.unit,l=(o.right-o.left)/Math.max(o.groups.length,1);return{...o,n:o.groups.length,locate:(s,c)=>c<o.top-8||c>o.H||s<o.left||s>o.right?null:Math.min(o.groups.length-1,Math.max(0,Math.floor((s-o.left)/l))),tip:s=>{let c=o.groups[s];return c?{x:c.x,y:o.yAt(c.max),title:c.label,note:`${c.n} value${c.n===1?"":"s"}`,rows:[{colour:"var(--hb-line-strong)",name:"Max",value:z(c.max,i)},{colour:"var(--hb-accent)",name:"Upper quartile",value:z(c.q3,i)},{colour:"var(--hb-accent)",name:"Median",value:z(c.med,i)},{colour:"var(--hb-accent)",name:"Lower quartile",value:z(c.q1,i)},{colour:"var(--hb-line-strong)",name:"Min",value:z(c.min,i)}]}:null}}}),n=t.m;if(!n.groups.length)return null;let r=n.groups.map(a=>a.med).sort((a,o)=>a-o);return(0,En.jsx)(pn,{spec:e,fallback:"Box plot",frame:t,height:n.H,label:`${e.title??"Box plot"} across ${n.groups.length} group${n.groups.length===1?"":"s"}: ${n.groups.map(a=>`${a.label} median ${z(a.med,e.unit)}`).join(", ")}`,note:n.groups.length>1?(0,En.jsxs)("div",{className:"hb-chart-axis-note",children:["middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest (median of medians ",z((r[Math.floor((r.length-1)/2)]+r[Math.ceil((r.length-1)/2)])/2,e.unit),")"]}):(0,En.jsx)("div",{className:"hb-chart-axis-note",children:"middle line = median \xB7 box = middle half \xB7 whiskers = lowest and highest"}),children:(0,En.jsxs)("g",{"aria-hidden":"true",children:[n.ticks.map(a=>(0,En.jsxs)("g",{children:[(0,En.jsx)("line",{x1:n.left,x2:n.right,y1:n.yAt(a),y2:n.yAt(a),className:"hb-chart-rule"}),(0,En.jsx)("text",{x:n.left-vt,y:n.yAt(a)+4,textAnchor:"end",className:"hb-chart-tick",children:z(a,e.unit)})]},a)),n.groups.map((a,o)=>(0,En.jsxs)("g",{opacity:br(t.hover,o),children:[(0,En.jsx)("line",{className:"hb-box-whisker",x1:a.x,x2:a.x,y1:n.yAt(a.min),y2:n.yAt(a.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,En.jsx)("line",{x1:a.x-a.w*.25,x2:a.x+a.w*.25,y1:n.yAt(a.max),y2:n.yAt(a.max),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,En.jsx)("line",{x1:a.x-a.w*.25,x2:a.x+a.w*.25,y1:n.yAt(a.min),y2:n.yAt(a.min),stroke:"var(--hb-ink-2)",strokeWidth:1.5}),(0,En.jsx)("rect",{className:"hb-box-box",x:a.x-a.w/2,y:n.yAt(a.q3),width:a.w,height:Math.max(2,n.yAt(a.q1)-n.yAt(a.q3)),rx:3,fill:"var(--hb-accent-soft)",stroke:"var(--hb-accent)",strokeWidth:2}),(0,En.jsx)("line",{className:"hb-box-median",x1:a.x-a.w/2,x2:a.x+a.w/2,y1:n.yAt(a.med),y2:n.yAt(a.med),stroke:"var(--hb-accent)",strokeWidth:3,strokeLinecap:"round"}),(0,En.jsx)("text",{className:"hb-chart-value hb-chart-halo",x:a.x+a.w/2+5,y:n.yAt(a.med)+4,children:z(a.med,e.unit)}),(0,En.jsx)("text",{className:"hb-chart-axis",x:a.x,y:n.base+19,textAnchor:"middle",children:a.label})]},o))]})})}var Jn=S(E(),1);function EN({spec:e}){let t=dn(e,r=>{let a=yN(e,r);return{...a,n:a.tiles.length,locate:(o,i)=>{let l=a.tiles.findIndex(s=>o>=s.x-1&&o<=s.x+s.w+1&&i>=s.y-1&&i<=s.y+s.h+1);return l<0?null:l},tip:o=>{let i=a.tiles[o];return i?{x:i.x+i.w/2,y:i.y+6,title:i.label,rows:[...a.heat&&i.changeText?[{colour:i.change!==null&&i.change<0?"var(--hb-bad)":"var(--hb-good)",name:"Change",value:i.changeText}]:[],...i.weightText?[{colour:"var(--hb-accent)",name:e.series[0]?.name??"Size",value:i.weightText}]:[],{colour:"var(--hb-line-strong)",name:"Share",value:`${Math.round(i.share*1e3)/10}%`}],note:i.showLabel?void 0:"Too small to label on the map"}:null}}}),n=t.m;return n.tiles.length?(0,Jn.jsx)(pn,{spec:e,fallback:n.heat?"Heatmap":"Treemap",frame:t,height:n.H,label:`${e.title??(n.heat?"Heatmap":"Treemap")}: ${n.tiles.length} parts${n.heat?", coloured by change":""}`,legend:n.heat?(0,Jn.jsxs)("div",{className:"hb-legend",children:[(0,Jn.jsxs)("span",{className:"hb-legend-item",children:[(0,Jn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-good)"}}),"Up"]}),(0,Jn.jsxs)("span",{className:"hb-legend-item",children:[(0,Jn.jsx)("i",{className:"hb-legend-dot",style:{background:"var(--hb-bad)"}}),"Down"]})]}):void 0,note:n.heat?(0,Jn.jsxs)("div",{className:"hb-chart-axis-note",children:[e.sizeBy==="move"?"Tile size = size of the move":"Tile size = weight"," \xB7 deeper colour = bigger move"]}):void 0,children:(0,Jn.jsx)("g",{children:n.tiles.map((r,a)=>(0,Jn.jsxs)("g",{opacity:br(t.hover,a),children:[(0,Jn.jsx)("rect",{className:"hb-treemap-tile",x:r.x,y:r.y,width:r.w,height:r.h,rx:3,fill:r.fill,stroke:t.hover===a?"var(--hb-ink)":"none",strokeWidth:2,children:(0,Jn.jsx)("title",{children:r.tip})}),r.showLabel&&(0,Jn.jsx)("text",{className:"hb-treemap-label",x:r.x+7,y:r.y+17,children:r.text}),r.showSecond&&(0,Jn.jsx)("text",{className:"hb-treemap-value",x:r.x+7,y:r.y+33,children:r.second})]},r.i))})}):null}var Ni=S(Q(),1);var et=S(E(),1),Au=168,Ti=Au/2,Si=80,CN=52;function Mu(e,t){let n=e*2*Math.PI;return[+(Ti+t*Math.sin(n)).toFixed(2),+(Ti-t*Math.cos(n)).toFixed(2)]}function BO(e,t,n){let r=Math.min(t,e+.9999),a=r-e>.5?1:0,[o,i]=Mu(e,Si),[l,s]=Mu(r,Si);if(n===0)return`M${Ti},${Ti} L${o},${i} A${Si},${Si} 0 ${a} 1 ${l},${s} Z`;let[c,u]=Mu(r,n),[d,h]=Mu(e,n);return`M${o},${i} A${Si},${Si} 0 ${a} 1 ${l},${s} L${c},${u} A${n},${n} 0 ${a} 0 ${d},${h} Z`}function LO(e){return e.length<=15?e:`${e.slice(0,14)}\u2026`}function ax(e,t){return e==="Other"?"var(--hb-muted)":Ce(t)}function RN({spec:e}){let[t,n]=(0,Ni.useState)(null),[r,a]=(0,Ni.useState)(null),[o,i]=(0,Ni.useState)(null),l=(0,Ni.useContext)(un),s=(0,Ni.useRef)(null),c=e.height??Au,u=c/Au,d=e.series[0].data,h=d.reduce((I,M)=>I+M,0),p=e.series[0].unit??e.unit,b=e.type==="donut",x=b?CN:0,y=[],f=0;for(let I of d)y.push({start:f,end:f+I/h}),f+=I/h;let g=p==="%",m=d.indexOf(Math.max(...d)),v=e.center&&(e.center.value||e.center.label)?{value:e.center.value,label:e.center.label}:g?{value:Jd(d[m]/h),label:String(e.x[m])}:{value:z(h,p),label:"Total"};function w(I){let M=String(e.x[I]);return[{colour:ax(M,I),name:cn(e.series,0),value:z(d[I],p,{full:!0})}]}function k(I){n(I);let M=s.current,X=M?.parentElement;if(I===null||!M||!X)return a(null);let[ee,W]=Mu((y[I].start+y[I].end)/2,b?(Si+CN)/2:Si*.6),D=M.getBoundingClientRect(),re=X.getBoundingClientRect();a({x:D.left-re.left+ee*u,y:D.top-re.top+W*u,title:String(e.x[I]),rows:w(I),note:g?void 0:Ug(d,d[I]),key:String(e.x[I])})}function T(I){k(I),!l&&i({at:I,detail:{datum:String(e.x[I]),x:String(e.x[I]),chartTitle:e.title,kind:Zr[e.type],rows:w(I),note:g?void 0:Ug(d,d[I]),source:e.source}})}let N=()=>{i(null),s.current?.focus()},C=I=>{(I!==null||!o)&&k(I)},A=I=>t!==null?t===I?1:.5:e.highlight!==void 0?e.highlight===I?1:.55:1,H=I=>M=>M.pointerType==="mouse"&&C(I);return(0,et.jsxs)(et.Fragment,{children:[(0,et.jsxs)("figure",{className:"hb-card hb-chart hb-pie",children:[(0,et.jsx)("figcaption",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),!b&&(0,et.jsxs)("div",{className:"hb-chart-figure",children:[(0,et.jsx)("span",{className:"hb-chart-big",children:v.value}),(0,et.jsx)("span",{className:"hb-chart-at",children:v.label})]}),(0,et.jsxs)("div",{className:"hb-pie-body",children:[(0,et.jsxs)("svg",{ref:s,width:c,height:c,viewBox:`0 0 ${Au} ${Au}`,className:"hb-pie-svg",role:"img","aria-label":Is(e),...Gr(d.length,t,C,!1,()=>t!==null&&T(t)),children:[y.map((I,M)=>(0,et.jsx)("path",{d:BO(I.start,I.end,x),fill:ax(String(e.x[M]),M),opacity:A(M),className:"hb-slice",onClick:()=>T(M),onPointerEnter:H(M),onPointerLeave:H(null)},M)),b&&(0,et.jsxs)("g",{textAnchor:"middle",pointerEvents:"none",children:[(0,et.jsx)("text",{x:Ti,y:Ti-2,className:"hb-pie-total",children:v.value}),(0,et.jsx)("text",{x:Ti,y:Ti+15,className:"hb-chart-axis",children:LO(v.label)})]})]}),(0,et.jsx)("table",{className:"hb-pie-legend",children:(0,et.jsx)("tbody",{children:d.map((I,M)=>(0,et.jsxs)("tr",{onClick:()=>T(M),onPointerEnter:H(M),onPointerLeave:H(null),style:{opacity:A(M)},children:[(0,et.jsx)("td",{className:"hb-pie-swatch",children:(0,et.jsx)("i",{style:{background:ax(String(e.x[M]),M)}})}),(0,et.jsx)("td",{className:"hb-pie-name",children:e.x[M]}),!g&&(0,et.jsx)("td",{className:"hb-pie-value",children:z(I,p)}),(0,et.jsx)("td",{className:"hb-pie-share",children:Jd(I/h)})]},M))})}),(0,et.jsx)(pr,{tip:r})]}),e.caveat&&(0,et.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,et.jsx)("div",{className:"hb-chart-source",children:e.source})]}),o&&(0,et.jsx)(Qr,{detail:o.detail,onClose:N})]})}var zr=S(Q(),1);var kt=S(E(),1),_O=28;function ON({spec:e}){let t=(0,zr.useRef)(null),n=(0,zr.useRef)(null),r=Ht(t),[a,o]=(0,zr.useState)(null),[i,l]=(0,zr.useState)(null),s=(0,zr.useContext)(un),c=(0,zr.useRef)(null),u=(0,zr.useMemo)(()=>ep(e,null),[e]),d=(0,zr.useMemo)(()=>PT(e,r,u),[e,r,u]),h=(0,zr.useMemo)(()=>a===null||!d.dots[a]?null:{...Wg(e,a,d),key:zN(d.dots[a])},[e,a,d]);function p(m){let v=b(m);v!==void 0&&o(v)}function b(m){let v=n.current?.getBoundingClientRect();if(!v||!v.width)return;let w=(m.clientX-v.left)/v.width*d.W,k=(m.clientY-v.top)/v.height*d.H,T=-1,N=_O;return d.dots.forEach((C,A)=>{let H=Math.hypot(C.cx-w,C.cy-k);H<=N&&([T,N]=[A,H])}),T<0?null:T}function x(m){let v=Wg(e,m,d);return{datum:v.title,x:zN(d.dots[m]),chartTitle:e.title,kind:Zr.scatter,rows:v.rows,note:`Point ${m+1} of ${d.dots.length}`,source:e.source}}let y=m=>m!==null&&!s&&l({at:m,detail:x(m)}),f=()=>{l(null),n.current?.focus()},g=m=>{(m!==null||!i)&&o(m)};return(0,kt.jsxs)(kt.Fragment,{children:[(0,kt.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,kt.jsx)("figcaption",{className:"hb-chart-head",children:(0,kt.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Scatter"})}),(0,kt.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,kt.jsxs)("svg",{ref:n,width:"100%",height:d.H,viewBox:`0 0 ${d.W} ${d.H}`,className:"hb-chart-svg",role:"img","aria-label":$O(e,d),...Gr(d.dots.length,a,g,!1,()=>y(a)),onPointerDown:m=>{c.current={x:m.clientX,y:m.clientY},p(m)},onPointerMove:m=>(m.buttons||m.pointerType==="mouse")&&p(m),onPointerLeave:()=>g(null),onClick:m=>{let v=c.current;if(v&&Math.abs(m.clientX-v.x)+Math.abs(m.clientY-v.y)<8){let w=b(m)??null;w!==null&&(o(w),y(w))}},children:[(0,kt.jsx)(DO,{spec:e,layout:d}),d.dots.map((m,v)=>(0,kt.jsx)("circle",{cx:m.cx,cy:m.cy,r:"4",fill:Ce(m.series),opacity:a===null||a===v?1:.55,className:"hb-chart-dot",children:(0,kt.jsx)("title",{children:HO(e,m)})},`${m.series}-${v}`))]}),(0,kt.jsx)(pr,{tip:h})]}),e.series.length>1&&(0,kt.jsx)(gl,{series:e.series}),e.source&&(0,kt.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,kt.jsx)(Qr,{detail:i.detail,onClose:f})]})}function DO({spec:e,layout:t}){return(0,kt.jsxs)("g",{"aria-hidden":"true",children:[t.yTicks.map(n=>(0,kt.jsxs)("g",{children:[(0,kt.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,kt.jsx)("text",{x:t.left-vt,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:z(n,e.unit)})]},n)),(0,kt.jsx)("line",{x1:t.left,x2:t.right,y1:t.base,y2:t.base,className:"hb-chart-rule"}),t.xTicks.map(n=>(0,kt.jsx)("text",{x:t.xAt(n),y:t.H-8,textAnchor:"middle",className:"hb-chart-axis",children:z(n)},n))]})}function zN(e){return e.series===0?e.point.label:void 0}function HO(e,t){let n=mu(e.title),r=`${n.x??"x"} ${z(t.x)}, ${n.y??"y"} ${z(t.y)}`;return t.point.label?`${r}, ${t.point.label}`:r}function $O(e,t){let n=e.title??"Scatter",r=t.dots;if(!r.length)return`${n}: no points with two numbers`;let a=mu(e.title),o=l=>{let s=Math.min(...l),c=Math.max(...l);return s===c?z(s):`${z(s)} to ${z(c)}`},i=`${r.length} point${r.length===1?"":"s"}`;return`${n}: ${a.x??"x"} ${o(r.map(l=>l.x))}, ${a.y??"y"} ${o(r.map(l=>l.y))}, ${i}`}var ya=S(Q(),1);var Qe=S(E(),1);function BN({spec:e}){let t=(0,ya.useRef)(null),n=(0,ya.useRef)(null),r=Ht(t),[a,o]=(0,ya.useState)(null),[i,l]=(0,ya.useState)(null),s=(0,ya.useContext)(un),c=(0,ya.useRef)(null),u=(0,ya.useMemo)(()=>XT(e,r),[e,r]),d=a===null||!u.bars[a]?null:{...Zg(e,a,u),key:String(e.x[a])},h=e.series[0]?.unit??e.unit,p=u.bars.length-1,b=a??(u.bars[p]?p:null),x=b===null?null:u.bars[b];function y(k){let T=f(k);T!==void 0&&o(T)}function f(k){let T=n.current?.getBoundingClientRect();if(!T||!T.width)return;let N=(k.clientX-T.left)/T.width*u.W,C=-1,A=u.slot/2;return u.bars.forEach((H,I)=>{if(H===null)return;let M=Math.abs(u.xAt(I)-N);M<=A&&([C,A]=[I,M])}),C<0?null:C}function g(k){let T=Zg(e,k,u),N=u.bars[k]?.total?"Total":Zr.waterfall;return{datum:T.title,x:String(e.x[k]),chartTitle:e.title,kind:N,rows:T.rows,note:T.note,source:e.source}}let m=k=>{k===null||s||!u.bars[k]||l({at:k,detail:g(k)})},v=()=>{l(null),n.current?.focus()},w=k=>{(k!==null||!i)&&o(k)};return(0,Qe.jsxs)(Qe.Fragment,{children:[(0,Qe.jsxs)("figure",{className:"hb-card hb-chart",children:[(0,Qe.jsx)("figcaption",{className:"hb-chart-head",children:(0,Qe.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0]?.name??"Waterfall"})}),e.figure!==!1&&x!==null&&(0,Qe.jsxs)("div",{className:"hb-chart-figure",children:[(0,Qe.jsx)("span",{className:"hb-chart-big",children:z(x.to,h)}),(0,Qe.jsx)("span",{className:"hb-chart-at",children:e.x[b]})]}),(0,Qe.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,Qe.jsxs)("svg",{ref:n,width:"100%",height:u.H,viewBox:`0 0 ${u.W} ${u.H}`,className:"hb-chart-svg",role:"img","aria-label":PO(e,u),...Gr(u.bars.length,a,w,!1,()=>m(a)),onPointerDown:k=>{c.current={x:k.clientX,y:k.clientY},y(k)},onPointerMove:k=>(k.buttons||k.pointerType==="mouse")&&y(k),onPointerLeave:()=>w(null),onClick:k=>{let T=c.current;if(T&&Math.abs(k.clientX-T.x)+Math.abs(k.clientY-T.y)<8){let N=f(k)??null;N!==null&&(o(N),m(N))}},children:[(0,Qe.jsx)(UO,{spec:e,layout:u}),(0,Qe.jsx)("g",{"aria-hidden":"true",children:u.bars.map((k,T)=>{let N=T?u.bars[T-1]:null;if(!k||!N)return null;let C=u.yAt(N.to);return(0,Qe.jsx)("line",{x1:u.xAt(T-1)+u.bar/2,x2:u.xAt(T)-u.bar/2,y1:C,y2:C,className:"hb-waterfall-link"},T)})}),u.bars.map((k,T)=>k===null?null:(0,Qe.jsx)("path",{d:yu(u.xAt(T)-u.bar/2,u.bar,u.yAt(k.from),u.yAt(k.to)),fill:IO(k),opacity:a===null||a===T?1:.55,className:"hb-chart-bar",children:(0,Qe.jsx)("title",{children:jO(k,String(e.x[T]),h)})},T)),u.valueLabels&&u.bars.map((k,T)=>k===null?null:(0,Qe.jsx)("text",{x:u.xAt(T),y:k.to>=k.from?u.yAt(k.to)-6:u.yAt(k.to)+14,textAnchor:"middle",className:"hb-chart-value",children:cp(k,h)},T)),(0,Qe.jsx)("g",{"aria-hidden":"true",children:u.labels.map((k,T)=>(0,Qe.jsx)("text",{x:u.xAt(T),y:u.H-7,textAnchor:"middle",className:"hb-chart-axis",children:k},T))})]}),(0,Qe.jsx)(pr,{tip:d})]}),e.source&&(0,Qe.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,Qe.jsx)(Qr,{detail:i.detail,onClose:v})]})}function IO(e){return e.total?Ce(0):e.to>=e.from?"var(--hb-good)":"var(--hb-warn)"}function UO({spec:e,layout:t}){return(0,Qe.jsxs)("g",{"aria-hidden":"true",children:[t.ticks.map(n=>(0,Qe.jsxs)("g",{children:[(0,Qe.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(n),y2:t.yAt(n),className:"hb-chart-rule"}),(0,Qe.jsx)("text",{x:t.left-vt,y:t.yAt(n)+4,textAnchor:"end",className:"hb-chart-tick",children:z(n,e.unit)})]},n)),(0,Qe.jsx)("line",{x1:t.left,x2:t.right,y1:t.yAt(0),y2:t.yAt(0),className:"hb-chart-rule-strong"})]})}function jO(e,t,n){if(e.total)return`${t}, total ${z(e.to,n)}`;let r=e.to-e.from;return`${t}, ${r<0?"minus":"plus"} ${z(Math.abs(r),n)}, balance ${z(e.to,n)}`}function PO(e,t){let n=t.bars.filter(o=>o!==null),r=e.title??"Waterfall";if(!n.length)return`${r}: no point with a value`;let a=e.series[0]?.unit??e.unit;return`${r}: ${n.length} of ${e.x.length} bars, balance ${z(n[n.length-1].to,a)}`}var ox=S(Q(),1),Ai=(0,ox.createContext)(null),No=(0,ox.createContext)(null);var le=S(E(),1),XO=60;function Fs({spec:e,pointInfo:t}){let n=(0,bn.useContext)(No),r=(0,bn.useMemo)(()=>n===null?e:{...e,height:n,roomy:!0},[e,n]);return(0,le.jsx)(wu.Provider,{value:t,children:(0,le.jsx)(YO,{spec:r})})}function YO({spec:e}){return e.type==="gauge"?(0,le.jsx)(vN,{spec:e}):e.type==="bullet"?(0,le.jsx)(wN,{spec:e}):e.type==="funnel"?(0,le.jsx)(kN,{spec:e}):e.type==="pareto"?(0,le.jsx)(SN,{spec:e}):e.type==="radar"?(0,le.jsx)(TN,{spec:e}):e.type==="control"?(0,le.jsx)(NN,{spec:e}):e.type==="bubble"?(0,le.jsx)(AN,{spec:e}):e.type==="box"?(0,le.jsx)(MN,{spec:e}):e.type==="treemap"?(0,le.jsx)(EN,{spec:e}):e.type==="pie"||e.type==="donut"?(0,le.jsx)(RN,{spec:e}):e.type==="scatter"?(0,le.jsx)(ON,{spec:e}):e.type==="waterfall"?(0,le.jsx)(BN,{spec:e}):ul(e)==="hbar"?(0,le.jsx)(uN,{spec:e}):(0,le.jsx)(FO,{spec:e})}function FO({spec:e}){let t=(0,bn.useRef)(null),n=(0,bn.useRef)(null),r=Ht(t),[a,o]=(0,bn.useState)(null),[i,l]=(0,bn.useState)(null),s=(0,bn.useRef)(null),c=(0,bn.useContext)(un),u=(0,bn.useId)().replace(/[^a-zA-Z0-9]/g,""),d=e.x.length,h=e.type==="stacked"||e.type==="area",p=(0,bn.useMemo)(()=>h?wT(e.series,d):null,[e,d,h]),b=(0,bn.useMemo)(()=>ep(e,p),[e,p]),x=(0,bn.useMemo)(()=>UT(e,r,b),[e,r,b]),y=(0,bn.useMemo)(()=>a===null?null:{...Vg(e,a,x),key:String(e.x[a])},[e,a,x]);function f(C){let A=g(C);A!==null&&o(A)}function g(C){let A=n.current?.getBoundingClientRect();if(!A||!A.width)return null;let H=(C.clientX-A.left)/A.width*x.W,I=0;for(let M=1;M<d;M++)Math.abs(x.xAt(M)-H)<Math.abs(x.xAt(I)-H)&&(I=M);return I}function m(C){let A=Vg(e,C,x);return{datum:A.title,x:String(e.x[C]),chartTitle:e.title,kind:Zr[e.type],rows:A.rows,note:A.note,source:e.source}}let v=C=>C!==null&&!c&&l({at:C,detail:m(C)}),w=()=>{l(null),n.current?.focus()},k=C=>{(C!==null||!i)&&o(C)},T=e.type==="combo"||e.type==="bar"&&e.series.length>1||e.type==="line"&&e.series.length>1,N=e.type==="line"&&d>=XO;return(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("figure",{className:`hb-card hb-chart${N?" hb-chart-wide":""}`,children:[(0,le.jsx)(KO,{spec:e,hover:a}),(0,le.jsxs)("div",{ref:t,className:"hb-chart-plot",children:[(0,le.jsxs)("svg",{ref:n,width:"100%",height:x.H,viewBox:`0 0 ${x.W} ${x.H}`,className:"hb-chart-svg",role:"img","aria-label":Is(e),...Gr(d,a,k,!1,()=>v(a)),onPointerDown:C=>{s.current={x:C.clientX,y:C.clientY},f(C)},onPointerMove:C=>(C.buttons||C.pointerType==="mouse")&&f(C),onPointerLeave:()=>k(null),onClick:C=>{let A=s.current;if(A&&Math.abs(C.clientX-A.x)+Math.abs(C.clientY-A.y)<8){let H=g(C);H!==null&&(o(H),v(H))}},children:[(0,le.jsx)(GO,{spec:e,layout:x}),(0,le.jsx)(VO,{spec:e,layout:x}),e.type==="range"&&x.ticks.length>0&&(0,le.jsx)(tx,{spec:e,layout:x}),e.type==="line"&&(0,le.jsx)(eN,{spec:e,layout:x,gid:u,hover:a}),e.type==="bar"&&(0,le.jsx)(nN,{spec:e,layout:x,hover:a}),e.type==="stacked"&&p&&(0,le.jsx)(rN,{bands:p,layout:x,hover:a}),e.type==="area"&&p&&(0,le.jsx)(lN,{bands:p,layout:x}),e.type==="combo"&&(0,le.jsx)(aN,{spec:e,layout:x,hover:a}),e.type==="histogram"&&(0,le.jsx)(oN,{spec:e,layout:x,hover:a}),e.type==="range"&&(0,le.jsx)(iN,{spec:e,layout:x,hover:a}),(e.type==="area"||e.type==="combo")&&a!==null&&(0,le.jsx)(nx,{layout:x,at:a})]}),(0,le.jsx)(pr,{tip:y})]}),T&&(0,le.jsx)(gl,{series:e.series}),h&&e.series.length>1&&(0,le.jsx)(gl,{series:e.series,at:a??ix(e),unit:e.unit}),e.caveat&&(0,le.jsx)("div",{className:"hb-chart-caveat",children:e.caveat}),e.source&&(0,le.jsx)("div",{className:"hb-chart-source",children:e.source})]}),i&&(0,le.jsx)(Qr,{detail:i.detail,onClose:w})]})}function ix(e){let{last:t}=pl(e.series[0].data);return t<0?e.x.length-1:t}function LN(e){return e.type!=="bar"&&e.type!=="combo"?!1:!e.x.every(yT)}function qO(e){let t=e.series[0].data;if(e.type==="histogram")return Math.max(jg(t).tallest,0);if(!LN(e))return ix(e);let n=ix(e);return t.forEach((r,a)=>{let o=t[n]??null;r!==null&&(o===null||r>o)&&(n=a)}),n}function KO({spec:e,hover:t}){let n=e.type==="stacked"||e.type==="area",r=e.type==="line"?Hg(e.series[0].data):null,a=t??qO(e),o=e.series[0],i=n?e.unit:o.unit??e.unit,l=e.type==="histogram",s=e.type==="range"?o.span?.[a]??null:null,c=l?jg(o.data):null,u=l?o.data[a]??null:s?s.now??xu(s.low,s.high,i):n?kT(e.series,a):o.data[a]??null,d=n?[]:e.series.slice(1),h=e.figure!==!1,p=[t!==null||l||s||LN(e)?String(e.x[a]):"",c?`${c.total} counted`:"",s&&s.now!==null&&s.low!==null&&s.high!==null?xu(s.low,s.high,i):""].filter(Boolean).join(" \xB7 ");return(0,le.jsxs)(le.Fragment,{children:[(0,le.jsxs)("figcaption",{className:"hb-chart-head",children:[(0,le.jsx)("span",{className:"hb-chart-title",children:e.title??e.series[0].name??"Chart"}),r!==null&&h&&(0,le.jsxs)("span",{className:`hb-chip ${r>=0?"hb-chip-good":"hb-chip-warn"}`,children:[r>=0?"\u25B2":"\u25BC"," ",Math.abs(r).toFixed(1),"%"]})]}),h&&(0,le.jsxs)("div",{className:"hb-chart-figure",children:[(0,le.jsx)("span",{className:"hb-chart-big",children:u===null?"\u2013":typeof u=="string"?u:z(u,i)}),(0,le.jsxs)("span",{className:"hb-chart-at",children:[p,d.map((b,x)=>{let y=b.data[a]??null;return y===null?null:(0,le.jsxs)("span",{className:"hb-chart-other",children:[b.name?`${b.name} `:"",z(y,b.unit??e.unit)]},x)})]})]})]})}function GO({spec:e,layout:t}){let n=e.x.length-1,r=a=>t.slotted?"middle":a===0&&n>0?"start":a===n&&n>0?"end":"middle";return(0,le.jsxs)("g",{children:[t.xLabels.map(a=>(0,le.jsx)("text",{x:t.xAt(a),y:t.base+19,textAnchor:r(a),className:"hb-chart-axis",children:String(e.x[a])},a)),t.axisZero&&(0,le.jsx)("text",{x:t.axisZero.x,y:t.base+19,textAnchor:"middle",className:"hb-chart-axis hb-chart-axis-zero",children:t.axisZero.text})]})}function VO({spec:e,layout:t}){return(0,le.jsxs)("g",{children:[e.yLabel&&(0,le.jsx)("text",{x:t.left,y:t.top-6,className:"hb-chart-axis",children:e.yLabel}),e.xLabel&&(0,le.jsx)("text",{x:t.left,y:t.H-2,className:"hb-chart-axis",children:e.xLabel})]})}var Rt=S(E(),1);function _N({title:e,inputs:t,outputs:n,chart:r}){let[a,o]=Dn({door:"identity",initial:()=>Object.fromEntries(t.map(c=>[c.id,c.value])),revive:c=>{if(!c||typeof c!="object"||Array.isArray(c))return null;let u=new Set(t.map(h=>h.id)),d={};for(let[h,p]of Object.entries(c))u.has(h)&&typeof p=="number"&&isFinite(p)&&(d[h]=p);return d},stored:c=>c}),i=(0,lx.useMemo)(()=>new Map(t.map(c=>[c.id,a[c.id]??c.value])),[t,a]),l=(c,u)=>o({...a,[c]:u}),s=(0,lx.useMemo)(()=>r?LT(r,i):null,[r,i]);return(0,Rt.jsxs)("div",{className:"hb-card hb-calc",children:[e&&(0,Rt.jsx)("div",{className:"hb-card-title",children:(0,Rt.jsx)(de,{text:e})}),t.map(c=>(0,Rt.jsx)(sx,{input:c,value:i.get(c.id)??c.value,onMove:u=>l(c.id,u)},c.id)),n.length>0&&(0,Rt.jsx)("div",{className:"hb-calc-results",children:n.map((c,u)=>(0,Rt.jsx)(WO,{output:c,values:i},u))}),s&&(0,Rt.jsx)(Fs,{spec:s})]})}function sx({input:e,value:t,onMove:n}){return(0,Rt.jsxs)("label",{className:"hb-calc-slider",children:[(0,Rt.jsxs)("span",{className:"hb-calc-head",children:[(0,Rt.jsx)("span",{className:"hb-calc-label",children:(0,Rt.jsx)(de,{text:e.label})}),(0,Rt.jsx)("span",{className:"hb-calc-value",children:He(t,e.unit)})]}),(0,Rt.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:t,onChange:r=>n(Number(r.target.value))}),(0,Rt.jsxs)("span",{className:"hb-calc-ends",children:[(0,Rt.jsx)("span",{children:He(e.min,e.unit)}),(0,Rt.jsx)("span",{children:He(e.max,e.unit)})]})]})}function WO({output:e,values:t}){let n=hl(e.formula,t);return(0,Rt.jsxs)("div",{className:"hb-calc-result",children:[(0,Rt.jsx)("div",{className:"hb-calc-result-label",children:(0,Rt.jsx)(de,{text:e.label})}),(0,Rt.jsx)("div",{className:"hb-calc-result-value","aria-live":"polite",children:n===null?"\u2013":He(n,e.unit)})]})}var ZO=6,QO=6,JO=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/;function DN(e,t){let n=[];if((ne([e.inputs,e.sliders])??[]).forEach((u,d)=>{let h=t.at("inputs").at(d),p=cx(u,h);if(p){if(n.some(b=>b.id===p.id)){h.drop(`input id "${p.id}" is used twice`);return}n.push(p)}}),!n.length)return t.drop("calculator has no usable input");let a=F(n,ZO,t,"inputs"),o=a.map(u=>u.id),i=[];(ne([e.outputs,e.results])??[]).forEach((u,d)=>{let h=eB(u,o,t.at("outputs").at(d));h&&i.push(h)});let s=R([e.title],80),c=e.chart===void 0?void 0:BT(e.chart,o,t.at("chart"));return B({type:"calculator",title:s,inputs:a,outputs:F(i,QO,t,"outputs"),chart:c})}function cx(e,t){if(!e||typeof e!="object")return t.drop("input is not an object");let n=R([e.id,e.name,e.key],24);if(!n||!JO.test(n)||xi(n))return t.drop(`input needs an id like "p" or "rate" (got ${JSON.stringify(n??null)})`);let r=R([e.label,e.title],40)??n,a=P(e.value)??P(e.default),o=P(e.min)??0,i=P(e.max)??tB(a);if(i<=o)return t.drop("input's max must be above its min");let l=nB(P(e.step))??ux((i-o)/100),s=Math.min(i,Math.max(o,a??o));return B({id:n,label:r,min:o,max:i,step:l,value:s,unit:R([e.unit],12)})}function eB(e,t,n){if(!e||typeof e!="object")return n.drop("output is not an object");let r=R([e.label,e.title,e.name],40),a=R([e.formula,e.expr,e.value],300);if(!r||!a)return n.drop("output needs a label and a formula");try{let o=Ya(Fa(a)).filter(i=>!t.includes(i));o.length&&n.drop(`formula uses ${o.join(", ")}, which no input has; shows \u2013`)}catch(o){n.drop(`formula can't be read (${o.message}); shows \u2013`)}return B({label:r,formula:a,unit:R([e.unit],12)})}function tB(e){return e!==null&&e>0?e*2:100}function nB(e){return e!==null&&e>0?e:null}function ux(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return n<1.5?t:n<3.5?2*t:n<7.5?5*t:10*t}var mx=S(Q(),1);var Or=S(Q(),1),qs=S(E(),1),HN=(0,Or.createContext)(null);function Va({has:e,inline:t=!1,children:n}){let[r,a]=(0,Or.useState)(null),o=(0,Or.useCallback)((i,l)=>{a(s=>l!=null?{owner:i,peek:l}:s?.owner===i?null:s)},[]);return(0,qs.jsxs)(HN.Provider,{value:t?null:o,children:[n,e&&!t&&(0,qs.jsx)("div",{className:"hb-info-peeks",children:r&&(0,qs.jsx)("div",{className:"hb-info-peek-at",children:r.peek},r.owner)})]})}function Br({peek:e}){let t=(0,Or.useContext)(HN),n=(0,Or.useId)();return(0,Or.useLayoutEffect)(()=>{t?.(n,e)}),(0,Or.useLayoutEffect)(()=>()=>t?.(n,null),[t,n]),e==null||t?null:(0,qs.jsx)("div",{className:"hb-info-peek-at",children:e})}var ra=S(Q(),1);var mt=S(Q(),1);var fp=S(Q(),1),rB=640,aB=`(max-width: ${rB}px)`;function $N(){return typeof window>"u"||typeof window.matchMedia!="function"?null:window.matchMedia(aB)}function oB(){return $N()?.matches===!0}function bp(){let[e,t]=(0,fp.useState)(oB);return(0,fp.useEffect)(()=>{let n=$N();if(!n||typeof n.addEventListener!="function")return;let r=()=>t(n.matches===!0);return r(),n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[]),e}var hx=S(E(),1),IN=560,Wa=(0,mt.createContext)(null),dx=(0,mt.createContext)(0),iB={wide:!1,open:null,toggle:()=>{},close:()=>{},update:()=>{},showPeek:()=>{},recheck:()=>{}};function UN(){return(0,mt.useContext)(Wa)??iB}function lB(e,t){return e?"sheet":t>=IN?"panel":"peek"}function mp({boardRef:e,children:t}){let n=cB(e),r=n>=IN,a=bp(),{detailSheet:o}=(0,mt.useContext)(ce),l=lB(a&&o!==!1,n),[s,c]=(0,mt.useState)(null),u=(0,mt.useRef)(0),d=(0,mt.useCallback)(f=>{let g=++u.current;c(m=>m?.id===f.id?null:{...f,mode:l,opening:g})},[l]),h=(0,mt.useCallback)(()=>c(null),[]),p=(0,mt.useCallback)((f,g)=>{c(m=>m&&gp(m,f.id,f.anchor,g)&&!sB(m,f)?{...f,mode:m.mode,opening:m.opening}:m)},[]),b=(0,mt.useCallback)(f=>{c(g=>g&&g.id===f&&g.mode!=="peek"?{...g,mode:"peek"}:g)},[]);(0,mt.useLayoutEffect)(()=>{c(f=>f&&f.mode!==l?{...f,mode:l}:f)},[l]);let[,x]=(0,mt.useReducer)(f=>f+1,0);(0,mt.useLayoutEffect)(()=>{c(f=>f&&!f.anchor.isConnected?null:f)});let y=(0,mt.useMemo)(()=>({wide:r,open:s,toggle:d,close:h,update:p,showPeek:b,recheck:x}),[r,s,d,h,p,b]);return(0,hx.jsx)(Wa.Provider,{value:y,children:(0,hx.jsx)(dx.Provider,{value:n,children:t})})}function gp(e,t,n,r){return e.anchor===n?!0:e.id===t&&!e.anchor.isConnected&&(r===void 0||r===e.anchor)}function sB(e,t){return e.id===t.id&&e.anchor===t.anchor&&e.title===t.title&&e.meta===t.meta&&JSON.stringify(e.act)===JSON.stringify(t.act)&&JSON.stringify(e.sum)===JSON.stringify(t.sum)&&(e.info===t.info||JSON.stringify(e.info)===JSON.stringify(t.info))}function cB(e){let[t,n]=(0,mt.useState)(0);return(0,mt.useLayoutEffect)(()=>{let r=e.current;if(!r)return;let a=()=>n(Math.round(r.getBoundingClientRect().width));if(a(),typeof ResizeObserver>"u")return;let o=new ResizeObserver(a);return o.observe(r),()=>o.disconnect()},[e]),t}var yl=S(E(),1);function px(e){return e==="Details"?e:`Details: ${e}`}function jN({title:e,expanded:t,onToggle:n,ref:r}){let a=i=>{i.stopPropagation(),n()},o=i=>{(i.key==="Enter"||i.key===" ")&&i.stopPropagation()};return(0,yl.jsx)("button",{ref:r,type:"button",className:"hb-info-mark","aria-expanded":t,"aria-label":px(e),onClick:a,onKeyDown:o,children:(0,yl.jsxs)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[(0,yl.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,yl.jsx)("path",{d:"M12 11v5.5"}),(0,yl.jsx)("circle",{cx:"12",cy:"7.6",r:"0.7",fill:"currentColor"})]})})}var na=S(Q(),1);var wl=S(Q(),1);var wa=S(Q(),1);var vl=S(Q(),1);var Fe=S(E(),1),uB=4;function PN({block:e}){let t=Ct(),[n,r]=(0,vl.useState)(new Set),[a,o]=(0,vl.useState)(null);if(!t)return(0,Fe.jsxs)("div",{className:"hb-text",role:"note",children:[e.title?`${e.title} \u2014 `:"","Photos hidden"]});let i=e.images.map((c,u)=>({photo:c,i:u})).filter(({photo:c})=>!n.has(c.url));if(!i.length)return null;let l=c=>r(u=>new Set(u).add(c)),s=i.length>=uB;return(0,Fe.jsxs)("figure",{className:s?"hb-photos hb-photos-grid":"hb-photos",children:[e.title&&(0,Fe.jsx)("figcaption",{className:"hb-chart-title",children:e.title}),(0,Fe.jsx)(Va,{has:i.some(({photo:c})=>c.info?.length),inline:s,children:(0,Fe.jsx)("div",{className:"hb-photo-strip",children:i.map(({photo:c,i:u})=>(0,Fe.jsx)(hB,{photo:c,grid:s,id:`images.${u}`,onOpen:()=>o(c),onFail:()=>l(c.url)},c.url))})}),a&&(0,Fe.jsx)(fx,{photo:a,onClose:()=>o(null)})]})}function hB({photo:e,grid:t,id:n,onOpen:r,onFail:a}){let o=ct({info:e.info,title:e.infoTitle??e.caption??"Photo",id:n}),{externalResources:i}=(0,vl.useContext)(ce),l=i?(0,Fe.jsx)("a",{className:"hb-photo-download",href:e.url,download:e.caption||"photo","aria-label":`Download ${e.caption??"photo"}`,onClick:d=>d.stopPropagation(),children:(0,Fe.jsx)("span",{"aria-hidden":"true",children:"\u2193"})}):null,s=(0,Fe.jsx)("img",{src:e.url,alt:e.caption??"",loading:"lazy",referrerPolicy:"no-referrer",onError:a}),c=(0,Fe.jsxs)(Fe.Fragment,{children:[e.caption&&(0,Fe.jsx)("span",{className:"hb-photo-caption",children:e.caption}),e.source&&(0,Fe.jsx)("span",{className:"hb-photo-source",children:e.source})]}),u=t?(0,Fe.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,Fe.jsx)("button",{type:"button",className:"hb-photo-open",onClick:r,"aria-label":e.caption??"Open photo",children:s}),(0,Fe.jsxs)("div",{className:"hb-photo-text",children:[(0,Fe.jsx)("button",{type:"button",className:"hb-photo-label",onClick:r,children:c}),l]}),o.mark]}):(0,Fe.jsxs)("div",{className:o.has?"hb-photo hb-photo-info":"hb-photo",children:[(0,Fe.jsxs)("button",{type:"button",className:"hb-photo-open",onClick:r,"aria-label":e.caption??"Open photo",children:[s,(e.caption||e.source)&&(0,Fe.jsx)("span",{className:"hb-photo-text",children:c})]}),l,o.mark]});return o.has?(0,Fe.jsxs)(Fe.Fragment,{children:[u,(0,Fe.jsx)(Br,{peek:o.peek})]}):u}function fx({photo:e,onClose:t}){return(0,vl.useEffect)(()=>{let n=Vr(),r=a=>{a.key!=="Escape"||!hn(n)||(a.stopImmediatePropagation(),t())};return window.addEventListener("keydown",r),()=>{window.removeEventListener("keydown",r),Wr(n)}},[t]),(0,Fe.jsxs)("div",{className:"hb-photo-overlay",role:"dialog","aria-label":e.caption??"Photo",onClick:t,children:[(0,Fe.jsx)("img",{src:e.url,alt:e.caption??"",referrerPolicy:"no-referrer"}),(e.caption||e.source)&&(0,Fe.jsxs)("div",{className:"hb-photo-overlay-text",children:[e.caption,e.source&&(0,Fe.jsxs)("span",{children:[" \xB7 ",e.source]})]})]})}var va=S(E(),1);function XN({photos:e,compact:t}){let[n,r]=(0,wa.useState)(new Set),[a,o]=(0,wa.useState)(null),[i,l]=(0,wa.useState)(!1),s=(0,wa.useRef)(null),c=(0,wa.useRef)(null),u=(0,wa.useCallback)(()=>o(null),[]);(0,wa.useLayoutEffect)(()=>{let v=c.current;c.current=null,v!==null&&s.current?.querySelectorAll(".hb-collage-tile")[v]?.focus()},[i]);let d=e.filter(v=>!n.has(v.url));if(!d.length)return null;let h=t?2:3,p=d.slice(0,h),b=d.length-p.length,x=v=>r(w=>new Set(w).add(v)),y=()=>{c.current=h-1,l(!0)},f=(v,w=0)=>(0,va.jsxs)("button",{type:"button",className:"hb-collage-tile",...w?{onClick:y,"aria-label":`Show all ${d.length} photos`,"aria-expanded":!1}:{onClick:()=>o(v),"aria-label":v.caption??"Open photo"},children:[(0,va.jsx)("img",{src:v.url,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>x(v.url)}),w>0?(0,va.jsxs)("span",{className:"hb-collage-more","aria-hidden":"true",children:["+",w]}):(v.caption||v.source)&&(0,va.jsxs)("span",{className:"hb-collage-text","aria-hidden":"true",children:[v.caption&&(0,va.jsx)("span",{className:"hb-collage-caption",children:v.caption}),v.source&&(0,va.jsx)("span",{className:"hb-collage-source",children:v.source})]})]},v.url),g=i&&b>0,m=g?["hb-collage","hb-collage-all"]:["hb-collage",`hb-collage-${p.length}`];return t&&m.push("hb-collage-compact"),(0,va.jsxs)("div",{ref:s,className:m.join(" "),children:[g?d.map(v=>f(v)):p.map((v,w)=>f(v,w===p.length-1?b:0)),g&&(0,va.jsx)("button",{type:"button",className:"hb-collage-fewer","aria-expanded":!0,onClick:()=>{c.current=h-1,l(!1)},children:"Fewer photos"}),a&&(0,va.jsx)(fx,{photo:a,onClose:u})]})}var Ao=S(E(),1);function YN({title:e,meta:t,onClose:n,titleId:r,titleRef:a}){return(0,Ao.jsxs)("div",{className:"hb-info-head",children:[(0,Ao.jsxs)("div",{className:"hb-info-heading",children:[(0,Ao.jsx)("div",{className:"hb-info-title",id:r,ref:a,...a?{tabIndex:-1}:{},children:e}),t&&(0,Ao.jsx)("div",{className:"hb-info-meta",children:t})]}),(0,Ao.jsx)("button",{type:"button",className:"hb-info-close","aria-label":"Close details",onClick:n,children:(0,Ao.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Ao.jsx)("path",{d:"M6 6l12 12M18 6L6 18"})})})]})}var gt=S(E(),1);function Ks({title:e,meta:t,info:n,compact:r,onClose:a,titleId:o,titleRef:i,act:l,lead:s}){let c=(0,wl.useContext)(yi),u=(0,wl.useContext)(qa),{collage:d,captions:h,facts:p,factsAt:b,body:x,actions:y}=(0,wl.useMemo)(()=>KT(n,u),[n,u]),f=c?c([...x,...y]):[],g=b??x.length,m=dB(l,n);return(0,gt.jsxs)(gt.Fragment,{children:[(0,gt.jsx)(YN,{title:e,meta:t,onClose:a,titleId:o,titleRef:i}),(0,gt.jsx)("div",{className:r?"hb-info-body hb-info-compact":"hb-info-body",children:(0,gt.jsx)(js,{children:(0,gt.jsxs)(dp,{children:[s,d&&(0,gt.jsx)(XN,{photos:d,compact:r}),h&&(0,gt.jsx)("p",{className:"hb-info-captions",children:h.join(" \xB7 ")}),f.slice(0,g),p&&(0,gt.jsx)(fB,{facts:p}),f.slice(g,x.length),y.length>0&&(0,gt.jsx)("div",{className:"hb-info-actions",children:f.slice(x.length)})]})})}),m&&(0,gt.jsx)(pB,{act:m,onDone:a})]})}function FN(e){return e.trim().replace(/\s+/g," ").toLowerCase()}function dB(e,t){if(!e)return;let n=new Set,r=new Set;for(let i of t){let l=[];i.type==="button"&&(l=[i]),i.type==="actions"&&(l=i.items??[]);for(let s of l)s.run&&n.add(s.run),s.label&&r.add(FN(s.label))}let a=e.run!==void 0&&n.has(e.run),o=r.has(FN(e.label));if(!(a||o))return e}function pB({act:e,onDone:t}){let{send:n,fill:r}=(0,wl.useContext)(ye),{chatActions:a}=(0,wl.useContext)(ce),o=()=>{e.run?n(e.run):e.ask&&r(e.ask),t()},i=e.run??e.ask;return(0,gt.jsx)("div",{className:"hb-info-foot",children:(0,gt.jsxs)("button",{type:"button",className:"hb-pill hb-pill-solid hb-info-act",disabled:!a,title:a?i:"No chat here.",onClick:a?o:void 0,children:[(0,gt.jsx)(Ae,{name:e.run?"spark":"chat",size:15,stroke:2.2}),(0,gt.jsx)("span",{className:"hb-info-act-label",children:e.label})]})})}function fB({facts:e}){return(0,gt.jsx)("dl",{className:"hb-info-facts",children:e.map(([t,n],r)=>(0,gt.jsxs)("div",{className:"hb-info-fact",children:[(0,gt.jsx)("dt",{children:(0,gt.jsx)(de,{text:t})}),(0,gt.jsx)("dd",{children:(0,gt.jsx)(de,{text:n})})]},r))})}var Eu=S(E(),1),qN=14;function KN({title:e,meta:t,info:n,act:r,onClose:a}){let o=(0,na.useRef)(null),i=(0,na.useContext)(Wa)?.open?.anchor,l=(0,na.useRef)(i);l.current=i;let s=()=>{let u=o.current,d=l.current;if(!u||!d?.isConnected)return;let h=d.getBoundingClientRect(),p=u.getBoundingClientRect(),b=h.left+h.width/2-(p.left+u.clientLeft),x=qN,y=Math.max(p.width-qN,x);u.style.setProperty("--hb-info-notch-x",`${Math.round(Math.min(Math.max(b,x),y))}px`)};(0,na.useLayoutEffect)(s),(0,na.useEffect)(()=>{window.addEventListener("scroll",s,!0),window.addEventListener("resize",s);let u=typeof ResizeObserver>"u"||!o.current?null:new ResizeObserver(s);return u?.observe(o.current),()=>{window.removeEventListener("scroll",s,!0),window.removeEventListener("resize",s),u?.disconnect()}},[]);let c=(0,na.useRef)(a);return c.current=a,(0,na.useEffect)(()=>{let u=Vr(),d=h=>{if(h.key!=="Escape"||!hn(u))return;let p=document.activeElement;p&&p!==document.body&&!p.closest(".hb-blocks")||(h.stopImmediatePropagation(),c.current())};return window.addEventListener("keydown",d),()=>{window.removeEventListener("keydown",d),Wr(u)}},[]),(0,na.useEffect)(()=>{let u=typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;o.current?.scrollIntoView?.({block:"nearest",behavior:u?"auto":"smooth"})},[]),(0,Eu.jsxs)("section",{ref:o,className:"hb-info-peek",role:"region","aria-label":px(e),children:[(0,Eu.jsx)("span",{className:"hb-info-peek-notch","aria-hidden":"true"}),(0,Eu.jsx)(Ks,{title:e,meta:t,info:n,compact:!0,onClose:a,act:r})]})}var bx=S(E(),1),bB={ref:{current:null},expanded:!1},mB={has:!1,mark:null,peek:null,open:()=>{},opener:bB};function ct({info:e,title:t,meta:n,id:r,act:a,sum:o}){let i=(0,ra.useContext)(un),l=(0,ra.useContext)(yi),s=(0,ra.useContext)(hr),c=(0,ra.useContext)(Wa),u=(0,ra.useRef)(null),d=`${s??""}#${r}`,h=g=>{let m={id:d,info:e??[],title:t,anchor:g};return n&&(m.meta=n),a&&(m.act=a),o&&(m.sum=o),m},p=(0,ra.useRef)(void 0);(0,ra.useLayoutEffect)(()=>{let g=u.current,m=p.current;p.current=g,!(i||!c||!l||!c.open||!gp(c.open,d,g,m))&&(!e?.length||!g?c.close():c.update(h(g),m))});let b=(0,ra.useRef)(c?.recheck);if(b.current=c?.recheck,(0,ra.useLayoutEffect)(()=>()=>b.current?.(),[]),!e?.length||i||!c||!l)return mB;let x=!!c.open&&gp(c.open,d,u.current,p.current),y=()=>{let g=u.current;g&&c.toggle(h(g))},f=()=>{c.close(),u.current?.focus({preventScroll:!0})};return{has:!0,mark:(0,bx.jsx)(jN,{ref:u,title:t,expanded:x,onToggle:y}),peek:x&&c.open?.mode==="peek"?(0,bx.jsx)(KN,{title:t,meta:n,info:e,act:a,onClose:f}):null,open:y,opener:{ref:u,expanded:x}}}var _e=S(E(),1),xp=e=>{let[t,n,r]=e.split("-").map(Number);return new Date(t,n-1,r)},gx=(e,t)=>e.toDateString()===t.toDateString();function gB(e,t){let n=xp(e);if(gx(n,t))return"Today";let r=new Date(t.getFullYear(),t.getMonth(),t.getDate()+1);if(gx(n,r))return"Tomorrow";let a=(n.getTime()-new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime())/864e5;return a>0&&a<7?n.toLocaleDateString("en-GB",{weekday:"long"}):`${n.toLocaleDateString("en-GB",{weekday:"short"})} ${n.getDate()} `+n.toLocaleDateString("en-GB",{month:"short"})}function xB(e,t,n){if(!gx(xp(t),n))return e[0];let r=`${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}`;return e.find(a=>(a.end??a.start)>r)??e.at(-1)}function yB({event:e,id:t}){let n=e.end?`${e.start}\u2013${e.end}`:e.start,r=ct({info:e.info,title:e.infoTitle??e.title,meta:e.place?`${n} \xB7 ${e.place}`:n,id:t});return r.has?(0,_e.jsxs)(_e.Fragment,{children:[(0,_e.jsxs)("li",{title:e.place,className:"hb-cal-event-open",onClick:r.open,children:[(0,_e.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,_e.jsx)("span",{className:"hb-cal-event-title",children:e.title}),r.mark]}),(0,_e.jsx)(Br,{peek:r.peek})]}):(0,_e.jsxs)("li",{title:e.place,children:[(0,_e.jsx)("span",{className:"hb-cal-event-time",children:e.start}),(0,_e.jsx)("span",{className:"hb-cal-event-title",children:e.title})]})}function GN({date:e,title:t,events:n,week:r,ask:a}){let{fill:o}=(0,mx.useContext)(ye),{chatActions:i}=(0,mx.useContext)(ce),l=new Date,s=xp(e),c=xB(n,e,l);return(0,_e.jsx)("div",{className:"hb-card hb-cal",children:(0,_e.jsxs)(Va,{has:n.some(u=>u.info?.length),children:[(0,_e.jsxs)("div",{className:"hb-cal-date",children:[(0,_e.jsx)("span",{className:"hb-cal-weekday",children:s.toLocaleDateString("en-GB",{weekday:"long"})}),(0,_e.jsx)("span",{className:"hb-cal-day",children:s.getDate()}),(0,_e.jsx)("span",{className:"hb-cal-month",children:s.toLocaleDateString("en-GB",{month:"long",year:"numeric"})})]}),(0,_e.jsxs)("div",{className:"hb-cal-mid",children:[(0,_e.jsxs)("div",{className:"hb-cal-next-row",children:[t&&(0,_e.jsx)("span",{className:"hb-cal-title",children:t}),c&&(0,_e.jsxs)("span",{className:"hb-cal-next",children:[(0,_e.jsx)("span",{className:"hb-cal-next-when",children:gB(e,l)}),(0,_e.jsx)("span",{className:"hb-cal-next-time",children:c.end?`${c.start}\u2013${c.end}`:c.start}),(0,_e.jsx)("span",{className:"hb-cal-next-title",children:c.title})]}),a&&(0,_e.jsxs)("button",{type:"button",className:"hb-cal-ask",disabled:!i,onClick:i?()=>o(a):void 0,children:[(0,_e.jsx)(Ae,{name:"spark",size:14})," Ask about it"]})]}),n.length?(0,_e.jsx)("ul",{className:"hb-cal-events",children:n.map((u,d)=>(0,_e.jsx)(yB,{event:u,id:`events.${d}`},d))}):(0,_e.jsx)("div",{className:"hb-cal-empty",children:"Nothing planned"})]}),r.length>0&&(0,_e.jsx)("ul",{className:"hb-cal-week","aria-label":"This week",children:r.map(u=>{let d=xp(u.date),h=[u.date===e?"is-selected":"",u.count>0?"has-events":""].filter(Boolean).join(" ");return(0,_e.jsxs)("li",{className:h,"aria-label":`${d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric"})}: ${u.count} events`,children:[(0,_e.jsx)("span",{children:d.toLocaleDateString("en-GB",{weekday:"narrow"})}),(0,_e.jsx)("b",{children:d.getDate()}),(0,_e.jsx)("i",{"aria-hidden":"true"})]},u.date)})})]})})}var VN=new Set(["images","image","text","heading","table","chart","kpis","stat","list","link","button","actions","badge","callout","source","divider","row","section","calendar_add","person","quote","weather"]),yp=new Set(["row","section","grid","columns","tabs","heading","text","divider","badge","include"]);function xx(e){let{info:t,infoTitle:n}=e;return{...t&&{info:t},...n&&{infoTitle:n}}}var vB=6,wB=12,kB=60,Cu=0;function WN(){return Cu>0}function yx(e,t){return typeof e=="string"&&VN.has(e)?!1:(t.drop(`left out of details: ${e}`),!0)}function ZN(e,t,n){if(!Array.isArray(e)){t.drop("details must be a list of blocks");return}let r=[];Cu++;try{e.forEach((a,o)=>{let i=t.at(o);a&&typeof a=="object"&&yx(a.type,i)||r.push(...n(a,i,0))})}finally{Cu--}for(let a of r)a.type==="section"&&(a.collapsed=!1);if(!r.length){t.drop("details have no block it can draw");return}return F(r,vB,t,"blocks")}function SB(e,t,n,r){if(e!=null){if(Cu>0){t.drop("details inside details are left out");return}return ZN(e,t,r)}}function xt(e,t,n,r){if(!e||typeof e!="object"||e.info===void 0||e.info===null)return{};let a=SB(e.info,t.at("info"),n,r);if(!a)return{};let o=O(e.info_title,kB);return o?{info:a,infoTitle:o}:{info:a}}function QN(e,t,n,r,a){if(e==null)return;if(Cu>0){n.drop("details inside details are left out");return}if(typeof e!="object"||Array.isArray(e)){n.drop("point_info must map x labels to lists of blocks");return}let o=new Set(t.map(String)),i=[];for(let[s,c]of Object.entries(e)){let u=n.at(s);if(!o.has(s)){u.drop(`no such x label: ${s}`);continue}let d=ZN(c,u,a);d&&i.push([s,d])}let l=F(i,wB,n,"labels");return l.length?Object.fromEntries(l):void 0}var TB=/^\d{4}-\d{2}-\d{2}$/;function JN(e){let t=R([e],40);if(!t)return;let n=/(?:T|^)(\d{1,2}):(\d{2})/.exec(t);return n?`${n[1].padStart(2,"0")}:${n[2]}`:void 0}var e4=e=>{let t=R([e],40)?.slice(0,10);return t&&TB.test(t)?t:void 0};function t4(e,t,n,r){let a=e4(e.date??e.day);if(!a)return t.drop("calendar needs date as YYYY-MM-DD");let o=[];(ne([e.events,e.items])??[]).forEach((l,s)=>{let c=R([l?.title,l?.name],80),u=JN(l?.start??l?.time);if(!c||!u){t.at("events").at(s).drop("event needs a title and a start");return}o.push(B({title:c,start:u,end:JN(l?.end),place:R([l?.place,l?.location],60),...xt(l,t.at("events").at(s),n,r)}))});let i=[];return(ne([e.week])??[]).forEach(l=>{let s=e4(l?.date);s&&i.push({date:s,count:Math.max(0,P(l?.count)??0)})}),B({type:"calendar",date:a,title:R([e.title],60),events:F(o.sort((l,s)=>l.start.localeCompare(s.start)),12,t,"events"),week:F(i,7,t,"week"),ask:R([e.ask],120)})}function n4(e){return null}var NB=/^(\d{4})-(\d{2})-(\d{2})$/,AB=/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/,MB=160,EB=160,CB=600;function r4(e){if(typeof e!="string")return!1;let t=NB.exec(e)??AB.exec(e);if(!t)return!1;let[n,r,a,o=0,i=0]=t.slice(1).map(Number),l=new Date(Date.UTC(n,r-1,a,o,i));return l.getUTCFullYear()===n&&l.getUTCMonth()===r-1&&l.getUTCDate()===a&&o<24&&i<60}function a4(e,t){let n=Ye([e.title,e.name,e.summary],MB);if(!n)return t.drop("calendar_add needs a title");let r=R([e.start,e.starts,e.date],40);if(!r4(r))return t.drop("calendar_add start must be YYYY-MM-DD or YYYY-MM-DDTHH:MM, a real date");let a=R([e.end,e.ends],40);return a!==void 0&&!r4(a)?(t.at("end").drop("end must be YYYY-MM-DD or YYYY-MM-DDTHH:MM; left out"),a=void 0):a!==void 0&&RB(r,a)&&(t.at("end").drop("end is before start; left out"),a=void 0),B({type:"calendar_add",title:n,start:r,end:a,place:Ye([e.place,e.location],EB),note:Ye([e.note,e.description],CB)})}function RB(e,t){return e.length!==t.length?t.slice(0,10)<e.slice(0,10):t<e}var vp=S(Q(),1);var Mo=S(E(),1);function zB(e){let t=e.trim().split(/\s+/).filter(Boolean),n=Array.from(t[0]??"")[0]??"",r=t.length>1?Array.from(t[t.length-1])[0]:"";return(n+r).toLocaleUpperCase()}function o4({name:e,role:t,image:n,url:r}){let{remoteImages:a,openOutside:o}=(0,vp.useContext)(qa),[i,l]=(0,vp.useState)(!1);return(0,Mo.jsxs)("div",{className:"hb-person",children:[(0,Mo.jsx)("div",{className:"hb-person-photo","aria-hidden":"true",children:n&&a&&!i?(0,Mo.jsx)("img",{src:n,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(!0)}):zB(e)}),(0,Mo.jsxs)("div",{className:"hb-person-words",children:[(0,Mo.jsx)("div",{className:"hb-person-name",children:r&&o?(0,Mo.jsx)("a",{href:r,target:"_blank",rel:"noreferrer",children:e}):e}),t&&(0,Mo.jsx)("div",{className:"hb-person-role",children:t})]})]})}var OB=120,BB=160;function i4(e,t){let n=Ye([e.name],OB);return n?B({type:"person",name:n,role:R(Dd([e.role,e.subtitle]),BB),image:uu(e.image??e.photo,t,"image"),url:uu(e.url,t,"url")}):t.drop("person needs a name")}var l4=S(Q(),1);var er=S(E(),1),wp=5;function LB(e){return`Rated ${Math.round(e*10)/10} of ${wp}`}function s4({text:e,source:t,author:n,rating:r,url:a}){let{openOutside:o}=(0,l4.useContext)(qa),i=a&&o?(0,er.jsx)("a",{href:a,target:"_blank",rel:"noreferrer",children:t}):t;return(0,er.jsxs)("figure",{className:"hb-quote",children:[(0,er.jsx)("blockquote",{className:"hb-quote-text",children:`\u201C${e}\u201D`}),(0,er.jsxs)("figcaption",{className:"hb-quote-by",children:[r!==void 0&&(0,er.jsxs)("span",{className:"hb-quote-stars",role:"img","aria-label":LB(r),children:[(0,er.jsx)("span",{className:"hb-quote-stars-fill",style:{width:`${r/wp*100}%`},"aria-hidden":"true",children:"\u2605".repeat(wp)}),(0,er.jsx)("span",{"aria-hidden":"true",children:"\u2605".repeat(wp)})]}),(0,er.jsx)("span",{children:n?(0,er.jsxs)(er.Fragment,{children:["\u2014 ",n," \xB7 ",i]}):(0,er.jsxs)(er.Fragment,{children:["\u2014 ",i]})})]})]})}var _B=600,DB=120,HB=120;function c4(e,t){let n=Ye(Dd([e.text,e.quote]),_B);if(!n)return t.drop("quote needs text");let r=Ye([e.source],DB);if(!r)return t.drop("quote needs a source: the site or person it came from");let a=P(e.rating)??void 0;return e.rating!=null&&(a===void 0||a<0||a>5)&&(t.at("rating").drop("rating is 0 to 5; left out"),a=void 0),B({type:"quote",text:n,source:r,author:R([e.author],HB),rating:a,url:uu(e.url,t,"url")})}var Za=S(E(),1),$B={info:"info",tip:"spark",warn:"alert"};function u4({tone:e,title:t,text:n}){return(0,Za.jsxs)("div",{className:`hb-callout hb-callout-${e}`,children:[(0,Za.jsx)("span",{className:"hb-callout-icon",children:(0,Za.jsx)(Ae,{name:$B[e],size:17,stroke:2.2})}),(0,Za.jsxs)("div",{className:"hb-callout-body",children:[t&&(0,Za.jsx)("div",{className:"hb-callout-title",children:(0,Za.jsx)(de,{text:t})}),(0,Za.jsx)("div",{children:(0,Za.jsx)(de,{text:n})})]})]})}var vx=S(Q(),1);var h4=S(Q(),1),L=S(E(),1),kp={medical:{day:["#d9f4ee","#c4e2f4"],night:["#12403f","#183a5c"]},meeting:{day:["#e4e7ff","#ccd6ff"],night:["#23285e","#2e2f72"]},call:{day:["#dcebff","#cbe3ff"],night:["#173a63","#1c4f7a"]},birthday:{day:["#ffe2ea","#ffd6bd"],night:["#5a2236","#6b3426"]},celebration:{day:["#ffe6f1","#e8daff"],night:["#4f2347","#3a2a6b"]},travel:{day:["#d8edff","#ffe6cc"],night:["#173a63","#5b3a24"]},meal:{day:["#ffecd8","#ffd9c4"],night:["#5a3320","#5a2a2a"]},fitness:{day:["#e0f6e3","#cdeef0"],night:["#164a35","#154548"]},card:{day:["#ece6ff","#fbe1ea"],night:["#34296b","#5a2440"]},bill:{day:["#efe9ff","#e2ecff"],night:["#2f2a66","#23366b"]},insurance:{day:["#dff2eb","#e6ecff"],night:["#144636","#263a66"]},delivery:{day:["#fff0d6","#f4e1c8"],night:["#4f3a18","#4a3423"]},school:{day:["#fff4cc","#e0eeff"],night:["#4d4314","#1f3b63"]},show:{day:["#f3dcff","#ffd8e8"],night:["#4a2268","#5c2242"]},general:{day:["#eef0f6","#e5e0f5"],night:["#2a2d3e","#332c4a"]}};function d4(e){let t=kp[e]??kp.general;return{"--ka":t.day[0],"--kb":t.day[1],"--kda":t.night[0],"--kdb":t.night[1]}}function p4({kind:e,size:t=120}){let n=(0,h4.useId)().replace(/[^a-zA-Z0-9]/g,""),r=a=>`url(#${n}${a})`;return(0,L.jsxs)("svg",{width:t,height:t,viewBox:"0 0 120 120","aria-hidden":"true",children:[(0,L.jsxs)("defs",{children:[(0,L.jsxs)("linearGradient",{id:`${n}a`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#ffffff"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#dfe3ee"})]}),(0,L.jsxs)("linearGradient",{id:`${n}teal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#5fd3c4"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#2a8fb0"})]}),(0,L.jsxs)("linearGradient",{id:`${n}metal`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#f4f6fa"}),(0,L.jsx)("stop",{offset:".5",stopColor:"#b9c1cf"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#7f8898"})]}),(0,L.jsxs)("linearGradient",{id:`${n}navy`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#5a6ad8"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#2f3a8f"})]}),(0,L.jsxs)("linearGradient",{id:`${n}pink`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#ffb6c8"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#f07a9b"})]}),(0,L.jsxs)("linearGradient",{id:`${n}cream`,x1:"0",y1:"0",x2:"0",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#fff6e6"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#f6dcb8"})]}),(0,L.jsxs)("linearGradient",{id:`${n}gold`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#ffe08a"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#f2a33a"})]}),(0,L.jsxs)("linearGradient",{id:`${n}sky`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#7cc4ff"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#3f7de0"})]}),(0,L.jsxs)("linearGradient",{id:`${n}violet`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#b7a3ff"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#6f5ae6"})]}),(0,L.jsxs)("linearGradient",{id:`${n}green`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#8be0a4"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#2fae86"})]}),(0,L.jsxs)("linearGradient",{id:`${n}kraft`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#e9c592"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#c08a52"})]}),(0,L.jsxs)("linearGradient",{id:`${n}coral`,x1:"0",y1:"0",x2:"1",y2:"1",children:[(0,L.jsx)("stop",{offset:"0",stopColor:"#ffb08a"}),(0,L.jsx)("stop",{offset:"1",stopColor:"#f0636b"})]})]}),(0,L.jsx)("ellipse",{cx:"60",cy:"108",rx:"34",ry:"5",fill:"rgba(40,30,60,.12)"}),IB(e,r)]})}function IB(e,t){switch(e){case"medical":return(0,L.jsxs)("g",{children:[(0,L.jsx)("path",{d:"M36 18 C30 40 34 56 52 60 C70 56 74 40 68 18",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,L.jsx)("circle",{cx:"36",cy:"16",r:"5",fill:t("metal")}),(0,L.jsx)("circle",{cx:"68",cy:"16",r:"5",fill:t("metal")}),(0,L.jsx)("path",{d:"M52 60 C52 76 58 88 76 88",fill:"none",stroke:t("teal"),strokeWidth:"6",strokeLinecap:"round"}),(0,L.jsx)("circle",{cx:"84",cy:"86",r:"14",fill:t("metal")}),(0,L.jsx)("circle",{cx:"84",cy:"86",r:"8",fill:"#dfe6ef",stroke:"#9aa4b4",strokeWidth:"1.5"}),(0,L.jsx)("circle",{cx:"80",cy:"82",r:"2.5",fill:"#fff",opacity:".9"})]});case"meeting":return(0,L.jsxs)("g",{children:[(0,L.jsx)("rect",{x:"46",y:"22",width:"28",height:"16",rx:"6",fill:"none",stroke:"#3a4594",strokeWidth:"5"}),(0,L.jsx)("rect",{x:"20",y:"34",width:"80",height:"58",rx:"12",fill:t("navy")}),(0,L.jsx)("rect",{x:"20",y:"34",width:"80",height:"22",rx:"12",fill:"#6c7ce6",opacity:".55"}),(0,L.jsx)("rect",{x:"53",y:"52",width:"14",height:"12",rx:"3",fill:t("gold")}),(0,L.jsx)("path",{d:"M26 40 h68",stroke:"#fff",strokeOpacity:".35",strokeWidth:"2",strokeLinecap:"round"})]});case"call":return(0,L.jsxs)("g",{children:[(0,L.jsx)("rect",{x:"16",y:"36",width:"64",height:"48",rx:"12",fill:t("sky")}),(0,L.jsx)("path",{d:"M80 52 L104 38 V82 L80 68 Z",fill:"#2f63c4"}),(0,L.jsx)("circle",{cx:"34",cy:"50",r:"5",fill:"#fff",opacity:".85"}),(0,L.jsx)("path",{d:"M24 44 h22",stroke:"#fff",strokeOpacity:".4",strokeWidth:"2",strokeLinecap:"round"})]});case"birthday":return(0,L.jsxs)("g",{children:[(0,L.jsx)("rect",{x:"26",y:"66",width:"68",height:"30",rx:"8",fill:t("pink")}),(0,L.jsx)("path",{d:"M26 72 q8 8 17 0 t17 0 t17 0 t17 0",fill:"#fff4f7"}),(0,L.jsx)("rect",{x:"36",y:"44",width:"48",height:"24",rx:"7",fill:t("cream")}),(0,L.jsx)("path",{d:"M36 50 q6 6 12 0 t12 0 t12 0 t12 0",fill:"#fff"}),[48,60,72].map(n=>(0,L.jsxs)("g",{children:[(0,L.jsx)("rect",{x:n-2.5,y:"28",width:"5",height:"16",rx:"2",fill:n===60?"#7cc4ff":"#b7a3ff"}),(0,L.jsx)("path",{d:`M${n} 18 q4 5 0 9 q-4 -4 0 -9`,fill:t("gold")})]},n)),(0,L.jsxs)("g",{transform:"translate(96 32)",children:[[0,72,144,216,288].map(n=>(0,L.jsx)("ellipse",{cx:"0",cy:"-7",rx:"4.5",ry:"7",fill:"#ff8fb0",transform:`rotate(${n})`},n)),(0,L.jsx)("circle",{r:"4",fill:t("gold")})]})]});case"celebration":return(0,L.jsxs)("g",{children:[(0,L.jsx)("rect",{x:"24",y:"50",width:"72",height:"46",rx:"8",fill:t("violet")}),(0,L.jsx)("rect",{x:"20",y:"38",width:"80",height:"18",rx:"6",fill:"#9b86f5"}),(0,L.jsx)("rect",{x:"55",y:"38",width:"10",height:"58",fill:t("gold")}),(0,L.jsx)("path",{d:"M60 38 C44 18 30 30 46 38 Z M60 38 C76 18 90 30 74 38 Z",fill:t("gold")})]});case"travel":return(0,L.jsxs)("g",{children:[(0,L.jsx)("path",{d:"M20 86 a14 14 0 0 1 22 -12 a18 18 0 0 1 34 4 a12 12 0 0 1 4 24 H26 a12 12 0 0 1 -6 -16 z",fill:"#ffffff",opacity:".95"}),(0,L.jsxs)("g",{transform:"rotate(-18 60 46)",children:[(0,L.jsx)("path",{d:"M14 50 C40 44 80 44 104 48 C110 50 110 54 104 56 C80 60 40 60 14 54 Z",fill:t("sky")}),(0,L.jsx)("path",{d:"M54 50 L40 24 L50 24 L74 50 Z M54 56 L44 76 L54 76 L72 56 Z",fill:"#2f63c4"}),(0,L.jsx)("path",{d:"M18 50 L10 38 L18 38 L28 50 Z",fill:"#2f63c4"}),[66,74,82,90].map(n=>(0,L.jsx)("circle",{cx:n,cy:"50",r:"2",fill:"#fff"},n))]})]});case"meal":return(0,L.jsxs)("g",{children:[(0,L.jsx)("path",{d:"M28 50 h56 v26 a22 22 0 0 1 -22 22 h-12 a22 22 0 0 1 -22 -22 z",fill:t("coral")}),(0,L.jsx)("path",{d:"M84 56 a12 12 0 0 1 0 24",fill:"none",stroke:"#e5556a",strokeWidth:"6"}),(0,L.jsx)("ellipse",{cx:"56",cy:"50",rx:"28",ry:"5",fill:"#7a3b2a",opacity:".8"}),[44,56,68].map(n=>(0,L.jsx)("path",{d:`M${n} 40 q-6 -8 0 -14 q6 -6 0 -14`,fill:"none",stroke:"#c9b6d8",strokeWidth:"3",strokeLinecap:"round"},n))]});case"fitness":return(0,L.jsxs)("g",{transform:"rotate(-20 60 60)",children:[(0,L.jsx)("rect",{x:"34",y:"56",width:"52",height:"8",rx:"4",fill:t("metal")}),(0,L.jsx)("rect",{x:"18",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,L.jsx)("rect",{x:"86",y:"40",width:"16",height:"40",rx:"5",fill:t("green")}),(0,L.jsx)("rect",{x:"10",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"}),(0,L.jsx)("rect",{x:"100",y:"48",width:"10",height:"24",rx:"4",fill:"#2a9e7b"})]});case"card":return(0,L.jsxs)("g",{children:[(0,L.jsx)("path",{d:"M58 16 h36 v70 l-6 -4 l-6 4 l-6 -4 l-6 4 l-6 -4 l-6 4 z",fill:"#fff",stroke:"#e3dcf2"}),[30,40,50].map(n=>(0,L.jsx)("path",{d:`M64 ${n} h24`,stroke:"#c9c1e0",strokeWidth:"3",strokeLinecap:"round"},n)),(0,L.jsxs)("g",{transform:"rotate(-12 50 70)",children:[(0,L.jsx)("rect",{x:"12",y:"50",width:"78",height:"48",rx:"9",fill:t("violet")}),(0,L.jsx)("rect",{x:"12",y:"62",width:"78",height:"9",fill:"#4a3bb0",opacity:".7"}),(0,L.jsx)("rect",{x:"22",y:"78",width:"16",height:"11",rx:"2.5",fill:t("gold")}),(0,L.jsx)("path",{d:"M56 86 h24",stroke:"#fff",strokeOpacity:".7",strokeWidth:"3",strokeLinecap:"round"})]})]});case"bill":return(0,L.jsxs)("g",{children:[(0,L.jsx)("path",{d:"M30 14 h60 v84 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 l-7.5 -6 l-7.5 6 z",fill:"#fff",stroke:"#dfe3f0"}),(0,L.jsx)("circle",{cx:"60",cy:"40",r:"15",fill:t("violet")}),(0,L.jsx)("path",{d:"M60 30 v20 M65 35.5 c0 -2.5 -2.2 -3.5 -5 -3.5 c-3 0 -5 1.5 -5 3.8 c0 5.7 10 2.7 10 8.4 c0 2.4 -2.2 3.8 -5 3.8 c-2.8 0 -5 -1.1 -5 -3.6",fill:"none",stroke:"#fff",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round"}),[64,72,80].map((n,r)=>(0,L.jsx)("path",{d:`M40 ${n} h${r===2?22:40}`,stroke:"#cfd4e6",strokeWidth:"3",strokeLinecap:"round"},n))]});case"insurance":return(0,L.jsxs)("g",{children:[(0,L.jsx)("path",{d:"M60 14 L94 26 V54 C94 78 78 94 60 102 C42 94 26 78 26 54 V26 Z",fill:t("green")}),(0,L.jsx)("path",{d:"M60 22 L86 31 V54 C86 73 74 86 60 93 Z",fill:"#fff",opacity:".18"}),(0,L.jsx)("path",{d:"M44 58 L56 70 L78 46",fill:"none",stroke:"#fff",strokeWidth:"7",strokeLinecap:"round",strokeLinejoin:"round"})]});case"delivery":return(0,L.jsxs)("g",{children:[(0,L.jsx)("path",{d:"M60 18 L100 36 V82 L60 100 L20 82 V36 Z",fill:t("kraft")}),(0,L.jsx)("path",{d:"M20 36 L60 54 L100 36",fill:"none",stroke:"#a86f3a",strokeWidth:"2"}),(0,L.jsx)("path",{d:"M60 54 V100",stroke:"#a86f3a",strokeWidth:"2"}),(0,L.jsx)("path",{d:"M40 27 L80 45 V60 L72 56 V49 L33 31 Z",fill:"#f6e2bf"})]});case"school":return(0,L.jsxs)("g",{children:[(0,L.jsx)("path",{d:"M60 24 L108 44 L60 64 L12 44 Z",fill:t("navy")}),(0,L.jsx)("path",{d:"M32 54 V76 C32 84 88 84 88 76 V54 L60 66 Z",fill:"#3a4594"}),(0,L.jsx)("path",{d:"M100 47 V74",stroke:t("gold"),strokeWidth:"3"}),(0,L.jsx)("circle",{cx:"100",cy:"78",r:"5",fill:t("gold")})]});case"show":return(0,L.jsxs)("g",{transform:"rotate(-10 60 60)",children:[(0,L.jsx)("path",{d:"M14 36 h92 v14 a10 10 0 0 0 0 20 v14 h-92 v-14 a10 10 0 0 0 0 -20 z",fill:t("coral")}),(0,L.jsx)("path",{d:"M78 38 v44",stroke:"#fff",strokeOpacity:".7",strokeWidth:"2.5",strokeDasharray:"4 5"}),(0,L.jsx)("path",{d:"M30 52 h36 M30 64 h24",stroke:"#fff",strokeOpacity:".85",strokeWidth:"4",strokeLinecap:"round"}),(0,L.jsx)("path",{d:"M92 52 l3 6 6 1 -4.5 4 1 6 -5.5 -3 -5.5 3 1 -6 -4.5 -4 6 -1 z",fill:t("gold")})]});default:return(0,L.jsxs)("g",{children:[(0,L.jsx)("rect",{x:"22",y:"24",width:"76",height:"74",rx:"14",fill:"#fff",stroke:"#e1e4ef"}),(0,L.jsx)("path",{d:"M22 38 a14 14 0 0 1 14 -14 h48 a14 14 0 0 1 14 14 v8 h-76 z",fill:t("coral")}),(0,L.jsx)("rect",{x:"38",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),(0,L.jsx)("rect",{x:"76",y:"16",width:"6",height:"16",rx:"3",fill:"#8a91a6"}),[0,1,2].map(n=>[0,1,2,3].map(r=>(0,L.jsx)("rect",{x:34+r*14,y:56+n*12,width:"8",height:"6",rx:"2",fill:n===1&&r===2?"#f0636b":"#d8dceb"},`${n}${r}`)))]})}}var St=S(E(),1),UB=e=>{let[t,n,r]=e.split("-").map(Number);return new Date(t,n-1,r)};function jB({item:e,compact:t,id:n}){let{fill:r}=(0,vx.useContext)(ye),{chatActions:a}=(0,vx.useContext)(ce),o=ct({info:e.info,title:e.infoTitle??e.title,meta:e.time??e.amount,id:n}),i=UB(e.date),l=(0,St.jsxs)("button",{type:"button",className:"hb-up-card",style:d4(e.kind),disabled:!a,onClick:a?()=>r(e.ask??`Tell me about ${e.title}`):void 0,children:[(0,St.jsxs)("span",{className:"hb-up-top",children:[(0,St.jsxs)("span",{children:[(0,St.jsxs)("span",{className:"hb-up-weekday",children:[i.toLocaleDateString("en-GB",{weekday:"short"}),e.source&&(0,St.jsx)("span",{className:"hb-up-source",title:e.source==="mail"?"From mail":"From calendar",children:(0,St.jsx)(Ae,{name:e.source==="mail"?"mail":"cal",size:11,stroke:2.4})})]}),(0,St.jsx)("span",{className:"hb-up-day",children:i.getDate()})]}),(0,St.jsx)(p4,{kind:e.kind,size:t?36:56})]}),(0,St.jsx)("span",{className:"hb-up-title",children:e.title}),e.state&&e.stateText&&(0,St.jsx)("span",{className:`hb-up-state hb-up-state-${e.state}`,children:e.stateText}),(e.time||e.amount)&&(0,St.jsx)("span",{className:"hb-up-meta",children:e.time??e.amount})]});return o.has?(0,St.jsxs)(St.Fragment,{children:[(0,St.jsxs)("div",{className:"hb-up-cell",children:[l,o.mark]}),(0,St.jsx)(Br,{peek:o.peek})]}):l}function f4({title:e,items:t,compact:n}){return(0,St.jsxs)("div",{className:"hb-up",children:[e&&(0,St.jsx)("div",{className:"hb-up-heading",children:e}),(0,St.jsx)(Va,{has:t.some(r=>r.info?.length),inline:n,children:(0,St.jsx)("div",{className:n?"hb-up-row hb-up-compact":"hb-up-row",children:t.map((r,a)=>(0,St.jsx)(jB,{item:r,compact:n,id:`items.${a}`},a))})})]})}var PB=["overdue","today","soon"],XB={flight:"travel",trip:"travel",train:"travel",appointment:"medical",dentist:"medical",doctor:"medical",order:"delivery",package:"delivery",parcel:"delivery",shopping:"delivery",payment:"bill",invoice:"bill",dinner:"meal",lunch:"meal",brunch:"meal",gym:"fitness",workout:"fitness",run:"fitness",wedding:"celebration",party:"celebration",concert:"show",event:"show",class:"school"};function YB(e){let t=R([e],30)?.toLowerCase()??"";return t in kp?t:XB[t]??"general"}function b4(e,t,n,r){let a=[];return(ne([e.items,e.events])??[]).forEach((o,i)=>{let l=R([o?.date],40)?.slice(0,10),s=R([o?.title,o?.name],80);if(!l||!/^\d{4}-\d{2}-\d{2}$/.test(l)||!s){t.at("items").at(i).drop("item needs a date and a title");return}let c=o?.source==="mail"||o?.source==="calendar"?o.source:void 0,u=PB.includes(o?.state)?o.state:void 0;a.push(B({date:l,title:s,kind:YB(o?.kind),time:R([o?.time],20),amount:ga([o?.amount],20),source:c,ask:R([o?.ask],160),state:u,stateText:u?R([o?.stateText],40):void 0,...xt(o,t.at("items").at(i),n,r)}))}),a.length?B({type:"upnext",title:R([e.title],60),items:F(a,12,t,"items"),compact:e.compact===!0?!0:void 0}):t.drop("upnext has no item with a date and a title")}var kl=S(E(),1),wx=e=>`${Math.round(e)}\xB0`;function m4({temp:e,place:t,condition:n,high:r,low:a}){let o=[r!==void 0?`High ${wx(r)}`:null,a!==void 0?`${wx(a)} tonight`:null].filter(Boolean).join(" \xB7 ");return(0,kl.jsxs)("div",{className:"hb-card hb-weather",children:[(0,kl.jsx)("span",{className:"hb-weather-temp",children:wx(e)}),(0,kl.jsxs)("span",{className:"hb-weather-text",children:[(0,kl.jsx)("span",{className:"hb-weather-where",children:n?`${n} in ${t}`:t}),o&&(0,kl.jsx)("span",{className:"hb-weather-range",children:o})]})]})}function g4(e,t){let n=P(e.temp),r=R([e.place,e.city],80);return n===null||!r?(t.drop("weather needs a temp and a place"),null):B({type:"weather",temp:n,place:r,condition:R([e.condition,e.sky],40),high:P(e.high)??void 0,low:P(e.low)??void 0})}var aa=S(Q(),1);var E4=S(Q(),1);var Sp=S(Q(),1);function x4(e,t,n){if(t<=0||n<=0)return 0;let r=Math.round(e/t);return Math.max(0,Math.min(n-1,r))}function kx(e,t,n){return t<=0?n:e/t}function y4(e,t){let n=Math.abs(e-t);return Math.max(0,1-2*n)}function FB(e){let t=String(e),n=t.indexOf(".");return n<0||t.includes("e")?0:Math.min(2,t.length-n-1)}function Ru(e,t,n){if(n<=0||t>=n)return e;if(t<=0)return 0;let r=1-t/n,a=e*(1-r*r*r),o=10**FB(e);return Math.round(a*o)/o}function v4(e,t){return t<=0||e<=0?0:Math.max(.02,e/t)}function w4(e){return e<=3}var Sx={width:320,height:190,left:30,right:290,top:44,bottom:146};function qB(e){let t=Math.min(...e),n=Math.max(...e);return t===0&&n===0?{low:0,high:1}:t===n?t>0?{low:0,high:t*2}:{low:t*2,high:0}:t>=0?{low:0,high:n}:n<=0?{low:t,high:0}:{low:t,high:n}}function k4(e){let{low:t,high:n}=qB(e),r=Sx,a=(r.right-r.left)/Math.max(1,e.length-1);return e.map((o,i)=>{let l=(o-t)/(n-t);return{x:r.left+i*a,y:r.bottom-l*(r.bottom-r.top)}})}function S4(e){let t=[0];for(let r=1;r<e.length;r++){let a=Math.hypot(e[r].x-e[r-1].x,e[r].y-e[r-1].y);t.push(t[r-1]+a)}let n=t[t.length-1];return n===0?t:t.map(r=>r/n)}function Tx(e){let t=e.y-12;return t<16&&(t=e.y+20),e.x<70?{x:e.x-6,y:t,anchor:"start"}:e.x>250?{x:e.x+6,y:t,anchor:"end"}:{x:e.x,y:t,anchor:"middle"}}function T4(e,t){return t===void 0?!0:e[e.length-1].x-e[t].x>=80}function $t(){return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function N4(e,t,n=800){let[r,a]=(0,Sp.useState)(null);return(0,Sp.useLayoutEffect)(()=>{if(!t||e===null||$t())return;a(Ru(e,0,n));let o=performance.now(),i=0,l=s=>{let c=s-o;if(c>=n){a(null);return}a(Ru(e,c,n)),i=requestAnimationFrame(l)};return i=requestAnimationFrame(l),()=>{cancelAnimationFrame(i),a(null)}},[t,e,n]),r}var Kt=S(E(),1),KB=/\b(year|published|written|drafted|born|died|founded|built|opened|completed|since|first edition)\b/i;function C4(e){return typeof e.value!="number"||e.unit||!Number.isInteger(e.value)||e.value>2100?!1:e.value>=1800||e.value>=1e3&&KB.test(e.label??"")}var GB=/^[$₹€£¥]$/;function Nx(e,{full:t=!1}={}){if(e.value===null)return"no data";if(typeof e.value=="string")return e.value;if(C4(e))return String(e.value);let n=!t&&Math.abs(e.value)>=gu;if(n&&e.unit&&GB.test(e.unit))return z(e.value,e.unit);let r=Pa(e.value,e.unit);if(r!==null)return r;let a=Math.abs(e.value),o=n?z(e.value):Yt(e.value,{digits:a>=1e3?0:a>=10?1:2});return e.unit==="%"||e.unit?.startsWith("/")?`${o}${e.unit}`:e.unit?`${o} ${e.unit}`:o}function Gs({item:e,trendColour:t,mark:n,onTap:r}){let a=Nx(e),o=Nx(e,{full:!0}),i=Id(e.change,e.change_unit),l=typeof e.value=="string",s=e.value===null,c=(0,E4.useContext)(Ai),u=null;typeof e.value=="number"&&!C4(e)&&(u=e.value);let d=N4(u,c===!0),h=null;d!==null&&(h=Nx({...e,value:d}));let p=["hb-kpi-value",l?"hb-kpi-value-text":"",s?"hb-kpi-value-empty":"",h!==null?"hb-kpi-value-counting":""].filter(Boolean).join(" ");return(0,Kt.jsxs)("div",{className:n?"hb-card hb-kpi hb-kpi-info":"hb-card hb-kpi",onClick:r,children:[(0,Kt.jsx)("div",{className:"hb-kpi-label",children:e.label}),(0,Kt.jsxs)("div",{className:p,title:o!==a?o:void 0,children:[h===null&&a,h!==null&&(0,Kt.jsx)("span",{className:"hb-kpi-settled",children:a}),h!==null&&(0,Kt.jsx)("span",{"aria-hidden":"true",children:h})]}),i&&(0,Kt.jsx)("div",{className:WB(e),children:i}),e.trend&&(0,Kt.jsx)(ZB,{values:e.trend,colour:t}),n]})}function VB({item:e,trendColour:t,id:n}){let r=ct({info:e.info,title:e.infoTitle??e.label,id:n});return r.has?(0,Kt.jsxs)(Kt.Fragment,{children:[(0,Kt.jsx)(Gs,{item:e,trendColour:t,mark:r.mark,onTap:r.open}),(0,Kt.jsx)(Br,{peek:r.peek})]}):(0,Kt.jsx)(Gs,{item:e,trendColour:t})}function R4({items:e}){let t=e.filter(n=>n.trend).length>=2;return(0,Kt.jsx)(Va,{has:e.some(n=>n.info?.length),children:(0,Kt.jsx)("div",{className:"hb-kpis",children:e.map((n,r)=>(0,Kt.jsx)(VB,{item:n,trendColour:t?Ce(r):void 0,id:`items.${r}`},r))})})}function WB(e){let t=e.change??0;return`hb-kpi-change ${t>0?"hb-kpi-up":t<0?"hb-kpi-down":"hb-kpi-flat"}${e.invert_tone?" hb-kpi-invert":""}`}var z4=120,Ax=28,A4=2;function ZB({values:e,colour:t}){return(0,Kt.jsx)("svg",{className:"hb-kpi-spark",viewBox:`0 0 ${z4} ${Ax}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,Kt.jsx)("path",{d:QB(e),style:t?{stroke:t}:void 0})})}function QB(e){let t=e.filter(c=>c!==null);if(!t.length)return"";let n=Math.min(...t),r=Math.max(...t),a=Ax-2*A4,o=c=>r===n?Ax/2:A4+(1-(c-n)/(r-n))*a,i=c=>c/(e.length-1)*z4,l="",s=!1;return e.forEach((c,u)=>{if(c===null){s=!1;return}l+=`${s?"L":"M"}${M4(i(u))} ${M4(o(c))}`,s=!0}),l}function M4(e){return Math.round(e*10)/10}var Mx=S(Q(),1);var Cn=S(E(),1);function JB({item:e,index:t}){let{externalResources:n}=(0,Mx.useContext)(ce),r=e.url&&n?(0,Cn.jsx)("a",{href:e.url,target:"_blank",rel:"noreferrer",children:e.label}):(0,Cn.jsxs)("span",{children:[e.label,e.url&&!n?" (link unavailable)":""]});return(0,Cn.jsxs)("li",{className:"hb-source-row",children:[(0,Cn.jsx)("span",{className:"hb-source-n","aria-hidden":"true",children:t+1}),r,e.kind&&(0,Cn.jsx)("span",{className:`hb-source-kind hb-source-kind-${e.kind}`,children:e.kind}),e.accessed&&(0,Cn.jsxs)("span",{className:"hb-source-accessed",children:["accessed ",e.accessed]}),e.note&&(0,Cn.jsx)("span",{className:"hb-source-note",children:e.note})]})}function Vs({text:e,url:t,title:n,items:r}){let{externalResources:a}=(0,Mx.useContext)(ce);return r?.length?(0,Cn.jsxs)("div",{className:"hb-source hb-source-list",children:[n&&(0,Cn.jsx)("div",{className:"hb-source-head",children:n}),(0,Cn.jsx)("ol",{className:"hb-source-rows",children:r.map((o,i)=>(0,Cn.jsx)(JB,{item:o,index:i},`${o.label}-${i}`))})]}):e?t?a?(0,Cn.jsx)("div",{className:"hb-source",children:(0,Cn.jsx)("a",{href:t,target:"_blank",rel:"noreferrer",children:e})}):(0,Cn.jsxs)("div",{className:"hb-source",children:[e," (link unavailable)"]}):(0,Cn.jsx)("div",{className:"hb-source",children:e}):null}var q4=S(Q(),1);var mn=S(Q(),1);function Sl(e){return!e||e==="\u2013"}function Eo(e){let t=e.replace(/,/g,"").replace(/^−/,"-"),n=/^([-+]?)[^\d\-+]{0,3}([-+]?\d+(?:\.\d+)?)/.exec(t);if(!n)return null;let r=Number(n[2]);return n[1]==="-"?-r:r}function O4(e,t){let n=e.map((a,o)=>o);if(!t)return n;let r=t.direction==="up"?1:-1;return n.sort((a,o)=>{let i=e[a][t.column]??"",l=e[o][t.column]??"";return Sl(i)||Sl(l)?eL(i,l):r*tL(i,l)})}function eL(e,t){let n=Sl(e),r=Sl(t);return n&&r?0:n?1:-1}function tL(e,t){let n=Eo(e),r=Eo(t);return n!==null&&r!==null?n-r:e.localeCompare(t,void 0,{numeric:!0,sensitivity:"base"})}function B4(e,t){return!e||e.column!==t?{column:t,direction:"up"}:e.direction==="up"?{column:t,direction:"down"}:null}function Tp(e,t){let n=e.map(r=>r[t]??"").filter(r=>!Sl(r));return n.length>0&&n.every(r=>Eo(r)!==null)}function Np(e,t="text"){return(t==="text"||t==="link")&&e.length>28}function Lr(e,t){return e?e.value===void 0?e.text:t.kind==="currency"?Pa(e.value,t.unit)??Yt(e.value):t.kind==="percent"?Ud(e.value):t.kind==="number"||t.kind==="bar"?Yt(e.value):e.text:"\u2013"}function L4(e,t){if(!Tp(e,t)||!e.some(o=>/^[-+−]/.test(o[t]??"")))return!1;let n=e.map(o=>(o[t]??"").trim()).filter(o=>!Sl(o)),r=n.every(o=>o.endsWith("%")),a=n.every(o=>/^[-+−]/.test(o)||Eo(o)===0);return r||a}function _4(e){let t=Eo(e);return t===null||t===0?null:t>0?"up":"down"}function D4(e,t){let n=t>0?Math.abs(e)/t*50:0;return{left:e<0?50-n:50,width:n}}var nL=/^([-+−]?)([$₹€£¥]?)(\d{1,3}(?:,\d{2,3})+|\d+)(\.\d+)?$/;function H4(e){let t=nL.exec(e.trim());if(!t)return null;let[,n,r,a,o=""]=t;if(!r&&!a.includes(","))return null;let i=Number(a.replace(/,/g,"")+o);if(i<gu)return null;let l=n==="-"||n==="\u2212"?-i:i,s=r||void 0,c=n==="+"?"+":"";return{short:c+z(l,s),full:c+z(l,s,{full:!0})}}function rL(e,t){let n=[];for(let r of t){let a=e.cells[r.id];a&&(n.push(a.text,Lr(a,r)),a.value!==void 0&&n.push(String(a.value)))}for(let r of e.sources)n.push(r.label);return n.filter(Boolean).join(" ")}function $4(e,t,n){let r=n.trim().toLowerCase();return r?rL(e,t).toLowerCase().includes(r):!0}function Qa(e,t){return JSON.stringify([t.map(n=>{let r=e.cells[n.id];return r?[n.id,r.text,r.value??null,r.url??null]:null}),e.sources.map(n=>[n.label,n.url??null])])}function I4(e,t,n){if(!n.length)return n;let r=new Set(e.map(a=>Qa(a,t)));return n.filter(a=>r.has(a))}function Ex(e,t,n){let r=new Set(n);return e.filter(a=>r.has(Qa(a,t)))}function aL(e,t){let n=e.sources.map(o=>o.label).join(", "),r=t.some(o=>o.kind==="sources"),a=t.map(o=>o.kind==="sources"?n||Lr(void 0,o):Lr(e.cells[o.id],o));return!r&&n&&a.push(`[${n}]`),a.join(" | ")}function U4(e,t,n,r){let a=Ex(n,t,r);return[`${e?`${e}:`:"Table:"}`,t.map(o=>o.label).join(" | "),...a.map(o=>aL(o,t))].join(`
`)}var oL=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function Ja(e,t){return e>>>t|e<<32-t}function iL(e){let t=new TextEncoder().encode(e),n=new Uint8Array(Math.ceil((t.length+9)/64)*64);n.set(t),n[t.length]=128;let r=new DataView(n.buffer),a=t.length*8;r.setUint32(n.length-8,Math.floor(a/4294967296)),r.setUint32(n.length-4,a>>>0);let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),i=new Uint32Array(64);for(let l=0;l<n.length;l+=64){for(let y=0;y<16;y++)i[y]=r.getUint32(l+y*4);for(let y=16;y<64;y++){let f=i[y-15],g=i[y-2],m=Ja(f,7)^Ja(f,18)^f>>>3,v=Ja(g,17)^Ja(g,19)^g>>>10;i[y]=i[y-16]+m+i[y-7]+v>>>0}let s=o[0],c=o[1],u=o[2],d=o[3],h=o[4],p=o[5],b=o[6],x=o[7];for(let y=0;y<64;y++){let f=Ja(h,6)^Ja(h,11)^Ja(h,25),g=h&p^~h&b,m=x+f+g+oL[y]+i[y]>>>0,v=Ja(s,2)^Ja(s,13)^Ja(s,22),w=s&c^s&u^c&u,k=v+w>>>0;x=b,b=p,p=h,h=d+m>>>0,d=u,u=c,c=s,s=m+k>>>0}o[0]=o[0]+s>>>0,o[1]=o[1]+c>>>0,o[2]=o[2]+u>>>0,o[3]=o[3]+d>>>0,o[4]=o[4]+h>>>0,o[5]=o[5]+p>>>0,o[6]=o[6]+b>>>0,o[7]=o[7]+x>>>0}return Array.from(o,l=>l.toString(16).padStart(8,"0")).join("")}function j4(e){let t=["genui-sent-rows-v1",e.caption??null,e.columns.map(n=>[n.id,n.label,n.kind,n.align??null,n.tone??null,n.max??null,n.unit??null]),e.rows.map(n=>[e.columns.map(r=>{let a=n.cells[r.id];return a?[a.text,a.value??null,a.url??null,a.tone??null]:null}),n.sources.map(r=>[r.label,r.url??null])]),e.filterable,e.interactive,e.page,e.aggregates.map(n=>[n.column,n.op,n.label])];return`sha256:${iL(JSON.stringify(t))}`}function P4(e,t){if(!e.interactive||e.rows.length>30||t.length===0)return null;let n=new Set(t),r=[];return e.rows.forEach((a,o)=>{n.has(Qa(a,e.columns))&&r.push(o)}),r.length===0?null:{kind:"sentRows",version:1,table:j4(e),rows:r}}function X4(e,t){if(!t.interactive||t.rows.length>30||e===null||typeof e!="object"||Array.isArray(e))return null;let n=e;if(Object.keys(n).length!==4||!Object.hasOwn(n,"kind")||!Object.hasOwn(n,"version")||!Object.hasOwn(n,"table")||!Object.hasOwn(n,"rows")||n.kind!=="sentRows"||n.version!==1||typeof n.table!="string"||!/^sha256:[0-9a-f]{64}$/.test(n.table)||n.table!==j4(t)||!Array.isArray(n.rows)||n.rows.length===0||n.rows.length>t.rows.length)return null;let r=[],a=-1;for(let l of n.rows){if(typeof l!="number"||!Number.isInteger(l)||l<0||l>=t.rows.length||l<=a)return null;r.push(l),a=l}let o=new Set(r.map(l=>Qa(t.rows[l],t.columns))),i=new Set(r);for(let l=0;l<t.rows.length;l++)if(o.has(Qa(t.rows[l],t.columns))!==i.has(l))return null;return{kind:"sentRows",version:1,table:n.table,rows:r}}var pe=S(E(),1),Ap=10;function lL(e,t){let n=e.map(r=>r.cells[t.column]?.value).filter(r=>r!==void 0);return t.op==="count"?n.length:n.length?t.op==="sum"?n.reduce((r,a)=>r+a,0):t.op==="avg"?n.reduce((r,a)=>r+a,0)/n.length:t.op==="min"?Math.min(...n):Math.max(...n):null}function sL(e){return{sum:"Total",avg:"Average",min:"Lowest",max:"Highest",count:"Count"}[e]}function cL(e){return e?"Send":"Select"}function Y4(e){let{caption:t,columns:n,rows:r,filterable:a,page:o,aggregates:i,interactive:l,path:s}=e,c=(0,mn.useContext)(fl),u=(0,mn.useContext)(ko),d=c!==null&&l&&typeof s=="string"&&s.length>0?s:null,h=(0,mn.useSyncExternalStore)(c?.subscribe??WT,()=>d!==null&&c!==null?c.getRecord(d):null,()=>null),p=d!==null?X4(h??u?.read(d),e):null,b=new Set(p?.rows??[]),[x,y]=(0,mn.useState)(""),[f,g]=(0,mn.useState)(o),[m,v]=(0,mn.useState)([]),[w,k]=(0,mn.useState)(null),T=(0,mn.useRef)(0),{send:N}=(0,mn.useContext)(ye),{chatActions:C}=(0,mn.useContext)(ce),A=I4(r,n,m);A.length!==m.length&&v(A);let H=a||l,I=(0,mn.useMemo)(()=>H?r.filter(G=>$4(G,n,x)):r,[r,n,x,H]),M=Math.max(1,Math.ceil(I.length/Ap)),X=Math.min(f,M),ee=I.slice((X-1)*Ap,X*Ap),W=(0,mn.useMemo)(()=>{let G=new Map,U=new Map;for(let J of r){let Y=Qa(J,n),ge=G.get(Y)??0;G.set(Y,ge+1),U.set(J,`${Y}#${ge}`)}return U},[r,n]),D=Ex(r,n,m),re=U4(t,n,r,m),Me=n.length+(l?1:0),V=r.some(G=>G.info?.length);return(0,pe.jsxs)("div",{className:`hb-card hb-table-card hb-table hb-table-structured${l?" hb-table-interactive":""}`,children:[(0,pe.jsx)("div",{className:"hb-table-x",children:(0,pe.jsxs)("table",{className:"hb-table-grid",children:[t&&(0,pe.jsx)("caption",{className:"hb-table-caption",children:t}),(0,pe.jsx)("thead",{children:(0,pe.jsxs)("tr",{children:[l&&(0,pe.jsx)("th",{className:"hb-pick",scope:"col","aria-label":"Select"}),n.map((G,U)=>(0,pe.jsx)("th",{scope:"col",className:F4(G.align,V&&U===0),children:G.label},G.id))]})}),(0,pe.jsxs)("tbody",{children:[ee.map((G,U)=>{let J=Qa(G,n),Y=n[0]?Lr(G.cells[n[0].id],n[0]):"";return(0,pe.jsx)(uL,{row:G,rows:r,columns:n,id:`rows.${r.indexOf(G)}`,first:Y,span:Me,sticky:V,previouslySent:b.has(r.indexOf(G)),pick:l?{checked:m.includes(J),onChange:()=>v(ge=>ge.includes(J)?ge.filter(oe=>oe!==J):[...ge,J]),label:`Select row ${Y||`#${(X-1)*Ap+U+1}`}`}:null},W.get(G)??Qa(G,n))}),!ee.length&&(0,pe.jsx)("tr",{children:(0,pe.jsx)("td",{colSpan:Me,className:"hb-table-empty-cell",children:H&&x.trim()?`Nothing matches \u201C${x.trim()}\u201D.`:"No rows match."})})]}),i.length>0&&(0,pe.jsx)("tfoot",{children:(0,pe.jsxs)("tr",{children:[l&&(0,pe.jsx)("td",{className:"hb-pick"}),n.map((G,U)=>{let J=i.find(ge=>ge.column===G.id);if(!J)return(0,pe.jsx)("td",{},G.id);let Y=lL(I,J);return(0,pe.jsxs)("td",{children:[(0,pe.jsx)("span",{className:"hb-table-aggregate-label",children:U===0?J.label:sL(J.op)}),Y!==null?` ${Yt(Y)}`:` ${Lr(void 0,G)}`]},G.id)})]})})]})}),(H||M>1||l)&&(0,pe.jsxs)("div",{className:"hb-table-tools",children:[H&&(0,pe.jsx)("input",{type:"search",value:x,placeholder:"Filter rows","aria-label":"Filter rows",onChange:G=>{y(G.target.value),g(1)}}),l&&(0,pe.jsxs)("button",{type:"button",className:"hb-pill hb-table-send",title:C?D.length?re:"Tick a row, then send it":"No chat here.","aria-label":D.length?`Send ${D.length} selected ${D.length===1?"row":"rows"} to the chat`:"Select a row to send to the chat",disabled:!C||!D.length,onClick:async()=>{if(!C||!D.length)return;let G=d!==null?P4(e,m):null,U=c!==null&&d!==null&&G!==null?c.begin(d,G):null,J=++T.current;k({text:re,where:"pending"});let Y="unknown";try{let ge=await N(re,{force:!0});typeof ge=="string"&&Object.prototype.hasOwnProperty.call(xa,ge)&&(Y=ge)}catch{}c!==null&&U!==null&&c.finish(U,Y,u!==null?(ge,oe)=>{u.edit(ge,oe)}:void 0),J===T.current&&k({text:re,where:Y})},children:[(0,pe.jsx)(Ae,{name:"spark",size:14,stroke:2.2}),(0,pe.jsx)("span",{className:"hb-pill-label",children:cL(D.length)})]}),M>1&&(0,pe.jsxs)("div",{className:"hb-table-pages",children:[(0,pe.jsx)("button",{type:"button",disabled:X===1,onClick:()=>g(Math.max(1,X-1)),"aria-label":"Previous page",children:"\u2039"}),(0,pe.jsxs)("span",{children:["Page ",X," of ",M]}),(0,pe.jsx)("button",{type:"button",disabled:X===M,onClick:()=>g(Math.min(M,X+1)),"aria-label":"Next page",children:"\u203A"})]})]}),l&&(0,pe.jsx)("div",{className:"hb-table-status",role:"status","aria-live":"polite",children:C?w&&w.text===re?w.where==="pending"?"Pending\u2026":xa[w.where]:"":"Sending unavailable in this view."})]})}function F4(e,t,n=!1){let r=[e?`hb-align-${e}`:"",t?"hb-table-sticky-first":"",n?"hb-wrap":""].filter(Boolean);return r.length?r.join(" "):void 0}function uL({row:e,rows:t,columns:n,id:r,first:a,span:o,sticky:i,pick:l,previouslySent:s}){let{externalResources:c}=(0,mn.useContext)(ce),u=ct({info:e.info,title:e.infoTitle??a,id:r}),d=h=>{h.target.closest("a, button, input, .hb-pick")||u.open()};return(0,pe.jsxs)(pe.Fragment,{children:[(0,pe.jsxs)("tr",{className:u.has?"hb-table-row-open":void 0,onClick:u.has?d:void 0,children:[l&&(0,pe.jsx)("td",{className:"hb-pick",children:(0,pe.jsx)("input",{type:"checkbox",checked:l.checked,onChange:l.onChange,"aria-label":l.label})}),n.map((h,p)=>(0,pe.jsxs)("td",{className:F4(h.align,i&&p===0,Np(e.cells[h.id]?.text??"",h.kind)),children:[h.kind==="sources"?(0,pe.jsx)("span",{className:"hb-table-sources",children:e.sources.length?e.sources.map((b,x)=>c&&b.url?(0,pe.jsx)("a",{href:b.url,target:"_blank",rel:"noreferrer",children:b.label},x):(0,pe.jsx)("span",{children:b.label},x)):(0,pe.jsx)("span",{className:"hb-table-empty",children:Lr(void 0,h)})}):h.kind==="bar"?(0,pe.jsxs)("span",{className:"hb-table-bar",children:[(0,pe.jsx)("span",{className:"hb-table-bar-track",children:(0,pe.jsx)("span",{className:"hb-table-bar-fill",style:{width:`${Math.min(100,Math.max(0,(e.cells[h.id]?.value??0)/(h.max??Math.max(1,...t.map(b=>b.cells[h.id]?.value??0)))*100))}%`}})}),(0,pe.jsx)("span",{className:"hb-table-bar-value",style:{minWidth:`${Math.max(...t.map(b=>Lr(b.cells[h.id],h).length))}ch`},children:Lr(e.cells[h.id],h)})]}):h.kind==="badge"?(0,pe.jsx)("span",{className:`hb-chip hb-chip-${e.cells[h.id]?.tone??h.tone??"plain"}`,children:Lr(e.cells[h.id],h)}):h.kind==="link"&&c&&e.cells[h.id]?.url?(0,pe.jsx)("a",{href:e.cells[h.id].url,target:"_blank",rel:"noreferrer",children:Lr(e.cells[h.id],h)}):(0,pe.jsx)("span",{children:Lr(e.cells[h.id],h)}),p===0&&s&&(0,pe.jsx)("span",{className:"hb-chip hb-chip-good hb-table-previously-sent",role:"img","aria-label":`Previously sent row ${a||`#${t.indexOf(e)+1}`}`,title:"Previously sent",children:" \u2713 Sent"}),p===0&&e.sources.length>0&&h.kind!=="sources"&&(0,pe.jsx)("span",{className:"hb-table-source-hint","aria-label":`Sources: ${e.sources.map(b=>b.label).join(", ")}`,children:"\u2022"}),p===0&&u.mark]},h.id))]}),u.peek&&(0,pe.jsx)("tr",{className:"hb-info-peek-row",children:(0,pe.jsx)("td",{colSpan:o,children:u.peek})})]})}var st=S(E(),1),hL=3;function Mp(e){if("structured"in e&&e.structured)return(0,st.jsx)(Y4,{...e});let{columns:t,rows:n,highlight:r,caption:a}=e,[o,i]=(0,q4.useState)(null),l=O4(n,o),s=r&&"row"in r?r.row:-1,c=r&&"column"in r?r.column:-1,u=t.map((y,f)=>Tp(n,f)),d=t.map((y,f)=>L4(n,f)),h=t.map((y,f)=>d[f]?pL(n,f):0),p=n.length>=hL,b=t.every(y=>!y.trim()),x=(y,f,g="")=>[u[y]?"hb-num":"",y===0?"hb-first":"",y===c?"hb-best-col":"",Np(f)?"hb-wrap":"",g].filter(Boolean).join(" ");return(0,st.jsxs)("div",{className:"hb-card hb-table-card",children:[a&&(0,st.jsx)("div",{className:"hb-chart-title hb-table-caption",children:(0,st.jsx)(de,{text:a})}),(0,st.jsx)("div",{className:"hb-table-scroll",children:(0,st.jsxs)("table",{className:t.length>=3?"hb-table hb-table-wide":"hb-table",children:[!b&&(0,st.jsx)("thead",{children:(0,st.jsx)("tr",{children:t.map((y,f)=>(0,st.jsx)("th",{"aria-sort":bL(o,f),className:x(f,y,o?.column===f?"hb-sorted":""),children:(0,st.jsxs)("button",{type:"button",onClick:()=>i(B4(o,f)),children:[(0,st.jsx)("span",{children:y}),(0,st.jsx)("span",{className:"hb-sort","aria-hidden":"true",children:fL(o,f)}),f===c&&(0,st.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]})},f))})}),(0,st.jsxs)("tbody",{children:[!n.length&&(0,st.jsx)("tr",{children:(0,st.jsx)("td",{className:"hb-table-empty",colSpan:t.length,children:"No rows to show."})}),l.map(y=>(0,st.jsx)("tr",{className:y===s?"hb-best":void 0,children:n[y].map((f,g)=>{let m=H4(f),v=d[g]?_4(f):null,w=d[g]&&p?Eo(f):null;return(0,st.jsxs)("td",{className:x(g,f,v?`hb-${v}`:""),title:m?.full,children:[w!==null&&(0,st.jsx)(dL,{value:w,largest:h[g]}),m?m.short:(0,st.jsx)(de,{text:f}),g===0&&y===s&&(0,st.jsx)("span",{className:"hb-chip hb-chip-soft",children:"Best"})]},g)})},y))]})]})})]})}function dL({value:e,largest:t}){let{left:n,width:r}=D4(e,t);return(0,st.jsxs)("span",{className:"hb-mini","aria-hidden":"true",children:[(0,st.jsx)("span",{className:"hb-mini-zero"}),(0,st.jsx)("span",{className:"hb-mini-bar",style:{left:`${n}%`,width:`${r}%`}})]})}function pL(e,t){return Math.max(0,...e.map(n=>Math.abs(Eo(n[t])??0)))}function fL(e,t){return!e||e.column!==t?"\u2195":e.direction==="up"?"\u2191":"\u2193"}function bL(e,t){if(!(!e||e.column!==t))return e.direction==="up"?"ascending":"descending"}var mL="divided by zero",V4="non-finite result",Ep="unknown reference",gL="unknown operator",Mi="wrong operand type",zu={add:2,sub:2,mul:2,div:2,eq:2,lt:2,lte:2,and:2,or:2,not:1,if:3},fV=Object.keys(zu),xL=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,K4=new Set(["__proto__","prototype","constructor"]),yL=200,vL=6,zt=e=>({value:e,error:null}),$n=e=>({value:null,error:e});function Cp(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Ws(e){return typeof e=="number"&&isFinite(e)}function Rp(e){if(typeof e!="string")return!1;let t=e.split(".");if(t.length!==2)return!1;let[n,r]=t;return K4.has(n)||K4.has(r)?!1:(n==="data"||n==="state"||n==="computed"||n==="item")&&xL.test(r)}function Cx(e,t=[]){if(!Cp(e))return t;if(typeof e.get=="string"){let r=e.get;return r.startsWith("computed.")&&t.push(r.slice(9)),t}let n=e.args;if(Array.isArray(n))for(let r of n)Cx(r,t);return t}function zp(e,t=0){if(t>vL)return"expression nested too deep";if(e===null||typeof e=="boolean")return null;if(typeof e=="number")return isFinite(e)?null:"non-finite literal";if(typeof e=="string")return e.length<=yL?null:"string too long";if(!Cp(e))return"not an expression";if("get"in e)return Rp(e.get)?null:"bad reference";let n=e.op;if(typeof n!="string"||!Object.hasOwn(zu,n))return"unknown operator";let r=e.args;if(!Array.isArray(r)||r.length!==zu[n])return"wrong arity";for(let a of r){let o=zp(a,t+1);if(o)return o}return null}function Tl(e,t,n){if(e===null)return zt(null);if(typeof e=="boolean"||typeof e=="string")return zt(e);if(typeof e=="number")return isFinite(e)?zt(e):$n(V4);if(!Cp(e))return $n(Mi);if("get"in e)return wL(e.get,t,n);let r=e.op;if(typeof r!="string"||!Object.hasOwn(zu,r))return $n(gL);let a=e.args,o=zu[r];if(!Array.isArray(a)||a.length!==o)return $n(Mi);let i=l=>Tl(a[l],t,n);switch(r){case"add":case"sub":case"mul":case"div":return kL(r,i(0),i(1));case"eq":return SL(i(0),i(1));case"lt":case"lte":return TL(r,i(0),i(1));case"and":case"or":return NL(r,i(0),i(1));case"not":{let l=i(0);return l.error?l:l.value===null?zt(null):typeof l.value!="boolean"?$n(Mi):zt(!l.value)}case"if":{let l=i(0);return l.error?l:l.value===null?zt(null):typeof l.value!="boolean"?$n(Mi):i(l.value?1:2)}}}function wL(e,t,n){if(!Rp(e))return $n(Ep);let[r,a]=e.split(".");if(r==="computed"&&n){let l=n(a);if(l)return l}let o=r==="data"?t.data:r==="state"?t.state:r==="computed"?t.computed:t.item;if(!Cp(o)||!Object.hasOwn(o,a))return $n(Ep);let i=o[a];return i===void 0?$n(Ep):zt(i)}function kL(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return zt(null);if(!Ws(t.value)||!Ws(n.value))return $n(Mi);if(e==="div"&&n.value===0)return $n(mL);let r=e==="add"?t.value+n.value:e==="sub"?t.value-n.value:e==="mul"?t.value*n.value:t.value/n.value;return isFinite(r)?zt(r):$n(V4)}function SL(e,t){return e.error?e:t.error?t:e.value===null||t.value===null?zt(null):Ws(e.value)&&Ws(t.value)||typeof e.value=="string"&&typeof t.value=="string"||typeof e.value=="boolean"&&typeof t.value=="boolean"?zt(e.value===t.value):G4(e.value)&&G4(t.value)?zt(!1):zt(null)}function TL(e,t,n){if(t.error)return t;if(n.error)return n;if(t.value===null||n.value===null)return zt(null);let r=Ws(t.value)&&Ws(n.value),a=typeof t.value=="string"&&typeof n.value=="string";if(!r&&!a)return $n(Mi);let o=t.value,i=n.value;return zt(e==="lt"?o<i:o<=i)}function NL(e,t,n){return t.error?t:t.value===null?zt(null):typeof t.value!="boolean"?$n(Mi):e==="and"&&!t.value?zt(!1):e==="or"&&t.value?zt(!0):n.error?n:n.value===null?zt(null):typeof n.value!="boolean"?$n(Mi):zt(e==="and"?t.value&&n.value:t.value||n.value)}function G4(e){return e===null||typeof e=="number"||typeof e=="string"||typeof e=="boolean"}function W4(e,t){let n={},r={},a=new Set,o=i=>{if(!Object.hasOwn(e,i))return;if(Object.hasOwn(n,i))return{value:n[i],error:r[i]};if(a.has(i))return $n(Ep);a.add(i);let l=Tl(e[i],{...t,computed:n},o);return a.delete(i),n[i]=l.value,r[i]=l.error,l};for(let i of Object.keys(e))o(i);return{values:n,errors:r}}var AL=200;function Bp(e,t,n=0,r){let a=fu(e?.kind),o;if(a==="gauge")o=CL(e,t);else if(a==="box")o=RL(e,t);else if(a==="treemap")o=zL(e,t);else{let l=a==="scatter"||a==="waterfall";if(o=l?EL(e,a,t):ML(e),!o)return l?null:t.drop("chart needs x labels and at least one series");a==="bubble"&&OL(e,o),a==="bullet"&&Z4(e,o)}if(!o)return null;let i=r?QN(e?.point_info,Zd(o),t.at("point_info"),n,r):void 0;return i?{type:"chart",spec:o,pointInfo:i}:{type:"chart",spec:o}}function Op(e,t){if(typeof e!="string")return;let n=e.trim();if(n)return n.length>t?`${kg(n,t-1).trimEnd()}\u2026`:n}function ML(e){let t=Array.isArray(e.series)?e.series:[],n=fu(e.kind),r=typeof e.unit=="string"?e.unit:void 0,a=n==="range",o=t;if(a&&Array.isArray(e.points)){let c=t[0]&&typeof t[0]=="object"?t[0]:{};!Array.isArray(c.points)&&!Array.isArray(c.low)&&!Array.isArray(c.high)&&(o=[{...c,points:e.points},...t.slice(1)])}if(!o.length)return null;let i=Array.isArray(e.x)?e.x.map(String):[],l=o.filter(c=>c&&(Array.isArray(c.data)||a&&(Array.isArray(c.low)||Array.isArray(c.high)||Array.isArray(c.points)))).slice(0,Wd(n)).map((c,u)=>a?UL(c,i):_L(c,u,n,r));if(a&&!i.length&&l[0]?.span?.length){let c=o[0]?.points;i=l[0].span.map((u,d)=>{let h=Array.isArray(c)?c[d]:void 0,p=h&&typeof h=="object"?h.label??h.x:void 0;return p==null?`Point ${d+1}`:String(p)})}if(!i.length||!l.length||l.every(c=>c.data.every(u=>u===null)))return null;if(n==="pie"||n==="donut"){let c=vT(i,l[0].data);if(!c.x.length)return null;i=c.x,l=[{...l[0],data:c.data}]}let s=Zs(e,n,i,l,r);return(n==="pie"||n==="donut")&&LL(s,e,i),s}function EL(e,t,n){let r=Array.isArray(e.series)?e.series:[];if(Array.isArray(e.points)){let l=r[0]&&typeof r[0]=="object"?r[0]:{};Array.isArray(l.points)||(r=[{...l,points:e.points},...r.slice(1)])}if(!r.length)return n.drop(t==="scatter"?"scatter needs series with points":"waterfall needs series with points");let a=F(r,Wd(t),n,`${t} series`).map((l,s)=>t==="scatter"?DL(l,s,n):$L(l,n));if(t==="scatter")return bu(a).length?Zs(e,t,[],a,e.unit):n.drop("scatter needs a point with a number on both scales");let o=a[0].points??[];if(Qd(o).every(l=>l===null))return n.drop("waterfall needs a point with a value or a total");let i=o.map((l,s)=>l.label??(l.total?`Total ${s+1}`:`Step ${s+1}`));return Zs(e,t,i,a,e.unit)}function CL(e,t){let n=Array.isArray(e.series)?e.series:[],r=n[0]&&typeof n[0]=="object"?n[0]:null,a=r&&Array.isArray(r.data)?r.data:null,o=a?a.map(l=>P(l)).find(l=>l!==null)??null:null;if(o===null)return t.drop("a gauge needs one number");let i=Zs(e,"gauge",[],[{data:[o]}],e.unit);return Z4(e,i),i}function RL(e,t){let n=Array.isArray(e.series)?e.series:[],r=Array.isArray(e.x)?e.x.map(String):[],a=n.filter(o=>o&&Array.isArray(o.data)).map((o,i)=>({name:typeof o.name=="string"?o.name:void 0,data:o.data.map(l=>P(l)).filter(l=>l!==null),label:r[i]})).filter(o=>o.data.length).slice(0,Wd("box"));return a.length?Zs(e,"box",a.map((o,i)=>o.label??o.name??`Group ${i+1}`),a.map(o=>({name:o.name,data:o.data})),e.unit):t.drop("a box plot needs a group with numbers")}function zL(e,t){let n=Array.isArray(e.x)?e.x.map(String):[];if(!n.length)return t.drop("a treemap needs x labels");let a=(Array.isArray(e.series)?e.series:[]).find(u=>u&&Array.isArray(u.data)),o=n.map((u,d)=>P(a?.data?.[d])),i=Array.isArray(e.change)?n.map((u,d)=>P(e.change[d])):null;i&&!i.some(u=>u!==null)&&(i=null);let l=String(e.kind??"").toLowerCase().replace(/[\s_-]/g,"")==="heatmap";!i&&l&&o.some(u=>u!==null&&u<0)&&(i=o,o=null);let s;if(i&&!(o&&o.some(u=>u!==null&&u>0))&&(o=i.map(u=>u===null?null:Math.abs(u)),s="move"),!o||!o.some(u=>u!==null&&u>0))return t.drop("a treemap needs a positive size or a change");let c=Zs(e,"treemap",n,[{name:typeof a?.name=="string"?a.name:void 0,data:o}],e.unit);return i&&(c.change=i,c.changeUnit=typeof e.changeUnit=="string"?e.changeUnit:s&&typeof e.unit=="string"?e.unit:"%",s&&(c.sizeBy=s)),c}function OL(e,t){if(!Array.isArray(e.labels))return;let n=t.x.map((r,a)=>Op(e.labels[a],40)??"");n.some(Boolean)&&(t.labels=n)}function Z4(e,t){for(let n of["min","max","target"]){let r=P(e[n]);r!==null&&(t[n]=r)}if(Array.isArray(e.bands)){let n=e.bands.map(r=>P(r)).filter(r=>r!==null);n.length&&(t.bands=n)}}function Zs(e,t,n,r,a){let o={type:t,title:typeof e.title=="string"?e.title:void 0,x:n,series:r,unit:typeof a=="string"?a:void 0,source:typeof e.source=="string"?e.source:void 0};typeof e.figure=="boolean"&&(o.figure=e.figure),e.tone==="change"&&(o.tone="change");let i=Op(e.caveat,120);if(i&&(o.caveat=i),t!=="pie"&&t!=="donut"){let l=Op(e.xLabel,40),s=Op(e.yLabel,40),c=ul(o);if(l&&c!=="hbar"&&(o.xLabel=l),s&&c!=="hbar"&&(o.yLabel=s),c==="hbar"){let u=l??s;u&&(o.xLabel=u)}}return e.stepped===!0&&(o.stepped=!0),typeof e.height=="number"&&isFinite(e.height)&&(o.height=Math.round(Math.min(480,Math.max(120,e.height)))),e.sortDesc===!0&&(t==="bar"||t==="hbar")&&BL(o),o}function BL(e){let t=e.series[0]?.data??[],n=e.x.map((r,a)=>a).sort((r,a)=>{let o=t[r]??null,i=t[a]??null;return o===null&&i===null?r-a:o===null?1:i===null?-1:i-o||r-a});e.x=n.map(r=>e.x[r]),e.series=e.series.map(r=>({...r,data:n.map(a=>r.data[a]??null)}))}function LL(e,t,n){let r=t.center;if(r&&typeof r=="object"){let i=typeof r.label=="string"?r.label.trim().slice(0,24):"",l=typeof r.value=="string"?r.value.trim().slice(0,12):typeof r.value=="number"&&isFinite(r.value)?String(r.value).slice(0,12):"";(i||l)&&(e.center={label:i,value:l})}if(!Number.isInteger(t.highlight)||!Array.isArray(t.x))return;let a=t.x[t.highlight];if(typeof a>"u")return;let o=n.indexOf(String(a));o<0||(e.highlight=o)}function _L(e,t,n,r){let a=typeof e.name=="string"?e.name:void 0,o=e.data.map(s=>{let c=P(s);return c!==null&&n==="histogram"&&c<0?null:c}),i=typeof e.unit=="string"?e.unit:void 0,l=gT(n,t,i,e.axis,r);return{name:a,data:o,unit:i,right:l}}function DL(e,t,n){let r=Array.isArray(e?.points)?e.points:[],a=F(r,AL,n.at(`series.${t}`),"points").flatMap((o,i)=>{let l=HL(o,n.at(`series.${t}.points.${i}`));return l?[l]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:a}}function HL(e,t){let n=P(e?.x);return n===null?t.drop("a point needs a number on both scales"):B({x:n,y:P(e?.y),label:O(e?.label,40)})}function $L(e,t){let r=(Array.isArray(e?.points)?e.points:[]).flatMap((a,o)=>{let i=IL(a,t.at(`points.${o}`));return i?[i]:[]});return{name:typeof e?.name=="string"?e.name:void 0,data:[],points:r}}function IL(e,t){return!e||typeof e!="object"||Array.isArray(e)?t.drop("a point is an object with a label and a value"):B({label:O(e.label,40),value:P(e.value),total:e.total===!0?!0:void 0})}function UL(e,t){let n=Array.isArray(e.points)?e.points:null,r=n&&!Array.isArray(e.low)&&!Array.isArray(e.high),a=r?n.length:t.length,o=Array.isArray(e.low)?e.low:[],i=Array.isArray(e.high)?e.high:[],l=Array.isArray(e.now)?e.now:[],s=Array.from({length:a},(h,p)=>{let b=r&&n[p]&&typeof n[p]=="object"?n[p]:null,x=P(r?b?.low:o[p]),y=P(r?b?.high:i[p]),f=P(r?b?.now:l[p]);return x===null||y===null?{low:null,high:null,now:f}:x<=y?{low:x,high:y,now:f}:{low:y,high:x,now:f}}),c=s.map(h=>h.low!==null&&h.high!==null?(h.low+h.high)/2:h.now),u=typeof e.name=="string"?e.name:void 0,d=typeof e.unit=="string"?e.unit:void 0;return{name:u,data:c,unit:d,right:!1,span:s}}var jL=2,PL=60,XL=1e15;function Q4(e){let t=P(e.value);t===null&&(t=O(e.value,40)??null);let n=typeof e.unit=="string"?e.unit:void 0,r="previous"in e,a=YL(e.change_unit,n,r),o=r?FL(e.previous,t,a):P(e.change);o!==null&&Math.abs(o)>=XL&&(o=null);let i={label:e.label,value:t,unit:n,change:o,change_unit:a};i.unit===void 0&&delete i.unit,i.change===null&&delete i.change,e.invert_tone===!0&&(i.invert_tone=!0);let l=qL(e.trend);return l&&(i.trend=l),i}function YL(e,t,n){return e==="%"||e==="pt"?e:n&&t==="%"?"pt":"%"}function FL(e,t,n){let r=P(e);if(r===null||typeof t!="number")return null;let a=t-r;return n==="pt"?a:r===0?null:a/Math.abs(r)*100}function qL(e){if(!Array.isArray(e))return;let t=e.slice(-PL).map(r=>P(r));return t.filter(r=>r!==null).length>=jL?t:void 0}function J4(e,t,n,r){if(!Array.isArray(e.items))return t.drop("kpis needs items");let a=[];return e.items.forEach((o,i)=>{if(!o||typeof o.label!="string"){t.at("items").at(i).drop("item has no label");return}a.push({...Q4(o),...xt(o,t.at("items").at(i),n,r)})}),a.length?{type:"kpis",items:F(a,4,t,"items")}:t.drop("kpis has no item with a label")}function Lp(e,t){let n=R([e.label,e.title],40);return n?{type:"stat",...Q4({...e,label:n})}:t.drop("stat needs a label")}var KL=["web","file","tool","derived"],eA=32,GL=/^(\d{4}-\d{2}-\d{2})/;function Ei(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function VL(e){let t=Ei(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function WL(e,t){let n=Ei(e?.label,80);if(!n)return t.drop("source item needs a label"),null;let r=KL.find(s=>s===e?.kind),a=GL.exec(Ei(e?.accessed,32)??"")?.[1],o={label:n},i=VL(e?.url),l=Ei(e?.note,160);return i&&(o.url=i),r&&(o.kind=r),a&&(o.accessed=a),l&&(o.note=l),o}function _p(e,t){let n=Ei(e.title,80);if(Array.isArray(e.items)){let s=e.items.map((c,u)=>WL(c,t.at("items").at(u))).filter(c=>c!==null).slice(0,eA);if(e.items.length>eA&&t.drop("source keeps 32 items"),s.length)return{type:"source",...n?{title:n}:{},items:s}}let r=[];if(Array.isArray(e.sources))for(let l of e.sources)l&&Ei(l.name??l.title??l.label,80)&&r.push(l);let a=Ei(e.text,500)??"";if(a||(a=r.map(l=>Ei(l.name??l.title??l.label,80)).join(" \xB7 ")),!a)return t.drop("source needs text");let i=[e.url,...r.map(l=>l.url)].find(l=>typeof l=="string"&&/^https?:\/\/[^\s<>]+$/i.test(l.trim()));return{type:"source",text:a,...i?{url:String(i).trim().slice(0,500)}:{},...n?{title:n}:{}}}var zx=8,Ox=30,Bx=500,ZL=["text","number","currency","percent","date","badge","link","bar","sources"],QL=["sum","avg","min","max","count"],rA=["accent","good","warn","neutral"];function _r(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Co(e,t){if(typeof e!="string")return;let n=e.trim();return n?n.slice(0,t):void 0}function aA(e){let t=Co(e,500);return t&&/^https?:\/\/[^\s<>]+$/i.test(t)?t:void 0}function tA(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,4)){let r=_r(n)?R([n.label,n.name,n.title],40):Co(n,40);if(!r)continue;let a={label:r},o=aA(_r(n)?n.url:void 0);o&&(a.url=o),t.push(a)}return t}function JL(e,t){let n=Array.isArray(e)?e.slice(0,zx):[],r=new Set,a=n.map((o,i)=>{if(!_r(o))return{id:`c${i}`,label:Co(o,40)??`Column ${i+1}`,kind:"text"};let l=R([o.label,o.title,o.name],40)??`Column ${i+1}`,s=Co(o.id??o.key,40)?.replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase()??`c${i}`;r.has(s)&&(s=`${s}-${i}`),r.add(s);let c={id:s,label:l,kind:ZL.find(b=>b===o.kind)??"text"},u=["left","right","center"].find(b=>b===o.align),d=rA.find(b=>b===o.tone),h=P(o.max),p=Co(o.unit,12);return u&&(c.align=u),d&&(c.tone=d),h!==null&&h>0&&(c.max=h),p&&(c.unit=p),c});return Array.isArray(e)&&e.length>zx&&t.drop("table keeps 8 columns"),a}function e_(e,t){if(_r(e)){let a=P(e.value??e.number),i={text:Ye([e.text,e.label,e.value],Bx)??""};a!==null&&(i.value=a);let l=aA(e.url??e.href);l&&(i.url=l);let s=rA.find(c=>c===e.tone);return s&&(i.tone=s),i.text||i.value!==void 0?i:null}if(t.kind==="sources")return null;if(typeof e=="number")return{text:String(e),value:e};let n=Co(e,1/0),r=n&&Dt(n,Bx);if(!r)return null;if(t.kind==="number"||t.kind==="currency"||t.kind==="percent"||t.kind==="bar"){let a=Number(n.replace(/,/g,""));return isFinite(a)?{text:r,value:a}:null}return{text:r}}function t_(e){return e.replace(/[^A-Za-z0-9_-]+/g,"-").toLowerCase()}function n_(e,t){return e[t.id]!=null?t.id:e[t.label]!=null?t.label:Object.keys(e).find(n=>e[n]!=null&&t_(n)===t.id)}function r_(e,t,n){if(!Array.isArray(e))return[];let r=[];return e.slice(0,4).forEach((a,o)=>{let i=Co(_r(a)?a.column??a.id:void 0,40),l=t.find(u=>u.id===i)??t[o];if(!l){n.drop("aggregate points to an unknown column");return}let s=QL.find(u=>u===(_r(a)?a.op:void 0))??"sum",c=R([_r(a)?a.label:void 0,l.label],20)??s;r.push({column:l.id,op:s,label:c})}),r}function a_(e,t,n,r,a){let o=Array.isArray(e.columns)&&e.columns.every(d=>_r(d)&&Co(d.id,40));if(e.interactive===!0&&!o)return t.drop("interactive needs a column object with an id for every column");if(e.interactive===!0){let d=e.columns.map(h=>Co(h.id,40));if(new Set(d).size!==d.length)return t.drop("interactive needs a different id for every column")}let i=JL(e.columns,t.at("columns"));if(!i.length)return t.drop("table needs columns");let l=Array.isArray(e.rows)?e.rows:[],s=i.some(d=>d.id==="info"),c=[];if(l.slice(0,Ox).forEach((d,h)=>{let p={},b=!1,x=tA(_r(d)?d.sources??d.sourceIds:void 0);if(i.forEach((y,f)=>{let g=_r(d)&&_r(d.cells)?d.cells:d,m=_r(g)?g:null,v=m?n_(m,y):void 0,w=m&&v!==void 0?m[v]:Array.isArray(g)?g[f]:void 0;if(y.kind==="sources"){x.push(...tA(Array.isArray(w)?w:w?[w]:[]));return}let k=e_(w,y);k&&(p[y.id]=k,b=!0)}),b||x.length){let y=a&&!s&&xt(d,t.at("rows").at(h),r,a);c.push({cells:p,sources:x,...y})}}),l.length>Ox&&t.drop("table keeps 30 rows"),!c.length)return t.drop("table needs at least one row");let u=P(e.page);return B({type:"table",caption:n,structured:!0,columns:i,rows:c,filterable:e.filterable===!0,interactive:e.interactive===!0,path:e.interactive===!0?t.path:void 0,page:u!==null&&u>=1&&u<=10?Math.floor(u):1,aggregates:r_(e.aggregates,i,t.at("aggregates"))})}function Dp(e,t,n=0,r){let a=R([e.caption,e.title],100);if(Array.isArray(e.columns)&&e.columns.some(_r)||e.filterable===!0||e.page!==void 0||Array.isArray(e.aggregates))return a_(e,t,a,n,r);let i=ne([e.rows,e.data])??[],l=Rx(ne([e.columns,e.headers,e.header])),s=i;if(!l.length){let h=i[0];Array.isArray(h)?(l=Rx(h),s=i.slice(1)):h&&typeof h=="object"&&(l=Rx(Object.keys(h)))}if(!l.length)return t.drop("table needs columns");l=F(l,zx,t.at("columns"),"columns");let c=[];s.forEach((h,p)=>{let b=o_(h,l,t.at("rows").at(p));b&&c.push(b)}),c.length||t.drop("table has no rows");let u=F(c,Ox,t.at("rows"),"rows"),d=l_(e.highlight,l,u,t.at("highlight"));return B({type:"table",columns:l,rows:u,highlight:d,caption:a})}function Rx(e){return e?e.map(t=>t&&typeof t=="object"?R([t.label,t.name,t.title],40)??"":en(t,40)??""):[]}function o_(e,t,n){let r;if(Array.isArray(e))r=e;else if(e&&typeof e=="object")r=i_(e,t);else return n.drop("row is not a list of cells");if(r.length>t.length)return n.drop(`row has ${r.length} cells, table has ${t.length} columns`);let a=r.map(oA);for(;a.length<t.length;)a.push("");return a}function i_(e,t){let n=new Map(Object.entries(e).map(([r,a])=>[r.toLowerCase(),a]));return t.map(r=>n.get(r.toLowerCase()))}function oA(e){if(e===null)return"\u2013";if(e===!0)return"Yes";if(e===!1)return"No";let t=en(e,1/0);return t===void 0?"":Dt(t,Bx)}function l_(e,t,n,r){if(e==null)return;let a;if(P(e)!==null)a={row:e};else if(typeof e=="string")a=s_(e,t,n);else if(typeof e=="object"){P(e.row)!==null&&(a={row:e.row});let i=P(e.column)??P(e.col);!a&&i!==null&&(a={column:i})}if(!a){r.drop("highlight should be {row: n} or {column: n}");return}if(!("row"in a?nA(a.row,n.length):nA(a.column,t.length))){r.drop("highlight is outside the table");return}return a}function s_(e,t,n){let r=oA(e).toLowerCase(),a=r?n.findIndex(l=>l[0].toLowerCase()===r):-1;if(a>=0)return{row:a};let o=O(e)?.toLowerCase(),i=t.findIndex(l=>l.toLowerCase()===o);if(i>=0)return{column:i}}function nA(e,t){return Number.isInteger(e)&&e>=0&&e<t}var iA=1,lA=16,sA=32,cA=200,uA=8,Hp=100,hA=8,$p=/^[A-Za-z][A-Za-z0-9_-]{0,63}$/,Dx=new Set(["__proto__","prototype","constructor"]),c_=new Set(["fetch","tool","tools","include"]),Ci=Symbol("invalid expression"),u_=["xs","sm","md","lg"],h_=["muted","good","warn","bad","info"],d_=["number","slider","select","checkbox","text"],p_=["stat","bar","chart","table","source"];function In(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Hx(e){return typeof e=="string"&&$p.test(e)?e:void 0}function f_(e){return u_.includes(e)?e:void 0}function $x(e){return h_.includes(e)?e:void 0}function dA(e,t){if(!In(e))return t.drop("widget must be an object");if(e.version!==iA)return t.drop("widget version must be 1");let n=Hx(e.id);if(!n)return t.drop("widget needs an id");let r=R([e.title],120);if(!r)return t.drop("widget needs a title");let a=b_(e.data,t.at("data"));if(!a)return null;let o=m_(e.state,t.at("state"));if(!o)return null;let i=y_(e.computed,t.at("computed"));if(!i)return null;if(!Array.isArray(e.view))return t.drop("widget needs a view list");let l={data:a,state:o,seen:new Set,budget:{used:0},depth:1,inRepeat:!1},s=Qs(e.view,t.at("view"),l);return{type:"widget",version:iA,id:n,title:r,data:a,state:o,computed:i,view:s}}function b_(e,t){if(e==null)return{};if(!In(e))return t.drop("widget data must be an object");let n=Lx(e,0);return n?t.drop(n):e}function Lx(e,t){if(t>12)return"widget data is nested too deep";if(Array.isArray(e)){for(let n of e){let r=Lx(n,t+1);if(r)return r}return null}if(!In(e))return null;if(e.type==="include")return"widget data can't carry an include block";for(let[n,r]of Object.entries(e)){if(c_.has(n))return`widget data can't carry "${n}"`;let a=Lx(r,t+1);if(a)return a}return null}function m_(e,t){if(e==null)return{};if(!In(e))return t.drop("widget state must be an object");let n=Object.keys(e);if(n.length>lA)return t.drop(`widget state keeps ${lA} entries`);let r={};for(let a of n){if(!$p.test(a)||Dx.has(a))return t.at(a).drop("state name must be a letter, then letters, digits, _ or -");let o=g_(e[a],t.at(a));if(!o)return null;r[a]=o}return r}function g_(e,t){if(!In(e))return t.drop("a state entry must be an object");let n=R([e.label],40);if(!n)return t.drop("a state entry needs a label");if(e.type==="number"){let r=P(e.initial),a=P(e.min),o=P(e.max),i=P(e.step);return r===null||a===null||o===null||i===null?t.drop("a number needs finite initial, min, max and step"):a>o?t.drop("a number's min is above its max"):r<a||r>o?t.drop("a number's initial is outside min and max"):i<=0?t.drop("a number's step must be above zero"):{type:"number",label:n,initial:r,min:a,max:o,step:i}}if(e.type==="string"){if(typeof e.initial!="string")return t.drop("a string's initial must be text");let r=P(e.maxLength);if(r===null||r<1||!Number.isInteger(r))return t.drop("a string needs a whole maxLength above zero");if(e.initial.length>r)return t.drop("a string's initial is longer than maxLength");let a={type:"string",label:n,initial:e.initial,maxLength:r},o=x_(e.options,r,t);if(o){if(!o.includes(e.initial))return t.drop("a string's initial must be one of the options");a.options=o}return a}return e.type==="boolean"?typeof e.initial!="boolean"?t.drop("a boolean's initial must be true or false"):{type:"boolean",label:n,initial:e.initial}:t.drop('a state entry type must be "number", "string" or "boolean"')}function x_(e,t,n){if(e===void 0)return;if(!Array.isArray(e)){n.drop("options must be a list of text");return}let r=[];for(let a of e){let o=O(a,t);if(o===void 0){n.drop("an option must be text within maxLength");continue}r.includes(o)||r.push(o)}return r.length>24&&n.drop("options keeps 24 entries"),r.slice(0,24)}function y_(e,t){if(e==null)return{};if(!In(e))return t.drop("widget computed must be an object");let n=Object.keys(e);if(n.length>sA)return t.drop(`widget computed keeps ${sA} entries`);let r={};for(let o of n){if(!$p.test(o)||Dx.has(o))return t.at(o).drop("computed name must be a letter, then letters, digits, _ or -");let i=zp(e[o]);if(i)return t.at(o).drop(`computed "${o}": ${i}`);r[o]=e[o]}let a=v_(r);return a?t.drop(`computed has a cycle through "${a}"`):r}function v_(e){let t=new Map,n=r=>{if(t.get(r)==="done")return null;if(t.get(r)==="open")return r;t.set(r,"open");for(let a of Cx(e[r])){if(!Object.hasOwn(e,a))continue;let o=n(a);if(o)return o}return t.set(r,"done"),null};for(let r of Object.keys(e)){let a=n(r);if(a)return a}return null}function Qs(e,t,n){let r=[];return e.forEach((a,o)=>{let i=w_(a,t.at(o),n);i&&r.push(i)}),r}function w_(e,t,n){if(!In(e))return t.drop("an element must be an object");if(n.depth>uA)return t.drop(`widget elements nest ${uA} deep`);if(n.budget.used>=cA)return t.drop(`widget keeps ${cA} elements`);let r=Hx(e.id);if(!r)return t.drop("an element needs an id (a letter, then letters, digits, _ or -)");if(n.seen.has(r))return t.drop(`element id "${r}" is used twice`);switch(n.seen.add(r),n.budget.used+=1,e.kind){case"stack":case"row":case"grid":case"surface":return k_(e,t,n,r);case"text":return S_(e,t,r);case"number":return T_(e,t,r);case"badge":return N_(e,t,r);case"divider":return{kind:"divider",id:r};case"image":return A_(e,t,r);case"link":return M_(e,t,r);case"input":return E_(e,t,n,r);case"button":return C_(e,t,n,r);case"when":return O_(e,t,n,r);case"repeat":return B_(e,t,n,r);case"block":return L_(e,t,r);default:return t.drop(`unknown element kind "${String(e.kind)}"`)}}function k_(e,t,n,r){if(!Array.isArray(e.children))return t.drop(`${e.kind} needs a children list`);let a=Qs(e.children,t.at("children"),{...n,depth:n.depth+1}),o={id:r,gap:f_(e.gap),children:a};if(e.kind==="grid"){let i=P(e.columns)??2;return!Number.isInteger(i)||i<1||i>4?t.drop("a grid has 1 to 4 columns"):{kind:"grid",...o,columns:i}}return{kind:e.kind,...o}}function S_(e,t,n){let r=O(e.text,600),a=Nl(e.expr);return a===Ci?t.drop("text expression is malformed"):r===void 0&&a===void 0?t.drop("text needs text or an expression"):Ux({kind:"text",id:n,text:r,expr:a,tone:$x(e.tone)})}function T_(e,t,n){let r=Nl(e.expr);return r===Ci?t.drop("number expression is malformed"):r===void 0?t.drop("number needs an expression"):Ux({kind:"number",id:n,expr:r,label:O(e.label,40),unit:O(e.unit,12),tone:$x(e.tone)})}function N_(e,t,n){let r=O(e.text,40),a=Nl(e.expr);return a===Ci?t.drop("badge expression is malformed"):r===void 0&&a===void 0?t.drop("badge needs text or an expression"):Ux({kind:"badge",id:n,text:r,expr:a,tone:$x(e.tone)})}function A_(e,t,n){let r=De(e.url);if(!r)return t.drop("image needs a literal https url");let a=O(e.alt,200);return a?{kind:"image",id:n,url:r,alt:a}:t.drop("image needs alt text")}function M_(e,t,n){let r=De(e.url);if(!r)return t.drop("link needs a literal https url");let a=O(e.text,80);return a?{kind:"link",id:n,text:a,url:r}:t.drop("link needs text")}function E_(e,t,n,r){let a=d_.includes(e.control)?e.control:null;if(!a)return t.drop("input control must be number, slider, select, checkbox or text");let o=Ix(e.state);if(!o||!Object.hasOwn(n.state,o))return t.drop("input needs a declared state name");let i=n.state[o],l=a==="number"||a==="slider"?"number":a==="checkbox"?"boolean":"string";if(i.type!==l)return t.drop(`a ${a} input needs a ${l} state entry`);if(a==="select"&&(!("options"in i)||!i.options?.length))return t.drop("a select input needs options on its state entry");if(a==="text"&&"options"in i&&i.options?.length)return t.drop("a text input can't change a state with options");let s=O(e.label,40);return s?{kind:"input",id:r,control:a,state:o,label:s}:t.drop("input needs a visible label")}function C_(e,t,n,r){let a=O(e.label,60);if(!a)return t.drop("button needs a label");let o=R_(e.action,t.at("action"),n);return o?{kind:"button",id:r,label:a,action:o}:null}function R_(e,t,n){if(!In(e))return t.drop("button needs an action");if(e.op==="reset")return{op:"reset"};if(e.op==="set"){let r=Ix(e.state);if(!r||!Object.hasOwn(n.state,r))return t.drop("set needs a declared state name");let a=Nl(e.value);return a===Ci?t.drop("set value expression is malformed"):a===void 0?t.drop("set needs a value expression"):{op:"set",state:r,value:a}}if(e.op==="fill"){let r=O(e.message,300);if(!r)return t.drop("fill needs a message");if(Ze(r))return t.drop("a fill message can't start with / @ or ! or carry @-references");let a=z_(e.fields,n,t);return a?{op:"fill",message:r,fields:a}:null}return t.drop("a button action must be set, reset or fill")}function z_(e,t,n){if(e===void 0)return[];if(!Array.isArray(e))return n.drop("fill fields must be a list of state names");let r=[];for(let a of e){let o=Ix(a);if(!o||!Object.hasOwn(t.state,o))return n.drop("fill fields must name declared state entries");r.includes(o)||r.push(o)}return r.length>hA?n.drop(`fill keeps ${hA} fields`):r}function O_(e,t,n,r){let a=Nl(e.test);if(a===Ci)return t.drop("when test expression is malformed");if(a===void 0)return t.drop("when needs a test expression");if(!Array.isArray(e.then))return t.drop("when needs a then list");if(e.else!==void 0&&!Array.isArray(e.else))return t.drop("else must be a list");let o={...n,depth:n.depth+1};return{kind:"when",id:r,test:a,then:Qs(e.then,t.at("then"),o),else:Array.isArray(e.else)?Qs(e.else,t.at("else"),o):[]}}function B_(e,t,n,r){if(n.inRepeat)return t.drop("a repeat cannot nest inside another repeat");let a=Nl(e.items);if(a===Ci)return t.drop("repeat items expression is malformed");let o=a===void 0?"":a.get;if(!Rp(o)||!o.startsWith("data."))return t.drop("repeat items must reference a data list");let i=n.data[o.slice(5)];if(!Array.isArray(i))return t.drop("repeat items must reference a data list");let l=Hx(e.key);if(!l)return t.drop("repeat needs a key field name");if(!Array.isArray(e.template)||!e.template.length)return t.drop("repeat needs a template list");if(e.empty!==void 0&&!Array.isArray(e.empty))return t.drop("repeat empty must be a list");i.length>Hp&&t.drop(`repeat keeps the first ${Hp} items`);let s=i.slice(0,Hp);if(s.length&&!$_({key:l},s))return t.drop(`repeat needs a unique "${l}" on every item`);let c={...n,depth:n.depth+1,inRepeat:!0};return{kind:"repeat",id:r,items:a,key:l,template:Qs(e.template,t.at("template"),c),empty:Array.isArray(e.empty)?Qs(e.empty,t.at("empty"),c):[]}}function pA(e,t){let n=t.items.get,r=e.data[n.slice(5)];return Array.isArray(r)?r.slice(0,Hp):[]}function L_(e,t,n){if(!In(e.spec))return t.drop("block needs a spec object");let r=e.spec.type;if(r==="include"||r==="widget")return t.drop(`widget can't embed ${r}`);if(!p_.includes(r))return t.drop("widget can embed stat, bar, chart, table or source");let a=r,o=__(e.bindings,a,e.spec,t.at("bindings"));if(o===null)return null;let i=bA(e.spec);for(let l of Object.keys(o))_x(i,l.split("/").slice(1),D_(a));return jx(a,i)?{kind:"block",id:n,spec:e.spec,bindings:o}:t.drop(`embedded ${a} doesn't read`)}function __(e,t,n,r){if(e===void 0)return{};if(!In(e))return r.drop("bindings must be an object of pointer \u2192 expression");let a={};for(let[o,i]of Object.entries(e)){let l=H_(o,t);if(!l){r.drop(`binding "${o}" is not allowed on ${t}`);continue}let s=Nl(i);if(s===Ci){r.drop(`binding "${o}" is not a valid expression`);continue}if(s===void 0){r.drop(`binding "${o}" needs an expression`);continue}if(!l.exists(n)){r.drop(`binding "${o}" points outside the ${t}`);continue}a[o]=s}return a}function D_(e){return e==="bar"||e==="stat"||e==="chart"?0:" "}function H_(e,t){if(t==="stat")return e==="/value"?{exists:()=>!0}:null;if(t==="bar")return e==="/value"||e==="/max"?{exists:()=>!0}:null;if(t==="chart"){let n=/^\/series\/(\d+)\/data\/(\d+)$/.exec(e);if(!n)return null;let r=Number(n[1]),a=Number(n[2]);return{exists:o=>{let i=o.series;if(!Array.isArray(i)||!In(i[r]))return!1;let l=i[r].data;return Array.isArray(l)&&a<l.length}}}if(t==="table"){let n=/^\/rows\/(\d+)\/(\d+|[A-Za-z0-9_-]+)$/.exec(e);if(!n)return null;let r=Number(n[1]),a=n[2];return{exists:o=>{let i=o.rows;if(!Array.isArray(i))return!1;let l=i[r];return Array.isArray(l)?Number(a)<l.length:In(l)}}}return null}function Nl(e){if(e!==void 0)return zp(e)===null?e:Ci}function Ix(e){let t=typeof e=="string"?e.trim():"",n=t.startsWith("state.")?t.slice(6):t;return $p.test(n)&&!Dx.has(n)?n:void 0}function Ux(e){return Object.fromEntries(Object.entries(e).filter(([,t])=>t!==void 0))}function fA(e,t,n,r){let a=bA(e),o=[];for(let[i,l]of Object.entries(t)){let s=Tl(l,n,r),c=i.split("/").slice(1);if(s.error){o.push(`${i}: ${s.error}`),c[0]!=="max"&&_x(a,c,null);continue}let u=_x(a,c,s.value);u&&o.push(`${i}: ${u}`)}return{spec:a,errors:o}}function _x(e,t,n){let r=t[0];if(r==="value"||r==="max")return n===null?r!=="value"?"max needs a number":(e[r]=null,null):typeof n!="number"||!isFinite(n)?"not a finite number":r==="max"&&n<=0?"max must be above zero":(e[r]=n,null);if(r==="series"&&t.length===4){if(n!==null&&(typeof n!="number"||!isFinite(n)))return"a chart point must be a number or null";let a=e.series;if(!Array.isArray(a))return"the chart has no series";let o=a[Number(t[1])];return!In(o)||!Array.isArray(o.data)?"the chart point is outside the series":(o.data[Number(t[3])]=n,null)}if(r==="rows"&&t.length===3){if(!(n===null||typeof n=="string"||typeof n=="number"||typeof n=="boolean"))return"not a table cell";let o=e.rows;if(!Array.isArray(o))return"the table has no rows";let i=o[Number(t[1])];if(Array.isArray(i))return i[Number(t[2])]=n,null;if(In(i)){let l=In(i.cells)?i.cells:i;return l[t[2]]=n,null}return"the table row is outside the table"}return"not an allowed binding target"}function bA(e){return JSON.parse(JSON.stringify(e))}function jx(e,t){let n=new Hs;switch(e){case"stat":return Lp(t,n);case"bar":return Yd(t,n);case"chart":return Bp(t,n);case"table":return Dp(t,n);case"source":return _p(t,n)}}function Px(e,t){if(!In(t))return null;let n=t[e.key];return typeof n=="string"&&n?n:typeof n=="number"&&isFinite(n)?String(n):null}function $_(e,t){let n=new Set;for(let r of t){let a=Px(e,r);if(a===null||n.has(a))return!1;n.add(a)}return!0}function Ou(e,t){let n=e.min+Math.round((t-e.min)/e.step)*e.step;return Math.min(e.max,Math.max(e.min,n))}function Xx(e){return Object.fromEntries(Object.entries(e).map(([t,n])=>[t,n.type==="number"?Ou(n,n.initial):n.initial]))}var ue=S(E(),1);function mA({block:e}){return(0,ue.jsx)(I_,{block:e},e.id)}function I_({block:e}){let{fill:t}=(0,aa.useContext)(ye),{chatActions:n}=(0,aa.useContext)(ce),r=Ct(),a=`hb-widget-${(0,aa.useId)().replace(/[^A-Za-z0-9_-]/g,"")}`,[o,i]=(0,aa.useState)(()=>Xx(e.state)),l=(0,aa.useMemo)(()=>W4(e.computed,{data:e.data,state:o}),[e,o]),s=u=>Object.hasOwn(e.computed,u)?{value:l.values[u],error:l.errors[u]??null}:void 0,c={block:e,remoteImages:r,chatActions:n,values:o,computed:l.values,uid:a,resolve:s,set:(u,d)=>i(h=>({...h,[u]:d})),reset:()=>i(Xx(e.state)),fill:t};return(0,ue.jsx)("div",{className:"hb-widget",role:"group","aria-label":e.title,children:Js(e.view,c,null,[])})}function Js(e,t,n,r){return e.map(a=>(0,ue.jsx)(aa.Fragment,{children:U_(a,t,n,r)},`${r.join("/")}/${a.id}`))}function U_(e,t,n,r){let a={data:t.block.data,state:t.values,computed:t.computed,item:n},o=l=>Tl(l??null,a,t.resolve),i=[...r,e.id];switch(e.kind){case"stack":case"row":case"surface":return(0,ue.jsx)("div",{className:`hb-widget-${e.kind} hb-widget-gap-${e.gap??"md"}`,children:Js(e.children,t,n,i)});case"grid":return(0,ue.jsx)("div",{className:`hb-widget-grid hb-widget-grid-${e.columns} hb-widget-gap-${e.gap??"md"}`,children:Js(e.children,t,n,i)});case"text":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,ue.jsxs)("div",{className:`hb-widget-text hb-widget-tone-${e.tone??"plain"}`,children:[(0,ue.jsx)(de,{text:Ip(l.value)}),l.error&&(0,ue.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"number":{let l=o(e.expr);return(0,ue.jsxs)("div",{className:`hb-widget-figure hb-widget-tone-${e.tone??"plain"}`,children:[e.label&&(0,ue.jsx)("div",{className:"hb-widget-figure-label",children:e.label}),(0,ue.jsx)("div",{className:"hb-widget-figure-value",children:l.error?"unavailable":typeof l.value=="number"?He(l.value,e.unit):Ip(l.value)}),l.error&&(0,ue.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"badge":{let l=e.text!==void 0?{value:e.text,error:null}:o(e.expr);return(0,ue.jsxs)("div",{className:"hb-widget-badge",children:[(0,ue.jsx)("span",{className:`hb-chip ${F_(e.tone)}`,children:Ip(l.value)}),l.error&&(0,ue.jsxs)("span",{className:"hb-widget-note",role:"note",children:[" ",l.error]})]})}case"divider":return(0,ue.jsx)("div",{className:"hb-divider",role:"separator"});case"image":return t.remoteImages?(0,ue.jsx)("figure",{className:"hb-image",children:(0,ue.jsx)("img",{src:e.url,alt:e.alt,loading:"lazy",referrerPolicy:"no-referrer"})}):(0,ue.jsxs)("div",{className:"hb-widget-note",role:"note",children:[e.alt," (image unavailable)"]});case"link":return(0,ue.jsx)(Pd,{type:"link",text:e.text,url:e.url});case"input":return j_(e.state,e.control,e.label,t,i);case"button":return(0,ue.jsx)("div",{className:"hb-widget-button",children:(0,ue.jsx)("button",{type:"button",className:"hb-pill",disabled:e.action.op==="fill"&&!t.chatActions,onClick:()=>X_(e.action,t,n,a),children:e.label})});case"when":{let l=o(e.test),s=l.value===!0?e.then:l.value===!1?e.else:[];return(0,ue.jsxs)(ue.Fragment,{children:[Js(s,t,n,i),l.error&&(0,ue.jsx)("div",{className:"hb-widget-note",role:"note",children:l.error})]})}case"repeat":{let l=pA(t.block,e);return l.length?(0,ue.jsx)("div",{className:"hb-widget-repeat",children:l.map((s,c)=>{let u=Px(e,s)??String(c),d=s!==null&&typeof s=="object"&&!Array.isArray(s)?s:null;return(0,ue.jsx)(aa.Fragment,{children:Js(e.template,t,d,[...i,u])},u)})}):(0,ue.jsx)(ue.Fragment,{children:Js(e.empty,t,n,i)})}case"block":return(0,ue.jsx)(q_,{spec:e.spec,bindings:e.bindings,scope:a,resolve:t.resolve})}}function j_(e,t,n,r,a){let o=r.block.state[e],i=`${r.uid}-${a.join("-")}`,l=r.values[e];if(!o)return null;if(t==="checkbox"&&o.type==="boolean")return(0,ue.jsxs)("label",{className:"hb-widget-field hb-widget-check",htmlFor:i,children:[(0,ue.jsx)("input",{id:i,type:"checkbox",checked:l===!0,onChange:s=>r.set(e,s.target.checked)}),(0,ue.jsx)("span",{className:"hb-widget-label",children:n})]});if(o.type==="number"&&(t==="number"||t==="slider")){let s=Ou(o,typeof l=="number"?l:o.initial);return(0,ue.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,ue.jsxs)("span",{className:"hb-widget-field-head",children:[(0,ue.jsx)("span",{className:"hb-widget-label",children:n}),(0,ue.jsx)("span",{className:"hb-widget-value",children:Yt(s)})]}),(0,ue.jsx)("input",{id:i,className:t==="slider"?"hb-range":"hb-input",type:t==="slider"?"range":"number",min:o.min,max:o.max,step:o.step,value:s,onChange:c=>{let u=Number(c.target.value);c.target.value!==""&&isFinite(u)&&r.set(e,Ou(o,u))}})]})}return o.type==="string"&&t==="select"?(0,ue.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,ue.jsx)("span",{className:"hb-widget-label",children:n}),(0,ue.jsx)("select",{id:i,className:"hb-input",value:typeof l=="string"?l:o.initial,onChange:s=>r.set(e,s.target.value),children:(o.options??[]).map(s=>(0,ue.jsx)("option",{value:s,children:s},s))})]}):o.type==="string"?(0,ue.jsxs)("label",{className:"hb-widget-field",htmlFor:i,children:[(0,ue.jsx)("span",{className:"hb-widget-label",children:n}),(0,ue.jsx)("input",{id:i,className:"hb-input",type:"text",maxLength:o.maxLength,value:typeof l=="string"?l:o.initial,onChange:s=>r.set(e,s.target.value.slice(0,o.maxLength))})]}):null}function P_(e,t){if(e.type==="number")return typeof t=="number"&&isFinite(t)?Ou(e,t):null;if(e.type==="boolean")return typeof t=="boolean"?t:null;if(typeof t!="string")return null;let n=t.slice(0,e.maxLength);return e.options&&!e.options.includes(n)?null:n}function X_(e,t,n,r){if(e.op==="reset"){t.reset();return}if(e.op==="fill"){t.chatActions&&t.fill(Y_(e,t));return}let a=t.block.state[e.state];if(!a)return;let o=Tl(e.value,{...r,item:n},t.resolve);if(o.error||o.value===null)return;let i=P_(a,o.value);i!==null&&t.set(e.state,i)}function Y_(e,t){let n=e.fields.map(r=>`${t.block.state[r]?.label??r}: ${Ip(t.values[r])}`);return n.length?`${e.message}

${n.join(`
`)}`:e.message}function Ip(e){return typeof e=="number"?Yt(e):typeof e=="string"?e:typeof e=="boolean"?e?"true":"false":"unknown"}function F_(e){return e==="good"?"hb-chip-good":e==="warn"?"hb-chip-warn":e==="bad"?"hb-widget-chip-bad":e==="info"?"hb-chip-soft":"hb-chip-plain"}function q_({spec:e,bindings:t,scope:n,resolve:r}){let{spec:a,errors:o}=fA(e,t,n,r),i=jx(e.type,a);return(0,ue.jsxs)(ue.Fragment,{children:[i&&K_(i),o.map(l=>(0,ue.jsx)("div",{className:"hb-widget-note",role:"note",children:l},l))]})}function K_(e){switch(e.type){case"stat":return(0,ue.jsx)(Gs,{item:e});case"bar":return(0,ue.jsx)(Xd,{...e});case"chart":return(0,ue.jsx)(Fs,{spec:e.spec});case"table":return(0,ue.jsx)(Mp,{...e});case"source":return(0,ue.jsx)(Vs,{...e})}}var G_={info:"info",note:"info",neutral:"info",tip:"tip",success:"tip",good:"tip",idea:"tip",warn:"warn",warning:"warn",caution:"warn",danger:"warn",alert:"warn",error:"warn"};function gA(e,t){let n=R([e.tone,e.variant],20)?.toLowerCase()??"info",r=G_[n]??"info",a=R([e.title],80),o=Ye([e.text,e.body,e.message,e.content],400);return!o&&a&&(o=a,a=void 0),o?B({type:"callout",tone:r,title:a,text:o}):t.drop("callout needs text")}var Yx=S(Q(),1);var se=S(E(),1),V_={active:"good",done:"good",parked:"warn",archived:"neutral"},W_={good:"var(--hb-good)",warn:"var(--hb-warn)",bad:"var(--hb-warn)",neutral:"var(--hb-accent)"};function vA(e){return e===2||e==="auto"}function wA({items:e,columns:t,shelves:n}){let r=t===1?1:t===2?2:t===3?3:"auto";return n&&n.length?(0,se.jsx)("div",{className:"hb-cards-shelves",children:n.map((a,o)=>(0,se.jsx)(Z_,{shelf:a,layout:r,path:`shelves.${o}.items`},o))}):(0,se.jsx)(kA,{cards:e??[],layout:r,path:"items"})}function kA({cards:e,layout:t,path:n}){let r=vA(t)&&e.some(o=>o.span===2),a=(0,se.jsx)("div",{className:r?`hb-cards hb-cards-${t} hb-cards-hero`:`hb-cards hb-cards-${t}`,children:e.map((o,i)=>(0,se.jsx)(Q_,{card:o,layout:t,id:`${n}.${i}`},i))});return t===3||r?(0,se.jsx)("div",{className:"hb-cards-frame",children:a}):a}function Z_({shelf:e,layout:t,path:n}){return(0,se.jsxs)("section",{className:"hb-card-shelf","aria-label":e.label,children:[(0,se.jsx)("h4",{className:"hb-card-shelf-label",children:e.label}),(0,se.jsx)(kA,{cards:e.items,layout:t,path:n})]})}function Q_({card:e,layout:t,id:n}){let{send:r}=(0,Yx.useContext)(ye),{chatActions:a,externalResources:o}=(0,Yx.useContext)(ce),i=ct({info:e.info,title:e.infoTitle??e.title,id:n}),l=i.has?b=>{b.target.closest("a, button")||i.open()}:void 0,s=e.ring||e.metrics&&e.metrics.length,c=e.action,u=e.secondary,h=["hb-card",e.span===2&&vA(t)?"hb-card-wide":"",i.has?"hb-card-open":""].filter(Boolean).join(" "),p=(0,se.jsxs)("article",{className:h,"aria-label":lD(e),onClick:l,children:[(0,se.jsxs)("header",{className:"hb-card-head",children:[(0,se.jsx)("div",{className:"hb-card-titles",children:(0,se.jsx)("h3",{className:"hb-card-title",children:e.title})}),e.status&&(0,se.jsx)("span",{className:`hb-card-chip hb-tone-${V_[e.status]??"neutral"}`,children:e.status}),e.tags&&e.tags.length>0&&(0,se.jsx)("ul",{className:"hb-card-tags","aria-label":"tags",children:e.tags.map((b,x)=>(0,se.jsx)("li",{className:"hb-card-tag",children:b},x))}),i.mark]}),s&&(0,se.jsxs)("div",{className:"hb-card-band",children:[e.ring&&(0,se.jsx)(rD,{ring:e.ring}),e.metrics&&e.metrics.length>0&&(0,se.jsx)("dl",{className:"hb-card-metrics",children:e.metrics.map((b,x)=>(0,se.jsxs)("div",{className:"hb-card-metric",children:[(0,se.jsx)("dt",{children:b.label}),(0,se.jsxs)("dd",{className:qx(b.value)?"hb-tone-neutral":`hb-tone-${b.tone??"neutral"}`,children:[(0,se.jsx)("span",{className:"hb-card-value",children:b.value}),b.trend&&b.trend.length>1&&(0,se.jsx)(oD,{values:b.trend})]})]},x))})]}),(0,se.jsx)(J_,{card:e}),(0,se.jsx)(tD,{card:e}),(e.freshness||e.stale||c||u)&&(0,se.jsxs)("footer",{className:"hb-card-foot",children:[(0,se.jsx)("span",{className:e.stale?"hb-card-fresh hb-card-fresh-dim":"hb-card-fresh",children:e.freshness??""}),e.stale&&(0,se.jsx)("span",{className:"hb-card-stale",children:"stale"}),(c||u)&&(0,se.jsxs)("span",{className:"hb-card-acts",children:[c&&(c.run?(0,se.jsx)("button",{type:"button",className:"hb-card-action",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>r(c.run):void 0,children:c.label}):c.url?o?(0,se.jsx)("a",{className:"hb-card-action",href:c.url,target:"_blank",rel:"noreferrer",children:c.label}):(0,se.jsx)("button",{type:"button",className:"hb-card-action",disabled:!0,title:"External links unavailable here.",children:c.label}):null),u&&(u.run?(0,se.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!a,title:a?void 0:"No chat here.",onClick:a?()=>r(u.run):void 0,children:u.label}):u.url?o?(0,se.jsx)("a",{className:"hb-card-secondary",href:u.url,target:"_blank",rel:"noreferrer",children:u.label}):(0,se.jsx)("button",{type:"button",className:"hb-card-secondary",disabled:!0,title:"External links unavailable here.",children:u.label}):null)]})]})]});return i.has?(0,se.jsxs)(se.Fragment,{children:[p,(0,se.jsx)(Br,{peek:i.peek})]}):p}function J_({card:e}){let n=[["owner",e.owner],["milestone",e.milestone],["trend",e.trend],["budget",e.budget],["ARR",e.arr]].filter(([,r])=>r);return n.length?(0,se.jsx)("dl",{className:"hb-card-facts",children:n.map(([r,a])=>(0,se.jsxs)("div",{children:[(0,se.jsx)("dt",{children:r}),(0,se.jsx)("dd",{className:r==="trend"?eD(a):void 0,children:a})]},r))}):null}function eD(e){let t=e.trim(),n=t.startsWith("-")||/down|▼|↓/i.test(t),r=t.startsWith("+")||/up|▲|↑/i.test(t);return`hb-tone-${n?"bad":r?"good":"neutral"}`}function tD({card:e}){return e.needs?.text?(0,se.jsxs)("p",{className:`hb-card-needs hb-tone-${e.needs.tone??"warn"}`,children:[(0,se.jsx)("span",{className:"hb-card-dot"}),e.needs.text]}):iD(e)?(0,se.jsxs)("p",{className:"hb-card-needs hb-tone-neutral",children:[(0,se.jsx)("span",{className:"hb-card-dot"}),"unknown"]}):null}var nD={sm:52,md:64};function rD({ring:e}){let n=2*Math.PI*16,r=n/4*.9,a=e.label??(e.at!==void 0?e.stages[e.at]:"unknown"),o=W_[e.tone??"neutral"]??"var(--hb-accent)",i=e.size==="sm",l=nD[i?"sm":"md"];return(0,se.jsxs)("div",{className:i?"hb-card-ring-wrap hb-card-ring-wrap-sm":"hb-card-ring-wrap",children:[(0,se.jsxs)("svg",{className:i?"hb-card-ring hb-card-ring-sm":"hb-card-ring",viewBox:"0 0 40 40",width:l,height:l,role:"img","aria-label":yA(e),children:[(0,se.jsx)("title",{children:yA(e)}),e.stages.map((s,c)=>{let u=e.at===c;return(0,se.jsx)("circle",{cx:"20",cy:"20",r:16,fill:"none",stroke:u?o:"var(--hb-line-strong, var(--hb-line))",strokeOpacity:u?1:.55,strokeWidth:u?4.6:3,strokeLinecap:"round",strokeDasharray:`${r} ${n-r}`,transform:`rotate(${c*90-90} 20 20)`},c)})]}),(0,se.jsx)("span",{className:"hb-card-ring-caption",title:a,children:a})]})}var SA=64,Fx=20;function aD(e){let t=Math.min(...e),n=Math.max(...e),r=1.5,a=Fx-2*r,o=l=>n===t?Fx/2:r+(1-(l-t)/(n-t))*a,i=l=>l/(e.length-1)*SA;return e.map((l,s)=>`${s?"L":"M"}${xA(i(s))} ${xA(o(l))}`).join("")}function xA(e){return Math.round(e*10)/10}function oD({values:e}){return(0,se.jsx)("svg",{className:"hb-card-spark",viewBox:`0 0 ${SA} ${Fx}`,preserveAspectRatio:"none","aria-hidden":"true",children:(0,se.jsx)("path",{d:aD(e)})})}function qx(e){return e.trim().toLowerCase()==="unknown"}function iD(e){let t=(e.metrics??[]).some(r=>qx(r.value)),n=e.ring?.label?qx(e.ring.label):!1;return t||n}function yA(e){let t=`Lifecycle ${e.stages.join(" to ")}`,n=e.at!==void 0?`, now ${e.stages[e.at]}`:"",r=e.label?`, health ${e.label}`:"";return`${t}${n}${r}`}function lD(e){let t=e.status?`, ${e.status}`:"",n=e.needs?.text?`, needs you: ${e.needs.text}`:"",r=e.tags&&e.tags.length?`, ${e.tags.join(", ")}`:"",a=e.stale?", stale":"";return`${e.title}${t}${n}${r}${a}`}var sD=14,cD=3,uD=3,hD=24,dD=["active","parked","done","archived"],pD=["good","warn","bad","neutral"],fD=2,bD=60;function Kx(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return pD.includes(t)?t:void 0}function mD(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return dD.includes(t)?t:void 0}function gD(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return t==="sm"?"sm":t==="md"?"md":void 0}function NA(e,t,n,r){let a=ne([e.items,e.cards]),o=a?AA(a,t.at("items"),n,r):[],i=o.length?o:void 0,l=!i&&Array.isArray(e.shelves)?xD(e.shelves,t.at("shelves"),n,r):void 0;if(!i&&!l)return t.drop("cards needs items or shelves");let s=e.columns===1?1:e.columns===2?2:e.columns===3?3:void 0;return B({type:"cards",columns:s,items:i,shelves:l})}function AA(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=yD(o);if(!l){t.at(i).drop("card has no title");return}if([l.action,l.secondary].find(c=>c?.run&&Ze(c.run))){t.at(i).drop(Nn);return}a.push({...l,...xt(o,t.at(i),n,r)})}),a.length?F(a,sD,t,"cards"):[]}function xD(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=o&&typeof o=="object"?O(o.label,60):void 0;if(!l){t.at(i).drop("shelf has no label");return}let s=Array.isArray(o.items)?AA(o.items,t.at(i).at("items"),n,r):[];if(!s.length){t.at(i).drop("shelf has no card with a title");return}a.push({label:l,items:s})}),a.length?a:void 0}function yD(e){if(!e||typeof e!="object")return null;let t=O(e.title,80);return t?B({title:t,id:O(e.id,40),status:mD(e.status),span:e.span===1||e.span===2?e.span:void 0,ring:wD(e.ring),metrics:kD(e.metrics),needs:ND(e.needs),freshness:O(e.freshness,60),stale:typeof e.stale=="boolean"?e.stale:void 0,tags:TD(e.tags),action:TA(e.action),secondary:TA(e.secondary),owner:O(e.owner,40),milestone:O(e.milestone,60),trend:O(e.trend,20),budget:O(e.budget,40),arr:O(e.arr,40)}):null}function vD(e){return typeof e=="string"&&e.trim()!==""?e.trim():void 0}function wD(e){if(!e||typeof e!="object"||!Array.isArray(e.stages))return;let t=e.stages.filter(a=>typeof a=="string"&&a.trim()!=="").map(a=>a.trim()).slice(0,4);if(t.length!==4)return;let n=Number.isInteger(e.at)&&e.at>=0&&e.at<=3?e.at:void 0,r=gD(e.size);return B({stages:t,at:n,label:vD(e.label),tone:Kx(e.tone),size:r})}function kD(e){if(!Array.isArray(e))return;let t=[];for(let n of e){if(!n||typeof n!="object")continue;let r=O(n.label,60),a=O(n.value,60)??(P(n.value)!==null?String(n.value):void 0);if(!(!r||a===void 0)&&(t.push(B({label:r,value:a,tone:Kx(n.tone),trend:SD(n.trend)})),t.length>=cD))break}return t.length?t:void 0}function SD(e){if(!Array.isArray(e))return;let t=e.map(P).filter(n=>n!==null);return t.length>=fD?t.slice(-bD):void 0}function TD(e){if(!Array.isArray(e))return;let t=[];for(let n of e){let r=O(n,hD);if(r&&t.push(r),t.length>=uD)break}return t.length?t:void 0}function ND(e){if(!e||typeof e!="object")return;let t=O(e.text,160);return t?B({text:t,tone:Kx(e.tone)}):void 0}function TA(e){if(!e||typeof e!="object")return;let t=O(e.label,60);if(t)return B({label:t,run:O(e.run,300),url:XS(e.url)})}var Gx=S(Q(),1);var It=S(E(),1),AD={todo:"\u25CB",doing:"\u25D0",blocked:"\u2715",done:"\u25CF"},MD={todo:"neutral",doing:"good",blocked:"bad",done:"good"},ED={low:"neutral",med:"warn",high:"bad"};function MA({items:e,title:t}){let{send:n}=(0,Gx.useContext)(ye),{chatActions:r}=(0,Gx.useContext)(ce);return(0,It.jsxs)("figure",{className:"hb-tasks",children:[t&&(0,It.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,It.jsx)("ul",{className:"hb-task-list",children:e.map((a,o)=>(0,It.jsx)(CD,{task:a,id:`items.${o}`,onRun:r&&a.run?()=>n(a.run):void 0},o))})]})}function CD({task:e,id:t,onRun:n}){let r=ct({info:e.info,title:e.infoTitle??e.title,meta:[e.owner,e.due].filter(Boolean).join(" \xB7 ")||void 0,id:t}),a=e.status??"todo",o=(0,It.jsxs)(It.Fragment,{children:[(0,It.jsx)("span",{className:`hb-task-box hb-tone-${MD[a]}`,"aria-hidden":"true",children:AD[a]}),(0,It.jsxs)("span",{className:"hb-task-text",children:[(0,It.jsx)("span",{className:`hb-task-title${a==="done"?" hb-task-done":""}`,children:e.title}),(e.owner||e.due||e.priority)&&(0,It.jsxs)("span",{className:"hb-task-meta",children:[e.owner&&(0,It.jsx)("span",{className:"hb-task-owner",children:e.owner}),e.due&&(0,It.jsx)("span",{className:"hb-task-due",children:e.due}),e.priority&&(0,It.jsx)("span",{className:`hb-task-prio hb-tone-${ED[e.priority]}`,children:e.priority})]}),e.note&&(0,It.jsx)("span",{className:"hb-task-note",children:e.note})]})]}),i=`${e.title}, ${a}${e.owner?`, ${e.owner}`:""}`,l=e.run?(0,It.jsx)("button",{type:"button",className:"hb-task-hit",disabled:!n,title:n?void 0:"No chat here.",onClick:n,children:o}):r.has?(0,It.jsx)("div",{className:"hb-task-hit hb-task-static hb-task-open",onClick:r.open,children:o}):(0,It.jsx)("div",{className:"hb-task-hit hb-task-static",children:o});return(0,It.jsxs)("li",{className:r.has?"hb-task hb-task-has":"hb-task","aria-label":i,children:[l,r.mark,r.peek]})}var RD=40,zD=["todo","doing","blocked","done"],OD=["low","med","high"];function BD(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return zD.includes(t)?t:void 0}function LD(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return OD.includes(t)?t:void 0}function EA(e,t,n,r){let a=Array.isArray(e.items)?e.items:void 0;if(!a)return t.drop("tasks needs items");let o=[];return a.forEach((i,l)=>{let s=i&&typeof i=="object"?O(i.title,140):void 0;if(!s){t.at("items").at(l).drop("task needs a title");return}if(Ze(i.run)){t.at("items").at(l).drop(Nn);return}o.push(B({title:s,owner:O(i.owner,40),due:O(i.due,40),status:BD(i.status),priority:LD(i.priority),note:O(i.note,200),run:O(i.run,300),...xt(i,t.at("items").at(l),n,r)}))}),o.length?B({type:"tasks",title:O(e.title,80),items:F(o,RD,t,"tasks")}):t.drop("tasks has no titled task")}var CA=S(Q(),1);var Ro=S(E(),1);function RA({title:e,body:t,sources:n,model:r}){let{externalResources:a}=(0,CA.useContext)(ce);return(0,Ro.jsxs)("figure",{className:"hb-result",children:[e&&(0,Ro.jsx)("figcaption",{className:"hb-result-title",children:e}),(0,Ro.jsx)("p",{className:"hb-result-body",children:t}),n&&n.length>0&&(0,Ro.jsx)("ul",{className:"hb-result-sources",children:n.map((o,i)=>(0,Ro.jsx)("li",{children:a&&o.url?(0,Ro.jsx)("a",{href:o.url,target:"_blank",rel:"noreferrer",children:o.label}):o.label},i))}),r&&(0,Ro.jsxs)("div",{className:"hb-result-model",children:["by ",r]})]})}var _D=6;function zA(e,t){let n=O(e.body,2e3);if(!n)return t.drop("result needs body text");let r=Array.isArray(e.sources)?e.sources.map(a=>{let o=a&&typeof a=="object"?O(a.label,80):void 0;return o?B({label:o,url:De(a.url)}):null}).filter(Boolean).slice(0,_D):[];return B({type:"result",title:O(e.title,80),body:n,sources:r.length?r:void 0,model:O(e.model,60)})}var Vx=S(Q(),1);var ka=S(E(),1);function OA({items:e,title:t}){let{send:n}=(0,Vx.useContext)(ye),{chatActions:r}=(0,Vx.useContext)(ce);return(0,ka.jsxs)("figure",{className:"hb-suggestions",children:[t&&(0,ka.jsx)("figcaption",{className:"hb-chart-title",children:t}),(0,ka.jsx)("ul",{className:"hb-sug-list",children:e.map((a,o)=>(0,ka.jsxs)("li",{className:"hb-sug",children:[(0,ka.jsx)("span",{className:"hb-sug-text",children:a.text}),a.reason&&(0,ka.jsx)("span",{className:"hb-sug-reason",children:a.reason}),(a.accept||a.skip)&&(0,ka.jsxs)("span",{className:"hb-sug-actions",children:[a.accept&&(0,ka.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-accept",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>n(a.accept):void 0,children:"Accept"}),a.skip&&(0,ka.jsx)("button",{type:"button",className:"hb-sug-btn hb-sug-skip",disabled:!r,title:r?void 0:"No chat here.",onClick:r?()=>n(a.skip):void 0,children:"Skip"})]})]},o))})]})}var DD=20;function BA(e,t){let n=Array.isArray(e.items)?e.items:void 0;if(!n)return t.drop("suggestions needs items");let r=[];return n.forEach((a,o)=>{if(!a||typeof a!="object"){t.at("items").at(o).drop("suggestion needs text");return}let i=O(a.text,200);if(!i){t.at("items").at(o).drop("suggestion needs text");return}if(Ze(a.accept)||Ze(a.skip)){t.at("items").at(o).drop(Nn);return}r.push(B({text:i,reason:O(a.reason,200),accept:O(a.accept,300),skip:O(a.skip,300)}))}),r.length?B({type:"suggestions",title:O(e.title,80),items:F(r,DD,t,"suggestions")}):t.drop("suggestions has no suggestion with text")}var LA=S(Q(),1);var Ue=S(E(),1),_A={pending:void 0,active:"In progress",blocked:"Blocked",skipped:"Skipped"};function Wx(e,t){let n=t?"done":e.state?_A[e.state]?.toLowerCase()??e.state:"not started",r=e.sourceIds?.length?`, sources ${e.sourceIds.join(", ")}`:"";return`${e.text}, ${n}${r}`}function DA({title:e,numbered:t,items:n,ticked:r,path:a,density:o}){let[i,l]=jD(a,r,n.length),s=(0,LA.useId)(),c=i.length,u=c===n.length,d=n.filter((f,g)=>!i.includes(g)),h=d.filter(f=>f.state==="blocked").length,p=d.filter(f=>f.state==="skipped").length,b=n.some(f=>f.state)?ID(n,i):-1,x=o==="compact"&&!n.some(f=>f.info?.length);function y(f,g){let m=i.includes(g),v=m?void 0:f.state,w=v?_A[v]:void 0,k=`${s}-label-${g}`,T=w?`${s}-state-${g}`:void 0,N=f.owner?`${s}-owner-${g}`:void 0,C=f.note?`${s}-note-${g}`:void 0,A=f.sourceIds?.length?`${s}-source-${g}`:void 0,H=[T,N,C,A].filter(Boolean).join(" ")||void 0,I=["hb-check",m?"hb-check-on":v?`hb-check-${v}`:"",b===g?"hb-check-pointer":""];return(0,Ue.jsx)(HD,{item:f,id:`items.${g}`,children:(0,Ue.jsxs)("button",{type:"button",role:"checkbox","aria-checked":m,"aria-current":b===g?"step":void 0,"aria-labelledby":k,"aria-describedby":H,onClick:()=>l(g),className:I.join(" ").trim(),children:[(0,Ue.jsx)("span",{className:"hb-check-mark",children:m?(0,Ue.jsx)(Ae,{name:"check",size:13,stroke:3}):t?g+1:null}),(0,Ue.jsxs)("span",{className:"hb-check-text",children:[(0,Ue.jsxs)("span",{className:"hb-check-line",children:[(0,Ue.jsx)("span",{className:"hb-check-label",id:k,children:(0,Ue.jsx)(de,{text:f.text})}),w&&(0,Ue.jsx)("span",{className:"hb-check-state",id:T,children:w}),f.owner&&(0,Ue.jsx)("span",{className:"hb-check-owner",id:N,children:f.owner})]}),f.note&&(0,Ue.jsx)("span",{className:"hb-check-note",id:C,children:f.note}),f.sourceIds?.length&&(0,Ue.jsxs)("span",{className:"hb-check-source",id:A,children:["sources ",f.sourceIds.join(", ")]})]})]})},g)}return(0,Ue.jsxs)("div",{className:"hb-card hb-checklist",children:[(0,Ue.jsxs)("div",{className:"hb-checklist-head",children:[e&&(0,Ue.jsx)("span",{className:"hb-card-title",children:(0,Ue.jsx)(de,{text:e})}),(0,Ue.jsx)("span",{className:u?"hb-checklist-count hb-checklist-count-done":"hb-checklist-count","aria-live":"polite",children:$D(c,n.length,h,p)})]}),(0,Ue.jsx)("div",{className:"hb-checklist-track","aria-hidden":"true",children:(0,Ue.jsx)("span",{className:"hb-checklist-fill",style:{transform:`scaleX(${c/(n.length||1)})`}})}),x&&(0,Ue.jsx)("div",{className:"hb-checklist-compact",role:"group","aria-label":e??"Phases",children:n.map((f,g)=>{let m=i.includes(g),v=m?void 0:f.state,w=["hb-check-seg",m?"hb-check-on":v?`hb-check-${v}`:"",b===g?"hb-check-pointer":""];return(0,Ue.jsx)("button",{type:"button",role:"checkbox","aria-checked":m,"aria-current":b===g?"step":void 0,"aria-label":Wx(f,m),title:Wx(f,m),onClick:()=>l(g),className:w.join(" ").trim(),children:(0,Ue.jsx)("span",{className:"hb-sr",children:Wx(f,m)})},g)})}),!x&&UD(n).map((f,g)=>f.label?(0,Ue.jsxs)("div",{className:"hb-checklist-group",role:"group","aria-labelledby":`${s}-group-${g}`,children:[(0,Ue.jsx)("div",{className:"hb-checklist-group-label",id:`${s}-group-${g}`,children:(0,Ue.jsx)(de,{text:f.label})}),f.rows.map(({item:m,index:v})=>y(m,v))]},g):(0,Ue.jsx)("div",{className:"hb-checklist-plain",children:f.rows.map(({item:m,index:v})=>y(m,v))},g))]})}function HD({item:e,id:t,children:n}){let r=ct({info:e.info,title:e.infoTitle??e.text,id:t});return(0,Ue.jsxs)(Ue.Fragment,{children:[(0,Ue.jsxs)("div",{className:r.has?"hb-checklist-row hb-checklist-row-info":"hb-checklist-row",children:[n,r.mark]}),r.peek]})}function $D(e,t,n,r){let a=e===t?"All done":`${e} of ${t} done`,o=[n?`${n} blocked`:"",r?`${r} skipped`:""].filter(Boolean);return o.length?`${a}, ${o.join(", ")}`:a}function ID(e,t){let n=a=>!t.includes(a),r=e.findIndex((a,o)=>a.state==="active"&&n(o));return r>=0?r:e.findIndex((a,o)=>a.state==="pending"&&n(o))}function UD(e){let t=[];return e.forEach((n,r)=>{let a=t[t.length-1],o={item:n,index:r};n.group?a?.label===n.group?a.rows.push(o):t.push({label:n.group,rows:[o]}):a&&!a.label?a.rows.push(o):t.push({rows:[o]})}),t}function jD(e,t,n){let[r,a]=Dn({path:e,door:"always",standaloneDurable:!0,initial:()=>t,revive:o=>fT(o,n),stored:o=>o});return[r,o=>a(pT(r,o))]}var PD="item state is pending, active, done, blocked or skipped",XD={pending:"pending",todo:"pending","to do":"pending",active:"active","in progress":"active",doing:"active",done:"done",complete:"done",completed:"done",blocked:"blocked",skipped:"skipped"},YD=40;function $A(e,t,n,r){let a=FD(e,t,n,r);if(!a.length)return t.drop("checklist has no item with text");let o=F(a,YD,t,"items"),i=[],l=[];o.forEach((d,h)=>{i.push(B({text:d.text,group:d.group,id:d.id,state:d.state,owner:d.owner,note:d.note,sourceIds:d.sourceIds,info:d.info,infoTitle:d.infoTitle})),d.done&&l.push(h)});let s=e.numbered===!0||e.ordered===!0,c=R([e.title,e.label],80),u=KD(e.density);return B({type:"checklist",title:c,numbered:s,items:i,ticked:l,path:t.path,density:u})}function FD(e,t,n,r){let a=[];return ne([e.items,e.tasks,e.steps])?.forEach((l,s)=>{let c=HA(l,void 0,t.at("items").at(s),n,r);c?a.push(c):t.at("items").at(s).drop("item has no text")}),(ne([e.groups,e.sections])??[]).forEach((l,s)=>{let c=R([l?.label,l?.title,l?.name],60);(ne([l?.items,l?.tasks])??[]).forEach((d,h)=>{let p=HA(d,c,t.at("groups").at(s).at("items").at(h),n,r);p?a.push(p):t.at("groups").at(s).at("items").at(h).drop("item has no text")})}),a}function HA(e,t,n,r,a){if(typeof e=="string"){let c=R([e],160);return c?{text:c,group:t,done:!1}:null}if(!e||typeof e!="object")return null;let o=R([e.text,e.title,e.label,e.name],160);if(!o)return null;let i=R([e.group,e.section,e.category],60)??t,l=typeof e.id=="string"&&e.id.trim()?e.id.trim().slice(0,40):void 0,s=GD(e.state,n);return{text:o,group:i,id:l,done:e.done===!0||e.checked===!0||s==="done",state:s==="done"?void 0:s,owner:R([e.owner],40),note:R([e.note],120),sourceIds:qD(e.sourceIds??e.sources,n),...xt(e,n,r,a)}}function qD(e,t){if(!Array.isArray(e))return;let n=e.map(r=>typeof r=="string"&&r.trim()?r.trim().slice(0,40):void 0).filter(r=>r!==void 0).slice(0,4);return e.length>4&&t.drop("item keeps 4 source ids"),n.length?n:void 0}function KD(e){return typeof e=="string"&&e.trim().toLowerCase()==="compact"?"compact":void 0}function GD(e,t){if(e!=null){if(typeof e=="string"){let n=XD[e.trim().toLowerCase()];if(n)return n}t.drop(PD)}}var Zx=S(Q(),1);function IA(e){if(e<=4)return Math.max(1,e);let t=n=>e%n||n;return t(3)/3>t(4)/4?3:4}var Gt=S(E(),1);function UA({title:e,cards:t}){let n=Ct(),[r,a]=(0,Zx.useState)(()=>t.map(()=>!1)),o=l=>a(s=>s.map((c,u)=>u===l?!c:c)),i=n&&t.some(l=>l.image);return(0,Gt.jsxs)("div",{className:"hb-flip",children:[e&&(0,Gt.jsx)("div",{className:"hb-card-title",children:e}),(0,Gt.jsx)("div",{className:i?"hb-flip-grid hb-flip-tall":"hb-flip-grid",style:{"--hb-flip-cols":IA(t.length)},children:t.map((l,s)=>(0,Gt.jsx)(VD,{card:l,place:`${s+1} of ${t.length}`,turned:r[s]===!0,onTurn:()=>o(s)},s))})]})}function VD({card:e,place:t,turned:n,onTurn:r}){let a=Ct(),[o,i]=(0,Zx.useState)(!1),l=a&&e.image&&!o?e.image:void 0,s=n?`${e.front}: ${e.back}`:`${e.front}, tap to see the answer`;return(0,Gt.jsx)("button",{type:"button",className:"hb-flip-card",onClick:r,"aria-pressed":n,"aria-label":s,children:(0,Gt.jsxs)("span",{className:n?"hb-flip-inner hb-flip-turned":"hb-flip-inner",children:[(0,Gt.jsxs)("span",{className:"hb-flip-face hb-flip-front",children:[(0,Gt.jsx)("span",{className:"hb-flip-label",children:t}),(0,Gt.jsx)("span",{className:"hb-flip-question",children:(0,Gt.jsx)(de,{text:e.front})}),(0,Gt.jsxs)("span",{className:"hb-flip-foot",children:[(0,Gt.jsx)("span",{children:"Tap to turn"}),(0,Gt.jsx)("span",{"aria-hidden":"true",children:"\u21BB"})]})]}),(0,Gt.jsxs)("span",{className:"hb-flip-face hb-flip-back",children:[l&&(0,Gt.jsx)("img",{src:l,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,Gt.jsx)("span",{className:"hb-flip-label",children:"Answer"}),(0,Gt.jsx)("span",{className:"hb-flip-answer",children:(0,Gt.jsx)(de,{text:e.back})})]})]})})}var WD=140,ZD=260;function jA(e,t){let n=Array.isArray(e.cards)?e.cards:[],r=[];return n.forEach((a,o)=>{let i=Ye([a?.front,a?.question],WD),l=Ye([a?.back,a?.answer],ZD);if(!i||!l){t.at("cards").at(o).drop("card needs a front and a back");return}r.push(B({front:i,back:l,image:De(a.image)}))}),r.length?B({type:"flip",title:O(e.title,60),cards:F(r,12,t,"cards")}):t.drop("flip has no cards")}var ve=S(Q(),1);var Vt=S(Q(),1);var QD=24,JD=8,Up=(e,t,n)=>Math.max(t,Math.min(n,e));function PA(e,t,n,r,a=8,o=JD){let i=Math.max(t.left,r.left)+o,l=Math.max(t.top,r.top)+o,s=Math.min(t.left+t.width,r.left+r.width)-o,c=Math.min(t.top+t.height,r.top+r.height)-o,{width:u,height:d}=n,h=e.left+e.width/2,p=e.top+e.height/2,b=(g,m)=>g>=i&&m>=l&&g+u<=s&&m+d<=c,x=(g,m,v)=>b(m,v)?{side:g,left:m-t.left,top:v-t.top}:null,y=Up(p-QD,l,c-d),f=Up(h-u/2,i,s-u);return x("right",e.left+e.width+a,y)??x("left",e.left-a-u,y)??x("below",f,e.top+e.height+a)??x("above",f,e.top-a-d)}function XA(e){let t=e.find(Jg),n=r=>r.type==="chart"||r.type==="table"&&r!==t||(r.type==="row"||r.type==="section")&&r.children.some(n);return e.some(n)?480:340}var Al=S(E(),1);function jp(){let e=(0,Vt.useContext)(Wa);(0,Vt.useContext)(dx);let t=e?.open;return!e?.wide||!t||t.mode!=="panel"||!t.anchor.isConnected?null:(0,Al.jsx)(t7,{open:t,onClose:e.close,onNoRoom:e.showPeek},t.opening)}var YA=18,FA=({left:e,top:t,width:n,height:r})=>({left:e,top:t,width:n,height:r});function Qx(e){let t=e.lastIndexOf("#");return t>0?e.slice(0,t):null}var e7=(e,t)=>e.side===t.side&&e.left===t.left&&e.top===t.top&&e.notch===t.notch;function t7({open:e,onClose:t,onNoRoom:n}){let r=(0,Vt.useRef)(null),a=(0,Vt.useRef)(null),o=(0,Vt.useId)(),[i,l]=(0,Vt.useState)(null),s=(0,Vt.useRef)(e.anchor);s.current=e.anchor,(0,Vt.useLayoutEffect)(()=>{let h=r.current,p=h?.parentElement;if(!h||!p||!e.anchor.isConnected)return;let b=e.anchor.getBoundingClientRect(),x=p.getBoundingClientRect(),y=h.getBoundingClientRect(),f={left:0,top:0,width:window.innerWidth,height:window.innerHeight},g=PA(FA(b),FA(x),{width:y.width,height:y.height},f);if(!g){n(e.id);return}let m=g.side==="right"||g.side==="left",v=m?b.top+b.height/2-x.top-g.top:b.left+b.width/2-x.left-g.left,w={...g,notch:Up(v,YA,(m?y.height:y.width)-YA)};l(k=>k&&e7(k,w)?k:w)});let[,c]=(0,Vt.useReducer)(h=>h+1,0);(0,Vt.useEffect)(()=>{let h=p=>{let b=r.current,x=b?.parentElement;x&&p.target instanceof Node&&x.contains(p.target)&&!b.contains(p.target)&&c()};return window.addEventListener("scroll",h,!0),window.addEventListener("resize",c),()=>{window.removeEventListener("scroll",h,!0),window.removeEventListener("resize",c)}},[]);let u=i!==null;(0,Vt.useLayoutEffect)(()=>{u&&a.current?.focus({preventScroll:!0})},[u]),(0,Vt.useLayoutEffect)(()=>{let h=r.current;return()=>{let p=s.current;h?.contains(document.activeElement)&&p.isConnected&&p.focus({preventScroll:!0})}},[]),(0,Vt.useEffect)(()=>{let h=Vr(),p=x=>{x.key!=="Escape"||!hn(h)||(x.stopImmediatePropagation(),t())},b=x=>{if(!hn(h))return;let y=x.target;y&&(r.current?.contains(y)||s.current.contains(y))||t()};return window.addEventListener("keydown",p),document.addEventListener("pointerdown",b,!0),()=>{window.removeEventListener("keydown",p),document.removeEventListener("pointerdown",b,!0),Wr(h)}},[t]);let d={width:XA(e.info),left:i?.left??0,top:i?.top??0,...i?{"--hb-info-notch":`${i.notch}px`}:{visibility:"hidden"}};return(0,Al.jsxs)("div",{ref:r,className:"hb-info-panel",role:"dialog","aria-modal":"false","aria-labelledby":o,"data-side":i?.side,style:d,children:[(0,Al.jsx)("span",{className:"hb-info-panel-notch","aria-hidden":"true"}),(0,Al.jsx)(hr.Provider,{value:Qx(e.id),children:(0,Al.jsx)(Ks,{title:e.title,meta:e.meta,info:e.info,compact:!1,onClose:t,titleId:o,titleRef:a,act:e.act})})]})}var Tt=S(Q(),1);var xr=S(E(),1),n7=240;function Pp(){let e=(0,Tt.useContext)(Wa),t=e?.open,n=t&&t.mode==="sheet"&&t.anchor.isConnected?t:null,r=(0,Tt.useRef)(null);n&&(r.current=n);let[a,o]=(0,Tt.useState)(!1);(0,Tt.useLayoutEffect)(()=>{n&&o(!0)},[n]);let i=!n&&a;(0,Tt.useEffect)(()=>{if(!i)return;if($t()){o(!1);return}let s=setTimeout(()=>o(!1),n7);return()=>clearTimeout(s)},[i]);let l=n??(i?r.current:null);return!e||!l?null:(0,xr.jsx)(d7,{open:l,leaving:i,onClose:e.close},l.opening)}function r7(e,t,n){let r=Math.max(48,Math.min(120,n/3));return e>=r?!0:e>=24&&t>.5}function qA(e){return e==="auto"||e==="scroll"||e==="overlay"}function KA(e,t){return Math.abs(e)>Math.abs(t)?"x":"y"}function GA(e,t,n){for(let r=e instanceof Element?e:null;r&&r!==t;r=r.parentElement){let a=getComputedStyle(r);if(n==="y"&&qA(a.overflowY)&&r.scrollHeight>r.clientHeight+1||n==="x"&&qA(a.overflowX)&&r.scrollWidth>r.clientWidth+1)return!0}return!1}var a7=80;function o7(e,t){return t>a7?0:e}function i7(e){if(typeof e.getAnimations=="function")for(let t of e.getAnimations())t.finish()}var l7=["a[href]","button:not([disabled])","input:not([disabled])","select:not([disabled])","textarea:not([disabled])","summary",'[tabindex]:not([tabindex="-1"])'].join(", ");function s7(e){return Array.from(e.querySelectorAll(l7)).filter(n=>typeof n.checkVisibility!="function"||n.checkVisibility())}function c7(e,t){let n=s7(t);if(!n.length){e.preventDefault();return}let r=n.indexOf(document.activeElement),a=t.contains(document.activeElement);e.shiftKey&&(r<=0||!a)?(e.preventDefault(),n[n.length-1].focus()):!e.shiftKey&&(r===n.length-1||!a)&&(e.preventDefault(),n[0].focus())}var VA=40;function u7(e,t,n){let r=Math.round(n*.9);return e===" "?t?-r:r:e==="PageDown"?r:e==="PageUp"?-r:e==="ArrowDown"?VA:e==="ArrowUp"?-VA:e==="End"?1/0:e==="Home"?-1/0:null}function h7(e,t){if(e.ctrlKey||e.altKey||e.metaKey)return;let n=t.querySelector(".hb-info-body"),r=document.activeElement;if(!n||!r||!t.contains(r)||n.contains(r)||e.key===" "&&r.closest("button"))return;let a=u7(e.key,e.shiftKey,n.clientHeight);if(a===null)return;e.preventDefault();let o=Math.max(0,n.scrollHeight-n.clientHeight);n.scrollTop=Math.min(o,Math.max(0,n.scrollTop+a))}function d7({open:e,leaving:t,onClose:n}){let r=(0,Tt.useRef)(null),a=(0,Tt.useRef)(null),o=(0,Tt.useRef)(null),i=(0,Tt.useId)(),l=(0,Tt.useRef)(e.anchor);l.current=e.anchor,(0,Tt.useLayoutEffect)(()=>{o.current?.focus({preventScroll:!0})},[]);let s=()=>{let x=l.current;a.current?.contains(document.activeElement)&&x.isConnected&&x.focus({preventScroll:!0})};(0,Tt.useLayoutEffect)(()=>{t&&s()},[t]),(0,Tt.useLayoutEffect)(()=>{let x=a.current;return()=>{let y=l.current;x?.contains(document.activeElement)&&y.isConnected&&y.focus({preventScroll:!0})}},[]),(0,Tt.useEffect)(()=>{if(t)return;let x=Vr(),y=f=>{hn(x)&&(f.key==="Escape"?(f.stopImmediatePropagation(),n()):f.key==="Tab"&&a.current?c7(f,a.current):a.current&&h7(f,a.current))};return window.addEventListener("keydown",y),()=>{window.removeEventListener("keydown",y),Wr(x)}},[t,n]),(0,Tt.useEffect)(()=>{let x=r.current;if(!x)return;let y=null,f=v=>{let w=v.touches?.[0];y=w?{x:w.clientX,y:w.clientY}:null},g=v=>{let w=v.touches?.[0],k=y&&w?KA(w.clientX-y.x,w.clientY-y.y):"y";v.cancelable&&!GA(v.target,x,k)&&v.preventDefault()},m=v=>{let k=v.shiftKey&&!v.deltaX?"x":KA(v.deltaX,v.deltaY);v.cancelable&&!GA(v.target,x,k)&&v.preventDefault()};return x.addEventListener("touchstart",f,{passive:!0}),x.addEventListener("touchmove",g,{passive:!1}),x.addEventListener("wheel",m,{passive:!1}),()=>{x.removeEventListener("touchstart",f),x.removeEventListener("touchmove",g),x.removeEventListener("wheel",m)}},[]);let c=(0,Tt.useRef)(null),u=x=>{if(t||c.current)return;let y=x.target,f=y.closest(".hb-info-sheet-grab, .hb-info-head")!==null,g=y.closest("button, a")!==null;!f||g||(a.current&&i7(a.current),c.current={pointer:x.pointerId,startY:x.clientY,lastY:x.clientY,lastAt:x.timeStamp,speed:0},x.currentTarget.setPointerCapture?.(x.pointerId))},d=x=>{let y=c.current,f=a.current;if(!y||!f||y.pointer!==x.pointerId)return;let g=Math.max(1,x.timeStamp-y.lastAt);y.speed=(x.clientY-y.lastY)/g,y.lastY=x.clientY,y.lastAt=x.timeStamp,f.style.transition="none",f.style.transform=`translateY(${Math.max(0,x.clientY-y.startY)}px)`},h=x=>{let y=c.current,f=a.current;if(!y||!f||y.pointer!==x.pointerId)return;c.current=null,f.style.transition="";let g=Math.max(0,x.clientY-y.startY),m=o7(y.speed,x.timeStamp-y.lastAt);if(x.type!=="pointercancel"&&r7(g,m,f.offsetHeight)){n();return}f.style.transform=""};(0,Tt.useLayoutEffect)(()=>{t&&a.current&&(a.current.style.transform="")},[t]);let p=x=>{!t&&x.target===x.currentTarget&&n()},b=e.sum&&(e.sum.value||e.sum.badge)?(0,xr.jsx)(p7,{sum:e.sum}):void 0;return(0,xr.jsx)("div",{ref:r,className:"hb-info-sheet-layer",onClick:p,...t?{"data-leaving":"","aria-hidden":!0}:{},children:(0,xr.jsxs)("div",{ref:a,className:"hb-info-sheet",role:"dialog","aria-modal":"true","aria-labelledby":i,onPointerDown:u,onPointerMove:d,onPointerUp:h,onPointerCancel:h,children:[(0,xr.jsx)("span",{className:"hb-info-sheet-grab","aria-hidden":"true"}),(0,xr.jsx)(hr.Provider,{value:Qx(e.id),children:(0,xr.jsx)(Ks,{title:e.title,meta:e.meta,info:e.info,compact:!0,onClose:n,titleId:i,titleRef:o,act:e.act,lead:b})})]})})}function p7({sum:e}){let t=e.pick?"hb-chip hb-opt-badge hb-opt-badge-pick":"hb-chip hb-chip-plain hb-opt-badge";return(0,xr.jsxs)("div",{className:"hb-info-sum",children:[e.value&&(0,xr.jsxs)("div",{className:"hb-info-sum-figure",children:[(0,xr.jsx)("span",{className:"hb-info-sum-value",children:e.value}),e.label&&(0,xr.jsx)("span",{className:"hb-info-sum-label",children:e.label})]}),e.badge&&(0,xr.jsx)("span",{className:t,children:e.badge})]})}var f7=["title","section","statement","number","points","compare","visual"];function WA(e){if(typeof e!="string")return;let t=e.trim().toLowerCase();return f7.find(n=>n===t)}function Xp(e){return e.children||e.points?!1:e.picture===void 0||e.picture.kind==="icon"}function Ri(e){if(e.points)return e.points;if(e.children?.length!==1)return[];let[t]=e.children;if(t.type!=="list"||t.title||t.items.length>6)return[];let n=[];for(let r of t.items){let{title:a,subtitle:o,...i}=r;if(Object.keys(i).length>0)return[];o?n.push({head:a,detail:o}):n.push({head:a})}return n}function b7(e,t){return e==="number"?t.children===void 0&&t.picture?.kind==="figure":e==="points"?Ri(t).length>0:e==="compare"?t.children?.length===2:e==="visual"?t.children!==void 0||t.picture!==void 0&&t.picture.kind!=="icon"&&t.picture.kind!=="figure":Xp(t)}function ZA(e,t,n){return e.layout&&b7(e.layout,e)?e.layout:e.cover?"title":Xp(e)?t===0||t===n-1?"title":!e.text&&!e.picture&&e.title.length<=32?"section":"statement":e.children===void 0&&e.picture?.kind==="figure"?"number":Ri(e).length>0&&(e.children===void 0||e.points===void 0)?"points":e.children?.length===2&&e.children[0].type===e.children[1].type?"compare":"visual"}var m7=new Set(["chart","motion","drawing","video","images","heatmap","layers","flip","calculator"]);function QA(e){if(e.points)return!0;if(e.children){let[n]=e.children;return n.type==="calculator"&&n.chart||n.type==="flip"&&n.cards.length>4?!1:e.children.length===1&&m7.has(n.type)}let t=e.picture?.kind;return t==="photo"||t==="bars"||t==="line"}function zo(e,t,n){return Math.max(e,Math.min(n,t))}function Jx(e,t){return e<=0?.75:t==="tall"?zo(.9,e/390,1.2):e/960}var g7=new Set(["chart","motion","heatmap","layers","simulate","calculator","drawing"]),x7=new Set(["kpis","stat","progress","list","callout","quote","streak","text"]);function JA(e,t,n,r){let a;return n==="tall"?a=zo(1,1.05*t,1.15):e.type==="chart"&&(e.spec.type==="pie"||e.spec.type==="donut")?a=zo(1,1.05*t,1.6):e.type==="flow"?a=zo(1,1.6*t-.08*t*Math.max(0,e.nodes.length-4),2.4):g7.has(e.type)?a=zo(1,1.3*t,1.6):e.type==="kpis"&&e.items.length>3?a=zo(1.1,1.6*t,2.6):x7.has(e.type)?a=zo(1.25,1.9*t,3):a=zo(1,1.3*t,2.2),r&&(a=Math.max(1,a*.85)),Math.round(a*100)/100}function e5(e,t){return e==="tall"?t:t.map(n=>n.type==="flow"&&n.direction==="down"&&n.nodes.length<=6?{...n,direction:"right"}:n)}function t5(e){if(e.type!=="timeline")return;let t=e.groups.reduce((n,r)=>n+r.items.length,0);return t>12?"packed":t>6?"crowded":t>3?"two":"one"}function n5(e,t,n,r,a){if(t==="tall")return 240;let o=.42;return n?o=.56:r>1&&(o=.34),a&&(o*=.8),Math.round(zo(150,e*o,560))}function r5(e,t){let n=72;return e.length<=6?n=156:e.length<=9?n=132:e.length<=12&&(n=100),t==="tall"?Math.round(n*.55):n}var y7=4500,v7=14e3,a5=45,w7=4e3,k7=9500,S7=300,T7=350,N7=450,A7=10,M7=2e3;function E7(e){let t=0;for(let r of e.children??[]){if(r.type!=="list")continue;let a=r.items.length;r.title&&(a+=1),t=Math.max(t,a)}if(t===0)return 0;let n=Math.min(t,A7);return S7+(n-1)*T7+N7}function ey(e){let t=(e.title.length+(e.text?.length??0))*a5,n=t;return e.children?.some(r=>r.type==="motion")?n=t+k7:e.children&&(n=t+Math.max(w7,E7(e)+M7)),Math.max(y7,Math.min(v7,n))}function ty(e){return 1400+(e.head.length+(e.detail?.length??0))*a5}function o5(e){let t=ey(e);for(let n of Ri(e).slice(0,-1))t+=ty(n);return t}function i5(e){let t=/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)$/.exec(e.trim());if(!t)return null;let n=1;return t[4]!==void 0&&(n=Number(t[4])),[Number(t[1]),Number(t[2]),Number(t[3]),n]}function C7(e){let t=i5(e);if(t)return t[3]===1;if(!e||e==="transparent")return!1;let n=/\/\s*([\d.]+%?)\s*\)$/.exec(e);return n?n[1]==="1"||n[1]==="100%":!0}function R7(e){let t=i5(e);if(!t)return!1;let[n,r,a]=t;return(n*299+r*587+a*114)/1e3>140}function l5(e,t){for(let n of e)if(C7(n))return n;return R7(t)?"#111214":"#ffffff"}function s5(e){let t=[];for(let n=e;n;n=n.parentElement)t.push(getComputedStyle(n).backgroundColor);return t}var ny=S(Q(),1),Yp=(0,ny.createContext)(null),Fp=(0,ny.createContext)(null);var ry=[{theme:"plain",name:"Plain"},{theme:"ink",name:"Ink"},{theme:"paper",name:"Paper"},{theme:"signal",name:"Signal"}],c5={light:"plain",white:"plain",default:"plain",minimal:"plain",report:"plain",dark:"ink",black:"ink",night:"ink",pitch:"ink",serif:"paper",warm:"paper",book:"paper",classic:"paper",history:"paper",bold:"signal",blue:"signal",keynote:"signal",talk:"signal"};function qp(e){if(typeof e!="string")return;let t=e.trim().toLowerCase(),n=ry.find(r=>r.theme===t);if(n)return n.theme;if(Object.hasOwn(c5,t))return c5[t]}var z7=new Set(["chart","kpis","stat","table","progress","motion","heatmap","calculator","simulate"]);function O7(e){if(e.children)return e.children.some(n=>z7.has(n.type));let t=e.picture?.kind;return t==="figure"||t==="bars"||t==="line"}function u5(e){if(e.theme)return e.theme;let t=e.slides.filter(r=>!r.cover);return t.filter(O7).length*2<t.length?"paper":"plain"}function h5(e,t){return e==="signal"&&(t==="title"||t==="section"||t==="number")}var Oo=S(Q(),1);var Ml=S(E(),1);function d5({theme:e,pick:t}){let[n,r]=(0,Oo.useState)(!1),a=(0,Oo.useRef)(null),o=(0,Oo.useRef)(null),i=(0,Oo.useId)();(0,Oo.useEffect)(()=>{if(!n)return;let s=c=>{a.current?.contains(c.target)||r(!1)};return document.addEventListener("pointerdown",s),()=>document.removeEventListener("pointerdown",s)},[n]);function l(s){s.key!=="Escape"||!n||(s.preventDefault(),s.stopPropagation(),r(!1),o.current?.focus())}return(0,Ml.jsxs)("div",{className:"hb-story-themes",ref:a,onKeyDown:l,children:[(0,Ml.jsx)("button",{type:"button",className:"hb-story-present",ref:o,"aria-expanded":n,"aria-controls":i,onClick:()=>r(!n),children:"Theme"}),n&&(0,Ml.jsx)("div",{className:"hb-story-theme-row",id:i,role:"group","aria-label":"Theme of this story",children:ry.map(s=>(0,Ml.jsxs)("button",{type:"button",className:"hb-story-theme","aria-pressed":s.theme===e,onClick:()=>t(s.theme),children:[(0,Ml.jsx)("span",{className:"hb-story-swatch","data-swatch":s.theme,"aria-hidden":"true",children:"Aa"}),s.name]},s.theme))})]})}function Kp(e){let t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||t==="VIDEO"?!0:e.isContentEditable===!0}var _=S(E(),1),B7=110,L7=1600,_7=200,Gp=99,D7=560;function oy(e){return{"--hb-story-i":e}}function p5(e,t){Array.from(e.children).forEach((n,r)=>{n.style.setProperty("--hb-story-shown",String(y4(r,t)))})}function H7(e){let t=document.documentElement;if(typeof t.requestFullscreen!="function"||document.fullscreenElement){e(!1);return}let n=!1,r=o=>{n||(n=!0,window.clearTimeout(a),e(o))},a=window.setTimeout(()=>r(!1),$7);t.requestFullscreen().then(()=>r(!0),()=>r(!1))}var $7=800,I7=2500,ay="button, a, summary, [role=button], [role=slider], [role=checkbox], [role=switch], [role=radio], [role=tab], [role=option]";function m5(e){let[t,n]=Dn({door:"identity",field:".theme",initial:()=>null,revive:r=>qp(r)??null,stored:r=>r});return(0,_.jsx)(g5,{...e,theme:t??u5(e),pickTheme:r=>n(r,!0)})}function g5({title:e,slides:t,transition:n,draw:r,theme:a,pickTheme:o,showing:i,onLeave:l}){let s=(0,ve.useRef)(null),c=(0,ve.useRef)(null),u=(0,ve.useRef)(null),d=(0,ve.useRef)(null),[h,p]=(0,ve.useState)(i?.startAt??0),[b,x]=(0,ve.useState)({how:"forward",left:null}),[y,f]=(0,ve.useState)(Gp),[g,m]=(0,ve.useState)({shape:"wide",width:0,height:0}),[v,w]=(0,ve.useState)(null),[k,T]=(0,ve.useState)(0),[N,C]=(0,ve.useState)(!1),[A,H]=(0,ve.useState)(!1),I=(0,ve.useRef)(0),M=(0,ve.useRef)(!1),X=(0,ve.useRef)(!1),ee=(0,ve.useRef)(i?.filled??!1),W=t.length,D=Math.min(h,W-1),re=i!==void 0,Me=t.map((q,ie)=>ZA(q,ie,W)),V=Ri(t[D]).length,G=Math.min(y,V),U=(0,ve.useRef)(D);U.current=D;let J=(0,ve.useRef)(Di);J.current=Di;let Y=i?.startAt;(0,ve.useLayoutEffect)(()=>{let q=c.current;if(Y===void 0||!q)return;typeof q.showModal=="function"?q.open||q.showModal():q.setAttribute("open","");let ie=u.current;ie&&(ie.scrollLeft=Y*ie.clientWidth,ie.focus({preventScroll:!0}));let Te=Vr();I.current=Te;let Lt=ao=>{ao.key==="Escape"&&!hn(Te)&&ao.preventDefault()},rr=()=>{M.current=!hn(Te)};return window.addEventListener("keydown",Lt,!0),window.addEventListener("pointerdown",rr,!0),()=>{window.removeEventListener("keydown",Lt,!0),window.removeEventListener("pointerdown",rr,!0),Wr(Te),typeof q.close=="function"&&q.open&&q.close()}},[Y]),(0,ve.useEffect)(()=>{if(Y===void 0)return;let q=!1,ie=()=>{let Te=c.current,Lt=document.fullscreenElement!==null&&Te?.contains(document.fullscreenElement)===!0,rr=q;if(q=Lt,!Lt)if(document.fullscreenElement)!ee.current&&Te?.open&&typeof Te.showModal=="function"&&(ee.current=!0,Te.close(),Te.showModal(),u.current?.focus({preventScroll:!0}));else{let ao=ee.current;ee.current=!1,ao&&!rr&&hn(I.current)&&!Te?.querySelector("[aria-expanded=true][aria-controls]")&&J.current()}};return document.addEventListener("fullscreenchange",ie),()=>{document.removeEventListener("fullscreenchange",ie),ee.current&&document.fullscreenElement&&document.exitFullscreen().catch(()=>{})}},[Y]),(0,ve.useEffect)(()=>{let q=c.current;if(Y===void 0||!q)return;let ie=0,Te=()=>{H(!1),window.clearTimeout(ie),ie=window.setTimeout(()=>H(!0),I7)};return Te(),q.addEventListener("pointermove",Te),q.addEventListener("pointerdown",Te),()=>{window.clearTimeout(ie),q.removeEventListener("pointermove",Te),q.removeEventListener("pointerdown",Te)}},[Y]),(0,ve.useLayoutEffect)(()=>{let q=u.current,ie=q?.parentElement;if(!q||!ie)return;let Te=()=>{let rr=ie.clientWidth;if(rr<=0)return;let ao="wide";rr<D7&&(ao="tall"),ie.dataset.shape=ao;let mf=q.clientWidth,u0=q.clientHeight;m(Gu=>Gu.shape===ao&&Gu.width===mf&&Gu.height===u0?Gu:{shape:ao,width:mf,height:u0}),q.scrollLeft=U.current*mf};if(Te(),typeof ResizeObserver!="function")return;let Lt=new ResizeObserver(Te);return Lt.observe(ie),()=>Lt.disconnect()},[]),(0,ve.useEffect)(()=>{let q=u.current;if(!q)return;let ie=0,Te=()=>{let rr=x4(q.scrollLeft,q.clientWidth,W);rr!==U.current&&(x({how:"swipe",left:null}),f(Gp),p(rr))},Lt=()=>{d.current&&p5(d.current,kx(q.scrollLeft,q.clientWidth,0)),window.clearTimeout(ie),ie=window.setTimeout(Te,B7)};return q.addEventListener("scroll",Lt,{passive:!0}),()=>{q.removeEventListener("scroll",Lt),window.clearTimeout(ie)}},[W]),(0,ve.useLayoutEffect)(()=>{let q=u.current;!q||!d.current||p5(d.current,kx(q.scrollLeft,q.clientWidth,D))},[W,D]);function ge(q,ie="jump"){let Te=Math.max(0,Math.min(W-1,q));Te!==D&&x({how:ie,left:D}),f(ie==="forward"&&re?1:Gp),p(Te);let Lt=u.current;if(!Lt)return;let rr=document.activeElement;Te!==D&&rr&&rr!==Lt&&Lt.contains(rr)&&Lt.focus({preventScroll:!0}),Lt.scrollLeft=Te*Lt.clientWidth}function oe(){re&&G<V?f(G+1):D<W-1&&ge(D+1,"forward")}function je(){re&&V>1&&G>1?f(G-1):D>0&&ge(D-1,"back")}let dt=ey(t[D]);G<V&&(dt=ty(Ri(t[D])[G-1])),(0,ve.useEffect)(()=>{if(!N)return;let q=window.setTimeout(ie,dt);function ie(){let Te=d.current?.querySelector('.hb-video[data-playing="true"]:not([data-ended="true"])');document.hidden||Te||!hn(I.current)?q=window.setTimeout(ie,1e3):D>=W-1&&G>=V?C(!1):oe()}return()=>window.clearTimeout(q)},[N,D,W,dt,G,V]);function Na(q){if(q.defaultPrevented&&!X.current)return;let ie=q.target;if(!Kp(ie)){if(q.key==="ArrowRight")oe();else if(q.key==="ArrowLeft")je();else if(re)if(q.key==="PageDown")oe();else if(q.key==="PageUp")je();else if(q.key==="Home"&&!ie.closest(ay))ge(0);else if(q.key==="End"&&!ie.closest(ay))ge(W-1);else if((q.key===" "||q.key==="Enter")&&!ie.closest(ay))q.shiftKey?je():oe();else return;else return;q.preventDefault()}}function Li(q){if(!re||q.defaultPrevented||M.current&&hn(I.current)||q.target.closest("button, a, input, select, textarea, summary, .hb-story-block")||window.getSelection()?.toString())return;let Te=q.currentTarget.getBoundingClientRect();q.clientX-Te.left<Te.width/3?je():oe()}function _i(){let q=s.current;if(!q)return;let ie=l5(s5(q.parentElement??q),getComputedStyle(q.parentElement??q).color);H7(Te=>w({startAt:D,ground:ie,filled:Te}))}function $l(q){w(null),T(k+1),ge(q),s.current?.scrollIntoView?.({block:"nearest"})}function Di(){l?.(D)}let qu=(0,ve.useCallback)(()=>C(!1),[]);function j(){!N&&D>=W-1&&ge(0),C(!N)}let Z=e??"Story",we=0,ke=t.map((q,ie)=>{Me[ie]==="section"&&(we+=1);let Te=ie===D&&v===null,Lt=Gp;return Te&&re&&(Lt=G),(0,_.jsx)(Y7,{slide:q,on:Te,index:ie,count:W,deckTitle:e,layout:Me[ie],section:we,stage:g,out:Lt,steps:re,arrival:Te?b.how:void 0,leaving:b.left===ie&&ie!==D,theme:a,draw:r},`${ie}-${k}`)}),rn=h5(a,Me[D]),Yn="hb-story";re&&(Yn="hb-story hb-story-showing");let ro="hb-story-card";(a==="ink"||rn)&&(ro="hb-story-card dark");let Hi=Na;re&&(Hi=void 0);let Ku=t[0].cover||Me[0]==="title",s0=`Slide ${D+1} of ${W}: ${t[D].title}`;re&&V>1&&(s0+=`, point ${G} of ${V}`);let c0=(0,_.jsxs)("div",{className:Yn,"data-at":D,"data-playing":N,"data-deck":a,"data-flood":rn,"data-idle":re&&A,ref:s,children:[e&&!re&&!Ku&&(0,_.jsx)("div",{className:"hb-card-title",children:e}),(0,_.jsxs)("div",{className:ro,role:"group","aria-roledescription":"story","aria-label":Z,children:[(0,_.jsxs)("div",{className:"hb-story-progress",children:[t.map((q,ie)=>{let Te="hb-story-seg";return(ie<D||ie===D&&!N)&&(Te="hb-story-seg hb-story-seg-done"),ie===D&&N&&(Te="hb-story-seg hb-story-seg-filling"),(0,_.jsx)("button",{type:"button",className:Te,style:{"--hb-story-stay":`${o5(t[D])}ms`},"aria-label":`Slide ${ie+1} of ${W}: ${q.title}`,"aria-current":ie===D,onClick:()=>ge(ie)},ie)}),re&&(0,_.jsx)("button",{type:"button",className:"hb-story-arrow hb-story-close","aria-label":"Close",onClick:Di,children:(0,_.jsx)(j7,{})})]}),(0,_.jsxs)("div",{className:"hb-story-track",ref:u,role:"group",tabIndex:0,onKeyDown:Hi,onClick:Li,"data-transition":n??"slide",style:{"--hb-story-count":W,"--hb-story-u":`${Jx(g.width,g.shape)}px`},"aria-label":`${Z}. The arrow keys move between slides.`,children:[(0,_.jsx)(Fp.Provider,{value:qu,children:(0,_.jsx)("div",{className:"hb-story-stack",ref:d,children:ke})}),t.map((q,ie)=>(0,_.jsx)("div",{className:"hb-story-pane",style:{gridColumn:ie+1},"aria-hidden":"true"},ie))]}),(0,_.jsx)("span",{className:"hb-story-live","aria-live":"polite",children:s0}),(0,_.jsxs)("div",{className:"hb-story-nav",children:[(0,_.jsxs)("span",{className:"hb-story-count","aria-hidden":"true",children:[D+1," of ",W]}),(0,_.jsx)(d5,{theme:a,pick:o}),!re&&(0,_.jsxs)("button",{type:"button",className:"hb-story-present",onClick:_i,children:[(0,_.jsx)(P7,{}),"Present"]}),re&&(0,_.jsx)("button",{type:"button",className:"hb-story-present","aria-pressed":N,onClick:j,children:N?"Pause":"Play"}),(0,_.jsx)("button",{type:"button",className:"hb-story-arrow","aria-label":"Previous slide",disabled:D===0&&(!re||G<=1),onClick:je,children:(0,_.jsx)(f5,{back:!0})}),(0,_.jsx)("button",{type:"button",className:"hb-story-arrow","aria-label":"Next slide",disabled:D===W-1&&G>=V,onClick:oe,children:(0,_.jsx)(f5,{})})]})]}),v&&(0,_.jsx)(g5,{title:e,type:"story",slides:t,transition:n,draw:r,theme:a,pickTheme:o,showing:v,onLeave:$l})]});return i?(0,_.jsx)(mp,{boardRef:c,children:(0,_.jsxs)("dialog",{className:"hb-story-show",ref:c,tabIndex:-1,"aria-label":Z,"data-overlay-surface":"",style:{"--hb-story-ground":i.ground},onKeyDownCapture:q=>{let ie=!q.ctrlKey&&!q.metaKey&&!q.altKey;X.current=q.defaultPrevented&&ie&&(q.key==="PageDown"||q.key==="PageUp")},onKeyDown:q=>{q.target.closest("[role=dialog]")||Na(q)},onCancel:q=>{q.preventDefault(),c.current?.contains(document.fullscreenElement)?document.exitFullscreen().catch(()=>{}):Di()},onClose:q=>{q.currentTarget.open||Di()},children:[(0,_.jsx)(U7,{at:D}),c0,(0,_.jsx)(jp,{}),(0,_.jsx)(Pp,{})]})}):c0}function U7({at:e}){let{close:t}=UN();return(0,ve.useEffect)(()=>t(),[e,t]),null}function j7(){return(0,_.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round","aria-hidden":"true",children:(0,_.jsx)("path",{d:"M6 6l12 12M18 6 6 18"})})}function P7(){return(0,_.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_.jsx)("path",{d:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"})})}function f5({back:e=!1}){let t="m9 5 7 7-7 7";return e&&(t="m15 5-7 7 7 7"),(0,_.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,_.jsx)("path",{d:t})})}function X7(e){let t=0;for(let n of e.querySelectorAll(":scope > *, :scope > .hb-story-blocks > *"))n.classList.contains("hb-story-blocks")||(t=Math.max(t,n.offsetTop+n.offsetHeight));return t}function Y7({slide:e,on:t,index:n,count:r,deckTitle:a,layout:o,section:i,stage:l,out:s,steps:c,arrival:u,leaving:d,theme:h,draw:p}){let b=(0,ve.useRef)(null),[x,y]=(0,ve.useState)("fits"),f=x!=="fits",[g,m]=(0,ve.useState)(0);(0,ve.useEffect)(()=>{y("fits")},[l.width,l.height,h]),(0,ve.useEffect)(()=>{let C=b.current;if(!t||!C||typeof ResizeObserver!="function")return;let A=new ResizeObserver(()=>m(H=>H+1));for(let H of C.querySelectorAll(":scope > *, :scope > .hb-story-blocks > *"))A.observe(H);return()=>A.disconnect()},[t,e]),(0,ve.useEffect)(()=>{if(x==="scrolls"||l.width===0)return;let C=requestAnimationFrame(()=>{C=requestAnimationFrame(()=>{let A=b.current;if(!A)return;let H=X7(A)>A.clientHeight+2;x==="fits"&&(H||A.scrollWidth>A.clientWidth+2)?y("dense"):x==="dense"&&H&&y("scrolls")})});return()=>cancelAnimationFrame(C)},[x,t,l.width,l.height,h,g]);let v=Ri(e),w=QA(e),k=e.text&&(0,_.jsx)("p",{className:"hb-story-text",children:(0,_.jsx)(de,{text:e.text})}),T=e.button&&(0,_.jsx)(F7,{button:e.button,on:t}),N;if(o==="number"&&e.picture?.kind==="figure"){let{value:C,unit:A,label:H}=e.picture,I={"--hb-story-size":r5(He(C,A),l.shape)};N=(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)("h3",{className:"hb-story-title",children:e.title}),(0,_.jsxs)("div",{className:"hb-story-figure",style:I,children:[(0,_.jsx)("span",{className:"hb-story-figure-number",children:(0,_.jsx)(x5,{to:C,unit:A,on:t})}),(0,_.jsx)("span",{className:"hb-story-figure-rule","aria-hidden":"true"}),H&&(0,_.jsx)("span",{className:"hb-story-figure-label",children:H})]}),k,T]})}else if(o==="title"||o==="section"||o==="statement")N=(0,_.jsxs)("div",{className:"hb-story-words",children:[e.picture?.kind==="icon"&&(0,_.jsx)(Z7,{icon:e.picture.icon}),o==="section"&&(0,_.jsx)("span",{className:"hb-story-section","aria-hidden":"true",children:String(i).padStart(2,"0")}),o==="title"&&e.picture?.kind!=="icon"&&(0,_.jsx)("span",{className:"hb-story-words-rule","aria-hidden":"true"}),(0,_.jsx)("h3",{className:"hb-story-title",children:e.title}),k,e.by&&(0,_.jsx)("p",{className:"hb-story-by",children:e.by}),T]});else if(o==="points")N=(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)("h3",{className:"hb-story-title",children:e.title}),k,(0,_.jsx)(b5,{points:v,out:s,steps:c}),T]});else{let C=n5(l.height,l.shape,w||o==="compare",e.children?.length??1,f),A=e5(l.shape,e.children??[]),H=p(A);N=(0,_.jsxs)(_.Fragment,{children:[(0,_.jsxs)("div",{className:"hb-story-words",children:[(0,_.jsx)("h3",{className:"hb-story-title",children:e.title}),k,e.points&&(0,_.jsx)(b5,{points:e.points,out:s,steps:c}),w&&T]}),(0,_.jsx)("div",{className:"hb-story-blocks",children:(0,_.jsx)(Ai.Provider,{value:t,children:(0,_.jsxs)(No.Provider,{value:l.height>0?C:null,children:[H.map((I,M)=>(0,_.jsx)("div",{className:"hb-story-block","data-kind":A[M].type,"data-timeline":t5(A[M]),style:{"--hb-px":`${JA(A[M],Jx(l.width,l.shape),l.shape,f)}px`},children:I},M)),!e.children&&e.picture&&(0,_.jsx)("div",{className:"hb-story-stage","data-kind":e.picture.kind,children:(0,_.jsx)(q7,{picture:e.picture,on:t})})]})})}),!w&&T]})}return(0,_.jsxs)("section",{className:"hb-story-slide","data-on":t,"data-layout":o,"data-beside":o==="visual"&&w,"data-dense":f,"data-scrolls":x==="scrolls","data-arrival":u,"data-leaving":d,"aria-hidden":!t,inert:!t,"aria-label":`Slide ${n+1} of ${r}`,children:[(0,_.jsx)("div",{className:"hb-story-body",ref:b,children:N}),o!=="title"&&(0,_.jsxs)("div",{className:"hb-story-footer","aria-hidden":"true",children:[(0,_.jsx)("span",{children:a}),(0,_.jsx)("span",{children:n+1})]})]})}function b5({points:e,out:t,steps:n}){return(0,_.jsx)("ul",{className:"hb-story-points","data-many":e.length>4,"data-steps":n,children:e.map((r,a)=>(0,_.jsxs)("li",{className:"hb-story-point","data-out":a<t,style:oy(a),children:[(0,_.jsx)("span",{className:"hb-story-point-head",children:(0,_.jsx)(de,{text:r.head})}),r.detail&&(0,_.jsx)("span",{className:"hb-story-point-detail",children:(0,_.jsx)(de,{text:r.detail})})]},a))})}function F7({button:e,on:t}){let{send:n}=(0,ve.useContext)(ye),{chatActions:r}=(0,ve.useContext)(ce),a=-1;return t&&(a=0),(0,_.jsx)("div",{className:"hb-story-foot",children:(0,_.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",tabIndex:a,title:r?e.run:"No chat here.",disabled:!r,onClick:r?()=>n(e.run):void 0,children:e.label})})}function q7({picture:e,on:t}){return e.kind==="bars"?(0,_.jsx)(K7,{items:e.items,unit:e.unit,highlight:e.highlight,on:t}):e.kind==="line"?(0,_.jsx)(G7,{data:e.data,x:e.x,unit:e.unit,highlight:e.highlight}):e.kind==="flow"?(0,_.jsx)(V7,{stops:e.stops}):e.kind==="photo"?(0,_.jsx)(W7,{image:e.image,caption:e.caption}):null}function x5({to:e,unit:t,on:n,lasts:r=900}){let[a,o]=(0,ve.useState)(0),i=$t();(0,ve.useLayoutEffect)(()=>{if(!n||i)return;o(0);let s=performance.now(),c=0,u=d=>{let h=d-s;o(Ru(e,h,r)),h<r&&(c=requestAnimationFrame(u))};return c=requestAnimationFrame(u),()=>{cancelAnimationFrame(c),o(e)}},[n,e,r,i]);let l=a;return i&&(l=e),(0,_.jsx)("span",{className:"hb-story-count-up",role:"img","aria-label":He(e,t),children:(0,_.jsx)("span",{"aria-hidden":"true",children:He(l,t)})})}function K7({items:e,unit:t,highlight:n,on:r}){let a=Math.max(...e.map(c=>c.value)),o=w4(e.length),i="hb-story-bars hb-story-bars-tight";o&&(i="hb-story-bars");let s={"--hb-story-value-ch":Math.max(...e.map(c=>He(c.value,t).length))};return(0,_.jsx)("div",{className:i,style:s,children:e.map((c,u)=>(0,_.jsxs)("div",{className:n!==void 0&&n!==u?"hb-story-bar-row hb-story-bar-quiet":"hb-story-bar-row",style:oy(u),children:[(0,_.jsx)("span",{className:"hb-story-bar-label",children:c.label}),(0,_.jsx)("span",{className:"hb-story-bar-value",children:(0,_.jsx)(x5,{to:c.value,unit:t,on:r,lasts:900+u*150})}),(0,_.jsx)("span",{className:"hb-story-bar-room",children:(0,_.jsx)("span",{className:"hb-story-bar",style:{width:`${v4(c.value,a)*100}%`}})})]},u))})}function G7({data:e,x:t,unit:n,highlight:r}){let a=Sx,o=k4(e),i=o.map((f,g)=>`${g===0?"M":"L"}${f.x.toFixed(1)} ${f.y.toFixed(1)}`).join(""),l=o.length-1,s=`${i}L${o[l].x.toFixed(1)} ${a.bottom}L${o[0].x.toFixed(1)} ${a.bottom}Z`,c=S4(o),u=o[l],d=Tx(u),h=r===void 0?void 0:o[r],p=h?Tx(h):void 0,b=f=>({animationDelay:`${_7+c[f]*L7}ms`}),x=r!==void 0&&r!==0&&r!==l,y=`A line from ${He(e[0],n)} to ${He(e[l],n)}.`;return(0,_.jsxs)("svg",{className:"hb-story-line",viewBox:`0 0 ${a.width} ${a.height}`,role:"img","aria-label":y,children:[(0,_.jsx)("path",{className:"hb-story-line-area",d:s}),(0,_.jsx)("line",{className:"hb-story-line-axis",x1:a.left,y1:a.bottom,x2:a.right,y2:a.bottom}),(0,_.jsx)("path",{className:"hb-story-line-path",pathLength:1,d:i}),T4(o,r)&&(0,_.jsxs)("g",{className:"hb-story-line-landing",style:b(l),children:[(0,_.jsx)("circle",{className:"hb-story-line-end",cx:u.x,cy:u.y,r:"3.5"}),(0,_.jsx)("text",{className:"hb-story-line-value",x:d.x,y:d.y,textAnchor:d.anchor,children:He(e[l],n)})]}),h&&p&&r!==void 0&&(0,_.jsxs)("g",{className:"hb-story-line-landing",style:b(r),children:[(0,_.jsx)("line",{className:"hb-story-line-drop",x1:h.x,y1:h.y,x2:h.x,y2:a.bottom}),(0,_.jsx)("circle",{className:"hb-story-line-mark",cx:h.x,cy:h.y,r:"5"}),(0,_.jsx)("text",{className:"hb-story-line-value hb-story-line-value-marked",x:p.x,y:p.y,textAnchor:p.anchor,children:He(e[r],n)}),t&&x&&(0,_.jsx)("text",{className:"hb-story-line-tick hb-story-line-tick-marked",x:h.x,y:a.bottom+18,textAnchor:"middle",children:t[r]})]}),t&&(0,_.jsx)("text",{className:"hb-story-line-tick",x:a.left,y:a.bottom+18,textAnchor:"start",children:t[0]}),t&&(0,_.jsx)("text",{className:"hb-story-line-tick",x:a.right,y:a.bottom+18,textAnchor:"end",children:t[l]})]})}function V7({stops:e}){let t={"--hb-story-n":e.length};return(0,_.jsxs)("div",{className:"hb-story-flow",style:t,role:"img","aria-label":e.map(n=>n.label).join(", then "),children:[(0,_.jsx)("span",{className:"hb-story-flow-rail","aria-hidden":"true"}),(0,_.jsx)("span",{className:"hb-story-flow-dot","aria-hidden":"true"}),e.map((n,r)=>(0,_.jsxs)("div",{className:"hb-story-stop",style:oy(r),"aria-hidden":"true",children:[(0,_.jsx)("span",{className:"hb-story-node",children:n.icon?(0,_.jsx)(Ae,{name:n.icon,size:18,stroke:1.8}):r+1}),(0,_.jsx)("span",{className:"hb-story-stop-label",children:n.label})]},r))]})}function W7({image:e,caption:t}){let n=Ct(),[r,a]=(0,ve.useState)(!1);return!n||r?(0,_.jsxs)("div",{className:"hb-story-nophoto",role:"note",children:[(0,_.jsx)(Ae,{name:"photo",size:22,stroke:1.6}),(0,_.jsx)("span",{children:t??(n?"Photo unavailable":"Photos hidden")})]}):(0,_.jsxs)("figure",{className:"hb-story-photo",children:[(0,_.jsx)("img",{src:e,alt:t??"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>a(!0)}),t&&(0,_.jsx)("figcaption",{children:t})]})}function Z7({icon:e}){return(0,_.jsx)("div",{className:"hb-story-icon","aria-hidden":"true",children:(0,_.jsx)(Ae,{name:e,size:64,stroke:1.1})})}var Q7=70,J7=180,e9=2,t9=12,n9=6,y5=110,r9=2,a9=6,o9=3,i9=24,l9=2,s9=5,c9=2,u9=80,h9=["figure","bars","line","flow","photo","icon"],d9=1e15,p9=16;function Sa(e){let t=P(e);return t===null||Math.abs(t)>d9?null:t}function w5(e){let t=ne([e.points]),n=t!==void 0&&t.some(r=>typeof r=="number");return ne([e.data,n?t:void 0,e.values])}function f9(e){let t=R([e.kind,e.show,e.picture,e.visual],20);if(t)return t.toLowerCase();if(Sa(e.value)!==null)return"figure";if(ne([e.items,e.bars]))return"bars";if(w5(e))return"line";if(ne([e.stops,e.nodes]))return"flow";if(e.image!==void 0&&e.image!==null)return"photo";if(O(e.icon))return"icon"}function k5(e,t){let n=en(e,40);if(n===void 0)return;let r=t.findIndex(a=>a.toLowerCase()===n.toLowerCase());if(!(r<0))return r}function b9(e,t){let n=[],r=ne([e.items,e.bars])??[];for(let i of r){let l=R([i?.label,i?.name],40),s=Sa(i?.value);l&&s!==null&&s>=0&&n.push({label:l,value:s})}if(n.length<r9){t.drop("bars needs at least 2 items with a label and a value of 0 or more");return}let a=F(n,a9,t,"bars"),o=k5(e.highlight,a.map(i=>i.label));return B({kind:"bars",items:a,unit:O(e.unit,12),highlight:o})}function m9(e,t){let n=w5(e)??[];if(!n.every(l=>Sa(l)!==null)||n.length<o9){t.drop("line needs data: at least 3 numbers");return}let a=F(n,i9,t,"points"),o,i;if(Array.isArray(e.x)&&e.x.length===n.length){let l=e.x.slice(0,a.length).map(s=>en(s,40)??"");i=k5(e.highlight,l),o=l.map(s=>Dt(s,p9))}return B({kind:"line",data:a,x:o,unit:O(e.unit,12),highlight:i})}function g9(e,t){let n=[],r=ne([e.stops,e.nodes])??[];for(let a of r){let o=R([a,a?.label,a?.name],22);o&&n.push(B({label:o,icon:ma(a?.icon)}))}if(n.length<l9){t.drop("flow needs at least 2 stops");return}return{kind:"flow",stops:F(n,s9,t,"stops")}}function x9(e,t){let n=f9(e);if(n!==void 0){if(n==="figure"){let r=Sa(e.value);if(r===null){t.drop("figure needs value: a number");return}return B({kind:"figure",value:r,unit:O(e.unit,12),label:O(e.label,60)})}if(n==="bars")return b9(e,t);if(n==="line")return m9(e,t);if(n==="flow")return g9(e,t);if(n==="photo"){let r=De(e.image);if(!r){t.drop("photo needs an https image");return}return B({kind:"photo",image:r,caption:O(e.caption,80)})}if(n==="icon"){let r=ma(e.icon);if(!r){t.drop("icon needs one of the icon names");return}return{kind:"icon",icon:r}}t.drop(`no picture of kind "${n}": it is one of ${h9.join(", ")}`)}}function v5(e,t){if(e==null)return;let n=R([e.label,e.text],40),r=R([e.run,e.ask,e.message],300);if(!n||!r){t.drop("button needs a label and a run message");return}if(Ze(r)){t.drop(Nn);return}return{label:n,run:r}}function S5(e){if(e.type==="story")return!0;let t=e.children;return Array.isArray(t)?t.some(n=>S5(n)):!1}function y9(e,t,n,r){let a=ne([e.children,e.blocks])??[],o=[];return a.forEach((i,l)=>{let s=t.at("children").at(l);for(let c of r(i,s,n+1))S5(c)?s.drop("a story can't sit inside a story"):o.push(c)}),F(o,c9,t,"children")}function v9(e){let t=Ye([e,e?.title,e?.label,e?.head,e?.text],y5);if(!t)return null;if(typeof e!="string"){let r=Ye([e.detail,e.subtitle,e.text],y5);return r&&r!==t?{head:t,detail:r}:{head:t}}let n=/^(.{2,48}?):\s+(\S.*)$/.exec(t);return n?{head:n[1],detail:n[2]}:{head:t}}function w9(e,t){let n=[];for(let r of ne([e.points,e.bullets])??[]){let a=v9(r);a&&n.push(a)}if(n.length!==0)return F(n,n9,t,"points")}function k9(e,t){let n=/^(.{3,}?)(?:\s+[—–·|]\s+|:\s+)(.{3,})$/.exec(e);return n?B({title:n[1],text:n[2],by:t,cover:!0}):B({title:e,by:t,cover:!0})}function S9(e){let t=O(e,10)?.toLowerCase();if(t==="fade"||t==="zoom")return t}function T5(e,t,n,r){let a=ne([e.slides,e.items,e.cards])??[],o=[];if(a.forEach((c,u)=>{let d=t.at("slides").at(u),h=Ye([c?.title,c?.headline,c?.heading],Q7);if(!h){d.drop("slide needs a title");return}let p=Ye([c.text,c.body],J7),b=w9(c,d),x=WA(c.layout),y=y9(c,d,n,r);if(y.length){o.push(B({title:h,text:p,layout:x,points:b,children:y,button:v5(c.button,d.at("button"))}));return}let f=x9(c,d);o.push(B({title:h,text:p,layout:x,points:b,picture:f,button:v5(c.button,d.at("button"))}))}),o.length<e9)return t.drop("story needs at least 2 slides");let i=F(o,t9,t,"slides"),l=O(e.title,u9),s=O(e.by,60);return Xp(i[0])?i[0]=B({...i[0],by:s}):l&&i.unshift(k9(l,s)),B({type:"story",title:l,theme:qp(e.theme),transition:S9(e.transition),slides:i})}var ut=S(Q(),1);function A5(e){let t=8e3/Math.max(1,e-1);return Math.max(450,Math.min(1600,Math.round(t)))}function Rn(e,t,n){return e+(t-e)*n}function iy(e){return e<.5?2*e*e:1-2*(1-e)*(1-e)}function El(e,t){let n=Math.max(0,t-1),r=Math.max(0,Math.min(n,e)),a=Math.floor(r),o=Math.min(n,a+1);return{from:a,to:o,share:r-a}}function Cl(e,t){return Math.max(0,Math.min(t-1,Math.round(e)))}function M5(e,t,n,r){if(r<2||n<=t)return 0;let a=(e-t)/(n-t);return Cl(a*(r-1),r)}function ly(e,t){return e===null||Math.abs(t-e.when)>.001?null:e.frame}function sy(e,t,n){return e!==null&&t!==null?{value:Rn(e,t,n),shown:1}:e!==null?{value:e,shown:1-n}:t!==null?{value:t,shown:n}:null}function cy(e){let t=e.map((r,a)=>a).sort((r,a)=>{let o=e[r],i=e[a];return o===null&&i===null?r-a:o===null?1:i===null?-1:i-o||r-a}),n=[];return t.forEach((r,a)=>{n[r]=a}),n}function zi(e){let t=0;for(let n of e){let r=String(n),a=r.indexOf(".");a>=0&&!r.includes("e")&&(t=Math.max(t,r.length-a-1))}return Math.min(2,t)}function yr(e,t){let n=Number(e.toFixed(t));return n===0?0:n}function T9(e,t){let n=[];for(let r=Math.floor(Math.log10(e));r<=Math.ceil(Math.log10(t));r++)for(let a of[1,2,5])n.push(Number((a*10**r).toPrecision(1)));return n}function N5(e){return Number(e.toExponential(0)[0])}function Wp(e,t){if(!e.length)return{low:0,high:1,ticks:[0,1],log:!1};let n=Math.min(...e),r=Math.max(...e);if(t&&n>0){let o=T9(n,r),i=Math.max(...o.filter(c=>c<=n)),l=Math.min(...o.filter(c=>c>=r&&c>i)),s=o.filter(c=>c>=i&&c<=l);if(s.length>6&&(s=s.filter(c=>N5(c)!==2)),s.length>6&&(s=s.filter(c=>N5(c)===1)),s.length>6){let c=Math.ceil(s.length/6);s=s.filter((u,d)=>d%c===0)}return{low:i,high:l,ticks:s,log:!0}}let a=Mn(n,r,4);return{low:a[0],high:a[a.length-1],ticks:a,log:!1}}function ec(e,t){return e.log?(Math.log10(t)-Math.log10(e.low))/(Math.log10(e.high)-Math.log10(e.low)):(t-e.low)/(e.high-e.low)}function E5(e,t,n){return e===void 0||t<=0?8:Math.max(4,n*Math.sqrt(e/t))}function C5(e,t,n,r){if(e===null&&t===null)return null;if(e===null||t===null){let l=e??t,s=n;return e!==null&&(s=1-n),{...r(l),x:l.x,y:l.y,size:l.size,shown:s}}let a=r(e),o=r(t),i;return e.size!==void 0&&t.size!==void 0&&(i=Rn(e.size,t.size,n)),{cx:Rn(a.cx,o.cx,n),cy:Rn(a.cy,o.cy,n),x:Rn(e.x,t.x,n),y:Rn(e.y,t.y,n),size:i,shown:1}}function R5(e,t,n){let{from:r,to:a,share:o}=El(t,e.length),i=[],l=[];for(let u=0;u<=r;u++){let d=e[u];if(d===null){l.length&&i.push(l),l=[];continue}l.push(n(u,d))}let s=e[r],c=e[a];return o>0&&s!==null&&c!==null&&l.push(n(r+o,Rn(s,c,o))),l.length&&i.push(l),i}function z5(e,t){let{from:n,to:r,share:a}=El(t,e.length),o=sy(e[n],e[r],a);if(!o)return null;let i=n+a;return e[r]===null?i=n:e[n]===null&&(i=r),{at:i,value:o.value,shown:o.shown}}function uy(e,t){let n=Math.max(1,Math.ceil(e/Math.max(1,t))),r=[];for(let a=0;a<e;a+=n)r.push(a);return r}function O5(e){let t=0;for(let n of e)t+=n;return t<=0?e.map(()=>0):e.map(n=>n/t)}function B5(e,t,n){return e.map((r,a)=>Rn(r??0,t[a]??0,n))}var N9=.99;function A9(e,t,n,r){let a=r*2*Math.PI;return{x:e+n*Math.sin(a),y:t-n*Math.cos(a)}}function Vp(e,t,n,r,a,o){if(o-a<=0)return"";if(o-a>=N9){let s=a+(o-a)/2;return Vp(e,t,n,r,a,s)+Vp(e,t,n,r,s,o)}let i=(s,c)=>{let u=A9(e,t,s,c);return`${u.x.toFixed(1)} ${u.y.toFixed(1)}`},l=0;return o-a>.5&&(l=1),`M${i(n,a)}A${n} ${n} 0 ${l} 1 ${i(n,o)}L${i(r,o)}A${r} ${r} 0 ${l} 0 ${i(r,a)}Z`}function L5(e){let t=0;return e.map(n=>{let r=t;return t+=n??0,{from:r,to:t}})}function tc(e){let t=0;for(let n of e)t+=n??0;return t}function _5(e,t){let{from:n,to:r,share:a}=El(e,t),o=[];for(let i=0;i<t;i++)i<=n?o.push(1):i===r?o.push(iy(a)):o.push(0);return o}function Zp(e){return e?e.length>2&&/^[\p{L}\s]+$/u.test(e):!1}var K=S(E(),1),D5=500,M9=8,H5=30,E9=60,C9=20;function eo(e){return`var(--hb-chart-${e%8+1})`}function R9(e){let t=e-1,[n,r]=(0,ut.useState)(0),[a,o]=(0,ut.useState)(!1),i=(0,ut.useRef)(0);(0,ut.useEffect)(()=>{if(!a)return;let d=A5(e),h=$t(),p=performance.now(),b=0,x=y=>{i.current=Math.min(t,i.current+(y-p)/d),p=y;let f=i.current;if(h&&(f=Math.floor(i.current)),r(f),i.current>=t){o(!1);return}b=requestAnimationFrame(x)};return b=requestAnimationFrame(x),()=>cancelAnimationFrame(b)},[a,e,t]);function l(d){let h=Math.max(0,Math.min(t,d));i.current=h,r(h),o(!1)}function s(){i.current>=t&&(i.current=0,r(0)),o(!0)}function c(){i.current=0,r(0),o(!0)}return{moment:Math.min(n,t),playing:a,play:s,pause:()=>o(!1),seek:l,fromTheStart:c}}function $5(e){let t=(0,ut.useRef)(null),n=e.frames.length,r=R9(n),a=(0,ut.useContext)(Ai),{fromTheStart:o,pause:i}=r,l=(0,ut.useRef)(!1),s=()=>{l.current||o()},c=x=>{l.current=!0,r.seek(x)},u=()=>{l.current=!0,r.playing?r.pause():r.play()};(0,ut.useEffect)(()=>{if(a===null||$t())return;if(!a){let y=window.setTimeout(i,0);return()=>window.clearTimeout(y)}l.current=!1;let x=window.setTimeout(s,D5);return()=>window.clearTimeout(x)},[a]),(0,ut.useEffect)(()=>{let x=t.current;if(a!==null||!x||$t()||typeof IntersectionObserver>"u")return;let y=0,f=new IntersectionObserver(g=>{g.some(m=>m.isIntersecting)&&(f.disconnect(),y=window.setTimeout(s,D5))},{threshold:.6});return f.observe(x),()=>{f.disconnect(),window.clearTimeout(y)}},[a]);let d=e.frames[Cl(r.moment,n)].label,h=n-1;function p(x){let y=Cl(r.moment,n);if(x.key==="ArrowRight"||x.key==="ArrowUp")c(y+1);else if(x.key==="ArrowLeft"||x.key==="ArrowDown")c(y-1);else if(x.key==="Home")c(0);else if(x.key==="End")c(h);else return;x.preventDefault(),x.stopPropagation()}let b="Play";return r.playing?b="Pause":r.moment>=h&&(b="Play again"),(0,K.jsxs)("figure",{className:"hb-card hb-motion",ref:t,"data-kind":e.kind,children:[e.title&&(0,K.jsx)("div",{className:"hb-card-title",children:e.title}),e.kind==="lines"&&(0,K.jsx)(L9,{block:e,moment:r.moment,now:d,onSeek:c}),e.kind==="race"&&(0,K.jsx)(B9,{block:e,moment:r.moment,now:d}),e.kind==="bubbles"&&(0,K.jsx)(H9,{block:e,moment:r.moment,now:d,playing:r.playing}),e.kind==="donut"&&(0,K.jsx)(_9,{block:e,moment:r.moment,now:d}),e.kind==="stack"&&(0,K.jsx)(D9,{block:e,moment:r.moment,now:d,onSeek:c}),(0,K.jsxs)("div",{className:"hb-motion-player",children:[(0,K.jsx)("button",{type:"button",className:"hb-motion-play","aria-label":b,onClick:u,children:(0,K.jsx)(z9,{playing:r.playing})}),(0,K.jsx)("input",{type:"range",className:"hb-motion-time",min:0,max:h,step:.01,value:r.moment,"aria-label":"Time","aria-valuetext":d,onChange:x=>c(Number(x.target.value)),onKeyDown:p,style:{"--hb-motion-done":`${r.moment/Math.max(1,h)*100}%`}}),(0,K.jsx)("span",{className:"hb-motion-now","aria-hidden":"true",children:d})]})]})}function z9({playing:e}){let t="M8 5.5v13l11-6.5z";return e&&(t="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"),(0,K.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor","aria-hidden":"true",children:(0,K.jsx)("path",{d:t})})}function I5(){return(0,ut.useContext)(No)===null?11:14}function O9(e,t){return e===null?1:t}function Jp(e,t,n,r){let a=(0,ut.useContext)(No);return a!==null?a:Math.round(Math.max(t,Math.min(n,e*r)))}function B9({block:e,moment:t,now:n}){let{items:r,frames:a,unit:o}=e,{from:i,to:l,share:s}=El(t,a.length),c=cy(a[i].values),u=cy(a[l].values),d=zi(a.flatMap(N=>N.values.filter(C=>C!==null))),h=r.map((N,C)=>{let A=sy(a[i].values[C],a[l].values[C],s),H=Rn(c[C],u[C],iy(s));return{name:N,i:C,reading:A,place:H}}),p=Math.max(1e-9,...h.map(N=>N.reading?.value??0)),b=Math.min(r.length,M9),x=(0,ut.useContext)(No),y=H5;x!==null&&(y=Math.round(Math.max(H5,Math.min(E9,x/b))));let f=Math.max(...r.map(N=>N.length)),g=o;Zp(o)&&(g=void 0);let m=N=>He(yr(N,d),g),v=Math.max(...a.flatMap(N=>N.values.map(C=>m(C??0).length))),w=0;g===void 0&&o&&(w=C9);let k={height:w+b*y,"--hb-motion-row":`${y}px`,"--hb-motion-name-ch":Math.min(14,f),"--hb-motion-value-ch":v},T=h.filter(N=>N.reading&&N.reading.shown>0).sort((N,C)=>N.place-C.place).map(N=>`${N.name} ${He(yr(N.reading.value,d),o)}`).join(", ");return(0,K.jsxs)("div",{className:"hb-motion-race",style:k,role:"img","aria-label":`${n}: ${T}`,children:[(0,K.jsx)("span",{className:"hb-motion-stamp","aria-hidden":"true",children:n}),g===void 0&&o&&(0,K.jsx)("span",{className:"hb-motion-unit","aria-hidden":"true",children:o}),h.map(N=>{let C=N.reading?.value??0,A={transform:`translateY(${w+N.place*y}px)`,opacity:N.reading?.shown??0};return(0,K.jsxs)("div",{className:"hb-motion-row",style:A,children:[(0,K.jsx)("span",{className:"hb-motion-name",children:N.name}),(0,K.jsxs)("span",{className:"hb-motion-track",style:{"--hb-motion-share":C/p},children:[(0,K.jsx)("span",{className:"hb-motion-bar",style:{background:eo(N.i)}}),(0,K.jsx)("span",{className:"hb-motion-value",children:m(C)})]})]},N.i)})]})}function hy(e){let[t,n]=(0,ut.useState)(null),r=null;return t!==null&&t<e&&e>1&&(r=t),{picked:r,toggle:i=>n(r===i?null:i),seen:i=>r!==null&&r!==i?.25:1}}function dy({names:e,values:t,widest:n,picked:r,seen:a,onPick:o}){return(0,K.jsx)("div",{className:"hb-motion-legend",style:{"--hb-motion-value-ch":n},children:e.map((i,l)=>(0,K.jsxs)("button",{type:"button",className:"hb-motion-key","aria-pressed":r===l,disabled:e.length<2,style:{opacity:a(l)},onClick:()=>o(l),children:[(0,K.jsx)("span",{className:"hb-motion-key-mark",style:{background:eo(l)},"aria-hidden":"true"}),(0,K.jsx)("span",{className:"hb-motion-key-name",children:i}),(0,K.jsx)("span",{className:"hb-motion-key-value",children:t[l]})]},l))})}function L9({block:e,moment:t,now:n,onSeek:r}){let a=(0,ut.useRef)(null),o=Ht(a),{items:i,frames:l,unit:s}=e,{picked:c,toggle:u,seen:d}=hy(i.length),h=l.length,p=Jp(o,200,300,.56),b=l.flatMap(V=>V.values.filter(G=>G!==null)),x=Wp(b,!1),y=zi(b),f={left:46,right:o-16,top:18,bottom:p-26},g=f.left+8,m=f.right-8,v=(V,G)=>({x:Rn(g,m,V/(h-1)),y:Rn(f.bottom,f.top,ec(x,G))}),w=s,k;Zp(s)&&(w=void 0,k=s);let T=V=>He(yr(V,y),w),N=Math.max(1,...b.map(V=>T(V).length)),C=i.map((V,G)=>{let U=l.map(J=>J.values[G]);return{name:V,i:G,runs:R5(U,t,v),head:z5(U,t)}}),A=I5(),H=Math.max(...l.map(V=>Ft(V.label,A))),I=Math.floor((m-g)/(H+14))+1,M=uy(h,I),X=v(Math.min(t,h-1),0).x,ee=x.low<0&&x.high>0,W=[...C].sort((V,G)=>+(V.i===c)-+(G.i===c)),D=C.map(V=>V.head&&V.head.shown>0?T(V.head.value):""),re=C.filter(V=>V.head&&V.head.shown>0).map(V=>`${V.name} ${He(yr(V.head.value,y),s)}`).join(", ");function Me(V){let G=V.currentTarget.ownerSVGElement;if(!G)return;let U=V.clientX-G.getBoundingClientRect().left;r(M5(U,g,m,h))}return(0,K.jsxs)("div",{className:"hb-motion-lines",ref:a,children:[(0,K.jsx)(dy,{names:i,values:D,widest:N,picked:c,seen:d,onPick:u}),(0,K.jsxs)("svg",{width:o,height:p,viewBox:`0 0 ${o} ${p}`,role:"img","aria-label":`${n}: ${re}`,children:[(0,K.jsx)("text",{className:"hb-motion-stamp",x:f.right-4,y:f.bottom-10,textAnchor:"end",fontSize:Math.min(72,p*.3),"aria-hidden":"true",children:n}),x.ticks.map(V=>{let G=v(0,V).y,U="hb-motion-grid";return V===0&&ee&&(U="hb-motion-axis"),(0,K.jsxs)("g",{"aria-hidden":"true",children:[(0,K.jsx)("line",{className:U,x1:f.left,x2:f.right,y1:G,y2:G}),(0,K.jsx)("text",{className:"hb-motion-tick",x:f.left-6,y:G+4,textAnchor:"end",children:mi(V)})]},V)}),k&&(0,K.jsx)("text",{className:"hb-motion-axis-name",x:f.left,y:f.top-7,"aria-hidden":"true",children:k}),M.map(V=>(0,K.jsx)("text",{className:"hb-motion-tick",x:v(V,0).x,y:f.bottom+16,textAnchor:"middle","aria-hidden":"true",children:l[V].label},V)),(0,K.jsx)("line",{className:"hb-motion-nowline",x1:X,x2:X,y1:f.top,y2:f.bottom,"aria-hidden":"true"}),W.map(V=>(0,K.jsxs)("g",{style:{opacity:d(V.i)},"aria-hidden":"true",children:[V.runs.map((G,U)=>{if(G.length===1)return(0,K.jsx)("circle",{cx:G[0].x,cy:G[0].y,r:2,style:{fill:eo(V.i)}},U);let J=G.map(Y=>`${Y.x.toFixed(1)},${Y.y.toFixed(1)}`).join(" ");return(0,K.jsx)("polyline",{className:"hb-motion-line",points:J,style:{stroke:eo(V.i)}},U)}),V.head&&(0,K.jsx)("circle",{className:"hb-motion-head",cx:v(V.head.at,0).x,cy:v(0,V.head.value).y,r:4.5,style:{fill:eo(V.i),opacity:V.head.shown}})]},V.i)),(0,K.jsx)("rect",{className:"hb-motion-hit",x:f.left,width:f.right-f.left,y:f.top,height:f.bottom-f.top,onClick:Me,"aria-hidden":"true"})]})]})}function _9({block:e,moment:t,now:n}){let r=(0,ut.useRef)(null),a=Ht(r),{items:o,frames:i,unit:l}=e,{picked:s,toggle:c,seen:u}=hy(o.length),{from:d,to:h,share:p}=El(t,i.length),b=B5(i[d].values,i[h].values,p),x=O5(b),y=Math.min(a,Math.round(Jp(a,170,240,.62)*O9((0,ut.useContext)(No),.88))),f=y/2,g=y/2-2,m=g*.64,v=0,w=x.map((ee,W)=>{let D=v;return v+=ee,{i:W,path:Vp(f,f,g,m,D,v)}}),k=ee=>`${Math.round(ee*100)}%`,T=Cl(t,i.length),N=x.map((ee,W)=>i[T].values[W]===null&&Math.round(ee*100)===0?"":k(ee)),C=i.flatMap(ee=>ee.values.filter(W=>W!==null)),A=zi(C),H=He(yr(tc(b),A),l),I="";s!==null&&(I=He(yr(b[s],A),l),N[s]===""&&(I="\u2013"));let M=tc(b)<=0,X=o.map((ee,W)=>`${ee} ${k(x[W])}`).join(", ");return M&&(X="nothing to show"),(0,K.jsxs)("div",{className:"hb-motion-donut",ref:r,children:[(0,K.jsx)(dy,{names:o,values:N,widest:4,picked:s,seen:u,onPick:c}),(0,K.jsxs)("div",{className:"hb-motion-ring",style:{width:y,height:y},children:[(0,K.jsxs)("svg",{width:y,height:y,viewBox:`0 0 ${y} ${y}`,role:"img","aria-label":`${n}: ${X}. All together ${H}`,children:[M&&(0,K.jsx)("circle",{className:"hb-motion-track",cx:f,cy:f,r:(g+m)/2,strokeWidth:g-m,"aria-hidden":"true"}),w.map(ee=>ee.path&&(0,K.jsx)("path",{className:"hb-motion-slice",d:ee.path,style:{fill:eo(ee.i),opacity:u(ee.i)},onClick:()=>c(ee.i)},ee.i))]}),(0,K.jsxs)("div",{className:"hb-motion-hub","aria-hidden":"true",children:[(0,K.jsx)("span",{className:"hb-motion-hub-now",children:n}),s===null&&(0,K.jsx)("span",{className:"hb-motion-hub-whole",children:H}),s!==null&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsx)("span",{className:"hb-motion-hub-picked",children:I}),(0,K.jsx)("span",{className:"hb-motion-hub-name",children:o[s]})]})]})]})]})}function D9({block:e,moment:t,now:n,onSeek:r}){let a=(0,ut.useRef)(null),o=Ht(a),{items:i,frames:l,unit:s}=e,{picked:c,toggle:u,seen:d}=hy(i.length),h=l.length,p=Jp(o,200,300,.56),b=l.flatMap(oe=>oe.values.filter(je=>je!==null)),x=zi(b),y=Math.max(1e-9,...l.map(oe=>tc(oe.values))),f=Mn(0,y,4),g=f[f.length-1],m={left:46,right:o-12,top:24,bottom:p-26},v=(m.right-m.left)/h,w=Math.max(4,Math.min(46,v*.68)),k=oe=>m.left+v*(oe+.5),T=oe=>Rn(m.bottom,m.top,oe/g),N=s,C;Zp(s)&&(N=void 0,C=s);let A=oe=>He(yr(oe,x),N),H=Math.max(1,...b.map(oe=>A(oe).length)),I=_5(t,h),M=Cl(t,h),X=l[M].values.map(oe=>oe===null?"":A(oe)),ee=I5(),W=Math.max(...l.map(oe=>Ft(oe.label,ee))),D=Math.floor((m.right-m.left)/(W+10)),re=uy(h,D),Me=tc(l[M].values),V=i.map((oe,je)=>`${oe} ${He(yr(l[M].values[je]??0,x),s)}`).join(", "),[G,U]=(0,ut.useState)(null),J=ly(G,t);(0,ut.useEffect)(()=>{G!==null&&ly(G,t)===null&&U(null)},[G,t]);function Y(oe){if(J===oe){U(null);return}let je=Cl(t,h);oe>je&&(je=oe),r(je),U({frame:oe,when:je})}let ge=null;if(J!==null&&J<h){let oe=[];for(let dt=0;dt<i.length;dt++){let Na=l[J].values[dt];Na!==null&&oe.push({colour:eo(dt),name:i[dt],value:He(yr(Na,x),s)})}let je=tc(l[J].values);ge={x:k(J),y:T(je),title:l[J].label,rows:oe},oe.length>1&&(ge.note=`All together ${He(yr(je,x),s)}`)}return(0,K.jsxs)("div",{className:"hb-motion-stack",ref:a,children:[(0,K.jsx)(dy,{names:i,values:X,widest:H,picked:c,seen:d,onPick:u}),(0,K.jsxs)("div",{className:"hb-motion-plot",children:[(0,K.jsx)(pr,{tip:ge}),(0,K.jsxs)("svg",{width:o,height:p,viewBox:`0 0 ${o} ${p}`,role:"img","aria-label":`${n}: ${V}. All together ${He(yr(Me,x),s)}`,children:[(0,K.jsx)("text",{className:"hb-motion-stamp",x:m.right-4,y:m.top+Math.min(72,p*.3)*.74,textAnchor:"end",fontSize:Math.min(72,p*.3),"aria-hidden":"true",children:n}),f.map(oe=>(0,K.jsxs)("g",{"aria-hidden":"true",children:[(0,K.jsx)("line",{className:oe===0?"hb-motion-axis":"hb-motion-grid",x1:m.left,x2:m.right,y1:T(oe),y2:T(oe)}),(0,K.jsx)("text",{className:"hb-motion-tick",x:m.left-6,y:T(oe)+4,textAnchor:"end",children:mi(oe)})]},oe)),C&&(0,K.jsx)("text",{className:"hb-motion-axis-name",x:m.left,y:m.top-10,"aria-hidden":"true",children:C}),re.map(oe=>(0,K.jsx)("text",{className:"hb-motion-tick",x:k(oe),y:m.bottom+16,textAnchor:"middle","aria-hidden":"true",children:l[oe].label},oe)),l.map((oe,je)=>{let dt=I[je];return dt<=0?null:(0,K.jsx)("g",{"aria-hidden":"true",children:L5(oe.values).map((Na,Li)=>{let _i=T(Na.to*dt),$l=T(Na.from*dt);return $l-_i<=0?null:(0,K.jsx)("rect",{className:"hb-motion-piece",x:k(je)-w/2,width:w,y:_i,height:$l-_i,style:{fill:eo(Li),opacity:d(Li)}},Li)})},je)}),I[M]>0&&(0,K.jsx)("text",{className:"hb-motion-total",x:k(M),y:T(Me*I[M])-6,textAnchor:"middle","aria-hidden":"true",children:mi(yr(Me,x))}),l.map((oe,je)=>(0,K.jsx)("rect",{className:"hb-motion-hit",x:m.left+v*je,width:v,y:m.top,height:m.bottom-m.top,onClick:()=>Y(je),"aria-hidden":"true"},je))]})]})]})}function Qp(e){return e.label&&e.unit?`${e.label} (${e.unit})`:e.label??e.unit??""}function Bu(e,t,n){let r=He(yr(t,n),e?.unit);return e?.label?`${e.label} ${r}`:r}function H9({block:e,moment:t,now:n,playing:r}){let a=(0,ut.useRef)(null),o=Ht(a),[i,l]=(0,ut.useState)(null),{items:s,frames:c,x:u,y:d,size:h}=e,p=Jp(o,220,340,.62),b=c.flatMap(U=>U.values.filter(J=>J!==null)),x=Wp(b.map(U=>U.x),u.log===!0),y=Wp(b.map(U=>U.y),!1),f=Math.max(0,...b.map(U=>U.size??0)),g=Math.max(12,Math.min(30,o/16)),m={left:46,right:o-12,top:14,bottom:p-34},v={left:m.left+g,right:m.right-g,top:m.top+g,bottom:m.bottom-g},w=U=>({cx:Rn(v.left,v.right,ec(x,U.x)),cy:Rn(v.bottom,v.top,ec(y,U.y))}),{from:k,to:T,share:N}=El(t,c.length),C=s.map((U,J)=>{let Y=C5(c[k].values[J],c[T].values[J],N,w);return Y?{name:U,i:J,...Y,r:E5(Y.size,f,g)}:null}).filter(U=>U!==null),A=s.map((U,J)=>Math.max(0,...c.map(Y=>Y.values[J]?.size??0))),H=[...C].sort((U,J)=>A[J.i]-A[U.i]||U.i-J.i),I=[],M=[...H].sort((U,J)=>+(J.i===i)-+(U.i===i));for(let U of M){let J=Ft(U.name,11),Y=U.cx+U.r+4,ge="start";if(Y+J>m.right&&(Y=U.cx-U.r-4-J,ge="end"),I.some(dt=>Math.abs(dt.y-U.cy)<15&&Y<dt.right+4&&dt.left<Y+J+4)&&U.i!==i)continue;let je=Y;ge==="end"&&(je=Y+J),I.push({i:U.i,x:je,y:U.cy,anchor:ge,left:Y,right:Y+J})}let X=C.find(U=>U.i===i),ee="";X&&(ee=[...c.slice(0,k+1).map(J=>J.values[X.i]).filter(J=>J!==null).map(J=>w(J)),{cx:X.cx,cy:X.cy}].map(J=>`${J.cx.toFixed(1)},${J.cy.toFixed(1)}`).join(" "));let W=zi(b.map(U=>U.x)),D=zi(b.map(U=>U.y)),re=zi(b.map(U=>U.size??0)),Me="Tap a bubble to follow it.";if(X){let U=[X.name,Bu(u,X.x,W),Bu(d,X.y,D)];X.size!==void 0&&U.push(Bu(h,X.size,re)),Me=U.join(" \xB7 ")}let V=U=>l(i===U?null:U),G=`${e.title??"Bubbles"}: ${s.length} items, ${Qp(d)} against ${Qp(u)}, at ${n}`;return(0,K.jsxs)("div",{className:"hb-motion-bubbles",ref:a,children:[(0,K.jsxs)("svg",{width:o,height:p,viewBox:`0 0 ${o} ${p}`,role:"group","aria-label":G,children:[(0,K.jsx)("text",{className:"hb-motion-stamp",x:m.right-8,y:m.bottom-12,textAnchor:"end",fontSize:Math.min(76,p*.3),"aria-hidden":"true",children:n}),y.ticks.map(U=>{let J=Rn(v.bottom,v.top,ec(y,U));return(0,K.jsxs)("g",{"aria-hidden":"true",children:[(0,K.jsx)("line",{className:"hb-motion-grid",x1:m.left,x2:m.right,y1:J,y2:J}),(0,K.jsx)("text",{className:"hb-motion-tick",x:m.left-6,y:J+4,textAnchor:"end",children:mi(U)})]},U)}),x.ticks.map(U=>{let J=Rn(v.left,v.right,ec(x,U));return(0,K.jsx)("text",{className:"hb-motion-tick",x:J,y:m.bottom+16,textAnchor:"middle","aria-hidden":"true",children:mi(U)},U)}),(0,K.jsx)("line",{className:"hb-motion-axis",x1:m.left,x2:m.right,y1:m.bottom,y2:m.bottom,"aria-hidden":"true"}),(0,K.jsx)("text",{className:"hb-motion-axis-name",x:m.left,y:m.top-2,"aria-hidden":"true",children:Qp(d)}),(0,K.jsx)("text",{className:"hb-motion-axis-name",x:m.right,y:p-4,textAnchor:"end","aria-hidden":"true",children:Qp(u)}),ee&&(0,K.jsx)("polyline",{className:"hb-motion-path",points:ee,style:{stroke:eo(X.i)},"aria-hidden":"true"}),H.map(U=>{let J=U.shown;return i!==null&&i!==U.i&&(J=U.shown*.3),(0,K.jsx)("circle",{className:"hb-motion-bubble",cx:U.cx,cy:U.cy,r:U.r,style:{fill:eo(U.i),opacity:J},role:"button",tabIndex:0,"aria-pressed":i===U.i,"aria-label":`${U.name}: ${Bu(u,U.x,W)}, ${Bu(d,U.y,D)}`,onClick:()=>V(U.i),onKeyDown:Y=>{Y.key!=="Enter"&&Y.key!==" "||(Y.preventDefault(),V(U.i))}},U.i)}),I.map(U=>{let J=C.find(ge=>ge.i===U.i),Y=J.shown;return i!==null&&i!==U.i&&(Y=J.shown*.4),(0,K.jsx)("text",{className:"hb-motion-label",x:U.x,y:U.y+4,textAnchor:U.anchor,style:{opacity:Y},"aria-hidden":"true",children:J.name},U.i)})]}),(0,K.jsx)("p",{className:"hb-motion-readout","aria-live":r?"off":"polite",children:Me})]})}function $9(e){return e==="race"||e==="lines"||e==="donut"||e==="stack"}var U5=2,j5=40;function I9(e){return e==="lines"?{fewest:1,most:8}:e==="donut"||e==="stack"?{fewest:2,most:8}:{fewest:2,most:12}}function U9(e){let t=O(e.kind,20);if(t)return t.toLowerCase();for(let n of ne([e.frames])??[])for(let r of ne([n?.values])??[]){if(Array.isArray(r))return"bubbles";if(Sa(r)!==null)return"race"}}function py(e){if(typeof e=="string")return B({label:O(e,30)});if(!e||typeof e!="object")return{};let t;return e.log===!0&&(t=!0),B({label:O(e.label,30),unit:O(e.unit,12),log:t})}function j9(e){let t=Sa(e);return t===null||t<0?null:t}function P9(e){return Sa(e)}function X9(e,t){if(!Array.isArray(e)||e.length<2)return null;let n=Sa(e[0]),r=Sa(e[1]);if(n===null||r===null||t&&n<=0)return null;if(e.length<3)return{x:n,y:r};let a=Sa(e[2]);return a===null||a<0?{x:n,y:r}:{x:n,y:r,size:a}}function P5(e,t){let n=U9(e);if(n!=="bubbles"&&!$9(n))return t.drop("motion needs kind: lines, race, bubbles, donut or stack");let a=(ne([e.items])??[]).map(b=>O(b,30)),{fewest:o,most:i}=I9(n);if(a.length<o||a.some(b=>!b))return t.drop(`motion needs items: ${o}-${i} names`);let l=F(a,i,t,"items"),s=py(e.x),c=n==="bubbles"&&s.log===!0,u=[],d=[];(ne([e.frames])??[]).forEach((b,x)=>{let y=t.at("frames").at(x),f=en(b?.label,16);if(!f){y.drop("a frame needs a label");return}let g=ne([b.values])??[];if(g.length<a.length){y.drop(`a frame needs ${a.length} values: one per item`);return}let m=g.slice(0,l.length);n==="lines"?u.push({label:f,values:m.map(P9)}):n!=="bubbles"?u.push({label:f,values:m.map(j9)}):d.push({label:f,values:m.map(v=>X9(v,c))})});let h=O(e.title,80);if(n!=="bubbles"){if(u.length<U5)return t.drop("motion needs at least 2 frames");let b=F(u,j5,t,"frames");return B({type:"motion",kind:n,title:h,unit:O(e.unit,12),items:l,frames:b})}if(d.length<U5)return t.drop("motion needs at least 2 frames");let p;return e.size!==void 0&&e.size!==null&&(p=py(e.size)),B({type:"motion",kind:"bubbles",title:h,x:s,y:py(e.y),size:p,items:l,frames:F(d,j5,t,"frames")})}var Bo=S(Q(),1);var Y9=new Set(["script","foreignobject","image","iframe","embed","object","audio","video","link","meta"]),F9=new Set(["animate","animatetransform","animatemotion","set"]),Y5="hb-ink",fy="http://www.w3.org/2000/svg";function q9(e){return/javascript\s*:/i.test(e)?!0:/url\(\s*['"]?\s*(?!#)/i.test(e)}function K9(e){return e.replace(/@import[^;]*;?/gi,"").replace(/url\(\s*['"]?\s*(?!#)[^)]*\)/gi,"none")}function G9(e){let t=(e??"").trim().split(/[\s,]+/).map(Number);if(t.length!==4||t.some(a=>!Number.isFinite(a)))return null;let[,,n,r]=t;return n<=0||r<=0?null:{width:n,height:r}}function V9(e){let t=e.search(/<svg[\s>/]/i);if(t<0)return e;let n=t+4;return`${e.slice(0,n)} xmlns="${fy}"${e.slice(n)}`}function X5(e){for(let t of Array.from(e.attributes)){let n=t.name.toLowerCase(),a=(n==="href"||n.endsWith(":href"))&&!t.value.trim().startsWith("#");(n.startsWith("on")||a||q9(t.value))&&e.removeAttribute(t.name)}}function ef(e,t=!1){if(typeof e!="string"||typeof DOMParser>"u"||!t&&Array.from(e).length>2e4)return null;let n=new DOMParser().parseFromString(e.trim(),"image/svg+xml");n.documentElement?.namespaceURI!==fy&&(n=new DOMParser().parseFromString(V9(e.trim()),"image/svg+xml"));let r=n.documentElement;if(!r||r.localName!=="svg"||n.getElementsByTagName("parsererror").length)return null;let a=G9(r.getAttribute("viewBox"));if(!a)return null;for(let o of Array.from(r.querySelectorAll("*"))){let i=o.localName.toLowerCase();if(Y9.has(i)||t&&F9.has(i)){o.remove();continue}X5(o),i==="style"&&(o.textContent=K9(o.textContent??""))}if(X5(r),r.removeAttribute("width"),r.removeAttribute("height"),r.setAttribute("color",Y5),r.getAttribute("font-family")||r.setAttribute("font-family","system-ui, -apple-system, sans-serif"),t){let o=n.createElementNS(fy,"style");o.textContent="* { animation: none !important; transition: none !important; }",r.appendChild(o)}return{svg:new XMLSerializer().serializeToString(r),...a}}function F5(e,t){return/^[a-z0-9#(),.%\s/-]+$/i.test(t)?e.replace(` color="${Y5}"`,` color="${t}"`):e}function q5(e){return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`}var Rl=S(E(),1);function K5({title:e,caption:t,svg:n,ratio:r}){let a=(0,Bo.useRef)(null),[o,i]=(0,Bo.useState)(""),[l,s]=(0,Bo.useState)(!1);(0,Bo.useLayoutEffect)(()=>{let d=a.current;if(!d)return;let h=()=>i(getComputedStyle(d).color);if(h(),typeof window.matchMedia!="function")return;let p=window.matchMedia("(prefers-color-scheme: dark)");return p.addEventListener("change",h),()=>p.removeEventListener("change",h)},[]);let c=(0,Bo.useMemo)(()=>{let d=n;return $t()&&(d=ef(n,!0)?.svg??n),q5(F5(d,o))},[n,o]);return(0,Rl.jsxs)("figure",{className:"hb-drawing",ref:a,onTransitionEnd:d=>{d.propertyName==="color"&&d.target===d.currentTarget&&i(getComputedStyle(d.currentTarget).color)},children:[e&&(0,Rl.jsx)("div",{className:"hb-card-title",children:e}),!l&&(0,Rl.jsx)("img",{className:"hb-drawing-picture",src:c,alt:t??e??"Drawing",style:{aspectRatio:String(r)},draggable:!1,onError:()=>s(!0)}),l&&(0,Rl.jsx)("p",{className:"hb-drawing-missing",children:"This drawing can't be shown on this page."}),t&&(0,Rl.jsx)("figcaption",{className:"hb-drawing-caption",children:t})]})}var Ut=S(Q(),1);var zl=null,Lu=null;function W9(e){let t=Math.floor(e.sampleRate*.34),n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),a=Math.max(1,Math.floor(e.sampleRate*.004)),o=.5,i=.5;for(let l=0;l<t;l++){let s=l%a/a;s===0&&(o=i,i=.25+.75*Math.random()**2);let c=l/t,u=Math.min(1,c/.2)*(1-c)**1.5*(o+(i-o)*s),d=0;c>.7&&(d=.4*Math.min(1,(c-.7)/.02)*(1-(c-.7)/(1-.7))**4),r[l]=(Math.random()*2-1)*(u+d)}return n}function Z9(){let e=navigator.userActivation;return e?e.isActive:!0}function Q9(){if(zl)return zl;let e=window.AudioContext??window.webkitAudioContext;if(!e)return null;let t=new e;zl={context:t,rustle:W9(t)};let n=()=>{document.visibilityState==="hidden"&&(document.removeEventListener("visibilitychange",n),zl=null,t.close().catch(()=>{}))};return document.addEventListener("visibilitychange",n),zl}function J9({context:e,rustle:t}){let n=e.createBufferSource();n.buffer=t;let r=e.createBiquadFilter();r.type="bandpass",r.Q.value=.6,r.frequency.setValueAtTime(1600,e.currentTime),r.frequency.linearRampToValueAtTime(3800,e.currentTime+.34*.7);let a=e.createGain();a.gain.value=.6,n.connect(r).connect(a).connect(e.destination),n.start()}function by(){if(Lu===null)return;if(performance.now()-Lu>300){Lu=null;return}if(!(zl!==null&&zl.context.state==="running")&&!Z9())return;let t=Q9();if(t){if(t.context.state==="running"){Lu=null,J9(t);return}t.context.resume().then(()=>{t.context.state==="running"&&by()}).catch(()=>{})}}function my(){try{if(typeof window>"u")return;Lu=performance.now(),by()}catch{}}function G5(){try{by()}catch{}}function xy(e,t){return t<=0||e<=0?0:Math.floor(e/t)}function V5(e,t,n){return Math.max(0,Math.round((e+1)*n/t)-1)}function W5(e,t,n){if(t<=0)return 0;let r=Math.round(e/t);return Math.max(0,Math.min(n-1,r))}var eH=.3;function Z5(e,t){let n=eH*(1-t)*(1-t);return{at:{x:e.spine+e.width*(1-t),y:e.height},along:{x:-Math.sin(n),y:Math.cos(n)}}}function Q5(e){return Math.atan2(-e.along.x,e.along.y)}function gy(e,t){return(t.x-e.at.x)*e.along.y-(t.y-e.at.y)*e.along.x}function J5(e,t){let n=t.x-e.at.x,r=t.y-e.at.y,a=n*e.along.x+r*e.along.y;return{x:e.at.x+2*a*e.along.x-n,y:e.at.y+2*a*e.along.y-r}}function yy(e,t,n){let r=-1;n&&(r=1);let a=[];return e.forEach((o,i)=>{let l=e[(i+1)%e.length],s=r*gy(t,o),c=r*gy(t,l);if(s>=0&&a.push(o),s>0&&c<0||s<0&&c>0){let u=s/(s-c);a.push({x:o.x+(l.x-o.x)*u,y:o.y+(l.y-o.y)*u})}}),a}function vy(e){let{x:t,y:n}=e.along,r=2*t*t-1,a=2*t*n,o=2*n*n-1,i=e.at.x-(r*e.at.x+a*e.at.y),l=e.at.y-(a*e.at.x+o*e.at.y);return[r,a,a,o,i,l]}function e6(e,t){let[n,r,a,o,i,l]=vy(e);return[-n,-r,a,o,i+n*2*t,l+r*2*t]}function t6(e,t){let n=0;for(let r of e)n=Math.max(n,gy(t,r));return n}function n6(e,t){return Math.abs(e)<10&&Math.abs(t)<10?"undecided":Math.abs(e)>Math.abs(t)?"sideways":"updown"}function r6(e,t){let n=(1-t)*6;return Math.max(0,Math.min(1,e/70,n))}function a6(e,t,n){return e?n:t?2*n:n}function o6(e,t){return t<=0?0:Math.max(0,Math.min(1,e/t))}function i6(e){return e>=80}function l6(e){return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2}function wy(e){return 1-Math.pow(1-e,3)}var Lo=S(Q(),1);var tH=["newspaper","cloth","cloth-green","cloth-blue","cloth-plum","magazine","plain"],c6=[{family:"newspaper",name:"Newspaper"},{family:"cloth",name:"Cloth book"},{family:"magazine",name:"Magazine"},{family:"plain",name:"Plain"}],u6=[{look:"cloth",name:"Red cloth"},{look:"cloth-green",name:"Green cloth"},{look:"cloth-blue",name:"Blue cloth"},{look:"cloth-plum",name:"Plum cloth"}],s6={news:"newspaper",newsprint:"newspaper",paper:"newspaper",book:"cloth","cloth-book":"cloth","cloth-red":"cloth",hardback:"cloth"};function tf(e){if(typeof e!="string")return;let t=e.trim().toLowerCase().replace(/[\s_]+/g,"-");if(tH.includes(t))return t;if(Object.hasOwn(s6,t))return s6[t]}function _u(e){return e.startsWith("cloth")?"cloth":e}function ky(e){let t=e.split(/\s+[—–]\s+/);return t.length===2&&t[0]&&t[1]?t:[e]}function h6(e){return e.split(/\s*·\s*/).filter(Boolean)}var nH={newspaper:[47,39,32,26],cloth:[40,34,29,25],magazine:[52,43,35,28],plain:[30]},rH={newspaper:.66,cloth:.54,magazine:.54,plain:.5},aH={newspaper:280,cloth:210,magazine:280,plain:280},oH=4;function d6(e,t){let n=_u(t),r=nH[n],a=Math.max(...e.split(/\s+/).map(o=>o.length));for(let o of r){let i=Math.floor(aH[n]/(o*rH[n]));if(a<=i&&iH(e,i)<=oH)return o}return r[r.length-1]}function iH(e,t){let n=1,r=0;for(let a of e.split(/\s+/))r>0&&r+1+a.length>t?(n+=1,r=a.length):r+=a.length+(r>0?1:0);return n}var p6=300;var Dr=S(E(),1);function f6({look:e,pick:t}){let[n,r]=(0,Lo.useState)(!1),a=(0,Lo.useRef)(null),o=(0,Lo.useRef)(null),i=(0,Lo.useId)(),l=_u(e);(0,Lo.useEffect)(()=>{if(!n)return;let c=u=>{a.current?.contains(u.target)||r(!1)};return document.addEventListener("pointerdown",c),()=>document.removeEventListener("pointerdown",c)},[n]);function s(c){c.key!=="Escape"||!n||(c.preventDefault(),c.stopPropagation(),r(!1),o.current?.focus())}return(0,Dr.jsxs)("div",{className:"hb-notes-looks",ref:a,onKeyDown:s,children:[(0,Dr.jsxs)("button",{type:"button",className:"hb-notes-look-button",ref:o,"aria-expanded":n,"aria-controls":i,onClick:()=>r(!n),children:[(0,Dr.jsxs)("svg",{width:"15",height:"15",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8","aria-hidden":"true",children:[(0,Dr.jsx)("circle",{cx:"12",cy:"12",r:"9"}),(0,Dr.jsx)("path",{d:"M12 3a9 9 0 0 1 0 18z",fill:"currentColor"})]}),"Look"]}),n&&(0,Dr.jsxs)("div",{className:"hb-notes-look-row",id:i,role:"group","aria-label":"Look of this note",children:[(0,Dr.jsx)("div",{className:"hb-notes-look-choices",children:c6.map(c=>(0,Dr.jsxs)("button",{type:"button",className:"hb-notes-look-choice","aria-pressed":c.family===l,onClick:()=>{c.family!==l&&t(c.family)},children:[(0,Dr.jsx)("span",{className:"hb-notes-look-swatch","data-swatch":c.family,"aria-hidden":"true",children:"Aa"}),c.name]},c.family))}),l==="cloth"&&(0,Dr.jsx)("div",{className:"hb-notes-look-cloths",children:u6.map(c=>(0,Dr.jsx)("button",{type:"button",className:"hb-notes-look-cloth","data-swatch":c.look,"aria-label":c.name,"aria-pressed":c.look===e,onClick:()=>t(c.look)},c.look))})]})]})}var nc=S(E(),1),lH=/\*\*(.+?)\*\*|(?<![*\w])\*(?!\s)([^*\n]+?)(?<!\s)\*(?![*\w])/g;function Du({text:e}){let t=[],n=0;for(let r of e.matchAll(lH)){r.index>n&&t.push(e.slice(n,r.index));let a=r[1];a!==void 0?t.push((0,nc.jsx)("strong",{children:a},r.index)):t.push((0,nc.jsx)("em",{children:r[2]},r.index)),n=r.index+r[0].length}return n<e.length&&t.push(e.slice(n)),(0,nc.jsx)(nc.Fragment,{children:t})}function _o(e){let t=getComputedStyle(e),n=parseFloat(t.width),r=parseFloat(t.height);return Number.isFinite(n)||(n=e.clientWidth),Number.isFinite(r)||(r=e.clientHeight),{width:n,height:r}}function sH(e){let t=[];return Array.from(e.querySelectorAll("*")).forEach((n,r)=>{let a=null;n instanceof HTMLCanvasElement&&(a=n),(n.scrollTop!==0||n.scrollLeft!==0||a)&&t.push({index:r,top:n.scrollTop,left:n.scrollLeft,canvas:a})}),t}function cH(e,t){if(!t.length)return;let n=e.querySelectorAll("*");for(let{index:r,top:a,left:o,canvas:i}of t){let l=n[r];l&&(l.scrollTop=a,l.scrollLeft=o,i&&l instanceof HTMLCanvasElement&&i.width>0&&i.height>0&&l.getContext("2d")?.drawImage(i,0,0))}}function Sy(e,t,n,r,a){let o=document.createElement("div");o.className="hb-notes-leaf";let i=document.createElement("div");i.className="hb-notes-leaf-page",i.style.width=`${r.width}px`,i.style.height=`${r.height}px`;for(let l of Array.from(e.children))i.appendChild(l.cloneNode(!0));for(let l of i.querySelectorAll("iframe, video"))l.replaceWith(document.createElement("span"));return o.appendChild(i),t.appendChild(o),i.scrollLeft=n*r.width,cH(i,a),o}function Ol(e){let t=document.createElement("div");return t.className=e,t}function Ty(e,t){if(t.length<3){e.style.visibility="hidden";return}let n=t.map(r=>`${r.x.toFixed(2)}px ${r.y.toFixed(2)}px`).join(", ");e.style.visibility="visible",e.style.clipPath=`polygon(${n})`,e.style.setProperty("-webkit-clip-path",`polygon(${n})`)}function b6(e,t){e.style.transform=`matrix(${t.map(n=>n.toFixed(5)).join(", ")})`}function m6(e,t,n,r,a){e.style.width=`${r.toFixed(2)}px`,e.style.height=`${a}px`;let o=Q5(t).toFixed(5);e.style.transform=`translate(${t.at.x.toFixed(2)}px, ${t.at.y.toFixed(2)}px) rotate(${o}rad) translate(${n.toFixed(2)}px, ${-a/2}px)`}function g6(e,t,n,r,a){let o=_o(e),i=sH(e),l=r>n,s=Math.min(n,r),c=Math.max(n,r),u={spine:0,width:o.width,height:o.height};a&&(u={spine:o.width/2,width:o.width/2,height:o.height});let d=[{x:0,y:0},{x:o.width,y:0},{x:o.width,y:o.height},{x:0,y:o.height}],h=2*(o.width+o.height),p=Ol("hb-notes-turn");t.appendChild(p);let b=Ol("hb-notes-turn-part"),x=Ol("hb-notes-turn-band hb-notes-turn-cast");b.appendChild(x),p.appendChild(b);let y=Sy(e,p,s,o,i);a&&p.appendChild(Ol("hb-notes-turn-spine"));let f=Ol("hb-notes-flap-lift"),g=Ol("hb-notes-flap");f.appendChild(g),p.appendChild(f);let m;a?m=Sy(e,g,c,o,i):(m=Sy(e,g,s,o,i),m.classList.add("hb-notes-leaf-through")),m.classList.add("hb-notes-leaf-back");let v=Ol("hb-notes-turn-band hb-notes-turn-curl");g.appendChild(v);function w(T){let N=T;l||(N=1-T);let C=Z5(u,N),A=yy(d,C,!0),H=t6(A,C);Ty(y,yy(d,C,!1)),Ty(b,A),Ty(g,A.map(I=>J5(C,I))),a?b6(m,e6(C,u.spine)):b6(m,vy(C)),m6(v,C,-H,H,h),m6(x,C,0,Math.min(70,8+H*.5),h),p.style.setProperty("--hb-notes-lift",r6(H,N).toFixed(3))}function k(){p.remove()}return w(0),{set:w,end:k}}var te=S(E(),1),x6=760,uH=260,hH=180;function Ey(e,t,n){let r=t.getClientRects();if(!r.length)return null;let a=r[0];return n==="last"&&(a=r[r.length-1]),a.left-e.getBoundingClientRect().left+e.scrollLeft}function dH(e){let t=e.querySelectorAll(".hb-notes-section"),n=t[t.length-1];if(!n)return 1;let r=Ey(e,n,"last");return r===null?1:xy(r,_o(e).width)+1}function pH(e){let t=_o(e).width/(My(e)?2:1);if(!(t>0))return[];let n=[];return e.querySelectorAll(".hb-notes-heading").forEach(r=>{let a=Ey(e,r,"first");a!==null&&n.push(Math.floor(a/t))}),n}function Ny(e,t){if(e?.closest("input, select, textarea, video"))return!0;let n=e;for(;n&&n!==t;){if(/(auto|scroll)/.test(getComputedStyle(n).overflowX)&&n.scrollWidth>n.clientWidth+1)return!0;n=n.parentElement}return!1}function My(e){return getComputedStyle(e).getPropertyValue("--hb-notes-columns").trim()==="2"}function w6({title:e,intro:t,by:n,cover:r,look:a,sections:o,draw:i,keptLook:l,onLook:s,startPage:c,onPage:u}){let[d,h]=Dn({door:"identity",field:".look",initial:()=>null,revive:j=>tf(j)??null,stored:j=>j}),p=l??d??a??"plain",b=_u(p),[x,y]=(0,Ut.useState)(!1),f=b==="newspaper"&&!r&&!x&&t!==void 0&&t.length<=p6,g=b==="magazine"&&!r&&!x,m=(0,Ut.useRef)(null),[v,w]=(0,Ut.useState)([]),k=(0,Ut.useRef)(null),T=(0,Ut.useRef)(null),N=(0,Ut.useRef)(null),[C,A]=(0,Ut.useState)(1),[H,I]=(0,Ut.useState)(0),M=(0,Ut.useRef)(null),X=(0,Ut.useRef)(null),ee=Math.min(H,C-1),W=(0,Ut.useRef)({shown:ee,pages:C}),D=(0,Ut.useRef)(c??null);function re(j){W.current.shown=j,I(j);let Z=document.activeElement?.closest('.hb-video[data-playing="true"]');Z&&T.current?.contains(Z)&&T.current.focus({preventScroll:!0}),D.current===null&&u?.(j)}function Me(j){let Z=T.current;Z&&(Z.scrollLeft=j*_o(Z).width)}(0,Ut.useLayoutEffect)(()=>{let j=T.current;if(!j)return;let Z=()=>{let ke=m.current;ke&&!x&&ke.scrollHeight>ke.clientHeight+1&&(k.current=ge(),y(!0));let rn=pH(j);w(Hi=>Hi.join()===rn.join()?Hi:rn);let Yn=dH(j);if(W.current.pages=Yn,A(Yn),M.current)return;let ro=Math.min(D.current??W.current.shown,Yn-1);ro!==W.current.shown&&re(ro),Me(ro)};if(k.current!==null){let ke=Y(k.current);k.current=null,ke!==null&&ke!==W.current.shown&&re(ke)}if(Z(),I(W.current.shown),typeof ResizeObserver>"u")return;let we=new ResizeObserver(Z);return we.observe(j),j.querySelectorAll(".hb-notes-front, .hb-notes-cover, .hb-notes-section").forEach(ke=>we.observe(ke)),()=>we.disconnect()},[o.length,p,x]);function V(){let j=M.current;if(j)if(cancelAnimationFrame(j.frame),j.turn.end(),M.current=null,j.heading===1){let Z=Math.min(j.to,W.current.pages-1);Me(Z),re(Z)}else Me(j.from)}function G(j,Z){let we=T.current,ke=N.current;if(!we||!ke||M.current)return null;Me(Math.max(j,Z));let Yn={turn:g6(we,ke,j,Z,My(we)),from:j,to:Z,progress:0,heading:1,frame:0};return M.current=Yn,Yn}function U(j,Z,we,ke){j.heading=Z;let rn=performance.now(),Yn=j.progress,ro=Hi=>{if(M.current!==j)return;let Ku=Math.min(1,(Hi-rn)/we);j.progress=Yn+(Z-Yn)*ke(Ku),j.turn.set(j.progress),Ku>=1?V():j.frame=requestAnimationFrame(ro)};j.frame=requestAnimationFrame(ro)}function J(j){V();let Z=Math.max(0,Math.min(W.current.pages-1,j)),we=W.current.shown;if(Z===we)return;D.current=null;let ke=T.current;if(my(),$t()||!ke||_o(ke).width===0){Me(Z),re(Z);return}let rn=G(we,Z);rn&&U(rn,1,x6,l6)}function Y(j){let Z=T.current,we=Z?.querySelectorAll(".hb-notes-heading")[j];if(!Z||!we)return null;let ke=Ey(Z,we,"first");return ke===null?null:xy(ke,_o(Z).width)}function ge(){let j=null;return o.forEach((Z,we)=>{let ke=Y(we);ke!==null&&ke<=W.current.shown&&(j=we)}),j}function oe(j){V(),D.current=null,k.current=ge(),y(!1),s?s(j):h(j)}function je(j){let Z=T.current,we=Y(j);!Z||we===null||(J(we),Z.focus({preventScroll:!0}))}function dt(j){V(),J(W.current.shown+j)}function Na(){let j=T.current;if(!j||M.current)return;let Z=_o(j).width,we=W5(j.scrollLeft,Z,W.current.pages);Math.abs(j.scrollLeft-we*Z)>1&&Me(we),we!==W.current.shown&&(D.current=null,re(we))}function Li(j){if(j.defaultPrevented)return;let Z=j.target;if(!Kp(Z)&&!(T.current&&Ny(Z,T.current))){if(j.key==="ArrowRight"||j.key==="PageDown")dt(1);else if(j.key==="ArrowLeft"||j.key==="PageUp")dt(-1);else return;j.preventDefault()}}function _i(j){j.pointerType==="mouse"||!j.isPrimary||!T.current||Ny(j.target,T.current)||(X.current={id:j.pointerId,x:j.clientX,y:j.clientY,forward:!0,dragging:!1,reach:0,dragged:0})}function $l(j){if($t())return!1;V();let Z=W.current.shown-1;if(j.forward&&(Z=W.current.shown+1),Z<0||Z>W.current.pages-1)return!1;D.current=null;let we=G(W.current.shown,Z);if(!we)return!1;we.heading=0;let ke=T.current;return ke&&(j.reach=a6(My(ke),j.forward,_o(ke).width)),!0}function Di(j){let Z=X.current,we=T.current;if(!Z||!we||Z.id!==j.pointerId)return;let ke=j.clientX-Z.x;if(!Z.dragging){let Yn=n6(ke,j.clientY-Z.y);if(Yn==="undecided")return;if(Z.forward=ke<0,Yn==="updown"||!$l(Z)){X.current=null;return}Z.dragging=!0;try{we.setPointerCapture(j.pointerId)}catch{}}let rn=M.current;rn&&(Z.dragged=ke,Z.forward&&(Z.dragged=-ke),rn.progress=o6(Z.dragged,Z.reach),rn.turn.set(rn.progress))}function qu(j){let Z=X.current;if(!Z||Z.id!==j.pointerId)return;X.current=null;let we=M.current;if(!Z.dragging||!we)return;j.type==="pointerup"&&i6(Z.dragged)?(my(),U(we,1,x6*(1-we.progress)*.8+120,wy)):U(we,0,uH,wy)}return(0,Ut.useEffect)(()=>{let j=T.current;if(!j)return;let Z=0,we=ke=>{if(Math.abs(ke.deltaX)<=Math.abs(ke.deltaY)||Ny(ke.target,j))return;ke.preventDefault();let rn=ke.timeStamp-Z>hH;Z=ke.timeStamp,rn&&(ke.deltaX>0?dt(1):dt(-1))};return j.addEventListener("wheel",we,{passive:!1}),()=>j.removeEventListener("wheel",we)},[]),(0,Ut.useEffect)(()=>()=>{let j=M.current;j&&(cancelAnimationFrame(j.frame),j.turn.end(),M.current=null)},[]),(0,te.jsxs)("article",{className:"hb-card hb-notes","data-at":ee,"data-look":p,"data-paper":b==="plain"?void 0:b,style:{"--hb-notes-head":d6(e,p)},onKeyDown:Li,children:[(0,te.jsxs)("div",{className:"hb-notes-book",ref:T,tabIndex:0,role:"group","aria-label":e,onScroll:Na,onPointerDown:_i,onPointerMove:Di,onPointerUp:qu,onPointerCancel:qu,onTouchEnd:G5,children:[(0,te.jsx)(fH,{family:b,chapters:o.length,starts:v,tiles:g}),(0,te.jsxs)("div",{className:"hb-notes-flow",children:[(0,te.jsxs)("div",{className:"hb-notes-front",ref:m,children:[r&&(0,te.jsx)("div",{className:"hb-notes-front-picture",children:i([r])}),(0,te.jsx)("p",{className:"hb-notes-front-title","aria-hidden":"true",children:e}),(0,te.jsx)("span",{className:"hb-notes-front-line","data-chapters":`${o.length} chapters`,"aria-hidden":"true"}),n&&(0,te.jsx)("p",{className:"hb-notes-front-by",children:(0,te.jsx)(bH,{by:n})}),f&&(0,te.jsx)("p",{className:"hb-notes-lead",children:(0,te.jsx)(Du,{text:t})}),g&&(0,te.jsx)("div",{className:"hb-notes-tiles",children:o.map((j,Z)=>(0,te.jsx)("button",{type:"button",className:"hb-notes-tile","data-number":Z+1,onClick:()=>je(Z),children:(0,te.jsx)("span",{children:ky(j.title).at(-1)})},Z))})]}),(0,te.jsxs)("header",{className:"hb-notes-cover",children:[(0,te.jsx)("h2",{className:"hb-notes-title",children:e}),t&&!f&&(0,te.jsx)("p",{className:"hb-notes-intro",children:(0,te.jsx)(Du,{text:t})}),(0,te.jsx)("ol",{className:"hb-notes-contents",children:o.map((j,Z)=>(0,te.jsx)("li",{children:(0,te.jsxs)("button",{type:"button",className:"hb-notes-entry",onClick:()=>je(Z),children:[(0,te.jsx)("span",{className:"hb-notes-number","aria-hidden":"true",children:Z+1}),(0,te.jsx)("span",{children:(0,te.jsx)(k6,{title:j.title})})]})},Z))})]}),(0,te.jsx)(Yp.Provider,{value:ee,children:o.map((j,Z)=>(0,te.jsx)(mH,{section:j,number:Z+1,draw:i},Z))})]}),(0,te.jsx)("div",{className:"hb-notes-room",style:{width:`${C*100}%`},"aria-hidden":"true"})]}),(0,te.jsx)("div",{className:"hb-notes-leaves",ref:N,"aria-hidden":"true",inert:!0}),(0,te.jsxs)("span",{className:"hb-notes-live","aria-live":"polite",children:["Page ",ee+1]}),(0,te.jsxs)("div",{className:"hb-notes-nav",children:[(0,te.jsxs)("span",{className:"hb-notes-count","aria-hidden":"true",children:[ee+1," of ",C]}),(0,te.jsx)(f6,{look:p,pick:oe}),(0,te.jsx)("button",{type:"button",className:"hb-notes-arrow","aria-label":"Previous page",disabled:ee===0,onClick:()=>dt(-1),children:(0,te.jsx)(y6,{back:!0})}),(0,te.jsx)("button",{type:"button",className:"hb-notes-arrow","aria-label":"Next page",disabled:ee===C-1,onClick:()=>dt(1),children:(0,te.jsx)(y6,{})})]})]})}function fH({family:e,chapters:t,starts:n,tiles:r}){if(e==="cloth")return(0,te.jsx)("div",{className:"hb-notes-edge hb-notes-edge-cover","aria-hidden":"true"});if(e!=="magazine")return null;let a=Ay(t),o=t%2===0?Ay(t-1):a;return(0,te.jsxs)(te.Fragment,{children:[r&&(0,te.jsx)("div",{className:"hb-notes-edge hb-notes-edge-foot","aria-hidden":"true",style:{background:`linear-gradient(to right, ${o} 50%, ${a} 50%)`}}),n.map((i,l)=>(0,te.jsx)("div",{className:"hb-notes-edge hb-notes-edge-head","aria-hidden":"true",style:{"--hb-notes-column":i,background:Ay(l+1)}},l))]})}function Ay(e){return`var(--hb-notes-band-${(e-1)%6+1})`}function k6({title:e}){let t=ky(e);return t.length<2?(0,te.jsx)(te.Fragment,{children:e}):(0,te.jsxs)(te.Fragment,{children:[t[0],(0,te.jsx)("span",{className:"hb-notes-between",children:" \u2014 "}),(0,te.jsx)("span",{className:"hb-notes-second",children:t[1]})]})}function bH({by:e}){return h6(e).map((t,n)=>(0,te.jsxs)("span",{className:"hb-notes-piece",children:[n>0&&(0,te.jsx)("span",{className:"hb-notes-between",children:" \xB7 "}),t]},n))}function y6({back:e=!1}){let t="m9 5 7 7-7 7";return e&&(t="m15 5-7 7 7 7"),(0,te.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,te.jsx)("path",{d:t})})}function v6(e){return e.type==="image"||e.type==="motion"}function mH({section:e,number:t,draw:n}){let r=e.figures??[],a=r.filter(v6),o=r.filter(l=>!v6(l)),i=e.paragraphs.length;return(0,te.jsxs)("section",{className:"hb-notes-section",children:[(0,te.jsxs)("h3",{className:"hb-notes-heading","data-number":t,children:[(0,te.jsx)("span",{className:"hb-notes-number","aria-hidden":"true",children:t}),(0,te.jsx)("span",{className:"hb-notes-heading-title",children:(0,te.jsx)(k6,{title:e.title})})]}),e.paragraphs.map((l,s)=>(0,te.jsxs)(Ut.Fragment,{children:[(0,te.jsx)("p",{className:"hb-notes-text",children:(0,te.jsx)(Du,{text:l})}),o.map((c,u)=>V5(u,o.length,i)===s&&(0,te.jsx)("div",{className:"hb-notes-figure","data-kind":c.type,children:n([c])},u))]},s)),e.rule&&(0,te.jsxs)("p",{className:"hb-notes-rule",children:[(0,te.jsx)("span",{className:"hb-notes-rule-name",children:"Remember"}),(0,te.jsx)("span",{className:"hb-notes-rule-text",children:(0,te.jsx)(Du,{text:e.rule})})]}),a.map((l,s)=>(0,te.jsx)("div",{className:"hb-notes-figure hb-notes-plate","data-kind":l.type,children:n([l])},s))]})}var gH=90,xH=700,yH=50,vH=80,wH=1400,kH=260,SH=2,TH=8,Cy=6,NH=3,AH={ldquo:"\u201C",rdquo:"\u201D",lsquo:"\u2018",rsquo:"\u2019",quot:'"',apos:"'",mdash:"\u2014",ndash:"\u2013",hellip:"\u2026",nbsp:" ",amp:"&",deg:"\xB0",times:"\xD7"};function Ry(e){return e.replace(/&([a-z]+);/g,(t,n)=>AH[n]??t)}function MH(e){let t=[];for(let[n,r]of e.entries()){let a=/^(\d+)[.):]\s+(\S.*)$/.exec(r);if(!a||Number(a[1])!==n+1)return e;t.push(a[2])}return t}function EH(e){let t=e.split(/\n\s*\n/),n=[];for(let a of t){let o=a.replace(/\s+/g," ").trim();o&&n.push(o)}if(n.length<=Cy)return n;let r=n.slice(0,Cy-1);return r.push(n.slice(Cy-1).join(" ")),r}function S6(e,t){let n=Ry(e),r=Dt(n,t),a=r.split("**").length-1;if(r===n||a%2===0)return r;let o=r.lastIndexOf("**");return r.slice(0,o)+r.slice(o+2)}function T6(e,t){let n=ga(e,1/0);if(n!==void 0)return Dt(Ry(n),t)}function CH(e){let t=Ye([e],kH);return t===void 0?void 0:Ry(t)}function N6(e){if(e.type==="story"||e.type==="notes")return!0;let t=e.children;return Array.isArray(t)?t.some(n=>N6(n)):!1}function RH(e,t,n,r){let a=ne([e.children,e.blocks])??[];!a.length&&e.figure&&typeof e.figure=="object"&&(a=[e.figure]);let o=[];if(a.forEach((i,l)=>{let s=t.at("children").at(l);for(let c of r(i,s,n+1))N6(c)?s.drop("a figure can't be a story or notes"):o.push(c)}),!!o.length)return F(o,NH,t,"children")}var zH=["image","drawing"];function OH(e,t,n,r){if(!e.cover||typeof e.cover!="object"||Array.isArray(e.cover))return;let a=t.at("cover");for(let o of r(e.cover,a,n+1)){if(zH.includes(o.type))return o;a.drop("a cover is an image or a drawing")}}function A6(e,t,n,r){let a=T6([e.title,e.heading],gH);if(!a)return t.drop("notes needs a title");let o=[];if((ne([e.sections,e.items])??[]).forEach((h,p)=>{let b=t.at("sections").at(p),x=T6([h?.title,h?.heading],vH);if(!x){b.drop("a section needs a title");return}let y=R([h.text,h.body],1/0),f=[];if(y&&(f=EH(S6(y,wH))),!f.length){b.drop("a section needs text");return}o.push(B({title:x,paragraphs:f,rule:CH(h.rule),figures:RH(h,b,n,r)}))}),o.length<SH)return t.drop("notes needs at least 2 sections");let i=MH(o.map(h=>h.title));o.forEach((h,p)=>{h.title=i[p]});let l=R([e.intro,e.lead],1/0),s;l&&(s=S6(l.replace(/\s+/g," "),xH));let c=Ye([e.by,e.author],yH),u=OH(e,t,n,r),d=tf(e.look);return e.look&&!d&&t.at("look").drop("no such look; left plain"),B({type:"notes",title:a,intro:s,by:c,cover:u,look:d,sections:F(o,TH,t,"sections")})}function M6(e,t){let n=R([e.svg,e.code,e.source],1/0);if(!n)return t.drop("drawing needs svg");let r=ef(n);if(!r)return t.drop("drawing needs one well-formed <svg> with a viewBox, of at most 20000 characters");let a=O(e.caption,2e3),o;return a&&(o=Dt(a,240)),B({type:"drawing",title:O(e.title,80),caption:o,svg:r.svg,ratio:r.width/r.height})}var Nt=S(Q(),1);var E6={youtube:"YouTube",vimeo:"Vimeo",file:"the video"},BH=/^[A-Za-z0-9_-]{11}$/,LH=["youtube.com","m.youtube.com","music.youtube.com","youtube-nocookie.com"],_H=["embed","shorts","live","v"],DH=/\.(mp4|m4v|webm|mov|ogv)$/i;function HH(e){let t=/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(e??"");if(!t||!t[0])return;let n=Number(t[1]??0)*3600+Number(t[2]??0)*60+Number(t[3]??0);return n>0?n:void 0}function C6(e){if(typeof e!="string")return null;let t;try{t=new URL(e.trim())}catch{return null}if(t.protocol!=="https:")return null;let n=t.hostname.toLowerCase().replace(/^www\./,""),r=t.pathname.split("/").filter(Boolean),a=HH(t.searchParams.get("t")??t.searchParams.get("start")),o=a===void 0?{}:{start:a};if(n==="youtu.be"||LH.includes(n)){let i="";if(n==="youtu.be"?i=r[0]??"":r[0]==="watch"?i=t.searchParams.get("v")??"":_H.includes(r[0])&&(i=r[1]??""),!BH.test(i))return null;let l=r[0]==="shorts"?{upright:!0}:{};return{site:"youtube",id:i,page:`https://www.youtube.com/watch?v=${i}`,...o,...l}}if(n==="vimeo.com"||n==="player.vimeo.com"){let i=r.findIndex(c=>/^\d+$/.test(c));if(i<0)return null;let l=r[i+1]??t.searchParams.get("h")??"",s=r[i];return/^[0-9a-f]+$/.test(l)?{site:"vimeo",id:s,key:l,page:`https://vimeo.com/${s}/${l}`,...o}:{site:"vimeo",id:s,page:`https://vimeo.com/${s}`,...o}}return DH.test(t.pathname)?{site:"file",page:t.href,...o}:null}function zy(e,t,n){if(e.site==="file")return t?`${e.page.split("#")[0]}#t=${t}`:e.page;if(e.site==="vimeo"){let a=new URLSearchParams({autoplay:"1",dnt:"1"});return e.key&&a.set("h",e.key),`https://player.vimeo.com/video/${e.id}?${a}${t?`#t=${t}s`:""}`}let r=new URLSearchParams({rel:"0"});return t&&r.set("start",String(t)),n.host?`${n.host}/youtube/${e.id}?${r}`:(r.set("autoplay","1"),r.set("playsinline","1"),r.set("enablejsapi","1"),n.origin&&r.set("origin",n.origin),`https://www.youtube-nocookie.com/embed/${e.id}?${r}`)}function R6(e,t){return e.site==="youtube"?["maxresdefault","hqdefault"].map(n=>`https://i.ytimg.com/vi/${e.id}/${n}.jpg`):e.site==="vimeo"&&t?[t]:[]}function z6(e,t){let n=!1,r,a=s=>{n=s.key==="Tab"},o=()=>{n=!1},i=()=>{clearTimeout(r),r=setTimeout(()=>{document.activeElement===e&&!n&&document.fullscreenElement!==e&&t()})},l=()=>{document.fullscreenElement===e?e.focus():i()};return window.addEventListener("keydown",a,!0),window.addEventListener("pointermove",o,!0),window.addEventListener("blur",i),document.addEventListener("fullscreenchange",l),()=>{clearTimeout(r),window.removeEventListener("keydown",a,!0),window.removeEventListener("pointermove",o,!0),window.removeEventListener("blur",i),document.removeEventListener("fullscreenchange",l)}}var $H=JSON.stringify({event:"listening",id:1,channel:"widget"});function O6(e,t){let n=setInterval(()=>e.contentWindow?.postMessage($H,"*"),500),r=setTimeout(()=>t(!0),1e4);function a(){clearInterval(n),clearTimeout(r),window.removeEventListener("message",o)}function o(i){i.source===null||i.source!==e.contentWindow||(a(),t(!1))}return window.addEventListener("message",o),a}var ht=S(E(),1),IH=120,UH="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share",jH="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox";function PH(e){return e.site!=="youtube"||/^https?:$/.test(window.location.protocol)?"here":typeof window.hermesDesktop?.getEmbedHostOrigin=="function"?"through":"elsewhere"}function L6({video:e,title:t,caption:n,name:r,by:a,poster:o,ratio:i,start:l}){let{externalResources:s}=(0,Nt.useContext)(ce),c=(0,Nt.useContext)(Ai),u=(0,Nt.useContext)(Yp),d=(0,Nt.useContext)(Fp),[h,p]=(0,Nt.useState)(null),[b,x]=(0,Nt.useState)(!1),[y,f]=(0,Nt.useState)(!1),[g,m]=(0,Nt.useState)(!1),v=(0,Nt.useRef)(null),w=(0,Nt.useRef)(null),k=(0,Nt.useRef)(null),T=(0,Nt.useRef)(null),N=(0,Nt.useRef)(!1),C=(0,Nt.useRef)(0),A=E6[e.site],H=t??r??"Video",I=PH(e);function M(){C.current+=1,N.current=k.current?.contains(document.activeElement)===!0,p(null)}function X(){M(),x(!0)}(0,Nt.useEffect)(()=>{M(),x(!1)},[c,u,e.page]),(0,Nt.useEffect)(()=>{h?w.current?.focus({preventScroll:!0}):N.current&&T.current?.focus({preventScroll:!0}),N.current=!1},[h,b]),(0,Nt.useEffect)(()=>{if(h&&v.current?.closest(".hb-story-show"))return z6(v.current,()=>w.current?.focus({preventScroll:!0}))},[h]),(0,Nt.useEffect)(()=>{if(m(!1),h&&I==="here"&&v.current)return O6(v.current,m)},[h,I]);function ee(){d?.(),x(!1),f(!1);let Me=++C.current;if(I==="here"){p(zy(e,l,{origin:window.location.origin}));return}let V=G=>{C.current===Me&&(G?p(zy(e,l,{host:G})):X())};window.hermesDesktop?.getEmbedHostOrigin?.().then(V,()=>V())}let W=(0,ht.jsx)(XH,{video:e,poster:o,name:t?void 0:r},`${e.page} ${o}`),D;s?I==="elsewhere"||b?D=(0,ht.jsxs)("a",{className:"hb-video-cover",ref:Me=>{T.current=Me},href:e.page,target:"_blank",rel:"noreferrer","aria-label":`Watch ${H} on ${A}`,children:[W,(0,ht.jsx)(B6,{}),(0,ht.jsx)("span",{className:"hb-video-note",children:b&&e.site==="file"?"It didn't load here. Open it":`Opens on ${A}`})]}):D=(0,ht.jsxs)("button",{type:"button",className:"hb-video-cover",ref:Me=>{T.current=Me},onClick:ee,"aria-label":`Play ${H}`,"aria-hidden":h!==null,tabIndex:h===null?0:-1,children:[W,(0,ht.jsx)(B6,{})]}):D=(0,ht.jsxs)("div",{className:"hb-video-cover",role:"note",children:[W,(0,ht.jsx)("span",{className:"hb-video-note",children:"Videos don't play on this page"})]});let re=a?`${A} \xB7 ${a}`:A;return e.site==="file"?re=new URL(e.page).hostname:g&&(re=`Not loading? Open it on ${A}`),(0,ht.jsxs)("figure",{className:"hb-video",ref:k,"data-playing":h!==null,"data-ended":h!==null&&y,style:{"--hb-video-ratio":i},children:[t&&(0,ht.jsx)("div",{className:"hb-card-title",children:t}),(0,ht.jsxs)("div",{className:"hb-video-stage",children:[D,h&&e.site==="file"&&(0,ht.jsx)("video",{className:"hb-video-player",src:h,title:H,controls:!0,autoPlay:!0,playsInline:!0,onError:X,onPlay:()=>f(!1),onEnded:()=>f(!0)}),h&&e.site!=="file"&&(0,ht.jsx)("iframe",{className:"hb-video-player",ref:v,src:h,title:H,allow:UH,sandbox:jH,allowFullScreen:!0,referrerPolicy:"strict-origin-when-cross-origin"})]}),(0,ht.jsxs)("figcaption",{className:"hb-video-foot",children:[n&&(0,ht.jsx)("span",{className:"hb-video-caption",children:n}),(0,ht.jsxs)("span",{className:"hb-video-from",children:[s?(0,ht.jsxs)("a",{href:e.page,target:"_blank",rel:"noreferrer",children:[re," \u2197"]}):re,h&&(0,ht.jsx)("button",{type:"button",className:"hb-video-stop",ref:w,onClick:M,children:"Stop"})]})]})]})}function XH({video:e,poster:t,name:n}){let r=Ct(),[a,o]=(0,Nt.useState)(0),i=r?R6(e,t)[a]:void 0;return i?(0,ht.jsx)("img",{className:"hb-video-picture",src:i,alt:"",loading:"lazy",referrerPolicy:"no-referrer",draggable:!1,onError:()=>o(a+1),onLoad:l=>{l.currentTarget.naturalWidth===IH&&o(a+1)}}):n?(0,ht.jsx)("span",{className:"hb-video-name",children:n}):null}function B6(){return(0,ht.jsx)("span",{className:"hb-video-play","aria-hidden":"true",children:(0,ht.jsx)("svg",{viewBox:"0 0 24 24",width:"24",height:"24",fill:"currentColor",children:(0,ht.jsx)("path",{d:"M8 5.2v13.6a.8.8 0 0 0 1.2.7l11-6.8a.8.8 0 0 0 0-1.4l-11-6.8A.8.8 0 0 0 8 5.2z"})})})}var YH=16/9,FH=9/16,qH="https://i.vimeocdn.com/";function _6(e,t){let n=C6(R([e.url,e.src,e.link],1/0));if(!n)return t.drop("video needs url: a YouTube or Vimeo video, or an https .mp4 or .webm file");let r=P(e.ratio)??0;r>=.4&&r<=2.6||(r=n.site==="youtube"&&n.upright?FH:YH);let a=P(e.start)??n.start;a!==void 0&&!(a>0&&a<86400)&&(a=void 0);let o=O(e.caption,2e3),i=O(e.poster,500);return B({type:"video",video:n,title:O(e.title,100),caption:o&&Dt(o,240),name:O(e.name,100),by:O(e.by,60),poster:i?.startsWith(qH)?i:void 0,ratio:r,start:a&&Math.floor(a)})}var tr=S(Q(),1);function H6(e,t,n){let r=t.left>=e.right-1||e.left>=t.right-1,a=l=>({x:(l.left+l.right)/2,y:(l.top+l.bottom)/2});if(!n)return r?[{x:e.right,y:a(e).y},{x:t.left,y:a(e).y}]:[{x:a(e).x,y:e.bottom},{x:a(t).x,y:t.top}];if(r){let l={x:a(e).x,y:e.top},s={x:a(t).x,y:t.top};return D6(l,{x:(l.x+s.x)/2,y:Math.min(e.top,t.top)-40},s)}let o={x:e.right,y:a(e).y},i={x:t.right,y:a(t).y};return D6(o,{x:Math.max(e.right,t.right)+34,y:(o.y+i.y)/2},i)}function D6(e,t,n,r=16){return Array.from({length:r+1},(a,o)=>{let i=o/r,l=1-i;return{x:l*l*e.x+2*l*i*t.x+i*i*n.x,y:l*l*e.y+2*l*i*t.y+i*i*n.y}})}function Oy(e,t,n,r){let a=e.map(u=>u.holds??[]),o=u=>u===void 0?-1:e.findIndex(d=>d.id===u),i=By(e,n),l=new Set,s=t.map(()=>0),c;for(let u of n.slice(0,r+1)){let d=o(u.node);d===0&&l.size&&(l=new Set,s=t.map(()=>0)),d>=0&&l.add(d);for(let[p,b]of Object.entries(u.holds??{})){let x=o(p);x>=0&&(a[x]=b)}let h=t.findIndex(p=>d>=p.from&&d<=p.to);if(h>=0){let p=t[h].count??1/0;s[h]=Math.min(p,Math.max(1,s[h])+(u.tick??0))}c=d>=0?d:void 0}return{holds:a,seen:i&&n.length?l:null,lit:c,layers:s}}function By(e,t){return e.some(n=>n.holds)||t.some(n=>n.holds||n.send||n.tick)}var Re=S(E(),1),KH=88,GH=24,VH=16,WH=104,ZH=420,QH=260,JH=3e3,e$=[];function t$(e,t,n,r=!1){return e*(r?WH:KH)+(e-1)*GH+t*VH<=n}function n$(e,t){let n=[];for(let r=0;r<e;r++){let a=t.find(o=>o.from===r);a?(n.push({start:r,end:a.to,group:a}),r=a.to):n.push({start:r,end:r})}return n}function I6({id:e,title:t,direction:n,nodes:r,groups:a=[]}){let o=(0,tr.useRef)(null),i=(0,tr.useRef)(null),l=(0,tr.useRef)([]),s=Ht(o),[c,u]=(0,tr.useState)(null),d=HS(e),h=d?.steps??e$,p=(0,tr.useMemo)(()=>Oy(r,a,h,d?.at??0),[r,a,h,d?.at]),x=a$(d,r,a,p,i,l,o)??p,y=By(r,h),f=x.holds.some(T=>T.length>0),g=(0,tr.useId)(),m=n==="down"||!t$(r.length,a.length,s,f),v=c===null?void 0:r[c],w=(T,N,C)=>(0,Re.jsxs)("li",{className:"hb-flow-step",children:[C&&(0,Re.jsx)($6,{}),(0,Re.jsx)(o$,{node:T,chips:x.holds[N],lit:x.lit===N,idle:x.seen!==null&&!x.seen.has(N),open:c===N,panelId:g,boxRef:A=>{l.current[N]=A},onTap:()=>u(A=>A===N?null:N)})]},N);function k(T){T.key==="Escape"&&c!==null&&u(null)}return(0,Re.jsxs)("div",{className:"hb-card hb-flow",onKeyDown:k,children:[t&&(0,Re.jsx)("div",{className:"hb-card-title",children:t}),(0,Re.jsxs)("div",{ref:o,className:"hb-flow-box",children:[(0,Re.jsx)("ol",{className:`hb-flow-chain ${m?"hb-flow-down":"hb-flow-right"}`,children:n$(r.length,a).map(({start:T,end:N,group:C})=>C?(0,Re.jsxs)("li",{className:"hb-flow-step",style:{flexGrow:N-T+1},children:[T>0&&(0,Re.jsx)($6,{}),(0,Re.jsxs)("div",{className:"hb-flow-group",children:[(0,Re.jsxs)("div",{className:"hb-flow-group-head",children:[(0,Re.jsx)("span",{className:"hb-flow-group-label",children:C.label}),C.count!==void 0&&(0,Re.jsx)(r$,{layer:x.layers[a.indexOf(C)],count:C.count})]}),(0,Re.jsx)("ol",{className:"hb-flow-chain",children:r.slice(T,N+1).map((A,H)=>w(A,T+H,H>0))})]})]},T):(0,Re.jsx)(tr.Fragment,{children:w(r[T],T,T>0)},T))}),y&&d&&(0,Re.jsx)("div",{ref:i,className:"hb-flow-packet","aria-hidden":"true"})]}),v?.note&&(0,Re.jsxs)("div",{id:g,className:"hb-flow-panel",role:"region","aria-label":v.label,children:[(0,Re.jsx)("div",{className:"hb-flow-panel-title",children:v.label}),(0,Re.jsx)("p",{className:"hb-flow-note",children:(0,Re.jsx)(de,{text:v.note})})]})]})}function r$({layer:e,count:t}){return(0,Re.jsx)("span",{className:"hb-chip hb-chip-soft hb-flow-count",children:e?`layer ${e} of ${t}`:`\xD7 ${t}`})}function a$(e,t,n,r,a,o,i){let[l,s]=(0,tr.useState)(null);return(0,tr.useLayoutEffect)(()=>{let c=e&&e.from!==null&&e.at===e.from+1?e.steps[e.at]:void 0,u=a.current;if(!e||!c||!(c.send||c.tick)||!u||typeof u.animate!="function"||$t()){s(null);return}let d=Oy(t,n,e.steps,e.from),h=!0,p=null,b=y=>{let f=o.current[y],g=i.current?.getBoundingClientRect();if(!f||!g)return null;let m=f.getBoundingClientRect();return{left:m.left-g.left,top:m.top-g.top,right:m.right-g.left,bottom:m.bottom-g.top}},x=async(y,f,g)=>{let m=b(y),v=b(f);if(!m||!v)return h;let w=H6(m,v,f<=y);u.style.opacity="1",p=u.animate(w.map(k=>({transform:`translate(${k.x}px, ${k.y}px)`})),{duration:g,easing:"ease-in-out",fill:"forwards"});try{return await p.finished,h}catch{return!1}finally{u.style.opacity="0"}};return s(d),(async()=>{let y=c.tick?n.findIndex(f=>r.lit!==void 0&&r.lit>=f.from&&r.lit<=f.to):-1;if(y>=0){let{from:f,to:g}=n[y],m=Math.min(QH,JH/(2*c.tick));for(let v=1;v<=c.tick;v++){let w=d.layers.map((k,T)=>T===y?Math.min(n[y].count??1/0,Math.max(1,k)+v):k);if(!await x(g,f,m)||(s({...d,lit:f,layers:w}),!await x(f,g,m)))return;s({...d,lit:g,layers:w})}}c.send&&d.lit!==void 0&&r.lit!==void 0&&!await x(d.lit,r.lit,ZH)||h&&s(null)})(),()=>{h=!1,p?.cancel()}},[e]),l}function o$({node:e,chips:t,lit:n,idle:r,open:a,panelId:o,boxRef:i,onTap:l}){let s=`hb-flow-node${n?" hb-flow-lit":""}${a?" hb-flow-open":""}${r?" hb-flow-idle":""}`,c=t.length>0&&(0,Re.jsx)(i$,{chips:t},JSON.stringify(t)),u=(0,Re.jsxs)(Re.Fragment,{children:[e.icon&&(0,Re.jsx)("span",{className:"hb-flow-icon",children:(0,Re.jsx)(Ae,{name:e.icon,size:14})}),(0,Re.jsx)("span",{className:"hb-flow-label",children:e.label})]});return e.note?(0,Re.jsxs)("button",{ref:i,type:"button",className:s,"aria-expanded":a,"aria-controls":a?o:void 0,"aria-current":n?"step":void 0,onClick:l,children:[u,(0,Re.jsx)("span",{className:"hb-flow-more","aria-hidden":"true",children:a?"\u2212":"+"}),c]}):(0,Re.jsxs)("div",{ref:i,className:s,"aria-current":n?"step":void 0,children:[u,c]})}function i$({chips:e}){return(0,Re.jsx)("span",{className:"hb-flow-holds",children:e.map((t,n)=>(0,Re.jsx)("span",{className:t.accent?"hb-flow-chip hb-flow-chip-accent":"hb-flow-chip",children:t.text},n))})}function $6(){return(0,Re.jsx)("span",{className:"hb-flow-arrow","aria-hidden":"true",children:(0,Re.jsx)("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,Re.jsx)("path",{d:"M4 12h15M13 6l6 6-6 6"})})})}var l$=10,s$=3,c$=10,u$=16,h$="group needs a label and a run of node ids next to each other";function U6(e,t){let n=ne([e.nodes,e.stages])??[],r=[],a=new Set;if(n.forEach((l,s)=>{let c=R([l?.label,l?.title,l?.name],40);if(!c){t.at("nodes").at(s).drop("node needs a label");return}let u=bi(l.id);u!==void 0&&a.has(u)&&(u=void 0),u!==void 0&&a.add(u);let d=Ly(l.holds,t.at("nodes").at(s).at("holds"));r.push(B({id:u,label:c,icon:ma(l.icon),note:R([l.note,l.text,l.description],280),holds:d}))}),r.length<2)return t.drop("flow needs at least 2 nodes");let o=F(r,l$,t,"nodes"),i=d$(e.groups,o,t);return B({type:"flow",id:bi(e.id),title:O(e.title,80),direction:e.direction==="down"?"down":"right",nodes:o,groups:i.length?i:void 0})}function d$(e,t,n){if(!Array.isArray(e))return[];let r=[],a=new Set;return e.forEach((o,i)=>{let l=n.at("groups").at(i),s=O(o?.label,40),u=(Array.isArray(o?.nodes)?o.nodes:[]).map(x=>t.findIndex(y=>y.id!==void 0&&y.id===x)),d=u[0],h=u.length>0&&u.every((x,y)=>x>=0&&x===d+y);if(!s||!h){l.drop(h$);return}if(u.some(x=>a.has(x))){l.drop("groups can't share nodes");return}u.forEach(x=>a.add(x));let p=P(o.count),b=p!==null&&Number.isInteger(p)&&p>=2&&p<=100?p:void 0;o.count!==void 0&&b===void 0&&l.drop("count is a whole number from 2 to 100; left out"),r.push(B({label:s,from:d,to:u[u.length-1],count:b}))}),F(r,s$,n,"groups")}function Ly(e,t){if(!Array.isArray(e))return;let n=[];for(let r of e){let a=en(r&&typeof r=="object"?r.text:r,u$);a!==void 0&&n.push(B({text:a,accent:r?.tone==="accent"?!0:void 0}))}return F(n,c$,t,"chips")}var gn=S(Q(),1);var P6=S(Q(),1),Hu=Object.freeze({status:null,record:null}),X6=()=>()=>{};function j6(e){return e==="pending"||e==="sent"||e==="unknown"}var nf=class{active=!1;entries=new Map;listeners=new Set;activate(){this.active=!0}dispose(){this.active=!1,this.entries.clear()}getSnapshot(t){return this.entries.get(t)?.snapshot??Hu}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});publish(t,n){this.entries.set(t,n);for(let r of[...this.listeners])if(this.listeners.has(r))try{r()}catch{}}begin(t){let n=this.getSnapshot(t);if(!this.active||n.record!==null||j6(n.status)||n.status==="drafted"||n.status==="blocked")return null;let r={};return this.publish(t,{snapshot:Object.freeze({status:"pending",record:null}),token:r}),r}finish(t,n,r,a,o){if(!this.active||this.entries.get(t)?.token!==n)return;let i={snapshot:Object.freeze({status:r,record:r==="sent"?a:null}),token:null};this.publish(t,i),r==="sent"&&this.active&&this.entries.get(t)===i&&o?.(a)}edit(t){let n=this.getSnapshot(t);return!this.active||n.record!==null||j6(n.status)?!1:(n.status!==null&&this.publish(t,{snapshot:Hu,token:null}),!0)}},rf=(0,P6.createContext)(null);var p$=12,f$=60,b$=100,_y=80,m$=80,g$=40,Y6=20,x$=60,$u=500,y$=["select","radio","checkbox","text","slider"],v$=/^[A-Za-z_][\w-]{0,39}$/,w$=["__proto__","constructor","prototype"],k$={select:"select",dropdown:"select",radio:"radio",choice:"radio",checkbox:"checkbox",checkboxes:"checkbox",multi:"checkbox",multiselect:"checkbox",text:"text",input:"text",textarea:"text",slider:"slider",range:"slider"};function q6(e,t){let n=ne([e.fields,e.inputs,e.questions]);if(!n)return t.drop("form needs fields");let r=[];if(n.forEach((l,s)=>{let c=t.at("fields").at(s),u=N$(l,c);if(u){if(r.some(d=>d.id===u.id)){c.drop(`field id "${u.id}" is used twice`);return}r.push(u)}}),!r.length)return t.drop("form has no usable field");let a=R([e.title,e.label],80),o=S$(R([e.id,e.name],60),a),i=R([e.submit,e.button],24)??"Send";return B({type:"form",id:o,title:a,submit:i,fields:F(r,p$,t,"fields"),path:t.path})}function S$(e,t){return e||(t??"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,40)||"form-1"}function T$(e,t=b$){if(e.length<=t)return e;let n=e.slice(0,t-1),r=n.lastIndexOf(" ");return`${(r>t/2?n.slice(0,r):n).trimEnd()}\u2026`}function N$(e,t){if(!e||typeof e!="object")return t.drop("field is not an object");let n=String(e.kind??e.type??"").trim().toLowerCase(),r=k$[n];if(!r)return t.drop(`field kind "${n}" isn't one of ${y$.join(", ")}`);let a=R([e.id,e.name,e.key],200);if(!a)return t.drop("field needs an id");if(!v$.test(a))return t.drop('field id must be a word like "where" (letters, digits, _ or -)');if(w$.includes(a))return t.drop(`field id "${a}" is reserved`);let o=R([e.label,e.title],400),i=R([e.group,e.section],g$),l=B({id:a,label:o?T$(o):a,group:i,required:e.required===!0});if(r==="text")return E$(e,n,l);if(r==="slider")return C$(e,l,t);let s=M$(ne([e.options,e.choices])??[],t);if(!s.length)return t.drop(`${r} needs options`);let c=s.map(h=>h.value);if(r==="checkbox"){let h=A$(e.value).map(p=>String(p)).filter(p=>c.includes(p));return{...l,kind:r,options:s,value:[...new Set(h)]}}let u=ga([e.value,e.default]),d=u!==void 0&&c.includes(u)?u:void 0;return B({...l,kind:r,options:s,value:d})}function A$(e){return Array.isArray(e)?e:e===void 0?[]:[e]}function M$(e,t){let n=[];for(let r of e){let a=!!r&&typeof r=="object",o=a?ga([r.value,r.id,r.label],_y):ga([r],_y);if(o===void 0||n.some(s=>s.value===o))continue;let i=(a?R([r.label,r.name],_y):void 0)??o,l=a?R([r.note,r.description],m$):void 0;n.push(B({value:o,label:i,note:l}))}return F(n,f$,t,"options")}function E$(e,t,n){let r=R([e.placeholder,e.hint],x$),a=e.multiline===!0||t==="textarea",o=R([e.value,e.default],$u);return B({...n,kind:"text",placeholder:r,multiline:a,value:o})}function C$(e,t,n){let r=P(e.min)??0,a=P(e.max)??100;if(r>=a)return n.drop("slider needs min below max");let o=P(e.step),i=o!==null&&o>0?o:ux((a-r)/100),l=Dy(P(e.value)??P(e.default)??r,r,a,i);return B({...t,kind:"slider",min:r,max:a,step:i,value:l,unit:R([e.unit],12),ends:R$(e.ends)})}function R$(e){if(!Array.isArray(e)||e.length!==2)return;let t=R([e[0]],Y6),n=R([e[1]],Y6);return t&&n?[t,n]:void 0}function Dy(e,t,n,r){let a=Math.min(n,Math.max(t,e)),o=Math.min(n,t+Math.round((a-t)/r)*r);return Number(o.toFixed(Math.max(F6(r),F6(t))))}function F6(e){let t=String(e),n=t.indexOf(".");return n===-1?0:t.length-n-1}function Iu(e){let t={};for(let n of e.fields)n.kind==="checkbox"?t[n.id]=[...n.value]:n.kind==="slider"?t[n.id]=n.value:n.kind==="text"?t[n.id]=n.value??"":t[n.id]=n.value??null;return t}function K6(e){return typeof e=="number"?!0:Array.isArray(e)?e.length>0:typeof e=="string"&&e.trim()!==""}function G6(e,t,n){return n?!1:e.fields.every(r=>!r.required||K6(t[r.id]))}function z$(e,t){if(!K6(t??null))return"";if(e.kind==="slider")return He(t,e.unit);if(e.kind==="text")return String(t).trim().split(/\s*\n\s*/).join(" / ");let n=r=>e.options.find(a=>a.value===r)?.label??r;return e.kind==="checkbox"?t.map(n).join(", "):n(String(t))}function Hy(e,t){let n=e[t].group;return n?e[t-1]?.group!==n:!1}function V6(e,t){let n=[e.title?`Form: ${e.title} (${e.id})`:`Form: ${e.id}`];return e.fields.forEach((r,a)=>{Hy(e.fields,a)&&n.push(`\u2014 ${r.group} \u2014`),n.push(`${r.label}: ${z$(r,t[r.id])||"(none)"}`)}),n.join(`
`)}function W6(e){return{sent:!0,values:{...e}}}function $y(e,t){if(!e||typeof e!="object"||e.sent!==!0)return null;let n=e.values,r=Iu(t);if(!n||typeof n!="object"||Array.isArray(n))return r;for(let a of t.fields){if(!Object.prototype.hasOwnProperty.call(n,a.id))continue;let o=Q6(a,n[a.id]);o!==void 0&&(r[a.id]=o)}return r}function Z6(e,t){if(!e||typeof e!="object"||Array.isArray(e))return null;let n=e,r=Iu(t);for(let a of t.fields){if(!Object.prototype.hasOwnProperty.call(n,a.id))continue;let o=Q6(a,n[a.id]);o!==void 0&&(r[a.id]=o)}return r}function Q6(e,t){if(e.kind==="slider")return typeof t=="number"&&isFinite(t)?Dy(t,e.min,e.max,e.step):void 0;if(e.kind==="text")return typeof t=="string"&&t.length<=$u?t:void 0;let n=e.options.map(r=>r.value);return e.kind==="checkbox"?Array.isArray(t)?n.filter(r=>t.includes(r)):void 0:t===null?null:typeof t=="string"&&n.includes(t)?t:void 0}var Se=S(E(),1);function J6(e){let{send:t,blockId:n,sessionScope:r}=(0,gn.useContext)(ye),a=(0,gn.useContext)(hr),{chatActions:o,completeDraftedForms:i}=(0,gn.useContext)(ce),l=(0,gn.useContext)(rf),s=(0,gn.useContext)(ko),c=(0,gn.useContext)(Xa),u=JSON.stringify(e),d=l!==null&&a!==null?JSON.stringify([c,a,u]):null,h=(0,gn.useSyncExternalStore)(l?.subscribe??X6,()=>l!==null&&d!==null?l.getSnapshot(d):Hu,()=>Hu),[p,b]=Dn({door:"identity",field:"~v",initial:()=>Iu(e),revive:D=>Z6(D,e),stored:D=>D}),[x,y]=Dn({path:e.path,door:"always",standaloneDurable:!0,initial:()=>null,revive:D=>$y(D,e)!==null?D:null,stored:D=>D}),f=x??h.record,[g,m]=(0,gn.useState)(null),v=d===null?g:h.status,w=(0,gn.useRef)(null),k=(0,gn.useRef)(null),T=(0,gn.useRef)({record:f,setRecord:y});(0,gn.useLayoutEffect)(()=>{T.current={record:f,setRecord:y}});function N(D){w.current=D,m(D)}(0,gn.useLayoutEffect)(()=>{let D={};return k.current=D,w.current==="pending"&&N("unknown"),()=>{k.current=null}},[n,r,a,u,o]);let C=f!==null,H=(f!==null?$y(f,e):null)??p,I=C||v==="pending"||v==="unknown"||v==="sent",X=o&&!I&&!(v==="drafted"||v==="blocked")&&G6(e,H,C);function ee(D,re){if(l!==null&&d!==null){if(T.current.record!==null||!l.edit(d))return;b({...H,[D]:re});return}T.current.record!==null||w.current==="pending"||w.current==="unknown"||w.current==="sent"||(w.current!==null&&N(null),b({...H,[D]:re}))}async function W(){let D=k.current;if(!X||T.current.record!==null)return;let re=null;if(l!==null&&d!==null){if(re=l.begin(d),re===null)return}else{if(D===null||w.current==="pending"||w.current==="sent"||w.current==="unknown"||w.current==="drafted"||w.current==="blocked")return;N("pending")}let Me=W6(H),V="unknown";try{let G=await t(V6(e,Me.values));typeof G=="string"&&Object.prototype.hasOwnProperty.call(xa,G)&&(V=G)}catch{}if(l!==null&&d!==null&&re!==null){l.finish(d,re,V,Me,s!==null&&e.path.length>0?G=>{s.edit(e.path,G)}:void 0);return}if(k.current===D){if(T.current.record!==null){N("sent");return}(V==="sent"||V==="drafted"&&i===!0&&l===null)&&T.current.setRecord(Me),N(V)}}return(0,Se.jsxs)("form",{className:C?"hb-card hb-form hb-form-sent":"hb-card hb-form","aria-disabled":I,onSubmit:D=>{D.preventDefault(),W()},onKeyDown:D=>{let re=D.target;D.defaultPrevented||D.key!=="Enter"||D.nativeEvent.isComposing||D.keyCode===229||D.altKey||D.ctrlKey||D.metaKey||D.shiftKey||!(re instanceof HTMLInputElement)||re.type!=="text"||re.form!==D.currentTarget||(D.preventDefault(),D.repeat||W())},children:[e.title&&(0,Se.jsx)("div",{className:"hb-card-title",children:(0,Se.jsx)(de,{text:e.title})}),(0,Se.jsx)("fieldset",{disabled:I,children:e.fields.map((D,re)=>(0,Se.jsxs)("div",{children:[Hy(e.fields,re)&&(0,Se.jsx)("div",{className:"hb-form-group",children:(0,Se.jsx)(de,{text:D.group})}),(0,Se.jsx)(O$,{field:D,value:H[D.id],onChange:Me=>ee(D.id,Me)})]},D.id))}),(0,Se.jsxs)("div",{className:"hb-form-foot",children:[!o&&!C&&(0,Se.jsx)("span",{role:"note",children:"Sending unavailable in this view."}),C&&(0,Se.jsx)("span",{className:"hb-form-done",role:"status",children:"\u2713 Sent"}),!C&&v!==null&&v!=="sent"&&(0,Se.jsx)("span",{className:"hb-form-note",role:"status",children:v==="pending"?"Sending\u2026":xa[v]}),(0,Se.jsx)("button",{type:"submit",className:"hb-pill hb-pill-solid",disabled:!X,onClick:D=>{D.preventDefault(),W()},children:e.submit})]})]})}function O$({field:e,value:t,onChange:n}){if(e.kind==="slider"){let r=typeof t=="number"?t:e.value;return(0,Se.jsxs)("label",{className:"hb-form-field",children:[(0,Se.jsxs)("span",{className:"hb-calc-head",children:[(0,Se.jsx)("span",{className:"hb-calc-label",children:(0,Se.jsx)(de,{text:e.label})}),(0,Se.jsx)("span",{className:"hb-calc-value",children:He(r,e.unit)})]}),(0,Se.jsx)("input",{type:"range",className:"hb-range",min:e.min,max:e.max,step:e.step,value:r,onChange:a=>n(Number(a.target.value))}),e.ends&&(0,Se.jsxs)("span",{className:"hb-form-ends",children:[(0,Se.jsx)("span",{children:e.ends[0]}),(0,Se.jsx)("span",{children:e.ends[1]})]})]})}if(e.kind==="text"){let a={className:"hb-input",value:typeof t=="string"?t:"",maxLength:$u,placeholder:e.placeholder};return(0,Se.jsxs)("label",{className:"hb-form-field",children:[(0,Se.jsx)("span",{className:"hb-form-label",children:(0,Se.jsx)(de,{text:e.label})}),e.multiline?(0,Se.jsx)("textarea",{...a,rows:3,onChange:o=>n(o.target.value)}):(0,Se.jsx)("input",{type:"text",...a,onChange:o=>n(o.target.value)})]})}if(e.kind==="select"){let r=e.options.find(a=>a.value===t);return(0,Se.jsxs)("label",{className:"hb-form-field",children:[(0,Se.jsx)("span",{className:"hb-form-label",children:(0,Se.jsx)(de,{text:e.label})}),(0,Se.jsxs)("select",{className:"hb-input",value:r?r.value:"",onChange:a=>n(a.target.value),children:[!r&&(0,Se.jsx)("option",{value:"",disabled:!0,children:"Choose\u2026"}),e.options.map(a=>(0,Se.jsx)("option",{value:a.value,children:a.label},a.value))]}),r?.note&&(0,Se.jsx)("span",{className:"hb-form-note",children:r.note})]})}return(0,Se.jsx)(B$,{field:e,value:t,onChange:n})}function B$({field:e,value:t,onChange:n}){let r=e.kind==="radio",a=r?[String(t??"")]:Array.isArray(t)?t:[];function o(i){if(r)return n(i.value);let l=a.includes(i.value)?a.filter(s=>s!==i.value):[...a,i.value];n(e.options.map(s=>s.value).filter(s=>l.includes(s)))}return(0,Se.jsxs)("div",{className:"hb-form-field",role:r?"radiogroup":"group","aria-label":e.label,children:[(0,Se.jsx)("span",{className:"hb-form-label",children:(0,Se.jsx)(de,{text:e.label})}),(0,Se.jsx)("div",{className:"hb-options",children:e.options.map(i=>{let l=a.includes(i.value);return(0,Se.jsxs)("button",{type:"button",role:r?"radio":"checkbox","aria-checked":l,onClick:()=>o(i),className:l?"hb-option hb-option-on":"hb-option",children:[i.label,i.note&&(0,Se.jsx)("span",{className:"hb-option-note",children:i.note})]},i.value)})})]})}var of=S(Q(),1);function eM(e){let t=1/0,n=-1/0;for(let r of e)for(let a of r)a!==null&&(t=Math.min(t,a),n=Math.max(n,a));return t===1/0?{low:0,high:0}:{low:t,high:n}}function tM(e,t,n){if(e===null)return"var(--hb-well)";let r,a;if(n==="diverging"){let i=Math.max(Math.abs(t.low),Math.abs(t.high));r=e<0?"--hb-warn":"--hb-good",a=i===0?0:Math.abs(e)/i}else{let i=t.high-t.low;r="--hb-accent",a=i===0?1:(e-t.low)/i}let o=Math.round(10+60*a);return`color-mix(in srgb, var(${r}) ${o}%, transparent)`}function af(e,t){if(e===null)return"\u2013";let n=Number.isInteger(e)?String(e):e.toFixed(1);return t?t==="%"?`${n}%`:`${n} ${t}`:n}var oa=S(E(),1),L$=6;function nM({title:e,rows:t,cols:n,values:r,unit:a,scale:o}){let[i,l]=(0,of.useState)(null),s=eM(r),c=n.length<=L$;return(0,oa.jsxs)("div",{className:"hb-card hb-heatmap",children:[e&&(0,oa.jsx)("div",{className:"hb-card-title",children:e}),(0,oa.jsxs)("div",{className:"hb-heat-grid",style:{gridTemplateColumns:`minmax(0, max-content) repeat(${n.length}, minmax(0, 1fr))`},role:"table","aria-label":e??"Heat map",children:[(0,oa.jsx)("span",{}),n.map((u,d)=>(0,oa.jsx)("span",{className:"hb-heat-col",role:"columnheader",children:u},d)),t.map((u,d)=>(0,oa.jsxs)(of.Fragment,{children:[(0,oa.jsx)("span",{className:"hb-heat-row",role:"rowheader",children:u}),n.map((h,p)=>{let b=r[d][p];return(0,oa.jsx)("button",{type:"button",className:"hb-heat-cell",style:{background:tM(b,s,o)},onClick:()=>l({row:d,col:p}),"aria-label":`${u}, ${h}: ${b===null?"no data":af(b,a)}`,children:c&&b!==null?af(b,a):""},p)})]},d))]}),i&&(0,oa.jsxs)("div",{className:"hb-heat-picked",children:[t[i.row]," \xB7 ",n[i.col],": ",(0,oa.jsx)("b",{children:af(r[i.row][i.col],a)})]})]})}var rM=12;function oM(e,t){let n=aM(e.cols),r=aM(e.rows),a=Array.isArray(e.values)?e.values:[];if(!n.length||!r.length||!a.length)return t.drop("heatmap needs rows, cols and values");let o=F(n,rM,t,"cols"),i=[],l=[];if(r.forEach((u,d)=>{let h=a[d];if(!Array.isArray(h)){t.at("values").at(d).drop(`no values for row "${u}"`);return}if(h.length<o.length){t.at("values").at(d).drop(`row "${u}" has ${h.length} values, the heatmap has ${o.length} columns`);return}i.push(u),l.push(o.map((p,b)=>P(h[b])))}),!i.length)return t.drop("heatmap has no usable row");let s=F(i,rM,t,"rows"),c=l.slice(0,s.length);return B({type:"heatmap",title:O(e.title,80),rows:s,cols:o,values:c,unit:O(e.unit,12),scale:_$(e.scale,c)})}function aM(e){if(!Array.isArray(e))return[];let t=[];for(let n of e){let r=en(n,24);r!==void 0&&t.push(r)}return t}function _$(e,t){return e==="sequential"||e==="diverging"?e:t.some(r=>r.some(a=>a!==null&&a<0))?"diverging":"sequential"}function iM(e,t,n,r){let a=Array.isArray(e.images)?e.images:Array.isArray(e.photos)?e.photos:[],o=[];return a.forEach((i,l)=>{let s=De(i?.url)??De(i?.src);if(!s){t.at("images").at(l).drop("photo needs an https url");return}o.push(B({url:s,caption:R([i.caption,i.alt,i.title],120),source:R([i.source,i.credit],60),...xt(i,t.at("images").at(l),n,r)}))}),o.length?B({type:"images",title:O(e.title,60),images:F(o,12,t,"photos")}):t.drop("images has no https photo")}var lf=S(Q(),1);var rc=S(Q(),1);var D$=new WeakMap;function lM(e,t,n="test"){D$.set(e,{state:t,origin:n})}var Iy=S(E(),1);function H$(e,t){return`s:${((0,rc.isValidElement)(e)?e.key:null)??t}`}function $$({child:e}){let t=(0,rc.useRef)(null);return(0,rc.useLayoutEffect)(()=>{let n=t.current;if(!n)return;let r=()=>lM(n,n.firstElementChild?"ready":"skipped","renderer");r();let a=new MutationObserver(r);return a.observe(n,{childList:!0}),()=>a.disconnect()},[]),(0,Iy.jsx)("div",{ref:t,className:"hb-slot",style:{display:"contents"},children:e})}function Oi(e){return(Array.isArray(e)?e:[e]).map((n,r)=>(0,Iy.jsx)($$,{child:n},H$(n,r)))}var tn=S(E(),1);function Uy(e,t){return`c:${((0,lf.isValidElement)(e)?e.key:null)??t}`}var I$=["badge","button","link"];function sM({kinds:e,children:t}){return(0,tn.jsx)("div",{className:"hb-row",children:t.map((n,r)=>(0,tn.jsx)("div",{className:I$.includes(e[r])?"hb-row-cell hb-row-cell-own":"hb-row-cell",children:n},Uy(n,r)))})}function cM({children:e}){return(0,tn.jsx)("div",{className:"hb-grid",children:e.map((t,n)=>(0,tn.jsx)("div",{className:"hb-grid-cell",children:t},Uy(t,n)))})}function uM({children:e}){return(0,tn.jsx)("div",{className:"hb-columns",children:e.map((t,n)=>(0,tn.jsx)("div",{className:"hb-column",children:t},Uy(t,n)))})}function hM({title:e,collapsed:t,children:n}){let[r,a]=(0,lf.useState)(!t);return t?(0,tn.jsxs)("div",{className:"hb-card hb-section",children:[(0,tn.jsxs)("button",{type:"button",className:"hb-section-toggle",onClick:()=>a(!r),"aria-expanded":r,children:[(0,tn.jsx)("span",{className:"hb-card-title",children:(0,tn.jsx)(de,{text:e??""})}),(0,tn.jsx)("svg",{className:r?"hb-chevron hb-chevron-open":"hb-chevron",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,tn.jsx)("path",{d:"M9 6l6 6-6 6"})})]}),r&&(0,tn.jsx)("div",{className:"hb-section-body hb-appear",children:Oi(n)})]}):(0,tn.jsxs)("div",{className:"hb-card hb-section",children:[e&&(0,tn.jsx)("div",{className:"hb-card-title",children:(0,tn.jsx)(de,{text:e})}),(0,tn.jsx)("div",{className:"hb-section-body",children:Oi(n)})]})}var U$=["chart","timeline","images","table","section","grid","list","heatmap","flip","progress","streak","actions","tiles","checklist","calculator","form"],j$=3,P$=6,X$=3;function Uu(e,t,n,r){let a=e.type,o=ne([e.children,e.items,e.blocks,e.content])??[],l=n>(a==="section"||a==="columns"?0:1),s=l?n:n+1,c=[];if(o.forEach((h,p)=>{c.push(...r(h,t.at("children").at(p),s))}),!c.length)return t.drop(`${a} has no children it can draw`),[];let u=R([e.title,e.label],60);if(l)return t.drop(`${a} nested too deep; drawn in place`),a==="section"&&u?[{type:"heading",text:u},...c]:c;if(a==="section"){let h=e.collapsed===!0,p=u;return!p&&h&&(p="Details"),[B({type:"section",title:p,collapsed:h,children:c})]}if(a==="columns")return c.length===1?c:[{type:"columns",children:F(c,X$,t,"children")}];let d=c.find(h=>U$.includes(h.type));return a==="row"&&d?(t.drop(`a ${d.type} can't sit in a row; drawn as a stack`),c):c.length===1?c:a==="row"?(c=F(c,j$,t,"children"),[{type:"row",children:c}]):(c=F(c,P$,t,"children"),[{type:"grid",children:c}])}var Y$=6,F$=30,q$=999;function jy(e,t,n,r,a=!1){let o=ne([e.tabs,e.items])??[],i=n>0||a,l=[];for(let s=0;s<o.length;s++){let c=K$(o[s],t.at("tabs").at(s),n,r);if(c&&(l.push(c),i))break}return l.length?i?(t.drop("tabs go at the top level only; first tab drawn in place"),l[0].children):l.length===1?(t.drop("tabs has only one tab; drawn in place"),l[0].children):[{type:"tabs",tabs:F(l,Y$,t,"tabs")}]:(t.drop("tabs has no tab it can draw"),[])}function K$(e,t,n,r){if(!e||typeof e!="object"||Array.isArray(e))return t.drop("tab is not an object");let a=R([e.label,e.title],F$);if(!a)return t.drop("tab needs a label");let o=G$(ne([e.children,e.items,e.blocks,e.content])??[],t,n,r);if(!o.length)return t.drop("tab has no children it can draw");let i=e.badge;return Number.isInteger(i)&&i>=1&&i<=q$?{label:a,children:o,badge:i}:{label:a,children:o}}function G$(e,t,n,r){let a=[];return e.forEach((o,i)=>{let l=t.at("children").at(i);n===0&&o?.type==="tabs"?a.push(...jy(o,l,0,r,!0)):a.push(...r(o,l,n))}),a}var to=S(Q(),1);var Do=S(E(),1);function V$(e,t,n){return n==="ArrowRight"?(e+1)%t:n==="ArrowLeft"?(e-1+t)%t:e}function W$(e){let t=new Map;return e.map(n=>{let r=t.get(n)??0;return t.set(n,r+1),JSON.stringify([n,r])})}function Z$(e){if(typeof e!="string")return!1;try{let t=JSON.parse(e);return Array.isArray(t)&&t.length===2&&typeof t[0]=="string"&&Number.isInteger(t[1])&&t[1]>=0}catch{return!1}}function dM({labels:e,badges:t=[],panel:n}){let r=(0,to.useContext)(gi),a=(0,to.useContext)(Xa),o=W$(e),i=(0,to.useRef)(o),{blockId:l}=(0,to.useContext)(ye),s=(0,to.useContext)(hr),[c,u]=Dn({door:"identity",initial:()=>o[0],revive:y=>{if(typeof y=="number"){if(typeof(l!==void 0&&s!==null?qd(l,s):void 0)?.value=="string")return null;let g=Number.isInteger(y)&&y>=0?i.current[y]:void 0;return g!==void 0&&o.includes(g)?g:null}return Z$(y)?y:null},stored:y=>y}),d=o.indexOf(c),h=d<0?0:d,p=(0,to.useRef)([]),b=(0,to.useId)().replace(/[^a-zA-Z0-9]/g,"");return(0,Do.jsxs)("div",{className:"hb-tabs",children:[(0,Do.jsx)("div",{className:"hb-tab-bar",role:"tablist",onKeyDown:y=>{let f=V$(h,e.length,y.key);f!==h&&(y.preventDefault(),u(o[f]),p.current[f]?.focus())},children:e.map((y,f)=>(0,Do.jsxs)("button",{type:"button",role:"tab",id:`${b}-tab-${f}`,"aria-controls":`${b}-panel`,"aria-selected":f===h,tabIndex:f===h?0:-1,className:f===h?"hb-tab hb-tab-on":"hb-tab",ref:g=>{p.current[f]=g},onClick:()=>u(o[f]),"aria-label":t[f]?`${y}, ${t[f]} open`:void 0,children:[(0,Do.jsx)(de,{text:y}),t[f]?(0,Do.jsx)("span",{className:"hb-tab-badge","aria-hidden":"true",children:t[f]}):null]},o[f]))}),(0,Do.jsx)("div",{className:"hb-tab-panel hb-appear",role:"tabpanel",id:`${b}-panel`,"aria-labelledby":`${b}-tab-${h}`,children:r===null?Oi(n(h)):(0,Do.jsx)(Xa.Provider,{value:`${a}/${h}`,children:Oi(n(h))})},h)]})}var ju=S(Q(),1);var pM=[1,3,8,4,6];function fM(e,t,n){return e.image&&!n?"image":e.icon?"icon":t||Py(e.title)===null?"none":"initial"}function Py(e){let t=e.match(/[\p{L}\p{N}]/u);return t?t[0].toLocaleUpperCase():null}function bM(e){let t=e.replaceAll("**","").split(" \xB7 ")[0].trim().toLowerCase(),n=0;for(let r of t)n=(n*31+r.codePointAt(0))%1000003;return`var(--hb-chart-${pM[n%pM.length]})`}var Be=S(E(),1);function mM({title:e,ranked:t,items:n,max:r}){let a=n.some(i=>i.bar!==void 0),o=r??Math.max(0,...n.map(i=>i.bar??0));return(0,Be.jsxs)("div",{className:a?"hb-card hb-list hb-list-bars":"hb-card hb-list",children:[e&&(0,Be.jsx)("div",{className:"hb-list-heading",children:(0,Be.jsx)(de,{text:e})}),n.map((i,l)=>(0,Be.jsx)(Q$,{item:i,rank:t?l+1:null,ceiling:o,id:`items.${l}`},l))]})}function Q$({item:e,rank:t,ceiling:n,id:r}){let{send:a}=(0,ju.useContext)(ye),{externalResources:o,chatActions:i}=(0,ju.useContext)(ce),l=Ct(),s=ct({info:e.info,title:e.infoTitle??e.title,id:r}),[c,u]=(0,ju.useState)(!1),d=fM(e,t!==null,c||!l),h=n>0?Math.max(0,Math.min(1,(e.bar??0)/n))*100:0,p=(0,Be.jsxs)(Be.Fragment,{children:[t!==null&&(0,Be.jsx)("span",{className:"hb-list-rank",children:t}),d==="image"&&(0,Be.jsx)("img",{className:"hb-list-photo",src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>u(!0)}),d==="icon"&&e.icon&&(0,Be.jsx)("span",{className:"hb-list-icon",children:(0,Be.jsx)(Ae,{name:e.icon,size:17,stroke:2.2})}),d==="initial"&&(0,Be.jsx)("span",{className:"hb-list-initial",style:{background:bM(e.title)},"aria-hidden":"true",children:Py(e.title)}),(0,Be.jsxs)("span",{className:"hb-list-body",children:[(0,Be.jsx)("span",{className:"hb-list-title",children:(0,Be.jsx)(de,{text:e.title})}),e.subtitle&&(0,Be.jsx)("span",{className:"hb-list-subtitle",children:(0,Be.jsx)(de,{text:e.subtitle})})]}),(e.bar!==void 0||e.value)&&(0,Be.jsxs)("span",{className:"hb-list-tail",children:[e.bar!==void 0&&(0,Be.jsx)("span",{className:"hb-list-bar","aria-hidden":"true",children:(0,Be.jsx)("span",{className:"hb-list-bar-fill",style:{width:`${h}%`}})}),e.value&&(0,Be.jsx)("span",{className:"hb-list-value",children:(0,Be.jsx)(de,{text:e.value})})]}),(e.run?i:o&&e.url)&&(0,Be.jsx)(J$,{})]});if(e.run||o&&e.url){let b=e.run,x=b?(0,Be.jsx)("button",{type:"button",className:"hb-list-row hb-list-link hb-list-button",title:i?b:"No chat here.",disabled:!i,onClick:i?()=>a(b):void 0,children:p}):(0,Be.jsx)("a",{className:"hb-list-row hb-list-link",href:e.url,target:"_blank",rel:"noreferrer",children:p});return s.has?(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsxs)("div",{className:"hb-list-split",children:[x,s.mark]}),s.peek]}):(0,Be.jsxs)(Be.Fragment,{children:[x,s.peek]})}return(0,Be.jsxs)(Be.Fragment,{children:[(0,Be.jsxs)("div",{className:s.has?"hb-list-row hb-list-open":"hb-list-row",onClick:s.has?s.open:void 0,children:[p,s.mark]}),s.peek]})}function J$(){return(0,Be.jsx)("svg",{className:"hb-list-chevron",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,Be.jsx)("path",{d:"M9 6l6 6-6 6"})})}var la=S(Q(),1);var sf=S(Q(),1);function cf(e,t){let n=e.getContext?.("2d");if(!n)return null;let r=window.devicePixelRatio||1,a=e.clientWidth,o=t??e.clientHeight;return e.width=Math.round(a*r),e.height=Math.round(o*r),n.setTransform(r,0,0,r,0,0),{ctx:n,width:a,height:o}}function Bl(e,t){let n=e.style.color;e.style.color=`var(${t})`;let r=getComputedStyle(e).color;return e.style.color=n,r}function uf(){let[e,t]=(0,sf.useState)(0);return(0,sf.useEffect)(()=>{let n=()=>t(o=>o+1),r=typeof MutationObserver>"u"?null:new MutationObserver(n);r?.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]});let a=typeof window.matchMedia=="function"?window.matchMedia("(prefers-color-scheme: dark)"):null;return a?.addEventListener?.("change",n),()=>{r?.disconnect(),a?.removeEventListener?.("change",n)}},[]),e}var ia={width:2.4,depth:1.5,thick:.16,gap:.34,open:.5,pull:.6};function eI([e,t,n],r,a){let o=e*Math.cos(r)+n*Math.sin(r),i=-e*Math.sin(r)+n*Math.cos(r);return{x:o,y:t*Math.cos(a)-i*Math.sin(a),depth:t*Math.sin(a)+i*Math.cos(a)}}function gM(e,t,n,r,a,o){let i=e*ia.thick+(e-1)*ia.gap+ia.open,l=Math.hypot(ia.width,ia.depth+ia.pull),s=Math.min(a*.6/l,o*.9/(i*Math.cos(r)+l*Math.sin(r))),c=a*.36,u=o/2,d=([x,y,f])=>{let g=eI([x,y-i/2,f],n,r);return{x:c+g.x*s,y:u-g.y*s}},h=ia.width/2,p=ia.depth/2,b=0;return Array.from({length:e},(x,y)=>{let f=(t[y]??0)*ia.pull,g=ia.open*(t[y]??0)/2,m=b+g,v=m+ia.thick;b=v+ia.gap+g;let w=(A,H)=>({corners:A.map(d),strength:H}),k=[],T=Math.sin(n)>0?-h:h;Math.sin(n)!==0&&k.push(w([[T,m,f-p],[T,m,f+p],[T,v,f+p],[T,v,f-p]],.62)),k.push(w([[-h,m,f+p],[h,m,f+p],[h,v,f+p],[-h,v,f+p]],.5));let N=w([[-h,v,f-p],[h,v,f-p],[h,v,f+p],[-h,v,f+p]],.22);k.push(N);let C=N.corners.reduce((A,H)=>H.x>A.x?H:A);return{faces:k,label:{x:C.x+12,y:C.y+2}}})}function tI(e,t,n){let r=!1;for(let a=0,o=e.length-1;a<e.length;o=a++){let i=e[a],l=e[o];i.y>n!=l.y>n&&t<(l.x-i.x)*(n-i.y)/(l.y-i.y)+i.x&&(r=!r)}return r}function xM(e,t,n){for(let r=e.length-1;r>=0;r--)if(e[r].faces.some(a=>tI(a.corners,t,n)))return r;return null}var At=S(E(),1),yM=40,nI=28,rI=30,aI=340,oI={blue:"--hb-chart-1",amber:"--hb-chart-2",green:"--hb-chart-3",violet:"--hb-chart-4",accent:"--hb-accent",grey:"--hb-muted"},vM=e=>e*Math.PI/180;function wM({title:e,caption:t,layers:n}){let r=(0,la.useRef)(null),a=(0,la.useRef)([]),o=(0,la.useRef)(null),[i,l]=(0,la.useState)(0),[s,c]=(0,la.useState)(nI),u=iI(i,n.length),d=Ht(r),h=uf(),p=n[i],b=k=>l(Math.max(0,Math.min(n.length-1,k))),x=k=>c(T=>Math.max(-yM,Math.min(yM,T+k)));(0,la.useEffect)(()=>{let k=r.current,T=k&&cf(k);!k||!T||(a.current=gM(n.length,u,vM(s),vM(rI),T.width,T.height),lI(T.ctx,k,T.width,T.height,a.current,n.map(N=>N.tone),n.map(N=>N.label),u))},[u,s,d,h,n]);function y(k){o.current={x:k.clientX,moved:0},k.currentTarget.setPointerCapture?.(k.pointerId)}function f(k){if(!o.current)return;let T=k.clientX-o.current.x;o.current={x:k.clientX,moved:o.current.moved+Math.abs(T)},x(T*.5)}function g(k){if(o.current&&o.current.moved<5){let T=k.currentTarget.getBoundingClientRect(),N=xM(a.current,k.clientX-T.left,k.clientY-T.top);N!==null&&b(N)}o.current=null}function m(k){let T={ArrowLeft:()=>x(-5),ArrowRight:()=>x(5),ArrowUp:()=>b(i+1),ArrowDown:()=>b(i-1)};T[k.key]&&(k.preventDefault(),k.stopPropagation(),T[k.key]())}function v(k){k.key!=="ArrowLeft"&&k.key!=="ArrowRight"||(k.preventDefault(),b(i+(k.key==="ArrowRight"?1:-1)))}let w=p.note?` ${p.note.replace(/\*\*/g,"")}`:"";return(0,At.jsxs)("div",{className:"hb-card hb-layers",children:[e&&(0,At.jsx)("div",{className:"hb-card-title",children:e}),(0,At.jsxs)("div",{className:"hb-layers-body",children:[(0,At.jsxs)("div",{className:"hb-layers-stage",children:[(0,At.jsx)("canvas",{ref:r,className:"hb-layers-canvas",tabIndex:0,role:"img","aria-label":`${e??"Layers"} in 3D, ${p.label} pulled out, ${i+1} of ${n.length}.${w}`,onPointerDown:y,onPointerMove:f,onPointerUp:g,onPointerCancel:()=>{o.current=null},onKeyDown:m}),(0,At.jsx)("p",{className:"hb-layers-hint",children:"Drag the drawing, or use \u2190 \u2192 on it, to turn it; \u2191 \u2193 change the slab."}),t&&(0,At.jsx)("p",{className:"hb-layers-caption",children:t})]}),(0,At.jsxs)("div",{className:"hb-layers-side",onKeyDown:v,children:[(0,At.jsxs)("div",{className:"hb-steps-head",children:[(0,At.jsx)("div",{className:"hb-steps-title",children:p.label}),(0,At.jsx)("span",{className:"hb-steps-place",children:`${i+1} of ${n.length}`})]}),(0,At.jsx)("div",{className:"hb-steps-body","aria-live":"polite",children:p.note&&(0,At.jsx)("p",{className:"hb-steps-text",children:(0,At.jsx)(de,{text:p.note})})}),(0,At.jsx)("div",{className:"hb-steps-foot",children:(0,At.jsxs)("div",{className:"hb-steps-moves",children:[(0,At.jsx)("button",{type:"button",className:"hb-pill",disabled:i===0,onClick:()=>b(i-1),children:"Back"}),(0,At.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:i===n.length-1,onClick:()=>b(i+1),children:"Next"})]})}),(0,At.jsx)("ol",{className:"hb-layers-list","aria-label":"Slabs",children:n.map((k,T)=>(0,At.jsx)("li",{children:(0,At.jsx)("button",{type:"button",className:"hb-layers-slab","aria-pressed":T===i,onClick:()=>b(T),children:k.label})},T))})]})]})]})}function iI(e,t){let[n,r]=(0,la.useState)(()=>Array.from({length:t},(o,i)=>i===e?1:0)),a=(0,la.useRef)(n);return a.current=n,(0,la.useEffect)(()=>{let o=Array.from({length:t},(c,u)=>u===e?1:0);if($t()||typeof requestAnimationFrame!="function")return r(o);let i=a.current,l=performance.now(),s=requestAnimationFrame(function c(u){let d=Math.min(1,(u-l)/aI),h=d<.5?2*d*d:1-(-2*d+2)**2/2;r(o.map((p,b)=>(i[b]??0)+(p-(i[b]??0))*h)),d<1&&(s=requestAnimationFrame(c))});return()=>cancelAnimationFrame(s)},[e,t]),n}function lI(e,t,n,r,a,o,i,l){let s=Bl(t,"--hb-surface"),c=Bl(t,"--hb-ink"),u=Bl(t,"--hb-accent"),d=getComputedStyle(t).fontFamily||"system-ui";e.clearRect(0,0,n,r),e.lineWidth=1,e.textBaseline="middle",a.forEach((h,p)=>{let b=(l[p]??0)>.5,x=b?u:Bl(t,oI[o[p]]);h.faces.forEach((y,f)=>{let g=f===h.faces.length-1;e.beginPath(),y.corners.forEach((m,v)=>v?e.lineTo(m.x,m.y):e.moveTo(m.x,m.y)),e.closePath(),e.shadowColor=u,e.shadowBlur=b&&g?18*(l[p]??0):0,e.globalAlpha=1,e.fillStyle=s,e.fill(),e.shadowBlur=0,e.globalAlpha=g&&b?.45:y.strength,e.fillStyle=x,e.fill(),e.globalAlpha=.28,e.strokeStyle=c,e.stroke()}),e.globalAlpha=b?1:.65,e.fillStyle=b?u:c,e.font=`${b?700:600} 12.5px ${d}`,e.fillText(i[p],h.label.x,h.label.y)}),e.globalAlpha=1}var sI=["blue","amber","green","violet","accent","grey"];function kM(e,t){let n=[];return(ne([e.layers,e.levels])??[]).forEach((r,a)=>{let o=R([r?.label,r?.title,r?.name],24);if(!o)return t.at("layers").at(a).drop("layer needs a label");let i=sI.includes(r.tone)?r.tone:"blue";n.push(B({label:o,tone:i,note:R([r.note,r.text,r.description],280)}))}),n.length<2?t.drop("layers needs at least 2 slabs"):B({type:"layers",title:O(e.title,80),caption:O(e.caption,200),layers:F(n,12,t,"layers")})}var cI=12;function SM(e,t,n,r){let a=ne([e.items,e.rows]);if(!a)return t.drop("list needs items");let o=[];if(a.forEach((s,c)=>{let u=uI(s);if(!u){t.at("items").at(c).drop("row has no title");return}if(Ze(u.run)){t.at("items").at(c).drop(Nn);return}o.push({...u,...xt(s,t.at("items").at(c),n,r)})}),!o.length)return t.drop("list has no row with a title");let i=e.ranked===!0||e.numbered===!0,l=typeof e.max=="number"&&isFinite(e.max)&&e.max>0?e.max:void 0;return B({type:"list",title:R([e.title],60),ranked:i,max:l,items:F(o,cI,t,"rows")})}function uI(e){if(typeof e=="string"){let o=R([e],80);return o?{title:o}:null}if(!e||typeof e!="object")return null;let t=R([e.title,e.name,e.label],80),n=t??R([e.text],160);if(!n)return null;let r=t?e.text:void 0,a=typeof e.bar=="number"&&isFinite(e.bar)&&e.bar>=0?e.bar:void 0;return B({title:n,subtitle:Ye([e.subtitle,e.description,e.detail,e.note,r],160),value:hI(e,a),bar:a,icon:ma(e.icon),image:De(e.image),run:R([e.run],300),url:De(e.url)})}function hI(e,t){for(let n of["value","price","rating","score","meta","badge"]){if(!(n in e))continue;if(e[n]===null)return"\u2013";let r=ga([e[n]],30);if(r!==void 0)return r}return t===void 0?void 0:ga([t],30)}var be=S(E(),1);function dI(e,t,n){if(e===null||t===null)return 0;if(!n.length)return Math.max(0,Math.min(1,e/t));if(e<=n[0].at)return 0;for(let r=1;r<n.length;r++)if(e<n[r].at)return(r-1+(e-n[r-1].at)/(n[r].at-n[r-1].at))/(n.length-1);return 1}function pI(e,t,n){let r=e===null?"no data":z(e,n);if(t===null)return e===null?"no data / no data":`${r} / no data`;let a=z(t),o=z(t,n);return!n||o!==a&&o!==`${a} ${n}`?`${r} / ${o}`:`${e===null?r:z(e)} / ${a} ${n}`}function fI(e,t){return e===null||t===null?0:Math.round(Math.max(0,Math.min(1,e/t))*100)}function bI(e,t,n="good",r=1/0){if(e===null)return n;let a=t.filter(l=>l.tone!==void 0).sort((l,s)=>l.at-s.at);if(!a.length)return n;let o=0,i;for(let l of a){let s=Math.min(l.at,r);if(!(s<=o)){if(e<=s)return l.tone;o=s,i=l.tone}}return i??n}var oc=(e,t)=>e===null||t===null?0:Math.max(0,Math.min(1,e/t)),Ll=e=>`${Math.round(e*1e4)/100}%`;function mI(e,t){let n=[],r=0;for(let a of[...e].sort((o,i)=>o.at-i.at)){if(!a.tone)continue;let o=Math.max(r,oc(a.at,t));o>r&&n.push({from:r,to:o,tone:a.tone}),r=o}return n}function AM({title:e,value:t,goal:n,unit:r,steps:a,shape:o="line",show_percent:i,tone:l,thresholds:s=[],segments:c=[]}){let u=s.length?s:[],d=u.length?[]:a,h=o==="circle"||o==="dashboard",p=h?oc(t,n):dI(t,n,d),b=fI(t,n),x=bI(t,u,l??"good",n??1/0);return(0,be.jsxs)("div",{className:`hb-card hb-progress hb-progress-tone-${x}`,children:[(0,be.jsxs)("div",{className:"hb-progress-head",children:[(0,be.jsx)("span",{className:"hb-progress-icon",children:(0,be.jsx)(Ae,{name:"trophy",size:19,stroke:2.2})}),(0,be.jsx)("span",{className:"hb-card-title",children:e}),(0,be.jsxs)("span",{className:"hb-progress-amount",children:[(0,be.jsx)(Ae,{name:"flame",size:15,stroke:2.2}),pI(t,n,r)]}),i&&!h&&(0,be.jsxs)("span",{className:"hb-progress-pct",children:[b,"%"]})]}),h?(0,be.jsx)(kI,{shape:o,share:p,percent:i?b:null,marks:u,segments:c,goal:n}):c.length?(0,be.jsx)(yI,{segments:c,goal:n,unit:r}):d.length?(0,be.jsx)(vI,{steps:d,value:t,share:p,unit:r}):(0,be.jsx)(gI,{share:p,marks:u,goal:n,unit:r})]})}function gI({share:e,marks:t,goal:n,unit:r}){let a=mI(t,n),o=`hb-progress-track${t.length?" hb-progress-track-zoned":""}`,i=(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("div",{className:o,children:[a.map((l,s)=>(0,be.jsx)("span",{className:`hb-progress-band hb-progress-band-${l.tone}`,style:{left:Ll(l.from),width:Ll(l.to-l.from)}},s)),(0,be.jsx)("span",{className:"hb-progress-fill",style:{width:Ll(e)}})]}),t.map((l,s)=>(0,be.jsx)("span",{className:"hb-progress-mark",style:{left:Ll(oc(l.at,n))}},s)),(0,be.jsx)(xI,{marks:t,goal:n,unit:r})]});return t.length?(0,be.jsx)("div",{className:"hb-progress-line",children:i}):i}function xI({marks:e,goal:t,unit:n}){let r=e.filter(a=>a.label!==void 0);return r.length?(0,be.jsx)("div",{className:"hb-progress-mark-labels",children:r.map((a,o)=>(0,be.jsx)("span",{style:{left:Ll(Math.min(.96,Math.max(.04,oc(a.at,t))))},children:typeof a.label=="number"?z(a.label,n):a.label},o))}):null}function yI({segments:e,goal:t,unit:n}){let r=0,a=e.map((o,i)=>{let l=r;return r=Math.min(1,r+(t===null?0:Math.max(0,o.value/t))),{key:i,left:l,width:r-l,label:o.label,value:o.value,tone:o.tone??"good"}});return(0,be.jsxs)(be.Fragment,{children:[(0,be.jsx)("div",{className:"hb-progress-track hb-progress-track-zoned hb-progress-track-parts",children:a.filter(o=>o.width>0).map(o=>(0,be.jsx)("span",{className:`hb-progress-seg hb-progress-seg-${o.tone}`,style:{left:Ll(o.left),width:Ll(o.width)}},o.key))}),a.some(o=>o.label)&&(0,be.jsx)("div",{className:"hb-legend",children:a.filter(o=>o.label).map(o=>(0,be.jsxs)("span",{className:"hb-legend-item",children:[(0,be.jsx)("i",{className:`hb-legend-dot hb-progress-dot-${o.tone}`}),o.label,(0,be.jsx)("span",{className:"hb-legend-value",children:z(o.value,n)})]},o.key))})]})}function vI({steps:e,value:t,share:n,unit:r}){let a=e.length,o=`${50/a}%`,i=(a-1)/a*100;return(0,be.jsxs)(be.Fragment,{children:[(0,be.jsxs)("div",{className:"hb-progress-nodes",children:[(0,be.jsx)("span",{className:"hb-progress-track hb-progress-track-steps",style:{left:o,right:o}}),(0,be.jsx)("span",{className:"hb-progress-fill hb-progress-fill-steps",style:{left:o,width:`${i*n}%`}}),e.map((l,s)=>{let c=t!==null&&t>=l.at;return(0,be.jsx)("span",{className:c?"hb-progress-node hb-progress-node-done":"hb-progress-node",style:{left:`${(s+.5)/a*100}%`},children:(0,be.jsx)(Ae,{name:c?"check":"lock",size:12,stroke:2.6})},s)})]}),(0,be.jsx)("div",{className:"hb-progress-labels",style:{gridTemplateColumns:`repeat(${a}, minmax(0, 1fr))`},children:e.map((l,s)=>(0,be.jsx)("span",{children:typeof l.label=="number"?z(l.label,r):l.label},s))})]})}var ac=50;function TM(e,t,n){let o=((n==="dashboard"?-135:0)+(n==="dashboard"?270:360)*e)*Math.PI/180;return[60+t*Math.sin(o),60-t*Math.cos(o)]}function wI(e){return 2*Math.PI*ac*(e==="dashboard"?270/360:1)}function NM(e){return`rotate(${e==="dashboard"?135:-90} 60 60)`}function kI({shape:e,share:t,percent:n,marks:r,segments:a,goal:o}){let i=wI(e),l=e==="dashboard"?(0,be.jsx)("path",{className:"hb-progress-ring-track",d:"M 25 95 A 50 50 0 1 1 95 95"}):(0,be.jsx)("circle",{className:"hb-progress-ring-track",cx:"60",cy:"60",r:ac}),s=0,c=a.map(u=>{let d=s;return s=Math.min(1,s+(o===null?0:Math.max(0,u.value/o))),{from:d,to:s,tone:u.tone??"good"}});return(0,be.jsxs)("div",{className:`hb-progress-ring${e==="dashboard"?" hb-progress-ring-dash":""}`,children:[(0,be.jsxs)("svg",{viewBox:"0 0 120 120","aria-hidden":"true",children:[l,c.length?c.filter(u=>u.to>u.from).map((u,d)=>(0,be.jsx)("circle",{className:`hb-progress-ring-fill hb-progress-ring-${u.tone}`,cx:"60",cy:"60",r:ac,transform:NM(e),strokeDasharray:`${i*(u.to-u.from)} ${i}`,strokeDashoffset:-i*u.from},d)):(0,be.jsx)("circle",{className:"hb-progress-ring-fill",cx:"60",cy:"60",r:ac,transform:NM(e),strokeDasharray:`${i*t} ${i}`}),r.map((u,d)=>{let[h,p]=TM(oc(u.at,o),ac-9,e),[b,x]=TM(oc(u.at,o),ac+9,e);return(0,be.jsx)("line",{className:"hb-progress-ring-mark",x1:h,y1:p,x2:b,y2:x},d)})]}),n!==null&&(0,be.jsxs)("span",{className:"hb-progress-ring-pct",children:[n,"%"]})]})}var SI={good:"good",success:"good",positive:"good",ok:"good",warn:"warn",warning:"warn",caution:"warn",bad:"bad",danger:"bad",negative:"bad",error:"bad"},TI={line:"line",bar:"line",circle:"circle",ring:"circle",dashboard:"dashboard",gauge:"dashboard"};function Xy(e){return typeof e=="string"?SI[e.toLowerCase()]:void 0}function NI(e){return typeof e=="string"?TI[e.toLowerCase()]:void 0}function AI(e,t){let n=O(e?.label,28)??P(e?.label),r=P(e?.at);return n==null||r===null?t.drop("checkpoint needs a label and a number `at`"):{label:n,at:r}}function MI(e,t){let n=P(e?.at);if(n===null)return t.drop("threshold needs a number `at`");let r=O(e?.label,28)??P(e?.label);return B({at:n,label:r===null?void 0:r,tone:Xy(e?.tone)})}function EI(e,t){let n=P(e?.value);return n===null||n<0?t.drop("segment needs a number `value` of 0 or more"):B({value:n,label:O(e?.label,28),tone:Xy(e?.tone)})}function MM(e,t){let n=O(e.title,40);if(!n)return t.drop("progress needs a title");let r=P(e.value);if(r===null&&e.value!==null)return t.drop("progress needs a numeric value");let a=P(e.goal);if(a===null&&e.goal!==null||a!==null&&a<=0)return t.drop("progress needs a goal above 0");let o=[];(Array.isArray(e.thresholds)?e.thresholds:[]).forEach((d,h)=>{let p=MI(d,t.at("thresholds").at(h));p&&o.push(p)}),o.sort((d,h)=>d.at-h.at);let l=[],s=Array.isArray(e.steps)?e.steps:[];o.length&&s.length?t.at("steps").drop("thresholds replace steps"):(s.forEach((d,h)=>{let p=AI(d,t.at("steps").at(h));p&&l.push(p)}),l.sort((d,h)=>d.at-h.at));let c=[];return(Array.isArray(e.segments)?e.segments:[]).forEach((d,h)=>{let p=EI(d,t.at("segments").at(h));p&&c.push(p)}),B({type:"progress",title:n,value:r,goal:a,unit:O(e.unit,12),shape:NI(e.shape),show_percent:e.show_percent===!0?!0:void 0,tone:Xy(e.tone),steps:F(l,6,t,"checkpoints"),thresholds:o.length?F(o,6,t,"thresholds"):void 0,segments:c.length?F(c,5,t,"segments"):void 0})}var EM=/^[A-Za-z_][A-Za-z0-9_]{0,23}$/,CI=4,RI=8,zI=3,OI=1e3,BI=60,LI=10;function CM(e,t){let n=_I(e.t);if(!n)return t.drop("t needs a name (not a helper's) and to above 0");let r=new Set([n.name]),a=[],o=e.values&&typeof e.values=="object"&&!Array.isArray(e.values)?e.values:{};for(let[u,d]of Object.entries(o)){let h=P(d);if(!EM.test(u)||xi(u)||r.has(u)||h===null){t.at("values").drop(`value "${u}" left out: a new name and a number, please`);continue}r.add(u),a.push([u,h])}let i=[];(ne([e.inputs,e.sliders])??[]).forEach((u,d)=>{let h=cx(u,t.at("inputs").at(d));if(h){if(r.has(h.id))return t.at("inputs").at(d).drop(`name "${h.id}" is used twice`);r.add(h.id),i.push(h)}});let l=e.view&&typeof e.view=="object"?e.view:{},s=[];if((ne([l.piles,l.series,e.piles,e.series])??[]).forEach((u,d)=>{let h=DI(u,r,t.at("view").at("piles").at(d));h&&s.push(h)}),!s.length)return t.drop("simulate has no pile it can work out");let c=P(l.per);return B({type:"simulate",title:R([e.title],80),t:n,inputs:F(i,CI,t,"inputs"),values:F(a,RI,t,"values"),view:l.kind==="chart"?"chart":"dots",per:c!==null&&c>0?c:void 0,start:O(l.start,40),piles:F(s,zI,t,"piles"),unit:O(e.unit,12),source:O(e.source,120)})}function _I(e){if(!e||typeof e!="object")return null;let t=O(e.name,24),n=P(e.to);if(!t||!EM.test(t)||xi(t)||n===null||n<=0)return null;let r=P(e.step),a=Math.max(r!==null&&r>0?r:1,n/OI),o=P(e.speed),i=o!==null&&o>0?Math.min(BI,n/o):LI;return B({name:t,to:n,step:a,unit:O(e.unit,12),seconds:i})}function DI(e,t,n){let r=R([e?.name,e?.label],40),a=R([e?.formula,e?.expr],300);if(!r||!a)return n.drop("pile needs a name and a formula");try{let o=Ya(Fa(a)).filter(i=>!t.has(i));if(o.length)return n.drop(`formula uses ${o.join(", ")}, which nothing gives`)}catch(o){return n.drop(`formula can't be read (${o.message})`)}return B({name:r,formula:a,adds:R([e.adds],40)})}var jn=S(Q(),1);var Pu=S(Q(),1);function Yy(e,t){return Math.round(Math.floor(e/t+1e-9)*t*1e9)/1e9}function RM(e,t){let n=[];for(let r=0;r*t<=e+1e-9;r++)n.push(Yy(r*t,t));return n}function hf(e){let t=10**Math.floor(Math.log10(e)),n=e/t;return(n<=1+1e-9?1:n<=2?2:n<=5?5:10)*t}function zM(e,t){return t>0?e!==void 0&&t/e<=600?e:hf(t/(e===void 0?150:600)):e??1}function OM(e,t,n,r){let o=[t,...n.slice(0,r+1)].findIndex(i=>e<i);return o<0?r+1:o}var Un=S(E(),1),HI=280,$I=14;function BM({piles:e,amounts:t,start:n,per:r,most:a,playing:o,unit:i,label:l}){let s=t.map(d=>Math.max(0,Math.round((d??0)/r))),c=Math.max(0,Math.round(n/r)),u=Math.max(1,...a.map(d=>Math.round(d/r)));return(0,Un.jsxs)(Un.Fragment,{children:[(0,Un.jsx)("div",{className:"hb-sim-piles",children:e.map((d,h)=>(0,Un.jsx)(II,{k:h,name:d.name,amount:t[h],counts:s,startDots:c,tallest:u,playing:o,unit:i},h))}),(0,Un.jsxs)("div",{className:"hb-legend",children:[(0,Un.jsxs)("span",{className:"hb-legend-item",children:[(0,Un.jsx)("i",{className:"hb-legend-dot",style:{background:Ce(0)}}),`${l??"Start"} (a dot is ${z(r,i,{full:!0})})`]}),e.map((d,h)=>(0,Un.jsxs)("span",{className:"hb-legend-item",children:[(0,Un.jsx)("i",{className:"hb-legend-dot",style:{background:Ce(h+1)}}),d.adds??d.name]},h))]})]})}function II({k:e,name:t,amount:n,counts:r,startDots:a,tallest:o,playing:i,unit:l}){let s=(0,Pu.useRef)(null),c=(0,Pu.useRef)([]),u=Ht(s),d=uf(),h=r[e],p=Math.max(20,Math.floor(u/$I)),b=u/p,x=Math.ceil(o/p)*b,y=n===null?"\u2013":z(n,l,{full:!0});return(0,Pu.useEffect)(()=>{let f=s.current;if(!f)return;let g=i&&!$t(),m=0,v=()=>{let w=cf(f,x);if(!w)return;let k=performance.now(),T=[1,2,3,4].map(C=>Bl(f,`--hb-chart-${C}`));for(c.current.length=Math.min(c.current.length,h);c.current.length<h;)c.current.push(g?k:0);let N=!1;w.ctx.clearRect(0,0,w.width,w.height);for(let C=0;C<h;C++){let A=Math.min(1,(k-c.current[C])/HI);A<1&&(N=!0),w.ctx.fillStyle=T[OM(C,a,r,e)],w.ctx.beginPath(),w.ctx.arc(C%p*b+b/2,w.height-(Math.floor(C/p)*b+b/2),b*.38*A,0,Math.PI*2),w.ctx.fill()}N&&(m=requestAnimationFrame(v))};return v(),()=>cancelAnimationFrame(m)},[h,r.join(),a,u,x,d]),(0,Un.jsxs)("div",{className:"hb-sim-pile",children:[(0,Un.jsx)("div",{className:"hb-sim-pile-name",children:t}),(0,Un.jsx)("div",{className:"hb-sim-amount",children:y}),(0,Un.jsx)("canvas",{ref:s,className:"hb-sim-canvas",style:{height:x},role:"img","aria-label":`${t}: ${y}, ${h} dots`})]})}var _M=S(Q(),1);var nr=S(E(),1),Xu=220,Ho={left:52,right:12,top:10,bottom:22};function DM({piles:e,lines:t,times:n,index:r,unit:a}){let o=(0,_M.useRef)(null),i=Ht(o),l=n[n.length-1],s=Math.max(1e-9,...t.flat().map(g=>g??0)),c=hf(s/4),u=Math.ceil(s/c)*c,d=hf(l/5),h=g=>Ho.left+g/l*(i-Ho.left-Ho.right),p=g=>Xu-Ho.bottom-g/u*(Xu-Ho.top-Ho.bottom),b=Array.from({length:Math.round(u/c)+1},(g,m)=>m*c),x=Array.from({length:Math.floor(l/d+1e-9)+1},(g,m)=>m*d),y=n[r],f=e.map((g,m)=>`${g.name} ${LM(t[m][r],a)}`).join(", ");return(0,nr.jsxs)("div",{ref:o,className:"hb-sim-chart",children:[(0,nr.jsxs)("svg",{width:"100%",height:Xu,viewBox:`0 0 ${i} ${Xu}`,role:"img","aria-label":`Line chart at ${z(y)}: ${f}`,children:[b.map(g=>(0,nr.jsxs)("g",{children:[(0,nr.jsx)("line",{x1:Ho.left,x2:i-Ho.right,y1:p(g),y2:p(g),className:"hb-sim-grid"}),(0,nr.jsx)("text",{x:Ho.left-6,y:p(g)+4,textAnchor:"end",children:z(g,a)})]},g)),x.map(g=>(0,nr.jsx)("text",{x:h(g),y:Xu-6,textAnchor:"middle",children:z(g)},g)),e.map((g,m)=>{let v=vi(t[m].slice(0,r+1).map((k,T)=>k===null?null:[h(n[T]),p(k)])),w=t[m][r];return(0,nr.jsxs)("g",{style:{color:Ce(m+1)},children:[v.map((k,T)=>(0,nr.jsx)("polyline",{points:k.pts.map(([N,C])=>`${N.toFixed(1)},${C.toFixed(1)}`).join(" "),className:"hb-sim-line"},T)),w!==null&&(0,nr.jsx)("circle",{cx:h(y),cy:p(w),r:4.5,className:"hb-sim-point"})]},m)})]}),(0,nr.jsx)("div",{className:"hb-legend",children:e.map((g,m)=>(0,nr.jsxs)("span",{className:"hb-legend-item",children:[(0,nr.jsx)("i",{className:"hb-legend-dot",style:{background:Ce(m+1)}}),g.name,(0,nr.jsx)("span",{className:"hb-legend-value",children:LM(t[m][r],a)})]},m))})]})}function LM(e,t){return e==null?"\u2013":z(e,t,{full:!0})}var Ot=S(E(),1);function $M(e){let{title:t,t:n,inputs:r,values:a,piles:o,unit:i,source:l}=e,s=(0,jn.useRef)(null),c=(0,jn.useRef)(n.to),[u,d]=Dn({door:"identity",initial:()=>Object.fromEntries(r.map(M=>[M.id,M.value])),revive:M=>{if(!M||typeof M!="object"||Array.isArray(M))return null;let X=new Set(r.map(W=>W.id)),ee={};for(let[W,D]of Object.entries(M))X.has(W)&&typeof D=="number"&&isFinite(D)&&(ee[W]=D);return ee},stored:M=>M}),h=(0,jn.useMemo)(()=>new Map(Object.entries(u)),[u]),[p,b]=Dn({door:"identity",field:"~view",initial:()=>e.view,revive:M=>M==="dots"||M==="chart"?M:null,stored:M=>M}),[x,y]=(0,jn.useState)(n.to),[f,g]=(0,jn.useState)(!1),m=(0,jn.useMemo)(()=>o.map(M=>Fa(M.formula)),[o]),v=(0,jn.useMemo)(()=>new Map([...a,...h]),[a,h]),w=(0,jn.useMemo)(()=>RM(n.to,n.step),[n]),k=(0,jn.useMemo)(()=>HM(m,v,n.name,w),[m,v,n.name,w]),T=(0,jn.useMemo)(()=>{let M=new Map([...a,...r.map(ee=>[ee.id,ee.max])]),X=HM(m,M,n.name,[n.to]);return m.map((ee,W)=>Math.max(0,X[W][0]??0,...k[W].map(D=>D??0)))},[m,a,r,k,n]),N=zM(e.per,T.reduce((M,X)=>M+X,0)),C=Math.round(x/n.step),A=k.map(M=>M[C]??null);jI(f,()=>g(!1),c,n,y),PI(s,f,()=>g(!1));function H(){if(f)return g(!1);c.current>=n.to&&(c.current=0,y(0)),g(!0)}function I(M){g(!1),c.current=M,y(M)}return(0,Ot.jsxs)("div",{ref:s,className:"hb-card hb-sim",children:[(0,Ot.jsxs)("div",{className:"hb-sim-head",children:[t&&(0,Ot.jsx)("div",{className:"hb-card-title",children:(0,Ot.jsx)(de,{text:t})}),(0,Ot.jsxs)("div",{className:"hb-sim-switch",role:"group","aria-label":"View",children:[(0,Ot.jsx)("button",{type:"button","aria-pressed":p==="dots",onClick:()=>b("dots"),children:"Dots"}),(0,Ot.jsx)("button",{type:"button","aria-pressed":p==="chart",onClick:()=>b("chart"),children:"Line chart"})]})]}),(0,Ot.jsxs)("div",{className:"hb-sim-controls",children:[(0,Ot.jsxs)("button",{type:"button",className:"hb-pill hb-pill-solid hb-sim-play",onClick:H,children:[(0,Ot.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24","aria-hidden":"true",fill:"currentColor",children:(0,Ot.jsx)("path",{d:f?"M7 5h3.5v14H7zM13.5 5H17v14h-3.5z":"M8 5.5v13l10.5-6.5z"})}),f?"Pause":"Play"]}),(0,Ot.jsxs)("label",{className:"hb-calc-slider hb-sim-time",children:[(0,Ot.jsxs)("span",{className:"hb-calc-head",children:[(0,Ot.jsx)("span",{className:"hb-calc-label",children:n.unit?UI(n.unit):n.name}),(0,Ot.jsx)("span",{className:"hb-calc-value",children:`${z(x)} of ${z(n.to)}`})]}),(0,Ot.jsx)("input",{type:"range",className:"hb-range",min:0,max:n.to,step:n.step,value:x,"aria-label":n.unit??n.name,onChange:M=>I(Number(M.target.value))})]}),r.map(M=>(0,Ot.jsx)(sx,{input:M,value:h.get(M.id)??M.value,onMove:X=>d({...u,[M.id]:X})},M.id))]}),p==="dots"?(0,Ot.jsx)(BM,{piles:o,amounts:A,start:k[0][0]??0,per:N,most:T,playing:f,unit:i,label:e.start}):(0,Ot.jsx)(DM,{piles:o,lines:k,times:w,index:C,unit:i}),l&&(0,Ot.jsx)(Vs,{text:l})]})}function UI(e){return e.charAt(0).toUpperCase()+e.slice(1)}function HM(e,t,n,r){let a=rp(Fg);return e.map(o=>r.map(i=>hl(o,new Map(t).set(n,i),a)))}function jI(e,t,n,r,a){(0,jn.useEffect)(()=>{if(!e)return;let o=performance.now(),i=requestAnimationFrame(function l(s){if(n.current=Math.min(r.to,n.current+(s-o)/1e3*(r.to/r.seconds)),o=s,a(Yy(n.current,r.step)),n.current>=r.to)return t();i=requestAnimationFrame(l)});return()=>cancelAnimationFrame(i)},[e])}function PI(e,t,n){(0,jn.useEffect)(()=>{if(!t||!e.current||typeof IntersectionObserver>"u")return;let r=new IntersectionObserver(([a])=>{a.isIntersecting||n()});return r.observe(e.current),()=>r.disconnect()},[t])}function IM(e,t){let n=ne([e.items,e.steps])??[],r=[];return n.forEach((a,o)=>{let i=R([a?.title,a?.label],80);if(!i){t.at("items").at(o).drop("step needs a title");return}let l=P(a.tick);r.push(B({title:i,text:R([a.text,a.body,a.description],600),node:bi(a.node),image:De(a.image),holds:XI(a.holds,t.at("items").at(o).at("holds")),send:a.send===!0?!0:void 0,tick:l!==null&&Number.isInteger(l)&&l>=1&&l<=20?l:void 0}))}),r.length?B({type:"steps",title:O(e.title,80),for:bi(e.for)??bi(e.flow),items:F(r,12,t,"steps")}):t.drop("steps has no titled step")}function XI(e,t){if(!e||typeof e!="object"||Array.isArray(e))return;let n={};for(let[r,a]of Object.entries(e).slice(0,10)){let o=bi(r),i=o===void 0?void 0:Ly(a,t.at(o));o!==void 0&&i!==void 0&&(n[o]=i)}return Object.keys(n).length?n:void 0}var Bi=S(Q(),1);var zn=S(E(),1);function UM({title:e,for:t,items:n}){let r=Ct(),[a,o]=(0,Bi.useState)(0),[i,l]=(0,Bi.useState)(()=>new Set),s=$S(),c=(0,Bi.useRef)(null),u=n[a],d=b=>o(Math.max(0,Math.min(n.length-1,b)));(0,Bi.useEffect)(()=>{t!==void 0&&s(t,{steps:n,at:a,from:c.current}),c.current=a},[t,n,a,s]),(0,Bi.useEffect)(()=>()=>{t!==void 0&&s(t,void 0)},[t,s]);function h(b){if(b.key==="ArrowRight")d(a+1);else if(b.key==="ArrowLeft")d(a-1);else return;b.preventDefault()}let p=r&&u.image&&!i.has(a)?u.image:void 0;return(0,zn.jsxs)("div",{className:"hb-card hb-steps",role:"group","aria-label":e??"Steps",onKeyDown:h,children:[(0,zn.jsxs)("div",{className:"hb-steps-head",children:[e&&(0,zn.jsx)("div",{className:"hb-card-title",children:e}),(0,zn.jsx)("span",{className:"hb-steps-place",children:`${a+1} of ${n.length}`})]}),(0,zn.jsxs)("div",{className:"hb-steps-body","aria-live":"polite",children:[(0,zn.jsx)("div",{className:"hb-steps-title",children:u.title}),u.text&&(0,zn.jsx)("p",{className:"hb-steps-text",children:(0,zn.jsx)(de,{text:u.text})}),p&&(0,zn.jsx)("img",{className:"hb-steps-photo",src:p,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>l(b=>new Set(b).add(a))},a)]}),(0,zn.jsxs)("div",{className:"hb-steps-foot",children:[(0,zn.jsx)("div",{className:"hb-steps-dots",children:n.map((b,x)=>(0,zn.jsx)("button",{type:"button",className:x===a?"hb-steps-dot hb-steps-dot-on":"hb-steps-dot","aria-label":`Step ${x+1}: ${b.title}`,"aria-current":x===a?"step":void 0,onClick:()=>d(x)},x))}),(0,zn.jsxs)("div",{className:"hb-steps-moves",children:[(0,zn.jsx)("button",{type:"button",className:"hb-pill",disabled:a===0,onClick:()=>d(a-1),children:"Back"}),(0,zn.jsx)("button",{type:"button",className:"hb-pill hb-pill-solid",disabled:a===n.length-1,onClick:()=>d(a+1),children:"Next"})]})]})]})}function jM(e,t){let n=P(e.count);if(n===null)return t.drop("streak needs a numeric count");let r=[];(Array.isArray(e.days)?e.days:[]).forEach((l,s)=>{let c=O(l?.label,4);if(!c){t.at("days").at(s).drop("day has no label");return}r.push(B({label:c,date:O(l.date,3),done:l.done===!0,today:l.today===!0}))});let o=O(e.label,30)??"Current streak",i=O(e.unit,12)??"days";return{type:"streak",count:n,label:o,unit:i,days:F(r,7,t,"days")}}var On=S(E(),1);function YI(e,t){return e===1&&t.endsWith("s")?t.slice(0,-1):t}function PM({count:e,label:t,unit:n,days:r}){return(0,On.jsxs)("div",{className:"hb-card hb-streak",children:[(0,On.jsxs)("div",{className:"hb-streak-head",children:[(0,On.jsxs)("div",{children:[(0,On.jsx)("div",{className:"hb-streak-label",children:t}),(0,On.jsxs)("div",{className:"hb-streak-count",children:[Yt(e,{digits:3})," ",(0,On.jsx)("span",{children:YI(e,n)})]})]}),(0,On.jsx)("span",{className:"hb-streak-medal",children:(0,On.jsx)(Ae,{name:"star",size:24,stroke:2.4})})]}),r.length>0&&(0,On.jsx)("div",{className:"hb-streak-week",style:{gridTemplateColumns:`repeat(${r.length}, minmax(0, 1fr))`},children:r.map((a,o)=>(0,On.jsxs)("div",{className:a.today?"hb-streak-day hb-streak-today":"hb-streak-day",children:[(0,On.jsx)("span",{className:"hb-streak-day-label",children:a.label}),a.done?(0,On.jsx)("span",{className:"hb-streak-done",children:(0,On.jsx)(Ae,{name:"check",size:15,stroke:2.6})}):(0,On.jsx)("span",{className:"hb-streak-date",children:a.date??"\xB7"}),(0,On.jsx)("span",{className:"hb-streak-dot"})]},o))})]})}var FI=8,qI=14,KI=32,GI=18,VI=3,Fy=24,qy=40,Ky=120,WI=["title","label","name","caption","text"],ZI=["subtitle","value","text","caption","note","description"];function QI(e){let t=Dt(e,Ky);if(t===e)return t;let n=e.slice(0,Ky-1),r=n.search(/\s\S*$/);if(r>Ky/2)return t;let a=n.slice(0,Math.max(r,0)).replace(/[\s,;:.–—-]+$/,"");return a?`${a}\u2026`:""}function XM(e,t,n,r){let a=ne([e.items,e.tiles]);if(!a)return t.drop("tiles needs items");let o=[];return a.forEach((i,l)=>{let s=nU(i);if(!s){t.at("items").at(l).drop("tile has no title");return}if(Ze(s.ask)||Ze(s.run)){t.at("items").at(l).drop(Nn);return}let c=tU(i,t.at("items").at(l).at("facts"));o.push({...s,...c&&{facts:c},...xt(i,t.at("items").at(l),n,r)})}),o.length?{type:"tiles",items:JI(F(o,FI,t,"tiles"))}:t.drop("tiles has no item with a title")}function YM(e){return e.some(t=>t.value!==void 0||t.badge!==void 0||t.pick===!0||!!t.facts?.length)}function JI(e){let t=!1;return e.map(n=>{if(!n.pick)return n;if(!t)return t=!0,n;let{pick:r,...a}=n;return a})}function eU(e){let t=en(e,1/0);return t!==void 0&&t.length<=qI?t:void 0}function tU(e,t){if(!e||typeof e!="object"||!Array.isArray(e.facts))return;let n=[];if(e.facts.forEach((r,a)=>{let o=Array.isArray(r),i=o?O(r[0],Fy):O(r?.label,Fy)??O(r?.name,Fy),l=o?en(r[1],qy):en(r?.value,qy)??en(r?.text,qy);if(i===void 0||l===void 0){t.at(a).drop("fact needs a label and a value");return}n.push({label:i,value:l})}),!!n.length)return F(n,VI,t,"facts")}function nU(e){if(!e||typeof e!="object")return null;let t=WI.find(o=>O(e[o])!==void 0);if(!t)return null;let n=eU(e.value),r=[];for(let o of ZI){if(o==="value"&&n!==void 0)continue;let i=en(e[o],1/0);o!==t&&i!==void 0&&r.push(i)}let a=r.length&&QI(r.join(" \xB7 "))||void 0;return B({title:O(e[t],40),subtitle:a,image:De(e.image),icon:ma(e.icon),ask:O(e.ask,300),run:O(e.run,300),value:n,valueLabel:n===void 0?void 0:O(e.value_label,KI),badge:rU(e.badge),pick:e.pick===!0?!0:void 0})}function rU(e){let t=O(e,80);return t===void 0?void 0:Dt(t,GI)}var Ta=S(Q(),1);var ae=S(E(),1),FM=[1,4,8,3,6];function KM({items:e}){return YM(e)?(0,ae.jsx)(cU,{items:e}):(0,ae.jsx)("div",{className:"hb-tiles",children:e.map((t,n)=>(0,ae.jsx)(oU,{tile:t,wash:FM[n%FM.length],id:`items.${n}`},n))})}function aU(e,t,n){if(e.run)return()=>t(e.run);if(e.ask)return()=>n(e.ask)}function oU({tile:e,wash:t,id:n}){let{send:r,fill:a}=(0,Ta.useContext)(ye),{chatActions:o}=(0,Ta.useContext)(ce),i=Ct(),l=ct({info:e.info,title:e.infoTitle??e.title,id:n}),[s,c]=(0,Ta.useState)(!1),u=aU(e,r,a),d=`var(--hb-chart-${t})`,h=(0,ae.jsxs)(ae.Fragment,{children:[i&&e.image&&!s&&(0,ae.jsx)("img",{src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>c(!0)}),e.icon&&(0,ae.jsx)("span",{className:"hb-tile-icon",children:(0,ae.jsx)(Ae,{name:e.icon,size:18,stroke:2.2})}),(0,ae.jsxs)("span",{className:"hb-tile-text",children:[(0,ae.jsx)("span",{className:"hb-tile-title",children:e.title}),e.subtitle&&(0,ae.jsx)("span",{className:"hb-tile-subtitle",children:e.subtitle})]})]}),p={background:`linear-gradient(140deg, ${d}, color-mix(in srgb, ${d} 55%, #140c24))`},b=l.has&&!u?l.open:void 0,x=u?(0,ae.jsx)("button",{type:"button",className:"hb-tile",disabled:!o,onClick:o?u:void 0,title:o?e.run:"No chat here.",style:p,children:h}):(0,ae.jsx)("div",{className:b?"hb-tile hb-tile-static hb-tile-open":"hb-tile hb-tile-static",style:p,onClick:b,children:h});return l.has?(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("div",{className:"hb-tile-cell",children:[x,l.mark]}),(0,ae.jsx)(Br,{peek:l.peek})]}):x}var qM=44;function iU(e){if(e.run)return{label:Dt(e.run,qM),run:e.run};if(e.ask)return{label:Dt(e.ask,qM),ask:e.ask}}function lU(e){if(e.value===void 0&&e.badge===void 0)return;let t={};return e.value!==void 0&&(t.value=e.value),e.valueLabel!==void 0&&(t.label=e.valueLabel),e.badge!==void 0&&(t.badge=e.badge),e.pick&&(t.pick=!0),t}function sU(e,t,n){if(!t.length)return 0;if(n>0&&e>=n-2)return t.length-1;let r=0;return t.forEach((a,o)=>{Math.abs(a-e)<Math.abs(t[r]-e)&&(r=o)}),r}function cU({items:e}){let n=bp()&&e.length>1,r=(0,Ta.useRef)(null),[a,o]=(0,Ta.useState)(0),i=()=>{let u=r.current;if(!u)return;let d=Array.from(u.querySelectorAll(":scope > .hb-opt"));if(!d.length)return;let h=d[0].offsetLeft;o(sU(u.scrollLeft,d.map(p=>p.offsetLeft-h),u.scrollWidth-u.clientWidth))},l=Math.min(a,e.length-1),s=e.some(u=>!!u.info?.length),c=uU(e.map(u=>u.value??""));return(0,ae.jsx)("div",{className:n?"hb-opts hb-opts-row":"hb-opts",...n?{"data-at":l}:{},children:(0,ae.jsxs)(Va,{has:s,inline:!n,children:[(0,ae.jsx)("div",{className:"hb-opts-strip",ref:r,onScroll:n?i:void 0,children:e.map((u,d)=>(0,ae.jsx)(hU,{tile:u,id:`items.${d}`,figure:c},d))}),n&&(0,ae.jsx)("div",{className:"hb-opts-dots","aria-hidden":"true",children:e.map((u,d)=>(0,ae.jsx)("span",{className:d===l?"hb-opts-dot hb-opts-dot-on":"hb-opts-dot"},d))})]})})}function uU(e){let t=Math.max(0,...e.map(n=>n.length));return t<=7?"":t<=10?" hb-opt-value-long":" hb-opt-value-longer"}var GM=()=>(0,ae.jsx)("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.4",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,ae.jsx)("path",{d:"m9 5 7 7-7 7"})});function hU({tile:e,id:t,figure:n}){let{send:r,fill:a}=(0,Ta.useContext)(ye),{chatActions:o}=(0,Ta.useContext)(ce),i=Ct(),[l,s]=(0,Ta.useState)(!1),c=iU(e),u=ct({info:e.info,title:e.infoTitle??e.title,id:t,act:c,sum:lU(e)}),d=e.badge!==void 0&&(0,ae.jsx)("span",{className:e.pick?"hb-chip hb-opt-badge hb-opt-badge-pick":"hb-chip hb-chip-plain hb-opt-badge",children:e.badge}),h=e.pick&&e.badge===void 0&&(0,ae.jsx)("span",{className:"hb-opt-tick",role:"img","aria-label":"Recommended",children:(0,ae.jsx)(Ae,{name:"check",size:13,stroke:3})}),p=d||h,b=e.value!==void 0,x=(0,ae.jsxs)(ae.Fragment,{children:[i&&e.image&&!l&&(0,ae.jsx)("span",{className:"hb-opt-photo",children:(0,ae.jsx)("img",{src:e.image,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>s(!0)})}),b&&(0,ae.jsxs)("span",{className:"hb-opt-top",children:[(0,ae.jsxs)("span",{className:"hb-opt-figure",children:[(0,ae.jsx)("span",{className:`hb-opt-value${n}`,children:e.value}),e.valueLabel&&(0,ae.jsx)("span",{className:"hb-opt-value-label",children:e.valueLabel})]}),p]}),(0,ae.jsxs)("span",{className:"hb-opt-name",children:[e.icon&&(0,ae.jsx)(Ae,{name:e.icon,size:18,stroke:2}),(0,ae.jsx)("span",{className:"hb-opt-title",children:e.title}),!b&&p]}),e.subtitle&&(0,ae.jsx)("span",{className:"hb-opt-sub",children:e.subtitle}),e.facts&&(0,ae.jsx)("span",{className:"hb-opt-facts",children:e.facts.map((g,m)=>(0,ae.jsxs)("span",{className:"hb-opt-fact",children:[(0,ae.jsx)("span",{className:"hb-opt-fact-label",children:g.label}),(0,ae.jsx)("span",{className:"hb-opt-fact-value",children:g.value})]},m))})]}),y=e.pick?"hb-opt hb-opt-pick":"hb-opt";if(u.has)return(0,ae.jsx)(dU,{cls:y,title:e.title,details:u,children:x});if(!c)return(0,ae.jsx)("div",{className:`${y} hb-opt-static`,children:x});let f=()=>{c.run?r(c.run):c.ask&&a(c.ask)};return(0,ae.jsxs)("button",{type:"button",className:`${y} hb-opt-act`,disabled:!o,onClick:o?f:void 0,title:o?c.run??c.ask:"No chat here.",children:[x,(0,ae.jsxs)("span",{className:"hb-opt-more",children:[(0,ae.jsx)("span",{className:"hb-opt-more-label",children:c.label}),(0,ae.jsx)(GM,{})]})]})}function dU({cls:e,title:t,details:n,children:r}){let a=o=>{o.stopPropagation(),n.open()};return(0,ae.jsxs)(ae.Fragment,{children:[(0,ae.jsxs)("div",{className:`${e} hb-opt-open`,onClick:n.open,children:[r,(0,ae.jsxs)("button",{ref:n.opener.ref,type:"button",className:"hb-opt-more","aria-expanded":n.opener.expanded,"aria-label":`Look inside: ${t}`,onClick:a,children:[(0,ae.jsx)("span",{className:"hb-opt-more-label",children:"Look inside"}),(0,ae.jsx)(GM,{})]})]}),(0,ae.jsx)(Br,{peek:n.peek})]})}var VM=14;function WM(e,t,n,r){let a=pU(e,t);if(!a)return t.drop("timeline needs groups");let o=[];return a.forEach(({group:i,at:l})=>{let s=ne([i?.items,i?.events,i?.stops,i?.steps]);if(!s){l.drop("group has no items list");return}let c=[];if(s.forEach((u,d)=>{let h=fU(u);if(!h){l.at("items").at(d).drop("stop has no title");return}c.push({...h,...xt(u,l.at("items").at(d),n,r)})}),!c.length){l.drop("group has no stop with a title");return}o.push({label:O(i.label,50)??"",items:F(c,12,l,"stops")})}),o.length?B({type:"timeline",title:O(e.title,60),groups:F(o,14,t,"groups")}):t.drop("timeline has no group with a stop")}function pU(e,t){if(Array.isArray(e.groups))return e.groups.map((r,a)=>({group:r,at:t.at("groups").at(a)}));let n=ne([e.events,e.items,e.steps,e.stops]);return n?[{group:{label:"",items:n},at:t}]:null}function fU(e){if(!e||typeof e!="object")return null;let t=R([e.title,e.name,e.label,e.activity,e.event],80),n=O(e.time,60),r=Ye([e.note,e.text,e.description,e.detail],160);return!t&&n&&n.length>VM&&(t=n,n=void 0),t?B({time:n?.slice(0,VM),title:t,place:R([e.place,e.location],60),note:r,icon:ma(e.icon)}):null}var nn=S(E(),1),Gy=e=>`${Math.round(e)}\xB0`;function bU({counts:e}){let t=[];e.need?(e.overdue&&t.push((0,nn.jsxs)("span",{className:"hb-brief-bad",children:[e.overdue," overdue"]},"o")),t.push((0,nn.jsxs)("span",{children:[e.need," need you"]},"n"))):t.push((0,nn.jsx)("span",{children:"Nothing needs you today"},"n"));let n=e.handled?(0,nn.jsxs)("span",{className:"hb-brief-good",children:["\u2713 ",e.handled," handled"]}):null,r=t.flatMap((a,o)=>o?[", ",a]:[a]);return(0,nn.jsxs)("p",{className:"hb-brief-line",children:[r,n&&(0,nn.jsxs)(nn.Fragment,{children:[", and ",n]}),"."]})}function ZM({greeting:e,date:t,place:n,temp:r,condition:a,high:o,low:i,sky:l,counts:s}){let c=[o!==void 0?`H ${Gy(o)}`:null,i!==void 0?`L ${Gy(i)}`:null].filter(Boolean).join(" \xB7 ");return(0,nn.jsxs)("section",{className:`hb-brief hb-brief-${l}`,children:[(0,nn.jsxs)("div",{className:"hb-brief-top",children:[(0,nn.jsxs)("div",{className:"hb-brief-hello",children:[(t||n)&&(0,nn.jsx)("span",{className:"hb-brief-date",children:[t,n].filter(Boolean).join(" \xB7 ")}),(0,nn.jsx)("h2",{children:e})]}),r!==void 0&&(0,nn.jsxs)("div",{className:"hb-brief-wx",children:[(0,nn.jsx)("span",{className:"hb-brief-temp",children:Gy(r)}),(0,nn.jsx)("span",{className:"hb-brief-sky",children:[a,c].filter(Boolean).join(" \xB7 ")})]})]}),(0,nn.jsx)(bU,{counts:s})]})}var mU=["clear","cloud","rain","snow","storm","fog","night"],Vy=e=>{let t=P(e);return t!==null&&t>=0?Math.floor(t):0};function QM(e,t){let n=R([e.greeting],80);if(!n)return t.drop("briefing needs a greeting");let r=e.counts??{};return B({type:"briefing",greeting:n,date:R([e.date],40),place:R([e.place],60),temp:P(e.temp)??void 0,condition:R([e.condition],40),high:P(e.high)??void 0,low:P(e.low)??void 0,sky:mU.includes(e.sky)?e.sky:"clear",counts:{overdue:Vy(r.overdue),need:Vy(r.need),handled:Vy(r.handled)}})}var _l=S(Q(),1);var Pn=S(E(),1);function gU({idea:e,group:t}){let{fill:n}=(0,_l.useContext)(ye),{chatActions:r}=(0,_l.useContext)(ce),a=Ct(),[o,i]=(0,_l.useState)(!1);return(0,Pn.jsxs)("button",{type:"button",className:"hb-prep-idea",disabled:!r,onClick:r?()=>n(`Tell me more about ${e.title} for ${t}`):void 0,children:[a&&!o&&(0,Pn.jsx)("img",{src:e.photo,alt:"",loading:"lazy",referrerPolicy:"no-referrer",onError:()=>i(!0)}),(0,Pn.jsxs)("span",{className:"hb-prep-cap",children:[e.title,e.note&&(0,Pn.jsx)("small",{children:e.note})]})]})}function xU({group:e}){let{fill:t}=(0,_l.useContext)(ye),{chatActions:n}=(0,_l.useContext)(ce);return(0,Pn.jsxs)("article",{className:"hb-prep-group",children:[(0,Pn.jsxs)("div",{className:"hb-prep-head",children:[(0,Pn.jsx)("span",{className:"hb-prep-title",children:e.title}),e.date&&(0,Pn.jsx)("span",{className:"hb-prep-date",children:e.date})]}),(0,Pn.jsx)("div",{className:"hb-prep-grid",children:e.ideas.map((r,a)=>(0,Pn.jsx)(gU,{idea:r,group:e.title},a))}),e.ask&&(0,Pn.jsx)("button",{type:"button",className:"hb-prep-ask",disabled:!n,onClick:n?()=>t(e.ask.text):void 0,children:e.ask.label})]})}function JM({groups:e}){return(0,Pn.jsxs)("div",{className:"hb-prep",children:[(0,Pn.jsx)("span",{className:"hb-prep-label",children:"Prepared for you"}),e.map((t,n)=>(0,Pn.jsx)(xU,{group:t},n))]})}function eE(e,t){let n=[];return(Array.isArray(e.groups)?e.groups:[]).slice(0,2).forEach((r,a)=>{let o=R([r?.title],60),i=(Array.isArray(r?.ideas)?r.ideas:[]).map(c=>{let u=R([c?.title],40),d=De(c?.photo);return!u||!d||Ze(u)?null:B({title:u,note:R([c?.note],80),photo:d,link:De(c?.link)})}).filter(Boolean).slice(0,4);if(!o||i.length<2){t.at("groups").at(a).drop("a group needs a title and 2-4 ideas");return}let l=R([r?.ask?.label],40),s=R([r?.ask?.text],160);n.push(B({title:o,date:R([r?.date],30),ideas:i,ask:l&&s&&!Ze(s)?{label:l,text:s}:void 0}))}),n.length?{type:"prepared",groups:n}:t.drop("prepared has no group with ideas")}var yU=["overdue","today","soon","open"],vU=["closed","tracking","protected"],tE=(e,t,n)=>(Array.isArray(e)?e:[]).map(r=>R([r],n)).filter(r=>!!r).slice(0,t);function nE(e){if(!e||typeof e!="object")return;let t=B({from:R([e.from],120),received:R([e.received],40),about:tE(e.about,4,60),trail:tE(e.trail,8,80)});return t.from||t.about.length||t.trail.length?t:void 0}function rE(e,t){let n=[];(Array.isArray(e.need)?e.need:[]).slice(0,20).forEach((a,o)=>{let i=R([a?.id],40),l=R([a?.title],80);if(!i||!l){t.at("need").at(o).drop("card needs an id and a title");return}let s=R([a?.help],120),c=De(a?.link?.url),u=R([a?.link?.label],40);n.push(B({id:i,title:l,amount:R([a?.amount],20),state:yU.includes(a?.state)?a.state:"open",stateText:R([a?.stateText],60),help:s&&!Ze(s)?s:void 0,link:c&&u?{label:u,url:c}:void 0,details:nE(a?.details)}))});let r=[];return(Array.isArray(e.handled)?e.handled:[]).slice(0,6).forEach((a,o)=>{let i=R([a?.id],40),l=R([a?.title],80);if(!i||!l||!vU.includes(a?.kind)){t.at("handled").at(o).drop("row needs an id, a title, a kind");return}r.push(B({id:i,title:l,amount:R([a?.amount],20),kind:a.kind,verb:R([a?.verb],30)??"",why:R([a?.why],120),reopen:a?.reopen===!0?!0:void 0,details:nE(a?.details)}))}),{type:"tracker",need:n,handled:r}}var sa=S(Q(),1);var fe=S(E(),1),aE="hermes-genui.tracker.view",Wy="hermes-genui.tracker.handled";function Zy(e){try{return localStorage.getItem(e)}catch{return null}}function oE(e,t){try{localStorage.setItem(e,t)}catch{}}function iE({d:e}){return e?(0,fe.jsxs)("details",{className:"hb-tr-details",children:[(0,fe.jsx)("summary",{children:"Details"}),(0,fe.jsxs)("dl",{children:[e.from&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("dt",{children:"From"}),(0,fe.jsx)("dd",{children:e.from})]}),e.received&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("dt",{children:"Received"}),(0,fe.jsx)("dd",{children:e.received})]}),e.about.length>0&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("dt",{children:"About"}),(0,fe.jsx)("dd",{children:e.about.join(" \xB7 ")})]}),e.trail.length>0&&(0,fe.jsxs)(fe.Fragment,{children:[(0,fe.jsx)("dt",{children:"So far"}),(0,fe.jsx)("dd",{children:e.trail.join(" \u2192 ")})]})]})]}):null}function wU({card:e}){let{fill:t}=(0,sa.useContext)(ye),{externalResources:n,chatActions:r}=(0,sa.useContext)(ce);return(0,fe.jsxs)("article",{className:`hb-tr-card hb-tr-${e.state}`,children:[(0,fe.jsxs)("div",{className:"hb-tr-top",children:[(0,fe.jsx)("span",{className:"hb-tr-title",children:e.title}),e.amount&&(0,fe.jsx)("span",{className:"hb-tr-amount",children:e.amount})]}),e.stateText&&(0,fe.jsx)("span",{className:`hb-tr-pill hb-tr-pill-${e.state}`,children:e.stateText}),(e.link||e.help)&&(0,fe.jsxs)("div",{className:"hb-tr-acts",children:[e.link&&(n?(0,fe.jsxs)("a",{className:"hb-tr-go",href:e.link.url,target:"_blank",rel:"noreferrer",children:[e.link.label," \u2197"]}):(0,fe.jsxs)("span",{children:[e.link.label," (link unavailable)"]})),e.help&&(0,fe.jsx)("button",{type:"button",className:"hb-tr-help",disabled:!r,onClick:r?()=>t(e.help):void 0,children:e.help})]}),(0,fe.jsx)(iE,{d:e.details})]})}function kU({row:e,onReopen:t}){let{trackerManagement:n}=(0,sa.useContext)(ce);return(0,fe.jsxs)("article",{className:`hb-tr-row hb-tr-${e.kind}`,children:[(0,fe.jsxs)("div",{className:"hb-tr-top",children:[(0,fe.jsxs)("span",{className:"hb-tr-title",children:[e.title,e.amount?` \xB7 ${e.amount}`:""]}),(0,fe.jsx)("span",{className:"hb-tr-verb",children:e.kind==="closed"?`\u2713 ${e.verb}`:e.verb})]}),e.why&&(0,fe.jsx)("span",{className:"hb-tr-why",children:e.why}),n&&e.reopen&&(0,fe.jsx)("button",{type:"button",className:"hb-tr-link",onClick:()=>t(e.id),children:"Reopen"}),(0,fe.jsx)(iE,{d:e.details})]})}function lE({need:e,handled:t}){let{rest:n}=(0,sa.useContext)(ye),{trackerManagement:r}=(0,sa.useContext)(ce),[a,o]=(0,sa.useState)(()=>r&&Zy(aE)==="done"?"done":"need"),[i,l]=(0,sa.useState)([]),[s,c]=(0,sa.useState)(!1),u=r?t.filter(b=>!i.includes(b.id)):t;(0,sa.useEffect)(()=>{if(!r)return;let b=Number(Zy(Wy));oE(Wy,String(t.length)),Zy(Wy)!==null&&Number.isFinite(b)&&t.length>b&&b>0&&c(!0)},[t.length,r]);let d=b=>{o(b),r&&oE(aE,b)},h=b=>{r&&(l(x=>[...x,b]),n?.(`/assistant/items/${b}`,{method:"POST",body:{status:"suggested"}}))},p=e.some(b=>b.state==="overdue");return(0,fe.jsxs)("div",{className:"hb-tr",children:[!r&&(0,fe.jsx)("div",{className:"hb-text",role:"note",children:"Tracker snapshot. Reopening items is unavailable in this view."}),(0,fe.jsxs)("div",{className:"hb-tr-switch",role:"tablist","aria-label":"Needs you or handled",children:[(0,fe.jsxs)("button",{type:"button",role:"tab","aria-selected":a==="need",onClick:()=>d("need"),children:["Needs you ",(0,fe.jsx)("span",{className:`hb-tr-badge${p?" hb-tr-badge-red":""}`,children:e.length})]}),(0,fe.jsxs)("button",{type:"button",role:"tab","aria-selected":a==="done",onClick:()=>d("done"),children:["Handled ",(0,fe.jsxs)("span",{className:`hb-tr-badge hb-tr-badge-green${r&&s?" hb-tr-pulse":""}`,children:["\u2713 ",u.length]})]})]}),(0,fe.jsx)("div",{className:"hb-tr-list",role:"tabpanel",children:a==="need"?e.length?e.map(b=>(0,fe.jsx)(wU,{card:b},b.id)):(0,fe.jsx)("p",{className:"hb-tr-empty",children:"Nothing needs you right now."}):u.length?u.map(b=>(0,fe.jsx)(kU,{row:b,onReopen:h},b.id)):(0,fe.jsx)("p",{className:"hb-tr-empty",children:"When a payment, renewal or delivery mail arrives, it lands here with the reason."})})]})}var Bt=S(E(),1);function sE({title:e,groups:t}){return(0,Bt.jsxs)("div",{className:"hb-card hb-timeline","data-times":t.some(n=>n.items.some(r=>/[^\s]{7}/.test(r.time??"")))?"words":void 0,children:[e&&(0,Bt.jsx)("div",{className:"hb-card-title",children:e}),t.map((n,r)=>(0,Bt.jsxs)("div",{className:"hb-timeline-group",children:[n.label&&(0,Bt.jsx)("span",{className:"hb-chip hb-chip-soft",children:n.label}),n.items.map((a,o)=>(0,Bt.jsx)(SU,{stop:a,last:o===n.items.length-1,id:`groups.${r}.items.${o}`},o))]},r))]})}function SU({stop:e,last:t,id:n}){let r=ct({info:e.info,title:e.infoTitle??e.title,meta:[e.time,e.place].filter(Boolean).join(" \xB7 ")||void 0,id:n}),a=(0,Bt.jsxs)("div",{className:r.has?"hb-stop hb-stop-open":"hb-stop",onClick:r.has?r.open:void 0,children:[(0,Bt.jsx)("span",{className:"hb-stop-time",children:e.time??""}),(0,Bt.jsxs)("span",{className:"hb-stop-rail",children:[(0,Bt.jsx)("span",{className:"hb-stop-dot",children:e.icon?(0,Bt.jsx)(Ae,{name:e.icon,size:12,stroke:2.4}):(0,Bt.jsx)("span",{className:"hb-stop-pip"})}),!t&&(0,Bt.jsx)("span",{className:"hb-stop-line"})]}),(0,Bt.jsxs)("div",{className:t?"hb-stop-body":"hb-stop-body hb-stop-body-gap",children:[(0,Bt.jsxs)("div",{className:"hb-stop-title",children:[e.title,r.mark]}),e.place&&(0,Bt.jsxs)("div",{className:"hb-stop-place",children:[(0,Bt.jsx)(Ae,{name:"pin",size:12,stroke:2.2}),e.place]}),e.note&&(0,Bt.jsx)("div",{className:"hb-stop-note",children:e.note})]})]});return(0,Bt.jsxs)(Bt.Fragment,{children:[a,r.peek]})}var he=S(E(),1);var ic={chart:{read:Bp,Component:({block:e})=>(0,he.jsx)(Fs,{spec:e.spec,pointInfo:e.pointInfo})},kpis:{read:J4,Component:({block:e})=>(0,he.jsx)(R4,{items:e.items})},source:{read:_p,Component:({block:e})=>(0,he.jsx)(Vs,{...e})},timeline:{read:WM,Component:({block:e})=>(0,he.jsx)(sE,{...e})},images:{read:iM,Component:({block:e})=>(0,he.jsx)(PN,{block:e})},callout:{read:gA,Component:({block:e})=>(0,he.jsx)(u4,{...e})},calendar_add:{read:a4,Component:({block:e})=>(0,he.jsx)(n4,{...e})},person:{read:i4,Component:({block:e})=>(0,he.jsx)(o4,{...e})},quote:{read:c4,Component:({block:e})=>(0,he.jsx)(s4,{...e})},calendar:{read:t4,Component:({block:e})=>(0,he.jsx)(GN,{...e})},upnext:{read:b4,Component:({block:e})=>(0,he.jsx)(f4,{...e})},weather:{read:g4,Component:({block:e})=>(0,he.jsx)(m4,{...e})},widget:{read:dA,Component:({block:e})=>(0,he.jsx)(mA,{block:e})},briefing:{read:QM,Component:({block:e})=>(0,he.jsx)(ZM,{...e})},tracker:{read:rE,Component:({block:e})=>(0,he.jsx)(lE,{...e})},prepared:{read:eE,Component:({block:e})=>(0,he.jsx)(JM,{...e})},table:{read:Dp,Component:({block:e})=>(0,he.jsx)(Mp,{...e})},list:{read:SM,Component:({block:e})=>(0,he.jsx)(mM,{...e})},progress:{read:MM,Component:({block:e})=>(0,he.jsx)(AM,{...e})},streak:{read:jM,Component:({block:e})=>(0,he.jsx)(PM,{...e})},heatmap:{read:oM,Component:({block:e})=>(0,he.jsx)(nM,{...e})},flip:{read:jA,Component:({block:e})=>(0,he.jsx)(UA,{...e})},story:{read:T5,Component:({block:e,draw:t})=>(0,he.jsx)(m5,{...e,draw:t})},motion:{read:P5,Component:({block:e})=>(0,he.jsx)($5,{...e})},drawing:{read:M6,Component:({block:e})=>(0,he.jsx)(K5,{...e})},video:{read:_6,Component:({block:e})=>(0,he.jsx)(L6,{...e})},notes:{read:A6,Component:({block:e,draw:t})=>(0,he.jsx)(w6,{...e,draw:t})},flow:{read:U6,Component:({block:e})=>(0,he.jsx)(I6,{...e})},steps:{read:IM,Component:({block:e})=>(0,he.jsx)(UM,{...e})},layers:{read:kM,Component:({block:e})=>(0,he.jsx)(wM,{...e})},heading:{read:rT,Component:({block:e})=>(0,he.jsx)(QS,{text:e.text})},text:{read:aT,Component:({block:e})=>(0,he.jsx)(JS,{text:e.text})},stat:{read:Lp,Component:({block:e})=>(0,he.jsx)(Gs,{item:e})},divider:{read:oT,Component:()=>(0,he.jsx)(eT,{})},badge:{read:iT,Component:({block:e})=>(0,he.jsx)(tT,{...e})},link:{read:lT,Component:({block:e})=>(0,he.jsx)(Pd,{...e})},image:{read:sT,Component:({block:e})=>(0,he.jsx)(nT,{...e})},bar:{read:Yd,Component:({block:e})=>(0,he.jsx)(Xd,{...e})},actions:{read:VS,Component:({block:e})=>(0,he.jsx)(KS,{items:e.items})},button:{read:WS,Component:({block:e})=>(0,he.jsx)(GS,{...e})},tiles:{read:XM,Component:({block:e})=>(0,he.jsx)(KM,{items:e.items})},cards:{read:NA,Component:({block:e})=>(0,he.jsx)(wA,{...e})},tasks:{read:EA,Component:({block:e})=>(0,he.jsx)(MA,{...e})},result:{read:zA,Component:({block:e})=>(0,he.jsx)(RA,{...e})},suggestions:{read:BA,Component:({block:e})=>(0,he.jsx)(OA,{...e})},checklist:{read:$A,Component:({block:e})=>(0,he.jsx)(DA,{...e})},calculator:{read:DN,Component:({block:e})=>(0,he.jsx)(_N,{...e})},simulate:{read:CM,Component:({block:e})=>(0,he.jsx)($M,{...e})},form:{read:q6,Component:({block:e})=>(0,he.jsx)(J6,{...e})},row:{read:Uu,Component:({block:e,draw:t})=>(0,he.jsx)(sM,{kinds:e.children.map(n=>n.type),children:t(e.children)})},section:{read:Uu,Component:({block:e,draw:t})=>(0,he.jsx)(hM,{title:e.title,collapsed:e.collapsed,children:t(e.children)})},grid:{read:Uu,Component:({block:e,draw:t})=>(0,he.jsx)(cM,{children:t(e.children)})},columns:{read:Uu,Component:({block:e,draw:t})=>(0,he.jsx)(uM,{children:t(e.children)})},tabs:{read:jy,Component:({block:e,draw:t})=>(0,he.jsx)(dM,{labels:e.tabs.map(n=>n.label),badges:e.tabs.map(n=>n.badge),panel:n=>t(e.tabs[n].children)})}};var Hl=S(Q(),1);var Dl=S(E(),1),TU="Pending\u2026";function cE({items:e}){let{send:t}=(0,Hl.useContext)(ye),{chatActions:n}=(0,Hl.useContext)(ce),[r,a]=(0,Hl.useState)(null),o=(0,Hl.useRef)(0);return(0,Dl.jsxs)("div",{className:"hb-followups",children:[e.map((i,l)=>(0,Dl.jsxs)("button",{type:"button",className:"hb-pill",title:n?i.run:"No chat here.",disabled:!n,onClick:async()=>{if(!n)return;let s=++o.current;a("pending");let c="unknown";try{let u=await t(i.run,{force:!0});typeof u=="string"&&Object.prototype.hasOwnProperty.call(xa,u)&&(c=u)}catch{}s===o.current&&a(c)},children:[(0,Dl.jsx)(Ae,{name:"spark",size:14,stroke:2.2}),(0,Dl.jsx)("span",{className:"hb-followup-label",children:i.label})]},l)),(0,Dl.jsx)("span",{className:"hb-followups-said",role:"status","aria-live":"polite",children:n?r==="pending"?TU:r?xa[r]:"":""})]})}var ire=Object.keys(ic);function df(e){let t=e,n,r,a,o,i,l,s=new Hs;Qy(t)&&Array.isArray(t.blocks)&&(typeof t.type!="string"&&(n=PS(t.version),r=O(t.updated_at,40),a=NU(t.links,s.at("links")),o=cu(t.align),i=cu(t.text_align),l=AU(t.follow_ups,s.at("follow_ups"))),t=t.blocks),Qy(t)&&typeof t.type=="string"&&(t=[t]);let c=[];Array.isArray(t)&&t.forEach((d,h)=>{c.push(...Jy(d,s.at(h),0))});let u={blocks:c,dropped:s.dropped};return n!==void 0&&(u.version=n),r!==void 0&&(u.updatedAt=r),a!==void 0&&(u.links=a),o!==void 0&&(u.align=o),i!==void 0&&(u.textAlign=i),l!==void 0&&(u.followUps=l),u}function e0(e){return e.align}function t0(e){return e.text_align}function Qy(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function NU(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((a,o)=>{let i=jS(typeof a=="string"?a:a?.id);if(!i){t.at(o).drop("a link must name a board by its address");return}let l=typeof a=="object"&&a!==null?O(a.note,80):void 0;n.push(l?{id:i,note:l}:{id:i})});let r=F(n,3,t,"links");return r.length?r:void 0}function AU(e,t){if(!Array.isArray(e))return;let n=[];e.forEach((a,o)=>{let i=R([a?.label,a?.text],1/0),l=R([a?.run,a?.ask,a?.message],1/0);if(!i||!l){t.at(o).drop("button needs a label and a run message");return}if(Ze(l)){t.at(o).drop(Nn);return}n.push({label:i,run:l})});let r=F(n,4,t,"follow-ups");return r.length?r:void 0}function Jy(e,t,n){if(!Qy(e))return t.drop("not a block object"),[];let r=e.type;if(WN()&&yx(r,t))return[];let a=Object.hasOwn(ic,r)?ic[r]:void 0;if(!a)return t.drop(`unknown type "${r}"`),[];let o=a.read(e,t,n,Jy);if(!o)return[];let i=Array.isArray(o)?o:[o];e.info!=null&&yp.has(r)?t.at("info").drop(`${r} takes no details of its own`):i.length===1&&Object.assign(i[0],xt(e,t,n,Jy));let l=cu(e.align);if(l)for(let c of i)e0(c)===void 0&&Object.assign(c,{align:l});let s=cu(e.text_align);if(s)for(let c of i)t0(c)===void 0&&Object.assign(c,{text_align:s});return i}var rt=S(E(),1),MU=new Set(["heading","text","stat","callout"]);function EU({block:e}){let t=ic[e.type];if(!t)return null;let{Component:n}=t,r=(0,rt.jsx)(n0,{block:e,children:(0,rt.jsx)(n,{block:e,draw:r0})});return CU(e)?(0,rt.jsx)(zU,{block:e,children:r}):r}function CU(e){return!!xx(e).info?.length&&!yp.has(e.type)}function RU(e){let t=e;for(let n of[t.title,t.spec?.title,t.label,t.place])if(typeof n=="string"&&n.trim())return n;return"Details"}function zU({block:e,children:t}){let{info:n,infoTitle:r}=xx(e),{has:a,mark:o,peek:i}=ct({info:n,title:r??RU(e),id:"block"});return a?(0,rt.jsxs)("div",{className:"hb-info-corner",children:[t,o,i]}):t}var n0=class extends no.Component{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(t,n){console.error(`hermes-genui: a "${this.props.block.type}" block failed to draw`,this.props.block,t)}render(){return this.state.failed?(0,rt.jsx)("p",{className:"hb-block-failed",role:"note",children:"This part couldn't be drawn."}):this.props.children}};function OU(e,t,n){let r=Eg(e);if(r!==void 0)return Fd(e,r),r;if(n){let a=cT(e);return Fd(e,a),a}return Fd(e,String(t)),t}function BU({block:e,flat:t}){let n=(0,no.useContext)(hr),r=n===null?t:`${n}/${t}`;return(0,rt.jsx)(hr.Provider,{value:r,children:(0,rt.jsx)(LU,{block:e})})}function r0(e){let t=new Map,n=e.some(r=>Eg(r)!==void 0);return e.map((r,a)=>{let o=Mg(r),i=t.get(o)??0;return t.set(o,i+1),(0,rt.jsx)(BU,{block:r,flat:`${o}:${i}`},OU(r,a,n))})}function LU({block:e}){let{board:t,text:n}=FT(),r=e0(e)??t??"left",a=MU.has(e.type)?t0(e)??n??"left":"left",o=(0,rt.jsx)(EU,{block:e});if(r==="left"&&a==="left")return o;let i=["hb-place"];return r!=="left"&&i.push(`hb-place-${r}`),a!=="left"&&i.push(`hb-ta-${a}`),(0,rt.jsx)("div",{className:i.join(" "),...r!=="left"?{"data-align":r}:{},...a!=="left"?{"data-text-align":a}:{},children:o})}function uE({blocks:e,boardAlign:t,boardTextAlign:n,live:r,boardFollowUps:a}){let o=_U(e)?[]:IU(e),i=(0,no.useRef)(null);return(0,no.useEffect)(()=>i.current?OS(i.current):void 0,[]),(0,rt.jsx)(js,{board:t,text:n,children:(0,rt.jsx)(yi.Provider,{value:r0,children:(0,rt.jsx)(mp,{boardRef:i,children:(0,rt.jsxs)("div",{className:"hb-blocks",ref:i,children:[(0,rt.jsx)(DS,{children:Oi(r0(e))}),!!a?.length&&(0,rt.jsx)(cE,{items:a}),(o.length>0||r===!0)&&(0,rt.jsx)(UU,{parts:o,live:r}),(0,rt.jsx)(jp,{}),(0,rt.jsx)(Pp,{})]})})})})}function _U(e){return e.some(t=>t.type==="source")}var DU=8,HU=/^\d{4}-\d{2}-\d{2}$/;function $U(e){return e.replace(/\s+/g," ").trim()}function IU(e){let t=new Set,n=[],r=a=>{let o=a?$U(a):"";!o||t.has(o)||(t.add(o),n.push(o))};for(let a of e)if(a.type==="source")if(a.items?.length)for(let o of a.items)r(o.label),r(o.accessed);else r(a.text);return n}function UU({parts:e,live:t}){let n=[],r=(a,o)=>{n.length&&n.push((0,rt.jsx)("span",{className:"hb-provenance-dot","aria-hidden":"true",children:"\xB7"},`${a}-dot`)),n.push((0,rt.jsx)(no.Fragment,{children:o},a))};for(let[a,o]of e.entries()){if(a>=DU){r("more",(0,rt.jsx)("span",{className:"hb-provenance-more",children:"\u2026"}));break}r(`part-${a}`,(0,rt.jsx)("span",{className:HU.test(o)?"hb-provenance-time":"hb-provenance-source",children:o}))}return t===!0&&r("live",(0,rt.jsx)("span",{className:"hb-provenance-badge","data-live":"live",children:"Live"})),(0,rt.jsx)("div",{className:"hb-provenance",children:n})}var jU="hb-standalone-state";function pf(e){return e!==null&&typeof e=="object"&&!Array.isArray(e)}function Yu(e){return pf(e)&&typeof e.version=="number"&&Number.isSafeInteger(e.version)&&e.version>1}function hE(e,t){try{let n=e.querySelectorAll(`[id="${jU}"]`);if(n.length!==1)return;let r=n[0];if(r.tagName!=="SCRIPT"||r.getAttribute("type")!=="application/json")return;let a=JSON.parse(r.textContent??"");if(!pf(a)||a.current!==!0||a.boardVersion!==1||!Object.hasOwn(a,"state")||!pf(a.state)||pf(t)&&Object.hasOwn(t,"version")&&t.version!==1)return;let o=df(t);return o.blocks.length===0||o.version!==void 0&&o.version!==1?void 0:a.state}catch{return}}var Wt=S(E(),1),PU={send:async()=>"nowhere",fill:()=>{}},XU=Object.freeze({available:!1,status:"idle"}),dE=()=>XU,pE=()=>()=>{},fE=()=>"unavailable";function mE(e){let t=Yu(e.data)?{...e,coordinator:void 0,persistence:void 0}:e,[n,r]=(0,Xn.useState)(()=>({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:0}));return(!Object.is(n.data,t.data)||n.coordinator!==t.coordinator||n.persistence!==t.persistence)&&r({data:t.data,coordinator:t.coordinator,persistence:t.persistence,generation:n.generation+1}),(0,Wt.jsx)(YU,{...t},n.generation)}function YU(e){let{persistence:t}=e,[n]=(0,Xn.useState)(()=>({})),[r,a]=(0,Xn.useState)(void 0);return(0,Xn.useLayoutEffect)(()=>{if(t===void 0)return;let o=t.claimOwner(n);if(a(o===null?null:{read:o}),o!==null)return()=>t.releaseOwner(n)},[t,n]),t===void 0?(0,Wt.jsx)(bE,{...e}):r===void 0?null:(0,Wt.jsx)(bE,{...e,persistence:r===null?void 0:t,snapshotRead:r?.read})}function bE({data:e,remoteImages:t,coordinator:n,persistence:r,snapshotRead:a}){let[o]=(0,Xn.useState)(()=>new Map),[i]=(0,Xn.useState)(()=>new Ps(()=>n?.getSnapshot().available===!0));(0,Xn.useLayoutEffect)(()=>(i.activate(),()=>i.dispose()),[i]);let[l]=(0,Xn.useState)(()=>new nf);(0,Xn.useLayoutEffect)(()=>(l.activate(),()=>l.dispose()),[l]);let[s,c]=(0,Xn.useState)(()=>new Set),[u]=(0,Xn.useState)(()=>r!==void 0&&r.getStatus()!=="unavailable"),d=(0,Xn.useSyncExternalStore)(r?.subscribe??pE,r?.getStatus??fE,fE),h=r===void 0?null:{read:a??(w=>r.read(w)),edit:(w,k)=>{let T=r.edit(w,k);return c(N=>{if(N.has(w)===!T)return N;let C=new Set(N);return T?C.delete(w):C.add(w),C}),T}},p=s.size>0,b=d==="unknown"?"Save unconfirmed":d==="unavailable"?p||u?"Local only":"":d==="saving"?p?"Saving\u2026 (some changes not saved)":"Saving\u2026":d==="failed"||p?"Not saved":d==="saved"?"Saved":"",x=(0,Xn.useSyncExternalStore)(n?.subscribe??pE,n?.getSnapshot??dE,dE),y=df(e);if(y.blocks.length===0)return(0,Wt.jsx)("p",{role:"note",children:"This board couldn't be drawn."});let f=x.available&&n!==void 0,g=f?{send:n.send,fill:w=>{n.fill(w)}}:PU,m=x.status,v=m==="idle"?"":m==="pending"?"Pending\u2026":xa[m];return(0,Wt.jsx)(qa.Provider,{value:{remoteImages:t===!0,openOutside:!1},children:(0,Wt.jsx)(ce.Provider,{value:{externalResources:!1,remoteImages:t===!0,trackerManagement:!1,chatActions:f,completeDraftedForms:!1,detailSheet:!1},children:(0,Wt.jsxs)(ye.Provider,{value:g,children:[(0,Wt.jsxs)("div",{className:"hb-standalone-action-status","data-status":m,children:[n&&(f||m!=="idle")&&(0,Wt.jsxs)("p",{className:"hb-text hb-standalone-action-feedback",role:"status","aria-live":"polite","aria-atomic":"true",children:[v&&`Board action: ${v}`,m==="pending"&&" Wait for this action to finish."]}),Yu(e)?(0,Wt.jsx)("p",{className:"hb-text",role:"note",children:"Answers here are not saved. Chat actions are off."}):!f&&(0,Wt.jsx)("p",{className:"hb-text",role:"note",children:"No chat here."})]}),b&&(0,Wt.jsx)("p",{className:"hb-text hb-standalone-state-feedback",role:"status","aria-live":"polite","aria-atomic":"true","data-save-status":d,children:`Board state: ${b}`}),(0,Wt.jsx)(ko.Provider,{value:h,children:(0,Wt.jsx)(gi.Provider,{value:o,children:(0,Wt.jsx)(Xa.Provider,{value:"",children:(0,Wt.jsx)(rf.Provider,{value:l,children:(0,Wt.jsx)(fl.Provider,{value:i,children:(0,Wt.jsx)(uE,{blocks:y.blocks,boardAlign:y.align,boardTextAlign:y.textAlign,boardFollowUps:y.followUps})})})})})})]})})})}var gE=new TextEncoder,FU=/[\uD800-\uDFFF]/u;function xE(e){if(FU.test(e))throw new Error("Invalid Unicode string");return e}function Fu(e,t=new Set,n=0){if(n>128)throw new Error("JSON nesting exceeds local bound");if(e===null||typeof e=="boolean")return e;if(typeof e=="string")return xE(e);if(typeof e=="number"&&Number.isFinite(e))return e;if(typeof e!="object"||e===null)throw new Error("Not a JSON value");if(t.has(e))throw new Error("Circular JSON value");t.add(e);try{if(Array.isArray(e)){if(Object.getPrototypeOf(e)!==Array.prototype||e.length>20480||Reflect.ownKeys(e).length!==e.length+1)throw new Error("Invalid JSON array");let o=[];for(let i=0;i<e.length;i++){let l=Object.getOwnPropertyDescriptor(e,String(i));if(!l||!l.enumerable||!("value"in l))throw new Error("Invalid JSON array entry");o.push(Fu(l.value,t,n+1))}return o}let r=Object.getPrototypeOf(e);if(r!==Object.prototype&&r!==null)throw new Error("Not a plain JSON object");let a=Object.create(null);for(let o of Reflect.ownKeys(e)){if(typeof o!="string")throw new Error("Invalid JSON object key");xE(o);let i=Object.getOwnPropertyDescriptor(e,o);if(!i||!i.enumerable||!("value"in i))throw new Error("Invalid JSON object entry");a[o]=Fu(i.value,t,n+1)}return a}finally{t.delete(e)}}function qU(e){let t=JSON.stringify(e),r=(t.match(/"(?:\\.|[^"\\])*"|[:,]/gs)??[]).reduce((i,l)=>i+(l===":"||l===","?1:0),0),a=gE.encode(t).length+r,o=gE.encode(JSON.stringify({state:e})).length;return a<=20480&&o<=32768}function ff(e){if(e===null||typeof e!="object"||Array.isArray(e))return null;try{let t=Fu(e);return qU(t)?t:null}catch{return null}}var bf=class{constructor(t,n){this.transport=n;this.state=ff(t),this.status=this.state!==null&&typeof n=="function"?"idle":"unavailable"}transport;state;status;dirty=!1;disposed=!1;ownerToken=null;ownerActive=!1;inFlight=null;timer=null;listeners=new Set;getStatus=()=>this.status;ownerSuspended(){return this.ownerToken!==null&&!this.ownerActive}claimOwner(t){if(this.disposed||this.ownerToken!==null&&this.ownerToken!==t)return null;this.ownerToken=t,this.ownerActive=!0;let n=this.state===null?null:ff(this.state);return r=>{if(!(n===null||!Object.hasOwn(n,r)))return Fu(n[r])}}releaseOwner(t){this.disposed||this.ownerToken!==t||!this.ownerActive||(this.ownerActive=!1,queueMicrotask(()=>{!this.disposed&&this.ownerToken===t&&!this.ownerActive&&this.dispose()}))}read(t){if(!(this.disposed||this.state===null||!Object.hasOwn(this.state,t)))return Fu(this.state[t])}subscribe=t=>this.disposed?()=>{}:(this.listeners.add(t),()=>{this.listeners.delete(t)});setStatus(t){if(this.status!==t){this.status=t;for(let n of[...this.listeners])if(this.listeners.has(n))try{n()}catch{}}}clearTimer(){this.timer!==null&&(clearTimeout(this.timer),this.timer=null)}edit(t,n){if(this.disposed||this.ownerSuspended()||this.state===null||this.status==="unavailable"||this.status==="failed"||this.status==="unknown"||typeof t!="string"||t.length===0)return!1;let r=Object.assign(Object.create(null),this.state);r[t]=n;let a=ff(r);return a===null?!1:(this.state=a,this.dirty=!0,this.status!=="saving"&&this.dispatch(),!0)}dispatch(){if(this.disposed||this.ownerSuspended()||!this.dirty||this.state===null||!this.transport||this.inFlight!==null||this.status==="failed"||this.status==="unknown"||this.status==="unavailable")return;let t=ff(this.state);if(t===null){this.setStatus("failed");return}let n={};this.dirty=!1,this.inFlight=n,this.setStatus("saving"),!(this.disposed||this.ownerSuspended()||this.inFlight!==n)&&(this.timer=setTimeout(()=>this.finish(n,"unknown"),3e4),this.complete(n,t,this.transport))}async complete(t,n,r){let a="unknown";try{a=await r(n)}catch{a="unknown"}this.finish(t,a)}finish(t,n){if(this.disposed||this.ownerSuspended()||this.inFlight!==t)return;this.inFlight=null,this.clearTimer();let r=n==="saved"||n==="failed"?n:"unknown";if(r==="saved"&&this.dirty){this.dispatch();return}this.setStatus(r)}dispose(){this.disposed||(this.disposed=!0,this.ownerActive=!1,this.inFlight=null,this.clearTimer(),this.state=null,this.dirty=!1,this.setStatus("unavailable"),this.listeners.clear())}};function yE(e,t){let n;try{if(t!==null&&typeof t=="object"){let r=t,a=r.saveState;if(typeof a=="function"){let o=a.bind(r);n=async i=>{try{let l=o(i);if(l===null||typeof l!="object"&&typeof l!="function"||typeof l.then!="function")return"unknown";let s=await l;return s==="saved"||s==="failed"?s:"unknown"}catch{return"unknown"}}}}}catch{}return new bf(e,n)}var KU=500,vE=256*1024,GU=3e4;function wE(e){return typeof e=="string"&&e.length<=vE&&e.trim().length>0&&new TextEncoder().encode(e).byteLength<=vE}function a0(e){switch(e){case"drafted":case"failed":case"closed":case"unknown":return e;default:return"unknown"}}function VU(e){return e==="sent"||e==="blocked"?e:a0(e)}function kE(e){let t;try{if(e&&typeof e=="object"){let o=e,i=o.send,l=o.draft;typeof i=="function"&&typeof l=="function"&&(t={send:i.bind(o),draft:l.bind(o)})}}catch{}let n=!1,r=new Set;function a(o,i){if(n)return Promise.resolve("closed");if(!t)return Promise.resolve("nowhere");if(!wE(i))return Promise.resolve("failed");let l=t[o];return new Promise(s=>{let c=!1,u,d=p=>{c||(c=!0,clearTimeout(u),r.delete(h),s(p))},h=()=>d("unknown");r.add(h),u=setTimeout(h,GU);try{let p=l(i);if(p===null||typeof p!="object"&&typeof p!="function"||typeof p.then!="function"){d("unknown");return}Promise.resolve(p).then(b=>d(o==="send"?VU(b):a0(b)),h)}catch{h()}})}return{get available(){return!n&&t!==void 0},async send(o,i){if(n)return"closed";if(!t)return"nowhere";if(!wE(o))return"failed";let l=Ze(o),s=l||o.length>KU||i?.force!==!0&&o.length>FS,c=await a(s?"draft":"send",o);return l&&c==="drafted"?"blocked":c},async draft(o){let i=await a("draft",o);return i==="nowhere"?i:a0(i)},dispose(){if(!n){n=!0;for(let o of[...r])o();r.clear(),t=void 0}}}}function SE(e){let t=kE(e),n=new Set,r=!1,a=!1,o=Object.freeze({available:t.available,status:"idle"});function i(s){let c=!r&&t.available;if(!(o.status===s&&o.available===c)){o=Object.freeze({available:c,status:s});for(let u of[...n])if(n.has(u))try{u()}catch{}}}async function l(s){if(r)return"closed";if(!t.available)return"nowhere";if(a)return"failed";if(a=!0,i("pending"),r)return a=!1,"closed";let c="unknown";try{c=await s()}catch{}return a=!1,r?"unknown":(i(c),c)}return{getSnapshot:()=>o,subscribe(s){return r?()=>{}:(n.add(s),()=>{n.delete(s)})},send(s,c){return l(()=>t.send(s,c))},fill(s){return l(()=>t.draft(s))},dispose(){r||(r=!0,t.dispose(),i(a?"unknown":o.status),n.clear())}}}function WU(e,t){let n=e.trim().toLowerCase().split(/\s+/),r=n.includes("light"),a=n.includes("dark");return a&&!r?!0:r&&!a?!1:t}function TE(e){let t=e.documentElement,n=e.defaultView;if(!n)return()=>{};let r=t.classList.contains("hb-standalone-page"),a=t.classList.contains("dark");t.classList.add("hb-standalone-page");let o=n.matchMedia?.("(prefers-color-scheme: dark)"),i=()=>{let l=n.getComputedStyle(t).colorScheme??"";t.classList.toggle("dark",WU(l,o?.matches??!1))};return i(),o?.addEventListener("change",i),()=>{o?.removeEventListener("change",i),t.classList.toggle("hb-standalone-page",r),t.classList.toggle("dark",a)}}function NE(e,t){let n=e.ownerDocument.defaultView;if(!n)return()=>{};let r=0,a=!1,o=()=>{if(a)return;let l=Math.ceil(e.getBoundingClientRect().height);!Number.isFinite(l)||l<=0||l===r||(r=l,t(l))},i=typeof n.ResizeObserver=="function"?new n.ResizeObserver(o):null;return i?.observe(e),n.addEventListener("resize",o),o(),()=>{a||(a=!0,i?.disconnect(),n.removeEventListener("resize",o))}}var AE=`/* Host declarations win over these zero-specificity defaults.
   Keep the shared GenUI stylesheet as the actual block theme. */
:where(html.hb-standalone-page) {
  color-scheme: light dark;
  --foreground: #1f2328;
  --background: #ffffff;

  /* Older hosts may supply the contract's original variable names
     without the newer Hermes aliases. */
  --ui-text-tertiary: var(
    --muted-foreground,
    color-mix(in srgb, var(--foreground) 70%, transparent)
  );
  --ui-accent: var(--accent, var(--theme-primary, #2f6fed));
  --ui-stroke-tertiary: var(
    --border,
    color-mix(in srgb, var(--foreground) 10%, transparent)
  );
  --ui-bg-card: var(
    --card,
    color-mix(in srgb, var(--foreground) 3%, transparent)
  );

  color: var(--foreground);
  background-color: var(--background);
  font-family: system-ui, sans-serif;
}

:where(html.hb-standalone-page.dark) {
  --foreground: #e6edf3;
  --background: #0d1117;
  --ui-success: #3fb950;
}

/* Use a contrasting accent foreground where the browser supports
   it. Otherwise the shared renderer retains its existing fallback.
   An explicit host foreground token still takes precedence. */
@supports (color: contrast-color(red)) {
  :where(html.hb-standalone-page) {
    --dt-midground-foreground: contrast-color(var(--ui-accent));
  }
}

/* Natural content height, independent of the host viewport.
   A formatting context contains the board's outer margins without
   creating a new containing block for fixed chart overlays. */
:where(html.hb-standalone-page) > body {
  margin: 0;
}

:where(html.hb-standalone-page) #hb-standalone-root {
  display: flow-root;
  box-sizing: border-box;
  min-width: 0;
}

/* Disabled controls retain their labels and data but must not advertise
   an available action. Scope this presentation to standalone pages:
   the shared/native renderer keeps its existing styles. */
html.hb-standalone-page .hb-blocks button:disabled {
  cursor: default;
  transform: none;
  transition: none;
}

/* Quiet action controls, including a disabled Send button. Keep the
   foreground legible rather than fading the entire control. */
html.hb-standalone-page .hb-blocks button:disabled:is(
  .hb-card-action,
  .hb-card-secondary,
  .hb-sug-btn,
  .hb-pill,
  .hb-cal-ask,
  .hb-prep-ask,
  .hb-tr-help
) {
  color: var(--hb-ink-2);
  background: var(--hb-well);
  border-color: var(--hb-line-strong);
  text-decoration: none;
  opacity: 1;
  box-shadow: none;
}

/* Secondary actions retain their quieter, unfilled form. */
html.hb-standalone-page .hb-blocks button.hb-card-secondary:disabled {
  background: transparent;
}

/* These rows still convey meaningful information. Suppress their
   interactive highlight without dimming status or priority colors. */
html.hb-standalone-page .hb-blocks button:disabled:is(
  .hb-task-hit,
  .hb-list-button
) {
  background-color: transparent;
}

/* Standalone acknowledgement presentation.
   Keep these rules outside the shared native form stylesheet. */

html.hb-standalone-page
.hb-standalone-action-feedback:empty {
  margin: 0;
  padding: 0;
}

/* Use the host's theme tokens here: this status area lives
   outside the shared hb-blocks container. */
html.hb-standalone-page
.hb-standalone-action-status:not([data-status="idle"]) {
  box-sizing: border-box;
  max-width: 720px;
  margin: 0 0 12px;
  padding: 12px 14px;
  border: 1px solid var(--ui-stroke-tertiary);
  border-radius: 12px;
  background: var(--ui-bg-card);
  color: var(--foreground);
  overflow-wrap: anywhere;
}

html.hb-standalone-page
.hb-standalone-action-status:not([data-status="idle"])
> .hb-standalone-action-feedback {
  margin: 0;
  font-size: 14px;
  line-height: 1.45;
  font-weight: 500;
}

html.hb-standalone-page
.hb-standalone-action-status:not([data-status="idle"])
> [role="note"] {
  margin: 6px 0 0;
  font-size: 12px;
  line-height: 1.4;
  color: var(--ui-text-tertiary);
}

/* Let the acknowledgement occupy the available width instead
   of competing with the submit button in a narrow flex row. */
html.hb-standalone-page .hb-form-foot {
  flex-wrap: wrap;
  gap: 8px 12px;
  min-width: 0;
}

html.hb-standalone-page
.hb-form-foot > :is(.hb-form-note, [role="note"]) {
  flex: 1 1 100%;
  min-width: 0;
  margin: 0;
  font-size: 12.5px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

html.hb-standalone-page .hb-form-foot > [role="note"] {
  color: var(--hb-muted);
}

html.hb-standalone-page .hb-form-foot > .hb-form-done {
  min-width: 0;
}

html.hb-standalone-page .hb-form-foot > button {
  flex: 0 1 auto;
  max-width: 100%;
  margin-left: auto;
  overflow-wrap: anywhere;
}

/* A locked form with its own pending or uncertain status
   already explains why submission is unavailable.
   Keep the board-wide connection notice visible. */
html.hb-standalone-page
.hb-form[aria-disabled="true"]
.hb-form-foot:has(> .hb-form-note[role="status"])
> [role="note"] {
  display: none;
}

/* A photo keeps its place before it has loaded: a host that measures the page once would
   otherwise size the board as if the photo were not there. One of another shape is shown whole in that place. */
html.hb-standalone-page .hb-image img {
  aspect-ratio: 3 / 2;
  object-fit: contain;
}

/* On a phone's width the number tiles stand two to a row and fill it; an odd last one takes the row.
   The class is named twice to outweigh the rule that stacks three tiles (blocks/kpis/kpis.css). */
@media (max-width: 430px) {
  html.hb-standalone-page.hb-standalone-page .hb-kpis:not(:where(.hb-story-block *, .hb-notes-figure *)) {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  html.hb-standalone-page.hb-standalone-page .hb-kpis:not(:where(.hb-story-block *, .hb-notes-figure *)) > .hb-kpi {
    max-width: none;
  }
  html.hb-standalone-page .hb-kpis:not(:where(.hb-story-block *, .hb-notes-figure *)) > .hb-kpi:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }
}
`;var l0=S(E(),1),o0=new WeakSet;function QU(e){try{return e.defaultView?.hermes}catch{return}}function JU({doc:e,data:t,target:n,onHeight:r,coordinator:a,persistence:o,remoteImages:i}){return(0,i0.useLayoutEffect)(()=>TE(e),[e]),(0,i0.useLayoutEffect)(()=>{if(r)return NE(n,r)},[n,r]),(0,l0.jsx)(mE,{data:t,remoteImages:i,coordinator:a,persistence:o})}function CE(e,t){let n=e.getElementById("hb-standalone-root");if(!n||o0.has(e))return null;let r=n.getAttribute("data-remote-images")==="1",a=e.getElementById("hb-standalone-data"),o=null;if(a?.tagName==="SCRIPT"&&a.getAttribute("type")==="application/json")try{o=JSON.parse(a.textContent??"")}catch{}if(!e.getElementById("hb-standalone-styles")){let b=e.createElement("style");b.id="hb-standalone-styles",b.textContent=AE+`
`+ES,e.head.append(b)}let i=(0,EE.createRoot)(n),l=Yu(o)?void 0:QU(e),s=SE(l),c=yE(hE(e,o),l),u=e.defaultView;o0.add(e);let d=()=>{c.dispose(),s.dispose()};u?.addEventListener("pagehide",d);let h=!1,p={render(b){i.render(b)},unmount(){if(!h){h=!0,u?.removeEventListener("pagehide",d),d();try{i.unmount()}finally{o0.delete(e)}}}};try{(0,ME.flushSync)(()=>i.render((0,l0.jsx)(JU,{doc:e,data:o,target:n,onHeight:t,coordinator:s,persistence:c,remoteImages:r})))}catch(b){throw p.unmount(),b}return p}CE(document);})();
